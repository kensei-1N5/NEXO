/* Entraînement local NEXO */
const nxSportGroups={Pectoraux:['Développé couché','Développé incliné','Écartés','Pompes'],Dos:['Tractions','Rowing','Tirage vertical','Tirage horizontal'],Épaules:['Développé militaire','Élévations latérales','Oiseau'],Bras:['Curl biceps','Curl marteau'],Jambes:['Squat','Presse','Fentes','Leg curl','Leg curl assis'],Abdominaux:['Gainage','Relevé de jambes'],Cardio:['Course','Vélo','Rameur','Vélo elliptique']};
// Catalogue illustré hors ligne : les données et noms déjà enregistrés restent inchangés.
const nsPhotoData = {"Barre au front":{"img":"sport-images/barre-au-front.png","kind":"Barre EZ","muscles":"Triceps"},"Curl incliné assis":{"img":"sport-images/incline-curl.webp","kind":"Haltères","muscles":"Biceps"},"Triceps à la corde":{"img":"sport-images/triceps-rope.webp","kind":"Poulie","muscles":"Triceps"},"Développé couché":{"img":"sport-images/bench.webp","kind":"Barre","muscles":"Pectoraux • Triceps"},"Développé incliné":{"img":"sport-images/incline.webp","kind":"Barre","muscles":"Pectoraux • Épaules"},"Écartés":{"img":"sport-images/fly.webp","kind":"Haltères","muscles":"Pectoraux"},"Pompes":{"img":"sport-images/pushup.webp","kind":"Poids du corps","muscles":"Pectoraux • Triceps"},"Tractions":{"img":"sport-images/pullup.webp","kind":"Poids du corps","muscles":"Dos • Biceps"},"Rowing":{"img":"sport-images/row.webp","kind":"Barre","muscles":"Dos • Biceps"},"Tirage vertical":{"img":"sport-images/pulldown.webp","kind":"Poulie","muscles":"Grand dorsal • Biceps"},"Tirage horizontal":{"img":"sport-images/cable-row.webp","kind":"Poulie","muscles":"Dos • Biceps"},"Développé militaire":{"img":"sport-images/military.webp","kind":"Barre","muscles":"Épaules • Triceps"},"Élévations latérales":{"img":"sport-images/lateral.webp","kind":"Haltères","muscles":"Deltoïdes latéraux"},"Oiseau":{"img":"sport-images/rear.webp","kind":"Haltères","muscles":"Deltoïdes postérieurs"},"Curl biceps":{"img":"sport-images/curl.webp","kind":"Haltères","muscles":"Biceps"},"Extension triceps":{"img":"sport-images/triceps-machine.webp","kind":"Machine (illustration)","muscles":"Triceps"},"Curl marteau":{"img":"sport-images/hammer.webp","kind":"Haltères","muscles":"Biceps • Avant-bras"},"Squat":{"img":"sport-images/squat.webp","kind":"Barre","muscles":"Quadriceps • Fessiers"},"Presse":{"img":"sport-images/press.webp","kind":"Machine","muscles":"Quadriceps • Fessiers"},"Développé couché altères":{"img":"sport-images/bench-db.webp","kind":"Haltères","muscles":"Pectoraux • Triceps"},"Développé couché haltère":{"img":"sport-images/bench-db.webp","kind":"Haltères","muscles":"Pectoraux • Triceps"},"Développé couché haltères":{"img":"sport-images/bench-db.webp","kind":"Haltères","muscles":"Pectoraux • Triceps"},"Leg extension":{"img":"sport-images/leg-extension.webp","kind":"Machine","muscles":"Quadriceps"},"Leg curl assis":{"img":"sport-images/leg-curl-seated.webp","kind":"Machine","muscles":"Ischio-jambiers"},"Abducteurs machine":{"img":"sport-images/abductor.webp","kind":"Machine","muscles":"Fessiers • Abducteurs"},"Adducteurs machine":{"img":"sport-images/adductor.webp","kind":"Machine","muscles":"Adducteurs"},"Chest press":{"img":"sport-images/chest-press.webp","kind":"Machine","muscles":"Pectoraux • Triceps"},"Pec deck":{"img":"sport-images/pec-deck.webp","kind":"Machine","muscles":"Pectoraux"},"Chest press inclinée":{"img":"sport-images/incline-machine.webp","kind":"Machine","muscles":"Pectoraux • Triceps"},"Shoulder press":{"img":"sport-images/shoulder-press.webp","kind":"Machine","muscles":"Épaules • Triceps"},"Élévations latérales machine":{"img":"sport-images/lateral-machine.webp","kind":"Machine","muscles":"Deltoïdes latéraux"},"Reverse pec deck":{"img":"sport-images/reverse-pec.webp","kind":"Machine","muscles":"Deltoïdes postérieurs"},"Face pull":{"img":"sport-images/face-pull.webp","kind":"Poulie","muscles":"Deltoïdes postérieurs"},"Tractions assistées":{"img":"sport-images/assisted-pullup.webp","kind":"Machine","muscles":"Dos • Biceps"},"Curl biceps machine":{"img":"sport-images/curl-machine.webp","kind":"Machine","muscles":"Biceps"},"Curl pupitre machine":{"img":"sport-images/preacher.webp","kind":"Machine","muscles":"Biceps"},"Extension triceps au-dessus de la tête":{"img":"sport-images/triceps-overhead.webp","kind":"Poulie","muscles":"Triceps"},"Kickback fessier machine":{"img":"sport-images/kickback.webp","kind":"Machine","muscles":"Fessiers"},"Extensions lombaires":{"img":"sport-images/back-extension.webp","kind":"Banc","muscles":"Lombaires"},"Crunch machine":{"img":"sport-images/crunch-machine.webp","kind":"Machine","muscles":"Abdominaux"},"Crunch poulie":{"img":"sport-images/crunch-cable.webp","kind":"Poulie","muscles":"Abdominaux"},"Rotation du buste machine":{"img":"sport-images/rotation.webp","kind":"Machine","muscles":"Obliques"},"Obliques à la poulie":{"img":"sport-images/woodchop.webp","kind":"Poulie","muscles":"Obliques"},"Leg curl":{"img":"sport-images/leg-curl-lying.webp","kind":"Machine","muscles":"Ischio-jambiers"},"Leg curl allongé":{"img":"sport-images/leg-curl-lying.webp","kind":"Machine","muscles":"Ischio-jambiers"},"Mollets assis":{"img":"sport-images/calf-seated.webp","kind":"Machine","muscles":"Mollets"},"Mollets":{"img":"sport-images/calf-generic.webp","kind":"Machine","muscles":"Mollets"},"Mollets debout":{"img":"sport-images/calf-standing.webp","kind":"Machine","muscles":"Mollets"},"Développé incliné haltères":{"img":"sport-images/incline-db.webp","kind":"Haltères","muscles":"Pectoraux • Épaules"},"Développé épaules haltères":{"img":"sport-images/overhead-db.webp","kind":"Haltères","muscles":"Épaules • Triceps"},"Écartés à la poulie":{"img":"sport-images/cable-fly.webp","kind":"Poulie","muscles":"Pectoraux"},"Rowing machine":{"img":"sport-images/machine-row.webp","kind":"Machine","muscles":"Dos • Biceps"},"Pull-over à la poulie":{"img":"sport-images/pullover.webp","kind":"Poulie","muscles":"Grand dorsal"},"Gainage":{"img":"sport-images/plank.webp","kind":"Poids du corps","muscles":"Abdominaux"},"Gainage planche":{"img":"sport-images/plank.webp","kind":"Poids du corps","muscles":"Abdominaux"},"Relevé de jambes":{"img":"sport-images/leg-raise.webp","kind":"Poids du corps","muscles":"Abdominaux"},"Relevés de jambes suspendu":{"img":"sport-images/leg-raise.webp","kind":"Poids du corps","muscles":"Abdominaux"},"Hip thrust":{"img":"sport-images/hip-thrust.webp","kind":"Barre","muscles":"Fessiers"},"Hack squat":{"img":"sport-images/hack-squat.webp","kind":"Machine","muscles":"Quadriceps • Fessiers"},"Élévations frontales":{"img":"sport-images/front-raise.webp","kind":"Disque","muscles":"Deltoïdes antérieurs"},"Shrugs haltères":{"img":"sport-images/shrug.webp","kind":"Haltères","muscles":"Trapèzes"},"Presse à cuisses":{"img":"sport-images/press.webp","kind":"Machine","muscles":"Quadriceps • Fessiers"},"Poulie triceps":{"img":"sport-images/triceps.webp","kind":"Poulie","muscles":"Triceps"},"Fentes":{"kind":"Haltères","muscles":"Quadriceps • Fessiers","img":"sport-images/lunges-guided.webp"},"Crunch":{"kind":"Machine (illustration)","muscles":"Abdominaux","img":"sport-images/crunch-machine.webp"},"Course":{"kind":"Cardio","muscles":"Endurance","img":"sport-images/running.webp"},"Vélo":{"kind":"Cardio","muscles":"Endurance","img":"sport-images/cycling.webp"},"Rameur":{"kind":"Cardio","muscles":"Endurance","img":"sport-images/rowing-cardio.webp"},"Vélo elliptique":{"kind":"Cardio","muscles":"Endurance • Jambes • Bras","img":"sport-images/elliptical.webp"},"Extension triceps unilatérale à la poulie":{"img":"sport-images/triceps-unilateral.jpg","kind":"Poulie haute • Poignée","muscles":"Triceps"},"Extension triceps à la corde au-dessus de la tête":{"img":"sport-images/triceps-rope-overhead.webp","kind":"Poulie basse • Corde","muscles":"Triceps"}};
const nsNewExercises = {"Pectoraux":["Développé couché haltères","Chest press","Pec deck","Chest press inclinée","Développé incliné haltères","Écartés à la poulie"],"Jambes":["Leg extension","Adducteurs machine","Mollets assis","Mollets debout","Hip thrust","Hack squat"],"Épaules":["Shoulder press","Face pull","Développé épaules haltères","Élévations frontales","Shrugs haltères"],"Dos":["Tractions assistées","Extensions lombaires","Pull-over à la poulie","Reverse pec deck"],"Bras":["Barre au front","Curl pupitre machine","Poulie triceps","Triceps à la corde","Curl incliné assis","Extension triceps unilatérale à la poulie","Extension triceps à la corde au-dessus de la tête"],"Abdominaux":["Crunch machine","Crunch poulie"]};
for(const [group,names] of Object.entries(nsNewExercises))nxSportGroups[group].push(...names.filter(n=>!nxSportGroups[group].includes(n)));
const nsNormalizeName = n=>String(n||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
const nsPhotos = new Map(Object.entries(nsPhotoData).map(([name,value])=>[nsNormalizeName(name),value]));
function nsPhoto(x){
 const origin=x.origin||nsGet('custom',[]).find(e=>e.name===x.name&&e.group===x.group)?.origin;
 const data=nsPhotos.get(nsNormalizeName(origin?.name||x.name))||{};
 return origin&&origin.group!==x.group?{...data,muscles:x.group}:data;
}
let nsPictures=[],nsPicturesReady=false;
const nsPictureKey=x=>JSON.stringify([x.group,x.name]);
const nsPicture=x=>nsPictures.find(p=>p.key===nsPictureKey(x))?.src||'';
const nsValidPicture=p=>typeof p?.key==='string'&&typeof p.src==='string'&&/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(p.src);
const nsPicturesStartup=(async()=>{
 try{
  const db=await nxTravelDb();
  const rows=await nxIdbRequest(db.transaction('data').objectStore('data').get('sportPhotos'))??[];
  if(!Array.isArray(rows)||!rows.every(nsValidPicture))throw Error();
  nsPictures=rows;nsPicturesReady=true;
  if(document.querySelector('#nsLibrary'))nsFilter($('#nsSearch')?.value||'');
 }catch{console.warn('Photos Sport indisponibles')}
})();
async function nsWritePictures(rows){
 const db=await nxTravelDb();
 await new Promise((ok,fail)=>{
  const tx=db.transaction('data','readwrite');
  tx.oncomplete=ok;tx.onabort=()=>fail(tx.error);
  tx.objectStore('data').put(rows,'sportPhotos');
 });
 nsPictures=rows;
}
function nsUpdatePicture(x,src){
 const key=nsPictureKey(x),rows=nsPictures.filter(p=>p.key!==key);
 if(src)rows.push({key,src});
 return nsWritePictures(rows);
}
function nsPicturePreview(el){
 const src=el.picture||el.original;
 el.innerHTML=`<input hidden type="file" accept="image/*" onchange="nsPickPicture(this)">
 ${src?`<img src="${src}" alt="Aperçu de l’exercice" onclick="nsZoomImage(this)" role="button" tabindex="0" onkeydown="if(event.key==='Enter'||event.key===' ')this.click()">`:''}
 <div><button class="btn" type="button" onclick="this.closest('#nsPictureBox').querySelector('input').click()">${el.picture?'Remplacer la photo':'Ajouter une photo'}</button>
 ${el.picture?`<button class="btn ns-picture-remove" type="button" onclick="nsClearPicture()">Retirer la photo</button>`:''}</div>`;
}
function nsClearPicture(){
 const el=$('#nsPictureBox');el.picture='';nsPicturePreview(el);
}
async function nsPickPicture(input){
 const file=input.files[0],el=$('#nsPictureBox');if(!file)return;
 const form=$('#nsExerciseForm'),buttons=form.querySelectorAll('button');
 buttons.forEach(b=>b.disabled=true);$('#nsFormError').hidden=true;
 try{
  const src=await travelCompressStepPhoto(file);
  if(!nsValidPicture({key:'',src}))throw Error();
  el.picture=src;nsPicturePreview(el);
 }catch{input.value='';if(el.isConnected)nsFormError('Photo illisible. Essaie une image JPEG ou PNG.')}
 finally{buttons.forEach(b=>b.disabled=false)}
}
function nsImage(x,cls='ns-active-image'){const d=nsPhoto(x),src=nsPicture(x)||nxSportEmbeddedImages[d.img];return src?`<img class="${cls}" src="${src}" alt="${esc(x.name)}" decoding="async" tabindex="0" role="button" aria-label="Agrandir : ${esc(x.name)}" onclick="event.stopPropagation();nsZoomImage(this)" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();event.stopPropagation();nsZoomImage(this)}">`:`<div class="${cls} ns-active-placeholder" aria-label="Illustration non disponible">${nsActiveIcon('gym')}</div>`;}
function nsPhotoText(x){const d=nsPhoto(x);return `<small class="ns-photo-muscles">${esc(d.muscles||x.group||'')}</small>${d.kind?`<span class="ns-photo-kind">${esc(d.kind)}</span>`:''}`;}
const nsGet=(k,d)=>get('sportSessions_'+k,d),nsPut=(k,v)=>put('sportSessions_'+k,v),nsId=()=>travelNewId();
const nsExpandedGroups=new Set();
let nsLibraryEdit=null;
let nsProgramReturn='programs';
let nsTab='home',nsDraft=[],nsName='',nsGroup='Pectoraux',nsEdit=null,nsInterval=null,nsAudio=null;
const nsBtn=(s,fn,cls='')=>`<button type="button" class="btn ${cls}" onclick="${fn}">${s}</button>`;
const nsTime=s=>`${String(Math.floor(Math.max(0,s)/60)).padStart(2,'0')}:${String(Math.max(0,s)%60).padStart(2,'0')}`;
function nsOpen(tab='home'){if(tab==='library'&&nsTab!=='library'){nsExpandedGroups.clear();nsLibraryEdit=null;}nsTab=tab;nsRender()}
// Persistent deletion markers also cover custom overrides and spelling changes.
const nsHiddenName=n=>nsNormalizeName(n).replace(/\balt[eè]res?\b|\bhalteres?\b/g,'halteres');
function nsHiddenSet(){return new Set(nsGet('hiddenExercises',[]).map(nsHiddenName));}
// Rétablissement demandé, une seule fois, sans toucher aux autres suppressions.
function nsRestoreExerciseOnce(marker,name){
 const key=nsHiddenName(name);
 if(nsGet(marker,false))return;
 const hidden=nsGet('hiddenExercises',[]),remaining=hidden.filter(n=>nsHiddenName(n)!==key);
 if(remaining.length!==hidden.length&&!nsPut('hiddenExercises',remaining))return;
 nsPut(marker,true);
}

const nsRemoved196 = ["Rotation du buste machine", "Relevés de jambes suspendu", "Obliques à la poulie", "Gainage planche", "Crunch", "Abducteurs machine", "Kickback fessier machine", "Leg curl allongé", "Mollets", "Presse à cuisses", "Extension triceps au-dessus de la tête", "Extension triceps", "Curl biceps machine", "Élévations latérales machine"];
function nsCatalogMigration196(){
 if(nsGet('catalogMigration196',false))return;
 const keys=new Set(nsRemoved196.map(nsHiddenName)), reverse=nsHiddenName('Reverse pec deck');
 const hidden=nsGet('hiddenExercises',[]), existing=new Set(hidden.map(nsHiddenName));
 if(!nsPut('hiddenExercises',[...hidden,...nsRemoved196.filter(n=>!existing.has(nsHiddenName(n)))]))return;
 const custom=nsGet('custom',[]).filter(e=>!keys.has(nsHiddenName(e.name))).map(e=>nsHiddenName(e.name)===reverse?{...e,group:'Dos'}:e);
 if(!nsPut('custom',custom))return;
 const defaults=nsGet('exerciseDefaults',{});
 for(const k of Object.keys(defaults)){try{const [g,n]=JSON.parse(k);if(keys.has(nsHiddenName(n)))delete defaults[k];else if(nsHiddenName(n)===reverse&&g!=='Dos'){const dest=JSON.stringify(['Dos',n]);if(!Object.hasOwn(defaults,dest))defaults[dest]=defaults[k];delete defaults[k];}}catch{}}
 if(!nsPut('exerciseDefaults',defaults))return;
 nsPut('catalogMigration196',true);
}
const nsBenchCanonical='Développé couché haltères';
const nsBenchKey=nsHiddenName(nsBenchCanonical).replace(/haltere$/,'halteres');
const nsIsBenchAlias=n=>nsHiddenName(n).replace(/haltere$/,'halteres')===nsBenchKey;
function nsCatalogMigration197(){
 if(nsGet('catalogMigration197',false))return;
 const custom=nsGet('custom',[]),matches=custom.filter(e=>e.group==='Pectoraux'&&nsIsBenchAlias(e.name));
 if(matches.length){const preferred=matches.find(e=>e.name===nsBenchCanonical)||matches[0];if(!nsPut('custom',[...custom.filter(e=>!(e.group==='Pectoraux'&&nsIsBenchAlias(e.name))),{...preferred,name:nsBenchCanonical}]))return;}
 const defaults=nsGet('exerciseDefaults',{}),dest=JSON.stringify(['Pectoraux',nsBenchCanonical]);
 for(const k of Object.keys(defaults)){try{const [g,n]=JSON.parse(k);if(g==='Pectoraux'&&nsIsBenchAlias(n)&&k!==dest){if(!Object.hasOwn(defaults,dest))defaults[dest]=defaults[k];delete defaults[k];}}catch{}}
 if(!nsPut('exerciseDefaults',defaults))return;
 nsPut('catalogMigration197',true);
}
// Rétablir une seule fois les exercices intégrés à la version 219.
function nsRestoreCatalog220(){
 const marker='restoreCatalog220';
 if(nsGet(marker,false))return;
 const included=new Set(Object.values(nxSportGroups).flat().map(nsHiddenName));
 const hidden=nsGet('hiddenExercises',[]);
 const remaining=hidden.filter(name=>!included.has(nsHiddenName(name)));
 if(remaining.length!==hidden.length&&!nsPut('hiddenExercises',remaining))return;
 nsPut(marker,true);
}
function nsLibrary(){nsRestoreExerciseOnce('restoreBenchDb195','Développé couché haltères');nsCatalogMigration196();nsCatalogMigration197();nsRestoreExerciseOnce('restoreSeatedCurl219','Leg curl assis');nsRestoreCatalog220();nsRestoreExerciseOnce('restoreBar221','Barre au front');const hidden=nsHiddenSet(),custom=nsGet('custom',[]).filter(x=>!hidden.has(nsHiddenName(x.name))),keys=new Set(custom.map(x=>nsHiddenName(x.name)));return [...Object.entries(nxSportGroups).flatMap(([group,names])=>names.filter(name=>!hidden.has(nsHiddenName(name))&&!keys.has(nsHiddenName(name))).map(name=>({group,name,...(nsGet('exerciseDefaults',{})[JSON.stringify([group,name])]||{})}))),...custom];}
const nsActiveIcon=(name)=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${({reps:'<path d="M20 7v5h-5M4 17v-5h5M5 8a8 8 0 0 1 13-3l2 3M19 16a8 8 0 0 1-13 3l-2-3"/>',weight:'<rect x="5" y="8" width="14" height="13" rx="2"/><path d="M9 8V5a3 3 0 0 1 6 0v3"/>',edit:'<path d="m4 16 12-12 4 4L8 20H4zM14 6l4 4"/>',play:'<path d="m7 4 13 8-13 8z" fill="currentColor" stroke="none"/>',stop:'<rect x="5" y="5" width="14" height="14" rx="2" fill="currentColor" stroke="none"/>',sets:'<path d="m12 3 9 5-9 5-9-5zM3 12l9 5 9-5M3 16l9 5 9-5"/>',clock:'<circle cx="12" cy="13" r="8"/><path d="M12 9v5l3-3M9 2h6M12 2v3M19 5l2 2"/>',gym:'<path d="M3 9v6M6 6v12M18 6v12M21 9v6M6 12h12"/>'})[name]||''}</svg>`;
function nsActiveIllustration(x){return nsImage(x);}
// Plan de cinq séances. Les charges restent à renseigner par l'utilisateur.
function nsInstallWeek226(){
 const marker='week45Installed226';
 if(nsGet(marker,false))return;
 const programs=nsGet('programs',[]);
 if(!Array.isArray(programs))return;
 // Exercice, séries, répétitions minimum et maximum, repos en secondes.
 const days=[
  ['Lundi · Push',[
   ['Développé couché haltères',3,8,10,90],
   ['Chest press inclinée',3,10,12,90],
   ['Pec deck',3,12,15,60],
   ['Élévations latérales',3,12,15,60],
   ['Barre au front',3,10,12,90],
   ['Triceps à la corde',2,12,15,60]]],
  ['Mardi · Pull',[
   ['Tirage vertical',3,8,12,90],
   ['Rowing',3,8,12,90],
   ['Tirage horizontal',3,10,12,90],
   ['Reverse pec deck',3,12,15,60],
   ['Curl incliné assis',3,10,12,60],
   ['Curl marteau',2,12,15,60]]],
  ['Mercredi · Legs',[
   ['Hack squat',3,8,10,120],
   ['Presse',3,10,12,90],
   ['Leg extension',3,12,15,60],
   ['Leg curl assis',3,10,12,90],
   ['Mollets debout',3,15,20,60],
   ['Crunch machine',2,15,20,60]]],
  ['Jeudi · Upper',[
   ['Développé incliné haltères',3,8,12,90],
   ['Tirage vertical',3,8,12,90],
   ['Shoulder press',3,8,12,90],
   ['Tirage horizontal',3,10,12,90],
   ['Curl pupitre machine',2,10,12,60],
   ['Triceps à la corde',2,10,12,60]]],
  ['Vendredi · Lower',[
   ['Hip thrust',4,8,12,120],
   ['Leg curl assis',4,10,12,90],
   ['Fentes',3,10,10,90],
   ['Adducteurs machine',2,12,15,60],
   ['Mollets assis',3,15,20,60],
   ['Crunch poulie',2,15,20,60]]]
 ];
 const groups=new Map(Object.entries(nxSportGroups).flatMap(([g,names])=>names.map(n=>[n,g])));
 const additions=[];
 for(const [title,rows] of days){
  const preset='week45-226-'+title;
  if(programs.some(p=>p.preset===preset))continue;
  let name=title;
  for(let i=2;programs.some(p=>p.name===name);i++)name=title+' ('+i+')';
  const exercises=rows.map(([name,sets,reps,max,rest])=>{
   const group=groups.get(name);
   const notes=name==='Fentes'?'10 répétitions par jambe':'Objectif de '+reps+' à '+max+' répétitions';
   return {name,group,sets,reps,rest,notes,weight:0,timed:false,zones:nsInferZones(name,group)};
  });
  additions.push({preset,name,exercises});
 }
 if(additions.length&&!nsPut('programs',[...programs,...additions]))return;
 nsPut(marker,true);
}
function nsRender(){if(nsTab==='home'||nsTab==='programs'||nsTab==='start')nsInstallWeek226();const back=document.querySelector('#tool')?.previousElementSibling?.querySelector('button');if(back){back.textContent=nsTab==='active'?'← Sport':'← Modules';back.onclick=nsTab==='active'?()=>nsOpen('home'):()=>gen2Modules(false);}const a=nsGet('active',null),ps=nsGet('programs',[]),hist=get('sportSessions',[]);let h='';
const navItems=[['library','Exercices','<path d="m6 6 12 12M4 10l6-6M14 20l6-6M2 8l6-6M16 22l6-6"/>'],['stats','Performances','<path d="M4 19V5M4 19h16M8 15l4-4 3 2 5-6"/>'],['programs','Mes programmes','<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V2h6v2M9 9h6M9 13h6M9 17h4"/>'],['history','Historique','<path d="M4.5 5.5V10H9"/><path d="M4.8 10a8 8 0 1 0 2.2-3.8"/><path d="M12 8v4l2.5 1.5"/>']];
if(nsTab==='home'){h=`<button type="button" class="btn ns-session-launch" aria-label="${a?'Reprendre ma séance':'Démarrer ma séance'}" onclick="${a?"nsOpen('active')":"nsOpen('start')"}"><svg viewBox="0 0 340 90" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false"><defs><linearGradient id="nsLaunchGradient" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#1549a1"/><stop offset="100%" stop-color="#328aff"/></linearGradient><clipPath id="nsLaunchClip"><rect width="340" height="90" rx="14"/></clipPath></defs><g clip-path="url(#nsLaunchClip)"><rect width="340" height="90" rx="14" fill="url(#nsLaunchGradient)"/><path d="M260 0 h16 l-55 90 h-16 Z M284 0 h16 l-55 90 h-16 Z M308 0 h16 l-55 90 h-16 Z" fill="#ffffff" opacity=".07"/><g font-family="Arial, sans-serif"><text x="18" y="31" font-size="11" fill="#c6dfff" letter-spacing="2">ENTRAÎNEMENT</text><text x="18" y="57" font-size="18" font-weight="600" fill="#ffffff">${a?'Reprendre ma séance':'Démarrer ma séance'}</text></g><circle cx="298" cy="45" r="23" fill="#ffffff"/><path d="M293 35 L307 45 L293 55 Z" fill="#2475e6"/></g></svg></button><div class="card ns-menu"><h2>Mon sport</h2>${navItems.map(([k,t,icon])=>`<button type="button" class="btn ns-nav" onclick="nsOpen('${k}')"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icon}</svg><span>${t}</span><svg class="ns-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg></button>`).join('')}</div>`}
if(nsTab==='start'||nsTab==='programs'){h=`<button type="button" class="btn ns-create-banner" onclick="nsNew()" aria-label="Créer un programme"><svg viewBox="0 0 340 80" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs><linearGradient id="nsCreateGradient" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#1549a1"/><stop offset="100%" stop-color="#328aff"/></linearGradient><clipPath id="nsCreateClip"><rect width="340" height="80" rx="17"/></clipPath></defs><g clip-path="url(#nsCreateClip)"><rect width="340" height="80" rx="17" fill="url(#nsCreateGradient)"/><path d="M260 0 h16 l-55 80 h-16 Z M284 0 h16 l-55 80 h-16 Z M308 0 h16 l-55 80 h-16 Z" fill="#fff" opacity=".07"/><g font-family="Arial,sans-serif"><text x="19" y="28" font-size="11" fill="#c6dfff" letter-spacing="2">ENTRAÎNEMENT</text><text x="19" y="54" font-size="18" font-weight="600" fill="#fff">Créer un programme</text></g></g></svg></button><div class="card ns-program-panel"><div class="ns-program-heading"><h2>Mes programmes</h2><span class="ns-program-count">${ps.length} programme${ps.length===1?'':'s'}</span></div>${ps.map((p,i)=>`<article class="ns-program-card" style="--ns-accent:${['#2788ff','#9254ee','#16c4df'][i%3]}"><div class="ns-program-title-row"><button type="button" class="ns-program-info" onclick="nsNew(false,${i})" aria-label="Modifier ${esc(p.name)}"><span><strong>${esc(p.name)}</strong><small>${p.exercises.length} exercice${p.exercises.length===1?'':'s'}</small></span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg></button>${nsOrderButtons("program",i,ps.length)}</div><div class="ns-program-controls"><button type="button" class="btn ns-program-start" onclick="nsStart(${i})"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M5 3l16 9-16 9z"/></svg>Démarrer</button><button type="button" class="btn ns-program-edit" onclick="nsNew(false,${i})"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m4 15 11-11 5 5L9 20H4zM16 3l2-2 5 5-2 2z"/></svg>Modifier</button><button type="button" class="btn danger ns-program-delete" aria-label="Supprimer ce programme" onclick="nsRemoveProgram(${i})">×</button></div></article>`).join('')||'<p class="muted">Aucun programme enregistré.</p>'}</div>`}
if(nsTab==='edit'){h=`<div class="card stack"><h2>${nsEdit==='free'?'Séance libre':'Mon programme'}</h2><label>Nom<input class="field" value="${esc(nsName)}" oninput="nsName=this.value" placeholder="Ex. Haut du corps"></label><label>Groupe musculaire<select class="field" onchange="nsGroup=this.value;nsRender()">${Object.keys(nxSportGroups).concat('Personnalisés').map(g=>`<option ${g===nsGroup?'selected':''}>${g}</option>`).join('')}</select></label><div class="ns-picker"><input class="field" id="nsPickerSearch" placeholder="Rechercher un exercice" oninput="nsPickerFilter(this.value)"><div id="nsPickerItems">${nsPickerHTML('')}</div></div></div>${nsDraft.map((x,i)=>`<div class="card stack ns-draft-card"><div class="ns-heading ns-draft-illustrated">${nsImage(x,'ns-draft-photo')}<strong>${esc(x.name)}</strong>${nsOrderButtons("draft",i,nsDraft.length)}${nsBtn('×',`nsDraft.splice(${i},1);nsRender()`,'danger')}</div><div class="ns-grid">${[['sets','Séries',1,20],['reps',x.timed?'Durée (s)':'Répétitions',1,3600],['weight','Charge (kg)',0,1000],['rest','Repos (s)',0,600]].map(([k,l,min,max])=>`<label>${l}<input class="field" type="number" min="${min}" max="${max}" step="${k==='weight'?'any':'1'}" value="${x[k]}" onchange="nsDraft[${i}].${k}=Math.min(${max},Math.max(${min},Number(this.value)||0));this.value=nsDraft[${i}].${k}"></label>`).join('')}</div><label class="ns-check"><input type="checkbox" ${x.timed?'checked':''} onchange="nsDraft[${i}].timed=this.checked;nsRender()"> Exercice chronométré</label><label>Notes<input class="field" value="${esc(x.notes||'')}" oninput="nsDraft[${i}].notes=this.value"></label></div>`).join('')}${nsBtn(nsEdit==='free'?'Démarrer':'Enregistrer le programme','nsSaveProgram()','primary nx-accent-action')}`}
if(nsTab==='library'){h=`<div class="card stack"><div class="ns-library-heading"><h2>Bibliothèque d’exercices</h2><button type="button" class="nx-accent-action btn ns-add-exercise" aria-label="Ajouter un exercice" onclick="nsOpenExerciseForm()">+</button></div><input class="field" id="nsSearch" placeholder="Rechercher un exercice" oninput="nsFilter(this.value)"><div id="nsLibrary">${nsLibraryHTML('')}</div></div>`}
if(nsTab==='active'){if(!a){nsTab='home';return nsRender()}const x=a.exercises[a.index];h=`<div class="card stack ns-active-main"><h2>${esc(a.name)}</h2><div class="ns-actions"><span>Exercice ${a.index+1}/${a.exercises.length}</span><strong id="nsElapsed" class="ns-elapsed-pill">${nsTime(Math.floor((Date.now()-a.start)/1000))}</strong></div><progress max="${a.exercises.reduce((s,e)=>s+e.sets,0)}" value="${a.exercises.reduce((s,e)=>s+e.done.length,0)}"></progress><div class="ns-active-exercise">${nsActiveIllustration(x)}<div class="ns-active-exercise-info"><h2>${esc(x.name)}</h2>${nsPhotoText(x)}</div></div>${x.notes?`<p class="muted">${esc(x.notes)}</p>`:''}${x.done.map((d,i)=>`<div class="ns-item ns-completed">✓ Série ${i+1} · ${d.reps} ${x.timed?'s':'reps'} · ${fmt(d.weight)} kg</div>`).join('')} ${x.done.length<x.sets?`<div class="ns-grid"><label><span class="ns-active-label">${nsActiveIcon('reps')}${x.timed?'Durée (s)':'Répétitions'}</span><div class="ns-number-step"><button type="button" class="btn" onclick="nsStepValue('nsReps',-1)" aria-label="Diminuer">−</button><input class="field" id="nsReps" type="number" min="1" value="${x.reps}"><button type="button" class="btn" onclick="nsStepValue('nsReps',1)" aria-label="Augmenter">+</button></div></label><label><span class="ns-active-label">${nsActiveIcon('weight')}Charge (kg)</span><div class="ns-number-step"><button type="button" class="btn" onclick="nsStepValue('nsWeight',-1)" aria-label="Diminuer">−</button><input class="field" id="nsWeight" type="number" min="0" step="any" value="${x.weight}"><button type="button" class="btn" onclick="nsStepValue('nsWeight',1)" aria-label="Augmenter">+</button></div></label></div>${x.timed?nsBtn('Lancer le chrono exercice','nsExerciseTimer()'):''}${nsBtn('<span class="ns-validate-check">✓</span> Valider la série '+(x.done.length+1)+'/'+x.sets,'nsValidate()','primary')}`:'<p>Exercice terminé ✓</p>'}</div><div class="card stack ns-active-rest"><div class="ns-timer-head"><h3 id="nsTimerLabel">${a.mode==='exercise'?'Chrono exercice':'Temps de repos'}</h3><div class="ns-rest-edit">${nsActiveIcon('edit')}<input class="field" aria-label="Temps de repos en secondes" id="nsRest" type="number" min="0" max="600" value="${x.rest}" onchange="nsSetRest(this.value);this.value=nsGet('active',null).exercises[nsGet('active',null).index].rest"></div></div><div class="ns-clock" id="nsCountdown">${nsTime(a.end?Math.ceil((a.end-Date.now())/1000):x.rest)}</div><div class="ns-actions">${nsBtn(nsActiveIcon('play')+' Lancer repos','nsRestStart()','primary')}${nsBtn(nsActiveIcon('stop')+' Arrêter','nsStopTimer()')}</div></div><div class="card ns-active-summary"><div>${nsActiveIcon('sets')}<span><small>Série</small><strong>${Math.min(x.done.length+1,x.sets)}/${x.sets}</strong></span></div><div>${nsActiveIcon('clock')}<span><small>Repos</small><strong><span id="nsSummaryRest">${x.rest}</span> s</strong></span></div><div>${nsActiveIcon('gym')}<span><small>Objectif</small><strong>${esc(x.group||nsMuscleGroup(x)||'—')}</strong></span></div></div>`}
if(nsTab==='history'){h=`<div class="card stack ns-history"><h2>Historique (${hist.length})</h2>${hist.slice().sort((a,b)=>String(b.date).localeCompare(String(a.date))).map(x=>`<div class="ns-item ns-history-item"><div class="ns-history-top"><div class="ns-history-info"><strong>${esc(x.name)}</strong><small>${esc(nexoDisplayDate(x.date))} · ${x.minutes} min</small></div><button type="button" class="ns-delete-exercise ns-history-delete" aria-label="Supprimer la séance" onclick="nsDeleteHistory('${String(x.id).replace(/[^a-zA-Z0-9_-]/g,'')}')">×</button></div>${x.exercises?`<details><summary>Voir les exercices</summary>${x.exercises.map(e=>`<p>${esc(e.name)} : ${e.done.map(d=>`${d.reps} ${e.timed?'s':'reps'} × ${fmt(d.weight)} kg`).join(' / ')||'Non réalisé'}</p>`).join('')}</details>`:''}${x.notes?`<small>${esc(x.notes)}</small>`:''}</div>`).join('')||'<p>Aucune séance.</p>'}</div>`}
if(nsTab==='stats'){h=nsPerformanceHTML(hist)}
content(`<div class="nx-sport${nsTab==='edit'?' ns-draft-editor':nsTab==='active'?' ns-active-screen':''}">${nsTab==='active'?`<div class="bar ns-active-toolbar">${nsBtn('Abandonner','nsAbandon()','danger')}${nsBtn('Terminer','nsFinish()','primary')}<div class="ns-active-nav"><button type="button" class="btn" onclick="nsMove(-1)" aria-label="Exercice précédent" ${a.index===0?'disabled':''}>‹</button><span>${a.index+1}/${a.exercises.length}</span><button type="button" class="btn" onclick="nsMove(1)" aria-label="Exercice suivant" ${a.index===a.exercises.length-1?'disabled':''}>›</button></div></div>`:nsTab!=='home'?`<div class="bar">${nsTab==='edit'?nsBtn('← Mes programmes',"nsOpen(nsProgramReturn)"):nsBtn('← Sport',"nsOpen('home')")}</div>`:''}${h}</div>`);nsTick();}
function nsLibraryHTML(q){const all=nsLibrary(),query=q.trim().toLocaleLowerCase('fr'),groups=[...new Set([...Object.keys(nxSportGroups),...all.map(x=>x.group)])];const html=groups.map(group=>{const items=all.map((x,i)=>({...x,i})).filter(x=>x.group===group&&(x.name+' '+x.group+' '+(nsPhoto(x).muscles||'')).toLocaleLowerCase('fr').includes(query)).sort((a,b)=>a.name.localeCompare(b.name,'fr'));if(!items.length)return '';const expanded=!!query||nsExpandedGroups.has(group);return `<section class="ns-library-group"><h3><button type="button" class="ns-group-toggle" data-group="${esc(group)}" aria-expanded="${expanded}" onclick="nsToggleGroup(this)"><span>${esc(group)} <small>(${items.length})</small></span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button></h3><div class="ns-group-items" ${expanded?'':'hidden'}>${items.map(x=>`<div class="ns-item ns-library-row">${nsImage(x,'ns-library-photo')}<button type="button" class="ns-exercise-name" aria-label="Modifier ${esc(x.name)}" onclick="nsEditExercise(${x.i})"><span class="ns-library-exercise-info"><strong>${esc(x.name)}</strong>${nsPhotoText(x)}</span></button><button type="button" class="ns-delete-exercise" aria-label="Supprimer cet exercice" onclick="nsDeleteExercise(${x.i})">×</button></div>`).join('')}</div></section>`}).join('');return html||'<p class="muted">Aucun exercice trouvé.</p>'}
function nsToggleGroup(btn){const group=btn.dataset.group,expanded=btn.getAttribute('aria-expanded')==='true';if(expanded)nsExpandedGroups.delete(group);else nsExpandedGroups.add(group);btn.setAttribute('aria-expanded',String(!expanded));btn.closest('.ns-library-group').querySelector('.ns-group-items').hidden=expanded;}
function nsFilter(q){$('#nsLibrary').innerHTML=nsLibraryHTML(q)}
async function nsDeleteExercise(i){const x=nsLibrary()[i];if(!x||!confirm('Supprimer définitivement « '+x.name+' » de la bibliothèque ? Les programmes et séances enregistrés seront conservés.'))return;const key=nsHiddenName(x.name),hidden=nsGet('hiddenExercises',[]);if(!nsHiddenSet().has(key)&&!nsPut('hiddenExercises',[...hidden,x.name]))return;const custom=nsGet('custom',[]);nsPut('custom',custom.filter(e=>nsHiddenName(e.name)!==key));const defaults=nsGet('exerciseDefaults',{});for(const k of Object.keys(defaults)){try{if(nsHiddenName(JSON.parse(k)[1])===key)delete defaults[k];}catch{}}nsPut('exerciseDefaults',defaults);
 await nsPicturesStartup;
 if(nsPicture(x))try{await nsUpdatePicture(x,'')}catch{alert('Impossible de retirer la photo.')}
 if(!$('#nsLibrary'))return;
 nsFilter($('#nsSearch')?.value||'');toast('Exercice supprimé définitivement')}
