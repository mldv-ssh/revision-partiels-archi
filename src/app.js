// ================== ÉTAT PERSISTANT ==================
const KEY = "partielmaster_v1";
const DEF = () => ({stats:{}, errors:[], read:[], xp:0, exams:[], answered:0, correct:0, seen:{}, ev:{}, evTxt:{}});
let S;
try { S = Object.assign(DEF(), JSON.parse(localStorage.getItem(KEY) || "{}")); } catch { S = DEF(); }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} };

// ================== UTILS ==================
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"); // sûr aussi dans les attributs
const shuffle = a => { a=[...a]; for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]];} return a; };
// réponse libre : sans espaces ni accents, virgule = point, unité finale ignorée, « +2,50 » = « 2.5 »
const norm = s => { let x = low(String(s).trim()).replace(/\s+/g,"").replace(",",".").replace(/^\+/,"").replace(/(cm|mm|m|metres?|centimetres?)$/,"");
  return /^-?\d+(\.\d+)?$/.test(x) ? String(+x) : x; };
const qkey = q => q.c + "|" + q.q;
const frn = n => String(n).replace(".",",");
function toast(msg){ const t=document.createElement("div"); t.className="toast"; t.innerHTML=msg; document.body.appendChild(t); setTimeout(()=>t.remove(),2200); }
function addXP(n){ S.xp+=n; save(); renderSide(); }
const level = () => Math.floor(S.xp/100)+1;

// ================== NAV ==================
const NAV = [
  ["home","🏠","Accueil"],["search","🔎","Recherche"],["cours","📚","Cours"],["quiz","🎯","Quiz"],["exam","📝","Examen blanc"],["eval","🗒️","Partiel blanc"],
  ["sep"],["fiche","📋","Fiche résumé"],["flash","🃏","Flashcards"],["errors","🔁","Mes erreurs"],
];
let view = "home", stopTimer = null;
function renderSide(){
  $("#nav").innerHTML = NAV.map(n => n[0]==="sep" ? `<div class="sep"></div>` :
    `<button class="${view===n[0]?"on":""}" onclick="go('${n[0]}')"><span class="ic">${n[1]}</span>${n[2]}${n[0]==="errors"&&S.errors.length?`<span class="badge">${S.errors.length}</span>`:""}</button>`).join("");
  const p = S.xp%100;
  $("#lvl").innerHTML = `<div class="lvl"><span>Niveau <b style="color:#fff">${level()}</b></span><span>${S.xp} XP</span></div><div class="bar"><i style="width:${p}%"></i></div>`;
}
function go(v, arg){
  if(stopTimer){ stopTimer(); stopTimer=null; }
  view = v; renderSide();
  const m = $("#main"); m.scrollTop = 0; window.scrollTo(0,0);
  ({home, search:searchPage, cours, quiz:quizSetup, exam:examIntro, eval:evalPage, fiche, flash, errors})[v](arg);
}
const page = html => { $("#main").innerHTML = `<div class="wrap">${html}</div>`; enhance(); };
function enhance(){
  document.querySelectorAll("[data-widget]").forEach(el=>{ const w=WIDGETS[el.dataset.widget]; if(w) w(el); });
}

