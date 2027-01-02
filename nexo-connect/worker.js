// NEXO Connect: authentication foundation. No local NEXO data is uploaded.
const ORIGIN='https://kensei-1n5.github.io';
const enc=new TextEncoder();
const hex=b=>Array.from(new Uint8Array(b),x=>x.toString(16).padStart(2,'0')).join('');
const random=()=>hex(crypto.getRandomValues(new Uint8Array(32)));
const hash=async s=>hex(await crypto.subtle.digest('SHA-256',enc.encode(s)));
async function passwordHash(password,salt){
 const key=await crypto.subtle.importKey('raw',enc.encode(password),'PBKDF2',false,['deriveBits']);
 return hex(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:enc.encode(salt),iterations:100000},key,256));
}
const equal=(a,b)=>a.length===b.length&&crypto.subtle.timingSafeEqual(enc.encode(a),enc.encode(b));
const headers={'Access-Control-Allow-Origin':ORIGIN,'Access-Control-Allow-Methods':'GET, POST, OPTIONS','Access-Control-Allow-Headers':'Authorization, Content-Type','Cache-Control':'no-store','Vary':'Origin'};
const json=(data,status=200)=>Response.json(data,{status,headers});
const error=(code,status)=>json({error:code},status);
async function init(db){
 await db.batch([
 db.prepare('CREATE TABLE IF NOT EXISTS nx_users (id TEXT PRIMARY KEY, username TEXT UNIQUE NOT NULL, salt TEXT NOT NULL, digest TEXT NOT NULL, active INTEGER NOT NULL DEFAULT 1, created INTEGER NOT NULL)'),
 db.prepare('CREATE TABLE IF NOT EXISTS nx_sessions (token TEXT PRIMARY KEY, user_id TEXT NOT NULL, expires INTEGER NOT NULL)'),
 db.prepare('CREATE INDEX IF NOT EXISTS nx_sessions_user ON nx_sessions(user_id)'),
 db.prepare('CREATE TABLE IF NOT EXISTS nx_friends (a TEXT NOT NULL,b TEXT NOT NULL,sender TEXT NOT NULL,accepted INTEGER NOT NULL DEFAULT 0,PRIMARY KEY(a,b))'),
 db.prepare('CREATE TABLE IF NOT EXISTS nx_shared (id TEXT PRIMARY KEY,owner TEXT NOT NULL,kind TEXT NOT NULL,mode TEXT NOT NULL,payload TEXT NOT NULL,rev INTEGER NOT NULL DEFAULT 1,updated INTEGER NOT NULL,editor TEXT NOT NULL)'),
 db.prepare('CREATE TABLE IF NOT EXISTS nx_trip_parts (share_id TEXT NOT NULL REFERENCES nx_shared(id) ON DELETE CASCADE, version TEXT NOT NULL, seq INTEGER NOT NULL, part TEXT NOT NULL, PRIMARY KEY(share_id,seq))'),
 db.prepare('CREATE TRIGGER IF NOT EXISTS nx_parts_reset AFTER UPDATE OF payload ON nx_shared BEGIN DELETE FROM nx_trip_parts WHERE share_id=OLD.id; END'),
 db.prepare('CREATE TABLE IF NOT EXISTS nx_members (share_id TEXT NOT NULL,user_id TEXT NOT NULL,role TEXT NOT NULL,seen INTEGER NOT NULL DEFAULT 0,PRIMARY KEY(share_id,user_id))'),
 db.prepare('CREATE TABLE IF NOT EXISTS nx_profiles (user_id TEXT PRIMARY KEY, display TEXT NOT NULL)'),
 db.prepare('CREATE TABLE IF NOT EXISTS nx_rate (id TEXT PRIMARY KEY, count INTEGER NOT NULL, expires INTEGER NOT NULL)')
 ]);
}
async function rate(db,key,limit,window){
 const now=Date.now(),id=await hash(key+':'+Math.floor(now/window));
 const row=await db.prepare('INSERT INTO nx_rate(id,count,expires) VALUES (?,1,?) ON CONFLICT(id) DO UPDATE SET count=count+1 RETURNING count').bind(id,now+window).first();
 return row.count<=limit;
}
async function profile(db,user,env){const p=await db.prepare('SELECT display FROM nx_profiles WHERE user_id=?').bind(user.id).first();return {id:user.id,username:p?.display||user.username,admin:!!env.NEXO_ADMIN_ID&&user.id===env.NEXO_ADMIN_ID};}
async function session(db,user,env){
 const token=random(),now=Date.now();
 await db.prepare('INSERT INTO nx_sessions(token,user_id,expires) VALUES (?,?,?)').bind(await hash(token),user.id,now+30*86400000).run();
 return json({token,user:await profile(db,user,env)});
}
// Bound each text parameter below D1's row limit, even with multi-byte characters.
function packShare(db,id,kind,value){
 const text=JSON.stringify(value);
 if(kind!=='trips')return {text,parts:[]};
 if(Object.hasOwn(value,'_nxParts'))return null;
 if(enc.encode(text).length<=1500000)return {text,parts:[]};
 const version=crypto.randomUUID(),parts=[];
 for(let pos=0;pos<text.length;){
  let end=Math.min(text.length,pos+450000);
  if(end<text.length&&/[\uD800-\uDBFF]/.test(text[end-1]))end--;
  parts.push(db.prepare(`INSERT INTO nx_trip_parts(share_id,version,seq,part)
   SELECT id,?,?,? FROM nx_shared WHERE id=? AND json_extract(payload,'$._nxParts')=?`)
   .bind(version,parts.length,text.slice(pos,end),id,version));
  pos=end;
 }
 // Only insert parts for the write that won the revision check in this same batch.
 const short=k=>String(value[k]||'').slice(0,512);
 return {text:JSON.stringify({_nxParts:version,count:parts.length,id:short('id'),name:short('name'),start:short('start'),end:short('end'),destination:short('destination'),bookingCount:Array.isArray(value.bookings)?value.bookings.length:0,cover:value.cover?'1':''}),parts};
}
async function unpackShare(db,s){
 const meta=JSON.parse(s.payload);
 if(s.kind!=='trips'||!meta._nxParts)return meta;
 const {results}=await db.prepare('SELECT part FROM nx_trip_parts WHERE share_id=? AND version=? ORDER BY seq').bind(s.id,meta._nxParts).all();
 if(!results.length||results.length!==meta.count)throw Error('Incomplete trip');
 return JSON.parse(results.map(x=>x.part).join(''));
}
// Public, expiring snapshots. This endpoint only stores opaque ciphertext.
async function publicLink(req,db,path){
 const create=path==='/links';
 if(req.method!==(create?'POST':'GET'))return error('method',405);
 const now=Date.now(),ip=req.headers.get('CF-Connecting-IP')||'unknown';
 await db.batch([
  db.prepare('CREATE TABLE IF NOT EXISTS nx_link_parts (id TEXT NOT NULL,seq INTEGER NOT NULL,expires INTEGER NOT NULL,size INTEGER NOT NULL,part TEXT NOT NULL,PRIMARY KEY(id,seq))'),
  db.prepare('CREATE INDEX IF NOT EXISTS nx_link_expiry ON nx_link_parts(expires)'),
  db.prepare('DELETE FROM nx_link_parts WHERE expires<=?').bind(now)
 ]);
 if(!await rate(db,(create?'link-write:':'link-read:')+ip,create?12:120,600000))return error('rate_limit',429);
 if(!create){
  const id=await hash(path.slice(7));
  const {results}=await db.prepare('SELECT part FROM nx_link_parts WHERE id=? AND expires>? ORDER BY seq').bind(id,now).all();
  if(!results.length)return error('expired',404);
  return new Response(results.map(r=>r.part).join(''),{headers:{...headers,'Content-Type':'text/plain','X-Content-Type-Options':'nosniff'}});
 }
 const limit=6666704;
 if(!req.headers.get('Content-Type')?.startsWith('text/plain'))return error('format',400);
 if(Number(req.headers.get('Content-Length'))>limit)return error('size',413);
 const reader=req.body?.getReader();
 if(!reader)return error('format',400);
 const chunks=[];let size=0;
 while(true){
  const {done,value}=await reader.read();if(done)break;
  size+=value.length;
  if(size>limit){await reader.cancel();return error('size',413)}
  chunks.push(value);
 }
 const text=await new Blob(chunks).text();
 if(text.length<80||/[^A-Za-z0-9_-]/.test(text))return error('format',400);
 const code=random().slice(0,32),id=await hash(code),expires=now+30*86400000;
 const writes=[];
 for(let pos=0;pos<text.length;pos+=1000000){
  const part=text.slice(pos,pos+1000000);
  writes.push(pos===0?
   db.prepare('INSERT INTO nx_link_parts SELECT ?,0,?,?,? WHERE (SELECT COALESCE(SUM(size),0) FROM nx_link_parts)+?<=100000000').bind(id,expires,size,part,size):
   db.prepare('INSERT INTO nx_link_parts SELECT ?,?,?,0,? WHERE EXISTS(SELECT 1 FROM nx_link_parts WHERE id=? AND seq=0)').bind(id,writes.length,expires,part,id));
 }
 const [first]=await db.batch(writes);
 if(first.meta.changes!==1)return error('capacity',507);
 return json({code,expires});
}
async function route(req,env){
 const path=new URL(req.url).pathname,db=env.NEXO_DB;
 if(path==='/'&&req.method==='GET'){
 const r=await db.prepare('SELECT 1 AS ready').first();
 return json({app:'NEXO Connect',version:'0.5.5',database:r?.ready===1,registration:env.NEXO_REGISTRATION==='enabled'});
 }
 if(req.headers.get('Origin')!==ORIGIN)return error('origin',403);
 if(req.method==='OPTIONS')return new Response(null,{status:204,headers});
 if(path==='/links'||/^\/links\/[a-f0-9]{32}$/.test(path)){
  await init(db);return publicLink(req,db,path);
 }
 if(!['/register','/login','/me','/logout','/profile','/admin/users','/admin/action','/friends','/friends/action','/friends/search','/shares','/shares/action'].includes(path))return error('not_found',404);
 if(req.method!==(['/me','/admin/users','/friends','/friends/search','/shares'].includes(path)?'GET':'POST'))return error('method',405);
 await init(db);
 if(path==='/register'||path==='/login'){
 if(path==='/register'&&env.NEXO_REGISTRATION!=='enabled')return error('registration_disabled',403);
 const ip=req.headers.get('CF-Connecting-IP')||'unknown';
 if(!await rate(db,path+':'+ip,10,600000))return error('rate_limit',429);
 if(!req.headers.get('Content-Type')?.startsWith('application/json'))return error('format',415);
 const reader=req.body?.getReader();if(!reader)return error('format',400);
 let size=0,chunks=[];while(true){const {done,value}=await reader.read();if(done)break;size+=value.length;if(size>4096){await reader.cancel();return error('size',413);}chunks.push(value);}
 let data;try{data=JSON.parse(await new Response(new Blob(chunks)).text());}catch{return error('format',400);}
 const username=typeof data?.username==='string'?data.username.trim().toLowerCase():'',password=data?.password;
 if(!/^[a-z0-9][a-z0-9._-]{2,31}$/.test(username)||typeof password!=='string'||password.length<12||password.length>128)return error('credentials_format',400);
 if(!await rate(db,path+':user:'+username,10,600000))return error('rate_limit',429);
 if(path==='/register'){
 const id=crypto.randomUUID(),salt=random(),digest=await passwordHash(password,salt);
 const r=await db.prepare('INSERT OR IGNORE INTO nx_users(id,username,salt,digest,created) VALUES (?,?,?,?,?)').bind(id,username,salt,digest,Date.now()).run();
 if(r.meta.changes!==1)return error('username_unavailable',409);
 await db.prepare('INSERT INTO nx_profiles(user_id,display) VALUES (?,?)').bind(id,data.username.trim()).run();return session(db,{id,username},env);
 }
 const user=await db.prepare('SELECT * FROM nx_users WHERE username=?').bind(username).first();
 const digest=await passwordHash(password,user?.salt||'dummy-salt');
 if(!user||!equal(digest,user.digest)||!user.active)return error('credentials',401);
 return session(db,user,env);
 }
 const auth=req.headers.get('Authorization')||'';
 if(!/^Bearer [a-f0-9]{64}$/.test(auth))return error('access',401);
 const token=await hash(auth.slice(7));
 const user=await db.prepare('SELECT u.id,u.username FROM nx_sessions s JOIN nx_users u ON u.id=s.user_id WHERE s.token=? AND s.expires>? AND u.active=1').bind(token,Date.now()).first();
 if(!user)return error('access',401);
 if(path==='/shares'){
 if(new URL(req.url).searchParams.get('view')==='trips'){
  const rows=await db.prepare(`SELECT s.id,s.kind,s.mode,s.rev,s.updated,m.role,
   substr(json_extract(s.payload,'$.name'),1,180) AS title,
   substr(json_extract(s.payload,'$.destination'),1,500) AS destination,
   substr(json_extract(s.payload,'$.start'),1,10) AS start,
   substr(json_extract(s.payload,'$.end'),1,10) AS end,
   coalesce(json_array_length(s.payload,'$.bookings'),json_extract(s.payload,'$.bookingCount'),0) AS bookingCount,
   length(json_extract(s.payload,'$.cover'))>0 AS hasCover
   FROM nx_shared s JOIN nx_members m ON m.share_id=s.id JOIN nx_users u ON u.id=s.owner
   WHERE m.user_id=? AND u.active=1 AND s.kind='trips' AND (s.mode='collab' OR m.role<>'owner')
   ORDER BY s.updated DESC LIMIT 200`).bind(user.id).all();
  return json({shares:rows.results});
 }
 const rows=await db.prepare("SELECT s.id,s.kind,s.mode,s.rev,s.updated,s.owner,m.role,CASE WHEN s.kind='notes' THEN json_extract(s.payload,'$.title') WHEN s.kind='trips' THEN json_extract(s.payload,'$.name') ELSE NULL END AS title FROM nx_shared s JOIN nx_members m ON m.share_id=s.id JOIN nx_users u ON u.id=s.owner WHERE m.user_id=? AND u.active=1 ORDER BY s.updated DESC LIMIT 200").bind(user.id).all();return json({shares:rows.results});
 }
 if(path==='/shares/action'){
 if(!await rate(db,path+':'+user.id,300,600000))return error('rate_limit',429);
 const reader=req.body?.getReader();if(!reader)return error('format',400);let size=0,chunks=[];while(true){const {done,value}=await reader.read();if(done)break;size+=value.length;if(size>5000000){await reader.cancel();return error('size',413)}chunks.push(value)}let d;try{d=JSON.parse(await new Response(new Blob(chunks)).text())}catch{return error('format',400)}
 chunks=[];const action=d?.action,now=Date.now();
 if(size>1500000&&action!=='update'&&!(action==='create'&&d.kind==='trips'))return error('size',413);
 if(action==='create'){
 if(!['notes','shopping','todo','trips','recipes'].includes(d.kind)||!['copy','collab'].includes(d.mode)||!Array.isArray(d.members)||d.members.length<1||d.members.length>20||!d.payload||typeof d.payload!=='object')return error('format',400);
 const members=new Map();for(const m of d.members){if(!m||typeof m.id!=='string'||m.id===user.id||!['read','edit'].includes(m.role))return error('format',400);const [a,b]=[user.id,m.id].sort();const f=await db.prepare('SELECT 1 AS ok FROM nx_friends f JOIN nx_users u ON u.id=? WHERE f.a=? AND f.b=? AND f.accepted=1 AND u.active=1').bind(m.id,a,b).first();if(!f)return error('forbidden',403);members.set(m.id,m.role)}
 if(d.kind==='trips'&&d.mode==='collab'&&typeof d.payload.id==='string'&&d.payload.id){
  const existing=await db.prepare("SELECT id,rev FROM nx_shared WHERE owner=? AND kind='trips' AND mode='collab' AND json_extract(payload,'$.id')=? LIMIT 1").bind(user.id,d.payload.id).first();
  if(existing)return json({id:existing.id,rev:existing.rev,existing:true});
 }
 const id=crypto.randomUUID(),packed=packShare(db,id,d.kind,d.payload);
 if(!packed)return error('format',400);
 const payload=packed.text;
 await db.batch([db.prepare('INSERT INTO nx_shared(id,owner,kind,mode,payload,updated,editor) VALUES (?,?,?,?,?,?,?)').bind(id,user.id,d.kind,d.mode,payload,now,user.id),...packed.parts,db.prepare('INSERT INTO nx_members(share_id,user_id,role) VALUES (?,?,?)').bind(id,user.id,'owner'),...Array.from(members,([uid,role])=>db.prepare('INSERT INTO nx_members(share_id,user_id,role) VALUES (?,?,?)').bind(id,uid,d.mode==='copy'?'read':role))]);return json({id,rev:1});
 }
 const id=String(d.id||'');const s=await db.prepare('SELECT s.*,m.role FROM nx_shared s JOIN nx_members m ON m.share_id=s.id JOIN nx_users u ON u.id=s.owner WHERE s.id=? AND m.user_id=? AND u.active=1').bind(id,user.id).first();if(!s)return error('forbidden',403);
 if(action==='cover'&&s.kind==='trips')return json({cover:(await unpackShare(db,s)).cover||''});
 if(action==='snapshot'&&['trips','notes'].includes(s.kind)&&s.mode==='collab')return json({id,kind:s.kind,mode:s.mode,role:s.role,rev:s.rev,payload:await unpackShare(db,s)});
 if(action==='read'||action==='presence'){
 if(s.mode==='collab')await db.prepare('UPDATE nx_members SET seen=? WHERE share_id=? AND user_id=?').bind(now,id,user.id).run();
 if(['trips','notes'].includes(s.kind)&&d.rev===s.rev&&d.role===s.role)return json({rev:s.rev,role:s.role});
 const p=await db.prepare('SELECT u.id,COALESCE(p.display,u.username) AS username,m.role,m.seen FROM nx_members m JOIN nx_users u ON u.id=m.user_id LEFT JOIN nx_profiles p ON p.user_id=u.id WHERE m.share_id=? AND u.active=1').bind(id).all();
 return json({id,kind:s.kind,mode:s.mode,payload:d.membersOnly?undefined:await unpackShare(db,s),rev:s.rev,editor:s.editor,updated:s.updated,role:s.role,participants:p.results.map(x=>({...x,present:s.mode==='collab'&&now-x.seen<45000}))});
 }
 if(action==='update'){
 if(s.mode!=='collab'||!['owner','edit'].includes(s.role))return error('forbidden',403);
 if(!Number.isInteger(d.rev)||!d.payload||typeof d.payload!=='object')return error('format',400);
 if(size>1500000&&s.kind!=='trips')return error('size',413);
 const packed=packShare(db,id,s.kind,d.payload);
 if(!packed)return error('format',400);
 const update=db.prepare('UPDATE nx_shared SET payload=?,rev=rev+1,updated=?,editor=? WHERE id=? AND rev=? AND EXISTS(SELECT 1 FROM nx_members WHERE share_id=? AND user_id=? AND role IN (\'owner\',\'edit\'))').bind(packed.text,now,user.id,id,d.rev,id,user.id);
 const [q]=await db.batch([update,...packed.parts]);if(q.meta.changes!==1)return error('conflict',409);return json({rev:d.rev+1});
 }
 if(action==='member'){
 if(s.mode!=='collab'||!['owner','edit'].includes(s.role)||typeof d.userId!=='string'||d.userId===user.id||!['read','edit'].includes(d.role))return error('forbidden',403); const existing=await db.prepare('SELECT role FROM nx_members WHERE share_id=? AND user_id=?').bind(id,d.userId).first();if(existing?.role==='owner'||(s.role!=='owner'&&(existing||d.role!=='read')))return error('forbidden',403);if(s.role==='owner'&&existing){await db.prepare('UPDATE nx_members SET role=? WHERE share_id=? AND user_id=? AND role<>\'owner\'').bind(d.role,id,d.userId).run();return json({ok:true});}
 const [a,b]=[user.id,d.userId].sort();
 const f=await db.prepare('SELECT 1 AS ok FROM nx_friends f JOIN nx_users u ON u.id=? WHERE f.a=? AND f.b=? AND f.accepted=1 AND u.active=1').bind(d.userId,a,b).first();
 if(!f)return error('forbidden',403);
 await db.prepare('INSERT INTO nx_members(share_id,user_id,role) VALUES (?,?,?) ON CONFLICT(share_id,user_id) DO NOTHING').bind(id,d.userId,d.role).run();return json({ok:true});
 }
 if(action==='away'){await db.prepare('UPDATE nx_members SET seen=0 WHERE share_id=? AND user_id=?').bind(id,user.id).run();return json({ok:true});}
 if(action==='remove'){
 if(s.role!=='owner'||typeof d.userId!=='string'||d.userId===user.id)return error('forbidden',403);
 await db.prepare('DELETE FROM nx_members WHERE share_id=? AND user_id=?').bind(id,d.userId).run();return json({ok:true});
 }
 if(action==='delete'){if(s.role!=='owner'||s.mode!=='collab')return error('forbidden',403);await db.batch([db.prepare('DELETE FROM nx_members WHERE share_id=?').bind(id),db.prepare('DELETE FROM nx_shared WHERE id=? AND owner=?').bind(id,user.id)]);return json({ok:true});}
 if(action==='leave'){if(s.role==='owner')return error('forbidden',403);await db.prepare('DELETE FROM nx_members WHERE share_id=? AND user_id=?').bind(id,user.id).run();return json({ok:true});}
 return error('invalid_action',400);
 }
 if(path==='/logout'){await db.prepare('DELETE FROM nx_sessions WHERE token=?').bind(token).run();return json({ok:true});}
 if(path==='/profile'||path==='/admin/action'||path==='/friends/action'){
 if(!await rate(db,path+':'+user.id,30,600000))return error('rate_limit',429);
 const reader=req.body?.getReader();if(!reader)return error('format',400);let size=0,chunks=[];while(true){const {done,value}=await reader.read();if(done)break;size+=value.length;if(size>4096){await reader.cancel();return error('size',413)}chunks.push(value)}let data;try{data=JSON.parse(await new Response(new Blob(chunks)).text())}catch{return error('format',400)}
 if(path==='/friends/action'){
 const action=data?.action;if(!['invite','accept','remove','review','remove_revoke'].includes(action))return error('invalid_action',400);
 const target=action==='invite'?await db.prepare('SELECT id FROM nx_users WHERE username=? AND active=1').bind(String(data.username||'').trim().toLowerCase()).first():await db.prepare('SELECT id FROM nx_users WHERE id=? AND active=1').bind(String(data.id||'')).first();
 if(!target||target.id===user.id)return error('friend_unavailable',404);
 const [a,b]=[user.id,target.id].sort();
 if(action==='review'||action==='remove_revoke'){
  const friend=await db.prepare('SELECT accepted FROM nx_friends WHERE a=? AND b=?').bind(a,b).first();
  if(!friend?.accepted)return error('friend_unavailable',404);
  if(action==='review'){
   const rows=await db.prepare(`SELECT s.kind,COUNT(*) AS total,
    SUM(CASE WHEN s.owner=? THEN 1 ELSE 0 END) AS owned
    FROM nx_shared s JOIN nx_members me ON me.share_id=s.id JOIN nx_members other ON other.share_id=s.id
    WHERE me.user_id=? AND other.user_id=? AND s.mode='collab' GROUP BY s.kind`)
    .bind(user.id,user.id,target.id).all();
   return json({groups:rows.results});
  }
  await db.batch([
   db.prepare(`DELETE FROM nx_members WHERE user_id=? AND role<>'owner' AND share_id IN
    (SELECT id FROM nx_shared WHERE owner=? AND mode='collab')`).bind(target.id,user.id),
   db.prepare('DELETE FROM nx_friends WHERE a=? AND b=?').bind(a,b)
  ]);
  return json({ok:true});
 }
 if(action==='invite')await db.prepare('INSERT OR IGNORE INTO nx_friends(a,b,sender) VALUES (?,?,?)').bind(a,b,user.id).run();
 if(action==='accept')await db.prepare('UPDATE nx_friends SET accepted=1 WHERE a=? AND b=? AND sender<>?').bind(a,b,user.id).run();
 if(action==='remove')await db.prepare('DELETE FROM nx_friends WHERE a=? AND b=?').bind(a,b).run();
 return json({ok:true});
 }
 if(path==='/profile'){
 const display=typeof data?.username==='string'?data.username.trim():'',username=display.toLowerCase();
 if(!/^[a-z0-9][a-z0-9._-]{2,31}$/.test(username))return error('credentials_format',400);
 try{await db.batch([db.prepare('UPDATE nx_users SET username=? WHERE id=?').bind(username,user.id),db.prepare('INSERT INTO nx_profiles(user_id,display) VALUES (?,?) ON CONFLICT(user_id) DO UPDATE SET display=excluded.display').bind(user.id,display)])}catch{return error('username_unavailable',409)}
 return json({user:await profile(db,{id:user.id,username},env)});
 }
 if(!env.NEXO_ADMIN_ID||user.id!==env.NEXO_ADMIN_ID)return error('forbidden',403);
 const id=data?.id,action=data?.action;if(typeof id!=='string'||id===user.id||!['block','unblock','delete'].includes(action))return error('invalid_action',400);
 if(action==='delete')await db.batch([db.prepare('DELETE FROM nx_members WHERE user_id=? OR share_id IN (SELECT id FROM nx_shared WHERE owner=?)').bind(id,id),db.prepare('DELETE FROM nx_shared WHERE owner=?').bind(id),db.prepare('DELETE FROM nx_friends WHERE a=? OR b=?').bind(id,id),db.prepare('DELETE FROM nx_sessions WHERE user_id=?').bind(id),db.prepare('DELETE FROM nx_profiles WHERE user_id=?').bind(id),db.prepare('DELETE FROM nx_users WHERE id=?').bind(id)]);
 else if(action==='block')await db.batch([db.prepare('UPDATE nx_users SET active=0 WHERE id=?').bind(id),db.prepare('DELETE FROM nx_sessions WHERE user_id=?').bind(id)]);
 else await db.prepare('UPDATE nx_users SET active=1 WHERE id=?').bind(id).run();
 return json({ok:true});
 }
 if(path==='/friends/search'){
 if(!await rate(db,path+':'+user.id,120,600000))return error('rate_limit',429);
 const q=(new URL(req.url).searchParams.get('q')||'').trim().toLowerCase();
 if(!/^[a-z0-9][a-z0-9._-]{2,31}$/.test(q))return json({users:[]});
 const rows=await db.prepare("SELECT u.id,COALESCE(p.display,u.username) AS username,f.sender,f.accepted FROM nx_users u LEFT JOIN nx_profiles p ON p.user_id=u.id LEFT JOIN nx_friends f ON ((f.a=? AND f.b=u.id) OR (f.b=? AND f.a=u.id)) WHERE u.active=1 AND u.id<>? AND substr(u.username,1,length(?))=? ORDER BY u.username LIMIT 15").bind(user.id,user.id,user.id,q,q).all();
 return json({users:rows.results});
 }
 if(path==='/friends'){
 const q=await db.prepare('SELECT u.id,COALESCE(p.display,u.username) AS username,f.sender,f.accepted FROM nx_friends f JOIN nx_users u ON u.id=CASE WHEN f.a=? THEN f.b ELSE f.a END LEFT JOIN nx_profiles p ON p.user_id=u.id WHERE (f.a=? OR f.b=?) AND u.active=1 ORDER BY username').bind(user.id,user.id,user.id).all();return json({friends:q.results});
 }
 if(path==='/admin/users'){
 if(!env.NEXO_ADMIN_ID||user.id!==env.NEXO_ADMIN_ID)return error('forbidden',403);
 const q=await db.prepare('SELECT u.id,COALESCE(p.display,u.username) AS username,u.active,u.created FROM nx_users u LEFT JOIN nx_profiles p ON p.user_id=u.id ORDER BY u.created DESC LIMIT 500').all();return json({users:q.results});
 }
 return json({user:await profile(db,user,env)});
}
export default {async fetch(req,env){try{return await route(req,env);}catch{return error('server',503);}}};