function nsDefaults(x){const timed=x.timed??(/^gainage/i.test(x.name)||x.group==='Cardio');return {sets:x.sets??(x.group==='Cardio'?1:3),reps:x.reps??(timed?(x.group==='Cardio'?300:30):12),weight:x.weight??0,rest:x.rest??(x.group==='Cardio'?60:90),timed};}
function nsExerciseSummary(x){const d=nsDefaults(x);return `${d.sets} × ${d.reps} ${d.timed?'s':'répétitions'} · repos ${d.rest} s${d.weight?' · '+fmt(d.weight)+' kg':''}`;}
function nsExerciseForm(){const x=nsLibraryEdit||{name:'',group:'Pectoraux'},d=nsDefaults(x);return `<div class="stack" id="nsExerciseForm"><h3>${nsLibraryEdit?'Modifier un exercice':'Ajouter un exercice'}</h3><input class="field" id="nsCustom" placeholder="Nom de l’exercice" value="${esc(x.name)}" aria-label="Nom de l’exercice"><div id="nsPictureBox"></div><select class="field" id="nsCustomGroup" aria-label="Catégorie musculaire" onchange="if(!nsLibraryEdit)nsGroupDefaults(this.value);nsRefreshZoneFields()">${Object.keys(nxSportGroups).map(g=>`<option ${g===x.group?'selected':''}>${g}</option>`).join('')}</select><div id="nsZoneFields" ${nsZoneOptions[x.group]?'':'hidden'}>${nsZoneFields(x.group,nsExerciseZones(x))}</div><label class="ns-check"><input type="checkbox" id="nsCustomTimed" ${d.timed?'checked':''} onchange="document.getElementById('nsCustomRepLabel').textContent=this.checked?'Durée (s)':'Répétitions'"> Exercice chronométré</label><div class="ns-grid">${[['Sets','Séries',d.sets,1,20],['Reps',d.timed?'Durée (s)':'Répétitions',d.reps,1,3600],['Weight','Charge (kg)',d.weight,0,1000],['Rest','Repos (s)',d.rest,0,600]].map(([k,l,v,min,max])=>`<label><span ${k==='Reps'?'id="nsCustomRepLabel"':''}>${l}</span><input class="field" id="nsCustom${k}" type="number" min="${min}" max="${max}" step="${k==='Weight'?'any':'1'}" value="${v}"></label>`).join('')}</div>${nsBtn(nsLibraryEdit?'Enregistrer':'Ajouter','nsCustomAdd()','primary nx-accent-action')}${nsBtn('Annuler','nsCloseExerciseForm()')}</div>`;}
function nsGroupDefaults(group){const d=nsDefaults({group});for(const [k,v] of Object.entries(d)){const el=$('#nsCustom'+k[0].toUpperCase()+k.slice(1));if(!el)continue;if(k==='timed')el.checked=v;else el.value=v;}$('#nsCustomRepLabel').textContent=d.timed?'Durée (s)':'Répétitions';}
function nsOpenExerciseForm(i=null){nsLibraryEdit=i===null?null:nsLibrary()[i];if(i!==null&&!nsLibraryEdit)return;nxModal(`<div class="nx-sport ns-exercise-modal">${nsExerciseForm()}<p id="nsFormError" role="alert" hidden></p></div>`);
 const box=$('#nsPictureBox'),x=nsLibraryEdit;
 nsPicturesStartup.then(()=>{
  if(!box.isConnected)return;
  if(!nsPicturesReady){box.textContent='Photos indisponibles. Relance NEXO.';return}
  box.original=x?nxSportEmbeddedImages[nsPhoto(x).img]:'';
  box.picture=x?nsPicture(x):'';
  nsPicturePreview(box);
 });
}
function nsCloseExerciseForm(){nxCloseModal();nsLibraryEdit=null;}
function nsEditExercise(i){nsOpenExerciseForm(i);}
function nsFormError(message){const el=$('#nsFormError');if(el){el.textContent=message;el.hidden=false;}}
async function nsCustomAdd(){const name=$('#nsCustom').value.trim(),group=$('#nsCustomGroup').value;if(!name)return nsFormError('Indique un nom');if(!nsHiddenName(name))return nsFormError('Indique un nom avec des lettres ou des chiffres');
 if(nsLibrary().some(x=>(!nsLibraryEdit||nsPictureKey(x)!==nsPictureKey(nsLibraryEdit))&&nsHiddenName(x.name)===nsHiddenName(name)))return nsFormError('Exercice déjà présent');const d={timed:$('#nsCustomTimed').checked};if(nsZoneOptions[group])d.zones=[...document.querySelectorAll('input[name="nsZone"]:checked')].map(el=>el.value);for(const [k,min,max] of [['sets',1,20],['reps',1,3600],['weight',0,1000],['rest',0,600]]){const el=$('#nsCustom'+k[0].toUpperCase()+k.slice(1)),v=Number(el.value);if(!el.value.trim()||!Number.isFinite(v)||v<min||v>max||(k!=='weight'&&!Number.isInteger(v)))return nsFormError('Vérifie les valeurs');d[k]=v;}
 const old=nsLibraryEdit,x={name,group},box=$('#nsPictureBox');
 const changed=old&&nsPictureKey(old)!==nsPictureKey(x);
 const source=old||x;
 const matches=e=>e.name===source.name&&(!e.group||e.group===source.group);
 const hidden=nsGet('hiddenExercises',[]);
 if(!old&&nsHiddenSet().has(nsHiddenName(name))&&!confirm('Recréer volontairement cet exercice supprimé ?'))return;
 const custom=nsGet('custom',[]),prior=custom.find(matches);
 const defaults=nsGet('exerciseDefaults',{});
 const updates={};
 if(old&&!changed&&!prior){
  defaults[nsPictureKey(old)]=d;
  updates.sportSessions_exerciseDefaults=defaults;
 }else{
  const origin=prior?.origin||{name:source.name,group:source.group};
  const item={...prior,...x,...d,zones:d.zones||[],origin};
  updates.sportSessions_custom=[...custom.filter(e=>!matches(e)&&nsHiddenName(e.name)!==nsHiddenName(name)),item];
  const remaining=hidden.filter(n=>nsHiddenName(n)!==nsHiddenName(name));
  if(changed&&nsHiddenName(old.name)!==nsHiddenName(name)&&Object.values(nxSportGroups).some(names=>names.includes(old.name)))remaining.push(old.name);
  updates.sportSessions_hiddenExercises=remaining;
  delete defaults[nsPictureKey(source)];
  updates.sportSessions_exerciseDefaults=defaults;
 }
 const revise=e=>matches(e)?{...e,...x,zones:d.zones||nsInferZones(name,group)}:e;
 const reviseSession=s=>Array.isArray(s?.exercises)?{...s,exercises:s.exercises.map(revise)}:s;
 if(changed){
  updates.sportSessions_programs=nsGet('programs',[]).map(reviseSession);
  updates.sportSessions=get('sportSessions',[]).map(reviseSession);
  const active=nsGet('active',null);
  if(active)updates.sportSessions_active=reviseSession(active);
 }
 const form=$('#nsExerciseForm');
 if(form.inert)return;
 form.inert=true;
 const undo=[];
 try{
  await nsPicturesStartup;
  if(!form.isConnected)return;
  if(changed&&!nsPicturesReady)throw Error('Photos indisponibles. Relance NEXO avant de modifier cet exercice.');
  for(const [k,v] of Object.entries(updates)){
   const key='tb_'+k,prev=localStorage.getItem(key),next=JSON.stringify(v);
   if(prev===next)continue;
   localStorage.setItem(key,next);undo.unshift([key,prev]);
  }
  const src=box.picture??nsPicture(source);
  if(src!==nsPicture(x)||(changed&&nsPicture(source))){
   const rows=nsPictures.filter(p=>p.key!==nsPictureKey(source)&&p.key!==nsPictureKey(x));
   if(src)rows.push({key:nsPictureKey(x),src});
   await nsWritePictures(rows);
  }
 }catch(err){
  for(const [key,prev] of undo)prev===null?localStorage.removeItem(key):localStorage.setItem(key,prev);
  return nsFormError(!nsPicturesReady?err.message:'Enregistrement impossible. Vérifie l’espace disponible et réessaie.');
 }finally{form.inert=false}
 if(changed)nsDraft=nsDraft.map(revise);
 nsExpandedGroups.add(group);
 if(form.isConnected)nsCloseExerciseForm();
 const search=$('#nsSearch');
 if(search){
  if(changed&&!name.toLowerCase().includes(search.value.toLowerCase()))search.value='';
  nsFilter(search.value);
 }
 toast('Exercice enregistré');
}
function nsNew(free=false,i=null){nsProgramReturn=nsTab==='start'?'start':'programs';const p=i===null?null:nsGet('programs',[])[i];nsEdit=free?'free':i;nsDraft=p?JSON.parse(JSON.stringify(p.exercises)):[];nsName=p?.name||(free?'Séance libre':'');nsOpen('edit')}
function nsPickerHTML(q){const search=nsNormalizeName(q),items=nsLibrary().map((x,i)=>({...x,i})).filter(x=>(x.group===nsGroup||(nsGroup==='Personnalisés'&&!nxSportGroups[x.group]))&&(!search||nsNormalizeName(x.name+' '+(nsPhoto(x).muscles||'')).includes(search))).sort((a,b)=>a.name.localeCompare(b.name,'fr'));return items.map(x=>`<div class="ns-picker-row">${nsImage(x,'ns-library-photo')}<div class="ns-library-exercise-info"><strong>${esc(x.name)}</strong>${nsPhotoText(x)}</div><button type="button" class="nx-accent-action btn primary ns-picker-add" aria-label="Ajouter ${esc(x.name)}" onclick="nsAddExercise(${x.i})">Ajouter</button></div>`).join('')||'<p class="muted">Aucun exercice trouvé.</p>';}
function nsPickerFilter(q){const el=$('#nsPickerItems');if(el)el.innerHTML=nsPickerHTML(q);}
function nsAddExercise(i){const x=nsLibrary()[i];if(!x)return;const name=x.name,d=nsDefaults(x),last=get('sportSessions',[]).slice().reverse().flatMap(s=>s.exercises||[]).find(e=>e.name===name&&Array.isArray(e.done)&&e.done.length);nsDraft.push({name,group:x.group,zones:nsExerciseZones(x),...d,weight:last?.done.at(-1)?.weight??d.weight,notes:''});nsRender();}
function nsSaveProgram(){if(!nsName.trim()||!nsDraft.length)return toast('Ajoute un nom et un exercice');const p={name:nsName.trim(),exercises:nsDraft};if(nsEdit==='free')return nsLaunch(p);const ps=nsGet('programs',[]);if(nsEdit===null)ps.push(p);else ps[nsEdit]=p;nsPut('programs',ps);nsOpen('programs');toast('Programme enregistré')}
function nsRemoveProgram(i){if(confirm('Supprimer ce programme ?')){const ps=nsGet('programs',[]);ps.splice(i,1);nsPut('programs',ps);nsRender()}}
function nsStart(i){nsLaunch(nsGet('programs',[])[i])}
function nsUnlock(){try{nsAudio=nsAudio||new (window.AudioContext||window.webkitAudioContext)();nsAudio.resume()}catch(e){}}
function nsLaunch(p){if(nsGet('active',null)&&!confirm('Remplacer la séance en cours ?'))return;nsUnlock();nsPut('active',{name:p.name,exercises:p.exercises.map(e=>({...e,group:nsMuscleGroup(e),zones:nsExerciseZones(e),done:[]})),index:0,start:Date.now(),end:0,mode:''});nsOpen('active')}
function nsStepValue(id,delta){const el=document.getElementById(id);if(!el)return;const n=Number(el.value);el.value=String(Math.max(Number(el.min)||0,Math.round(((Number.isFinite(n)?n:0)+delta)*100)/100));}
function nsValidate(){const a=nsGet('active',null),x=a.exercises[a.index],r=Number($('#nsReps').value),w=Number($('#nsWeight').value);if(!Number.isInteger(r)||r<1||!Number.isFinite(w)||w<0)return toast('Vérifie les valeurs');if(x.done.length>=x.sets)return;x.done.push({reps:r,weight:w});x.reps=r;x.weight=w;nsUnlock();a.end=x.rest?Date.now()+x.rest*1000:0;a.mode='rest';nsPut('active',a);nsRender()}
function nsSetRest(v){const a=nsGet('active',null);a.exercises[a.index].rest=Math.min(600,Math.max(0,Math.round(Number(v)||0)));nsPut('active',a)}
function nsTimer(mode,s){if(!Number.isFinite(s)||s<=0)return toast('Indique une durée positive');nsUnlock();const a=nsGet('active',null);a.mode=mode;a.end=Date.now()+s*1000;nsPut('active',a);nsTick()}
function nsRestStart(){nsTimer('rest',nsGet('active',null).exercises[nsGet('active',null).index].rest)}
function nsExerciseTimer(){nsTimer('exercise',Number($('#nsReps').value))}
function nsStopTimer(){const a=nsGet('active',null);a.end=0;a.mode='';nsPut('active',a);nsTick()}
function nsTick(){const a=nsGet('active',null);if(!a)return;const e=$('#nsElapsed'),c=$('#nsCountdown'),l=$('#nsTimerLabel'),sr=$('#nsSummaryRest');if(sr)sr.textContent=a.exercises[a.index].rest;if(e)e.textContent=nsTime(Math.floor((Date.now()-a.start)/1000));if(c)c.textContent=nsTime(a.end?Math.max(0,Math.ceil((a.end-Date.now())/1000)):a.exercises[a.index].rest);if(l)l.textContent=a.mode==='exercise'?'Chrono exercice':'Temps de repos';if(a.end&&Date.now()>=a.end){a.end=0;nsPut('active',a);if(c)c.textContent='00:00';try{const o=nsAudio.createOscillator(),g=nsAudio.createGain();o.connect(g);g.connect(nsAudio.destination);o.frequency.value=880;g.gain.value=.15;o.start();o.stop(nsAudio.currentTime+.5)}catch(e){}try{navigator.vibrate?.([200,100,200])}catch(e){}toast('Temps écoulé')}}
function nsMove(d){const a=nsGet('active',null);a.index=Math.min(a.exercises.length-1,Math.max(0,a.index+d));nsPut('active',a);nsRender()}
function nsFinish(){const a=nsGet('active',null);if(a.exercises.some(e=>e.done.length<e.sets)&&!confirm('Certaines séries ne sont pas terminées. Enregistrer quand même ?'))return;const date=new Date(),day=`${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`;put('sportSessions',[...get('sportSessions',[]),{id:nsId(),name:a.name,date:day,minutes:Math.max(1,Math.round((Date.now()-a.start)/60000)),exercises:a.exercises,notes:''}]);nsPut('active',null);nsOpen('history');toast('Séance enregistrée')}
function nsAbandon(){if(confirm('Abandonner la séance en cours ?')){nsPut('active',null);nsOpen('home')}}
function nsDeleteHistory(id){if(confirm('Supprimer cette séance ?')){put('sportSessions',get('sportSessions',[]).filter(x=>String(x.id)!==id));nsRender()}}
function nsEnter(){if(!nsInterval)nsInterval=setInterval(nsTick,250);nsOpen('home')}

