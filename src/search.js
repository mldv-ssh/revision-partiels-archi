// ================== RECHERCHE ==================
// Moteur BM25 sur tout le contenu : leçons, partiel blanc, fiche, flashcards, quiz. Aucun serveur, aucune IA.
const low = s => String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"");
const SR = { kb: null, idf: null, avgLen: 0, vocab: [] };
const STOP = new Set("le la les un une des de du d l a au aux en est ce c ca cela que qui quoi quel quelle quels quelles dans pour par sur avec sans pas ne n se s son sa ses mon ma mes ton ta tes je tu il elle on nous vous ils elles me te y comment pourquoi quand combien faire fait fais veut dire explique expliquer moi peux peut svp stp entre plus moins tres bien sert servir utilise utiliser qu quest cest ca".split(" "));
function toks(s){
  return low(s).split(/[^a-z0-9]+/).filter(w=>w && !STOP.has(w)).map(w=>{
    if(w.length>4) w = w.replace(/(ements?|ations?|iques?|ites?|ives?|ifs?|eurs?|es|s|x|e)$/,"");
    return w;
  });
}
const htmlText = h => h.replace(/<svg[\s\S]*?<\/svg>/g," ").replace(/<[^>]+>/g," ").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&amp;/g,"&").replace(/\s+/g," ").trim();

function buildKB(){
  const kb = [];
  const add = (o, w=1) => { o.tt = new Set(toks(o.title)); o.t = toks(o.title).concat(toks(o.title), toks(o.text)); o.w = w; kb.push(o); };
  LESSONS.forEach(l=>{
    l.html.split(/(?=<h3>)/).forEach((p,i)=>{
      if(htmlText(p).length < 30) return;
      const h = (p.match(/^<h3>(.*?)<\/h3>/)||[])[1];
      add({kind:"lecon", title:l.title + (h ? " — " + htmlText(h) : ""), html:p, text:htmlText(p), lesson:l.id}, i===0?1.15:1);
    });
  });
  FICHE.split(/(?=<div class="card">)/).filter(c=>c.startsWith('<div class="card">')).forEach(card=>{
    const h = htmlText((card.match(/<h3>(.*?)<\/h3>/)||[])[1]||"");
    add({kind:"fiche", title:"Fiche résumé — "+h, html:card, text:htmlText(card)}, 1.1);
  });
  FLASH.forEach(([q,a])=>add({kind:"flash", title:q, html:a, text:htmlText(a)}, 1.05));
  QB.forEach(q=>{
    const good = q.t==="qcm"?q.ch[q.a]:q.t==="vf"?(q.a?"Vrai":"Faux"):q.a[0];
    add({kind:"quiz", title:q.q, html:`<p><b>${esc(good)}</b></p><p>${q.e}</p>`, text:q.q+" "+good+" "+htmlText(q.e)}, 0.7);
  });
  EVAL.forEach(q=>{
    const c = q.t==="open" ? q.a : q.t==="qcm" ? q.o[q.a]+" "+(q.e||"") : q.t==="num" ? String(q.v).replace(".",",")+" "+q.u+" "+(q.e||"") : q.s.map(x=>x[0]+" "+(x[2]||"")).join(" ");
    add({kind:"eval", title:q.ex+" — "+q.q, html:"", text:c, ev:q.id}, 0.95);
  });
  const df = {};
  kb.forEach(d=>{ new Set(d.t).forEach(w=>df[w]=(df[w]||0)+1); });
  SR.idf = w => Math.log(1 + (kb.length - (df[w]||0) + .5) / ((df[w]||0) + .5));
  SR.avgLen = kb.reduce((s,d)=>s+d.t.length,0)/kb.length;
  SR.vocab = Object.keys(df);
  SR.kb = kb;
}
// Le dernier mot, s'il est en cours de frappe, trouve aussi les mots qui commencent pareil (« gir » → « giron »).
function search(query, n=5){
  if(!SR.kb) buildKB();
  const qt = [...new Set(toks(query))];
  if(!qt.length) return [];
  const last = low(query).split(/[^a-z0-9]+/).filter(Boolean).pop() || "";
  const extra = last.length >= 3 && !/\s$/.test(query) ? SR.vocab.filter(v=>v.startsWith(last) && !qt.includes(v)).slice(0,15) : [];
  const parts = qt.length + (extra.length ? 1 : 0);
  return SR.kb.map(d=>{
    const tf = {}; d.t.forEach(w=>tf[w]=(tf[w]||0)+1);
    const bm = w => { const f = tf[w]||0; return f ? SR.idf(w) * f*2.2 / (f + 1.2*(.25 + .75*d.t.length/SR.avgLen)) : 0; };
    let s = qt.reduce((a,w)=>a+bm(w),0) + extra.reduce((a,w)=>a+0.7*bm(w),0);
    const cover = (qt.filter(w=>d.tt.has(w)).length + (extra.some(w=>d.tt.has(w))?1:0)) / parts;
    return {d, s: s*d.w*(1 + cover)};
  }).filter(r=>r.s>0).sort((a,b)=>b.s-a.s).slice(0,n);
}

