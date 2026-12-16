{
/* =========================================================
   1. CONTENU (modifie ici tes textes)
   ========================================================= */
const SKILLS = [
  { cat:"Virtualisation & systèmes", items:[
    {ic:"📦", name:"VirtualBox", lvl:3, lvlTxt:"PRATIQUÉ EN TP", desc:"Création de machines virtuelles sous VirtualBox : Kali Linux, Ubuntu et Windows 11."},
    {ic:"🐧", name:"Linux", lvl:2, lvlTxt:"DÉCOUVERTE", desc:"Configuration réseau (ip, nmcli), partitions, LVM, RAID et gestion des processus."},
    {ic:"🪟", name:"Windows Server", lvl:2, lvlTxt:"DÉCOUVERTE", desc:"Active Directory, DNS, DHCP et intégration d'un poste au domaine."}
  ]},
  { cat:"Réseaux", items:[
    {ic:"🔌", name:"Packet Tracer", lvl:3, lvlTxt:"PRATIQUÉ EN TP", desc:"Conception et simulation de réseaux d'entreprise avec Cisco Packet Tracer : câblage, switchs, routeurs."},
    {ic:"🌐", name:"Adressage & routage", lvl:2, lvlTxt:"NOTIONS", desc:"Adressage IPv4 et sous-réseaux, VLAN, routage IP, DHCP, ARP et Wi-Fi (WPA2)."},
    {ic:"🛰️", name:"VyOS", lvl:1, lvlTxt:"DÉCOUVERTE", desc:"Découverte du routeur virtuel VyOS."}
  ]},
  { cat:"Sécurité informatique", items:[
    {ic:"🎣", name:"Cybermenaces", lvl:2, lvlTxt:"SENSIBILISATION", desc:"Phishing, ransomwares, attaques DDoS, et analyse de vulnérabilités réseau à travers des études de cas."},
    {ic:"🦈", name:"Wireshark", lvl:2, lvlTxt:"DÉCOUVERTE", desc:"Observation du trafic réseau avec Wireshark."},
    {ic:"🔐", name:"Accès & RGPD", lvl:2, lvlTxt:"BASES", desc:"Bases du chiffrement et de la sécurisation des accès (SSH, mots de passe), notions de protection des données personnelles (RGPD)."}
  ]},
  { cat:"Programmation", items:[
    {ic:"💻", name:"C#", lvl:3, lvlTxt:"BASES", desc:"Algorithmique, boucles, gestion des exceptions (try/catch) et scripts console interactifs."},
    {ic:"🐍", name:"Python", lvl:3, lvlTxt:"BASES SOLIDES", desc:"Écriture de scripts simples et algorithmique."}
  ]}
];

const STEPS = [
  {short:"2022", date:"2022 · Tarare", ic:"🍽️", title:"Stagiaire", org:"Royal Food Restaurant",
   points:["Stage d'observation","Mise en rayon et livraison"]},
  {short:"2023-24", date:"2023 – 2024 · Tarare", ic:"🤝", title:"Chargé du service clientèle et marketing", org:"Mini-entreprise Bloem",
   points:["Production et vente d'un parfum d'intérieur en équipe de 30 élèves","Partenariat ayant financé un voyage professionnel en Suède"]},
  {short:"2025", date:"2024 – 2025", ic:"📜", title:"Baccalauréat STMG – Gestion et Finance", org:"Lycée René Cassin, Tarare",
   points:["Obtention du baccalauréat Sciences et Technologies du Management et de la Gestion"]},
  {short:"2026", date:"03/2026 – 06/2026 · Tarare", ic:"🏭", title:"Agent polyvalent", org:"Gerflor",
   points:["Utilisation d'un logiciel de suivi de production sur PC (saisie et suivi des rouleaux)","Conduite de ponts roulants dans le respect des consignes de sécurité"]},
  {short:"Aujourd'hui", date:"2026 – 2028", ic:"🎓", title:"BTS SIO – Option SISR · 1re année", org:"CNED (à distance)",
   points:["Administration des systèmes et réseaux","Virtualisation, réseaux d'entreprise, cybersécurité","Support aux utilisateurs"]},
  {short:"2027", date:"Mi-février – août 2027", ic:"❓", future:true, title:"Stage de 1re année", org:"Entreprise à trouver… la vôtre ?",
   points:["Stage de 4 à 5 semaines en administration des systèmes et réseaux","Vous accueillez des stagiaires ? Contactez-moi !"]}
];
const CURRENT_STEP = 4;

const PROJECTS = [
  {art:"vm", type:"Projet TP · Systèmes", status:"Réalisé", title:"Machines virtuelles",
   desc:"Mise en place de machines virtuelles sous VirtualBox (Kali Linux, Ubuntu, Windows 11) pour les TP systèmes et réseaux.",
   tech:["VirtualBox","Kali Linux","Ubuntu","Windows 11"]},
  {art:"net", type:"Projet TP · Réseaux", status:"Réalisé", title:"Réseau d'entreprise",
   desc:"Simulation sur Cisco Packet Tracer d'un réseau d'entreprise : switchs, routeurs, adressage IP et DHCP.",
   tech:["Packet Tracer","IPv4","DHCP","Routage"]},
  {art:"cs", type:"Projet TP · Programmation", status:"Réalisé", title:"Scripts console en C#",
   desc:"Développement de scripts console avec saisies utilisateur, compteurs et gestion des erreurs via des blocs try/catch.",
   tech:["C#","Algorithmique","try/catch"], link:"https://github.com/Rachid-Louakirim", linkLbl:"VOIR SUR GITHUB ↗"},
  {art:"sec", type:"Projet TP · Cybersécurité", status:"Réalisé", title:"Analyse de vulnérabilités",
   desc:"Études de cas sur l'identification des menaces (phishing, ransomwares, DDoS) et observation du trafic réseau avec Wireshark.",
   tech:["Cybersécurité","Wireshark","Réseau"]},
  {art:"stage", type:"Projet professionnel", status:"2027 · À venir", title:"Projet de stage",
   desc:"Projet professionnel à définir et à réaliser pendant mon stage de première année (mi-février – août 2027).",
   tech:["Systèmes","Réseaux"]},
  /* --- Projets prévus cette année (pas encore réalisés) : titres à ajouter plus tard --- */
  ...Array.from({length:7}, ()=>({art:"todo", todo:true, type:"Prévu · 2026-2027", status:"À réaliser",
   title:"Projet à venir", cap:"???",
   desc:"Projet prévu au programme de l'année scolaire 2026-2027, pas encore réalisé. Les détails seront ajoutés dès qu'il sera terminé.",
   tech:[]}))
];

const LANGS = [
  {n:"Anglais", lvl:4, t:"B2"},
  {n:"Espagnol", lvl:3, t:"B1"},
  {n:"Arabe", lvl:1, t:"Débutant"},
  {n:"Russe", lvl:1, t:"Notions"}
];

/* =========================================================
   2. OUTILS
   ========================================================= */
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const store = {
  get(k, d){ try{ const v = localStorage.getItem('rl_'+k); return v===null ? d : JSON.parse(v); }catch(e){ return d; } },
  set(k, v){ try{ localStorage.setItem('rl_'+k, JSON.stringify(v)); }catch(e){} }
};

function ransom(el){
  const txt = el.dataset.ransom || el.textContent;
  let seed = [...txt].reduce((a,c)=>(a*31 + c.charCodeAt(0)) >>> 0, 7);
  const rnd = () => (seed = (seed*1664525 + 1013904223) >>> 0) / 4294967296;
  el.setAttribute('aria-label', txt);
  el.textContent = '';
  let last = -1, word = null;
  [...txt].forEach(ch => {
    const s = document.createElement('span');
    s.setAttribute('aria-hidden','true');
    if (ch === ' '){ s.className='sp'; el.appendChild(s); word = null; return; }
    if (!word){ word = document.createElement('span'); word.className='rw'; word.setAttribute('aria-hidden','true'); el.appendChild(word); }
    let v; do { v = Math.floor(rnd()*5); } while (v === last);
    last = v;
    s.className = 'rl v'+v;
    s.style.setProperty('--r', (rnd()*14-7).toFixed(1)+'deg');
    s.style.setProperty('--y', (rnd()*8-4).toFixed(1)+'px');
    s.style.setProperty('--s', (0.85+rnd()*0.35).toFixed(2)+'em');
    s.textContent = ch;
    word.appendChild(s);
  });
}
$$('[data-ransom]').forEach(ransom);


(function(){
  const d = new Date();
  const days = ['DIM','LUN','MAR','MER','JEU','VEN','SAM'];
  $('#hud-date').textContent = String(d.getDate()).padStart(2,'0')+'/'+String(d.getMonth()+1).padStart(2,'0');
  $('#hud-day').textContent = days[d.getDay()];
})();

/* =========================================================
   3. MOTEUR AUDIO (bruitages + musique, tout est synthétisé)
   ========================================================= */
let ctx = null, master, sfxBus, noiseBuf;
let sfxVol = store.get('sfx', 60), musVol = store.get('vol', 40);

function audio(){
  if (ctx){ if (ctx.state === 'suspended') ctx.resume(); return ctx; }
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  try{ ctx = new AC(); }catch(e){ return null; }
  master = ctx.createGain(); master.connect(ctx.destination);
  sfxBus = ctx.createGain(); sfxBus.gain.value = sfxVol/100; sfxBus.connect(master);
  noiseBuf = ctx.createBuffer(1, ctx.sampleRate*2, ctx.sampleRate);
  const nd = noiseBuf.getChannelData(0); for (let i=0;i<nd.length;i++) nd[i]=Math.random()*2-1;
  return ctx;
}

/* ---- briques de son ---- */
function tone(out, t, f0, f1, dur, type, vol, attack=.004){
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.type = type; o.frequency.setValueAtTime(f0, t);
  if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(f1, t+dur);
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(vol, t+attack);
  g.gain.exponentialRampToValueAtTime(.0001, t+dur);
  o.connect(g); g.connect(out); o.start(t); o.stop(t+dur+.05);
}
function noise(out, t, dur, ftype, f0, f1, vol, q=1, attack=.002){
  const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
  s.buffer = noiseBuf; f.type = ftype; f.Q.value = q;
  f.frequency.setValueAtTime(f0, t);
  if (f1 !== f0) f.frequency.exponentialRampToValueAtTime(f1, t+dur);
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(vol, t+attack);
  g.gain.exponentialRampToValueAtTime(.0001, t+dur);
  s.connect(f); f.connect(g); g.connect(out);
  s.start(t, Math.random()*1.5); s.stop(t+dur+.05);
}

/* ---- bruitages façon menu de jeu ---- */
const SFX = {
  move(){ // curseur : petit "tic" cristallin
    const t = ctx.currentTime;
    noise(sfxBus, t, .03, 'highpass', 5000, 5000, .25);
    tone(sfxBus, t, 2350, 2350, .07, 'triangle', .14);
    tone(sfxBus, t+.025, 3520, 3520, .06, 'sine', .07);
  },
  confirm(){ // validation : "tching" métallique + montée
    const t = ctx.currentTime;
    tone(sfxBus, t, 520, 1560, .09, 'square', .07);
    noise(sfxBus, t, .12, 'bandpass', 2000, 9000, .3, 2);
    [2093, 2637, 3136, 4186].forEach((f,i)=> tone(sfxBus, t+.06+i*.012, f, f*.995, .5, 'sine', .07));
    tone(sfxBus, t+.06, 1046, 1046, .35, 'triangle', .08);
  },
  back(){ // retour : descente
    const t = ctx.currentTime;
    tone(sfxBus, t, 1200, 380, .16, 'triangle', .16);
    noise(sfxBus, t, .05, 'highpass', 3000, 3000, .15);
  },
  whoosh(){ // transition entre les pages
    const t = ctx.currentTime + .05;
    noise(sfxBus, t, .45, 'bandpass', 300, 5000, .35, 1.4, .18);
    tone(sfxBus, t+.2, 90, 45, .3, 'sine', .25);
  },
  tick(){ // survol / clic de tuile
    const t = ctx.currentTime;
    noise(sfxBus, t, .025, 'highpass', 6000, 6000, .2);
    tone(sfxBus, t, 1800, 1800, .04, 'square', .03);
  },
  tv(){ // changement de chaîne
    const t = ctx.currentTime;
    noise(sfxBus, t, .32, 'bandpass', 2500, 2500, .35, .7);
    tone(sfxBus, t, 15000, 15000, .3, 'sine', .015);
    tone(sfxBus, t+.28, 60, 60, .08, 'square', .06);
  },
  train(){ // arrivée du train
    const t = ctx.currentTime;
    noise(sfxBus, t, .85, 'lowpass', 300, 120, .5, 1, .1);
    noise(sfxBus, t+.6, .35, 'highpass', 4000, 9000, .12, 1, .05);
  },
  chime(){ // ding-dong des portes
    const t = ctx.currentTime;
    tone(sfxBus, t, 659.3, 659.3, .7, 'sine', .14, .01);
    tone(sfxBus, t+.38, 523.3, 523.3, 1, 'sine', .14, .01);
  },
  send(){ const t = ctx.currentTime; [784,988,1175,1568].forEach((f,i)=>tone(sfxBus, t+i*.07, f, f, .3, 'triangle', .1)); }
};
// Son de touche : fichier clic.mp3 (à côté d'index.html). S'il manque, on garde le son synthétisé.
const CLICK_FILE = 'clic.mp3';
let clickOk = true;
const clickBase = new Audio(CLICK_FILE);
clickBase.preload = 'auto';
clickBase.addEventListener('error', ()=>{ clickOk = false; });
function playClick(){
  const a = clickBase.cloneNode();
  a.volume = Math.min(1, sfxVol/100);
  a.play().catch(()=>{});
}
function sfx(name){
  if (!sfxVol) return;
  if (clickOk && (name==='move' || name==='tick' || name==='confirm')){ playClick(); if (name!=='confirm') return; }
  if (!ctx) return;
  audio();
  try{ if (!(clickOk && name==='confirm')) SFX[name](); }catch(e){}
}

/* ---- musique : fichiers mp3 dans le même dossier qu'index.html ---- */
const TRACKS = [
  { name:"Beneath the Mask", sub:"instrumental", file:"musique.mp3" },
  { name:"Calm", sub:"ambiance calme", file:"calm.mp3" },
  { name:"Color Your Night", sub:"soirée", file:"color-your-night.mp3" }
];
let trackIdx = Math.min(store.get('track3', 0), TRACKS.length-1);
let playing = false, wantMusic = false, player = null;

function loadTrack(){
  if (player){ player.pause(); }
  const tr = TRACKS[trackIdx];
  player = new Audio(tr.file);
  player.loop = true;
  player.volume = musVol/100;
  player.addEventListener('error', ()=>{
    tr.broken = true;
    const b = $$('#r-list button')[TRACKS.indexOf(tr)];
    if (b) b.querySelector('small').textContent = 'fichier ' + tr.file + ' introuvable';
    const other = TRACKS.findIndex(t => !t.broken);
    if (other >= 0){ trackIdx = other; loadTrack(); if (wantMusic) musicPlay(); else updateRadio(); }
    else { playing = false; updateRadio(); }
  });
}
function musicPlay(){
  if (!player) loadTrack();
  wantMusic = true; playing = true; store.set('music', true);
  player.volume = musVol/100;
  player.play().catch(()=>{ if (!TRACKS[trackIdx].broken){ playing = false; updateRadio(); } });
  updateRadio();
}
function musicPause(){
  wantMusic = false; playing = false; store.set('music', false);
  if (player) player.pause();
  updateRadio();
}
function setTrack(i){
  const prev = trackIdx;
  trackIdx = (i + TRACKS.length) % TRACKS.length;
  if (TRACKS[trackIdx].broken) trackIdx = prev;
  store.set('track3', trackIdx);
  sfx('tick');
  loadTrack();
  if (wantMusic) musicPlay(); else updateRadio();
}

/* ---- interface de la radio ---- */
function updateRadio(){
  const tr = TRACKS[trackIdx];
  $('#radio').classList.toggle('playing', playing);
  $('#r-pp').textContent = playing ? '❚❚' : '▶';
  $('#r-play').setAttribute('aria-label', playing ? 'Mettre la musique en pause' : 'Lancer la musique');
  $('#r-title').textContent = playing ? tr.name : 'Musique en pause · ' + tr.name;
  $$('#r-list button').forEach((b,k)=> b.classList.toggle('on', k===trackIdx));
}
$('#r-list').innerHTML = TRACKS.map((t,i)=>`<li><button data-t="${i}"><span>${t.name}</span><small>${t.sub}</small></button></li>`).join('');
$$('#r-list button').forEach(b=> b.addEventListener('click', ()=>{ setTrack(+b.dataset.t); if(!playing) musicPlay(); }));
$('#r-play').addEventListener('click', ()=>{ playing ? musicPause() : musicPlay(); });
$('#r-prev').addEventListener('click', ()=> setTrack(trackIdx-1));
$('#r-next').addEventListener('click', ()=> setTrack(trackIdx+1));
$('#r-more').addEventListener('click', e=>{
  const p = $('#r-panel'), open = p.hidden;
  p.hidden = !open; e.currentTarget.setAttribute('aria-expanded', open);
  e.currentTarget.textContent = open ? 'RÉGLAGES ▼' : 'RÉGLAGES ▲';
  sfx(open ? 'move' : 'back');
});
$('#r-vol').value = musVol; $('#r-sfx').value = sfxVol;
$('#r-vol').addEventListener('input', e=>{
  musVol = +e.target.value; store.set('vol', musVol);
  if (player) player.volume = musVol/100;
});
$('#r-sfx').addEventListener('input', e=>{
  sfxVol = +e.target.value; store.set('sfx', sfxVol);
  if (ctx) sfxBus.gain.setTargetAtTime(sfxVol/100, ctx.currentTime, .03);
});
$('#r-sfx').addEventListener('change', ()=> sfx('move'));
document.addEventListener('click', e=>{
  const r = $('#radio');
  if (!$('#r-panel').hidden && !r.contains(e.target)){ $('#r-panel').hidden = true; $('#r-more').setAttribute('aria-expanded','false'); $('#r-more').textContent='RÉGLAGES ▲'; }
});
updateRadio();

// Le navigateur n'autorise le son qu'après une action : on prépare l'audio au premier geste
['pointerdown','keydown'].forEach(ev=> document.addEventListener(ev, ()=>audio(), {once:true}));

/* =========================================================
   4. NAVIGATION
   ========================================================= */
let current = 'splash', busy = false;
const SCREENS = ['menu','profil','competences','parcours','projets','contact'];

function show(id){
  $$('.screen').forEach(s=>s.classList.toggle('active', s.id===id));
  document.body.dataset.screen = id;
  current = id;
  document.getElementById(id).scrollTop = 0;
  window.scrollTo(0,0);
  if (id==='parcours') arriveTrain();
  if (id==='menu') setTimeout(()=>focusMenu(menuIdx), 50);
}
function go(id, push=true){
  if (busy || id===current || !document.getElementById(id)) return;
  busy = true;
  if (clickOk) sfx('confirm');
  else { sfx(id==='menu' && current!=='splash' ? 'back' : 'confirm'); sfx('whoosh'); }
  const w = $('.wipe');
  w.classList.remove('run'); void w.offsetWidth; w.classList.add('run');
  setTimeout(()=>{
    show(id);
    if (push){ try{ history.pushState({id}, '', '#'+id); }catch(e){} }
  }, 380);
  setTimeout(()=>{ busy=false; w.classList.remove('run'); }, 850);
}
document.addEventListener('click', e=>{
  const t = e.target.closest('[data-go]');
  if (t){ e.preventDefault(); go(t.dataset.go); }
});
window.addEventListener('popstate', ()=>{
  const id = location.hash.slice(1);
  go(SCREENS.includes(id) ? id : 'menu', false);
});

function leaveSplash(){
  if (current !== 'splash') return;
  audio();
  if (store.get('music', true)) musicPlay();
  go('menu');
}
$('#splash').addEventListener('click', leaveSplash);

/* ---- menu ---- */
const menuItems = $$('#menu-list .mi');
let menuIdx = 0;
function focusMenu(i, sound){
  const n = (i + menuItems.length) % menuItems.length;
  if (sound && n !== menuIdx) sfx('move');
  menuIdx = n;
  menuItems.forEach((m,k)=>m.classList.toggle('sel', k===menuIdx));
  $('#menu-desc').textContent = menuItems[menuIdx].dataset.desc;
}
menuItems.forEach((m,i)=>{
  m.addEventListener('mouseenter', ()=> focusMenu(i,true));
  m.addEventListener('focus', ()=> focusMenu(i,true));
  if (!m.dataset.go) m.addEventListener('click', ()=> sfx('confirm'));
});
focusMenu(0);

/* ---- clavier ---- */
document.addEventListener('keydown', e=>{
  const tag = (e.target.tagName||'').toLowerCase();
  if (tag==='input' || tag==='textarea' || tag==='select') return;
  if (current==='splash'){ e.preventDefault(); leaveSplash(); return; }
  if (e.key==='Escape' || e.key==='Backspace'){ if(current!=='menu'){ e.preventDefault(); go('menu'); } return; }
  if (current==='menu'){
    if (e.key==='ArrowDown'){ e.preventDefault(); focusMenu(menuIdx+1,true); menuItems[menuIdx].focus({preventScroll:true}); }
    if (e.key==='ArrowUp'){ e.preventDefault(); focusMenu(menuIdx-1,true); menuItems[menuIdx].focus({preventScroll:true}); }
    if (e.key==='Enter' && !e.target.closest('a,button')){ menuItems[menuIdx].click(); }
  }
  if (current==='parcours'){ if (e.key==='ArrowRight') setStep(stepI+1); if (e.key==='ArrowLeft') setStep(stepI-1); }
  if (current==='projets'){ if (e.key==='ArrowRight') setProj(proj+1); if (e.key==='ArrowLeft') setProj(proj-1); }
});

/* =========================================================
   5. PROFIL — langues
   ========================================================= */
$('#langs').innerHTML = LANGS.map(l=>`
  <div class="lang"><span>${l.n}</span><span class="bar">${[1,2,3,4,5,6].map(n=>`<i class="${n<=l.lvl?'on':''}"></i>`).join('')}</span><small>${l.t}</small></div>`).join('');

/* =========================================================
   6. COMPÉTENCES
   ========================================================= */
$('#skill-rows').innerHTML = SKILLS.map((c,ci)=>`
  <div class="skill-row enter" style="--i:${ci+1}">
    <h3>${c.cat}</h3>
    <div class="skill-tiles">${c.items.map((it,ii)=>`<button class="tile" data-c="${ci}" data-k="${ii}"><span class="ic">${it.ic}</span>${it.name}</button>`).join('')}</div>
  </div>`).join('');
/* ---- graphique radar : valeurs en % (modifie-les ici) ---- */
const RADAR = [60, 55, 45, 50]; // Virtualisation, Réseaux, Sécurité, Programmation
function drawRadar(){
  const R = 230, C = 260, n = RADAR.length;
  const names = ['VIRTUALISATION','RÉSEAUX','SÉCURITÉ','PROGRAMMATION'];
  const pt = (k, r) => { const a = -Math.PI/2 + k*2*Math.PI/n; return [C + r*Math.cos(a), C + r*Math.sin(a)]; };
  const poly = f => [...Array(n)].map((_,k)=>pt(k, R*f).join(',')).join(' ');
  const vals = RADAR.map(v => v/100);
  let s = [.25,.5,.75,1].map(f=>`<polygon points="${poly(f)}" fill="none" stroke="#555" stroke-width="2"/>`).join('');
  s += [...Array(n)].map((_,k)=>{ const [x,y]=pt(k,R); return `<line x1="${C}" y1="${C}" x2="${x}" y2="${y}" stroke="#555" stroke-width="2"/>`; }).join('');
  s += `<polygon class="shape" points="${vals.map((v,k)=>pt(k,R*v).join(',')).join(' ')}" fill="rgba(230,0,18,.6)" stroke="#f4f1ec" stroke-width="5" stroke-linejoin="round"/>`;
  s += vals.map((v,k)=>{ const [x,y]=pt(k,R*v); return `<circle cx="${x}" cy="${y}" r="7" fill="#f4f1ec" stroke="#0b0b0b" stroke-width="3"/>`; }).join('');
  s += names.map((t,k)=>{ const [x,y]=pt(k,R+48); return `<text class="ax" x="${x}" y="${y+8}" text-anchor="middle">${t}</text>`; }).join('');
  $('#radar').innerHTML = s;
}
function selectSkill(ci, ii, silent){
  const c = SKILLS[ci], it = c.items[ii];
  drawRadar();
  $$('.tile').forEach(t=>t.classList.toggle('sel', +t.dataset.c===ci && +t.dataset.k===ii));
  if (!silent) sfx('confirm');
  $('#skill-detail').innerHTML = `
    <div class="banner"><span class="mini-tag w">${c.cat}</span><span class="big">${it.ic}</span></div>
    <div class="body anim-pop">
      <h4>${it.name}</h4>
      <p>${it.desc}</p>
      <div class="lvl">${[1,2,3,4,5].map(n=>`<i class="${n<=it.lvl?'on':''}"></i>`).join('')}<span style="margin-left:8px">${it.lvlTxt}</span></div>
    </div>`;
}
$$('.tile').forEach(t=>{
  t.addEventListener('click', ()=> selectSkill(+t.dataset.c, +t.dataset.k));
  t.addEventListener('mouseenter', ()=> sfx('tick'));
});
selectSkill(0,0,true);

/* =========================================================
   7. PARCOURS
   ========================================================= */
let stepI = CURRENT_STEP;
$('#stations').innerHTML = STEPS.map((s,i)=>`
  <button class="station${s.future?' future':''}" data-s="${i}" aria-label="${s.date} : ${s.title}">
    <span class="dot"></span><span class="st-lbl">${s.short}</span><span class="st-sub">${s.org}</span>
  </button>`).join('');
$$('.station').forEach(b=> b.addEventListener('click', ()=> setStep(+b.dataset.s)));
function renderStep(){
  const s = STEPS[stepI];
  $$('.station').forEach((b,i)=>{ b.classList.toggle('sel', i===stepI); b.classList.toggle('done', i<=stepI); });
  $('#stations').style.setProperty('--prog', (stepI/(STEPS.length-1)*100)+'%');
  $('#led').textContent = (s.future ? 'TERMINUS · ' : 'STATION · ') + s.title.toUpperCase() + ' · ' + s.org.toUpperCase();
  $('#in-ic').textContent = s.ic;
  $('#in-yr').textContent = s.short;
  $('#in-yr').classList.toggle('long', s.short.length > 7);
  const c = $('#step-card');
  c.innerHTML = `<span class="mini-tag">${s.date}</span><h3>${s.title}</h3><h4>${s.org}</h4>
    <ul>${s.points.map(p=>`<li>${p}</li>`).join('')}</ul>
    ${s.future ? '<a class="btn red" href="#contact" data-go="contact" style="margin-top:14px">ME CONTACTER ►</a>' : ''}`;
  c.classList.remove('anim-pop'); void c.offsetWidth; c.classList.add('anim-pop');
  $('#prev-st').disabled = stepI===0;
  $('#next-st').disabled = stepI===STEPS.length-1;
}
function arriveTrain(){
  const t = $('#train'), d = $('#doors');
  d.classList.remove('open');
  t.classList.remove('arrive'); void t.offsetWidth;
  t.classList.add('arrive','moving');
  sfx('train');
  setTimeout(()=>{ t.classList.remove('moving'); d.classList.add('open'); sfx('chime'); }, 900);
}
function setStep(i){
  if (i<0 || i>=STEPS.length || i===stepI) return;
  stepI = i; sfx('move');
  arriveTrain();
  setTimeout(renderStep, 250);
}
$('#prev-st').addEventListener('click', ()=>setStep(stepI-1));
$('#next-st').addEventListener('click', ()=>setStep(stepI+1));
renderStep();

/* =========================================================
   8. PROJETS — écrans dessinés en SVG
   ========================================================= */
function art(kind){
  const M = 'font-family="Courier New,monospace"';
  const head = `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="300" fill="#0b0b0b"/>`;
  if (kind==='todo'){
    return head + `<g opacity=".18">${Array.from({length:24},(_,i)=>`<line x1="${i*30-150}" y1="0" x2="${i*30+150}" y2="300" stroke="#fff" stroke-width="6"/>`).join('')}</g>
      <rect x="110" y="40" width="180" height="200" fill="#0b0b0b" stroke="#f4f1ec" stroke-width="4" stroke-dasharray="14 10"/>
      <rect x="165" y="28" width="70" height="26" fill="#f4f1ec"/>
      ${[0,1,2].map(i=>`<rect x="135" y="${92+i*44}" width="22" height="22" fill="none" stroke="#f4f1ec" stroke-width="3"/><rect x="170" y="${98+i*44}" width="${[90,70,80][i]}" height="10" fill="#555"/>`).join('')}
      <g transform="rotate(-12 200 150)"><rect x="70" y="128" width="260" height="50" fill="#e60012" stroke="#000" stroke-width="4"/>
      <text x="200" y="164" fill="#fff" font-size="30" text-anchor="middle" font-family="Anton,Impact,sans-serif" letter-spacing="2">À RÉALISER</text></g>
      <text x="200" y="278" fill="#f4f1ec" font-size="15" text-anchor="middle" font-weight="900" ${M}>PRÉVU · ANNÉE 2026-2027</text></svg>`;
  }
  if (kind==='vm'){
    const vms = [['Kali Linux','#2f6fd6'],['Ubuntu','#e95420'],['Windows 11','#1f8fff']];
    return head + `<rect x="0" y="0" width="400" height="34" fill="#e60012"/><text x="14" y="23" fill="#fff" font-size="16" font-weight="900" ${M}>VirtualBox — Gestionnaire</text>`
      + vms.map(([n,c],i)=>`<g transform="translate(16,${50+i*78})">
          <rect width="368" height="66" fill="${i===0?'#f4f1ec':'#1c1c1c'}" stroke="#f4f1ec" stroke-width="2"/>
          <rect x="10" y="10" width="46" height="46" fill="${c}"/><text x="33" y="42" fill="#fff" font-size="22" text-anchor="middle" font-weight="900" ${M}>${n[0]}</text>
          <text x="70" y="30" fill="${i===0?'#0b0b0b':'#f4f1ec'}" font-size="18" font-weight="900" ${M}>${n}</text>
          <circle cx="76" cy="48" r="5" fill="#2ecc40"/><text x="88" y="53" fill="${i===0?'#333':'#aaa'}" font-size="13" ${M}>En fonctionnement</text></g>`).join('') + `</svg>`;
  }
  if (kind==='net'){
    const pcs = [[40,240],[120,240],[280,240],[360,240]];
    return head + `<text x="14" y="24" fill="#e60012" font-size="14" font-weight="900" ${M}>CISCO PACKET TRACER</text>
      <line x1="200" y1="70" x2="110" y2="160" stroke="#f4f1ec" stroke-width="3"/><line x1="200" y1="70" x2="290" y2="160" stroke="#f4f1ec" stroke-width="3"/>
      ${pcs.map(([x,y],i)=>`<line x1="${i<2?110:290}" y1="170" x2="${x}" y2="${y-18}" stroke="#666" stroke-width="2" stroke-dasharray="${i%2?'5 4':''}"/>`).join('')}
      <circle cx="200" cy="62" r="26" fill="#e60012" stroke="#fff" stroke-width="3"/><text x="200" y="68" fill="#fff" font-size="15" text-anchor="middle" font-weight="900" ${M}>R1</text>
      ${[110,290].map((x,i)=>`<rect x="${x-34}" y="150" width="68" height="28" fill="#f4f1ec"/><text x="${x}" y="169" fill="#0b0b0b" font-size="13" text-anchor="middle" font-weight="900" ${M}>SW${i+1}</text>`).join('')}
      ${pcs.map(([x,y],i)=>`<rect x="${x-20}" y="${y-18}" width="40" height="28" fill="#1c1c1c" stroke="#f4f1ec" stroke-width="2"/><text x="${x}" y="${y+28}" fill="#aaa" font-size="10" text-anchor="middle" ${M}>192.168.${i<2?10:20}.${i%2+11}</text>`).join('')}
      <text x="250" y="48" fill="#2ecc40" font-size="11" ${M}>DHCP ✓</text>
      <text x="14" y="120" fill="#666" font-size="11" ${M}>VLAN 10</text><text x="340" y="120" fill="#666" font-size="11" ${M}>VLAN 20</text></svg>`;
  }
  if (kind==='cs'){
    const L = [['#c586c0','try'],['#f4f1ec','{'],['#9cdcfe','  Console.Write("Entrez un nombre : ");'],['#9cdcfe','  int n = int.Parse(Console.ReadLine());'],['#9cdcfe','  compteur++;'],['#f4f1ec','}'],['#c586c0','catch (FormatException)'],['#f4f1ec','{'],['#ce9178','  Console.WriteLine("Saisie invalide !");'],['#f4f1ec','}']];
    return head + `<rect width="400" height="30" fill="#1c1c1c"/><circle cx="16" cy="15" r="5" fill="#e60012"/><circle cx="32" cy="15" r="5" fill="#f4f1ec"/><text x="52" y="20" fill="#aaa" font-size="12" ${M}>Program.cs</text>`
      + L.map(([c,t],i)=>`<text x="14" y="${54+i*19}" fill="${c}" font-size="12.5" ${M} xml:space="preserve">${t.replace(/</g,'&lt;')}</text>`).join('')
      + `<rect x="0" y="252" width="400" height="48" fill="#120002"/><text x="14" y="272" fill="#2ecc40" font-size="12" ${M}>&gt; Entrez un nombre : abc</text><text x="14" y="290" fill="#e60012" font-size="12" ${M}>&gt; Saisie invalide !</text></svg>`;
  }
  if (kind==='sec'){
    const rows = [['TCP','192.168.1.12','443','#f4f1ec'],['DNS','192.168.1.1','53','#f4f1ec'],['HTTP','faux-banque.xyz','80','#e60012'],['TCP','10.0.0.5','445','#f4f1ec'],['SYN','?.?.?.?','×800','#e60012'],['ICMP','192.168.1.20','—','#f4f1ec']];
    return head + `<rect width="400" height="30" fill="#e60012"/><text x="14" y="21" fill="#fff" font-size="14" font-weight="900" ${M}>CAPTURE RÉSEAU — ANALYSE</text>`
      + rows.map(([p,a,po,c],i)=>`<g transform="translate(0,${40+i*30})"><rect x="10" width="380" height="24" fill="${c==='#e60012'?'#3a0006':'#161616'}"/>
          <text x="20" y="17" fill="${c}" font-size="12" font-weight="900" ${M}>${p}</text><text x="80" y="17" fill="${c}" font-size="12" ${M}>${a}</text><text x="300" y="17" fill="${c}" font-size="12" ${M}>${po}</text>
          ${c==='#e60012'?`<text x="372" y="17" fill="#e60012" font-size="13" font-weight="900" ${M}>!</text>`:''}</g>`).join('')
      + `<text x="14" y="245" fill="#e60012" font-size="13" font-weight="900" ${M}>⚠ 2 alertes : phishing, DDoS</text><text x="14" y="270" fill="#aaa" font-size="11" ${M}>études de cas · ransomwares · phishing</text></svg>`;
  }
  return head + `<g opacity=".25">${Array.from({length:30},(_,i)=>`<rect x="0" y="${i*10}" width="400" height="4" fill="#fff" opacity="${(i*37%10)/10}"/>`).join('')}</g>
    <text x="200" y="165" fill="#f4f1ec" font-size="120" text-anchor="middle" font-family="Anton,Impact,sans-serif">?</text>
    <rect x="120" y="200" width="160" height="34" fill="#e60012" transform="rotate(-4 200 217)"/><text x="200" y="224" fill="#fff" font-size="18" text-anchor="middle" font-weight="900" transform="rotate(-4 200 217)" ${M}>BIENTÔT</text></svg>`;
}

let proj = 0, off = 0;
const perPage = ()=> window.innerWidth < 600 ? 2 : window.innerWidth < 900 ? 3 : 4;
function drawStrip(){
  const n = perPage();
  off = Math.max(0, Math.min(off, Math.floor((PROJECTS.length-1)/n)*n));
  const vis = PROJECTS.slice(off, off + n);
  $('#strip').innerHTML = vis.map((p,k)=>{ const i = off + k; return `
    <button class="pnl${i===proj?' on':''}${p.todo?' todo':''}" data-p="${i}" aria-pressed="${i===proj}" aria-label="Projet ${i+1} : ${p.title}">
      <span class="num">${String(i+1).padStart(2,'0')}</span>
      <div class="sv">${art(p.art).replace('<svg ','<svg preserveAspectRatio="xMidYMid slice" ')}</div>
      <div class="cap"><small>${p.type.toUpperCase()}</small><b>${p.cap || p.title}</b></div>
    </button>`; }).join('');
  $$('.pnl').forEach(b=> b.addEventListener('click', ()=> setProj(+b.dataset.p)));
  $('#c-prev').hidden = off === 0;
  $('#c-next').hidden = off + n >= PROJECTS.length;
  $('#c-count').innerHTML = `PAGE <b>${off/n+1}</b> / ${Math.ceil(PROJECTS.length/n)}`;
  $('#c-next small').textContent = PROJECTS[off+n] && PROJECTS[off+n].todo ? 'À VENIR' : 'SUITE';
}
function placeTail(){
  const on = $('.pnl.on'), b = $('#proj-info');
  if (!on) return;
  const r = on.getBoundingClientRect(), rb = b.getBoundingClientRect();
  const x = (r.left + r.width/2) - rb.left - 20;
  b.style.setProperty('--tail', Math.max(30, Math.min(rb.width - 70, x)) + 'px');
}
function setProj(i, silent){
  proj = (i + PROJECTS.length) % PROJECTS.length;
  const p = PROJECTS[proj], n = perPage();
  const moved = proj < off || proj >= off + n;
  if (moved) off = Math.floor(proj / n) * n;
  if (moved || !$('.pnl')) drawStrip();
  else $$('.pnl').forEach(b=>{ const on = +b.dataset.p === proj; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
  if (!silent) sfx('confirm');
  const info = $('#proj-info');
  info.innerHTML = `
    <div class="status"><span class="mini-tag">${p.type}</span><span class="mini-tag w">${p.status}</span></div>
    <h3>${p.title}</h3>
    <p>${p.desc}</p>
    <div class="tech">${p.tech.map(t=>`<span>${t}</span>`).join('')}
      ${p.link ? `<a class="btn red" href="${p.link}" target="_blank" rel="noopener">${p.linkLbl}</a>` : ''}</div>`;
  info.classList.remove('anim-pop'); void info.offsetWidth; info.classList.add('anim-pop');
  setTimeout(placeTail, 470); placeTail();
}
$('#c-next').addEventListener('click', ()=>{ off += perPage(); drawStrip(); setProj(off); });
$('#c-prev').addEventListener('click', ()=>{ off -= perPage(); drawStrip(); setProj(off); });
window.addEventListener('resize', ()=>{ off = Math.floor(proj / perPage()) * perPage(); drawStrip(); setProj(proj, true); });
drawStrip(); setProj(0, true);

/* ---- e-mail et téléphone : sur ordinateur, on copie au lieu d'ouvrir une appli ---- */
let toastTimer = null;
function toast(msg){
  const t = $('#toast'); t.textContent = msg; t.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(()=>t.classList.remove('show'), 2200);
}
$$('[data-copy]').forEach(a=> a.addEventListener('click', e=>{
  if (!window.matchMedia('(hover:hover)').matches) return; // sur téléphone : appel / mail normal
  e.preventDefault();
  const txt = a.dataset.copy;
  const done = ()=>{ toast('Copié : ' + txt); sfx('confirm'); };
  if (navigator.clipboard) navigator.clipboard.writeText(txt).then(done, ()=>toast(txt));
  else toast(txt);
}));

/* =========================================================
   9. FORMULAIRE (envoi sans quitter la page)
   ========================================================= */
$('#contact-form').addEventListener('submit', async e=>{
  e.preventDefault();
  const f = e.target, msg = $('#form-msg'), btn = $('#f-send');
  btn.disabled = true; msg.className = 'form-msg'; msg.textContent = 'Envoi en cours…';
  try{
    const r = await fetch(f.action, {method:'POST', body:new FormData(f), headers:{Accept:'application/json'}});
    if (!r.ok) throw new Error();
    msg.className = 'form-msg ok'; msg.textContent = 'Message envoyé ! Je vous réponds rapidement.';
    f.reset(); sfx('send');
  }catch(err){
    msg.className = 'form-msg err'; msg.textContent = "L'envoi n'a pas marché. Écrivez-moi directement : rtahri256@gmail.com";
    sfx('back');
  }
  btn.disabled = false;
});

/* =========================================================
   10. DÉMARRAGE (lien direct : monsite/#projets)
   ========================================================= */
const startId = location.hash.slice(1);
if (SCREENS.includes(startId)) show(startId);
}