// Répartition des séries validées, sans compter les séries prévues.
function nsMuscleGroup(e){if(nsHiddenName(e.name)===nsHiddenName('Reverse pec deck'))return nsGet('custom',[]).find(x=>x.name===e.name)?.group||'Dos';if(e.group)return e.group;const match=nsGet('custom',[]).find(x=>x.name===e.name);return match?.group||Object.keys(nxSportGroups).find(g=>nxSportGroups[g].includes(e.name))||'Non classés';}
function nsMuscleCounts(hist){const counts=Object.fromEntries([...Object.keys(nxSportGroups),'Non classés'].map(g=>[g,0]));for(const s of hist)for(const e of (s.exercises||[])){const g=nsMuscleGroup(e);counts[g]=(counts[g]||0)+(Array.isArray(e.done)?e.done.length:0);}return counts;}
// Les zones anatomiques sont indépendantes des groupes statistiques.
const nsZoneOptions={Bras:['Biceps','Triceps','Avant-bras'],Jambes:['Quadriceps','Ischio-jambiers','Fessiers','Mollets']};
function nsInferZones(name,group){const n=String(name||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();if(group==='Bras'){if(/triceps|extension|pushdown|skull|barre au front/.test(n))return ['Triceps'];if(/biceps|curl marteau|curl/.test(n)&&!/poignet|wrist/.test(n))return ['Biceps'];if(/avant.br[a-z]*|poignet|wrist/.test(n))return ['Avant-bras'];if(/dips/.test(n))return ['Triceps'];return [];}if(group==='Jambes'){if(/mollet|calf/.test(n))return ['Mollets'];if(/leg curl|ischio|hamstring/.test(n))return ['Ischio-jambiers'];if(/hip thrust|fessier|glute/.test(n))return ['Fessiers'];if(/squat|presse|fente|lunge/.test(n))return ['Quadriceps','Fessiers'];if(/leg extension|quadriceps/.test(n))return ['Quadriceps'];if(/roumain|romanian|souleve de terre/.test(n))return ['Ischio-jambiers','Fessiers'];return [];}return ['Pectoraux','Dos','Épaules','Abdominaux'].includes(group)?[group]:[];}
function nsExerciseZones(e){const g=nsMuscleGroup(e),options=nsZoneOptions[g];if(!options)return nsInferZones(e.name,g);const lib=nsLibrary().find(x=>x.name===e.name&&x.group===g);const saved=Array.isArray(e.zones)&&e.zones.length?e.zones:lib?.zones;return Array.isArray(saved)&&saved.length?[...new Set(saved.filter(z=>options.includes(z)))]:nsInferZones(e.name,g);}
function nsZoneFields(group,chosen=[]){return (nsZoneOptions[group]||[]).map(z=>`<label class="ns-check"><input type="checkbox" name="nsZone" value="${esc(z)}" ${chosen.includes(z)?'checked':''}> ${esc(z)}</label>`).join('');}
function nsRefreshZoneFields(){const host=$('#nsZoneFields'),group=$('#nsCustomGroup')?.value;if(!host)return;host.innerHTML=nsZoneFields(group,nsLibraryEdit?.group===group?nsExerciseZones(nsLibraryEdit):nsInferZones($('#nsCustom')?.value,group));host.hidden=!nsZoneOptions[group];}
// Retrouver aussi les shrugs renommés et les séances enregistrées avant la 2.8.263.
function nsBodyZones(e){
 const group=nsMuscleGroup(e);
 if(group==='Épaules'||group==='Dos'){
  const origin=e.origin||nsGet('custom',[]).find(x=>x.name===e.name&&x.group===group)?.origin;
  const target=/\b(?:shrugs?|trapezes?|haussements? (?:d |des )?epaules)\b/;
  if(target.test(nsNormalizeName(e.name))||target.test(nsNormalizeName(origin?.name)))return ['Trapèzes'];
 }
 return nsExerciseZones(e);
}
function nsZoneCounts(hist){const counts={};for(const s of hist)for(const e of (s.exercises||[])){const n=Array.isArray(e.done)?e.done.length:0;if(!n)continue;for(const z of nsBodyZones(e))counts[z]=(counts[z]||0)+n;}return counts;}
let nsStatsPeriod='all';
function nsSetStatsPeriod(p){nsStatsPeriod=p;nsRender();}
function nsMuscleBody(counts,total){const paths={"Trapèzes":"M155 285 L154.5 288 Q147 292 137 296 Q148 296 158 299 Q155 293 155 285 Z M176 285 L176.5 288 Q184 292 194 296 Q183 296 173 299 Q176 293 176 285 Z M353 285 L352 289 Q344 293 335 296 C351 297 359 299 361 307 L362 335 Q363 339 364 335 L365 307 C367 299 375 297 391 296 Q382 293 374 289 L373 285 Q363 289 353 285 Z","Pectoraux": "M134 315 C134 304 141 300 150 301 C160 301 165 306 164 319 C164 327 158 331 150 330 C141 330 134 324 134 315 Z M167 312 C167 304 175 300 183 301 C193 301 198 308 197 318 C196 327 189 331 179 330 C170 330 166 325 167 312 Z", "Épaules": "M135 297 C124 295 116 304 115 320 C120 323 128 318 132 310 Z M197 297 C209 296 215 306 216 320 C209 323 202 317 199 309 Z M334 297 C321 295 313 304 312 320 C319 323 326 317 330 307 Z M393 297 C405 296 413 307 413 320 C406 323 399 317 396 309 Z", "Abdominaux": "M150 334 Q164 330 164 340 L164 351 Q151 355 147 349 Q145 340 150 334 Z M168 334 Q181 330 184 339 L184 350 Q174 355 168 351 Z M148 356 Q155 353 164 357 L164 374 Q161 383 153 377 Q147 369 148 356 Z M168 357 Q178 353 183 356 Q184 370 177 377 Q169 383 168 374 Z", "Dos": "M330 312 C335 300 348 296 356 303 C361 309 361 321 361 342 L360 367 C357 384 346 367 342 353 C337 339 327 326 330 312 Z M365 312 C365 302 377 297 386 301 C398 306 399 319 393 333 C386 347 380 370 369 375 C365 376 364 363 365 345 Z", "Biceps": "M126 322 C116 324 111 340 112 350 C117 361 126 345 130 332 C132 324 129 321 126 322 Z  M204 322 C214 324 219 340 219 350 C214 361 205 345 201 332 C199 324 201 321 204 322 Z ", "Triceps": "M325 322 C315 324 309 341 310 350 C315 361 324 345 328 332 C330 324 328 321 325 322 Z  M401 322 C411 324 417 341 416 350 C411 361 402 345 398 332 C396 324 398 321 401 322 Z ", "Avant-bras": "M111 355 C103 359 99 377 98 389 C105 386 115 367 117 358 Z  M220 355 C228 359 232 377 233 389 C226 386 216 367 214 358 Z  M309 355 C301 359 297 377 296 389 C303 386 313 367 315 358 Z  M417 355 C425 359 429 377 430 389 C423 386 413 367 411 358 Z", "Quadriceps": "M143 385 C132 388 130 410 134 432 C137 450 143 457 149 440 C156 422 158 391 148 386 Z  M185 385 C196 388 200 410 196 432 C193 450 187 457 181 440 C174 422 172 391 182 386 Z ", "Fessiers": "M347 378 C335 378 330 387 331 398 C333 408 350 413 358 403 C365 391 358 379 347 378 Z  M378 378 C390 378 396 387 395 398 C393 408 376 413 368 403 C361 391 368 379 378 378 Z ", "Ischio-jambiers": "M332 409 C324 418 328 444 335 460 C342 469 349 450 346 430 C344 417 339 410 332 409 Z  M393 409 C401 418 397 444 390 460 C383 469 376 450 379 430 C381 417 386 410 393 409 Z ", "Mollets": "M339 465 C328 474 328 494 334 514 L339 535 C346 528 352 500 348 481 Q345 467 339 465 Z  M386 465 C397 474 397 494 391 514 L386 535 C379 528 373 500 377 481 Q380 467 386 465 Z"};const max=Math.max(1,...Object.values(counts));return `<svg viewBox="45 236 438 347" role="img" aria-label="Carte musculaire de face et de dos" class="ns-muscle-body ns-muscle-reference"><image href="${nxSportEmbeddedImages['sport-muscles-neutral.webp']}" x="45" y="236" width="438" height="347"/>${Object.entries(paths).map(([g,d])=>{const n=counts[g]||0;if(!n)return '';const strength=.28+.72*n/max;return `<path d="${d}" fill="#2680ff" opacity="${strength}" style="mix-blend-mode:screen"><title>${esc(g)} : ${total?Math.round(n*100/total):0} %</title></path>`}).join('')}</svg>`;}
function nsPerformanceHTML(hist){const now=new Date(),date=new Date(now.getFullYear(),now.getMonth(),now.getDate()-(nsStatsPeriod==='week'?6:29));const from=`${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`;const selected=hist.filter(s=>nsStatsPeriod==='all'||String(s.date)>=from);const counts=nsMuscleCounts(selected),total=Object.values(counts).reduce((a,b)=>a+b,0);const groups=Object.keys(counts).filter(g=>g!=='Non classés'||counts[g]);const pct=g=>total?counts[g]*100/total:0;return `<div class="card stack"><h2>Performances</h2><div class="ns-actions ns-period">${[['all','Tout'],['week','7 jours'],['month','30 jours']].map(([k,t])=>nsBtn(t,`nsSetStatsPeriod('${k}')`,nsStatsPeriod===k?'primary':'')).join('')}</div><div class="ns-overview"><div><small>Séances</small><strong>${selected.length}</strong></div><div><small>Séries validées</small><strong>${total}</strong></div></div><h3>Répartition musculaire</h3><div class="ns-body-grid ns-body-reference">${nsMuscleBody(nsZoneCounts(selected),total)}</div><p class="muted ns-muscle-note">Plus le bleu est intense, plus le groupe est travaillé. Répartition selon le nombre de séries validées.</p><div class="ns-muscle-stats">${groups.map(g=>`<div class="ns-muscle-stat"><div><span>${esc(g)}</span><strong>${pct(g).toLocaleString('fr-FR',{maximumFractionDigits:1})} %</strong></div><progress max="100" value="${pct(g)}"></progress><small>${counts[g]} série${counts[g]>1?'s':''}</small></div>`).join('')}</div>${!total?'<p class="muted">Aucune série enregistrée pour cette période.</p>':''}${counts['Non classés']?'<p class="muted">Les anciens exercices dont le groupe ne peut pas être retrouvé sont comptés dans Non classés.</p>':''}</div>`;}

// Visionneuse locale : indépendante du rendu de la séance et de ses chronomètres.
function nsZoomImage(source){
 if(!source || !source.src.startsWith('data:image/'))return;
 let dlg=document.getElementById('ns-photo-dialog');
 if(!dlg){
  dlg=document.createElement('dialog');dlg.id='ns-photo-dialog';dlg.className='ns-photo-dialog';dlg.setAttribute('aria-label','Illustration agrandie');
  dlg.innerHTML='<div class="ns-photo-dialog-header"><strong></strong><button type="button" aria-label="Fermer">×</button></div><div class="ns-photo-dialog-body"><img alt=""></div>';
  dlg.querySelector('button').addEventListener('click',()=>dlg.close());
  dlg.addEventListener('click',ev=>{if(ev.target===dlg)dlg.close()});
  dlg.addEventListener('close',()=>{dlg.querySelector('img').removeAttribute('src');});
  document.body.appendChild(dlg);
 }
 dlg.querySelector('strong').textContent=source.alt;const photo=dlg.querySelector('img');photo.src=source.src;photo.alt=source.alt;
 if(!dlg.open)dlg.showModal();
}

// Manual ordering: preserve exercise settings and keep the current scroll position.
function nsOrderButtons(kind,i,length){if(length<2)return '';return `<div class="ns-order-buttons" role="group" aria-label="Modifier l’ordre">${[-1,1].map(d=>`<button type="button" class="ns-order-button" aria-label="${d<0?'Monter':'Descendre'} ${kind==='program'?'le programme':'l’exercice'}" ${i+d<0||i+d>=length?'disabled':''} onclick="nsReorder('${kind}',${i},${d})"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d<0?'m6 15 6-6 6 6':'m6 9 6 6 6-6'}"/></svg></button>`).join('')}</div>`;}
function nsReorder(kind,i,d){if(!['program','draft'].includes(kind)||!Number.isInteger(i)||![-1,1].includes(d))return;const items=kind==='program'?nsGet('programs',[]):nsDraft,j=i+d;if(i<0||i>=items.length||j<0||j>=items.length)return;const y=window.scrollY,query=document.getElementById('nsPickerSearch')?.value||'';[items[i],items[j]]=[items[j],items[i]];if(kind==='program')nsPut('programs',items);nsRender();if(query&&kind==='draft'){const input=document.getElementById('nsPickerSearch');if(input){input.value=query;nsPickerFilter(query);}}requestAnimationFrame(()=>window.scrollTo(0,y));}