// ---------- page Recherche ----------
let SQ = "";
const SEARCH_SUGG = ["semelle filante","chaînage","linteau","AEV","solive","poutrelles","UPEC","corrosion galvanique","Lalibela","art pariétal","Tadao Ando","troglodyte"];
const KIND = {lecon:["📚","Leçons"], eval:["🗒️","Partiel blanc"], fiche:["📋","Fiche résumé"], flash:["🃏","Flashcards"], quiz:["🎯","Questions du quiz"]};
function searchPage(q){
  if(typeof q === "string") SQ = q;
  page(`<h1>🔎 Recherche</h1><p class="sub">Cherche dans les leçons, le partiel blanc, la fiche, les flashcards et le quiz. Astuce : <span class="kbd">Ctrl</span> + <span class="kbd">K</span> ouvre la recherche depuis n'importe où.</p>
  <input id="sq" class="search-in" type="search" placeholder="Ex : chaînage, allège, UPEC, Lalibela…" value="${esc(SQ)}" autocomplete="off" aria-label="Rechercher">
  <div id="sres"></div>`);
  const inp = $("#sq"); inp.focus(); inp.setSelectionRange(SQ.length, SQ.length);
  inp.addEventListener("input", () => { SQ = inp.value; drawResults(); });
  $("#sres").onclick = ev => {
    const s = ev.target.closest("[data-s]"); if(s){ SQ = s.dataset.s; inp.value = SQ; drawResults(); return; }
    const r = ev.target.closest("[data-go]"); if(!r) return;
    const [k, a, b] = JSON.parse(r.dataset.go);
    if(k==="lecon") openLesson(a, b); else if(k==="eval") go("eval", a); else if(k==="fiche") go("fiche");
  };
  drawResults();
}
function openLesson(id, section){
  go("cours", id);
  if(!section) return;
  const h = [...document.querySelectorAll(".lesson h3")].find(x => x.textContent.trim() === section);
  if(h) h.scrollIntoView({block:"start"});
}
function snippet(text, words, len=170){
  const L = low(text);
  let at = -1; for(const w of words){ const i = L.indexOf(w); if(i >= 0 && (at < 0 || i < at)) at = i; }
  const start = Math.max(0, at - 50), part = text.slice(start, start + len), lp = low(part);
  let html = "", i = 0;
  while(i < part.length){
    const w = words.find(w => lp.startsWith(w, i));
    if(w){ html += `<mark>${esc(part.slice(i, i + w.length))}</mark>`; i += w.length; } else { html += esc(part[i]); i++; }
  }
  return (start ? "… " : "") + html + (start + len < text.length ? " …" : "");
}
function drawResults(){
  const box = $("#sres"); if(!box) return;
  if(SQ.trim().length < 2){ box.innerHTML = `<p class="lbl" style="margin-top:16px">Recherches fréquentes :</p><div class="chips">${SEARCH_SUGG.map(s=>`<button class="chip" data-s="${esc(s)}">${esc(s)}</button>`).join("")}</div>`; return; }
  const hits = search(SQ, 60);
  const words = [...new Set(low(SQ).split(/[^a-z0-9]+/).filter(w => w.length >= 3 && !STOP.has(w)))];
  if(!hits.length){ box.innerHTML = `<div class="empty"><b>🤷</b>Aucun résultat pour « ${esc(SQ)} ». Essaie un autre mot.</div>`; return; }
  const limit = {lecon:6, eval:6, fiche:3, flash:4, quiz:5};
  box.innerHTML = `<p class="lbl" style="margin:14px 0 4px">${hits.length >= 60 ? "Plus de 60" : hits.length} résultat(s)</p>` + Object.keys(KIND).map(k => {
    const list = hits.filter(h => h.d.kind === k).slice(0, limit[k]); if(!list.length) return "";
    return `<h2>${KIND[k][0]} ${KIND[k][1]}</h2><div class="res-list">${list.map(({d}) => {
      const sec = d.title.split(" — ")[1];
      const target = k==="lecon" ? ["lecon", d.lesson, sec] : k==="eval" ? ["eval", d.ev] : k==="fiche" ? ["fiche"] : null;
      const head = `<b>${snippet(d.title, words, 200)}</b><span class="res-sn">${snippet(d.text, words)}</span>`;
      return target ? `<button class="res-item" data-go="${esc(JSON.stringify(target))}">${head}</button>`
        : `<details class="res-item"><summary>${head}</summary><div class="res-ans">${d.html}</div></details>`;
    }).join("")}</div>`;
  }).join("");
}
