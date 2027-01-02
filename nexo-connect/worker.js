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
async function route(req,env){
 const path=new URL(req.url).pathname,db=env.NEXO_DB;
 if(path==='/'&&req.method==='GET'){
 const r=await db.prepare('SELECT 1 AS ready').first();
 return json({app:'NEXO Connect',version:'0.4.1',database:r?.ready===1,registration:env.NEXO_REGISTRATION==='enabled'});
 }
 if(req.headers.get('Origin')!==ORIGIN)return error('origin',403);
 if(req.method==='OPTIONS')return new Response(null,{status:204,headers});
 if(!['/register','/login','/me','/logout','/profile','/admin/users','/admin/action','/friends','/friends/action','/friends/search'].includes(path))return error('not_found',404);
 if(req.method!==(['/me','/admin/users','/friends','/friends/search'].includes(path)?'GET':'POST'))return error('method',405);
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
 if(path==='/logout'){await db.prepare('DELETE FROM nx_sessions WHERE token=?').bind(token).run();return json({ok:true});}
 if(path==='/profile'||path==='/admin/action'||path==='/friends/action'){
 if(!await rate(db,path+':'+user.id,30,600000))return error('rate_limit',429);
 const reader=req.body?.getReader();if(!reader)return error('format',400);let size=0,chunks=[];while(true){const {done,value}=await reader.read();if(done)break;size+=value.length;if(size>4096){await reader.cancel();return error('size',413)}chunks.push(value)}let data;try{data=JSON.parse(await new Response(new Blob(chunks)).text())}catch{return error('format',400)}
 if(path==='/friends/action'){
 const action=data?.action;if(!['invite','accept','remove'].includes(action))return error('invalid_action',400);
 const target=action==='invite'?await db.prepare('SELECT id FROM nx_users WHERE username=? AND active=1').bind(String(data.username||'').trim().toLowerCase()).first():await db.prepare('SELECT id FROM nx_users WHERE id=? AND active=1').bind(String(data.id||'')).first();
 if(!target||target.id===user.id)return error('friend_unavailable',404);
 const [a,b]=[user.id,target.id].sort();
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
 if(action==='delete')await db.batch([db.prepare('DELETE FROM nx_friends WHERE a=? OR b=?').bind(id,id),db.prepare('DELETE FROM nx_sessions WHERE user_id=?').bind(id),db.prepare('DELETE FROM nx_profiles WHERE user_id=?').bind(id),db.prepare('DELETE FROM nx_users WHERE id=?').bind(id)]);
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
