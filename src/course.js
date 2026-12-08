// ================== MATIÈRES ET CATÉGORIES ==================
const PARTS = {1:"Bâtiment", 2:"Matériaux", 3:"Culture architecturale"};
const PART_ICON = {1:"🏗️", 2:"🧪", 3:"🏛️"};
const CATS = {
  fondations: {name:"Fondations & béton armé", icon:"🧱", part:1},
  chainage:   {name:"Chaînages",               icon:"⛓️", part:1},
  murs:       {name:"Les murs",                icon:"🏠", part:1},
  baies:      {name:"Baies : composition",     icon:"🪟", part:1},
  pose:       {name:"Pose & étanchéité des baies", icon:"🔧", part:1},
  plbois:     {name:"Planchers bois",          icon:"🪵", part:1},
  plbeton:    {name:"Planchers béton",         icon:"🏢", part:1},
  chauffant:  {name:"Plancher chauffant",      icon:"🔥", part:1},
  familles:   {name:"Familles de matériaux",   icon:"🧪", part:2},
  panneaux:   {name:"Panneaux & assemblages",  icon:"🪚", part:2},
  muraux:     {name:"Revêtements muraux",      icon:"🎨", part:2},
  sols:       {name:"Revêtements de sol",      icon:"🟫", part:2},
  prescription:{name:"Prescription",           icon:"📝", part:2},
  prehist:    {name:"Préhistoire & art",       icon:"🦬", part:3},
  grotte:     {name:"La grotte, 1er espace",   icon:"🕳️", part:3},
  lumiere:    {name:"La lumière",              icon:"💡", part:3},
  insitu:     {name:"In situ & troglodytes",   icon:"🏜️", part:3},
  excavee:    {name:"Architecture excavée & Lalibela", icon:"⛪", part:3},
};

// ================== SCHÉMAS ==================
// Empilement de couches (coupe) : [nom, épaisseur relative, couleur, détail]
function stack(layers, opt={}){
  const W = 420, x0 = 20, w = 210, unit = opt.unit || 15;
  let y = 14, g = "";
  layers.forEach(([name, h, col, det]) => {
    const hh = Math.max(14, h*unit);
    g += `<rect x="${x0}" y="${y}" width="${w}" height="${hh}" fill="${col}" stroke="currentColor" stroke-width="1"/>`;
    if(det === "tubes") for(let i=0;i<6;i++) g += `<circle cx="${x0+20+i*34}" cy="${y+hh/2}" r="5" fill="none" stroke="#ef4444" stroke-width="2.5"/>`;
    if(det === "stones") for(let i=0;i<12;i++) g += `<circle cx="${x0+10+i*17.5}" cy="${y+hh/2+(i%2?3:-3)}" r="${5+(i%3)}" fill="none" stroke="currentColor" stroke-width="1"/>`;
    if(det === "film") g += `<line x1="${x0}" y1="${y+hh/2}" x2="${x0+w}" y2="${y+hh/2}" stroke="#22d3ee" stroke-width="2" stroke-dasharray="6 3"/>`;
    g += `<line x1="${x0+w}" y1="${y+hh/2}" x2="${x0+w+18}" y2="${y+hh/2}" stroke="currentColor" stroke-width="1"/><text x="${x0+w+24}" y="${y+hh/2+4}" font-size="13" fill="currentColor">${name}</text>`;
    y += hh;
  });
  if(opt.levels){
    g += `<text x="${x0}" y="10" font-size="11" fill="#22c55e">${opt.levels[0]}</text>`;
  }
  return `<figure class="fig"><svg viewBox="0 0 ${W} ${y+14}" role="img" aria-label="${opt.title||"coupe"}" font-family="Segoe UI,sans-serif">${g}</svg>${opt.cap?`<figcaption>${opt.cap}</figcaption>`:""}</figure>`;
}

const FIG = {
semelle: `<figure class="fig"><svg viewBox="0 0 420 250" role="img" aria-label="Coupe d'une semelle filante" font-family="Segoe UI,sans-serif" font-size="12" fill="currentColor">
<rect x="0" y="70" width="420" height="180" fill="rgba(160,120,70,.12)"/><line x1="0" y1="70" x2="420" y2="70" stroke="currentColor"/><text x="6" y="64" font-size="11">terrain fini</text>
<rect x="175" y="20" width="50" height="150" fill="rgba(124,92,255,.25)" stroke="currentColor"/><text x="232" y="40">mur 20–25 cm</text>
<rect x="135" y="170" width="130" height="34" fill="rgba(150,150,170,.45)" stroke="currentColor"/><text x="272" y="192">semelle béton armé</text>
<g stroke="#ef4444" stroke-width="2"><line x1="145" y1="196" x2="255" y2="196"/></g>
<rect x="128" y="204" width="144" height="8" fill="rgba(150,150,170,.25)" stroke="currentColor" stroke-dasharray="3 2"/><text x="278" y="214" font-size="11">béton de propreté</text>
<circle cx="110" cy="196" r="8" fill="none" stroke="#22d3ee" stroke-width="2"/><text x="48" y="226" font-size="11">drain périphérique</text>
<line x1="200" y1="14" x2="200" y2="240" stroke="#22c55e" stroke-dasharray="8 3 2 3"/><text x="150" y="12" font-size="11" fill="#22c55e">mur centré sur la semelle</text>
<g stroke="currentColor"><line x1="135" y1="232" x2="265" y2="232"/><line x1="135" y1="227" x2="135" y2="237"/><line x1="265" y1="227" x2="265" y2="237"/></g><text x="152" y="248" font-size="11">largeur 40 à 60 cm</text>
<g stroke="currentColor"><line x1="40" y1="70" x2="40" y2="170"/><line x1="35" y1="70" x2="45" y2="70"/><line x1="35" y1="170" x2="45" y2="170"/></g><text x="46" y="125" font-size="11">hors-gel ≥ 50 cm</text>
</svg><figcaption>Coupe de principe d'une semelle filante : le mur est toujours centré sur la semelle.</figcaption></figure>`,

chainages: `<figure class="fig"><svg viewBox="0 0 420 260" role="img" aria-label="Les trois types de chaînage" font-family="Segoe UI,sans-serif" font-size="12" fill="currentColor">
<polygon points="60,110 210,30 360,110" fill="none" stroke="currentColor"/>
<rect x="60" y="110" width="300" height="130" fill="rgba(150,150,170,.12)" stroke="currentColor"/>
<g stroke="#ef4444" stroke-width="6" stroke-linecap="round"><line x1="60" y1="110" x2="210" y2="30"/><line x1="210" y1="30" x2="360" y2="110"/></g>
<g stroke="#f59e0b" stroke-width="8"><line x1="60" y1="110" x2="360" y2="110"/><line x1="60" y1="175" x2="360" y2="175"/></g>
<g stroke="#22d3ee" stroke-width="8"><line x1="64" y1="110" x2="64" y2="240"/><line x1="356" y1="110" x2="356" y2="240"/></g>
<rect x="150" y="190" width="50" height="50" fill="none" stroke="currentColor"/><rect x="250" y="125" width="60" height="38" fill="none" stroke="currentColor"/>
<text x="250" y="60" fill="#ef4444">chaînage incliné (rampant)</text>
<text x="132" y="104" fill="#f59e0b">chaînage horizontal (arase)</text>
<text x="100" y="170" fill="#f59e0b">chaînage horizontal (plancher)</text>
<text x="368" y="200" fill="#22d3ee">vertical</text><text x="8" y="200" fill="#22d3ee">vertical</text>
</svg><figcaption>Horizontal = ceinture (planchers et arase) · vertical = angles · incliné = pignon de plus de 1,50 m.</figcaption></figure>`,

baie: `<figure class="fig"><svg viewBox="0 0 420 300" role="img" aria-label="Éléments d'une baie en élévation" font-family="Segoe UI,sans-serif" font-size="12" fill="currentColor">
<rect x="40" y="10" width="260" height="280" fill="rgba(150,150,170,.12)" stroke="currentColor"/>
<line x1="40" y1="10" x2="300" y2="10" stroke="currentColor" stroke-width="3"/><text x="44" y="24" font-size="11">plafond</text>
<rect x="100" y="70" width="140" height="150" fill="rgba(34,211,238,.18)" stroke="currentColor"/>
<rect x="80" y="52" width="180" height="18" fill="rgba(245,158,11,.55)" stroke="currentColor"/>
<rect x="92" y="220" width="156" height="10" fill="rgba(124,92,255,.6)" stroke="currentColor"/>
<line x1="170" y1="70" x2="170" y2="220" stroke="currentColor"/>
<g fill="none" stroke="currentColor" stroke-width="1"><line x1="300" y1="61" x2="318" y2="61"/><line x1="300" y1="225" x2="318" y2="225"/><line x1="300" y1="30" x2="318" y2="30"/><line x1="300" y1="260" x2="318" y2="260"/></g>
<text x="322" y="65">linteau</text><text x="322" y="34">retombée</text><text x="322" y="229">appui (pente ≥ 10 %)</text><text x="322" y="264">allège</text>
<line x1="100" y1="140" x2="70" y2="140" stroke="currentColor"/><text x="2" y="132" font-size="11">jambage</text><text x="2" y="146" font-size="11">(tableau)</text>
<g stroke="#22c55e"><line x1="270" y1="230" x2="270" y2="290"/><line x1="265" y1="230" x2="275" y2="230"/><line x1="265" y1="290" x2="275" y2="290"/></g><text x="200" y="285" font-size="11" fill="#22c55e">0,80–1,10 m</text>
<text x="132" y="150" font-size="11">vitrage</text>
</svg><figcaption>Les 6 éléments de l'encadrement : linteau, jambages, appui, feuillure (retrait pour le dormant), retombée, allège.</figcaption></figure>`,

etancheite: `<figure class="fig"><svg viewBox="0 0 420 170" role="img" aria-label="Trois niveaux d'étanchéité autour d'une baie" font-family="Segoe UI,sans-serif" font-size="12" fill="currentColor">
<rect x="10" y="40" width="400" height="80" fill="rgba(150,150,170,.1)" stroke="currentColor"/>
<rect x="10" y="40" width="130" height="80" fill="rgba(34,211,238,.25)"/><rect x="140" y="40" width="140" height="80" fill="rgba(245,158,11,.22)"/><rect x="280" y="40" width="130" height="80" fill="rgba(124,92,255,.25)"/>
<text x="20" y="30">EXTÉRIEUR</text><text x="318" y="30">INTÉRIEUR</text>
<text x="22" y="70" font-weight="700">1 · l'eau</text><text x="22" y="90" font-size="11">joint mastic,</text><text x="22" y="104" font-size="11">compriband, EPDM</text>
<text x="152" y="70" font-weight="700">2 · le drainage</text><text x="152" y="90" font-size="11">évacue l'eau infiltrée,</text><text x="152" y="104" font-size="11">absorbe les mouvements</text>
<text x="290" y="70" font-weight="700">3 · air + vapeur</text><text x="290" y="90" font-size="11">bande collée reliée</text><text x="290" y="104" font-size="11">au pare-vapeur</text>
<text x="70" y="150" font-size="11">« Dehors on arrête l'eau · au centre on évacue · dedans on bloque l'air »</text>
</svg></figure>`,

appui: `<figure class="fig"><svg viewBox="0 0 420 200" role="img" aria-label="Profil d'un appui de baie" font-family="Segoe UI,sans-serif" font-size="12" fill="currentColor">
<polygon points="40,70 300,70 300,95 340,95 340,110 80,130 80,150 40,150" fill="rgba(150,150,170,.3)" stroke="currentColor"/>
<rect x="250" y="20" width="40" height="50" fill="rgba(34,211,238,.25)" stroke="currentColor"/><text x="300" y="40">menuiserie (dormant)</text>
<rect x="240" y="55" width="10" height="15" fill="#f59e0b"/><text x="160" y="50" fill="#f59e0b">rejingot</text>
<line x1="300" y1="95" x2="80" y2="113" stroke="#22c55e" stroke-width="2"/><text x="120" y="96" fill="#22c55e" font-size="11">pente ≥ 10 % vers l'extérieur</text>
<path d="M60 130 q4 8 8 0" fill="none" stroke="#ef4444" stroke-width="2"/><text x="10" y="180" fill="#ef4444">goutte d'eau (coupe la capillarité)</text>
<text x="10" y="64" font-size="11">EXTÉRIEUR ←</text><text x="345" y="125" font-size="11">→ INTÉRIEUR</text><text x="10" y="128" font-size="11">nez</text>
</svg><figcaption>Pente ≥ 10 % = 1 cm pour 10 cm. L'eau part toujours vers l'extérieur.</figcaption></figure>`,

poutrelles: `<figure class="fig"><svg viewBox="0 0 420 170" role="img" aria-label="Coupe d'un plancher poutrelles-hourdis" font-family="Segoe UI,sans-serif" font-size="12" fill="currentColor">
<rect x="20" y="30" width="300" height="22" fill="rgba(150,150,170,.45)" stroke="currentColor"/>
<line x1="20" y1="42" x2="320" y2="42" stroke="#ef4444" stroke-dasharray="10 4"/>
<g fill="rgba(245,158,11,.35)" stroke="currentColor">
<path d="M40 52 h70 v40 h-70 z M145 52 h70 v40 h-70 z M250 52 h70 v40 h-70 z"/></g>
<g fill="rgba(150,150,170,.8)" stroke="currentColor"><path d="M118 52 h20 v40 h8 v8 h-36 v-8 h8 z"/><path d="M223 52 h20 v40 h8 v8 h-36 v-8 h8 z"/></g>
<text x="326" y="36">dalle de compression</text><text x="326" y="50" font-size="11">4–5 cm + treillis</text>
<text x="326" y="80">entrevous (hourdis)</text>
<line x1="128" y1="100" x2="128" y2="125" stroke="currentColor"/><text x="90" y="140">poutrelle préfabriquée</text>
<g stroke="currentColor"><line x1="128" y1="150" x2="233" y2="150"/><line x1="128" y1="145" x2="128" y2="155"/><line x1="233" y1="145" x2="233" y2="155"/></g><text x="150" y="166" font-size="11">entraxe ≈ 60 cm</text>
</svg><figcaption>« 16 + 4 » = 16 cm d'entrevous + 4 cm de dalle de compression.</figcaption></figure>`,

tremie: `<figure class="fig"><svg viewBox="0 0 420 230" role="img" aria-label="Plan d'un solivage avec trémie" font-family="Segoe UI,sans-serif" font-size="12" fill="currentColor">
<rect x="20" y="20" width="300" height="190" fill="none" stroke="currentColor" stroke-width="6"/>
<g stroke="currentColor" stroke-width="5">
<line x1="50" y1="20" x2="50" y2="210"/><line x1="90" y1="20" x2="90" y2="210"/><line x1="290" y1="20" x2="290" y2="210"/></g>
<g stroke="#f59e0b" stroke-width="10"><line x1="130" y1="20" x2="130" y2="210"/><line x1="250" y1="20" x2="250" y2="210"/></g>
<g stroke="#ef4444" stroke-width="7"><line x1="130" y1="80" x2="250" y2="80"/><line x1="130" y1="160" x2="250" y2="160"/></g>
<g stroke="currentColor" stroke-width="5"><line x1="170" y1="20" x2="170" y2="80"/><line x1="210" y1="20" x2="210" y2="80"/><line x1="170" y1="160" x2="170" y2="210"/><line x1="210" y1="160" x2="210" y2="210"/></g>
<rect x="135" y="85" width="110" height="70" fill="rgba(34,211,238,.15)"/><text x="160" y="125">TRÉMIE</text>
<text x="328" y="40" fill="#f59e0b">solives doublées</text><text x="328" y="84" fill="#ef4444">chevêtres</text><text x="328" y="128">solives coupées</text><text x="328" y="142">(boiteuses)</text><text x="328" y="200" font-size="11">entraxe 40–60 cm</text>
</svg><figcaption>L'enchevêtrure = solives doublées + chevêtres + solives coupées autour de la trémie.</figcaption></figure>`,

grotte: `<figure class="fig"><svg viewBox="0 0 420 170" role="img" aria-label="Les trois zones d'une grotte" font-family="Segoe UI,sans-serif" font-size="12" fill="currentColor">
<defs><linearGradient id="gl" x1="0" x2="1"><stop offset="0" stop-color="#fde68a" stop-opacity=".8"/><stop offset=".5" stop-color="#7c5cff" stop-opacity=".25"/><stop offset="1" stop-color="#000" stop-opacity=".7"/></linearGradient></defs>
<path d="M10 40 Q60 20 120 30 Q200 0 260 40 Q320 60 360 70 Q400 75 410 85 Q400 100 360 105 Q300 120 260 140 Q180 160 120 140 Q60 150 10 130 Z" fill="url(#gl)" stroke="currentColor"/>
<text x="22" y="92" font-weight="700" fill="#1f2937">Porche</text><text x="18" y="108" font-size="10" fill="#1f2937">habitat · lumière</text>
<text x="160" y="85" font-weight="700">Grande salle</text><text x="150" y="101" font-size="10">transition · volume</text>
<text x="300" y="92" font-weight="700" fill="#fff">Profondeur</text>
<text x="10" y="166" font-size="11">☀ lumière ───────────────────────────────→ obscurité · rituel · art pariétal</text>
</svg></figure>`,
};

