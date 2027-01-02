'use strict';
// ZIP32, one independently deflated member per item. No remote dependencies.
const nxArchives=(()=>{
 const enc=new TextEncoder(), dec=new TextDecoder('utf-8',{fatal:true});
 const [main,vault,pm]=NX_BACKUP_DATABASES;
 const stores={[vault]:['meta','files'],[pm]:['meta','entries']};
 const invalid=()=>{throw Error('Sauvegarde incomplète, endommagée ou incompatible.')};
 const check=x=>{if(!x)invalid()};
 const table=Uint32Array.from({length:256},(_,i)=>{
  for(let n=0;n<8;n++)i=(i>>>1)^((i&1)?0xedb88320:0);
  return i>>>0;
 });
 function crc(bytes){
  let c=-1;
  for(let i=0;i<bytes.length;i++)c=(c>>>8)^table[(c^bytes[i])&255];
  return (~c)>>>0;
 }
 function header(central,name,[size,len,sum],pos){
  const n=enc.encode(name),start=central?46:30,b=new Uint8Array(start+n.length),v=new DataView(b.buffer);
  const u=(i,x)=>v.setUint16(i,x,true),l=(i,x)=>v.setUint32(i,x,true);
  l(0,central?0x02014b50:0x04034b50);
  if(central){u(4,20);l(42,pos)}
  const a=central?2:0;
  u(a+4,20);u(a+8,name==='nexo.json'?0:8);u(a+12,33);
  l(a+14,sum);l(a+18,len);l(a+22,size);u(a+26,n.length);
  b.set(n,start);return b;
 }
 function layout(index){
  const bytes=enc.encode(JSON.stringify(index));
  const specs=[[bytes.length,bytes.length,crc(bytes)],...index.parts];
  const heads=[],dirs=[],offsets=[];let pos=0;
  if(specs.length>=65535)throw Error('Trop d’éléments pour le format ZIP classique.');
  specs.forEach((s,i)=>{
   const name=i?'data/'+i+'.json':'nexo.json';
   const h=header(false,name,s,pos);heads.push(h);dirs.push(header(true,name,s,pos));
   pos+=h.length;offsets.push(pos);pos+=s[1];
  });
  const end=new DataView(new ArrayBuffer(22)),length=dirs.reduce((n,h)=>n+h.length,0);
  if(pos+length+22>=2**32)throw Error('Le ZIP dépasse la capacité du format ZIP classique (4 Go).');
  end.setUint32(0,0x06054b50,true);
  for(const i of [8,10])end.setUint16(i,specs.length,true);
  end.setUint32(12,length,true);end.setUint32(16,pos,true);
  return {bytes,heads,offsets,tail:new Blob([...dirs,end]),pos};
 }
 async function ready(){
  await nxTravelStartup;await nxTravelQueue;await recipeStartup;await recipeWriting;await nsPicturesStartup;
  if(!nsPicturesReady)throw Error('Photos Sport indisponibles. Relance NEXO.');
  if(!recipeReady||!nxTravelReady)throw Error('Voyages ou recettes indisponibles. Relance NEXO.');
 }
 const local=()=>backupKeys().map(k=>[k,localStorage.getItem(k)]);
 async function estimate(el){
  try{
   await ready();
   const n=nxApproxSize(local())+nxApproxSize(recipeCache)+nxApproxSize(nsPictures)+nxApproxSize(nxTravelCache);
   const secure=await nxIdbSize(vault)+await nxIdbSize(pm);
   if(el.isConnected)el.textContent='ZIP estimé à environ '+nxFmtSize(1024+n*0.73+secure*0.76)+' · hors caches';
  }catch{el.textContent='Estimation indisponible'}
 }
 async function* records(names){
  yield ['settings',local()];
  for(const [type,items] of [['trips',nxTravelCache],['recipes',recipeCache],['sportPhotos',nsPictures]]){
   yield [type,items.length];
   for(const item of items)yield ['item',await nxBackupEncode(item)];
  }
  for(const name of names){
   const db=await nxBackupOpenDatabase(name);
   try{
    for(const store of stores[name]){
     const keys=db?await nxIdbRequest(db.transaction(store).objectStore(store).getAllKeys()):[];
     yield [name,store,keys.length];
     for(const key of keys){
      const value=await nxIdbRequest(db.transaction(store).objectStore(store).get(key));
      check(value!==undefined);
      yield ['row',key,await nxBackupEncode(value)];
     }
    }
   }finally{db?.close()}
  }
 }
 async function pack(source,names,report,createdAt=new Date().toISOString()){
  const index={format:BACKUP_FORMAT,version:12,sportPhotos:true,createdAt,names,parts:[]},chunks=[];
  let done=0;
  for await(const row of source){
   const bytes=enc.encode(JSON.stringify(row));
   const blob=await new Response(new Blob([bytes]).stream().pipeThrough(new CompressionStream('deflate-raw'))).blob();
   index.parts.push([bytes.length,blob.size,crc(bytes)]);chunks.push(blob);
   done+=bytes.length;report(done);
  }
  const {heads,bytes,tail}=layout(index),parts=[heads[0],bytes];
  chunks.forEach((b,i)=>parts.push(heads[i+1],b));
  return new Blob([...parts,tail],{type:'application/zip'});
 }
 async function match(file,at,expected){
  const b=new Uint8Array(await file.slice(at,at+expected.length).arrayBuffer());
  check(b.length===expected.length&&b.every((v,i)=>v===expected[i]));
 }
 async function open(file){
  const head=new DataView(await file.slice(0,39).arrayBuffer());
  check(head.byteLength===39&&head.getUint32(0,true)===0x04034b50);
  const len=head.getUint32(18,true);check(len>0&&len<8*1024*1024);
  const idx=JSON.parse(dec.decode(await file.slice(39,39+len).arrayBuffer()));
  check(idx.format===BACKUP_FORMAT&&idx.version===12&&Array.isArray(idx.parts)&&idx.parts.length>0&&Number.isFinite(Date.parse(idx.createdAt)));
  check(Array.isArray(idx.names)&&idx.names.every(n=>Object.hasOwn(stores,n))&&new Set(idx.names).size===idx.names.length);
  for(const s of idx.parts)check(Array.isArray(s)&&s.length===3&&s.every(x=>Number.isSafeInteger(x)&&x>=0&&x<2**32));
  const {heads,offsets,tail,pos,bytes}=layout(idx);
  check(file.size===pos+tail.size);
  await match(file,0,heads[0]);await match(file,39,bytes);
  await match(file,pos,new Uint8Array(await tail.arrayBuffer()));
  async function read(i){
   check(i<idx.parts.length);
   const [size,len,sum]=idx.parts[i],at=offsets[i+1],h=heads[i+1];
   await match(file,at-h.length,h);
   const reader=file.slice(at,at+len).stream().pipeThrough(new DecompressionStream('deflate-raw')).getReader();
   let n=0;const chunks=[];
   try{while(true){
    const {value,done}=await reader.read();if(done)break;
    n+=value.length;check(n<=size);chunks.push(value);
   }}finally{await reader.cancel().catch(()=>{})}
   check(n===size);
   const b=new Uint8Array(await new Blob(chunks).arrayBuffer());check(crc(b)===sum);
   const row=JSON.parse(dec.decode(b));check(Array.isArray(row));return row;
  }
  return {idx,read,offsets,pos};
 }
 // Old JSON backups have one monolithic JSON document. Convert once before any writes.
 async function legacy(file,report){
  const p=JSON.parse(await file.text());
  check(p?.format===BACKUP_FORMAT&&p.data&&typeof p.data==='object'&&!Array.isArray(p.data));
  const dbs=p.indexedDB?.databases||{};
  check(Object.keys(dbs).every(n=>NX_BACKUP_DATABASES.includes(n)));
  check(!p.indexedDB?.databases||Array.isArray(dbs[main]?.stores?.data?.records));
  const names=Object.keys(stores).filter(n=>Object.hasOwn(dbs,n)&&dbs[n]?.stores?.meta?.records?.length);
  for(const name of Object.keys(stores))if(Object.hasOwn(dbs,name)){
   for(const st of stores[name])check(Array.isArray(dbs[name]?.stores?.[st]?.records));
   check(names.includes(name)||!dbs[name].stores[stores[name][1]].records.length);
  }
  const data=dbs[main]?.stores?.data?.records||[];
  check(Array.isArray(data)&&data.every(r=>['travel_v10','nexoRecipes'].includes(r.key)));
  async function* convert(){
   yield ['settings',Object.entries(p.data)];
   for(const [key,type] of [['travel_v10','trips'],['nexoRecipes','recipes']]){
    const a=data.find(r=>r.key===key)?.value??p.indexedDB?.[key]??JSON.parse(p.data['tb_'+key]||'[]');
    check(Array.isArray(a));yield [type,a.length];for(const item of a)yield ['item',item];
   }
   yield ['sportPhotos',0];
   for(const name of names)for(const st of stores[name]){
    const rows=dbs[name].stores[st].records;check(Array.isArray(rows));yield [name,st,rows.length];
    for(const r of rows)yield ['row',r.key,r.value];
   }
  }
  return pack(convert(),names,report,p.createdAt||new Date().toISOString());
 }
 function write(db,store,key,value){
  return new Promise((ok,fail)=>{
   const t=db.transaction(store,'readwrite'),s=t.objectStore(store);
   t.oncomplete=ok;t.onabort=()=>fail(t.error||Error('Écriture annulée'));
   if(key===null)s.clear();else if(s.keyPath===null)s.put(value,key);else s.add(value);
  });
 }
 // First pass checks every member, record and key. Second pass applies the same sequence.
 async function processArchive(a,apply,report,rollback=false){
  let i=0,restored;
  async function next(tag){
   const row=await a.read(i++);check(row[0]===tag);report((a.offsets[i+1]||a.pos)/a.pos);return row;
  }
  const count=n=>check(Number.isSafeInteger(n)&&n>=0&&n<=a.idx.parts.length-i);
  const [,settings]=await next('settings');check(Array.isArray(settings));
  const seen=new Set();
  for(const pair of settings){
   check(Array.isArray(pair)&&pair.length===2);
   const [key,val]=pair;check(typeof key==='string'&&isBackupKey(key)&&!seen.has(key)&&typeof val==='string');
   JSON.parse(val);seen.add(key);
  }
  for(const type of (a.idx.sportPhotos?['trips','recipes','sportPhotos']:['trips','recipes'])){
   const [,n]=await next(type);count(n);const items=[];
   for(let j=0;j<n;j++){
    const item=nxBackupDecode((await next('item'))[1]);check(item&&typeof item==='object'&&!Array.isArray(item));
    if(type==='sportPhotos')check(nsValidPicture(item));
    if(apply)items.push(item);
   }
   if(apply&&!rollback&&type==='trips')restored=await nxRestoreSignatures(items);
   if(apply)await (type==='trips'?nxTravelWrite(items):type==='recipes'?recipeWrite(items):nsWritePictures(items));
  }
  if(apply&&!a.idx.sportPhotos)await nsWritePictures([]);
  for(const name of a.idx.names){
   const db=apply?await (name===vault?vaultDb():pmDb()):null;
   try{
    for(const st of stores[name]){
     const [,s,n]=await next(name);check(s===st);if(st==='meta'&&!rollback)check(n===1);count(n);const keys=new Set();
     if(apply)await write(db,st,null);
     for(let j=0;j<n;j++){
      const [,key,v]=await next('row'),value=nxBackupDecode(v);
      check(typeof key==='string'&&!keys.has(key)&&value&&typeof value==='object'&&(st==='meta'?key==='config':value.id===key));
      keys.add(key);if(apply)await write(db,st,key,value);
     }
     if(apply)check(await nxIdbRequest(db.transaction(st).objectStore(st).count())===n);
    }
   }finally{db?.close()}
  }
  check(i===a.idx.parts.length);
  if(apply){
   for(const k of backupKeys())localStorage.removeItem(k);
   for(const [k,v] of settings)if(rollback||!['tb_travel_v10','tb_nexoRecipes'].includes(k))localStorage.setItem(k,v);
   if(!rollback)localStorage.setItem(nxRestoreKey,restored);
  }
 }
 let busy=false;
 async function run(file){
  if(busy)return;busy=true;
  const d=document.createElement('dialog');
  d.className='nx-archive-dialog';
  d.innerHTML='<strong></strong><progress max="100"></progress><small>Garde NEXO ouvert pendant l’opération.</small>';
  d.oncancel=e=>e.preventDefault();document.body.append(d);
  const show=(label,p)=>{
   d.firstChild.textContent=label;
   const bar=d.querySelector('progress');
   if(p==null)bar.removeAttribute('value');else bar.value=p;
  };
  let undo=null,started=false;
  try{
   d.showModal();show('Préparation…');await ready();
   const approx=1024+nxApproxSize(local())+nxApproxSize(recipeCache)+nxApproxSize(nsPictures)+nxApproxSize(nxTravelCache)+await nxIdbSize(vault)+await nxIdbSize(pm);
   if(!file){
    const names=[];
    for(const name of [vault,pm]){
     const db=await nxBackupOpenDatabase(name);
     if(db){
      try{
       const meta=await nxIdbRequest(db.transaction('meta').objectStore('meta').getAllKeys());
       if(meta.length){check(meta.length===1&&meta[0]==='config');names.push(name)}
       else{
        const st=stores[name][1];
        check(!await nxIdbRequest(db.transaction(st).objectStore(st).count()));
       }
      }finally{db.close()}
     }
    }
    const blob=await pack(records(names),names,n=>show('Compression · '+nxFmtSize(n),Math.min(96,96*n/approx)));
    show('ZIP prêt',100);
    const url=URL.createObjectURL(blob),a=document.createElement('a');
    a.href=url;a.download='NEXO_backup_'+new Date().toISOString().slice(0,10)+'.zip';
    document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),120000);
    put('nxLastBackup',new Date().toISOString());
    const date=document.getElementById('nx-last-backup-date');if(date)date.textContent=nxLastBackupLabel();
    const el=document.getElementById('nx-zip-estimate');if(el)el.textContent='ZIP préparé · '+nxFmtSize(blob.size);
    toast('ZIP prêt · '+nxFmtSize(blob.size)+' · Enregistre-le dans Fichiers');return;
   }
   show('Lecture de la sauvegarde…');
   const zip=(await file.slice(0,2).text())==='PK';
   const archive=await open(zip?file:await legacy(file,n=>show('Conversion du JSON · '+nxFmtSize(n))));
   await processArchive(archive,false,p=>show('Vérification · '+Math.round(p*100)+' %',p*40));
   const included=archive.idx.names.map(n=>n===vault?'coffre-fort':'gestionnaire de mots de passe');
   if(!confirm('Sauvegarde vérifiée du '+new Date(archive.idx.createdAt).toLocaleDateString('fr-FR')+
    '\nRemplacer les réglages, les données des modules, les voyages et les recettes'+(included.length?' ainsi que les données de ces espaces ('+included.join(', ')+')':'')+' ?\nTes voyages collaboratifs restent prioritaires sur leurs anciennes copies personnelles.\nLes coffres absents du fichier seront conservés.'))return;
   show('Copie de secours…',40);
   undo=await open(await pack(records(archive.idx.names),archive.idx.names,n=>show('Copie de secours…',40+Math.min(19,19*n/approx))));
   started=true;
   await processArchive(archive,true,p=>show('Restauration · '+Math.round(p*100)+' %',60+40*p));
   started=false;alert('Restauration terminée. NEXO va redémarrer.');location.reload();
  }catch(e){
   let msg='';console.error(e);
   if(started){
    try{await processArchive(undo,true,p=>show('Retour aux données précédentes…',p*100),true);msg=' Les données précédentes ont été rétablies.'}
    catch(err){console.error(err);msg=' Retour arrière incomplet. Conserve ta sauvegarde et vérifie tes données.'}
   }
   alert((file?'Restauration impossible. ':'Export impossible. ')+e.message+msg);
  }finally{d.close();d.remove();busy=false}
 }
 return {run,estimate,get busy(){return busy}};
})();
function backupAllData(){return nxArchives.run()}
function restoreAllDataFile(file){if(file)return nxArchives.run(file)}
function restoreAllData(){
 const input=document.createElement('input');input.type='file';input.accept='.json,.zip,application/json,application/zip';
 input.onchange=()=>restoreAllDataFile(input.files?.[0]);input.click();
}