// ================== ACCUEIL ==================
function home(){
  const rate = S.answered ? Math.round(100*S.correct/S.answered) : 0;
  const catBar = k => { const c=CATS[k], st=S.stats[k]||{n:0,ok:0}; const p=st.n?Math.round(100*st.ok/st.n):0;
    return `<div class="catbar"><span>${c.icon} ${c.name}</span><div class="bar"><i style="width:${p}%;${p<50&&st.n?"background:var(--warn)":""}"></i></div><em>${st.n?p+" %":"—"}</em></div>`; };
  const nextL = LESSONS.find(l=>!S.read.includes(l.id));
  const ev = evTotals();
  const mats = Object.keys(PARTS).map(p=>{ p=+p; const cats=catsOf(p), ls=LESSONS.filter(l=>l.part===p);
    const st=cats.reduce((a,k)=>{ const x=S.stats[k]||{n:0,ok:0}; return {n:a.n+x.n, ok:a.ok+x.ok}; },{n:0,ok:0});
    const r=st.n?Math.round(100*st.ok/st.n):null, read=ls.filter(l=>S.read.includes(l.id)).length;
    return `<div class="card mat m${p}"><div class="mat-head"><span class="mat-ic">${PART_ICON[p]}</span><div><h3>${PARTS[p]}</h3><small>${ls.length} leçons · ${QB.filter(q=>cats.includes(q.c)).length} questions</small></div></div>
      <div class="catbar"><span>Leçons lues</span><div class="bar"><i style="width:${100*read/ls.length}%"></i></div><em>${read}/${ls.length}</em></div>
      <div class="catbar"><span>Réussite aux quiz</span><div class="bar"><i style="width:${r||0}%"></i></div><em>${r==null?"—":r+" %"}</em></div>
      <div class="row" style="margin-top:12px"><button class="btn sm" onclick="go('cours','p${p}')">📚 Cours</button><button class="btn ghost sm" onclick="startQuiz(catsOf(${p}),10,true,'Quiz ${esc(PARTS[p])}')">🎯 Quiz</button><button class="btn ghost sm" onclick="examStart(${p})">📝 Examen</button></div></div>`; }).join("");
  page(`
  <div class="hero"><span class="pill">Partiels · 1re année · Bâtiment · Matériaux · Culture archi</span>
    <h1 style="margin-top:12px">Prépare tes partiels sereinement 🎓</h1>
    <p class="sub" style="margin-bottom:18px">Tout ton cours expliqué simplement, ${QB.length}+ questions et des calculs générés à l'infini, un partiel blanc corrigé, des flashcards et des examens chronométrés.</p>
    <div class="row">${nextL?`<button class="btn" onclick="go('cours','${nextL.id}')">${S.read.length?"▶ Continuer : ":"▶ Commencer : "}${nextL.title}</button>`:`<button class="btn" onclick="go('exam')">🏆 Cours terminé : passe l'examen blanc</button>`}
    <button class="btn ghost" onclick="startQuiz(Object.keys(CATS),10,true,'Quiz rapide')">⚡ Quiz rapide (10)</button></div>
  </div>
  <div class="grid g4">
    <div class="card stat"><b>${S.read.length}/${LESSONS.length}</b><span>Leçons lues</span></div>
    <div class="card stat"><b>${S.answered}</b><span>Questions répondues</span></div>
    <div class="card stat"><b style="color:${rate>=70?"var(--ok)":rate>=50?"var(--warn)":"var(--txt)"}">${rate} %</b><span>Taux de réussite</span></div>
    <div class="card stat"><b style="color:${S.errors.length?"var(--ko)":"var(--ok)"}">${S.errors.length}</b><span>Erreurs à revoir</span></div>
  </div>
  <h2>Tes 3 matières</h2>
  <div class="grid g3">${mats}</div>
  <h2>Que veux-tu faire ?</h2>
  <div class="grid g3">
    <div class="card click" onclick="go('cours')"><h3>📚 Cours</h3>${LESSONS.length} leçons claires, avec schémas, pièges à éviter et calculateurs.</div>
    <div class="card click" onclick="go('quiz')"><h3>🎯 Quiz par thème</h3>Choisis tes thèmes et le nombre de questions. Ordre et réponses aléatoires.</div>
    <div class="card click" onclick="go('exam')"><h3>📝 Examen blanc</h3>Chronométré, sur une matière ou sur tout le programme, note sur 20.</div>
    <div class="card click" onclick="go('eval')"><h3>🗒️ Partiel blanc</h3>${EVAL.length} sujets type partiel : tu rédiges, puis tu compares avec la correction (${ev.done} faits).</div>
    <div class="card click" onclick="go('fiche')"><h3>📋 Fiche résumé</h3>Les 3 matières sur une page, pour la veille du partiel.</div>
    <div class="card click" onclick="go('flash')"><h3>🃏 Flashcards</h3>${FLASH.length} cartes recto/verso pour mémoriser définitions et chiffres.</div>
  </div>
  <h2>Ta maîtrise par thème</h2>
  ${Object.keys(PARTS).map(p=>`<div class="card" style="margin-bottom:12px"><h3 style="margin-top:0">${PART_ICON[p]} ${PARTS[p]}</h3>${catsOf(+p).map(catBar).join("")}</div>`).join("")}
  ${S.answered?"":`<p class="sub" style="margin:10px 0 0">Réponds à des quiz pour voir ta progression ici.</p>`}
  ${ev.done?`<h2>Partiel blanc</h2><div class="card"><div class="catbar"><span>Note estimée</span><div class="bar"><i style="width:${ev.maxDone?100*ev.got/ev.maxDone:0}%"></i></div><em>${frn(Math.round(20*ev.got/ev.maxDone*2)/2)}/20</em></div><p class="sub" style="margin:6px 0 0">${ev.done}/${EVAL.length} questions faites · ${frn(ev.got)} / ${ev.maxDone} points</p></div>`:""}
  ${S.exams.length?`<h2>Tes examens blancs</h2><div class="card">${S.exams.slice(-8).reverse().map(e=>`<div class="catbar"><span>${e.date}${e.mat?" · "+esc(e.mat):""}</span><div class="bar"><i style="width:${e.note*5}%"></i></div><em>${frn(e.note)}/20</em></div>`).join("")}</div>`:""}
  <p class="sub" style="margin-top:30px;text-align:center"><button class="btn ghost sm" onclick="resetAll()">Réinitialiser ma progression</button></p>
  <p class="app-ver">PartielMaster v__VERSION__ · mis à jour le __DATE__</p>`);
}
const catsOf = p => Object.keys(CATS).filter(k=>CATS[k].part===p);
function resetAll(){ ask("Effacer toute ta progression (XP, stats, erreurs, leçons lues, partiel blanc) ?", ()=>{ S=DEF(); save(); go("home"); }, "Tout effacer"); }
// Fenêtre de confirmation intégrée (confirm() est bloqué dans certaines vues)
function ask(msg, onYes, yes="Confirmer"){
  const d=document.createElement("div"); d.className="modal";
  d.innerHTML=`<div class="modal-box" role="dialog" aria-modal="true"><p>${esc(msg).replace(/\n/g,"<br>")}</p><div class="row" style="justify-content:flex-end"><button class="btn ghost sm" data-r="0">Annuler</button><button class="btn sm" data-r="1">${esc(yes)}</button></div></div>`;
  d.onclick=ev=>{ const r=ev.target.dataset.r; if(ev.target===d||r==="0") d.remove(); if(r==="1"){ d.remove(); onYes(); } };
  document.body.appendChild(d); d.querySelector('[data-r="1"]').focus();
}

// ================== COURS ==================
function cours(id){
  if(id && !/^p\d$/.test(id)) return lesson(id);
  const only = id ? +id.slice(1) : 0;
  let html = `<h1>📚 Le cours</h1><p class="sub">Les leçons des 3 matières. Chaque leçon se termine par un mini-quiz.</p>
  <div class="seg" style="margin-bottom:8px;flex-wrap:wrap"><button class="${only?"":"on"}" onclick="go('cours')">Tout</button>${Object.keys(PARTS).map(p=>`<button class="${only==p?"on":""}" onclick="go('cours','p${p}')">${PART_ICON[p]} ${PARTS[p]}</button>`).join("")}</div>`;
  for(const p of Object.keys(PARTS).map(Number)){
    if(only && only!==p) continue;
    const ls = LESSONS.filter(l=>l.part===p), done = ls.filter(l=>S.read.includes(l.id)).length;
    html += `<h2><span class="pill c${p}">${PART_ICON[p]} ${PARTS[p]}</span> <small style="color:var(--mut);font-size:14px;font-weight:400">${done}/${ls.length} lues</small></h2><div class="grid chap-list">`;
    ls.forEach(l=>{
      const n = LESSONS.indexOf(l)+1, ok=S.read.includes(l.id);
      html += `<div class="card click ${ok?"done":""}" onclick="go('cours','${l.id}')"><div class="chap-num">${ok?"✓":n}</div><div><b>${l.title}</b><br><small style="color:var(--mut)">${CATS[l.cat].icon} ${CATS[l.cat].name}</small></div></div>`;
    });
    html += `</div>`;
  }
  page(html);
}
function lesson(id){
  const i = LESSONS.findIndex(l=>l.id===id), l = LESSONS[i];
  const prev = LESSONS[i-1], next = LESSONS[i+1];
  page(`<div class="row" style="justify-content:space-between;margin-bottom:10px"><button class="btn ghost sm" onclick="go('cours','p${l.part}')">← Sommaire</button><span class="pill c${l.part}">${PART_ICON[l.part]} ${PARTS[l.part]} · Leçon ${i+1}/${LESSONS.length}</span></div>
  <h1>${l.title}</h1><p class="sub">${CATS[l.cat].icon} ${CATS[l.cat].name}</p>
  <div class="lesson">${l.html}</div>
  <div class="card" style="margin-top:30px;text-align:center"><h3>🎯 Vérifie que tu as compris</h3><p class="sub" style="margin-bottom:14px">5 questions aléatoires sur « ${CATS[l.cat].name} », correction immédiate.</p>
  <button class="btn" onclick="markRead('${l.id}');startQuiz(['${l.cat}'],5,true,'Mini-quiz : ${esc(CATS[l.cat].name)}')">Lancer le mini-quiz</button></div>
  <div class="lesson-nav">${prev?`<button class="btn ghost" onclick="go('cours','${prev.id}')">← ${prev.title}</button>`:"<span></span>"}
  ${next?`<button class="btn" onclick="markRead('${l.id}');go('cours','${next.id}')">${next.title} →</button>`:`<button class="btn ok" onclick="markRead('${l.id}');go('eval')">Terminer → Partiel blanc</button>`}</div>`);
}
function markRead(id){ if(!S.read.includes(id)){ S.read.push(id); addXP(10); toast("✅ Leçon terminée · +10 XP"); } }

// ---- Calculateurs interactifs (dans les leçons)
function calcWidget(el, title, fields, compute){
  el.innerHTML = `<div class="widget"><b>${title}</b><div class="row" style="margin-top:10px">${fields.map(f=>`<label class="wf"><span>${f.l}</span>${f.o?`<select class="inp" data-k="${f.k}">${f.o.map(o=>`<option ${o==f.v?"selected":""}>${o}</option>`).join("")}</select>`:`<input class="inp" data-k="${f.k}" inputmode="decimal" value="${f.v}">`}</label>`).join("")}</div><div class="res" data-k="res"></div></div>`;
  const draw = () => { const v = {}; let bad = false;
    fields.forEach(f=>{ const x = parseFloat(String(el.querySelector(`[data-k=${f.k}]`).value).replace(",",".")); if(isNaN(x)) bad = true; v[f.k] = x; });
    el.querySelector("[data-k=res]").innerHTML = bad ? "Entre des nombres." : compute(v); };
  el.querySelectorAll("select,input").forEach(x=>x.oninput=draw); draw();
}
const n2 = x => frn(+x.toFixed(2));
const WIDGETS = {
  recouv: el => calcWidget(el, "🧮 Recouvrement des fers (60 × Ø)", [{k:"d",l:"Diamètre des fers (mm)",o:[6,8,10,12,14,16],v:10}],
    v => `60 × ${v.d} mm = ${60*v.d} mm → <b>${n2(6*v.d)} cm</b> de recouvrement minimum`),
  solive: el => calcWidget(el, "🧮 Pré-dimensionner un solivage", [{k:"p",l:"Portée (m)",v:"4"},{k:"L",l:"Largeur de la pièce (m)",v:"3,6"},{k:"e",l:"Entraxe (cm)",o:[40,50,60],v:50}],
    v => `Hauteur ≈ ${n2(v.p*100)} ÷ 20 = <b>${n2(v.p*5)} cm</b> · ${n2(v.L*100)} ÷ ${v.e} ≈ ${Math.ceil(v.L*100/v.e-1e-9)} intervalles → <b>${Math.ceil(v.L*100/v.e-1e-9)+1} solives</b><br><small style="color:var(--mut)">Ordres de grandeur : la section réelle est toujours donnée par le calcul.</small>`),
  complexe: el => calcWidget(el, "🧮 Complexe de sol et dalle", [{k:"i",l:"Isolant (cm)",v:"6"},{k:"c",l:"Chape (cm)",v:"5"},{k:"r",l:"Revêtement (cm)",v:"1"},{k:"p",l:"Portée de la dalle (m)",v:"5"}],
    v => `Complexe de sol : ${n2(v.i)} + ${n2(v.c)} + ${n2(v.r)} = <b>${n2(v.i+v.c+v.r)} cm</b> à prévoir<br>Dalle pleine ≈ ${n2(v.p*100)} ÷ 30 à ÷ 25 = <b>${n2(v.p*100/30)} à ${n2(v.p*4)} cm</b>`),
};

// ================== QUIZ ==================
let QZ = null;
function buildPool(cats, n, withGen){
  const stat = shuffle(QB.filter(q=>cats.includes(q.c)));
  // on privilégie les questions jamais vues
  stat.sort((a,b)=>(S.seen[qkey(a)]||0)-(S.seen[qkey(b)]||0));
  const gens = GENS.filter(g=>{ try{ return cats.includes(g().c); }catch{return false;} });
  const out = []; let si = 0; const used = new Set();
  let guard = 0;
  while(out.length<n && guard++<n*20){
    const useGen = withGen && gens.length && (si>=stat.length || Math.random()<0.3);
    let q;
    if(useGen){ q = pick(gens)(); } else if(si<stat.length){ q = stat[si++]; } else break;
    const k = qkey(q); if(used.has(k)) continue; used.add(k); out.push(q);
  }
  return shuffle(out);
}
function quizSetup(){
  let saved = (()=>{ try{return JSON.parse(localStorage.getItem(KEY+"_qs"))}catch{return null} })() || {cats:Object.keys(CATS), n:10, gen:true};
  saved.cats = saved.cats.filter(k=>CATS[k]); if(!saved.cats.length) saved.cats = Object.keys(CATS);
  page(`<h1>🎯 Quiz</h1><p class="sub">Choisis tes catégories. Questions et réponses mélangées à chaque fois. Correction affichée dès que tu réponds.</p>
  <div class="card"><div class="row" style="justify-content:space-between;margin-bottom:12px"><b>Catégories</b><span class="row"><button class="btn ghost sm" onclick="document.querySelectorAll('.cat-pick input').forEach(i=>i.checked=true)">Tout</button><button class="btn ghost sm" onclick="document.querySelectorAll('.cat-pick input').forEach(i=>i.checked=false)">Aucune</button></span></div>
  ${Object.keys(PARTS).map(p=>`<div class="row" style="justify-content:space-between;margin:14px 0 6px"><b>${PART_ICON[p]} ${PARTS[p]}</b><button class="btn ghost sm" onclick="document.querySelectorAll('.cat-pick input').forEach(i=>i.checked=CATS[i.value].part==${p})">Seulement ${esc(PARTS[p])}</button></div>
  <div class="cat-pick">${catsOf(+p).map(k=>{const c=CATS[k];return `<label><input type="checkbox" value="${k}" ${saved.cats.includes(k)?"checked":""}> ${c.icon} ${c.name} <small style="margin-left:auto;color:var(--mut)">${QB.filter(q=>q.c===k).length}</small></label>`;}).join("")}</div>`).join("")}
  <div class="row" style="margin-top:22px;gap:30px"><div><b>Nombre de questions</b><br><div class="seg" id="seg" style="margin-top:8px">${[5,10,20,30,50].map(n=>`<button class="${n===saved.n?"on":""}" data-n="${n}">${n}</button>`).join("")}</div></div>
  <label style="display:flex;gap:10px;align-items:center;cursor:pointer;margin-top:24px"><input type="checkbox" id="gen" ${saved.gen?"checked":""} style="accent-color:var(--acc);width:18px;height:18px"> Inclure des questions générées aléatoirement (calculs et associations différents à chaque fois)</label></div>
  <div style="margin-top:24px"><button class="btn" onclick="launchFromSetup()">▶ Lancer le quiz</button></div></div>
  <h2>Quiz express par thème</h2>${Object.keys(PARTS).map(p=>`<h3>${PART_ICON[p]} ${PARTS[p]}</h3><div class="grid g3">${catsOf(+p).map(k=>{const c=CATS[k],st=S.stats[k];return `<div class="card click" onclick="startQuiz(['${k}'],10,true,'${esc(c.name)}')"><h3 style="margin-top:0">${c.icon} ${c.name}</h3><small style="color:var(--mut)">${st?`${st.ok}/${st.n} bonnes réponses`:"Pas encore tenté"}</small></div>`;}).join("")}</div>`).join("")}`);
  document.querySelectorAll("#seg button").forEach(b=>b.onclick=()=>{ document.querySelectorAll("#seg button").forEach(x=>x.classList.remove("on")); b.classList.add("on"); });
}
function launchFromSetup(){
  const cats=[...document.querySelectorAll(".cat-pick input:checked")].map(i=>i.value);
  if(!cats.length) return toast("Choisis au moins une catégorie");
  const n=+$("#seg .on").dataset.n, gen=$("#gen").checked;
  try{ localStorage.setItem(KEY+"_qs", JSON.stringify({cats,n,gen})); }catch{}
  startQuiz(cats,n,gen,cats.length===1?CATS[cats[0]].name:"Quiz personnalisé");
}
function startQuiz(cats, n, withGen, title, opts={}){
  const qs = opts.qs || buildPool(cats, n, withGen);
  if(!qs.length) return toast("Aucune question disponible");
  QZ = {qs, i:0, ok:0, log:[], title, exam:!!opts.exam, errorsMode:!!opts.errorsMode, start:Date.now()};
  if(view!=="quiz" && view!=="exam" && view!=="errors"){ view="quiz"; renderSide(); }
  if(opts.time){ startTimer(opts.time); }
  showQ();
}
function startTimer(sec){
  const end = Date.now()+sec*1000;
  const id = setInterval(()=>{
    const el=$("#timer"); const r=Math.max(0,Math.round((end-Date.now())/1000));
    if(el){ el.textContent=`⏱ ${Math.floor(r/60)}:${String(r%60).padStart(2,"0")}`; el.classList.toggle("low",r<120); }
    if(r<=0){ clearInterval(id); stopTimer=null; toast("⏰ Temps écoulé !"); finishQuiz(); }
  },500);
  stopTimer = ()=>clearInterval(id);
}
function showQ(){
  const q = QZ.qs[QZ.i], n = QZ.qs.length;
  QZ.answered = false;
  let body = "";
  if(q.t==="qcm"){
    QZ.order = shuffle(q.ch.map((_,j)=>j));
    body = `<div class="choices">${QZ.order.map((j,k)=>`<button class="choice" data-j="${j}"><span class="k">${"ABCD"[k]}</span><span>${q.ch[j]}</span></button>`).join("")}</div>`;
  } else if(q.t==="vf"){
    QZ.order = [1,0];
    body = `<div class="choices" style="grid-template-columns:1fr 1fr"><button class="choice" data-j="1"><span class="k">V</span>Vrai</button><button class="choice" data-j="0"><span class="k">F</span>Faux</button></div>`;
  } else {
    body = `<div class="qinput"><input id="ans" placeholder="Ta réponse…" autocomplete="off" inputmode="${/^\d/.test(q.a[0])?"decimal":"text"}"><button class="btn" id="valid">Valider</button></div>`;
  }
  page(`<div class="qhead"><span>${esc(QZ.title)} · ${CATS[q.c].icon} ${CATS[q.c].name}</span><span class="row">${QZ.exam?`<span class="timer" id="timer">⏱</span>`:""}<b style="color:var(--txt)">${QZ.i+1} / ${n}</b> · ✅ ${QZ.ok}</span></div>
  <div class="qprog"><i style="width:${100*QZ.i/n}%"></i></div>
  <div class="qcard"><span class="pill">${q.t==="qcm"?"QCM":q.t==="vf"?"Vrai ou Faux":"Réponse libre"}</span>${q.gen?` <span class="pill c1">🎲 générée</span>`:""}
  <div class="qtext">${q.q}</div>${body}<div id="fb"></div></div>
  <p class="kbd-hint" style="text-align:center;color:var(--mut);font-size:13px;margin-top:14px">Raccourcis : ${q.t==="in"?"<span class='kbd'>Entrée</span> valider":q.t==="vf"?"<span class='kbd'>V</span> / <span class='kbd'>F</span>":"<span class='kbd'>A</span>-<span class='kbd'>D</span> ou <span class='kbd'>1</span>-<span class='kbd'>4</span>"} · <span class="kbd">Entrée</span> question suivante · <button class="btn ghost sm" onclick="ask('Arrêter le quiz et voir les résultats ?',finishQuiz,'Terminer')">Terminer maintenant</button></p>`);
  document.querySelectorAll(".choice").forEach(b=>b.onclick=()=>answer(+b.dataset.j));
  if(q.t==="in"){ const inp=$("#ans"); inp.focus(); $("#valid").onclick=()=>answer(inp.value); }
}
function answer(given){
  if(QZ.answered) return; QZ.answered = true;
  const q = QZ.qs[QZ.i]; let ok, goodTxt;
  if(q.t==="qcm"){ ok = given===q.a; goodTxt = q.ch[q.a]; }
  else if(q.t==="vf"){ ok = (given===1)===q.a; goodTxt = q.a?"Vrai":"Faux"; }
  else { if(!String(given).trim()){ QZ.answered=false; return; } ok = q.a.some(a=>norm(a)===norm(given)); goodTxt = /^-?\d+(\.\d+)?$/.test(q.a[0]) ? frn(q.a[0]) : esc(q.a[0]); }
  if(q.t!=="in"){
    const goodJ = q.t==="qcm"? q.a : (q.a?1:0);
    document.querySelectorAll(".choice").forEach(b=>{ const j=+b.dataset.j; b.classList.add("lock"); if(j===goodJ) b.classList.add("good"); else if(j===given) b.classList.add("bad"); else b.classList.add("dim"); });
  } else { const inp=$("#ans"); inp.disabled=true; inp.classList.add(ok?"good":"bad"); $("#valid").remove(); }
  const st = S.stats[q.c] || (S.stats[q.c]={n:0,ok:0}); st.n++; S.answered++;
  const k = qkey(q); S.seen[k]=(S.seen[k]||0)+1;
  if(ok){ st.ok++; S.correct++; QZ.ok++; S.xp+=q.gen?3:2; S.errors = S.errors.filter(e=>qkey(e)!==k); }
  else if(!S.errors.some(e=>qkey(e)===k)) S.errors.push(q);
  save(); renderSide();
  QZ.log.push({q, ok, given: q.t==="qcm"?q.ch[given]:q.t==="vf"?(given?"Vrai":"Faux"):given, good:goodTxt});
  const last = QZ.i===QZ.qs.length-1;
  $("#fb").innerHTML = `<div class="fb ${ok?"good":"bad"}"><h4>${ok?pick(["✅ Bonne réponse !","✅ Exact !","✅ Bravo !","✅ Parfait !"]):"❌ Pas tout à fait…"}</h4>
  ${ok?"":`<p>La bonne réponse était : <b>${goodTxt}</b></p>`}<p>📖 <b>Correction :</b> ${q.e}</p>
  <div style="margin-top:12px"><button class="btn" id="nextb">${last?"Voir mes résultats 🏁":"Question suivante →"}</button></div></div>`;
  $("#nextb").onclick = nextQ; $("#nextb").focus();
  $("#fb").scrollIntoView({behavior:"smooth",block:"nearest"});
}
function nextQ(){ if(QZ.i<QZ.qs.length-1){ QZ.i++; showQ(); } else finishQuiz(); }
function finishQuiz(){
  if(stopTimer){ stopTimer(); stopTimer=null; }
  const done = QZ.log.length, total = QZ.qs.length, p = total?Math.round(100*QZ.ok/total):0;
  const note = Math.round(20*QZ.ok/total*2)/2;
  if(QZ.exam){ S.exams.push({date:new Date().toLocaleDateString("fr-FR"), note, mat: examPart ? PARTS[examPart] : "Tout"}); save(); }
  if(p===100 && total>=5) { S.xp+=20; save(); renderSide(); }
  const col = p>=80?"var(--ok)":p>=50?"var(--warn)":"var(--ko)";
  const msg = p===100?"Parfait ! Tu maîtrises 🔥":p>=80?"Excellent travail ! 💪":p>=60?"Bien ! Encore un petit effort 👍":p>=40?"Pas mal, revois les points faibles 📖":"Courage ! Relis le cours puis réessaie 🌱";
  const cats=[...new Set(QZ.qs.map(q=>q.c))], title=QZ.title, exam=QZ.exam;
  page(`<h1>🏁 Résultats — ${esc(title)}</h1>
  <div class="card" style="text-align:center"><div class="score-ring" style="background:conic-gradient(${col} ${p*3.6}deg, var(--card2) 0)"><div><span><b>${QZ.ok}/${total}</b><small style="color:var(--mut)">${p} %</small></span></div></div>
  ${exam?`<h2 style="margin:0">Note : ${frn(note)} / 20</h2>`:""}<p style="font-size:18px">${msg}</p>${done<total?`<p class="sub">${total-done} question(s) non répondue(s).</p>`:""}
  <div class="row" style="justify-content:center"><button class="btn" id="again">🔄 Recommencer (nouvelles questions)</button>${QZ.log.some(l=>!l.ok)?`<button class="btn ghost" onclick="go('errors')">🔁 Revoir mes erreurs</button>`:""}<button class="btn ghost" onclick="go('home')">🏠 Accueil</button></div></div>
  <h2>Correction détaillée</h2>${QZ.log.map((l,i)=>`<div class="review-item ${l.ok?"":"bad"}"><small>${i+1}. ${CATS[l.q.c].name}</small><div><b>${l.q.q}</b></div>
  <div>${l.ok?"✅":"❌"} Ta réponse : <b>${esc(l.given)}</b>${l.ok?"":` · Bonne réponse : <b style="color:var(--ok)">${l.good}</b>`}</div><div style="color:var(--mut);margin-top:4px">${l.q.e}</div></div>`).join("")}`);
  $("#again").onclick = () => exam ? examStart() : startQuiz(cats, total, true, title);
}

// ================== EXAMEN ==================
function examIntro(){
  page(`<h1>📝 Examen blanc</h1><p class="sub">Mets-toi en condition réelle : questions tirées au hasard, chronomètre, note sur 20.</p>
  <div class="card"><ul class="lesson"><li><b>Tout le programme</b> : 30 questions sur les 3 matières, <b>25 minutes</b>.</li><li><b>Une matière</b> : 20 questions, <b>15 minutes</b>.</li><li>Correction affichée après chaque réponse, note enregistrée dans ton historique.</li></ul>
  <div class="grid g4" style="margin-top:16px"><div class="card click" onclick="examStart(0)"><h3 style="margin-top:0">🎓 Tout</h3><small style="color:var(--mut)">30 questions · 25 min</small></div>${Object.keys(PARTS).map(p=>`<div class="card click" onclick="examStart(${p})"><h3 style="margin-top:0">${PART_ICON[p]} ${PARTS[p]}</h3><small style="color:var(--mut)">20 questions · 15 min</small></div>`).join("")}</div></div>`);
}
let examPart = 0;
function examStart(part){
  if(part !== undefined) examPart = +part;
  const cats = examPart ? catsOf(examPart) : Object.keys(CATS), n = examPart ? 20 : 30, qs = [];
  const per = Math.ceil(n/cats.length) + 1;
  cats.forEach(c=>qs.push(...buildPool([c], per, true)));
  view="exam"; renderSide();
  startQuiz(cats, n, true, examPart ? "Examen blanc · "+PARTS[examPart] : "Examen blanc", {qs: shuffle(qs).slice(0,n), exam:true, time:(examPart?15:25)*60});
}

// ================== LE PARTIEL BLANC ==================
let evFilter = "all";
const EVP = {}; // réponses en cours (vrai/faux) avant validation
const evPts = q => q.t==="vf"||q.t==="match" ? q.s.length : 1;
function evTotals(list=EVAL){ let got=0,max=0,maxDone=0,done=0; list.forEach(q=>{ max+=evPts(q); const r=S.ev[q.id]; if(r&&r.pts!=null){ got+=r.pts; maxDone+=evPts(q); done++; } }); return {got,max,maxDone,done,n:list.length}; }
function evalPage(arg){
  if(arg && /^(\d|m\d)/.test(arg) && !EVAL.some(q=>q.id===arg)) evFilter = arg;
  if(arg==="all") evFilter = "all";
  const jump = EVAL.find(q=>q.id===arg);
  if(jump) evFilter = "all";
  const list = EVAL.filter(q=>evFilter==="all"||String(q.p)===evFilter||"m"+EV_MAT[q.p]===evFilter);
  const t = evTotals(), tl = evTotals(list);
  let html = `<h1>🗒️ Partiel blanc</h1><p class="sub">Des sujets type partiel sur les 3 matières (QCM, vrai/faux, associations, calculs, questions à rédiger). Pour les questions à rédiger, <b>écris ta réponse</b>, appuie sur <b>Corriger</b>, compare avec la correction puis note-toi.</p>
  <div class="card" style="margin-bottom:18px"><div class="catbar" style="margin:0"><span><b>${t.done} / ${t.n}</b> questions faites</span><div class="bar"><i style="width:${100*t.done/t.n}%"></i></div><em>${t.maxDone?frn(Math.round(20*t.got/t.maxDone*2)/2)+"/20":"—"}</em></div>
  <div class="row" style="margin-top:12px"><small style="color:var(--mut)">${frn(t.got)} / ${t.maxDone} points sur les questions faites (${t.max} points au total)</small>${t.done?`<button class="btn ghost sm" style="margin-left:auto" onclick="ask('Effacer toutes tes réponses du partiel blanc ?',()=>{S.ev={};S.evTxt={};save();go('eval')},'Tout effacer')">↺ Tout recommencer</button>`:""}</div></div>
  <div class="seg" style="margin-bottom:10px;flex-wrap:wrap"><button class="${evFilter==="all"?"on":""}" onclick="go('eval','all')">Tout</button>${Object.keys(PARTS).map(m=>`<button class="${evFilter==="m"+m?"on":""}" onclick="go('eval','m${m}')">${PART_ICON[m]} ${PARTS[m]}</button>`).join("")}</div>
  <div class="seg" style="margin-bottom:20px;flex-wrap:wrap">${Object.entries(EV_PARTS).map(([p,n])=>`<button class="${evFilter===p?"on":""}" onclick="go('eval','${p}')">${p}. ${n}</button>`).join("")}</div>`;
  let last = 0;
  list.forEach(q=>{ if(q.p!==last){ last=q.p; const x=evTotals(EVAL.filter(e=>e.p===q.p)); html += `<h2><span class="pill c${EV_MAT[q.p]}">${PART_ICON[EV_MAT[q.p]]} ${PARTS[EV_MAT[q.p]]}</span> ${q.p}. ${EV_PARTS[q.p]} <small style="color:var(--mut);font-size:14px;font-weight:400">${x.done}/${x.n}</small></h2>`; } html += `<div id="ev-${q.id}">${evCard(q)}</div>`; });
  page(html);
  if(jump){ const el=$("#ev-"+jump.id); if(el) el.scrollIntoView({block:"start"}); }
}
function evCard(q){
  const r = S.ev[q.id], done = r && r.pts!=null, max = evPts(q);
  const cls = done ? (r.pts>=max?"ok":r.pts>0?"part":"ko") : "";
  let h = `<div class="ev-card ${cls}"><div class="ev-head"><span class="pill">${q.ex}</span><small>${done?`${r.pts>=max?"✅":r.pts>0?"🟠":"❌"} ${frn(r.pts)} / ${max} pt${max>1?"s":""}`:`${max} pt${max>1?"s":""}`}</small></div>
  <div class="ev-q">${esc(q.q)}</div>${q.fig||""}`;
  if(q.t==="qcm"){
    h += `<div class="choices">${q.o.map((o,i)=>{ let c=""; if(done){ c = i===q.a?"good":i===r.v?"bad":"dim"; } return `<button class="choice ${c} ${done?"lock":""}" onclick="evQcm('${q.id}',${i})"><span class="k">${"ABCD"[i]}</span><span>${esc(o)}</span></button>`; }).join("")}</div>`;
    if(done) h += evFb(r.pts===1, q.e, q.o[q.a]);
  } else if(q.t==="vf"){
    const p = EVP[q.id] || {};
    q.s.forEach((s,i)=>{ const v = done ? r.v[i] : p[i];
      const c = b => done ? (b===s[1]?"good":v===b?"bad":"dim")+" lock" : (v===b?"sel":"");
      h += `<div class="vf-line"><p>${"abcdef"[i]}. ${esc(s[0])}</p><div class="vf-btns"><button class="choice ${c(true)}" onclick="evVf('${q.id}',${i},true)"><span class="k">V</span>Vrai</button><button class="choice ${c(false)}" onclick="evVf('${q.id}',${i},false)"><span class="k">F</span>Faux</button></div>
      ${done&&s[2]?`<div class="fb ${v===s[1]?"good":"bad"}" style="margin-top:8px;padding:10px 14px"><p style="margin:0">${esc(s[2])}</p></div>`:""}</div>`; });
    if(!done) h += `<div class="row" style="margin-top:12px"><button class="btn" onclick="evCheck('${q.id}')">✅ Corriger</button></div>`;
  } else if(q.t==="match"){
    q.s.forEach((s,i)=>{ const v = done ? r.v[i] : "";
      h += `<div class="match-row"><label>${esc(s[0])}</label><select class="inp ${done?(v===s[1]?"good":"bad"):""}" data-m="${q.id}" ${done?"disabled":""}><option value="">— choisir —</option>${q.choices.map((c,j)=>`<option value="${j}" ${v===j?"selected":""}>${esc(c)}</option>`).join("")}</select></div>
      ${done&&v!==s[1]?`<div class="note" style="color:var(--ok)">→ ${esc(q.choices[s[1]])}</div>`:""}`; });
    if(done){ if(q.e) h += `<div class="corr"><b class="t">📖 Correction</b><br>${esc(q.e)}</div>`; }
    else h += `<div class="row" style="margin-top:12px"><button class="btn" onclick="evCheck('${q.id}')">✅ Corriger</button></div>`;
  } else if(q.t==="num"){
    h += `<div class="qinput"><input class="${done?(r.pts?"good":"bad"):""}" id="n-${q.id}" inputmode="decimal" placeholder="Ta réponse" value="${done?esc(frn(r.v)):""}" ${done?"disabled":""} onkeydown="if(event.key==='Enter')evCheck('${q.id}')"><span class="unit" style="align-self:center">${q.u}</span>${done?"":`<button class="btn" onclick="evCheck('${q.id}')">Valider</button>`}</div>`;
    if(done) h += evFb(r.pts===1, q.e, `${frn(q.v)} ${q.u}`);
  } else if(q.t==="open"){
    const mine = S.evTxt[q.id] || "";
    if(!r){
      h += `<textarea class="inp" id="t-${q.id}" placeholder="Écris ta réponse ici…" oninput="S.evTxt['${q.id}']=this.value;save()">${esc(mine)}</textarea>
      <div class="row" style="margin-top:12px"><button class="btn" onclick="evShow('${q.id}')">✅ Corriger</button></div>`;
    } else {
      h += mine.trim() ? `<div class="mine"><b>✍️ Ta réponse</b><br>${esc(mine)}</div>` : `<div class="mine"><b>✍️ Ta réponse</b><br><i style="color:var(--mut)">(rien d'écrit)</i></div>`;
      h += `<div class="corr"><b class="t">📖 Correction</b><br>${esc(q.a)}</div>`;
      if(!done) h += `<div class="self"><p class="note" style="margin-bottom:8px">Compare avec la correction : ta réponse était…</p><div class="row"><button class="btn ok sm" onclick="evSelf('${q.id}',1)">✅ Juste</button><button class="btn sm" style="background:var(--warn)" onclick="evSelf('${q.id}',0.5)">🟠 À moitié</button><button class="btn sm" style="background:var(--ko)" onclick="evSelf('${q.id}',0)">❌ Fausse</button></div></div>`;
    }
  }
  if(r) h += `<div class="row" style="margin-top:12px"><button class="btn ghost sm" onclick="evReset('${q.id}')">↺ Recommencer</button></div>`;
  return h + `</div>`;
}
function evFb(ok, expl, good){ return `<div class="fb ${ok?"good":"bad"}"><h4>${ok?"✅ Bonne réponse !":"❌ Pas tout à fait…"}</h4>${ok?"":`<p>La bonne réponse était : <b>${esc(good)}</b></p>`}${expl?`<p>📖 <b>Correction :</b> ${esc(expl)}</p>`:""}</div>`; }
function evRedraw(id){
  const el = $("#ev-"+id), q = EVAL.find(x=>x.id===id); if(!el) return;
  const y = el.getBoundingClientRect().top;
  // on redessine toute la page pour mettre à jour la note et les compteurs, puis on garde la carte à la même place
  const sc = $("#main"), before = sc.scrollTop, wy = window.scrollY;
  evalPage(); const el2 = $("#ev-"+id);
  if(el2){ const d = el2.getBoundingClientRect().top - y; sc.scrollTop = before + d; window.scrollTo(0, wy + d); }
}
function evDone(id, v, pts){ const q=EVAL.find(x=>x.id===id); const first=!(S.ev[id]&&S.ev[id].pts!=null); S.ev[id]={v,pts}; if(first&&pts>=evPts(q)) S.xp+=2; save(); renderSide(); evRedraw(id); }
function evQcm(id, i){ if(S.ev[id]) return; const q=EVAL.find(x=>x.id===id); evDone(id, i, i===q.a?1:0); }
function evVf(id, i, b){ if(S.ev[id]) return; (EVP[id]=EVP[id]||{})[i]=b; evRedraw(id); }
function evCheck(id){
  const q = EVAL.find(x=>x.id===id);
  if(q.t==="vf"){ const p=EVP[id]||{}; if(Object.keys(p).length<q.s.length) return toast("Réponds à toutes les affirmations");
    const v=q.s.map((_,i)=>p[i]); delete EVP[id]; evDone(id, v, v.filter((x,i)=>x===q.s[i][1]).length); }
  else if(q.t==="match"){ const sel=[...document.querySelectorAll(`select[data-m="${id}"]`)]; if(sel.some(s=>s.value==="")) return toast("Complète toutes les lignes");
    const v=sel.map(s=>+s.value); evDone(id, v, v.filter((x,i)=>x===q.s[i][1]).length); }
  else if(q.t==="num"){ const raw=$("#n-"+id).value.replace(",",".").replace(/[^\d.\-]/g,""); if(raw==="") return toast("Entre une valeur");
    const v=parseFloat(raw); evDone(id, v, Math.abs(v-q.v)<0.001?1:0); }
}
function evShow(id){ const t=$("#t-"+id); if(t) S.evTxt[id]=t.value; S.ev[id]={show:true, pts:null}; save(); evRedraw(id); }
function evSelf(id, pts){ S.ev[id]={show:true, pts}; if(pts===1) S.xp+=2; save(); renderSide(); evRedraw(id); }
function evReset(id){ delete S.ev[id]; delete S.evTxt[id]; delete EVP[id]; save(); evRedraw(id); }