const FIG_COMPLEXE = stack([["Revêtement (carrelage, parquet…)",1,"rgba(124,92,255,.5)"],["Chape",2.6,"rgba(150,150,170,.45)"],["Isolant",3,"rgba(245,158,11,.35)"],["Structure (dalle) : calculée par le BET",4,"rgba(150,150,170,.75)"]],{cap:"Niveau fini − niveau brut = épaisseur du complexe de sol. Ex. : isolant 6 + chape 5 + carrelage 1 = 12 cm.",title:"complexe de sol"});
const FIG_DALLAGE = stack([["Dalle béton armé · 12 à 20 cm",3.2,"rgba(150,150,170,.6)"],["Film polyane (humidité)",0.9,"rgba(34,211,238,.15)","film"],["Isolant · ≈ 10 cm",2.4,"rgba(245,158,11,.35)"],["Lit de sable · ≈ 5 cm",1.3,"rgba(253,230,138,.35)"],["Hérisson · ≈ 15 cm",3,"rgba(160,120,70,.2)","stones"]],{cap:"Le dallage sur terre-plein repose directement sur le sol : c'est le sol qui porte.",title:"dallage"});
const FIG_CHAUFFANT = stack([["Revêtement (carrelage, pierre…)",1,"rgba(124,92,255,.5)"],["Chape + tubes PER (eau 30–40 °C)",3,"rgba(150,150,170,.45)","tubes"],["Isolant (renvoie la chaleur vers le haut)",2.2,"rgba(245,158,11,.35)"],["Dalle porteuse",3,"rgba(150,150,170,.75)"]],{cap:"Tubes espacés de 10 à 20 cm · un circuit par pièce · bande périphérique le long des murs · 8 à 12 cm à prévoir.",title:"plancher chauffant"});

