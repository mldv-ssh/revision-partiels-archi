// Vérifie le contenu : questions, corrections, contrôle, générateurs, leçons.
// Usage : node tests/audit.js
const fs = require("fs"), path = require("path"), vm = require("vm");
const src = f => fs.readFileSync(path.join(__dirname, "..", "src", f), "utf8");
const ctx = {}; vm.createContext(ctx);
vm.runInContext("const esc = s => String(s);\n" + ["course.js","questions.js","evals.js","search.js"].map(src).join("\n;\n") +
  "\n;this.R={CATS,PARTS,LESSONS,FICHE,FLASH,QB,GENS,EVAL,EV_PARTS,EV_MAT,search,low}", ctx);
const {CATS,PARTS,LESSONS,FICHE,FLASH,QB,GENS,EVAL,EV_PARTS,EV_MAT,search} = ctx.R;
const pts = q => q.t==="vf"||q.t==="match" ? q.s.length : 1;
let err = 0; const bad = (m) => { err++; console.log("✗ " + m); };
const keys = new Set();
QB.forEach(q=>{
  if(!CATS[q.c]) bad("catégorie inconnue : " + q.q);
  if(!q.e) bad("sans correction : " + q.q);
  const k = q.c+"|"+q.q; if(keys.has(k)) bad("doublon : " + q.q); keys.add(k);
  if(q.t==="qcm" && (q.a<0 || q.a>=q.ch.length || new Set(q.ch).size!==q.ch.length)) bad("QCM invalide : " + q.q);
  if(q.t==="vf" && typeof q.a!=="boolean") bad("VF invalide : " + q.q);
  if(q.t==="in" && !q.a.length) bad("IN sans réponse : " + q.q);
});
Object.keys(CATS).forEach(c=>{ const n=QB.filter(q=>q.c===c).length; if(n<5) bad(`catégorie ${c} : seulement ${n} questions`); });
for(let i=0;i<400;i++) GENS.forEach((g,j)=>{ const q=g();
  if(!CATS[q.c]) bad("générateur "+j+" : catégorie");
  if(q.t==="qcm" && (q.ch.length<2 || new Set(q.ch).size!==q.ch.length)) bad("générateur "+j+" : choix "+JSON.stringify(q.ch));
  if(q.t==="in" && q.a.some(a=>/NaN|undefined/.test(a))) bad("générateur "+j+" : réponse "+q.a); });
const ids = new Set();
EVAL.forEach(q=>{
  if(ids.has(q.id)) bad("id contrôle en double : " + q.id); ids.add(q.id);
  if(!EV_PARTS[q.p] || !PARTS[EV_MAT[q.p]]) bad("partie inconnue : " + q.id);
  if(q.t==="vf" && q.s.some(x=>typeof x[1]!=="boolean")) bad("VF contrôle : " + q.id);
  if(q.t==="qcm" && (q.a<0||q.a>=q.o.length)) bad("QCM contrôle : " + q.id);
  if(q.t==="match" && q.s.some(s=>s[1]<0||s[1]>=q.choices.length)) bad("association : " + q.id);
  if(q.t==="num" && typeof q.v!=="number") bad("num : " + q.id);
  if(q.t==="open" && !q.a) bad("question ouverte sans correction : " + q.id);
});
LESSONS.forEach(l=>{ if(!CATS[l.cat] || CATS[l.cat].part!==l.part) bad("leçon " + l.id); if((l.html.match(/<div/g)||[]).length !== (l.html.match(/<\/div>/g)||[]).length) bad("balises div leçon " + l.id); });
["semelle filante","chaînage","linteau","UPEC","Lalibela","art pariétal","troglodyte","solive"].forEach(s=>{ if(!search(s,3).length) bad("recherche vide : " + s); });
Object.keys(PARTS).forEach(p=>{ if(!LESSONS.some(l=>l.part==p)) bad("matière sans leçon : "+p); });
console.log(`${LESSONS.length} leçons · ${QB.length} questions de quiz · ${GENS.length} générateurs · ${FLASH.length} flashcards · partiel blanc : ${EVAL.length} questions / ${EVAL.reduce((a,q)=>a+pts(q),0)} points`);
console.log(err ? `${err} problème(s)` : "✓ Tout est cohérent");
process.exit(err ? 1 : 0);