// ================== RÉVISION ==================
function fiche(){ page(`<h1>📋 Fiche résumé</h1><p class="sub">Les 3 matières en un coup d'œil. Parfait la veille du partiel.</p>${FICHE}`); }

let FL = null;
function flash(){
  FL = {deck: shuffle(FLASH.map((f,i)=>i)), known:0, again:0};
  drawFlash();
}
function drawFlash(){
  if(!FL.deck.length){
    page(`<h1>🃏 Flashcards</h1><div class="card empty"><b>🎉</b><h2>Paquet terminé !</h2><p>${FL.known} cartes sues du premier coup, ${FL.again} revues.</p><button class="btn" onclick="flash()">Recommencer (nouvel ordre)</button></div>`); return;
  }
  const f = FLASH[FL.deck[0]];
  page(`<h1>🃏 Flashcards</h1><p class="sub">Touche la carte (ou <span class="kbd">Espace</span>) pour la retourner. « À revoir » la remet plus loin dans le paquet.</p>
  <div class="qhead"><span>Restantes : <b style="color:var(--txt)">${FL.deck.length}</b></span><span>✅ ${FL.known} · 🔁 ${FL.again}</span></div>
  <div class="flash-wrap"><div class="flash" id="fc"><div class="front">${f[0]}<small>Toucher pour voir la réponse</small></div><div class="back"><div>${f[1]}</div></div></div></div>
  <div class="row" style="justify-content:center"><button class="btn ghost" onclick="flAns(false)">🔁 À revoir <span class="kbd">1</span></button><button class="btn ok" onclick="flAns(true)">✅ Je savais <span class="kbd">2</span></button></div>`);
  $("#fc").onclick = ()=>$("#fc").classList.toggle("flip");
}
function flAns(ok){
  const c = FL.deck.shift();
  if(ok){ FL.known++; addXP(1); } else { FL.again++; FL.deck.splice(Math.min(FL.deck.length, 3+Math.floor(Math.random()*4)), 0, c); }
  drawFlash();
}