// ================== LEÇONS ==================
const LESSONS = [
// ================================================================= BÂTIMENT
{id:"b1", part:1, cat:"fondations", title:"Les fondations", html:`
<p>Un architecte d'intérieur ne calcule pas la structure, mais il doit savoir <b>lire un plan de structure</b>, repérer les <b>éléments porteurs</b> et parler le même langage que le bureau d'études ou l'entreprise de gros œuvre.</p>
<h3>Le sol, premier partenaire</h3>
<p>Une construction transmet au sol des <b>charges verticales et horizontales</b>. Le sol doit les supporter <b>sans tassement notable</b> : c'est le rôle de l'<b>étude géotechnique</b>.</p>
<div class="box def"><b class="t">📘 Bon sol (sol d'assise)</b>Couche assez résistante pour recevoir les fondations. Sa profondeur est donnée par l'étude géotechnique.</div>
<div class="box def"><b class="t">📘 Profondeur hors-gel</b>Profondeur à laquelle le sol ne risque plus de <b>gonfler sous l'effet du gel</b> (ce qui soulèverait les fondations). Elle varie selon l'<b>altitude</b> et le <b>département</b>, et se mesure depuis le <b>terrain fini</b>.</div>
<div class="box def"><b class="t">📘 Les fondations</b>L'<b>interface entre l'ouvrage et le sol</b> : elles reportent au sol toutes les charges. Elles supportent le poids de la construction et résistent au <b>vent</b> et aux <b>déformations du sol</b>. Leur type dépend de la nature du sol, de la structure porteuse et des charges.</div>
<h3>Les 3 familles de fondations</h3>
<table class="t"><tr><th>Famille</th><th>Profondeur</th><th>Exemples</th></tr>
<tr><td><b>Superficielles</b></td><td>bon sol proche de la surface (moins de 3 m)</td><td>semelle isolée, semelle filante, radier</td></tr>
<tr><td><b>Semi-profondes</b></td><td>entre <b>2 et 6 m</b></td><td>puits (section carrée, rectangulaire ou circulaire), plots, reliés par des <b>longrines</b></td></tr>
<tr><td><b>Profondes</b></td><td>au-delà de <b>6 m</b> (bon sol à plus de 3 m sous l'ouvrage)</td><td>pieux, micropieux, barrettes, puisards</td></tr></table>
<h3>Les fondations superficielles</h3>
<p>Elles transmettent au sol une <b>charge surfacique</b>.</p>
<table class="t"><tr><th>Type</th><th>Sous…</th><th>Charge</th></tr>
<tr><td><b>Semelle isolée</b></td><td>un poteau</td><td>ponctuelle</td></tr>
<tr><td><b>Semelle filante</b></td><td>un mur porteur</td><td>linéaire</td></tr>
<tr><td><b>Radier</b></td><td>tout le bâtiment (dalle continue)</td><td>sol peu portant ou fortes charges</td></tr></table>
${FIG.semelle}
<div class="box warn"><b class="t">⚠️ Règle clé</b>Le mur est <b>toujours centré</b> sur la semelle filante : pression homogène sur le sol, pas de <b>tassements différentiels</b>.</div>
<ul><li>Mur de <b>20 à 25 cm</b>, semelle de <b>20 cm</b> d'épaisseur minimum.</li>
<li>Largeur de semelle : <b>40 à 60 cm</b> (60 à 80 cm en zone de gel, jusqu'à 90–100 cm en gel sévère).</li>
<li>Profondeur minimum : <b>50 cm</b>.</li>
<li>Un <b>drain périphérique</b> protège l'ouvrage des eaux de ruissellement.</li></ul>
<h3>Semi-profondes et profondes</h3>
<p><b>Semi-profondes</b> (2 à 6 m) : puits courts, plots ou tranchées profondes reliés par des <b>longrines</b>. On les choisit quand le bon sol est trop bas pour des semelles, mais trop proche pour justifier le coût de fondations profondes.</p>
<p><b>Profondes</b> : sol de surface trop mou ou instable, <b>charges très importantes</b> (immeuble, pont), ou bon sol à plus de 3 m. Le <b>pieu</b> travaille par sa <b>pointe</b> et par <b>frottement latéral</b>.</p>
<div class="box tip"><b class="t">✅ À retenir</b>Le type de fondation est toujours adapté à la résistance du sol · dans tous les cas, les charges doivent être <b>centrées</b> sur les fondations.</div>
<h3>Coffrage, béton et armatures</h3>
<div class="box def"><b class="t">📘 Coffrage</b>Moule <b>provisoire ou permanent</b> qui contient le béton frais jusqu'à ce qu'il durcisse. Rôles : <b>mise en forme</b>, <b>maintien</b> (poussée du béton liquide), <b>étanchéité</b> (le béton ne fuit pas).</div>
<ul><li><b>Bois</b> (planches, contreplaqué) : petits et moyens chantiers.</li>
<li><b>Métal (banches)</b> : voiles et murs béton des grands chantiers, réutilisables.</li>
<li><b>Perdu</b> : reste en place, ex. blocs polystyrène = coffrage isolant.</li></ul>
<div class="box def"><b class="t">📘 Le béton</b>Ciment + sable + granulats (gravillons) + eau (+ adjuvants). Règle « <b>1, 2, 3</b> » : 1 volume de ciment, 2 de sable, 3 de gravillons et ½ volume d'eau.</div>
<div class="box def"><b class="t">📘 Armatures</b>Barres d'acier en cages ou en <b>treillis soudés</b>, liées par des ligatures. L'<b>acier apporte la résistance à la traction</b> qui manque au béton. <b>2 HA12</b> = 2 barres <b>Haute Adhérence</b> de <b>12 mm</b> de diamètre.</div>
<p>Familles d'aciers : ronds lisses, ronds à béton, haute adhérence, nervurés, crénelés. Norme <b>NF EN 10080</b>.</p>
<p><b>Enrobage</b> : épaisseur de béton entre l'armature et le coffrage (<b>2 à 3 cm</b>). <b>Béton de propreté</b> : fine couche coulée avant la semelle pour assainir le fond de fouille.</p>
`},
{id:"b2", part:1, cat:"chainage", title:"Le chaînage", html:`
<div class="box def"><b class="t">📘 Chaînage</b>Élément de structure en <b>béton armé</b> (acier + béton) qui <b>solidarise les murs, les planchers et les fondations</b> pour assurer la stabilité et la cohésion du bâtiment.</div>
<div class="analogy">« Le chaînage est le squelette en acier noyé dans le béton qui assure la cohésion d'une maison. »</div>
<h3>Les 3 types de chaînage</h3>
${FIG.chainages}
<table class="t"><tr><th>Type</th><th>Où ?</th><th>Évite…</th></tr>
<tr><td><b>Horizontal</b> (« ceinture »)</td><td>Fait le tour des murs porteurs au niveau des <b>planchers</b> et au sommet des murs (<b>arase</b>)</td><td>l'<b>effet tonneau</b> : le mur gonfle sous les charges</td></tr>
<tr><td><b>Vertical</b></td><td>Aux <b>angles</b>, liaisons avec poteaux et refends, montants des grandes ouvertures, et tous les <b>3 à 5 m</b> dans les murs longs</td><td>l'<b>effet pagode</b> : les angles se soulèvent et fissurent</td></tr>
<tr><td><b>Incliné</b> (rampant)</td><td>Ferraille le <b>pignon</b> : obligatoire si la hauteur sous pointe dépasse <b>1,50 m</b> (2 filants de 10 mm)</td><td>—</td></tr></table>
<div class="box tip"><b class="t">🧠 Moyen mnémotechnique</b>Ton<b>neau</b> = cerclé à l'<b>horizontale</b> (comme un vrai tonneau) · <b>Pa</b>gode = les <b>angles</b> qui se relèvent (les toits de pagode remontent aux coins).</div>
<h3>Les règles essentielles</h3>
<ul><li><b>Liaison</b> : chaque chaînage est relié aux autres (horizontaux, verticaux, inclinés) <b>et aux semelles</b>, avant le coulage.</li>
<li><b>Continuité</b> : un chaînage n'est <b>jamais interrompu</b> (attention aux pannes de charpente sur le pignon).</li>
<li><b>Rôle parasismique</b> : résiste aux séismes, vents forts, mouvements du sol (<b>Eurocode 8</b>).</li>
<li><b>Réglementaire</b> : imposé par les normes, notamment en zone sismique.</li></ul>
<h3>Les chiffres</h3>
<ul><li>Section minimale du chaînage horizontal : <b>15 × 15 cm</b>, <b>4 fers de 8 ou 10 mm</b> (parfois 12), espacés de 20 cm au plus.</li>
<li>Recouvrement des fers : au moins <b>60 fois le diamètre</b>.</li></ul>
<div class="box ex"><b class="t">🛠️ Exemple de calcul</b>Fers de 10 mm → recouvrement = 60 × 10 = <b>600 mm = 60 cm</b>.</div>
<div data-widget="recouv"></div>
<h3>Le chaînage des baies</h3>
<p>Une baie apporte <b>lumière</b>, <b>ventilation</b> et <b>circulation</b>… mais <b>toute baie fragilise un mur</b> : elle interrompt sa continuité porteuse.</p>
<p>Le chaînage des baies sert à : 1) <b>transférer les charges</b> vers les parties solides, 2) <b>éviter les fissures</b> au-dessus des ouvertures, 3) assurer la <b>stabilité</b> de la maçonnerie, 4) résister aux <b>efforts horizontaux</b> (vent, séisme).</p>
<p>Chaînage périphérique d'une baie : <b>linteau</b> (au-dessus), <b>appui</b> (en bas), <b>tableaux</b> (retours verticaux sur les côtés).</p>
`},
{id:"b3", part:1, cat:"murs", title:"Les murs : fonctions et classements", html:`
<div class="box def"><b class="t">📘 Mur</b>Structure <b>solide et verticale</b> en maçonnerie (pierres, briques, parpaings) ou en béton, qui sert à <b>délimiter, séparer ou protéger</b> un espace. Il cumule presque toujours plusieurs fonctions.</div>
<h3>Les 5 fonctions du mur</h3>
<table class="t"><tr><th>Fonction</th><th>Rôle</th></tr>
<tr><td><b>1. Porter</b> (mécanique)</td><td>Reprend le poids des planchers, de la toiture, des poutres jusqu'aux fondations : la « colonne vertébrale ».</td></tr>
<tr><td><b>2. Protéger</b> (enveloppe)</td><td>Contre la pluie, le vent, la chaleur, le froid.</td></tr>
<tr><td><b>3. Séparer</b></td><td>Cloisonne les espaces intérieurs.</td></tr>
<tr><td><b>4. Confort</b></td><td><b>Thermique</b> (déperditions / surchauffes), <b>acoustique</b> (bruits), <b>hygrométrique</b> (pierre, terre, brique régulent l'humidité).</td></tr>
<tr><td><b>5. Esthétique</b></td><td>Volumes, jeux d'ombre et de lumière, style, ambiance : la façade est le visage du bâtiment.</td></tr></table>
<h3>Grille n°1 — le rôle structurel</h3>
<table class="t"><tr><th>Mur</th><th>Définition</th></tr>
<tr><td><b>Porteur</b></td><td>Supporte les charges (toiture, étages) et les transmet aux fondations.</td></tr>
<tr><td><b>Refend</b></td><td>Mur porteur <b>obligatoirement intérieur</b>. Rigidifie la structure, participe au contreventement. Souvent en béton armé.</td></tr>
<tr><td><b>Façade</b></td><td>Paroi verticale <b>extérieure</b> qui sépare l'intérieur de l'extérieur. Porteuse ou non.</td></tr>
<tr><td><b>Cloison</b></td><td>Paroi intérieure <b>non porteuse</b> (placo, briques creuses, panneaux bois).</td></tr>
<tr><td><b>Soutènement</b></td><td>Retient une masse de <b>terre</b> en pente (béton, pierre, gabions), résiste à la poussée horizontale. Nécessite un <b>drainage</b>.</td></tr>
<tr><td><b>Mitoyenneté</b></td><td>Appartient <b>pour moitié</b> à chacun des deux voisins.</td></tr></table>
<div class="box warn"><b class="t">⚠️ Point de vigilance</b>Un mur porteur ou de refend ne se supprime <b>jamais sans étude structurelle</b>, et le plus souvent avec une <b>compensation</b> (poutre, IPN). À vérifier avant toute ouverture ou dépose de cloison.</div>
<h3>Grille n°2 — la position</h3>
<p><b>Extérieur</b> (protection, isolation, étanchéité) · <b>intérieur</b> (refend ou cloison) · <b>soubassement</b> (partie basse, souvent enterrée, résiste à l'humidité, drainage) · <b>mitoyen</b> (sépare deux propriétés).</p>
<h3>Grille n°3 — le mode constructif</h3>
<table class="t"><tr><th>Mode</th><th>À retenir</th></tr>
<tr><td><b>Maçonnerie ancienne</b></td><td>Pierre, terre, bauge. Deux parements + blocage central, liés à la <b>chaux</b> ou à la terre. Robuste, <b>respirant</b>, bonne inertie. <b>Bannir le ciment</b> en rénovation (il bloque l'humidité et détruit la pierre).</td></tr>
<tr><td><b>Maçonnerie traditionnelle</b></td><td><b>Brique</b> (terre argileuse cuite, ≈ 22 × 11 × 5 cm) ou <b>parpaing</b> = bloc béton manufacturé (≈ 50 × 20 × 20 cm), produit en masse dès les années 1950.</td></tr>
<tr><td><b>Béton armé</b></td><td>Coulé dans des <b>banches</b> avec armatures, ou <b>prémurs</b> préfabriqués. Collectif et tertiaire. Né vers 1850, essor en 1945.</td></tr>
<tr><td><b>Ossature bois</b></td><td>Légère, écologique, performante. Montants + isolant + placo, souvent bardage + pare-pluie + lame d'air ventilée.</td></tr>
<tr><td><b>Ossature métallique</b></td><td>Poteaux et poutres en acier galvanisé. Rapide, grandes portées vitrées, résiste aux insectes. Mais <b>pont thermique</b> (ITE obligatoire) et sensible au <b>feu</b>.</td></tr>
<tr><td><b>Innovants</b></td><td><b>Béton cellulaire</b> (siporex : sable, chaux, ciment, eau, poudre d'aluminium), <b>bloc coffrant isolant</b> (BCI : coffrage perdu + isolation), paille, chanvre (isolants, murs respirants).</td></tr></table>
<div class="box ex"><b class="t">🛠️ Lire un mur avec les 3 grilles</b>« Un mur de <b>refend</b> (rôle) · <b>intérieur</b> (position) · en <b>béton armé</b> (mode constructif). »</div>
<h3>Lexique</h3>
<p><b>Contreventement</b> : rigidifie contre les efforts horizontaux (vent, séisme) · <b>Poussée horizontale</b> : force latérale d'un sol retenu · <b>Inertie thermique</b> : stocker puis restituer la chaleur · <b>Prémur</b> : élément préfabriqué en béton armé complété sur chantier · <b>Bardage</b> : revêtement extérieur rapporté · <b>Étanchéité</b> : empêche le passage de l'eau ou de l'air.</p>
`},
{id:"b4", part:1, cat:"baies", title:"Les baies : définition, composition, vitrage", html:`
<div class="box def"><b class="t">📘 Baie</b>Ouverture pratiquée dans un mur ou une cloison pour le passage de la <b>lumière</b>, de l'<b>air</b> ou des <b>personnes</b>. Elle reçoit un ouvrant (porte, fenêtre, porte-fenêtre, châssis fixe) ou reste libre (arcade, passage, niche).</div>
<h3>Les formes d'ouverture</h3>
<table class="t"><tr><th>Ouverture</th><th>Principe</th></tr>
<tr><td><b>À la française</b></td><td>1, 2 ou 3 vantaux, ouvrant vers l'<b>intérieur</b></td></tr>
<tr><td><b>À l'anglaise</b></td><td>1 ou 2 vantaux, ouvrant vers l'<b>extérieur</b></td></tr>
<tr><td>Coulissante / accordéon</td><td>translation horizontale (ou verticale à guillotine) / panneaux repliés</td></tr>
<tr><td>Pivotante</td><td>axe vertical</td></tr>
<tr><td>À soufflet · basculante</td><td>axe horizontal</td></tr>
<tr><td><b>Oscillo-battante</b></td><td>axe vertical <b>et</b> horizontal</td></tr>
<tr><td>À l'italienne / à la canadienne</td><td>projetée vers l'extérieur / vers l'intérieur</td></tr>
<tr><td>À l'australienne</td><td>1 vantail intérieur + 1 vantail extérieur</td></tr></table>
<h3>Les 6 éléments de l'encadrement</h3>
${FIG.baie}
<table class="t"><tr><th>Élément</th><th>Définition et chiffres</th></tr>
<tr><td><b>Linteau</b></td><td>Élément horizontal <b>au-dessus</b> de la baie : reprend les charges du mur et les reporte sur les jambages. Béton armé, acier, bois, préfabriqué. Dépasse d'<b>au moins 20 cm</b> de chaque côté.</td></tr>
<tr><td><b>Jambages</b></td><td>Montants verticaux de chaque côté : appuis du linteau, liaison avec le dormant. D'aplomb, protégés de l'humidité.</td></tr>
<tr><td><b>Appui de baie</b></td><td>Partie <b>basse</b> (seuil pour une porte) : écoule l'eau vers l'extérieur. Pente <b>≥ 10 %</b>, <b>goutte d'eau</b> en sous-face.</td></tr>
<tr><td><b>Feuillure</b></td><td>Retrait dans le contour de la baie pour recevoir le <b>dormant</b>. Profondeur 20–25 mm, largeur 10–15 mm.</td></tr>
<tr><td><b>Retombée</b></td><td>Partie de mur entre le <b>linteau et le plafond</b>.</td></tr>
<tr><td><b>Allège</b></td><td>Partie pleine <b>sous la fenêtre</b>, entre le sol fini et le bas de la baie : <b>0,80 à 1,10 m</b> pour une fenêtre, <b>inexistante</b> pour une porte-fenêtre.</td></tr></table>
<p><b>Pièce d'appui</b> : traverse inférieure du dormant d'une croisée. Autres mots : <b>tableau</b>, <b>trumeau</b> (mur entre deux baies), <b>meneau</b>, <b>embrasure</b>, <b>ébrasement</b>, <b>chambranle</b>, <b>écoinçon</b>, <b>arrière-voussure</b>.</p>
<h3>Fonctions et sécurité</h3>
<p>Une fenêtre a les mêmes fonctions qu'une porte (stabilité, feu, étanchéité, thermique, acoustique, intrusion, passage) <b>plus la protection contre les chutes</b>.</p>
<div class="box warn"><b class="t">⚠️ Réglementation garde-corps</b>Aux étages, une fenêtre dont l'allège fait <b>moins de 0,90 m</b> doit avoir une barre d'appui et une protection jusqu'à <b>au moins 1 m</b> du plancher.</div>
<h3>Le vitrage</h3>
<ul><li><b>Simple vitrage</b> : une seule couche de verre, faible isolation.</li>
<li><b>Double vitrage</b> : 2 verres + lame d'air ou de gaz (<b>argon</b>, krypton). Mieux thermique et phonique.</li>
<li><b>Triple vitrage</b> : 3 verres, 2 lames de gaz : climats très froids.</li></ul>
<h3>Le classement A·E·V</h3>
<table class="t"><tr><th>Lettre</th><th>Mesure</th><th>Échelle</th></tr>
<tr><td><b>A</b></td><td>Perméabilité à l'<b>air</b></td><td>1 à 4</td></tr>
<tr><td><b>E</b></td><td>Étanchéité à l'<b>eau</b></td><td>1A à 9A (B = sous avancée de toit)</td></tr>
<tr><td><b>V</b></td><td>Résistance au <b>vent</b></td><td>pression 1 à 5 + déformation A à C (A = plus déformable)</td></tr></table>
<p>Plus l'indice est <b>élevé</b>, plus la fenêtre est performante. Le choix dépend de l'<b>exposition</b> et de la <b>hauteur</b> (moins de 6 m = exposition faible… 50–100 m = extrême). Norme <b>FD DTU 36-5</b>.</p>
<h3>Labels et marquages</h3>
<ul><li><b>NF, QB, CSTB</b> : qualité et niveau AEV minimal. <b>CEKAL</b> : vitrage isolant. <b>NF Fenêtres Bois</b> / <b>CTB</b> : fenêtres bois.</li>
<li><b>Marquage CE</b> : pas une certification, mais un « <b>passeport européen</b> » obligatoire.</li>
<li><b>Acotherm</b> : acoustique <b>AC1 à AC4</b> et thermique <b>Th1 à Th11</b> (plus c'est élevé, mieux c'est).</li></ul>
`},
{id:"b5", part:1, cat:"pose", title:"Mise en œuvre des baies : pose, étanchéité, appuis", html:`
<h3>Les 3 poses traditionnelles</h3>
<table class="t"><tr><th>Pose</th><th>Principe</th><th>+ / −</th></tr>
<tr><td><b>En feuillure</b></td><td>La menuiserie s'encastre dans une feuillure du tableau. La plus classique en maçonnerie traditionnelle.</td><td>+ résistance, protection vent et pluie · − à prévoir dès la maçonnerie</td></tr>
<tr><td><b>En tunnel</b></td><td>Dans l'épaisseur du mur, <b>sans feuillure</b>, fixée par pattes ou vis dans les tableaux. Murs anciens, bois, métal.</td><td>+ neutralité thermique · − étanchéité plus délicate</td></tr>
<tr><td><b>En applique</b> extérieure</td><td>Contre le <b>nu extérieur</b> du mur. Courante avec isolation intérieure.</td><td>+ continuité de l'isolation · − pont thermique si mal traité</td></tr></table>
<p>Pose traditionnelle = <b>scellement humide</b> (au mortier). Prise de cotes : en feuillure → largeur, hauteur et profondeur de fond de feuillure ; en tunnel/applique → à l'intérieur du tableau.</p>
<h3>Précadre et bloc-baie</h3>
<div class="box def"><b class="t">📘 Précadre</b>Cadre intermédiaire posé au gros œuvre ; la menuiserie vient s'y clipser. Mur → précadre → dormant. + rapide, précis, étanche, idéal avec ITE · − plus cher, système propriétaire, réservé au <b>neuf</b>.</div>
<div class="box def"><b class="t">📘 Bloc-baie</b>Encadrement d'un seul tenant (linteau + tableaux + seuil) scellé avec la maçonnerie. Désigne aussi l'ensemble <b>fenêtre + volet roulant intégré</b> livré pré-assemblé : pose rapide, bonne étanchéité, motorisation facile, mais peu adapté à la rénovation et le coffre réduit la hauteur vitrée.</div>
<h3>L'étanchéité au pourtour : 3 niveaux</h3>
<p>Elle garantit la continuité des barrières à l'<b>air</b>, à l'<b>eau</b> et à la <b>vapeur</b> entre le dormant et le gros œuvre. Un défaut entraîne : infiltrations, ponts thermiques, condensation, désordres de finitions.</p>
${FIG.etancheite}
<p><b>Séquence de pose en 5 étapes</b> : 1) préparer le support · 2) poser le dormant (caler, aligner, fixer) · 3) traitement extérieur (<b>compriband</b> ou bande <b>EPDM</b>) · 4) traitement intérieur (bande collée raccordée au pare-vapeur) · 5) finitions.</p>
<div class="box warn"><b class="t">⚠️ 4 règles du DTU 36.5</b><b>10–15 mm</b> de jeu de pose · pente d'appui <b>≥ 10 %</b> avec goutte d'eau · <b>jamais</b> de bande percée par une fixation · <b>toujours</b> des produits chimiquement compatibles.</div>
<h3>L'appui de baie</h3>
${FIG.appui}
<p>Il doit : évacuer l'eau sans stagnation, protéger le pied de la menuiserie, assurer la continuité de l'étanchéité, <b>couper la capillarité</b>.</p>
<ul><li><b>Rejingot</b> : relief de l'appui servant de butée et de relevé d'étanchéité (obligatoire).</li>
<li><b>Goutte d'eau</b> : rainure en sous-face, à <b>2 cm minimum</b> du nu de façade.</li>
<li>Trois familles : <b>maçonné</b> (béton, pierre reconstituée), <b>métallique</b> (aluminium), <b>préfabriqué</b> (monobloc).</li></ul>
<div class="box ex"><b class="t">🛠️ Calcul de pente</b>Appui de 20 cm de profondeur à 10 % → il descend de <b>2 cm</b> (1 cm pour 10 cm).</div>
<h3>Les dimensions nominales</h3>
<ul><li><b>LNB</b> (largeur nominale de baie) = largeur entre tableaux finis = largeur du dormant + jeux de pose.</li>
<li><b>HNB</b> (hauteur nominale) = du sol fini intérieur au sous-linteau.</li></ul>
<div class="box ex"><b class="t">🛠️ Lire une cote</b>« Fenêtre 125 × 120 » → <b>HNB = 1,25 m</b> (hauteur en premier) · <b>LNB = 1,20 m</b>.</div>
<p>Hauteurs standard : fenêtres 950, 1 050, 1 250, 1 350 mm · portes-fenêtres 2 150 ou 2 250 · porte d'entrée 2 150. Largeurs : 600 à 2 000 mm. Baies vitrées courantes : 1,2 à 3 m de large, 2 à 2,4 m de haut.</p>
<div class="box tip"><b class="t">✅ Les baies en 5 points</b>3 poses (feuillure, tunnel, applique) · précadre et bloc-baie fixent les cotes dès le gros œuvre · étanchéité en 3 niveaux · appui ≥ 10 %, rejingot, goutte d'eau · une baie se lit HNB × LNB.</div>
`},
{id:"b6", part:1, cat:"plbois", title:"Le plancher bois", html:`
<div class="box def"><b class="t">📘 Plancher bois</b>Structure porteuse faite de pièces de charpente horizontales qui <b>sépare la construction en niveaux</b>. Le <b>plancher</b> = la face du dessus ; le <b>plafond</b> = la sous-face. Dans un comble perdu, on parle de <b>faux plancher</b>.</div>
<p>Ses rôles : <b>porter</b>, <b>transmettre</b> les charges, <b>séparer</b> les niveaux.</p>
<h3>Trois types</h3>
<ul><li><b>Solivage non apparent</b> : solives cachées par un faux plafond (gaines, isolation).</li>
<li><b>Solivage apparent</b> : solives visibles, esthétique, léger. Attention au bruit.</li>
<li><b>Mixte bois-béton</b> : bois + dalle béton (meilleure acoustique).</li></ul>
<h3>Les planchers anciens</h3>
<p><b>Travure</b> = l'ensemble des pièces de bois de l'ossature. <b>Travure simple</b> : les solives vont d'un mur à l'autre (portée ≈ 3 m). <b>Travure composée</b> : les solives reposent sur des <b>poutres maîtresses</b> (tous les 3–4 m) pour les grandes pièces.</p>
<p>Planchers à <b>remplissage</b> (coupe-feu, acoustique) : <b>hourdé</b> (plâtras + plâtre ou terre + paille, très lourd) ou <b>à augets</b> (plâtre moulé en petites auges, plus léger).</p>
<div class="box ex"><b class="t">🏛️ Arrêt sur image : le plancher de Serlio</b>Couvrir une pièce avec des bois <b>trop courts</b> : chaque pièce s'appuie sur un mur et sur le milieu de sa voisine. Dessiné par Villard de Honnecourt (XIIIe s.), publié par <b>Sebastiano Serlio</b> (1545). Aujourd'hui : <b>structure réciproque</b>.</div>
<h3>Avant de construire</h3>
<p>Deux questions : <b>quelles charges ?</b> et <b>quel confort ?</b> (thermique et acoustique).</p>
<ul><li><b>Plancher bas</b> : sur plots ou vide sanitaire ; pièce porteuse la plus basse à <b>30 cm minimum</b> du sol ; vide sanitaire propre et ventilé.</li>
<li><b>Plancher d'étage</b> : à l'abri de l'humidité, bois de <b>classe d'emploi 2</b>, réseaux accessibles.</li>
<li>En rénovation : <b>diagnostic</b> → conserver, renforcer ou remplacer. Norme : <b>DTU 51.3</b>.</li></ul>
<h3>Les pièces et leurs sections</h3>
<table class="t"><tr><th>Pièce</th><th>Section (mm)</th><th>Rôle</th></tr>
<tr><td><b>Poutre principale</b></td><td>180 × 180</td><td>Reçoit les solives, renvoie aux murs/poteaux. La plus grosse.</td></tr>
<tr><td><b>Solive</b></td><td>65 × 180</td><td>Porte le plancher, travaille en <b>flexion</b>.</td></tr>
<tr><td><b>Solive doublée</b></td><td>2 × 65 × 180</td><td>Renfort sous charge concentrée (cloison, trémie, conduit).</td></tr>
<tr><td><b>Chevêtre</b> (escalier)</td><td>120 × 180</td><td>Ferme la trémie, reprend les solives coupées.</td></tr>
<tr><td><b>Chevêtre</b> (conduit)</td><td>65 × 180</td><td>Autour d'un conduit de fumée, à distance du feu.</td></tr>
<tr><td><b>Étrésillon / entretoise</b></td><td>27 ou 65 × 180</td><td>Empêche les solives de se coucher (<b>déversement</b>). Posés en quinconce.</td></tr>
<tr><td><b>Lambourde</b></td><td>60 × 40</td><td>Reçoit le parquet, règle le niveau. La plus petite.</td></tr></table>
<p><b>Muralière</b> (lambourde le long du mur) · <b>platelage</b> (OSB, aggloméré, contreplaqué ou lames : relie les solives) · <b>croix de Saint-André</b> (même rôle que l'entretoise).</p>
<h3>La trémie et l'enchevêtrure</h3>
${FIG.tremie}
<p><b>Créer une trémie</b> dans un plancher existant : 1) préparer (calcul) · 2) <b>étayer</b> · 3) <b>doubler</b> les solives de rive · 4) couper · 5) <b>chevêtrer</b> (sabots, étriers) · 6) finir (garde-corps provisoire).</p>
<h3>Dimensions à connaître</h3>
<ul><li><b>Portée</b> : distance entre deux appuis.</li>
<li><b>Entraxe</b> : d'axe en axe entre deux solives : <b>40 à 60 cm</b> (rarement plus de 50).</li>
<li><b>Section</b> : b × h. Ordre de grandeur : <b>h ≈ portée ÷ 20</b>.</li>
<li><b>Flèche</b> : le « creux » de la solive sous la charge.</li></ul>
<div data-widget="solive"></div>
<h3>Charges et acoustique</h3>
<p>Charges <b>d'exploitation</b> (usage, ≈ 20 % permanentes / 80 % temporaires) · <b>additionnelles</b> (poids propre, revêtements, cloisons) · <b>concentrées</b> (pied de baignoire, poêle) · <b>roulantes</b> (chariot).</p>
<div class="box def"><b class="t">📘 Masse – ressort – masse</b>Deux parois séparées par un vide ou un isolant : le bruit d'impact est « piégé » entre les deux.</div>
<h3>Rénover</h3>
<p><b>Sous-face</b> : solives apparentes, plafond plâtre sur lattis, faux plafond, lambris.</p>
<table class="t"><tr><th></th><th>Chape humide / liquide</th><th>Chape sèche</th></tr>
<tr><td>Poids</td><td>Lourd : ≈ <b>20 kg/m² par cm</b></td><td>Léger : 13 à 26 kg/m²</td></tr>
<tr><td>Eau</td><td>Oui (protéger le bois : film polyéthylène)</td><td>Non</td></tr>
<tr><td>Délai</td><td>Plusieurs semaines de séchage</td><td>Revêtement dès ≈ 12 h</td></tr>
<tr><td>Quand ?</td><td>Plancher solide, carrelage lourd</td><td>Rénovation courante. Interdite avec siphon de sol.</td></tr></table>
`},
{id:"b7", part:1, cat:"plbeton", title:"Les planchers béton", html:`
<h3>À quoi sert un plancher ?</h3>
<p><b>Porter</b> (meubles, personnes, cloisons) · <b>transmettre</b> les charges aux poutres et aux murs · <b>stabiliser</b> (relier les murs) · <b>isoler</b> (bruit, froid, feu). Il limite aussi la <b>flèche</b> et supporte les finitions.</p>
<h3>De quoi est fait un plancher ?</h3>
${FIG_COMPLEXE}
<ul><li><b>Structure</b> (dalle) : la partie qui porte, calculée par le <b>BET</b> : on n'y touche pas sans son avis.</li>
<li><b>Complexe de sol</b> : tout ce qui est posé dessus (isolant, chauffage, chape, revêtement).</li>
<li><b>Béton + acier = béton armé</b> : le béton résiste à la <b>compression</b>, l'acier à la <b>traction</b> (en bas).</li></ul>
<div data-widget="complexe"></div>
<h3>Posé sur le sol ou porté ?</h3>
<p><b>Dallage</b> : repose directement sur le sol (garage, plain-pied) : c'est le sol qui porte. <b>Plancher porté</b> : repose sur des murs et franchit un vide (étage, sous-sol, vide sanitaire).</p>
${FIG_DALLAGE}
<h3>Les 4 planchers à connaître</h3>
<table class="t"><tr><th>Plancher</th><th>Principe</th><th>+</th><th>−</th><th>Usage</th></tr>
<tr><td><b>Dalle pleine</b></td><td>Béton armé coulé sur coffrage bois (étais, lisses, solives, fond de coffrage huilé)</td><td>Formes libres, fortes charges, acoustique, feu, sous-face lisse</td><td>Lourde, coffrage long, main-d'œuvre</td><td>Logement collectif, tertiaire, balcons</td></tr>
<tr><td><b>Collaborant</b></td><td>Béton sur <b>bac acier</b> qui sert de coffrage <b>et</b> d'armature</td><td>Léger, rapide, peu d'étais</td><td>Acier craint le feu, acoustique moyenne, rouille</td><td>Réhabilitation, ossature acier, surélévations</td></tr>
<tr><td><b>Poutrelles-hourdis</b></td><td>Poutrelles + entrevous + treillis + dalle de compression</td><td>Économique, simple, sans coffrage, isolation possible</td><td>Portée 6–7 m, formes simples, ne jamais couper une poutrelle</td><td>Maison individuelle, vide sanitaire</td></tr>
<tr><td><b>Prédalle</b></td><td>Plaque préfabriquée de 5–6 cm (coffrage perdu) + béton coulé dessus</td><td>Rapide, sous-face lisse prête à peindre</td><td>Grue, éléments lourds, joints visibles</td><td>Collectif, chantiers à cadence élevée</td></tr></table>
${FIG.poutrelles}
<h3>Les entrevous (hourdis)</h3>
<p><b>Béton ou terre cuite</b> : robuste, isole peu · <b>polystyrène</b> : très isolant (vide sanitaire, local non chauffé) · <b>carton</b> : léger, entre deux niveaux chauffés · <b>composite</b> : besoins particuliers.</p>
<h3>Les épaisseurs à retenir</h3>
<table class="t"><tr><th>Élément</th><th>Épaisseur</th></tr>
<tr><td>Dalle pleine</td><td><b>15 à 20 cm</b> (20 et + en immeuble)</td></tr>
<tr><td>Dallage sur terre-plein</td><td><b>12 à 20 cm</b></td></tr>
<tr><td>Dalle de compression</td><td><b>4 à 5 cm</b> (le « +4 » de 12+4 ou 16+4)</td></tr>
<tr><td>Prédalle seule</td><td><b>5 à 6 cm</b> (total 16 à 25 cm)</td></tr>
<tr><td>Plancher collaborant</td><td><b>10 à 20 cm</b></td></tr></table>
<div class="box tip"><b class="t">🧮 Repère</b>Épaisseur d'une dalle pleine ≈ <b>portée ÷ 25 à 30</b>. Ex. : 6 m → 20 à 24 cm. L'épaisseur réelle est calculée par le BET.</div>
<h3>Le vocabulaire</h3>
<p><b>Portée</b> · <b>appui</b> · <b>sens porteur</b> · <b>poutrelle</b> · <b>entrevous / hourdis</b> · <b>dalle de compression</b> · <b>prédalle</b> · <b>étai</b> (poteau provisoire) · <b>trémie</b> (ouverture) · <b>chevêtre</b> · <b>réservation</b> (passage prévu avant coulage) · <b>vide sanitaire</b>.</p>
<p>Autres planchers vus en exposé : champignon (dalle sur poteaux), dalle nervurée, béton cellulaire armé, poutres croisées, double dalle, béton translucide, fer à voûtains, et la <b>dalle précontrainte</b> (pré-tension / post-tension) vue sur le chantier de l'école.</p>
<h3>Rénover</h3>
<p><b>Trémie</b> dans un plancher à poutrelles : un <b>chevêtre</b> reprend les poutrelles coupées, <b>poutrelles jumelées</b> de chaque côté, prévu sur le plan de pose avec l'avis du BET.</p>
<table class="t"><tr><th>Désordre</th><th>Cause</th><th>Réparation</th></tr>
<tr><td>Fissures</td><td>support mal préparé, retrait</td><td>injection, après avoir trouvé la cause</td></tr>
<tr><td>Humidité</td><td>remontées, mauvais drainage</td><td>drainage, étanchéité, ventilation</td></tr>
<tr><td>Rouille des aciers</td><td>le béton éclate</td><td>nettoyer, traiter l'acier, reboucher</td></tr>
<tr><td>Flèche</td><td>portée trop grande, surcharge</td><td>renfort : dalle, aciers, bandes carbone</td></tr></table>
<div class="box warn"><b class="t">⚠️ Règle d'or</b>On traite la <b>cause</b>, pas seulement ce qu'on voit.</div>
`},
{id:"b8", part:1, cat:"chauffant", title:"Le plancher chauffant", html:`
<div class="box def"><b class="t">📘 Le principe</b>Le sol devient le radiateur : une <b>grande surface tiède</b> (sol ≤ 28 °C) chauffe aussi bien qu'un petit radiateur brûlant, avec un confort homogène des pieds à la tête.</div>
<h3>Un peu d'histoire</h3>
<ul><li><b>Antiquité</b> : l'<b>hypocauste</b> romain. Un foyer extérieur (<b>praefurnium</b>) envoie de l'air chaud sous le sol porté par des <b>pilettes</b> (vide de 40 à 60 cm) ; les fumées passent dans des briques creuses, les <b>tubuli</b>.</li>
<li><b>1960–1970</b> : premiers planchers modernes, en logement social. Tubes en <b>acier</b>, trop espacés, dans une dalle épaisse : sols à 35–40 °C, jambes lourdes, corrosion, chapes fissurées.</li>
<li><b>1980–1990</b> : <b>basse température</b>, tubes en <b>PER</b>, isolant dessous.</li>
<li><b>Aujourd'hui</b> : <b>pompe à chaleur</b>, rafraîchissement l'été, <b>RE2020</b>.</li></ul>
<h3>Le plancher chauffant à eau</h3>
${FIG_CHAUFFANT}
<ul><li>Eau à <b>30–40 °C</b>, sol à <b>28 °C maximum</b>.</li>
<li>Tubes espacés de <b>10 à 20 cm</b>, <b>un circuit par pièce</b>, raccordés au <b>collecteur</b>.</li>
<li>La <b>bande périphérique</b> laisse la chape se dilater sans fissurer.</li>
<li>Hauteur à prévoir : <b>8 à 12 cm</b> (isolant + chape).</li></ul>
<div class="box def"><b class="t">📘 Le tube PER</b><b>Polyéthylène réticulé</b> (pas du cuivre !). Souple (grandes longueurs, pas de raccord dans la chape), ne rouille pas, ne s'entartre pas, résiste à la chaleur. La <b>BAO</b> (barrière anti-oxygène) protège la chaudière de la rouille. Ø ≈ 16 à 20 mm.</div>
<p><b>6 étapes</b> : préparer (dalle plane + bande périphérique) → isoler (panneaux à plots) → poser les tubes → <b>tester (essai de pression)</b> → couler la chape (traditionnelle ou fluide) → mise en chauffe progressive puis revêtement.</p>
<div class="box warn"><b class="t">⚠️</b>On teste les tubes <b>avant</b> de les noyer : après, il est trop tard.</div>
<h3>Électrique et autres systèmes</h3>
<p><b>Électrique</b> : trame chauffante <b>dans la colle du carrelage</b> (ou câble dans la chape), thermostat + sonde. + simple, peu cher, réagit vite, idéal en <b>rénovation et salle de bains</b> · − électricité chère, ne rafraîchit pas, peu adapté au neuf RE2020. <b>Ventilo-convecteur</b> : appareil qui souffle de l'air chaud ou frais.</p>
<h3>Avantages et inconvénients</h3>
<table class="t"><tr><th>+</th><th>−</th></tr>
<tr><td>Confort homogène, chaleur douce · pas de radiateurs (murs libres) · économique avec une PAC · peut rafraîchir · silencieux, moins de poussière</td><td>Coût d'installation · lent à réagir (<b>inertie</b>) · rehausse le sol · réparation difficile · revêtements à choisir · ne jamais percer sans repérage</td></tr></table>
<h3>Pour l'architecte d'intérieur</h3>
<table class="t"><tr><th>Revêtements</th><th></th></tr>
<tr><td>✅ Idéal</td><td><b>Carrelage</b>, grès cérame, <b>pierre</b>, <b>béton ciré</b>, résine</td></tr>
<tr><td>🟠 Possible</td><td>Parquet contrecollé compatible (collé ou flottant), stratifié compatible, sols souples (vinyle, lino)</td></tr>
<tr><td>❌ À éviter</td><td><b>Moquette épaisse</b>, gros tapis, parquet massif épais</td></tr></table>
<p><b>Avant de percer</b> : garder le <b>plan de pose</b>, repérer (caméra thermique), prévoir des <b>zones sans tubes</b> sous les meubles fixes (cuisine, îlot, placards, baignoire), préférer coller ou fixer au mur.</p>
`},
// ================================================================= MATÉRIAUX
{id:"m1", part:2, cat:"familles", title:"Qu'est-ce qu'un matériau ?", html:`
<div class="box def"><b class="t">📘 Matériau</b>Une <b>matière transformée par l'homme</b> en vue d'une fonction <b>technique, esthétique ou structurelle</b>.</div>
<div class="box tip"><b class="t">✅ La règle d'or</b>Un matériau se choisit toujours en croisant <b>trois critères : la technique, l'usage et l'esthétique</b> (et le budget). C'est ce qui distingue un intérieur haut de gamme d'un intérieur simplement décoré.</div>
<h3>Prescrire</h3>
<p>Une prescription s'inscrit dans un <b>cahier des charges</b> qui précise : la <b>nature du support</b>, l'<b>usage</b> de la pièce et le <b>trafic</b>, l'<b>exposition à l'eau</b>, le <b>budget</b>, la <b>cohérence</b> avec la palette du projet.</p>
<div class="box warn"><b class="t">⚠️ Responsabilité</b>La prescription <b>engage l'architecte d'intérieur</b> vis-à-vis du client et des entreprises : toute fiche technique fabricant doit être <b>vérifiée</b> avant prescription définitive.</div>
<h3>Les 4 registres de propriétés</h3>
<table class="t"><tr><th>Registre</th><th>Mesure</th><th>Exemples</th></tr>
<tr><td><b>Mécanique</b></td><td>Comportement sous l'effort</td><td>compression, flexion, chocs, dureté (échelle de <b>Mohs</b>), élasticité</td></tr>
<tr><td><b>Physique</b></td><td>Face à l'environnement</td><td>densité, porosité, absorption d'eau, conductivité, inertie, acoustique</td></tr>
<tr><td><b>Chimique</b></td><td>Réaction aux agents extérieurs</td><td>acides, produits d'entretien, corrosion, UV</td></tr>
<tr><td><b>Sensoriel</b></td><td>Perception par l'usager</td><td>toucher, aspect, son, odeur, patine</td></tr></table>
<div class="analogy">Le bois paraît <b>chaud</b> au toucher car il conduit peu la chaleur ; la pierre et le métal paraissent <b>froids</b> pour la raison inverse.</div>
<h3>Le cycle de vie</h3>
<ol><li>Extraction ou production de la matière première</li><li>Transformation (sciage, cuisson, fonte…)</li><li>Transport (la provenance pèse sur le bilan carbone)</li><li>Mise en œuvre</li><li>Usage et entretien</li><li><b>Fin de vie</b> : réemploi, recyclage, valorisation</li></ol>
<div class="box ex"><b class="t">💡 Argument client</b>Un matériau pas cher à l'achat mais exigeant en entretien ou peu durable peut être <b>le plus cher</b> sur la durée.</div>
<h3>Repères réglementaires</h3>
<table class="t"><tr><th>Référentiel</th><th>À savoir</th></tr>
<tr><td><b>Euroclasses</b> (feu)</td><td>De <b>A1</b> (incombustible) à <b>F</b> + fumées <b>s1–s3</b> + gouttelettes <b>d0–d2</b> (NF EN 13501-1). Sols : indice « <b>fl</b> » (ex. Bfl-s1). Remplacent l'ancien <b>M0 à M4</b>.</td></tr>
<tr><td><b>Étiquetage COV</b></td><td>Émissions dans l'air intérieur, de <b>A+</b> (très faibles) à <b>C</b>. Obligatoire depuis 2012–2013.</td></tr>
<tr><td><b>FDES</b></td><td>Fiche de Déclaration Environnementale et Sanitaire (base <b>INIES</b>).</td></tr>
<tr><td><b>FSC / PEFC</b></td><td>Bois issu de forêts gérées durablement.</td></tr>
<tr><td><b>Marquage CE</b></td><td>Conformité aux performances déclarées.</td></tr></table>
`},
{id:"m2", part:2, cat:"familles", title:"Les 4 grandes familles de matériaux", html:`
<table class="t"><tr><th>Famille</th><th>Origine</th><th>Atouts</th><th>Limites</th><th>Exemples</th></tr>
<tr><td><b>Organiques</b></td><td>Monde vivant (végétal, animal)</td><td>Légers, chaleureux, usinables</td><td>Eau, feu, insectes</td><td>Bois, liège, laine, lin, cuir</td></tr>
<tr><td><b>Minéraux</b></td><td>Géologique</td><td>Résistants à l'usure, inertie</td><td>Lourds, porosité, chocs</td><td>Pierre, béton, terre cuite, verre, plâtre</td></tr>
<tr><td><b>Métalliques</b></td><td>Métallurgie</td><td>Fins, résistants, contemporains</td><td>Corrosion, rayures</td><td>Acier, inox, laiton, alu, cuivre, zinc</td></tr>
<tr><td><b>Composites</b></td><td>Matrice + renfort</td><td>Performances sur mesure</td><td>Formulation, recyclabilité</td><td>Stratifié, solid surface, résines, béton fibré</td></tr></table>
<h3>Organiques</h3>
<ul><li>Végétal : bois (feuillus : chêne, noyer, frêne ; résineux : pin, sapin, mélèze), liège, bambou, rotin, fibres. Animal : laine, soie, cuir, crin, nacre.</li>
<li><b>Hygroscopique</b> : le bois échange l'humidité avec l'air, <b>gonfle</b> quand c'est humide, se <b>rétracte</b> quand c'est sec.</li>
<li>Matériau <b>vivant</b> : il patine. <b>Biosourcé</b>, renouvelable, stocke du carbone.</li>
<li>Vigilance : hygrométrie, feu, insectes <b>xylophages</b> et champignons (mérule).</li></ul>
<h3>Minéraux</h3>
<ul><li>Naturels (granit, calcaire, marbre…) · transformés par <b>cuisson ou fusion</b> (terre cuite, faïence, grès cérame, verre) · à <b>liant</b> (plâtre, chaux, ciment, béton, enduits).</li>
<li><b>Inertie thermique</b> forte : idéal avec un plancher chauffant.</li>
<li><b>Porosité</b> : un calcaire ou un marbre se protège (hydrofuge, oléofuge).</li>
<li>Sensibles aux <b>acides</b> (citron, vinaigre, détartrant) : calcaire et marbre.</li></ul>
<h3>Métalliques</h3>
<ul><li><b>Ferreux</b> : fonte, acier (rouillent), <b>inox</b> (≥ <b>10,5 % de chrome</b>). Bord de mer, piscine : <b>inox 316</b> (molybdène) plutôt que 304.</li>
<li><b>Non ferreux</b> : aluminium (léger, ne rouille pas), cuivre, <b>laiton = cuivre + zinc</b>, <b>bronze = cuivre + étain</b>, zinc.</li>
<li>Finitions : brossé, poli miroir, sablé, <b>thermolaqué</b> (peinture poudre cuite), <b>anodisé</b> (alu), <b>PVD</b> (dépôt sous vide : or, bronze, noir).</li>
<li>Laiton non vernis = « vivant », il se patine.</li></ul>
<div class="box warn"><b class="t">⚠️ Corrosion galvanique</b>Deux métaux différents en contact + humidité → le <b>métal le moins noble</b> se corrode. Prévoir une isolation entre eux.</div>
<h3>Composites</h3>
<p>Une <b>matrice</b> (résine, ciment, colle) + un <b>renfort</b> (fibres de verre, bois, carbone).</p>
<ul><li><b>Stratifié HPL</b> : papiers kraft + résine phénolique pressés ; version <b>compact</b> massive.</li>
<li><b>Solid surface</b> (Corian) : ⅓ résine acrylique + ⅔ charge minérale ; thermoformable, réparable, <b>sans joint</b>.</li>
<li><b>Quartz reconstitué</b> : 90–95 % de quartz ; risque de <b>silicose</b> à la découpe (interdit en Australie en 2024).</li>
<li><b>BFUP</b> (béton fibré ultra-hautes performances), panneaux composites alu (vérifier le feu), <b>biocomposites</b>.</li></ul>
<h3>Associer les familles</h3>
<p>Les désordres naissent souvent à l'<b>interface</b> entre deux matériaux.</p>
<table class="t"><tr><th>Association</th><th>Risque</th><th>Bonne pratique</th></tr>
<tr><td>Bois sur chape</td><td>Humidité : gonflement, tuilage</td><td>Mesurer l'humidité, film polyane</td></tr>
<tr><td>Deux métaux</td><td>Corrosion galvanique</td><td>Isoler ou métaux compatibles</td></tr>
<tr><td>Calcaire + métal ferreux</td><td>Taches de rouille</td><td>Visserie inox</td></tr>
<tr><td>Bois + verre/métal</td><td>Le bois bouge, pas les autres</td><td>Jeu de dilatation</td></tr>
<tr><td>Composite + chaleur</td><td>Déformation, marques</td><td>Dessous-de-plat, distance</td></tr></table>
<div class="box tip"><b class="t">✅ La règle</b>Anticiper les <b>mouvements</b> (dilatation, retrait), l'<b>eau</b> et les <b>réactions chimiques</b> à chaque jonction.</div>
`},
{id:"m3", part:2, cat:"panneaux", title:"Panneaux dérivés du bois et assemblages", html:`
<h3>Les 5 familles de panneaux</h3>
<table class="t"><tr><th>Panneau</th><th>Composition</th><th>Usage / atout</th></tr>
<tr><td><b>OSB</b></td><td>Lamelles minces <b>orientées</b>, croisées</td><td>Résistance mécanique, aspect brut</td></tr>
<tr><td><b>Aggloméré</b></td><td><b>Particules</b> de bois encollées</td><td>Coût maîtrisé, support standard du mobilier</td></tr>
<tr><td><b>MDF</b></td><td><b>Fibres</b> de bois haute densité</td><td>Tranche lisse : référence du mobilier <b>laqué</b></td></tr>
<tr><td><b>Contreplaqué</b></td><td><b>Plis croisés</b> collés</td><td>Excellent rapport poids / résistance</td></tr>
<tr><td><b>Lamellé-collé</b></td><td>Lamelles massives jointées</td><td>Aspect du bois massif (plans de travail)</td></tr></table>
<h3>Les finitions</h3>
<table class="t"><tr><th>Finition</th><th>Principe</th><th>Rendu</th></tr>
<tr><td><b>Mélaminé</b></td><td>Feuille décor imprégnée pressée</td><td>Économique, beaucoup de décors</td></tr>
<tr><td><b>Stratifié</b></td><td>Papiers kraft + résine phénolique</td><td>Très résistant (usure, rayures, humidité)</td></tr>
<tr><td><b>Laqué</b></td><td>Peinture en couches poncées</td><td>Haut de gamme, mat à brillant</td></tr>
<tr><td><b>Plaqué</b></td><td>Fine feuille de bois véritable</td><td>Noblesse du bois, coût maîtrisé</td></tr>
<tr><td><b>Polymère</b></td><td>Film synthétique thermoformé</td><td>Continuité sans joint, mat velouté</td></tr></table>
<ul><li><b>FSC / PEFC</b> : traçabilité de la forêt.</li>
<li>Colles : classe <b>E1</b> (formaldéhyde) obligatoire en Europe.</li>
<li><b>CLT</b> (Cross Laminated Timber) : panneaux massifs à couches croisées, structurels.</li></ul>
<div class="box tip"><b class="t">🧭 Quel panneau pour quel usage ?</b>Zone humide → <b>MDF hydrofuge (V100)</b> · mobilier laqué → <b>MDF</b> · plan de travail bois massif → <b>lamellé-collé</b> · toujours vérifier la classe <b>E1</b>.</div>
<h3>Les assemblages traditionnels</h3>
<table class="t"><tr><th>Famille</th><th>Exemples</th></tr>
<tr><td><b>Bout à bout</b></td><td>angle droit, onglet, onglet renforcé (languette, clé)</td></tr>
<tr><td><b>Recouvrement</b></td><td>feuillure, sifflet, mi-bois, mi-bois à <b>queue d'aronde</b></td></tr>
<tr><td><b>Sur chant</b></td><td>plat joint, <b>rainure-languette</b>, bouvetage</td></tr>
<tr><td><b>Tenon-mortaise</b></td><td>traversant, double, chevillé, faux tenon</td></tr></table>
<ul><li><b>Chevilles</b> de bois : sans ferrure apparente (mobilier massif).</li>
<li><b>Lamelles / biscuits</b> : galets ovales dans des rainures fraisées, rapide et précis.</li>
<li><b>Moulage</b> : plis de placage encollés en moule sous pression (coques, façades courbes).</li>
<li><b>Cintrage</b> : mise en forme par <b>chaleur et humidité</b> (étuvage) : mains courantes, piétements.</li></ul>
<div class="box warn"><b class="t">⚠️ Vigilance</b>Tenon-mortaise et chevilles demandent une <b>épaisseur de bois suffisante</b> · le cintrage impose un <b>délai de séchage</b> au planning.</div>
`},
{id:"m4", part:2, cat:"muraux", title:"Revêtements muraux : peinture et papiers peints", html:`
<h3>La peinture</h3>
<div class="box def"><b class="t">📘 Constituants</b><b>Liants</b> (accroche) + <b>solvants</b> (dilution) + <b>pigments et charges</b> (couleur, opacité) + <b>adjuvants</b> (conservation, fongicides).</div>
<table class="t"><tr><th>Classe</th><th>Caractéristique</th><th>Usage</th></tr>
<tr><td><b>Acrylique</b></td><td>Phase aqueuse, séchage rapide</td><td>Référence en résidentiel</td></tr>
<tr><td><b>Glycérophtalique</b></td><td>Film dur, lessivable</td><td>Boiseries, forte sollicitation</td></tr>
<tr><td><b>Époxy / polyuréthane</b></td><td>Très haute résistance</td><td>Sols, mobilier très sollicité</td></tr>
<tr><td><b>Vinylique</b></td><td>Économique, peu résistante</td><td>Entretien courant</td></tr></table>
<ul><li><b>Vernis</b> : forme un <b>film</b> protecteur en surface du bois.</li>
<li><b>Lasure</b> : <b>pénètre</b> la matière, préserve la respiration du bois.</li>
<li><b>Écolabel européen</b> : moins de substances dangereuses.</li>
<li><b>COV</b> : étiquette de <b>A+</b> à <b>C</b> ; en chambre d'enfant, toujours <b>A+</b>.</li></ul>
<p><b>Préparation des subjectiles</b> (supports) en 4 étapes : 1) diagnostic · 2) travaux préparatoires (nettoyage, rebouchage, ponçage) · 3) apprêt (impression, sous-couche) · 4) finition (mat, satiné, brillant).</p>
<h3>La couleur</h3>
<table class="t"><tr><th>Teintes</th><th>Effet</th></tr>
<tr><td><b>Chaudes</b> (rouge, orange, jaune)</td><td>Dynamisent, <b>rapprochent</b> les surfaces</td></tr>
<tr><td><b>Froides</b> (bleu, vert, violet)</td><td>Apaisent, impression de <b>recul</b></td></tr>
<tr><td><b>Neutres</b> (blanc, gris, beige, taupe)</td><td>Structurent sans concurrencer la matière</td></tr>
<tr><td><b>Pastel</b></td><td>Douceur, luminosité</td></tr></table>
<ul><li>Teinte claire = espace <b>agrandi</b> ; teinte soutenue = espace resserré, intime.</li>
<li>Plafond plus clair = il paraît <b>plus haut</b> ; plus sombre = il s'abaisse.</li>
<li>L'<b>exposition</b> (N/S/E/O) oriente toujours le choix.</li>
<li>Entrée : affirmé · séjour : modulable · chambre : apaisant · cuisine : franc et pérenne.</li></ul>
<h3>Les papiers peints</h3>
<ul><li><b>Traditionnels</b> : support imprimé, économiques.</li>
<li><b>Intissés</b> : fibres stables, <b>référence actuelle</b>.</li>
<li><b>Vinyles</b> / vinyles expansés : lessivables, résistants, texturés.</li>
<li><b>Techniques</b> : magnétiques, phosphorescents, velours floqués, « anti Wi-Fi », thermoactifs.</li>
<li><b>Naturels</b> : fibres végétales, colles sans solvant.</li></ul>
<div class="box def"><b class="t">📘 Mise en œuvre</b>Papier <b>traditionnel</b> : on encolle le <b>lé</b>. Papier <b>intissé</b> : on encolle <b>le mur</b> et on pose le lé sec : la pose la plus stable.</div>
<div class="box tip"><b class="t">✅ À retenir</b>L'intissé = référence haut de gamme. Toujours vérifier le <b>sens de pose</b>, le <b>raccord de motif</b> et le <b>numéro de bain</b>.</div>
<p>Autres pistes : carrelage mural (zones humides), panneaux bois (déco, acoustique), verre laqué / miroité, toiles tendues.</p>
`},
{id:"m5", part:2, cat:"sols", title:"Revêtements de sol", html:`
<h3>Le classement UPEC</h3>
<table class="t"><tr><th>Lettre</th><th>Résistance à…</th></tr>
<tr><td><b>U</b></td><td><b>Usure</b> à la marche (abrasion du trafic)</td></tr>
<tr><td><b>P</b></td><td><b>Poinçonnement</b> (mobilier, objets lourds)</td></tr>
<tr><td><b>E</b></td><td><b>Eau</b> (stagnante, projections)</td></tr>
<tr><td><b>C</b></td><td>Agents <b>Chimiques</b> (produits d'entretien)</td></tr></table>
<div class="box ex"><b class="t">🧭 Repères</b>Chambre / bureau : <b>U2 P2 E1 C0</b> · séjour / circulation : <b>U3 P3 E1 C0</b> · cuisine / salle de bains : <b>U3 P3 E2 C2</b>.</div>
<h3>Les parquets</h3>
<ul><li><b>Massif</b> : une seule essence sur toute l'épaisseur, <b>rabotable plusieurs fois</b> : haut de gamme.</li>
<li><b>Contrecollé</b> : couche d'usure + âme + contreparement : <b>plus stable</b>.</li>
<li>« <b>Stratifié</b> » : décor imprimé sur HDF : <b>ce n'est pas un parquet</b>.</li></ul>
<table class="t"><tr><th>Finition</th><th>Effet</th></tr>
<tr><td><b>Vitrification</b></td><td>Film protecteur, entretien simple</td></tr>
<tr><td><b>Encaustiquage</b></td><td>Cire, aspect mat chaleureux</td></tr>
<tr><td><b>Huilage</b></td><td>Pénètre, toucher naturel</td></tr></table>
<p><b>Poses</b> : <b>clouée</b> (solives, lambourdes) · <b>collée</b> (en plein, au cordon) · <b>flottante</b> (sous-couche, clic).</p>
<ul><li>Plancher chauffant : essence stable, épaisseur limitée.</li>
<li>Salle de bains : bois dur (<b>dureté Brinell</b>), collé en plein, vitrifié, pose à <b>pont de bateau</b>.</li>
<li>Cuisine : collé en plein + vitrifié.</li></ul>
<h3>Les céramiques</h3>
<ul><li><b>Grès cérame fin vitrifié</b> : très faible porosité, haute résistance : la référence technique.</li>
<li>Grès étiré, rustique, émaillé, faïence, terre cuite.</li>
<li>Pose <b>scellée</b> (traditionnelle) ou <b>collée</b> (mortier-colle). Grands formats : continuité sol-mur.</li></ul>
<h3>Les pierres naturelles</h3>
<table class="t"><tr><th>Roches</th><th>Formation</th><th>Exemples</th></tr>
<tr><td><b>Magmatiques</b></td><td>Refroidissement du magma</td><td>Granit, basalte</td></tr>
<tr><td><b>Sédimentaires</b></td><td>Dépôt de sédiments</td><td>Calcaire, grès</td></tr>
<tr><td><b>Métamorphiques</b></td><td>Pression + chaleur</td><td>Marbre, ardoise, quartzite</td></tr></table>
<p>Vérifier la <b>porosité</b> (pièce humide), la <b>glissance</b>, l'<b>entretien</b> (cristallisation, hydrofugation).</p>
<h3>Sols souples</h3>
<ul><li><b>Textiles</b> : tissés, tuftés, floqués, aiguilletés ; fibres naturelles (laine, sisal, jonc de mer) ou synthétiques ; velours coupé ou bouclé ; pose libre, <b>tendue</b> (haut de gamme), collée, dalles plombantes.</li>
<li><b>Linoléum</b> : huile de lin + liège + résine : biosourcé, bactériostatique.</li>
<li><b>Caoutchouc</b> : très résistant à l'usure. <b>Liège</b> : léger, isolant thermique et phonique.</li></ul>
<h3>Sols coulés</h3>
<ul><li><b>Béton ciré</b> : enduit ciment, aspect minéral continu (couches, ponçage, cire).</li>
<li><b>Résine</b> (époxy, PU) : surface continue <b>sans joint</b> (primaire + couche + vernis).</li>
<li>Conditions décisives : hygrométrie, température, planéité.</li>
<li><b>Terrazzo</b> : éclats de marbre dans un liant, poli · « <b>moquette de pierre</b> » : graviers liés en résine · <b>béton désactivé</b> : granulats en relief (extérieur).</li></ul>
`},
{id:"m6", part:2, cat:"prescription", title:"Rédiger une prescription de sol", html:`
<p>Une prescription est un texte <b>précis</b> qui dit à l'entreprise <b>quoi faire, où et comment</b>. Exemple corrigé : remplacer le sol d'un séjour + salon + cuisine ouverte de <b>26 m²</b> (sol actuel : stratifié posé sur carrelage).</p>
<h3>Les 7 questions</h3>
<table class="t"><tr><th>Question</th><th>Réponse de l'exemple</th></tr>
<tr><td><b>1. Où ?</b></td><td>Séjour, salon, cuisine ouverte : 26 m².</td></tr>
<tr><td><b>2. Quoi ?</b></td><td>Fourniture et pose d'un <b>parquet contrecollé chêne</b>, verni mat, adapté à la cuisine. Modèle, coloris, dimensions à valider avec le client.</td></tr>
<tr><td><b>3. Sur quoi ?</b></td><td>Stratifié sur carrelage : <b>dépose</b> du stratifié et de sa sous-couche + évacuation des déchets. Dépose du carrelage possible (surcoût).</td></tr>
<tr><td><b>4. Préparer le support ?</b></td><td>Vérifier <b>état, planéité, humidité</b>. Réparer ; <b>ragréage si nécessaire</b> (pas automatique).</td></tr>
<tr><td><b>5. Comment poser ?</b></td><td><b>Pose collée</b> sur support propre, sec, plan. Consignes du fabricant, sens de pose, <b>joints de dilatation</b> en périphérie.</td></tr>
<tr><td><b>6. Finitions ?</b></td><td><b>Plinthes</b> neuves, raccords aux portes, seuils. Vérifier portes et meubles avec la nouvelle hauteur.</td></tr>
<tr><td><b>7. Points à vérifier ?</b></td><td>Support après dépose, <b>chauffage au sol</b> éventuel, hauteur disponible, référence exacte, compatibilité cuisine.</td></tr></table>
<div class="box tip"><b class="t">✅ À retenir</b>Une bonne prescription précise <b>le matériau, le lieu, la dépose, la préparation du support, la pose et les finitions</b>.</div>
<div class="box warn"><b class="t">⚠️ Pièges</b>Oublier la <b>dépose</b> de l'ancien sol · écrire « ragréage obligatoire » sans avoir vu le support · oublier la <b>hauteur</b> (portes qui frottent) · confondre stratifié et parquet.</div>
`},
// ================================================================= CULTURE
{id:"c1", part:3, cat:"prehist", title:"Préhistoire : l'architecture commence dans une grotte", html:`
<p>Et si l'architecture avait commencé dans une grotte ? Un espace sans électricité, sans outils modernes : seulement l'<b>os, la pierre, l'argile, le bois, le feu</b> (la lumière) et l'<b>imagination</b>.</p>
<div class="box def"><b class="t">📘 Préhistoire</b>Période qui <b>précède l'écriture</b>. L'humain découvre l'environnement, le transforme, donne du sens aux objets et crée des <b>espaces porteurs de symboles</b>.</div>
<h3>4 réflexions en architecture</h3>
<p><b>L'espace · la matière · la lumière · l'expérience sensorielle</b>.</p>
<h3>Les 5 questions qui se posent</h3>
<ol><li>Comment l'homme <b>habite</b>-t-il un espace ?</li><li>Comment <b>organise</b>-t-il l'environnement ?</li><li>Pourquoi <b>décore</b>-t-il les objets et les surfaces ?</li><li>Comment utilise-t-il la <b>lumière</b> pour transformer la perception d'un lieu ?</li><li>Comment la <b>matière</b> devient-elle un moyen d'expression ?</li></ol>
<p>Fil rouge : <b>comment l'homme donne une identité aux espaces ?</b></p>
<h3>Les 3 grandes périodes</h3>
<table class="t"><tr><th>Période</th><th>Mode de vie</th></tr>
<tr><td><b>Paléolithique</b></td><td>Chasse, cueillette, développement artistique, <b>nomadisme</b></td></tr>
<tr><td><b>Mésolithique</b></td><td>Transition, adaptation à un nouvel environnement</td></tr>
<tr><td><b>Néolithique</b></td><td>Agriculture, élevage, <b>sédentarisation</b>, premiers villages</td></tr></table>
<div class="box tip"><b class="t">🧠 Moyen mnémotechnique</b><b>Paléo</b> = ancien (on bouge) · <b>Méso</b> = milieu (on s'adapte) · <b>Néo</b> = nouveau (on s'installe).</div>
<h3>Pourquoi l'humain crée-t-il ?</h3>
<p>Communiquer, transmettre une information · marquer son territoire · affirmer son individualité · plaisir de représenter son environnement · exprimer ses croyances · créer des objets de valeur symbolique.</p>
<div class="box def"><b class="t">📘 L'art</b>La <b>première façon</b> dont l'humain transforme une <b>expérience vécue</b> en une <b>création durable</b>. Les historiens s'accordent sur une <b>absence de fonction utilitaire</b> : il a une valeur culturelle, spirituelle, de communication.</div>
<h3>Deux grandes formes</h3>
<p><b>Art mobilier</b> = art qu'on peut <b>déplacer</b> (objet décoré, sculpté). <b>Art pariétal</b> = art <b>intégré à la paroi</b> (peinture, gravure sur les roches des grottes).</p>
<h3>L'art mobilier</h3>
<p>Objets sculptés, décorés, déplaçables, en <b>os</b>, <b>ivoire</b>, <b>bois de renne</b>, <b>pierre</b> (le plus commun), plaque d'<b>argile</b>. On embellit les objets : début d'<b>ergonomie</b>. Beaucoup de statuettes (humains, animaux) ; la statuette féminine = « <b>Vénus préhistorique</b> ».</p>
<div class="box ex"><b class="t">🗿 Vénus de Willendorf</b>Environ <b>25 000 ans</b> avant notre ère. Proportions du corps <b>exagérées</b>, pas de détails du visage, petit objet <b>transportable</b>.</div>
<p><b>Caractéristiques</b> : petite échelle (on l'emporte) · matières naturelles locales · transportable · formes symboliques · travail artisanal (chaque pièce est unique).</p>
<div class="box def"><b class="t">📘 Une 1re réflexion sur le design</b>L'art mobilier associe déjà <b>matière, forme, fonction et symbole</b>.</div>
<div class="box ex"><b class="t">💡 Exemple contemporain : la lampe Pipistrello</b>Dessinée en <b>1965</b> par <b>Gae Aulenti</b> (« pipistrello » = chauve-souris). Harmonie entre <b>fonction</b> (éclairer, s'adapter), <b>symbole</b> (raconte une histoire), <b>forme</b> (nature, courbes), <b>matière</b> (structure métallique télescopique) → modernité, élégance, innovation technique.</div>
<h3>La vue d'un architecte</h3>
<p>Montrer les <b>textures</b>, représenter les <b>symboles</b> : tout ce qui orne un espace a un <b>poids signifiant</b>, fait passer un message, explore les possibilités de la matière (poli…).</p>
<h3>L'art pariétal</h3>
<p>Il ne se limite pas à un objet : <b>il transforme un espace</b>. Sur les parois des grottes : gravures, peintures, dessins, tracés aux doigts dans l'argile. Maîtrise technique remarquable (<b>estompe</b>, <b>perspective</b>) ; les <b>reliefs</b>, creux et bosses de la paroi donnent du volume aux dessins. Des <b>codes et conventions</b> propres à chaque groupe culturel. La matière et l'espace participent à la création.</p>
<table class="t"><tr><th>Grotte</th><th>À retenir</th></tr>
<tr><td><b>Lascaux</b> (Dordogne, découverte en <b>1940</b>)</td><td>Animaux (cerfs, bisons…) et signes abstraits, très grand format, reliefs naturels : vraie notion de l'espace.</td></tr>
<tr><td><b>Chauvet</b> (découverte en <b>1994</b>)</td><td>Beaucoup de créations (lions, rhinocéros), environ <b>36 000 ans</b>.</td></tr>
<tr><td><b>Altamira</b> (Espagne)</td><td>Bisons peints aux parois <b>et au plafond</b>, relief de la roche utilisé, couleurs ocre, jaune, noir, blanc (calcaire), pigments <b>projetés</b> au tube, <b>mains</b>, contrastes.</td></tr></table>
<div class="box ex"><b class="t">🏨 Et aujourd'hui ?</b>Comment représenter le mouvement dans un espace immobile ? Par les <b>éclairages et les formes</b>. Ex. : l'étage de <b>Zaha Hadid</b> à l'hôtel <b>Puerta América</b> (Madrid) : tout blanc, courbes, reliefs, futuriste, continuité surface–lumière–formes → <b>l'espace immobile devient vivant</b>.</div>
<h3>Art mobilier / art pariétal</h3>
<table class="t"><tr><th>Critère</th><th>Art mobilier</th><th>Art pariétal</th></tr>
<tr><td>Support</td><td>Objet transportable</td><td>Paroi rocheuse</td></tr>
<tr><td>Échelle</td><td>Généralement petite</td><td>Variable, parfois monumentale</td></tr>
<tr><td>Matière</td><td>Os, pierre, ivoire, argile</td><td>Roche et pigments</td></tr>
<tr><td>Rapport au corps</td><td>Objet manipulé</td><td>Œuvre observée dans un espace</td></tr>
<tr><td>Rapport à l'espace</td><td>Accompagne l'individu</td><td>Transforme la perception du lieu</td></tr>
<tr><td>Notions archi</td><td>Volume, forme, texture</td><td>Surface, lumière, parcours, espace</td></tr></table>
<div class="box tip"><b class="t">✅ Conclusion</b>Les deux formes témoignent d'une même volonté : <b>donner du sens à la matière et à l'environnement</b>.</div>
`},
{id:"c2", part:3, cat:"grotte", title:"La grotte : organiser l'espace", html:`
<div class="box def"><b class="t">📘 La grotte avant l'architecture</b>Un <b>espace naturel</b> que l'homme apprend à utiliser. Il y fait certaines transformations : c'est un espace <b>habité et investi</b>.</div>
<h3>Comment s'organise l'espace d'une grotte ?</h3>
<ul><li><b>L'entrée</b> : partie lumineuse, lumière naturelle.</li>
<li><b>Les galeries</b> : organisent la <b>circulation</b>.</li>
<li><b>La salle plus vaste</b> : rassemblement.</li>
<li><b>L'espace en profondeur</b> : obscurité, intime, mystérieux, rituel.</li>
<li><b>Le passage étroit</b>.</li></ul>
<p>→ Cette organisation influence la <b>circulation</b> et la façon de <b>percevoir l'espace</b>, avec une symbolique précise.</p>
<h3>3 grandes zones, de la lumière à l'obscurité</h3>
${FIG.grotte}
<table class="t"><tr><th>Zone</th><th>Rôle</th></tr>
<tr><td><b>1. Le porche</b> (entrée)</td><td>L'<b>habitat</b> : beaucoup de lumière + évacuation des fumées. On y retrouve les <b>vestiges</b> (armes, os…).</td></tr>
<tr><td><b>2. La grande salle</b></td><td>Zone de <b>transition</b>, volume imposant (≈ 2 000 m², 50 à 70 m de haut).</td></tr>
<tr><td><b>3. La salle profonde</b></td><td>Galeries qui se rétrécissent, salle étroite, caractère <b>intime et rituel</b> : c'est là qu'est l'<b>art pariétal</b>. Volonté de <b>parcours</b> et de <b>mise en scène</b>, accès difficile, pénombre.</td></tr></table>
<div class="analogy">Comme dans une maison : l'entrée lumineuse où l'on vit, le séjour où l'on se rassemble, puis la pièce la plus intime au fond.</div>
<h3>Paroi et mur</h3>
<div class="box def"><b class="t">📘 La paroi</b>Un <b>élément de narration</b>, un <b>support de communication</b> qui représente et transmet des idées. Héritiers : fresque antique, mosaïque byzantine, peinture de la Renaissance, décor baroque.</div>
<div class="box def"><b class="t">📘 Le mur</b>Un <b>espace d'expression</b>, pas seulement une séparation.</div>
`},
{id:"c3", part:3, cat:"lumiere", title:"La lumière, matériau de conception", html:`
<p>La source de lumière éclaire certaines parties et en laisse d'autres dans l'ombre : elle <b>modifie la perception</b> des volumes, des profondeurs, des hauteurs, de la <b>temporalité</b>, des dimensions immatérielles.</p>
<div class="box def"><b class="t">📘 La lumière est un matériau de conception</b>Rare et <b>indirecte</b>, elle vient <b>hiérarchiser l'espace</b> et construit une <b>expérience sensible</b>.</div>
<h3>Tadao Ando</h3>
<ul><li>Architecte <b>japonais</b>, <b>autodidacte</b>, <b>minimaliste</b> ; il mêle architecture et nature (eau, bois, paysage).</li>
<li>Il travaille la lumière <b>comme une matière</b>, un élément de conception qui crée des <b>contrastes</b> : lumière / ombre · intérieur / extérieur · lumière naturelle / matière brute.</li></ul>
<div class="box ex"><b class="t">⛪ L'Église de la Lumière (Ibaraki, Japon)</b>Une <b>ouverture en forme de croix</b> dans le mur de béton : la lumière projetée devient l'élément principal, elle <b>structure l'espace</b> et lui donne sa <b>dimension symbolique</b>. Le bâtiment est conçu pour que la lumière naturelle change les volumes.</div>
<h3>Peter Zumthor</h3>
<ul><li>Architecte <b>suisse</b> : la lumière est une <b>matière de construction</b>, comme le béton ou la pierre.</li>
<li>Elle « meuble » l'espace, crée des sensations physiques, une <b>atmosphère</b>.</li>
<li>Elle symbolise l'<b>intimité</b> et le <b>recueillement</b>.</li>
<li>Elle révèle la <b>rugosité des matériaux</b> (brut, beau).</li>
<li>Exemple d'un monolithe : pluie de rayons venue du haut, petit couloir obscur puis espace lumineux, <b>point focal</b> (le regard monte vers le ciel), reliefs sur les parois.</li></ul>
<div class="box tip"><b class="t">✅ Chez Zumthor</b>Lumière et matière sont <b>indissociables</b>.</div>
<h3>Conclusion sur la lumière</h3>
<p>C'est plus qu'un éclairage : elle <b>oriente le regard</b>, révèle la <b>texture</b> des matériaux, crée des <b>contrastes</b>, un <b>parcours</b> pour le visiteur, fait entrer l'extérieur à l'intérieur, crée une atmosphère de silence, de spiritualité et de recueillement (espaces religieux).</p>
<div class="box def"><b class="t">📘 Phrase de conclusion</b>La lumière devient un véritable <b>outil de mise en scène</b> : elle guide le regard, structure l'expérience et transforme l'espace en <b>expérience sensible</b>.</div>
`},
{id:"c4", part:3, cat:"insitu", title:"L'architecture in situ et les troglodytes", html:`
<div class="box def"><b class="t">📘 In situ (= « sur site »)</b>Désigne une conception <b>liée au lieu d'implantation</b>. La grotte incarne la <b>protection</b> : elle délimite le <b>dehors</b> et le <b>dedans</b>.</div>
<p>Questions : à partir de quel moment un endroit naturel devient-il un espace architectural ? Si l'homme donne une fonction à un lieu, cela change-t-il sa signification ?</p>
<h3>La grotte et l'architecture in situ</h3>
<table class="t"><tr><th>La grotte…</th><th>L'architecture in situ…</th></tr>
<tr><td>existe dans un lieu singulier</td><td>est pensée pour un lieu singulier</td></tr>
<tr><td>est constituée par la matière du site</td><td>dialogue avec les matériaux et les caractéristiques du site</td></tr>
<tr><td>épouse une géologie</td><td>prend en compte la topographie et les contraintes physiques</td></tr>
<tr><td>organise un rapport dedans / dehors</td><td>questionne les limites et les transitions</td></tr>
<tr><td>révèle une expérience sensorielle</td><td>construit une expérience spatiale et corporelle</td></tr>
<tr><td>entretient un rapport à la lumière naturelle</td><td>compose avec les conditions lumineuses du lieu</td></tr></table>
<h3>Notion « matière » : construire avec le lieu</h3>
<div class="box def"><b class="t">📘 L'habitat troglodyte</b>La <b>plus ancienne</b> architecture in situ : un espace aménagé dans la roche, le sol ou une paroi naturelle, adapté à ses besoins. La matière est <b>creusée</b> (alors que la grotte, elle, est déjà faite).</div>
<ul><li>Populations <b>sédentaires</b> (4e millénaire av. J.-C.).</li>
<li>Intérêt : montrer l'évolution du rapport <b>humain / nature</b>.</li>
<li><b>Le lieu devient lui-même le matériau.</b></li>
<li>On compose avec la lumière disponible, le climat, l'humidité, la densité de la roche.</li>
<li>Au lieu de construire <b>sur</b> le sol, on crée <b>à l'intérieur</b> de la pierre ; la forme des pièces dépend de la roche.</li>
<li>Forte intégration au paysage, température naturellement régulée, ouvertures limitées, <b>mobiliers encastrés</b>.</li></ul>
<div class="box ex"><b class="t">🏜️ Exemples</b><b>Cappadoce</b> (Turquie) : région investie par les troglodytes, habitations creusées dans la roche. <b>Vallée de la Loire</b> (France) : creusée dans le <b>tuffeau</b> (pierre calcaire), espaces transformés en habitations.</div>
<h3>Avantages et contraintes</h3>
<table class="t"><tr><th>Avantages</th><th>Contraintes</th></tr>
<tr><td>Bonne intégration dans le paysage</td><td>Lumière naturelle limitée</td></tr>
<tr><td>Température intérieure stable</td><td>Formes et dimensions dépendantes de la roche et du terrain</td></tr>
<tr><td>Forte identité architecturale, belle esthétique</td><td>Humidité selon la profondeur, manque de ventilation</td></tr>
<tr><td>Économie de matériaux (ceux du site)</td><td>Accessibilité compliquée, stabilité du terrain (effondrements)</td></tr></table>
<div class="box tip"><b class="t">✅ Conclusion troglodyte</b>L'architecture troglodyte est créée <b>à l'intérieur de la matière naturelle</b> : elle est <b>creusée et non construite</b>, c'est un espace conçu où l'on peut ajouter des éléments.</div>
`},
{id:"c5", part:3, cat:"excavee", title:"L'architecture excavée et Lalibela", html:`
<div class="box def"><b class="t">📘 Architecture excavée</b>Créée <b>par soustraction</b> : un espace obtenu en <b>creusant</b> le sol, la terre ou la roche pour faire apparaître le bâtiment.</div>
<ul><li>C'est un <b>processus inversé</b> par rapport à l'architecture classique (on enlève au lieu d'ajouter).</li>
<li>Sol et plafond ne sont pas forcément construits.</li>
<li>Apparition au <b>début du Néolithique</b>, chez des populations <b>sédentarisées au Proche-Orient</b> : habitations <b>semi-enterrées</b>.</li>
<li>Le passage à l'architecture excavée a été <b>progressif</b> ; elle est nettement marquée au <b>4e millénaire avant notre ère</b>.</li></ul>
<div class="box ex"><b class="t">🏺 Région de Beer-Sheva (Israël)</b><b>Jean Perrot</b> découvre dans les années <b>1950</b> un <b>village semi-enterré</b>. À partir de là, l'être humain passe de l'occupation d'un abri à l'<b>aménagement</b> de l'espace.</div>
<h3>Elle ne disparaît pas</h3>
<p>Entre l'Antiquité et le Moyen Âge, l'architecture se diversifie, mais l'architecture excavée reste et sert à : l'<b>habitat</b> · le <b>stockage</b> (alimentation) · l'<b>abri de défense</b> · la <b>sépulture</b>. Elle devient de plus en plus <b>complexe</b> : de vraies sculptures, pas de simples trous.</p>
<h3>Lalibela (Éthiopie)</h3>
<p>Site religieux majeur, chef-d'œuvre architectural : <b>11 églises excavées</b> organisées en <b>2 grands ensembles</b>. Témoignage exceptionnel et monumental.</p>
<div class="box def"><b class="t">📘 Le contexte</b>Le roi <b>Lalibela</b> (règne au <b>XIIIe siècle</b>) est à l'initiative du projet : il veut créer une <b>nouvelle Jérusalem</b>. Objectifs : <b>renforcer la foi chrétienne</b> orthodoxe · faire un grand <b>centre religieux</b> comme Jérusalem (concurrence) · <b>affirmer le pouvoir</b> politique et spirituel du royaume.</div>
<h3>Caractéristiques architecturales</h3>
<ul><li>Églises <b>taillées directement dans la roche</b> : le <b>tuf</b> volcanique, roche poreuse et légère.</li>
<li>On creuse <b>de haut en bas</b> pour dégager le bâtiment, puis on creuse l'intérieur.</li>
<li><b>Monolithe</b> = issu d'<b>un seul bloc</b> (mono = seul, lithe = pierre). À Lalibela on trouve aussi du <b>semi-monolithique</b>.</li>
<li>Un système de <b>tranchées et de cours</b> isole le monument de la roche ; un réseau de <b>tunnels et passages</b> relie les églises (sens religieux).</li>
<li>Intérieur : peintures, croix sculptées, tout est sculpté → signifie la foi.</li></ul>
<table class="t"><tr><th>Église</th><th>Particularité</th></tr>
<tr><td><b>Bete Medhane Alem</b></td><td>La <b>plus grande</b> église monolithique</td></tr>
<tr><td><b>Bete Giyorgis</b></td><td>Plan en <b>croix grecque</b> (la plus célèbre)</td></tr>
<tr><td><b>Bete Maryam</b></td><td>Remarquable pour sa <b>décoration</b> et son importance religieuse</td></tr>
<tr><td><b>Bete Amanuel</b></td><td><b>Façade élaborée</b> qui détonne avec les autres</td></tr></table>
<div class="box tip"><b class="t">✅ Un paysage sacré</b>Lalibela n'est pas qu'un monument : <b>topographie, circulation, architecture et pratique religieuse</b> forment un tout. Importance religieuse (des milliers de fidèles, ex. à Noël), historique et architecturale (prouesse technique), touristique (logements, restaurants).</div>
<h3>Menaces et conservation</h3>
<table class="t"><tr><th>Menaces</th><th>Pour conserver</th></tr>
<tr><td>Écroulements, instabilité du sol · <b>infiltrations d'eau</b> (érosion de la roche) · manque de moyens · réchauffement climatique · tourisme qui perturbe le culte · conflits régionaux</td><td>Améliorer le <b>drainage</b> (l'eau ne stagne plus au fond des cours) · suivi scientifique · restauration adaptée · gestion des touristes · <b>participation de la communauté</b> (prêtres, artisans) · coopération avec l'<b>UNESCO</b> · <b>documentation numérique</b> (scan 3D)</td></tr></table>
<div class="box def"><b class="t">📘 Conclusion</b>Des églises <b>rupestres</b> d'une valeur inestimable, témoins de la profondeur spirituelle de l'Éthiopie médiévale. Leur sauvegarde demande une approche <b>plurielle</b> (autorités, institutions internationales, spécialistes, communautés locales). Préserver Lalibela, c'est garder une <b>mémoire collective</b> et une <b>identité culturelle</b> toujours vivante.</div>
`},
];

