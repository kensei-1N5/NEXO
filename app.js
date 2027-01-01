'use strict';const $=s=>document.querySelector(s),app=$('#app');const defs=[['scanner-pdf','📄','Scanner PDF','Photos, signature et export PDF'],['lifetimes','⌛','Mon temps','Répartition de mes journées et de mon année'],['mindset','🧠','Mindset','Suivi du bien-être au quotidien'],['calc','🔢','Calculatrice','Calculs et pourcentages'],['convert','🔄','Convertisseurs','Unités et températures'],['todo','<svg class="nexo-line-icon nexo-todo-icon" viewBox="0 0 24 24" width="27" height="27" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="3"/><path d="m8 12 2.6 2.6L16 9"/></svg>','To-do list','Mes tâches'],['notes','📝','Notes','Mes idées'],['vault','🔐','Coffre-fort','Documents chiffrés'],['password-manager','🗝️','Mes mots de passe','Identifiants chiffrés'],['recipes','🍳','Livre de recettes','Mes recettes'],['shopping','🛒','Liste de courses','Articles à cocher'],['garage','🚗','Garage & entretien','Véhicules et carnet d’entretien'],['loyalty','💳','Mes cartes de fidélité','Cartes et codes-barres'],['parking','📍','Où suis-je garé ?','Retrouver mon stationnement'],['fx','💱','Convertisseur de devises','Taux et conversions'],['qrcode','<svg class="nexo-line-icon nexo-qr-icon" viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="2.5" width="7" height="7" rx=".5"/><rect x="14.5" y="2.5" width="7" height="7" rx=".5"/><rect x="2.5" y="14.5" width="7" height="7" rx=".5"/><path d="M5 5h2M17 5h2M5 17h2M14.5 14.5h3v3h-3zM21.5 14.5v3M17.5 21.5h4M14.5 19.5v2"/></svg>','Générateur de QR codes','Textes, liens et Wi-Fi'],['worldclock','🌐','Horloges internationales','Heure dans le monde'],['healthcard','<svg class="nexo-line-icon nexo-ecg-heart" viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.8 5.8a5.3 5.3 0 0 0-7.5 0L12 7.1l-1.3-1.3a5.3 5.3 0 0 0-7.5 7.5L12 22l8.8-8.7a5.3 5.3 0 0 0 0-7.5Z"/><path d="M3.3 13h4l1.7-3.5 2.4 7 2.2-4h7.1"/></svg>','Ma fiche santé','Profils et cartes d’urgence'],['garage-auto','🚗','Mon Auto','Voitures et entretien automobile'],['garage-moto','🏍️','Ma Moto','Motos et entretien moto'],['travel','✈️','Mes voyages','Planning jour par jour'],['moto','<svg class="nexo-line-icon" viewBox="0 0 24 24" width="29" height="29" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.800 12 21 12 21z"/><circle cx="12" cy="9.500" r="2.500"/></svg>','Pays visités','Marque les pays visités'],['nutrition','🥗','Nutrition & Calories','Repas, calories et macros'],['sport','<svg class="nexo-line-icon" viewBox="0 0 24 24" width="29" height="29" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 12h8"/><rect x="4" y="7" width="4" height="10" rx="1"/><rect x="16" y="7" width="4" height="10" rx="1"/><path d="M2 10v4M22 10v4"/></svg>','Sport','Journal de mes séances'],['chrono','⏱️','Chronomètre','Mesurer le temps écoulé'],['timer','⏳','Minuteur','Compte à rebours'],['password','🔐','Mots de passe','Générateur sécurisé'],['colors','🎨','Codes couleurs','HEX et RGB'],['goals','🎯','Objectifs financiers','Économiser pour mes projets'],['savings','<svg class="nexo-line-icon" viewBox="0 0 24 24" width="27" height="27" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="12" cy="12" r="4"/><path d="M12 8v8M8 12h8M5 18h3"/></svg>','Épargne','Suivi de vos placements'],['expenses','<span class="nexo-euro-icon" aria-hidden="true">€</span>','Dépenses','Suivi du budget'],['excel','<svg class="brand-excel" viewBox="0 0 40 40" aria-hidden="true"><rect x="13" y="4" width="24" height="32" rx="3" fill="#21A366"/><path d="M13 12h24M13 20h24M13 28h24M21 4v32M29 4v32" stroke="#fff" stroke-opacity=".7" stroke-width="1.4"/><rect x="3" y="9" width="22" height="23" rx="2" fill="#107C41"/><path d="M9 15l9 12m0-12L9 27" stroke="white" stroke-width="3"/></svg>','Formules Excel','Répertoire et recherche'],['dax','<svg class="brand-pbi" viewBox="0 0 40 40" aria-hidden="true"><rect x="4" y="20" width="6" height="15" rx="2" fill="#E4A900"/><rect x="12" y="13" width="7" height="22" rx="2" fill="#F2C811"/><rect x="21" y="5" width="7" height="30" rx="2" fill="#F2C811"/><rect x="30" y="12" width="6" height="23" rx="2" fill="#D2A800"/></svg>','Formules DAX','Power BI : fonctions et exemples']];const get=(k,d)=>{try{return JSON.parse(localStorage.getItem('tb_'+k))??d}catch{return d}},put=(k,v)=>{try{localStorage.setItem('tb_'+k,JSON.stringify(v));return true}catch(e){try{toast('Enregistrement impossible : stockage plein ou indisponible')}catch(_){}return false}};
// Initialiser une seule fois, avant les migrations et le rendu de l'accueil.
const gen2Default=['expenses','savings','travel','garage'];
const gen2DefaultShortcuts=['shopping','sport','mindset','lifetimes'];
function nxFirstLaunch237(){
 try{
  if(Object.keys(localStorage).some(k=>k.startsWith('tb_')||k.startsWith('nexo')))return;
  const defaults={
   gen2Widgets:gen2Default,
   gen2Shortcuts:gen2DefaultShortcuts,
   bottomNav:['todo','expenses'],
   gen2SavingsVisible:false,gen2ExpensesVisible:false,theme:'dark',
   moduleCategoryIcons:{organize:'☑︎',finance:'💰',leisure:'🎯','garage-group':'⛽',health:'❤️',time:'🛠️',math:'🔢',work:'📊',security:'🔐'},
   moduleCategoryOrder:['organize','finance','leisure','garage-group','health','time','math','work','security'],
   nxModuleIcons:{recipes:'🥑',sport:'💪',mindset:'🌿',lifetimes:'⌛'},
   nxModuleIconModes:Object.fromEntries([
    'notes','loyalty','garage-auto','parking','nutrition','moto',
    'fx','excel','dax','goals','password','vault','password-manager',
    'chrono','timer','convert','worldclock','scanner-pdf'
   ].map(id=>[id,'vector']).concat(['recipes','sport','mindset','lifetimes'].map(id=>[id,'emoji'])))
  };
  for(const [key,value] of Object.entries(defaults))put(key,value);
 }catch(e){console.warn('Préférences initiales indisponibles',e)}
}
nxFirstLaunch237();
let favorites=[...new Set(get('favorites',[]).map(id=>id==='percent'?'calc':id).filter(id=>defs.some(d=>d[0]===id)))],current='home',chronoStart=0,chronoElapsed=0,chronoRunning=false,clock=null,timerEnd=0,timerRemaining=0,timerRunning=false,stream=null,qrLoop=null;function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}let toastTimer=0;function toast(s){let t=$('#toast');t.textContent=s;t.style.display='block';clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.style.display='none',2200)}function setHead(title,sub=''){document.body.classList.toggle('gen264-home',title==='NEXO'); document.querySelector('.nexo-wordmark').style.display=title==='NEXO'?'flex':'none';$('#heading').textContent=title;$('#heading').style.display=title==='NEXO'?'none':'block';$('#subtitle').textContent=sub;$('#subtitle').style.display=sub?'block':'none';requestAnimationFrame(nexoMeasureHeader)}function nexoMeasureHeader(){const h=document.querySelector('body>header');if(h)document.body.style.setProperty('--gen264-header-height',Math.ceil(h.getBoundingClientRect().height+12)+'px')}const defaultNav=['todo','expenses'];
/* iOS visual viewport can shrink when search receives focus. Keep navigation out of
   the keyboard area, restoring it after the keyboard is dismissed. */
(function nexoKeyboardGuard(){
  const editable=el=>el instanceof Element && (el.matches('input:not([type="checkbox"]):not([type="radio"]):not([type="file"]), textarea, [contenteditable="true"]'));
  const sync=()=>{
    const el=document.activeElement;
    const vv=window.visualViewport;
    const occlusion=vv ? window.innerHeight-vv.height-vv.offsetTop : 0;
    // Hide on focus immediately; this avoids Safari's animated keyboard lifting the nav.
    document.body.classList.toggle('nexo-keyboard-open',editable(el) && (occlusion>80 || document.documentElement.classList.contains('nexo-edit-focused')));
  };
  document.addEventListener('focusin',e=>{
    if(!editable(e.target))return;
    document.documentElement.classList.add('nexo-edit-focused');
    document.body.classList.add('nexo-keyboard-open');
    requestAnimationFrame(sync);
  },true);
  document.addEventListener('focusout',e=>{
    if(!editable(e.target))return;
    document.documentElement.classList.remove('nexo-edit-focused');
    document.body.classList.remove('nexo-keyboard-open');
    requestAnimationFrame(sync);
  },true);
  window.visualViewport?.addEventListener('resize',sync);
  window.visualViewport?.addEventListener('scroll',sync);
  window.addEventListener('resize',sync);
})();

function navChoices(){const raw=get('bottomNav',defaultNav);const v=Array.isArray(raw)?raw.map(id=>id==='percent'?'calc':id):raw;return Array.isArray(v)&&v.length===2&&v.every(id=>defs.some(d=>d[0]===id))?v:defaultNav}
function updateFavoriteNavStar(){const hasFavorites=Array.isArray(favorites)&&favorites.length>0;document.querySelectorAll('#nav-favs .nexo-fav-star, .tabs .nexo-fav-star').forEach(star=>star.classList.toggle('has-favorites',hasFavorites))}
function renderBottomNav(){const target=document.getElementById('custom-nav-slots');if(!target)return;const id=navChoices()[0],d=defs.find(x=>x[0]===id);target.innerHTML=d?`<button type="button" data-shortcut="${id}" onclick="openTool('${id}')"><span class="nav-icon">${nxModuleIcon(d[0],d[1])}</span>${esc(d[2].length>12?d[2].slice(0,10):d[2])}</button>`:'';nav(current)}
function saveBottomNav(){const a=$('#navChoice1')?.value;if(!a)return toast('Choisis un raccourci');put('bottomNav',[a,navChoices()[1]]);renderBottomNav();closeSettings();toast('Raccourci mis à jour')}
function nav(which){['home','favs','settings'].forEach(x=>$('#nav-'+x)?.classList.toggle('active',x===which));const shortcut=$('#custom-nav-slots > button');if(shortcut)shortcut.classList.toggle('active',!!which&&which===shortcut.dataset.shortcut)}function cleanup(){clearInterval(nxLargeClockTimer);nxWheelCleanup?.();if(current==='sport'&&typeof nsInterval!=='undefined'){clearInterval(nsInterval);nsInterval=null;}if(current==='vault')vaultPause();if(current==='password-manager')pmLock();if(current==='worldclock'||current==='home')nxClockStop();if(qrLoop)clearInterval(qrLoop);qrLoop=null;if(stream){stream.getTracks().forEach(t=>t.stop());stream=null}}const groups=[{id:'organize',title:'Organisation',icon:'☑',desc:'Tâches, notes et courses',tools:['todo','notes','shopping','loyalty'],tone:'mint'},{id:'garage-group',title:'Mon garage',icon:'🚗',desc:'Véhicules et entretien',tools:['garage-auto','garage-moto','parking'],tone:'orange'},{id:'health',title:'Santé',icon:'♡',desc:'Nutrition et bien-être',tools:['nutrition','recipes','healthcard','lifetimes','mindset'],tone:'lime'},{id:'leisure',title:'Loisirs',icon:'<svg viewBox="0 0 32 32" width="29" height="29" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="16" cy="16" r="12"/><path d="m20 12-4 10-4-10 8 0z"/></svg>',desc:'Voyages, moto et sport',tools:['travel','moto','sport'],tone:'cyan'},{id:'math',title:'Calculs & Maths',icon:'🔢',desc:'Calculatrice, pourcentages, conversions',tools:['calc','fx'],tone:'indigo'},{id:'work',title:'Bureautique & Data',icon:'📊',desc:'Excel, Power BI et couleurs',tools:['excel','dax','colors','qrcode'],tone:'teal'},{id:'finance',title:'Finances',icon:'€',desc:'Suivi des dépenses',tools:['expenses','savings','goals'],tone:'rose'},{id:'security',title:'Sécurité',icon:'🔒',desc:'Mots de passe',tools:['password','vault','password-manager'],tone:'purple'},{id:'time',title:'Outils',icon:'🛠️',desc:'Temps, mesures et conversions',tools:['chrono','timer','convert','worldclock','scanner-pdf'],tone:'yellow'}];
// L'ordre des catégories est indépendant des données de chaque module.
function customModuleGroups(){const v=get('customModuleGroups',[]);return Array.isArray(v)?v.filter(g=>g&&typeof g.id==='string'&&typeof g.title==='string'):[]}
function allModuleGroups(){const icons=get('moduleCategoryIcons',{});return [...groups,...customModuleGroups()].map(g=>({...g,icon:Object.prototype.hasOwnProperty.call(icons,g.id)?icons[g.id]:g.id==='garage-group'&&['vector','emoji'].includes(nxIconMode('garage'))?nxModuleIcon('garage',g.icon):g.icon}))}
function orderedGroups(){const gs=allModuleGroups(),ids=get('moduleCategoryOrder',[]);return gs.sort((a,b)=>{const ia=ids.indexOf(a.id),ib=ids.indexOf(b.id);return (ia<0?gs.indexOf(a)+ids.length:ia)-(ib<0?gs.indexOf(b)+ids.length:ib)})}
function moduleGroupAssignments(){const v=get('moduleGroupAssignments',{});return v&&typeof v==='object'&&!Array.isArray(v)?v:{}}
function archivedModuleIds(){const v=get('archivedModuleIds',[]);return Array.isArray(v)?v:[]}
function nxAssignedGroup(id,original,gs,assigned){
 return gs.find(g=>g.id===assigned[id])||gs.find(g=>g.id===original.id)||gs[0]
}
function toolsForGroup(g){const assigned=moduleGroupAssignments(),archived=archivedModuleIds(),gs=allModuleGroups();return defs.filter(d=>{const original=groups.find(x=>x.tools.includes(d[0]));return original&&!archived.includes(d[0])&&nxAssignedGroup(d[0],original,gs,assigned)?.id===g.id}).map(d=>d[0])}
let moduleAssignmentDraft=null;
function renderModuleAssignmentSettings(){
 const el=document.getElementById('module-assignment-settings-list');if(!el)return;
 if(!moduleAssignmentDraft)moduleAssignmentDraft={...moduleGroupAssignments(),...Object.fromEntries(archivedModuleIds().map(id=>[id,'__archive']))};
 const gs=allModuleGroups(),archived=archivedModuleIds();
 el.innerHTML=defs.filter(d=>groups.some(g=>g.tools.includes(d[0]))).sort((a,b)=>String(a[2]).localeCompare(String(b[2]),'fr',{sensitivity:'base'})).map(d=>{
 const original=groups.find(g=>g.tools.includes(d[0]));
 const chosen=moduleAssignmentDraft[d[0]]==='__archive'?'__archive':gs.some(g=>g.id===moduleAssignmentDraft[d[0]])?moduleAssignmentDraft[d[0]]:archived.includes(d[0])?'__archive':original.id;
 const category=chosen==='__archive'?'Archivé':gs.find(g=>g.id===chosen)?.title||'—';
 return `<div class="nx-assign-line"><span class="nx-assign-name" title="${esc(d[2])}">${esc(d[2])}</span><span class="nx-assign-category" title="${esc(category)}">${esc(category)}</span><button type="button" class="nx-assign-pencil" aria-label="Modifier ${esc(d[2])}" onclick="nxEditModule('${d[0]}')">✎</button></div>`
 }).join('');
 const count=archived.length,note=document.getElementById('nexo-archive-count');if(note)note.textContent=count?`${count} module(s) archivé(s) — sélectionne une catégorie pour les réactiver.`:'Aucun module archivé.';
}
function setModuleAssignmentDraft(id,groupId){if(!moduleAssignmentDraft||!(groupId==='__archive'||allModuleGroups().some(g=>g.id===groupId)))return;moduleAssignmentDraft[id]=groupId}
function saveModuleAssignments(){if(!moduleAssignmentDraft)return;const assigned={...moduleGroupAssignments()},archived=new Set(archivedModuleIds());for(const [id,g] of Object.entries(moduleAssignmentDraft)){if(g==='__archive'){archived.add(id)}else{assigned[id]=g;archived.delete(id)}}put('moduleGroupAssignments',assigned);put('archivedModuleIds',[...archived]);moduleAssignmentDraft=null;gen2Modules(false);toast('Classement et archives enregistrés')}
function resetModuleAssignments(){moduleAssignmentDraft={};for(const d of defs){const g=groups.find(x=>x.tools.includes(d[0]));if(g)moduleAssignmentDraft[d[0]]=g.id}renderModuleAssignmentSettings()}
function createModuleCategory(){const input=document.getElementById('nexo-new-category-name');const title=(input?.value||'').trim();if(!title)return toast('Saisis un nom de catégorie');if(title.length>45)return toast('Nom trop long (45 caractères max)');if(allModuleGroups().some(g=>g.title.toLocaleLowerCase('fr')===title.toLocaleLowerCase('fr')))return toast('Cette catégorie existe déjà');const icon=document.getElementById('nexo-new-category-icon')?.value||'▦';const id='custom-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,7);put('customModuleGroups',[...customModuleGroups(),{id,title,icon,desc:'Catégorie personnalisée',tools:[],tone:'teal'}]);if(!moduleCategoryDraft)moduleCategoryDraft=orderedGroups().map(g=>g.id);moduleCategoryDraft.push(id);renderModuleCategorySettings();renderModuleAssignmentSettings();input.value='';toast('Catégorie créée')}
function deleteModuleCategory(id){const g=customModuleGroups().find(g=>g.id===id);if(!g)return;if(!confirm(`Supprimer la catégorie « ${g.title} » ? Ses modules seront replacés dans leur catégorie d’origine.`))return;put('customModuleGroups',customModuleGroups().filter(g=>g.id!==id));const assigned={...moduleGroupAssignments()};for(const [k,v] of Object.entries(assigned))if(v===id)delete assigned[k];put('moduleGroupAssignments',assigned);if(moduleAssignmentDraft)for(const [k,v] of Object.entries(moduleAssignmentDraft))if(v===id)delete moduleAssignmentDraft[k];moduleCategoryDraft=(moduleCategoryDraft||[]).filter(x=>x!==id);put('moduleCategoryOrder',orderedGroups().map(g=>g.id));renderModuleCategorySettings();renderModuleAssignmentSettings();toast('Catégorie supprimée')}


const nxEmojiChoices='📁 ⭐ ❤️ 🏠 💼 📚 🎯 🧩 🛠️ 💡 🎨 🎵 📷 🎮 ✈️ 🏍️ 🚗 🏋️ 💰 📊 🔒 🌿 ⚙️ 🗂️ 📝 📅 ▦ 🧭 ⏱️ ⏰ 🕒 🗓️ 🧮 🔢 ➗ 📐 💻 📱 🌐 🔗 🔐 🗝️ 🛡️ 📄 📂 🧾 💳 💶 💸 📈 📉 🏦 🛒 🛍️ 🎁 🏡 🚙 🏎️ 🛵 🚲 ⛽ 🔋 🧳 🗺️ 🏖️ 🏕️ ⛰️ 🌍 🏙️ 🏝️ 🍳 👨‍🍳 🥗 🍝 🍕 🍰 ☕ 🥐 🍎 🥑 🥦 🥕 🏃 🚶 🧘 🩺 💊 💧 🌙 ☀️ 🌈 🐱 🐶 🌸 🌻 🏆 🥇 📦 🧹 🧺 🪴 🚀 🔔 ☑️ ✅ ❗ ❓ ➕ ♻️ 🔍 🔥 ✨ 🧠 🎬 🎧 📸 🥘 🥖 🍔 🍜 🧁 🧋 🥤 🎂 🍫 🥑 🧑‍🍳 🧑‍💻 🧑‍🔧 🧑‍🎨 🧑‍⚕️ 🧑‍🏫 🚦 🛣️ 🚆 🚇 🚢 🛫 🛬 📌 📍 🧷 🗑️ 🧼 🪥 🧴 🪙 🧲 🔨 🪛 🪜'.split(' ');
const NX_VECTOR_PATHS={"calculator": "<rect x=\"4\" y=\"2\" width=\"16\" height=\"20\" rx=\"2\"/><path d=\"M8 6h8M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M16 14v4M8 18h.01M12 18h.01\"/>", "dumbbell": "<path d=\"M6 7v10M18 7v10M9 12h6M2 10v4M22 10v4\"/><rect x=\"3\" y=\"6\" width=\"6\" height=\"12\" rx=\"2\"/><rect x=\"15\" y=\"6\" width=\"6\" height=\"12\" rx=\"2\"/>", "brain": "<path d=\"M12 4c-2-3-7-2-7 2-3 0-4 4-2 6-2 3 0 6 3 6 0 4 5 5 6 1V4Zm0 0c2-3 7-2 7 2 3 0 4 4 2 6 2 3 0 6-3 6 0 4-5 5-6 1M5 6l3 2M3 12l4 1M6 18l2-3M19 6l-3 2M21 12l-4 1M18 18l-2-3\"/>", "clock": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 7v5l-3 3\"/>", "heart-pulse": "<path d=\"M20.8 5.8a5.3 5.3 0 0 0-7.5 0L12 7.1l-1.3-1.3a5.3 5.3 0 0 0-7.5 7.5L12 22l8.8-8.7a5.3 5.3 0 0 0 0-7.5Z\"/><path d=\"M3 13h4l2-4 3 7 2-3h7\"/>", "apple": "<path d=\"M12 7c-5-4-10 0-9 6 1 5 3 9 6 8 2-1 4-1 6 0 3 1 5-3 6-8 1-6-4-10-9-6ZM12 7c0-4 2-6 5-6-1 3-3 4-5 4\"/>", "euro": "<path d=\"M19 5a8 8 0 1 0 0 14M3 10h13M3 14h11\"/>", "wallet": "<rect x=\"3\" y=\"5\" width=\"18\" height=\"15\" rx=\"2\"/><path d=\"M3 6l13-3M21 10h-6a3 3 0 0 0 0 6h6M16 13h.01\"/>", "chart-pie": "<path d=\"M11 3a9 9 0 1 0 10 10H11Z M14 2v8h8a9 9 0 0 0-8-8Z\"/>", "piggy-bank": "<path d=\"M19 8l2-2v5l2 1v4h-3l-2 4h-3l-1-2H8l-1 2H4l-1-4a6 6 0 0 1 1-9c2-2 7-3 10-1l4 2ZM7 9h4M16 11h.01M3 11H2a1 1 0 0 1 0-2\"/>", "target": "<circle cx=\"12\" cy=\"12\" r=\"10\"/><circle cx=\"12\" cy=\"12\" r=\"6\"/><circle cx=\"12\" cy=\"12\" r=\"2\"/>", "list-checks": "<path d=\"m3 6 2 2 4-4M3 14l2 2 4-4M12 6h9M12 14h9M12 20h9\"/>", "shopping-cart": "<circle cx=\"9\" cy=\"21\" r=\"1\"/><circle cx=\"20\" cy=\"21\" r=\"1\"/><path d=\"M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h10a2 2 0 0 0 2-1.6L23 6H6\"/>", "cooking-pot": "<path d=\"M2 12h20M4 12v6a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3v-6M3 9h18M8 9V7h8v2M9 2c-2 2 2 2 0 4M15 2c-2 2 2 2 0 4\"/>", "credit-card": "<rect x=\"2\" y=\"4\" width=\"20\" height=\"16\" rx=\"2\"/><path d=\"M2 9h20M6 15h4\"/>", "notebook-pen": "<rect x=\"4\" y=\"3\" width=\"14\" height=\"18\" rx=\"2\"/><path d=\"M2 7h4M2 12h4M2 17h4M9 7h5M9 11h3M12 18l1-4 7-7 3 3-7 7-4 1Z\"/>", "vault": "<rect x=\"2\" y=\"3\" width=\"20\" height=\"18\" rx=\"2\"/><circle cx=\"12\" cy=\"12\" r=\"5\"/><path d=\"M12 7v10M7 12h10M4 7h1M4 17h1\"/>", "key-round": "<path d=\"M15 3a6 6 0 0 0-5 9L2 20v2h5v-3h3v-3l3-3a6 6 0 1 0 2-10Z M16 8h.01\"/>", "scan-text": "<path d=\"M4 7V4h4M16 4h4v3M20 17v3h-4M8 20H4v-3M7 8h10M7 12h10M7 16h6\"/>", "plane": "<path d=\"M17 21l-5-3-5 3v-4l3-3v-3L3 15v-3l7-5V4a2 2 0 0 1 4 0v3l7 5v3l-7-4v3l3 3v4Z\"/>", "globe": "<circle cx=\"12\" cy=\"12\" r=\"10\"/><ellipse cx=\"12\" cy=\"12\" rx=\"4\" ry=\"10\"/><path d=\"M2 12h20\"/>", "warehouse": "<path d=\"M3 21V8l9-5 9 5v13M3 21h18M7 21V12h10v9M7 16h10\"/>", "car-front": "<path d=\"m5 8 2-5h10l2 5M3 10l2-2h14l2 2v8H3ZM5 18v3M19 18v3M7 13h2M15 13h2M9 16h6\"/>", "bike": "<circle cx=\"5\" cy=\"17\" r=\"4\"/><circle cx=\"19\" cy=\"17\" r=\"4\"/><path d=\"m5 17 5-10 5 10H5m10 0 4-10h-3M8 7h5\"/>", "map-pin": "<path d=\"M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z\"/><circle cx=\"12\" cy=\"10\" r=\"3\"/>", "arrow-left-right": "<path d=\"M3 7h18l-4-4M21 17H3l4 4M21 7l-4 4M3 17l4-4\"/>", "coins": "<circle cx=\"9\" cy=\"9\" r=\"6\"/><path d=\"M15 6a7 7 0 1 1-8 10M9 6v6M7 7h3M8 11h3\"/>", "sheet": "<rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\"/><path d=\"M3 9h18M3 15h18M9 3v18\"/>", "chart-column": "<path d=\"M3 3v18h18M7 17v-6M12 17V7M17 17V4\"/>", "shield-check": "<path d=\"m12 2 9 4v6c0 5-5 8-9 10-4-2-9-5-9-10V6Z M8 12l3 3 5-6\"/>", "qr-code": "<rect x=\"3\" y=\"3\" width=\"6\" height=\"6\" rx=\"1\"/><rect x=\"15\" y=\"3\" width=\"6\" height=\"6\" rx=\"1\"/><rect x=\"3\" y=\"15\" width=\"6\" height=\"6\" rx=\"1\"/><path d=\"M13 13h3v3h-3zM18 13h3M18 16v5M13 18v3h3M21 19v2\"/>", "palette": "<path d=\"M12 3a9 9 0 1 0 0 18h2a2 2 0 0 0 1-4c-1-1 0-2 2-2h2a3 3 0 0 0 3-3c0-5-4-9-10-9Z M7 10h.01M10 6h.01M15 7h.01M18 11h.01\"/>", "timer": "<circle cx=\"12\" cy=\"14\" r=\"8\"/><path d=\"M12 10v4l3 2M9 2h6M12 2v4M18 6l2-2\"/>", "hourglass": "<path d=\"M5 3h14M5 21h14M6 3v3c0 3 3 5 6 6-3 1-6 3-6 6v3M18 3v3c0 3-3 5-6 6 3 1 6 3 6 6v3\"/>", "audio-lines": "<path d=\"M2 10v4M6 6v12M10 3v18M14 8v8M18 5v14M22 10v4\"/>", "ruler": "<rect x=\"2\" y=\"8\" width=\"20\" height=\"8\" rx=\"1\" transform=\"rotate(-40 12 12)\"/><path d=\"m7 13 2 2m1-5 2 2m1-5 2 2m1-5 2 2\"/>", "compass": "<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"m16 8-2 6-6 2 2-6Z\"/>"};
const NX_ICON_PROPOSALS={"sport":["dumbbell","💪","⚡"],"mindset":["brain","🌿","🧠"],"lifetimes":["clock","⏱️","⌚"],"healthcard":["heart-pulse","❤️","🩺"],"nutrition":["apple","🥗","🍎"],"expenses":["euro","💸","💳"],"income":["wallet","💰","💵"],"budget":["chart-pie","📊","💶"],"savings":["piggy-bank","🐷","🏦"],"goals":["target","🎯","💰"],"todo":["list-checks","✅","📋"],"shopping":["shopping-cart","🛒","🛍️"],"recipes":["cooking-pot","🍳","👨‍🍳"],"loyalty":["credit-card","💳","🎟️"],"notes":["notebook-pen","📝","📒"],"vault":["vault","🔐","🗄️"],"password-manager":["key-round","🔑","🗝️"],"scanner-pdf":["scan-text","📄","📑"],"travel":["plane","✈️","🧳"],"moto":["globe","🌍","🗺️"],"garage":["warehouse","🚘","🔧"],"garage-auto":["car-front","🚗","🚙"],"garage-moto":["bike","🏍️","🛞"],"parking":["map-pin","📍","🅿️"],"calc":["calculator","🔢","🧮"],"convert":["arrow-left-right","🔄","📐"],"fx":["coins","💱","💲"],"excel":["sheet","📗","📊"],"dax":["chart-column","📊","📈"],"password":["shield-check","🔒","🔑"],"qrcode":["qr-code","📲","🔳"],"colors":["palette","🎨","🌈"],"chrono":["timer","⏱️","🏁"],"timer":["hourglass","⏳","⏲️"],"worldclock":["globe","🌐","🕰️"]};
function nxVectorIcon(name){return NX_VECTOR_PATHS[name]?`<svg class="nx-vector-icon" viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${NX_VECTOR_PATHS[name]}</svg>`:''}
// Ordre des cases de modules-3d.webp (6 colonnes, 7 lignes).
const nxModuleArt=["todo","notes","shopping","loyalty","nutrition","recipes","healthcard","lifetimes","mindset","expenses","savings","goals","income","budget","garage","garage-auto","garage-moto","parking","travel","moto","sport","password","vault","password-manager","calc","fx","excel","dax","colors","qrcode","chrono","timer","sonometer","level","convert","worldclock","compass","scanner-pdf","bank"];
function nxArtKey(key,fallback){
 return nxModuleArt.includes(key)||/^cat[0-8]$/.test(String(key))&&typeof key==='string'?key:fallback;
}
function nxChosenArt(id){return nxArtKey(get('nxModuleArtChoices',{})[id],id)}
function nxModule3D(id){return nxRenderArt(nxChosenArt(id))}
function nxRenderArt(key,category=false){
 const index=nxModuleArt.indexOf(key),cat=index<0;
 if(cat&&!/^cat[0-8]$/.test(key))return '';
 const i=cat?Number(key.slice(3)):index,cols=cat?3:6,rows=cat?3:7;
 const image=cat?'categories.webp':'modules-3d.webp';
 return '<span class="'+(category?'nx-cat-art':'nx-art3d')+'" aria-hidden="true" style="background-image:url(./'+image+');background-size:'+cols*100+'% '+rows*100+'%;background-position:'+i%cols*100/(cols-1)+'% '+Math.floor(i/cols)*100/(rows-1)+'%"></span>';
}
function nxIconStyle(){return get('nxIconStyle','3d')}
function nxIconMode(id){const mode=nxIconStyle();return mode==='mixed'?(get('nxModuleIconModes',{})[id]||'original'):mode}
function nxPiggyBank(){
 return `<svg viewBox="0 0 48 48" width="26" height="26" style="display:inline-block;vertical-align:middle" aria-hidden="true" fill="none" stroke-linecap="round" stroke-linejoin="round">
 <circle cx="21" cy="8" r="6.6" fill="#ffcd43" stroke="#c78210" stroke-width="1.8"/>
 <path d="M20 5.3q-2 .8-2 2.8" stroke="#fff4b6" stroke-width="2.4"/>
 <path d="M8 26C1 26 1 19 5 20s1 6-3 3" stroke="#dc6885" stroke-width="2.5"/>
 <path d="M7 28C7 17 18 13 30 17Q34 12 39 13L38 21L41 25H45V34H40L36 38L35 44H29L28 40Q23 41 18 40L17 44H11L10 37Q7 34 7 28Z" fill="#ff9cb2" stroke="#c34e72" stroke-width="2"/>
 <path d="M11 31Q21 39 36 34L34 37Q22 42 13 36Z" fill="#ee7898"/>
 <path d="M13 24L16 21" stroke="#ffdce3" stroke-width="3"/>
 <path d="M18 20H26" stroke="#862d50" stroke-width="2.8"/>
 <path d="M32 19L36 16L35 22Z" fill="#df6082"/>
 <circle cx="34" cy="26" r="2.2" fill="#422038"/>
 <path d="M42 28V31" stroke="#ba4263" stroke-width="2"/>
 </svg>`;
}
function nxModuleIcon(id,original){
 if(id==='garage'&&nxIconMode(id)==='original'&&!get('nxModuleIcons',{}).garage){
  const legacy=get('gen2GarageIcon','');
  return legacy&&legacy!=='🚗'?esc(legacy):nxModule3D(id);
 }
 const icon=nxModuleIconValue(id,original);
 return id==='savings' && ['🐷','🐖','◈'].includes(icon)?nxPiggyBank():icon;
}
function nxModuleIconValue(id,original){const old=get('nxModuleIcons',{})[id],p=NX_ICON_PROPOSALS[id],mode=nxIconMode(id);if(mode==='3d')return nxModule3D(id)||original;if(mode==='vector'&&p)return nxVectorIcon(get('nxModuleVectors',{})[id]||p[0])||nxVectorIcon(p[0]);if(mode==='emoji'&&p)return typeof old==='string'&&!old.includes('<')?esc(old):p[1];return typeof old==='string'?old:original}

function nxClosePicker(){document.getElementById('nx-emoji-overlay')?.remove()}
function nxChooseEmoji(kind,id){
 nxClosePicker();const overlay=document.createElement('div');overlay.id='nx-emoji-overlay';
 overlay.innerHTML='<div class="nx-emoji-panel" role="dialog" aria-modal="true"><div class="nx-emoji-head"><strong>Choisir une icône</strong><button type="button" class="btn" id="nx-emoji-close">Fermer</button></div><div class="nx-emoji-grid"></div><button type="button" class="btn" id="nx-emoji-original">Icône d’origine</button></div>';
 document.body.appendChild(overlay);
 overlay.querySelector('#nx-emoji-close').onclick=nxClosePicker;
 overlay.onclick=e=>{if(e.target===overlay)nxClosePicker()};
 const apply=emoji=>{
  if(kind==='new-category'){
   const sel=document.getElementById('nexo-new-category-icon');if(sel){if(![...sel.options].some(o=>o.value===emoji))sel.add(new Option(emoji,emoji));sel.value=emoji}
   const preview=document.getElementById('nexo-icon-preview');if(preview)preview.textContent=emoji;
  }else if(kind==='category'){
   const icons=get('moduleCategoryIcons',{});if(emoji===null)delete icons[id];else icons[id]=emoji;put('moduleCategoryIcons',icons);renderModuleCategorySettings();
  }else if(kind==='module'){
   const icons=get('nxModuleIcons',{});if(emoji===null)delete icons[id];else icons[id]=emoji;put('nxModuleIcons',icons);
  }
  nxClosePicker();
 };
 overlay.querySelector('.nx-emoji-grid').innerHTML=nxEmojiChoices.map((x,i)=>`<button type="button" class="nx-emoji-choice" data-idx="${i}" aria-label="${x}">${x}</button>`).join('');
 overlay.querySelectorAll('[data-idx]').forEach(b=>b.onclick=()=>apply(nxEmojiChoices[Number(b.dataset.idx)]));
 overlay.querySelector('#nx-emoji-original').onclick=()=>apply(kind==='new-category'?'▦':null);
}
function nxEditModule(id){
 const d=defs.find(x=>x[0]===id);if(!d)return;
 const gs=allModuleGroups(),original=groups.find(g=>g.tools.includes(id));
 const chosen=moduleAssignmentDraft?.[id]||moduleGroupAssignments()[id]||original?.id;
 nxClosePicker();document.getElementById('nx-module-edit-overlay')?.remove();
 const overlay=document.createElement('div');overlay.id='nx-module-edit-overlay';
 overlay.innerHTML=`<div class="nx-emoji-panel" role="dialog" aria-modal="true"><div class="nx-emoji-head"><strong>${esc(d[2])}</strong><button type="button" class="btn" id="nx-edit-close">Fermer</button></div><label>Catégorie<select class="field" id="nx-edit-category">${gs.map(g=>`<option value="${g.id}" ${chosen===g.id?'selected':''}>${esc(g.title)}</option>`).join('')}<option value="__archive" ${chosen==='__archive'?'selected':''}>Archivé</option></select></label><p>Icône du module</p><div class="nx-emoji-grid">${nxEmojiChoices.map((x,i)=>`<button type="button" class="nx-emoji-choice" data-idx="${i}">${x}</button>`).join('')}</div><div class="nx-edit-actions"><button type="button" class="btn" id="nx-reset-module-icon">Icône d’origine</button><button type="button" class="nx-accent-action btn primary" id="nx-edit-save">Enregistrer</button></div></div>`;
 document.body.appendChild(overlay);
 let selectedIcon=nxModuleIcon(id,d[1]);
 const selectIcon=v=>{selectedIcon=v;overlay.querySelectorAll('.nx-emoji-choice').forEach(b=>b.classList.toggle('nx-selected',nxEmojiChoices[Number(b.dataset.idx)]===v))};
 overlay.querySelectorAll('[data-idx]').forEach(b=>b.onclick=()=>selectIcon(nxEmojiChoices[Number(b.dataset.idx)]));selectIcon(selectedIcon);
 overlay.querySelector('#nx-reset-module-icon').onclick=()=>selectIcon(d[1]);
 overlay.querySelector('#nx-edit-close').onclick=()=>overlay.remove();
 overlay.onclick=e=>{if(e.target===overlay)overlay.remove()};
 overlay.querySelector('#nx-edit-save').onclick=()=>{
  const cat=overlay.querySelector('#nx-edit-category').value;
  setModuleAssignmentDraft(id,cat);
  const icons=get('nxModuleIcons',{});if(selectedIcon===d[1])delete icons[id];else icons[id]=selectedIcon;put('nxModuleIcons',icons);
  // Category change is saved with the existing "Enregistrer le classement" action.
  overlay.remove();renderModuleAssignmentSettings();toast('Icône enregistrée. Enregistre le classement pour valider la catégorie.');
 };
}
function openModuleCategorySettings(){
 moduleCategoryDraft=null;moduleAssignmentDraft=null;cleanup();current='module-category-settings';nav('favs');setHead('Personnalisation','Catégories et modules');
 app.innerHTML=`<div class="bar"><button type="button" onclick="gen2Modules(false)">← Modules</button></div><div class="card stack"><h2>Créer une catégorie</h2><p class="muted">Ajoute tes propres catégories pour y classer tes modules.</p><input class="field" id="nexo-new-category-name" maxlength="45" placeholder="Nom de la catégorie" aria-label="Nouvelle catégorie"><div class="two nx-category-create-actions"><div class="nexo-icon-picker"><select class="field" id="nexo-new-category-icon" style="display:none" aria-label="Choisir une icône" onchange="document.getElementById('nexo-icon-preview').textContent=this.value"><option value="▦">▦ Personnalisée</option><option value="📁">📁 Dossier</option><option value="⭐">⭐ Étoile</option><option value="❤️">❤️ Cœur</option><option value="🏠">🏠 Maison</option><option value="💼">💼 Travail</option><option value="📚">📚 Livres</option><option value="🎯">🎯 Objectif</option><option value="🧩">🧩 Puzzle</option><option value="🛠️">🛠️ Outils</option><option value="💡">💡 Idée</option><option value="🎨">🎨 Création</option><option value="🎵">🎵 Musique</option><option value="📷">📷 Photo</option><option value="🎮">🎮 Jeux</option><option value="✈️">✈️ Voyage</option><option value="🏍️">🏍️ Moto</option><option value="🚗">🚗 Auto</option><option value="🏋️">🏋️ Sport</option><option value="💰">💰 Finances</option><option value="📊">📊 Données</option><option value="🔒">🔒 Sécurité</option><option value="🌿">🌿 Nature</option><option value="⚙️">⚙️ Réglages</option><option value="🗂️">🗂️ Classement</option><option value="📝">📝 Notes</option><option value="📅">📅 Agenda</option></select><button type="button" class="btn nx-create-icon-btn" onclick="nxChooseEmoji('new-category')"><span id="nexo-icon-preview" aria-hidden="true">▦</span> Icône</button></div><button type="button" class="nx-accent-action btn primary" onclick="createModuleCategory()">+ Créer</button></div></div></div><details class="card stack nexo-custom-fold" style="margin-top:14px"><summary><h2>Organiser les catégories</h2></summary><p class="muted">Utilise les flèches pour définir l’ordre des catégories dans Modules. Les modifications seront enregistrées sur cet iPhone.</p><div id="module-category-settings-list" class="module-category-settings-list"></div><span class="nx-order-actions"><button type="button" class="nx-accent-action btn primary" onclick="saveModuleCategorySettings()">Enregistrer l’ordre</button><button type="button" class="btn" onclick="resetModuleCategorySettings()">Ordre par défaut</button></span></details><details class="card stack nexo-custom-fold" style="margin-top:14px"><summary><h2>Classer les modules</h2></summary><p class="muted">Choisis librement la catégorie de chaque module. Aucun contenu ne sera modifié.</p><p class="muted" id="nexo-archive-count"></p><div id="module-assignment-settings-list" class="nexo-module-assignment-list"></div><button type="button" class="nx-accent-action btn primary" onclick="saveModuleAssignments()">Enregistrer le classement</button><button type="button" class="btn" onclick="resetModuleAssignments()">Répartition par défaut</button></details>`;
 renderModuleCategorySettings();renderModuleAssignmentSettings();window.scrollTo(0,0);
}
let moduleCategoryDraft=null;
function renderModuleCategorySettings(){
 if(!moduleCategoryDraft)moduleCategoryDraft=orderedGroups().map(g=>g.id);
 const list=document.getElementById('module-category-settings-list');if(!list)return;
 list.innerHTML=moduleCategoryDraft.map((id,i)=>{const g=allModuleGroups().find(x=>x.id===id);if(!g)return '';return `<div class="module-category-setting-row tone-${g.tone}" data-category-id="${g.id}"><span class="module-category-setting-icon">${g.icon}</span><span class="module-category-setting-name">${esc(g.title)}</span><span class="module-category-setting-actions"><button type="button" aria-label="Modifier l’icône de ${esc(g.title)}" title="Modifier l’icône" onclick="editModuleCategoryIcon('${g.id}')">✎</button>${g.id.startsWith('custom-')?`<button type="button" aria-label="Supprimer ${esc(g.title)}" onclick="deleteModuleCategory('${g.id}')">×</button>`:''}<button type="button" aria-label="Monter ${esc(g.title)}" ${i===0?'disabled':''} onclick="moveModuleCategoryDraft(${i},-1)">↑</button><button type="button" aria-label="Descendre ${esc(g.title)}" ${i===moduleCategoryDraft.length-1?'disabled':''} onclick="moveModuleCategoryDraft(${i},1)">↓</button></span></div>`}).join('');
}
const nexoCategoryIconChoices=[['📁','Dossier'],['⭐','Étoile'],['❤️','Cœur'],['🏠','Maison'],['💼','Travail'],['📚','Livres'],['🎯','Objectif'],['🧩','Puzzle'],['🛠️','Outils'],['💡','Idée'],['🎨','Création'],['🎵','Musique'],['📷','Photo'],['🎮','Jeux'],['✈️','Voyage'],['🏍️','Moto'],['🚗','Auto'],['🏋️','Sport'],['💰','Finances'],['📊','Données'],['🔒','Sécurité'],['🌿','Nature'],['⚙️','Réglages'],['🗂️','Classement'],['📝','Notes'],['📅','Agenda'],['▦','Personnalisée']];
function editModuleCategoryIcon(id){nxChooseEmoji('category',id)}
function moveModuleCategoryDraft(i,delta){const j=i+delta;if(!moduleCategoryDraft||j<0||j>=moduleCategoryDraft.length)return;[moduleCategoryDraft[i],moduleCategoryDraft[j]]=[moduleCategoryDraft[j],moduleCategoryDraft[i]];renderModuleCategorySettings()}
function saveModuleCategorySettings(){if(!moduleCategoryDraft)return;put('moduleCategoryOrder',moduleCategoryDraft.slice());moduleCategoryDraft=null;gen2Modules(false);toast('Ordre des catégories enregistré')}
function resetModuleCategorySettings(){moduleCategoryDraft=allModuleGroups().map(g=>g.id);renderModuleCategorySettings()}
function moveModuleCategory(id,direction){const ordered=orderedGroups(),i=ordered.findIndex(g=>g.id===id),j=i+direction;if(i<0||j<0||j>=ordered.length)return;[ordered[i],ordered[j]]=[ordered[j],ordered[i]];put('moduleCategoryOrder',ordered.map(g=>g.id));drawTiles(gen2ModuleFavoritesOnly);requestAnimationFrame(()=>document.querySelector('[data-category-id="'+id+'"]')?.scrollIntoView({block:'nearest'}))}
let collapsedGroups=get('collapsedGroups',[]);
function home(fav=false){return gen2Modules(fav)}
let gen2ModuleFavoritesOnly=false;
const nxCategoryArt=[
 ['organize','Calendrier','✅','#64edab','#087750','<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18M8 15l3 3 5-5"/>'],
 ['health','Cœur','❤️','#ff897a','#c83143','<path d="M12 21 3 12C-2 5 7 0 12 6c5-6 14-1 9 6Z M3 12h5l2-4 4 8 2-4h5"/>'],
 ['finance','Portefeuille','💰','#56e2d4','#007972','<rect x="2" y="6" width="20" height="15" rx="3"/><path d="M3 7Q2 4 5 4l12-2v4m5 5h-5a2.5 2.5 0 0 0 0 5h5m-4-2.5h.3"/>'],
 ['leisure','Île tropicale','🏝️','#66d8ff','#0069b8','<path d="M2 21q10-6 20 0M10 18q0-6 4-11M4 10Q6 3 14 7Q19 3 22 10Q17 7 14 7Q8 7 4 10ZM14 7Q8 5 10 2q4 1 4 5Zm0 0q7 1 5 7Z"/>'],
 ['garage-group','Voiture','🚗','#ffaf55','#b35004','<path d="m4 10 2-5h12l2 5M3 18v2m18-2v2M6 14h2m8 0h2"/><rect x="2" y="10" width="20" height="8" rx="2"/>'],
 ['time','Clé plate','🛠️','#ffda67','#966500','<path d="M14 4q2-2 5-1l-4 4 3 3 4-4q1 8-7 8l-7 7a3 3 0 0 1-4-4l8-8q0-3 2-5Z"/>'],
 ['math','Calculatrice','🔢','#bf9cff','#7540bb','<rect x="4" y="2" width="16" height="20" rx="3"/><path d="M4 9h16M8 13h.1m3.9 0h.1m3.9 0h.1M8 17h.1m3.9 0h.1m3.9 0h.1"/>'],
 ['work','Écran','💻','#7aaeff','#265dbb','<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M12 17v4m-4 0h8M7 13v-2m5 2V9m5 4V6"/>'],
 ['security','Bouclier','🔐','#a4bbff','#4058be','<path d="M12 2 3 6v5q0 7 9 11 9-4 9-11V6ZM8 12l3 3 5-6"/>']
];
function nxCategoryStyle(g){
 const index=nxCategoryArt.findIndex(a=>a[0]===g.id);
 const saved=get('nxCategoryStyles',{})[g.id];
 const art=Number.isInteger(saved?.art)&&nxCategoryArt[saved.art]?saved.art:Math.max(index,0);
 const mode=['3d','vector','emoji'].includes(saved?.mode)?saved.mode:index<0?'emoji':'3d';
 const prior=get('moduleCategoryIcons',{})[g.id]||(index<0?g.icon:'');
 const emoji=typeof prior==='string'&&prior&&!prior.includes('<')?prior:index<0?'📁':nxCategoryArt[index][2];
 const fallback=g.id==='garage-group'&&!saved?'garage':'cat'+art;
 return {mode,art,emoji,picture:nxArtKey(saved?.picture,fallback)}
}
function nxCategoryPicture(g,style=nxCategoryStyle(g)){
 const {mode,art,emoji}=style;
 if(mode==='emoji')return esc(emoji);
 if(mode==='3d')return nxRenderArt(nxArtKey(style.picture,'cat'+art),true);
 const a=nxCategoryArt[art];
 return `<svg class="nx-cat-line" style="--cd:${a[3]};--cl:${a[4]}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${a[5]}</svg>`;
}

let nxWheelCleanup=null;
function gen2Modules(fav=false){
 cleanup();current='home';nav('favs');setHead('Modules');window.scrollTo(0,0);
 gen2ModuleFavoritesOnly=!!fav;
 const categories=orderedGroups().map(g=>({...g,items:toolsForGroup(g).map(id=>defs.find(d=>d[0]===id)).filter(Boolean)}));
 const savedCategory=get('nxWheelCategory','');
 const n=categories.length,slots=Math.min(9,n)||1,step=2*Math.PI/slots;
 const mod=i=>((i%n)+n)%n;
 let pos=Math.max(0,categories.findIndex(g=>g.id===savedCategory)),selected=-1,drag=null,frame=0;
 const star='<svg width="25" height="25" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" fill="none" aria-hidden="true"><path d="m12 2 3 6.4 7 1-5 5 1.2 7-6.2-3.3-6.2 3.3 1.2-7-5-5 7-1Z"/></svg>';
 app.innerHTML=`<section class="mw">
 <label class="mw-search"><svg width="21" height="21" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" fill="none" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg><input type="search" id="search" placeholder="Rechercher un outil" aria-label="Rechercher un outil"></label>
 <div class="mw-wheel" role="group" aria-label="Catégories, fais tourner la roue ou touche une icône">
 <div class="mw-ring"></div>
 <div class="mw-hub"><div aria-live="polite"><strong></strong><small></small></div></div>
 </div>
 <div class="mw-filter" hidden><strong></strong><button>Retour à la roue</button></div>
 <div class="mw-list" id="tiles"></div></section>`;
 const root=app.querySelector('.mw'),wheel=root.querySelector('.mw-wheel'),hub=root.querySelector('.mw-hub'),list=root.querySelector('.mw-list'),search=root.querySelector('input'),filter=root.querySelector('.mw-filter');
 const favBtn=document.createElement('button');
 favBtn.className='mw-favs';favBtn.innerHTML=star;favBtn.setAttribute('aria-label','Afficher les favoris');
 document.querySelector('.header-top').appendChild(favBtn);
 const colors=['#5cdcb3','#ffa85d','#ff7585','#50d3ef','#78adff','#b18afa','#ff83b7','#c7a2ff','#ffce50'];
 const buttons=categories.map((g,i)=>{
  const b=document.createElement('button');b.className='mw-unit';b.setAttribute('aria-label',g.title);
  b.style.setProperty('--tone',colors[i%colors.length]);b.innerHTML=nxCategoryPicture(g);
  b.onclick=()=>{if(!drag&&performance.now()>=suppress)go(Number(b.dataset.target))};
  wheel.appendChild(b);return b;
 });
 const normalize=s=>s.toLocaleLowerCase('fr').normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim();
 function results(reset=true){
  const q=normalize(search.value),only=gen2ModuleFavoritesOnly;
  const filtered=!!q||only||!n;
  wheel.hidden=filtered;filter.hidden=!filtered;
  filter.querySelector('strong').textContent=only?'Mes favoris':q?'Résultats':'Modules';
  filter.querySelector('button').hidden=!n;
  favBtn.setAttribute('aria-pressed',String(only));
  favBtn.setAttribute('aria-label',only?'Quitter les favoris':'Afficher les favoris');
  const items=filtered?categories.flatMap(g=>g.items.filter(d=>(!only||favorites.includes(d[0]))&&normalize([d[2],d[3],g.title].join(' ')).includes(q))):categories[selected].items;
  list.dataset.layout=!filtered&&items.length>5?'grid':'rows';
  const scroll=reset?0:list.scrollTop;
  list.innerHTML=items.map(d=>{
   const on=favorites.includes(d[0]);
   return `<div class="mw-row"><button class="mw-open" data-tool="${esc(d[0])}"><span aria-hidden="true">${nxModuleIcon(d[0],d[1])}</span>${esc(d[2])}</button><button class="mw-star" data-fav="${esc(d[0])}" aria-label="Favori · ${esc(d[2])}" aria-pressed="${on}">${star}</button></div>`;
  }).join('')||`<p>${q?'Aucun outil trouvé.':only?'Touche l’étoile d’un module pour l’ajouter ici.':'Aucun module actif.'}</p>`;
  list.scrollTop=scroll;
  if(reset&&!drag)root.scrollTop=0;
 }
 function paint(value,haptic=true){
  pos=value;if(!n)return;
  const nearest=Math.round(pos),index=mod(nearest);
  buttons.forEach((b,i)=>{
   let delta=mod(i-nearest);if(delta>n/2)delta-=n;
   const offset=delta+nearest-pos;
   b.hidden=n>slots&&Math.abs(delta)>4;
   if(b.hidden)return;
   b.dataset.target=nearest+delta;
   const a=offset*step;
   b.style.left=(50+39*Math.sin(a))+'%';b.style.top=(50-39*Math.cos(a))+'%';
   b.setAttribute('aria-pressed',String(index===i));
   b.style.opacity=n>slots?String(Math.min(1,(4.5-Math.abs(offset))*3)):'1';
  });
  if(index===selected)return;
  selected=index;const group=categories[index];
  hub.querySelector('strong').textContent=group.title;
  hub.querySelector('small').textContent=group.items.length+' module'+(group.items.length>1?'s':'');
  if(haptic&&typeof navigator.vibrate==='function'){try{navigator.vibrate(8)}catch{}}
  results();
 }
 let suppress=0;
 function stop(){cancelAnimationFrame(frame);frame=0}
 function remember(){if(n)put('nxWheelCategory',categories[selected].id)}
 function go(target){
  if(!n)return;
  stop();const start=pos,t0=performance.now(),duration=matchMedia('(prefers-reduced-motion: reduce)').matches?0:Math.min(450,165+75*Math.abs(target-start));
  function tick(now){
   if(!root.isConnected)return;
   const f=duration?Math.min(1,Math.max(0,(now-t0)/duration)):1;
   paint(start+(target-start)*(1-(1-f)**3));
   if(f<1)frame=requestAnimationFrame(tick);else{frame=0;remember()}
  }
  tick(t0);
 }
 wheel.onkeydown=e=>{
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();go(Math.round(pos)+(e.key==='ArrowRight'?1:-1))}
 };
 wheel.onpointerdown=e=>{
  if(n<2||drag||!e.isPrimary||e.button!==0||hub.contains(e.target))return;
  const r=wheel.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;
  if(Math.hypot(e.clientX-cx,e.clientY-cy)<r.width*.23)return;
  const unit=e.target.closest('.mw-unit');
  stop();suppress=0;
  wheel.setPointerCapture(e.pointerId);
  drag={id:e.pointerId,tap:unit?Number(unit.dataset.target):null,cx,cy,x:e.clientX,y:e.clientY,a:Math.atan2(e.clientY-cy,e.clientX-cx),start:Math.round(pos),time:e.timeStamp,v:0,moved:false};
 };
 wheel.onpointermove=e=>{
  const d=drag;if(!d||e.pointerId!==d.id)return;
  if(!d.moved){
   if(Math.hypot(e.clientX-d.x,e.clientY-d.y)<6)return;
   d.moved=true;wheel.classList.add('dragging');
  }
  if(Math.hypot(e.clientX-d.cx,e.clientY-d.cy)<28)return;
  const a=Math.atan2(e.clientY-d.cy,e.clientX-d.cx);
  const change=-Math.atan2(Math.sin(a-d.a),Math.cos(a-d.a))/step;
  d.v=.45*d.v+.55*change/Math.max(8,e.timeStamp-d.time);
  d.time=e.timeStamp;d.a=a;paint(pos+change);
 };
 function end(e){
  const d=drag;if(!d||e.pointerId!==d.id)return;
  drag=null;wheel.classList.remove('dragging');
  suppress=performance.now()+300;
  if(!d.moved){
   if(e.type==='pointerup'&&d.tap!==null)go(d.tap);
   else paint(d.start,false);
   return;
  }
  const inertia=e.timeStamp-d.time<80&&!matchMedia('(prefers-reduced-motion: reduce)').matches?Math.max(-1.4,Math.min(1.4,d.v*75)):0;
  go(e.type==='pointerup'?Math.round(pos+inertia):d.start);
 }
 wheel.onpointerup=wheel.onpointercancel=end;
 wheel.onlostpointercapture=e=>{if(e.target===wheel)end(e)};
 wheel.ondragstart=wheel.oncontextmenu=e=>e.preventDefault();
 function changeView(only){
  stop();drag=null;wheel.classList.remove('dragging');paint(Math.round(pos),false);
  gen2ModuleFavoritesOnly=only;results();measure();
 }
 favBtn.onclick=()=>{search.value='';changeView(!gen2ModuleFavoritesOnly)};
 filter.querySelector('button').onclick=()=>{search.value='';changeView(false)};
 search.oninput=()=>changeView(gen2ModuleFavoritesOnly);
 search.onkeydown=e=>{if(e.key==='Enter')search.blur()};
 list.onclick=e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.dataset.tool){remember();openTool(b.dataset.tool);return}
  const id=b.dataset.fav;
  favorites=favorites.includes(id)?favorites.filter(x=>x!==id):[...favorites,id];
  put('favorites',favorites);updateFavoriteNavStar();results(false);
 };
 const header=document.querySelector('body>header'),bar=document.querySelector('body>nav'),vv=window.visualViewport;
 function measure(){
  if(!root.isConnected)return;
  const top=header.getBoundingClientRect().bottom+10;
  const bottom=Math.min(bar.getBoundingClientRect().top||innerHeight,vv?vv.height+vv.offsetTop:innerHeight);
  root.style.top=top+'px';root.style.height=Math.max(145,bottom-top-10)+'px';
 }
 const observer=new ResizeObserver(measure);observer.observe(header);observer.observe(bar);
 vv?.addEventListener('resize',measure);window.addEventListener('resize',measure);
 nxWheelCleanup=()=>{stop();observer.disconnect();vv?.removeEventListener('resize',measure);window.removeEventListener('resize',measure);favBtn.remove();nxWheelCleanup=null};
 paint(pos,false);if(!n)results();measure();
}


/* NEXO GEN 2.2 — configurable offline dashboard. All values sourced from existing local modules. */
const gen2Widgets=[
 ['savings','Épargne','◈','savings'],
 ['expenses','Dépenses','€','expenses'],
 ['nutrition','Nutrition du jour','◉','nutrition'],
 ['travel','Prochain voyage','✈','travel'],
 ['garage','Mon garage','🚗','garage'],
 ['todo','Tâches à faire','✓','todo']
];
// Keep the six existing summary indicators and expose every real module as a selectable tile.
const gen2LegacyDefault=['savings','expenses','nutrition','travel','garage','todo'];
for(const d of defs){if(!['calc','convert','qrcode','excel','dax','colors'].includes(d[0])&&!gen2Widgets.some(w=>w[0]===d[0]))gen2Widgets.push([d[0],d[2],d[1],d[0]]);}

function gen2Config(){
 const raw=get('gen2Widgets',null);
 return Array.isArray(raw)?[...new Set(raw.filter(id=>gen2Widgets.some(w=>w[0]===id)))]:gen2Default.slice()
}
function gen2VisibleSavings(){return get('gen2SavingsVisible',false)===true}
function gen2VisibleExpenses(){return get('gen2ExpensesVisible',false)===true}
function gen2AmountView(id,d){
 const savings=id==='savings',visible=savings?gen2VisibleSavings():gen2VisibleExpenses();
 const action=visible?'Masquer':'Afficher';
 return {
  visible,action,label:action+' le montant '+(savings?'de l’épargne':'des dépenses'),
  value:visible?String(d.value).replace(/[\u202f\u00a0]/g,' ').replace(/\d{5,}(?=,)/g,digits=>digits.replace(/\B(?=(\d{3})+(?!\d))/g,' ')):'•••••• €',
  sub:visible?d.sub:'Montant masqué'
 };
}
function gen2ToggleAmount(button,id){
 const card=button.closest('.gen2-widget');
 const key=id==='savings'?'gen2SavingsVisible':'gen2ExpensesVisible';
 if(!put(key,get(key,false)!==true))return;
 const view=gen2AmountView(id,gen2Data(id));
 button.setAttribute('aria-label',view.label);
 button.dataset.visible=String(view.visible);
 button.querySelector('span').textContent=view.action;
 card.querySelector('.gen2-widget-value').textContent=view.value;
 card.querySelector('.gen2-widget-sub').textContent=view.sub;
}
function gen2SafeNumber(n){return Number.isFinite(Number(n))?Number(n):0}
/* Shared calendar-day countdown: identical in overview and trip card, DST-safe. */
function gen262DaysUntil(date,today=expenseToday()){
 const parse=v=>{const m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(String(v||''));return m?Date.UTC(+m[1],+m[2]-1,+m[3]):NaN};
 const a=parse(date),b=parse(today);return Number.isFinite(a)&&Number.isFinite(b)?Math.round((a-b)/86400000):0;
}
function gen262NextTrip(){
 const today=expenseToday();return travelStore().filter(t=>t&&/^\d{4}-\d{2}-\d{2}$/.test(String(t.start||''))&&String(t.end||t.start)>=today).sort((a,b)=>String(a.start).localeCompare(String(b.start)))[0]||null;
}
function gen2Data(id){
 try{
 if(id==='savings'){const accounts=saveAccounts();return {value:accounts.length?money(saveAllBalance(expenseToday())):'Aucune donnée',sub:accounts.length+' support(s) enregistré(s)',empty:!accounts.length}}
 if(id==='expenses'){const month=expenseToday().slice(0,7);const rows=get('expenses',[]);const list=Array.isArray(rows)?rows:[];const sum=list.filter(x=>expenseDateISO(x.date).startsWith(month)).reduce((v,x)=>v+gen2SafeNumber(x.amount),0);return {value:money(sum),sub:'Total du mois en cours'}}
 if(id==='nutrition'){const today=expenseToday(),list=nutritionItems().filter(x=>x.date===today),total=nutritionTotals(list),target=nutritionTargets().calories;return {value:Math.round(total.kcal).toLocaleString('fr-FR')+' kcal',sub:Math.round(target)+' kcal d’objectif · '+list.length+' repas'}}
 if(id==='travel'){const future=gen262NextTrip();if(!future)return {value:'Aucun voyage',sub:'Créer un voyage'};const days=gen262DaysUntil(future.start);return {value:days>0?'J-'+days:days===0?'Départ aujourd’hui':'En cours',sub:future.name||future.destination||'Prochain séjour'}}
 if(id==='garage'){
  const vehicles=garageVehicles();let due=0,soon=0;
  for(const vehicle of vehicles){for(const plan of garagePlansFor(vehicle.id)){
   const status=garageStatus(plan,vehicle).state;
   if(status==='late')due++;else if(status==='soon')soon++;
  }}
  return {value:due+' entretien'+(due>1?'s':'')+' à faire',sub:soon?soon+' entretien'+(soon>1?'s':'')+' à prévoir prochainement':(vehicles.length?vehicles.length+' véhicule'+(vehicles.length>1?'s':'')+' suivi'+(vehicles.length>1?'s':''):'Aucun véhicule enregistré')};
 }
 if(id==='todo'){const tasks=get('tasks',[]),list=Array.isArray(tasks)?tasks:[];return {value:String(list.filter(x=>!x.done).length),sub:'Tâches restantes'} }
 }catch(e){return {value:'—',sub:'Données indisponibles'}}
 return {value:'—',sub:''}
}
function nxOverviewTile([id,title,icon]){
 const top=`<span class="gen2-widget-top"><span class="gen2-widget-icon">${nxModuleIcon(id,icon)}</span><span class="gen2-widget-label">${esc(title)}</span></span>`;
 const action=id==='notes'?'+ Créer une note':id==='scanner-pdf'?'+ Scanner':'';
 const header=`<button class="nx-over-open" onclick="nxOverviewOpen('${id}')">${top}</button>`;
 if(action)return `<article class="gen2-widget nx-over">${header}<button class="nx-over-action" onclick="nxOverviewCreate('${id}')">${action}</button></article>`;
 if(id==='chrono'||id==='timer')return `<article class="gen2-widget nx-over nx-time-tool">${header}${nxClockControls(id==='timer',true)}</article>`;
 if(id==='mindset')return `<article class="gen2-widget nx-over">${header}<div id="nx-today-mood"></div></article>`;
 if(id==='lifetimes')return `<article class="gen2-widget nx-over nx-time-widget">${header}<div id="nx-today-time"></div></article>`;
 const body=`<span class="nx-over-count" id="nx-count-${id}">…</span>`;
 return `<button class="gen2-widget nx-over nx-over-open" onclick="nxOverviewOpen('${id}')">${top}${body}</button>`;
}
function nxOverviewOpen(id){
 const now=new Date();
 if(id==='lifetimes'){nxLifeDate=nxMindsetIso(now);window.nxLifeMonth=now.getMonth()+1}
 if(id==='mindset'){nxMindsetSelected=nxMindsetIso(now);nxMindsetYear=now.getFullYear()}
 openTool(id);
}
function nxOverviewCreate(id){
 openTool(id);
 if(id==='scanner-pdf')$('#nxpdf-camera')?.click();
 if(id==='notes')$('#noteTitle')?.focus({preventScroll:true});
}
async function nxOverviewCount(node,open,store,label){
 if(!node)return;
 let db;
 try{
  db=await open();
  const n=await new Promise((resolve,reject)=>{
   const tx=db.transaction(store,'readonly'),req=tx.objectStore(store).count();
   tx.onabort=()=>reject(tx.error);
   req.onerror=()=>reject(req.error);
   req.onsuccess=()=>resolve(req.result);
  });
  node.innerHTML=`<strong>${n}</strong> ${label}${n>1?'s':''}`;
 }catch{node.textContent='Nombre indisponible'}
 finally{db?.close()}
}
function nxTrackTime(track){
 const label=track.parentElement.querySelector('.nx-time-next');
 if(!label||!track.clientWidth)return;
 const count=track.children.length;
 const page=Math.min(count-1,Math.max(0,Math.round(track.scrollLeft/track.clientWidth)));
 label.textContent=(page+1)+' / '+count;
}
function nxFlipTime(button){
 const track=button.closest('#nx-today-time, [data-over="goals"]').querySelector('.nx-time-pages');
 const next=(Math.round(track.scrollLeft/track.clientWidth)+1)%track.children.length;
 track.scrollTo({left:track.clientWidth*next,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
}
function nxOverviewMood(value){
 const host=$('#nx-today-mood');if(!host)return;
 const key=nxMindsetIso(new Date()),data=nxMindsetRead();
 if(value){
  data[key]=value;nxMindsetSave(data);
  if(nxMindsetRead()[key]!==value)return;
  toast('Humeur enregistrée');
 }
 const status=data[key];
 host.innerHTML=`<span aria-live="polite">${status?'Aujourd’hui · '+nxMindsetStatusName(status):'Humeur du jour'}</span><div class="nx-mood-buttons">${['good','medium','bad'].map(v=>`<button type="button" aria-pressed="${v===status}" aria-label="${nxMindsetStatusName(v)}" style="--mood:${nxMindsetColor(v)}" onclick="nxOverviewMood('${v}')">${nxMindsetEmoji(v)}</button>`).join('')}</div>`;
}
let nxOverviewTimer;
function nxOverviewRefresh(){
 clearTimeout(nxOverviewTimer);
 if(current!=='home'||!$('.gen2-shell'))return;
 nxMoreRefresh();
 nxClockPaint();
 const time=$('#nx-today-time');
 if(time)time.innerHTML=nxTodayBreakdown();
 nxOverviewMood();
 if(time||$('#nx-today-mood')||$('[data-over="sport"]')){
  const now=new Date(),next=new Date(now);next.setHours(24,0,0,0);
  nxOverviewTimer=setTimeout(nxOverviewRefresh,next-now+100);
 }
 nxOverviewCount($('#nx-count-vault'),vaultDb,'files','document');
 nxOverviewCount($('#nx-count-password-manager'),pmDb,'entries','identifiant');
}
function nxWeekSport(now=new Date()){
 const start=new Date(now);start.setDate(now.getDate()-(now.getDay()+6)%7);
 const day=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
 const from=day(start),to=day(now);
 const sessions=nxRead('sportSessions').filter(s=>s.date>=from&&s.date<=to);
 return sessions.length;
}
function nxOverviewDuration(minutes){
 return minutes<60?minutes+' min':Math.floor(minutes/60)+' h '+String(minutes%60).padStart(2,'0');
}
function nxParkingElapsed(p){
 return p.startedAt?'Depuis '+nxOverviewDuration(Math.max(0,Math.floor((Date.now()-p.startedAt)/60000))):'Position enregistrée';
}
function nxMoreContent(id){
 const count=(n,label)=>`<span class="nx-over-count"><strong>${n}</strong> ${label}</span>`;
 const action=(fn,label,cls='')=>`<button type="button" class="nx-over-action ${cls}" onclick="${fn}">${label}</button>`;
 const progress=(value,total,info)=>`<span class="nx291-sub">${info}</span><progress aria-label="${info}" max="${total||1}" value="${value}"></progress>`;
 if(id==='recipes')return '<span id="nx-recipe-total" class="nx-over-count">…</span>'+action('nxNewHomeRecipe()','+ Ajouter');
 if(id==='shopping'){
  const items=get('shopping',[]),n=items.length,done=items.filter(x=>x.done).length,left=n-done;
  return n?count(left,left>1?'articles restants':'article restant')+progress(done,n,done+' / '+n+' achetés'):action("openTool('shopping')",'+ Ajouter un article');
 }
 if(id==='loyalty'){
  const cards=nxRead('nexoLoyalty').filter(x=>x.star).slice(0,2);
  return cards.length?'<div class="nx291-cards">'+cards.map((x,i)=>action('nxHomeLoyalty('+i+')','<span>'+esc(x.name)+'</span>')).join('')+'</div>':action("openTool('loyalty')",'Mes cartes');
 }
 if(id==='parking'){
  const p=get('nexoParking',null);
  if(!p)return action('nxHomePark()','+ Enregistrer ma position');
  return '<strong class="nx291-park">'+nxParkingElapsed(p)+'</strong>'+(p.lat!=null&&p.lng!=null?action('nxParkingRoute()','Itinéraire'):action('nxHomePark()','Ajouter le GPS'));
 }
 if(id==='healthcard')return action('nxHomeEmergency()','Fiche d’urgence','nx291-emergency');
 if(id==='moto'){
  const v=get('visited_countries',{})||{},n=Object.keys(v).length-(v.IL&&v.PS?1:0);
  const pct=Math.min(100,n/195*100).toLocaleString('fr-FR',{maximumFractionDigits:0});
  return count(n,'pays visité'+(n>1?'s':''))+progress(Math.min(n,195),195,pct+' % du monde');
 }
 if(id==='sport'){
  const n=nxWeekSport();
  return `<span class="nx-week-sessions"><strong>${n}</strong> séance${n>1?'s':''} cette semaine</span>`;
 }
}
function nxMoreTile([id,title,icon]){
 const top=`<span class="gen2-widget-top"><span class="gen2-widget-icon">${nxModuleIcon(id,icon)}</span><span class="gen2-widget-label">${esc(title)}</span></span>`;
 if(id==='goals')return `<article class="gen2-widget nx-over nx-time-widget nx-goal-widget"><button class="nx-over-open" onclick="openTool('goals')">${top}</button><div class="nx-goal-body" data-over="goals"></div></article>`;
 const body=`<span class="nx291-body" data-over="${id}">${nxMoreContent(id)}</span>`;
 if(id==='shopping'&&get('shopping',[]).length||['moto','sport'].includes(id))return `<button class="gen2-widget nx-over nx-over-open" onclick="openTool('${id}')">${top}${body}</button>`;
 return `<article class="gen2-widget nx-over"><button class="nx-over-open" onclick="openTool('${id}')">${top}</button>${body}</article>`;
}
async function nxNewHomeRecipe(){
 openTool('recipes');
 try{await recipeEnsureReady();if(current==='recipes')recipeForm()}catch{toast('Recettes indisponibles')}
}
function nxGoalsProgress(){
 const goals=goalRead().filter(g=>Number(g.target)>0);
 if(!goals.length)return '<button type="button" class="nx-over-action" onclick="openTool(\'goals\');goalEditor()">+ Nouvel objectif</button>';
 const amount=n=>n.toLocaleString('fr-FR',{maximumFractionDigits:2});
 const pages=goals.map((g,i)=>{
  const target=Number(g.target),balance=goalBalance(g);
  const ratio=Math.max(0,Math.min(100,100*balance/target));
  const pct=balance>=target?100:Math.min(99,Math.round(ratio));
  return `<button class="nx-goal-page" type="button" data-goal="${esc(g.id)}" onclick="openTool('goals');goalDetail(this.dataset.goal)">
   <span class="nx-goal-line"><span>${esc(g.name)}</span><strong>${pct} %</strong></span>
   <span class="nx-goal-bar" aria-hidden="true"><i style="width:${ratio}%"></i></span>
   <span class="nx-goal-amount">${amount(balance)} / ${amount(target)} €</span>
  </button>`;
 }).join('');
 const pager=goals.length>1?`<button class="nx-time-next" type="button" aria-label="Objectif suivant" onclick="nxFlipTime(this)">1 / ${goals.length}</button>`:'';
 return `${pager}<span class="nx-time-pages nx-goal-pages" onscroll="nxTrackTime(this)">${pages}</span>`;
}
function nxHomeLoyalty(index){
 const x=nxRead('nexoLoyalty').filter(c=>c.star)[index];
 openTool('loyalty');if(x)nxCardShow(x.id);
}
function nxHomePark(){openTool('parking');nxParkingForm();nxParkGPS()}
function nxHomeEmergency(){
 const profiles=nxRead('nexoHealthProfiles');
 function show(p){openTool('healthcard');if(p)nxEmergency(p.id);else nxHealthForm()}
 const primary=nxPrimaryHealthProfile(profiles);
 if(primary||profiles.length<2)return show(primary||profiles[0]);
 nxModal('<h3>Fiche d’urgence</h3><div class="stack" id="nx-profile-pick">'+profiles.map(p=>'<button class="btn">'+esc([p.first,p.last].filter(Boolean).join(' '))+'</button>').join('')+'</div><button class="btn" onclick="nxCloseModal()">Annuler</button>');
 [...$('#nx-profile-pick').children].forEach((b,i)=>b.onclick=()=>{nxCloseModal();show(profiles[i])});
}
let nxParkingTick;
function nxMoreRefresh(){
 const goals=$('[data-over="goals"]');if(goals){
  const html=nxGoalsProgress();
  if(goals.nxMarkup!==html){goals.innerHTML=html;goals.nxMarkup=html}
 }
 const total=$('#nx-recipe-total');
 if(total)recipeStartup.then(()=>{
  const n=recipeCache.length;
  total.innerHTML=recipeReady?'<strong>'+n+'</strong> recette'+(n>1?'s':''):'Indisponible';
 });
 const sport=$('[data-over="sport"]');if(sport)sport.innerHTML=nxMoreContent('sport');
 clearTimeout(nxParkingTick);
 const parking=$('[data-over="parking"]');
 if(parking){
  const refresh=()=>{
   if(!parking.isConnected)return;
   const p=get('nexoParking',null);
   parking.innerHTML=nxMoreContent('parking');
   if(p?.startedAt)nxParkingTick=setTimeout(refresh,60000-Math.max(0,Date.now()-p.startedAt)%60000+20);
  };
  refresh();
 }
}
function gen2Card(id){
 const spec=gen2Widgets.find(w=>w[0]===id);if(!spec)return '';
 if(['recipes','shopping','loyalty','parking','healthcard','moto','sport','goals'].includes(id))return nxMoreTile(spec);
 if(['chrono','timer','scanner-pdf','notes','lifetimes','mindset','vault','password-manager'].includes(id))return nxOverviewTile(spec);
 if(id==='fx'||id==='worldclock')return nxHomeTile(spec);
 const isIndicator=gen2LegacyDefault.includes(id)||id==='garage-auto'||id==='garage-moto';
 if(!isIndicator){return `<article class="gen2-widget gen2-tool-tile"><button type="button" class="gen2-tool-tile-button" onclick="openTool('${spec[3]}')" aria-label="Ouvrir ${esc(spec[1])}"><span class="gen2-tool-tile-icon">${nxModuleIcon(spec[0],spec[2])}</span><strong>${esc(spec[1])}</strong><span class="gen2-tool-tile-arrow">↗</span></button></article>`;}
 if(['garage','garage-auto','garage-moto'].includes(id)){
  const vehicles=garageVehicles().filter(v=>id==='garage'||(id==='garage-moto'?(v.type==='moto'||v.type==='scooter'):(v.type!=='moto'&&v.type!=='scooter')));let due=0,soon=0;
  for(const v of vehicles)for(const plan of garagePlansFor(v.id)){
   const state=garageStatus(plan,v).state;
   if(state==='late')due++;else if(state==='soon')soon++;
  }
  return `<article class="gen2-widget gen2-garage gen2644-garage"><button type="button" class="gen2644-garage-button" onclick="openTool('${spec[3]}')" aria-label="Ouvrir ${esc(spec[1])} : ${due} entretiens à faire, ${soon} à prévoir"><span class="gen2644-garage-title"><span class="gen2-widget-icon">${nxModuleIcon(id,spec[2])}</span><strong>${esc(spec[1])}</strong><span class="gen2644-garage-arrow">↗</span></span><span class="gen2644-garage-counts"><span><b class="gen2644-due">${due}</b> à faire</span><span><b class="gen2644-soon">${soon}</b> à prévoir</span></span></button></article>`;
 }
 const data=gen2Data(id),financial=id==='savings'||id==='expenses';
 const d=financial?gen2AmountView(id,data):data;
 return `<article class="gen2-widget gen2-${id}">
 <div class="gen2-widget-top"><span class="gen2-widget-icon">${nxModuleIcon(spec[0],spec[2])}</span><span class="gen2-widget-label">${esc(spec[1])}</span>
 ${financial?`<button type="button" class="gen2-eye" data-visible="${d.visible}" aria-label="${d.label}" onclick="gen2ToggleAmount(this,'${id}')"><svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 12Q12 -4 22 12Q12 28 2 12Z"/><circle cx="12" cy="12" r="3"/><path class="nx-eye-slash" d="M3 3L21 21"/></svg><span>${d.action}</span></button>`:''}</div>
 <button type="button" class="gen2-widget-link" onclick="openTool('${spec[3]}')" aria-label="Ouvrir ${esc(spec[1])}">
 <strong class="gen2-widget-value">${esc(d.value)}</strong>
 <span class="gen2-widget-sub">${esc(d.sub)}</span>
 <span class="gen2-widget-arrow">↗</span></button></article>`;
}
function gen26UpcomingTrip(){
 const upcoming=gen262NextTrip();
 if(!upcoming)return `<div class="gen26-trip-empty">Aucun séjour à venir. <button type="button" onclick="openTool('travel')">Préparer un voyage →</button></div>`;
 const days=gen262DaysUntil(upcoming.start);
 const badge=days===0?'Départ aujourd’hui':days>0?'Départ dans '+days+' jour'+(days>1?'s':''):'Séjour en cours';
 const duration=travelDateDays(upcoming.start,upcoming.end||upcoming.start);
 const destinations=String(upcoming.destination||'').split(/[,·;]/).filter(x=>x.trim()).length;
 const reservations=Array.isArray(upcoming.bookings)?upcoming.bookings.length:0;
 const cover=typeof upcoming.cover==='string'&&/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(upcoming.cover)?`<img src="${upcoming.cover}" class="gen262-trip-image" alt="Couverture du voyage">`:'<span class="gen262-trip-plane" aria-hidden="true">✈</span>';
 return `<button type="button" class="gen262-trip-card" onclick="gen26OpenTrip('${esc(upcoming.id)}')" aria-label="Ouvrir le voyage ${esc(upcoming.name||'à venir')}">
 <span class="gen262-trip-cover">${cover}</span>
 <span class="gen262-trip-title-row"><strong>${esc(upcoming.name||'Mon prochain voyage')}</strong><span class="gen262-trip-badge">${esc(badge)}</span></span>
 <span class="gen262-trip-dates">${esc(nexoDisplayDate(upcoming.start))} – ${esc(nexoDisplayDate(upcoming.end||upcoming.start))} · ${duration} jours</span>
 <span class="gen262-trip-destination">⌖ ${esc(upcoming.destination||'Destination à définir')}</span>
 <span class="gen262-trip-stats"><span><b>${duration}</b><small>Jours</small></span><span><b>${destinations}</b><small>Destinations</small></span><span><b>${reservations}</b><small>Réservations</small></span></span>
 </button>`;
}
async function gen26OpenTrip(id){openTool('travel');await nxTravelStartup;await nxTravelQueue;if(travelStore().some(t=>String(t.id)===String(id))){travelOpen(id);window.scrollTo(0,0)}}
function gen2GreetingPhoto(){
 const photo=get('nxProfileImage','');
 if(typeof photo!=='string'||!/^data:image\/(?:jpeg|png|webp|gif);base64,/i.test(photo))return '';
 return `<img class="gen2-profile-photo" src="${esc(photo)}" alt="" onerror="this.remove()">`;
}

const nxLargeOptions=[['travel','Mes prochains voyages'],['todo','Ma to-do list'],['garage','Mes entretiens véhicules'],['shopping','Mes courses'],['goals','Mes objectifs financiers'],['lifetimes','Bilan du temps de la journée'],['worldclock','Horloge internationale']];
function nxLargeChoice(){const id=get('nxLargeHome','travel');return nxLargeOptions.some(x=>x[0]===id)?id:'travel'}
function nxLargeHome(){
 const id=nxLargeChoice(),title=nxLargeOptions.find(x=>x[0]===id)[1];
 return `<section class="gen2-section ${id==='travel'?'gen26-upcoming':''}" id="nx-large-home"><div class="gen2-section-heading"><h3>${title}</h3><button type="button" onclick="nxLargePick()" aria-label="Personnaliser ce bloc" style="font-size:22px;line-height:1">⋯</button></div>${id==='travel'?gen26UpcomingTrip():`<div class="card stack" id="nx-large-body">${nxLargeBody(id)}</div>`}<button type="button" class="btn" onclick="nxLargeOpen()">Voir le module ↗</button></section>`;
}
function nxLargeOpen(){const id=nxLargeChoice();if(id==='garage'){openTool('garage');garageAll()}else if(id==='lifetimes')nxOverviewOpen(id);else openTool(id)}
function nxLargePick(){
 const d=document.createElement('dialog');d.className='nx-picker';
 d.innerHTML='<div class="pick-head"><h2>Choisir le bloc d’accueil</h2><button class="pick-close" aria-label="Fermer">×</button></div><div class="stack">'+nxLargeOptions.map(([id,title])=>'<button class="btn" data-large="'+id+'" aria-pressed="'+(id===nxLargeChoice())+'">'+(id===nxLargeChoice()?'✓ ':'')+esc(title)+'</button>').join('')+'</div>';
 document.body.append(d);d.addEventListener('close',()=>d.remove(),{once:true});d.querySelector('.pick-close').onclick=()=>d.close();
 d.querySelectorAll('[data-large]').forEach(b=>b.onclick=()=>{put('nxLargeHome',b.dataset.large);d.close();const y=window.scrollY;$('#nx-large-home').outerHTML=nxLargeHome();window.scrollTo(0,y);nxLargeClockStart()});d.showModal();
}
function nxLargeBody(id){
 const empty=s=>'<p class="muted">'+s+'</p>';
 if(id==='todo'||id==='shopping'){
  const key=id==='todo'?'tasks':'shopping',all=get(key,[]),left=all.filter(x=>!x.done);
  return '<strong>'+left.length+' / '+all.length+' restant(s)</strong><progress style="width:100%" max="'+(all.length||1)+'" value="'+(all.length-left.length)+'"></progress>'+ (left.length?'<div style="max-height:230px;overflow:auto">'+left.map(x=>'<label class="item"><input type="checkbox" data-item="'+esc(x.id)+'" onchange="nxLargeCheck(this)"><span class="itemtext">'+esc(x.text)+'</span></label>').join('')+'</div>':empty(all.length?'Tout est terminé !':'Aucun élément.'));
 }
 if(id==='garage'){
  const rows=garageVehicles().flatMap(v=>garagePlansFor(v.id).map(p=>({v,p,s:garageStatus(p,v)}))).filter(x=>x.s.state!=='ok').sort((a,b)=>Number(b.s.state==='late')-Number(a.s.state==='late'));
  return '<strong>'+rows.filter(x=>x.s.state==='late').length+' à faire · '+rows.filter(x=>x.s.state==='soon').length+' à prévoir</strong>'+(rows.length?'<div style="max-height:230px;overflow:auto">'+rows.map(({v,p,s})=>'<div class="item"><div class="grow"><strong>'+esc(p.name)+'</strong><div class="muted">'+esc(v.name)+' · '+esc([s.date?nexoDisplayDate(s.date):'',s.km?s.km+' km':''].filter(Boolean).join(' · '))+'</div></div><small style="color:'+(s.state==='late'?'#ef4444':'#d97706')+'">'+(s.state==='late'?'À faire':'À prévoir')+'</small></div>').join('')+'</div>':empty('Aucun entretien à prévoir.'));
 }
 if(id==='goals'){
  if(typeof goalRead!=='function')return empty('Chargement des objectifs…');
  const goals=goalRead().filter(g=>Number(g.target)>0);
  return goals.length?'<div style="display:flex;overflow-x:auto;scroll-snap-type:x mandatory;gap:12px">'+goals.map(g=>{const target=Number(g.target),balance=goalBalance(g),pct=Math.max(0,Math.min(100,100*balance/target));return '<div style="flex:0 0 100%;min-width:0;scroll-snap-align:start" class="stack"><strong>'+esc(g.name)+' · '+Math.floor(pct)+' %</strong><progress style="width:100%" max="100" value="'+pct+'"></progress><span>'+money(balance)+' / '+money(target)+'</span></div>'}).join('')+'</div>'+(goals.length>1?'<small class="muted">Glisse pour voir les autres objectifs</small>':''):empty('Aucun objectif financier.');
 }
 if(id==='lifetimes'){
  const now=new Date(),r=nxLifeData()[nxMindsetIso(now)];
  if(!r)return '<button class="nx-over-action" onclick="nxOverviewOpen(\'lifetimes\')">+ Renseigner la journée</button>';
  const m=nxLifeRecord(r),pause=r.type==='work'?Number(r.pause||0):0;
  const rows=[['Sommeil',m.sleep,'#8b70ff'],['Trajets',m.commute,'#318de7'],['Travail',m.work,'#ff893f'],['Pause',pause,'#a7b9c9'],['Sport',m.chores,'#f34fa4'],['Temps personnel',Math.max(0,1440-m.sleep-m.commute-m.work-pause-m.chores),'#10c9c1']];
  const duration=n=>Math.floor(n/60)+' h '+String(Math.round(n%60)).padStart(2,'0');
  return '<div class="life-muted">'+now.toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long',year:'numeric'})+'</div><div style="margin:15px 0 7px"><div class="life-timeline">'+rows.slice().sort((a,b)=>a[1]-b[1]).filter(x=>x[1]>0).map(x=>'<span style="background:'+x[2]+';flex:'+x[1]+'"></span>').join('')+'</div></div><div class="life-hours"><span>00 h</span><span>06 h</span><span>12 h</span><span>18 h</span><span>24 h</span></div>'+rows.map(x=>'<div class="life-line"><span><i class="life-dot" style="background:'+x[2]+'"></i>'+x[0]+'</span><b>'+duration(x[1])+'</b></div>').join('');
 }
 if(id==='worldclock')return nxWorldOrder().map(zone=>{const [name,,flag,country]=nxWorldCities.find(c=>c[1]===zone);return '<div class="item"><span class="grow">'+flag+' '+esc(name)+'<small class="muted" style="display:block">'+esc(country)+' · <span data-large-offset="'+esc(zone)+'"></span></small></span><strong data-large-zone="'+esc(zone)+'"></strong></div>'}).join('')||empty('Aucune ville configurée.');
 return '';
}
function nxLargeFlip(b){const t=b.parentElement.querySelector('.nx-time-pages');if(t&&t.clientWidth)t.scrollTo({left:((Math.round(t.scrollLeft/t.clientWidth)+1)%t.children.length)*t.clientWidth,behavior:'smooth'})}
function nxLargeCheck(input){const id=nxLargeChoice(),key=id==='todo'?'tasks':'shopping';put(key,get(key,[]).map(x=>String(x.id)===input.dataset.item?{...x,done:input.checked}:x));$('#nx-large-body').innerHTML=nxLargeBody(id);nxMoreRefresh()}
let nxLargeClockTimer;
function nxLargeClockStart(){
 clearInterval(nxLargeClockTimer);
 const tick=()=>{const host=$('#nx-large-body');if(!host||nxLargeChoice()!=='worldclock'){clearInterval(nxLargeClockTimer);return}host.querySelectorAll('[data-large-offset]').forEach(el=>{const now=new Date(),diff=nxWorldOffset(el.dataset.largeOffset,now)-nxWorldOffset(get('nxWorldRef','Europe/Paris'),now),abs=Math.abs(diff);el.textContent=(diff>0?'+':diff<0?'−':'')+Math.floor(abs/60)+' h'+(abs%60?' '+String(abs%60).padStart(2,'0'):'')});host.querySelectorAll('[data-large-zone]').forEach(el=>el.textContent=new Intl.DateTimeFormat('fr-FR',{timeZone:el.dataset.largeZone,hour:'2-digit',minute:'2-digit',second:'2-digit'}).format(new Date()))};
 if(nxLargeChoice()==='worldclock'&&$('#nx-large-body')){tick();nxLargeClockTimer=setInterval(tick,1000)}
}
function nxLargeRefresh(){const host=$('#nx-large-body');if(host&&['goals','lifetimes'].includes(nxLargeChoice()))host.innerHTML=nxLargeBody(nxLargeChoice());nxLargeClockStart()}
document.addEventListener('DOMContentLoaded',nxLargeRefresh);

function gen2Home(){
 window.scrollTo({top:0,left:0,behavior:"instant"});
 updateFavoriteNavStar();cleanup();current='home';nav('home');
 setHead('NEXO','');const items=gen2Config(),today=new Date();
 const day=today.toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'});
 app.innerHTML=`<div class="gen2-shell">
 <header class="gen2-hero"><div><span class="gen2-eyebrow">${esc(day)}</span><h2>Bonjour${get('firstName','').trim()?' '+esc(get('firstName','').trim()):''},</h2><p>Ton espace personnel, en un coup d’œil.</p></div>${gen2GreetingPhoto()}</header>
 
 <section class="gen2-section"><div class="gen2-section-heading"><h3>Vue d’ensemble</h3><button onclick="gen2Customize()">✎ Modifier</button></div>
 ${items.length?`<div class="gen2-grid">${items.map(gen2Card).join('')}</div>`:'<div class="gen2-empty">Aucun indicateur sélectionné. Utilise « Modifier » pour en ajouter.</div>'}</section>
 <section class="gen2-section"><div class="gen2-section-heading"><h3>Accès rapides</h3></div>
 <div class="gen2-shortcuts">${gen2Shortcuts().map(id=>{const d=defs.find(x=>x[0]===id);return d?`<button onclick="openTool('${id}')"><span>${nxModuleIcon(d[0],d[1])}</span><small>${esc(d[2])}</small></button>`:''}).join('')}</div></section>
 ${nxLargeHome()}
</div>`;
 nxHomeInit();nxLargeClockStart();
 requestAnimationFrame(()=>{const h=document.querySelector('body>header');if(h)document.body.style.setProperty('--gen264-header-height',Math.ceil(h.getBoundingClientRect().height+12)+'px')});
 requestAnimationFrame(()=>window.scrollTo({top:0,left:0,behavior:"instant"}));
}
function gen2ToggleTools(){const expanded=!get('gen2ToolsExpanded',true);put('gen2ToolsExpanded',expanded);const e=$('#gen2-tools');if(e)e.style.display=expanded?'block':'none'}
function gen2Shortcuts(){const a=get('gen2Shortcuts',gen2DefaultShortcuts.slice());return Array.isArray(a)?a.filter(id=>defs.some(d=>d[0]===id)).slice(0,4):gen2DefaultShortcuts.slice()}
function gen2Customize(){
 const selected=gen2Config(),shortcuts=gen2Shortcuts();
 app.innerHTML=`<div class="gen2-settings"><div class="bar"><button onclick="gen2Home()">← Accueil</button></div>
 <div class="card stack"><h2>Personnaliser la vue d’ensemble</h2><p class="muted">Coche les modules à afficher sur l’accueil. Fais glisser la poignée ⠿ à gauche pour changer leur ordre, puis enregistre tes modifications.</p>
 <details class="gen243-fold" id="gen243-overview" open><summary>Vue d’ensemble <span>Afficher / réduire</span></summary><div id="gen2-config-list">${gen2Widgets.map(w=>`<div class="gen2-setting-row" data-id="${w[0]}"><button type="button" class="world-grip" aria-label="Déplacer ${esc(w[1])}" aria-keyshortcuts="ArrowUp ArrowDown"><span aria-hidden="true">⠿</span></button><label><input type="checkbox" ${selected.includes(w[0])?'checked':''}> <span class="gen2-config-label"><span class="gen2-config-icon" aria-hidden="true">${nxModuleIcon(w[0],w[2])}</span><span class="gen2-config-name">${esc(w[1])}</span></span></label></div>`).join('')}</div>
 </details>
 <div class="gen243-privacy"><label class="gen2-switch"><input id="gen2-saving-private" type="checkbox" ${!gen2VisibleSavings()?'checked':''}> Masquer le montant d’épargne par défaut</label>
 <label class="gen2-switch"><input id="gen2-expenses-private" type="checkbox" ${!gen2VisibleExpenses()?'checked':''}> Masquer le montant des dépenses par défaut</label>
 </div>
 <details class="gen243-fold" id="gen243-shortcuts"><summary>Accès rapides (4 outils) <span>Afficher / réduire</span></summary><div class="gen2-shortcut-fields">${[0,1,2,3].map(i=>`<label>Raccourci ${i+1}<select class="field" id="gen2-shortcut-${i}">${defs.map(d=>`<option value="${d[0]}" ${shortcuts[i]===d[0]?'selected':''}>${esc(d[2])}</option>`).join('')}</select></label>`).join('')}</div></details>
 <button class="nx-accent-action btn primary" onclick="gen2SaveConfig()">Enregistrer les modifications</button><button class="btn" onclick="gen2ResetConfig()">Réinitialiser la vue</button></div></div>`;
 const overviewFold=$('#gen243-overview'),shortcutFold=$('#gen243-shortcuts');
 overviewFold.open=get('gen243OverviewOpen',true)!==false;shortcutFold.open=get('gen243ShortcutsOpen',false)===true;
 overviewFold.addEventListener('toggle',()=>put('gen243OverviewOpen',overviewFold.open));shortcutFold.addEventListener('toggle',()=>put('gen243ShortcutsOpen',shortcutFold.open));
 const list=$('#gen2-config-list');const rows=[...list.children];const ordered=[...selected,...gen2Widgets.map(w=>w[0]).filter(id=>!selected.includes(id))];ordered.forEach(id=>{const row=rows.find(r=>r.dataset.id===id);if(row)list.appendChild(row)});
 nxBindRowDrag(list,gen2ReorderWidget);
 window.scrollTo({top:0,left:0,behavior:'instant'});requestAnimationFrame(()=>window.scrollTo(0,0));
}
function gen2ReorderWidget(row,index){
 const list=row.parentElement,items=[...list.children],from=items.indexOf(row);
 if(from<0||index<0||index>=items.length||from===index)return;
 list.insertBefore(row,index<from?items[index]:items[index].nextElementSibling);
}
function gen2SaveConfig(){
 const rows=[...document.querySelectorAll('#gen2-config-list .gen2-setting-row')],ids=rows.filter(r=>r.querySelector('input').checked).map(r=>r.dataset.id);
 const shortcuts=[0,1,2,3].map(i=>$('#gen2-shortcut-'+i).value);if(new Set(shortcuts).size!==4)return toast('Choisis quatre raccourcis différents');
 put('gen2Widgets',ids);put('gen2Shortcuts',shortcuts);put('gen2SavingsVisible',!$('#gen2-saving-private').checked);put('gen2ExpensesVisible',!$('#gen2-expenses-private').checked);gen2Home();toast('Vue d’ensemble personnalisée')
}
function gen2ResetConfig(){if(!confirm('Réinitialiser la vue d’ensemble ?'))return;put('gen2Widgets',gen2Default);gen2Home()}

function tileMarkup(d,fav){return `<div class="tile" role="button" tabindex="0" onclick="openTool('${d[0]}')" onkeydown="if(event.key==='Enter')openTool('${d[0]}')"><button class="star ${favorites.includes(d[0])?'active':''}" aria-label="Favori" onclick="event.stopPropagation();toggleFav('${d[0]}',${fav})">★</button><span class="emoji">${nxModuleIcon(d[0],d[1])}</span><strong>${d[2]}</strong><small>${d[3]}</small></div>`}
function toggleGroup(id){collapsedGroups=collapsedGroups.includes(id)?collapsedGroups.filter(x=>x!==id):[...collapsedGroups,id];put('collapsedGroups',collapsedGroups);drawTiles(gen2ModuleFavoritesOnly)}
function nexoGroupChevron(dir='down'){return `<svg class="nexo-chevron-svg ${dir==='up'?'is-up':'is-down'}" viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M4.5 7.25 10 12.75l5.5-5.5"/></svg>`}
function nexoExpenseDoubleChevron(){return `<span class="exp-trigger-chevron" aria-hidden="true"><svg class="nexo-double-chevron-svg" viewBox="0 0 20 20" focusable="false"><path d="M4.5 8 10 2.75 15.5 8"/><path d="M4.5 12 10 17.25 15.5 12"/></svg></span>`}
function drawTiles(fav){let q=($('#search')?.value||'').toLocaleLowerCase('fr').trim();let html=orderedGroups().map((g,groupIndex,ordered)=>{let list=toolsForGroup(g).map(id=>defs.find(d=>d[0]===id)).filter(Boolean).filter(d=>(!fav||favorites.includes(d[0]))&&(!q||(d[2]+' '+d[3]+' '+g.title).toLocaleLowerCase('fr').includes(q)));if(!list.length)return '';let closed=!q&&collapsedGroups.includes(g.id);return `<section class="tool-group tone-${g.tone}" data-category-id="${g.id}"><div class="group-heading" role="group"><button type="button" class="group-expand" onclick="toggleGroup('${g.id}')" aria-expanded="${!closed}"><span class="group-icon">${g.icon}</span><span class="group-copy"><strong>${g.title}</strong><small>${g.desc}</small></span><span class="group-count">${list.length}</span><span class="group-chevron">${nexoGroupChevron(closed?'down':'up')}</span></button></div>${closed?'':`<div class="grid group-grid">${list.map(d=>tileMarkup(d,fav)).join('')}</div>`}</section>`}).join('');$('#tiles').innerHTML=html||'<div class="card">Aucun outil trouvé.</div>'}
function toggleFav(id,fav){favorites=favorites.includes(id)?favorites.filter(x=>x!==id):[...favorites,id];put('favorites',favorites);updateFavoriteNavStar();drawTiles(fav)}function openTool(id){if(id==='percent')id='calc';if(!defs.some(d=>d[0]===id))return gen2Modules(false);if(id==='lifetimes'){cleanup();window.scrollTo(0,0);current=id;nav(id);setHead('Mon temps');app.innerHTML='<div class="bar"><button onclick="gen2Modules(false)">← Modules</button></div><div id="tool"></div>';nxLifeRender();return;}if(id==='mindset'){cleanup();window.scrollTo(0,0);current=id;nav(id);setHead('Mindset');app.innerHTML='<div class="bar"><button onclick="gen2Modules(false)">← Modules</button></div><div id="tool"></div>';try{nxMindsetRender()}catch(e){console.error('Mindset render error',e);const h=document.getElementById('tool');if(h)h.innerHTML='<section class="life-panel"><strong>Mindset n’a pas pu se charger.</strong><p>Recharge NEXO puis réessaie.</p></section>';}return;}cleanup();window.scrollTo({top:0,left:0,behavior:'instant'});current=id;nav(id);let d=defs.find(x=>x[0]===id);setHead(d[2]);app.innerHTML=`<div class="bar"${id==='shopping'?' style="display:flex;align-items:center;justify-content:space-between;gap:8px"':''}><button onclick="gen2Modules(false)">← Modules</button>${id==='shopping'?'<button class="btn" onclick="openTool(&quot;loyalty&quot;)" style="white-space:nowrap;font-size:12px;padding:9px 10px;max-width:60%;">Mes cartes fidélités</button>':''}</div><div id="tool"></div>`;({calc,convert,todo,notes,shopping,garage:garageAll,'garage-auto':garageAuto,'garage-moto':garageMoto,travel,moto,chrono,timer,password,'password-manager':pmOpen,colors,expenses,savings,goals,excel,dax,sport,nutrition,vault,recipes,loyalty,parking,fx,healthcard,qrcode:nxQrTool,worldclock:nxWorldClock,'scanner-pdf':nxPdfOpen}[id])();requestAnimationFrame(()=>window.scrollTo(0,0))}function content(s){$('#tool').innerHTML=s;window.scrollTo(0,0);requestAnimationFrame(()=>window.scrollTo(0,0))}function num(v){return Number(String(v).replace(',','.'))||0}function fmt(n){return Number.isFinite(n)?new Intl.NumberFormat('fr-FR',{maximumFractionDigits:8}).format(n):'Erreur'}function money(n){const v=Number(n);if(!Number.isFinite(v))return '—';const parts=Math.abs(v).toFixed(2).split('.');const integer=Math.abs(v)>=10000?parts[0].replace(/\B(?=(\d{3})+(?!\d))/g,'\u00a0'):parts[0];return (v<0?'−':'')+integer+','+parts[1]+' €'}
let expr='';function calc(){expr='';content(`<div class="card"><div class="calc-display" id="display">0</div><div class="calc-grid">${['AC','⌫','%','÷','7','8','9','×','4','5','6','−','1','2','3','+','±','0','.','='].map(k=>`<button class="${'+−×÷%'.includes(k)?'op':k==='='?'eq':''}" onclick="calcPress('${k}')">${k}</button>`).join('')}</div></div>${percentMarkup()}`);updatePct()}
// Addition/soustraction : le pourcentage porte sur le sous-total précédent.
// Multiplication/division : 50 % est converti en 0,5.
function nxCalcEvaluate(expression){
 const s=expression.replace(/×/g,'*').replace(/÷/g,'/').replace(/−/g,'-').replace(/,/g,'.');
 if(!/^[\d+\-*/().%\s]+$/.test(s))throw Error('Expression invalide');
 const evaluate=part=>{if(!/^[\d+\-*/().\s]+$/.test(part))throw Error('Expression invalide');const n=Function('"use strict";return ('+part+')')();if(!Number.isFinite(n))throw Error('Résultat invalide');return n};
 // Procède de gauche à droite pour les pourcentages associés aux additions/soustractions.
 let converted=s;
 for(let i=0;i<30&&converted.includes('%');i++){
  const match=/(\d+(?:\.\d+)?)%/.exec(converted);
  if(!match)throw Error('Pourcentage invalide');
  const pos=match.index,percent=Number(match[1])/100;
  const before=converted.slice(0,pos);
  // Un pourcentage après + ou - suit la convention des calculatrices classiques.
  const plusMinus=/(.*)([+-])\s*$/.exec(before);
  const hasBinaryOp=plusMinus&&/[\d)]/.test(plusMinus[1]);
  if(hasBinaryOp){
   const base=evaluate(plusMinus[1]);
   // Calcul du sous-total en une seule étape : 100 - 50 % = 50.
   const updated=plusMinus[2]==='+'?base*(1+percent):base*(1-percent);
   converted=String(updated)+converted.slice(pos+match[0].length);
  }else converted=before+'('+String(percent)+')'+converted.slice(pos+match[0].length);
 }
 if(converted.includes('%'))throw Error('Trop de pourcentages');
 return evaluate(converted);
}
function calcPress(k){if(k==='AC')expr='';else if(k==='⌫')expr=expr.slice(0,-1);else if(k==='='){try{let v=nxCalcEvaluate(expr);expr=String(Math.round(v*1e10)/1e10)}catch{expr='Erreur'}}else if(k==='±'){expr=expr.startsWith('−')?expr.slice(1):'−'+expr}else{if(expr==='Erreur')expr='';expr+=k}$('#display').textContent=expr||'0'}
const units={Longueur:{m:1,km:1000,cm:.01,mm:.001,mi:1609.344,ft:.3048,in:.0254},Masse:{kg:1,g:.001,lb:.45359237,oz:.028349523125},Volume:{L:1,mL:.001,'m³':1000,'gal (US)':3.785411784},Surface:{'m²':1,'km²':1e6,ha:1e4,'ft²':.09290304},Vitesse:{'km/h':1,'m/s':3.6,mph:1.609344},Température:{'°C':1,'°F':1,K:1}};let category='Longueur';function convert(){content(`<div class="card stack"><label for="cats">Type de mesure</label><select class="field" id="cats" onchange="category=this.value;const value=$('#v').value;convert();$('#v').value=value;conversion()">${Object.keys(units).map(c=>`<option ${c===category?'selected':''}>${c}</option>`).join('')}</select><label>Valeur à convertir</label><input class="field" id="v" inputmode="decimal" value="1" oninput="conversion()"><div class="two"><select class="field" id="from" onchange="conversion()"></select><select class="field" id="to" onchange="conversion()"></select></div><div class="result" id="converted"></div></div>`);let opts=Object.keys(units[category]);for(let id of ['from','to'])$('#'+id).innerHTML=opts.map(o=>`<option>${o}</option>`).join('');$('#to').selectedIndex=1;conversion()}function conversion(){let v=num($('#v').value),a=$('#from').value,b=$('#to').value,r;if(category==='Température'){let c=a==='°C'?v:a==='°F'?(v-32)*5/9:v-273.15;r=b==='°C'?c:b==='°F'?c*9/5+32:c+273.15}else r=v*units[category][a]/units[category][b];$('#converted').textContent=fmt(r)+' '+b}
function todo(){let tasks=get('tasks',[]);content(`<div class="row nx-todo-heading"><h2 class="grow">To-do list</h2>${nxShareBtn("nxShareExtra('todo')")}</div><div class="card"><div class="row"><input id="taskinput" class="field grow" placeholder="Nouvelle tâche" enterkeyhint="done"><button class="nx-accent-action btn primary" onclick="addTask()">Ajouter</button></div></div><div class="card" id="tasklist"></div>`);$('#taskinput').addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();addTask()}});drawTasks()}function drawTasks(){let tasks=get('tasks',[]);$('#tasklist').innerHTML=tasks.map(t=>`<div class="item ${t.done?'done':''}"><input type="checkbox" ${t.done?'checked':''} onchange="toggleTask('${t.id}')"><span class="itemtext">${esc(t.text)}</span><button class="btn danger" onclick="deleteTask('${t.id}')">×</button></div>`).join('')||'<p>Aucune tâche pour le moment.</p>'}function addTask(){let x=$('#taskinput').value.trim();if(!x)return;let a=get('tasks',[]);a.unshift({id:crypto.randomUUID(),text:x,done:false});put('tasks',a);$('#taskinput').value='';drawTasks()}function toggleTask(id){put('tasks',get('tasks',[]).map(t=>t.id===id?{...t,done:!t.done}:t));drawTasks()}function deleteTask(id){put('tasks',get('tasks',[]).filter(t=>t.id!==id));drawTasks()}
function shopping(){content(`<div class="card stack nexo-shopping-panel"><div class="row"><h2 class="nexo-shopping-title grow">Liste de courses</h2>${nxShareBtn("nxShareStart('shopping')", "")}</div><div class="nexo-shopping-progress-top"><span id="shopping-count" aria-live="polite">0 / 0 articles achetés</span><strong id="shopping-percent">0 %</strong></div><div id="shopping-progress" class="nexo-shopping-track" role="progressbar" aria-label="Progression des courses" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><div id="shopping-progress-fill" class="nexo-shopping-fill"></div></div><div class="row nexo-shopping-entry"><input id="shopping-input" class="field grow" placeholder="Ajouter un article…" aria-label="Nouvel article"><button class="nx-accent-action btn primary" onclick="addShopping()" aria-label="Ajouter l’article">+</button></div><button class="btn nexo-shopping-clear" id="shopping-clear" onclick="clearCheckedShopping()">Supprimer les articles cochés</button></div><div class="card nexo-shopping-list" id="shopping-list"></div>`);$('#shopping-input').addEventListener('keydown',e=>{if(e.key==='Enter')addShopping()});drawShopping()}
function drawShopping(){const items=get('shopping',[]),list=$('#shopping-list');if(!list)return;const checked=items.filter(x=>x.done).length,pct=items.length?Math.round(checked/items.length*100):0;$('#shopping-count').textContent=`${checked} / ${items.length} articles achetés`;$('#shopping-percent').textContent=`${pct} %`;$('#shopping-progress-fill').style.width=pct+'%';$('#shopping-progress').setAttribute('aria-valuenow',String(pct));$('#shopping-clear').disabled=checked===0;list.innerHTML=[...items].sort((a,b)=>Number(!!a.done)-Number(!!b.done)).map(x=>`<div class="item nexo-shopping-item ${x.done?'done':''}"><input type="checkbox" ${x.done?'checked':''} aria-label="Cocher ${esc(x.text)}" onchange="toggleShopping('${x.id}')"><span class="itemtext">${esc(x.text)}</span><button class="nexo-shopping-delete" aria-label="Supprimer ${esc(x.text)}" onclick="deleteShopping('${x.id}')">×</button></div>`).join('')||'<p class="nexo-shopping-empty">Aucun article pour le moment.</p>'}
function addShopping(){let el=$('#shopping-input'),value=el?.value.trim();if(!value)return;let items=get('shopping',[]);items.push({id:crypto.randomUUID(),text:value,done:false});put('shopping',items);el.value='';drawShopping();el.focus()}
function toggleShopping(id){put('shopping',get('shopping',[]).map(x=>x.id===id?{...x,done:!x.done}:x));drawShopping()}
function deleteShopping(id){put('shopping',get('shopping',[]).filter(x=>x.id!==id));drawShopping()}
function clearCheckedShopping(){let items=get('shopping',[]),count=items.filter(x=>x.done).length;if(!count){toast('Aucun article coché');return}if(confirm(`Supprimer ${count} article(s) coché(s) ?`)){put('shopping',items.filter(x=>!x.done));drawShopping()}}
function notes(){
 content(`<section class="card stack" id="noteEditor">
 <div class="nx-cat-tabs" role="group" aria-label="Format de la note"><button type="button" aria-pressed="true" onclick="noteMode(false)">Note</button><button type="button" aria-pressed="false" onclick="noteMode(true)">Checklist</button></div>
 <input class="field" id="noteTitle" placeholder="Titre de la note" aria-label="Titre de la note">
 <textarea class="field" id="noteBody" placeholder="Écris ta note…" aria-label="Texte de la note"></textarea>
 <div id="noteItems" hidden><div id="noteLines"></div><button class="btn" type="button" onclick="noteAdd()">＋ Ajouter un élément</button></div>
 <div class="row"><button class="btn" id="noteCancel" hidden onclick="noteReset()">Annuler</button><button id="noteSave" class="nx-accent-action btn primary grow" onclick="saveNote()">Enregistrer la note</button></div></section>
 <div class="card"><input id="notesSearch" type="search" class="field" placeholder="Rechercher dans les notes…" oninput="drawNotes()" aria-label="Rechercher dans les titres et contenus"></div><div id="notelist"></div>`);
 drawNotes();
}
function noteRows(){
 return Array.from($('#noteLines').children,row=>({text:row.querySelector('input[type=text]').value,done:row.querySelector('input[type=checkbox]').checked}));
}
function noteAdd(text='',done=false,after=null,focus=true){
 const row=document.createElement('div');
 row.className='note-line';
 row.innerHTML='<input type="checkbox" aria-label="Cocher cet élément"><input type="text" placeholder="Élément" aria-label="Élément" enterkeyhint="next"><button type="button" aria-label="Retirer cet élément">×</button>';
 const [check,field,remove]=row.children;
 field.value=text;check.checked=done;
 field.oninput=()=>check.setAttribute('aria-label','Cocher '+(field.value||'cet élément'));field.oninput();
 field.onkeydown=e=>{
  if(e.key!=='Enter'||e.isComposing)return;
  e.preventDefault();noteAdd('',false,row);
 };
 field.onpaste=e=>{
  const parts=e.clipboardData?.getData('text/plain').split(/\r?\n/);
  if(!parts||parts.length<2)return;
  e.preventDefault();
  const end=field.value.slice(field.selectionEnd);
  field.value=field.value.slice(0,field.selectionStart)+parts.shift();field.oninput();
  parts[parts.length-1]+=end;
  let last=row;
  for(const part of parts)if(part.trim())last=noteAdd(part,false,last,false);
  last.children[1].focus();
 };
 remove.onclick=()=>{
  const next=row.nextElementSibling||row.previousElementSibling;
  row.remove();if(next)next.children[1].focus();else noteAdd();
 };
 if(after)after.after(row);else $('#noteLines').append(row);
 if(focus)field.focus();
 return row;
}
function noteFormat(list){
 $('#noteBody').hidden=list;$('#noteItems').hidden=!list;
 document.querySelectorAll('#noteEditor .nx-cat-tabs button').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===Number(list))));
 $('#noteSave').textContent=$('#noteEditor').dataset.edit?'Enregistrer les modifications':list?'Enregistrer la checklist':'Enregistrer la note';
}
function noteMode(list){
 if(list===$('#noteBody').hidden)return;
 if(list){
  const previous=new Map();
  for(const r of noteRows()){
   if(!previous.has(r.text))previous.set(r.text,[]);
   previous.get(r.text).push(r.done);
  }
  $('#noteLines').replaceChildren();
  for(const text of $('#noteBody').value.split('\n'))noteAdd(text,previous.get(text)?.shift()||false,null,false);
 }else $('#noteBody').value=noteRows().map(r=>r.text).join('\n');
 noteFormat(list);
}
function noteReset(list=false){
 delete $('#noteEditor').dataset.edit;
 $('#noteCancel').hidden=true;$('#noteTitle').value='';$('#noteBody').value='';
 $('#noteLines').replaceChildren();
 if(list)noteAdd('',false,null,false);
 noteFormat(list);drawNotes();
}
function saveNote(){
 const id=$('#noteEditor').dataset.edit,title=$('#noteTitle').value.trim(),list=$('#noteBody').hidden;
 const rows=list?noteRows().filter(r=>r.text.trim()):[];
 if(list&&!rows.length)return toast('Ajoute au moins un élément');
 const body=list?rows.map(r=>r.text.trim()).join('\n'):$('#noteBody').value.trim();
 if(!title&&!body)return toast('Ajoute un titre ou du texte');
 const a=get('notes',[]),i=a.findIndex(n=>n.id===id);
 if(id&&i<0)return toast('Note introuvable');
 const n=id?{...a[i]}:{id:crypto.randomUUID(),created:new Date().toLocaleDateString('fr-FR')};
 n.title=title||'Sans titre';n.body=body;
 if(list)n.checks=rows.map(r=>r.done);else delete n.checks;
 if(id)a[i]=n;else a.unshift(n);
 if(!put('notes',a))return;
 $('#notesSearch').value='';noteReset(list);toast(list?'Checklist enregistrée':'Note enregistrée');
}
function noteMarkup(n,preview=false){
 if(!Array.isArray(n.checks))return '<div class="note-text">'+esc(n.body)+'</div>';
 const lines=n.body.split('\n'),count=lines.filter((_,i)=>n.checks[i]).length;
 return `<div class="note-read"><small aria-live="polite">${count} / ${lines.length} ✓</small>${lines.map((text,i)=>`<label class="note-line"><input type="checkbox" ${n.checks[i]?'checked':''} ${preview?'disabled':''}><span>${esc(text)}</span></label>`).join('')}</div>`;
}
function bindNoteChecks(host,n){
 const root=host.querySelector('.note-read');if(!root)return;
 const boxes=Array.from(root.querySelectorAll('input'));
 boxes.forEach((box,i)=>box.onchange=()=>{
  const a=get('notes',[]),saved=a.find(x=>x.id===n.id);
  if(!Array.isArray(saved?.checks)||saved.body!==n.body){box.checked=!box.checked;return toast('Rouvre la note pour actualiser la liste')}
  saved.checks[i]=box.checked;
  if(!put('notes',a)){box.checked=!box.checked;return}
  root.querySelector('small').textContent=boxes.filter(b=>b.checked).length+' / '+boxes.length+' ✓';
 });
}
function drawNotes(){
 const q=$('#notesSearch').value.trim().toLocaleLowerCase('fr'),editing=$('#noteEditor').dataset.edit;
 const matches=get('notes',[]).filter(n=>n.id!==editing&&(!q||(n.title+' '+n.body).toLocaleLowerCase('fr').includes(q)));
 const host=$('#notelist');
 host.innerHTML=matches.map(n=>`<article class="card"><div class="row"><strong class="grow">${esc(n.title)}</strong>${nxShareBtn('')}<button class="btn">Modifier</button><button class="btn danger" aria-label="Supprimer la note">×</button></div><p class="small">${esc(nexoDisplayDate(n.created))}</p>${noteMarkup(n)}</article>`).join('')||(editing?'':q?'<p>Aucune note trouvée.</p>':'<p>Pas encore de notes.</p>');
 matches.forEach((n,i)=>{
  const card=host.children[i],[share,edit,remove]=card.querySelectorAll('button');
  share.onclick=()=>nxShareExtra('note',n.id);edit.onclick=()=>editNote(n.id);remove.onclick=()=>deleteNote(n.id);
  bindNoteChecks(card,n);
 });
}
function editNote(id){
 const n=get('notes',[]).find(x=>x.id===id);if(!n)return;
 if(($('#noteEditor').dataset.edit||$('#noteTitle').value||$('#noteBody').value||noteRows().some(r=>r.text))&&!confirm('Abandonner la saisie en cours ?'))return;
 $('#noteEditor').dataset.edit=id;$('#noteCancel').hidden=false;
 $('#noteTitle').value=n.title;$('#noteBody').value=n.body;$('#noteLines').replaceChildren();
 if(Array.isArray(n.checks))n.body.split('\n').forEach((text,i)=>noteAdd(text,!!n.checks[i],null,false));
 noteFormat(Array.isArray(n.checks));drawNotes();window.scrollTo({top:0,behavior:'smooth'});
}
function deleteNote(id){
 if(confirm('Supprimer cette note ?')&&put('notes',get('notes',[]).filter(n=>n.id!==id)))drawNotes();
}
function percentMarkup(){return `<div class="pct-block"><h3>Quel pourcentage représente X de Y ?</h3><div class="two"><div><label>X</label><input class="field" id="pctX1" type="number" inputmode="decimal" placeholder="25" oninput="updatePct()"></div><div><label>Y</label><input class="field" id="pctY1" type="number" inputmode="decimal" placeholder="200" oninput="updatePct()"></div></div><div class="pct-answer" id="pctResult1"></div></div><div class="pct-block"><h3>Combien vaut X % de Y ?</h3><div class="two"><div><label>X (%)</label><input class="field" id="pctX2" type="number" inputmode="decimal" placeholder="20" oninput="updatePct()"></div><div><label>Y</label><input class="field" id="pctY2" type="number" inputmode="decimal" placeholder="150" oninput="updatePct()"></div></div><div class="pct-answer" id="pctResult2"></div></div><div class="pct-block"><h3>Quelle évolution en % de X à Y ?</h3><div class="two"><div><label>Valeur initiale X</label><input class="field" id="pctX3" type="number" inputmode="decimal" placeholder="80" oninput="updatePct()"></div><div><label>Valeur finale Y</label><input class="field" id="pctY3" type="number" inputmode="decimal" placeholder="100" oninput="updatePct()"></div></div><div class="pct-answer" id="pctResult3"></div></div>`}
function updatePct(){const ready=(x,y)=>$(x).value.trim()!==''&&$(y).value.trim()!=='';const a=Number($('#pctX1').value),b=Number($('#pctY1').value),c=Number($('#pctX2').value),d=Number($('#pctY2').value),e=Number($('#pctX3').value),f=Number($('#pctY3').value);$('#pctResult1').textContent=!ready('#pctX1','#pctY1')?'25 représente 12,5 % de 200':b===0?'Division par zéro impossible':`${fmt(a)} représente ${fmt(a/b*100)} % de ${fmt(b)}`;$('#pctResult2').textContent=!ready('#pctX2','#pctY2')?'20 % de 150 = 30':`${fmt(c)} % de ${fmt(d)} = ${fmt(c*d/100)}`;let diff=e===0?'Évolution en % non définie si X = 0':`${fmt((f-e)/Math.abs(e)*100)} % (${f>=e?'hausse':'baisse'} de ${fmt(Math.abs(f-e))})`;$('#pctResult3').textContent=!ready('#pctX3','#pctY3')?'25 % (hausse de 20)':diff;for(let i=1;i<=3;i++){$('#pctResult'+i).classList.toggle('pct-example',!ready('#pctX'+i,'#pctY'+i));}}
function msfmt(ms){let t=Math.max(0,Math.floor(ms/1000)),h=Math.floor(t/3600),m=Math.floor(t%3600/60),s=t%60;return [h,m,s].map(v=>String(v).padStart(2,'0')).join(':')}let nxTimerSeconds=300;
function nxClockActions(isTimer,compact){
 const prefix=isTimer?'timer':'chrono',name=isTimer?'Timer':'Chrono';
 return `<div class="nx-clock-actions"><button type="button" class="nx-over-action" id="${prefix}Btn" onclick="toggle${name}()">Démarrer</button><button type="button" class="nx-clock-stop" aria-label="Arrêter et réinitialiser" id="${prefix}Stop" onclick="reset${name}()">${compact?'■':'Réinitialiser'}</button></div>`;
}
function nxClockControls(isTimer,compact){
 const display=`<span class="${compact?'nx-clock-read':'big'}" id="${isTimer?'countdown':'chrono'}">00:00:00</span>`;
 const minutes=`<input type="number" aria-label="Minutes" class="field" id="mins" inputmode="numeric" min="0" step="1" value="${nxTimerSeconds%60===0?nxTimerSeconds/60:compact?Number((nxTimerSeconds/60).toFixed(2)):Math.floor(nxTimerSeconds/60)}" oninput="nxDurationInput()">`;
 const fields=!isTimer?'':compact?`<label class="nx-minute-field">${minutes} min</label>`:`<div class="two"><div><label for="mins">Minutes</label>${minutes}</div><div><label for="secs">Secondes</label><input class="field" id="secs" type="number" min="0" max="59" inputmode="numeric" value="${nxTimerSeconds%60}" oninput="nxDurationInput()"></div></div>`;
 return `<div class="nx-clock-panel ${compact?'nx-compact':''}">${fields}${display}${nxClockActions(isTimer,compact)}</div>`;
}
function chrono(){
 content('<div class="card"><h2>Chronomètre</h2>'+nxClockControls(false,false)+'</div>');nxClockPaint();
}
function timer(){
 content('<div class="card"><h2>Minuteur</h2>'+nxClockControls(true,false)+'<p class="muted">Laisse l’application ouverte pour recevoir l’alerte de fin.</p></div>');nxClockPaint();
}
function nxDurationInput(){
 if(timerRunning)return;
 const m=Number($('#mins').value),s=Number($('#secs')?.value||0);
 nxTimerSeconds=Number.isInteger(m)&&m>=0&&Number.isInteger(s)&&s>=0&&s<60&&Number.isSafeInteger((60*m+s)*1000)?60*m+s:0;
 timerRemaining=0;nxClockPaint();
}
function nxClockPaint(){
 const now=Date.now(),elapsed=chronoElapsed+(chronoRunning?now-chronoStart:0);
 if(timerRunning)timerRemaining=Math.max(0,timerEnd-now);
 const finished=timerRunning&&timerRemaining===0;
 if(finished)timerRunning=false;
 const compact=current==='home';
 function show(id,text){const node=$('#'+id);if(node&&node.textContent!==text)node.textContent=text}
 if($('#chrono')){
  show('chrono',msfmt(elapsed));
  show('chronoBtn',chronoRunning?'Pause':chronoElapsed?'Reprendre':'Démarrer');
  $('#chronoStop').hidden=compact&&!chronoRunning&&!chronoElapsed;
 }
 if($('#countdown')){
  const active=timerRunning||timerRemaining>0;
  const field=$('.nx-minute-field');
  if(field)field.hidden=active;
  $('#countdown').hidden=compact&&!active;
  $('#timerStop').hidden=compact&&!active;
  for(const id of ['#mins','#secs'])if($(id))$(id).disabled=timerRunning;
  show('countdown',msfmt(active?Math.ceil(timerRemaining/1000)*1000:nxTimerSeconds*1000));
  show('timerBtn',timerRunning?'Pause':timerRemaining?'Reprendre':'Démarrer');
 }
 if(chronoRunning||timerRunning){if(clock===null)clock=setInterval(nxClockPaint,250)}
 else if(clock!==null){clearInterval(clock);clock=null}
 if(finished){
  toast('Minuteur terminé !');
  navigator.vibrate?.([200,100,200]);
  alert('⏰ Minuteur terminé !');
 }
}
function toggleChrono(){
 if(chronoRunning)chronoElapsed+=Date.now()-chronoStart;else chronoStart=Date.now();
 chronoRunning=!chronoRunning;nxClockPaint();
}
function resetChrono(){chronoRunning=false;chronoElapsed=0;nxClockPaint()}
function toggleTimer(){
 if(timerRunning){
  timerRemaining=Math.max(0,timerEnd-Date.now());timerRunning=false;
 }else{
  if(!timerRemaining){
   if(current==='home'&&nxTimerSeconds%60===0)nxDurationInput();
   if(!nxTimerSeconds)return toast('Choisis une durée valide');
   timerRemaining=nxTimerSeconds*1000;
  }
  timerEnd=Date.now()+timerRemaining;timerRunning=true;
 }
 nxClockPaint();
}
function resetTimer(){timerRemaining=0;timerRunning=false;timerEnd=0;nxClockPaint()}
function password(){content(`<div class="card stack"><label>Longueur : <strong id="pwlen">20</strong> caractères</label><input id="len" type="range" min="8" max="64" value="20" oninput="$('#pwlen').textContent=this.value;generatePassword()"><label><input id="symbols" type="checkbox" checked onchange="generatePassword()"> Inclure des symboles</label><label><input id="digits" type="checkbox" checked onchange="generatePassword()"> Inclure des chiffres</label><button class="btn primary" onclick="generatePassword()">Générer</button><textarea class="field" id="pwout" readonly style="min-height:90px"></textarea><label>Force estimée : <strong id="strengthLabel"></strong></label><div class="strength-track"><div class="strength-fill" id="strengthFill"></div></div><p class="exp-muted" id="strengthInfo"></p><button class="btn" onclick="copyText($('#pwout').value)">Copier le mot de passe</button><p class="muted">Génération locale cryptographiquement aléatoire. La jauge est une estimation, pas une garantie de sécurité.</p></div>`);generatePassword()}
function generatePassword(){let chars='abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ'+($('#digits').checked?'23456789':'')+($('#symbols').checked?'!@#$%&*?_-+=':'');let arr=new Uint32Array(Number($('#len').value)),max=Math.floor(4294967296/chars.length)*chars.length,s='';while(s.length<arr.length){crypto.getRandomValues(arr);for(let x of arr){if(x<max)s+=chars[x%chars.length];if(s.length===arr.length)break}}$('#pwout').value=s;updatePasswordStrength(s,chars.length)}
function updatePasswordStrength(s,alphabet){const bits=s.length*Math.log2(alphabet),tier=bits<50?0:bits<75?1:bits<110?2:3;const labels=['Faible','Moyenne','Forte','Très forte'],colors=['#e74c3c','#f59e0b','#3b82f6','#16a34a'];$('#strengthLabel').textContent=labels[tier];$('#strengthLabel').style.color=colors[tier];$('#strengthFill').style.width=[25,50,75,100][tier]+'%';$('#strengthFill').style.background=colors[tier];$('#strengthInfo').textContent=`Environ ${Math.round(bits)} bits d’entropie théorique pour un mot de passe généré aléatoirement.`}
async function copyText(s){try{await navigator.clipboard.writeText(s);toast('Copié !')}catch{toast('Copie indisponible')}}
function colors(){content(`<div class="card stack"><label>Choisis une couleur</label><input id="picker" type="color" class="field" value="#2584f9" oninput="showColor()"><div class="swatch" id="swatch"></div><label>HEX</label><div class="row"><input class="field grow" id="hex" value="#2584F9" oninput="hexColor()"><button class="btn" onclick="copyText($('#hex').value)">Copier</button></div><label>RGB</label><div class="row"><input class="field grow" id="rgb" readonly><button class="btn" onclick="copyText($('#rgb').value)">Copier</button></div></div>`);showColor()}function showColor(){let h=$('#picker').value.toUpperCase();$('#hex').value=h;$('#swatch').style.background=h;$('#rgb').value='rgb('+[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)).join(', ')+')'}function hexColor(){let h=$('#hex').value;if(/^#[0-9a-fA-F]{6}$/.test(h)){$('#picker').value=h;showColor()}}
const defaultExpenseCategories=['Courses','Transport','Loisirs','Maison','Autre','Autres'];
function expenseCategories(){const removed=get('removedExpenseCategories',[]);return [...new Set([...defaultExpenseCategories.filter(c=>c==='Autres'||!removed.includes(c)),...get('expenseCategories',[]),...get('expenses',[]).map(x=>x.category).filter(Boolean)])].sort((a,b)=>a.localeCompare(b,'fr',{sensitivity:'base'}))}

const SAVE_TYPES=['Actions / PEA','Compte-titres','Assurance-vie','Livret A','LDDS','PEE','PER','Autre'];
let saveYear=new Date().getFullYear(),saveMonth=new Date().getMonth(),saveFilter='all',saveMode='monthly';
function saveAccounts(){return get('savingsAccounts',[])}
function saveMovements(){return get('savingsMovements',[])}
function saveAccountBalance(id,cutoff='9999-12-31'){const a=saveAccounts().find(x=>x.id===id);if(!a)return 0;const init=(!a.date||a.date<=cutoff)?Number(a.initial)||0:0;const movements=saveMovements().filter(x=>x.accountId===id&&x.date<=cutoff);return init+movements.reduce((v,x)=>v+(Number(x.amount)||0),0)}
function saveAllBalance(cutoff){return saveAccounts().reduce((v,a)=>v+saveAccountBalance(a.id,cutoff),0)}
function saveAddAccount(){const name=$('#saveAccountName').value.trim(),type=$('#saveAccountType').value,initial=Number($('#saveAccountInitial').value||0),date=$('#saveAccountDate').value;if(!name||!date||!Number.isFinite(initial)||initial<0)return toast('Vérifie les champs du support');put('savingsAccounts',[...saveAccounts(),{id:crypto.randomUUID(),name,type,initial,date}]);savings();toast('Support créé')}
function saveAddMovement(){const accountId=$('#saveMoveAccount').value,amount=Number($('#saveMoveAmount').value),date=$('#saveMoveDate').value,kind=$('#saveMoveKind').value;if(!accountId||!date||!Number.isFinite(amount)||amount<=0)return toast('Vérifie les champs');if(kind==='withdraw'&&saveAccountBalance(accountId,date)<amount)return toast('Solde insuffisant');const value=kind==='withdraw'?-amount:amount;put('savingsMovements',[...saveMovements(),{id:crypto.randomUUID(),accountId,amount:value,date,kind,note:$('#saveMoveNote').value.trim()}]);savings();toast('Opération enregistrée')}
function saveEditInitial(id){saveEditDialog(id,true)}
function saveDeleteInitial(id){const a=saveAccounts().find(x=>x.id===id);if(!a)return;if(!confirm('Supprimer le versement initial de « '+a.name+' » ? Le support et ses autres opérations seront conservés.'))return;put('savingsAccounts',saveAccounts().map(x=>x.id===id?{...x,initial:0}:x));savings(true);toast('Versement initial supprimé')}
function saveDeleteMovement(id){if(!confirm('Supprimer cette opération ?'))return;put('savingsMovements',saveMovements().filter(x=>x.id!==id));savings()}
function saveTransfer(){const from=$('#saveTransferFrom').value,to=$('#saveTransferTo').value,amount=Number($('#saveTransferAmount').value),date=$('#saveTransferDate').value;if(!from||!to||from===to||!date||!Number.isFinite(amount)||amount<=0)return toast('Transfert invalide');if(saveAccountBalance(from,date)<amount)return toast('Solde insuffisant');const id=crypto.randomUUID();put('savingsMovements',[...saveMovements(),{id:id+'a',accountId:from,amount:-amount,date,kind:'transfer',group:id,note:'Transfert sortant'},{id:id+'b',accountId:to,amount,date,kind:'transfer',group:id,note:'Transfert entrant'}]);savings();toast('Transfert effectué')}
function saveValuation(){const id=$('#saveValueAccount').value,value=Number($('#saveValueAmount').value),date=$('#saveValueDate').value;if(!id||!date||!Number.isFinite(value)||value<0)return toast('Valorisation invalide');const diff=Math.round((value-saveAccountBalance(id,date))*100)/100;if(!diff)return toast('Valeur déjà à jour');put('savingsMovements',[...saveMovements(),{id:crypto.randomUUID(),accountId:id,amount:diff,date,kind:'valuation',note:'Valorisation manuelle'}]);savings();toast('Valorisation enregistrée')}
function saveEditMovement(id){saveEditDialog(id,false)}
function saveEditDialog(id,initial){
 const original=(initial?saveAccounts():saveMovements()).find(x=>x.id===id);if(!original)return;
 const accounts=saveAccounts(),transfer=!initial&&original.kind==='transfer',pair=transfer?saveMovements().filter(m=>m.group===original.group&&m.kind==='transfer'):[];
 if(transfer&&(pair.length!==2||!pair.some(m=>m.amount<0)||!pair.some(m=>m.amount>0)))return toast('Transfert incomplet : modification impossible');
 const from=transfer?pair.find(m=>m.amount<0):null,to=transfer?pair.find(m=>m.amount>0):null;
 const opts=selected=>accounts.map(a=>`<option value="${esc(a.id)}" ${a.id===selected?'selected':''}>${esc(a.name)}</option>`).join('');
 const kind=initial?'initial':original.kind;
 document.getElementById('nexo-save-edit')?.remove();const overlay=document.createElement('div');overlay.id='nexo-save-edit';overlay.className='nexo-expense-edit-backdrop';
 overlay.innerHTML=`<form class="nexo-expense-edit-panel" role="dialog" aria-modal="true" aria-labelledby="save-edit-title"><div class="nexo-expense-edit-head"><h2 id="save-edit-title">Modifier ${initial?'le solde initial':'l’opération'}</h2><button type="button" class="nexo-expense-edit-close" aria-label="Fermer">×</button></div><label>Type d’opération</label><div class="field">${({initial:'Solde initial',deposit:'Versement',withdraw:'Retrait',transfer:'Transfert',valuation:'Valorisation'})[kind]||'Opération'}</div>${initial?'':transfer?`<label for="save-edit-account">Depuis</label><select class="field" id="save-edit-account">${opts(from.accountId)}</select><label for="save-edit-to">Vers</label><select class="field" id="save-edit-to">${opts(to.accountId)}</select>`:`<label for="save-edit-account">Support</label><select class="field" id="save-edit-account">${opts(original.accountId)}</select>`}<label for="save-edit-amount">${kind==='valuation'?'Variation de valeur (€)':'Montant (€)'}</label><input class="field" id="save-edit-amount" inputmode="decimal" value="${esc(String(initial?Number(original.initial)||0:kind==='valuation'?original.amount:Math.abs(original.amount)))}" required><label for="save-edit-date">Date</label><input class="field" id="save-edit-date" type="date" value="${esc(original.date||expenseToday())}" required>${initial||transfer?'':`<label for="save-edit-note">Note (facultatif)</label><input class="field" id="save-edit-note" value="${esc(original.note||'')}">`}<div class="nexo-expense-edit-actions"><button type="button" class="btn nexo-expense-edit-cancel">Annuler</button><button type="submit" class="nx-accent-action btn primary">Enregistrer</button></div></form>`;
 const close=()=>overlay.remove();overlay.querySelector('.nexo-expense-edit-close').onclick=close;overlay.querySelector('.nexo-expense-edit-cancel').onclick=close;overlay.onclick=e=>{if(e.target===overlay)close()};
 overlay.querySelector('form').onsubmit=e=>{e.preventDefault();const raw=overlay.querySelector('#save-edit-amount').value.trim().replace(',','.');const amount=Math.round(Number(raw)*100)/100,date=overlay.querySelector('#save-edit-date').value;const account=overlay.querySelector('#save-edit-account')?.value,target=overlay.querySelector('#save-edit-to')?.value,note=overlay.querySelector('#save-edit-note')?.value.trim();if(!raw||!Number.isFinite(amount)||(initial?amount<0:kind==='valuation'?amount===0:amount<=0))return toast('Montant invalide');if(!date||!/^\d{4}-\d{2}-\d{2}$/.test(date))return toast('Date invalide');if(!initial&&!accounts.some(a=>a.id===account))return toast('Support invalide');if(transfer&&(account===target||!accounts.some(a=>a.id===target)))return toast('Transfert invalide');let ok;if(initial)ok=put('savingsAccounts',saveAccounts().map(a=>a.id===id?{...a,initial:amount,date}:a));else if(transfer)ok=put('savingsMovements',saveMovements().map(m=>m.id===from.id?{...m,accountId:account,amount:-amount,date}:m.id===to.id?{...m,accountId:target,amount,date}:m));else ok=put('savingsMovements',saveMovements().map(m=>m.id===id?{...m,accountId:account,amount:kind==='withdraw'?-amount:amount,date,note}:m));if(!ok)return;close();savings(true);toast('Opération modifiée')};document.body.appendChild(overlay);
}
function saveSetYear(v){saveYear=Number(v);savings(true)}
function saveSetMonth(v){saveMonth=Number(v);savings(true)}
function saveSetMode(v){saveMode=v;savings(true)}
function saveSetFilter(v){saveFilter=v;savings(true)}
function savings(preservePosition=false){
const savingsScrollY=preservePosition?window.scrollY:0;
const savingsRender=preservePosition?(html)=>{document.querySelector('#tool').innerHTML=html;window.scrollTo({top:savingsScrollY,left:0,behavior:'instant'});}:content;
const accounts=saveAccounts(),moves=saveMovements(),today=expenseToday(),months=expenseMonthNames;
const years=[...new Set([new Date().getFullYear(),saveYear,...moves.map(m=>Number(m.date.slice(0,4))),...accounts.map(a=>Number(a.date.slice(0,4))||new Date().getFullYear())])].sort((a,b)=>b-a);
const inScope=m=>saveFilter==='all'||m.accountId===saveFilter;
const monthly=Array.from({length:12},(_,i)=>{const period=String(saveYear)+'-'+String(i+1).padStart(2,'0');const mm=moves.filter(m=>m.date.startsWith(period)&&inScope(m)&&m.kind!=='transfer'&&m.kind!=='valuation');return {in:mm.filter(m=>m.amount>0).reduce((v,m)=>v+m.amount,0),out:-mm.filter(m=>m.amount<0).reduce((v,m)=>v+m.amount,0)}});
const allYear=years.slice().sort((a,b)=>a-b);
const capitalMonths=Array.from({length:12},(_,i)=>{const cutoff=`${saveYear}-${String(i+1).padStart(2,'0')}-31`;return saveFilter==='all'?saveAllBalance(cutoff):saveAccountBalance(saveFilter,cutoff)});
const capital=saveMode==='monthly'?capitalMonths:allYear.map(y=>{const cutoff=`${y}-12-31`;return saveFilter==='all'?saveAllBalance(cutoff):saveAccountBalance(saveFilter,cutoff)});
const chart=saveMode==='monthly'?monthly.map(m=>m.in-m.out):allYear.map(y=>{const mm=moves.filter(m=>m.date.startsWith(String(y))&&inScope(m)&&!['transfer','valuation'].includes(m.kind));return mm.reduce((v,m)=>v+m.amount,0)});
const max=Math.max(1,...chart.map(Math.abs));
// Historique synchronisé avec l'année et le support sélectionnés, sans suppression des données.
const historyMovements=moves.filter(inScope).map(m=>({...m,historyType:'movement'}));
const historyInitial=accounts.filter(a=>saveFilter==='all'||a.id===saveFilter).map(a=>({id:a.id,accountId:a.id,amount:Number(a.initial)||0,date:a.date||'',kind:'initial',note:'Solde initial du support',historyType:'initial'}));
const historyAll=[...historyMovements,...historyInitial];
const visible=historyAll.filter(m=>String(m.date||'').slice(0,4)===String(saveYear)).sort((a,b)=>String(b.date||'').localeCompare(String(a.date||''))||(a.historyType==='initial'?1:-1));
const chosen=monthly[saveMonth],sum=saveFilter==='all'?saveAllBalance(today):saveAccountBalance(saveFilter,today);
const options=accounts.map(a=>`<option value="${a.id}">${esc(a.name)}</option>`).join('');
const yearsOptions=years.map(y=>`<option value="${y}" ${saveYear===y?'selected':''}>${y}</option>`).join('');
const bars=chart.map((v,i)=>`<div class="save-bar-cell"><div class="save-bar-track"><button type="button" style="height:${Math.max(v?3:0,Math.round(Math.abs(v)/max*100))}%;background:${v<0?'#df6161':'#287de9'}" onclick="${saveMode==='monthly'?`saveSetMonth(${i})`:`saveSetYear(${allYear[i]})`}" aria-label="${saveMode==='monthly'?months[i]:allYear[i]} ${money(v)}"></button></div><span>${saveMode==='monthly'?months[i]:allYear[i]}</span></div>`).join('');
const maxCapital=Math.max(1,...capital),capitalBars=capital.map((v,i)=>`<div class="save-bar-cell"><div class="save-bar-track"><button type="button" style="height:${Math.max(v?3:0,Math.round(v/maxCapital*100))}%;background:#1ba88f" onclick="${saveMode==='monthly'?`saveSetMonth(${i})`:`saveSetYear(${allYear[i]})`}" aria-label="${saveMode==='monthly'?months[i]:allYear[i]} ${money(v)}"></button></div><span>${saveMode==='monthly'?months[i]:allYear[i]}</span></div>`).join('');
savingsRender(`<div class="save-ui"><section class="card stack"><h2>Répartition par support</h2><div class="muted">Total épargne : ${money(saveAllBalance(today))}</div>${accounts.map((a,i)=>({a,i,balance:saveAccountBalance(a.id,today)})).sort((x,y)=>y.balance-x.balance).map(({a,i,balance})=>{const total=saveAllBalance(today),pct=total>0?Math.max(0,balance/total*100):0,color=['#287de9','#1ba88f','#9868e8','#e6a23c','#e06a88','#27a6cc','#7d8ba2','#c17a4d'][i%8];return `<div class="save-allocation-item"><div class="save-allocation-heading"><span><span class="save-allocation-dot" style="background:${color}"></span><strong>${esc(a.name)}</strong><small class="muted">${esc(a.type)}</small></span><span class="save-allocation-amount">${money(balance)} <strong>${pct.toLocaleString('fr-FR',{maximumFractionDigits:1})} %</strong></span></div><div class="save-allocation-track" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.min(100,pct)}" aria-label="Part de ${esc(a.name)}"><div style="width:${Math.min(100,pct)}%;background:${color}"></div></div></div>`}).join('')||'<p class="muted">Crée ton premier support pour commencer.</p>'}</section>
<section class="card stack"><div class="row" style="align-items:center;gap:10px"><svg viewBox="0 0 24 24" width="35" height="35" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="12" cy="12" r="4"/><path d="M12 8v8M8 12h8M5 18h3"/></svg><h2>Épargne</h2></div><div class="muted">Épargne totale</div><div class="exp-summary">${money(sum)}</div><div class="exp-dash-controls"><select class="field" aria-label="Année" onchange="saveSetYear(this.value)">${yearsOptions}</select><select class="field" aria-label="Support" onchange="saveSetFilter(this.value)"><option value="all">Tous les supports</option>${accounts.map(a=>`<option value="${a.id}" ${saveFilter===a.id?'selected':''}>${esc(a.name)}</option>`).join('')}</select></div><div class="exp-dash-tabs"><button class="${saveMode==='monthly'?'active':''}" onclick="saveSetMode('monthly')">Mensuel</button><button class="${saveMode==='yearly'?'active':''}" onclick="saveSetMode('yearly')">Annuel</button></div><h3>Épargne par ${saveMode==='monthly'?'mois':'année'}</h3><div class="save-bars">${bars}</div><div class="muted">Net ${saveMode==='monthly'?months[saveMonth]+' '+saveYear:saveYear} : ${money(saveMode==='monthly'?chosen.in-chosen.out:chart[allYear.indexOf(saveYear)]||0)}</div>${saveMode==='monthly'?`<div class="muted">Versements ${money(chosen.in)} · Retraits ${money(chosen.out)}</div>`:''}<h3>Évolution par ${saveMode==='monthly'?'mois':'année'}</h3><div class="save-bars">${capitalBars}</div><div class="muted">Capital fin ${saveMode==='monthly'?months[saveMonth]+' '+saveYear:saveYear} : ${money(saveMode==='monthly'?capitalMonths[saveMonth]:(saveFilter==='all'?saveAllBalance(`${saveYear}-12-31`):saveAccountBalance(saveFilter,`${saveYear}-12-31`)))}</div></section>
<details class="card nexo-fold"><summary>＋ Créer un support</summary><div class="stack save-create-form"><label>Nom du support</label><input class="field" id="saveAccountName" placeholder="Ex. PEA"><label>Type de support</label><select class="field" id="saveAccountType">${SAVE_TYPES.map(t=>`<option>${esc(t)}</option>`).join('')}</select><label>Solde initial (€)</label><input class="field" type="number" id="saveAccountInitial" min="0" step="0.01" value="0"><label>Date du solde initial</label><input class="field save-date-field" type="date" id="saveAccountDate" value="${today}"><button class="nx-accent-action btn primary" onclick="saveAddAccount()">Créer le support</button></div></details>
${accounts.length?`<details class="card nexo-fold"><summary>＋ Versement / retrait</summary><div class="stack"><label>Support</label><select class="field" id="saveMoveAccount">${options}</select><label>Opération</label><select class="field" id="saveMoveKind"><option value="deposit">Versement</option><option value="withdraw">Retrait</option></select><label>Montant (€)</label><input class="field" id="saveMoveAmount" type="number" min="0.01" step="0.01"><label>Date</label><input class="field save-date-field" id="saveMoveDate" type="date" value="${today}"><label>Note (facultatif)</label><input class="field" id="saveMoveNote"><button class="nx-accent-action btn primary" onclick="saveAddMovement()">Enregistrer</button></div></details>
<details class="card nexo-fold"><summary>↔ Transfert entre supports</summary><div class="stack"><label>Depuis</label><select class="field" id="saveTransferFrom">${options}</select><label>Vers</label><select class="field" id="saveTransferTo">${options}</select><label>Montant (€)</label><input class="field" id="saveTransferAmount" type="number" min="0.01" step="0.01"><label>Date</label><input class="field save-date-field" id="saveTransferDate" type="date" value="${today}"><button class="btn primary" onclick="saveTransfer()">Transférer</button></div></details>
<details class="card nexo-fold"><summary>◷ Actualiser la valeur</summary><div class="stack"><label>Support</label><select class="field" id="saveValueAccount">${options}</select><label>Nouvelle valeur (€)</label><input class="field" id="saveValueAmount" type="number" min="0" step="0.01"><label>Date</label><input class="field save-date-field" id="saveValueDate" type="date" value="${today}"><button class="btn primary" onclick="saveValuation()">Actualiser</button></div></details>`:''}
<details class="card nexo-fold" ${get('saveHistoryOpen',false)?'open':''} ontoggle="put('saveHistoryOpen',this.open)"><summary>Historique de l'épargne (${visible.length})</summary><div class="stack"><p class="muted">Année ${saveYear} · ${saveFilter==='all'?'Tous les supports':esc(accounts.find(a=>a.id===saveFilter)?.name||'Support sélectionné')}</p>${visible.map(m=>{const a=accounts.find(x=>x.id===m.accountId),isInitial=m.historyType==='initial';return `<div class="exp-dash-op"><div class="grow"><strong>${esc(a?.name||'Support')} · ${esc(isInitial?'Solde initial':m.kind==='deposit'?'Versement':m.kind==='withdraw'?'Retrait':m.kind==='transfer'?'Transfert':'Valorisation')}</strong><small>${esc(nexoDisplayDate(m.date)||'Date non renseignée')} ${esc(m.note||'')}</small></div><strong>${money(m.amount)}</strong>${isInitial?`<button class="btn" aria-label="Modifier le versement initial" onclick="saveEditInitial('${m.id}')">✎</button><button class="btn danger" aria-label="Supprimer le versement initial" onclick="saveDeleteInitial('${m.id}')">×</button>`:`<button class="btn" onclick="saveEditMovement('${m.id}')">✎</button><button class="btn danger" onclick="saveDeleteMovement('${m.id}')">×</button>`}</div>`}).join('')||'<p class="muted">Aucune opération enregistrée.</p>'}</div></details></div>`);
}
function expenses(){const now=new Date();expenseViewMonth=now.getMonth();expenseViewYear=expenseViewAnnualYear=now.getFullYear();expenseBudgetMonth=expenseViewMonth;content(`<div id="expenseDashboard"></div><details class="card nexo-fold" id="expenseFold"><summary>↗ Dépenses</summary><div class="stack"><div class="card stack"><h2>Ajouter une dépense</h2><div class="two"><div><label>Montant (€)</label><input id="amount" class="field" type="number" min="0" step="0.01" inputmode="decimal" placeholder="12,50"></div><div><label>Catégorie</label><select id="expCategory" class="field"></select></div></div><label>Description</label><input id="expDesc" class="field" placeholder="Ex. café"><label>Date de la dépense</label><input id="expDate" type="date" class="field nexo-expense-date"><button class="nx-accent-action btn primary" onclick="addExpense()">Ajouter la dépense</button></div><details class="card exp-category-details" id="expenseCategoryDetails" ontoggle="saveExpenseCategoryPanel(this.open)"><summary>Catégories <span class="exp-category-hint" style="font-size:12px;font-weight:500;color:#8190a2;margin-left:auto">Gérer</span></summary><div class="exp-category-body stack"><div class="row"><input id="newExpCategory" class="field grow" maxlength="45" placeholder="Nouvelle catégorie"><button class="nx-accent-action btn" onclick="addExpenseCategory()">+ Ajouter</button></div><div id="categoryManager" class="category-manager"></div><p class="exp-muted">La suppression d’une catégorie utilisée transfère ses dépenses vers « Autres » après confirmation.</p></div></details><div class="card stack"><h2>Mes dépenses</h2><div class="two"><div><label>Total affiché</label><div class="result" id="total"></div></div><div><label>Total général</label><div class="result" id="allTotal"></div></div></div><div id="categoryShare" class="category-share" aria-live="polite"></div><div class="exp-actions"><button class="btn" onclick="exportExpensesExcel()">⬇ Exporter</button><button class="btn danger" onclick="clearExpenses()">Supprimer</button></div><p class="exp-muted">L’export et la suppression concernent uniquement les dépenses affichées selon les filtres Mois, Année et Catégorie.</p></div></div></details>`);$('#expenseCategoryDetails').open=get('expenseCategoryPanelOpen',false);refreshExpenseCategories();$('#expDate').value=expenseToday();drawExpenses()}
function saveExpenseCategoryPanel(open){put('expenseCategoryPanelOpen',open)}
function refreshExpenseCategories(){const cats=expenseCategories(),old=$('#expCategory')?.value||'Courses',filter=expenseViewCategory;$('#expCategory').innerHTML=cats.map(c=>`<option value="${esc(c)}">${esc(c)}</option>`).join('');$('#expCategory').value=cats.includes(old)?old:cats[0];if(filter!=='all'&&!cats.includes(filter))expenseViewCategory='all';drawCategoryManager()}
function addExpenseCategory(){const c=$('#newExpCategory').value.trim();if(!c)return toast('Saisis un nom de catégorie');if(expenseCategories().some(x=>x.toLocaleLowerCase('fr')===c.toLocaleLowerCase('fr')))return toast('Cette catégorie existe déjà');put('expenseCategories',[...get('expenseCategories',[]),c]);refreshExpenseCategories();$('#expCategory').value=c;$('#newExpCategory').value='';drawCategoryManager();toast('Catégorie ajoutée')}
function drawCategoryManager(){const host=$('#categoryManager');if(!host)return;const cats=expenseCategories(),used=get('expenses',[]);host.innerHTML=cats.map(c=>{const count=used.filter(x=>x.category===c).length;return `<div class="category-manage-row"><span>${esc(c)} <small>(${count} dépense${count>1?'s':''})</small></span><button class="btn danger" ${c==='Autres'?'disabled title="Catégorie de reclassement protégée"':''} data-delete-category="${esc(c)}" aria-label="Supprimer la catégorie ${esc(c)}">Supprimer</button></div>`}).join('');host.querySelectorAll('[data-delete-category]').forEach(btn=>btn.addEventListener('click',()=>deleteExpenseCategory(btn.dataset.deleteCategory)))}
function deleteExpenseCategory(c){if(c==='Autres')return toast('La catégorie « Autres » est protégée');const all=get('expenses',[]),count=all.filter(x=>x.category===c).length;if(!expenseCategories().includes(c))return toast('Catégorie introuvable');const message=count?`Supprimer la catégorie « ${c} » ?\n\n${count} dépense${count>1?'s':''} associée${count>1?'s':''} ser${count>1?'ont':'a'} automatiquement reclassée${count>1?'s':''} dans « Autres ».\n\nLes montants, descriptions et dates seront conservés.`:`Supprimer la catégorie « ${c} » ?`;if(!confirm(message))return;if(count)put('expenses',all.map(x=>x.category===c?{...x,category:'Autres'}:x));put('expenseCategories',get('expenseCategories',[]).filter(x=>x!==c));if(defaultExpenseCategories.includes(c))put('removedExpenseCategories',[...new Set([...get('removedExpenseCategories',[]),c])]);if(expenseViewCategory===c)expenseViewCategory='Autres';refreshExpenseCategories();drawExpenses();toast(count?`Catégorie supprimée · ${count} dépense${count>1?'s':''} reclassée${count>1?'s':''} dans Autres`:'Catégorie supprimée')}
function addExpense(){let a=Number($('#amount').value);if(!Number.isFinite(a)||a<=0)return toast('Montant invalide');let items=get('expenses',[]);items.unshift({id:crypto.randomUUID(),amount:Math.round(a*100)/100,category:$('#expCategory').value,desc:$('#expDesc').value.trim(),date:expenseDateDisplay($('#expDate').value||expenseToday())});put('expenses',items);$('#amount').value='';$('#expDesc').value='';drawExpenses()}
function drawExpenses(){const all=get('expenses',[]),periodItems=all.filter(expensePeriodMatch),filter=expenseViewCategory,items=periodItems.filter(x=>filter==='all'||x.category===filter);$('#total').textContent=money(items.reduce((s,x)=>s+Number(x.amount||0),0));$('#allTotal').textContent=money(periodItems.reduce((s,x)=>s+Number(x.amount||0),0));const totalAll=items.reduce((sum,x)=>sum+Number(x.amount||0),0);const shareHost=$('#categoryShare');if(shareHost){const categories=expenseCategories();const values=categories.map(c=>({name:c,total:items.filter(x=>x.category===c).reduce((sum,x)=>sum+Number(x.amount||0),0)})).filter(x=>x.total>0);shareHost.innerHTML='<h3>Répartition des dépenses par catégorie</h3>'+(values.length?values.sort((a,b)=>b.total-a.total).map(x=>{const pct=totalAll>0?100*x.total/totalAll:0;return `<div class="share-row"><div class="share-heading"><span>${esc(x.name)}</span><strong>${Math.round(pct)} % <small>· ${money(x.total)}</small></strong></div><div class="share-track"><div class="share-fill" style="width:${Math.max(0,Math.min(100,pct))}%"></div></div></div>`}).join(''):'<p class="exp-muted">Aucune dépense enregistrée.</p>');}drawCategoryManager();renderExpenseDashboard()}

let incomeListMonth=expenseToday().slice(0,7);
function incomeSetListMonth(v){incomeListMonth=v;renderExpenseDashboard()}
let expenseBudgetMonth=new Date().getMonth();
function expenseSetBudgetMonth(v){expenseBudgetMonth=Number(v);renderExpenseDashboard()}
let expenseViewMode='monthly',expenseViewYear=new Date().getFullYear(),expenseViewMonth=new Date().getMonth(),expenseViewCategory='all',expenseViewAnnualYear=new Date().getFullYear();
const expenseMonthNames=['Jan','Fév','Mar','Avr','Mai','Juin','Juil','Aoû','Sep','Oct','Nov','Déc'];
function expenseToday(){const d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')}
function expenseDateDisplay(iso){const a=String(iso).split('-');return a.length===3?`${a[2]}/${a[1]}/${a[0]}`:iso}
function nexoDisplayDate(value){
 const v=String(value??'').trim();
 if(!v)return '';
 let m=v.match(/^(\d{4})-(\d{2})-(\d{2})(?:T.*)?$/);
 if(m)return `${m[3]}/${m[2]}/${m[1]}`;
 m=v.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
 if(m)return `${m[1].padStart(2,'0')}/${m[2].padStart(2,'0')}/${m[3]}`;
 return v;
}
function expenseDateISO(v){const s=String(v||'').trim();if(/^\d{4}-\d{2}-\d{2}$/.test(s))return s;let m=s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);if(m)return `${m[3]}-${m[2].padStart(2,'0')}-${m[1].padStart(2,'0')}`;return ''}
function expenseDateParts(x){const s=expenseDateISO(x.date);if(!s)return null;const y=Number(s.slice(0,4)),m=Number(s.slice(5,7))-1;if(m<0||m>11)return null;return {year:y,month:m}}
function expenseDashboardYears(){const years=[...get('expenses',[]),...get('incomeEntries',[])].map(expenseDateParts).filter(Boolean).map(x=>x.year);return [...new Set([...years,new Date().getFullYear()])].sort((a,b)=>b-a)}
function expensePeriodMatch(x){const d=expenseDateParts(x);return !!d&&(expenseViewYear==='all'||d.year===expenseViewYear)&&(expenseViewMonth==='all'||d.month===expenseViewMonth)}
function expensePeriodLabel(){return expenseViewYear==='all'?(expenseViewMonth==='all'?'toutes années':expenseMonthNames[expenseViewMonth]+' · toutes années'):(expenseViewMonth==='all'?String(expenseViewYear):expenseMonthNames[expenseViewMonth]+' '+expenseViewYear)}
function expenseVisibleItems(){return get('expenses',[]).filter(x=>expensePeriodMatch(x)&&(expenseViewCategory==='all'||(x.category||'Autre')===expenseViewCategory))}
function expenseSetMode(mode){expenseViewMode=mode;drawExpenses()}
function expenseSetYear(v){expenseViewYear=v==='all'?'all':Number(v);expenseViewAnnualYear=expenseViewYear;drawExpenses()}
function expenseOpenYearPicker(){
 document.getElementById('exp-year-overlay')?.remove();
 const overlay=document.createElement('div');overlay.id='exp-year-overlay';overlay.className='nexo-expense-edit-backdrop exp-year-overlay';
 const names=[...new Set([...Array.from({length:12},(_,i)=>2026+i),...expenseDashboardYears()])].sort((a,b)=>a-b);
 overlay.innerHTML=`<div class="nexo-expense-edit-panel exp-month-panel" role="dialog" aria-modal="true" aria-label="Choisir l’année"><div class="nexo-expense-edit-head"><h2>Choisir l’année</h2><button type="button" class="nexo-expense-edit-close" aria-label="Fermer">×</button></div><div class="exp-month-grid"><button type="button" data-year="all" class="exp-month-all ${expenseViewYear==='all'?'active':''}" aria-pressed="${expenseViewYear==='all'}">Tous</button>${names.map((name,i)=>`<button type="button" data-year="${name}" class="${expenseViewYear===name?'active':''}" aria-pressed="${expenseViewYear===name}">${name}</button>`).join('')}</div></div>`;
 const close=()=>{overlay.remove();document.removeEventListener('keydown',onKey)};
 const onKey=e=>{if(e.key==='Escape')close()};
 overlay.addEventListener('click',e=>{const b=e.target.closest('[data-year]');if(b){close();expenseSetYear(b.dataset.year)}else if(e.target===overlay||e.target.closest('.nexo-expense-edit-close'))close()});
 document.body.appendChild(overlay);document.addEventListener('keydown',onKey);
}
function expenseOpenMonthPicker(){
 document.getElementById('exp-month-overlay')?.remove();
 const overlay=document.createElement('div');overlay.id='exp-month-overlay';overlay.className='nexo-expense-edit-backdrop exp-month-overlay';
 const names=['Janvier','Février','Mars','Avril','Mai','Juin','Juillet','Août','Septembre','Octobre','Novembre','Décembre'];
 overlay.innerHTML=`<div class="nexo-expense-edit-panel exp-month-panel" role="dialog" aria-modal="true" aria-label="Choisir le mois"><div class="nexo-expense-edit-head"><h2>Choisir le mois</h2><button type="button" class="nexo-expense-edit-close" aria-label="Fermer">×</button></div><div class="exp-month-grid"><button type="button" data-month="all" class="exp-month-all ${expenseViewMonth==='all'?'active':''}" aria-pressed="${expenseViewMonth==='all'}">Tous</button>${names.map((name,i)=>`<button type="button" data-month="${i}" class="${expenseViewMonth===i?'active':''}" aria-pressed="${expenseViewMonth===i}">${name}</button>`).join('')}</div></div>`;
 const close=()=>{overlay.remove();document.removeEventListener('keydown',onKey)};
 const onKey=e=>{if(e.key==='Escape')close()};
 overlay.addEventListener('click',e=>{const b=e.target.closest('[data-month]');if(b){close();expenseSetMonth(b.dataset.month)}else if(e.target===overlay||e.target.closest('.nexo-expense-edit-close'))close()});
 document.body.appendChild(overlay);document.addEventListener('keydown',onKey);
}
function expenseSetMonth(m){expenseViewMonth=m==='all'?'all':Number(m);if(expenseViewMonth!=='all')expenseBudgetMonth=expenseViewMonth;drawExpenses()}
function expenseSetAnnualYear(y){expenseViewAnnualYear=Number(y);expenseViewYear=expenseViewAnnualYear;drawExpenses()}
function expenseOpenCategoryPicker(){
 document.getElementById('exp-category-overlay')?.remove();
 const overlay=document.createElement('div');overlay.id='exp-category-overlay';overlay.className='nexo-expense-edit-backdrop exp-month-overlay';
 const categories=expenseCategories().slice().sort((a,b)=>a.localeCompare(b,'fr',{sensitivity:'base'}));
 overlay.innerHTML=`<div class="nexo-expense-edit-panel exp-month-panel" role="dialog" aria-modal="true" aria-label="Choisir la catégorie"><div class="nexo-expense-edit-head"><h2>Choisir la catégorie</h2><button type="button" class="nexo-expense-edit-close" aria-label="Fermer">×</button></div><div class="exp-month-grid exp-category-grid"><button type="button" data-category-index="-1" class="exp-month-all ${expenseViewCategory==='all'?'active':''}" aria-pressed="${expenseViewCategory==='all'}">Toutes</button>${categories.map((name,i)=>`<button type="button" data-category-index="${i}" class="${expenseViewCategory===name?'active':''}" aria-pressed="${expenseViewCategory===name}">${esc(name)}</button>`).join('')}</div></div>`;
 const close=()=>{overlay.remove();document.removeEventListener('keydown',onKey)};
 const onKey=e=>{if(e.key==='Escape')close()};
 overlay.addEventListener('click',e=>{const b=e.target.closest('[data-category-index]');if(b){const i=Number(b.dataset.categoryIndex);close();expenseSetCategory(i===-1?'all':categories[i])}else if(e.target===overlay||e.target.closest('.nexo-expense-edit-close'))close()});
 document.body.appendChild(overlay);document.addEventListener('keydown',onKey);
}
function expenseSetCategory(c){expenseViewCategory=c;drawExpenses()}
function expenseSetBudget(){if(expenseViewYear==='all')return;const key=String(expenseViewYear)+'-'+String(expenseBudgetMonth+1).padStart(2,'0');const v=$('#expMonthlyBudget')?.value.trim().replace(',','.');if(v===''||!Number.isFinite(Number(v))||Number(v)<0)return toast('Budget invalide');const budgets=get('expenseMonthlyBudgets',{});budgets[key]=Number(v);put('expenseMonthlyBudgets',budgets);renderExpenseDashboard();toast('Budget mensuel enregistré')}
function incomeAdd(){const amount=Number($('#incomeAmount')?.value),date=$('#incomeDate')?.value,category=$('#incomeCategory')?.value,desc=$('#incomeDesc')?.value.trim();if(!Number.isFinite(amount)||amount<=0||!date)return toast('Vérifie le montant et la date');put('incomeEntries',[...get('incomeEntries',[]),{id:crypto.randomUUID(),amount:Math.round(amount*100)/100,date:expenseDateDisplay(date),category,desc}]);renderExpenseDashboard();toast('Entrée ajoutée')}
function incomeDelete(id){if(!confirm('Supprimer cette entrée ?'))return;put('incomeEntries',get('incomeEntries',[]).filter(x=>x.id!==id));renderExpenseDashboard()}
function clearIncomeDisplayed(){const all=get('incomeEntries',[]),period=expensePeriodLabel();const selected=all.filter(expensePeriodMatch);if(!selected.length)return toast('Aucune entrée affichée à supprimer');if(!confirm(`Supprimer définitivement les ${selected.length} entrées affichées (${period}) ? Les autres entrées seront conservées.`))return;const ids=new Set(selected.map(x=>x.id));put('incomeEntries',all.filter(x=>!ids.has(x.id)));renderExpenseDashboard();toast(`${selected.length} entrées affichées supprimées`)}
function incomeEdit(id){expenseEdit(id,true)}
function expenseEdit(id,isIncome=false){
 const storageKey=isIncome?'incomeEntries':'expenses';
 const original=get(storageKey,[]).find(e=>e.id===id);
 if(!original)return;
 document.getElementById('nexo-expense-edit')?.remove();
 const categories=isIncome?['Salaire','Prime','Remboursement','Vente','Autre']:expenseCategories();
 if(!categories.includes(original.category||'Autre'))categories.push(original.category||'Autre');
 const overlay=document.createElement('div');
 overlay.id='nexo-expense-edit';
 overlay.className='nexo-expense-edit-backdrop';
 overlay.innerHTML=`<form class="nexo-expense-edit-panel" role="dialog" aria-modal="true" aria-labelledby="nexo-expense-edit-title">
  <div class="nexo-expense-edit-head"><h2 id="nexo-expense-edit-title">${isIncome?"Modifier l’entrée":"Modifier la dépense"}</h2><button type="button" class="nexo-expense-edit-close" aria-label="Fermer">×</button></div>
  <label for="nexo-edit-desc">${isIncome?'Libellé':'Description'}</label><input class="field" id="nexo-edit-desc" type="text" value="${esc(original.desc||'')}" autocomplete="off" ${isIncome?'':'required'}>
  <label for="nexo-edit-amount">Montant (€)</label><input class="field" id="nexo-edit-amount" type="text" inputmode="decimal" value="${esc(String(original.amount))}" required>
  <label for="nexo-edit-cat">${isIncome?'Source':'Catégorie'}</label><select class="field" id="nexo-edit-cat">${categories.map(c=>`<option value="${esc(c)}" ${c===(original.category||'Autre')?'selected':''}>${esc(c)}</option>`).join('')}</select>
  <label for="nexo-edit-date">Date</label><input class="field" id="nexo-edit-date" type="date" value="${esc(expenseDateISO(original.date)||expenseToday())}" required>
  <div class="nexo-expense-edit-actions"><button type="button" class="btn nexo-expense-edit-cancel">Annuler</button><button type="submit" class="nx-accent-action btn primary">Enregistrer</button></div>
 </form>`;
 const close=()=>overlay.remove();
 overlay.querySelector('.nexo-expense-edit-close').addEventListener('click',close);
 overlay.querySelector('.nexo-expense-edit-cancel').addEventListener('click',close);
 overlay.addEventListener('click',e=>{if(e.target===overlay)close()});
 overlay.querySelector('form').addEventListener('submit',e=>{
  e.preventDefault();
  const desc=overlay.querySelector('#nexo-edit-desc').value.trim();
  const amountText=overlay.querySelector('#nexo-edit-amount').value.trim().replace(',','.');
  const amount=Number(amountText);
  const category=overlay.querySelector('#nexo-edit-cat').value;
  const date=overlay.querySelector('#nexo-edit-date').value;
  if(!isIncome&&!desc)return toast('Description obligatoire');
  if(!amountText||!Number.isFinite(amount)||amount<=0)return toast('Montant invalide');
  if(!category)return toast('Catégorie invalide');
  if(!/^\d{4}-\d{2}-\d{2}$/.test(date)||Number.isNaN(new Date(date+'T12:00:00').getTime())||new Date(date+'T12:00:00').toISOString().slice(0,10)!==date)return toast('Date invalide');
  put(storageKey,get(storageKey,[]).map(item=>item.id===id?{...item,desc,amount:Math.round(amount*100)/100,category,date:expenseDateDisplay(date)}:item));
  close();if(isIncome){renderExpenseDashboard();toast('Entrée modifiée')}else{refreshExpenseCategories();drawExpenses();toast('Dépense modifiée')}
 });
 document.body.appendChild(overlay);
}
function renderExpenseDashboard(){
const host=$('#expenseDashboard');if(!host)return;
const all=get('expenses',[]),incomes=get('incomeEntries',[]),years=expenseDashboardYears();
const monthItems=all.filter(expensePeriodMatch);
const sum=xs=>xs.reduce((a,x)=>a+(Number(x.amount)||0),0);
const months=Array.from({length:12},(_,m)=>sum(all.filter(x=>{const d=expenseDateParts(x);return d&&(expenseViewYear==='all'||d.year===expenseViewYear)&&d.month===m})));
const annual=years.slice().sort((a,b)=>a-b).map(y=>({year:y,total:sum(all.filter(x=>expenseDateParts(x)?.year===y))}));
const yearlyItems=all.filter(x=>expenseDateParts(x)?.year===expenseViewAnnualYear);
const current=monthItems;
const incomeCurrent=incomes.filter(expensePeriodMatch);
const incomeTotal=sum(incomeCurrent),balance=incomeTotal-sum(current);
const incomeMonths=Array.from({length:12},(_,m)=>sum(incomes.filter(x=>{const d=expenseDateParts(x);return d&&(expenseViewYear==='all'||d.year===expenseViewYear)&&d.month===m})));
const incomeAnnual=annual.map(x=>sum(incomes.filter(e=>expenseDateParts(e)?.year===x.year)));
const total=sum(current),cats=[...new Set(current.map(x=>x.category||'Autre'))].map(name=>({name,total:sum(current.filter(x=>(x.category||'Autre')===name))})).sort((a,b)=>b.total-a.total);

const selected=current.filter(x=>expenseViewCategory==='all'||(x.category||'Autre')===expenseViewCategory).sort((a,b)=>expenseDateISO(b.date).localeCompare(expenseDateISO(a.date)));
const chartValues=expenseViewMode==='monthly'?months:annual.map(x=>x.total),max=Math.max(1,...chartValues);
const incomeChartValues=expenseViewMode==='monthly'?incomeMonths:incomeAnnual;const pairedMax=Math.max(1,...chartValues,...incomeChartValues);const bars=chartValues.map((value,i)=>{const active=expenseViewMode==='monthly'?i===expenseViewMonth:annual[i].year===expenseViewAnnualYear;return `<div class="save-bar-cell"><div class="save-bar-track"><div class="exp-paired"><button type="button" class="exp-bar-income" style="height:${Math.max(incomeChartValues[i]>0?3:0,Math.round(incomeChartValues[i]/pairedMax*100))}%" onclick="${expenseViewMode==='monthly'?`expenseSetMonth(${i})`:`expenseSetAnnualYear(${annual[i].year})`}" aria-label="Entrées ${expenseViewMode==='monthly'?expenseMonthNames[i]:annual[i].year} : ${money(incomeChartValues[i])}"></button><button type="button" class="exp-bar-expense ${active?'active':''}" style="height:${Math.max(value>0?3:0,Math.round(value/pairedMax*100))}%" onclick="${expenseViewMode==='monthly'?`expenseSetMonth(${i})`:`expenseSetAnnualYear(${annual[i].year})`}" aria-label="Sorties ${expenseViewMode==='monthly'?expenseMonthNames[i]:annual[i].year} : ${money(value)}"></button></div></div><span>${expenseViewMode==='monthly'?expenseMonthNames[i]:annual[i].year}</span></div>`}).join('');
const labels=(expenseViewMode==='monthly'?expenseMonthNames:annual.map(x=>x.year)).map(x=>`<span>${x}</span>`).join('');
const budgetMonth=expenseViewMonth==='all'?expenseBudgetMonth:expenseViewMonth;
const key=String(expenseViewYear)+'-'+String(budgetMonth+1).padStart(2,'0'),budget=get('expenseMonthlyBudgets',{})[key];
const budgetSpent=sum(all.filter(x=>{const d=expenseDateParts(x);return d&&d.year===expenseViewYear&&d.month===budgetMonth}));
const pct=budget>0?Math.min(100,Math.round(budgetSpent/budget*100)):0;
const formFold=document.getElementById("expenseFold");const existingSlot=document.getElementById("expenseFoldSlot");const formContents=formFold?Array.from(formFold.querySelector(".stack").children):existingSlot?Array.from(existingSlot.children):[];const oldOpen=document.getElementById('expenseDashFold')?.open??get('expenseDashFoldOpen',false);const oldIncomeOpen=document.getElementById('incomeFold')?.open??get('incomeFoldOpen',false);const oldHistoryOpen=document.getElementById('expenseHistoryFold')?.open??get('expenseHistoryFoldOpen',true);
host.innerHTML=`<section class="card stack"><div class="exp-dash-header"><h2>Tableau de bord</h2></div><div class="exp-dash-tabs"><button type="button" class="${expenseViewMode==='monthly'?'active':''}" onclick="expenseSetMode('monthly')">Mensuel</button><button type="button" class="${expenseViewMode==='yearly'?'active':''}" onclick="expenseSetMode('yearly')">Annuel</button></div><div class="exp-dash-controls exp-dash-period exp-dash-three-filters"><label class="exp-dash-filter"><span>Mois</span><button type="button" id="expDashMonth" class="field exp-month-trigger" aria-label="Choisir le mois" onclick="expenseOpenMonthPicker()">${expenseViewMonth==='all'?'Tous':expenseMonthNames[expenseViewMonth]} ${nexoExpenseDoubleChevron()}</button></label><label class="exp-dash-filter"><span>Année</span><button type="button" id="expDashYear" class="field exp-month-trigger" aria-label="Choisir l’année" onclick="expenseOpenYearPicker()">${expenseViewYear==='all'?'Tous':expenseViewYear} ${nexoExpenseDoubleChevron()}</button></label><label class="exp-dash-filter"><span>Catégorie</span><button type="button" id="expFilter" class="field exp-month-trigger exp-category-trigger" aria-label="Choisir la catégorie" onclick="expenseOpenCategoryPicker()"><span class="exp-category-label">${expenseViewCategory==='all'?'Toutes':esc(expenseViewCategory)}</span>${nexoExpenseDoubleChevron()}</button></label></div><div class="muted">Total ${expensePeriodLabel()}</div><div class="exp-summary">${money(total)}</div><div class="exp-money-summary"><div><small>Entrées</small><strong>${money(incomeTotal)}</strong></div><div><small>Sorties</small><strong>${money(total)}</strong></div><div><small>Solde</small><strong class="${balance<0?'exp-negative':'exp-positive'}">${balance>=0?'+':''}${money(balance)}</strong></div></div><div class="exp-chart-legend"><span><i class="exp-legend-income"></i> Entrées</span><span><i class="exp-legend-expense"></i> Sorties</span></div><div class="save-bars exp-savings-chart" role="group" aria-label="Graphique des dépenses">${bars}</div></section>
${expenseViewYear==='all'?'':`<section class="card stack"><h2>${nxIconMode('budget')==='original'?'':nxModuleIcon('budget','')+' '}Budget de ${expenseMonthNames[budgetMonth]} ${expenseViewYear}</h2><div class="row"><input id="expMonthlyBudget" class="field grow" type="number" min="0" step="0.01" inputmode="decimal" value="${budget??''}" placeholder="Budget mensuel (€)" aria-label="Budget mensuel en euros"><button class="nx-accent-action btn primary" onclick="expenseSetBudget()">Enregistrer</button></div>${budget>0?`<div class="row" style="justify-content:space-between"><strong>${money(budgetSpent)} / ${money(budget)}</strong><span class="muted">${Math.round(budgetSpent/budget*100)} %</span></div><div class="exp-track"><div style="width:${pct}%"></div></div><div class="muted">${budgetSpent>budget?'Dépassement : '+money(budgetSpent-budget):'Disponible : '+money(budget-budgetSpent)}</div>`:'<p class="exp-muted">Définis un budget pour suivre ta progression.</p>'}</section>`}
<details class="card nexo-fold" id="expenseDashFold"><summary>↗ Dépenses</summary><div class="stack" id="expenseFoldSlot"></div>
</div></details><details class="card nexo-fold nexo-expense-global-history" id="expenseHistoryFold"><summary>Historique des dépenses (${selected.length})</summary><div class="stack"><p class="muted">${expensePeriodLabel()}</p>${selected.map(x=>`<div class="exp-dash-op"><div class="grow"><strong>${esc(x.desc||x.category||'Dépense')}</strong><small>${esc(x.category||'Autre')} · ${esc(nexoDisplayDate(x.date)||'Date inconnue')}</small></div><strong>${money(x.amount)}</strong><button type="button" class="btn" onclick="expenseEdit('${x.id}')" aria-label="Modifier">✎</button><button type="button" class="btn danger" onclick="deleteExpense('${x.id}')" aria-label="Supprimer">×</button></div>`).join('')||'<p class="exp-muted">Aucune opération pour cette sélection.</p>'}</div></details>
<details class="card nexo-fold" id="incomeFold"><summary>${nxModuleIcon('income','↙')} Entrées d’argent</summary><div class="stack"><section class="card stack"><h2>Entrées d'argent</h2><div class="travel-form"><label>Source<select class="field" id="incomeCategory"><option>Salaire</option><option>Prime</option><option>Remboursement</option><option>Vente</option><option>Autre</option></select></label><label>Libellé<input class="field" id="incomeDesc" placeholder="Ex. salaire octobre" maxlength="120"></label><label>Montant (€)<input class="field" id="incomeAmount" type="number" inputmode="decimal" step="0.01" min="0.01" placeholder="0,00"></label><label>Date<input class="field" id="incomeDate" type="date" value="${expenseToday()}"></label><button class="nx-accent-action btn primary" onclick="incomeAdd()">Ajouter une entrée</button></div><h3>Entrées de ${expensePeriodLabel()} (${incomeCurrent.length})</h3>${incomeCurrent.slice().sort((a,b)=>expenseDateISO(b.date).localeCompare(expenseDateISO(a.date))).map(x=>`<div class="exp-dash-op"><div class="grow"><strong>${esc(x.desc||x.category)}</strong><small>${esc(x.category)} · ${esc(nexoDisplayDate(x.date))}</small></div><strong>${money(x.amount)}</strong><button class="btn" onclick="incomeEdit('${x.id}')" aria-label="Modifier l'entrée">✎</button><button class="btn danger" onclick="incomeDelete('${x.id}')" aria-label="Supprimer l'entrée">×</button></div>`).join('')||'<p class="muted">Aucune entrée pour cette période.</p>'}<button type="button" class="btn danger" onclick="clearIncomeDisplayed()">Supprimer les entrées affichées</button></section></div></details>`;
const slot=host.querySelector('#expenseFoldSlot');formContents.forEach(el=>slot.appendChild(el));if(formFold)formFold.remove();host.querySelector('#expenseDashFold').open=oldOpen;host.querySelector('#incomeFold').open=oldIncomeOpen;host.querySelector('#expenseHistoryFold').open=oldHistoryOpen;host.querySelector('#expenseHistoryFold').addEventListener('toggle',e=>put('expenseHistoryFoldOpen',e.target.open));host.querySelector('#expenseDashFold').addEventListener('toggle',e=>put('expenseDashFoldOpen',e.target.open));host.querySelector('#incomeFold').addEventListener('toggle',e=>put('incomeFoldOpen',e.target.open));

}
function deleteExpense(id){if(!confirm('Supprimer cette dépense ?'))return;put('expenses',get('expenses',[]).filter(x=>x.id!==id));drawExpenses()}
function clearExpenses(){const all=get('expenses',[]),filter=expenseViewCategory,period=expensePeriodLabel();const selected=expenseVisibleItems();if(!selected.length)return toast('Aucune dépense affichée à supprimer');if(!confirm(`Supprimer définitivement les ${selected.length} dépenses affichées (${period}${filter==='all'?'':', '+filter}) ? Les autres dépenses seront conservées.`))return;const ids=new Set(selected.map(x=>x.id));put('expenses',all.filter(x=>!ids.has(x.id)));drawExpenses();toast(`${selected.length} dépenses affichées supprimées`)}
function exportExpensesExcel(){const rows=expenseVisibleItems();if(!rows.length)return toast('Aucune dépense affichée à exporter');const table=[['Date','Catégorie','Description','Montant (EUR)'],...rows.map(x=>[x.date||'',x.category||'',x.desc||'',Number(x.amount)||0])];const enc=new TextEncoder();const xmlEsc=x=>String(x).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&apos;');const sheet='<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetData>'+table.map((r,i)=>'<row r="'+(i+1)+'">'+r.map((v,j)=>{const col=String.fromCharCode(65+j),ref=col+(i+1);return typeof v==='number'&&i>0?`<c r="${ref}"><v>${v}</v></c>`:`<c r="${ref}" t="inlineStr"><is><t>${xmlEsc(v)}</t></is></c>`}).join('')+'</row>').join('')+'</sheetData></worksheet>';const files=[['[Content_Types].xml','<?xml version="1.0" encoding="UTF-8"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/></Types>'],['_rels/.rels','<?xml version="1.0" encoding="UTF-8"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>'],['xl/workbook.xml','<?xml version="1.0" encoding="UTF-8"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="Dépenses" sheetId="1" r:id="rId1"/></sheets></workbook>'],['xl/_rels/workbook.xml.rels','<?xml version="1.0" encoding="UTF-8"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/></Relationships>'],['xl/worksheets/sheet1.xml',sheet]];const bytes=zipStored(files.map(([n,v])=>[n,enc.encode(v)]));const url=URL.createObjectURL(new Blob([bytes],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'}));const a=document.createElement('a');a.href=url;a.download='Digital-Toolbox-depenses-'+new Date().toISOString().slice(0,10)+'.xlsx';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);toast(`${rows.length} dépense${rows.length>1?'s':''} affichée${rows.length>1?'s':''} exportée${rows.length>1?'s':''}`)}
function zipStored(files){const parts=[],directory=[];let offset=0;const u16=n=>[n&255,n>>>8&255],u32=n=>[n&255,n>>>8&255,n>>>16&255,n>>>24&255];function crc(data){let c=0xffffffff;for(const b of data){c^=b;for(let i=0;i<8;i++)c=(c>>>1)^((c&1)?0xedb88320:0)}return(c^0xffffffff)>>>0}for(const [name,data] of files){const n=new TextEncoder().encode(name),sum=crc(data),head=new Uint8Array([...u32(0x04034b50),...u16(20),...u16(0x800),...u16(0),...u16(0),...u16(0),...u32(sum),...u32(data.length),...u32(data.length),...u16(n.length),...u16(0),...n]);parts.push(head,data);directory.push(new Uint8Array([...u32(0x02014b50),...u16(20),...u16(20),...u16(0x800),...u16(0),...u16(0),...u16(0),...u32(sum),...u32(data.length),...u32(data.length),...u16(n.length),...u16(0),...u16(0),...u16(0),...u16(0),...u32(0),...u32(offset),...n]));offset+=head.length+data.length}const dirSize=directory.reduce((s,x)=>s+x.length,0),end=new Uint8Array([...u32(0x06054b50),...u16(0),...u16(0),...u16(files.length),...u16(files.length),...u32(dirSize),...u32(offset),...u16(0)]);return new Blob([...parts,...directory,end],{type:'application/zip'})}
// Répertoire intégré : exemples en français (séparateur « ; »). Certaines fonctions exigent Microsoft 365 ou Excel récent.
const excelData=[["Mathématiques","SOMME","Additionne des nombres.","=SOMME(A1:A10)"],["Mathématiques","SOMME.SI","Additionne selon un critère.","=SOMME.SI(A2:A20;\"Paris\";B2:B20)"],["Mathématiques","SOMME.SI.ENS","Additionne selon plusieurs critères.","=SOMME.SI.ENS(C2:C20;A2:A20;\"Paris\";B2:B20;\">100\")"],["Mathématiques","PRODUIT","Multiplie des nombres.","=PRODUIT(A1:A4)"],["Mathématiques","SOMMEPROD","Multiplie des plages puis additionne.","=SOMMEPROD(A2:A10;B2:B10)"],["Mathématiques","ARRONDI","Arrondit au nombre de décimales choisi.","=ARRONDI(A1;2)"],["Mathématiques","ARRONDI.SUP","Arrondit en s’éloignant de zéro.","=ARRONDI.SUP(A1;0)"],["Mathématiques","ARRONDI.INF","Arrondit vers zéro.","=ARRONDI.INF(A1;0)"],["Mathématiques","ENT","Arrondit à l’entier inférieur.","=ENT(A1)"],["Mathématiques","TRONQUE","Supprime les décimales.","=TRONQUE(A1;2)"],["Mathématiques","ABS","Retourne la valeur absolue.","=ABS(A1)"],["Mathématiques","MOD","Donne le reste d’une division.","=MOD(A1;7)"],["Mathématiques","QUOTIENT","Donne la partie entière d’une division.","=QUOTIENT(A1;3)"],["Mathématiques","PUISSANCE","Élève un nombre à une puissance.","=PUISSANCE(A1;2)"],["Mathématiques","RACINE","Calcule une racine carrée.","=RACINE(A1)"],["Mathématiques","PI","Renvoie la constante pi.","=PI()"],["Mathématiques","ALEA","Nombre aléatoire entre 0 et 1.","=ALEA()"],["Mathématiques","ALEA.ENTRE.BORNES","Entier aléatoire entre deux bornes.","=ALEA.ENTRE.BORNES(1;100)"],["Mathématiques","SOUS.TOTAL","Agrège en tenant compte des filtres.","=SOUS.TOTAL(9;A2:A50)"],["Mathématiques","AGREGAT","Calcule en ignorant certaines erreurs ou lignes.","=AGREGAT(9;6;A2:A50)"],["Mathématiques","PLAFOND.MATH","Arrondit au multiple supérieur.","=PLAFOND.MATH(A1;5)"],["Mathématiques","PLANCHER.MATH","Arrondit au multiple inférieur.","=PLANCHER.MATH(A1;5)"],["Mathématiques","SOMME.CARRES","Somme des carrés.","=SOMME.CARRES(A1:A5)"],["Mathématiques","FACT","Factorielle d’un nombre.","=FACT(5)"],["Mathématiques","PGCD","Plus grand commun diviseur.","=PGCD(12;18)"],["Mathématiques","PPCM","Plus petit commun multiple.","=PPCM(12;18)"],["Statistiques","MOYENNE","Moyenne arithmétique.","=MOYENNE(A1:A10)"],["Statistiques","MOYENNE.SI","Moyenne selon un critère.","=MOYENNE.SI(A2:A20;\">10\")"],["Statistiques","MOYENNE.SI.ENS","Moyenne avec plusieurs critères.","=MOYENNE.SI.ENS(C2:C20;A2:A20;\"Paris\")"],["Statistiques","MEDIANE","Valeur centrale d’une série.","=MEDIANE(A1:A10)"],["Statistiques","MODE.SIMPLE","Valeur la plus fréquente.","=MODE.SIMPLE(A1:A10)"],["Statistiques","MIN","Plus petite valeur.","=MIN(A1:A10)"],["Statistiques","MAX","Plus grande valeur.","=MAX(A1:A10)"],["Statistiques","PETITE.VALEUR","N-ième plus petite valeur.","=PETITE.VALEUR(A1:A10;2)"],["Statistiques","GRANDE.VALEUR","N-ième plus grande valeur.","=GRANDE.VALEUR(A1:A10;2)"],["Statistiques","NB","Compte les cellules numériques.","=NB(A1:A10)"],["Statistiques","NBVAL","Compte les cellules non vides.","=NBVAL(A1:A10)"],["Statistiques","NB.VIDE","Compte les cellules vides.","=NB.VIDE(A1:A10)"],["Statistiques","NB.SI","Compte selon un critère.","=NB.SI(A1:A10;\"Oui\")"],["Statistiques","NB.SI.ENS","Compte avec plusieurs critères.","=NB.SI.ENS(A2:A20;\"Oui\";B2:B20;\">10\")"],["Statistiques","ECARTYPE.STANDARD","Écart-type d’un échantillon.","=ECARTYPE.STANDARD(A1:A10)"],["Statistiques","VAR.S","Variance d’un échantillon.","=VAR.S(A1:A10)"],["Statistiques","RANG.EQ","Rang d’une valeur.","=RANG.EQ(A2;A2:A20;0)"],["Statistiques","CENTILE.INCLURE","Centile dans une plage.","=CENTILE.INCLURE(A1:A20;0,9)"],["Statistiques","QUARTILE.INCLURE","Quartile dans une plage.","=QUARTILE.INCLURE(A1:A20;1)"],["Statistiques","FREQUENCE","Distribution des valeurs par classes.","=FREQUENCE(A2:A20;D2:D5)"],["Logique","SI","Choisit un résultat selon une condition.","=SI(A1>=10;\"OK\";\"Non\")"],["Logique","SI.CONDITIONS","Teste plusieurs conditions dans l’ordre.","=SI.CONDITIONS(A1>=15;\"Bien\";A1>=10;\"Moyen\";VRAI;\"Bas\")"],["Logique","SIERREUR","Remplace une erreur par une valeur.","=SIERREUR(A1/B1;0)"],["Logique","SI.NON.DISP","Traite l’erreur #N/A.","=SI.NON.DISP(RECHERCHEV(E2;A:B;2;FAUX);\"Absent\")"],["Logique","ET","Vrai si toutes les conditions sont vraies.","=ET(A1>0;B1>0)"],["Logique","OU","Vrai si une condition est vraie.","=OU(A1>0;B1>0)"],["Logique","NON","Inverse un résultat logique.","=NON(A1>0)"],["Logique","OU.EXCLUSIF","Vrai si un nombre impair de tests est vrai.","=OU.EXCLUSIF(A1>0;B1>0)"],["Logique","VRAI","Renvoie VRAI.","=VRAI()"],["Logique","FAUX","Renvoie FAUX.","=FAUX()"],["Recherche","RECHERCHEX","Recherche une valeur et renvoie une correspondance.","=RECHERCHEX(E2;A2:A20;B2:B20;\"Absent\")"],["Recherche","RECHERCHEV","Recherche verticalement dans la première colonne.","=RECHERCHEV(E2;A2:C20;3;FAUX)"],["Recherche","RECHERCHEH","Recherche horizontalement.","=RECHERCHEH(B1;A1:Z3;3;FAUX)"],["Recherche","INDEX","Renvoie une valeur à une position.","=INDEX(B2:B20;3)"],["Recherche","EQUIV","Trouve la position d’une valeur.","=EQUIV(E2;A2:A20;0)"],["Recherche","EQUIVX","Recherche une position avec options modernes.","=EQUIVX(E2;A2:A20;0)"],["Recherche","CHOISIR","Choisit une valeur selon un indice.","=CHOISIR(2;\"A\";\"B\";\"C\")"],["Recherche","INDIRECT","Transforme du texte en référence.","=INDIRECT(\"A\"&B1)"],["Recherche","DECALER","Décale une référence de cellules.","=DECALER(A1;2;1)"],["Recherche","ADRESSE","Crée une adresse de cellule.","=ADRESSE(2;3)"],["Recherche","LIGNE","Numéro de ligne.","=LIGNE(A5)"],["Recherche","COLONNE","Numéro de colonne.","=COLONNE(C1)"],["Recherche","LIGNES","Nombre de lignes d’une plage.","=LIGNES(A1:A10)"],["Recherche","COLONNES","Nombre de colonnes d’une plage.","=COLONNES(A1:D1)"],["Recherche","LIREDONNEESTABCROISDYNAMIQUE","Récupère une valeur de tableau croisé.","=LIREDONNEESTABCROISDYNAMIQUE(\"Ventes\";$A$3)"],["Texte","GAUCHE","Extrait les premiers caractères.","=GAUCHE(A1;3)"],["Texte","DROITE","Extrait les derniers caractères.","=DROITE(A1;4)"],["Texte","STXT","Extrait des caractères au milieu.","=STXT(A1;2;5)"],["Texte","NBCAR","Compte les caractères.","=NBCAR(A1)"],["Texte","CONCAT","Assemble plusieurs textes.","=CONCAT(A1:C1)"],["Texte","CONCATENER","Assemble des textes (fonction historique).","=CONCATENER(A1;\" \";B1)"],["Texte","JOINDRE.TEXTE","Assemble des textes avec un séparateur.","=JOINDRE.TEXTE(\", \";VRAI;A1:A5)"],["Texte","TEXTE","Met en forme un nombre ou une date.","=TEXTE(A1;\"jj/mm/aaaa\")"],["Texte","VALEUR","Convertit du texte en nombre.","=VALEUR(A1)"],["Texte","SUPPRESPACE","Supprime les espaces superflus.","=SUPPRESPACE(A1)"],["Texte","EPURAGE","Supprime les caractères non imprimables.","=EPURAGE(A1)"],["Texte","MAJUSCULE","Convertit en majuscules.","=MAJUSCULE(A1)"],["Texte","MINUSCULE","Convertit en minuscules.","=MINUSCULE(A1)"],["Texte","NOMPROPRE","Met en majuscule les initiales.","=NOMPROPRE(A1)"],["Texte","SUBSTITUE","Remplace un texte précis.","=SUBSTITUE(A1;\"ancien\";\"nouveau\")"],["Texte","REMPLACER","Remplace des caractères à une position.","=REMPLACER(A1;2;3;\"XYZ\")"],["Texte","CHERCHE","Trouve une sous-chaîne sans casse.","=CHERCHE(\"abc\";A1)"],["Texte","TROUVE","Trouve une sous-chaîne avec casse.","=TROUVE(\"ABC\";A1)"],["Texte","EXACT","Compare deux textes en respectant la casse.","=EXACT(A1;B1)"],["Texte","CAR","Caractère correspondant à un code.","=CAR(65)"],["Texte","CODE","Code numérique du premier caractère.","=CODE(A1)"],["Texte","REPT","Répète un texte.","=REPT(\"-\";10)"],["Texte","TEXTE.AVANT","Texte avant un séparateur (Excel récent).","=TEXTE.AVANT(A1;\"@\")"],["Texte","TEXTE.APRES","Texte après un séparateur (Excel récent).","=TEXTE.APRES(A1;\"@\")"],["Texte","FRACTIONNER.TEXTE","Sépare un texte en colonnes (Excel récent).","=FRACTIONNER.TEXTE(A1;\",\")"],["Dates","AUJOURDHUI","Date du jour.","=AUJOURDHUI()"],["Dates","MAINTENANT","Date et heure actuelles.","=MAINTENANT()"],["Dates","DATE","Crée une date.","=DATE(2026;10;22)"],["Dates","TEMPS","Crée une heure.","=TEMPS(14;30;0)"],["Dates","JOUR","Extrait le jour.","=JOUR(A1)"],["Dates","MOIS","Extrait le mois.","=MOIS(A1)"],["Dates","ANNEE","Extrait l’année.","=ANNEE(A1)"],["Dates","HEURE","Extrait l’heure.","=HEURE(A1)"],["Dates","MINUTE","Extrait les minutes.","=MINUTE(A1)"],["Dates","SECONDE","Extrait les secondes.","=SECONDE(A1)"],["Dates","JOURSEM","Jour de la semaine.","=JOURSEM(A1;2)"],["Dates","NO.SEMAINE","Numéro de semaine.","=NO.SEMAINE(A1;2)"],["Dates","NO.SEMAINE.ISO","Numéro de semaine ISO.","=NO.SEMAINE.ISO(A1)"],["Dates","FIN.MOIS","Dernier jour d’un mois décalé.","=FIN.MOIS(A1;1)"],["Dates","MOIS.DECALER","Décale une date de plusieurs mois.","=MOIS.DECALER(A1;3)"],["Dates","DATEDIF","Différence entre deux dates.","=DATEDIF(A1;B1;\"m\")"],["Dates","NB.JOURS.OUVRES","Compte les jours ouvrés entre deux dates.","=NB.JOURS.OUVRES(A1;B1)"],["Dates","SERIE.JOUR.OUVRE","Date après un nombre de jours ouvrés.","=SERIE.JOUR.OUVRE(A1;10)"],["Dates","ANNEE.FRAC","Fraction d’année entre deux dates.","=ANNEE.FRAC(A1;B1)"],["Dynamiques","FILTRE","Filtre un tableau selon une condition.","=FILTRE(A2:C20;B2:B20=\"Oui\";\"Aucun\")"],["Dynamiques","TRIER","Trie une plage dynamiquement.","=TRIER(A2:C20;2;1)"],["Dynamiques","TRIERPAR","Trie selon une autre plage.","=TRIERPAR(A2:B20;B2:B20;-1)"],["Dynamiques","UNIQUE","Renvoie les valeurs distinctes.","=UNIQUE(A2:A20)"],["Dynamiques","SEQUENCE","Génère une séquence de nombres.","=SEQUENCE(10;1;1;1)"],["Dynamiques","TRANSPOSE","Inverse lignes et colonnes.","=TRANSPOSE(A1:C3)"],["Dynamiques","LET","Nomme des calculs intermédiaires.","=LET(x;A1*2;x+10)"],["Dynamiques","LAMBDA","Crée une fonction personnalisée.","=LAMBDA(x;x*2)(5)"],["Dynamiques","PRENDRE","Prend des lignes ou colonnes d’un tableau.","=PRENDRE(A1:C20;5)"],["Dynamiques","EXCLURE","Exclut des lignes ou colonnes.","=EXCLURE(A1:C20;1)"],["Dynamiques","CHOISIRCOLS","Sélectionne des colonnes.","=CHOISIRCOLS(A1:D20;1;3)"],["Dynamiques","CHOISIRLIGNES","Sélectionne des lignes.","=CHOISIRLIGNES(A1:D20;1;3)"],["Dynamiques","ASSEMB.H","Assemble des tableaux horizontalement.","=ASSEMB.H(A1:B5;D1:E5)"],["Dynamiques","ASSEMB.V","Assemble des tableaux verticalement.","=ASSEMB.V(A1:B5;A8:B12)"],["Informations","ESTVIDE","Teste si une cellule est vide.","=ESTVIDE(A1)"],["Informations","ESTNUM","Teste si une valeur est numérique.","=ESTNUM(A1)"],["Informations","ESTTEXTE","Teste si une valeur est du texte.","=ESTTEXTE(A1)"],["Informations","ESTERREUR","Teste si une valeur est une erreur.","=ESTERREUR(A1)"],["Informations","ESTNA","Teste l’erreur #N/A.","=ESTNA(A1)"],["Informations","ESTFORMULE","Teste la présence d’une formule.","=ESTFORMULE(A1)"],["Informations","TYPE","Renvoie le type de valeur.","=TYPE(A1)"],["Informations","CELLULE","Informations sur une cellule.","=CELLULE(\"adresse\";A1)"],["Informations","FORMULETEXTE","Affiche une formule sous forme de texte.","=FORMULETEXTE(A1)"],["Informations","N","Convertit en nombre lorsque possible.","=N(A1)"],["Finances","VPM","Calcule la mensualité d’un prêt.","=VPM(5%/12;240;-200000)"],["Finances","VA","Valeur actuelle de flux futurs.","=VA(5%/12;60;-300)"],["Finances","VC","Valeur future d’un placement.","=VC(4%/12;120;-100)"],["Finances","TAUX","Taux par période d’un emprunt.","=TAUX(60;-300;15000)"],["Finances","NPM","Nombre de périodes de remboursement.","=NPM(5%/12;-300;15000)"],["Finances","VAN","Valeur actuelle nette de flux.","=VAN(10%;B2:B6)+B1"],["Finances","TRI","Taux de rentabilité interne.","=TRI(A1:A6)"],["Finances","INTPER","Part d’intérêts d’une échéance.","=INTPER(5%/12;1;240;200000)"],["Finances","PRINCPER","Part de capital d’une échéance.","=PRINCPER(5%/12;1;240;200000)"],["Finances","AMORLIN","Amortissement linéaire.","=AMORLIN(10000;1000;5)"],["Base de données","BDSOMME","Somme selon des critères de base de données.","=BDSOMME(A1:D20;\"Ventes\";F1:G2)"],["Base de données","BDMOYENNE","Moyenne selon des critères.","=BDMOYENNE(A1:D20;\"Ventes\";F1:G2)"],["Base de données","BDNB","Compte les valeurs numériques selon des critères.","=BDNB(A1:D20;\"Ventes\";F1:G2)"],["Base de données","BDMAX","Maximum selon des critères.","=BDMAX(A1:D20;\"Ventes\";F1:G2)"],["Base de données","BDMIN","Minimum selon des critères.","=BDMIN(A1:D20;\"Ventes\";F1:G2)"]];
const excelCategories=['Toutes',...new Set(excelData.map(x=>x[0]))];let excelCategory='Toutes',excelQuery='';
function excel(){excelCategory='Toutes';excelQuery='';content(`<section class="excel-hero"><div class="excel-mark"><svg class="brand-excel" viewBox="0 0 40 40" aria-hidden="true"><rect x="13" y="4" width="24" height="32" rx="3" fill="#21A366"/><path d="M13 12h24M13 20h24M13 28h24M21 4v32M29 4v32" stroke="#fff" stroke-opacity=".7" stroke-width="1.4"/><rect x="3" y="9" width="22" height="23" rx="2" fill="#107C41"/><path d="M9 15l9 12m0-12L9 27" stroke="white" stroke-width="3"/></svg></div><h2>Formules Excel</h2><p>154 fonctions en français, exemples détaillés et constructeur interactif.</p></section><input class="search excel-search" id="excelSearch" type="search" placeholder="⌕  Rechercher une formule ou un usage…" aria-label="Rechercher une formule Excel" autocomplete="off"><div class="excel-filter" id="excelFilters"></div><div class="excel-count" id="excelCount"></div><div id="excelResults"></div><p class="muted">Les exemples utilisent Excel en français et le séparateur « ; ». Certaines fonctions dépendent de la version d’Excel. Ce répertoire est étendu mais non exhaustif.</p>`);$('#excelSearch').addEventListener('input',e=>{excelQuery=e.target.value;drawExcel()});drawExcel()}
function excelNormalize(s){return String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()}
function excelSelectCategory(cat){excelCategory=cat;drawExcel()}
const excelGuides={
'SOMME':{scenario:'Tu as des ventes de 100 €, 250 € et 150 € en A1:A3. La formule renvoie 500 €.',args:['Plage ou nombres à additionner']},
'SOMME.SI':{scenario:'A2:A20 contient les villes et B2:B20 les ventes. Additionne les ventes de Paris.',args:['Plage dans laquelle chercher le critère','Critère à respecter','Plage des valeurs à additionner']},
'SOMME.SI.ENS':{scenario:'Additionne les montants de C pour Paris (colonne A) lorsque la valeur B dépasse 100.',args:['Plage des valeurs à additionner','Première plage de critères','Premier critère','Deuxième plage de critères','Deuxième critère']},
'NB.SI':{scenario:'Dans A1:A10, compte combien de cellules contiennent exactement « Oui ».',args:['Plage à examiner','Critère recherché']},
'NB.SI.ENS':{scenario:'Compte les lignes avec « Oui » en A et un nombre supérieur à 10 en B.',args:['Première plage à examiner','Premier critère','Deuxième plage à examiner','Deuxième critère']},
'SI':{scenario:'Si A1 vaut 12, la formule affiche « OK » ; sinon elle affiche « Non ».',args:['Test logique (condition)','Résultat si VRAI','Résultat si FAUX']},
'SIERREUR':{scenario:'Si B1 vaut zéro, une division classique échoue. La formule affiche 0 au lieu d’une erreur.',args:['Expression à calculer','Résultat à afficher en cas d’erreur']},
'RECHERCHEX':{scenario:'E2 contient une référence produit ; la formule la cherche dans A2:A20 et renvoie le prix correspondant de B2:B20.',args:['Valeur à rechercher','Colonne ou ligne de recherche','Colonne ou ligne du résultat','Résultat si aucune correspondance']},
'RECHERCHEV':{scenario:'Cherche le code en E2 dans la première colonne de A2:C20 et renvoie la valeur de la 3e colonne.',args:['Valeur recherchée','Tableau de recherche','Numéro de colonne à renvoyer','Correspondance exacte (FAUX) ou approximative (VRAI)']},
'INDEX':{scenario:'Renvoie le troisième élément de la plage B2:B20.',args:['Plage contenant les valeurs','Position de la ligne']},
'EQUIV':{scenario:'Trouve la position de E2 dans A2:A20, avec correspondance exacte (0).',args:['Valeur recherchée','Plage de recherche','Type de correspondance']},
'FILTRE':{scenario:'Affiche les lignes de A2:C20 pour lesquelles la colonne B contient « Oui ».',args:['Tableau à filtrer','Condition de filtrage','Valeur si aucun résultat']},
'UNIQUE':{scenario:'Crée une liste sans doublons à partir des valeurs de A2:A20.',args:['Plage de valeurs']},
'GAUCHE':{scenario:'Si A1 contient « PARIS », le résultat est « PAR ».',args:['Texte source','Nombre de caractères à extraire']},
'DROITE':{scenario:'Si A1 contient « ABC1234 », le résultat est « 1234 ».',args:['Texte source','Nombre de caractères à extraire']},
'TEXTE.AVANT':{scenario:'Si A1 contient « nom@exemple.fr », renvoie « nom ».',args:['Texte source','Séparateur']},
'TEXTE.APRES':{scenario:'Si A1 contient « nom@exemple.fr », renvoie « exemple.fr ».',args:['Texte source','Séparateur']},
'ARRONDI':{scenario:'Si A1 vaut 12,345, la formule renvoie 12,35.',args:['Nombre à arrondir','Nombre de décimales']},
'MOYENNE':{scenario:'Si A1:A3 contient 10, 12 et 14, la moyenne vaut 12.',args:['Plage de valeurs numériques']},
'VPM':{scenario:'Calcule la mensualité approximative d’un prêt de 200 000 € sur 20 ans à 5 % annuel (hors assurance).',args:['Taux d’intérêt par période','Nombre de mensualités','Capital emprunté (négatif pour résultat positif)']},
'DATEDIF':{scenario:'Calcule le nombre de mois entiers entre les dates de A1 et B1.',args:['Date de début','Date de fin','Unité : « y », « m », « d »…']},
'NB.JOURS.OUVRES':{scenario:'Compte les jours du lundi au vendredi entre A1 et B1, hors jours fériés facultatifs.',args:['Date de début','Date de fin']}
};
function splitExcelArgs(s){let a=[],cur='',depth=0,quote=false;for(let i=0;i<s.length;i++){let c=s[i];if(c==='"'){if(quote&&s[i+1]==='"'){cur+='""';i++;continue}quote=!quote}if(!quote&&c==='(')depth++;if(!quote&&c===')')depth--;if(!quote&&c===';'&&depth===0){a.push(cur.trim());cur='';continue}cur+=c}if(cur.trim())a.push(cur.trim());return a}
function excelParts(formula){let match=formula.match(/^=([^()]+)\((.*)\)$/);if(!match)return {name:'',args:[],tail:''};let body=match[2],level=0,quote=false,stop=-1;for(let i=0;i<body.length;i++){let c=body[i];if(c==='"')quote=!quote;if(!quote&&c==='(')level++;if(!quote&&c===')'&&level===0){stop=i;break}if(!quote&&c===')')level--}return {name:match[1],args:splitExcelArgs(body),tail:''}}
function excelArgumentLabel(value,i){if(/^\"/.test(value))return 'Texte ou critère';if(/^[A-Z]+\d+:[A-Z]+\d+$/i.test(value))return 'Plage de cellules';if(/^\$?[A-Z]+\$?\d+$/i.test(value))return 'Référence de cellule';if(/^[\d.,%-]+$/.test(value))return 'Nombre ou paramètre';if(/^[A-Z]+\(/i.test(value))return 'Expression ou fonction imbriquée';return 'Argument '+(i+1)}
function excelDetail(i){let x=excelData[i],guide=excelGuides[x[1]]||{},parsed=excelParts(x[3]),labels=parsed.args.map((a,j)=>(guide.args||[])[j]||excelArgumentLabel(a,j));let fields=parsed.args.map((a,j)=>`<label for="excelField-${i}-${j}">${j+1}. ${esc(labels[j])}</label><input id="excelField-${i}-${j}" data-arg="${j}" value="${esc(a)}" spellcheck="false" autocapitalize="off">`).join('');return `<details class="excel-detail"><summary>📖 Explication, arguments et exemple</summary><h4>À quoi sert cette formule ?</h4><p>${esc(x[2])}</p><h4>Comprendre les arguments</h4>${parsed.args.length?parsed.args.map((a,j)=>`<div class="excel-arg"><strong>${j+1}. ${esc(labels[j])}</strong><br><code>${esc(a)}</code></div>`).join(''):'<p class="excel-note">Cette fonction ne nécessite aucun argument.</p>'}<h4>Exemple concret</h4><div class="excel-scenario">${esc(guide.scenario||('Exemple prêt à adapter : '+x[3]+' — '+x[2]+' Remplace les références de cellules par celles de ton fichier.'))}</div><div class="excel-builder"><strong>🛠️ Construire ma formule</strong><p class="excel-note">Modifie les arguments ci-dessous puis copie la formule obtenue.</p>${fields}<div class="excel-result" id="excelBuilt-${i}">${esc(x[3])}</div><button class="btn" type="button" data-buildcopy="${i}">⧉ Copier ma formule</button></div><p class="excel-note">Les arguments et résultats dépendent de tes données. Vérifie la formule dans ta version d’Excel.</p></details>`}
function excelBuild(i){let card=document.querySelector(`[data-excel-index="${i}"]`);if(!card)return;let args=[...card.querySelectorAll('[data-arg]')].map(n=>n.value);let x=excelData[i],name=x[1],formula=args.length?'='+name+'('+args.join(';')+')':x[3];card.querySelector('#excelBuilt-'+i).textContent=formula;return formula}
function drawExcel(){let q=excelNormalize(excelQuery.trim());let rows=excelData.map((x,i)=>({x,i})).filter(({x})=>(excelCategory==='Toutes'||x[0]===excelCategory)&&(!q||excelNormalize(x.join(' ')).includes(q)));$('#excelFilters').innerHTML=excelCategories.map((c,i)=>`<button type="button" class="${c===excelCategory?'selected':''}" onclick="excelSelectCategory(excelCategories[${i}])">${esc(c)}</button>`).join('');$('#excelCount').textContent=`${rows.length} formule${rows.length>1?'s':''} trouvée${rows.length>1?'s':''} · ${excelData.length} dans le répertoire`;$('#excelResults').innerHTML=rows.map(({x,i})=>`<article class="excel-card" data-excel-index="${i}"><div class="excel-top"><span class="excel-name">${esc(x[1])}</span><span class="excel-cat">${esc(x[0])}</span></div><p>${esc(x[2])}</p><code class="excel-code">${esc(x[3])}</code><button class="btn" type="button" data-formula="${esc(x[3])}">⧉ Copier la formule</button>${excelDetail(i)}</article>`).join('')||'<div class="excel-empty">Aucune formule trouvée. Essaie un autre mot-clé.</div>';$('#excelResults').querySelectorAll('[data-formula]').forEach(b=>b.addEventListener('click',()=>copyText(b.dataset.formula)));$('#excelResults').querySelectorAll('[data-excel-index]').forEach(card=>{let i=Number(card.dataset.excelIndex);card.querySelectorAll('[data-arg]').forEach(inp=>inp.addEventListener('input',()=>excelBuild(i)));card.querySelector('[data-buildcopy]').addEventListener('click',()=>copyText(excelBuild(i)))})}


// Répertoire DAX hors ligne : exemples Power BI en noms de fonctions anglais.
const daxData=[["Agrégation","SUM","Additionne une colonne numérique.","SUM(Ventes[Montant])","Totalise le montant de toutes les ventes.",["Colonne numérique"]],["Agrégation","SUMX","Évalue une expression pour chaque ligne puis additionne.","SUMX(Ventes, Ventes[Quantite] * Ventes[PrixUnitaire])","Calcule le chiffre d’affaires à partir de la quantité et du prix de chaque vente.",["Table","Expression par ligne"]],["Agrégation","AVERAGE","Calcule la moyenne d’une colonne.","AVERAGE(Ventes[Montant])","Calcule le montant moyen des ventes.",["Colonne numérique"]],["Agrégation","AVERAGEX","Calcule la moyenne d’une expression évaluée ligne par ligne.","AVERAGEX(Ventes, Ventes[Quantite] * Ventes[PrixUnitaire])","Calcule le panier moyen par ligne de vente.",["Table","Expression"]],["Agrégation","MIN","Retourne le minimum d’une colonne.","MIN(Ventes[Montant])","Trouve la vente la plus faible.",["Colonne"]],["Agrégation","MAX","Retourne le maximum d’une colonne.","MAX(Ventes[Montant])","Trouve la vente la plus élevée.",["Colonne"]],["Agrégation","MINX","Retourne le minimum d’une expression ligne par ligne.","MINX(Ventes, Ventes[Quantite] * Ventes[PrixUnitaire])","Trouve le plus petit total de ligne.",["Table","Expression"]],["Agrégation","MAXX","Retourne le maximum d’une expression ligne par ligne.","MAXX(Ventes, Ventes[Quantite] * Ventes[PrixUnitaire])","Trouve le plus grand total de ligne.",["Table","Expression"]],["Comptage","COUNT","Compte les valeurs numériques non vides.","COUNT(Ventes[Quantite])","Compte les lignes où Quantite contient un nombre.",["Colonne"]],["Comptage","COUNTA","Compte les valeurs non vides.","COUNTA(Clients[Nom])","Compte les noms renseignés.",["Colonne"]],["Comptage","COUNTROWS","Compte les lignes d’une table.","COUNTROWS(Ventes)","Compte les lignes de ventes dans le contexte courant.",["Table"]],["Comptage","DISTINCTCOUNT","Compte les valeurs distinctes non vides et inclut BLANK.","DISTINCTCOUNT(Ventes[ClientID])","Compte les clients distincts présents dans les ventes.",["Colonne"]],["Comptage","COUNTX","Compte les résultats numériques non vides d’une expression.","COUNTX(Ventes, Ventes[Quantite] * Ventes[PrixUnitaire])","Compte les lignes dont le calcul retourne un nombre.",["Table","Expression"]],["Filtres","CALCULATE","Évalue une expression dans un contexte de filtre modifié.","CALCULATE(SUM(Ventes[Montant]), Ventes[Pays] = \"France\")","Calcule les ventes réalisées en France.",["Expression","Filtre"]],["Filtres","FILTER","Retourne les lignes répondant à une condition.","FILTER(Ventes, Ventes[Montant] > 100)","Ne garde que les ventes de plus de 100.",["Table","Condition"]],["Filtres","ALL","Supprime les filtres sur une table ou colonne.","ALL(Ventes[Pays])","Ignore le filtre sur le pays pour un calcul de total.",["Table ou colonne"]],["Filtres","ALLSELECTED","Conserve les sélections externes en ajustant le contexte de la requête.","ALLSELECTED(Ventes[Pays])","Sert à calculer un pourcentage du total visible dans un visuel.",["Table ou colonne"]],["Filtres","ALLEXCEPT","Retire les filtres d’une table sauf ceux de colonnes indiquées.","ALLEXCEPT(Ventes, Ventes[Pays])","Garde le filtre pays tout en ignorant les autres filtres de Ventes.",["Table","Colonne conservée"]],["Filtres","REMOVEFILTERS","Efface les filtres indiqués.","REMOVEFILTERS(Ventes[Pays])","Calcule un total sans filtre pays dans CALCULATE.",["Table ou colonne"]],["Filtres","KEEPFILTERS","Combine le filtre ajouté avec les filtres existants.","KEEPFILTERS(Ventes[Pays] = \"France\")","À utiliser dans CALCULATE pour intersecter le filtre France.",["Expression de filtre"]],["Filtres","VALUES","Retourne les valeurs distinctes visibles d’une colonne.","VALUES(Clients[Pays])","Liste les pays visibles dans le contexte courant.",["Colonne"]],["Filtres","SELECTEDVALUE","Retourne la valeur unique sélectionnée, sinon un repli.","SELECTEDVALUE(Clients[Pays], \"Tous\")","Affiche le pays choisi dans un segment ou « Tous ».",["Colonne","Valeur alternative"]],["Filtres","HASONEVALUE","Vérifie si une seule valeur distincte est visible.","HASONEVALUE(Clients[Pays])","Teste si un seul pays est sélectionné.",["Colonne"]],["Relations","RELATED","Récupère une valeur liée via une relation existante.","RELATED(Produits[Catégorie])","Dans une colonne calculée de Ventes, récupère la catégorie du produit lié.",["Colonne liée"]],["Relations","RELATEDTABLE","Retourne les lignes associées dans une table liée.","RELATEDTABLE(Ventes)","Depuis Clients, retrouve les ventes du client courant.",["Table liée"]],["Relations","LOOKUPVALUE","Recherche une valeur à partir d’une ou plusieurs correspondances.","LOOKUPVALUE(Produits[Prix], Produits[Code], Ventes[CodeProduit])","Dans une colonne calculée de Ventes, cherche le prix du code produit.",["Colonne résultat","Colonne de recherche","Valeur cherchée"]],["Relations","USERELATIONSHIP","Active temporairement une relation existante dans CALCULATE.","USERELATIONSHIP(Ventes[DateLivraison], Calendrier[Date])","Dans CALCULATE, utilise la date de livraison au lieu de la relation active.",["Colonne 1","Colonne 2"]],["Relations","CROSSFILTER","Change la direction de filtrage d’une relation dans un calcul.","CROSSFILTER(Ventes[ClientID], Clients[ClientID], BOTH)","Dans CALCULATE, applique temporairement un filtrage bidirectionnel.",["Colonne 1","Colonne 2","Direction"]],["Logique","IF","Retourne une valeur selon une condition.","IF(Ventes[Montant] > 100, \"Élevé\", \"Standard\")","Classe les ventes en deux catégories dans une colonne calculée.",["Condition","Si vrai","Si faux"]],["Logique","SWITCH","Compare une expression à plusieurs cas.","SWITCH(TRUE(), [CA] > 10000, \"Fort\", [CA] > 5000, \"Moyen\", \"Faible\")","Classe une mesure CA selon des seuils.",["Expression","Cas 1","Résultat 1","Cas 2","Résultat 2","Sinon"]],["Logique","AND","Vérifie que deux conditions sont vraies.","AND(Ventes[Montant] > 100, Ventes[Quantite] > 2)","Teste deux critères simultanément.",["Condition 1","Condition 2"]],["Logique","OR","Vérifie qu’au moins une condition est vraie.","OR(Ventes[Montant] > 100, Ventes[Quantite] > 2)","Teste si une vente est importante par montant ou quantité.",["Condition 1","Condition 2"]],["Logique","NOT","Inverse un résultat logique.","NOT(ISBLANK(Ventes[Montant]))","Teste qu’un montant n’est pas vide.",["Expression logique"]],["Logique","COALESCE","Retourne la première expression non vide.","COALESCE([CA], 0)","Affiche 0 si la mesure CA est vide.",["Expression 1","Valeur de secours"]],["Logique","ISBLANK","Teste si une expression est vide.","ISBLANK([CA])","Détecte les mesures CA sans résultat.",["Expression"]],["Texte","CONCATENATE","Assemble deux chaînes de texte.","CONCATENATE(Clients[Prénom], Clients[Nom])","Concatène deux champs texte (sans espace ajouté).",["Texte 1","Texte 2"]],["Texte","CONCATENATEX","Assemble les valeurs d’une table avec séparateur.","CONCATENATEX(VALUES(Clients[Pays]), Clients[Pays], \", \")","Affiche les pays sélectionnés séparés par une virgule.",["Table","Expression","Séparateur"]],["Texte","LEFT","Extrait des caractères à gauche.","LEFT(Clients[Code], 3)","Extrait les trois premiers caractères d’un code.",["Texte","Nombre de caractères"]],["Texte","RIGHT","Extrait des caractères à droite.","RIGHT(Clients[Code], 2)","Extrait les deux derniers caractères d’un code.",["Texte","Nombre de caractères"]],["Texte","MID","Extrait une partie d’un texte.","MID(Clients[Code], 2, 3)","Extrait trois caractères à partir du deuxième.",["Texte","Position","Longueur"]],["Texte","LEN","Retourne la longueur d’un texte.","LEN(Clients[Code])","Compte les caractères d’un code.",["Texte"]],["Texte","SEARCH","Trouve une sous-chaîne sans tenir compte de la casse.","SEARCH(\"@\", Clients[Email], 1, 0)","Trouve la position du @ dans un e-mail.",["Texte cherché","Texte source","Début","Si absent"]],["Texte","SUBSTITUTE","Remplace une portion de texte.","SUBSTITUTE(Clients[Code], \"-\", \"\")","Retire les tirets d’un code.",["Texte","Ancien texte","Nouveau texte"]],["Texte","FORMAT","Transforme une valeur en texte formaté.","FORMAT([CA], \"#,##0.00 €\")","Affiche un montant formaté en texte ; à éviter pour une mesure numérique à agréger.",["Valeur","Format"]],["Dates","TODAY","Retourne la date du jour.","TODAY()","Utilise la date actuelle pour calculer une ancienneté.",[]],["Dates","NOW","Retourne date et heure actuelles.","NOW()","Affiche la date et l’heure courantes.",[]],["Dates","YEAR","Extrait l’année d’une date.","YEAR(Ventes[Date])","Extrait l’année de la vente.",["Date"]],["Dates","MONTH","Extrait le mois d’une date.","MONTH(Ventes[Date])","Extrait le numéro de mois.",["Date"]],["Dates","DAY","Extrait le jour du mois.","DAY(Ventes[Date])","Extrait le numéro du jour.",["Date"]],["Dates","DATEDIFF","Calcule l’écart entre deux dates dans une unité.","DATEDIFF(Ventes[DateCommande], Ventes[DateLivraison], DAY)","Calcule les jours entre commande et livraison.",["Date début","Date fin","Unité"]],["Dates","DATE","Construit une date à partir de trois nombres.","DATE(2026, 10, 22)","Construit une date pour une mesure ou colonne.",["Année","Mois","Jour"]],["Dates","EOMONTH","Retourne le dernier jour du mois décalé.","EOMONTH(TODAY(), 0)","Obtient le dernier jour du mois en cours.",["Date de départ","Décalage en mois"]],["Time intelligence","TOTALYTD","Calcule un cumul depuis le début de l’année.","TOTALYTD([CA], Calendrier[Date])","Calcule le CA cumulé annuel ; nécessite une table de dates adaptée.",["Expression","Colonne date"]],["Time intelligence","DATESYTD","Retourne les dates depuis le début de l’année.","DATESYTD(Calendrier[Date])","Sert de filtre pour un cumul annuel.",["Colonne date"]],["Time intelligence","SAMEPERIODLASTYEAR","Décale la période sélectionnée d’un an.","SAMEPERIODLASTYEAR(Calendrier[Date])","Dans CALCULATE, compare le CA à la même période N-1.",["Colonne date"]],["Time intelligence","DATEADD","Décale un ensemble de dates.","DATEADD(Calendrier[Date], -1, MONTH)","Dans CALCULATE, calcule le mois précédent.",["Dates","Nombre de périodes","Unité"]],["Time intelligence","DATESINPERIOD","Retourne une période glissante.","DATESINPERIOD(Calendrier[Date], MAX(Calendrier[Date]), -12, MONTH)","Filtre sur les douze derniers mois.",["Dates","Date de fin","Nombre","Unité"]],["Time intelligence","PREVIOUSMONTH","Retourne les dates du mois précédent.","PREVIOUSMONTH(Calendrier[Date])","Dans CALCULATE, calcule le CA du mois précédent.",["Colonne date"]],["Time intelligence","STARTOFMONTH","Retourne le début du mois du contexte.","STARTOFMONTH(Calendrier[Date])","Récupère la première date du mois courant.",["Colonne date"]],["Time intelligence","ENDOFMONTH","Retourne la fin du mois du contexte.","ENDOFMONTH(Calendrier[Date])","Récupère la dernière date du mois courant.",["Colonne date"]],["Tables","DISTINCT","Retourne les valeurs ou lignes distinctes.","DISTINCT(Clients[Pays])","Produit une liste des pays uniques.",["Colonne ou table"]],["Tables","ADDCOLUMNS","Ajoute une colonne calculée à une table virtuelle.","ADDCOLUMNS(VALUES(Clients[Pays]), \"CA\", [CA])","Ajoute la mesure CA à chaque pays.",["Table","Nom de colonne","Expression"]],["Tables","SUMMARIZE","Regroupe une table selon des colonnes.","SUMMARIZE(Ventes, Ventes[Pays])","Produit une table avec un enregistrement par pays.",["Table","Colonne de regroupement"]],["Tables","SUMMARIZECOLUMNS","Regroupe des colonnes et calcule des expressions.","SUMMARIZECOLUMNS(Ventes[Pays], \"CA\", [CA])","Construit un tableau CA par pays.",["Colonne de regroupement","Nom mesure","Expression"]],["Tables","TOPN","Retourne les N premières lignes selon un classement.","TOPN(5, Produits, [CA], DESC)","Récupère les cinq meilleurs produits selon CA.",["Nombre de lignes","Table","Expression de tri","Ordre"]],["Tables","RANKX","Classe des éléments selon une expression.","RANKX(ALL(Produits[Nom]), [CA], , DESC, DENSE)","Classe les produits selon leur CA.",["Table","Expression","Valeur (optionnelle)","Ordre","Gestion des égalités"]],["Tables","GENERATESERIES","Crée une série de nombres.","GENERATESERIES(1, 10, 1)","Crée une table virtuelle de 1 à 10.",["Début","Fin","Pas"]],["Contexte","ISINSCOPE","Teste si une colonne est au niveau de regroupement courant.","ISINSCOPE(Produits[Catégorie])","Adapte une mesure selon le niveau d’une matrice.",["Colonne"]],["Contexte","ISCROSSFILTERED","Teste un filtrage direct ou indirect.","ISCROSSFILTERED(Clients[Pays])","Détecte si le pays subit un filtre.",["Colonne ou table"]],["Contexte","ISFILTERED","Teste si une colonne est directement filtrée.","ISFILTERED(Clients[Pays])","Détecte un filtre direct sur le pays.",["Colonne ou table"]],["Contexte","EARLIER","Accède à un contexte de ligne externe dans des colonnes calculées.","EARLIER(Ventes[Montant])","Fonction historique utile dans certains calculs imbriqués ; VAR est souvent préférable.",["Colonne"]],["Contexte","VAR / RETURN","Définit une variable puis renvoie une expression.","VAR Total = SUM(Ventes[Montant]) RETURN Total * 0.2","Crée une mesure représentant 20 % des ventes.",["Expression de la variable","Expression retournée"]],["Mathématiques","DIVIDE","Divise deux valeurs avec résultat alternatif si zéro.","DIVIDE([Marge], [CA], 0)","Calcule un taux de marge sans erreur de division par zéro.",["Numérateur","Dénominateur","Valeur si zéro"]],["Mathématiques","ABS","Renvoie la valeur absolue.","ABS([Écart])","Ignore le signe d’un écart.",["Nombre"]],["Mathématiques","ROUND","Arrondit au nombre de décimales choisi.","ROUND([CA], 2)","Arrondit une mesure CA à deux décimales.",["Nombre","Décimales"]],["Mathématiques","INT","Arrondit à l’entier inférieur.","INT([CA])","Conserve la partie entière inférieure.",["Nombre"]],["Mathématiques","MOD","Renvoie le reste d’une division.","MOD(Ventes[Quantite], 2)","Teste la parité d’une quantité.",["Nombre","Diviseur"]],["Mathématiques","POWER","Élève un nombre à une puissance.","POWER(2, 3)","Calcule 2 puissance 3.",["Base","Exposant"]],["Mathématiques","SQRT","Calcule une racine carrée.","SQRT(81)","Calcule la racine de 81.",["Nombre"]]];
const daxCategories=['Toutes',...new Set(daxData.map(x=>x[0]))];let daxCategory='Toutes',daxQuery='';
function dax(){daxCategory='Toutes';daxQuery='';content(`<section class="dax-hero"><div class="dax-mark"><svg class="brand-pbi" viewBox="0 0 40 40" aria-hidden="true"><rect x="4" y="20" width="6" height="15" rx="2" fill="#E4A900"/><rect x="12" y="13" width="7" height="22" rx="2" fill="#F2C811"/><rect x="21" y="5" width="7" height="30" rx="2" fill="#F2C811"/><rect x="30" y="12" width="6" height="23" rx="2" fill="#D2A800"/></svg></div><h2>Formules DAX</h2><p>Power BI · ${daxData.length} fonctions et modèles · Exemples concrets et constructeur interactif</p></section><input class="search dax-search" id="daxSearch" type="search" placeholder="⌕  Rechercher : CALCULATE, dates, filtre…" aria-label="Rechercher une formule DAX" autocomplete="off"><div class="dax-filter" id="daxFilters"></div><div class="dax-count" id="daxCount"></div><div id="daxResults"></div><p class="dax-note">Bibliothèque pratique, non exhaustive. DAX utilise les noms de fonctions anglais. Les exemples utilisent des virgules comme séparateurs ; selon les paramètres régionaux de Power BI, il peut falloir les remplacer par des points-virgules. Les tables et mesures sont fictives : adapte-les à ton modèle. Les fonctions peuvent nécessiter un contexte de ligne, de filtre ou une table de dates appropriée.</p>`);$('#daxSearch').addEventListener('input',e=>{daxQuery=e.target.value;drawDax()});drawDax()}
function daxSelectCategory(cat){daxCategory=cat;drawDax()}
function daxSplitArgs(body){let a=[],cur='',depth=0,quote=false;for(let i=0;i<body.length;i++){const c=body[i];if(c==='"'){if(quote&&body[i+1]==='"'){cur+='""';i++;continue}quote=!quote}if(!quote&&c==='(')depth++;if(!quote&&c===')')depth--;if(!quote&&c===','&&depth===0){a.push(cur.trim());cur='';continue}cur+=c}if(cur.trim())a.push(cur.trim());return a}
function daxParts(formula){const m=formula.match(/^([A-Za-z][A-Za-z0-9.]*)\((.*)\)$/s);return m?{name:m[1],args:daxSplitArgs(m[2])}:{name:'',args:[]}}
function daxDetail(i){const x=daxData[i],parts=daxParts(x[3]),labels=x[5];let fields=parts.args.map((a,j)=>`<label for="daxField-${i}-${j}">${j+1}. ${esc(labels[j]||'Argument '+(j+1))}</label><input id="daxField-${i}-${j}" data-daxarg="${j}" value="${esc(a)}" spellcheck="false" autocapitalize="off">`).join('');return `<details class="dax-detail"><summary>📖 Explication, arguments et exemple</summary><h4>À quoi sert cette fonction ?</h4><p>${esc(x[2])}</p><h4>Arguments</h4>${parts.args.length?parts.args.map((a,j)=>`<div class="dax-arg"><strong>${j+1}. ${esc(labels[j]||'Argument '+(j+1))}</strong><div><code>${esc(a)}</code></div></div>`).join(''):'<p class="dax-note">Cette fonction ne prend aucun argument.</p>'}<h4>Exemple concret</h4><div class="dax-scenario">${esc(x[4])}</div><div class="dax-builder"><strong>🛠️ Construire ma formule</strong><p class="dax-note">Modifie les arguments ci-dessous. Le constructeur assemble la syntaxe mais ne valide pas ton modèle Power BI.</p>${fields}<div class="dax-result" id="daxBuilt-${i}">${esc(x[3])}</div><button class="btn" type="button" data-daxcopy="${i}">⧉ Copier ma formule</button></div></details>`}
function daxBuild(i){const card=document.querySelector(`[data-dax-index="${i}"]`);if(!card)return '';const x=daxData[i],p=daxParts(x[3]);const args=[...card.querySelectorAll('[data-daxarg]')].map(n=>n.value);const result=p.name?p.name+'('+args.join(', ')+')':x[3];card.querySelector('#daxBuilt-'+i).textContent=result;return result}
function drawDax(){const q=excelNormalize(daxQuery.trim());const matches=daxData.map((x,i)=>({x,i})).filter(({x})=>(daxCategory==='Toutes'||x[0]===daxCategory)&&(!q||excelNormalize(x.slice(0,5).join(' ')).includes(q)));$('#daxFilters').innerHTML=daxCategories.map((c,i)=>`<button type="button" class="${c===daxCategory?'selected':''}" onclick="daxSelectCategory(daxCategories[${i}])">${esc(c)}</button>`).join('');$('#daxCount').textContent=`${matches.length} résultat${matches.length>1?'s':''} · ${daxData.length} entrées dans le répertoire`;$('#daxResults').innerHTML=matches.map(({x,i})=>`<article class="dax-card" data-dax-index="${i}"><div class="excel-top"><strong class="dax-name">${esc(x[1])}</strong><span class="dax-cat">${esc(x[0])}</span></div><p>${esc(x[2])}</p><code class="dax-code">${esc(x[3])}</code><button class="btn" type="button" data-daxformula="${esc(x[3])}">⧉ Copier l’exemple</button>${daxDetail(i)}</article>`).join('')||'<p class="dax-note">Aucun résultat. Essaie un autre mot-clé.</p>';$('#daxResults').querySelectorAll('[data-daxformula]').forEach(b=>b.addEventListener('click',()=>copyText(b.dataset.daxformula)));$('#daxResults').querySelectorAll('[data-dax-index]').forEach(card=>{const i=Number(card.dataset.daxIndex);card.querySelectorAll('[data-daxarg]').forEach(inp=>inp.addEventListener('input',()=>daxBuild(i)));card.querySelector('[data-daxcopy]').addEventListener('click',()=>copyText(daxBuild(i)))})}



// V10 travel planner: data stays on this device; explicit JSON backup/restore.
let travelId=null,travelTab='planning',travelDay=0;

// Balades moto : données locales, carte OSM, routage routier OSRM public (best effort).
let motoMap=null,motoLayer=null,motoPins=[],motoRoute=null,motoRequest=0,motoSelected=null;
const motoSaved=()=>get('moto_rides_v1',[]);
function motoId(){return crypto.randomUUID?crypto.randomUUID():String(Date.now())+Math.random()}
function moto(){motoSelected=null;pvOpen()}

/* Roadtrip Moto GPS v2.8.34: isolated local tracker, no change to existing trip planner. */
let motoGPSWatch=null,motoGPSMap=null,motoGPSMarker=null,motoGPSLine=null,motoGPSPoints=[],motoGPSStartedAt=0,motoGPSLastSpeed=0,motoGPSAngle=0,motoGPSLeft=0,motoGPSRight=0,motoGPSZero=null,motoGPSMotion=null,motoGPSLastFix=null;
let motoGPSRouteLine=null,motoGPSDestinationMarker=null,motoGPSCurrentDestination=null;
/* Camera navigation is independent of ride recording. */
let motoGPSNavWatch=null,motoGPSNavMode='follow',motoGPSNavHeading=null,motoGPSNavFix=null,motoGPSNavManualZoom=false,motoGPSNavInternal=false,motoGPSRoutePoints=[],motoGPSStableAngle=null,motoGPSStableCount=0;

/* Carte moderne (MapLibre GL, vectorielle, rotation native) pour le GPS moto.
   Repli automatique sur la carte classique (Leaflet) si le chargement échoue. */
const MOTO_GL_VERSION='4.7.1',MOTO_GL_STYLE='https://tiles.openfreemap.org/styles/liberty';
let motoGL=null,motoGLReady=false,motoGLMarker=null,motoGLDestMarker=null,motoWakeLock=null;
function motoGLSupported(){try{const c=document.createElement('canvas');return !!(c.getContext('webgl2')||c.getContext('webgl'))}catch(e){return false}}
function motoGLEnabled(){return motoGLSupported()}
function motoMapActive(){return !!(motoGL||motoGPSMap)}
function motoLoadMapLibre(){return new Promise((resolve,reject)=>{
 if(window.maplibregl)return resolve();
 const base='https://unpkg.com/maplibre-gl@'+MOTO_GL_VERSION+'/dist/';
 let css=document.getElementById('moto-maplibre-css');if(!css){css=document.createElement('link');css.id='moto-maplibre-css';css.rel='stylesheet';css.href=base+'maplibre-gl.css';document.head.appendChild(css)}
 const old=document.getElementById('moto-maplibre-js');if(old)old.remove();
 const s=document.createElement('script');s.id='moto-maplibre-js';s.src=base+'maplibre-gl.js';
 const fail=e=>{clearTimeout(timer);s.remove();css.remove();reject(e||Error('Carte indisponible'))};
 const timer=setTimeout(()=>fail(Error('Délai dépassé')),12000);
 s.onload=()=>{clearTimeout(timer);window.maplibregl?resolve():fail()};s.onerror=()=>fail();
 document.head.appendChild(s)})}
function motoGLLine(points){return {type:'Feature',properties:{},geometry:{type:'LineString',coordinates:points.map(p=>[p[1],p[0]])}}}
function motoGLDestroy(){try{motoGLMarker?.remove();motoGLDestMarker?.remove();motoGL?.remove()}catch(e){}motoGL=null;motoGLReady=false;motoGLMarker=null;motoGLDestMarker=null}
function motoGLInit(){return new Promise((resolve,reject)=>{
 const host=document.getElementById('moto-gps-map');if(!host)return resolve();
 motoGLDestroy();host.replaceChildren();
 let map,done=false;
 const fail=e=>{if(done)return;done=true;clearTimeout(timer);reject(e)};
 const timer=setTimeout(()=>fail(Error('Chargement de la carte trop long')),12000);
 try{map=new maplibregl.Map({container:host,style:MOTO_GL_STYLE,center:[2.35,48.85],zoom:12,attributionControl:false,touchPitch:false,maxPitch:70,fadeDuration:0})}catch(e){return fail(e)}
 motoGL=map;
 try{map.addControl(new maplibregl.AttributionControl({compact:true}))}catch(e){}
 map.on('error',e=>{if(!done&&!map.isStyleLoaded())fail(e.error||Error('Style indisponible'))});
 map.on('dragstart',()=>{motoGPSNavMode='free';motoGPSNavButtons()});
 map.on('rotatestart',e=>{if(e.originalEvent){motoGPSNavMode='free';motoGPSNavButtons()}});
 map.on('zoomstart',e=>{if(e.originalEvent){motoGPSNavManualZoom=true;motoGPSNavMode='free';motoGPSNavButtons()}});
 map.on('load',()=>{if(done)return;done=true;clearTimeout(timer);
  try{
   const line=(id,color,w,cas)=>{map.addSource(id,{type:'geojson',data:motoGLLine([])});
    if(cas)map.addLayer({id:id+'-casing',type:'line',source:id,layout:{'line-cap':'round','line-join':'round'},paint:{'line-color':'#ffffff','line-width':w+4,'line-opacity':.9}});
    map.addLayer({id:id+'-line',type:'line',source:id,layout:{'line-cap':'round','line-join':'round'},paint:{'line-color':color,'line-width':w}})};
   line('moto-route','#168bff',7,true);line('moto-trace','#ff8a1f',5,false);
  }catch(e){return reject(e)}
  motoGLReady=true;motoGPSNavButtons();motoGPSNavStart();resolve()})})}
async function motoGPSInitMap(){
 if(!document.getElementById('moto-gps-map'))return;
 if(motoGLEnabled()){
  try{await motoLoadMapLibre();if(!document.getElementById('moto-gps-map'))return;await motoGLInit();return}
  catch(e){console.warn('Carte moderne indisponible :',e&&e.message);motoGLDestroy();const h=document.getElementById('moto-gps-map');if(h)h.replaceChildren('Chargement de la carte…');toast('Carte moderne indisponible : carte classique')}
 }
 return motoGPSInitLeaflet();
}
function motoMapMarker(ll){
 if(motoGL){if(!motoGLReady)return;if(!motoGLMarker){const el=document.createElement('div');el.className='moto-gl-dot';motoGLMarker=new maplibregl.Marker({element:el}).setLngLat([ll[1],ll[0]]).addTo(motoGL)}else motoGLMarker.setLngLat([ll[1],ll[0]]);return}
 if(!motoGPSMap)return;if(!motoGPSMarker)motoGPSMarker=L.circleMarker(ll,{radius:9,color:'#fff',weight:3,fillColor:'#278aff',fillOpacity:1}).addTo(motoGPSMap);else motoGPSMarker.setLatLng(ll)}
function motoMapTrace(points){
 if(motoGL){if(motoGLReady)motoGL.getSource('moto-trace')?.setData(motoGLLine(points));return}
 motoGPSLine?.setLatLngs(points)}
function motoMapDestination(ll){
 if(motoGL){if(!motoGLReady)return;if(motoGLDestMarker)motoGLDestMarker.setLngLat([ll[1],ll[0]]);else motoGLDestMarker=new maplibregl.Marker({color:'#e5322d'}).setLngLat([ll[1],ll[0]]).addTo(motoGL);return}
 if(!motoGPSMap)return;if(motoGPSDestinationMarker)motoGPSDestinationMarker.setLatLng(ll);else motoGPSDestinationMarker=L.marker(ll).addTo(motoGPSMap)}
function motoMapView(ll,zoom){if(motoGL){if(motoGLReady)motoGL.jumpTo({center:[ll[1],ll[0]],zoom});return}motoGPSMap?.setView(ll,zoom)}
function motoMapRoute(points){
 if(motoGL){if(!motoGLReady)return;motoGL.getSource('moto-route')?.setData(motoGLLine(points));
  if(!motoGPSNavFix&&points.length>1){let w=180,s=90,e=-180,n=-90;for(const p of points){w=Math.min(w,p[1]);e=Math.max(e,p[1]);s=Math.min(s,p[0]);n=Math.max(n,p[0])}motoGL.fitBounds([[w,s],[e,n]],{padding:60,duration:0})}return}
 if(!motoGPSMap)return;if(motoGPSRouteLine)motoGPSRouteLine.setLatLngs(points);else motoGPSRouteLine=L.polyline(points,{color:'#168bff',weight:7,opacity:.95}).addTo(motoGPSMap)}
function motoMapClearRoute(){
 if(motoGL){if(motoGLReady)motoGL.getSource('moto-route')?.setData(motoGLLine([]));motoGLDestMarker?.remove();motoGLDestMarker=null;return}
 if(motoGPSMap&&motoGPSRouteLine)motoGPSMap.removeLayer(motoGPSRouteLine);if(motoGPSMap&&motoGPSDestinationMarker)motoGPSMap.removeLayer(motoGPSDestinationMarker)}
function motoGLCamera(immediate){
 const map=motoGL,fix=motoGPSNavFix;if(!map||!motoGLReady||!fix)return;
 const north=motoGPSNavMode==='north',angle=north?0:(motoGPSNavHeading??0);
 const zoom=motoGPSNavManualZoom?map.getZoom():motoGPSNavZoom(fix);
 const h=map.getContainer().clientHeight||600;
 map.easeTo({center:[fix.lng,fix.lat],zoom,bearing:angle,pitch:north?0:45,padding:{top:Math.round(h*.26),bottom:0,left:0,right:0},duration:immediate?0:900,easing:t=>t,essential:true})}
/* Écran maintenu allumé pendant le GPS (le suivi s'arrête si l'écran se verrouille sur iPhone). */
async function motoWakeOn(){try{if(navigator.wakeLock&&!motoWakeLock){motoWakeLock=await navigator.wakeLock.request('screen');motoWakeLock.addEventListener('release',()=>{motoWakeLock=null})}}catch(e){motoWakeLock=null}}
function motoWakeOff(){try{motoWakeLock?.release()}catch(e){}motoWakeLock=null}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&document.body.classList.contains('moto-gps-fullscreen'))motoWakeOn()});
function motoGPSBearing(a,b){const r=Math.PI/180,dl=(b.lng-a.lng)*r,y=Math.sin(dl)*Math.cos(b.lat*r),x=Math.cos(a.lat*r)*Math.sin(b.lat*r)-Math.sin(a.lat*r)*Math.cos(b.lat*r)*Math.cos(dl);return (Math.atan2(y,x)/r+360)%360}
function motoGPSNavButtons(){const n=document.getElementById('moto-gps-north'),r=document.getElementById('moto-gps-recenter');if(n){n.textContent=motoGPSNavMode==='north'?'↗ Suivi':'N ↑ Nord';n.setAttribute('aria-pressed',String(motoGPSNavMode==='north'))}if(r)r.hidden=motoGPSNavMode==='follow'&&!motoGPSNavManualZoom}
function motoGPSNavNorth(){motoGPSNavMode=motoGPSNavMode==='north'?'follow':'north';motoGPSNavManualZoom=false;motoGPSNavButtons();motoGPSNavRender(true)}
function motoGPSNavRecenter(){motoGPSNavMode='follow';motoGPSNavManualZoom=false;motoGPSNavButtons();motoGPSNavRender(true)}
function motoGPSNavTurnDistance(fix){if(motoGPSRoutePoints.length<3)return Infinity;let nearest=0,closest=Infinity;for(let i=0;i<motoGPSRoutePoints.length;i++){const p=motoGPSRoutePoints[i],d=motoDistance([fix.lat,fix.lng],p);if(d<closest){closest=d;nearest=i}}if(closest>.12)return Infinity;let traveled=0,prev=motoGPSRoutePoints[nearest];for(let i=nearest+1;i<motoGPSRoutePoints.length-1;i++){const next=motoGPSRoutePoints[i];traveled+=motoDistance(prev,next)*1000;prev=next;if(traveled>1300)break;const after=motoGPSRoutePoints[Math.min(i+2,motoGPSRoutePoints.length-1)];const before=motoGPSRoutePoints[Math.max(nearest,i-2)];let angle=Math.abs(((motoGPSBearing({lat:before[0],lng:before[1]},{lat:next[0],lng:next[1]})-motoGPSBearing({lat:next[0],lng:next[1]},{lat:after[0],lng:after[1]})+540)%360)-180);if(angle>40&&traveled>15)return traveled}return Infinity}
function motoGPSNavZoom(fix){const speed=fix.speed||0;let z=speed<8?17:speed<30?16.5:speed<70?15.8:speed<110?15:14.4;const turn=motoGPSNavTurnDistance(fix);if(turn<180)z=Math.max(z,17);else if(turn<450)z=Math.max(z,16.5);return z}
function motoGPSNavRender(immediate=false){
 if(motoGL){if(motoGPSNavMode!=='free')motoGLCamera(immediate);return}
 const map=motoGPSMap,fix=motoGPSNavFix;
 if(!map||!fix||motoGPSNavMode==='free')return;
 const pane=map.getPane('mapPane');if(!pane)return;
 const angle=motoGPSNavMode==='north'?0:(motoGPSNavHeading??0);
 // Keep Leaflet's internal transform untouched; rotation only (no scale) avoids
 // pushing the position marker below the screen when recentering.
 pane.style.rotate=(-angle)+'deg';pane.style.scale='1';
 pane.style.transformOrigin='50% 50%';
 pane.style.transition=immediate?'none':'rotate .65s ease-out';
 const zoom=motoGPSNavManualZoom?map.getZoom():motoGPSNavZoom(fix);
 const size=map.getSize();
 // Position the motorcycle near 63% of screen height, clear of telemetry.
 const offset=Math.min(size.y*.13,Math.max(0,size.y*.74-205));
 const rad=angle*Math.PI/180;
 const pt=map.project([fix.lat,fix.lng],zoom);
 const center=L.point(pt.x+offset*Math.sin(rad),pt.y-offset*Math.cos(rad));
 motoGPSNavInternal=true;
 map.setView(map.unproject(center,zoom),zoom,{animate:false});
 motoGPSNavInternal=false;
}
function motoGPSNavPosition(p){if(!motoMapActive()||!document.getElementById('moto-gps-map'))return;const c=p.coords;if(c.accuracy>100)return;const fix={lat:c.latitude,lng:c.longitude,speed:Number.isFinite(c.speed)&&c.speed>=0?c.speed*3.6:0};const prev=motoGPSNavFix;motoGPSNavFix=fix;
 let heading=Number.isFinite(c.heading)&&c.heading>=0?c.heading:null;if(heading===null&&prev&&fix.speed>6&&motoDistance([prev.lat,prev.lng],[fix.lat,fix.lng])>.008)heading=motoGPSBearing(prev,fix);
 if(heading!==null&&fix.speed>5){if(motoGPSNavHeading===null)motoGPSNavHeading=heading;else{const delta=((heading-motoGPSNavHeading+540)%360)-180;motoGPSNavHeading=(motoGPSNavHeading+Math.max(-35,Math.min(35,delta))*.35+360)%360}}
 motoMapMarker([fix.lat,fix.lng]);
 if(motoGPSWatch===null){motoGPSLastSpeed=fix.speed;motoGPSUpdate()}motoGPSNavRender()}
function motoGPSNavStart(){if(!navigator.geolocation)return; if(motoGPSNavWatch!==null)navigator.geolocation.clearWatch(motoGPSNavWatch);motoGPSNavWatch=navigator.geolocation.watchPosition(motoGPSNavPosition,()=>{}, {enableHighAccuracy:true,maximumAge:1000,timeout:15000})}
function motoGPSNavStop(){if(motoGPSNavWatch!==null)navigator.geolocation.clearWatch(motoGPSNavWatch);motoGPSNavWatch=null;motoGPSNavFix=null;motoGPSNavHeading=null;motoGPSNavManualZoom=false;motoGPSRoutePoints=[];motoGPSNavMode='follow'}
function motoGPSOpen(){
 document.body.classList.add('moto-gps-fullscreen');
 setHead('Roadtrip Moto','GPS et télémétrie · version test');
 content(`<div class="moto-gps-screen"><button class="moto-gps-exit" onclick="motoGPSLeave()">← Retour</button><div class="moto-gps-shell"><div id="moto-gps-map" class="moto-gps-map">Chargement de la carte…</div><div class="moto-gps-search"><div class="moto-gps-search-row"><input id="moto-gps-destination" type="search" placeholder="Où veux-tu aller ?" aria-label="Adresse de destination" onkeydown="if(event.key==='Enter')motoGPSFindDestination()"><button onclick="motoGPSFindDestination()" id="moto-gps-find">Chercher</button></div><div id="moto-gps-search-results" class="moto-gps-search-results" hidden></div><div id="moto-gps-route-summary" class="moto-gps-route-summary" hidden></div></div><div class="moto-gps-nav-controls"><button id="moto-gps-north" onclick="motoGPSNavNorth()" aria-label="Basculer orientation Nord">N ↑ Nord</button><button id="moto-gps-recenter" onclick="motoGPSNavRecenter()" aria-label="Recentrer sur la moto" hidden>◎ Recentrer</button></div><div class="moto-gps-panel"><div class="moto-gps-speed"><button class="moto-gps-lean" onclick="motoGPSCalibrate()" title="Toucher pour recalibrer"><small>Inclinaison ↻</small><strong id="moto-gps-angle">—</strong><span id="moto-gps-side">Capteur non activé</span></button><div><small>Vitesse GPS</small><strong id="moto-gps-speed">0</strong><small>km/h</small></div><div><small>Limitation</small><span class="moto-gps-limit" id="moto-gps-limit">—</span><small>Non disponible</small></div></div><div class="moto-gps-stats"><span id="moto-gps-distance">0,00 km</span><span id="moto-gps-duration">00:00</span><span id="moto-gps-max">Max 0 km/h</span></div><div class="moto-gps-actions"><button class="btn primary" id="moto-gps-start" onclick="motoGPSStart()">● Démarrer</button><button class="btn danger" id="moto-gps-stop" onclick="motoGPSStop()" disabled>■ Terminer et enregistrer</button></div><p class="small moto-gps-help">GPS et capteurs indicatifs. Gardez l'écran actif : le suivi en arrière-plan n'est pas garanti sur iPhone. Les limitations de vitesse et le guidage vocal ne sont pas disponibles dans cette première version. Ne manipulez pas l'écran en roulant. Cartes © OpenStreetMap, OpenMapTiles, OpenFreeMap.</p></div></div>`);
 motoWakeOn();
 motoGPSInitMap();
}
async function motoGPSInitLeaflet(){try{await motoLoadLeaflet();if(!document.getElementById('moto-gps-map'))return;if(motoGPSMap){motoGPSMap.remove();motoGPSMap=null}motoGPSMap=L.map('moto-gps-map',{zoomControl:false,zoomSnap:0.1,zoomDelta:0.5}).setView([48.85,2.35],12);L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{attribution:'© OpenStreetMap contributors',maxZoom:19,subdomains:[]}).addTo(motoGPSMap);motoGPSLine=L.polyline([],{color:'#2589ff',weight:6}).addTo(motoGPSMap);motoGPSMap.on('dragstart',()=>{if(!motoGPSNavInternal){motoGPSNavMode='free';motoGPSNavButtons()}});motoGPSMap.on('zoomstart',()=>{if(!motoGPSNavInternal){motoGPSNavManualZoom=true;motoGPSNavMode='free';motoGPSNavButtons()}});motoGPSNavButtons();motoGPSNavStart();setTimeout(()=>motoGPSMap?.invalidateSize(),200)}catch{let e=document.getElementById('moto-gps-map');if(e)e.textContent='Carte indisponible. Connexion Internet nécessaire.'}}

async function motoGPSFindDestination(){
 const input=document.getElementById('moto-gps-destination'),results=document.getElementById('moto-gps-search-results');
 if(!input||!results)return;const q=input.value.trim();if(q.length<3){toast('Saisissez au moins 3 caractères');return}
 results.hidden=false;results.textContent='Recherche en cours…';
 try{
  const response=await fetch('https://photon.komoot.io/api/?limit=5&lang=fr&q='+encodeURIComponent(q),{headers:{Accept:'application/json'}});
  if(!response.ok)throw Error('Recherche indisponible');const data=await response.json();const hits=(data.features||[]).filter(f=>f.geometry?.coordinates?.length>=2);
  results.replaceChildren();if(!hits.length){results.textContent='Aucune adresse trouvée';return}
  hits.forEach(f=>{const p=f.properties||{};const label=[p.name,p.street&&p.street!==p.name?p.street:null,p.housenumber,p.postcode,p.city,p.country].filter(Boolean).join(', ');const b=document.createElement('button');b.type='button';b.textContent=label||'Destination';b.addEventListener('click',()=>motoGPSSelectDestination(f.geometry.coordinates,label));results.appendChild(b)})
 }catch(e){results.textContent='Recherche indisponible. Vérifiez la connexion Internet.'}
}
async function motoGPSSelectDestination(coords,label){
 const results=document.getElementById('moto-gps-search-results'),summary=document.getElementById('moto-gps-route-summary');if(results)results.hidden=true;
 const lat=Number(coords[1]),lng=Number(coords[0]);motoGPSCurrentDestination={lat,lng,label};
 if(motoMapActive()){motoMapDestination([lat,lng]);if(!motoGPSNavFix)motoMapView([lat,lng],13)}
 if(summary){summary.hidden=false;summary.textContent='Calcul de l’itinéraire…'}
 try{
  let start=motoGPSLastFix;if(!start){start=await new Promise((resolve,reject)=>{if(!navigator.geolocation)return reject(Error('GPS indisponible'));navigator.geolocation.getCurrentPosition(p=>resolve({lat:p.coords.latitude,lng:p.coords.longitude}),reject,{enableHighAccuracy:true,timeout:12000})})}
  const url='https://router.project-osrm.org/route/v1/driving/'+start.lng+','+start.lat+';'+lng+','+lat+'?overview=full&geometries=geojson&steps=false';
  const response=await fetch(url);if(!response.ok)throw Error('Itinéraire indisponible');const data=await response.json();const route=data.routes?.[0];if(!route?.geometry?.coordinates?.length)throw Error('Aucun itinéraire trouvé');
  const points=route.geometry.coordinates.map(p=>[p[1],p[0]]);if(motoMapActive()){motoMapRoute(points);motoGPSRoutePoints=points;motoGPSNavRecenter()}
  const km=(route.distance/1000).toLocaleString('fr-FR',{maximumFractionDigits:1});const min=Math.round(route.duration/60);if(summary){summary.replaceChildren();const t=document.createElement('span');t.textContent='📍 '+label+' · '+km+' km · '+(min>=60?Math.floor(min/60)+' h '+String(min%60).padStart(2,'0'):min+' min');const b=document.createElement('button');b.textContent='✕';b.setAttribute('aria-label','Effacer le trajet');b.onclick=motoGPSClearRoute;summary.append(t,b)}
 }catch(e){if(summary)summary.textContent='Impossible de calculer le trajet. Vérifiez le GPS et la connexion.'}
}
function motoGPSClearRoute(){motoMapClearRoute();motoGPSRouteLine=null;motoGPSDestinationMarker=null;motoGPSCurrentDestination=null;motoGPSRoutePoints=[];const e=document.getElementById('moto-gps-route-summary');if(e){e.hidden=true;e.replaceChildren()}const input=document.getElementById('moto-gps-destination');if(input)input.value=''}

function motoGPSUpdate(){const e=id=>document.getElementById(id);if(!e('moto-gps-speed'))return;e('moto-gps-speed').textContent=Math.round(motoGPSLastSpeed);e('moto-gps-angle').textContent=motoGPSZero===null?'—':Math.abs(motoGPSAngle).toFixed(1)+'°';e('moto-gps-side').textContent=motoGPSZero===null?'Calibration nécessaire':Math.abs(motoGPSAngle)<1?'Vertical':motoGPSAngle<0?'GAUCHE':'DROITE';let km=0;for(let i=1;i<motoGPSPoints.length;i++)km+=motoDistance([motoGPSPoints[i-1].lat,motoGPSPoints[i-1].lng],[motoGPSPoints[i].lat,motoGPSPoints[i].lng]);e('moto-gps-distance').textContent=km.toFixed(2).replace('.',',')+' km';let sec=motoGPSStartedAt?Math.round((Date.now()-motoGPSStartedAt)/1000):0;e('moto-gps-duration').textContent=String(Math.floor(sec/60)).padStart(2,'0')+':'+String(sec%60).padStart(2,'0');e('moto-gps-max').textContent='Max '+Math.round(Math.max(0,...motoGPSPoints.map(p=>p.speed||0)))+' km/h'}
/* Require repeated close sensor samples before accepting a new peak, rejecting one-frame spikes. */
function motoGPSRecordLean(angle){
 if(motoGPSWatch===null||motoGPSZero===null||!Number.isFinite(angle))return;
 if(Math.abs(angle)>65){motoGPSStableAngle=null;motoGPSStableCount=0;return}
 if(motoGPSStableAngle!==null&&Math.abs(angle-motoGPSStableAngle)<7)motoGPSStableCount++;
 else motoGPSStableCount=1;
 motoGPSStableAngle=angle;
 if(motoGPSStableCount>=3){motoGPSLeft=Math.max(motoGPSLeft,Math.max(0,-angle));motoGPSRight=Math.max(motoGPSRight,Math.max(0,angle))}
}
async function motoGPSCalibrate(){if(typeof DeviceOrientationEvent==='undefined'){toast('Capteur d’orientation indisponible');return}try{if(typeof DeviceOrientationEvent.requestPermission==='function'){const result=await DeviceOrientationEvent.requestPermission();if(result!=='granted'){toast('Autorisation du capteur refusée');return}}if(!motoGPSMotion){motoGPSMotion=e=>{if(e.gamma==null)return;if(motoGPSZero===null)return;let delta=e.gamma-motoGPSZero;delta=((delta+180)%360+360)%360-180;motoGPSAngle=Math.max(-90,Math.min(90,delta));motoGPSRecordLean(motoGPSAngle);motoGPSUpdate()};window.addEventListener('deviceorientation',motoGPSMotion)}const once=e=>{if(e.gamma==null){toast('Orientation indisponible');return}motoGPSZero=e.gamma;motoGPSAngle=0;motoGPSStableAngle=null;motoGPSStableCount=0;motoGPSUpdate();toast('Position verticale calibrée')};window.addEventListener('deviceorientation',once,{once:true});toast('Maintenez la moto verticale et immobile')}catch{toast('Capteur non autorisé')}}
function motoGPSStart(){if(!navigator.geolocation){toast('Géolocalisation indisponible');return}if(motoGPSWatch!==null)return;motoGPSPoints=[];motoGPSLastFix=null;motoGPSLeft=0;motoGPSRight=0;motoGPSStableAngle=null;motoGPSStableCount=0;motoGPSStartedAt=Date.now();motoGPSLastSpeed=0;const start=document.getElementById('moto-gps-start'),stop=document.getElementById('moto-gps-stop');if(start)start.disabled=true;if(stop)stop.disabled=false;motoGPSWatch=navigator.geolocation.watchPosition(p=>{const c=p.coords;if(c.accuracy>100)return;const t=Date.now();let speed=Number.isFinite(c.speed)&&c.speed>=0?c.speed*3.6:0;if(!speed&&motoGPSLastFix){let dt=(t-motoGPSLastFix.t)/1000;if(dt>0)speed=Math.min(250,motoDistance([motoGPSLastFix.lat,motoGPSLastFix.lng],[c.latitude,c.longitude])*3600/dt)}motoGPSLastSpeed=speed;const point={lat:c.latitude,lng:c.longitude,t,speed,accuracy:c.accuracy,left:motoGPSLeft,right:motoGPSRight,angle:motoGPSZero===null?null:motoGPSAngle};if(!motoGPSLastFix||motoDistance([motoGPSLastFix.lat,motoGPSLastFix.lng],[point.lat,point.lng])>0.003){motoGPSPoints.push(point);motoGPSLastFix=point}if(motoMapActive()){motoMapMarker([c.latitude,c.longitude]);motoMapTrace(motoGPSPoints.map(x=>[x.lat,x.lng]));/* Camera controlled independently by motoGPSNavPosition */}motoGPSUpdate()},err=>toast('GPS : '+err.message),{enableHighAccuracy:true,maximumAge:1000,timeout:15000});motoGPSUpdate();toast('Enregistrement démarré')}
function motoGPSStop(){if(motoGPSWatch===null)return;navigator.geolocation.clearWatch(motoGPSWatch);motoGPSWatch=null;const points=motoGPSPoints.slice(),duration=Math.round((Date.now()-motoGPSStartedAt)/1000);let km=0;for(let i=1;i<points.length;i++)km+=motoDistance([points[i-1].lat,points[i-1].lng],[points[i].lat,points[i].lng]);if(points.length>1){const entry={id:motoId(),name:'Balade GPS '+new Date().toLocaleDateString('fr-FR'),date:new Date().toISOString(),km,points:points.length,duration,geometry:points.map(p=>[p.lat,p.lng]),telemetry:points,maxSpeed:Math.max(...points.map(p=>p.speed||0)),maxLeft:motoGPSLeft,maxRight:motoGPSRight};put('moto_gpx_history_v1',[entry,...motoHistory()]);toast('Balade enregistrée')}else toast('Pas assez de positions GPS pour enregistrer');motoGPSStartedAt=0;motoGPSPoints=[];motoGPSLeave()}
function motoGPSLeave(){if(motoGPSWatch!==null){if(!confirm('Arrêter et enregistrer la balade avant de quitter ?'))return;motoGPSStop();return}motoGPSNavStop();motoWakeOff();motoGLDestroy();if(motoGPSMap){motoGPSMap.remove();motoGPSMap=null;motoGPSMarker=null;motoGPSLine=null;motoGPSRouteLine=null;motoGPSDestinationMarker=null;motoGPSCurrentDestination=null}if(motoGPSMotion){window.removeEventListener('deviceorientation',motoGPSMotion);motoGPSMotion=null}motoGPSZero=null;document.body.classList.remove('moto-gps-fullscreen');motoHome()}

function motoHome(){
 setHead('Roadtrip Moto','Préparez vos routes et points de passage');
 const rides=motoSaved().slice().sort((a,b)=>(b.updated||0)-(a.updated||0));
 content(`<div class="card stack"><h2 style="margin:0">Mes balades</h2><button class="btn primary" onclick="motoGPSOpen()">🏍️ GPS moto en direct</button><button class="nx-accent-action btn" onclick="motoNew()">＋ Créer une balade</button></div>${rides.map(r=>`<div class="card"><div class="row" style="justify-content:space-between;align-items:center"><div><strong>${esc(r.name)}</strong><p class="small">${(r.points||[]).length} points · ${r.km!=null?Math.round(r.km)+' km':'trajet à calculer'}</p></div><button class="btn" onclick="motoOpen('${r.id}')">Ouvrir</button></div></div>`).join('')||'<div class="card">Aucune balade enregistrée.</div>'}<div class="card stack"><h2 style="margin:0">📍 Historique GPS</h2><p class="small">Importe une trace GPX enregistrée par une application GPS pendant ta navigation avec Google Maps.</p><label class="btn primary" for="moto-gpx-import" style="text-align:center">Importer un fichier GPX</label><input id="moto-gpx-import" type="file" accept=".gpx,application/gpx+xml,application/xml,text/xml" style="display:none" onchange="motoImportGPX(this)"><div id="moto-gpx-history">${motoHistoryMarkup()}</div></div>`);
}

const motoHistory=()=>get('moto_gpx_history_v1',[]);
function motoDistance(a,b){const R=6371,rad=x=>x*Math.PI/180,dLat=rad(b[0]-a[0]),dLon=rad(b[1]-a[1]),v=Math.sin(dLat/2)**2+Math.cos(rad(a[0]))*Math.cos(rad(b[0]))*Math.sin(dLon/2)**2;return 2*R*Math.asin(Math.min(1,Math.sqrt(v)))}
function motoHistoryMarkup(){const h=motoHistory().slice().sort((a,b)=>(b.date||'').localeCompare(a.date||''));return h.map(x=>`<div class="moto-history-item"><div><strong>${esc(x.name)}</strong><div class="small">${x.date?nexoDisplayDate(x.date):'Date inconnue'} · ${x.km.toLocaleString('fr-FR',{maximumFractionDigits:1})} km${x.duration!=null?' · '+Math.round(x.duration/60)+' min':''}${Number.isFinite(x.maxLeft)&&Number.isFinite(x.maxRight)?'<div>Inclinaison max : ◀ '+x.maxLeft.toFixed(1)+'° gauche · '+x.maxRight.toFixed(1)+'° droite ▶</div>':''}</div></div><div class="moto-history-actions"><button class="btn" onclick="motoHistoryOpen('${x.id}')">Voir</button><button class="btn danger" onclick="motoHistoryDelete('${x.id}')">×</button></div></div>`).join('')||'<p class="small">Aucune trace importée.</p>'}
async function motoImportGPX(input){const file=input.files?.[0];if(!file)return;if(file.size>12*1024*1024)return toast('Fichier GPX trop volumineux (12 Mo max)');try{const xml=new DOMParser().parseFromString(await file.text(),'application/xml');if(xml.querySelector('parsererror'))throw Error('GPX invalide');const named=tag=>Array.from(xml.getElementsByTagName('*')).filter(n=>n.localName===tag);if(!named('gpx').length)throw Error('Ce fichier n’est pas un GPX');const tracks=named('trkseg');const routes=named('rte');let segments=[];if(tracks.length){segments=tracks.map(seg=>Array.from(seg.children).filter(n=>n.localName==='trkpt'))}else if(routes.length){segments=routes.map(route=>Array.from(route.children).filter(n=>n.localName==='rtept'))}else{segments=[named('wpt')]}const parsed=segments.map(seg=>seg.map(node=>{const lat=Number(node.getAttribute('lat')),lng=Number(node.getAttribute('lon')),time=Array.from(node.children).find(n=>n.localName==='time')?.textContent||null;return {lat,lng,time}}).filter(pt=>Number.isFinite(pt.lat)&&Number.isFinite(pt.lng)&&Math.abs(pt.lat)<=90&&Math.abs(pt.lng)<=180)).filter(seg=>seg.length>0);const count=parsed.reduce((n,seg)=>n+seg.length,0);if(count<2)throw Error('Trace insuffisante : au moins deux positions nécessaires');let km=0,first=null,last=null;for(const seg of parsed){for(let i=0;i<seg.length;i++){const pt=seg[i];if(pt.time){const t=Date.parse(pt.time);if(Number.isFinite(t)){first=first===null? t:Math.min(first,t);last=last===null?t:Math.max(last,t)}}if(i){const prev=seg[i-1];const d=motoDistance([prev.lat,prev.lng],[pt.lat,pt.lng]);if(d<2)km+=d}}}if(km<=0)throw Error('Distance impossible à calculer');const stride=Math.max(1,Math.ceil(count/3500));let n=0;const geometry=parsed.flatMap((seg,i)=>{const a=seg.filter((pt,j)=>j%stride===0||j===seg.length-1).map(pt=>[pt.lat,pt.lng]);return i?[null,...a]:a});const name=(named('trk')[0]||named('rte')[0]);const title=Array.from(name?.children||[]).find(n=>n.localName==='name')?.textContent?.trim()||file.name.replace(/\.gpx$/i,'');const record={id:motoId(),name:title.slice(0,100),km:+km.toFixed(2),date:first?new Date(first).toISOString():new Date().toISOString(),duration:first!==null&&last!==null&&last>=first?(last-first)/1000:null,geometry,points:count};put('moto_gpx_history_v1',[record,...motoHistory()]);toast('Trace GPS importée');motoHome()}catch(e){toast(e.message||'Import GPX impossible')}finally{input.value=''}}
function motoHistoryDelete(id){if(!confirm('Supprimer cette trace de l’historique ?'))return;put('moto_gpx_history_v1',motoHistory().filter(x=>x.id!==id));motoHome()}
async function motoHistoryOpen(id){const r=motoHistory().find(x=>x.id===id);if(!r)return motoHome();setHead('Roadtrip Moto','Historique de balade');content(`<div class="bar"><button onclick="motoHome()">← Historique</button></div><div class="card stack"><h2>${esc(r.name)}</h2><p><strong>${r.km.toLocaleString('fr-FR',{maximumFractionDigits:1})} km</strong> · ${r.points} positions GPS${r.duration!=null?' · '+Math.round(r.duration/60)+' min':''}</p>${Number.isFinite(r.maxLeft)&&Number.isFinite(r.maxRight)?'<div class="moto-gps-history-lean"><div><small>Inclinaison max gauche</small><strong>'+r.maxLeft.toFixed(1)+'°</strong></div><div><small>Inclinaison max droite</small><strong>'+r.maxRight.toFixed(1)+'°</strong></div></div><p class="small">Inclinaisons estimées par le téléphone, non certifiées. Une fixation stable et un recalibrage sont nécessaires.</p>':''}<div id="moto-history-map" class="moto-map">Chargement de la carte…</div><p class="small">Distance calculée à partir des positions du fichier GPX, sans correction routière. La précision dépend de l’enregistrement GPS.</p><button class="btn danger" onclick="motoHistoryDelete('${r.id}')">Supprimer cette trace</button></div>`);try{await motoLoadLeaflet();if(!document.getElementById('moto-history-map'))return;if(motoMap){motoMap.remove();motoMap=null}motoMap=L.map('moto-history-map');L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{attribution:'© OpenStreetMap contributors',maxZoom:19}).addTo(motoMap);const segments=[];let segment=[];for(const pt of r.geometry){if(pt===null){if(segment.length)segments.push(segment);segment=[]}else segment.push(pt)}if(segment.length)segments.push(segment);const layer=L.polyline(segments,{color:'#2687ef',weight:5}).addTo(motoMap);motoMap.fitBounds(layer.getBounds().pad(.12));setTimeout(()=>motoMap?.invalidateSize(),100)}catch{const el=document.getElementById('moto-history-map');if(el)el.textContent='Carte indisponible : vérifiez votre connexion.'}}

function motoNew(){const r={id:motoId(),name:'Nouvelle balade',points:[],km:null,updated:Date.now()};put('moto_rides_v1',[r,...motoSaved()]);motoOpen(r.id)}
function motoGet(){return motoSaved().find(x=>x.id===motoSelected)}
function motoUpdate(fn){const rides=motoSaved(),r=rides.find(x=>x.id===motoSelected);if(!r)return;fn(r);r.updated=Date.now();put('moto_rides_v1',rides)}
function motoLoadLeaflet(){return new Promise((resolve,reject)=>{if(window.L)return resolve();if(document.querySelector('#moto-leaflet-js')){let count=0;const poll=setInterval(()=>{if(window.L){clearInterval(poll);resolve()}else if(++count>50){clearInterval(poll);reject(Error('Carte indisponible'))}},100);return}let css=document.createElement('link');css.rel='stylesheet';css.href='https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';document.head.appendChild(css);let script=document.createElement('script');script.id='moto-leaflet-js';script.src='https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';script.onload=resolve;script.onerror=()=>{script.remove();css.remove();reject(Error('Carte indisponible'))};document.head.appendChild(script)})}
function motoOpen(id){motoSelected=id;const r=motoGet();if(!r)return motoHome();setHead('Roadtrip Moto','Construire un itinéraire');content(`<div class="bar"><button onclick="motoHome()">← Mes balades</button></div><div class="card stack"><label>Nom de la balade</label><input class="field" id="moto-name" maxlength="100" value="${esc(r.name)}" onchange="motoRename(this.value)"><p class="moto-note">Touchez la carte pour placer des étapes dans l'ordre du trajet. Le tracé suit les routes lorsqu'un service de calcul est disponible.</p><div id="moto-map" class="moto-map"><div class="moto-map-fallback">Chargement de la carte…</div></div><div class="moto-form"><input class="field" id="moto-place" placeholder="Rechercher une ville ou une adresse" aria-label="Lieu à rechercher"><button class="btn" onclick="motoSearch()">Rechercher</button></div><div id="moto-info" class="moto-info" aria-live="polite"></div><div id="moto-stops"></div><div class="moto-actions"><button class="btn" onclick="motoUndo()">↶ Retirer le dernier point</button><button class="btn" onclick="motoReverse()">⇄ Inverser</button><button class="btn danger" onclick="motoClear()">Effacer les points</button></div><div class="moto-actions"><button class="btn primary" onclick="motoMaps()">↗ Ouvrir dans Google Maps</button><button class="btn" onclick="motoGPX()">Exporter GPX</button></div><p class="moto-note">Google Maps peut recalculer le parcours et limiter le nombre d'étapes. L'export GPX conserve les points et, si calculé, le tracé routier. Connexion Internet requise pour la carte et le calcul d'itinéraire.</p><button class="btn danger" onclick="motoDelete()">Supprimer cette balade</button></div>`);motoStartMap(id)}
function motoRename(v){motoUpdate(r=>r.name=v.trim()||'Nouvelle balade')}
async function motoStartMap(id){try{await motoLoadLeaflet();if(motoSelected!==id||!$('#moto-map'))return;if(motoMap){motoMap.remove();motoMap=null}motoMap=L.map('moto-map',{zoomControl:true}).setView([48.85,2.35],9);L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{attribution:'© OpenStreetMap contributors',maxZoom:19}).addTo(motoMap);motoLayer=L.layerGroup().addTo(motoMap);motoMap.on('click',e=>motoAdd(e.latlng.lat,e.latlng.lng));motoRefresh(true);setTimeout(()=>motoMap?.invalidateSize(),100)}catch(e){if($('#moto-map'))$('#moto-map').innerHTML='<div class="moto-map-fallback">Carte indisponible. Vérifiez votre connexion Internet et réessayez en rouvrant la balade.</div>';motoRefresh(false)}}
function motoAdd(lat,lng,label){if(!Number.isFinite(lat)||!Number.isFinite(lng))return;const r=motoGet();if(!r||r.points.length>=35)return toast('35 points maximum');motoUpdate(r=>{r.points.push({lat:+lat.toFixed(6),lng:+lng.toFixed(6),label:label||'Point '+(r.points.length+1)});r.km=null;r.geometry=null});motoRefresh(true)}
function motoUndo(){motoUpdate(r=>{r.points.pop();r.km=null;r.geometry=null});motoRefresh(true)}
function motoReverse(){motoUpdate(r=>{r.points.reverse();r.km=null;r.geometry=null});motoRefresh(true)}
function motoClear(){if(!confirm('Effacer tous les points de la balade ?'))return;motoUpdate(r=>{r.points=[];r.km=null;r.geometry=null});motoRefresh(true)}
function motoRemove(i){motoUpdate(r=>{r.points.splice(i,1);r.km=null;r.geometry=null});motoRefresh(true)}
function motoRefresh(route){const r=motoGet();if(!r)return;const pts=r.points||[];const stops=$('#moto-stops');if(stops)stops.innerHTML=pts.map((p,i)=>`<div class="moto-stop"><strong>${i+1}.</strong><span>${esc(p.label||'Point '+(i+1))}<br><small>${p.lat.toFixed(4)}, ${p.lng.toFixed(4)}</small></span><button class="btn" aria-label="Supprimer le point ${i+1}" onclick="motoRemove(${i})">×</button></div>`).join('')||'<p class="small">Aucun point : touchez la carte pour commencer.</p>';const info=$('#moto-info');if(info)info.textContent=pts.length+' point(s)'+(r.km!=null?' · '+Math.round(r.km*10)/10+' km par la route':'');if(!motoMap||!motoLayer)return;motoLayer.clearLayers();pts.forEach((p,i)=>L.marker([p.lat,p.lng]).addTo(motoLayer).bindPopup(esc((i+1)+'. '+(p.label||'Étape'))));if(motoRoute){motoMap.removeLayer(motoRoute);motoRoute=null}if(pts.length){const bounds=L.latLngBounds(pts.map(p=>[p.lat,p.lng]));motoMap.fitBounds(bounds.pad(.25),{maxZoom:12})}if(route)motoCalculate();else if(r.geometry&&r.geometry.length>1)motoDrawRoute(r.geometry)}
function motoDrawRoute(coords){if(!motoMap||!coords||coords.length<2)return;motoRoute=L.polyline(coords,{color:'#2687ef',weight:5,opacity:.88}).addTo(motoMap)}
async function motoCalculate(){const r=motoGet();if(!r)return;const id=r.id,points=r.points.map(p=>({...p})),req=++motoRequest;if(points.length<2)return;const info=$('#moto-info');if(info)info.textContent='Calcul du trajet routier…';try{const coord=points.map(p=>p.lng+','+p.lat).join(';');const url='https://router.project-osrm.org/route/v1/driving/'+coord+'?overview=full&geometries=geojson&steps=false';const res=await fetch(url);if(!res.ok)throw Error('Routage indisponible');const data=await res.json();const route=data.routes?.[0];if(!route?.geometry?.coordinates?.length)throw Error('Aucun trajet trouvé');if(req!==motoRequest||motoSelected!==id)return;const geometry=route.geometry.coordinates.map(x=>[x[1],x[0]]);motoUpdate(r=>{r.km=route.distance/1000;r.geometry=geometry});motoRefresh(false)}catch(e){if(req!==motoRequest)return;const el=$('#moto-info');if(el)el.textContent=points.length+' points · Impossible de calculer la route actuellement. Réessayez en modifiant un point.'}}
async function motoSearch(){const input=$('#moto-place');const q=input?.value.trim();if(!q)return;try{const res=await fetch('https://nominatim.openstreetmap.org/search?format=json&limit=1&q='+encodeURIComponent(q),{headers:{'Accept-Language':'fr'}});if(!res.ok)throw Error();const items=await res.json();if(!items.length)return toast('Lieu introuvable');const item=items[0],lat=Number(item.lat),lng=Number(item.lon);if(motoMap)motoMap.setView([lat,lng],12);if(confirm('Ajouter « '+item.display_name.split(',').slice(0,2).join(',')+' » comme étape ?'))motoAdd(lat,lng,item.display_name.split(',').slice(0,2).join(','));input.value=''}catch{toast('Recherche indisponible')}}
function motoMaps(){const r=motoGet(),pts=r?.points||[];if(pts.length<2)return toast('Ajoutez au moins 2 points');const fmt=p=>p.lat+','+p.lng;const mid=pts.slice(1,-1);if(mid.length>3){if(!confirm('Google Maps sur iPhone peut limiter les étapes et recalculer le parcours. Ouvrir les 5 premiers points ?'))return}const selected=pts.length>5?pts.slice(0,5):pts;const url='https://www.google.com/maps/dir/?api=1&travelmode=driving&origin='+encodeURIComponent(fmt(selected[0]))+'&destination='+encodeURIComponent(fmt(selected.at(-1)))+(selected.length>2?'&waypoints='+encodeURIComponent(selected.slice(1,-1).map(fmt).join('|')):'');window.open(url,'_blank','noopener')}
function motoGPX(){const r=motoGet();if(!r||r.points.length<2)return toast('Ajoutez au moins 2 points');const xml=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]));const waypoints=r.points.map(p=>`<wpt lat="${p.lat}" lon="${p.lng}"><name>${xml(p.label||'Étape')}</name></wpt>`).join('');const track=r.geometry?.length?`<trk><name>${xml(r.name)}</name><trkseg>${r.geometry.map(p=>`<trkpt lat="${p[0]}" lon="${p[1]}"/>`).join('')}</trkseg></trk>`:'';const data='<?xml version="1.0" encoding="UTF-8"?><gpx version="1.1" creator="NEXO" xmlns="http://www.topografix.com/GPX/1/1"><metadata><name>'+xml(r.name)+'</name></metadata>'+waypoints+track+'</gpx>';const a=document.createElement('a'),u=URL.createObjectURL(new Blob([data],{type:'application/gpx+xml'}));a.href=u;a.download='nexo-balade-'+r.id+'.gpx';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)}
function motoDelete(){if(!confirm('Supprimer définitivement cette balade ?'))return;put('moto_rides_v1',motoSaved().filter(r=>r.id!==motoSelected));motoSelected=null;motoHome()}

// GEN 2.6.63 — voyages dans IndexedDB, hors quota localStorage.
// Le cache mémoire garde l'API synchrone des écrans existants.
let nxTravelCache=get('travel_v10',[]),nxTravelReady=false,nxTravelQueue=Promise.resolve(),nxTravelDbPromise=null;
function nxTravelDb(){
 if(!nxTravelDbPromise)nxTravelDbPromise=new Promise((resolve,reject)=>{
  if(!window.indexedDB)return reject(Error('IndexedDB indisponible'));
  const req=indexedDB.open('nexo-local-data',1);
  req.onupgradeneeded=()=>{if(!req.result.objectStoreNames.contains('data'))req.result.createObjectStore('data')};
  req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error||Error('Ouverture IndexedDB impossible'));
 });
 return nxTravelDbPromise;
}
async function nxTravelRead(){const db=await nxTravelDb();return new Promise((resolve,reject)=>{
 const tx=db.transaction('data','readonly'),req=tx.objectStore('data').get('travel_v10');
 req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);
})}
async function nxTravelWrite(items){const db=await nxTravelDb();return new Promise((resolve,reject)=>{
 const tx=db.transaction('data','readwrite');tx.objectStore('data').put(items,'travel_v10');
 tx.oncomplete=()=>resolve();tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error||Error('Transaction annulée'));
})}
const travelStore=()=>nxTravelCache;
function travelSave(items){
 nxTravelCache=items;
 // Sérialise les écritures afin d'éviter qu'une ancienne sauvegarde écrase la dernière.
 nxTravelQueue=nxTravelQueue.then(()=>nxTravelWrite(items)).catch(e=>{
  console.error('NEXO : écriture voyage échouée',e);
  alert('Sauvegarde du voyage impossible : '+(e.message||e)+'. Conserve ta sauvegarde complète.');
 });
 return nxTravelQueue;
}
async function nxTravelInitialize(){
 try{
  const stored=await nxTravelRead();
  if(Array.isArray(stored)){
   // En cas de modifications précoces avant la fin de l'initialisation, ne pas les écraser.
   if(!nxTravelReady)nxTravelCache=stored;
  }else{
   const legacy=get('travel_v10',[]);
   if(legacy.length)await nxTravelWrite(legacy);
   nxTravelCache=legacy;
  }
  // Supprimer l'ancienne copie uniquement APRÈS vérification de l'écriture IndexedDB.
  if(localStorage.getItem('tb_travel_v10')!==null){
   const verified=await nxTravelRead();
   if(Array.isArray(verified))localStorage.removeItem('tb_travel_v10');
  }
  nxTravelReady=true;
 }catch(e){
  console.error('NEXO : migration IndexedDB non disponible',e);
  nxTravelReady=false;
  alert('Stockage IndexedDB indisponible. Les anciens voyages restent dans le stockage d’origine ; conserve ta sauvegarde.');
 }
}
const nxTravelStartup=nxTravelInitialize();
// GEN 2.6.70 : actualiser l'accueil après hydratation asynchrone IndexedDB.
// Ne pas naviguer de force si l'utilisateur a déjà quitté l'accueil.
nxTravelStartup.then(()=>nxTravelQueue).then(()=>{
 if(document.querySelector('.gen2-shell') && current==='home'){
  // Préserver les cartes actives et les requêtes de change en cours.
  const trip=document.querySelector('.gen2-grid .gen2-travel');
  if(trip)trip.outerHTML=gen2Card('travel');
  const upcoming=document.querySelector('.gen26-upcoming');
  if(upcoming){const card=upcoming.querySelector('.gen26-trip-card, .gen26-trip-empty');if(card)card.outerHTML=gen26UpcomingTrip()}
 }
}).catch(e=>console.error('NEXO : rafraîchissement voyages',e));
const travelToday=()=>new Date().toISOString().slice(0,10);

/* NEXO V13 — Santé / Nutrition, local-first. AI integration intentionally disabled
   until a secured backend is configured; no secrets or remote uploads. */
const nutritionDefaults={calories:2000,protein:100,carbs:220,fat:70};
const nutritionFoods=[
 {name:'Poulet, blanc cuit',kcal:165,p:31,c:0,f:3.6},
 {name:'Riz blanc cuit',kcal:130,p:2.7,c:28.2,f:0.3},
 {name:'Pâtes cuites',kcal:158,p:5.8,c:30.9,f:0.9},
 {name:'Brocoli cuit',kcal:35,p:2.4,c:7.2,f:0.4},
 {name:'Pomme',kcal:52,p:0.3,c:13.8,f:0.2},
 {name:'Banane',kcal:89,p:1.1,c:22.8,f:0.3},
 {name:'Œuf entier',kcal:143,p:12.6,c:0.7,f:9.5},
 {name:'Saumon cuit',kcal:206,p:22.1,c:0,f:12.4},
 {name:'Pommes de terre cuites',kcal:87,p:1.9,c:20.1,f:0.1},
 {name:'Yaourt nature',kcal:61,p:3.5,c:4.7,f:3.3},
 {name:'Pain',kcal:265,p:9,c:49,f:3.2},
 {name:'Huile d’olive',kcal:884,p:0,c:0,f:100}
];
let nutritionDate=new Date().toLocaleDateString('en-CA'),nutritionEditing=null;
function nutritionItems(){return get('nutritionMeals',[])}
function nutritionTargets(){return Object.assign({},nutritionDefaults,get('nutritionTargets',{}))}
function nutritionTotals(items){return items.reduce((a,x)=>{for(const k of ['kcal','p','c','f'])a[k]+=Number(x[k])||0;return a},{kcal:0,p:0,c:0,f:0})}
function nutritionFmt(n){return (Math.round((Number(n)||0)*10)/10).toLocaleString('fr-FR',{maximumFractionDigits:1})}
function nutritionDateTitle(d){return nexoDisplayDate(d)}
function nutrition(){nutritionRender()}
function nutritionRender(){
 setHead('Nutrition & Calories','Santé · suivi alimentaire hors ligne');
 const targets=nutritionTargets(),items=nutritionItems().filter(x=>x.date===nutritionDate).sort((a,b)=>String(b.created||'').localeCompare(String(a.created||''))),tot=nutritionTotals(items);
 const bars=[['Calories',tot.kcal,targets.calories,'kcal'],['Protéines',tot.p,targets.protein,'g'],['Glucides',tot.c,targets.carbs,'g'],['Lipides',tot.f,targets.fat,'g']];
 content(`<div class="nutrition-top"><label for="nutritionDate">Journée</label><input id="nutritionDate" type="date" class="field" value="${esc(nutritionDate)}" onchange="nutritionDate=this.value;nutritionRender()"></div>
 <div class="card stack"><h2>Bilan du jour</h2><div class="nutrition-total">${nutritionFmt(tot.kcal)} <small>/ ${nutritionFmt(targets.calories)} kcal</small></div>
 ${bars.map(([name,v,goal,unit])=>`<div class="nutrition-progress"><div><strong>${name}</strong><span>${nutritionFmt(v)} / ${nutritionFmt(goal)} ${unit}</span></div><div class="nutrition-track"><div style="width:${Math.min(100,Math.max(0,goal?v/goal*100:0))}%"></div></div></div>`).join('')}
 <div class="nutrition-actions"><button class="nx-accent-action btn primary" onclick="nutritionForm()">+ Ajouter un repas</button><button class="btn" onclick="nutritionSettings()">Objectifs</button></div></div>
 <div class="card stack"><h2>Repas enregistrés (${items.length})</h2>${items.map(x=>`<div class="nutrition-meal"><div><strong>${esc(x.name)}</strong><small>${esc(x.type)} · ${nutritionFmt(x.kcal)} kcal</small><small>P ${nutritionFmt(x.p)} g · G ${nutritionFmt(x.c)} g · L ${nutritionFmt(x.f)} g</small></div><div class="nutrition-meal-buttons"><button class="btn" onclick="nutritionForm('${x.id}')">Modifier</button><button class="btn danger" onclick="nutritionDelete('${x.id}')">×</button></div></div>`).join('')||'<p class="muted">Aucun repas enregistré pour cette journée.</p>'}</div>
 <div class="card stack"><h3>Analyse par photo avec OpenAI</h3><p class="small">Fonction à activer ultérieurement. Elle nécessitera Internet et un service sécurisé : aucune photo n’est envoyée actuellement.</p><button class="btn" onclick="toast('Analyse IA non configurée : aucun envoi de photo')">📷 Analyse IA (à venir)</button></div>
 <div class="card"><p class="small">Les valeurs nutritionnelles sont des estimations. Vérifie les portions et les glucides, particulièrement pour toute décision liée à l’insuline.</p></div>`);
}
function nutritionForm(id){
 const item=id?nutritionItems().find(x=>x.id===id):null;nutritionEditing=id||null;
 const d=item||{date:nutritionDate,type:'Déjeuner',name:'',grams:100,kcal:0,p:0,c:0,f:0};
 content(`<div class="bar"><button onclick="nutritionRender()">← Journal</button></div><div class="card stack nutrition-form"><h2>${item?'Modifier le repas':'Ajouter un repas'}</h2>
 <label>Type de repas<select id="nutritionType" class="field">${['Petit-déjeuner','Déjeuner','Dîner','Collation'].map(v=>`<option ${d.type===v?'selected':''}>${v}</option>`).join('')}</select></label>
 <label>Aliment de référence (facultatif)<select id="nutritionPreset" class="field" onchange="nutritionApplyPreset()"><option value="">Saisie personnalisée</option>${nutritionFoods.map((f,i)=>`<option value="${i}">${esc(f.name)}</option>`).join('')}</select></label>
 <label>Nom du plat / aliment<input id="nutritionName" class="field" maxlength="120" value="${esc(d.name)}" placeholder="Ex. Poulet, riz et légumes"></label>
 <label>Quantité (g) — utilisée pour le calcul par référence<input id="nutritionGrams" class="field" type="number" min="1" max="10000" step="1" value="${Number(d.grams)||100}" oninput="nutritionRecalc()"></label>
 <div class="nutrition-fields"><label>Calories (kcal)<input id="nutritionKcal" class="field" type="number" min="0" max="20000" step="0.1" value="${Number(d.kcal)||0}"></label>
 <label>Protéines (g)<input id="nutritionP" class="field" type="number" min="0" max="1000" step="0.1" value="${Number(d.p)||0}"></label>
 <label>Glucides (g)<input id="nutritionC" class="field" type="number" min="0" max="1000" step="0.1" value="${Number(d.c)||0}"></label>
 <label>Lipides (g)<input id="nutritionF" class="field" type="number" min="0" max="1000" step="0.1" value="${Number(d.f)||0}"></label></div>
 <p class="small">Références indicatives par 100 g. Pour un plat composé, additionne les ingrédients ou renseigne les valeurs de l’étiquette. Tous les chiffres restent modifiables.</p>
 <button class="nx-accent-action btn primary" onclick="nutritionSave()">Enregistrer le repas</button><button class="btn" onclick="nutritionRender()">Annuler</button></div>`);
}
function nutritionApplyPreset(){const i=$('#nutritionPreset').value;if(i==='')return;const f=nutritionFoods[Number(i)];$('#nutritionName').value=f.name;nutritionRecalc()}
function nutritionRecalc(){const i=$('#nutritionPreset')?.value;if(i===undefined||i==='')return;const f=nutritionFoods[Number(i)],grams=Number($('#nutritionGrams').value);if(!f||!Number.isFinite(grams)||grams<=0)return;for(const [id,key] of [['nutritionKcal','kcal'],['nutritionP','p'],['nutritionC','c'],['nutritionF','f']])$('#'+id).value=(f[key]*grams/100).toFixed(1)}
function nutritionSave(){
 const name=$('#nutritionName').value.trim(),grams=Number($('#nutritionGrams').value);
 const vals=['nutritionKcal','nutritionP','nutritionC','nutritionF'].map(id=>Number($('#'+id).value));
 if(!name||!Number.isFinite(grams)||grams<=0||grams>10000||vals.some(v=>!Number.isFinite(v)||v<0||v>20000))return toast('Vérifie les valeurs du repas');
 const old=nutritionItems(),existing=old.find(x=>x.id===nutritionEditing);
 const record={id:existing?.id||travelNewId(),created:existing?.created||new Date().toISOString(),date:existing?.date||nutritionDate,type:$('#nutritionType').value,name,grams,kcal:vals[0],p:vals[1],c:vals[2],f:vals[3]};
 put('nutritionMeals',existing?old.map(x=>x.id===record.id?record:x):[...old,record]);nutritionEditing=null;nutritionRender();toast('Repas enregistré hors ligne')
}
function nutritionDelete(id){if(!confirm('Supprimer ce repas ?'))return;put('nutritionMeals',nutritionItems().filter(x=>x.id!==id));nutritionRender()}
function nutritionSettings(){
 const t=nutritionTargets();
 content(`<div class="bar"><button onclick="nutritionRender()">← Journal</button></div><div class="card stack nutrition-form"><h2>Objectifs quotidiens</h2>
 ${[['calories','Calories (kcal)'],['protein','Protéines (g)'],['carbs','Glucides (g)'],['fat','Lipides (g)']].map(([k,label])=>`<label>${label}<input class="field" type="number" id="nutritionGoal_${k}" min="1" max="10000" step="1" value="${t[k]}"></label>`).join('')}
 <p class="small">Valeurs initiales purement illustratives, à personnaliser selon tes besoins. NEXO ne calcule aucune dose d’insuline.</p>
 <button class="nx-accent-action btn primary" onclick="nutritionSaveSettings()">Enregistrer les objectifs</button></div>`)
}
function nutritionSaveSettings(){const t={};for(const k of Object.keys(nutritionDefaults)){const n=Number($('#nutritionGoal_'+k).value);if(!Number.isFinite(n)||n<=0||n>10000)return toast('Objectif invalide');t[k]=n}put('nutritionTargets',t);nutritionRender();toast('Objectifs enregistrés')}

function sport(){nsEnter()}
function nsLegacy(){const entries=get('sportSessions',[]).slice().sort((a,b)=>String(b.date).localeCompare(String(a.date)));content(`<div class="nx-sport"><div class="bar"><button class="btn" onclick="nsOpen('home')">← Sport</button></div><div class="card stack"><h2>Mes séances de sport</h2><div class="travel-form"><label>Activité<input id="sportName" class="field" maxlength="80" placeholder="Musculation, course, vélo…"></label><label>Date<input id="sportDate" class="field" type="date" value="${new Date().toISOString().slice(0,10)}"></label><label>Durée (minutes)<input id="sportMinutes" class="field" type="number" min="1" max="1440" placeholder="45"></label><label>Notes (facultatif)<textarea id="sportNotes" class="field" rows="2" maxlength="300" placeholder="Exercices, sensations…"></textarea></label><button class="nx-accent-action btn primary" onclick="sportAdd()">Enregistrer la séance</button></div></div><div class="card"><h2>Historique (${entries.length})</h2>${entries.map(x=>`<div class="sport-entry"><div><strong>${esc(x.name)}</strong><small>${esc(nexoDisplayDate(x.date))} · ${x.minutes} min${x.notes?' · '+esc(x.notes):''}</small></div><button class="btn danger" onclick="sportDelete('${x.id}')" aria-label="Supprimer la séance">×</button></div>`).join('')||'<p class="small">Aucune séance enregistrée.</p>'}</div></div>`)}
function sportAdd(){const name=$('#sportName')?.value.trim(),date=$('#sportDate')?.value,minutes=Number($('#sportMinutes')?.value),notes=$('#sportNotes')?.value.trim()||'';if(!name||!date||!Number.isInteger(minutes)||minutes<1||minutes>1440)return toast('Vérifie l’activité, la date et la durée');put('sportSessions',[...get('sportSessions',[]),{id:travelNewId(),name,date,minutes,notes}]);sport();toast('Séance enregistrée')}
function sportDelete(id){if(!confirm('Supprimer cette séance ?'))return;put('sportSessions',get('sportSessions',[]).filter(x=>x.id!==id));sport()}
function travelNewId(){return typeof crypto!=='undefined'&&crypto.randomUUID?crypto.randomUUID():String(Date.now())+Math.random().toString(36).slice(2)}
function travelDateDays(a,b){return Math.max(1,Math.min(180,Math.round((new Date(b+'T12:00:00')-new Date(a+'T12:00:00'))/86400000)+1))}
function travelDateAt(t,i){let d=new Date(t.start+'T12:00:00');d.setDate(d.getDate()+i);return d.toLocaleDateString('fr-FR',{weekday:'short'})+' '+nexoDisplayDate(d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'))}
function travelEscAttr(v){return esc(v==null?'':v)}
function travel(){travelId=null;travelTab='planning';travelList()}
function travelFilterList(query){
 const q=String(query||'').trim().toLocaleLowerCase('fr-FR');
 const cards=document.querySelectorAll('.travel-list-card[data-travel-search]');
 let visible=0;
 cards.forEach(card=>{const show=(card.getAttribute('data-travel-search')||'').includes(q);card.style.display=show?'':'none';if(show)visible++});
 const empty=document.getElementById('travel-search-empty');if(empty)empty.style.display=cards.length&&!visible?'block':'none';
}
function nexoValenceDemo(){
 const existing=travelStore();if(existing.some(t=>t.id==='nexo-valence-demo-2jours'))return;
 const now=new Date(),start=[now.getFullYear(),String(now.getMonth()+1).padStart(2,'0'),String(now.getDate()).padStart(2,'0')].join('-');
 const next=new Date(now.getFullYear(),now.getMonth(),now.getDate()+1),end=[next.getFullYear(),String(next.getMonth()+1).padStart(2,'0'),String(next.getDate()).padStart(2,'0')].join('-');
 const step=(day,time,title,type,place,notes='')=>({id:travelNewId(),day,time,title,type,place,notes,url:'',photos:[]});
 const contact=(name,type,phone,address,city='Valence')=>({id:travelNewId(),name,type,phone,address,city,email:'',note:'Exemple fictif : coordonnées à vérifier avant utilisation.'});
 const demo={id:'nexo-valence-demo-2jours',name:'🇪🇸 Valence — Démonstration (2 jours)',destination:'Valence, Espagne',start,end,dayPlaces:{'0':'Valence, Espagne','1':'Valence, Espagne'},cover:'',steps:[
 step(0,'08:00','Arrivée à Valence','Transport','Aéroport de Valence','Exemple : arrivée et transfert vers le centre.'),step(0,'09:30','Petit-déjeuner','Restaurant','Centre-ville de Valence'),step(0,'10:30','Cité des arts et des sciences','Visite','Av. del Professor López Piñero, València','Découverte du complexe architectural.'),step(0,'13:00','Déjeuner près du centre','Restaurant','Valence'),step(0,'15:00','Vieille ville et cathédrale','Visite','Plaça de la Reina, València'),step(0,'18:00','Plage de la Malvarrosa','Plage','Platja de la Malva-rosa, València'),step(0,'20:30','Dîner valencien','Restaurant','Valence'),
 step(1,'08:30','Petit-déjeuner','Restaurant','Valence'),step(1,'10:00','Marché central','Visite','Mercat Central de València'),step(1,'12:30','Jardins du Turia','Visite','Jardí del Túria, València'),step(1,'14:00','Déjeuner paella','Restaurant','Valence'),step(1,'16:00','Récupérer les bagages','Hôtel','Centre-ville de Valence'),step(1,'18:00','Départ','Transport','Aéroport de Valence')],
 bookings:[{id:travelNewId(),title:'Hôtel à Valence (exemple)',type:'Hébergement',date:start,done:false,reference:'DÉMO — aucune réservation',url:''},{id:travelNewId(),title:'Visite Cité des arts (exemple)',type:'Activité',date:start,done:false,reference:'DÉMO',url:''},{id:travelNewId(),title:'Transport retour (exemple)',type:'Transport',date:end,done:false,reference:'DÉMO',url:''}],
 contacts:[contact('Hôtel à Valence — exemple','Hôtel','','Centre-ville, Valence'),contact('Office de tourisme — exemple','Autre','','Valence'),contact('Transport local — exemple','Transport','','Valence'),contact('Restaurant valencien — exemple','Restaurant','','Valence'),contact('Urgence — exemple','Urgence','','Valence')],
 documents:[{id:travelNewId(),name:'EXEMPLE — billet de transport.pdf',category:'Billet',size:0,date:start,data:'',demo:true},{id:travelNewId(),name:'EXEMPLE — réservation hôtel.pdf',category:'Hébergement',size:0,date:start,data:'',demo:true},{id:travelNewId(),name:'EXEMPLE — assurance voyage.pdf',category:'Assurance',size:0,date:start,data:'',demo:true}],
 checklist:[{id:travelNewId(),title:'Pièce d’identité',done:false},{id:travelNewId(),title:'Bagages',done:true},{id:travelNewId(),title:'Réserver les visites',done:false}],budget:[],expenses:[]};
 try{travelSave([...existing,demo])}catch(e){console.warn('Démo Valence non enregistrée',e)}
}
async function travelList(){await nxTravelStartup;await nxTravelQueue;setHead('Mes voyages','Planifiez vos aventures jour par jour');let trips=travelStore().slice().sort((a,b)=>String(b.start||'').localeCompare(String(a.start||'')));content(`<div class="travel-list-head"><h2><span class="travel-list-plane" aria-hidden="true">✈</span><span>Mes voyages</span></h2><button class="travel-plus" onclick="travelCreateForm()" aria-label="Créer un voyage">＋</button></div><input id="travel-search" class="travel-search" type="search" placeholder="Rechercher un voyage…" aria-label="Rechercher un voyage" oninput="travelFilterList(this.value)"><div id="travel-search-empty" class="card" style="display:none">Aucun voyage correspondant.</div>${trips.map(t=>{let n=travelDateDays(t.start,t.end);return `<section class="travel-list-card" data-travel-search="${esc((t.name+' '+(t.destination||'')).toLocaleLowerCase('fr-FR'))}" onclick="travelOpen('${t.id}')" role="button" tabindex="0" onkeydown="if(event.key==='Enter')travelOpen('${t.id}')">${travelCoverMarkup(t)}<h2>${esc(t.name)}</h2><p>${travelPrettyDate(t.start)} – ${travelPrettyDate(t.end)} · ${n} jours</p><p>⌖ ${esc(t.destination||'Destination à définir')}</p><div class="travel-metrics"><div><strong>${n}</strong><span>Jours</span></div><div><strong>${t.destination?t.destination.split(/[,·;]/).filter(Boolean).length:0}</strong><span>Destinations</span></div><div><strong>${t.bookings.length}</strong><span>Réservations</span></div></div></section>`}).join('')||'<div class="card">Aucun voyage pour le moment. Crée ton premier itinéraire !</div>'}<div class="travel-bulk-actions"><button class="btn primary" onclick="travelExportAll()">Exporter mes voyages</button><button class="btn" onclick="travelImportAllPrompt()">Importer mes voyages</button></div>`)}
function travelPrettyDate(d){return nexoDisplayDate(d)}
function travelCreateForm(){travelPendingCover='';setHead('Nouveau voyage');content(`<div class="card stack"><h2>Créer un voyage</h2><div class="travel-form"><label>Nom du voyage<input id="trName" class="field" placeholder="Thaïlande 2027" maxlength="90"></label><label>Destination(s)<input id="trDest" class="field" placeholder="Bangkok, Koh Kood…" maxlength="180"></label><label>Départ<input id="trStart" type="date" class="field" value="${travelToday()}"></label><label>Retour<input id="trEnd" type="date" class="field" value="${travelToday()}"></label><div class="travel-cover-picker"><label for="trCover">Photo de couverture (facultatif)</label><input id="trCover" type="file" accept="image/*" onchange="travelPreviewCover(this)"><img id="trCoverPreview" class="travel-cover-preview" style="display:none" alt="Aperçu de la couverture"></div><button class="nx-accent-action btn primary" onclick="travelCreate()">Créer le voyage</button><button class="btn" onclick="travelList()">Annuler</button></div></div>`)}
let travelPendingCover='';
function travelPreviewCover(input){let f=input.files&&input.files[0];if(!f)return;travelReadCover(f).then(data=>{travelPendingCover=data;let img=$('#trCoverPreview');if(img){img.src=data;img.style.display='block'}}).catch(e=>alert('Photo non utilisable : '+e.message))}
function travelReadCover(file){return new Promise((resolve,reject)=>{if(!file.type.startsWith('image/'))return reject(Error('Choisis une image.'));if(file.size>20*1024*1024)return reject(Error('Image trop volumineuse (20 Mo maximum).'));let reader=new FileReader();reader.onerror=()=>reject(Error('Lecture impossible'));reader.onload=()=>{let im=new Image();im.onerror=()=>reject(Error('Format non pris en charge'));im.onload=()=>{try{let scale=Math.min(1,1200/im.width,1200/im.height),c=document.createElement('canvas');c.width=Math.max(1,Math.round(im.width*scale));c.height=Math.max(1,Math.round(im.height*scale));c.getContext('2d').drawImage(im,0,0,c.width,c.height);let data=c.toDataURL('image/jpeg',.76);if(data.length>1200000)throw Error('Photo trop lourde après compression');resolve(data)}catch(e){reject(e)}};im.src=reader.result};reader.readAsDataURL(file)})}
function travelCoverMarkup(t){return typeof t.cover==='string'&&/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(t.cover)?`<img class="travel-cover" src="${t.cover}" alt="Couverture du voyage">`:''}
function travelCreate(){let name=$('#trName').value.trim(),destination=$('#trDest').value.trim(),start=$('#trStart').value,end=$('#trEnd').value;if(!name||!start||!end||end<start||travelDateDays(start,end)>180){toast('Vérifie le nom et les dates (180 jours maximum)');return}let t={id:travelNewId(),name,destination,start,end,cover:travelPendingCover,dayPlaces:{},steps:[],bookings:[],budget:[],checklist:[]};let all=travelStore();all.push(t);try{travelSave(all)}catch(e){return alert('Stockage insuffisant : essaie une autre photo ou une image plus légère.')}travelPendingCover='';travelOpen(t.id)}
function travelFind(){return travelStore().find(t=>t.id===travelId)}
async function travelMutate(fn){await nxTravelStartup;const selectedDay=travelDay;let all=travelStore(),t=all.find(t=>t.id===travelId);if(!t)return;fn(t);await travelSave(all);travelDay=selectedDay;travelRender(true);travelRestoreSelectedDay()}
function travelRestoreSelectedDay(){const rail=document.querySelector('.travel-days'),active=rail?.querySelector('button.active');if(rail&&active){rail.scrollLeft=Math.max(0,active.offsetLeft-(rail.clientWidth-active.offsetWidth)/2)}}
function travelOpen(id){travelId=id;travelDay=0;travelTab='today';travelRender()}
function travelRender(preservePosition=false){const savedY=preservePosition?window.scrollY:0;let t=travelFind();if(!t)return travelList();setHead('Mes voyages');let n=travelDateDays(t.start,t.end);travelDay=Math.max(0,Math.min(n-1,travelDay));content(`<div class="bar"><button onclick="travelList()">← Mes voyages</button>${nxShareBtn("nxShareStart('travel')")}</div><section class="travel-detail-hero">${travelCoverMarkup(t)}<h2>${esc(t.name)}</h2><p>${travelPrettyDate(t.start)} – ${travelPrettyDate(t.end)} · ${n} jours</p><p>⌖ ${esc(t.destination||'Destination à définir')}</p><div class="travel-metrics"><div><strong>${n}</strong><span>Jours</span></div><div><strong>${t.destination?t.destination.split(/[,·;]/).filter(Boolean).length:0}</strong><span>Destinations</span></div><div><strong>${t.bookings.length}</strong><span>Réservations</span></div></div></section><div class="travel-tabs">${[['today','Aujourd’hui'],['planning','Planning'],['budget','Budget'],['bookings','Réservations'],['checklist','Checklist'],['documents','Documents'],['contacts','Contacts'],['settings','Options']].map(([id,label])=>`<button class="${travelTab===id?'active':''}" onclick="travelSwitchTab('${id}')">${label}</button>`).join('')}</div><div id="travelContent"></div>`);if(travelTab==='today')travelTodayView(t);else if(travelTab==='documents')travelDocumentsView(t);else if(travelTab==='contacts')travelContactsView(t);else if(travelTab==='planning'){travelPlanning(t,n);travelRestoreSelectedDay()}else if(travelTab==='bookings')travelBookings(t);else if(travelTab==='budget')travelBudget(t);else if(travelTab==='checklist')travelChecklist(t);else travelOptions(t);if(preservePosition){window.scrollTo(0,savedY);requestAnimationFrame(()=>window.scrollTo(0,savedY))}}

// Switch travel sections without rebuilding the hero or changing scroll position.
function travelSwitchTab(id){
 if(!['today','planning','budget','bookings','checklist','documents','contacts','settings'].includes(id))return;
 const t=travelFind();if(!t)return;
 const y=window.scrollY;
 travelTab=id;
 document.querySelectorAll('.travel-tabs button').forEach((b,i)=>{
  const key=['today','planning','budget','bookings','checklist','documents','contacts','settings'][i];
  b.classList.toggle('active',key===id);
 });
 const n=travelDateDays(t.start,t.end);
 if(id==='today')travelTodayView(t);else if(id==='documents')travelDocumentsView(t);else if(id==='contacts')travelContactsView(t);else if(id==='planning'){travelPlanning(t,n);travelRestoreSelectedDay()}
 else if(id==='bookings')travelBookings(t);
 else if(id==='budget')travelBudget(t);
 else if(id==='checklist')travelChecklist(t);
 else travelOptions(t);
 window.scrollTo(0,y);
 requestAnimationFrame(()=>window.scrollTo(0,y));
}


/* GEN 2.6.54 — Voyage: aujourd'hui, documents, contacts. Tout est local. */
function travelLocalDay(){const d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')}
let nexoContactFilter='Tous',nexoDocFilter='Tous';
function nexoTravelIcon(type){const v=String(type||'').toLowerCase();return /h[oô]tel|hébergement|check/.test(v)?'🛏️':/train|métro|transfert|transport|vol|avion/.test(v)?'🚆':/restaurant|d[iî]ner|déjeuner|repas/.test(v)?'🍽️':/plage/.test(v)?'🏖️':/visite|musée|cit[eé]|activité/.test(v)?'🏛️':'📍'}
function travelTodayView(t){
 const day=travelLocalDay(),inRange=day>=t.start&&day<=t.end;
 const index=inRange?Math.round((new Date(day+'T12:00:00')-new Date(t.start+'T12:00:00'))/86400000):-1;
 const steps=inRange?travelOrderedSteps(t.steps.filter(x=>x.day===index)):[];
 $('#travelContent').innerHTML=`<section class="nexo-travel-screen"><div class="nexo-travel-screen-head"><h2>${esc(new Date(day+'T12:00:00').toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long',year:'numeric'}))}</h2></div><div class="nexo-today-pills"><span>📍 ${esc(travelDayPlace(t,Math.max(index,0)))}</span><span>Jour ${inRange?index+1:'—'}</span></div>${!inRange?'<p class="small">Ce voyage n’a pas lieu aujourd’hui. Consulte le planning pour voir ses étapes.</p>':''}<div class="nexo-today-timeline">${steps.map(x=>`<button class="nexo-today-row" onclick="travelDay=${index};travelSwitchTab('planning')"><span class="nexo-today-time">${esc(x.time||'—')}</span><span class="nexo-today-dot"></span><span class="nexo-today-card"><span class="nexo-today-emoji">${nexoTravelIcon(x.type||x.title)}</span><span class="nexo-today-info"><strong>${esc(x.title)}</strong><small>${esc(x.type||'Étape')}</small><small>${esc(x.place||'')}</small></span><span class="nexo-arrow">›</span></span></button>`).join('')||'<p class="small">Aucune étape prévue aujourd’hui.</p>'}</div></section>`;
}
function nexoDocCategory(x){const v=String(x.category||'Autre').toLowerCase();return /billet|transport|vol/.test(v)?'Billets':/h[eé]berg|h[oô]tel/.test(v)?'Hébergements':/assur/.test(v)?'Assurances':'Autres'}
function travelDocumentsView(t){
 const docs=Array.isArray(t.documents)?t.documents:[];
 $('#travelContent').innerHTML=`<section class="nexo-travel-screen"><div class="nexo-travel-screen-head"><h2>Documents de voyage</h2><label class="nexo-add-label">Ajouter<input type="file" accept="application/pdf,image/*" multiple onchange="travelDocumentsAdd(this)" hidden></label></div><div class="nexo-filter-rail">${['Tous','Billets','Hébergements','Assurances','Autres'].map(k=>`<button class="${nexoDocFilter===k?'active':''}" onclick="nexoDocFilter='${k}';travelDocumentsView(travelFind())">${k}</button>`).join('')}</div><div class="nexo-doc-list">${docs.filter(x=>nexoDocFilter==='Tous'||nexoDocCategory(x)===nexoDocFilter).map(x=>`<div class="nexo-doc-row"><button class="nexo-doc-main" onclick="travelDocumentOpen('${x.id}')"><span class="nexo-doc-thumb">📄<small>${x.name.toLowerCase().endsWith('.pdf')?'PDF':'IMG'}</small></span><span class="nexo-doc-copy"><strong>${esc(x.name)}</strong><small>${esc(x.date||'')}${x.date?' · ':''}${Math.round((x.size||0)/1024)} Ko</small><span class="nexo-category">${esc(x.category||'Autre')}</span></span></button><button class="nexo-doc-more" onclick="travelDocumentDelete('${x.id}')" aria-label="Supprimer le document">×</button></div>`).join('')||'<p class="small">Aucun document dans cette catégorie.</p>'}</div></section>`;
}
function travelDocumentActions(id){travelDocumentDelete(id)}
async function travelDocumentsAdd(input){
 const files=Array.from(input.files||[]);if(!files.length)return;
 const all=travelStore(),t=all.find(x=>x.id===travelId);if(!t)return;
 t.documents=Array.isArray(t.documents)?t.documents:[];
 try{
  for(const f of files){if(f.size>2*1024*1024){alert('Fichier trop volumineux : '+f.name+' (2 Mo maximum)');continue}
   if(f.type!=='application/pdf'&&!f.type.startsWith('image/')){alert('Format non accepté : '+f.name);continue}
   const data=await new Promise((resolve,reject)=>{const r=new FileReader();r.onload=()=>resolve(r.result);r.onerror=reject;r.readAsDataURL(f)});
   const category=prompt('Catégorie du document : Billet, Hébergement, Assurance, Administratif ou Autre', 'Autre')||'Autre';
   t.documents.push({id:travelNewId(),name:f.name.slice(0,140),category:category.slice(0,50),size:f.size,data});
  }
  travelSave(all);travelDocumentsView(t);toast('Documents enregistrés');
 }catch(e){alert('Stockage local insuffisant : réduis la taille ou le nombre de documents.')} 
}
function travelDocumentOpen(id){
 const doc=travelFind()?.documents?.find(x=>String(x.id)===String(id));if(!doc)return;
 const layer=document.createElement('div');layer.className='nexo-doc-preview';layer.setAttribute('role','dialog');layer.setAttribute('aria-modal','true');layer.setAttribute('aria-label','Aperçu du document');
 const top=document.createElement('div');top.className='nexo-doc-preview-top';
 const title=document.createElement('strong');title.textContent=doc.name||'Document';
 const close=document.createElement('button');close.type='button';close.textContent='✕ Fermer';close.onclick=()=>layer.remove();top.append(title,close);layer.append(top);
 if(doc.demo){const note=document.createElement('p');note.textContent='Document de démonstration : aucun fichier réel n’est associé à cet exemple.';layer.append(note)}
 else if(/^data:(application\/pdf|image\/[^;]+);base64,/.test(doc.data||'')){
  if(doc.data.startsWith('data:application/pdf')){const frame=document.createElement('iframe');frame.title=doc.name||'Document PDF';frame.src=doc.data;layer.append(frame)}
  else{const img=document.createElement('img');img.alt=doc.name||'Document';img.src=doc.data;layer.append(img)}
  const share=document.createElement('button');share.type='button';share.textContent='Partager / enregistrer le fichier';share.className='btn';share.onclick=()=>travelDocumentShare(id);layer.append(share);
 }else{const note=document.createElement('p');note.textContent='Ce document ne contient pas de fichier lisible.';layer.append(note)}
 layer.addEventListener('click',e=>{if(e.target===layer)layer.remove()});document.body.append(layer);
}

function travelDocumentShare(id){
 const doc=travelFind()?.documents?.find(x=>String(x.id)===String(id));
 if(!doc||typeof doc.data!=='string'||!doc.data.startsWith('data:')){alert('Fichier indisponible');return}
 try{
  const match=/^data:([^;,]+)?(?:;[^,]*)?;base64,(.*)$/s.exec(doc.data);
  if(!match)throw Error('Format non pris en charge');
  const mime=match[1]||'application/octet-stream';
  const binary=atob(match[2]);const bytes=new Uint8Array(binary.length);
  for(let i=0;i<binary.length;i++)bytes[i]=binary.charCodeAt(i);
  const blob=new Blob([bytes],{type:mime});
  const filename=doc.name||'document';
  const file=new File([blob],filename,{type:mime});
  if(navigator.share&&(!navigator.canShare||navigator.canShare({files:[file]}))){
   navigator.share({files:[file],title:filename}).catch(e=>{
    if(e?.name==='AbortError')return;
    travelDocumentSaveBlob(blob,filename);
   });
  }else travelDocumentSaveBlob(blob,filename);
 }catch(e){alert('Impossible de partager ce document : '+(e.message||e))}
}
function travelDocumentSaveBlob(blob,name){
 const url=URL.createObjectURL(blob);
 const a=document.createElement('a');a.href=url;a.download=name||'document';a.style.display='none';document.body.append(a);a.click();a.remove();
 setTimeout(()=>URL.revokeObjectURL(url),60000);
}
function travelDocumentDelete(id){if(!confirm('Supprimer ce document du voyage ?'))return;travelMutate(t=>{t.documents=(t.documents||[]).filter(x=>x.id!==id)})}
function travelContactsView(t){const contacts=Array.isArray(t.contacts)?t.contacts:[];
 $('#travelContent').innerHTML=`<section class="nexo-travel-screen"><div class="nexo-travel-screen-head"><h2>Contacts utiles</h2><button class="nexo-add-label" onclick="travelContactForm()">Ajouter</button></div><div class="nexo-filter-rail">${['Tous','Hôtels','Transports','Guides','Urgence','Autres'].map(k=>`<button class="${nexoContactFilter===k?'active':''}" onclick="nexoContactFilter='${k}';travelContactsView(travelFind())">${k}</button>`).join('')}</div><div class="nexo-contact-list">${contacts.filter(x=>{if(nexoContactFilter==='Tous')return true;const ty=String(x.type||'').toLowerCase();return nexoContactFilter==='Hôtels'?ty.includes('hôtel'):nexoContactFilter==='Transports'?ty.includes('transport'):nexoContactFilter==='Guides'?ty.includes('guide'):nexoContactFilter==='Urgence'?ty.includes('urgence'):!['hôtel','transport','guide','urgence'].some(y=>ty.includes(y))}).map(x=>`<div class="nexo-contact-swipe" data-contact-id="${esc(x.id)}"><div class="nexo-contact-row"><button class="nexo-contact-info" onclick="travelContactDetail('${x.id}')"><span class="nexo-contact-thumb">${/hôtel/i.test(x.type)?'🏨':/transport/i.test(x.type)?'🚕':/urgence/i.test(x.type)?'🆘':/guide/i.test(x.type)?'🧭':'📍'}</span><span class="nexo-contact-copy"><strong>${esc(x.name)}</strong><small>${esc(x.type||'Contact')}${x.city?' · '+esc(x.city):''}</small><small>${esc(x.phone||'')}</small></span></button><div class="nexo-contact-actions"><a href="${x.phone?'tel:'+encodeURIComponent(x.phone):'#'}" ${x.phone?'':'aria-disabled="true"'} aria-label="Appeler">${nexoContactSvg('phone')}</a><a href="${x.phone?'sms:'+encodeURIComponent(x.phone):x.email?'mailto:'+encodeURIComponent(x.email):'#'}" aria-label="Message">${nexoContactSvg('message')}</a><button onclick="travelContactMap('${x.id}')" aria-label="Itinéraire">${nexoContactSvg('map')}</button></div></div><button type="button" class="nexo-contact-swipe-delete" onclick="travelContactDelete('${x.id}')" aria-label="Supprimer ${esc(x.name)}">Supprimer</button></div>`).join('')||'<p class="small">Aucun contact dans cette catégorie.</p>'}</div></section>`;
 nexoInitContactSwipe();
}
function nexoInitContactSwipe(){
 const nodes=[...document.querySelectorAll('#travelContent .nexo-contact-swipe')];
 nodes.forEach(node=>{let startX=0,startY=0,mode='',wasOpen=false;
  node.addEventListener('touchstart',e=>{if(e.touches.length!==1)return;startX=e.touches[0].clientX;startY=e.touches[0].clientY;mode='';wasOpen=node.classList.contains('open')},{passive:true});
  node.addEventListener('touchmove',e=>{if(e.touches.length!==1)return;const dx=e.touches[0].clientX-startX,dy=e.touches[0].clientY-startY;if(!mode&&Math.max(Math.abs(dx),Math.abs(dy))>10)mode=Math.abs(dx)>Math.abs(dy)*1.35?'horizontal':'vertical';if(mode==='horizontal'&&e.cancelable)e.preventDefault()},{passive:false});
  node.addEventListener('touchend',e=>{if(mode!=='horizontal'||!e.changedTouches.length)return;const dx=e.changedTouches[0].clientX-startX;if(dx< -35){nodes.forEach(n=>{if(n!==node)n.classList.remove('open')});node.classList.add('open')}else if(dx>35)node.classList.remove('open');else node.classList.toggle('open',wasOpen)},{passive:true});
  node.querySelector('.nexo-contact-row')?.addEventListener('click',e=>{if(node.classList.contains('open')){e.preventDefault();e.stopPropagation();node.classList.remove('open')}},true);
 });
}
function travelContactForm(id){const x=id?travelFind()?.contacts?.find(x=>x.id===id):null;$('#travelContent').innerHTML=`<section class="card stack"><h2>${x?'Modifier':'Ajouter'} un contact</h2><div class="travel-form"><input type="hidden" id="tcId" value="${x?esc(x.id):''}"><label>Nom<input id="tcName" class="field" maxlength="100" value="${esc(x?.name||'')}"></label><label>Type<select id="tcType" class="field">${['Hôtel','Transport','Guide','Urgence','Restaurant','Autre'].map(v=>`<option ${v===(x?.type||'Hôtel')?'selected':''}>${v}</option>`).join('')}</select></label><label>Ville<input id="tcCity" class="field" maxlength="100" value="${esc(x?.city||'')}"></label><label>Téléphone<input id="tcPhone" class="field" type="tel" maxlength="40" value="${esc(x?.phone||'')}"></label><label>E-mail<input id="tcEmail" class="field" type="email" maxlength="150" value="${esc(x?.email||'')}"></label><label>Adresse<input id="tcAddress" class="field" maxlength="200" value="${esc(x?.address||'')}"></label><label>Site web<input id="tcWebsite" class="field" type="url" maxlength="250" value="${esc(x?.website||'')}"></label><label>Notes<input id="tcNote" class="field" maxlength="300" value="${esc(x?.note||'')}"></label><button class="nx-accent-action btn primary" onclick="travelContactSave()">Enregistrer le contact</button><button class="btn" onclick="travelContactsView(travelFind())">Annuler</button>${x?`<button class="btn danger" onclick="travelContactDelete('${x.id}')">Supprimer</button>`:''}</div></section>`}
function nexoContactSvg(kind){const paths={phone:'<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.2 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.35 1.91.69 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.26a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.69A2 2 0 0 1 22 16.92z"/>',message:'<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8z"/><circle cx="9" cy="12" r=".6" fill="currentColor"/><circle cx="13" cy="12" r=".6" fill="currentColor"/><circle cx="17" cy="12" r=".6" fill="currentColor"/>',map:'<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0z"/><circle cx="12" cy="10" r="2.5"/>',copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/>',mail:'<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m2 7 10 7 10-7"/>',globe:'<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"/>'};return '<svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(paths[kind]||paths.map)+'</svg>'}
function nexoContactCopy(value){if(!value)return; if(navigator.clipboard?.writeText){navigator.clipboard.writeText(value).then(()=>toast('Copié')).catch(()=>toast('Copie impossible'))}else{const el=document.createElement('textarea');el.value=value;document.body.append(el);el.select();try{document.execCommand('copy');toast('Copié')}catch(e){toast('Copie impossible')}el.remove()}}
function travelContactDetail(id){
 const x=travelFind()?.contacts?.find(x=>x.id===id);if(!x)return;
 const icon=/hôtel/i.test(x.type)?'🏨':/transport/i.test(x.type)?'🚕':/urgence/i.test(x.type)?'🆘':/guide/i.test(x.type)?'🧭':/restaurant/i.test(x.type)?'🍽️':'📍';
 const phone=x.phone||'',email=x.email||'',address=x.address||'',website=x.website||'';
 const safeWebsite=(value)=>{try{const url=new URL(/^https?:\/\//i.test(value)?value:'https://'+value);return ['https:','http:'].includes(url.protocol)?url.href:''}catch(e){return ''}};
 const copyRow=(kind,label,value)=>value?`<div class="nexo-contact-data-row"><span class="nexo-contact-data-icon">${nexoContactSvg(kind)}</span><div class="nexo-contact-data-text"><strong>${label}</strong><span>${esc(value)}</span></div><button type="button" class="nexo-contact-copy-btn" data-copy="${esc(value)}" aria-label="Copier ${label}">${nexoContactSvg('copy')}</button></div>`:'';
 $('#travelContent').innerHTML=`<section class="nexo-travel-screen nexo-contact-profile"><div class="nexo-travel-screen-head"><button class="nexo-contact-back" onclick="travelContactsView(travelFind())" aria-label="Retour">←</button><h2>Contact</h2><button class="nexo-add-label" onclick="travelContactForm('${id}')">Modifier</button></div><div class="nexo-contact-profile-hero"><span class="nexo-contact-profile-photo">${icon}</span><div class="nexo-contact-profile-intro"><h2>${esc(x.name)}</h2><p>${esc(x.type||'Contact')}${x.city?' · '+esc(x.city):''}</p></div></div><div class="nexo-contact-profile-actions"><a ${phone?'href="tel:'+encodeURIComponent(phone)+'"':'aria-disabled="true"'}>${nexoContactSvg('phone')}<span>Appeler</span></a><a ${phone?'href="sms:'+encodeURIComponent(phone)+'"':email?'href="mailto:'+encodeURIComponent(email)+'"':'aria-disabled="true"'}>${nexoContactSvg('message')}<span>Message</span></a><button onclick="travelContactMap('${id}')">${nexoContactSvg('map')}<span>Itinéraire</span></button></div><div class="nexo-contact-profile-data">${copyRow('map','Adresse',address)}${copyRow('phone','Téléphone',phone)}${copyRow('mail','E-mail',email)}${website&&safeWebsite(website)?`<div class="nexo-contact-data-row"><span class="nexo-contact-data-icon">${nexoContactSvg('globe')}</span><div class="nexo-contact-data-text"><strong>Site web</strong><a class="nexo-contact-website-link" href="${esc(safeWebsite(website))}" target="_blank" rel="noopener noreferrer">${esc(website)} ↗</a></div><button type="button" class="nexo-contact-copy-btn" data-copy="${esc(website)}" aria-label="Copier Site web">${nexoContactSvg('copy')}</button></div>`:copyRow('globe','Site web',website)}</div>${x.note?`<div class="nexo-contact-profile-notes"><h3>Notes</h3><div>${esc(x.note)}</div></div>`:''}</section>`;
 document.querySelectorAll('#travelContent .nexo-contact-copy-btn').forEach(b=>b.addEventListener('click',()=>nexoContactCopy(b.dataset.copy)));
}
function travelContactMap(id){const x=travelFind()?.contacts?.find(x=>x.id===id);if(!x)return;const addr=x.address||[x.name,x.city].filter(Boolean).join(', ');if(!addr)return toast('Adresse manquante');window.location.href='https://maps.apple.com/?q='+encodeURIComponent(addr)}
function travelContactEdit(id){travelContactForm(id)}
function travelContactSave(){const name=$('#tcName').value.trim();if(!name)return toast('Indique un nom');const id=$('#tcId').value;const data={name,type:$('#tcType').value,city:$('#tcCity').value.trim(),address:$('#tcAddress').value.trim(),phone:$('#tcPhone').value.trim(),email:$('#tcEmail').value.trim(),website:$('#tcWebsite').value.trim(),note:$('#tcNote').value.trim()};travelMutate(t=>{t.contacts=Array.isArray(t.contacts)?t.contacts:[];const x=t.contacts.find(x=>x.id===id);if(x)Object.assign(x,data);else t.contacts.push({id:travelNewId(),...data})});toast('Contact enregistré')}
function travelContactDelete(id){if(!confirm('Supprimer ce contact ?'))return;travelMutate(t=>{t.contacts=(t.contacts||[]).filter(x=>x.id!==id)})}

function travelFormatComments(v){return esc(String(v||'').replace(/\r\n?/g,'\n'))}
function travelSelectDay(i){
 const t=travelFind();if(!t)return;
 const n=travelDateDays(t.start,t.end);
 travelDay=Math.max(0,Math.min(n-1,i));
 // Only refresh the planning section: preserve page vertical scroll and the
 // selected date's position instead of recreating the whole trip page.
 travelPlanning(t,n);
 const active=document.querySelector('.travel-days button.active');
 if(active){const rail=active.parentElement;const target=active.offsetLeft-(rail.clientWidth-active.offsetWidth)/2;rail.scrollLeft=Math.max(0,target)}
}
function travelOrderedSteps(steps){return [...steps].sort((a,b)=>{const ao=Number.isFinite(Number(a.order))&&a.order!==undefined?Number(a.order):null,bo=Number.isFinite(Number(b.order))&&b.order!==undefined?Number(b.order):null;if(ao!==null&&bo!==null)return ao-bo;return String(a.time||'').localeCompare(String(b.time||''))})}
function travelPlanning(t,n){let d=t.start;$('#travelContent').innerHTML=`<div class="travel-section-title"><h2>Programme du voyage</h2><span>Jour ${travelDay+1} / ${n}</span></div><div class="travel-days">${Array.from({length:n},(_,i)=>`<button class="${travelDay===i?'active':''}" onclick="travelSelectDay(${i})"><span>Jour ${i+1}</span><strong>${travelDateAt(t,i).replace(/^\S+ /,'')}</strong><small>${esc(travelDayPlace(t,i))}</small></button>`).join('')}</div><div class="travel-day-location"><span>📍 ${esc(travelDayPlace(t,travelDay))}</span><button class="btn" onclick="travelDayLocationForm()">Modifier la localisation</button></div><div class="travel-timeline" id="travelSteps"></div><button class="nx-accent-action btn primary travel-add-step" onclick="travelStepForm()">＋ Ajouter une étape</button>`;let steps=travelOrderedSteps(t.steps.filter(x=>x.day===travelDay));$('#travelSteps').innerHTML=steps.map((x,i)=>`<div class="travel-step"><div class="travel-time">${esc(x.time||'—')}</div><div class="travel-step-body"><strong>${esc(x.title)}</strong><small>⌖ ${esc(x.place||x.type)}</small>${Array.isArray(x.photos)&&x.photos.length?`<div class="nexo-step-photos">${x.photos.map((photo,j)=>`<button type="button" class="nexo-step-photo" onclick="travelViewStepPhoto('${x.id}',${j})" aria-label="Voir la photo ${j+1}"><img src="${photo}" alt="Photo de l'étape"></button>`).join('')}</div>`:''}${x.notes?`<small class="travel-step-comments">${travelFormatComments(x.notes)}</small>`:''}${x.url?`<small><a class="travel-link" target="_blank" rel="noopener noreferrer" href="${travelSafeUrl(x.url)}">Ouvrir le lien</a></small>`:''}<div class="travel-actions"><button onclick="travelAddStepPhotos('${x.id}')">📷 Photos</button><button onclick="travelStepForm('${x.id}')">Modifier</button><button onclick="travelMoveStep('${x.id}',-1)" ${i===0?'disabled':''}>↑</button><button onclick="travelMoveStep('${x.id}',1)" ${i===steps.length-1?'disabled':''}>↓</button><button class="travel-danger" onclick="travelRemove('steps','${x.id}')">Supprimer</button></div></div></div>`).join('')||'<p class="travel-empty">Aucune étape prévue pour cette journée. Ajoute ta première activité !</p>'}
function travelDayPlace(t,i){let custom=t.dayPlaces&&t.dayPlaces[String(i)];if(typeof custom==='string'&&custom.trim())return custom.trim();let steps=t.steps.filter(x=>x.day===i);return steps.find(x=>x.place)?.place||t.destination?.split(/[,·;]/)[0]?.trim()||'À organiser'}
function travelDayLocationForm(){let t=travelFind();if(!t)return;let current=t.dayPlaces&&t.dayPlaces[String(travelDay)]||'';$('#travelContent').innerHTML=`<div class="card stack"><h2>Localisation du jour ${travelDay+1}</h2><p class="muted">${esc(travelDateAt(t,travelDay))} · Choisis une ville, une île ou une région pour cette journée.</p><div class="travel-form"><label>Destination du jour<input class="field" id="travelDayLocation" maxlength="150" placeholder="Bangkok, Koh Kood…" value="${travelEscAttr(current)}"></label><button class="nx-accent-action btn primary" onclick="travelSaveDayLocation()">Enregistrer la localisation</button><button class="btn" onclick="travelRender()">Annuler</button></div></div>`}
function travelSaveDayLocation(){let value=$('#travelDayLocation').value.trim();travelMutate(t=>{if(!t.dayPlaces||typeof t.dayPlaces!=='object')t.dayPlaces={};if(value)t.dayPlaces[String(travelDay)]=value;else delete t.dayPlaces[String(travelDay)]});toast('Localisation du jour enregistrée')}
function travelSafeUrl(url){try{let u=new URL(url);return ['https:','http:'].includes(u.protocol)?esc(u.href):'#'}catch{return '#'}}
async function travelAddStepPhotos(id){
 const input=document.createElement('input');input.type='file';input.accept='image/*';input.multiple=true;
 input.onchange=async()=>{
  const files=Array.from(input.files||[]).slice(0,8);
  if(!files.length)return;
  const all=travelStore(),trip=all.find(t=>t.id===travelId),step=trip?.steps.find(x=>String(x.id)===String(id));
  if(!step)return;
  step.photos=Array.isArray(step.photos)?step.photos:[];
  if(step.photos.length+files.length>12){toast('Maximum 12 photos par étape');return}
  try{
   for(const file of files){
    if(!file.type.startsWith('image/'))continue;
    const data=await travelCompressStepPhoto(file);
    step.photos.push(data);
   }
   await travelSave(all);
   travelRender(true);
   toast('Photos ajoutées à cette étape');
  }catch(e){alert('Impossible de sauvegarder les photos. Espace local insuffisant : essaie moins de photos.')}
 };
 input.click();
}
function travelCompressStepPhoto(file){
 return new Promise((resolve,reject)=>{
  const url=URL.createObjectURL(file),img=new Image();
  img.onload=()=>{
   try{
    const scale=Math.min(1,1000/Math.max(img.naturalWidth,img.naturalHeight));
    const canvas=document.createElement('canvas');
    canvas.width=Math.max(1,Math.round(img.naturalWidth*scale));
    canvas.height=Math.max(1,Math.round(img.naturalHeight*scale));
    canvas.getContext('2d').drawImage(img,0,0,canvas.width,canvas.height);
    URL.revokeObjectURL(url);resolve(canvas.toDataURL('image/jpeg',0.68));
   }catch(e){URL.revokeObjectURL(url);reject(e)}
  };
  img.onerror=()=>{URL.revokeObjectURL(url);reject(Error('Image illisible'))};
  img.src=url;
 });
}
function travelViewStepPhoto(id,index){
 const step=travelFind()?.steps.find(x=>String(x.id)===String(id)),photo=step?.photos?.[index];
 if(!photo)return;
 const overlay=document.createElement('div');overlay.className='nexo-photo-overlay';
 const image=document.createElement('img');image.src=photo;image.alt='Photo de '+step.title;
 const close=document.createElement('button');close.textContent='✕ Fermer';close.className='btn';
 close.onclick=()=>overlay.remove();
 const remove=document.createElement('button');remove.textContent='Supprimer cette photo';remove.className='btn danger';
 remove.onclick=()=>{
  if(!confirm('Supprimer cette photo de l’étape ?'))return;
  const all=travelStore(),trip=all.find(t=>t.id===travelId),item=trip?.steps.find(x=>String(x.id)===String(id));
  if(!item)return;
  item.photos.splice(index,1);
  try{travelSave(all);overlay.remove();travelRender(true)}catch(e){toast('Suppression non enregistrée')}
 };
 overlay.append(close,image,remove);document.body.append(overlay);
}
function travelStepForm(id){let t=travelFind(),x=t.steps.find(s=>s.id===id)||{day:travelDay,time:'09:00',title:'',type:'Visite',place:'',notes:'',url:''};$('#travelContent').innerHTML=`<div class="card stack"><h2>${id?'Modifier':'Ajouter'} une étape</h2><div class="travel-form"><label>Heure<input class="field" type="time" id="tsTime" value="${travelEscAttr(x.time)}"></label><label>Activité / étape<input class="field" id="tsTitle" maxlength="140" value="${travelEscAttr(x.title)}" placeholder="Visite du Grand Palais"></label><label>Type<select class="field" id="tsType">${['Visite','Transport','Hébergement','Restaurant','Activité','Autre'].map(k=>`<option ${x.type===k?'selected':''}>${k}</option>`).join('')}</select></label><label>Lieu<input class="field" id="tsPlace" maxlength="200" value="${travelEscAttr(x.place)}"></label><label>Notes<textarea class="field" id="tsNotes" rows="3">${esc(x.notes)}</textarea></label><label>Lien (optionnel)<input class="field" type="url" id="tsUrl" value="${travelEscAttr(x.url)}" placeholder="https://..."></label><button class="nx-accent-action btn primary" onclick="travelStepSave('${id||''}')">Enregistrer</button><button class="btn" onclick="travelRender()">Annuler</button></div></div>`}
function travelStepSave(id){
let title=$('#tsTitle').value.trim();
if(!title)return toast('Indique le nom de l’étape');
const data={day:travelDay,time:$('#tsTime').value,title,type:$('#tsType').value,place:$('#tsPlace').value.trim(),notes:$('#tsNotes').value.replace(/\r\n?/g,'\n').trim(),url:$('#tsUrl').value.trim()};
const all=travelStore(),trip=all.find(t=>t.id===travelId);
if(!trip)return toast('Voyage introuvable');
const step=trip.steps.find(x=>String(x.id)===String(id));
const savedId=step?step.id:travelNewId();
if(step)Object.assign(step,data);else {const daySteps=travelOrderedSteps(trip.steps.filter(x=>x.day===travelDay));if(daySteps.length)daySteps.forEach((s,i)=>{s.order=i});trip.steps.push({id:savedId,...data,order:daySteps.length});}
try{
 travelSave(all);
 const persisted=travelStore().find(t=>t.id===travelId)?.steps.find(x=>String(x.id)===String(savedId));
 if(!persisted||persisted.notes!==data.notes)throw Error('La modification n’a pas été retrouvée dans le stockage.');
 travelRender();travelRestoreSelectedDay();
 toast('Étape et commentaire enregistrés');
}catch(e){alert('Impossible d’enregistrer la modification. Vérifie l’espace de stockage de ton iPhone, puis réessaie. '+(e?.message||''))}
}
function travelMoveStep(id,delta){travelMutate(t=>{const arr=travelOrderedSteps(t.steps.filter(x=>x.day===travelDay));const i=arr.findIndex(x=>String(x.id)===String(id)),j=i+delta;if(i<0||j<0||j>=arr.length)return;[arr[i],arr[j]]=[arr[j],arr[i]];arr.forEach((step,index)=>{step.order=index});})}
async function travelMoveItem(kind,id,delta){
 if(kind!=='bookings'&&kind!=='checklist')return;
 await nxTravelStartup;
 const all=travelStore(),trip=all.find(t=>t.id===travelId);
 if(!trip||!Array.isArray(trip[kind]))return;
 const items=trip[kind],i=items.findIndex(x=>String(x.id)===String(id)),j=i+delta;
 if(i<0||j<0||j>=items.length)return;
 [items[i],items[j]]=[items[j],items[i]];
 await travelSave(all);
 const section=document.querySelector('#travelContent details.travel-manage');
 travelRender(true);
 const restored=document.querySelector('#travelContent details.travel-manage');
 if(restored)restored.open=true;
}
function travelRemove(kind,id){if(!confirm('Supprimer cet élément ?'))return;travelMutate(t=>{t[kind]=t[kind].filter(x=>x.id!==id)});if(kind==='bookings'){const m=document.getElementById('travel-booking-manage');if(m)m.open=true}}
function travelBookings(t){$('#travelContent').innerHTML=`<section class="travel-summary"><h2 class="travel-summary-title">Suivi des réservations</h2>${t.bookings.map(x=>`<label class="travel-booking-line travel-check-line nexo-booking-compact"><input class="travel-check-input" type="checkbox" aria-label="Confirmer ${travelEscAttr(x.title)}" ${x.done?'checked':''} onchange="travelToggleBookingInPlace('${x.id}',this)"><span class="travel-booking-main"><strong>${esc(x.title)}</strong><small>${esc(x.type)}${x.date?' · '+esc(nexoDisplayDate(x.date)):''}${x.reference?' · Réf. '+esc(x.reference):''}</small>${x.url?`<a class="travel-link" target="_blank" rel="noopener noreferrer" href="${travelSafeUrl(x.url)}">Voir la confirmation ↗</a>`:''}</span><span class="travel-booking-status ${x.done?'ok':''}">${x.done?'Confirmé':'À réserver'}</span></label>`).join('')||'<p class="travel-empty">Aucune réservation pour ce voyage.</p>'}</section><details class="travel-manage" id="travel-booking-manage"><summary>Gérer les réservations et en ajouter ＋</summary>${t.bookings.map(x=>`<div class="travel-row nexo-booking-manage-row"><span class="nexo-order-arrows"><button class="nexo-order-btn" onclick="travelMoveItem('bookings','${x.id}',-1)" aria-label="Monter ${travelEscAttr(x.title)}">↑</button><button class="nexo-order-btn" onclick="travelMoveItem('bookings','${x.id}',1)" aria-label="Descendre ${travelEscAttr(x.title)}">↓</button></span><span class="nexo-booking-manage-name">${esc(x.title)}</span><button class="btn nexo-booking-edit" onclick="travelEditBooking('${x.id}')" aria-label="Modifier ${travelEscAttr(x.title)}">Modifier</button><button class="btn nexo-booking-delete" onclick="travelRemove('bookings','${x.id}')" aria-label="Supprimer ${travelEscAttr(x.title)}">×</button></div>`).join('')}<div class="travel-form" id="travel-booking-form"><label>Réservation<input id="tbTitle" class="field" placeholder="Hôtel Bangkok"></label><label>Type<select id="tbType" class="field"><option>Hôtel</option><option>Vol</option><option>Train</option><option>Ferry</option><option>Transfert</option><option>Activité</option><option>Autre</option></select></label><label>Date<input id="tbDate" class="field" type="date"></label><label>Référence<input id="tbRef" class="field" maxlength="100"></label><label>Lien de confirmation<input id="tbUrl" class="field" type="url" placeholder="https://..."></label><button class="nx-accent-action btn primary" id="travel-booking-submit" onclick="travelAddBooking()">Ajouter la réservation</button><button class="btn" id="travel-booking-cancel" style="display:none" onclick="travelCancelBookingEdit()">Annuler</button></div></details>`}
let travelEditingBookingId=null;
function travelEditBooking(id){const t=travelFind(),b=t?.bookings.find(x=>String(x.id)===String(id));if(!b)return;travelEditingBookingId=id;document.getElementById('tbTitle').value=b.title||'';document.getElementById('tbType').value=b.type||'Autre';document.getElementById('tbDate').value=b.date||'';document.getElementById('tbRef').value=b.reference||'';document.getElementById('tbUrl').value=b.url||'';document.getElementById('travel-booking-submit').textContent='Enregistrer les modifications';document.getElementById('travel-booking-cancel').style.display='';document.getElementById('travel-booking-form').scrollIntoView({behavior:'smooth',block:'nearest'})}
function travelCancelBookingEdit(){travelEditingBookingId=null;['tbTitle','tbDate','tbRef','tbUrl'].forEach(id=>{const el=document.getElementById(id);if(el)el.value=''});const type=document.getElementById('tbType');if(type)type.value='Hôtel';document.getElementById('travel-booking-submit').textContent='Ajouter la réservation';document.getElementById('travel-booking-cancel').style.display='none'}
function travelAddBooking(){let title=$('#tbTitle').value.trim();if(!title)return toast('Indique une réservation');const payload={title,type:$('#tbType').value,date:$('#tbDate').value,reference:$('#tbRef').value.trim(),url:$('#tbUrl').value.trim()};const editingId=travelEditingBookingId;travelEditingBookingId=null;travelMutate(t=>{if(editingId){const b=t.bookings.find(x=>String(x.id)===String(editingId));if(b)Object.assign(b,payload)}else t.bookings.push({id:travelNewId(),...payload,done:false})});const manage=document.getElementById('travel-booking-manage');if(manage)manage.open=true}

function travelToggleBookingInPlace(id,checkbox){
 const all=travelStore(),trip=all.find(t=>t.id===travelId);
 const booking=trip?.bookings.find(x=>String(x.id)===String(id));
 if(!booking)return;
 booking.done=checkbox.checked;
 try{travelSave(all)}catch(e){checkbox.checked=!checkbox.checked;toast('Stockage indisponible');return}
 document.querySelectorAll('#travelContent input.travel-check-input').forEach(input=>{
   if(input!==checkbox && input.getAttribute('onchange')?.includes(id))input.checked=booking.done;
 });
 const row=checkbox.closest('.travel-check-line'),status=row?.querySelector('.travel-booking-status');
 if(status){status.textContent=booking.done?'Confirmé':'À réserver';status.classList.toggle('ok',booking.done)}
}
function travelToggle(kind,id){travelMutate(t=>{let x=t[kind].find(x=>x.id===id);if(x)x.done=!x.done})}
function travelBudgetSpent(t,categoryId){return (t.expenses||[]).filter(e=>e.categoryId===categoryId).reduce((n,e)=>n+(Number(e.amount)||0),0)}
function travelBudget(t){
const expenses=Array.isArray(t.expenses)?t.expenses:[];
const planned=t.budget.reduce((n,b)=>n+(Number(b.planned)||0),0);
const spent=t.budget.reduce((n,b)=>n+(Number(b.actual)||0)+travelBudgetSpent(t,b.id),0);
const categoryRows=t.budget.map(b=>{const actual=(Number(b.actual)||0)+travelBudgetSpent(t,b.id),limit=Number(b.planned)||0,percent=limit>0?Math.min(100,Math.max(0,actual/limit*100)):actual>0?100:0;return `<div class="travel-budget-line"><div class="travel-budget-label"><span>${esc(b.category)}</span><strong>${money(actual)} <small class="travel-budget-planned">/ ${money(limit)} prévus</small></strong></div><div class="travel-budget-track" role="progressbar" aria-label="Dépenses ${travelEscAttr(b.category)}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(percent)}"><div class="travel-budget-fill" style="width:${percent}%"></div></div></div>`}).join('');
$('#travelContent').innerHTML=`<section class="travel-summary"><h2 class="travel-summary-title">Budget du voyage</h2><div class="travel-budget-total">${money(planned)}</div><p class="travel-summary-sub">Dépenses réelles par catégorie, comparées au budget prévu</p>${categoryRows||'<p class="travel-empty">Crée une catégorie pour commencer.</p>'}<div class="travel-summary-extra"><div><span>Dépensé</span><strong>${money(spent)}</strong></div><div><span>Reste disponible</span><strong>${money(planned-spent)}</strong></div></div></section>
<details class="travel-manage" open><summary>Ajouter une dépense ＋</summary><div class="travel-form"><label>Catégorie<select id="teCategory" class="field">${t.budget.map(b=>`<option value="${travelEscAttr(b.id)}">${esc(b.category)}</option>`).join('')}</select></label><label>Description<input id="teTitle" class="field" maxlength="120" placeholder="Billet de train, hôtel…"></label><label>Montant dépensé (€)<input id="teAmount" class="field" type="number" min="0.01" step="0.01" placeholder="0,00"></label><label>Date<input id="teDate" class="field" type="date" value="${travelToday()}"></label><button class="nx-accent-action btn primary" onclick="travelAddExpense()" ${t.budget.length?'':'disabled'}>Enregistrer la dépense</button></div></details>
<details class="travel-manage"><summary>Historique des dépenses (${expenses.length})</summary>${expenses.slice().reverse().map(e=>{let b=t.budget.find(x=>x.id===e.categoryId);return `<div class="travel-expense-item"><div><strong>${esc(e.title||'Dépense')}</strong><small>${esc(b?.category||'Catégorie supprimée')} · ${esc(nexoDisplayDate(e.date)||'Sans date')}</small></div><strong>${money(e.amount)}</strong><button class="btn danger" onclick="travelDeleteExpense('${e.id}')" aria-label="Supprimer la dépense">×</button></div>`}).join('')||'<p class="travel-empty">Aucune dépense enregistrée.</p>'}</details>
<details class="travel-manage"><summary>Gérer les budgets par catégorie ＋</summary>${t.budget.map(b=>`<div class="travel-row"><span><strong>${esc(b.category)}</strong><br><small>Budget : ${money(b.planned)}</small></span><button class="btn" onclick="travelEditBudget('${b.id}')">Modifier</button><button class="btn danger" onclick="travelRemoveBudget('${b.id}')">Supprimer</button></div>`).join('')}<div class="travel-form"><label>Nouvelle catégorie<input id="tbuCategory" class="field" placeholder="Hébergement"></label><label>Budget prévu (€)<input id="tbuPlanned" type="number" min="0" step="0.01" class="field" value="0"></label><button class="nx-accent-action btn primary" onclick="travelAddBudget()">Créer la catégorie</button></div></details>`;
}
function travelAddBudget(){const category=$('#tbuCategory').value.trim(),planned=Number($('#tbuPlanned').value);if(!category||!Number.isFinite(planned)||planned<0)return toast('Vérifie le nom et le budget');travelMutate(t=>t.budget.push({id:travelNewId(),category,planned,actual:0}));toast('Catégorie ajoutée')}
function travelAddExpense(){const categoryId=$('#teCategory')?.value,title=$('#teTitle')?.value.trim(),amount=Number($('#teAmount')?.value),date=$('#teDate')?.value;if(!categoryId||!title||!Number.isFinite(amount)||amount<=0||!date)return toast('Complète la dépense et son montant');if(!travelFind()?.budget.some(b=>b.id===categoryId))return toast('Catégorie introuvable');travelMutate(t=>{if(!Array.isArray(t.expenses))t.expenses=[];t.expenses.push({id:travelNewId(),categoryId,title,amount,date})});toast('Dépense ajoutée au budget')}
function travelDeleteExpense(id){if(!confirm('Supprimer cette dépense ?'))return;travelMutate(t=>{t.expenses=(t.expenses||[]).filter(e=>e.id!==id)})}
function travelEditBudget(id){const b=travelFind()?.budget.find(x=>x.id===id);if(!b)return;const value=prompt('Budget prévu (€) pour '+b.category,String(b.planned));if(value===null)return;const amount=Number(value.replace(',','.'));if(!Number.isFinite(amount)||amount<0||value.trim()==='')return toast('Montant invalide');travelMutate(t=>{const x=t.budget.find(x=>x.id===id);if(x)x.planned=amount})}
function travelRemoveBudget(id){const t=travelFind(),b=t?.budget.find(x=>x.id===id);if(!b)return;const linked=(t.expenses||[]).filter(x=>x.categoryId===id).length;if(linked){toast('Supprime d’abord les '+linked+' dépenses de cette catégorie');return}if(!confirm('Supprimer cette catégorie et son budget ?'))return;travelMutate(t=>{t.budget=t.budget.filter(x=>x.id!==id)})}
function travelChecklist(t){let done=t.checklist.filter(x=>x.done).length,all=t.checklist.length;$('#travelContent').innerHTML=`<section class="travel-summary"><h2 class="travel-summary-title">Préparatifs du voyage</h2><p class="travel-summary-sub">${done} sur ${all} préparatifs terminés</p><div class="travel-budget-track"><div class="travel-budget-fill" style="width:${all?100*done/all:0}%"></div></div>${t.checklist.map(x=>`<label class="travel-booking-line travel-check-line"><input class="travel-check-input" type="checkbox" aria-label="Cocher ${travelEscAttr(x.title)}" ${x.done?'checked':''} onchange="travelToggleChecklistInPlace('${x.id}',this)"><span class="travel-booking-main"><strong>${esc(x.title)}</strong></span><span class="travel-booking-status ${x.done?'ok':''}">${x.done?'Prêt':'À vérifier'}</span></label>`).join('')||'<p class="travel-empty">Aucun préparatif pour le moment.</p>'}</section><details class="travel-manage"><summary>Gérer la checklist et ajouter ＋</summary>${t.checklist.map(x=>`<div class="travel-row nexo-check-manage-row"><span class="nexo-order-arrows"><button class="nexo-order-btn" onclick="travelMoveItem('checklist','${x.id}',-1)" aria-label="Monter ${travelEscAttr(x.title)}">↑</button><button class="nexo-order-btn" onclick="travelMoveItem('checklist','${x.id}',1)" aria-label="Descendre ${travelEscAttr(x.title)}">↓</button></span><span>${esc(x.title)}</span><button class="btn danger" onclick="travelRemove('checklist','${x.id}')">Supprimer</button></div>`).join('')}<div class="travel-form"><label>Nouveau préparatif<input id="tclTitle" class="field" placeholder="Passeport, valise, assurance…"></label><button class="nx-accent-action btn primary" onclick="travelAddCheck()">Ajouter un préparatif</button></div></details>`}


function travelToggleChecklistInPlace(id,checkbox){
 const all=travelStore(),trip=all.find(t=>t.id===travelId);
 if(!trip)return;
 const item=trip.checklist.find(x=>x.id===id);if(!item)return;
 item.done=checkbox.checked;
 travelSave(all);
 const row=checkbox.closest('.travel-check-line');
 const status=row?.querySelector('.travel-booking-status');
 if(status){status.textContent=item.done?'Prêt':'À vérifier';status.classList.toggle('ok',item.done)}
 const count=trip.checklist.filter(x=>x.done).length,total=trip.checklist.length;
 const summary=document.querySelector('#travelContent .travel-summary-sub');
 if(summary)summary.textContent=`${count} sur ${total} préparatifs terminés`;
 const bar=document.querySelector('#travelContent .travel-budget-fill');
 if(bar)bar.style.width=`${total?100*count/total:0}%`;
}

function travelAddCheck(){let title=$('#tclTitle').value.trim();if(!title)return;travelMutate(t=>t.checklist.push({id:travelNewId(),title,done:false}))}
function travelOptions(t){$('#travelContent').innerHTML=`<div class="card stack"><h2>⚙️ Options du voyage</h2><div class="travel-form"><label>Titre du voyage<input id="travelEditName" class="field" maxlength="90" value="${travelEscAttr(t.name||'')}" placeholder="Nom du voyage"></label><label>Destination(s)<input id="travelEditDestination" class="field" maxlength="180" value="${travelEscAttr(t.destination||'')}" placeholder="Destinations du voyage"></label><button class="nx-accent-action btn primary" onclick="travelUpdateIdentity()">Enregistrer le titre et la destination</button></div><div class="travel-form"><label>Date de départ<input id="travelEditStart" type="date" class="field" value="${esc(t.start)}"></label><label>Date de retour<input id="travelEditEnd" type="date" class="field" value="${esc(t.end)}"></label><button class="nx-accent-action btn primary" onclick="travelUpdateDates()">Enregistrer les dates</button></div><div class="travel-cover-picker"><label for="travelCoverChange">Photo de couverture</label>${travelCoverMarkup(t)}<input type="file" id="travelCoverChange" accept="image/*" onchange="travelUpdateCover(this)"><button class="btn" onclick="travelRemoveCover()" ${t.cover?'':'disabled'}>Supprimer la photo</button></div><p>Enregistre une sauvegarde JSON de ton voyage dans Fichiers pour le restaurer sur cet iPhone ou un autre appareil.</p><button class="btn primary" onclick="travelExport('${t.id}')">Exporter ce voyage (JSON)</button><button class="btn" onclick="travelImportAllPrompt()">Importer mes voyages</button><button class="btn danger" onclick="travelDelete('${t.id}')">Supprimer ce voyage</button></div>`}
function travelUpdateIdentity(){
 const t=travelFind();if(!t)return;
 const name=($('#travelEditName')?.value||'').trim();
 const destination=($('#travelEditDestination')?.value||'').trim();
 if(!name){toast('Le titre du voyage est obligatoire');return}
 if(name===t.name&&destination===(t.destination||'')){toast('Aucune modification');return}
 travelMutate(trip=>{trip.name=name;trip.destination=destination});
 toast('Titre et destination mis à jour');
}
function travelUpdateDates(){
 const start=$('#travelEditStart').value,end=$('#travelEditEnd').value;
 if(!/^\d{4}-\d{2}-\d{2}$/.test(start)||!/^\d{4}-\d{2}-\d{2}$/.test(end)||end<start||travelDateDays(start,end)>180){toast('Vérifie les dates (180 jours maximum)');return}
 const t=travelFind();if(!t)return;
 if(start===t.start&&end===t.end){toast('Les dates sont inchangées');return}
 const oldDays=travelDateDays(t.start,t.end),newDays=travelDateDays(start,end);
 if(newDays<oldDays&&((t.steps||[]).some(x=>Number(x.day)>=newDays)||Object.keys(t.dayPlaces||{}).some(k=>Number(k)>=newDays))){
  if(!confirm('Le nouveau séjour est plus court. Les informations des jours hors période seront conservées, mais masquées jusqu’à un éventuel allongement du voyage. Continuer ?'))return;
 }
 travelMutate(t=>{t.start=start;t.end=end});toast('Dates du voyage mises à jour');
}
async function travelUpdateCover(input){let f=input.files&&input.files[0];if(!f)return;try{let data=await travelReadCover(f);await travelMutate(t=>t.cover=data);toast('Photo mise à jour')}catch(e){alert('Impossible de modifier la photo : '+e.message)}}
function travelRemoveCover(){if(!confirm('Supprimer la photo de couverture ?'))return;travelMutate(t=>delete t.cover)}
function travelDownload(filename,text){let a=document.createElement('a'),url=URL.createObjectURL(new Blob([text],{type:'application/json'}));a.href=url;a.download=filename;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1500)}
function travelValidImport(t){return !!(t&&typeof t.name==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(t.start)&&/^\d{4}-\d{2}-\d{2}$/.test(t.end)&&t.end>=t.start&&travelDateDays(t.start,t.end)<=180&&['steps','bookings','budget','checklist'].every(k=>Array.isArray(t[k])))}
// GEN 2.6.68 — sélection à l'export, import de un ou plusieurs voyages, choix des voyages à importer.
function travelSelectionModal(title,trips,onSubmit,submitLabel){
 const old=document.getElementById('nexo-trip-select');if(old)old.remove();
 const overlay=document.createElement('div');overlay.id='nexo-trip-select';overlay.className='settings-backdrop';
 overlay.onclick=e=>{if(e.target===overlay)overlay.remove()};
 const safe=trips.map((t,i)=>`<label style="display:flex;align-items:center;gap:12px;padding:12px 0;border-bottom:1px solid var(--border,#ddd)"><input type="checkbox" class="nexo-trip-choice" value="${i}" checked style="width:20px;height:20px;flex:none"><span><strong>${esc(t.name)}</strong><small style="display:block;opacity:.7">${esc(t.destination||'')} · ${esc(t.start||'')}</small></span></label>`).join('');
 overlay.innerHTML=`<section class="settings-panel" role="dialog" aria-modal="true" aria-label="${esc(title)}" style="max-height:85vh;overflow-y:auto"><div class="settings-title"><span>${esc(title)}</span><button class="settings-close" aria-label="Fermer" type="button" onclick="document.getElementById('nexo-trip-select').remove()">×</button></div><p>Sélectionne les voyages souhaités.</p><button class="btn" type="button" id="nexo-trip-toggle">Tout désélectionner</button><div>${safe}</div><button class="btn primary" type="button" id="nexo-trip-submit" style="margin-top:16px;width:100%">${esc(submitLabel)}</button></section>`;
 document.body.appendChild(overlay);
 const boxes=()=>[...overlay.querySelectorAll('.nexo-trip-choice')];
 const refresh=()=>{const count=boxes().filter(x=>x.checked).length;overlay.querySelector('#nexo-trip-submit').disabled=!count;overlay.querySelector('#nexo-trip-submit').textContent=submitLabel+' ('+count+')';overlay.querySelector('#nexo-trip-toggle').textContent=count===boxes().length?'Tout désélectionner':'Tout sélectionner'};
 overlay.querySelector('#nexo-trip-toggle').onclick=()=>{const value=!boxes().every(x=>x.checked);boxes().forEach(x=>x.checked=value);refresh()};
 boxes().forEach(x=>x.onchange=refresh);
 overlay.querySelector('#nexo-trip-submit').onclick=async()=>{const chosen=boxes().filter(x=>x.checked).map(x=>trips[Number(x.value)]);if(!chosen.length)return;overlay.querySelector('#nexo-trip-submit').disabled=true;try{const ok=await onSubmit(chosen);if(ok!==false)overlay.remove()}catch(e){alert('Opération impossible : '+(e.message||e));refresh()}};
 refresh();
}
async function travelExportAll(){
 await nxTravelStartup;await nxTravelQueue;const trips=travelStore();if(!trips.length){toast('Aucun voyage à exporter');return}
 travelSelectionModal('Exporter mes voyages',trips,chosen=>{const today=new Date().toISOString().slice(0,10);travelDownload('nexo-mes-voyages-'+today+'.json',JSON.stringify({app:'NEXO',format:'nexo-travels-all',version:1,exportedAt:new Date().toISOString(),trips:chosen},null,2));toast(chosen.length+' voyage(s) exporté(s)')},'Exporter');
}
function travelImportAllPrompt(){
 const el=document.createElement('input');el.type='file';el.accept='.json,application/json';
 el.onchange=async()=>{const file=el.files&&el.files[0];if(!file)return;
 try{
  const obj=JSON.parse(await file.text());
  const incoming=Array.isArray(obj.trips)?obj.trips:(obj.trip?[obj.trip]:null);
  if(!obj||!Array.isArray(incoming)||!incoming.every(travelValidImport))throw Error('Fichier JSON de voyages non reconnu');
  await nxTravelStartup;await nxTravelQueue;
  const ids=new Set(travelStore().map(t=>String(t.id)));
  const available=[];let duplicates=0;
  for(const trip of incoming){if(trip.id&&ids.has(String(trip.id))){duplicates++;continue}if(trip.id)ids.add(String(trip.id));available.push(trip)}
  if(!available.length){alert('Aucun voyage à importer : '+duplicates+' doublon(s) déjà présents.');return}
  travelSelectionModal('Importer mes voyages',available,async chosen=>{
   await nxTravelQueue;const existing=travelStore(),present=new Set(existing.map(t=>String(t.id))),added=[];let skipped=0;
   for(const trip of chosen){const copy=JSON.parse(JSON.stringify(trip));if(copy.id&&present.has(String(copy.id))){skipped++;continue}if(!copy.id)copy.id=travelNewId();present.add(String(copy.id));added.push(copy)}
   if(added.length){await travelSave([...existing,...added]);await nxTravelQueue}
   await travelList();alert(added.length+' voyage(s) importé(s). '+(duplicates+skipped)+' doublon(s) ignoré(s).');return true;
  },'Importer');
 }catch(e){alert('Importation impossible : '+(e.message||e))}};
 el.click();
}
async function travelExport(id){await nxTravelStartup;await nxTravelQueue;let t=travelStore().find(x=>x.id===id);if(!t)return;travelDownload('toolbox-voyage-'+t.start+'.json',JSON.stringify({app:'NEXO',version:10,trip:t},null,2))}
function travelImportPrompt(){let el=document.createElement('input');el.type='file';el.accept='.json,application/json';el.onchange=async()=>{let file=el.files[0];if(!file)return;try{let obj=JSON.parse(await file.text()),t=obj.trip;if(!t||typeof t.name!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(t.start)||!/^\d{4}-\d{2}-\d{2}$/.test(t.end)||t.end<t.start||travelDateDays(t.start,t.end)>180||!['steps','bookings','budget','checklist'].every(k=>Array.isArray(t[k])))throw Error();let all=travelStore();t.id=travelNewId();all.push(t);travelSave(all);travelOpen(t.id);toast('Voyage importé')}catch{alert('Sauvegarde JSON non reconnue')}};el.click()}
async function travelDelete(id){if(!confirm('Supprimer définitivement ce voyage et toutes ses étapes ?'))return;await nxTravelStartup;await nxTravelQueue;await travelSave(travelStore().filter(t=>t.id!==id));await nxTravelQueue;travelId=null;await travelList()}

const themeMedia=window.matchMedia('(prefers-color-scheme: dark)');
function nxSyncThemeColor(){
 const root=document.documentElement;
 const dark=root.dataset.theme==='dark';
 const hue=root.style.getPropertyValue('--nx-hue');
 const bg=hue?'hsl('+hue+(dark?' 45% 8%)':' 50% 94%)'):(dark?'#0b111c':'#f3f6fb');
 root.style.setProperty('--nx-canvas',bg);
 document.querySelector('meta[name="theme-color"]').content=bg;
}
function applyTheme(){const setting=get('theme','dark');document.documentElement.dataset.theme=setting==='system'?(themeMedia.matches?'dark':'light'):setting;nxSyncThemeColor()}
function nexoOpenGoogle(){
 if(document.getElementById('nexo-google-view'))return;
 const overlay=document.createElement('div');
 overlay.id='nexo-google-view';
 overlay.innerHTML='<div class="nexo-google-toolbar"><span>Redgifs</span><a href="https://www.redgifs.com/" target="_blank" rel="noopener noreferrer">Ouvrir dans Safari ↗</a></div><iframe title="Redgifs" src="https://www.redgifs.com/" referrerpolicy="no-referrer"></iframe><button type="button" class="nexo-google-close" aria-label="Fermer Redgifs et revenir à NEXO" onclick="nexoCloseGoogle()">✕</button>';
 document.body.appendChild(overlay);
}
function nexoCloseGoogle(){document.getElementById('nexo-google-view')?.remove()}


// Tableau de bord de stockage : lecture seule, sans migration ni suppression.
async function nexoShowStorage(){
 const host=document.getElementById('nexoStoragePanel');if(!host)return;
 const fmt=n=>n>=1073741824?(n/1073741824).toLocaleString('fr-FR',{maximumFractionDigits:2})+' Go':n>=1048576?(n/1048576).toLocaleString('fr-FR',{maximumFractionDigits:2})+' Mo':n>=1024?(n/1024).toLocaleString('fr-FR',{maximumFractionDigits:1})+' Ko':Math.round(n)+' octets';
 try{
  let usage=null,quota=null;
  if(navigator.storage&&navigator.storage.estimate){try{const e=await navigator.storage.estimate();usage=e.usage;quota=e.quota}catch(e){}}
  if(!document.getElementById('nexoStoragePanel'))return;
  if(usage===null||quota===null||quota<=0){host.innerHTML='<strong>Stockage non disponible</strong><p class="muted">Le navigateur ne fournit pas d’estimation de capacité.</p>';return}
  const remaining=Math.max(0,quota-usage),pct=Math.min(100,Math.max(0,usage/quota*100));
  host.innerHTML='<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px">'+
   '<div><div class="muted" style="margin-bottom:7px">Utilisé</div><strong style="font-size:clamp(18px,4.5vw,25px)">'+fmt(usage)+'</strong></div>'+
   '<div><div class="muted" style="margin-bottom:7px">Disponible</div><strong style="font-size:clamp(18px,4.5vw,25px)">'+fmt(remaining)+'</strong></div></div>'+
   '<div role="progressbar" aria-label="Stockage utilisé" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+pct.toFixed(4)+'" style="height:12px;overflow:hidden;border-radius:99px;background:#30435c;margin-top:20px"><div style="height:100%;width:'+pct+'%;background:#2c86ed;border-radius:99px"></div></div>'+
   '<div class="muted" style="display:flex;justify-content:space-between;gap:12px;margin-top:8px"><span>'+pct.toLocaleString('fr-FR',{maximumFractionDigits:2})+' % utilisé</span><span>Total : '+fmt(quota)+'</span></div>'+
   '<p class="muted" style="margin-top:15px;font-size:12px">Estimation du navigateur pour NEXO (données et caches). Le quota peut évoluer et n’est pas un espace réservé.</p>';
 }catch(e){host.textContent='Impossible de mesurer le stockage : '+e.message}
}

// Sauvegarde intégrale v2.8.96 : données locales et bases IndexedDB chiffrées.
// Les clés de chiffrement ne sont pas déchiffrées et les secrets maîtres ne sont jamais exportés en clair.
const BACKUP_FORMAT='digital-toolbox-full-backup';
const BACKUP_EXTRA_KEYS=['nexo_lifetime_v1','nexoMindsetDailyStatus_v1'];
const NX_BACKUP_DATABASES=['nexo-local-data','nexo-vault-v1','nexo-password-manager-v1'];
function isBackupKey(k){return /^tb_[A-Za-z0-9_-]{1,100}$/.test(k)||BACKUP_EXTRA_KEYS.includes(k)}
function backupKeys(){return Object.keys(localStorage).filter(isBackupKey).sort()}
function nxIdbRequest(req){return new Promise((resolve,reject)=>{req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error||Error('Lecture IndexedDB impossible'))})}
async function nxBackupEncode(v){
 if(v===undefined)return {__nexo_type:'undefined'};
 if(v===null||typeof v!=='object')return v;
 if(v instanceof Blob){const bytes=new Uint8Array(await v.arrayBuffer());return {__nexo_type:'blob',mime:v.type,bytes:nxBackupB64(bytes)}}
 if(v instanceof ArrayBuffer)return {__nexo_type:'buffer',bytes:nxBackupB64(new Uint8Array(v))};
 if(ArrayBuffer.isView(v))return {__nexo_type:'typed',kind:v.constructor.name,bytes:nxBackupB64(new Uint8Array(v.buffer,v.byteOffset,v.byteLength))};
 if(v instanceof Date)return {__nexo_type:'date',value:v.toISOString()};
 if(Array.isArray(v))return Promise.all(v.map(nxBackupEncode));
 const out={};for(const [key,value] of Object.entries(v))out[key]=await nxBackupEncode(value);return out;
}
function nxBackupB64(bytes){let result='';for(let i=0;i<bytes.length;i+=8192)result+=String.fromCharCode(...bytes.subarray(i,i+8192));return btoa(result)}
function nxBackupUnb64(s){if(typeof s!=='string'||s.length%4!==0||/[^A-Za-z0-9+/=]/.test(s))throw Error('Données binaires invalides');const binary=atob(s),out=new Uint8Array(binary.length);for(let i=0;i<binary.length;i++)out[i]=binary.charCodeAt(i);return out}
function nxBackupDecode(v){
 if(v===null||typeof v!=='object')return v;
 if(Array.isArray(v))return v.map(nxBackupDecode);
 if(Object.prototype.hasOwnProperty.call(v,'__nexo_type')){
  const t=v.__nexo_type;
  if(t==='undefined')return undefined;
  if(t==='date')return new Date(v.value);
  if(t==='blob')return new Blob([nxBackupUnb64(v.bytes)],{type:v.mime||''});
  if(t==='buffer')return nxBackupUnb64(v.bytes).buffer;
  if(t==='typed'){const buf=nxBackupUnb64(v.bytes).buffer;const types={Uint8Array,Int8Array,Uint16Array,Int16Array,Uint32Array,Int32Array,Float32Array,Float64Array,Uint8ClampedArray,DataView};const C=types[v.kind];if(!C)throw Error('Type binaire inconnu');return new C(buf)}
  throw Error('Type de données inconnu');
 }
 const out={};for(const [key,val] of Object.entries(v))out[key]=nxBackupDecode(val);return out;
}
async function nxBackupOpenDatabase(name,onlyExisting=true){
 if(onlyExisting&&typeof indexedDB.databases==='function'){
  const list=await indexedDB.databases();if(!list.some(db=>db.name===name))return null;
 }
 return new Promise((resolve,reject)=>{const r=indexedDB.open(name);let created=false;
  r.onupgradeneeded=()=>{created=true;try{r.transaction.abort()}catch(_){}};
  r.onsuccess=()=>resolve(r.result);r.onerror=()=>{if(created)resolve(null);else reject(r.error||Error('Base inaccessible : '+name))};r.onblocked=()=>reject(Error('Base occupée : '+name));
 });
}


function saveNexoFirstName(){const field=$('#nexoFirstName');if(!field)return;put('firstName',field.value.trim());toast('Prénom enregistré');if(document.querySelector('.gen2-shell')){closeSettings();gen2Home()}}
function closeSettings(){gen2Home()}
function updateThemeButtons(){document.querySelectorAll('.theme-option').forEach(el=>{const active=el.dataset.mode===get('theme','dark');el.classList.toggle('selected',active);el.setAttribute('aria-pressed',String(active))})}
function setTheme(mode){if(!['light','dark','system'].includes(mode))return;put('theme',mode);applyTheme();updateThemeButtons()}

// Garage & entretien V1 — données locales, aucune connexion réseau.
let garageSelected=null,garageTab='maintenance',garageYear=new Date().getFullYear();
let garageHistoryYear='total',garageHistoryExpanded=true,garageHistoryMonth=null;
let garageMode='auto',garageGlobalView=false;function garageAll(){garageGlobalView=true;garageMode='all';garage()}function garageAuto(){garageGlobalView=false;garageMode='auto';garage()}function garageMoto(){garageGlobalView=false;garageMode='moto';garage()}function garageInMode(v){return garageMode==='all'||(garageMode==='moto'?v.type==='moto'||v.type==='scooter':v.type!=='moto'&&v.type!=='scooter')}function garageModeTitle(){return garageMode==='all'?'Mon garage':garageMode==='moto'?'Ma Moto':'Mon Auto'}function garageModeType(){return garageMode==='moto'?'moto':'voiture'}
const GARAGE_PRESETS={
 moto:['Vidange','Entretien annuel','Usure pneu arrière','Usure pneu avant','Purge des liquides de frein','Purge liquide de refroidissement','Contrôle plaquettes et disques','Tension de la chaîne','Graissage de la chaîne'],
 voiture:['Vidange moteur','Filtre à huile','Filtre à air','Filtre habitacle','Bougies','Pneumatiques','Plaquettes de frein','Disques de frein','Liquide de frein','Liquide de refroidissement','Distribution','Batterie','Contrôle technique'],
 scooter:['Vidange moteur','Filtre à air','Bougies','Pneumatiques','Plaquettes de frein','Liquide de frein','Courroie / transmission','Batterie','Contrôle technique']};
const garageVehicles=()=>get('garageVehicles',[]);
const garageRecords=()=>get('garageRecords',[]);
const garagePlans=()=>get('garagePlans',[]);
const garageUid=()=>crypto.randomUUID();
const garageToday=()=>{const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};
function garageDatePlus(d,months){if(!d||!months)return '';const [y,m,day]=d.split('-').map(Number);const x=new Date(y,m-1+months,1),max=new Date(x.getFullYear(),x.getMonth()+1,0).getDate();return `${x.getFullYear()}-${String(x.getMonth()+1).padStart(2,'0')}-${String(Math.min(day,max)).padStart(2,'0')}`;}
function garageSave(k,data){try{put(k,data);return true}catch(e){alert('Stockage insuffisant : impossible d’enregistrer. '+e.message);return false}}
function garageFind(){return garageVehicles().find(v=>v.id===garageSelected)}
function garagePhoto(v){return v.photo?`<img src="${v.photo}" alt="Photo de ${esc(v.name)}" class="garage-photo">`:`<div class="garage-photo garage-placeholder">${v.type==='moto'?'🏍️':v.type==='scooter'?'🛵':'🚙'}</div>`}
function garagePlansFor(id){return garagePlans().filter(p=>p.vehicleId===id).map(p=>{const v=garageVehicles().find(x=>x.id===id);return v?.type==='moto'&&p.name==='Plaquettes de frein'?{...p,name:'Contrôle plaquettes et disques'}:p})}
function garageRecordsFor(id){return garageRecords().filter(r=>r.vehicleId===id)}
function garageLastIntervention(p,records){
 const matches=records.filter(r=>r.planId===p.id||(!r.planId&&String(r.name||'').trim().toLocaleLowerCase('fr-FR')===String(p.name||'').trim().toLocaleLowerCase('fr-FR')));
 return matches.sort((a,b)=>String(b.date||'').localeCompare(String(a.date||''))||(Number(b.km)||0)-(Number(a.km)||0))[0]||null;
}
function garageStatus(p,v){const rec=garageRecordsFor(v.id).filter(r=>r.planId===p.id).sort((a,b)=>b.date.localeCompare(a.date))[0];const date=p.nextDate||(rec&&p.months?garageDatePlus(rec.date,p.months):'');const km=p.nextKm||(rec&&p.kmInterval?Number(rec.km)+Number(p.kmInterval):0);const now=garageToday(),cur=Number(v.km)||0;
const due=(date&&date<=now)||(km&&cur>=km);
const alertDays=Number.isFinite(Number(v.alertDays))&&v.alertDays!==undefined?Math.max(0,Number(v.alertDays)):30;const alertKm=Number.isFinite(Number(v.alertKm))&&v.alertKm!==undefined?Math.max(0,Number(v.alertKm)):1000;const alertDate=new Date();alertDate.setHours(12,0,0,0);alertDate.setDate(alertDate.getDate()+alertDays);const alertDateStr=`${alertDate.getFullYear()}-${String(alertDate.getMonth()+1).padStart(2,'0')}-${String(alertDate.getDate()).padStart(2,'0')}`;const soon=(date&&date<=alertDateStr)||(km&&cur>=km-alertKm);
return {date,km,state:due?'late':soon?'soon':'ok'};}
function garage(){garageSelected=null;garageHome()}
function garageHome(){if(garageGlobalView)garageMode='all';garageSelected=null;setHead(garageModeTitle(),garageMode==='all'?'Tous vos véhicules et leurs entretiens':garageMode==='moto'?'Vos motos et leurs entretiens':'Vos voitures et leurs entretiens');const vs=garageVehicles().filter(garageInMode),ids=new Set(vs.map(v=>v.id)),rs=garageRecords().filter(r=>ids.has(r.vehicleId)),alerts=vs.reduce((n,v)=>n+garagePlansFor(v.id).filter(p=>garageStatus(p,v).state!=='ok').length,0),total=rs.filter(r=>r.date.startsWith(String(new Date().getFullYear()))).reduce((n,r)=>n+Number(r.cost||0),0);
content(`<div class="garage-top"><h2>${garageModeTitle()}</h2><button class="nx-accent-action btn primary" onclick="garageVehicleForm()">+ ${garageMode==='all'?'Véhicule':garageMode==='moto'?'Moto':'Auto'}</button></div>${garageMode==='all'?`<div class="garage-kpis"><div><strong>${vs.length}</strong><small>Véhicules</small></div><div><strong>${alerts}</strong><small>À prévoir</small></div><div><strong>${money(total)}</strong><small>Coûts cette année</small></div></div>`:`<div class="garage-import-home"><button class="btn" onclick="garageImportPicker()">Importer une sauvegarde</button></div>`}<div class="garage-grid">${vs.map(v=>`<button class="garage-vehicle" onclick="garageOpen('${v.id}')">${garagePhoto(v)}<strong>${esc(v.name)}</strong><small>${esc(v.type)} · ${esc(v.year||'—')} · ${fmt(v.km||0)} km</small><span class="garage-alert">${garagePlansFor(v.id).filter(p=>garageStatus(p,v).state!=='ok').length} entretien(s) à prévoir</span></button>`).join('')}</div>${!vs.length?'<div class="card">Ajoutez votre premier véhicule pour commencer votre carnet d’entretien.</div>':''}${garageMode==='all'?`<div class="garage-import-home"><button class="btn" onclick="garageImportPicker()">Importer une sauvegarde</button></div>`:`<div class="garage-kpis"><div><strong>${vs.length}</strong><small>Véhicules</small></div><div><strong>${alerts}</strong><small>À prévoir</small></div><div><strong>${money(total)}</strong><small>Coûts cette année</small></div></div>`}`)}
function garageVehicleForm(id=''){const v=garageVehicles().find(x=>x.id===id)||{type:garageModeType(),km:0};garageSelected=id||null;content(`<div class="card stack garage-form"><h2>${id?'Modifier le véhicule':'Ajouter un véhicule'}</h2><label>Nom du véhicule</label><input class="field" id="gvName" value="${esc(v.name||'')}" placeholder="Ex. Honda CBR500R"><label>Type</label><select class="field" id="gvType">${(garageMode==='all'?['voiture','moto','scooter']:garageMode==='moto'?['moto','scooter']:['voiture']).map(x=>`<option value="${x}" ${v.type===x?'selected':''}>${x}</option>`).join('')}</select><div class="two"><div><label>Marque</label><input class="field" id="gvBrand" value="${esc(v.brand||'')}"></div><div><label>Modèle</label><input class="field" id="gvModel" value="${esc(v.model||'')}"></div></div><div class="two"><div><label>Année</label><input class="field" id="gvYear" type="number" min="1900" max="2100" value="${esc(v.year||'')}"></div><div><label>Kilométrage</label><input class="field" id="gvKm" type="number" min="0" value="${esc(v.km||0)}"></div></div><label>Immatriculation (facultative)</label><input class="field" id="gvPlate" value="${esc(v.plate||'')}"><label>Date d'achat</label><div class="garage-date-shell" id="gvBoughtShell"><span class="garage-date-display" id="gvBoughtDisplay">${v.bought?nexoDisplayDate(v.bought):'Choisir une date'}</span><input id="gvBought" type="date" value="${esc(v.bought||'')}" aria-label="Date d’achat" onchange="document.getElementById('gvBoughtDisplay').textContent=this.value?nexoDisplayDate(this.value):'Choisir une date'"></div><label>Photo depuis l'iPhone (facultative)</label><input class="field" type="file" accept="image/*" id="gvPhoto" onchange="garageReadPhoto(this)"><div id="gvPhotoPreview">${v.photo?garagePhoto(v):''}</div><label>Notes</label><textarea class="field" id="gvNotes" rows="3">${esc(v.notes||'')}</textarea><button class="nx-accent-action btn primary" onclick="garageSaveVehicle('${id}')">Enregistrer</button><button class="btn" onclick="${id?`garageOpen('${id}')`:'garageHome()'}">Annuler</button>${id?`<button class="btn danger" onclick="garageDeleteVehicle('${id}')">Supprimer ce véhicule</button>`:''}</div>`);garagePhotoPending=v.photo||''}
let garagePhotoPending='';
function garageReadPhoto(input){const file=input.files&&input.files[0];if(!file)return;if(!file.type.startsWith('image/'))return toast('Choisis une image');if(file.size>12*1024*1024)return toast('Image trop volumineuse');const reader=new FileReader();reader.onload=()=>{const img=new Image();img.onload=()=>{const c=document.createElement('canvas'),scale=Math.min(1,900/img.width,900/img.height);c.width=Math.max(1,Math.round(img.width*scale));c.height=Math.max(1,Math.round(img.height*scale));c.getContext('2d').drawImage(img,0,0,c.width,c.height);garagePhotoPending=c.toDataURL('image/jpeg',.7);$('#gvPhotoPreview').innerHTML=`<img class="garage-photo" alt="Aperçu" src="${garagePhotoPending}">`};img.onerror=()=>toast('Image illisible');img.src=reader.result};reader.readAsDataURL(file)}
function garageSaveVehicle(id){const name=$('#gvName').value.trim(),km=Number($('#gvKm').value);if(!name||!Number.isFinite(km)||km<0)return toast('Vérifie le nom et le kilométrage');const vs=garageVehicles(),old=vs.find(v=>v.id===id),type=$('#gvType').value;const v={id:id||garageUid(),name,type,brand:$('#gvBrand').value.trim(),model:$('#gvModel').value.trim(),year:$('#gvYear').value,km,plate:$('#gvPlate').value.trim(),bought:$('#gvBought').value,notes:$('#gvNotes').value,photo:garagePhotoPending};if(old)Object.assign(old,v);else vs.push(v);if(!garageSave('garageVehicles',vs))return;
if(!old){const plans=garagePlans();GARAGE_PRESETS[type].forEach(name=>plans.push({id:garageUid(),vehicleId:v.id,name,months:0,kmInterval:0,nextDate:'',nextKm:0}));garageSave('garagePlans',plans)}
garageOpen(v.id);toast('Véhicule enregistré')}
function garageDeleteVehicle(id){if(!confirm('Supprimer ce véhicule et tout son historique d’entretien ? Les dépenses liées seront conservées.'))return;garageSave('garageVehicles',garageVehicles().filter(v=>v.id!==id));garageSave('garagePlans',garagePlans().filter(p=>p.vehicleId!==id));garageSave('garageRecords',garageRecords().filter(r=>r.vehicleId!==id));garageHome()}
function garageOpen(id,tab='maintenance'){if(garageSelected!==id){garageHistoryQuery='';garageHistoryMonth=null;}const vehicle=garageVehicles().find(v=>v.id===id);if(vehicle)garageMode=(vehicle.type==='moto'||vehicle.type==='scooter')?'moto':'auto';garageSelected=id;garageTab=tab;garageRender()}
function garageRender(){const v=garageFind();if(!v)return garageHome();setHead(v.name,garageModeTitle());const plans=garagePlansFor(v.id).sort((a,b)=>({late:0,soon:1,ok:2}[garageStatus(a,v).state]-{late:0,soon:1,ok:2}[garageStatus(b,v).state])),records=garageRecordsFor(v.id);content(`<div class="garage-top garage-detail-top"><button class="btn" onclick="garageHome()">← ${garageGlobalView?'Mon garage':garageModeTitle()}</button><div class="garage-top-actions"><button class="btn" onclick="garageVehicleForm('${v.id}')">Modifier</button>${nxShareBtn(`nxShareExtra('vehicle','${v.id}')`)}</div></div><div class="garage-hero">${garagePhoto(v)}<h2>${esc(v.name)}</h2><small>${esc(v.brand)} ${esc(v.model)} · ${fmt(v.km||0)} km</small><button class="btn" onclick="garageKmPrompt()">Actualiser le kilométrage</button></div><div class="garage-tabs">${[['maintenance','Entretien'],['history','Historique'],['costs','Coûts'],['settings','Réglages'],['info','Infos'],['options','Options']].map(([id,t])=>`<button class="${garageTab===id?'active':''}" onclick="garageOpen('${v.id}','${id}')">${t}</button>`).join('')}</div><div id="garageBody">${garageTab==='maintenance'?`<div class="garage-top"><h3>Entretiens à suivre</h3></div>${plans.map(p=>{const st=garageStatus(p,v),last=garageLastIntervention(p,records),nextDetails=[st.date?nexoDisplayDate(st.date):'Date non définie',st.km?fmt(st.km)+' km':''].filter(Boolean).join(' · '),lastDetails=last?[last.date?nexoDisplayDate(last.date):'Date non définie',last.km!==undefined&&last.km!==null&&last.km!==''?fmt(Number(last.km))+' km':''].filter(Boolean).join(' · '):'Aucun enregistré';return `<div class="card garage-entry garage-maintenance-entry"><div class="garage-maintenance-head"><strong class="garage-maintenance-title">${esc(p.name)}</strong><div class="garage-maintenance-side"><span class="garage-state ${st.state}">${st.state==='late'?'En retard':st.state==='soon'?'À prévoir':'À jour'}</span><button type="button" class="nx-accent-action btn primary garage-add-btn" onclick="garageRecordForm('','${p.id}')" aria-label="Enregistrer l'entretien ${esc(p.name)}" title="Enregistrer un entretien effectué">+</button></div></div><div class="garage-maintenance-separator"></div><div class="garage-maintenance-lines"><small><span class="garage-maintenance-label">Dernier entretien :</span> ${lastDetails}</small><small><span class="garage-maintenance-label">Prochain entretien :</span> ${nextDetails}</small></div></div>`}).join('')}`:garageTab==='history'?(garageAutoHistory(records)||`<div class="garage-top"><h3>Interventions</h3><button class="nx-accent-action btn primary" onclick="garageRecordForm()">+ Intervention</button></div>${records.sort((a,b)=>b.date.localeCompare(a.date)).map(r=>`<div class="card garage-entry garage-history-entry ${garageMode==='auto'?'garage-auto-history-entry':''}"><div><strong>${esc(r.name)}</strong><small>${nexoDisplayDate(r.date)} · ${fmt(r.km)} km · ${esc(r.provider==='self'?'Fait soi-même':r.garage||'Professionnel')}</small>${r.notes?`<small class="travel-step-comments">${esc(r.notes)}</small>`:''}</div><strong>${money(r.cost)}</strong><div class="garage-actions"><button class="btn" onclick="garageRecordForm('${r.id}')">Modifier</button><button class="btn danger" onclick="garageDeleteRecord('${r.id}')">Supprimer</button></div></div>`).join('')||'<div class="card">Aucune intervention enregistrée.</div>'}`):garageTab==='costs'?garageCosts(v,records)+garageHistorySummary(records):garageTab==='options'?garageVehicleOptions(v):garageTab==='settings'?`<div class="garage-top"><h3>Fréquence des entretiens</h3><button class="nx-accent-action btn primary" onclick="garagePlanForm()">+ Ajouter</button></div><div class="card stack"><h3>Alertes d’entretien</h3><p class="muted">Définis combien de jours ou de kilomètres avant une échéance le statut passe à « À prévoir ». Ces seuils s’appliquent uniquement à ce véhicule.</p><div class="two"><div><label>Anticipation (jours)</label><input class="field" id="garageAlertDays" type="number" min="0" step="1" value="${v.alertDays??30}"></div><div><label>Anticipation (km)</label><input class="field" id="garageAlertKm" type="number" min="0" step="1" value="${v.alertKm??1000}"></div></div><button class="nx-accent-action btn primary" onclick="garageSaveAlertSettings()">Enregistrer les seuils</button></div><p class="muted">Personnalise les échéances en mois, kilomètres ou les deux pour chaque entretien.</p>${plans.map(p=>{const st=garageStatus(p,v);return `<div class="card garage-entry garage-setting-entry"><div><strong>${esc(p.name)}</strong><small>${p.months?'Tous les '+p.months+' mois':'Sans fréquence calendaire'} · ${p.kmInterval?'Tous les '+fmt(p.kmInterval)+' km':'Sans fréquence kilométrique'}</small><small>${st.date?'Prochaine date : '+nexoDisplayDate(st.date):'Date non définie'}${st.km?' · '+fmt(st.km)+' km':''}</small></div><button class="btn garage-setting-btn" onclick="garagePlanForm('${p.id}')">Modifier</button></div>`}).join('')}`:`<div class="card stack"><h3>Informations du véhicule</h3><p>${esc(v.brand)} ${esc(v.model)} · ${esc(v.year||'Année inconnue')}</p><p>Immatriculation : ${esc(v.plate||'Non renseignée')}</p><p>Achat : ${nexoDisplayDate(v.bought)||'Non renseigné'}</p><p class="travel-step-comments">${esc(v.notes||'Aucune note')}</p></div>`}</div>`);if(garageTab==='history')garageFilterHistory()}
/* GEN 2.6.48 — Options des véhicules, identiques au parcours Mes voyages */
function garageVehicleOptions(v){
 return `<div class="card stack garage-vehicle-options"><h2>⚙️ Options du véhicule</h2>
 <button class="btn primary" onclick="garageVehicleForm('${v.id}')">Modifier les informations et la photo</button>
 <p>Enregistre une sauvegarde JSON du véhicule avec son historique d'entretien, ses échéances et ses dépenses liées, pour la restaurer sur cet iPhone ou un autre appareil.</p>
 <button class="btn primary" onclick="garageExportVehicle('${v.id}')">Exporter ce véhicule (JSON)</button>
 <button class="btn" onclick="garageImportPicker()">Importer une sauvegarde</button>
 <button class="btn danger" onclick="garageDeleteVehicle('${v.id}')">Supprimer ce véhicule</button></div>`;
}
/* GEN 2.6.47 — Export/import d'un véhicule et de son historique, entièrement local */
function garageExportVehicle(id){
 const vehicle=garageVehicles().find(v=>v.id===id);if(!vehicle)return toast('Véhicule introuvable');
 const plans=garagePlansFor(id),records=garageRecordsFor(id);
 const expenses=get('expenses',[]).filter(e=>records.some(r=>r.expenseId===e.id||e.garageRecordId===r.id));
 const bundle={format:'nexo-vehicle',version:1,exportedAt:new Date().toISOString(),vehicle,plans,records,expenses};
 const blob=new Blob([JSON.stringify(bundle,null,2)],{type:'application/json'}),url=URL.createObjectURL(blob);
 const a=document.createElement('a');a.href=url;a.download='nexo-vehicule-'+String(vehicle.name||'vehicule').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-zA-Z0-9_-]+/g,'-').slice(0,45)+'-'+garageToday()+'.json';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),10000);toast('Export du véhicule préparé');
}
function garageImportPicker(){let input=document.getElementById('nexoVehicleImportFile');if(!input){input=document.createElement('input');input.type='file';input.accept='.json,application/json';input.id='nexoVehicleImportFile';input.style.display='none';input.addEventListener('change',garageImportVehicleFile);document.body.appendChild(input)}input.value='';input.click()}
async function garageImportVehicleFile(ev){const file=ev.target.files?.[0];if(!file)return;if(file.size>12*1024*1024)return alert('Fichier trop volumineux (maximum 12 Mo).');let data;try{data=JSON.parse(await file.text())}catch{return alert('Le fichier JSON est illisible.')}if(data?.format!=='nexo-vehicle'||data.version!==1||!data.vehicle||!Array.isArray(data.plans)||!Array.isArray(data.records)||!Array.isArray(data.expenses||[]))return alert('Format non reconnu. Choisis un export de véhicule NEXO.');
 const vehicle=data.vehicle;if(!vehicle||typeof vehicle!=='object'||Array.isArray(vehicle)||typeof vehicle.id!=='string'||!vehicle.id||typeof vehicle.name!=='string'||!vehicle.name.trim()||!['voiture','moto','scooter'].includes(vehicle.type)||data.plans.length>500||data.records.length>10000||data.expenses.length>10000)return alert('Données de véhicule invalides.');
 if(!data.plans.every(p=>p&&typeof p.id==='string'&&p.id&&p.vehicleId===vehicle.id&&typeof p.name==='string')||!data.records.every(r=>r&&typeof r.id==='string'&&r.id&&r.vehicleId===vehicle.id))return alert('L’historique du fichier est incohérent.');
 const idsUnique=arr=>new Set(arr.map(x=>x.id)).size===arr.length;if(!idsUnique(data.plans)||!idsUnique(data.records)||!idsUnique(data.expenses))return alert('Le fichier contient des identifiants en double.');
 if(garageVehicles().some(v=>String(v.id)===String(vehicle.id)))return nxShareDuplicate('vehicle');
 if(!confirm('Importer « '+vehicle.name+' » avec '+data.records.length+' intervention(s), '+data.plans.length+' entretien(s) suivi(s) et '+data.expenses.length+' dépense(s) liée(s) ? Un nouveau véhicule sera créé, sans écraser les véhicules existants.'))return;
 const newId=vehicle.id,planIds=new Map(data.plans.map(p=>[p.id,garageUid()])),recordIds=new Map(data.records.map(r=>[r.id,garageUid()])),expenseIds=new Map(data.expenses.map(e=>[e.id,garageUid()]));
 const v={...vehicle,id:newId},plans=data.plans.map(p=>({...p,id:planIds.get(p.id),vehicleId:newId})),records=data.records.map(r=>({...r,id:recordIds.get(r.id),vehicleId:newId,planId:planIds.get(r.planId)||'',expenseId:expenseIds.get(r.expenseId)||undefined}));
 const expenses=data.expenses.map(e=>({...e,id:expenseIds.get(e.id),garageRecordId:recordIds.get(e.garageRecordId)||undefined}));
 // Préflight storage: one combined check before changing any persisted key.
 const writes=[['garageVehicles',[...garageVehicles(),v]],['garagePlans',[...garagePlans(),...plans]],['garageRecords',[...garageRecords(),...records]],['expenses',[...get('expenses',[]),...expenses]]];
 const before=writes.map(([key])=>[key,localStorage.getItem('tb_'+key)]);
 try{for(const [key,val] of writes)if(!put(key,val))throw Error('Stockage indisponible')}catch(err){for(const [key,old] of before){try{if(old===null)localStorage.removeItem('tb_'+key);else localStorage.setItem('tb_'+key,old)}catch{}}return alert('Import impossible : stockage local insuffisant. Aucune donnée existante ne doit être remplacée ; vérifie ta sauvegarde.');}
 garageOpen(newId);toast('Véhicule et historique importés');
}
function garageSaveAlertSettings(){const days=Number($('#garageAlertDays').value),km=Number($('#garageAlertKm').value);if(!Number.isSafeInteger(days)||days<0||days>3650||!Number.isSafeInteger(km)||km<0||km>1000000)return toast('Indique des seuils valides (jours et kilomètres entiers positifs).');const vs=garageVehicles(),v=vs.find(x=>x.id===garageSelected);if(!v)return;v.alertDays=days;v.alertKm=km;if(garageSave('garageVehicles',vs)){garageOpen(v.id,'settings');toast('Seuils d’alerte enregistrés')}}
function garageKmPrompt(){const v=garageFind(),s=prompt('Kilométrage actuel',String(v.km||0));if(s===null)return;const n=Number(s);if(!Number.isFinite(n)||n<0)return toast('Kilométrage invalide');const vs=garageVehicles();vs.find(x=>x.id===v.id).km=n;if(garageSave('garageVehicles',vs))garageRender()}
function garagePlanForm(id=''){const v=garageFind(),p=garagePlansFor(v.id).find(x=>x.id===id)||{name:'',months:0,kmInterval:0,nextDate:'',nextKm:0};content(`<div class="card stack garage-form"><h2>${id?'Modifier':'Nouvel'} entretien à suivre</h2><label>Opération</label><input class="field" id="gpName" value="${esc(p.name)}"><div class="two"><div><label>Tous les (mois)</label><input class="field" id="gpMonths" type="number" min="0" value="${p.months||''}" placeholder="Facultatif"></div><div><label>Tous les (km)</label><input class="field" id="gpKmInt" type="number" min="0" value="${p.kmInterval||''}" placeholder="Facultatif"></div></div><label>Prochaine date</label><div class="garage-date-shell"><span class="garage-date-display" id="gpDateDisplay">${nexoDisplayDate(p.nextDate||'')||"JJ/MM/AAAA"}</span><input id="gpDate" type="date" value="${esc(p.nextDate||'')}" aria-label="Date" onchange="garageDateRefresh('gpDate')"></div><label>Prochain kilométrage</label><input class="field" id="gpNextKm" type="number" min="0" value="${p.nextKm||''}"><p class="muted">L’alerte se déclenche dès que l’un des deux seuils est atteint. Sans échéance définie, aucune alerte.</p><button class="nx-accent-action btn primary" onclick="garageSavePlan('${id}')">Enregistrer</button><button class="btn" onclick="garageOpen('${v.id}','settings')">Annuler</button>${id?`<button class="btn danger" onclick="garageDeletePlan('${id}')">Retirer cet entretien</button>`:''}</div>`)}
function garageDateRefresh(id){const input=document.getElementById(id),display=document.getElementById(id+'Display');if(input&&display)display.textContent=nexoDisplayDate(input.value)||'JJ/MM/AAAA'}
function garageSavePlan(id){const name=$('#gpName').value.trim();if(!name)return toast('Indique une opération');const ps=garagePlans(),p=ps.find(x=>x.id===id),data={name,months:Math.max(0,Number($('#gpMonths').value)||0),kmInterval:Math.max(0,Number($('#gpKmInt').value)||0),nextDate:$('#gpDate').value,nextKm:Math.max(0,Number($('#gpNextKm').value)||0)};if(p)Object.assign(p,data);else ps.push({id:garageUid(),vehicleId:garageSelected,...data});if(garageSave('garagePlans',ps))garageOpen(garageSelected,'settings')}
function garageDeletePlan(id){if(!confirm('Retirer cet entretien du suivi ? Son historique sera conservé.'))return;garageSave('garagePlans',garagePlans().filter(p=>p.id!==id));garageOpen(garageSelected,'settings')}
function garageRecordForm(id='',planId=''){const v=garageFind(),r=garageRecordsFor(v.id).find(x=>x.id===id)||{planId,date:garageToday(),km:v.km,cost:0,provider:'self'},plans=garagePlansFor(v.id);content(`<div class="card stack garage-form"><h2>${id?'Modifier':'Nouvelle'} intervention</h2><label>Opération suivie</label><select class="field" id="grPlan"><option value="">Autre intervention</option>${plans.map(p=>`<option value="${p.id}" ${r.planId===p.id?'selected':''}>${esc(p.name)}</option>`).join('')}</select><label>Nom de l'intervention</label><input class="field" id="grName" value="${esc(r.name||plans.find(p=>p.id===r.planId)?.name||'')}" placeholder="Ex. Vidange moteur"><div class="two garage-date-km"><div><label>Date</label><div class="garage-date-shell"><span class="garage-date-display" id="grDateDisplay">${nexoDisplayDate(r.date)||"JJ/MM/AAAA"}</span><input id="grDate" type="date" value="${esc(r.date)}" aria-label="Date" onchange="garageDateRefresh('grDate')"></div></div><div><label>Kilométrage</label><input class="field" id="grKm" type="number" min="0" value="${r.km||0}"></div></div><label>Coût (€)</label><input class="field" id="grCost" type="number" min="0" step="0.01" value="${r.cost||0}"><label>Réalisé par</label><select class="field" id="grProvider"><option value="self" ${r.provider==='self'?'selected':''}>Moi-même</option><option value="garage" ${r.provider==='garage'?'selected':''}>Professionnel</option></select><label>Garage / professionnel</label><input class="field" id="grGarage" value="${esc(r.garage||'')}"><label>Commentaires</label><textarea class="field" id="grNotes" rows="4">${esc(r.notes||'')}</textarea><label class="garage-check"><input type="checkbox" id="grExpense" ${r.expenseId?'checked disabled':''}> ${r.expenseId?'Dépense déjà liée':'Ajouter facultativement dans Dépenses'}</label><button class="nx-accent-action btn primary" onclick="garageSaveRecord('${id}')">Enregistrer l’intervention</button><button class="btn" onclick="garageOpen('${v.id}','maintenance')">Annuler</button></div>`)}
function garageSaveRecord(id){const v=garageFind(),planId=$('#grPlan').value,plan=garagePlansFor(v.id).find(p=>p.id===planId),name=$('#grName').value.trim()||plan?.name||'',date=$('#grDate').value,km=Number($('#grKm').value),cost=Number($('#grCost').value);if(!name||!date||!Number.isFinite(km)||km<0||!Number.isFinite(cost)||cost<0)return toast('Vérifie les champs');const records=garageRecords(),old=records.find(r=>r.id===id),rid=id||garageUid(),data={id:rid,vehicleId:v.id,planId,name,date,km,cost:Math.round(cost*100)/100,provider:$('#grProvider').value,garage:$('#grGarage').value.trim(),notes:$('#grNotes').value};const createExpense=!old&&$('#grExpense').checked&&cost>0;
if(old){Object.assign(old,data)}else records.unshift(data);
if(!garageSave('garageRecords',records))return;
if(plan){const ps=garagePlans(),p=ps.find(x=>x.id===planId);if(p){p.nextDate=p.months?garageDatePlus(date,p.months):'';p.nextKm=p.kmInterval?km+p.kmInterval:0;garageSave('garagePlans',ps)}}
if(createExpense){const items=get('expenses',[]),expenseId=garageUid();items.unshift({id:expenseId,amount:data.cost,category:'Transport',desc:`Entretien ${v.name} : ${name}`,date:nexoDisplayDate(date),garageRecordId:rid});if(garageSave('expenses',items)){data.expenseId=expenseId;records.find(x=>x.id===rid).expenseId=expenseId;garageSave('garageRecords',records)}}
if(old&&old.expenseId){const choice=confirm('Mettre à jour la dépense liée avec les nouvelles informations ?');if(choice){const items=get('expenses',[]),item=items.find(x=>x.id===old.expenseId);if(item){item.amount=data.cost;item.desc=`Entretien ${v.name} : ${name}`;item.date=nexoDisplayDate(date);garageSave('expenses',items)}}}
garageOpen(v.id,'history');toast('Intervention enregistrée')}
function garageDeleteRecord(id){if(!confirm('Supprimer cette intervention ? La dépense éventuellement liée sera conservée.'))return;garageSave('garageRecords',garageRecords().filter(r=>r.id!==id));garageOpen(garageSelected,'history')}
let garageHistoryQuery='';
function garageFilterHistory(){
 const q=garageHistoryQuery.trim().toLocaleLowerCase('fr-FR').normalize('NFD').replace(/[\u0300-\u036f]/g,'');
 const items=document.querySelectorAll('.garage-history-items .garage-history-entry');let visible=0;
 items.forEach(item=>{const label=(item.querySelector('strong')?.textContent||'').toLocaleLowerCase('fr-FR').normalize('NFD').replace(/[\u0300-\u036f]/g,'');const show=!q||label.includes(q);item.hidden=!show;if(show)visible++});
 const count=document.getElementById('garageHistoryCount');if(count)count.textContent='('+visible+')';
 const empty=document.getElementById('garageHistorySearchEmpty');if(empty)empty.hidden=visible!==0;
}
function garageShowChartPeriod(year,month){
 // Drill down from a chart bar to this vehicle's interventions, without altering saved records.
 garageHistoryYear=String(year);
 garageHistoryMonth=month==null?null:Number(month);
 garageHistoryQuery='';
 garageHistoryExpanded=true;
 garageOpen(garageSelected,'history');
 const head=document.querySelector('.garage-history-head');
 if(head)head.scrollIntoView({behavior:'smooth',block:'start'});
}
function garageClearChartMonth(){garageHistoryMonth=null;garageRefreshAutoHistory()}
function garageAutoHistory(records){
 const years=[...new Set(records.map(r=>String(r.date||'').slice(0,4)).filter(y=>/^\d{4}$/.test(y)))].sort().reverse();
 if(garageHistoryYear!=='total'&&!years.includes(garageHistoryYear))garageHistoryYear='total';
 const filtered=records.filter(r=>(garageHistoryYear==='total'||String(r.date||'').slice(0,4)===garageHistoryYear)&&(garageHistoryMonth===null||String(r.date||'').slice(5,7)===String(garageHistoryMonth).padStart(2,'0'))).sort((a,b)=>String(b.date||'').localeCompare(String(a.date||'')));
 return `<div class="garage-top garage-history-head"><h3>Interventions</h3><div class="garage-history-controls"><select class="field" aria-label="Filtrer les interventions par année" onchange="garageHistoryYear=this.value;garageHistoryMonth=null;garageRefreshAutoHistory()"><option value="total">Total</option>${years.map(y=>`<option value="${y}" ${garageHistoryYear===y?'selected':''}>${y}</option>`).join('')}</select><button class="nx-accent-action btn primary" onclick="garageRecordForm()">+ Intervention</button></div></div>
 ${garageHistoryMonth!==null?`<div class="garage-chart-period-filter"><span>Interventions : ${['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'][garageHistoryMonth-1]} ${garageHistoryYear}</span><button type="button" onclick="garageClearChartMonth()" aria-label="Afficher tous les mois de ${garageHistoryYear}">✕</button></div>`:''}
 <div class="garage-history-search"><input type="search" class="field" id="garageHistorySearch" aria-label="Rechercher un type d’entretien" placeholder="Rechercher un entretien…" value="${esc(garageHistoryQuery)}" oninput="garageHistoryQuery=this.value;garageFilterHistory()"></div>
 <details class="garage-history-list" ${garageHistoryExpanded?'open':''} ontoggle="garageHistoryExpanded=this.open"><summary>Liste des interventions <span id="garageHistoryCount">(${filtered.length})</span></summary><div class="garage-history-items">${filtered.map(r=>`<div class="card garage-entry garage-history-entry garage-auto-history-entry" data-garage-name="${esc(String(r.name||'').toLocaleLowerCase('fr-FR'))}"><div><strong>${esc(r.name)}</strong><small>${nexoDisplayDate(r.date)} · ${fmt(r.km)} km · ${esc(r.provider==='self'?'Fait soi-même':r.garage||'Professionnel')}</small>${r.notes?`<small class="travel-step-comments">${esc(r.notes)}</small>`:''}</div><strong>${money(r.cost)}</strong><div class="garage-actions"><button class="btn" onclick="garageRecordForm('${r.id}')">Modifier</button><button class="btn danger" onclick="garageDeleteRecord('${r.id}')">Supprimer</button></div></div>`).join('')||'<div class="card">Aucune intervention pour cette période.</div>'}<p id="garageHistorySearchEmpty" class="muted" hidden>Aucun entretien correspondant à cette recherche.</p></div></details>
`;
}
function garageHistorySummary(records){
 const years=[...new Set(records.map(r=>String(r.date||'').slice(0,4)).filter(y=>/^\d{4}$/.test(y)))].sort().reverse();
 if(garageHistoryYear!=='total'&&!years.includes(garageHistoryYear))garageHistoryYear='total';
 const filtered=records.filter(r=>garageHistoryYear==='total'||String(r.date||'').slice(0,4)===garageHistoryYear);
 const groups=new Map(); filtered.forEach(r=>{const name=String(r.name||'Autre intervention').trim()||'Autre intervention',key=name.toLocaleLowerCase('fr-FR');const g=groups.get(key)||{name,cost:0,count:0};g.cost+=Number(r.cost)||0;g.count++;groups.set(key,g)});
 const total=[...groups.values()].reduce((sum,g)=>sum+g.cost,0);
 return `<div class="card garage-history-summary"><h3>Bilan par type d’intervention</h3>${groups.size?`<div class="garage-summary-header"><span>Intervention</span><span>Coût</span><span>%</span></div>${[...groups.values()].sort((a,b)=>b.cost-a.cost||a.name.localeCompare(b.name,'fr')).map(g=>`<div class="garage-summary-row"><span>${esc(g.name)} (${g.count})</span><strong>${money(g.cost)}</strong><span>${total>0?Math.round(g.cost/total*100):0} %</span></div>`).join('')}<div class="garage-summary-row garage-summary-total"><strong>Total</strong><strong>${money(total)}</strong><span>${total>0?'100':'0'} %</span></div>`:'<p class="muted">Aucune intervention pour cette période.</p>'}</div>`;
}
function garageRefreshAutoHistory(){const body=document.getElementById('garageBody'),v=garageFind();if(body&&v){body.innerHTML=garageAutoHistory(garageRecordsFor(v.id));garageFilterHistory()}}
function garageCosts(v,records){const total=records.reduce((n,r)=>n+Number(r.cost||0),0),yearRecords=records.filter(r=>garageHistoryYear==='total'||String(r.date||'').startsWith(garageHistoryYear)),annual=yearRecords.reduce((n,r)=>n+Number(r.cost||0),0),labels=garageHistoryYear==='total'?[...new Set(records.map(r=>String(r.date||'').slice(0,4)).filter(y=>/^\d{4}$/.test(y)))].sort():['J','F','M','A','M','J','J','A','S','O','N','D'],months=garageHistoryYear==='total'?labels.map(y=>records.filter(r=>String(r.date||'').startsWith(y)).reduce((n,r)=>n+Number(r.cost||0),0)):Array.from({length:12},(_,i)=>yearRecords.filter(r=>Number(r.date.slice(5,7))===i+1).reduce((n,r)=>n+Number(r.cost||0),0)),max=Math.max(1,...months);return `<div class="card stack"><h3>Dépenses d'entretien</h3><select class="field" aria-label="Filtrer les coûts par année" onchange="garageHistoryYear=this.value;garageRender()"><option value="total">Total</option>${[...new Set(records.map(r=>String(r.date||'').slice(0,4)).filter(y=>/^\d{4}$/.test(y)))].sort().reverse().map(y=>`<option value="${y}" ${y===garageHistoryYear?'selected':''}>${y}</option>`).join('')}</select><div class="garage-kpis"><div><strong>${money(annual)}</strong><small>${garageHistoryYear==='total'?'Toutes les années':garageHistoryYear}</small></div><div><strong>${money(total)}</strong><small>Total</small></div><div><strong>${records.length}</strong><small>Interventions</small></div></div><div class="save-bar-chart garage-chart">${months.map((val,i)=>`<button type="button" class="save-bar-cell garage-chart-period" onclick="garageShowChartPeriod('${garageHistoryYear==='total'?labels[i]:garageHistoryYear}',${garageHistoryYear==='total'?'null':i+1})" aria-label="Voir les interventions de ${garageHistoryYear==='total'?'l’année '+labels[i]:'mois '+(i+1)+' de '+garageHistoryYear}"><div class="save-bar-track"><div class="garage-bar" style="height:${Math.max(2,val/max*78)}%" title="${money(val)}"></div>${val>0?`<div class="garage-bar-amount" style="bottom:calc(${Math.max(2,val/max*78)}% + 5px)" title="${money(val)}">${money(val)}</div>`:''}</div><span>${labels[i]}</span></button>`).join('')}</div></div>`}

themeMedia.addEventListener?.('change',()=>{if(get('theme','dark')==='system')applyTheme()});applyTheme();



/* GEN 2.6.5 — encrypted local vault and offline recipe book */
const vaultDBName='nexo-vault-v1';let vaultKey=null,vaultBusy=false,recipeTimerHandle=null,recipeSeconds=0,vaultAwayAt=0,vaultLockTimer=null;const vaultGraceMs=60000;
function vaultLock(){vaultKey=null;vaultBusy=false;vaultAwayAt=0;if(vaultLockTimer){clearTimeout(vaultLockTimer);vaultLockTimer=null}}
function vaultPause(){if(!vaultKey||vaultAwayAt)return;vaultAwayAt=Date.now();vaultLockTimer=setTimeout(()=>{if(vaultAwayAt&&Date.now()-vaultAwayAt>=vaultGraceMs)vaultLock()},vaultGraceMs)}
function vaultResume(){if(!vaultAwayAt)return;if(Date.now()-vaultAwayAt>=vaultGraceMs){vaultLock();return}vaultAwayAt=0;if(vaultLockTimer){clearTimeout(vaultLockTimer);vaultLockTimer=null}}
document.addEventListener('visibilitychange',()=>{if(document.hidden){vaultPause();if(current==='vault'){$('#vaultScreen')?.replaceChildren();}}else if(current==='vault'){vaultResume();vaultMustUnlock()}});
window.addEventListener('pagehide',vaultLock);
function vaultMustUnlock(){if(current==='vault')vault()}
function vaultDb(){return new Promise((resolve,reject)=>{const r=indexedDB.open(vaultDBName,1);r.onupgradeneeded=()=>{const db=r.result;if(!db.objectStoreNames.contains('meta'))db.createObjectStore('meta');if(!db.objectStoreNames.contains('files'))db.createObjectStore('files',{keyPath:'id'})};r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)})}
async function vaultGet(store,key){const db=await vaultDb();return new Promise((resolve,reject)=>{const t=db.transaction(store,'readonly'),r=t.objectStore(store).get(key);r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);t.oncomplete=()=>db.close()})}
async function vaultPut(store,value,key){const db=await vaultDb();return new Promise((resolve,reject)=>{const t=db.transaction(store,'readwrite');if(key===undefined)t.objectStore(store).put(value);else t.objectStore(store).put(value,key);t.oncomplete=()=>{db.close();resolve()};t.onerror=()=>reject(t.error)})}
async function vaultAll(){const db=await vaultDb();return new Promise((resolve,reject)=>{const t=db.transaction('files','readonly'),r=t.objectStore('files').getAll();r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);t.oncomplete=()=>db.close()})}
async function vaultRemove(id){const db=await vaultDb();return new Promise((resolve,reject)=>{const t=db.transaction('files','readwrite');t.objectStore('files').delete(id);t.oncomplete=()=>{db.close();resolve()};t.onerror=()=>reject(t.error)})}
const vaultRand=n=>crypto.getRandomValues(new Uint8Array(n));
function vaultB64(a){let s='';for(const v of new Uint8Array(a))s+=String.fromCharCode(v);return btoa(s)}
function vaultBytes(s){return Uint8Array.from(atob(s),c=>c.charCodeAt(0))}
async function vaultDerive(secret,salt){const key=await crypto.subtle.importKey('raw',new TextEncoder().encode(secret),'PBKDF2',false,['deriveKey']);return crypto.subtle.deriveKey({name:'PBKDF2',salt:vaultBytes(salt),iterations:310000,hash:'SHA-256'},key,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])}
async function vaultWrap(raw,secret){const salt=vaultB64(vaultRand(16)),iv=vaultRand(12),k=await vaultDerive(secret,salt);return {salt,iv:vaultB64(iv),data:vaultB64(await crypto.subtle.encrypt({name:'AES-GCM',iv},k,raw))}}
async function vaultUnwrap(w,secret){const k=await vaultDerive(secret,w.salt);return crypto.subtle.decrypt({name:'AES-GCM',iv:vaultBytes(w.iv)},k,vaultBytes(w.data))}
function vaultRecovery(){return Array.from(vaultRand(32),b=>b.toString(16).padStart(2,'0')).join('').match(/.{1,8}/g).join('-')}
function vault(){vaultCategoryView=null;content('<div id="vaultScreen" class="stack"><p class="muted">Chargement du coffre-fort sécurisé…</p></div>');vaultStart()}
async function vaultStart(){try{vaultResume();const meta=await vaultGet('meta','config');if(current!=='vault')return;if(!meta){$('#vaultScreen').innerHTML=`<div class="card stack"><h2>🔐 Créer mon coffre-fort</h2><p class="muted">Documents chiffrés sur cet appareil. Le mot de passe sera redemandé après 1 minute hors du coffre-fort.</p><input class="field" type="password" id="vaultNewPass" autocomplete="new-password" placeholder="Mot de passe (12 caractères minimum)"><input class="field" type="password" id="vaultConfirm" autocomplete="new-password" placeholder="Confirmer le mot de passe"><button class="nx-accent-action btn primary" onclick="vaultCreate()">Créer le coffre-fort</button></div>`;return}if(!vaultKey){$('#vaultScreen').innerHTML=`<div class="card stack"><h2>🔐 Coffre-fort verrouillé</h2><input class="field" type="password" id="vaultPassword" autocomplete="off" placeholder="Mot de passe principal"><button class="btn primary" onclick="vaultUnlock(false)">Déverrouiller</button><button class="btn" onclick="vaultRecoveryForm()">Mot de passe oublié ?</button></div>`;return}vaultShow()}catch(e){$('#vaultScreen').innerHTML='<div class="card">Stockage local indisponible sur cet appareil.</div>';console.error(e)}}
async function vaultCreate(){if(vaultBusy)return;const pass=$('#vaultNewPass').value;if(pass.length<12||pass!==$('#vaultConfirm').value)return toast('Mot de passe de 12 caractères minimum et confirmation identique');vaultBusy=true;try{const raw=vaultRand(32),recovery=vaultRecovery(),meta={version:1,pass:await vaultWrap(raw,pass),recovery:await vaultWrap(raw,recovery)};await vaultPut('meta',meta,'config');vaultKey=await crypto.subtle.importKey('raw',raw,'AES-GCM',true,['encrypt','decrypt']);$('#vaultScreen').innerHTML=`<div class="card stack"><h2>🔑 Ta clé de récupération</h2><p>Conserve cette clé hors de NEXO. Elle ne sera plus affichée après cette étape.</p><textarea class="field" id="vaultRecoveryCode" readonly rows="3">${recovery}</textarea><button class="btn" onclick="copyText($('#vaultRecoveryCode').value)">Copier la clé</button><label><input type="checkbox" id="vaultRecoveryConfirmed"> J'ai sauvegardé cette clé dans un endroit sûr</label><button class="btn primary" onclick="if(!$('#vaultRecoveryConfirmed').checked)return toast('Conserve la clé avant de continuer');vaultShow()">Accéder au coffre-fort</button></div>`}catch(e){toast('Impossible de créer le coffre-fort');console.error(e)}finally{vaultBusy=false}}
async function vaultUnlock(recover){if(vaultBusy)return;const el=$(recover?'#vaultRecoveryInput':'#vaultPassword'),secret=el?.value||'';if(!secret)return;vaultBusy=true;try{const meta=await vaultGet('meta','config'),raw=await vaultUnwrap(meta[recover?'recovery':'pass'],secret);vaultKey=await crypto.subtle.importKey('raw',raw,'AES-GCM',true,['encrypt','decrypt']);if(recover){$('#vaultScreen').innerHTML=`<div class="card stack"><h2>Définir un nouveau mot de passe</h2><input class="field" id="vaultNewPass" type="password" placeholder="Nouveau mot de passe (12 caractères minimum)"><input class="field" id="vaultConfirm" type="password" placeholder="Confirmer"><button class="nx-accent-action btn primary" onclick="vaultResetPassword()">Enregistrer</button></div>`}else vaultShow()}catch(e){toast('Code incorrect ou données indisponibles')}finally{vaultBusy=false}}
function vaultRecoveryForm(){$('#vaultScreen').innerHTML=`<div class="card stack"><h2>🔑 Récupération</h2><p>Renseigne ta clé de récupération enregistrée lors de la création.</p><textarea class="field" id="vaultRecoveryInput" rows="3" placeholder="Clé de récupération"></textarea><button class="btn primary" onclick="vaultUnlock(true)">Vérifier la clé</button><button class="btn" onclick="vaultLock();vaultStart()">Retour</button></div>`}
async function vaultResetPassword(){const pass=$('#vaultNewPass').value;if(pass.length<12||pass!==$('#vaultConfirm').value)return toast('Mot de passe invalide ou confirmation différente');try{const meta=await vaultGet('meta','config'),raw=await crypto.subtle.exportKey('raw',vaultKey);meta.pass=await vaultWrap(raw,pass);await vaultPut('meta',meta,'config');vaultShow();toast('Mot de passe remplacé')}catch(e){toast('Erreur de récupération')}}
async function vaultEncrypt(bytes){if(!vaultKey)throw Error('Coffre verrouillé');const iv=vaultRand(12);return {iv:vaultB64(iv),data:vaultB64(await crypto.subtle.encrypt({name:'AES-GCM',iv},vaultKey,bytes))}}
async function vaultDecrypt(item){if(!vaultKey)throw Error('Coffre verrouillé');return crypto.subtle.decrypt({name:'AES-GCM',iv:vaultBytes(item.iv)},vaultKey,vaultBytes(item.data))}
let vaultCategoryView=null;
const vaultCategoryDefaults=[['Identité','🪪'],['Véhicules','🚗'],['Logement','🏠'],['Contrats & assurances','📄'],['Santé','🩺'],['Documents','📁']];
function vaultCategoryIcon(name){return vaultCategoryDefaults.find(x=>x[0]===name)?.[1]||'📂'}
function vaultSelectCategory(name){vaultCategoryView=name;vaultShow();window.scrollTo(0,0)}
function vaultAllCategories(){vaultCategoryView=null;vaultShow();window.scrollTo(0,0)}
async function vaultShow(){if(!vaultKey||current!=='vault')return vaultStart();const items=await vaultAll();if(!vaultKey||current!=='vault')return;
const counts=new Map();for(const x of items){const c=x.category||'Documents';counts.set(c,(counts.get(c)||0)+1)}
const cats=[...vaultCategoryDefaults.map(x=>x[0]),...Array.from(counts.keys()).filter(x=>!vaultCategoryDefaults.some(y=>y[0]===x))];
const inCategory=vaultCategoryView!==null;
const list=inCategory?items.filter(x=>(x.category||'Documents')===vaultCategoryView):[];
const tiles=cats.map(c=>`<button class="vault-category-tile" onclick="vaultSelectCategory(decodeURIComponent('${encodeURIComponent(c)}'))"><span class="vault-category-count">${counts.get(c)||0}</span><span class="vault-category-label">${vaultCategoryIcon(c)} ${esc(c)}</span></button>`).join('');
const cards=list.map(x=>`<div class="card stack"><strong>${esc(x.name)}</strong><small>${esc(x.category||'Documents')} · ${esc(x.date||'')} · ${(x.size/1024).toFixed(0)} Ko</small><div class="row" style="flex-wrap:wrap"><button class="btn" onclick="vaultPreview('${x.id}')">Consulter</button><button class="btn" onclick="vaultShare('${x.id}')">Télécharger</button><button class="btn" onclick="vaultRename('${x.id}')">Classer</button><button class="btn danger" onclick="vaultDelete('${x.id}')">Supprimer</button></div></div>`).join('');
$('#vaultScreen').innerHTML=`<div class="card stack vault-actions"><div class="row" style="justify-content:space-between"><h2 style="margin:0">🔐 Mes documents</h2><button class="btn" onclick="vaultLock();vaultStart()">Verrouiller</button></div><p class="muted">Stockage chiffré sur cet appareil · ${items.length} document(s)</p><label class="btn primary" style="text-align:center;cursor:pointer">＋ Importer un document<input type="file" multiple accept="application/pdf,image/*,.txt,.doc,.docx,.xlsx,.zip" style="display:none" onchange="vaultImport(this.files)"></label><button class="btn" onclick="vaultExport()">Exporter la sauvegarde chiffrée</button><label class="btn" style="text-align:center;cursor:pointer">Restaurer une sauvegarde<input type="file" accept="application/json,.json" style="display:none" onchange="vaultRestore(this.files[0])"></label></div>${inCategory?`<div class="stack"><button class="btn vault-category-back" onclick="vaultAllCategories()">← Toutes les catégories</button><h2>${vaultCategoryIcon(vaultCategoryView)} ${esc(vaultCategoryView)} (${list.length})</h2>${cards||'<div class="card muted">Aucun document dans cette catégorie.</div>'}</div>`:`<div class="vault-category-grid">${tiles}</div>`}`}

async function vaultImport(files){if(!vaultKey)return vaultStart();const key=vaultKey;for(const f of Array.from(files||[])){if(f.size>12*1024*1024){toast('Fichier trop volumineux (12 Mo maximum)');continue}try{const data=await vaultEncrypt(await f.arrayBuffer());if(vaultKey!==key)return;await vaultPut('files',{id:crypto.randomUUID(),name:f.name,type:f.type||'application/octet-stream',size:f.size,date:new Date().toLocaleDateString('fr-FR'),category:'Documents',...data})}catch(e){toast('Import impossible : stockage insuffisant ?');console.error(e)}}if(vaultKey)await vaultShow()}
async function vaultFile(id){const x=await vaultGet('files',id);if(!x)throw Error('Fichier introuvable');return {x,blob:new Blob([await vaultDecrypt(x)],{type:x.type})}}
function vaultSaveBlob(blob,name){const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000)}
async function vaultPreview(id){try{const {x,blob}=await vaultFile(id);if(!/^(application\/pdf|image\/|text\/)/.test(x.type))return toast('Aperçu non disponible : télécharge le fichier');const url=URL.createObjectURL(blob);const win=window.open(url,'_blank');if(!win){vaultSaveBlob(blob,x.name);toast('Aperçu bloqué : fichier téléchargé')}setTimeout(()=>URL.revokeObjectURL(url),120000)}catch(e){toast('Aperçu impossible')}}
async function vaultRename(id){const x=await vaultGet('files',id);if(!x)return;const name=prompt('Nom du document',x.name);if(name===null)return;const category=prompt('Catégorie',x.category||'Documents');if(category===null)return;x.name=name.trim()||x.name;x.category=category.trim()||'Documents';await vaultPut('files',x);vaultCategoryView=x.category;vaultShow()}
async function vaultDownload(id){try{const {x,blob}=await vaultFile(id);vaultSaveBlob(blob,x.name)}catch(e){toast('Téléchargement impossible')}}
async function vaultShare(id){try{const {x,blob}=await vaultFile(id),file=new File([blob],x.name,{type:x.type});if(navigator.canShare?.({files:[file]})&&navigator.share){await navigator.share({files:[file],title:x.name})}else{vaultSaveBlob(blob,x.name);toast('Fichier téléchargé : joins-le à ton mail depuis Fichiers')}}catch(e){if(e.name!=='AbortError')toast('Partage indisponible')}}
async function vaultDelete(id){if(!confirm('Supprimer définitivement ce document ?'))return;await vaultRemove(id);vaultShow()}
async function vaultExport(){try{const meta=await vaultGet('meta','config'),files=await vaultAll();vaultSaveBlob(new Blob([JSON.stringify({format:'nexo-vault',version:1,meta,files})],{type:'application/json'}),'nexo-coffre-chiffre-'+new Date().toISOString().slice(0,10)+'.json');toast('Sauvegarde chiffrée téléchargée')}catch(e){toast('Export impossible')}}
async function vaultRestore(file){if(!file)return;try{const backup=JSON.parse(await file.text());if(backup.format!=='nexo-vault'||backup.version!==1||!backup.meta?.pass||!backup.meta?.recovery||!Array.isArray(backup.files))throw Error('Format invalide');const existing=await vaultAll();if(existing.length||await vaultGet('meta','config')){if(!confirm('La restauration remplacera tout le coffre-fort actuel, y compris son mot de passe et sa clé de récupération. Continuer ?'))return}const db=await vaultDb();await new Promise((resolve,reject)=>{const tx=db.transaction(['meta','files'],'readwrite');tx.objectStore('meta').put(backup.meta,'config');tx.objectStore('files').clear();for(const item of backup.files){if(!item.id||!item.data||!item.iv)throw Error('Document invalide');tx.objectStore('files').put(item)}tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error)});db.close();vaultLock();vaultStart();toast('Sauvegarde restaurée : déverrouille avec les anciens identifiants')}catch(e){toast('Sauvegarde invalide ou restauration impossible');console.error(e)}}
let recipeEditId=null,recipeCookingStep=0;
// Même base locale que les voyages, incluse dans les sauvegardes intégrales.
let recipeCache=[],recipeReady=false,recipeWriting=null;
async function recipeRead(){
 const db=await nxTravelDb();
 return nxIdbRequest(db.transaction('data').objectStore('data').get('nexoRecipes'));
}
async function recipeWrite(items){
 const db=await nxTravelDb();
 return new Promise((resolve,reject)=>{
  const tx=db.transaction('data','readwrite');
  tx.oncomplete=()=>resolve();
  tx.onabort=()=>reject(tx.error||Error('Écriture annulée'));
  tx.objectStore('data').put(items,'nexoRecipes');
 });
}
// Anciens exemples 2.6.7 : conserver les fiches personnalisées.
const recipeClassicSignatures=new Set('a1wnnk dsxnuc 1e4guxs 1uwjoi8 5343e4 1ngousm 1k856ow 1b4clu2 q0itbl 15l97hd 1427g30 tifrzx 1xpqwlo p7orob edalzy 1b9e55h fpr5lk 1e9s2e7 3znv9r 13eyj3p vlijh4 1921ebj 1g5nrr4 1vva0bl 1wwh54i 1qkijrh 16639lf ed24i8 18m0y1x 7pg9ym 1ofcnsj 1s8sn00 qxp1r8 i9ab9n 1v9q60 1g5934p 1fmmlvc 9maoic 1xplc59 v1q7q3 qeb9tb 1jpqmp6 16kik5 78reqt dqhxdq d8iqkp 16csipf 14qv18a 1387b5b 1uzs0md 1biipta ieektp 1c46g01 1y23mfm 1y2dw6c o8wqqa n5rvcu ueh95o q6a0fc 2753ww'.split(' '));
function recipeClassicSignature(r){
 const value=JSON.stringify({...r,favorite:false},(_,v)=>v&&typeof v==='object'&&!Array.isArray(v)?Object.fromEntries(Object.keys(v).sort().map(k=>[k,v[k]])):v);
 let h=2166136261;
 for(let i=0;i<value.length;i++)h=Math.imul(h^value.charCodeAt(i),16777619);
 return (h>>>0).toString(36);
}
function recipeWithoutExamples(items){
 return items.filter(r=>!(r?.builtin===true && String(r.id).startsWith('nexo-classique-') && recipeClassicSignatures.has(recipeClassicSignature(r))));
}
const recipeStartup=(async()=>{
 try{
  const raw=localStorage.getItem('tb_nexoRecipes');
  if(raw!==null){
   const old=JSON.parse(raw);
   if(!Array.isArray(old))throw Error('Recettes illisibles');
   recipeCache=recipeWithoutExamples(old);
   await recipeWrite(recipeCache);
   const check=await recipeRead();
   if(JSON.stringify(check)!==JSON.stringify(recipeCache)||localStorage.getItem('tb_nexoRecipes')!==raw)throw Error('Migration non vérifiée');
   localStorage.removeItem('tb_nexoRecipes');
  }else{
   const stored=await recipeRead();
   if(stored!==undefined&&!Array.isArray(stored))throw Error('Recettes illisibles');
   recipeCache=recipeWithoutExamples(stored||[]);
   if(stored && stored.length!==recipeCache.length)await recipeWrite(recipeCache);
  }
  recipeReady=true;
 }catch(e){console.error('Lecture des recettes',e)}
})();
function recipeList(){return recipeCache.map(r=>({...r}))}
async function recipeStore(items){
 if(!recipeReady||recipeWriting)throw Error('Stockage indisponible ou occupé');
 recipeWriting=recipeWrite(items);
 try{await recipeWriting;recipeCache=items}finally{recipeWriting=null}
}
async function recipeEnsureReady(){
 await recipeStartup;
 if(!recipeReady)throw Error('Stockage indisponible');
}
async function recipes(){
 if(!recipeReady){
  content('<div id="recipeLoading">Chargement des recettes…</div>');
  const loading=$('#recipeLoading');
  try{await recipeEnsureReady()}catch(e){
   if(loading.isConnected)loading.textContent='Stockage indisponible. Ferme et rouvre NEXO sans effacer tes données.';
   return;
  }
  if(!loading.isConnected)return;
 }
 recipeEditId=null;recipeHome()
}
let recipeSelectedCategory=null;
const recipeCategories=[{name:'Entrée',label:'Entrées',icon:'🥗'},{name:'Plat',label:'Plats',icon:'🍝'},{name:'Dessert',label:'Desserts',icon:'🍰'},{name:'Cocktail',label:'Cocktails',icon:'🍹'},{name:'Boisson',label:'Boissons',icon:'☕'},{name:'Autre',label:'Autres',icon:'📖'}];
function recipeHome(){recipeSelectedCategory=null;recipeCategoryHome()}
function recipeCategoryHome(){const all=recipeList();content(`<div class="rx-shell"><div class="rx-heading"><div><small>MON CARNET</small><h2>À table !</h2><p>${all.length} recettes</p></div></div><button class="nx-accent-action btn rx-add" onclick="recipeForm()">＋ Nouvelle recette</button><div class="rx-search-row"><input class="field rx-search" id="recipeSearch" type="search" placeholder="Rechercher une recette, un ingrédient ou un pays" oninput="recipeFilter()"><details class="rx-options rx-search-options"><summary aria-label="Options">•••</summary><div><button class="btn" onclick="recipeExport()">Exporter</button><label class="btn">Importer<input type="file" accept="application/json,.json" hidden onchange="recipeImport(this.files[0])"></label></div></details></div><div class="rx-filters" id="rxFilters">${[{name:'all',label:'Toutes'},{name:'favorites',label:'Favoris'},...recipeCategories].map(c=>`<button class="rx-chip" data-cat="${esc(c.name)}" onclick="recipeOpenCategory(this.dataset.cat)">${nxRecipeFilterIcon(c.name)}<span>${esc(c.label)}</span></button>`).join('')}</div><div class="rx-list-head"><strong>Mes recettes</strong><select id="recipeSort" aria-label="Trier les recettes" onchange="recipeFilter()"><option value="recent">Ordre actuel</option><option value="az">Nom A–Z</option><option value="time">Durée</option></select></div><div id="recipeResults"></div></div>`);recipeOpenCategory(recipeSelectedCategory||'all')}
function recipeHomeSearch(){recipeFilter()}
function recipeOpenCategory(cat){recipeSelectedCategory=cat;if(!$('#rxFilters'))return recipeCategoryHome();document.querySelectorAll('#rxFilters button').forEach(b=>{b.classList.toggle('selected',b.dataset.cat===cat);b.setAttribute('aria-pressed',String(b.dataset.cat===cat))});recipeFilter()}
function recipeFilter(){const norm=x=>String(x||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();const q=norm($('#recipeSearch')?.value).trim();const target=$('#recipeResults');if(!target)return;if(!recipeCache.length){target.innerHTML='<div class="card">Ton carnet est vide. Appuie sur « Nouvelle recette » pour créer ta première recette.</div>';return}const matching=recipeList().filter(r=>r&&(!recipeSelectedCategory||recipeSelectedCategory==='all'||(recipeSelectedCategory==='favorites'?r.favorite:r.category===recipeSelectedCategory))&&norm([r.title,r.country,(r.ingredients||[]).map(i=>i.name).join(' ')].join(' ')).includes(q));const sort=$('#recipeSort')?.value;if(sort==='az')matching.sort((a,b)=>a.title.localeCompare(b.title,'fr'));if(sort==='time')matching.sort((a,b)=>((+a.prepMinutes||0)+(+a.cookMinutes||0)||Infinity)-((+b.prepMinutes||0)+(+b.cookMinutes||0)||Infinity));target.innerHTML=matching.length?`<div class="nx-recipe-list">${matching.map(r=>`<button class="nx-recipe-list-item nx-recipe-preview" data-recipe-id="${esc(String(r.id))}">${r.photo?`<img src="${esc(r.photo)}" alt="">`:`<div class="nx-recipe-placeholder">${recipeCategories.find(c=>c.name===r.category)?.icon||'🍽️'}</div>`}<div class="nx-recipe-preview-copy"><strong>${esc(r.title)}</strong><small>${esc(r.category||'Autre')}${r.country?' · '+esc(r.country):''}${(+r.prepMinutes||0)+(+r.cookMinutes||0)?' · '+((+r.prepMinutes||0)+(+r.cookMinutes||0))+' min':''}</small></div><span>${r.favorite?'★':'›'}</span></button>`).join('')}</div>`:'<div class="card">Aucune recette trouvée.</div>';target.querySelectorAll('[data-recipe-id]').forEach(b=>b.onclick=()=>recipeView(b.dataset.recipeId))}
let recipePendingPhoto=null;
function recipeForm(id){
 recipePendingPhoto=null;
 recipeEditId=id||null;
 const r=recipeList().find(x=>String(x.id)===String(id))||{title:'',category:'Plat',country:'',servings:2,ingredients:[],steps:[]};
 content(`<div class="card stack"><h2>${id?'Modifier':'Nouvelle'} recette</h2>
 <label>Nom de la recette<input class="field" id="recipeTitle" value="${esc(r.title||'')}"></label>
 <label>Photo du plat<input class="field" type="file" id="recipePhotoInput" accept="image/*" onchange="recipeSelectPhoto(this)"></label>
 <div id="recipePhotoPreview">${r.photo?`<img src="${r.photo}" alt="Photo du plat" style="width:100%;max-height:240px;object-fit:cover;border-radius:14px">`:''}</div>
 <button class="btn" id="recipeClearPhoto" style="${r.photo?'':'display:none'}" onclick="recipePendingPhoto='';document.getElementById('recipePhotoPreview').innerHTML='';this.style.display='none'">Retirer la photo</button>
 <label>Catégorie<select class="field" id="recipeCategory">${['Entrée','Plat','Dessert','Cocktail','Boisson','Autre'].map(x=>`<option ${x===r.category?'selected':''}>${x}</option>`).join('')}</select></label>
 <label>Pays / origine (facultatif)<input class="field" id="recipeCountry" value="${esc(r.country||'')}" placeholder="Thaï, Italien, Japonais…"></label>
 <div class="nx-recipe-meta-fields"><label>Portions<input class="field" id="recipeServings" type="number" min="1" max="100" value="${Math.max(1,+r.servings||2)}"></label><label>Préparation (min)<input class="field" id="recipePrep" type="number" min="0" max="9999" value="${+r.prepMinutes||0}"></label><label>Cuisson (min)<input class="field" id="recipeCook" type="number" min="0" max="9999" value="${+r.cookMinutes||0}"></label></div>
 <label>Ingrédients (un par ligne)<textarea class="field" id="recipeIngredients" rows="8" placeholder="200 g farine&#10;2 œufs">${esc((r.ingredients||[]).map(i=>[i.qty||'',i.unit||'',i.name||''].join(' | ')).join('\n'))}</textarea></label>
 <label>Préparation (une étape par ligne)<textarea class="field" id="recipeSteps" rows="9">${esc((r.steps||[]).join('\n'))}</textarea></label>
 <button class="nx-accent-action btn primary" id="recipeSubmit" onclick="recipeSave()">Enregistrer</button>
 <button class="btn" onclick="${id?`recipeView('${id}')`:'recipes()'}">Annuler</button></div>`);
}
async function recipeSelectPhoto(input){
 const file=input.files&&input.files[0];if(!file)return;
 if(!file.type.startsWith('image/')){toast('Sélectionne une image');return}
 const submit=$('#recipeSubmit'),clear=$('#recipeClearPhoto');
 submit.disabled=input.disabled=clear.disabled=true;
 try{
  const bitmap=await createImageBitmap(file);
  const max=1100,scale=Math.min(1,max/Math.max(bitmap.width,bitmap.height));
  const canvas=document.createElement('canvas');canvas.width=Math.max(1,Math.round(bitmap.width*scale));canvas.height=Math.max(1,Math.round(bitmap.height*scale));
  canvas.getContext('2d').drawImage(bitmap,0,0,canvas.width,canvas.height);bitmap.close();
  if(submit!==$('#recipeSubmit'))return;
  const jpeg=canvas.toDataURL('image/jpeg',0.76);
  canvas.width=canvas.height=0;
  if(!jpeg.startsWith('data:image/jpeg'))throw Error('Photo illisible');
  recipePendingPhoto=jpeg;
  document.getElementById('recipePhotoPreview').innerHTML='<img alt="Photo du plat" style="width:100%;max-height:240px;object-fit:cover;border-radius:14px" src="'+recipePendingPhoto+'">';
  document.getElementById('recipeClearPhoto').style.display='';
 }catch(e){console.error(e);toast('Impossible de lire cette photo')}finally{submit.disabled=input.disabled=clear.disabled=false}
}
async function recipeSave(){
 const title=$('#recipeTitle').value.trim();
 if(!title)return toast('Nom de la recette obligatoire');
 const a=recipeList(),old=a.find(x=>String(x.id)===String(recipeEditId));
 const ingredients=$('#recipeIngredients').value.split('\n').map(x=>x.trim()).filter(Boolean).map(line=>{
   const p=line.split('|').map(x=>x.trim());
   if(p.length>=3)return {qty:Number(p[0].replace(',','.'))||0,unit:p[1],name:p.slice(2).join(' | ')};const m=line.match(/^(\d+(?:[.,]\d+)?)\s*(?:(kg|mg|g|ml|cl|dl|l|c\.\s*à\s*s\.|c\.\s*à\s*c\.)\s+)?(.+)$/i);return m?{qty:Number(m[1].replace(',','.')),unit:m[2]||'',name:m[3].trim()}:{qty:0,unit:'',name:line};
 });
 const item={...old,photo:recipePendingPhoto===null?(old?.photo||''):recipePendingPhoto,id:old?.id||crypto.randomUUID(),title,category:$('#recipeCategory').value,country:$('#recipeCountry').value.trim(),
   servings:Math.min(100,Math.max(1,Math.round(Number($('#recipeServings').value)||2))),prepMinutes:Math.max(0,Number($('#recipePrep').value)||0),cookMinutes:Math.max(0,Number($('#recipeCook').value)||0),ingredients,steps:$('#recipeSteps').value.split('\n').map(x=>x.trim()).filter(Boolean)};
 const submit=$('#recipeSubmit');if(submit.disabled)return;submit.disabled=true;
 try{await recipeStore([item,...a.filter(x=>x.id!==item.id)]);if(!submit.isConnected)return;recipePendingPhoto=null;recipeView(item.id);toast('Recette enregistrée')}catch(e){submit.disabled=false;toast('Recette non enregistrée. Vérifie l’espace disponible et réessaie.')}
}
function recipeView(id){const r=recipeList().find(x=>String(x.id)===String(id));if(!r)return recipes();const key=esc(JSON.stringify(String(r.id)));content(`<div class="card stack nx-recipe-detail"><button class="btn" onclick="recipeCategoryHome()">← Mes recettes</button><div class="nx-recipe-title-favorite"><h2>${esc(r.title||'Recette')}</h2>${nxShareBtn("nxShareStart('recipe')", "")}<button class="nx-recipe-favorite-btn ${r.favorite?'is-favorite':''}" onclick="recipeToggleFavorite(${key})" aria-label="Favori">${r.favorite?'★':'☆'}</button></div>${r.country?`<p class="nx-recipe-origin">${esc(r.country)}</p>`:''}${r.photo?`<img class="nx-recipe-hero" src="${esc(r.photo)}" alt="Photo du plat">`:''}<div class="nx-recipe-meta-fields"><div><small>Préparation</small><strong>${r.prepMinutes?esc(String(r.prepMinutes))+' min':'—'}</strong></div><div><small>Cuisson</small><strong>${r.cookMinutes?esc(String(r.cookMinutes))+' min':'—'}</strong></div><div><small>Total</small><strong>${(+r.prepMinutes||0)+(+r.cookMinutes||0)||'—'}${(+r.prepMinutes||0)+(+r.cookMinutes||0)?' min':''}</strong></div></div><div class="row rx-ingredients-head"><h3>Ingrédients</h3><div class="nx-recipe-portions"><button class="btn" onclick="recipeChangePortions(-1)">−</button><input id="recipePortions" type="number" min="1" max="100" value="${Math.max(1,+r.servings||2)}" aria-label="Nombre de portions" onchange="recipeRenderIngredients()"><button class="btn" onclick="recipeChangePortions(1)">+</button></div></div><small class="muted">Nombre de portions · quantités ajustées automatiquement</small><div id="recipeScaled"></div><button type="button" class="btn rx-add" onclick="recipeToShopping(${key})">Acheter les ingrédients</button><h3>Préparation</h3><div class="nx-recipe-checklist">${(r.steps||[]).map(x=>`<label class="nx-recipe-check"><input type="checkbox"><span>${esc(x)}</span></label>`).join('')||'<p class="muted">Aucune étape</p>'}</div><div class="two rx-detail-actions"><button class="btn" onclick="recipeForm(${key})">Modifier</button><button class="btn danger" onclick="recipeDelete(${key})">Supprimer</button></div></div>`);recipeCurrentId=String(id);recipeRenderIngredients()}
let recipeCurrentId=null;
function recipeChangePortions(d){const el=$('#recipePortions');el.value=Math.min(100,Math.max(1,(+el.value||1)+d));recipeRenderIngredients()}
function recipeRenderIngredients(){const r=recipeList().find(x=>String(x.id)===recipeCurrentId),el=$('#recipePortions'),target=$('#recipeScaled');if(!r||!el||!target)return;const n=Math.min(100,Math.max(1,Math.round(+el.value||1)));el.value=n;target.innerHTML='<div class="nx-recipe-checklist">'+(r.ingredients||[]).map(i=>`<label class="nx-recipe-check"><input type="checkbox"><span>${i.qty?esc((Math.round(i.qty*n/Math.max(1,+r.servings||2)*100)/100).toLocaleString('fr-FR'))+' ':''}${esc(i.unit||'')} ${esc(i.name||'')}</span></label>`).join('')+'</div>'}
async function recipeToggleFavorite(id){
 const a=recipeList(),r=a.find(x=>String(x.id)===String(id));if(!r)return;
 const wasFavorite=!!r.favorite;r.favorite=!wasFavorite;
 try{await recipeStore(a);recipeView(id);toast(wasFavorite?'Retirée des favoris':'Ajoutée aux favoris')}
 catch(e){r.favorite=wasFavorite;toast('Impossible de modifier le favori')}
}
async function recipeRemovePhoto(id){const a=recipeList(),r=a.find(x=>x.id===id);if(!r||!r.photo)return;if(!confirm('Supprimer la photo de cette recette ?'))return;r.photo='';try{await recipeStore(a);recipeView(id);toast('Photo supprimée')}catch(e){toast('Impossible de supprimer la photo')}}
function recipeScale(id){const r=recipeList().find(x=>x.id===id),n=Number($('#recipePortions')?.value)||r.servings;$('#recipeScaled').innerHTML='<h3>Ingrédients</h3>'+r.ingredients.map(i=>`<p>• ${i.qty?esc(String(Math.round(i.qty*n/r.servings*100)/100))+' ':''}${esc(i.unit)} ${esc(i.name)}</p>`).join('')}
function recipeToShopping(id){
 const r=recipeList().find(x=>String(x.id)===String(id));if(!r)return;
 const items=get('shopping',[]);
 for(const i of r.ingredients||[]){
  const name=String(i.name||'').trim();
  if(name&&!items.some(x=>String(x.text||'').trim().toLocaleLowerCase('fr')===name.toLocaleLowerCase('fr'))){
   items.push({id:crypto.randomUUID(),text:name,done:false});
  }
 }
 put('shopping',items);toast('Ingrédients ajoutés à la liste de courses');
}
async function recipeDelete(id){if(!confirm('Supprimer cette recette ?'))return;try{await recipeStore(recipeList().filter(x=>x.id!==id));recipes()}catch(e){toast('Suppression impossible')}}
function recipeExport(){vaultSaveBlob(new Blob([JSON.stringify({format:'nexo-recipes',version:1,recipes:recipeList()})],{type:'application/json'}),'nexo-recettes-'+new Date().toISOString().slice(0,10)+'.json')}
function recipeImportName(value){return String(value??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLocaleLowerCase('fr').replace(/[^\p{L}\p{N}]+/gu,' ').trim()}
function recipeImportPlan(existing,incoming){const ids=new Set(existing.filter(x=>x.id!=null&&String(x.id).trim()).map(x=>String(x.id))),names=new Set(existing.map(x=>recipeImportName(x.title)).filter(Boolean));const fresh=[];let duplicates=0;for(const r of incoming){const id=r.id==null?'':String(r.id).trim(),name=recipeImportName(r.title);if((id&&ids.has(id))||(name&&names.has(name))){duplicates++;continue}fresh.push(r);if(id)ids.add(id);if(name)names.add(name)}return {fresh,duplicates}}
async function recipeImport(file){if(!file)return;try{const o=JSON.parse(await file.text());if(o.format!=='nexo-recipes'||!Array.isArray(o.recipes)||o.recipes.some(r=>!r||typeof r.title!=='string'||!recipeImportName(r.title)||!Array.isArray(r.ingredients)||!Array.isArray(r.steps)))throw Error();const incoming=recipeWithoutExamples(o.recipes);if(!incoming.length&&o.recipes.length)return toast("Ce fichier contient uniquement les anciennes recettes d’exemple.");const {fresh,duplicates}=recipeImportPlan(recipeList(),incoming);const total=incoming.length;const d=nxShareDialog('Importation des recettes',`<div class="rx-import-summary stack"><strong>${total} recette${total===1?'':'s'} détectée${total===1?'':'s'}</strong><div class="row"><span class="grow">Nouvelles recettes</span><strong>${fresh.length}</strong></div><div class="row"><span class="grow">Recettes déjà présentes ou en double</span><strong>${duplicates}</strong></div>${fresh.length?`<button type="button" class="btn primary" data-recipe-import-confirm>Importer ${fresh.length===1?'la nouvelle recette':'les '+fresh.length+' nouvelles recettes'}</button><button type="button" class="btn" onclick="this.closest('dialog').close()">Annuler</button>`:`<p class="muted">${total?'Toutes ces recettes sont déjà présentes.':'Ce fichier ne contient aucune recette.'} Aucune donnée n’a été modifiée.</p><button type="button" class="btn primary" onclick="this.closest('dialog').close()">Quitter</button>`}</div>`);d.querySelector('[data-recipe-import-confirm]')?.addEventListener('click',async()=>{try{const existing=recipeList(),pending=recipeImportPlan(existing,incoming).fresh;if(!pending.length){d.close();nxShareDuplicate('recipe');return}const added=pending.map(r=>({...r,id:r.id==null||!String(r.id).trim()?crypto.randomUUID():String(r.id)}));await recipeStore([...existing,...added]);d.close();recipes();toast(added.length+' recette'+(added.length===1?' importée':'s importées'))}catch(e){toast('Importation impossible : stockage insuffisant ou erreur de données')}})}catch(e){toast('Fichier de recettes invalide ou stockage insuffisant')}}
function recipePasteForm(){content(`<div class="card stack"><h2>📋 Coller une recette</h2><p class="muted">Colle le texte de la recette. Un lien URL peut être tenté en ligne, si le site autorise l'accès.</p><textarea id="recipePasteText" class="field" rows="10" placeholder="Titre, ingrédients, préparation… ou https://..."></textarea><button class="btn primary" onclick="recipePaste()">Analyser la recette</button><button class="btn" onclick="recipes()">Annuler</button></div>`)}
async function recipePaste(){let t=$('#recipePasteText').value.trim();if(!t)return;if(/^https?:\/\//i.test(t)){try{const u=new URL(t);if(!['http:','https:'].includes(u.protocol))throw Error();const res=await fetch(u.href);if(!res.ok)throw Error();const html=await res.text(),doc=new DOMParser().parseFromString(html,'text/html');const script=[...doc.querySelectorAll('script[type="application/ld+json"]')].map(x=>{try{return JSON.parse(x.textContent)}catch{return null}}).filter(Boolean);let obj=null;function find(o){if(!o||typeof o!=='object')return;if(Array.isArray(o)){o.forEach(find);return}if((o['@type']==='Recipe'||(Array.isArray(o['@type'])&&o['@type'].includes('Recipe')))&&!obj)obj=o;Object.values(o).forEach(v=>{if(typeof v==='object')find(v)})}script.forEach(find);if(!obj)throw Error();const steps=(obj.recipeInstructions||[]).map(x=>typeof x==='string'?x:x.text||'').filter(Boolean);recipeForm();$('#recipeTitle').value=obj.name||'';$('#recipeIngredients').value=(obj.recipeIngredient||[]).join('\n');$('#recipeSteps').value=steps.join('\n');toast('Recette récupérée : vérifie les champs');return}catch(e){toast('Import automatique bloqué : colle le texte de la recette');return}}const lines=t.split(/\n/).map(x=>x.trim()).filter(Boolean);recipeForm();$('#recipeTitle').value=lines[0]||'';let marker=lines.findIndex(x=>/^(préparation|instructions|étapes|méthode)\s*:?$/i.test(x));let ing=lines.findIndex(x=>/^ingrédients\s*:?$/i.test(x));if(ing>=0){$('#recipeIngredients').value=lines.slice(ing+1,marker>=0?marker:undefined).map(x=>x.replace(/^[-•*]\s*/,'' )).join('\n')}if(marker>=0)$('#recipeSteps').value=lines.slice(marker+1).map(x=>x.replace(/^\d+[.)]\s*/,'' )).join('\n');if(ing<0&&marker<0)$('#recipeSteps').value=lines.slice(1).join('\n');toast('Texte importé : vérifie ingrédients et étapes')}


// GEN 2.6.27 — independent local-only modules; existing data keys unchanged.
function nxId(){return 'nx'+Date.now().toString(36)+Math.random().toString(36).slice(2,8)}
function nxRead(k){const a=get(k,[]);return Array.isArray(a)?a:[]}
function nxSave(k,a){try{put(k,a);return true}catch(e){alert('Stockage local saturé : exporte une sauvegarde avant de continuer.');return false}}
function nxField(id,label,value='',type='text'){return `<div><label for="${id}">${label}</label><input class="field" id="${id}" type="${type}" value="${esc(value??'')}"></div>`}
function nxVal(id){return document.getElementById(id)?.value.trim()||''}
function nxBack(fn,label='← Retour'){return `<button class="btn" onclick="${fn}">${label}</button>`}
function nxDisplay(html){const node=document.getElementById('tool');if(node)node.innerHTML=`<div class="nexo-new stack">${html}</div>`}
function nxImgRead(input,cb){const f=input.files?.[0];if(!f)return;if(!f.type.startsWith('image/')||f.size>1.5e6)return toast('Image JPG/PNG de 1,5 Mo maximum');const r=new FileReader();r.onload=()=>cb(r.result);r.readAsDataURL(f)}
// Code 39: render only encodable data; do not synthesize arbitrary barcodes.
const nxC39={'0':'101001101101','1':'110100101011','2':'101100101011','3':'110110010101','4':'101001101011','5':'110100110101','6':'101100110101','7':'101001011011','8':'110100101101','9':'101100101101','A':'110101001011','B':'101101001011','C':'110110100101','D':'101011001011','E':'110101100101','F':'101101100101','G':'101010011011','H':'110101001101','I':'101101001101','J':'101011001101','K':'110101010011','L':'101101010011','M':'110110101001','N':'101011010011','O':'110101101001','P':'101101101001','Q':'101010110011','R':'110101011001','S':'101101011001','T':'101011011001','U':'110010101011','V':'100110101011','W':'110011010101','X':'100101101011','Y':'110010110101','Z':'100110110101','-':'100101011011','.':'110010101101',' ':'100110101101','$':'100100100101','/':'100100101001','+':'100101001001','%':'101001001001','*':'100101101101'};
function nxBarcode(v){const code=String(v).toUpperCase();if(!code||code.length>65||![...code].every(c=>nxC39[c]&&c!=='*'))return '';const bits='0000000000'+[...('*'+code+'*')].map(c=>nxC39[c]).join('0')+'0000000000';let x=0,rect='';for(const b of bits){if(b==='1')rect+=`<rect x="${x}" y="0" width="2" height="72"/>`;x+=2}return `<div class="nexo-code"><svg viewBox="0 0 ${x} 72" role="img" aria-label="Code-barres Code 39"><g fill="#000">${rect}</g></svg><div style="color:#111;text-align:center;font-size:13px;letter-spacing:1px">${esc(code)}</div></div>`}
// GEN 2.6.30 — loyalty codes: preserve original scan symbology and only generate verified formats.
const nxC39Formats=['code_39','ean_13','ean_8','upc_a'];
const nxEANL=['0001101','0011001','0010011','0111101','0100011','0110001','0101111','0111011','0110111','0001011'];
const nxEANG=['0100111','0110011','0011011','0100001','0011101','0111001','0000101','0010001','0001001','0010111'];
const nxEANR=['1110010','1100110','1101100','1000010','1011100','1001110','1010000','1000100','1001000','1110100'];
const nxEANParity=['LLLLLL','LLGLGG','LLGGLG','LLGGGL','LGLLGG','LGGLLG','LGGGLL','LGLGLG','LGLGGL','LGGLGL'];
function nxCheckDigit(v){let sum=0,weight=3;for(let i=v.length-1;i>=0;i--){sum+=Number(v[i])*weight;weight=weight===3?1:3}return String((10-sum%10)%10)}
function nxEANBits(value,format){const v=String(value).trim();if(!/^\d+$/.test(v))return '';if(format==='ean_13'){if(v.length!==13||nxCheckDigit(v.slice(0,12))!==v[12])return '';const parity=nxEANParity[Number(v[0])];return '101'+[...v.slice(1,7)].map((d,i)=>(parity[i]==='L'?nxEANL:nxEANG)[Number(d)]).join('')+'01010'+[...v.slice(7)].map(d=>nxEANR[Number(d)]).join('')+'101'}if(format==='ean_8'){if(v.length!==8||nxCheckDigit(v.slice(0,7))!==v[7])return '';return '101'+[...v.slice(0,4)].map(d=>nxEANL[Number(d)]).join('')+'01010'+[...v.slice(4)].map(d=>nxEANR[Number(d)]).join('')+'101'}if(format==='upc_a'){if(v.length!==12||nxCheckDigit(v.slice(0,11))!==v[11])return '';return '101'+[...v.slice(0,6)].map(d=>nxEANL[Number(d)]).join('')+'01010'+[...v.slice(6)].map(d=>nxEANR[Number(d)]).join('')+'101'}return ''}
function nxCardRenderBarcode(value,format){if(format==='code_39')return nxBarcode(value);const bits=nxEANBits(value,format);if(!bits)return '';let bars='';for(let i=0;i<bits.length;i++)if(bits[i]==='1')bars+=`<rect x="${i+10}" y="0" width="1" height="75"/>`;return `<div class="nexo-code nexo-code-big" style="background:white;padding:18px"><svg style="width:100%;max-width:550px;display:block;margin:auto" viewBox="0 0 ${bits.length+20} 75" role="img" aria-label="Code-barres ${esc(format)}"><g fill="#000">${bars}</g></svg><div style="color:#111;text-align:center;font-size:17px;letter-spacing:2px">${esc(value)}</div></div>`}
function nxCardFormatOptions(format){return [['','Format inconnu / photo originale'],['code_39','Code 39'],['ean_13','EAN-13'],['ean_8','EAN-8'],['upc_a','UPC-A'],['code_128','Code 128 (photo originale)'],['qr_code','QR code (photo originale)'],['other','Autre format (photo originale)']].map(([v,l])=>`<option value="${v}" ${v===format?'selected':''}>${l}</option>`).join('')}
let nxCardFavoritesOnly=false;
function loyalty(){nxCardFavoritesOnly=false;nxDisplay(`<div class="card stack"><h2>💳 Mes cartes de fidélité</h2><input class="field" id="nxCardSearch" type="search" placeholder="Rechercher une enseigne" oninput="nxCardList()"><button class="nx-accent-action btn primary" onclick="nxCardForm()">＋ Ajouter une carte</button><div class="nexo-loyalty-filters"><button class="btn" id="nxCardFavFilter" aria-pressed="false" onclick="nxCardToggleFavorites()">☆ Favoris</button></div><p class="nexo-muted">Scanne ou importe une photo pour détecter le format lorsque l'iPhone le permet. Les formats EAN-13, EAN-8, UPC-A et Code 39 peuvent être reproduits si leurs données sont valides. Sinon, présente la photo du code original. Une connexion n'est pas nécessaire pour afficher les cartes enregistrées.</p></div><div id="nxCardResults"></div>`);nxCardList()}
function nxCardToggleFavorites(){nxCardFavoritesOnly=!nxCardFavoritesOnly;nxCardList()}
function nxCardList(){const q=nxVal('nxCardSearch').toLowerCase();const a=nxRead('nexoLoyalty').filter(x=>(!nxCardFavoritesOnly||x.star)&&x.name.toLowerCase().includes(q)).sort((a,b)=>Number(b.star)-Number(a.star)||a.name.localeCompare(b.name));const f=document.getElementById('nxCardFavFilter');if(f){f.setAttribute('aria-pressed',String(nxCardFavoritesOnly));f.textContent=nxCardFavoritesOnly?'★ Favoris · activé':'☆ Favoris'}const n=document.getElementById('nxCardResults');if(n)n.innerHTML=a.length?a.map(x=>`<div class="nexo-item"><div class="nexo-loyalty-heading"><strong class="nexo-loyalty-name">${esc(x.name)}</strong><div class="nexo-loyalty-actions">${nxShareBtn(`nxShareExtra('loyalty','${x.id}')`)}<button class="btn nexo-loyalty-star" aria-label="${x.star?'Retirer des favoris':'Ajouter aux favoris'}" aria-pressed="${!!x.star}" onclick="nxCardStar('${x.id}')">${x.star?'★':'☆'}</button></div></div><div class="nexo-actions"><button class="nx-accent-action btn primary" onclick="nxCardShow('${x.id}')">Afficher</button><button class="btn" onclick="nxCardForm('${x.id}')">Modifier</button></div></div>`).join(''):nxCardFavoritesOnly?'<p class="muted">Aucune carte favorite.</p>':'<p class="muted">Aucune carte enregistrée.</p>'}
function nxCardStar(id){const a=nxRead('nexoLoyalty'),x=a.find(v=>v.id===id);if(x){x.star=!x.star;nxSave('nexoLoyalty',a);nxCardList()}}
async function nxCardDetect(file){if(!('BarcodeDetector' in window)||!('createImageBitmap' in window))return null;let bitmap;try{const formats=await BarcodeDetector.getSupportedFormats();const allowed=formats.filter(f=>['code_39','ean_13','ean_8','upc_a','code_128','qr_code','itf','codabar','data_matrix','pdf417'].includes(f));if(!allowed.length)return null;bitmap=await createImageBitmap(file);const found=await new BarcodeDetector({formats:allowed}).detect(bitmap);return found.length?{number:found[0].rawValue||'',format:found[0].format||'other'}:null}catch{return null}finally{bitmap?.close?.()}}
async function nxCardProcessImage(input,scanOnly=false){const file=input.files?.[0];if(!file)return;const found=await nxCardDetect(file);if(found){document.getElementById('nxCardNum').value=found.number;const select=document.getElementById('nxCardFormat');select.value=[...select.options].some(o=>o.value===found.format)?found.format:'other';document.getElementById('nxCardDetected').textContent='Code reconnu : '+found.format+'. Vérifie le numéro et la photo avant d’enregistrer.';toast('Code détecté')}else{document.getElementById('nxCardDetected').textContent='Détection indisponible ou infructueuse : conserve la photo originale et renseigne le format si tu le connais.';if(scanOnly)toast('Code non reconnu : ajoute une photo ou saisis le numéro')}}
function nxCardScan(){const input=document.createElement('input');input.type='file';input.accept='image/*';input.capture='environment';input.onchange=async()=>{if(!input.files?.length)return;const target=document.getElementById('nxCardPic');try{const transfer=new DataTransfer();transfer.items.add(input.files[0]);target.files=transfer.files}catch{}await nxCardProcessImage(input,true)};input.click()}
function nxCardForm(id=''){const x=nxRead('nexoLoyalty').find(v=>v.id===id)||{};nxDisplay(`<div class="card stack">${nxBack('loyalty()')}<h2>${id?'Modifier':'Nouvelle'} carte</h2>${nxField('nxCardName','Enseigne',x.name)}${nxField('nxCardNum','Numéro de carte',x.number)}<label for="nxCardFormat">Format du code</label><select class="field" id="nxCardFormat">${nxCardFormatOptions(x.format||'')}</select><button class="btn" onclick="nxCardScan()">📷 Scanner le code avec l'appareil photo</button><label for="nxCardPic">Photo du code réel (QR ou code-barres)</label><input class="field" type="file" id="nxCardPic" accept="image/*" onchange="nxCardProcessImage(this)"><p id="nxCardDetected" class="nexo-muted">La reconnaissance dépend de Safari et de l'image. Pour les formats non générables, garde la photo originale.</p>${x.photo?'<p class="nexo-muted">Une photo est déjà enregistrée. Elle sera conservée si tu n’en choisis pas une autre.</p>':''}<div class="nexo-actions"><button class="nx-accent-action btn primary" onclick="nxCardStore('${id}')">Enregistrer</button>${id?`<button class="btn danger" onclick="nxCardDelete('${id}')">Supprimer</button>`:''}</div></div>`)}
async function nxCardStore(id){const name=nxVal('nxCardName'),number=nxVal('nxCardNum'),format=nxVal('nxCardFormat');if(!name)return toast('Indique une enseigne');const a=nxRead('nexoLoyalty'),x=a.find(v=>v.id===id),pic=document.getElementById('nxCardPic');let photo=x?.photo||'';if(pic.files?.length){try{photo=await new Promise((resolve,reject)=>{nxImgRead(pic,resolve);setTimeout(()=>reject(Error('Image non prise en charge')),1500)})}catch{return toast('Image non prise en charge')}}if(format&&nxC39Formats.includes(format)&&number&&!nxCardRenderBarcode(number,format)&&!photo)return toast('Numéro invalide pour ce format : corrige-le ou ajoute une photo du code original');const v={id:id||nxId(),name,number,format,photo,star:x?.star||false};if(x)Object.assign(x,v);else a.push(v);if(nxSave('nexoLoyalty',a))loyalty()}
function nxCardShow(id){const x=nxRead('nexoLoyalty').find(v=>v.id===id);if(!x)return loyalty();const generated=x.format?nxCardRenderBarcode(x.number,x.format):'';const original=x.photo?`<div class="nexo-code nexo-code-big"><img alt="Photo originale du code de la carte" src="${x.photo}" style="display:block;max-width:100%;max-height:350px;margin:auto"></div>`:'';const displayed=generated||original||'<p>Code non reproductible automatiquement. Ajoute une photo du code réel ou indique un format compatible.</p>';nxDisplay(`<div class="card stack"><div class="row">${nxBack('loyalty()')}<span class="grow"></span>${nxShareBtn(`nxShareExtra('loyalty','${x.id}')`)}</div><h2>${esc(x.name)}</h2>${displayed}${generated&&original?`<details><summary>Voir la photo originale</summary>${original}</details>`:''}<p class="muted">${esc(x.number||'')}</p>${x.format?`<p class="nexo-muted">Format : ${esc(x.format)}</p>`:''}<button class="btn" onclick="nxCardForm('${id}')">Modifier</button></div>`)}
function nxCardDelete(id){if(!confirm('Supprimer cette carte ?'))return;nxSave('nexoLoyalty',nxRead('nexoLoyalty').filter(x=>x.id!==id));loyalty()}
// Parking
function parking(){const x=get('nexoParking',null);nxDisplay(`<div class="card stack"><h2>📍 Où suis-je garé ?</h2>${x?`<div class="nexo-item"><strong>${esc(x.vehicle||'Véhicule')}</strong><p>${esc(x.place||'Emplacement non précisé')}</p>${x.level?`<p>Niveau : ${esc(x.level)}</p>`:''}${x.deadline?`<p>Fin de stationnement : ${esc(new Date(x.deadline).toLocaleString('fr-FR'))}</p>`:''}${x.lat!=null?`<p class="nexo-muted">GPS : ${x.lat.toFixed(5)}, ${x.lng.toFixed(5)}</p>`:''}${x.photo?`<img src="${x.photo}" alt="Photo de l'emplacement" style="width:100%;max-height:250px;object-fit:contain">`:''}<div class="nexo-actions">${x.lat!=null?`<button class="btn" onclick="nxParkingRoute('apple')">Plans Apple</button><button class="btn" onclick="nxParkingRoute('google')">Google Maps</button>`:''}<button class="btn" onclick="nxParkingForm()">Modifier</button><button class="btn danger" onclick="nxParkingEnd()">J’ai récupéré le véhicule</button></div></div>`:'<p class="muted">Aucun stationnement actif.</p>'}<button class="nx-accent-action btn primary" onclick="nxParkingForm()">${x?'Changer':'Enregistrer'} mon stationnement</button></div>`)}
function nxParkingForm(){nxParkingCoords=null;const x=get('nexoParking',null)||{},vehicles=typeof garageVehicles==='function'?garageVehicles():[];nxDisplay(`<div class="card stack">${nxBack('parking()')}<h2>Mon stationnement</h2><label>Véhicule</label><select class="field" id="nxParkVehicle"><option value="">Choisir un véhicule</option>${vehicles.map(v=>`<option value="${esc(v.name)}" ${x.vehicle===v.name?'selected':''}>${esc(v.name)}</option>`).join('')}</select>${nxField('nxParkPlace','Parking, adresse ou place',x.place)}${nxField('nxParkLevel','Étage / niveau',x.level)}${nxField('nxParkDeadline','Heure limite',x.deadline,'datetime-local')}<label>Photo du stationnement (facultative)</label><input class="field" type="file" accept="image/*" id="nxParkPhoto"><div class="nexo-actions"><button class="btn" onclick="nxParkGPS()">📍 Ma position GPS</button><button class="nx-accent-action btn primary" onclick="nxParkSave()">Enregistrer</button></div><p id="nxGpsStatus" class="nexo-muted">Le GPS nécessite une autorisation. En sous-sol, complète avec le niveau et la place.</p></div>`)}
let nxParkingCoords=null;
async function nxParkReverseAddress(lat,lng){
 const url='https://nominatim.openstreetmap.org/reverse?format=jsonv2&addressdetails=1&zoom=18&accept-language=fr&lat='+encodeURIComponent(lat)+'&lon='+encodeURIComponent(lng);
 const response=await fetch(url,{headers:{'Accept':'application/json'}});
 if(!response.ok)throw Error('Géocodage indisponible');
 const data=await response.json();
 if(!data||data.error||!data.display_name)throw Error('Adresse introuvable');
 const a=data.address||{};
 const street=[a.house_number,a.road||a.pedestrian||a.footway||a.path].filter(Boolean).join(' ');
 const city=a.city||a.town||a.village||a.municipality||a.hamlet||'';
 return [street,a.postcode,city].filter(Boolean).join(', ')||data.display_name;
}
function nxParkGPS(){
 if(!navigator.geolocation)return toast('GPS indisponible');
 const el=document.getElementById('nxGpsStatus'),place=document.getElementById('nxParkPlace');
 if(el)el.textContent='Localisation en cours…';
 navigator.geolocation.getCurrentPosition(async p=>{
  if(!el?.isConnected)return;const coords={lat:p.coords.latitude,lng:p.coords.longitude};nxParkingCoords=coords;
  const accuracy='Position GPS enregistrée (précision ±'+Math.round(p.coords.accuracy)+' m).';
  if(el)el.textContent=accuracy+' Recherche de l’adresse…';
  const previous=place?.value||'';
  try{
   const address=await nxParkReverseAddress(coords.lat,coords.lng);
   if(nxParkingCoords!==coords||!document.getElementById('nxParkPlace'))return;
   if(place&&place.value===previous){place.value=address;if(el)el.textContent=accuracy+' Adresse renseignée automatiquement (modifiable).';}
   else if(el)el.textContent=accuracy+' Adresse trouvée, mais votre saisie a été conservée.';
  }catch{
   if(nxParkingCoords!==coords||!document.getElementById('nxParkPlace'))return;
   if(el)el.textContent=accuracy+' Adresse non disponible (connexion nécessaire) : saisissez-la manuellement.';
  }
 },()=>{if(el)el.textContent='GPS refusé ou indisponible : saisie manuelle possible.'},{enableHighAccuracy:true,timeout:12000});
}
async function nxParkSave(){const old=get('nexoParking',null)||{},f=document.getElementById('nxParkPhoto');let photo=old.photo||'';if(f.files?.length){try{photo=await new Promise((resolve,reject)=>{nxImgRead(f,resolve);setTimeout(()=>reject(Error()),1500)})}catch{return toast('Photo invalide')}}const coords=nxParkingCoords||(old.lat!=null?{lat:old.lat,lng:old.lng}:{});const v={startedAt:get('nexoParking',null)?old.startedAt:Date.now(),vehicle:nxVal('nxParkVehicle'),place:nxVal('nxParkPlace'),level:nxVal('nxParkLevel'),deadline:nxVal('nxParkDeadline'),photo,...coords};try{put('nexoParking',v);nxParkingCoords=null;parking()}catch{toast('Stockage saturé')}}
function nxParkingRoute(provider='apple'){const x=get('nexoParking',null);if(x?.lat==null||x.lng==null)return toast('Position GPS non enregistrée');const point=encodeURIComponent(x.lat+','+x.lng);const url=provider==='google'?'https://www.google.com/maps/dir/?api=1&destination='+point+'&travelmode=driving':'https://maps.apple.com/?daddr='+point+'&dirflg=d';window.location.assign(url)}
function nxParkingEnd(){if(confirm('Terminer ce stationnement ?')){put('nexoParking',null);parking()}}
// Currency conversion: rates updated explicitly via public reference API; manual offline fallback.
const nxFxCountries={
 BRL:'Brésil',CZK:'Tchéquie',DKK:'Danemark',HKD:'Hong Kong',HUF:'Hongrie',IDR:'Indonésie',ILS:'Israël',ISK:'Islande',MXN:'Mexique',MYR:'Malaisie',NOK:'Norvège',NZD:'Nouvelle-Zélande',PHP:'Philippines',PLN:'Pologne',RON:'Roumanie',SEK:'Suède',ZAR:'Afrique du Sud',AUD:'Australie',CAD:'Canada',CNY:'Chine',KRW:'Corée du Sud',USD:'États-Unis',
 EUR:'France',INR:'Inde',JPY:'Japon',MAD:'Maroc',GBP:'Royaume-Uni',
 SGD:'Singapour',CHF:'Suisse',THB:'Thaïlande',TND:'Tunisie',TRY:'Turquie'
};
const nxFxCodes=Object.keys(nxFxCountries).sort((a,b)=>nxFxCountries[a].localeCompare(nxFxCountries[b],'fr'));
function nxFxOptions(codes,selected){
 return codes.map(c=>`<option value="${c}"${c===selected?' selected':''}>${nxFxCountries[c]} (${c})</option>`).join('')
}
let nxFxRequestId=0,nxFxStatusBound=false;
function nxFxGetState(){return get('nexoFx',{})||{}}
function nxFxGetCache(){return get('nexoFxRates',{})||{}}
function nxFxGetCachedEntry(from,to){const cache=nxFxGetCache(),direct=cache[from+'_'+to],inv=cache[to+'_'+from];return direct?.rate>0?direct:inv?.rate>0?{...inv,rate:1/inv.rate}:null}
function nxFxFormatUpdatedAt(entry){
 if(!entry)return 'Aucune mise à jour enregistrée';
 const raw=entry.fetchedAt||entry.updatedAt||entry.timestamp||entry.date||'';
 if(!raw)return 'Aucune mise à jour enregistrée';
 let d=null;
 if(/^\d{4}-\d{2}-\d{2}T/.test(raw))d=new Date(raw);
 else if(/^\d{4}-\d{2}-\d{2}$/.test(raw))d=new Date(raw+'T12:00:00');
 else {const parsed=new Date(raw);if(!Number.isNaN(parsed.getTime()))d=parsed}
 return d&&!Number.isNaN(d.getTime())?d.toLocaleDateString('fr-FR')+' à '+d.toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'}):String(raw)
}
function nxFxFormatRate(v){
 const n=Number(v);
 return Number.isFinite(n)?new Intl.NumberFormat('fr-FR',{minimumFractionDigits:2,maximumFractionDigits:6}).format(n):'—'
}
function nxFxBindOnlineStatus(){
 if(nxFxStatusBound)return;
 nxFxStatusBound=true;
 window.addEventListener('online',nxFxUpdateOnlineBadge);
 window.addEventListener('offline',nxFxUpdateOnlineBadge);
}
function nxFxUpdateOnlineBadge(){
 const badge=document.getElementById('nxFxOnlineBadge');
 if(!badge)return;
 const online=!!navigator.onLine;
 badge.textContent=online?'En ligne':'Hors ligne';
 badge.className='fx-badge '+(online?'online':'offline');
}
function fx(){
 const s=nxFxGetState(),from=s.from||'EUR',to=s.to||'THB';
 const cached=nxFxGetCachedEntry(from,to);
 const rateValue=from===to?'1':(cached?.rate>0?String(cached.rate):'');
 const amountValue=s.amount??'100';
 nxDisplay(`<section class="fx-screen"><div class="fx-head"><h2>Convertisseur de devises</h2><span id="nxFxOnlineBadge" class="fx-badge online">En ligne</span></div><div class="fx-hero"><div class="fx-hero-top"><div class="fx-topline"><label class="fx-country"><strong aria-hidden="true">${from}</strong><select aria-label="Devise de départ" class="fx-currency-select" id="nxFxFrom" onchange="nxFxPairChanged()">${nxFxOptions(nxFxCodes,from)}</select></label><span class="fx-vers">vers</span><label class="fx-country"><strong aria-hidden="true">${to}</strong><select aria-label="Convertir en" class="fx-currency-select" id="nxFxTo" onchange="nxFxPairChanged()">${nxFxOptions(nxFxCodes,to)}</select></label></div><button class="fx-swap-btn" type="button" onclick="nxFxSwap()" aria-label="Inverser les devises">⇄</button></div><div class="fx-main"><input class="fx-amount-input" id="nxFxAmount" type="number" inputmode="decimal" step="0.01" value="${esc(String(amountValue))}" aria-label="Montant source"></div><div class="fx-separator"></div><div class="fx-result-wrap"><div id="nxFxResult" class="fx-result">—</div><div id="nxFxRateLine" class="fx-rate-line">—</div></div></div><div class="fx-comparison"><div id="fxCompare" aria-live="polite"></div><select id="fxAdd" class="field" aria-label="Ajouter une devise" onchange="nxFxChangeExtra(this.value,true)"></select></div><div class="fx-cache-row"><div class="fx-cache"><div class="fx-cache-copy"><div id="nxFxCacheTitle" class="fx-cache-title">Taux enregistré en cache</div><div id="nxFxCacheSubtitle" class="fx-cache-subtitle">Dernière mise à jour : ${esc(nxFxFormatUpdatedAt(cached))}</div></div></div><button id="nxFxRefreshBtn" class="fx-refresh-btn fx-refresh-icon-only" type="button" onclick="nxFxFetch()" aria-label="Actualiser les taux"><span class="fx-refresh-icon" aria-hidden="true">↻</span></button></div><input type="hidden" id="nxFxRate" value="${esc(String(rateValue))}"><input type="hidden" id="nxFxFee" value="0"></section>`);
 nxFxBindOnlineStatus();
 nxFxUpdateOnlineBadge();
 document.getElementById('nxFxAmount')?.addEventListener('input',()=>nxFxCalculate(true));
 nxFxPairChanged(false);
 if(navigator.onLine&&[to,...nxFxExtras()].some(c=>c!==from&&!nxFxGetCachedEntry(from,c)))nxFxFetch(true)
}
function nxFxSwap(){
 const a=$('#nxFxFrom'),b=$('#nxFxTo');
 [a.value,b.value]=[b.value,a.value];nxFxPairChanged()
}
function nxFxPairChanged(fetchIfOnline=true){
 for(const select of document.querySelectorAll('.fx-country .fx-currency-select')){
  select.previousElementSibling.textContent=select.value;
 }
 const from=nxVal('nxFxFrom'),to=nxVal('nxFxTo'),cache=nxFxGetCache(),direct=cache[from+'_'+to],inverse=cache[to+'_'+from];
 nxFxRequestId++;
 const btn=$('#nxFxRefreshBtn');if(btn){btn.disabled=false;btn.classList.remove('loading')}
 put('nexoFxExtras',nxFxExtras());
 const rate=document.getElementById('nxFxRate');
 if(rate)rate.value=from===to?'1':direct?.rate>0?String(direct.rate):inverse?.rate>0?String(1/Number(inverse.rate)):'';
 nxFxCalculate(true);
 if(fetchIfOnline&&navigator.onLine)nxFxFetch(true)
}
function nxFxRefreshCacheUi(){
 const from=nxVal('nxFxFrom'),to=nxVal('nxFxTo'),cached=nxFxGetCachedEntry(from,to),title=document.getElementById('nxFxCacheTitle'),sub=document.getElementById('nxFxCacheSubtitle'),rate=Number(nxVal('nxFxRate'));
 if(!title||!sub)return;
 if(from===to){
  title.textContent='Même devise';
  sub.textContent='Aucune conversion nécessaire pour cette paire';
  return;
 }
 if(cached){
  title.textContent='Taux enregistré en cache';
  sub.textContent='Dernière mise à jour : '+nxFxFormatUpdatedAt(cached);
  return;
 }
 if(rate>0){
  title.textContent='Taux manuel utilisé';
  sub.textContent='Aucune mise à jour en cache pour cette paire';
 }else{
  title.textContent='Aucun taux en cache';
  sub.textContent=navigator.onLine?'Appuie sur « Actualiser les taux »':'Connexion requise pour récupérer un taux';
 }
}
function nxFxCalculate(save=false,notify=false){
 const from=nxVal('nxFxFrom'),to=nxVal('nxFxTo');
 const amount=nxVal('nxFxAmount')===''?NaN:Number(nxVal('nxFxAmount'));
 const rate=Number(nxVal('nxFxRate'));
 
 const cached=nxFxGetCachedEntry(from,to);
 const r=from===to?1:rate>0?rate:0;
 const out=document.getElementById('nxFxResult'),line=document.getElementById('nxFxRateLine');
 if(out)out.textContent=Number.isFinite(amount)&&r>0?(amount*r).toLocaleString('fr-FR',{minimumFractionDigits:2,maximumFractionDigits:2})+' '+to:'Taux non disponible';
 if(line)line.textContent=r>0?('1 '+from+' = '+nxFxFormatRate(r)+' '+to):'Sélectionne « Actualiser les taux »';
 nxFxCompare(from,to,amount);
 nxFxRefreshCacheUi();
 nxFxUpdateOnlineBadge();
 if(save){
  try{put('nexoFx',{amount:nxVal('nxFxAmount'),from,to,rate:nxVal('nxFxRate'),fee:'0'});if(notify)toast('Conversion enregistrée')}catch{toast('Enregistrement impossible')}}
}
function nxFxExtras(){
 const stored=get('nexoFxExtras',[]);
 return [...new Set(Array.isArray(stored)?stored:[])].filter(c=>nxFxCodes.includes(c)&&c!==nxVal('nxFxFrom')&&c!==nxVal('nxFxTo'))
}
function nxFxChangeExtra(code,add){
 const codes=nxFxExtras();
 if(add&&code&&nxFxCodes.includes(code)&&!codes.includes(code))codes.push(code);
 put('nexoFxExtras',add?codes:codes.filter(c=>c!==code));
 nxFxCalculate(true);
 if(add&&navigator.onLine)nxFxFetch(true)
}
function nxFxCompare(from,to,amount){
 const list=$('#fxCompare'),pick=$('#fxAdd');if(!list||!pick)return;
 const codes=nxFxExtras(),options=nxFxCodes.filter(c=>c!==from&&c!==to&&!codes.includes(c));
 if(pick.dataset.codes!==options.join()){
  pick.dataset.codes=options.join();
  pick.innerHTML='<option value="" disabled selected>＋ Ajouter une devise</option>'+nxFxOptions(options);
  pick.hidden=!options.length
 }
 list.innerHTML=codes.map(c=>{
  const entry=nxFxGetCachedEntry(from,c),r=Number(entry?.rate);
  const result=r>0&&Number.isFinite(amount)?(amount*r).toLocaleString('fr-FR',{minimumFractionDigits:2,maximumFractionDigits:2}):'—';
  const detail=r>0?'1 '+from+' = '+nxFxFormatRate(r)+' '+c+' · '+esc(nxFxFormatUpdatedAt(entry)):'Taux indisponible';
  return `<div class="fx-extra"><strong>${c}</strong><b>${result}</b><button aria-label="Retirer ${c}" onclick="nxFxChangeExtra('${c}',false)">×</button><small>${detail}</small></div>`
 }).join('')
}
async function nxFxFetch(automatic=false){
 const from=nxVal('nxFxFrom'),to=nxVal('nxFxTo'),btn=$('#nxFxRefreshBtn'),id=++nxFxRequestId;
 const targets=[to,...nxFxExtras()].filter(c=>c!==from);
 if(!targets.length)return;
 if(btn){btn.disabled=true;btn.classList.add('loading')}
 try{
  const data=await nxFetchRates(from);
  if(id!==nxFxRequestId||!$('#nxFxFrom'))return;
  nxSaveRates(from,data);
  const missing=targets.filter(c=>!(data.rates[c]>0));
  if(missing.length)toast('Taux non actualisés pour '+missing.join(', '));
  else if(!automatic)toast('Taux mis à jour');
  $('#nxFxRate').value=from===to?'1':nxFxGetCachedEntry(from,to)?.rate||'';
  nxFxCalculate(true)
 }catch{
  if(id===nxFxRequestId&&$('#nxFxFrom'))toast('Actualisation impossible, taux enregistrés conservés')
 }finally{
  if(btn&&id===nxFxRequestId){btn.disabled=false;btn.classList.remove('loading')}
 }
}

// Health cards: multiple independent profiles, emergency view without authentication.
function nxHealthSexIcon(sex){if(sex!=='male'&&sex!=='female')return '';const male=sex==='male';return `<span class="nexo-health-sex ${male?'male':'female'}" role="img" aria-label="${male?'Homme':'Femme'}"><svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="${male?12:16}" cy="${male?20:12}" r="7"/>${male?'<path d="M17 15 28 4M21 4h7v7"/>':'<path d="M16 19v10M11 25h10"/>'}</svg></span>`}
function nxPrimaryHealthProfile(profiles){
 const marked=profiles.filter(p=>p.primary===true);
 return marked.length===1?marked[0]:null;
}
function nxTogglePrimaryHealth(id){
 const profiles=nxRead('nexoHealthProfiles');
 const selected=profiles.find(p=>p.id===id);
 if(!selected)return healthcard();
 const enable=nxPrimaryHealthProfile(profiles)!==selected;
 for(const p of profiles)p.primary=enable&&p===selected;
 if(put('nexoHealthProfiles',profiles))healthcard();
}
function healthcard(){
 const a=nxRead('nexoHealthProfiles'),primary=nxPrimaryHealthProfile(a);
 nxDisplay(`<div class="card stack"><h2><span class="nexo-health-title-icon"><svg class="nexo-line-icon nexo-ecg-heart" viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.8 5.8a5.3 5.3 0 0 0-7.5 0L12 7.1l-1.3-1.3a5.3 5.3 0 0 0-7.5 7.5L12 22l8.8-8.7a5.3 5.3 0 0 0 0-7.5Z"/><path d="M3.3 13h4l1.7-3.5 2.4 7 2.2-4h7.1"/></svg></span> Ma fiche santé</h2><p class="nexo-muted">Profils stockés localement sur cet appareil. Les données médicales sont sensibles : protège ton iPhone et tes sauvegardes.</p>${a.length?'<p class="nexo-muted">Depuis l’accueil, « Fiche d’urgence » ouvre directement la fiche principale.</p>':''}<button class="nx-accent-action btn primary" onclick="nxHealthForm()">＋ Ajouter une personne</button></div>${a.length?a.map(x=>`<div class="nexo-item"><div class="nexo-health-card-head"><strong class="nexo-health-profile-name">${esc(x.first||'')} ${esc(x.last||'')}</strong>${nxHealthSexIcon(x.sex)}</div><button type="button" class="nx-health-primary" data-id="${esc(x.id)}" aria-pressed="${primary===x}" onclick="nxTogglePrimaryHealth(this.dataset.id)"><span aria-hidden="true">${primary===x?'★':'☆'}</span>${primary===x?'Fiche principale':'Définir comme principale'}</button><div class="nexo-actions"><button class="btn primary" onclick="nxEmergency('${x.id}')">Carte d’urgence</button><button class="btn" onclick="nxHealthForm('${x.id}')">Modifier</button></div></div>`).join(''):'<p class="muted">Aucune personne enregistrée.</p>'}`)}
function nxHealthForm(id=''){const x=nxRead('nexoHealthProfiles').find(v=>v.id===id)||{};nxDisplay(`<div class="card stack nexo-health-form">${nxBack('healthcard()')}<h2>${id?'Modifier':'Nouvelle'} fiche santé</h2>${nxField('nxHFirst','Prénom',x.first)}${nxField('nxHLast','Nom',x.last)}<div><label for="nxHSex">Sexe</label><select class="field" id="nxHSex"><option value="" ${!x.sex?'selected':''}>Non renseigné</option><option value="male" ${x.sex==='male'?'selected':''}>Homme</option><option value="female" ${x.sex==='female'?'selected':''}>Femme</option></select></div>${nxField('nxHBorn','Date de naissance',x.born,'date')}${nxField('nxHBlood','Groupe sanguin (si connu)',x.blood)}<label>Allergies</label><textarea class="field" id="nxHAllergies" rows="2">${esc(x.allergies||'')}</textarea><label>Pathologies / informations importantes</label><textarea class="field" id="nxHConditions" rows="3">${esc(x.conditions||'')}</textarea><label>Traitements actuels</label><textarea class="field" id="nxHDrugs" rows="3">${esc(x.drugs||'')}</textarea><label>Consignes particulières</label><textarea class="field" id="nxHNotes" rows="3">${esc(x.notes||'')}</textarea><h3>Contact d’urgence principal</h3>${nxField('nxHContact','Nom du contact',x.contact)}${nxField('nxHPhone','Téléphone',x.phone,'tel')}<h3>Second contact (facultatif)</h3>${nxField('nxHContact2','Nom du contact',x.contact2)}${nxField('nxHPhone2','Téléphone',x.phone2,'tel')}<div class="nexo-actions"><button class="nx-accent-action btn primary" onclick="nxHealthSave('${id}')">Enregistrer</button>${id?`<button class="btn danger" onclick="nxHealthDelete('${id}')">Supprimer la fiche</button>`:''}</div></div>`)}
function nxHealthSave(id){const first=nxVal('nxHFirst');if(!first)return toast('Indique un prénom');const a=nxRead('nexoHealthProfiles'),x=a.find(v=>v.id===id);const data={id:id||nxId(),first,last:nxVal('nxHLast'),born:nxVal('nxHBorn'),sex:nxVal('nxHSex'),blood:nxVal('nxHBlood'),allergies:nxVal('nxHAllergies'),conditions:nxVal('nxHConditions'),drugs:nxVal('nxHDrugs'),notes:nxVal('nxHNotes'),contact:nxVal('nxHContact'),phone:nxVal('nxHPhone'),contact2:nxVal('nxHContact2'),phone2:nxVal('nxHPhone2')};if(x)Object.assign(x,data);else a.push(data);if(nxSave('nexoHealthProfiles',a))healthcard()}
function nxHealthDelete(id){if(!confirm('Supprimer définitivement cette fiche santé ?'))return;if(nxSave('nexoHealthProfiles',nxRead('nexoHealthProfiles').filter(x=>x.id!==id)))healthcard()}
function nxPhone(v){const clean=String(v||'').replace(/[^+\d]/g,'');return clean?`<a class="btn primary" href="tel:${esc(clean)}">📞 Appeler ${esc(v)}</a>`:''}
function nxEmergency(id){const x=nxRead('nexoHealthProfiles').find(v=>v.id===id);if(!x)return healthcard();const item=(label,val)=>`<div><strong>${label}</strong><div class="nexo-break">${esc(val||'Non renseigné')}</div></div>`;nxDisplay(`<div class="card stack">${nxBack('healthcard()')}<div class="nexo-emergency stack"><h2>❤️ CARTE D’URGENCE</h2><div class="nexo-health-card-head"><h2>${esc(x.first)} ${esc(x.last)}</h2>${nxHealthSexIcon(x.sex)}</div>${item('Date de naissance',x.born)}${item('Groupe sanguin (déclaré)',x.blood)}${item('Allergies',x.allergies)}${item('Informations médicales',x.conditions)}${item('Traitements',x.drugs)}${item('Consignes',x.notes)}${item('Contact d’urgence',x.contact)}${nxPhone(x.phone)}${x.contact2?item('Second contact',x.contact2):''}${nxPhone(x.phone2)}</div><p class="nexo-muted">Fiche déclarative. En cas d’urgence, contacter les secours (112 en Europe). Non accessible depuis l’écran verrouillé de l’iPhone.</p></div>`)}


/* GEN 2.6.44 — QR codes, international clocks. */
let nxQrData='',nxQrMatrix=null,nxQrEdit=null;
function nxQrTool(){nxQrEdit=null;nxQrRender()}
function nxQrWifiEscape(v){return String(v).replace(/([\\;,:"])/g,'\\$1')}
function nxQrRender(){const saved=nxRead('nxQrItems');nxDisplay(`<div class="card stack"><h2><svg class="nexo-line-icon nexo-qr-icon" viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="2.5" width="7" height="7" rx=".5"/><rect x="14.5" y="2.5" width="7" height="7" rx=".5"/><rect x="2.5" y="14.5" width="7" height="7" rx=".5"/><path d="M5 5h2M17 5h2M5 17h2M14.5 14.5h3v3h-3zM21.5 14.5v3M17.5 21.5h4M14.5 19.5v2"/></svg> Générateur de QR codes</h2><p class="nexo-muted">Génération sur ton iPhone, sans connexion ni transfert des données.</p><label>Type de contenu</label><select id="nxQrType" class="field" onchange="nxQrFields()"><option value="text">Texte</option><option value="url">Site Internet</option><option value="tel">Téléphone</option><option value="email">E-mail</option><option value="wifi">Réseau Wi-Fi</option></select><div id="nxQrFields"></div><div class="two"><div><label>Couleur du code</label><input id="nxQrDark" class="field" type="color" value="#111827" onchange="nxQrGenerate()"></div><div><label>Couleur du fond</label><input id="nxQrLight" class="field" type="color" value="#ffffff" onchange="nxQrGenerate()"></div></div><div id="nxQrPreview" style="text-align:center"></div><div class="two"><button class="btn primary" onclick="nxQrGenerate()">Générer</button><button class="btn" onclick="nxQrDownload()">Télécharger PNG</button></div><div class="two"><button class="btn" onclick="nxQrShare()">Partager</button><button class="nx-accent-action btn" onclick="nxQrSave()">Enregistrer</button></div><h3>Mes QR codes enregistrés</h3><div id="nxQrSaved"></div><p class="nexo-muted">Les mots de passe Wi-Fi encodés dans un QR code sont lisibles par les personnes qui le scannent.</p></div>`);nxQrFields();nxQrSaved()}
function nxQrFields(){const t=$('#nxQrType')?.value;const el=$('#nxQrFields');if(!el)return;el.innerHTML=t==='wifi'?`<label>Nom du réseau (SSID)</label><input class="field" id="nxQrInput" placeholder="Nom du Wi-Fi" oninput="nxQrGenerate()"><label>Sécurité</label><select class="field" id="nxQrSecurity" onchange="nxQrGenerate()"><option value="WPA">WPA / WPA2 / WPA3</option><option value="WEP">WEP</option><option value="nopass">Sans mot de passe</option></select><label>Mot de passe</label><input class="field" id="nxQrExtra" oninput="nxQrGenerate()"><label><input type="checkbox" id="nxQrHidden" onchange="nxQrGenerate()"> Réseau masqué</label>`:`<label>${{text:'Texte',url:'Adresse Internet',tel:'Numéro de téléphone',email:'Adresse e-mail'}[t]}</label><textarea class="field" id="nxQrInput" rows="3" oninput="nxQrGenerate()" placeholder="Saisir le contenu"></textarea>`;nxQrGenerate()}
function nxQrContent(){const t=$('#nxQrType')?.value,v=$('#nxQrInput')?.value.trim()||'';if(!v)return '';if(t==='url')return /^(https?:\/\/)/i.test(v)?v:'https://'+v;if(t==='tel')return 'tel:'+v;if(t==='email')return 'mailto:'+v;if(t==='wifi'){const sec=$('#nxQrSecurity').value;return 'WIFI:T:'+sec+';S:'+nxQrWifiEscape(v)+';P:'+nxQrWifiEscape(sec==='nopass'?'':$('#nxQrExtra').value)+';H:'+($('#nxQrHidden').checked?'true':'false')+';;'}return v}
function nxQrGenerate(){const el=$('#nxQrPreview');if(!el)return;nxQrData=nxQrContent();nxQrMatrix=null;if(!nxQrData){el.innerHTML='<p class="nexo-muted">Saisis un contenu pour afficher le QR code.</p>';return}try{const utf8=new TextEncoder().encode(nxQrData);if(utf8.length>1800)throw Error('Contenu trop long pour ce QR code');const qr=new NexoQRCode(0,1);qr.addData(Array.from(utf8,b=>String.fromCharCode(b)).join(''));qr.make();nxQrMatrix=qr;const n=qr.getModuleCount(),size=300,quiet=4,cell=size/(n+quiet*2),fg=$('#nxQrDark').value,bg=$('#nxQrLight').value;const cv=document.createElement('canvas');cv.width=cv.height=size;const ctx=cv.getContext('2d');ctx.fillStyle=bg;ctx.fillRect(0,0,size,size);ctx.fillStyle=fg;for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(qr.isDark(y,x))ctx.fillRect(Math.round((x+quiet)*cell),Math.round((y+quiet)*cell),Math.ceil(cell)+.3,Math.ceil(cell)+.3);cv.style.cssText='width:min(100%,300px);height:auto;border-radius:10px;image-rendering:pixelated';el.replaceChildren(cv);el.insertAdjacentHTML('beforeend',`<div class="nexo-muted" style="margin-top:8px">${n} × ${n} modules · QR code prêt</div>`)}catch(e){el.textContent='Impossible de générer : '+e.message}}
function nxQrDownload(){const cv=$('#nxQrPreview canvas');if(!cv)return toast('Génère d’abord un QR code');const a=document.createElement('a');a.download='nexo-qr-code.png';a.href=cv.toDataURL('image/png');a.click()}
async function nxQrShare(){const cv=$('#nxQrPreview canvas');if(!cv)return toast('Génère d’abord un QR code');try{const blob=await new Promise(r=>cv.toBlob(r,'image/png'));const file=new File([blob],'nexo-qr-code.png',{type:'image/png'});if(navigator.canShare?.({files:[file]}))await navigator.share({files:[file],title:'QR code NEXO'});else nxQrDownload()}catch(e){if(e.name!=='AbortError')toast('Partage indisponible : utilise Télécharger PNG')}}
function nxQrSave(){if(!nxQrMatrix)return toast('Génère d’abord un QR code');const name=prompt('Nom de ce QR code :',$('#nxQrInput').value.slice(0,35));if(name===null)return;const a=nxRead('nxQrItems');const item={id:nxQrEdit||nxId(),name:name.trim()||'Sans titre',type:$('#nxQrType').value,value:$('#nxQrInput').value,extra:$('#nxQrExtra')?.value||'',security:$('#nxQrSecurity')?.value||'',hidden:!!$('#nxQrHidden')?.checked,dark:$('#nxQrDark').value,light:$('#nxQrLight').value,fav:a.find(x=>x.id===nxQrEdit)?.fav||false};const i=a.findIndex(x=>x.id===item.id);if(i>=0)a[i]=item;else a.unshift(item);if(nxSave('nxQrItems',a)){nxQrEdit=item.id;nxQrSaved();toast('QR code enregistré')}}
function nxQrSaved(){const el=$('#nxQrSaved');if(!el)return;const a=nxRead('nxQrItems').sort((a,b)=>Number(b.fav)-Number(a.fav));el.innerHTML=a.length?a.map(x=>`<div class="nexo-item" style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap"><strong>${esc(x.name)}</strong><div style="display:flex;gap:5px;flex-wrap:wrap"><button class="btn" onclick="nxQrFavorite('${x.id}')">${x.fav?'★':'☆'}</button><button class="btn" onclick="nxQrLoad('${x.id}')">Ouvrir</button><button class="btn" onclick="nxQrDelete('${x.id}')">Supprimer</button></div></div>`).join(''):'<p class="nexo-muted">Aucun QR code enregistré.</p>'}
function nxQrFavorite(id){const a=nxRead('nxQrItems');const x=a.find(v=>v.id===id);if(x){x.fav=!x.fav;nxSave('nxQrItems',a);nxQrSaved()}}
function nxQrDelete(id){if(!confirm('Supprimer ce QR code ?'))return;nxSave('nxQrItems',nxRead('nxQrItems').filter(x=>x.id!==id));if(nxQrEdit===id)nxQrEdit=null;nxQrSaved()}
function nxQrLoad(id){const x=nxRead('nxQrItems').find(v=>v.id===id);if(!x)return;nxQrEdit=id;$('#nxQrType').value=x.type;nxQrFields();$('#nxQrInput').value=x.value;$('#nxQrDark').value=x.dark||'#111827';$('#nxQrLight').value=x.light||'#ffffff';if(x.type==='wifi'){$('#nxQrExtra').value=x.extra||'';$('#nxQrSecurity').value=x.security||'WPA';$('#nxQrHidden').checked=!!x.hidden}nxQrGenerate();window.scrollTo({top:0,behavior:'smooth'})}

// IANA zone.tab, pays en français. Ignorer les fuseaux inconnus des anciens appareils.
const nxWorldCities=(()=>{
 const nxKnownZones=new Set(Intl.supportedValuesOf?.('timeZone')||[]);
 return [["Kaboul","Asia/Kabul","🇦🇫","Afghanistan"],["Johannesburg","Africa/Johannesburg","🇿🇦","Afrique du Sud"],["Tirane","Europe/Tirane","🇦🇱","Albanie"],["Algiers","Africa/Algiers","🇩🇿","Algérie"],["Berlin","Europe/Berlin","🇩🇪","Allemagne"],["Busingen","Europe/Busingen","🇩🇪","Allemagne"],["Andorra","Europe/Andorra","🇦🇩","Andorre"],["Luanda","Africa/Luanda","🇦🇴","Angola"],["Anguilla","America/Anguilla","🇦🇮","Anguilla"],["Casey","Antarctica/Casey","🇦🇶","Antarctique"],["Davis","Antarctica/Davis","🇦🇶","Antarctique"],["DumontDUrville","Antarctica/DumontDUrville","🇦🇶","Antarctique"],["Mawson","Antarctica/Mawson","🇦🇶","Antarctique"],["McMurdo","Antarctica/McMurdo","🇦🇶","Antarctique"],["Palmer","Antarctica/Palmer","🇦🇶","Antarctique"],["Rothera","Antarctica/Rothera","🇦🇶","Antarctique"],["Syowa","Antarctica/Syowa","🇦🇶","Antarctique"],["Troll","Antarctica/Troll","🇦🇶","Antarctique"],["Vostok","Antarctica/Vostok","🇦🇶","Antarctique"],["Antigua","America/Antigua","🇦🇬","Antigua-et-Barbuda"],["Riyad","Asia/Riyadh","🇸🇦","Arabie saoudite"],["Buenos Aires","America/Argentina/Buenos_Aires","🇦🇷","Argentine"],["Catamarca","America/Argentina/Catamarca","🇦🇷","Argentine"],["Cordoba","America/Argentina/Cordoba","🇦🇷","Argentine"],["Jujuy","America/Argentina/Jujuy","🇦🇷","Argentine"],["La Rioja","America/Argentina/La_Rioja","🇦🇷","Argentine"],["Mendoza","America/Argentina/Mendoza","🇦🇷","Argentine"],["Rio Gallegos","America/Argentina/Rio_Gallegos","🇦🇷","Argentine"],["Salta","America/Argentina/Salta","🇦🇷","Argentine"],["San Juan","America/Argentina/San_Juan","🇦🇷","Argentine"],["San Luis","America/Argentina/San_Luis","🇦🇷","Argentine"],["Tucuman","America/Argentina/Tucuman","🇦🇷","Argentine"],["Ushuaia","America/Argentina/Ushuaia","🇦🇷","Argentine"],["Yerevan","Asia/Yerevan","🇦🇲","Arménie"],["Aruba","America/Aruba","🇦🇼","Aruba"],["Adelaide","Australia/Adelaide","🇦🇺","Australie"],["Brisbane","Australia/Brisbane","🇦🇺","Australie"],["Broken Hill","Australia/Broken_Hill","🇦🇺","Australie"],["Darwin","Australia/Darwin","🇦🇺","Australie"],["Eucla","Australia/Eucla","🇦🇺","Australie"],["Hobart","Australia/Hobart","🇦🇺","Australie"],["Lindeman","Australia/Lindeman","🇦🇺","Australie"],["Lord Howe","Australia/Lord_Howe","🇦🇺","Australie"],["Macquarie","Antarctica/Macquarie","🇦🇺","Australie"],["Melbourne","Australia/Melbourne","🇦🇺","Australie"],["Perth","Australia/Perth","🇦🇺","Australie"],["Sydney","Australia/Sydney","🇦🇺","Australie"],["Vienne","Europe/Vienna","🇦🇹","Autriche"],["Baku","Asia/Baku","🇦🇿","Azerbaïdjan"],["Nassau","America/Nassau","🇧🇸","Bahamas"],["Bahrain","Asia/Bahrain","🇧🇭","Bahreïn"],["Dhaka","Asia/Dhaka","🇧🇩","Bangladesh"],["Barbados","America/Barbados","🇧🇧","Barbade"],["Bruxelles","Europe/Brussels","🇧🇪","Belgique"],["Belize","America/Belize","🇧🇿","Belize"],["Porto-Novo","Africa/Porto-Novo","🇧🇯","Bénin"],["Bermuda","Atlantic/Bermuda","🇧🇲","Bermudes"],["Thimphu","Asia/Thimphu","🇧🇹","Bhoutan"],["Minsk","Europe/Minsk","🇧🇾","Biélorussie"],["La Paz","America/La_Paz","🇧🇴","Bolivie"],["Sarajevo","Europe/Sarajevo","🇧🇦","Bosnie-Herzégovine"],["Gaborone","Africa/Gaborone","🇧🇼","Botswana"],["Araguaina","America/Araguaina","🇧🇷","Brésil"],["Bahia","America/Bahia","🇧🇷","Brésil"],["Belem","America/Belem","🇧🇷","Brésil"],["Boa Vista","America/Boa_Vista","🇧🇷","Brésil"],["Campo Grande","America/Campo_Grande","🇧🇷","Brésil"],["Cuiaba","America/Cuiaba","🇧🇷","Brésil"],["Eirunepe","America/Eirunepe","🇧🇷","Brésil"],["Fortaleza","America/Fortaleza","🇧🇷","Brésil"],["Maceio","America/Maceio","🇧🇷","Brésil"],["Manaus","America/Manaus","🇧🇷","Brésil"],["Noronha","America/Noronha","🇧🇷","Brésil"],["Porto Velho","America/Porto_Velho","🇧🇷","Brésil"],["Recife","America/Recife","🇧🇷","Brésil"],["Rio Branco","America/Rio_Branco","🇧🇷","Brésil"],["Santarem","America/Santarem","🇧🇷","Brésil"],["São Paulo","America/Sao_Paulo","🇧🇷","Brésil"],["Brunei","Asia/Brunei","🇧🇳","Brunei"],["Sofia","Europe/Sofia","🇧🇬","Bulgarie"],["Ouagadougou","Africa/Ouagadougou","🇧🇫","Burkina Faso"],["Bujumbura","Africa/Bujumbura","🇧🇮","Burundi"],["Phnom Penh","Asia/Phnom_Penh","🇰🇭","Cambodge"],["Douala","Africa/Douala","🇨🇲","Cameroun"],["Atikokan","America/Atikokan","🇨🇦","Canada"],["Blanc-Sablon","America/Blanc-Sablon","🇨🇦","Canada"],["Cambridge Bay","America/Cambridge_Bay","🇨🇦","Canada"],["Creston","America/Creston","🇨🇦","Canada"],["Dawson","America/Dawson","🇨🇦","Canada"],["Dawson Creek","America/Dawson_Creek","🇨🇦","Canada"],["Edmonton","America/Edmonton","🇨🇦","Canada"],["Fort Nelson","America/Fort_Nelson","🇨🇦","Canada"],["Glace Bay","America/Glace_Bay","🇨🇦","Canada"],["Goose Bay","America/Goose_Bay","🇨🇦","Canada"],["Halifax","America/Halifax","🇨🇦","Canada"],["Inuvik","America/Inuvik","🇨🇦","Canada"],["Iqaluit","America/Iqaluit","🇨🇦","Canada"],["Moncton","America/Moncton","🇨🇦","Canada"],["Rankin Inlet","America/Rankin_Inlet","🇨🇦","Canada"],["Regina","America/Regina","🇨🇦","Canada"],["Resolute","America/Resolute","🇨🇦","Canada"],["St Johns","America/St_Johns","🇨🇦","Canada"],["Swift Current","America/Swift_Current","🇨🇦","Canada"],["Montréal / Toronto","America/Toronto","🇨🇦","Canada"],["Vancouver","America/Vancouver","🇨🇦","Canada"],["Whitehorse","America/Whitehorse","🇨🇦","Canada"],["Winnipeg","America/Winnipeg","🇨🇦","Canada"],["Cape Verde","Atlantic/Cape_Verde","🇨🇻","Cap-Vert"],["Coyhaique","America/Coyhaique","🇨🇱","Chili"],["Easter","Pacific/Easter","🇨🇱","Chili"],["Punta Arenas","America/Punta_Arenas","🇨🇱","Chili"],["Santiago","America/Santiago","🇨🇱","Chili"],["Shanghai","Asia/Shanghai","🇨🇳","Chine"],["Urumqi","Asia/Urumqi","🇨🇳","Chine"],["Famagusta","Asia/Famagusta","🇨🇾","Chypre"],["Nicosie","Asia/Nicosia","🇨🇾","Chypre"],["Bogota","America/Bogota","🇨🇴","Colombie"],["Comoro","Indian/Comoro","🇰🇲","Comores"],["Brazzaville","Africa/Brazzaville","🇨🇬","Congo-Brazzaville"],["Kinshasa","Africa/Kinshasa","🇨🇩","Congo-Kinshasa"],["Lubumbashi","Africa/Lubumbashi","🇨🇩","Congo-Kinshasa"],["Pyongyang","Asia/Pyongyang","🇰🇵","Corée du Nord"],["Séoul","Asia/Seoul","🇰🇷","Corée du Sud"],["Costa Rica","America/Costa_Rica","🇨🇷","Costa Rica"],["Abidjan","Africa/Abidjan","🇨🇮","Côte d’Ivoire"],["Zagreb","Europe/Zagreb","🇭🇷","Croatie"],["La Havane","America/Havana","🇨🇺","Cuba"],["Curacao","America/Curacao","🇨🇼","Curaçao"],["Copenhague","Europe/Copenhagen","🇩🇰","Danemark"],["Djibouti","Africa/Djibouti","🇩🇯","Djibouti"],["Dominica","America/Dominica","🇩🇲","Dominique"],["Le Caire","Africa/Cairo","🇪🇬","Égypte"],["Dubaï","Asia/Dubai","🇦🇪","Émirats arabes unis"],["Galapagos","Pacific/Galapagos","🇪🇨","Équateur"],["Guayaquil","America/Guayaquil","🇪🇨","Équateur"],["Asmara","Africa/Asmara","🇪🇷","Érythrée"],["Canary","Atlantic/Canary","🇪🇸","Espagne"],["Ceuta","Africa/Ceuta","🇪🇸","Espagne"],["Madrid","Europe/Madrid","🇪🇸","Espagne"],["Tallinn","Europe/Tallinn","🇪🇪","Estonie"],["Mbabane","Africa/Mbabane","🇸🇿","Eswatini"],["Vatican","Europe/Vatican","🇻🇦","État de la Cité du Vatican"],["Adak","America/Adak","🇺🇸","États-Unis"],["Anchorage","America/Anchorage","🇺🇸","États-Unis"],["Beulah","America/North_Dakota/Beulah","🇺🇸","États-Unis"],["Boise","America/Boise","🇺🇸","États-Unis"],["Center","America/North_Dakota/Center","🇺🇸","États-Unis"],["Chicago","America/Chicago","🇺🇸","États-Unis"],["Denver","America/Denver","🇺🇸","États-Unis"],["Detroit","America/Detroit","🇺🇸","États-Unis"],["Honolulu","Pacific/Honolulu","🇺🇸","États-Unis"],["Indianapolis","America/Indiana/Indianapolis","🇺🇸","États-Unis"],["Juneau","America/Juneau","🇺🇸","États-Unis"],["Knox","America/Indiana/Knox","🇺🇸","États-Unis"],["Los Angeles","America/Los_Angeles","🇺🇸","États-Unis"],["Louisville","America/Kentucky/Louisville","🇺🇸","États-Unis"],["Marengo","America/Indiana/Marengo","🇺🇸","États-Unis"],["Menominee","America/Menominee","🇺🇸","États-Unis"],["Metlakatla","America/Metlakatla","🇺🇸","États-Unis"],["Monticello","America/Kentucky/Monticello","🇺🇸","États-Unis"],["New Salem","America/North_Dakota/New_Salem","🇺🇸","États-Unis"],["New York","America/New_York","🇺🇸","États-Unis"],["Nome","America/Nome","🇺🇸","États-Unis"],["Petersburg","America/Indiana/Petersburg","🇺🇸","États-Unis"],["Phoenix","America/Phoenix","🇺🇸","États-Unis"],["Sitka","America/Sitka","🇺🇸","États-Unis"],["Tell City","America/Indiana/Tell_City","🇺🇸","États-Unis"],["Vevay","America/Indiana/Vevay","🇺🇸","États-Unis"],["Vincennes","America/Indiana/Vincennes","🇺🇸","États-Unis"],["Winamac","America/Indiana/Winamac","🇺🇸","États-Unis"],["Yakutat","America/Yakutat","🇺🇸","États-Unis"],["Addis Ababa","Africa/Addis_Ababa","🇪🇹","Éthiopie"],["Fiji","Pacific/Fiji","🇫🇯","Fidji"],["Helsinki","Europe/Helsinki","🇫🇮","Finlande"],["Paris","Europe/Paris","🇫🇷","France"],["Libreville","Africa/Libreville","🇬🇦","Gabon"],["Banjul","Africa/Banjul","🇬🇲","Gambie"],["Tbilisi","Asia/Tbilisi","🇬🇪","Géorgie"],["South Georgia","Atlantic/South_Georgia","🇬🇸","Géorgie du Sud-et-les Îles Sandwich du Sud"],["Accra","Africa/Accra","🇬🇭","Ghana"],["Gibraltar","Europe/Gibraltar","🇬🇮","Gibraltar"],["Athènes","Europe/Athens","🇬🇷","Grèce"],["Grenada","America/Grenada","🇬🇩","Grenade"],["Danmarkshavn","America/Danmarkshavn","🇬🇱","Groenland"],["Nuuk","America/Nuuk","🇬🇱","Groenland"],["Scoresbysund","America/Scoresbysund","🇬🇱","Groenland"],["Thule","America/Thule","🇬🇱","Groenland"],["Guadeloupe","America/Guadeloupe","🇬🇵","Guadeloupe"],["Guam","Pacific/Guam","🇬🇺","Guam"],["Guatemala","America/Guatemala","🇬🇹","Guatemala"],["Guernsey","Europe/Guernsey","🇬🇬","Guernesey"],["Conakry","Africa/Conakry","🇬🇳","Guinée"],["Malabo","Africa/Malabo","🇬🇶","Guinée équatoriale"],["Bissau","Africa/Bissau","🇬🇼","Guinée-Bissau"],["Guyana","America/Guyana","🇬🇾","Guyana"],["Cayenne","America/Cayenne","🇬🇫","Guyane française"],["Port-au-Prince","America/Port-au-Prince","🇭🇹","Haïti"],["Tegucigalpa","America/Tegucigalpa","🇭🇳","Honduras"],["Budapest","Europe/Budapest","🇭🇺","Hongrie"],["Christmas","Indian/Christmas","🇨🇽","Île Christmas"],["Isle of Man","Europe/Isle_of_Man","🇮🇲","Île de Man"],["Norfolk","Pacific/Norfolk","🇳🇫","Île Norfolk"],["Mariehamn","Europe/Mariehamn","🇦🇽","Îles Åland"],["Cayman","America/Cayman","🇰🇾","Îles Caïmans"],["Cocos","Indian/Cocos","🇨🇨","Îles Cocos"],["Rarotonga","Pacific/Rarotonga","🇨🇰","Îles Cook"],["Faroe","Atlantic/Faroe","🇫🇴","Îles Féroé"],["Stanley","Atlantic/Stanley","🇫🇰","Îles Malouines"],["Saipan","Pacific/Saipan","🇲🇵","Îles Mariannes du Nord"],["Kwajalein","Pacific/Kwajalein","🇲🇭","Îles Marshall"],["Majuro","Pacific/Majuro","🇲🇭","Îles Marshall"],["Midway","Pacific/Midway","🇺🇲","Îles mineures éloignées des États-Unis"],["Wake","Pacific/Wake","🇺🇲","Îles mineures éloignées des États-Unis"],["Pitcairn","Pacific/Pitcairn","🇵🇳","Îles Pitcairn"],["Guadalcanal","Pacific/Guadalcanal","🇸🇧","Îles Salomon"],["Grand Turk","America/Grand_Turk","🇹🇨","Îles Turques-et-Caïques"],["Tortola","America/Tortola","🇻🇬","Îles Vierges britanniques"],["St Thomas","America/St_Thomas","🇻🇮","Îles Vierges des États-Unis"],["Delhi / Calcutta","Asia/Kolkata","🇮🇳","Inde"],["Jakarta","Asia/Jakarta","🇮🇩","Indonésie"],["Jayapura","Asia/Jayapura","🇮🇩","Indonésie"],["Makassar","Asia/Makassar","🇮🇩","Indonésie"],["Pontianak","Asia/Pontianak","🇮🇩","Indonésie"],["Bagdad","Asia/Baghdad","🇮🇶","Irak"],["Téhéran","Asia/Tehran","🇮🇷","Iran"],["Dublin","Europe/Dublin","🇮🇪","Irlande"],["Reykjavik","Atlantic/Reykjavik","🇮🇸","Islande"],["Jérusalem","Asia/Jerusalem","🇮🇱","Israël"],["Rome","Europe/Rome","🇮🇹","Italie"],["Jamaica","America/Jamaica","🇯🇲","Jamaïque"],["Tokyo","Asia/Tokyo","🇯🇵","Japon"],["Jersey","Europe/Jersey","🇯🇪","Jersey"],["Amman","Asia/Amman","🇯🇴","Jordanie"],["Almaty","Asia/Almaty","🇰🇿","Kazakhstan"],["Aqtau","Asia/Aqtau","🇰🇿","Kazakhstan"],["Aqtobe","Asia/Aqtobe","🇰🇿","Kazakhstan"],["Atyrau","Asia/Atyrau","🇰🇿","Kazakhstan"],["Oral","Asia/Oral","🇰🇿","Kazakhstan"],["Qostanay","Asia/Qostanay","🇰🇿","Kazakhstan"],["Qyzylorda","Asia/Qyzylorda","🇰🇿","Kazakhstan"],["Nairobi","Africa/Nairobi","🇰🇪","Kenya"],["Bishkek","Asia/Bishkek","🇰🇬","Kirghizstan"],["Kanton","Pacific/Kanton","🇰🇮","Kiribati"],["Kiritimati","Pacific/Kiritimati","🇰🇮","Kiribati"],["Tarawa","Pacific/Tarawa","🇰🇮","Kiribati"],["Koweït","Asia/Kuwait","🇰🇼","Koweït"],["La Réunion","Indian/Reunion","🇷🇪","La Réunion"],["Vientiane","Asia/Vientiane","🇱🇦","Laos"],["Maseru","Africa/Maseru","🇱🇸","Lesotho"],["Riga","Europe/Riga","🇱🇻","Lettonie"],["Beyrouth","Asia/Beirut","🇱🇧","Liban"],["Monrovia","Africa/Monrovia","🇱🇷","Liberia"],["Tripoli","Africa/Tripoli","🇱🇾","Libye"],["Vaduz","Europe/Vaduz","🇱🇮","Liechtenstein"],["Vilnius","Europe/Vilnius","🇱🇹","Lituanie"],["Luxembourg","Europe/Luxembourg","🇱🇺","Luxembourg"],["Skopje","Europe/Skopje","🇲🇰","Macédoine du Nord"],["Antananarivo","Indian/Antananarivo","🇲🇬","Madagascar"],["Kuala Lumpur","Asia/Kuala_Lumpur","🇲🇾","Malaisie"],["Kuching","Asia/Kuching","🇲🇾","Malaisie"],["Blantyre","Africa/Blantyre","🇲🇼","Malawi"],["Maldives","Indian/Maldives","🇲🇻","Maldives"],["Bamako","Africa/Bamako","🇲🇱","Mali"],["Malte","Europe/Malta","🇲🇹","Malte"],["Casablanca","Africa/Casablanca","🇲🇦","Maroc"],["Martinique","America/Martinique","🇲🇶","Martinique"],["Maurice","Indian/Mauritius","🇲🇺","Maurice"],["Nouakchott","Africa/Nouakchott","🇲🇷","Mauritanie"],["Mayotte","Indian/Mayotte","🇾🇹","Mayotte"],["Bahia Banderas","America/Bahia_Banderas","🇲🇽","Mexique"],["Cancun","America/Cancun","🇲🇽","Mexique"],["Chihuahua","America/Chihuahua","🇲🇽","Mexique"],["Ciudad Juarez","America/Ciudad_Juarez","🇲🇽","Mexique"],["Hermosillo","America/Hermosillo","🇲🇽","Mexique"],["Matamoros","America/Matamoros","🇲🇽","Mexique"],["Mazatlan","America/Mazatlan","🇲🇽","Mexique"],["Merida","America/Merida","🇲🇽","Mexique"],["Mexico","America/Mexico_City","🇲🇽","Mexique"],["Monterrey","America/Monterrey","🇲🇽","Mexique"],["Ojinaga","America/Ojinaga","🇲🇽","Mexique"],["Tijuana","America/Tijuana","🇲🇽","Mexique"],["Chuuk","Pacific/Chuuk","🇫🇲","Micronésie"],["Kosrae","Pacific/Kosrae","🇫🇲","Micronésie"],["Pohnpei","Pacific/Pohnpei","🇫🇲","Micronésie"],["Chisinau","Europe/Chisinau","🇲🇩","Moldavie"],["Monaco","Europe/Monaco","🇲🇨","Monaco"],["Hovd","Asia/Hovd","🇲🇳","Mongolie"],["Ulaanbaatar","Asia/Ulaanbaatar","🇲🇳","Mongolie"],["Podgorica","Europe/Podgorica","🇲🇪","Monténégro"],["Montserrat","America/Montserrat","🇲🇸","Montserrat"],["Maputo","Africa/Maputo","🇲🇿","Mozambique"],["Yangon","Asia/Yangon","🇲🇲","Myanmar (Birmanie)"],["Windhoek","Africa/Windhoek","🇳🇦","Namibie"],["Nauru","Pacific/Nauru","🇳🇷","Nauru"],["Katmandou","Asia/Kathmandu","🇳🇵","Népal"],["Managua","America/Managua","🇳🇮","Nicaragua"],["Niamey","Africa/Niamey","🇳🇪","Niger"],["Lagos","Africa/Lagos","🇳🇬","Nigeria"],["Niue","Pacific/Niue","🇳🇺","Niue"],["Oslo","Europe/Oslo","🇳🇴","Norvège"],["Noumea","Pacific/Noumea","🇳🇨","Nouvelle-Calédonie"],["Auckland","Pacific/Auckland","🇳🇿","Nouvelle-Zélande"],["Chatham","Pacific/Chatham","🇳🇿","Nouvelle-Zélande"],["Mascate","Asia/Muscat","🇴🇲","Oman"],["Kampala","Africa/Kampala","🇺🇬","Ouganda"],["Samarkand","Asia/Samarkand","🇺🇿","Ouzbékistan"],["Tashkent","Asia/Tashkent","🇺🇿","Ouzbékistan"],["Karachi","Asia/Karachi","🇵🇰","Pakistan"],["Palau","Pacific/Palau","🇵🇼","Palaos"],["Panama","America/Panama","🇵🇦","Panama"],["Bougainville","Pacific/Bougainville","🇵🇬","Papouasie-Nouvelle-Guinée"],["Port Moresby","Pacific/Port_Moresby","🇵🇬","Papouasie-Nouvelle-Guinée"],["Asuncion","America/Asuncion","🇵🇾","Paraguay"],["Amsterdam","Europe/Amsterdam","🇳🇱","Pays-Bas"],["Kralendijk","America/Kralendijk","🇧🇶","Pays-Bas caribéens"],["Lima","America/Lima","🇵🇪","Pérou"],["Manille","Asia/Manila","🇵🇭","Philippines"],["Varsovie","Europe/Warsaw","🇵🇱","Pologne"],["Gambier","Pacific/Gambier","🇵🇫","Polynésie française"],["Marquesas","Pacific/Marquesas","🇵🇫","Polynésie française"],["Tahiti","Pacific/Tahiti","🇵🇫","Polynésie française"],["Puerto Rico","America/Puerto_Rico","🇵🇷","Porto Rico"],["Azores","Atlantic/Azores","🇵🇹","Portugal"],["Lisbonne","Europe/Lisbon","🇵🇹","Portugal"],["Madeira","Atlantic/Madeira","🇵🇹","Portugal"],["Qatar","Asia/Qatar","🇶🇦","Qatar"],["Hong Kong","Asia/Hong_Kong","🇭🇰","R.A.S. chinoise de Hong Kong"],["Macau","Asia/Macau","🇲🇴","R.A.S. chinoise de Macao"],["Bangui","Africa/Bangui","🇨🇫","République centrafricaine"],["Santo Domingo","America/Santo_Domingo","🇩🇴","République dominicaine"],["Bucarest","Europe/Bucharest","🇷🇴","Roumanie"],["Londres","Europe/London","🇬🇧","Royaume-Uni"],["Anadyr","Asia/Anadyr","🇷🇺","Russie"],["Astrakhan","Europe/Astrakhan","🇷🇺","Russie"],["Barnaul","Asia/Barnaul","🇷🇺","Russie"],["Chita","Asia/Chita","🇷🇺","Russie"],["Irkutsk","Asia/Irkutsk","🇷🇺","Russie"],["Kaliningrad","Europe/Kaliningrad","🇷🇺","Russie"],["Kamchatka","Asia/Kamchatka","🇷🇺","Russie"],["Khandyga","Asia/Khandyga","🇷🇺","Russie"],["Kirov","Europe/Kirov","🇷🇺","Russie"],["Krasnoyarsk","Asia/Krasnoyarsk","🇷🇺","Russie"],["Magadan","Asia/Magadan","🇷🇺","Russie"],["Moscou","Europe/Moscow","🇷🇺","Russie"],["Novokuznetsk","Asia/Novokuznetsk","🇷🇺","Russie"],["Novosibirsk","Asia/Novosibirsk","🇷🇺","Russie"],["Omsk","Asia/Omsk","🇷🇺","Russie"],["Sakhalin","Asia/Sakhalin","🇷🇺","Russie"],["Samara","Europe/Samara","🇷🇺","Russie"],["Saratov","Europe/Saratov","🇷🇺","Russie"],["Srednekolymsk","Asia/Srednekolymsk","🇷🇺","Russie"],["Tomsk","Asia/Tomsk","🇷🇺","Russie"],["Ulyanovsk","Europe/Ulyanovsk","🇷🇺","Russie"],["Ust-Nera","Asia/Ust-Nera","🇷🇺","Russie"],["Vladivostok","Asia/Vladivostok","🇷🇺","Russie"],["Volgograd","Europe/Volgograd","🇷🇺","Russie"],["Yakutsk","Asia/Yakutsk","🇷🇺","Russie"],["Yekaterinburg","Asia/Yekaterinburg","🇷🇺","Russie"],["Kigali","Africa/Kigali","🇷🇼","Rwanda"],["El Aaiun","Africa/El_Aaiun","🇪🇭","Sahara occidental"],["St Barthelemy","America/St_Barthelemy","🇧🇱","Saint-Barthélemy"],["St Kitts","America/St_Kitts","🇰🇳","Saint-Christophe-et-Niévès"],["San Marino","Europe/San_Marino","🇸🇲","Saint-Marin"],["Marigot","America/Marigot","🇲🇫","Saint-Martin"],["Lower Princes","America/Lower_Princes","🇸🇽","Saint-Martin (partie néerlandaise)"],["Miquelon","America/Miquelon","🇵🇲","Saint-Pierre-et-Miquelon"],["St Vincent","America/St_Vincent","🇻🇨","Saint-Vincent-et-les Grenadines"],["St Helena","Atlantic/St_Helena","🇸🇭","Sainte-Hélène"],["St Lucia","America/St_Lucia","🇱🇨","Sainte-Lucie"],["El Salvador","America/El_Salvador","🇸🇻","Salvador"],["Apia","Pacific/Apia","🇼🇸","Samoa"],["Pago Pago","Pacific/Pago_Pago","🇦🇸","Samoa américaines"],["Sao Tome","Africa/Sao_Tome","🇸🇹","Sao Tomé-et-Principe"],["Dakar","Africa/Dakar","🇸🇳","Sénégal"],["Belgrade","Europe/Belgrade","🇷🇸","Serbie"],["Mahe","Indian/Mahe","🇸🇨","Seychelles"],["Freetown","Africa/Freetown","🇸🇱","Sierra Leone"],["Singapour","Asia/Singapore","🇸🇬","Singapour"],["Bratislava","Europe/Bratislava","🇸🇰","Slovaquie"],["Ljubljana","Europe/Ljubljana","🇸🇮","Slovénie"],["Mogadishu","Africa/Mogadishu","🇸🇴","Somalie"],["Khartoum","Africa/Khartoum","🇸🇩","Soudan"],["Juba","Africa/Juba","🇸🇸","Soudan du Sud"],["Colombo","Asia/Colombo","🇱🇰","Sri Lanka"],["Stockholm","Europe/Stockholm","🇸🇪","Suède"],["Zurich","Europe/Zurich","🇨🇭","Suisse"],["Paramaribo","America/Paramaribo","🇸🇷","Suriname"],["Longyearbyen","Arctic/Longyearbyen","🇸🇯","Svalbard et Jan Mayen"],["Damas","Asia/Damascus","🇸🇾","Syrie"],["Dushanbe","Asia/Dushanbe","🇹🇯","Tadjikistan"],["Taipei","Asia/Taipei","🇹🇼","Taïwan"],["Dar es Salaam","Africa/Dar_es_Salaam","🇹🇿","Tanzanie"],["Ndjamena","Africa/Ndjamena","🇹🇩","Tchad"],["Prague","Europe/Prague","🇨🇿","Tchéquie"],["Kerguelen","Indian/Kerguelen","🇹🇫","Terres australes françaises"],["Chagos","Indian/Chagos","🇮🇴","Territoire britannique de l’océan Indien"],["Gaza","Asia/Gaza","🇵🇸","Territoires palestiniens"],["Hebron","Asia/Hebron","🇵🇸","Territoires palestiniens"],["Bangkok","Asia/Bangkok","🇹🇭","Thaïlande"],["Dili","Asia/Dili","🇹🇱","Timor oriental"],["Lome","Africa/Lome","🇹🇬","Togo"],["Fakaofo","Pacific/Fakaofo","🇹🇰","Tokelau"],["Tongatapu","Pacific/Tongatapu","🇹🇴","Tonga"],["Port of Spain","America/Port_of_Spain","🇹🇹","Trinité-et-Tobago"],["Tunis","Africa/Tunis","🇹🇳","Tunisie"],["Ashgabat","Asia/Ashgabat","🇹🇲","Turkménistan"],["Istanbul","Europe/Istanbul","🇹🇷","Turquie"],["Funafuti","Pacific/Funafuti","🇹🇻","Tuvalu"],["Kiev","Europe/Kyiv","🇺🇦","Ukraine"],["Simferopol","Europe/Simferopol","🇺🇦","Ukraine"],["Montevideo","America/Montevideo","🇺🇾","Uruguay"],["Efate","Pacific/Efate","🇻🇺","Vanuatu"],["Caracas","America/Caracas","🇻🇪","Venezuela"],["Hô Chi Minh-Ville","Asia/Ho_Chi_Minh","🇻🇳","Viêt Nam"],["Wallis","Pacific/Wallis","🇼🇫","Wallis-et-Futuna"],["Aden","Asia/Aden","🇾🇪","Yémen"],["Lusaka","Africa/Lusaka","🇿🇲","Zambie"],["Harare","Africa/Harare","🇿🇼","Zimbabwe"]].filter(([,zone])=>{
 if(nxKnownZones.has(zone))return true;
 try{new Intl.DateTimeFormat('fr',{timeZone:zone});return true}catch{return false}
});
})();
let nxWorldInterval=null;
function nxClockStop(){if(nxWorldInterval)clearInterval(nxWorldInterval);nxWorldInterval=null}
function nxWorldClock(){nxClockStop();nxDisplay(`<div class="card stack"><h2>🌐 Horloges internationales</h2><p class="nexo-muted">Fais glisser la poignée ⠿ à gauche pour déplacer une ville.</p><label>Ajouter une ville</label><div class="two"><select class="field" id="nxWorldPick">${nxWorldCities.map(x=>`<option value="${x[1]}">${x[2]} ${x[3]} · ${x[0]}</option>`).join('')}</select><button class="nx-accent-action btn primary" onclick="nxWorldAdd()">Ajouter</button></div><label>Ville de référence</label><select class="field" id="nxWorldRef" onchange="nxWorldSetRef()">${nxWorldCities.map(x=>`<option value="${x[1]}">${x[3]} · ${x[0]}</option>`).join('')}</select><div id="nxWorldList"></div></div>`);$('#nxWorldPick').value='Europe/Paris';$('#nxWorldRef').value=get('nxWorldRef','Europe/Paris');nxWorldDrag($('#nxWorldList'));nxWorldTick();nxWorldInterval=setInterval(nxWorldTick,1000)}
function nxWorldOrder(){
 const saved=get('nxWorldCities',['Europe/Paris','Asia/Bangkok','Asia/Tokyo','America/New_York']);
 return [...new Set(Array.isArray(saved)?saved:['Europe/Paris'])].filter(t=>nxWorldCities.some(c=>c[1]===t))
}
function nxWorldAdd(){
 const tz=$('#nxWorldPick').value,a=nxWorldOrder();
 if(a.includes(tz))return toast('Ville déjà affichée');
 put('nxWorldCities',[...a,tz]);nxWorldTick()
}
function nxWorldRemove(tz){put('nxWorldCities',nxWorldOrder().filter(t=>t!==tz));nxWorldTick()}
function nxWorldReorder(tz,index){
 const a=nxWorldOrder(),i=a.indexOf(tz);
 if(i<0||index<0||index>=a.length||i===index)return;
 a.splice(i,1);a.splice(index,0,tz);put('nxWorldCities',a);nxWorldTick()
}
function nxWorldDrag(list){
 nxBindRowDrag(list,(row,index)=>nxWorldReorder(row.dataset.zone,index))
}
function nxBindRowDrag(list,reorder){
 let drag=null,frame;
 function move(){
  if(!drag)return;
  if(!list.isConnected){finish(false);return}
  const {row,y,offset}=drag;
  const speed=Math.abs(y-drag.initial)<5?0:y<125?-9:y>innerHeight-115?9:0;
  if(speed)window.scrollBy(0,speed);
  row.style.transform='';
  const r=row.getBoundingClientRect(),top=y-offset;
  row.style.transform='translateY('+(top-r.top)+'px)';
  let index=0;
  for(const other of list.children){
   if(other===row)continue;
   other.style.translate="";const box=other.getBoundingClientRect();
   if(box.top<r.top ? top>box.top+box.height/2 : top+r.height>box.top+box.height/2)index++
  }
  drag.index=index;
  [...list.children].forEach((item,i)=>{
   if(item===row)return;
   const shift=i>drag.start&&i<=index?-1:i<drag.start&&i>=index?1:0;
   item.style.translate='0 '+(shift*(r.height+10))+'px'
  });
  frame=requestAnimationFrame(move)
 }
 function finish(commit){
  if(!drag)return;
  const {row,index,id}=drag;drag=null;cancelAnimationFrame(frame);
  if(list.hasPointerCapture(id))list.releasePointerCapture(id);
  for(const item of list.children){item.style.translate='';item.style.transform='';item.classList.remove('moving')}
  if(commit&&list.isConnected&&[...list.children].includes(row))reorder(row,index)
 }
 list.onpointerdown=e=>{
  const handle=e.target.closest('.world-grip');
  if(!handle||drag||e.button!==0||!e.isPrimary)return;
  const row=handle.parentElement,start=[...list.children].indexOf(row);
  list.setPointerCapture(e.pointerId);
  drag={id:e.pointerId,row,start,index:start,initial:e.clientY,y:e.clientY,offset:e.clientY-row.getBoundingClientRect().top};
  row.classList.add('moving');frame=requestAnimationFrame(move)
 };
 list.onpointermove=e=>{if(drag?.id===e.pointerId)drag.y=e.clientY};
 list.onpointerup=e=>{if(drag?.id===e.pointerId){drag.y=e.clientY;cancelAnimationFrame(frame);move();finish(true)}};
 list.onpointercancel=list.onlostpointercapture=e=>{if(drag?.id===e.pointerId)finish(false)};
 list.onkeydown=e=>{
  if(!e.target.matches('.world-grip')||!['ArrowUp','ArrowDown'].includes(e.key))return;
  e.preventDefault();const row=e.target.parentElement,i=[...list.children].indexOf(row)+(e.key==='ArrowUp'?-1:1);
  reorder(row,i);list.children[i]?.querySelector('.world-grip').focus()
 }
}
function nxWorldSetRef(){put('nxWorldRef',$('#nxWorldRef').value);nxWorldTick()}
function nxWorldOffset(tz,now){const p=new Intl.DateTimeFormat('en-GB',{timeZone:tz,timeZoneName:'longOffset'}).formatToParts(now).find(p=>p.type==='timeZoneName')?.value||'GMT+00:00';const m=p.match(/GMT([+-])(\d\d?):?(\d\d)?/);return m?(m[1]==='-'?-1:1)*(+m[2]*60+(+(m[3]||0))):0}
function nxWorldTick(){
 const el=$('#nxWorldList');if(!el)return;
 const now=new Date(),refOff=nxWorldOffset($('#nxWorldRef').value||'Europe/Paris',now),a=nxWorldOrder();
 if(el.dataset.order!==a.join('|')){
  el.dataset.order=a.join('|');
  el.innerHTML=a.map(tz=>{
   const [name,,flag]=nxWorldCities.find(c=>c[1]===tz);
   return `<div class="world-row" data-zone="${tz}"><button class="world-grip" aria-label="Déplacer ${esc(name)}" aria-keyshortcuts="ArrowUp ArrowDown"><span aria-hidden="true">⠿</span></button><strong class="world-name">${flag} ${esc(name)}</strong><button class="world-remove" aria-label="Supprimer ${esc(name)}" onclick="nxWorldRemove('${tz}')">×</button><small></small><time></time></div>`
  }).join('')||'<p class="nexo-muted">Ajoute une ville pour commencer.</p>'
 }
 a.forEach((tz,i)=>{
  const row=el.children[i],diff=(nxWorldOffset(tz,now)-refOff)/60;
  row.querySelector('small').textContent=now.toLocaleDateString('fr-FR',{timeZone:tz,weekday:'short',day:'numeric',month:'short'})+' · '+(diff>=0?'+':'')+fmt(diff)+' h';
  row.querySelector('time').textContent=now.toLocaleTimeString('fr-FR',{timeZone:tz,hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'})
 })
}


/* NEXO — Mon temps : données locales, saisie libre des pauses en minutes */
const NX_LIFE_KEY='nexo_lifetime_v1';
let nxLifeDate=new Date().toLocaleDateString('en-CA');
function nxLifeData(){try{return JSON.parse(localStorage.getItem(NX_LIFE_KEY))||{}}catch(e){return {}}}
function nxLifeSaveData(d){try{localStorage.setItem(NX_LIFE_KEY,JSON.stringify(d))}catch(e){toast('Enregistrement impossible : stockage plein ou indisponible')}}
function nxLifeEsc(x){return String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function nxLifeMins(t){if(!/^\d{2}:\d{2}$/.test(t||''))return null;let [h,m]=t.split(':').map(Number);return h<24&&m<60?h*60+m:null}
function nxLifeRecord(d){let r=d||{};let start=nxLifeMins(r.start),end=nxLifeMins(r.end);let pause=Number(r.pause||0),sleep=Number(r.sleep||0),commute=Number(r.commute||0),chores=Number(r.chores||0);let work=0;if(r.type==='work'&&start!==null&&end!==null){let span=(end-start+1440)%1440;work=Math.max(0,span-pause)}let total=work+sleep*60+commute+chores;return {work,sleep:sleep*60,commute,chores,personal:Math.max(0,1440-total),over:total>1440}}
function nxLifeRender(){let data=nxLifeData(),r=data[nxLifeDate]||{type:'work',start:'09:00',end:'18:00',pause:'',sleep:'',commute:'',chores:''};let yr=Number(nxLifeDate.slice(0,4));let today=new Date();let grid='',totals={work:0,sleep:0,commute:0,chores:0,personal:0},count=0;
let monday=new Date(yr,0,1);monday.setDate(monday.getDate()-((monday.getDay()+6)%7));
for(let w=0;w<53;w++){let cells='';for(let day=0;day<7;day++){let date=new Date(monday);date.setDate(monday.getDate()+w*7+day);let iso=`${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`;let inYear=date.getFullYear()===yr;let entry=data[iso];let typ=entry?.type||'unset';let color=typ==='vacation'?'#9b83e8':typ==='rest'?'#36b7a5':typ==='work'?'#e89455':'#465165';if(inYear){count++;if(entry){let m=nxLifeRecord(entry);for(let k in totals)totals[k]+=m[k]}}cells+=`<button type="button" title="${iso}${entry?' · '+typ:''}" onclick="nxLifeSelect('${iso}')" style="min-width:0;aspect-ratio:1;border:1px solid ${iso===nxLifeDate?'white':'transparent'};border-radius:3px;background:${inYear?color:'transparent'};padding:0;opacity:${inYear?1:.2}"></button>`}grid+=`<div style="display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:2px">${cells}</div>`}
let m=nxLifeRecord(r),fmt=n=>`${Math.floor(n/60)} h ${String(Math.round(n%60)).padStart(2,'0')}`;
content(`<div class="card"><h2>⌛ Mon temps</h2><p>Chaque journée est indépendante. Renseigne tes heures réelles ; les pauses sont saisies en minutes uniquement.</p><label>Date <input id="nxLifeDate" type="date" value="${nxLifeDate}" onchange="nxLifeSelect(this.value)"></label><label>Type de journée <select id="nxLifeType" onchange="nxLifeToggle()"><option value="work" ${r.type==='work'?'selected':''}>Travail</option><option value="rest" ${r.type==='rest'?'selected':''}>Repos</option><option value="vacation" ${r.type==='vacation'?'selected':''}>Vacances</option></select></label><div id="nxLifeWork" style="display:${r.type==='work'?'block':'none'}"><div style="display:grid;grid-template-columns:1fr 1fr;gap:10px"><label>Début <input class="life-time-field" id="nxLifeStart" type="time" value="${nxLifeEsc(r.start||'09:00')}"></label><label>Fin <input class="life-time-field" id="nxLifeEnd" type="time" value="${nxLifeEsc(r.end||'18:00')}"></label></div><label>Pause totale (minutes) <input id="nxLifePause" type="number" min="0" max="1439" step="1" value="${r.pause??''}"></label></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:10px"><label>Sommeil (heures) <input id="nxLifeSleep" type="number" min="0" max="24" step="0.25" value="${r.sleep??''}"></label><label>Trajets (minutes) <input id="nxLifeCommute" type="number" min="0" max="1440" step="1" value="${r.commute??''}"></label></div><label>Sport (minutes) <input id="nxLifeChores" type="number" min="0" max="1440" step="1" value="${r.chores??''}"></label><button onclick="nxLifeStore()" style="width:100%;margin-top:12px">Enregistrer cette journée</button><p style="font-size:.85em">Le temps personnel est calculé sur les 24 heures restantes. Les pauses ne sont pas comptées comme du travail.</p></div><div class="card"><h3>Journée sélectionnée</h3><p>Travail : <b>${fmt(m.work)}</b> · Sommeil : ${fmt(m.sleep)} · Temps personnel : ${fmt(m.personal)}</p>${m.over?'<p style="color:#e66">Attention : le total dépasse 24 heures. Corrige cette journée.</p>':''}<div style="display:grid;grid-template-columns:repeat(24,minmax(0,1fr));gap:2px">${Array.from({length:24},(_,i)=>{let minutes=i*60;let k=minutes<m.sleep?'#9b83e8':minutes<m.sleep+m.work?'#e89455':minutes<m.sleep+m.work+m.commute+m.chores?'#8a94a4':'#36b7a5';return `<span title="Heure ${i+1}" style="height:22px;background:${k};border-radius:2px"></span>`}).join('')}</div></div><div class="card"><h3>Année ${yr} · 52 semaines + jours supplémentaires</h3><p style="font-size:.85em">Chaque case représente un jour. Orange : travail · Vert : repos · Violet : vacances · Gris : non renseigné.</p><div style="display:grid;grid-template-columns:repeat(53,minmax(0,1fr));gap:2px;overflow-x:auto">${grid}</div><p>Journées renseignées : <b>${Object.keys(data).filter(k=>k.startsWith(yr+'-')).length}</b> / ${count}</p><h3>Bilan des journées renseignées</h3>${[['Travail','work'],['Sommeil','sleep'],['Trajets','commute'],['Sport','chores'],['Temps personnel','personal']].map(([name,k])=>`<p>${name} : <b>${fmt(totals[k])}</b> · ${(totals[k]/Math.max(1,Object.keys(data).filter(x=>x.startsWith(yr+'-')).length*1440)*100).toFixed(1)} %</p>`).join('')}<p style="font-size:.85em">Le bilan ne projette pas les journées non renseignées. Les vacances sont un type de journée et leur temps est réparti entre sommeil, sport et temps personnel.</p></div>`)}
function nxLifeSelect(iso){if(!/^\d{4}-\d{2}-\d{2}$/.test(iso))return;nxLifeDate=iso;nxLifeRender()}
function nxLifeToggle(){let el=document.getElementById('nxLifeWork');if(el)el.style.display=document.getElementById('nxLifeType').value==='work'?'block':'none'}
function nxLifeStore(){let get=id=>document.getElementById(id).value,type=get('nxLifeType'),start=get('nxLifeStart'),end=get('nxLifeEnd'),pause=Number(get('nxLifePause')),sleep=Number(get('nxLifeSleep')),commute=Number(get('nxLifeCommute')),chores=Number(get('nxLifeChores'));
if(![pause,sleep,commute,chores].every(Number.isFinite)||pause<0||!Number.isInteger(pause)||sleep<0||sleep>24||commute<0||chores<0||!Number.isInteger(commute)||!Number.isInteger(chores)){toast('Vérifie les durées saisies');return}
if(type==='work'){let a=nxLifeMins(start),b=nxLifeMins(end);if(a===null||b===null||a===b||pause> (b-a+1440)%1440){toast('Horaires ou pause invalides');return}}
let r={type,start,end,pause,sleep,commute,chores},m=nxLifeRecord(r);if(m.over){toast('Le total dépasse 24 h');return}let data=nxLifeData();data[nxLifeDate]=r;nxLifeSaveData(data);nxLifeRender();toast('Journée enregistrée')}



async function nxFetchRates(from,signal){
  const res=await fetch('https://api.frankfurter.dev/v1/latest?base='+encodeURIComponent(from),{cache:'no-store',signal});
  if(!res.ok)throw Error();
  const data=await res.json();

  if(data.base!==from||!data.rates)throw Error();
  return data
}
function nxSaveRates(from,data){
  const rates=nxFxGetCache(),stamp=new Date().toISOString();
  for(const c of nxFxCodes){
   const rate=Number(data.rates[c]);
   if(c!==from&&Number.isFinite(rate)&&rate>0){
    rates[from+'_'+c]={rate,date:data.date,fetchedAt:stamp};
    rates[c+'_'+from]={rate:1/rate,date:data.date,fetchedAt:stamp}
   }
  }
  put('nexoFxRates',rates);
}
function nxHomeTile([id,title,icon]){
 const fx=id==='fx';
 return `<article class="gen2-widget live-tile" id="live-${id}">
 <button type="button" class="live-open" onclick="openTool('${id}')" aria-label="Ouvrir ${esc(title)}">
 <span class="live-title"><span class="live-icon" aria-hidden="true">${nxModuleIcon(id,icon)}</span><span class="gen2-widget-label">${fx?'Devises':'Horloges'}</span></span>
 <strong class="live-result">—</strong><span class="live-sub"></span><span class="live-arrow">↗</span></button>
 <button type="button" class="live-switch" aria-label="${fx?'Choisir les devises':'Choisir le pays et la ville'}" aria-haspopup="dialog" onclick="nxPickHome('${id}')"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 8h17l-4-4M21 16H4l4 4"/></svg></button></article>`
}
function nxHomePair(){
 const p=get('homePair',null)||nxFxGetState();
 const from=nxFxCodes.includes(p.from)?p.from:'EUR';
 return {from,to:nxFxCodes.includes(p.to)&&p.to!==from?p.to:from==='THB'?'EUR':'THB'}
}
function nxHomeCity(){
 const zone=get('homeZone',nxWorldOrder()[0]);
 return nxWorldCities.find(c=>c[1]===zone)||nxWorldCities.find(c=>c[1]==='Europe/Paris')
}
function nxHomeClock(city){
 const [name,zone,flag,country]=nxHomeCity();
 const format=new Intl.DateTimeFormat('fr-FR',{timeZone:zone,hour:'2-digit',minute:'2-digit',second:'2-digit'});
 city.querySelector('.live-sub').textContent=flag+' '+country;
 city.querySelector('.live-open').setAttribute('aria-label','Ouvrir les horloges internationales, '+name);
 const tick=()=>{city.querySelector('strong').textContent=format.format(new Date())};
 nxClockStop();tick();
 nxWorldInterval=setInterval(()=>{if(city.isConnected)tick();else nxClockStop()},1000)
}
function nxHomeInit(resume=false){
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',nxOverviewRefresh,{once:true});
 else nxOverviewRefresh();
 const fx=$('#live-fx'),city=$('#live-worldclock');
 if(fx&&(resume||!fx.dataset.ready)){fx.dataset.ready='1';nxHomeQuote()}
 if(city&&(resume||!city.dataset.ready)){city.dataset.ready='1';nxHomeClock(city)}
}
function nxResumeOverview(){
 if(!document.hidden&&current==='home'&&$('.gen2-shell'))nxHomeInit(true)
}
document.addEventListener('visibilitychange',nxResumeOverview);
window.addEventListener('pageshow',e=>{if(e.persisted)nxResumeOverview()});
function nxSearchKey(s){return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/œ/g,'oe').replace(/[^a-z0-9]+/g,'')}
function nxHomeChoices(fx){
 if(!fx)return nxWorldCities.map(([name,value,flag,country])=>({value,label:flag+' '+country+' · '+name,search:nxSearchKey(country+name+value)}));
 const money=new Intl.DisplayNames('fr',{type:'currency'});
 return nxFxCodes.map(value=>{
  const country=nxFxCountries[value],name=money.of(value);
  return {value,label:country+' ('+value+') · '+name,search:nxSearchKey(country+value+name)}
 })
}
function nxPickHome(id){
 const tile=$('#live-'+id),fx=id==='fx',options=nxHomeChoices(fx);
 const pair=nxHomePair(),draft=fx?[pair.from,pair.to]:[nxHomeCity()[1]];
 let field=0;
 const box=document.createElement('dialog');
 box.className='nx-picker';box.setAttribute('aria-labelledby','nx-picker-title');
 const hint=fx?'Pays, devise ou code':'Pays ou ville';
 box.innerHTML=`<div class="pick-head"><h2 id="nx-picker-title">${fx?'Choisir les devises':'Choisir une horloge'}</h2><button aria-label="Fermer" class="pick-close">×</button></div>
 ${fx?'<div class="pick-pair"><button>Départ<strong></strong></button><button aria-label="Inverser les devises">⇄</button><button>Arrivée<strong></strong></button></div>':''}
 <input type="search" placeholder="${hint}" aria-label="Rechercher par ${hint.toLowerCase()}" autocomplete="off">
 <div class="pick-list"></div><button class="pick-apply nx-accent-action">Valider</button>`;
 document.body.append(box);
 const list=box.querySelector('.pick-list'),input=box.querySelector('input'),tabs=box.querySelectorAll('.pick-pair button');
 function render(){
  if(fx)for(const i of [0,1]){
   tabs[2*i].querySelector('strong').textContent=draft[i];
   tabs[2*i].setAttribute('aria-pressed',String(i===field))
  }
  const q=nxSearchKey(input.value);
  list.innerHTML=options.filter(o=>o.search.includes(q)).map(o=>`<button data-code="${o.value}" aria-pressed="${o.value===draft[field]}">${esc(o.label)}</button>`).join('')||'<p>Aucun résultat</p>';
  list.scrollTop=0
 }
 function switchField(i){field=i;input.value='';render()}
 if(fx){
  tabs[0].onclick=()=>switchField(0);tabs[2].onclick=()=>switchField(1);
  tabs[1].onclick=()=>{draft.reverse();switchField(field)}
 }
 input.oninput=render;
 list.onclick=e=>{
  const code=e.target.closest('button')?.dataset.code;if(!code)return;
  if(fx&&draft[1-field]===code)draft[1-field]=draft[field];
  draft[field]=code;
  input.blur();
  if(fx&&field===0)switchField(1);
  else{for(const b of list.children)b.setAttribute('aria-pressed',String(b.dataset.code===code))}
 };
 box.querySelector('.pick-close').onclick=()=>box.close();
 box.querySelector('.pick-apply').onclick=()=>{
  if(fx){put('homePair',{from:draft[0],to:draft[1]});nxHomeQuote()}
  else{put('homeZone',draft[0]);nxHomeClock(tile)}
  box.close()
 };
 box.onclose=()=>box.remove();
 render();box.showModal()
}
async function nxHomeQuote(){
 const tile=$('#live-fx');if(!tile)return;
 const {from,to}=nxHomePair(),token=tile.request=Symbol();
 // Les codes proposés commencent par le code pays, sauf l’euro associé à la France.
 const region=to==='EUR'?'FR':to.slice(0,2);
 const flag=Array.from(region,c=>String.fromCodePoint(127397+c.charCodeAt(0))).join('');
 tile.querySelector('.live-sub').textContent=flag+' '+nxFxCountries[to];
 const output=tile.querySelector('strong'),source=from==='EUR'?'€':from;
 const draw=(entry,status='')=>{
  output.textContent=entry?'1 '+source+' = '+Number(entry.rate).toLocaleString('fr-FR',{maximumFractionDigits:entry.rate<0.1?6:2})+' '+to:status;
  output.classList.toggle('compact',output.textContent.length>15);
  output.dataset.note=entry?status:from+' → '+to;
 };
 const saved=nxFxGetCachedEntry(from,to);
 if(from===to)return draw({rate:1});
 const fresh=saved&&Date.now()-Date.parse(saved.fetchedAt)<3600000;
 draw(saved,fresh&&navigator.onLine?'':saved?'En cache':navigator.onLine?'Actualisation…':'Hors ligne');
 if(fresh||!navigator.onLine)return;

 const ctrl=new AbortController(),timeout=setTimeout(()=>ctrl.abort(),9000);
 try{
  const data=await nxFetchRates(from,ctrl.signal);
  if(!tile.isConnected||token!==tile.request)return;
  if(!Number.isFinite(Number(data.rates[to]))||!(data.rates[to]>0))throw Error();
  nxSaveRates(from,data);
  draw({rate:data.rates[to]})
 }catch{
  if(token===tile.request)draw(saved,saved?'En cache':'Taux indisponible')
 }finally{clearTimeout(timeout)}
}
window.addEventListener('online',()=>{if($('#live-fx'))nxHomeQuote()});

// Initialiser les horloges et les autres modules avant le premier rendu.
if('serviceWorker' in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));renderBottomNav();gen2Home();window.scrollTo(0,0);

// Effet saisonnier indépendant du mode clair, sombre ou automatique.
const nxSnowLevels=[
 {name:'Discret',density:.45,speed:.78,opacity:.75},
 {name:'Moyen',density:1,speed:1,opacity:1},
 {name:'Intense',density:1.8,speed:1.3,opacity:1.12}
];
function nxSnowLevel(){
 const value=get('nxSnowLevel',1);
 return [0,1,2].includes(value)?value:1;
}
const nxSeasons=['Aucune','Hiver','Fête','Automne','Printemps'];
function nxSeason(){
 const n=get('nxAmbiance',get('nxWinter',false)?1:0);
 return [1,2,3,4].includes(n)?n:0;
}
function nxAmbianceStatus(){
 const n=nxSeason();
 return nxSeasons[n]+(n?' · '+nxSnowLevels[nxSnowLevel()].name:'');
}
function nxAmbianceMenu(){
 const active=nxSeason(),level=nxSnowLevel();
 const choice=(key,value,label,selected)=>`<button type="button" data-pref="${key}" value="${value}" aria-pressed="${selected}" onclick="nxChangeAmbiance(this)">${label}</button>`;
 return `<details class="gen243-fold nx-ambiance">
 <summary>Ambiances<span aria-live="polite">${nxAmbianceStatus()}</span></summary>
 <fieldset><legend>Ambiance</legend><div>
 ${['Aucune','❄︎ Hiver','🎆 Fête','🍂 Automne','🦋 Printemps'].map((name,i)=>choice('nxAmbiance',i,name,i===active)).join('')}
 </div></fieldset>
 <fieldset class="nx-intensity" ${active?'':'disabled'}><legend>Intensité</legend><div>
 ${nxSnowLevels.map((v,i)=>choice('nxSnowLevel',i,v.name,i===level)).join('')}
 </div></fieldset></details>`;
}
function nxChangeAmbiance(button){
 const menu=button.closest('details'),key=button.dataset.pref;
 const value=Number(button.value);
 if(!put(key,value))return toast('Impossible d’enregistrer ce réglage');
 for(const item of button.parentElement.children)item.setAttribute('aria-pressed',String(item===button));
 menu.querySelector('.nx-intensity').disabled=!nxSeason();
 menu.querySelector('summary span').textContent=nxAmbianceStatus();
 nxRenderWinter();
}
let nxStopShow=null;
function nxRenderWinter(){
 const existing=document.getElementById('nx-winter'),season=nxSeason();
 const level=nxSnowLevel(),preset=nxSnowLevels[level];
 if(existing?.dataset.level===String(level)&&existing.dataset.season===String(season))return;
 nxStopShow?.();nxStopShow=null;
 existing?.remove();
 if(!season)return;
 const layer=document.createElement('div');
 layer.id='nx-winter';layer.dataset.level=String(level);layer.dataset.season=String(season);
 layer.setAttribute('aria-hidden','true');
 document.body.appendChild(layer);
 if(season===2){nxStopShow=nxFireworks(layer,level);return}
 if(season===3){nxLeaves(layer,preset);return}
 if(season===4){nxStopShow=nxSpring(layer,level);return}
 const count=Math.min(100,Math.round(Math.max(28,innerWidth/12)*preset.density));
 const branches=Array.from({length:6},(_,i)=>`<path transform="rotate(${i*60} 12 12)" d="M12 12V2M8.8 5L12 8L15.2 5"/>`).join('');
 const snowflake=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${branches}</svg>`;
 for(let i=0;i<count;i++){
  const flake=document.createElement('i'),depth=Math.random();
  const duration=(22-11*depth)/preset.speed;
  flake.style.cssText=`left:${100*(i+Math.random())/count}%;width:${i%3===0?2+depth*3:8+depth*10}px;opacity:${(.27+.42*depth)*preset.opacity};--drift:${(i%2?1:-1)*(10+Math.random()*22)}px;animation-duration:${duration}s;animation-delay:${-duration*((i*.618034+Math.random()*.06)%1)}s`;
  if(i%3)flake.innerHTML=snowflake;
  layer.appendChild(flake);
 }
}
function nxLeaves(layer,preset){
 const colors=['#dd5026','#e5911b','#b74725','#d6a11e','#c63434','#f07821'];
 const shapes=['M16 28Q-1 20 9 2Q30 11 16 28Z','M16 27L6 28L8 24L1 17L6 16L5 10L12 14L10 6L14 8L17 1L20 9L24 6L21 15L29 10L27 17L31 18L23 24L25 28Z','M16 27C5 23 0 10 24 2Q31 22 16 27Z'];
 const count=Math.min(56,Math.round(Math.max(16,innerWidth/20)*preset.density));
 for(let i=0;i<count;i++){
  const leaf=document.createElement('i'),d=Math.random(),t=(19-9*d)/preset.speed;
  leaf.className='nx-leaf';
  leaf.style.cssText=`left:${(i+.5)*100/count}%;width:${14+15*d}px;color:${colors[Math.floor(Math.random()*colors.length)]};opacity:${(.39+.32*d)*preset.opacity};--drift:${(i%2?1:-1)*(18+35*Math.random())}px;animation-duration:${t}s;animation-delay:${-t*((i*.618+.07*Math.random())%1)}s`;
  leaf.innerHTML=`<svg viewBox="0 0 32 34"><path fill="currentColor" d="${shapes[i%3]}"/><path d="M16 32Q16 18 ${[11,17,22][i%3]} 7M16 23L9 17M16 21L23 15" fill="none" stroke="#712f18" stroke-opacity=".6" stroke-width="1.5" stroke-linecap="round"/></svg>`;
  layer.appendChild(leaf);
 }
}
function nxFireworks(layer,level){
 const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');
 layer.appendChild(canvas);
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 const interval=[3400,2000,1100][level],count=[22,34,48][level];
 let w,h,frame,last=-100,elapsed=0,next=0,bursts=[];
 function size(){
  w=layer.clientWidth;h=layer.clientHeight;
  const scale=Math.min(devicePixelRatio||1,2);
  canvas.width=w*scale;canvas.height=h*scale;ctx.setTransform(scale,0,0,scale,0,0);
  bursts=[];next=elapsed;
 }
 function launch(){
  const hue=Math.random()*360;
  bursts.push({x:w*(.16+.68*Math.random()),y:h*(.14+.56*Math.random()),start:elapsed,
   radius:Math.min(w*.27,h*.17,170)*(.72+Math.random()*.35),hue,
   sparks:Array.from({length:count},(_,i)=>({a:2*Math.PI*(i+Math.random()*.5)/count,v:.48+.55*Math.random(),life:1.05+Math.random()*.65}))});
 }
 function draw(now){
  if(!layer.isConnected)return;
  frame=requestAnimationFrame(draw);
  if(now-last<32)return;
  elapsed+=Math.min(50,now-last);last=now;
  if(elapsed>=next){launch();next=elapsed+interval*(.9+.2*Math.random())}
  const light=document.documentElement.dataset.theme==='light';
  ctx.clearRect(0,0,w,h);ctx.lineCap='round';
  bursts=bursts.filter(b=>elapsed-b.start<2500);
  for(const b of bursts){
   const t=(elapsed-b.start)/1000-.76;
   ctx.strokeStyle=`hsl(${b.hue},95%,${light?43:70}%)`;
   if(t<0){
    const y=b.y+(h-b.y)*(t/.76)**2;
    ctx.globalAlpha=.72;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(b.x,y);ctx.lineTo(b.x,y+14);ctx.stroke();continue;
   }
   for(const p of b.sparks){
    if(t>=p.life)continue;
    const point=u=>{
     const r=b.radius*p.v*(1-Math.exp(-2.7*u));
     return [b.x+r*Math.cos(p.a),b.y+r*Math.sin(p.a)+36*u*u];
    };
    const [x,y]=point(t);
    ctx.globalAlpha=Math.min(.85,t*8)*(1-(t/p.life)**2);
    ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(...point(Math.max(0,t-.11)));ctx.lineTo(x,y);ctx.stroke();
    ctx.fillStyle=light?'#d4810b':'#ffeba0';ctx.beginPath();ctx.arc(x,y,1.35,0,Math.PI*2);ctx.fill();
   }
  }
 }
 function restart(){
  cancelAnimationFrame(frame);size();
  if(document.hidden)return;
  if(motion.matches){
   launch();next=elapsed+interval;bursts[0].start-=1240;draw(last+40);cancelAnimationFrame(frame);
  }else frame=requestAnimationFrame(draw);
 }
 window.addEventListener('resize',restart);
 document.addEventListener('visibilitychange',restart);
 motion.addEventListener('change',restart);
 restart();
 return ()=>{cancelAnimationFrame(frame);window.removeEventListener('resize',restart);document.removeEventListener('visibilitychange',restart);motion.removeEventListener('change',restart)};
}

function nxSpring(layer,level){
 const colors=[['#54ebff','#1478d2'],['#ffce57','#ee5713'],['#fff9a4','#efad12'],['#bdeeff','#498add'],['#f5cbff','#9951d8']];
 const total=[2,4,7][level],tau=2*Math.PI;
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 const butterflies=Array.from({length:total},(_,i)=>{
  const el=document.createElement('div'),id='nx-wing-'+i;
  el.className='nx-butterfly';
  const [a,b]=colors[i%colors.length];
  const wing=side=>`<svg class="nx-wing" viewBox="0 0 32 52" aria-hidden="true">
   <defs><radialGradient id="${id}-${side}" cx="25%" cy="55%" r="70%"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient></defs>
   <g fill="url(#${id}-${side})" stroke="#262137" stroke-linejoin="round">
    <path stroke-width="2.6" d="M1 27Q16 18 24 30C30 42 17 51 9 46Q3 45 1 32Z"/>
    <path stroke-width="3" d="M1 28C3 20 17 3 28 3C32 9 29 23 25 27Q19 33 1 30Z"/>
    <path fill="none" stroke-width=".85" opacity=".8" d="M1 29Q15 23 28 5M1 29L29 16M2 29L26 25M2 30L23 38M2 30L15 46M2 30L8 44"/>
   </g>
   <path d="M27 7v.1M28 12v.1M27 19v.1M25 25v.1M23 37v.1M19 42v.1M13 44v.1" stroke="#fff9dd" stroke-width="2.2" stroke-linecap="round"/>
  </svg>`;
  el.innerHTML=wing('l')+wing('r')+`<svg class="nx-butterfly-body" viewBox="0 0 64 52"><path d="M32 21Q30 11 25 9M32 21Q34 11 39 9" fill="none" stroke="#221d2a" stroke-width="1.2"/><ellipse cx="32" cy="30" rx="2.1" ry="12" fill="#221d2a"/><circle cx="32" cy="19" r="2.4" fill="#221d2a"/></svg>`;
  layer.appendChild(el);
  const size=i===0?47:26+Math.random()*14;
  el.style.width=size+'px';
  return {el,l:el.children[0],r:el.children[1],phase:Math.random()*tau,rate:2.4+Math.random()*1.7,
   dir:i%2?-1:1,period:13+Math.random()*8,progress:(.22+i*.618)%1,band:(i+.6)/(total+.2)};
 });
 let frame,last=0,time=0;
 function render(){
  const w=layer.clientWidth,h=layer.clientHeight;
  butterflies.forEach(({el,l,r,phase,rate,dir,period,progress,band},i)=>{
   const u=(progress+time/period)%1,theta=tau*u+phase;
   const x=motion.matches?w*(i%2?.88:.12):-55+(w+110)*(dir===1?u:1-u);
   const y=h*(.09+.79*band)+(motion.matches?0:Math.min(62,h*.075)*Math.sin(theta*2)+11*Math.sin(theta*5));
   const bank=motion.matches?-.4:Math.atan2(Math.min(62,h*.075)*2*Math.cos(theta*2)+55*Math.cos(theta*5),(w+110)/tau);
   const glide=Math.max(0,Math.min(1,(Math.sin(time*1.6+phase)+.65)*2.8));
   const fold=motion.matches?24:12+glide*(30+29*Math.sin(time*tau*rate+phase));
   el.style.transform=`translate3d(${x}px,${y}px,0) translate(-50%,-50%) rotate(${dir*(Math.PI/2+bank)}rad) rotateX(18deg) rotateY(${12*Math.sin(theta)}deg)`;
   l.style.transform=`scaleX(-1) rotateY(-${fold}deg)`;
   r.style.transform=`rotateY(-${fold}deg)`;
  });
 }
 function fly(now){
  if(!layer.isConnected)return;
  if(now-last>=1000/32){time+=Math.min(60,now-last)/1000;last=now;render()}
  frame=requestAnimationFrame(fly);
 }
 function start(){
  cancelAnimationFrame(frame);
  if(document.hidden)return;
  render();
  if(!motion.matches)frame=requestAnimationFrame(fly);
 }
 motion.addEventListener('change',start);
 document.addEventListener('visibilitychange',start);
 window.addEventListener('resize',start);
 start();
 return ()=>{
  cancelAnimationFrame(frame);
  motion.removeEventListener('change',start);
  document.removeEventListener('visibilitychange',start);
  window.removeEventListener('resize',start);
 };
}
nxRenderWinter();