function errors(){
  if(!S.errors.length){ page(`<h1>🔁 Mes erreurs</h1><div class="card empty"><b>🎉</b><h2>Aucune erreur à revoir</h2><p>Chaque question ratée dans un quiz apparaîtra ici. Réponds juste pour la retirer de la liste.</p><button class="btn" onclick="go('quiz')">Faire un quiz</button></div>`); return; }
  const by = {}; S.errors.forEach(e=>{ by[e.c]=(by[e.c]||0)+1; });
  page(`<h1>🔁 Mes erreurs</h1><p class="sub">${S.errors.length} question(s) ratée(s). Réponds-y correctement pour les retirer de la liste.</p>
  <div class="card"><div class="row">${Object.entries(by).map(([c,n])=>`<span class="pill">${CATS[c].icon} ${CATS[c].name} : ${n}</span>`).join("")}</div>
  <div class="row" style="margin-top:16px"><button class="btn" onclick="startQuiz([],0,false,'Révision des erreurs',{qs:shuffle(S.errors).slice(0,20),errorsMode:true})">▶ Réviser mes erreurs (${Math.min(20,S.errors.length)})</button><button class="btn ghost" onclick="ask('Vider la liste des erreurs ?',()=>{S.errors=[];save();go('errors')},'Vider')">Vider la liste</button></div></div>
  <h2>Liste</h2>${S.errors.map(e=>`<div class="review-item bad"><small>${CATS[e.c].icon} ${CATS[e.c].name}</small><div><b>${e.q}</b></div><details class="sol"><summary>Voir la réponse</summary><p><b style="color:var(--ok)">${e.t==="qcm"?e.ch[e.a]:e.t==="vf"?(e.a?"Vrai":"Faux"):esc(e.a[0])}</b></p><p style="color:var(--mut)">${e.e}</p></details></div>`).join("")}`);
}