// ================== FICHE DE RÉVISION ==================
const FICHE = `
<h2>🏗️ Bâtiment</h2>
<div class="grid g2">
<div class="card"><h3>🧱 Fondations</h3><b>Superficielles</b> &lt; 3 m : semelle isolée (poteau, ponctuelle), filante (mur, linéaire), radier (dalle).<br><b>Semi-profondes</b> 2–6 m : puits + longrines.<br><b>Profondes</b> &gt; 6 m : pieux, micropieux.<br>Mur <b>centré</b> sur la semelle · semelle 40–60 cm × 20 cm min · hors-gel ≥ 50 cm.</div>
<div class="card"><h3>🧪 Béton armé</h3>Béton = ciment + sable + gravillons + eau (règle <b>1-2-3</b> + ½ eau).<br>Acier = <b>traction</b>, béton = <b>compression</b>.<br><b>2 HA12</b> = 2 barres haute adhérence Ø 12 mm.<br>Enrobage 2–3 cm · banche = coffrage métal.</div>
<div class="card"><h3>⛓️ Chaînages</h3><b>Horizontal</b> (planchers, arase) → évite l'<b>effet tonneau</b>.<br><b>Vertical</b> (angles, tous les 3–5 m) → évite l'<b>effet pagode</b>.<br><b>Incliné</b> : pignon &gt; 1,50 m.<br>15 × 15 cm, 4 fers · recouvrement <b>60 × Ø</b> · toujours reliés, jamais interrompus.</div>
<div class="card"><h3>🏠 Murs</h3>5 fonctions : porter, protéger, séparer, confort, esthétique.<br>Refend = porteur <b>intérieur</b> · cloison = non porteuse · soutènement = retient la terre.<br>3 grilles : <b>rôle · position · mode constructif</b>.<br>Ancien : chaux, jamais de ciment.</div>
<div class="card"><h3>🪟 Baies</h3>Linteau (+20 cm/côté) · jambages · appui (≥ 10 %) · feuillure · retombée · allège (0,80–1,10 m).<br>Française = vers l'intérieur · anglaise = vers l'extérieur.<br><b>AEV</b> : Air 1–4 · Eau 1A–9A · Vent 1–5 + A–C.<br>CE = passeport européen.</div>
<div class="card"><h3>🔧 Pose des baies</h3>Feuillure · tunnel · applique · précadre · bloc-baie.<br>Étanchéité <b>3 niveaux</b> : ext. l'eau · centre drainage · int. air + vapeur.<br>Jeu 10–15 mm · rejingot · goutte d'eau à 2 cm du nu.<br>125 × 120 → <b>HNB 1,25 · LNB 1,20</b>.</div>
<div class="card"><h3>🪵 Plancher bois</h3>Poutre 180×180 · solive 65×180 · chevêtre 120×180 · lambourde 60×40.<br>Entraxe <b>40–60 cm</b> · h ≈ <b>portée ÷ 20</b>.<br>Enchevêtrure = solives doublées + chevêtres + solives coupées.<br>Entretoise contre le <b>déversement</b> · DTU 51.3.</div>
<div class="card"><h3>🏢 Plancher béton</h3>Dalle pleine 15–20 cm (≈ portée ÷ 25 à 30) · dallage 12–20 cm · dalle de compression 4–5 cm (16+4) · prédalle 5–6 cm · collaborant 10–20 cm.<br>Poutrelles-hourdis : maison, portée 6–7 m, <b>ne jamais couper une poutrelle</b>.<br>Niveau fini − niveau brut = complexe de sol.</div>
<div class="card"><h3>🔥 Plancher chauffant</h3>Eau 30–40 °C · sol ≤ <b>28 °C</b> · tubes <b>PER</b> espacés 10–20 cm · 8–12 cm de hauteur.<br>Hypocauste romain (praefurnium, pilettes, tubuli).<br>Tester avant de couler · bande périphérique.<br>✅ carrelage, pierre · ❌ moquette épaisse.</div>
</div>
<h2>🧪 Matériaux</h2>
<div class="grid g2">
<div class="card"><h3>📘 Matériau</h3>Matière transformée par l'homme pour une fonction technique, esthétique ou structurelle.<br>Choix = <b>technique + usage + esthétique</b> (+ budget).<br>4 registres : mécanique, physique, chimique, sensoriel.</div>
<div class="card"><h3>🧪 4 familles</h3><b>Organiques</b> (bois, liège) : légers, chauds, craignent eau/feu.<br><b>Minéraux</b> (pierre, béton, verre) : lourds, inertie.<br><b>Métalliques</b> (acier, laiton) : fins, corrosion.<br><b>Composites</b> (stratifié, Corian) : matrice + renfort.</div>
<div class="card"><h3>📋 Réglementation</h3>Feu : Euroclasses <b>A1 → F</b> (+ s, d, fl) ; ancien M0–M4.<br>COV : <b>A+ → C</b>.<br>FDES (INIES) · FSC/PEFC · CE · colles <b>E1</b>.</div>
<div class="card"><h3>🔩 Métaux</h3>Inox ≥ 10,5 % chrome · <b>316</b> en bord de mer.<br>Laiton = cuivre + zinc · bronze = cuivre + étain.<br>Corrosion galvanique : le moins noble se corrode.</div>
<div class="card"><h3>🪚 Panneaux</h3>OSB (lamelles orientées) · aggloméré (particules) · <b>MDF</b> (fibres, laqué) · contreplaqué (plis croisés) · lamellé-collé.<br>Zone humide : MDF V100.<br>Assemblages : bout à bout, recouvrement, sur chant, tenon-mortaise.</div>
<div class="card"><h3>🎨 Murs</h3>Peinture = liant + solvant + pigments/charges + adjuvants.<br>Acrylique (résidentiel) · glycéro (boiseries).<br>Vernis = film · lasure = pénètre.<br>Intissé : on encolle <b>le mur</b>.</div>
<div class="card"><h3>🟫 Sols</h3><b>UPEC</b> : Usure, Poinçonnement, Eau, Chimique.<br>Cuisine/SdB U3 P3 E2 C2.<br>Massif (rabotable) · contrecollé (stable) · stratifié ≠ parquet.<br>Roches magmatiques / sédimentaires / métamorphiques.</div>
<div class="card"><h3>📝 Prescription</h3>Où ? Quoi ? Sur quoi ? Préparer le support ? Comment poser ? Finitions ? Points à vérifier ?<br>Matériau · lieu · dépose · support · pose · finitions.</div>
</div>
<h2>🏛️ Culture architecturale</h2>
<div class="grid g2">
<div class="card"><h3>🦬 Préhistoire</h3>Avant l'écriture · 4 réflexions : espace, matière, lumière, expérience sensorielle.<br>Paléolithique (nomade) · Mésolithique (transition) · Néolithique (sédentaire, villages).</div>
<div class="card"><h3>🗿 Art mobilier / pariétal</h3><b>Mobilier</b> : objet déplaçable (os, ivoire, pierre), Vénus de Willendorf ≈ 25 000 ans, 1re réflexion sur le design.<br><b>Pariétal</b> : sur la paroi, transforme l'espace. Lascaux (1940), Chauvet (1994, ≈ 36 000 ans), Altamira.</div>
<div class="card"><h3>🕳️ La grotte</h3>Porche (habitat, lumière, vestiges) → grande salle (transition) → profondeur (intime, rituel, art pariétal).<br>Paroi = support de narration · mur = espace d'expression.</div>
<div class="card"><h3>💡 Lumière</h3>Matériau de conception : hiérarchise l'espace.<br><b>Ando</b> (Japon) : Église de la Lumière, croix.<br><b>Zumthor</b> (Suisse) : lumière = matière, atmosphère.<br>Outil de mise en scène.</div>
<div class="card"><h3>🏜️ In situ / troglodyte</h3>In situ = conçu pour le lieu.<br>Troglodyte = la plus ancienne in situ, <b>creusée, pas construite</b> ; le lieu devient le matériau.<br>Cappadoce · vallée de la Loire (tuffeau).</div>
<div class="card"><h3>⛪ Excavée / Lalibela</h3>Excavée = par <b>soustraction</b> (Néolithique, Proche-Orient, 4e millénaire).<br>Lalibela (Éthiopie, roi Lalibela, XIIIe s.) : 11 églises, nouvelle Jérusalem, tuf, monolithe, Bete Giyorgis en croix grecque.</div>
</div>`;

