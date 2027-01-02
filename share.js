const NX_SHARE_WORKER='https://nexo.bwgy2wvtk9.workers.dev';
/* NEXO — partage local, enveloppe versionnée */
const nxShareIcon='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 16V3m-4 4 4-4 4 4M5 11H3v10h18V11h-2"/></svg>';
const nxShareBtn=(fn,label='')=>`<button class="btn nx-share-button" type="button" title="Exporter / partager" aria-label="Exporter / partager" onclick="${fn}">${nxShareIcon}${label}</button>`;
const nxStext=v=>typeof v==='string'?v:'';
const nxSnum=v=>Number.isFinite(Number(v))?Number(v):0;
const nxSarr=v=>Array.isArray(v)?v:[];
const nxSid=v=>/^[a-zA-Z0-9_-]{1,120}$/.test(String(v||''))?String(v):travelNewId();
const nxSimg=v=>typeof v==='string'&&/^data:image\/(jpeg|png|webp|gif);base64,[A-Za-z0-9+/=]+$/.test(v)?v:'';
const nxSurl=v=>{try{const u=new URL(v);return ['http:','https:'].includes(u.protocol)?u.href:''}catch{return ''}};
const nxSfields=(v,keys)=>Object.fromEntries(keys.map(k=>[k,nxStext(v?.[k])]));
function nxShareClean(type,d){if(['note','todo','loyalty','vehicle'].includes(type))return nxShareExtraClean(type,d);if(!d||typeof d!=='object')throw Error('Contenu invalide');if(type==='recipe'){if(typeof d.title!=='string'||!d.title.trim()||!Array.isArray(d.ingredients)||!Array.isArray(d.steps))throw Error('Recette invalide');return {id:nxSid(d.id),title:d.title,country:nxStext(d.country).slice(0,120),category:recipeCategories.some(c=>c.name===d.category)?d.category:'Autre',servings:Math.max(1,Math.min(100,nxSnum(d.servings)||2)),prepMinutes:Math.max(0,nxSnum(d.prepMinutes)),cookMinutes:Math.max(0,nxSnum(d.cookMinutes)),photo:nxSimg(d.photo),favorite:false,ingredients:d.ingredients.map(i=>({...nxSfields(i,['name','unit']),qty:nxSnum(i?.qty)})),steps:d.steps.filter(x=>typeof x==='string')}}if(type==='shopping'){if(!Array.isArray(d.items))throw Error('Liste invalide');return {items:d.items.filter(x=>typeof x?.text==='string'&&x.text.trim()).map(x=>({id:nxSid(x.id),text:x.text,done:!!x.done}))}}if(type==='travel'){if(!travelValidImport(d)||!d.name.trim())throw Error('Voyage invalide');return {id:nxSid(d.id),...nxSfields(d,['name','destination','start','end']),cover:nxSimg(d.cover),dayPlaces:Object.fromEntries(Object.entries(d.dayPlaces||{}).filter(([k,v])=>/^\d{1,3}$/.test(k)&&typeof v==='string')),steps:nxSarr(d.steps).map(x=>({id:nxSid(x?.id),...nxSfields(x,['title','time','type','place','notes']),url:nxSurl(x?.url),day:Math.max(0,Math.min(179,Math.floor(nxSnum(x?.day)))),order:nxSnum(x?.order),photos:nxSarr(x?.photos).map(nxSimg).filter(Boolean)})),bookings:nxSarr(d.bookings).map(x=>({id:nxSid(x?.id),...nxSfields(x,['title','type','date','reference']),url:nxSurl(x?.url),done:!!x?.done})),checklist:nxSarr(d.checklist).map(x=>({id:nxSid(x?.id),title:nxStext(x?.title),done:!!x?.done})),budget:nxSarr(d.budget).map(x=>({id:nxSid(x?.id),category:nxStext(x?.category),planned:nxSnum(x?.planned),actual:nxSnum(x?.actual)})),expenses:nxSarr(d.expenses).map(x=>({id:nxSid(x?.id),categoryId:nxSid(x?.categoryId),...nxSfields(x,['title','date']),amount:nxSnum(x?.amount)})),contacts:nxSarr(d.contacts).map(x=>({id:nxSid(x?.id),...nxSfields(x,['name','type','city','address','phone','email','note','website']),url:nxSurl(x?.url)})),documents:nxSarr(d.documents).filter(x=>typeof x?.data==='string'&&(/^data:application\/pdf;base64,[A-Za-z0-9+/=]+$/.test(x.data)||nxSimg(x.data))).map(x=>({id:nxSid(x.id),...nxSfields(x,['name','category','data']),size:nxSnum(x.size)}))}}throw Error('Type inconnu')}
function nxShareEnvelope(type,data){return {format:'nexo-share',version:1,type,data:nxShareClean(type,data)}}
function nxShareEncode(o){const bytes=new TextEncoder().encode(JSON.stringify(o));let s='';for(let i=0;i<bytes.length;i+=8192)s+=String.fromCharCode(...bytes.subarray(i,i+8192));return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
function nxShareDecode(s){if(s.length>10000000)throw Error('Lien trop long');const b=atob(s.replace(/-/g,'+').replace(/_/g,'/'));return JSON.parse(new TextDecoder().decode(Uint8Array.from(b,c=>c.charCodeAt(0))))}
function nxShareValidate(o){if(o?.format!=='nexo-share'||o.version!==1)throw Error('Format non reconnu');return nxShareEnvelope(o.type,o.data)}
function nxShareDialog(title,html){document.getElementById('nx-share-dialog')?.remove();const d=document.createElement('dialog');d.id='nx-share-dialog';d.className='nx-share-dialog';d.innerHTML=`<div class="row"><h2 class="grow">${esc(title)}</h2><button class="btn" aria-label="Fermer" onclick="this.closest('dialog').close()">×</button></div>${html}`;document.body.append(d);d.addEventListener('close',()=>d.remove());d.showModal();return d}
let nxShareCurrent=null,nxSharePreparedLink="";
function nxShareStart(type){try{if(type==='recipe'){const r=recipeList().find(x=>String(x.id)===recipeCurrentId);if(!r)return;nxShareOptions(nxShareEnvelope(type,r))}else if(type==='shopping'){nxShareOptions(nxShareEnvelope(type,{items:get('shopping',[])}))}else if(type==='travel')nxSharedTripMenu()}catch(e){alert(e.message)}}
async function nxShareLink(o){const d=JSON.parse(JSON.stringify(o));if(d.type==='recipe'||d.type==='loyalty')d.data.photo='';if(d.type==='vehicle')d.data.vehicle.photo='';if(d.type==='travel'){d.data.cover='';d.data.documents=[];d.data.steps.forEach(x=>x.photos=[])}const u=new URL('index.html',location.href);const raw=nxShareEncode(d);let hash='nexo-share='+raw;try{const bytes=new TextEncoder().encode(JSON.stringify(d));const compressed=new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer());let binary='';for(let i=0;i<compressed.length;i+=8192)binary+=String.fromCharCode(...compressed.subarray(i,i+8192));const short='s='+btoa(binary).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');if(short.length<hash.length)hash=short}catch{}u.hash=hash;return u.href}
async function nxShareOptionsLocal(o){nxShareCurrent=o;const link=await nxShareLink(o),large=link.length>24000;if(nxShareCurrent!==o)return;nxSharePreparedLink=link;nxShareDialog('Partager avec NEXO',`<p>Le lien permet de consulter et importer une copie. Les photos et documents sont réservés au fichier complet. Toute personne ayant le lien peut lire son contenu.</p>${large?'<p>Contenu trop volumineux pour un lien fiable : utilise le fichier.</p>':`<button class="btn primary" onclick="nxShareSendLink()">${nxShareIcon} Envoyer le lien</button><button class="btn" onclick="nxShareCopyLink()">Copier le lien</button>`}<button class="btn" onclick="nxShareSendFile()">Partager le fichier complet</button><button class="btn" onclick="nxShareDownload()">Télécharger le fichier</button>`)}
async function nxShareCopyLink(){const u=nxSharePreparedLink;try{await navigator.clipboard.writeText(u);toast('Lien copié')}catch{prompt('Copie ce lien',u)}}
async function nxShareSendLink(){const url=nxSharePreparedLink;if(navigator.share){try{await navigator.share({title:'Partagé avec NEXO',url});return}catch(e){if(e.name==='AbortError')return}}nxShareCopyLink()}
function nxShareFile(){return new File([JSON.stringify(nxShareCurrent)],'nexo-'+nxShareCurrent.type+'.nexo.json',{type:'application/json'})}
function nxShareDownload(){const f=nxShareFile();vaultSaveBlob(f,f.name)}
async function nxShareSendFile(){const f=nxShareFile();if(navigator.canShare?.({files:[f]})){try{await navigator.share({files:[f],title:'Partagé avec NEXO'});return}catch(e){if(e.name==='AbortError')return}}nxShareDownload()}
const nxShareImportIcon='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"/></svg>';
const nxSharePasteIcon='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8" y="3" width="8" height="4" rx="1"/><path d="M8 5H5v16h14V5h-3M8 12h8m-8 4h6"/></svg>';
const nxShareImportBtn=()=>`<button type="button" class="btn nx-share-import-entry" onclick="nxShareImportPrompt()">${nxShareImportIcon} Importer un partage</button>`;
function nxShareImportPrompt(){const d=nxShareDialog('Importer un partage',`<div class="nx-share-import-body"><div class="nx-share-import-symbol">${nxShareImportIcon}</div><p>Colle le lien NEXO que tu as reçu.</p><textarea class="field" id="nx-share-input" aria-label="Lien NEXO" placeholder="https://nexo…" rows="3" autocapitalize="off" autocorrect="off" spellcheck="false"></textarea><button type="button" class="btn" onclick="nxSharePaste()">${nxSharePasteIcon} Coller le lien</button><button type="button" class="btn primary" id="nx-share-import-submit" onclick="nxShareImportSubmit()">${nxShareImportIcon} Importer</button><p id="nx-share-import-status" role="status" aria-live="polite"></p><label class="btn nx-share-file-choice">Importer un fichier<input type="file" accept=".json,.zip,application/json,application/zip" hidden onchange="nxShareReadFile(this.files[0]);this.value=''"></label><small>Recettes · Voyages · Courses · Véhicules · Notes · Fidélité · To-do</small></div>`);d.classList.add('nx-share-import-dialog');}
async function nxSharePaste(){const input=document.getElementById('nx-share-input');if(!input)return;try{const value=await navigator.clipboard.readText();input.value=value.trim();document.getElementById('nx-share-import-status').textContent=value?'Lien collé.':'Le presse-papiers est vide.'}catch{document.getElementById('nx-share-import-status').textContent='iOS bloque l’accès au presse-papiers. Colle le lien manuellement dans le champ si nécessaire.'}}
async function nxShareImportSubmit(){const input=document.getElementById('nx-share-input'),btn=document.getElementById('nx-share-import-submit'),status=document.getElementById('nx-share-import-status');if(!input||!btn)return;const value=input.value.trim();if(!value){status.textContent='Colle un lien avant de continuer.';return}btn.disabled=true;status.textContent='Récupération du partage…';try{await nxShareReadLink(value)}finally{if(btn.isConnected){btn.disabled=false;status.textContent='Vérifie le lien ou réessaie.'}}}
async function nxShareReadLink(value){try{const url=new URL(value.trim());const guest=url.hash.match(/^#n=([a-f0-9]{32})\.([A-Za-z0-9_-]{22})$/);
 if(guest){const content=await nxReadPublicLink(guest[1],guest[2]);nxSharePreview(content);return}
 const cloud=url.origin===NX_SHARE_WORKER?url.pathname.match(/^\/s\/([a-f0-9]{24})$/)?.[1]:url.hash.match(/^#cloud=([a-f0-9]{24})$/)?.[1];if(cloud){const r=await fetch(NX_SHARE_WORKER+'/api/share/'+cloud,{cache:'no-store'});if(!r.ok)throw Error('Partage indisponible ou expiré');nxSharePreview(nxShareValidate(await r.json()));return;}const s=new URL(value.trim()).hash;let o;if(s.startsWith('#nexo-share='))o=nxShareDecode(s.slice(12));else if(s.startsWith('#s=')){if(s.length>1000000)throw Error('Lien trop long');const b=atob(s.slice(3).replace(/-/g,'+').replace(/_/g,'/'));const reader=new Blob([Uint8Array.from(b,c=>c.charCodeAt(0))]).stream().pipeThrough(new DecompressionStream('gzip')).getReader();const chunks=[];let total=0;try{while(true){const {done,value}=await reader.read();if(done)break;total+=value.length;if(total>8*1024*1024)throw Error('Contenu trop volumineux');chunks.push(value)}}finally{await reader.cancel().catch(()=>{})}o=JSON.parse(await new Blob(chunks).text())}else throw Error('Lien invalide');nxSharePreview(nxShareValidate(o))}catch(e){alert('Impossible de lire ce lien : '+e.message)}}
// Importateur universel local : les fichiers ZIP sont acceptés lorsqu'ils contiennent un seul JSON NEXO.
const NX_IMPORT_MAX=300*1024*1024;
async function nxImportUnzip(f){
 const b=await f.arrayBuffer(),v=new DataView(b);let e=-1;
 for(let i=b.byteLength-22;i>=Math.max(0,b.byteLength-65557);i--)if(v.getUint32(i,true)===0x06054b50&&i+22+v.getUint16(i+20,true)===b.byteLength){e=i;break}
 if(e<0||v.getUint16(e+4,true)||v.getUint16(e+6,true))throw Error('Archive ZIP invalide');
 const n=v.getUint16(e+10,true);let pos=v.getUint32(e+16,true);const matches=[];
 for(let i=0;i<n;i++){
 if(pos+46>b.byteLength||v.getUint32(pos,true)!==0x02014b50)throw Error('Archive ZIP invalide');
 const flags=v.getUint16(pos+8,true),method=v.getUint16(pos+10,true),size=v.getUint32(pos+20,true),out=v.getUint32(pos+24,true),nl=v.getUint16(pos+28,true),xl=v.getUint16(pos+30,true),cl=v.getUint16(pos+32,true),off=v.getUint32(pos+42,true);
 if(pos+46+nl+xl+cl>b.byteLength)throw Error('Archive ZIP invalide');
 const name=new TextDecoder().decode(new Uint8Array(b,pos+46,nl));pos+=46+nl+xl+cl;
 if(/\.json$/i.test(name)&&!name.startsWith('__MACOSX/')&&!name.split('/').pop().startsWith('._'))matches.push({flags,method,size,out,off,name});
 }
 if(matches.length!==1)throw Error('Le ZIP doit contenir un seul fichier JSON NEXO. Décompresse-le dans Fichiers si nécessaire.');
 const {flags,method,size,out,off,name}=matches[0];if(flags&1||out>NX_IMPORT_MAX||off+30>b.byteLength||v.getUint32(off,true)!==0x04034b50)throw Error('ZIP chiffré, invalide ou trop volumineux');
 const begin=off+30+v.getUint16(off+26,true)+v.getUint16(off+28,true);if(begin+size>b.byteLength)throw Error('ZIP incomplet');
 let blob=new Blob([new Uint8Array(b,begin,size)]);
 if(method===8){let reader;try{reader=blob.stream().pipeThrough(new DecompressionStream('deflate-raw')).getReader()}catch{throw Error('Décompresse ce ZIP dans Fichiers puis importe le JSON')};const chunks=[];let total=0;try{while(true){const {done,value}=await reader.read();if(done)break;total+=value.length;if(total>out||total>NX_IMPORT_MAX)throw Error('ZIP trop volumineux');chunks.push(value)}}finally{await reader.cancel().catch(()=>{})}blob=new Blob(chunks)}else if(method!==0)throw Error('Compression ZIP non compatible');
 if(blob.size!==out)throw Error('ZIP incomplet');return new File([blob],name.split('/').pop(),{type:'application/json'});
}
function nxImportTripPlan(existing,incoming){const ids=new Set(existing.map(t=>String(t.id))),names=new Set(existing.map(t=>JSON.stringify([recipeImportName(t.name),t.start,t.end])));const fresh=[];for(const t of incoming){const k=JSON.stringify([recipeImportName(t.name),t.start,t.end]);if((t.id&&ids.has(String(t.id)))||names.has(k))continue;fresh.push(t);if(t.id)ids.add(String(t.id));names.add(k)}return fresh}
async function nxImportTrips(incoming){
 if(!Array.isArray(incoming)||!incoming.every(t=>travelValidImport(t)&&t.name.trim()&&(!t.id||/^[a-zA-Z0-9_-]{1,120}$/.test(String(t.id)))))throw Error('Fichier de voyages invalide');
 await nxTravelStartup;await nxTravelQueue;const fresh=nxImportTripPlan(travelStore(),incoming);
 if(!fresh.length){if(incoming.length)return nxShareDuplicate('travel');throw Error('Aucun voyage dans ce fichier')}
 const d=nxShareDialog('Importation des voyages',`<div class="rx-import-summary stack"><strong>${incoming.length} voyage(s) détecté(s)</strong><div class="row"><span class="grow">Nouveaux voyages</span><strong>${fresh.length}</strong></div><div class="row"><span class="grow">Déjà présents ou en double</span><strong>${incoming.length-fresh.length}</strong></div><button class="btn primary" data-trip-confirm>Importer les ${fresh.length} nouveau(x) voyage(s)</button><button class="btn" onclick="this.closest('dialog').close()">Annuler</button></div>`);
 const btn=d.querySelector('[data-trip-confirm]');btn.onclick=async()=>{btn.disabled=true;try{await nxTravelQueue;const existing=travelStore(),pending=nxImportTripPlan(existing,incoming);if(!pending.length)return nxShareDuplicate('travel');const added=pending.map(t=>({...t,id:t.id?String(t.id):travelNewId()}));const next=[...existing,...added];await nxTravelWrite(next);nxTravelCache=next;d.close();toast(added.length+' voyage(s) importé(s)')}catch(e){alert('Import impossible : '+e.message);btn.disabled=false}};
}
async function nxShareReadFile(f){if(!f)return;try{
 const prefix=await f.slice(0,512).text();
 if((prefix.startsWith('PK')&&(await f.slice(30,39).text())==='nexo.json')||prefix.includes(BACKUP_FORMAT)||(!prefix.startsWith('PK')&&f.size>NX_IMPORT_MAX)){
  document.getElementById('nx-share-dialog')?.close();return await restoreAllDataFile(f)
 }
 if(f.size>NX_IMPORT_MAX)throw Error('Partage trop volumineux (300 Mo maximum)');
 if(/\.zip$/i.test(f.name))f=await nxImportUnzip(f);
 const o=JSON.parse(await f.text());
 if(o?.format===BACKUP_FORMAT){document.getElementById('nx-share-dialog')?.close();return await restoreAllDataFile(f)}
 if(o?.format==='nexo-recipes'){if(o.version!==1)throw Error('Version du fichier de recettes non reconnue');return await recipeImport(f)}
 if(o?.format==='nexo-travels-all'&&o.version===1)return await nxImportTrips(o.trips);
 if(o?.app==='NEXO'&&o.version===10&&o.trip)return await nxImportTrips([o.trip]);
 if(o?.format==='nexo-vehicle'){document.getElementById('nx-share-dialog')?.close();return await garageImportVehicleFile({target:{files:[f]}})}
 if(o?.format==='nexo-vault'){if(!confirm('Restaurer le coffre chiffré depuis ce fichier ?'))return;document.getElementById('nx-share-dialog')?.close();return await vaultRestore(f)}
 if(o?.format==='nexo-password-manager-backup'){document.getElementById('nx-share-dialog')?.close();return await pmImport(f)}
 if(f.size>30*1024*1024)throw Error('Fichier de partage trop volumineux');nxSharePreview(nxShareValidate(o));
 }catch(e){alert('Import impossible : '+e.message)}}
function nxSharePreview(o){
 nxShareCurrent=o;
 if(o.type==='travel' && nxTravelReady){
  const local=travelStore().find(x=>String(x.id)===o.data.id);
  if(local)return nxTripReview(local,o.data);
 }
 const d=o.data;const line=(a)=>`<ul>${a.map(x=>`<li>${esc(String(x))}</li>`).join('')}</ul>`;let html='';if(o.type==='recipe')html=`<h3>${esc(d.title)}</h3>${d.photo?`<img class="nx-recipe-hero" src="${d.photo}">`:''}<p>${esc([d.country,d.servings+' personnes',(d.prepMinutes+d.cookMinutes)+' min'].filter(Boolean).join(' · '))}</p><h3>Ingrédients</h3>${line(d.ingredients.map(i=>[i.qty||'',i.unit,i.name].filter(Boolean).join(' ')))}<h3>Préparation</h3>${line(d.steps)}`;else if(o.type==='shopping')html=`<div class="nx-shopping-import-summary"><h3>Liste de courses</h3><p>${d.items.length} article${d.items.length===1?'':'s'} à importer</p></div><fieldset class="nx-shopping-import-mode"><legend>Mode d’importation</legend><label class="nx-share-check"><input name="nx-shopping-mode" type="radio" value="merge" checked>Fusionner avec ma liste</label><label class="nx-share-check"><input name="nx-shopping-mode" id="nx-share-replace" type="radio" value="replace">Remplacer ma liste</label></fieldset>`;else if(o.type!=='travel')html=nxShareExtraPreview(o);else html=`<h3>${esc(d.name)}</h3><p>${esc(d.destination)} · ${esc(d.start)} – ${esc(d.end)}</p>${[['Planning',d.steps.map(x=>[x.day+1,x.time,x.title,x.place,x.notes].join(' · '))],['Réservations',d.bookings.map(x=>[x.title,x.date,x.reference].join(' · '))],['Checklist',d.checklist.map(x=>x.title)],['Budget',d.budget.map(x=>x.category+' : '+x.planned+' €')],['Contacts',d.contacts.map(x=>[x.name,x.phone,x.email].join(' · '))],['Documents',d.documents.map(x=>x.name)]].filter(x=>x[1].length).map(x=>`<h3>${x[0]}</h3>${line(x[1])}`).join('')}`;nxShareDialog('Un partage NEXO',html+`<button class="btn primary" onclick="nxShareCommit()">Importer dans NEXO</button><button class="nx-accent-action btn" onclick="nxShareDownload()">Enregistrer le fichier</button><small>Sur iPhone, Safari et NEXO installé peuvent avoir des stockages distincts. Importe le lien ou le fichier depuis ton application si nécessaire.</small>`)}
function nxShareDuplicate(type){const labels={recipe:'Cette recette est déjà présente dans ton carnet.',travel:'Ce voyage est déjà présent dans NEXO.',vehicle:'Ce véhicule est déjà présent dans ton garage.',note:'Cette note est déjà présente.',loyalty:'Cette carte de fidélité est déjà présente.',todo:'Toutes les tâches de ce partage sont déjà présentes.',shopping:'Tous les articles de ce partage sont déjà présents.'};nxShareCurrent=null;if(/^#(?:n=|cloud=|s=|nexo-share=)/.test(location.hash)){try{history.replaceState(null,'',location.pathname+location.search)}catch{}}nxShareDialog('Déjà présent',`<div class="nx-share-duplicate"><div class="nx-share-duplicate-icon" aria-hidden="true">!</div><p>${esc(labels[type]||'Ce contenu est déjà présent.')}</p><small>Aucune donnée n’a été modifiée.</small><button type="button" class="btn primary" onclick="this.closest('dialog').close()">Quitter</button></div>`);}
const nxShareItemKey=x=>String(x.text||'').trim().toLocaleLowerCase('fr');
function nxShareAllItemsPresent(a,b){const keys=new Set(a.map(nxShareItemKey));return b.length>0&&b.every(x=>keys.has(nxShareItemKey(x)));}
async function nxShareCommit(){try{const o=nxShareValidate(nxShareCurrent),d=o.data;if(o.type==='recipe'){await recipeEnsureReady();const a=recipeList();if(!recipeImportPlan(a,[d]).fresh.length)return nxShareDuplicate('recipe');await recipeStore([d,...a]);document.getElementById('nx-share-dialog')?.close();openTool('recipes');recipeView(d.id)}else if(o.type==='shopping'){const replace=!!document.getElementById('nx-share-replace')?.checked;if(!replace&&nxShareAllItemsPresent(get('shopping',[]),d.items))return nxShareDuplicate('shopping');if(replace&&!confirm('Les articles de ta liste actuelle seront supprimés et remplacés par la liste importée. Continuer ?'))return;const a=replace?[]:get('shopping',[]),keys=new Set(a.map(x=>x.text.trim().toLocaleLowerCase('fr')));for(const x of d.items){const k=x.text.trim().toLocaleLowerCase('fr');if(!keys.has(k)){a.push({...x,id:travelNewId()});keys.add(k)}}put('shopping',a);document.getElementById('nx-share-dialog')?.close();openTool('shopping')}else if(o.type!=='travel'){await nxShareExtraCommit(o);return}else{await nxTravelStartup;await nxTravelQueue;const a=travelStore();const local=a.find(x=>String(x.id)===d.id);if(local)return nxTripReview(local,d);const next=[...a,d];await nxTravelWrite(next);nxTravelCache=next;document.getElementById('nx-share-dialog')?.close();openTool('travel');travelOpen(d.id)}toast('Importation réussie')}catch(e){alert('Import impossible : '+e.message)}}
function nxShareFromLocation(){if(location.hash.startsWith('#n=')||location.hash.startsWith('#nexo-share=')||location.hash.startsWith('#s=')||location.hash.startsWith('#cloud='))nxShareReadLink(location.href)}
window.addEventListener('load',nxShareFromLocation);window.addEventListener('hashchange',nxShareFromLocation);
function nxRecipeFilterIcon(c){const paths={all:'<path d="M4 4h16v16H4zM8 4v16"/>',favorites:'<path d="m12 20-8-8a5 5 0 0 1 8-6 5 5 0 0 1 8 6z"/>',Entrée:'<path d="M3 12h18a9 9 0 0 1-18 0ZM8 9l2-5m3 5 3-6"/>',Plat:'<path d="M4 9h16v11H4zM2 9h20M8 5h8"/>',Dessert:'<path d="m3 12 16-8 2 16H3zM3 16h18"/>',Cocktail:'<path d="M3 4h18l-9 10zM12 14v7m-5 0h10"/>',Boisson:'<path d="M4 5h13v9a6 6 0 0 1-13 0zM17 7h3a3 3 0 0 1 0 6h-3"/>',Autre:'<path d="M4 4h16v16H4zM8 9h8m-8 5h8"/>'};return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[c]||paths.Autre}</svg>`}


function nxShareOptions(o){
 if(o.type==='travel')return nxSharedTripMenu();
 if(o.type==='note'&&nxTripToken()){
  nxShareCurrent=o;
  nxShareDialog('Partager la note',`<button class="btn" onclick="nxConnectSendShare('copy')">Envoyer une copie</button><button class="btn" onclick="nxConnectSendShare('collab')">Collaborer avec des amis</button><button class="btn" onclick="nxShareLinkOptions(nxShareCurrent)">Partager par lien</button>`);return;
 }
 nxShareLinkOptions(o);
}
function nxShareLinkOptions(o){nxShareCurrent=o;nxSharePreparedLink='';nxShareDialog('Partager avec NEXO',`<p>Le lien court transmet les éléments sélectionnés, photos comprises, à Cloudflare pendant 30 jours. Toute personne possédant le lien peut les consulter.</p><button class="nx-accent-action btn primary" onclick="nxShareCloudCreate()">${nxShareIcon} Créer le lien court</button><button class="btn" onclick="nxShareOptionsLocal(nxShareCurrent)">Lien local sans photos</button><button class="btn" onclick="nxShareSendFile()">Partager le fichier complet</button>`)}
const NX_LINK_API='https://nexo-api.bwgy2wvtk9.workers.dev/links';
function nxLinkEncode(bytes){
 let text='';
 for(let i=0;i<bytes.length;i+=8192)text+=String.fromCharCode(...bytes.subarray(i,i+8192));
 return btoa(text).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
}
function nxLinkBytes(text){
 const raw=atob(text.replace(/-/g,'+').replace(/_/g,'/'));
 const bytes=new Uint8Array(raw.length);
 for(let i=0;i<bytes.length;i++)bytes[i]=raw.charCodeAt(i);
 return bytes;
}
async function nxCreatePublicLink(o){
 const bytes=new TextEncoder().encode(JSON.stringify(o));
 if(bytes.length>5000000)throw Error('Le partage par lien est limité à 5 Mo.');
 const secret=crypto.getRandomValues(new Uint8Array(16));
 const iv=crypto.getRandomValues(new Uint8Array(12));
 const key=await crypto.subtle.importKey('raw',secret,'AES-GCM',false,['encrypt']);
 const sealed=await crypto.subtle.encrypt({name:'AES-GCM',iv},key,bytes);
 const packed=new Uint8Array(iv.length+sealed.byteLength);packed.set(iv);packed.set(new Uint8Array(sealed),iv.length);
 const r=await fetch(NX_LINK_API,{method:'POST',headers:{'Content-Type':'text/plain'},body:nxLinkEncode(packed),credentials:'omit',cache:'no-store'});
 if(!r.ok)throw Error(r.status===429?'Trop de liens créés. Réessaie dans quelques minutes.':'Création du lien indisponible.');
 const {code}=await r.json();
 if(!/^[a-f0-9]{32}$/.test(code))throw Error('Lien non valide.');
 const app=new URL('./',location.href);
 app.hash='n='+code+'.'+nxLinkEncode(secret);
 return {url:app.href};
}
async function nxReadPublicLink(code,secret){
 const r=await fetch(NX_LINK_API+'/'+code,{credentials:'omit',cache:'no-store'});
 if(!r.ok)throw Error(r.status===404?'Lien indisponible ou expiré.':'Impossible de récupérer le partage.');
 const packed=nxLinkBytes(await r.text());
 const key=await crypto.subtle.importKey('raw',nxLinkBytes(secret),'AES-GCM',false,['decrypt']);
 const plain=await crypto.subtle.decrypt({name:'AES-GCM',iv:packed.subarray(0,12)},key,packed.subarray(12));
 return nxShareValidate(JSON.parse(new TextDecoder().decode(plain)));
}
async function nxShareCloudCreate(){
 const o=nxShareCurrent;
 const btn=document.querySelector('#nx-share-dialog [data-method="link"], #nx-share-dialog [onclick="nxShareCloudCreate()"]');
 if(btn)btn.disabled=true;
 try{
 const result=await nxCreatePublicLink(o);
 if(nxShareCurrent!==o)return;nxSharePreparedLink=result.url;nxShareDialog('Lien prêt à partager',`<div class="nx-share-ready-content"><div class="nx-share-ready-symbol" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/></svg></div><p class="nx-share-ready-intro">Ton lien a été créé avec succès.</p><div class="nx-share-ready-url"><span>Lien de partage</span><p>${esc(result.url)}</p></div><button class="btn primary" onclick="nxShareSendLink()">${nxShareIcon} Envoyer le lien</button><button class="btn" onclick="nxShareCopyLink()"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></svg> Copier le lien</button><small>Valable 30 jours · Toute personne ayant le lien peut consulter le contenu.</small></div>`).classList.add('nx-share-ready')}catch(e){alert(e.message+' — tu peux toujours partager le fichier complet.')}finally{if(btn)btn.disabled=false}}

/* 2.8.210 — partage étendu, données filtrées avant import */
function nxShareExtraClean(type,d){
 if(!d||typeof d!=='object')throw Error('Contenu invalide');
 const safeId=x=>nxSid(x), text=(x,k)=>nxSfields(x,k), positive=x=>Math.max(0,nxSnum(x));
 if(type==='todo'){if(!Array.isArray(d.items))throw Error('Liste invalide');return {items:d.items.filter(x=>typeof x?.text==='string'&&x.text.trim()).map(x=>({id:safeId(x.id),text:x.text,done:!!x.done}))};}
 if(type==='note'){if(!nxStext(d.title)&&!nxStext(d.body))throw Error('Note vide');const note={id:safeId(d.id),...text(d,['title','body','created'])};if(Array.isArray(d.checks))note.checks=note.body.split('\n').map((_,i)=>d.checks[i]===true);return note;}
 if(type==='loyalty'){if(!nxStext(d.name).trim())throw Error('Carte invalide');return {id:safeId(d.id),...text(d,['name','number','format']),photo:nxSimg(d.photo),star:false};}
 if(type==='vehicle'){const v=d.vehicle;if(!v||!nxStext(v.name).trim()||!['voiture','moto','scooter'].includes(v.type))throw Error('Véhicule invalide');const plans=nxSarr(d.plans).slice(0,500).map(p=>({id:safeId(p.id),...text(p,['name','nextDate']),months:positive(p.months),kmInterval:positive(p.kmInterval),nextKm:positive(p.nextKm)}));const records=nxSarr(d.records).slice(0,10000).map(r=>({id:safeId(r.id),...text(r,['name','date','planId','provider','garage','notes']),km:positive(r.km),cost:positive(r.cost)}));if(new Set(plans.map(p=>p.id)).size!==plans.length||new Set(records.map(r=>r.id)).size!==records.length)throw Error('Identifiants en double');return {vehicle:{id:safeId(v.id),...text(v,['name','type','brand','model','year','plate','bought','notes']),km:positive(v.km),photo:nxSimg(v.photo)},plans,records};}
 throw Error('Type inconnu');
}
function nxShareExtra(type,id){try{let d;if(type==='todo')d={items:get('tasks',[])};if(type==='note')d=get('notes',[]).find(x=>x.id===id);if(type==='loyalty')d=nxRead('nexoLoyalty').find(x=>x.id===id);if(type==='vehicle'){const v=garageVehicles().find(x=>x.id===id);if(!v)return;nxShareDialog('Partager le véhicule',`<p>Choisis les informations à transmettre.</p><label class="nx-share-check"><input type="checkbox" id="nx-v-history" checked>Entretiens et historique (coûts compris)</label><label class="nx-share-check"><input type="checkbox" id="nx-v-private">Immatriculation et notes du véhicule</label><label class="nx-share-check"><input type="checkbox" id="nx-v-photo" checked>Photo</label><p>Les dépenses du module Finances ne sont pas incluses. Les interventions peuvent contenir des notes privées.</p><button class="btn primary" onclick="nxShareVehicleConfirm('${nxSid(id)}')">Continuer</button>`);return;}if(!d)return;nxShareOptions(nxShareEnvelope(type,d));}catch(e){alert(e.message)}}
function nxShareVehicleConfirm(id){const v=garageVehicles().find(x=>x.id===id);if(!v)return;const priv=document.getElementById('nx-v-private').checked,history=document.getElementById('nx-v-history').checked,photo=document.getElementById('nx-v-photo').checked;nxShareOptions(nxShareEnvelope('vehicle',{vehicle:{...v,plate:priv?v.plate:'',notes:priv?v.notes:'',photo:photo?v.photo:''},plans:history?garagePlansFor(id):[],records:history?garageRecordsFor(id):[]}));}
function nxShareExtraPreview(o){const d=o.data;const img=x=>x?`<img class="nx-recipe-hero" src="${x}" alt="Photo partagée">`:'';if(o.type==='note')return `<h3>${esc(d.title||'Note')}</h3>${noteMarkup(d,true)}`;if(o.type==='todo')return `<h3>To-do list</h3>${d.items.map((x,i)=>`<label class="nx-share-check"><input type="checkbox" ${x.done?'checked':''} onchange="nxShareCurrent.data.items[${i}].done=this.checked">${esc(x.text)}</label>`).join('')}`;if(o.type==='loyalty')return `<h3>${esc(d.name)}</h3>${img(d.photo)}<p>${esc(d.number)}</p><p>Carte de fidélité · ${esc(d.format)}</p>`;return `<h3>${esc(d.vehicle.name)}</h3>${img(d.vehicle.photo)}<p>${esc(d.vehicle.brand)} ${esc(d.vehicle.model)} · ${fmt(d.vehicle.km)} km</p><p>${d.plans.length} entretien(s) suivi(s) · ${d.records.length} intervention(s)</p>`;}
async function nxShareExtraCommit(o){const d=o.data;const close=()=>document.getElementById('nx-share-dialog')?.close();if(o.type==='todo'){const a=get('tasks',[]);if(nxShareAllItemsPresent(a,d.items))return nxShareDuplicate('todo');const keys=new Set(a.map(x=>x.text.trim().toLocaleLowerCase('fr')));for(const x of d.items){const k=x.text.trim().toLocaleLowerCase('fr');if(!keys.has(k)){a.push({...x,id:travelNewId()});keys.add(k)}}put('tasks',a);close();openTool('todo');}else if(o.type==='note'||o.type==='loyalty'){const key=o.type==='note'?'notes':'nexoLoyalty',a=get(key,[]);if(a.some(x=>x.id===d.id))return nxShareDuplicate(o.type);put(key,[d,...a]);close();openTool(o.type==='note'?'notes':'loyalty');}else{const v=d.vehicle,a=garageVehicles();if(a.some(x=>x.id===v.id))return nxShareDuplicate('vehicle');const oldPlans=garagePlans(),oldRecords=garageRecords(),map=new Map(d.plans.map(p=>[p.id,garageUid()]));const plans=d.plans.map(p=>({...p,id:map.get(p.id),vehicleId:v.id})),records=d.records.map(r=>({...r,id:garageUid(),vehicleId:v.id,planId:map.get(r.planId)||''}));try{put('garageVehicles',[...a,v]);put('garagePlans',[...oldPlans,...plans]);put('garageRecords',[...oldRecords,...records]);}catch(e){try{put('garageVehicles',a);put('garagePlans',oldPlans);put('garageRecords',oldRecords)}catch{}throw e;}close();openTool('garage-auto');garageOpen(v.id);}toast('Importation réussie');}

// Un partage est une copie sans historique commun. Les différences sont proposées avant écriture.
const nxTripGroups={steps:'Activités',bookings:'Réservations',checklist:'Checklist',budget:'Budget',expenses:'Dépenses',contacts:'Contacts',documents:'Documents'};
function nxTripChanges(local,remote){
 const old=nxShareClean('travel',local), changes=[], counts={}, same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 let unchanged=0,localOnly=0;
 function add(group,label,apply,fresh=false){
  const row=counts[group]??={created:0,edited:0};
  row[fresh?'created':'edited']++;
  changes.push({group,label,apply,fresh});
 }
 for(const [key,name] of Object.entries({name:'Nom',destination:'Destination',cover:'Couverture'})){
  if(remote[key]!==old[key] && (remote[key]||key==='name'))
   add('Voyage',key==='cover'?name:name+' · '+remote[key],t=>t[key]=remote[key]);
 }
 if(remote.start!==old.start||remote.end!==old.end)
  add('Voyage','Dates · '+remote.start+' – '+remote.end,t=>{t.start=remote.start;t.end=remote.end});
 for(const [day,place] of Object.entries(remote.dayPlaces)){
  if(place && old.dayPlaces[day]!==place)
   add('Lieux','Jour '+(Number(day)+1)+' · '+place,t=>t.dayPlaces[day]=place,!old.dayPlaces[day]);
 }
 for(const [key,group] of Object.entries(nxTripGroups)){
  const byId=new Map(old[key].map((x,i)=>[x.id,i])),seen=new Set();
  for(const item of remote[key]){
   if(seen.has(item.id))continue;
   seen.add(item.id);
   const i=byId.get(item.id), prev=old[key][i];
   const label=item.title||item.name||item.category||group;
   if(!prev){add(group,label,t=>t[key].push(item),true);continue}
   const patch={};
   for(const [field,value] of Object.entries(item)){
    if(field==='photos'){
     const more=value.filter(photo=>!prev.photos.includes(photo));
     if(more.length)patch.photos=[...nxSarr(local.steps[i].photos),...new Set(more)];
    }else if(!same(value,prev[field]))patch[field]=value;
   }
   if(!Object.keys(patch).length){unchanged++;continue}
   add(group,label,t=>t[key][i]={...t[key][i],...patch});
  }
  localOnly+=old[key].filter(x=>!seen.has(x.id)).length;
 }
 function merge(skip=new Set()){
  const t={...local,dayPlaces:{...local.dayPlaces}};
  for(const key of Object.keys(nxTripGroups))t[key]=[...nxSarr(local[key])];
  changes.forEach((c,i)=>{if(!skip.has(i))c.apply(t)});
  const days=travelDateDays(t.start,t.end);
  if(t.steps.some(x=>x.day>=days)||Object.keys(t.dayPlaces).some(day=>Number(day)>=days))
   throw Error('Certaines activités ou localisations seraient hors du séjour. Vérifie les dates et les jours sélectionnés.');
  return t;
 }
 return {counts,changes,unchanged,localOnly,merge};
}
function nxTripReview(local,remote){
 const plan=nxTripChanges(local,remote), snapshot=JSON.stringify(local);
 const rows=Object.entries(plan.counts).map(([name,n])=>`<tr><th scope="row">${name}</th><td>${n.created||'–'}</td><td>${n.edited||'–'}</td></tr>`).join('');
 const details=plan.changes.map((c,i)=>c.fresh?'':`<label class="nx-share-check"><input type="checkbox" checked data-update="${i}"><span>${c.group} · ${esc(c.label)}</span></label>`).join('');
 const dialog=nxShareDialog('Voyage déjà présent',`
 <h3 style="overflow-wrap:anywhere">${esc(local.name)}</h3>
 ${rows?`<table class="nx-trip-diff"><thead><tr><th>Rubrique</th><th>Ajouts</th><th>Modifs</th></tr></thead><tbody>${rows}</tbody></table>`:'<p>Aucun ajout ni changement à fusionner.</p>'}
 <small>${plan.unchanged} élément(s) identique(s) · ${plan.localOnly} élément(s) uniquement sur cet appareil</small>
 ${details?`<details class="nx-trip-options"><summary>Choisir les modifications</summary><p>Décoche un élément pour garder ta version.</p>${details}</details>`:''}
 ${rows?`<p>La fusion ajoute les nouveautés et applique les modifications cochées. Les éléments absents du partage restent sur ton appareil.</p><button class="btn primary" data-mode="merge">Fusionner</button>`:''}
 <button class="btn" data-mode="replace">Remplacer le voyage</button>
 <button class="btn" data-cancel>Annuler</button>
 <button class="nx-accent-action btn" onclick="nxShareDownload()">Enregistrer le fichier reçu</button>`);
 dialog.querySelector('[data-cancel]').onclick=()=>dialog.close();
 for(const button of dialog.querySelectorAll('[data-mode]'))button.onclick=async()=>{
  if(dialog.dataset.busy)return;
  const replace=button.dataset.mode==='replace';
  if(replace&&!confirm('Remplacer tout le voyage par la copie reçue ? Tous les éléments absents du partage seront supprimés, y compris tes ajouts, photos et documents. Cette action est définitive.'))return;
  dialog.dataset.busy='1';
  try{
   const skip=new Set([...dialog.querySelectorAll('[data-update]:not(:checked)')].map(e=>Number(e.dataset.update)));
   if(!replace&&skip.size===plan.changes.length){dialog.close();return}
   const result=replace?remote:plan.merge(skip);
   await nxTravelQueue;
   if(!dialog.open)return;
   const all=travelStore(),index=all.findIndex(t=>String(t.id)===remote.id);
   if(index<0||JSON.stringify(all[index])!==snapshot)throw Error('Le voyage a changé. Ouvre à nouveau le partage.');
   const next=all.slice();next[index]=result;
   const write=nxTravelQueue.then(()=>{
  if(!active()||current!==travelStore())throw Error('La version locale a changé.');
  return nxTravelWrite(next);
 });
   nxTravelQueue=write.catch(()=>{});
   await write;
   nxTravelCache=next;
   dialog.close();nxShareCurrent=null;
   openTool('travel');travelOpen(result.id);toast(replace?'Voyage remplacé':'Voyage fusionné');
  }catch(e){alert('Import impossible : '+e.message)}
  finally{delete dialog.dataset.busy}
 };
}

async function nxConnectRequest(path,body){const token=localStorage.getItem('nexo.connect.session.v1');if(!token)throw Error('Connecte-toi à NEXO');const r=await fetch('https://nexo-api.bwgy2wvtk9.workers.dev'+path,{method:body===undefined?'GET':'POST',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},body:body===undefined?undefined:JSON.stringify(body),cache:'no-store',signal:AbortSignal.timeout(body?.action==='read'||body?.action==='snapshot'?30000:body===undefined?10000:60000)});
 if(r.status>=500)throw Object.assign(Error('Service temporairement indisponible.'),{network:true});
 if(r.status===401){++nxOfflineSync;await nxOfflinePrune(token,new Set());await nxOfflinePrune(token,new Set(),null,'notes');throw Object.assign(Error('Session expirée.'),{denied:true})}
 const d=await r.json();if(r.status===403&&['read','snapshot'].includes(body?.action))throw Object.assign(Error('Accès retiré ou partage supprimé.'),{denied:true});if(r.status===413)throw Error('Envoi trop volumineux. Limite de 5 Mo par voyage NEXO Connect.');if(!r.ok&&d.error==='conflict')throw Object.assign(Error('Nouvelle modification distante.'),{conflict:true});if(!r.ok)throw Error(d.error==='conflict'?'Une autre personne a modifié la note. Ton texte est conservé dans cet éditeur.':d.error||'Service indisponible');return d}
async function nxConnectSendShare(mode){const o=nxShareCurrent;try{const {friends}=await nxConnectRequest('/friends');const d=nxShareDialog('Choisir les amis','');const form=document.createElement('form');form.className='stack';
const search=document.createElement('input');search.type='search';search.className='field';
search.placeholder='Rechercher un ami…';search.setAttribute('aria-label','Rechercher un ami');
form.append(search);
const normalize=v=>v.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const empty=document.createElement('p');empty.textContent='Aucun ami disponible.';
form.append(empty);
search.oninput=()=>{
 let count=0;
 for(const row of form.querySelectorAll('[data-friend]')){
  const match=normalize(row.dataset.friend).includes(normalize(search.value));
  row.style.display=match?'grid':'none';if(match)count++;
 }
 empty.style.display=count?'none':'';
};
for(const f of friends.filter(x=>x.accepted)){
 const row=document.createElement('div');row.dataset.friend=f.username;row.className='stack';form.append(row);const label=document.createElement('label'),check=document.createElement('input');check.type='checkbox';check.value=f.id;label.append(check,document.createTextNode(' '+f.username));row.append(label);if(mode==='collab'){const role=document.createElement('select');role.className='field';role.dataset.uid=f.id;for(const [v,t] of [['edit','Modification'],['read','Lecture seule']]){const opt=document.createElement('option');opt.value=v;opt.textContent=t;role.append(opt)}row.append(role)}}search.oninput();const submit=document.createElement('button');submit.className='btn primary';submit.textContent='Partager';form.append(submit);d.append(form);form.onsubmit=async e=>{e.preventDefault();const members=[...form.querySelectorAll('input:checked')].map(x=>({id:x.value,role:[...form.querySelectorAll('select')].find(y=>y.dataset.uid===x.value)?.value||'read'}));if(!members.length)return alert('Choisis un ami');submit.disabled=true;try{const trip=o.type==='travel';
const move=trip&&mode==='collab';
const body={action:'create',kind:trip?'trips':'notes',mode,payload:o.data,members};
if(trip)nxCheckTripSize(body);
const result=move?await nxMoveToCollaboration(o,body):await nxConnectRequest('/shares/action',body);
if(!result){submit.disabled=false;return}
d.close();
if(mode==='collab'){
 if(trip){await travelList();await nxOpenTrip(result.id,!result.existing)}
 else nxConnectOpenNote(result.id)
}else toast('Copie envoyée')}catch(e){alert(e.message);submit.disabled=false}}}catch(e){alert(e.message)}}
async function nxConnectSharedNotes(){try{const {shares}=await nxConnectRequest('/shares');const d=nxShareDialog('Notes partagées','');for(const s of shares.filter(x=>x.kind==='notes')){const b=document.createElement('button');b.className='btn';b.textContent=(s.mode==='copy'?'Copie':'Note collaborative')+' · '+new Date(s.updated).toLocaleString('fr-FR');b.onclick=()=>nxConnectOpenNote(s.id);d.append(b)}if(!d.querySelector('button:not([aria-label])'))d.append(document.createTextNode('Aucune note partagée'))}catch(e){alert(e.message)}}
async function nxConnectOpenNote(id){try{const token=nxTripToken();let state=await nxReadTrip(id,token,'notes');if(token!==nxTripToken()||state.kind!=='notes')return;if(!state.offline)try{const me=await nxConnectRequest('/me');const key='nx.connect.seen.'+me.user.id;const seen=JSON.parse(localStorage.getItem(key)||'[]');if(!seen.includes(id)){seen.push(id);localStorage.setItem(key,JSON.stringify(seen));window.dispatchEvent(new Event('nx-share-seen'))}}catch{}if(state.mode==='copy'){const note={...state.payload,id:crypto.randomUUID()};nxSharePreview(nxShareEnvelope('note',note));return}state.payload=nxCleanShared('notes',state.payload);
state.token=token;state.base=structuredClone(state.base||state.payload);
const d=nxShareDialog('Note collaborative','');const people=document.createElement('p'),title=document.createElement('input'),body=document.createElement('textarea'),status=document.createElement('p'),save=document.createElement('button');title.className=body.className='field';body.rows=10;title.value=state.payload.title||'';body.value=state.payload.body||'';save.className='btn primary';save.textContent='Enregistrer';const editable=nxCanEdit(state.role);title.readOnly=body.readOnly=!editable;save.hidden=!editable;const manage=document.createElement('button');manage.className='btn';manage.setAttribute('aria-label','Collaborateurs');manage.title='Collaborateurs';manage.style.cssText='align-self:flex-end;width:48px;height:44px;padding:8px;display:grid;place-items:center';manage.innerHTML=nxCollaboratorsIcon();manage.onclick=()=>nxConnectMembers(id,d);const checklist=document.createElement('div');checklist.className='stack';people.hidden=true;d.append(manage,title,body,checklist,save,status);let dirty=false,running=false,checks=null;function drawChecklist(){checks=Array.isArray(state.payload.checks)?state.payload.checks.slice():null;body.hidden=checks!==null;checklist.hidden=checks===null;checklist.replaceChildren();if(checks===null)return;const lines=body.value.split('\n');checks=lines.map((_,i)=>!!checks[i]);const progress=document.createElement('p');progress.className='small';const refresh=()=>progress.textContent=checks.filter(Boolean).length+' / '+checks.length+' ✓';checklist.append(progress);const renderRows=()=>{checklist.replaceChildren(progress);lines.forEach((line,i)=>{const row=document.createElement('div');row.className='row';const cb=document.createElement('input');cb.type='checkbox';cb.checked=checks[i];cb.disabled=!nxCanEdit(state.role);cb.onchange=()=>{checks[i]=cb.checked;dirty=true;refresh()};const input=document.createElement('input');input.className='field grow';input.value=line;input.readOnly=!nxCanEdit(state.role);input.oninput=()=>{lines[i]=input.value;body.value=lines.join('\n');dirty=true};row.append(cb,input);if(nxCanEdit(state.role)){const del=document.createElement('button');del.className='btn danger';del.textContent='×';del.onclick=()=>{lines.splice(i,1);checks.splice(i,1);body.value=lines.join('\n');dirty=true;renderRows()};row.append(del)}checklist.append(row)});if(nxCanEdit(state.role)){const add=document.createElement('button');add.className='btn';add.textContent='+ Ajouter un élément';add.onclick=()=>{lines.push('');checks.push(false);body.value=lines.join('\n');dirty=true;renderRows()};checklist.append(add)}refresh()};renderRows()}drawChecklist();title.oninput=body.oninput=()=>{dirty=true};
 const resolve=document.createElement('button');resolve.className='btn';d.append(resolve);
 const cloud=document.createElement('button');cloud.className='btn';cloud.style.cssText='display:flex;align-items:center;gap:8px;justify-content:center';
 status.setAttribute('role','status');status.className='small';d.insertBefore(cloud,status);
 function showStatus(){
  state.offline=navigator.onLine===false||state.offline;
  const color={offline:'#929fac',conflict:'#e34b4b',waiting:'#ed9222',done:'#16a34a'}[nxSyncCloud(state)];
  cloud.innerHTML='<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="'+color+'" stroke-width="2" stroke-linecap="round"><path d="M6 19a5 5 0 0 1-.7-9.95 7 7 0 0 1 13.45 1.05A4.5 4.5 0 0 1 18 19Z"/>'+(nxSyncCloud(state)==='done'?'<path d="m9 13 2 2 4-5"/>':'')+'</svg>';
  cloud.append(document.createTextNode(nxCloudLabel(state)));
  manage.style.display=state.offline?'none':'grid';
  resolve.style.display=state.conflict?'':'none';resolve.textContent='Résoudre le conflit';
  save.style.display=nxCanEdit(state.role)?'':'none';
  title.readOnly=body.readOnly=!nxCanEdit(state.role);
 }
 function fill(payload){
  state.payload=payload;title.value=payload.title;body.value=payload.body;drawChecklist();
 }
 const notify=e=>{
  state.typing=dirty;
  if(!nxApplySync(state,e.detail))return;
  if(state.revoked){d.close();toast('Accès retiré');return}
  if(e.detail.payload&&(!dirty||!nxCanEdit(state.role))){dirty=false;fill(e.detail.payload)}
  showStatus();
 };
 window.addEventListener('nx-sync-state',notify);
 save.onclick=async()=>{
  if(running||!nxCanEdit(state.role))return;
  running=true;save.disabled=true;
  const payload={...state.payload,title:title.value,body:body.value,...(checks!==null?{checks:checks.slice()}:{})};
  dirty=false;
  try{
   await nxStage(state,payload);
   state.payload=payload;status.textContent='';showStatus();
   nxSyncOne(id,token);
  }catch(e){dirty=true;status.textContent='Non enregistré. '+e.message}
  finally{running=false;save.disabled=false}
 };
 const poll=async()=>{
  if(!d.isConnected||!d.open||token!==nxTripToken()){clearInterval(timer);if(d.open)d.close();return}
  if(running||document.hidden)return;
  if(navigator.onLine===false){state.offline=true;showStatus();return}
  if(state.stamp){if(!state.conflict)nxSyncOne(id,token);return}
  running=true;
  try{
   const next=await nxTripAction('read',id,{rev:state.rev,role:state.role});
   state.offline=false;
   if(next.payload){
    const value=nxCleanShared('notes',next.payload);
    await nxOfflineSave(id,next.rev,value,token,next.role,'notes');
    state.role=next.role;
    if(!dirty){state.rev=next.rev;state.base=structuredClone(value);fill(value);status.textContent=''}
    else status.textContent='Nouvelle version disponible. Ton brouillon est conservé.';
   }
  }catch(e){
   if(e.denied){await nxOfflinePrune(token,null,id);d.close();toast(e.message)}
   else if(nxUnavailable(e))state.offline=true;
   else status.textContent=e.message;
  }finally{running=false;showStatus()}
 };
 resolve.onclick=cloud.onclick=()=>{if(navigator.onLine===false)return toast('Reconnexion nécessaire');if(state.stamp)nxSyncOne(id,token,true);else poll()};
 const timer=setInterval(poll,10000);
 const update=()=>{if(navigator.onLine===false){state.offline=true;showStatus()}else poll()};
 const events=['online','offline','nx-account-change'];
 events.forEach(name=>window.addEventListener(name,update));
 d.addEventListener('close',()=>{
  clearInterval(timer);window.removeEventListener('nx-sync-state',notify);
  events.forEach(name=>window.removeEventListener(name,update));
  if(!state.offline&&token===nxTripToken())nxTripAction('away',id).catch(()=>{});
  if(document.querySelector('.nx-shared-notes'))drawNotes();
 });
 showStatus();
 }catch(e){alert(e.message)}
}
async function nxConnectMembers(id,parent,invite=false){try{const state=await nxConnectRequest('/shares/action',{action:'read',id,membersOnly:true});const d=document.createElement('dialog');d.className='nx-share-dialog';const heading=document.createElement('h2');heading.textContent='Participants';const close=document.createElement('button');close.className='btn';close.textContent='Retour';close.onclick=()=>d.close();d.append(heading);const draw=async()=>{const current=await nxConnectRequest('/shares/action',{action:'read',id,membersOnly:true});d.replaceChildren(heading);for(const p of current.participants){const row=document.createElement('div');row.className='row';const name=document.createElement('span');name.className='grow';name.textContent=p.username+(p.role==='owner'?' · Propriétaire':'');name.style.cssText='flex:1;min-width:0;overflow-wrap:anywhere';const dot=document.createElement('span');dot.style.cssText='display:inline-block;width:10px;height:10px;flex:0 0 10px;border-radius:50%;background:'+(p.present?'#16a34a':'#9ca3af');dot.title=(p.present?'En ligne':'Hors ligne')+(current.kind==='trips'?' sur le voyage':' sur la note');dot.setAttribute('aria-label',dot.title);row.append(dot,name);if(current.role==='owner'&&p.role!=='owner'){const role=document.createElement('button');role.className='btn';role.textContent=p.role==='edit'?'Écriture':'Lecture';role.title='Modifier les droits';role.style.cssText='font-size:12px;padding:6px 9px;min-height:32px;flex-shrink:0';role.onclick=()=>change({action:'member',userId:p.id,role:p.role==='edit'?'read':'edit'});const remove=document.createElement('button');remove.className='btn';remove.textContent='×';remove.setAttribute('aria-label','Retirer '+p.username);remove.style.cssText='color:#dc2626;width:36px;min-height:36px;padding:0;flex-shrink:0';remove.onclick=()=>{if(confirm('Retirer ce participant ?'))change({action:'remove',userId:p.id})};row.append(role,remove)}else if(p.role!=='owner'){const label=document.createElement('small');label.textContent=p.role==='edit'?'Écriture':'Lecture';row.append(label)}d.append(row)}if(['owner','edit'].includes(current.role)){const add=document.createElement('button');add.className='btn';add.dataset.invite='yes';add.textContent='+ Ajouter un collaborateur';add.onclick=async()=>{try{const {friends}=await nxConnectRequest('/friends');const picker=document.createElement('dialog');picker.className='nx-share-dialog';const h=document.createElement('h2');h.textContent='Ajouter un collaborateur';const back=document.createElement('button');back.className='btn';back.textContent='Retour';back.onclick=()=>picker.close();picker.append(h);const available=friends.filter(f=>f.accepted&&!current.participants.some(p=>p.id===f.id));if(!available.length){const p=document.createElement('p');p.textContent='Aucun autre ami disponible.';picker.append(p)}else{
  const search=document.createElement('input');
  search.type='search';
  search.placeholder='Rechercher un ami…';
  search.setAttribute('aria-label','Rechercher un ami');
  search.autocomplete='off';
  search.style.cssText='width:100%;min-width:0;font-size:16px';
  const list=document.createElement('div');
  list.style.cssText='display:grid;gap:12px;max-height:35dvh;overflow:auto;padding:5px;margin:-5px';
  const empty=document.createElement('p');
  empty.setAttribute('role','status');
  const normalize=value=>value.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
  for(const f of available){
    const btn=document.createElement('button');
    btn.className='btn';
    btn.textContent=f.username;
    btn.onclick=async()=>{picker.close();await change({action:'member',userId:f.id,role:'read'})};
    list.append(btn);
  }
  search.oninput=()=>{
    const query=normalize(search.value);
    let matches=0;
    for(const btn of list.children){
      const match=normalize(btn.textContent).includes(query);
      btn.style.display=match?'':'none';
      if(match)matches++;
    }
    list.scrollTop=0;
    list.style.display=matches?'grid':'none';
    empty.style.display=matches?'none':'';
    empty.textContent=matches?'':'Aucun ami trouvé.';
  };
  empty.style.display='none';
  picker.append(search,list,empty);
  picker.autofocus=true;
}picker.append(back);document.body.append(picker);picker.addEventListener('close',()=>picker.remove());picker.showModal()}catch(e){alert(e.message)}};d.append(add)}
 if(current.kind==='trips'&&current.mode==='collab'){
  const owner=current.role==='owner',remove=document.createElement('button');
  remove.className='btn danger';remove.textContent=owner?'Supprimer le voyage pour tous':'Quitter le voyage';
  remove.onclick=async()=>{
   if(busy||!confirm(remove.textContent+' ?'))return;
   busy=true;
   try{
    await nxTripAction(owner?'delete':'leave',id);++nxOfflineSync;await nxOfflinePrune(nxTripToken(),null,id);
    d.close();
    if(nxTripSession?.id===id){clearInterval(nxTripSession.timer);nxTripSession=null}
    window.dispatchEvent(new Event('nx-share-seen'));await travelList();
   }catch(e){alert(e.message)}finally{busy=false}
  };
  d.append(remove);
 }
 d.append(close)};let busy=false;async function change(data){if(busy)return;busy=true;try{await nxConnectRequest('/shares/action',{...data,id});await draw()}catch(e){alert(e.message)}finally{busy=false}}await draw();document.body.append(d);const timer=setInterval(()=>{if(d.open&&!document.hidden&&!busy)draw().catch(()=>{})},10000);d.addEventListener('close',()=>{clearInterval(timer);d.remove()});d.showModal();if(invite)d.querySelector('[data-invite]')?.click()}catch(e){alert(e.message)}}

let nxNotesRequest=0;
async function nxConnectRenderNotes(host,q){const seq=++nxNotesRequest;host.querySelectorAll('.nx-shared-notes,.nx-personal-heading,.nx-copy-notes').forEach(x=>x.remove());const personal=document.createElement('h3');personal.className='nx-personal-heading';personal.textContent='Mes notes';host.prepend(personal);const token=localStorage.getItem('nexo.connect.session.v1');if(!token)return;const copies=document.createElement('section');copies.className='nx-copy-notes stack';const collab=document.createElement('section');collab.className='nx-shared-notes stack';const h=document.createElement('h3');h.textContent='Mes notes collaboratives';collab.append(h);host.append(copies,collab);try{const {shares,offline}=await nxNoteSummaries();if(seq!==nxNotesRequest||!collab.isConnected||token!==localStorage.getItem('nexo.connect.session.v1'))return;const notes=shares.filter(x=>x.kind==='notes'&&(!q||String(x.title||'').toLocaleLowerCase('fr').includes(q)));let count=0;for(const n of notes){if(n.mode==='copy'&&n.role==='owner')continue;const card=document.createElement('article');card.className='card';const row=document.createElement('div');row.className='row';const name=document.createElement('strong');name.className='grow';name.textContent=n.title||'Note sans titre';const open=document.createElement('button');open.className='btn';open.textContent=n.mode==='copy'?'Importer':'Ouvrir';open.onclick=()=>nxConnectOpenNote(n.id);row.append(name);if(n.mode==='copy'){const action=(accept)=>{const b=document.createElement('button');b.type='button';b.setAttribute('aria-label',accept?'Accepter la note':'Refuser la note');b.style.cssText='width:44px;height:44px;flex:0 0 44px;border:0;background:transparent;color:'+(accept?'#16a34a':'#dc2626')+';font-size:27px;padding:0';b.textContent=accept?'✓':'×';b.onclick=async()=>{if(!accept&&!confirm('Refuser cette note ?'))return;for(const x of row.querySelectorAll('button'))x.disabled=true;try{if(accept){const state=await nxConnectRequest('/shares/action',{action:'read',id:n.id});const note=nxShareClean('note',state.payload);note.id='copy-'+n.id;const local=get('notes',[]);if(!local.some(x=>x.id===note.id)&&!put('notes',[note,...local]))throw Error('Enregistrement local impossible');}await nxConnectRequest('/shares/action',{action:'leave',id:n.id});window.dispatchEvent(new Event('nx-share-seen'));if(host.isConnected)drawNotes();}catch(e){alert(e.message);for(const x of row.querySelectorAll('button'))x.disabled=false}};return b};row.append(action(true),action(false))}else row.append(open);const info=document.createElement('p');info.className='small';info.textContent=(n.mode==='collab'?'👥 Collaborative':'Copie reçue')+' · '+new Date(n.updated).toLocaleDateString('fr-FR');card.append(row,info);if(n.mode==='collab'){const group=document.createElement('button');group.className='btn';group.type='button';group.setAttribute('aria-label','Collaborateurs');group.innerHTML=nxCollaboratorsIcon();group.style.cssText='display:grid;place-items:center;width:44px;height:44px;padding:0';group.onclick=()=>nxConnectMembers(n.id,null);row.insertBefore(group,open);const remove=document.createElement('button');remove.type='button';remove.className='btn danger';remove.textContent='×';remove.setAttribute('aria-label',n.role==='owner'?'Supprimer la note collaborative':'Quitter la collaboration');remove.onclick=async()=>{if(!confirm(n.role==='owner'?'Supprimer définitivement cette note pour tous les participants ?':'Quitter cette collaboration ?'))return;remove.disabled=true;try{await nxConnectRequest('/shares/action',{action:n.role==='owner'?'delete':'leave',id:n.id});await nxOfflinePrune(token,null,n.id);window.dispatchEvent(new Event('nx-share-seen'));if(host.isConnected)drawNotes()}catch(e){alert(e.message);remove.disabled=false}};row.append(remove);if(offline){remove.style.display='none';group.style.display='none'}if(n.stamp)info.textContent+=' · '+nxCloudLabel(n);collab.append(card);count++}else copies.append(card)}if(!count){const empty=document.createElement('p');empty.className='small';empty.textContent='Aucune note collaborative.';collab.append(empty)}if(copies.children.length){for(const x of Array.from(host.children))if(x.tagName==='P'&&x.textContent==='Pas encore de notes.')x.remove()}}catch(e){if(collab.isConnected&&seq===nxNotesRequest){const b=document.createElement('button');b.className='btn';b.textContent='Réessayer';b.onclick=()=>nxConnectRenderNotes(host,q);collab.append(b)}}}

function nxCollaboratorsIcon(){return '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/><circle cx="9" cy="7" r="4"/></svg>'}

// NEXO Connect — les voyages partagés restent hors du stockage personnel.

const nxTripSources=new WeakMap();
const nxTripMoving=new Set();
function nxTripDifferences(local,shared){
 const a=nxTripPayload(local),b=nxTripPayload(shared);
 return [
  ['Titre, destination ou dates','name','destination','start','end'],
  ['Planning et photos des étapes','steps','dayPlaces'],
  ['Réservations','bookings'],['Checklist','checklist'],
  ['Budget et dépenses','budget','expenses'],['Contacts','contacts'],
  ['Documents','documents'],['Photo de couverture','cover']
 ].filter(([, ...keys])=>keys.some(k=>JSON.stringify(a[k])!==JSON.stringify(b[k]))).map(([label])=>label);
}
// Only reconcile unchanged trips from a successful full restore. Never send
// backup data to the collaboration service or modify its membership.
const nxRestoreKey='nexo.restore.personalTrips.v1';
async function nxRestoreSignatures(items){
 const entries=[];
 for(const t of items)if(t.id)entries.push([String(t.id),await nxOfflineScope(JSON.stringify(t))]);
 return JSON.stringify(entries);
}
async function nxReconcileRestoredTrips(token,shares,offline){
 const saved=localStorage.getItem(nxRestoreKey);
 if(!saved||!token)return;
 const pending=new Map(JSON.parse(saved));
 const active=()=>!nxArchives.busy&&token===nxTripToken()&&saved===localStorage.getItem(nxRestoreKey);
 await nxTravelStartup;
 if(!nxTravelReady||!active())return;
 let complete=!offline&&shares.length<200,changed=false;
 for(const n of shares){
  if(!pending.size||!active())break;
  if(n.kind!=='trips'||n.mode!=='collab'||n.role!=='owner')continue;
  try{
   let row=await nxOfflineRead(n.id,token).catch(()=>null);
   if(!offline&&(!row||row.role!=='owner'||(!row.stamp&&row.rev!==n.rev))){
    if(!active())return;
    row=await nxTripAction('snapshot',n.id);
    if(!active())return;
    if(row.kind==='trips'&&row.mode==='collab'&&row.role==='owner')
     await nxOfflineSave(n.id,row.rev,nxTripPayload(row.payload),token,row.role);
   }
   if(row?.kind!=='trips'||row.mode!=='collab'||row.role!=='owner'||!row.payload?.id){complete=false;continue}
   const id=String(row.payload.id);
   if(!pending.has(id))continue;
   const local=travelStore().find(t=>String(t.id)===id);
   if(local){
    const snapshot=JSON.stringify(local);
    if(await nxOfflineScope(snapshot)===pending.get(id)&&active()){
     await nxRemovePersonalTrip(id,snapshot,active);
     changed=true;
    }
   }
   pending.delete(id);
  }catch{complete=false}
 }
 if(!active())return;
 if(complete||!pending.size)localStorage.removeItem(nxRestoreKey);
 else if(changed)localStorage.setItem(nxRestoreKey,JSON.stringify([...pending]));
 if(changed&&document.getElementById('nx-trip-list'))void travelList();
}
async function nxRemovePersonalTrip(id,snapshot,active=()=>true){
 await nxTravelStartup;await nxTravelQueue;
 if(!active())throw Error('Compte modifié.');
 const current=travelStore();
 const matches=current.filter(t=>String(t.id)===id);
 if(!matches.length)return;
 if(matches.length!==1||JSON.stringify(matches[0])!==snapshot)throw Error('La version locale a changé.');
 const next=current.filter(t=>t!==matches[0]);
 const write=nxTravelQueue.then(()=>nxTravelWrite(next));
 nxTravelQueue=write.catch(()=>{});
 await write;
 if(travelStore()===current)nxTravelCache=next;
}
async function nxMoveToCollaboration(o,body){
 const id=o.data.id,snapshot=nxTripSources.get(o),token=nxTripToken();
 if(nxTripMoving.has(id))throw Error('Partage déjà en cours.');
 if(!snapshot||!token||!nxTravelReady||!travelStore().some(t=>String(t.id)===id&&JSON.stringify(t)===snapshot))
  throw Error('Rouvre le voyage avant de le partager.');
 if(nxTripDifferences(JSON.parse(snapshot),body.payload).length)throw Error('Le voyage a changé. Rouvre le partage pour envoyer la version complète.');
 nxTripMoving.add(id);
 try{
  const result=await nxConnectRequest('/shares/action',body);
  if(result.existing){alert('Ce voyage est déjà collaboratif. Ajoute tes amis depuis le bouton Collaborateurs.');return result}
  try{
   if(!result?.id||token!==nxTripToken())throw Error('Session interrompue.');
   const saved=await nxTripAction('read',result.id);
   if(saved.role!=='owner'||saved.kind!=='trips'||saved.mode!=='collab'||token!==nxTripToken()||
      JSON.stringify(saved.payload)!==JSON.stringify(body.payload))throw Error('Vérification du transfert impossible.');
   await nxOfflineSave(result.id,saved.rev,saved.payload,token,saved.role);
   await nxRemovePersonalTrip(id,snapshot);
  }catch(e){alert('Voyage partagé. L’original local a été conservé par précaution. '+e.message)}
  return result;
 }finally{nxTripMoving.delete(id)}
}
async function nxResolveOldTrip(state){
 if(state.role!=='owner'||state.kind!=='trips'||state.mode!=='collab')return;
 const id=state.payload.id,local=travelStore().find(t=>String(t.id)===id);
 if(!local||nxTripMoving.has(id))return;
 const differences=nxTripDifferences(local,state.payload);
 const detail=differences.length?'Des différences existent dans les rubriques suivantes.\n'+differences.join('\n')+'\nLes données propres à la version locale seront perdues.':'Les rubriques partagées sont identiques.';
 if(confirm('Une ancienne version personnelle de « '+local.name+' » existe encore.\n'+detail+'\n\nSupprimer uniquement la version locale et conserver le voyage collaboratif ?')){
  try{await nxRemovePersonalTrip(id,JSON.stringify(local))}
  catch(e){alert('La copie locale a été conservée. '+e.message)}
 }
}

let nxTripSession=null;
const nxTripToken=()=>localStorage.getItem('nexo.connect.session.v1');
const nxTripAction=(action,id,extra={})=>nxConnectRequest('/shares/action',{action,id,...extra});
function nxCheckTripSize(body){
 if(new TextEncoder().encode(JSON.stringify(body)).length>5000000)
  throw Error('Limite de 5 Mo dépassée. Réduis les photos ou les documents, ou utilise le partage par fichier.');
}
function nxTripPayload(data){
 const clean=nxShareClean('travel',data);
 if(!Number.isFinite(travelDateDays(clean.start,clean.end))||travelDateDays(clean.start,clean.end)<1)throw Error('Dates invalides');
 return clean;
}
function nxCurrentTrip(){return nxTripSession?.items[0].id===travelId?nxTripSession:null}
function nxDetailTrips(){return nxCurrentTrip()?.items||travelStore()}
function nxLeaveTrip(){
 const s=nxTripSession;
 if(!s)return true;
 if(!document.getElementById('nx-trip-status')){clearInterval(s.timer);nxTripSession=null;return true}
 if(s.pending){toast('Enregistrement en cours…');return false}
 if(s.error&&!confirm('Des modifications ne sont pas enregistrées. Quitter et les perdre ?'))return false;
 clearInterval(s.timer);
 nxTripSession=null;
 if(!s.offline&&s.token===nxTripToken())nxTripAction('away',s.id).catch(()=>{});
 return true;
}
// Export the travel data only. Session identifiers, members and sync state stay private.
function nxCurrentExportData(session){
 if(session.token!==nxTripToken())throw Error('La session a changé.');
 return nxTripPayload({...session.items[0],id:session.originalId});
}
async function nxSharedExportData(id,token){
 if(!token||token!==nxTripToken())throw Error('La session a changé.');
 const cached=await nxOfflineRead(id,token).catch(()=>null);
 const local=cached?.kind==='trips'&&cached.mode==='collab'?cached:null;
 if(local?.stamp)return nxTripPayload(local.payload);
 let state;
 try{
  if(navigator.onLine===false)throw new TypeError('Hors ligne');
  state=await nxTripAction('snapshot',id);
 }catch(e){
  if(e.denied)await nxOfflinePrune(token,null,id);
  if(!nxUnavailable(e))throw e;
  if(!local)throw Error('Ce voyage doit être téléchargé avant son export hors ligne.');
  state=local;
 }
 if(token!==nxTripToken()||state.kind!=='trips'||state.mode!=='collab')throw Error('Voyage indisponible.');
 return nxTripPayload(state.payload);
}
function nxSharedTripMenu(){
 const t=travelFind(),session=nxCurrentTrip(),token=nxTripToken();
 if(!t||session&&session.token!==token)return;
 let envelope;
 try{
  envelope=nxShareEnvelope('travel',session?nxCurrentExportData(session):t);
  const data=envelope.data;
  if((t.cover&&!data.cover)||data.documents.length!==(t.documents||[]).length||
     data.steps.some((step,i)=>step.photos.length!==(t.steps[i].photos||[]).length)){
   throw Error('Une pièce jointe est illisible ou dans un format incompatible. Vérifie les photos et documents avant de partager.');
  }
 }catch(e){alert(e.message);return}
 if(!session)nxTripSources.set(envelope,JSON.stringify(t));
 nxShareCurrent=envelope;nxSharePreparedLink='';
 const d=nxShareDialog('Partager le voyage',`
  <div class="nx-trip-methods"></div>
  <small class="nx-trip-privacy">Le voyage complet est inclus. Toute personne ayant le lien ou le fichier peut consulter les documents et les photos.</small>`);
 const methods=d.querySelector('.nx-trip-methods');
 const icons={
  collab:nxCollaboratorsIcon(),
  copy:'<rect x="8" y="8" width="13" height="13" rx="3"/><path d="M15 5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2"/>',
  link:'<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.6 1.6M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.6-1.6"/>',
  file:'<path d="M6 2h8l5 5v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Zm7 0v6h6M8 13h7M8 17h5"/>'
 };
 function option(key,label,hint,fn,blocked=''){
  const b=document.createElement('button');b.type='button';b.className='btn';b.dataset.method=key;
  const svg=key==='collab'?icons.collab:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+icons[key]+'</svg>';
  b.innerHTML=svg+'<span><strong>'+esc(label)+'</strong><small>'+esc(blocked||hint)+'</small></span>';
  b.disabled=!!blocked;
  b.onclick=async()=>{
   if(blocked||b.disabled)return;
   if(nxTripToken()!==token||nxCurrentTrip()!==session||travelId!==t.id){d.close();return}
   nxShareCurrent=envelope;
   b.disabled=true;
   try{await fn()}catch(e){alert(e.message)}finally{b.disabled=!!blocked}
  };
  methods.append(b);
 }
 const offline=navigator.onLine===false?'Connexion Internet nécessaire':'';
 const login=!token?'Compte nécessaire · Connecte-toi dans les paramètres':offline;
 const denied=session&&!nxCanEdit(session.role)?'Invitation réservée aux éditeurs et au créateur':'';
 option('collab','Collaborer','Compte nécessaire',()=>{
  if(!session)return nxConnectSendShare('collab');
  d.close();return nxConnectMembers(session.id,null,true);
 },login||denied);
 option('copy','Envoyer une copie','Compte nécessaire',()=>nxConnectSendShare('copy'),login);
 option('link','Partager un lien','Valable 30 jours',()=>nxShareCloudCreate(),offline);
 option('file','Partager un fichier','Voyage complet au format JSON',()=>nxShareSendFile());
}
function nxTripBar(){
 const people=nxCurrentTrip()?.offline?'':'<button type="button" class="nx-trip-members" aria-label="Collaborateurs" onclick="nxConnectMembers(nxCurrentTrip().id,null)">'+nxCollaboratorsIcon()+'</button>';
 return '<button type="button" id="nx-trip-status" aria-label="Disponibilité hors ligne"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 19a5 5 0 0 1-.7-9.95 7 7 0 0 1 13.45 1.05A4.5 4.5 0 0 1 18 19Z"/><path class="nx-cloud-check" d="m8.8 12.8 2.2 2.1 4.4-4.6"/></svg></button>'+nxShareBtn('nxSharedTripMenu()')+people;
}
function nxTripStatus(s){
 const el=document.getElementById('nx-trip-status');
 if(!el||s!==nxCurrentTrip())return;
 const ready=!!s.cached&&!s.pending&&!s.error&&!s.stamp&&!s.offline;
 el.dataset.sync=nxSyncCloud(s);
 const label=s.error||(s.pending?'Enregistrement en cours':(s.stamp||s.cached)?nxCloudLabel(s):'Non téléchargé');
 el.dataset.ready=String(ready);
 el.title=label;
 el.setAttribute('aria-label',label+(s.offline?'':' · Actualiser le voyage'));
 const warning=document.getElementById('nx-trip-warning');
 if(!warning)return;
 const message=s.error||s.conflict||(s.notice?.startsWith('Nouvelle version')?s.notice:'');
 warning.style.display=message?'flex':'none';
 warning.querySelector('span').textContent=message;
 for(const b of warning.querySelectorAll('button'))b.style.display=(s.error||s.conflict)&&s.role!=='read'?'':'none';
 warning.querySelector('[data-retry]').textContent=s.conflict?'Résoudre':'Réessayer';
}
function nxTripControls(){
 const s=nxCurrentTrip(),panel=document.getElementById('travelContent');s.typing=false;
 const cloud=document.getElementById('nx-trip-status');
 cloud.parentElement.classList.add('nx-trip-toolbar');
 cloud.onclick=()=>{
  toast(cloud.title);
  if(!s.pending&&navigator.onLine!==false){if(s.stamp)nxSyncOne(s.id,s.token,true);else nxRefreshTrip(s,true)}
 };
 const warning=document.createElement('div');
 warning.id='nx-trip-warning';warning.className='row';warning.style.cssText='display:none;flex-wrap:wrap;margin-bottom:12px';
 warning.innerHTML='<span class="grow small" role="status"></span><button class="btn" data-draft>Brouillon</button><button class="btn" data-retry>Réessayer</button>';
 warning.querySelector('[data-draft]').onclick=()=>travelDownload('voyage-brouillon.json',JSON.stringify({app:'NEXO',version:10,trip:{...s.items[0],id:s.originalId}}));
 warning.querySelector('[data-retry]').onclick=()=>s.conflict?nxSyncOne(s.id,s.token,true):nxDetailSave(s.items);
 cloud.parentElement.after(warning);
 panel.dataset.access=s.role;
 panel.addEventListener('input',e=>{if(!e.target.matches('[type=checkbox]'))s.typing=true});
 if(s.role==='read')document.querySelector('#tool .travel-tabs button:last-child').style.setProperty('display','none','important');
 nxTripStatus(s);
}
function nxDetailSave(items){
 const s=nxCurrentTrip();
 if(!s||items!==s.items){
  if(items===travelStore())return travelSave(items);
  return Promise.resolve(false);
 }
 if(!nxCanEdit(s.role)||s.token!==nxTripToken())return Promise.resolve(false);
 const payload=nxTripPayload(items[0]);payload.id=s.originalId;
 s.pending++;s.typing=false;nxTripStatus(s);
 s.queue=s.queue.then(async()=>{
  await nxStage(s,payload);
  return true;
 }).catch(e=>{s.error='Non enregistré. '+e.message;return false})
 .finally(()=>{
  s.pending--;nxTripStatus(s);
  if(!s.pending&&s.stamp&&!s.error)nxSyncOne(s.id,s.token);
 });
 return s.queue;
}
async function nxRefreshTrip(s,manual=false){
 if(s!==nxCurrentTrip()||s.pending||s.loading||document.hidden)return;
 if(!document.getElementById('nx-trip-status')||s.token!==nxTripToken()){
  clearInterval(s.timer);nxTripSession=null;
  if(document.getElementById('nx-trip-status'))travelList();
  return;
 }
 if(s.stamp){
  if(!s.conflict||manual)await nxSyncOne(s.id,s.token,manual);
  if(s.stamp&&!nxSyncLocks.has(s.id)&&navigator.onLine!==false){
   const row=await nxOfflineRead(s.id,s.token).catch(()=>null);
   if(row&&!row.stamp&&!s.typing&&!s.pending&&s===nxCurrentTrip()){
    s.stamp=null;s.conflict=false;s.rev=-1;
   }
  }
  if(s.stamp)return;
 }
 if(manual&&(s.typing||s.error)&&!confirm('Recharger la version partagée et perdre tes modifications non enregistrées ?'))return;
 s.loading=true;
 const before=s.rev;
 try{
  if(navigator.onLine===false){nxOfflineMode(s);return}
  const next=await nxTripAction('read',s.id,manual||s.offline?{}:{rev:s.rev,role:s.role});
  if(s!==nxCurrentTrip()||s.pending||s.stamp||before!==s.rev||s.token!==nxTripToken())return;
  const changed=s.offline||next.rev!==s.rev||next.role!==s.role;
  if(!manual&&!changed){s.notice='';return}
  if(next.role==='read'&&s.role!=='read'){s.role='read';document.getElementById('travelContent').dataset.access='read';}
  if(!manual&&s.offline&&(s.typing||s.error)&&next.role!=='read'){
   s.offline=false;s.role=next.role;
   const panel=document.getElementById('travelContent');
   if(panel){panel.inert=false;panel.dataset.access=s.role}
   s.notice='Connexion rétablie. Vérifie tes modifications.';return;
  }
  if(!manual&&(s.typing||s.error||(!s.offline&&document.querySelector('dialog[open],#tsTitle,#tcName,#travelDayLocation,#travelContent :focus'))||(!s.offline&&travelEditingBookingId))){
   s.notice='Nouvelle version disponible. Actualise le voyage.';return;
  }
  const trip=nxTripPayload(next.payload);
  const cached=await nxOfflineSave(s.id,next.rev,trip,s.token,next.role);
  if(s!==nxCurrentTrip()||s.pending||s.stamp||before!==s.rev||s.token!==nxTripToken()||(!manual&&s.typing))return;
  s.cached=cached;s.offline=false;s.base=structuredClone(trip);
  trip.id=travelId;
  s.items[0]=trip;s.rev=next.rev;s.role=next.role;s.error='';s.typing=false;s.notice='';
  if(s.role==='read'&&travelTab==='settings')travelTab='today';
  travelEditingBookingId=null;
  travelRender(true);
 }catch(e){
  if(e.denied&&s===nxCurrentTrip()){
   ++nxOfflineSync;nxOfflinePrune(s.token,null,s.id);
   clearInterval(s.timer);nxTripSession=null;
   if(document.getElementById('nx-trip-status')){await travelList();toast(e.message)}
  }else if(nxUnavailable(e))nxOfflineMode(s);else s.notice='Actualisation impossible. '+e.message
 }
 finally{s.loading=false;nxTripStatus(s)}
}
async function nxOpenTrip(id,justCreated=false){
 const token=nxTripToken(),host=document.getElementById('nx-trip-shares');
 try{
  const state=await nxReadTrip(id,token);
  if(!host?.isConnected||token!==nxTripToken()||state.kind!=='trips'||state.mode!=='collab')return;
  const t=nxTripPayload(state.payload);
  if(!justCreated&&!state.offline&&!state.stamp)await nxResolveOldTrip(state);
  if(!host.isConnected||token!==nxTripToken())return;
  const s={id,token,kind:'trips',base:structuredClone(state.base||t),stamp:state.stamp,conflict:state.conflict,offline:!!state.offline,cached:state.cached??true,originalId:t.id,items:[t],role:state.role,rev:state.rev,pending:0,queue:Promise.resolve()};
  if(!nxLeaveTrip())return;
  nxTripSession=s;
  travelId=t.id='shared-'+travelNewId();travelTab='today';travelDay=0;travelEditingBookingId=null;
  travelRender();
  s.timer=setInterval(()=>nxRefreshTrip(s),10000);
  if(s.offline)return;
  nxConnectRequest('/me').then(({user})=>{
   const key='nx.connect.seen.'+user.id,seen=JSON.parse(localStorage.getItem(key)||'[]');
   if(!seen.includes(id)){localStorage.setItem(key,JSON.stringify([...seen,id]));window.dispatchEvent(new Event('nx-share-seen'))}
  }).catch(()=>{});
 }catch(e){alert(e.message)}
}

async function nxAcceptTrip(id){
 const state=await nxTripAction('read',id);
 if(state.kind!=='trips'||state.mode!=='copy'||state.role==='owner'||!/^[a-zA-Z0-9_-]+$/.test(id))throw Error('Copie indisponible');
 const trip=nxTripPayload(state.payload);
 trip.id='copy-'+id;
 await nxTravelStartup;await nxTravelQueue;
 if(!travelStore().some(t=>t.id===trip.id)){
  const next=[...travelStore(),trip];
  const write=nxTravelQueue.then(()=>nxTravelWrite(next));
  nxTravelQueue=write.catch(()=>{});
  await write;nxTravelCache=next;
 }
 await nxTripAction('leave',id);
 toast('Voyage ajouté à Mes voyages');
}
let nxTripListRun=0;
async function nxRenderTripShares(){
 const host=document.getElementById('nx-trip-shares'),list=document.getElementById('nx-trip-list'),empty=document.getElementById('nx-trip-empty');
 if(!host||!list)return;
 const token=nxTripToken(),run=++nxTripListRun;
 const active=()=>host.isConnected&&token===nxTripToken()&&run===nxTripListRun;
 host.replaceChildren();
 list.querySelectorAll('[data-shared-trip]').forEach(card=>card.remove());
 const filter=()=>{
  empty.hidden=!!list.childElementCount;
  empty.style.display=empty.hidden?'none':'';
  travelFilterList(document.getElementById('travel-search')?.value);
 };
 if(!token){filter();return}
 empty.style.display='none';
 try{
  const {shares,offline}=await nxTripSummaries();
  if(!active())return;
  const copies=shares.filter(x=>x.kind==='trips'&&x.mode==='copy'&&x.role!=='owner');
  if(copies.length){
   const h=document.createElement('h3');h.textContent='Copies reçues';host.append(h);
   for(const n of copies){
    const row=document.createElement('div');row.className='card row';
    const title=document.createElement('strong');title.className='grow';title.textContent=n.title||'Voyage reçu';row.append(title);
    for(const accept of [true,false]){
     const b=document.createElement('button');b.type='button';b.className=accept?'btn':'btn danger';
     b.textContent=accept?'✓':'×';b.setAttribute('aria-label',accept?'Accepter la copie':'Refuser cette copie');
     b.style.cssText='width:44px;min-width:44px;height:44px;padding:0';
     b.onclick=async()=>{
      if(!accept&&!confirm('Refuser cette copie ?'))return;
      row.inert=true;
      try{
       if(accept)await nxAcceptTrip(n.id);else await nxTripAction('leave',n.id);
       window.dispatchEvent(new Event('nx-share-seen'));
       if(active())await travelList();
      }catch(e){alert(e.message)}finally{row.inert=false}
     };
     row.append(b);
    }
    host.append(row);
   }
  }
  const cover=async card=>{
   if(!active()||!card.isConnected)return;
   try{
    const reply=await nxTripCover(card.dataset.sharedTrip,Number(card.dataset.tripRev));
    if(active()&&card.isConnected)card.insertAdjacentHTML('afterbegin',travelCoverMarkup(reply));
   }catch{}
  };
  const observer=typeof IntersectionObserver==='function'?new IntersectionObserver(entries=>{
   if(!active()){observer.disconnect();return}
   for(const entry of entries)if(entry.isIntersecting){observer.unobserve(entry.target);cover(entry.target)}
  },{rootMargin:'200px'}):null;
  for(const n of shares){
   if(n.kind!=='trips'||n.mode!=='collab')continue;
   if(!n.start||!n.end)throw Error('Voyage indisponible');
   const card=nxTravelCard({id:n.id,name:n.title||'Voyage',start:n.start,end:n.end,destination:n.destination||'',bookingCount:Number(n.bookingCount)||0},true);
   card.dataset.tripRev=n.rev;
   if(n.stamp){
    const indicator=card.querySelector('.nx-trip-people');
    indicator.style.color=n.conflict?'#ed4848':'#ec9220';
    indicator.title=nxCloudLabel(n);
   }
   if(offline){
    const people=card.querySelector('.nx-trip-people');
    people.onclick=null;people.style.pointerEvents='none';people.tabIndex=-1;
    people.setAttribute('aria-label','Voyage collaboratif hors ligne');
   }
   const after=Array.from(list.children).find(c=>c.dataset.tripStart<n.start);
   list.insertBefore(card,after||null);
   if(n.hasCover){if(observer)observer.observe(card);else cover(card)}
  }
  filter();
 }catch(e){
  if(!active())return;
  const b=document.createElement('button');b.className='btn';b.textContent=navigator.onLine===false?'Aucun voyage partagé téléchargé · Réessayer':'Voyages partagés indisponibles · Réessayer';
  b.onclick=nxRenderTripShares;host.append(b);
 }
}

{
 const style=document.createElement('style');
 style.textContent=`
 #tool .nx-trip-toolbar{display:flex;align-items:center;width:100%;gap:8px}
 #tool .nx-trip-toolbar>button{box-sizing:border-box;height:44px;min-height:44px;display:inline-flex;align-items:center;justify-content:center}
 #tool .nx-trip-toolbar>button:not(:first-child){
  flex:0 0 44px;width:44px;min-width:44px;margin:0;padding:0!important;
  display:inline-flex;align-items:center;justify-content:center;
  border-radius:14px!important;border:1px solid #bfd4ef!important;
  background:#dceaff!important;color:#155fb3!important;box-shadow:none!important;
 }
 html[data-theme="dark"] #tool .nx-trip-toolbar>button:not(:first-child){
  background:#243248!important;color:#d4e3f8!important;border-color:#344760!important;
 }
 #tool .nx-trip-toolbar>button:not(:first-child)>svg{display:block;width:25px;height:25px;margin:0}
 #tool .nx-trip-toolbar #nx-trip-status{margin-left:auto}
 #nx-trip-status:not([data-ready="true"]) .nx-cloud-check{display:none}
 #nx-trip-status:not([data-ready="true"]) svg{opacity:.65}
 #nx-trip-status[data-ready="true"] .nx-cloud-check{stroke:#149b61;stroke-width:2.4}
 html[data-theme="dark"] #nx-trip-status[data-ready="true"] .nx-cloud-check{stroke:#5ee6aa}
 .nx-trip-methods{display:grid;gap:9px}
 .nx-trip-methods .btn{display:flex;align-items:center;text-align:left;justify-content:flex-start;gap:14px;padding:13px 15px}
 .nx-trip-methods svg{flex:0 0 24px}
 .nx-trip-methods small,.nx-trip-privacy{display:block;font-size:13px;font-weight:400;line-height:1.35}
 .nx-trip-methods small{margin-top:3px}
 .nx-trip-methods .btn:disabled{opacity:.65}
 #nx-trip-shares:empty{display:none}
 .travel-list-card .nx-shared-title{display:flex;align-items:center;justify-content:space-between;gap:10px}
 .nx-shared-title span{min-width:0;overflow-wrap:anywhere}
 .travel-list-card .nx-trip-people{display:grid;place-items:center;flex:0 0 44px;width:44px;height:44px;padding:0;margin:-7px 0;border:0;background:transparent;color:inherit;box-shadow:none}
 #tool #nx-trip-status[data-sync="offline"] svg{color:#929fac;opacity:1}
 #tool #nx-trip-status[data-sync="waiting"] svg{color:#ec9220;opacity:1}
 #tool #nx-trip-status[data-sync="conflict"] svg{color:#ed4848;opacity:1}
 #travelContent[data-access] .nx-local-trip-only,
 #travelContent[data-access=read] :is(.travel-form,details:has(.travel-form),label:has(input[type=file]),[onclick^=travelAdd],[onclick^=travelMove],[onclick^=travelEdit],[onclick^=travelDelete],[onclick^=travelRemove],[onclick^=travelStepForm],[onclick^=travelContactForm],[onclick^=travelContactDelete],[onclick^=travelDocumentDelete],[onclick^=travelDayLocationForm]){display:none!important}
 #travelContent[data-access=read] input[type=checkbox]{pointer-events:none}
 `;
 document.head.append(style);
 document.addEventListener('click',e=>{
  if(e.target.closest('#travelContent[data-access=read] input[type=checkbox]')){
   e.preventDefault();e.stopImmediatePropagation();
  }
 },true);
}

function nxTripAccountChanged(){
 ++nxOfflineSync;nxOfflineFlight=null;nxOfflinePrune(nxTripToken());
 if(nxTripSession&&nxTripSession.token!==nxTripToken()){
  clearInterval(nxTripSession.timer);nxTripSession=null;
  if(document.getElementById('nx-trip-status'))travelList();
 }
 if(document.getElementById('nx-trip-shares'))nxRenderTripShares();else if(nxTripToken())nxTripSummaries().catch(()=>{});
}
window.addEventListener('nx-account-change',nxTripAccountChanged);
window.addEventListener('storage',e=>{if(e.key==='nexo.connect.session.v1')nxTripAccountChanged()});

// A separate device cache, never merged into travelStore or personal exports.
let nxOfflineDBPromise,nxOfflineSync=0,nxOfflineFlight=null;
function nxOfflineDB(){
 if(!nxOfflineDBPromise)nxOfflineDBPromise=new Promise((resolve,reject)=>{
  const req=indexedDB.open('nx-connect-trips-offline',1);
  req.onupgradeneeded=()=>{for(const name of ['summaries','payloads'])req.result.createObjectStore(name)};
  req.onerror=()=>reject(req.error);
  req.onsuccess=()=>{req.result.onversionchange=()=>{req.result.close();nxOfflineDBPromise=null};resolve(req.result)};
 }).catch(e=>{nxOfflineDBPromise=null;throw e});
 return nxOfflineDBPromise;
}
async function nxOfflineTx(write,fn){
 const db=await nxOfflineDB();
 return new Promise((resolve,reject)=>{
  const tx=db.transaction(['summaries','payloads'],write?'readwrite':'readonly');
  let result;
  tx.oncomplete=()=>resolve(result);
  tx.onabort=()=>reject(tx.error||Error('Stockage indisponible'));
  fn(tx.objectStore('summaries'),tx.objectStore('payloads'),v=>{result=v});
 });
}
async function nxOfflineScope(token){
 const bytes=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(token));
 return Array.from(new Uint8Array(bytes),b=>b.toString(16).padStart(2,'0')).join('');
}
async function nxOfflineRows(token){
 const scope=await nxOfflineScope(token);
 return nxOfflineTx(false,(index,data,done)=>{
  const req=index.getAll();
  req.onsuccess=()=>done(req.result.filter(r=>r.scope===scope));
 });
}
async function nxOfflineRead(id,token){
 const scope=await nxOfflineScope(token);
 const row=await nxOfflineTx(false,(index,data,done)=>{
  const meta=index.get(id),base=data.get('base:'+id),body=data.get(id);
  body.onsuccess=()=>{if(meta.result?.scope===scope&&body.result)done({...meta.result,payload:body.result,base:base.result,role:meta.result.role||'read',offline:true})};
 });
 return token===nxTripToken()?(row||null):null;
}
async function nxOfflineSave(id,rev,payload,token,role='read',kind='trips'){
 try{
  const scope=await nxOfflineScope(token);
  const meta=nxSyncMeta(id,kind,role,rev,payload,scope);
  return await nxOfflineTx(true,(index,data,done)=>{
   const previous=index.get(id);
   previous.onsuccess=()=>{
    if(!token||nxTripToken()!==token)return;
    const old=previous.result;
    if(old?.scope===scope&&old.stamp){done(true);return}
    if(old?.scope!==scope||old.rev<rev||old.rev===rev&&old.role!==role){
     index.put(meta,id);data.put(payload,id);
    }
    done(true);
   };
  });
 }catch{return false}
}
async function nxOfflinePrune(token,ids=null,removed=null,kind='trips'){
 try{
  const scope=token?await nxOfflineScope(token):'';
  await nxOfflineTx(true,(index,data)=>{
   const req=index.getAll();
   req.onsuccess=()=>{
    if(nxTripToken()!==token)return;
    for(const row of req.result){
     if(row.scope!==scope||row.id===removed||(ids&&row.kind===kind&&!ids.has(row.id))){
      index.delete(row.id);data.delete(row.id);data.delete('base:'+row.id);
     }
    }
   };
  });
 }catch{}
}
const nxUnavailable=e=>e instanceof TypeError||e?.name==='TimeoutError'||e?.network;
async function nxReadTrip(id,token,kind='trips'){
 const stored=await nxOfflineRead(id,token).catch(()=>null);
 if(stored?.stamp&&stored.kind===kind){
  if(navigator.onLine!==false&&!stored.conflict)await nxSyncOne(id,token);
  const latest=await nxOfflineRead(id,token);
  if(latest?.stamp)return {...latest,offline:navigator.onLine===false};
 }
 try{
  if(navigator.onLine===false)throw new TypeError('Hors ligne');
  const state=await nxTripAction('read',id);
  if(state.kind===kind&&state.mode==='collab')state.cached=await nxOfflineSave(id,state.rev,nxCleanShared(kind,state.payload),token,state.role,kind);
  return state;
 }catch(e){
  if(e.denied){++nxOfflineSync;await nxOfflinePrune(token,null,id)}
  if(!nxUnavailable(e))throw e;
  const row=await nxOfflineRead(id,token).catch(()=>null);
  if(!row||row.kind!==kind)throw Error('Contenu indisponible hors ligne. Ouvre-le une première fois avec Internet pour le télécharger.');
  return row;
 }
}
async function nxSyncSnapshots(token,shares,run){
 const trips=shares.filter(x=>x.kind==='trips'&&x.mode==='collab');
 if(run!==nxOfflineSync||token!==nxTripToken())return;
 await nxOfflinePrune(token,shares.length<200?new Set(trips.map(x=>x.id)):null);
 const known=new Map((await nxOfflineRows(token)).map(x=>[x.id,x]));
 for(const n of trips){
  if(run!==nxOfflineSync||token!==nxTripToken()||navigator.onLine===false)return;
  const old=known.get(n.id);if(old?.stamp||old?.rev>=n.rev&&old.role===n.role)continue;
  try{
   const state=await nxTripAction('snapshot',n.id);
   if(run!==nxOfflineSync||token!==nxTripToken())return;
   if(state.kind==='trips'&&state.mode==='collab')await nxOfflineSave(n.id,state.rev,nxTripPayload(state.payload),token,state.role);
  }catch(e){if(e.denied)await nxOfflinePrune(token,null,n.id);if(nxUnavailable(e))break}
 }
}
function nxTripSummaries(){
 const token=nxTripToken();
 if(!token)return Promise.resolve({shares:[]});
 if(nxOfflineFlight?.token===token)return nxOfflineFlight.promise;
 const run=++nxOfflineSync;
 const promise=(async()=>{
  let result;
  try{
   if(navigator.onLine===false)throw new TypeError('Hors ligne');
   result=await nxConnectRequest('/shares?view=trips');
  }catch(e){
   if(!nxUnavailable(e))throw e;
   const shares=(await nxOfflineRows(token)).filter(x=>x.kind==='trips');
   if(!shares.length)throw Error('Aucun voyage téléchargé');
   await nxReconcileRestoredTrips(token,shares,true).catch(console.error);
   return {shares,offline:true};
  }
  await nxReconcileRestoredTrips(token,result.shares,false).catch(console.error);
  nxSyncSnapshots(token,result.shares,run).catch(()=>{});
  const rows=await nxOfflineRows(token).catch(()=>[]);
  return {shares:result.shares.map(x=>rows.find(y=>y.id===x.id&&y.stamp)||x)};
 })().finally(()=>{if(nxOfflineFlight?.promise===promise)nxOfflineFlight=null});
 nxOfflineFlight={token,promise};
 return promise;
}
async function nxTripCover(id,rev){
 const token=nxTripToken();
 const stored=await nxOfflineRead(id,token).catch(()=>null);
 if(stored&&stored.rev===rev)return {cover:stored.payload.cover};
 return nxTripAction('cover',id);
}
function nxOfflineMode(s){
 if(!s||s!==nxCurrentTrip())return;
 s.offline=true;nxTripStatus(s);
}
function nxSyncTripScreen(){
 if(document.hidden||!nxTripToken())return;
 const s=nxCurrentTrip();
 if(s&&document.getElementById('nx-trip-status'))nxRefreshTrip(s);
 else if(document.getElementById('nx-trip-shares'))nxRenderTripShares();
 else nxTripSummaries().catch(()=>{});
}
window.addEventListener('offline',()=>nxOfflineMode(nxCurrentTrip()));
window.addEventListener('online',nxSyncTripScreen);
document.addEventListener('visibilitychange',nxSyncTripScreen);
document.addEventListener('DOMContentLoaded',()=>{nxOfflinePrune(nxTripToken());nxSyncTripScreen()});

// NEXO Connect. Persist the base and the local version atomically before any network write.
const nxSyncLocks=new Map();
const nxSame=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const nxCanEdit=role=>role==='owner'||role==='edit';
const nxCleanShared=(kind,p)=>kind==='trips'?nxTripPayload(p):{
 id:String(p.id||''),title:String(p.title||''),body:String(p.body||''),created:String(p.created||''),
 ...(Array.isArray(p.checks)?{checks:p.checks.map(Boolean)}:{})
};
function nxMergeShared(kind,base,local,remote,choices=[]){
 const conflicts=[];
 function pick(label,b,l,r){
  if(nxSame(b,l))return r;
  if(nxSame(b,r)||nxSame(l,r))return l;
  const i=conflicts.push({label,local:l,remote:r})-1;
  return choices[i]==='local'?l:r;
 }
 const result={...remote};
 if(kind==='notes'){
  result.title=pick('Titre',base.title,local.title,remote.title);
  const versions=[base,local,remote];
  const lines=versions.map(p=>p.body.split('\n'));
  if(versions.every((p,i)=>p.checks?.length===lines[0].length&&lines[i].length===lines[0].length)){
   const rows=lines[0].map((_,i)=>pick('Ligne '+(i+1),...versions.map((p,j)=>({text:lines[j][i],done:p.checks[i]}))));
   result.body=rows.map(x=>x.text).join('\n');result.checks=rows.map(x=>x.done);
  }else{
   const content=pick('Contenu de la note',...versions.map(p=>({body:p.body,checks:p.checks})));
   result.body=content.body;if(content.checks)result.checks=content.checks;else delete result.checks;
  }
  return {result,conflicts};
 }
 const labels={name:'Titre',destination:'Destination',cover:'Couverture',steps:'Étape',bookings:'Réservation',budget:'Budget',expenses:'Dépense',documents:'Document',contacts:'Contact',checklist:'Préparatif'};
 for(const k of ['name','destination','cover'])result[k]=pick(labels[k],base[k],local[k],remote[k]);
 [result.start,result.end]=pick('Dates',...[base,local,remote].map(x=>[x.start,x.end]));
 result.dayPlaces={};
 for(const k of new Set([base,local,remote].flatMap(x=>Object.keys(x.dayPlaces||{})))){
  const value=pick('Lieu du jour '+(+k+1),base.dayPlaces?.[k],local.dayPlaces?.[k],remote.dayPlaces?.[k]);
  if(value!==undefined)result.dayPlaces[k]=value;
 }
 for(const k of ['steps','bookings','budget','expenses','documents','contacts','checklist']){
  const lists=[base,local,remote].map(p=>p[k]||[]);
  const maps=lists.map(list=>new Map(list.map(x=>[x.id,x])));
  if(maps.some((m,i)=>m.size!==lists[i].length)){result[k]=pick(labels[k],...lists);continue}
  const common=lists.map(list=>list.map(x=>x.id).filter(id=>maps.every(m=>m.has(id))));
  const order=pick('Ordre · '+labels[k],...common);
  const primary=nxSame(order,common[1])&&!nxSame(common[0],common[1])?1:2;
  const ids=new Set([...maps[primary].keys(),...maps[3-primary].keys()]);
  result[k]=[];
  for(const id of ids){
   const values=maps.map(m=>m.get(id));
   const x=values.find(Boolean);
   const item=pick(labels[k]+' · '+(x.title||x.name||x.category||x.place||id),...values);
   if(item!==undefined)result[k].push(item);
  }
 }
 // A removed category must not leave the other person's new expenses orphaned.
 if(result.expenses.some(x=>base.budget.some(b=>b.id===x.categoryId)&&!result.budget.some(b=>b.id===x.categoryId))){
  const pair=pick('Catégories et dépenses liées',...[base,local,remote].map(x=>({budget:x.budget,expenses:x.expenses})));
  Object.assign(result,pair);
 }
 return {result,conflicts};
}
function nxSyncMeta(id,kind,role,rev,p,scope){
 return {id,scope,kind,role,mode:'collab',rev,title:kind==='notes'?p.title:p.name,start:p.start,end:p.end,destination:p.destination||'',bookingCount:p.bookings?.length||0,hasCover:!!p.cover,saved:Date.now()};
}
async function nxStage(s,payload){
 if(!nxCanEdit(s.role)||s.token!==nxTripToken())throw Error('Accès en lecture seule.');
 const draft=structuredClone(payload),base=structuredClone(s.base),rev=s.rev;
 if(s.kind==='trips')nxCheckTripSize({action:'update',id:s.id,rev,payload:draft});
 else if(new TextEncoder().encode(JSON.stringify(draft)).length>1499000)throw Error('Note trop volumineuse.');
 const scope=await nxOfflineScope(s.token);
 const meta={...nxSyncMeta(s.id,s.kind,s.role,rev,draft,scope),stamp:crypto.randomUUID()};
 const ok=await nxOfflineTx(true,(index,data,done)=>{
  const req=index.get(s.id);
  req.onsuccess=()=>{
   if(nxTripToken()!==s.token)return;
   const old=req.result;
   if(old?.scope===scope&&old.stamp){
    if(old.stamp!==s.stamp)return;
    meta.rev=old.rev;
   }else data.put(base,'base:'+s.id);
   index.put(meta,s.id);data.put(draft,s.id);done(true);
  };
 });
 if(!ok)throw Error('Une autre fenêtre a modifié ce contenu. Rouvre-le.');
 s.stamp=meta.stamp;s.conflict=false;s.cached=true;s.error='';s.notice='';s.offline=navigator.onLine===false;
}
function nxConflictValue(v){
 if(v===undefined)return 'Supprimé';
 if(typeof v==='string')return v.startsWith('data:')?'Photo de couverture':v||'Vide';
 return JSON.stringify(v,(key,value)=>typeof value==='string'&&value.startsWith('data:')?'[Pièce jointe]':value,2).slice(0,2000);
}
function nxAskMerge(conflicts){
 return new Promise(resolve=>{
  const d=document.createElement('dialog');d.className='nx-share-dialog';
  const heading=document.createElement('h2');heading.textContent='Modifications en conflit';d.append(heading);
  const form=document.createElement('form');form.className='stack';
  conflicts.forEach((c,i)=>{
   const group=document.createElement('fieldset'),legend=document.createElement('legend');legend.textContent=c.label;
   group.style.cssText='min-width:0;border:1px solid #8886;border-radius:14px';group.append(legend);
   for(const [key,name] of [['local','Ma version'],['remote','Version partagée']]){
    const label=document.createElement('label'),radio=document.createElement('input'),text=document.createElement('div');
    radio.type='radio';radio.name='c'+i;radio.value=key;radio.required=true;
    text.style.cssText='white-space:pre-wrap;overflow-wrap:anywhere;font-size:14px;margin:6px 0 14px;max-height:160px;overflow:auto';
    text.textContent=nxConflictValue(c[key]);
    if(typeof c[key]==='string'&&nxSimg(c[key])){const img=document.createElement('img');img.src=c[key];img.style.maxWidth='100%';text.replaceChildren(img)}
    label.append(radio,document.createTextNode(' '+name),text);group.append(label);
   }
   form.append(group);
  });
  const apply=document.createElement('button'),later=document.createElement('button');
  apply.className='btn primary';apply.textContent='Appliquer mes choix';later.type='button';later.className='btn';later.textContent='Plus tard';later.onclick=()=>d.close();
  let selected=null;
  form.onsubmit=e=>{e.preventDefault();const data=new FormData(form);selected=conflicts.map((_,i)=>data.get('c'+i));d.close()};
  form.append(apply,later);d.append(form);d.onclose=()=>{d.remove();resolve(selected)};document.body.append(d);d.showModal();
 });
}

function nxSyncEmit(row,change){
 window.dispatchEvent(new CustomEvent('nx-sync-state',{detail:{id:row.id,stamp:row.stamp,...change}}));
}
async function nxSyncOne(id,token,interactive=false){
 if(!token||token!==nxTripToken()||navigator.onLine===false)return;
 if(nxSyncLocks.has(id)){
  await nxSyncLocks.get(id);
  if(!interactive)return;
 }
 const task=nxPushDraft(id,token,interactive);
 nxSyncLocks.set(id,task);
 try{await task}finally{if(nxSyncLocks.get(id)===task)nxSyncLocks.delete(id)}
}
async function nxPushDraft(id,token,interactive){
 let row;
 try{
  row=await nxOfflineRead(id,token);
  if(!row?.stamp||!row.base||token!==nxTripToken()||(row.conflict&&!interactive))return;
  for(let n=0;n<3;n++){
   const server=await nxTripAction('snapshot',id);
   if(token!==nxTripToken()||server.kind!==row.kind||server.mode!=='collab')return;
   const remote=nxCleanShared(row.kind,server.payload);
   let merged=nxMergeShared(row.kind,row.base,row.payload,remote);
   if(!nxCanEdit(server.role)){
    if(!interactive||!confirm('Ton accès est passé en lecture seule. Abandonner tes modifications locales pour afficher la version partagée ?')){
     await nxFlagConflict(row,token,'Lecture seule. Envoi impossible.');return;
    }
    merged={result:remote,conflicts:[]};
   }
   if(merged.conflicts.length){
    await nxFlagConflict(row,token,'Conflit à résoudre');
    if(!interactive)return;
    const choices=await nxAskMerge(merged.conflicts);
    if(!choices)return;
    merged=nxMergeShared(row.kind,row.base,row.payload,remote,choices);
   }
   if(token!==nxTripToken()||(await nxOfflineRead(id,token))?.stamp!==row.stamp)return;
   const payload=nxCleanShared(row.kind,merged.result);
   let rev=server.rev;
   if(!nxSame(payload,remote)){
    const body={action:'update',id,rev,payload};
    if(row.kind==='trips')nxCheckTripSize(body);
    try{rev=(await nxConnectRequest('/shares/action',body)).rev}
    catch(e){if(e.conflict)continue;throw e}
   }
   const committed=await nxOfflineTx(true,(index,data,done)=>{
    const req=index.get(id);
    req.onsuccess=()=>{
     const now=req.result;
     if(!now?.stamp||now.scope!==row.scope||token!==nxTripToken())return;
     if(now.stamp!==row.stamp){
      // Another edit was saved locally during upload. Preserve it for the next pass.
      data.put(row.payload,'base:'+id);return;
     }
     index.put(nxSyncMeta(id,row.kind,server.role,rev,payload,row.scope),id);
     data.put(payload,id);data.delete('base:'+id);done(true);
    };
   });
   if(committed)nxSyncEmit(row,{payload,rev,role:server.role,local:row.payload});
   return;
  }
 }catch(e){
  if(!row||token!==nxTripToken())return;
  if(e.denied){
   await nxOfflinePrune(token,null,id);nxSyncEmit(row,{denied:true});return;
  }
  if(!nxUnavailable(e)&&/volumineux|Limite/.test(e.message))await nxFlagConflict(row,token,e.message);
  else nxSyncEmit(row,{waiting:true});
 }
}
async function nxFlagConflict(row,token,message){
 const ok=await nxOfflineTx(true,(index,data,done)=>{
  const req=index.get(row.id);
  req.onsuccess=()=>{
   if(token===nxTripToken()&&req.result?.stamp===row.stamp){index.put({...req.result,conflict:message},row.id);done(true)}
  };
 });
 if(ok)nxSyncEmit(row,{conflict:message});
}
async function nxFlushQueue(){
 const token=nxTripToken();
 if(!token||document.hidden||navigator.onLine===false)return;
 const rows=await nxOfflineRows(token).catch(()=>[]);
 for(const row of rows)if(row.stamp&&!row.conflict)await nxSyncOne(row.id,token);
}
function nxSyncCloud(s){
 return s.error||s.conflict?'conflict':s.stamp||s.pending?'waiting':s.offline?'offline':'done';
}
function nxCloudLabel(s){
 return s.conflict||(s.stamp?'Modifications en attente':s.offline?(nxCanEdit(s.role)?'Hors ligne':'Hors ligne · Lecture seule'):'Synchronisé');
}
function nxApplySync(s,change){
 if(change.id!==s.id||change.stamp!==s.stamp||s.token!==nxTripToken())return false;
 if(change.denied){s.revoked=true;return true}
 if(change.conflict){s.conflict=change.conflict;s.offline=false;return true}
 if(change.waiting){s.offline=true;return true}
 s.stamp=null;s.conflict=false;s.offline=false;s.role=change.role;s.cached=true;
 if((s.typing||s.pending)&&nxCanEdit(change.role)){
  s.base=change.local;s.notice='Nouvelle version disponible.';return true;
 }
 s.rev=change.rev;s.base=structuredClone(change.payload);s.notice='';return true;
}
window.addEventListener('nx-sync-state',e=>{
 const s=nxCurrentTrip(),change=e.detail;
 const card=Array.from(document.querySelectorAll('[data-shared-trip]')).find(el=>el.dataset.sharedTrip===change.id);
 if(card){
  const icon=card.querySelector('.nx-trip-people');
  if(change.conflict){icon.style.color='#ed4848';icon.title=change.conflict}
  if(change.payload||change.denied)nxRenderTripShares();
 }
 if((change.payload||change.denied)&&document.querySelector('.gen2-shell'))nxRefreshHomeTrips();
 if(document.querySelector('.nx-shared-notes')&&!document.querySelector('dialog[open]')&&typeof drawNotes==='function')drawNotes();
 if(!s||!nxApplySync(s,change)||!document.getElementById('nx-trip-status'))return;
 if(s.revoked){clearInterval(s.timer);nxTripSession=null;travelList();toast('Accès retiré');return}
 if(change.payload&&((!s.typing&&!s.pending)||!nxCanEdit(change.role))){
  const repaint=!nxSame(change.local,change.payload)||s.role==='read';
  s.items[0]={...structuredClone(change.payload),id:travelId};
  if(s.role==='read'&&travelTab==='settings')travelTab='today';
  if(repaint)travelRender(true);
 }
 nxTripStatus(s);
});
async function nxNoteSummaries(){
 const token=nxTripToken();
 let rows=await nxOfflineRows(token).catch(()=>[]);
 rows=rows.filter(x=>x.kind==='notes');
 try{
  if(navigator.onLine===false)throw new TypeError();
  const result=await nxConnectRequest('/shares');
  nxNoteSnapshots(token,result.shares,rows).catch(()=>{});
  return {shares:result.shares.map(x=>rows.find(y=>y.id===x.id&&y.stamp)||x)};
 }catch(e){if(!nxUnavailable(e)||!rows.length)throw e;return {shares:rows,offline:true}}
}
async function nxNoteSnapshots(token,shares,rows){
 const notes=shares.filter(x=>x.kind==='notes'&&x.mode==='collab');
 if(shares.length<200)await nxOfflinePrune(token,new Set(notes.map(x=>x.id)),null,'notes');
 for(const n of notes){
  if(token!==nxTripToken()||navigator.onLine===false)return;
  const old=rows.find(x=>x.id===n.id);
  if(old?.stamp||old?.rev===n.rev&&old.role===n.role)continue;
  const state=await nxTripAction('snapshot',n.id);
  await nxOfflineSave(n.id,state.rev,nxCleanShared('notes',state.payload),token,state.role,'notes');
 }
}
async function nxSyncStart(){
 if(!nxTripToken()||document.hidden||navigator.onLine===false)return;
 await nxFlushQueue();
 if(!document.querySelector('.nx-shared-notes'))nxNoteSummaries().catch(()=>{});
 else if(!document.querySelector('dialog[open]')&&typeof drawNotes==='function')drawNotes();
}
window.addEventListener('online',nxSyncStart);
window.addEventListener('nx-account-change',nxSyncStart);
document.addEventListener('visibilitychange',nxSyncStart);
document.addEventListener('DOMContentLoaded',nxSyncStart);
setInterval(nxFlushQueue,20000);