// ================== CLAVIER ==================
document.addEventListener("keydown", e=>{
  if((e.ctrlKey||e.metaKey) && e.key.toLowerCase()==="k"){ e.preventDefault(); go("search"); return; }
  if(e.target.matches && e.target.matches("textarea,select,input:not(#ans)")) return;
  if(view==="flash" && FL && FL.deck.length){
    if(e.key===" "){ e.preventDefault(); $("#fc")?.classList.toggle("flip"); }
    if(e.key==="1") flAns(false); if(e.key==="2") flAns(true);
    return;
  }
  if(!QZ || !$(".qcard")) return;
  const q = QZ.qs[QZ.i];
  if(e.key==="Enter"){
    if(QZ.answered){ e.preventDefault(); nextQ(); }
    else if(q.t==="in"){ e.preventDefault(); answer($("#ans").value); }
    return;
  }
  if(QZ.answered || q.t==="in") return;
  const k = e.key.toLowerCase();
  if(q.t==="vf"){ if(k==="v") answer(1); if(k==="f") answer(0); return; }
  const idx = "abcd".indexOf(k) >= 0 ? "abcd".indexOf(k) : "1234".indexOf(k);
  if(idx>=0 && idx<QZ.order.length) answer(QZ.order[idx]);
});

renderSide(); go("home");