// ================== FLASHCARDS ==================
const FLASH = [
// Bâtiment
["Les 3 familles de fondations","<b>Superficielles</b> (&lt; 3 m), <b>semi-profondes</b> (2 à 6 m), <b>profondes</b> (&gt; 6 m)."],
["Semelle isolée, filante, radier : sous quoi ?","Isolée : sous un <b>poteau</b> · filante : sous un <b>mur porteur</b> · radier : sous <b>tout le bâtiment</b>."],
["Règle clé de la semelle filante","Le mur est toujours <b>centré</b> sur la semelle (pas de tassement différentiel)."],
["Qu'est-ce que la profondeur hors-gel ?","La profondeur où le sol ne gonfle plus sous l'effet du <b>gel</b> (dépend de l'altitude et du département)."],
["Que signifie 2 HA12 ?","<b>2 barres d'acier Haute Adhérence de 12 mm</b> de diamètre."],
["Pourquoi met-on de l'acier dans le béton ?","Le béton résiste à la <b>compression</b>, l'acier apporte la résistance à la <b>traction</b>."],
["Règle du béton « 1, 2, 3 »","1 volume de <b>ciment</b>, 2 de <b>sable</b>, 3 de <b>gravillons</b> (+ ½ volume d'eau)."],
["Effet tonneau / effet pagode","<b>Tonneau</b> : le mur gonfle sans chaînage <b>horizontal</b>. <b>Pagode</b> : les angles se soulèvent sans chaînage <b>vertical</b>."],
["Quand le chaînage incliné est-il obligatoire ?","Quand la hauteur sous pointe du <b>pignon</b> dépasse <b>1,50 m</b>."],
["Recouvrement des fers d'un chaînage","Au moins <b>60 × le diamètre</b> : fers de 10 mm → <b>60 cm</b>."],
["Qu'est-ce qu'un mur de refend ?","Un mur <b>porteur intérieur</b>."],
["Les 5 fonctions d'un mur","<b>Porter, protéger, séparer, confort, esthétique</b>."],
["Les 3 grilles de lecture d'un mur","<b>Rôle structurel · position · mode constructif</b>."],
["Pourquoi pas de ciment sur un mur ancien ?","Il <b>bloque l'humidité</b> et détruit la pierre : on utilise la <b>chaux</b>."],
["Qu'est-ce qu'un linteau ?","L'élément horizontal <b>au-dessus de la baie</b> qui reprend les charges ; il dépasse d'au moins 20 cm de chaque côté."],
["Qu'est-ce que l'allège ?","La partie pleine <b>sous la fenêtre</b> (0,80 à 1,10 m) ; inexistante pour une porte-fenêtre."],
["Qu'est-ce que la retombée ?","La partie de mur entre le <b>linteau et le plafond</b>."],
["Qu'est-ce que la feuillure ?","Le <b>retrait</b> dans le contour de la baie qui reçoit le <b>dormant</b>."],
["Française ou anglaise ?","À la française : ouvre vers l'<b>intérieur</b> · à l'anglaise : vers l'<b>extérieur</b>."],
["Que veut dire AEV ?","<b>A</b>ir (perméabilité, 1–4) · <b>E</b>au (étanchéité, 1A–9A) · <b>V</b>ent (résistance, 1–5 + A–C)."],
["Le marquage CE est-il une certification ?","<b>Non</b> : c'est un « passeport européen » obligatoire."],
["Les 3 poses traditionnelles d'une menuiserie","En <b>feuillure</b>, en <b>tunnel</b>, en <b>applique</b>."],
["Les 3 niveaux d'étanchéité d'une baie","Extérieur : l'<b>eau</b> · centre : le <b>drainage</b> · intérieur : l'<b>air et la vapeur</b>."],
["Pente minimale d'un appui de baie","<b>≥ 10 %</b> vers l'extérieur (1 cm pour 10 cm)."],
["Rejingot et goutte d'eau","<b>Rejingot</b> : relief-butée et relevé d'étanchéité · <b>goutte d'eau</b> : rainure en sous-face qui coupe la capillarité."],
["Fenêtre 125 × 120 : HNB et LNB ?","<b>HNB = 1,25 m</b> (hauteur) · <b>LNB = 1,20 m</b> (largeur)."],
["Entraxe courant des solives","<b>40 à 60 cm</b>."],
["Hauteur d'une solive (ordre de grandeur)","h ≈ <b>portée ÷ 20</b> (4 m → 20 cm)."],
["Qu'est-ce qu'un chevêtre ?","La pièce qui <b>ferme la trémie</b> et reprend les solives coupées."],
["Qu'est-ce que l'enchevêtrure ?","Solives doublées + chevêtres + solives coupées autour d'une <b>trémie</b>."],
["À quoi sert une entretoise ?","Empêcher les solives de se coucher : le <b>déversement</b>."],
["Plancher de Serlio","Couvrir une pièce avec des bois <b>trop courts</b> : chaque pièce s'appuie sur sa voisine (<b>structure réciproque</b>)."],
["Qu'est-ce que le complexe de sol ?","Tout ce qui est posé sur la structure : isolant, chauffage, chape, revêtement (= niveau fini − niveau brut)."],
["Que veut dire « 16 + 4 » ?","16 cm d'<b>entrevous</b> + 4 cm de <b>dalle de compression</b>."],
["Plancher collaborant : le principe","Béton coulé sur un <b>bac acier</b> qui sert de coffrage <b>et</b> d'armature."],
["Prédalle : le principe","Plaque préfabriquée de <b>5–6 cm</b> qui sert de coffrage, complétée par du béton coulé."],
["Épaisseur d'une dalle pleine","<b>15 à 20 cm</b> (≈ portée ÷ 25 à 30)."],
["Températures d'un plancher chauffant à eau","Eau <b>30–40 °C</b> · sol <b>28 °C maximum</b>."],
["Que signifie PER ?","<b>Polyéthylène réticulé</b> (le tube du plancher chauffant, pas du cuivre)."],
["Qu'est-ce que l'hypocauste ?","Le chauffage par le sol des <b>Romains</b> : air chaud du praefurnium sous un sol porté par des pilettes."],
["Bon et mauvais revêtement sur plancher chauffant","✅ Carrelage, pierre, béton ciré · ❌ <b>moquette épaisse</b>, parquet massif épais."],
// Matériaux
["Définition d'un matériau","Une matière <b>transformée par l'homme</b> pour une fonction technique, esthétique ou structurelle."],
["Les 3 critères de choix d'un matériau","<b>Technique, usage, esthétique</b> (+ budget)."],
["Les 4 familles de matériaux","<b>Organiques, minéraux, métalliques, composites</b>."],
["Composite = ?","Une <b>matrice</b> (résine, ciment) + un <b>renfort</b> (fibres)."],
["Euroclasses","Réaction au feu de <b>A1</b> (incombustible) à <b>F</b> ; remplace l'ancien M0–M4."],
["Étiquette COV","De <b>A+</b> (très faibles émissions) à <b>C</b>."],
["Qu'est-ce que la corrosion galvanique ?","Deux métaux différents + humidité : le <b>moins noble</b> se corrode."],
["Laiton et bronze","Laiton = <b>cuivre + zinc</b> · bronze = <b>cuivre + étain</b>."],
["Pourquoi le bois paraît chaud ?","Il <b>conduit peu la chaleur</b> (la pierre et le métal, beaucoup)."],
["Hygroscopique","Qui absorbe et restitue l'<b>humidité</b> de l'air (le bois)."],
["MDF, OSB, aggloméré","MDF = <b>fibres</b> · OSB = <b>lamelles orientées</b> · aggloméré = <b>particules</b>."],
["Vernis ou lasure ?","Vernis = <b>film</b> en surface · lasure = <b>pénètre</b> et laisse respirer le bois."],
["Les constituants d'une peinture","Liant + solvant + pigments/charges + adjuvants."],
["Que veut dire UPEC ?","<b>U</b>sure · <b>P</b>oinçonnement · <b>E</b>au · <b>C</b>himique."],
["UPEC d'une cuisine / salle de bains","<b>U3 P3 E2 C2</b>."],
["Parquet massif ou contrecollé ?","Massif : une essence, <b>rabotable</b> · contrecollé : usure + âme + contreparement, <b>plus stable</b>."],
["Les 3 types de roches","<b>Magmatiques</b> (granit) · <b>sédimentaires</b> (calcaire) · <b>métamorphiques</b> (marbre)."],
["Les 7 questions d'une prescription","Où ? Quoi ? Sur quoi ? Préparer le support ? Comment poser ? Finitions ? Points à vérifier ?"],
// Culture
["Définition de la préhistoire","La période qui <b>précède l'écriture</b>."],
["Les 3 périodes de la préhistoire","<b>Paléolithique</b> (nomade) · <b>Mésolithique</b> (transition) · <b>Néolithique</b> (sédentaire)."],
["Les 4 réflexions en architecture","<b>Espace, matière, lumière, expérience sensorielle</b>."],
["Art mobilier ou art pariétal ?","Mobilier : objet <b>déplaçable</b> · pariétal : sur la <b>paroi</b> des grottes."],
["Vénus de Willendorf","Statuette ≈ <b>25 000 ans</b>, proportions exagérées, pas de visage, transportable."],
["Lampe Pipistrello","<b>Gae Aulenti</b>, <b>1965</b> : fonction, symbole, forme, matière."],
["Lascaux et Chauvet","Lascaux : Dordogne, découverte en <b>1940</b> · Chauvet : découverte en <b>1994</b>, ≈ 36 000 ans."],
["Les 3 zones d'une grotte","<b>Porche</b> (habitat) → <b>grande salle</b> (transition) → <b>profondeur</b> (rituel, art pariétal)."],
["Tadao Ando","Architecte <b>japonais</b> autodidacte : lumière comme matière · Église de la Lumière (croix)."],
["Peter Zumthor","Architecte <b>suisse</b> : la lumière est une matière de construction, crée une atmosphère."],
["In situ","« Sur site » : une conception liée au <b>lieu d'implantation</b>."],
["Troglodyte","Habitat <b>creusé</b> dans la roche : la plus ancienne architecture in situ."],
["Architecture excavée","Créée par <b>soustraction</b> : on creuse pour faire apparaître le bâtiment."],
["Lalibela : où, qui, quoi ?","En <b>Éthiopie</b> · le roi <b>Lalibela</b> (XIIIe s.) · <b>11 églises</b> creusées dans le tuf : une nouvelle Jérusalem."],
["Que signifie monolithe ?","Issu d'<b>un seul bloc</b> de pierre."],
["Bete Giyorgis","L'église de Lalibela en <b>croix grecque</b>."],
];
