// t: "qcm" | "vf" | "in"  — a: index (qcm), bool (vf), [réponses acceptées] (in)
const QB = [];
const Q  = (c,q,ch,a,e,code) => QB.push({t:"qcm",c,q,ch,a,e,code});
const VF = (c,q,a,e,code)    => QB.push({t:"vf",c,q,a,e,code});
const IN = (c,q,a,e,code)    => QB.push({t:"in",c,q,a:[].concat(a),e,code});

// =============================================================== BÂTIMENT
// ---------- FONDATIONS ----------
Q("fondations","Quel type de fondation place-t-on sous un mur porteur ?",["Une semelle filante","Une semelle isolée","Un pieu","Un radier"],0,"La semelle <b>filante</b> reprend une charge <b>linéaire</b>, sous un mur porteur.");
Q("fondations","Quel type de fondation place-t-on sous un poteau ?",["Une semelle isolée","Une semelle filante","Une longrine","Un chaînage"],0,"Sous un poteau, la charge est <b>ponctuelle</b> : semelle <b>isolée</b>.");
Q("fondations","Qu'est-ce qu'un radier ?",["Une dalle de fondation continue sous tout le bâtiment","Une semelle sous un poteau","Un pieu très profond","Un mur enterré"],0,"Le radier est une <b>dalle continue</b> : sol peu portant ou fortes charges.");
Q("fondations","Entre quelles profondeurs parle-t-on de fondations semi-profondes ?",["Entre 2 et 6 m","Entre 0 et 50 cm","Entre 10 et 20 m","Au-delà de 30 m"],0,"Semi-profondes : <b>2 à 6 m</b> (puits, plots, reliés par des longrines).");
Q("fondations","Quelle fondation est dite profonde ?",["Le pieu","La semelle filante","La semelle isolée","Le radier"],0,"Pieux, micropieux, barrettes : fondations <b>profondes</b>. Semelles et radier sont superficiels.");
Q("fondations","Pourquoi le mur doit-il être centré sur la semelle filante ?",["Pour une pression homogène sur le sol et éviter les tassements différentiels","Pour économiser du béton","Pour faciliter le passage des gaines","Pour l'esthétique de la façade"],0,"Un mur décentré charge un côté plus que l'autre : <b>tassements différentiels</b>, fissures.");
Q("fondations","Que désigne « 2 HA12 » ?",["2 barres d'acier haute adhérence de 12 mm de diamètre","2 hourdis de 12 cm","12 barres de 2 mm","Une semelle de 2 m sur 12 cm"],0,"HA = <b>Haute Adhérence</b>, 12 = diamètre en <b>mm</b>.");
Q("fondations","Que retient la règle du béton « 1, 2, 3 » ?",["1 volume de ciment, 2 de sable, 3 de gravillons","1 volume d'eau, 2 de ciment, 3 de sable","1 m³ de béton pour 2 m² et 3 cm","1 acier, 2 coffrages, 3 jours de séchage"],0,"1 ciment, 2 sable, 3 gravillons et un demi-volume d'eau.");
Q("fondations","Quel est le rôle de l'acier dans le béton armé ?",["Apporter la résistance à la traction","Rendre le béton étanche","Accélérer le séchage","Isoler du froid"],0,"Le béton résiste bien à la compression mais mal à la <b>traction</b> : l'acier compense.");
Q("fondations","Qu'est-ce qu'une banche ?",["Un coffrage vertical métallique pour murs et voiles béton","Une barre d'acier","Une fondation profonde","Une fine couche de béton sous la semelle"],0,"Les banches sont des coffrages <b>métalliques</b>, modulaires et réutilisables.");
Q("fondations","Qu'est-ce que le béton de propreté ?",["Une fine couche coulée avant la semelle pour assainir le fond de fouille","Un béton décoratif","Le béton du dernier étage","Un béton sans ciment"],0,"Il protège le fond de fouille avant de couler la semelle.");
Q("fondations","Qu'est-ce que l'enrobage ?",["L'épaisseur de béton entre l'armature et le coffrage (2–3 cm)","La peinture des aciers","Le recouvrement de deux barres","Le film autour de la semelle"],0,"L'enrobage protège l'acier de la corrosion : <b>2 à 3 cm</b>.");
VF("fondations","La profondeur hors-gel est la même dans toute la France.",false,"Faux : elle varie selon l'<b>altitude</b> et le <b>département</b>.");
VF("fondations","Un drain périphérique protège l'ouvrage contre les eaux de ruissellement.",true,"Oui, il entoure la fondation et évacue l'eau.");
VF("fondations","Un coffrage perdu reste en place après le séchage du béton.",true,"Oui (ex. blocs polystyrène : coffrage isolant).");
VF("fondations","Le type de fondation est choisi grâce à l'étude géotechnique.",true,"Oui, elle détermine la résistance et la profondeur du bon sol.");
IN("fondations","Quel est le nom de la couche de sol assez résistante pour recevoir les fondations ? (« bon … »)",["sol","bon sol"],"Le <b>bon sol</b> (ou sol d'assise).");

// ---------- CHAÎNAGE ----------
Q("chainage","Quel désordre le chaînage horizontal évite-t-il ?",["L'effet tonneau (le mur gonfle)","L'effet pagode (les angles se soulèvent)","Les remontées capillaires","La condensation"],0,"Sans chaînage <b>horizontal</b>, le mur gonfle sous les charges : <b>effet tonneau</b>.");
Q("chainage","Quel désordre le chaînage vertical évite-t-il ?",["L'effet pagode","L'effet tonneau","Le pont thermique","Le déversement"],0,"Sans chaînage <b>vertical</b>, les angles se soulèvent et fissurent : <b>effet pagode</b>.");
Q("chainage","Où place-t-on le chaînage horizontal ?",["Au niveau des planchers et au sommet des murs (arase)","Uniquement dans les angles","Sous la semelle","Dans les cloisons"],0,"C'est la « ceinture » : planchers + arase.");
Q("chainage","Où place-t-on les chaînages verticaux ?",["Aux angles, aux liaisons et tous les 3 à 5 m dans les murs longs","Uniquement au milieu des murs","Sous les fenêtres seulement","Dans les cloisons placo"],0,"Angles, liaisons avec poteaux et refends, montants des grandes ouvertures, et tous les 3 à 5 m.");
Q("chainage","À partir de quelle hauteur sous pointe du pignon le chaînage incliné est-il obligatoire ?",["1,50 m","50 cm","3 m","6 m"],0,"Au-delà de <b>1,50 m</b>, on ferraille le pignon (rampant).");
Q("chainage","Quelle est la section minimale d'un chaînage horizontal ?",["15 × 15 cm","5 × 5 cm","50 × 50 cm","1 × 1 m"],0,"<b>15 × 15 cm</b> avec 4 fers de 8 ou 10 mm.");
Q("chainage","De quoi est fait un chaînage ?",["D'acier noyé dans du béton","De bois massif","De briques creuses","De plâtre"],0,"Chaînage = <b>acier + béton</b> = béton armé.");
Q("chainage","Pourquoi une baie fragilise-t-elle un mur ?",["Elle interrompt sa continuité porteuse","Elle laisse passer la lumière","Elle est trop lourde","Elle refroidit le mur"],0,"Le mur n'est plus continu au droit de l'ouverture : il faut reporter les charges (linteau, chaînage de baie).");
VF("chainage","Un chaînage peut être interrompu pour laisser passer une panne de charpente.",false,"Faux : un chaînage n'est <b>jamais interrompu</b>.");
VF("chainage","Les chaînages verticaux et horizontaux doivent être reliés entre eux et aux semelles.",true,"Oui, pour former un squelette complet, avant le coulage.");
VF("chainage","Le chaînage a un rôle parasismique.",true,"Oui : il aide la maçonnerie à résister aux séismes (Eurocode 8).");
VF("chainage","Le chaînage incliné est aussi appelé chaînage rampant.",true,"Oui, il suit la pente du pignon.");
IN("chainage","Comment appelle-t-on aussi le chaînage horizontal ? (un mot)",["ceinture","la ceinture"],"On l'appelle la <b>ceinture</b>.");
IN("chainage","Le recouvrement des fers vaut au moins combien de fois leur diamètre ?",["60"],"Au moins <b>60 fois</b> le diamètre (Eurocode 8).");

// ---------- MURS ----------
Q("murs","Qu'est-ce qu'un mur de refend ?",["Un mur porteur situé à l'intérieur du bâtiment","Une cloison non porteuse","Un mur qui retient la terre","Un mur partagé entre deux voisins"],0,"Le refend est un mur <b>porteur intérieur</b>.");
Q("murs","Quel mur retient une masse de terre ?",["Le mur de soutènement","Le mur de refend","La cloison","Le mur de façade"],0,"Le mur de <b>soutènement</b> résiste à la poussée horizontale du sol. Il nécessite un drainage.");
Q("murs","Qu'est-ce qu'une cloison ?",["Une paroi intérieure non porteuse","Un mur porteur extérieur","Une fondation","Un mur de soubassement"],0,"La cloison sépare les pièces sans rien porter (placo, briques creuses, panneaux bois).");
Q("murs","À qui appartient un mur mitoyen ?",["Pour moitié à chacun des deux voisins","Au plus ancien propriétaire","À la commune","À l'architecte"],0,"Le mur de mitoyenneté appartient <b>pour moitié</b> à chaque voisin.");
Q("murs","Quelles sont les 3 grilles de lecture d'un mur ?",["Rôle structurel, position, mode constructif","Couleur, prix, épaisseur","Hauteur, largeur, poids","Matière, lumière, odeur"],0,"Porte-t-il ? Où est-il ? De quoi est-il fait ?");
Q("murs","Quelle fonction du mur correspond à la régulation de l'humidité par la pierre ou la terre ?",["Le confort hygrométrique","La fonction de séparation","La fonction mécanique","La fonction esthétique"],0,"Pierre, terre, brique absorbent et restituent la vapeur d'eau : confort <b>hygrométrique</b>.");
Q("murs","Que faut-il utiliser pour rénover un mur en maçonnerie ancienne ?",["De la chaux","Un enduit ciment","Une peinture étanche","Une bâche plastique"],0,"Le ciment bloque l'humidité et détruit la pierre : on utilise la <b>chaux</b>.");
Q("murs","Quelles sont les dimensions moyennes d'un parpaing ?",["50 × 20 × 20 cm","22 × 11 × 5 cm","100 × 50 × 10 cm","10 × 10 × 10 cm"],0,"Parpaing ≈ 50 cm de long, 20 de haut, 20 d'épaisseur. La brique fait ≈ 22 × 11 × 5 cm.");
Q("murs","Quel est le principal inconvénient thermique d'une ossature métallique ?",["L'acier conduit la chaleur : ponts thermiques, ITE obligatoire","L'acier pourrit","L'acier attire les insectes","L'acier est trop lourd à monter"],0,"L'acier est conducteur : il faut une isolation par l'extérieur (ITE) rigoureuse.");
Q("murs","Qu'est-ce qu'un bloc coffrant isolant (BCI) ?",["Deux parois isolantes reliées, remplies de béton armé","Un parpaing creux","Une brique de terre crue","Un panneau de placo"],0,"Il sert de <b>coffrage perdu</b> et d'isolation.");
Q("murs","Qu'est-ce que le contreventement ?",["Ce qui rigidifie un bâtiment contre le vent et les séismes","Une protection contre la pluie","Un revêtement de façade","Un type de fenêtre"],0,"Il reprend les <b>efforts horizontaux</b>.");
Q("murs","Qu'est-ce qu'un bardage ?",["Un revêtement extérieur rapporté sur une façade","Un mur porteur","Une fondation","Un isolant intérieur"],0,"Bardage bois ou métal, souvent avec lame d'air ventilée.");
VF("murs","On peut supprimer un mur porteur sans étude structurelle si le client le demande.",false,"Jamais : il faut une étude structurelle et souvent une compensation (poutre, IPN).");
VF("murs","Un mur de façade est toujours porteur.",false,"Faux : il peut être porteur <b>ou non</b>.");
VF("murs","Le béton cellulaire est léger et isolant.",true,"Oui (aussi appelé siporex).");
VF("murs","L'inertie thermique est la capacité à stocker puis restituer la chaleur.",true,"Oui.");
IN("murs","Comment appelle-t-on un mur porteur situé obligatoirement à l'intérieur ?",["refend","mur de refend","un mur de refend"],"Un mur de <b>refend</b>.");

// ---------- BAIES ----------
Q("baies","Qu'est-ce qu'un linteau ?",["L'élément horizontal au-dessus de la baie qui reprend les charges","La partie pleine sous la fenêtre","Le montant vertical de la baie","Le cadre fixe de la fenêtre"],0,"Le linteau reporte les charges du mur sur les jambages.");
Q("baies","Qu'est-ce que l'allège ?",["La partie pleine sous la fenêtre","La partie de mur au-dessus du linteau","Le retrait qui reçoit le dormant","La pente de l'appui"],0,"Allège = mur plein sous la fenêtre, 0,80 à 1,10 m.");
Q("baies","Qu'est-ce que la retombée ?",["La partie de mur entre le linteau et le plafond","La partie basse de la baie","Le vantail qui bascule","La goutte d'eau"],0,"Retombée = hauteur entre le linteau et le plafond (plancher haut).");
Q("baies","Qu'est-ce que la feuillure ?",["Un retrait dans le contour de la baie pour recevoir le dormant","Une feuille de verre","Le vantail mobile","Une pièce de charpente"],0,"Profondeur 20–25 mm, largeur 10–15 mm.");
Q("baies","De combien le linteau doit-il dépasser de chaque côté de la baie ?",["Au moins 20 cm","1 cm","2 m","Il ne dépasse pas"],0,"Il prend appui d'au moins <b>20 cm</b> sur chaque jambage.");
Q("baies","Une fenêtre à la française ouvre…",["vers l'intérieur","vers l'extérieur","en coulissant","en basculant vers le haut"],0,"À la française = vers l'<b>intérieur</b> ; à l'anglaise = vers l'extérieur.");
Q("baies","Une fenêtre oscillo-battante tourne autour…",["d'un axe vertical et d'un axe horizontal","d'un axe vertical seulement","d'aucun axe, elle coulisse","d'un axe diagonal"],0,"Elle s'ouvre comme une française et bascule en soufflet.");
Q("baies","Que mesure la lettre E du classement AEV ?",["L'étanchéité à l'eau","L'épaisseur du vitrage","L'esthétique","L'énergie consommée"],0,"A = air, <b>E = eau</b>, V = vent.");
Q("baies","Dans le classement AEV, un indice plus élevé signifie…",["une meilleure performance","une moins bonne performance","une fenêtre plus grande","une fenêtre moins chère"],0,"Plus l'indice est élevé, meilleure est la performance.");
Q("baies","Qu'est-ce que le marquage CE ?",["Un passeport européen obligatoire, pas une certification","Un label acoustique","Une certification bois","Un classement AEV"],0,"Il permet aux produits de circuler dans l'espace économique européen.");
Q("baies","Quel gaz remplit souvent la lame d'un double vitrage ?",["L'argon","L'hélium","L'oxygène","Le CO₂"],0,"Air, <b>argon</b> ou krypton.");
Q("baies","Que garantit le label Acotherm ?",["Des performances acoustiques (AC) et thermiques (Th)","La résistance au feu","L'origine du bois","L'étanchéité à l'eau seulement"],0,"AC1 à AC4 et Th1 à Th11 : plus c'est élevé, mieux c'est.");
Q("baies","Pour une porte-fenêtre, l'allège est…",["inexistante","de 1,10 m","de 0,80 m","de 2 m"],0,"La porte-fenêtre descend jusqu'au sol.");
VF("baies","Aux étages, une fenêtre dont l'allège fait moins de 0,90 m doit avoir une protection jusqu'à au moins 1 m.",true,"Oui : barre d'appui + élément de protection.");
VF("baies","Une fenêtre à l'anglaise ouvre vers l'intérieur.",false,"Faux : à l'anglaise ouvre vers l'<b>extérieur</b>.");
VF("baies","Le triple vitrage est surtout utile dans les régions très froides.",true,"Oui.");
VF("baies","Les jambages sont les montants verticaux de chaque côté de la baie.",true,"Oui : ils portent le linteau.");
IN("baies","Comment s'appelle la partie basse d'une porte (équivalent de l'appui pour une fenêtre) ?",["seuil","le seuil","un seuil"],"Le <b>seuil</b>.");

// ---------- POSE ----------
Q("pose","Quelle pose place la menuiserie dans l'épaisseur du mur, sans feuillure ?",["La pose en tunnel","La pose en feuillure","La pose en applique","La pose sur précadre"],0,"Tunnel = dans l'épaisseur, fixée dans les tableaux.");
Q("pose","Quelle pose assure le mieux la continuité de l'isolation intérieure ?",["La pose en applique","La pose en tunnel","Le scellement humide","La pose en feuillure"],0,"En applique contre le nu, l'isolant intérieur passe sans coupure.");
Q("pose","Quelle pose est la plus classique en maçonnerie traditionnelle ?",["En feuillure","En applique","Sur précadre","En bloc-baie"],0,"Encastrée dans une feuillure du tableau.");
Q("pose","Qu'est-ce qu'un précadre ?",["Un cadre posé au gros œuvre sur lequel la menuiserie se clipse","Le vitrage d'une fenêtre","Un appui en pierre","Un volet roulant"],0,"Mur → précadre → dormant. Plutôt pour le neuf.");
Q("pose","Quel est le rôle du niveau d'étanchéité extérieur d'une baie ?",["Arrêter l'eau de pluie","Bloquer la vapeur d'eau","Évacuer l'eau infiltrée","Fixer le dormant"],0,"Dehors : on arrête l'<b>eau</b>.");
Q("pose","Quel est le rôle du niveau d'étanchéité intérieur d'une baie ?",["Bloquer l'air et la vapeur d'eau","Arrêter la pluie","Évacuer l'eau","Supporter le linteau"],0,"Dedans : bande collée raccordée au <b>pare-vapeur</b>.");
Q("pose","Quel jeu de pose laisse-t-on autour d'une menuiserie ?",["10 à 15 mm","1 mm","10 cm","Aucun"],0,"<b>10–15 mm</b> pour mettre en œuvre les joints (DTU 36.5).");
Q("pose","Qu'est-ce qu'un rejingot ?",["Un relief de l'appui servant de butée et de relevé d'étanchéité","Une rainure sous l'appui","Un joint en mousse","Un type de vitrage"],0,"Le rejingot est obligatoire sur l'appui.");
Q("pose","À quoi sert la goutte d'eau sous l'appui ?",["Couper la capillarité pour que l'eau tombe au lieu de ruisseler sur le mur","Décorer la façade","Fixer la fenêtre","Ventiler la pièce"],0,"L'eau tombe au lieu de revenir vers le mur.");
Q("pose","À quelle distance minimum du nu de façade place-t-on la goutte d'eau ?",["2 cm","2 mm","20 cm","2 m"],0,"<b>2 cm minimum</b>.");
Q("pose","Qu'est-ce que le compriband ?",["Une mousse imprégnée précomprimée qui se dilate pour fermer le joint","Un type de linteau","Une colle à carrelage","Une bande de plâtre"],0,"Utilisé pour l'étanchéité extérieure.");
Q("pose","Que désigne la LNB d'une baie ?",["La largeur nominale, entre tableaux finis","La longueur de la baie vitrée","Le niveau bas","La largeur du vitrage seul"],0,"LNB = largeur du dormant + jeux de pose.");
Q("pose","Sur une fenêtre « 135 × 100 », quelle est la hauteur ?",["1,35 m","1,00 m","2,35 m","0,35 m"],0,"Hauteur en premier : HNB = 1,35 m, LNB = 1,00 m.");
Q("pose","Quel DTU encadre la mise en œuvre des fenêtres et portes extérieures ?",["DTU 36.5","DTU 51.3","DTU 20.1","Eurocode 8"],0,"DTU <b>36.5</b> (le 51.3 concerne les planchers bois).");
VF("pose","On peut percer une bande d'étanchéité avec une fixation si on met du mastic.",false,"Jamais de bande percée ou interrompue par une fixation.");
VF("pose","Le bloc-baie convient surtout au neuf.",true,"Oui ; en rénovation on préfère un coffre extérieur ou « rénovation ».");
VF("pose","La pose traditionnelle se fait par scellement humide.",true,"Oui : au mortier.");
IN("pose","Pente minimale d'un appui de baie, en % ?",["10"],"<b>10 %</b>, soit 1 cm pour 10 cm.");

// ---------- PLANCHER BOIS ----------
Q("plbois","Quelle est la pièce la plus grosse d'un plancher bois ?",["La poutre principale","La solive","La lambourde","L'entretoise"],0,"Poutre principale 180 × 180 mm.");
Q("plbois","Qu'est-ce que l'entraxe ?",["La distance d'axe en axe entre deux solives voisines","La distance entre deux appuis","La hauteur de la solive","La déformation sous charge"],0,"La distance entre deux appuis, c'est la <b>portée</b>.");
Q("plbois","Qu'est-ce que la flèche d'une solive ?",["Sa déformation (le « creux ») sous la charge","Sa longueur","Son extrémité taillée en pointe","Le sens de la pose"],0,"La flèche est le creux pris sous la charge.");
Q("plbois","Quel est l'entraxe courant des solives ?",["40 à 60 cm","5 à 10 cm","1 à 2 m","3 à 4 m"],0,"<b>40 à 60 cm</b>, rarement plus de 50.");
Q("plbois","Quelle pièce ferme la trémie et reprend les solives coupées ?",["Le chevêtre","La lambourde","La muralière","L'étai"],0,"Le <b>chevêtre</b>, fixé entre deux solives doublées.");
Q("plbois","À quoi sert une entretoise (étrésillon) ?",["À empêcher les solives de se coucher (déversement)","À poser le parquet","À fermer la trémie","À isoler du bruit"],0,"Posées en quinconce entre les solives. La croix de Saint-André joue le même rôle.");
Q("plbois","Où double-t-on les solives ?",["Aux charges concentrées : pied de cloison, trémie, conduit","Partout, systématiquement","Uniquement près des fenêtres","Jamais"],0,"Solive doublée = renfort local.");
Q("plbois","Qu'est-ce que la travure ?",["L'ensemble des pièces de bois qui forment l'ossature du plancher","Le parquet","Le plafond en plâtre","La trémie d'escalier"],0,"Travure simple (solives de mur à mur) ou composée (avec poutres maîtresses).");
Q("plbois","Quel est le principe du plancher de Serlio ?",["Chaque pièce trop courte s'appuie sur un mur et sur sa voisine","Les solives sont en béton","Le plancher est suspendu à des câbles","Il n'a pas de solives"],0,"Structure <b>réciproque</b> : les pièces se portent les unes les autres.");
Q("plbois","Quel DTU concerne les planchers en bois ?",["DTU 51.3","DTU 36.5","DTU 20.1","DTU 65.14"],0,"« Planchers en bois ou en panneaux à base de bois », en neuf comme en rénovation.");
Q("plbois","Qu'est-ce que le principe masse-ressort-masse ?",["Deux parois séparées par un vide ou un isolant qui piègent le bruit","Un plancher monté sur ressorts métalliques","Une chape très lourde","Une méthode de calcul de flèche"],0,"Contre les bruits d'impact.");
Q("plbois","Combien pèse environ une chape humide sur plancher bois ?",["≈ 20 kg/m² par cm d'épaisseur","≈ 2 kg/m² par cm","≈ 200 kg/m² par cm","Elle ne pèse rien"],0,"5 cm ≈ 100 kg/m² : il faut vérifier la portance.");
Q("plbois","Dans quel cas la chape sèche est-elle interdite ?",["Dans les pièces avec siphon de sol","Dans une chambre","Sur un plancher bois","En rénovation"],0,"Pas d'eau stagnante possible sur une chape sèche.");
Q("plbois","Quelle est la première étape pour créer une trémie dans un plancher existant ?",["Préparer : repérer le sens des solives, les gaines, faire vérifier par un calcul","Couper les solives","Retirer les étais","Poser le garde-corps définitif"],0,"Préparer → étayer → renforcer → couper → chevêtrer → finir.");
VF("plbois","Un plancher d'étage nécessite un bois de classe d'emploi 2.",true,"Oui, durabilité adaptée à l'abri de l'humidité.");
VF("plbois","Dans un plancher bas, la pièce porteuse la plus basse doit être à 30 cm minimum du sol.",true,"Oui, avec un vide sanitaire propre et ventilé.");
VF("plbois","La lambourde est la pièce la plus grosse du plancher.",false,"Faux : c'est la plus petite (60 × 40 mm).");
IN("plbois","Comment s'appelle l'ensemble solives doublées + chevêtres + solives coupées autour d'une trémie ?",["enchevetrure","l'enchevetrure","enchevêtrure"],"L'<b>enchevêtrure</b>.");

// ---------- PLANCHER BÉTON ----------
Q("plbeton","Quel plancher utilise un bac acier qui sert de coffrage et d'armature ?",["Le plancher collaborant","La prédalle","La dalle pleine","Le plancher à poutrelles-hourdis"],0,"Le bac acier « collabore » à la résistance.");
Q("plbeton","Quel plancher est le plus courant en maison individuelle ?",["Poutrelles-hourdis","Dalle pleine","Plancher collaborant","Plancher champignon"],0,"Économique, sans coffrage, éléments légers posés à la main.");
Q("plbeton","Que veut dire « 16 + 4 » ?",["16 cm d'entrevous + 4 cm de dalle de compression","16 poutrelles pour 4 m","16 m de portée et 4 étais","16 kg et 4 cm"],0,"Le « +4 » est la dalle de compression.");
Q("plbeton","Quelle est l'épaisseur d'une prédalle seule ?",["5 à 6 cm","15 à 20 cm","1 cm","50 cm"],0,"Total prédalle + béton coulé : 16 à 25 cm.");
Q("plbeton","Quelle est l'épaisseur courante d'une dalle pleine en logement ?",["15 à 20 cm","4 à 5 cm","50 à 60 cm","2 cm"],0,"20 cm et plus en immeuble (acoustique).");
Q("plbeton","Quel plancher repose directement sur le sol ?",["Le dallage sur terre-plein","Le plancher porté","Le plancher collaborant","La prédalle"],0,"C'est le sol qui porte (garage, plain-pied).");
Q("plbeton","Dans un dallage, quelle couche de cailloux compactés est posée sur le sol ?",["Le hérisson","Le polyane","La chape","L'entrevous"],0,"Hérisson ≈ 15 cm, puis sable, isolant, polyane, dalle.");
Q("plbeton","Quel est l'inconvénient principal du plancher collaborant ?",["L'acier craint le feu et l'acoustique est moyenne","Il est très lourd","Il faut beaucoup d'étais","Il ne supporte pas de charge"],0,"Il faut protéger l'acier du feu ; surveiller la rouille.");
Q("plbeton","Quel est l'atout principal de la dalle pleine ?",["Formes libres et reprise de fortes charges","Elle est très légère","Elle ne demande aucun coffrage","Elle est la moins chère"],0,"Balcons, porte-à-faux, courbes ; bonne acoustique et tenue au feu.");
Q("plbeton","Quel entrevous est le plus isolant ?",["Le polystyrène","Le béton","La terre cuite","Le carton"],0,"Idéal sur vide sanitaire ou local non chauffé.");
Q("plbeton","Qu'est-ce qu'un étai ?",["Un poteau provisoire qui soutient le coffrage","Une poutre définitive","Un bloc entre deux poutrelles","Une ouverture dans le plancher"],0,"Étais espacés d'environ 1 à 1,50 m.");
Q("plbeton","Qui calcule la structure d'un plancher ?",["Le bureau d'études (BET)","L'architecte d'intérieur","Le carreleur","Le client"],0,"On ne touche pas à la structure sans l'avis du BET.");
Q("plbeton","Face à une fissure dans un plancher, que fait-on en premier ?",["Trouver la cause","Reboucher au plâtre","Peindre","Poser du carrelage"],0,"On traite la <b>cause</b>, pas seulement ce qu'on voit.");
Q("plbeton","Quelle est la portée maximale courante d'un plancher poutrelles-hourdis ?",["Environ 6 à 7 m","Environ 1 m","Environ 20 m","Illimitée"],0,"Au-delà, on passe à d'autres systèmes.");
VF("plbeton","On peut couper une poutrelle pour faire passer une gaine.",false,"Jamais : on prévoit une réservation ou un chevêtre avec l'avis du BET.");
VF("plbeton","La prédalle est retirée après le coulage du béton.",false,"Faux : elle reste, c'est un coffrage perdu.");
VF("plbeton","Un dallage sur terre-plein repose directement sur le sol.",true,"Oui (jeu du « mot secret » du cours).");
VF("plbeton","Le béton résiste à l'écrasement, l'acier à la traction.",true,"Oui, d'où le béton armé (aciers en bas).");
IN("plbeton","Comment appelle-t-on le bloc posé entre deux poutrelles ? (deux réponses possibles)",["entrevous","hourdis","un entrevous","un hourdis"],"Entrevous ou <b>hourdis</b>.");

// ---------- PLANCHER CHAUFFANT ----------
Q("chauffant","Quelle est la température maximale de surface d'un plancher chauffant ?",["28 °C","40 °C","50 °C","18 °C"],0,"Sol ≤ <b>28 °C</b> ; l'eau circule à 30–40 °C.");
Q("chauffant","En quoi sont les tubes d'un plancher chauffant moderne ?",["En PER (polyéthylène réticulé)","En cuivre","En acier","En plomb"],0,"Souple, ne rouille pas, ne s'entartre pas.");
Q("chauffant","Quel est le rôle de la bande périphérique ?",["Laisser la chape se dilater sans fissurer","Chauffer les murs","Fixer les tubes","Décorer les plinthes"],0,"Bande souple le long des murs.");
Q("chauffant","Quel revêtement est à éviter sur un plancher chauffant ?",["Une moquette épaisse","Un carrelage","Une pierre naturelle","Un béton ciré"],0,"La moquette épaisse isole et bloque la chaleur.");
Q("chauffant","Quel est l'ancêtre romain du plancher chauffant ?",["L'hypocauste","L'aqueduc","Le praetorium","Le forum"],0,"Air chaud sous un sol porté par des pilettes.");
Q("chauffant","Quand teste-t-on les tubes (essai de pression) ?",["Avant de couler la chape","Après la pose du carrelage","Jamais","Un an après"],0,"Après, il est trop tard : ils sont noyés.");
Q("chauffant","Que distribue le collecteur ?",["L'eau chaude dans chaque circuit","L'électricité","L'air chaud","Le béton"],0,"Un circuit par pièce.");
Q("chauffant","Où se pose une trame chauffante électrique ?",["Dans la colle du carrelage","Sous la dalle porteuse","Dans les murs","Au plafond"],0,"Solution mince, idéale en salle de bains et rénovation.");
Q("chauffant","Quel est l'inconvénient d'un plancher chauffant à eau ?",["Il est lent à réagir (inertie)","Il fait du bruit","Il assèche l'air","Il ne chauffe pas les pieds"],0,"Il met du temps à chauffer et à refroidir.");
Q("chauffant","Quelle hauteur faut-il prévoir pour un plancher chauffant à eau ?",["8 à 12 cm","1 à 2 mm","50 cm","1 m"],0,"Isolant + chape.");
Q("chauffant","Pourquoi les planchers des années 1960–70 posaient-ils problème ?",["Tubes acier espacés dans une dalle épaisse : sols trop chauds, corrosion","Ils étaient trop froids","Ils étaient électriques","Ils n'avaient pas de tubes"],0,"Zones à 35–40 °C, jambes lourdes, chapes fissurées.");
Q("chauffant","Que faut-il prévoir sous les meubles fixes (cuisine, îlot) ?",["Des zones sans tubes","Des tubes plus serrés","Une moquette","Un isolant plus fin"],0,"Pour pouvoir fixer sans risque.");
VF("chauffant","Un plancher chauffant à eau peut rafraîchir l'été avec une pompe à chaleur réversible.",true,"Oui.");
VF("chauffant","On peut percer le sol n'importe où au-dessus d'un plancher chauffant.",false,"Jamais sans repérage (plan de pose, caméra thermique).");
VF("chauffant","Le plancher chauffant électrique rafraîchit en été.",false,"Faux : seul le système à eau avec PAC réversible le peut.");
VF("chauffant","L'isolant sous les tubes renvoie la chaleur vers le haut.",true,"Oui, il limite les pertes vers le bas.");
IN("chauffant","Comment s'appelle le foyer extérieur de l'hypocauste romain ?",["praefurnium","le praefurnium"],"Le <b>praefurnium</b>.");

// =============================================================== MATÉRIAUX
// ---------- FAMILLES ----------
Q("familles","Qu'est-ce qu'un matériau ?",["Une matière transformée par l'homme en vue d'une fonction","Une matière brute non touchée","Un objet décoratif","Un produit chimique"],0,"Fonction technique, esthétique ou structurelle.");
Q("familles","Quels critères croise-t-on pour choisir un matériau ?",["Technique, usage, esthétique","Couleur, odeur, poids","Prix, marque, pays","Mode, tendance, saison"],0,"(+ budget) : c'est ce qui distingue un intérieur haut de gamme.");
Q("familles","À quelle famille appartient le liège ?",["Organiques","Minéraux","Métalliques","Composites"],0,"Issu du vivant (écorce du chêne-liège).");
Q("familles","À quelle famille appartient le verre ?",["Minéraux","Organiques","Métalliques","Composites"],0,"Minéral transformé par fusion.");
Q("familles","À quelle famille appartient le Corian (solid surface) ?",["Composites","Minéraux","Organiques","Métalliques"],0,"⅓ résine acrylique + ⅔ charge minérale : matrice + renfort.");
Q("familles","Que signifie « hygroscopique » ?",["Qui absorbe et restitue l'humidité de l'air","Qui résiste au feu","Qui conduit l'électricité","Qui ne se déforme jamais"],0,"Le bois gonfle à l'humidité et se rétracte au sec.");
Q("familles","Qu'est-ce que la corrosion galvanique ?",["La corrosion du métal le moins noble quand deux métaux différents se touchent en milieu humide","La rouille d'un seul métal au soleil","La peinture d'un métal","La fonte d'un métal"],0,"Prévoir une isolation entre les deux métaux.");
Q("familles","Quel inox choisir en bord de mer ou près d'une piscine ?",["Inox 316","Inox 304","Acier brut","Fonte"],0,"Le 316 contient du molybdène.");
Q("familles","Le laiton est un alliage de…",["cuivre et zinc","cuivre et étain","fer et carbone","aluminium et zinc"],0,"Bronze = cuivre + étain.");
Q("familles","Quelle classe d'Euroclasse correspond à un matériau incombustible ?",["A1","F","M4","C"],0,"De A1 (incombustible) à F.");
Q("familles","Que mesure l'étiquette A+ à C ?",["Les émissions de COV dans l'air intérieur","La résistance au feu","L'usure d'un sol","La note énergétique"],0,"Obligatoire depuis 2012–2013.");
Q("familles","Qu'est-ce qu'une FDES ?",["Une fiche de déclaration environnementale et sanitaire","Une facture d'entreprise","Un classement au feu","Un label bois"],0,"Consultable sur la base INIES.");
Q("familles","Pourquoi le bois paraît-il chaud au toucher ?",["Il conduit peu la chaleur","Il est toujours chauffé","Il contient de l'huile","Il est foncé"],0,"La pierre et le métal conduisent beaucoup : ils paraissent froids.");
Q("familles","Quel produit attaque le marbre et la pierre calcaire ?",["Les acides (citron, vinaigre, détartrant)","L'eau claire","Le savon neutre","L'huile de lin"],0,"À signaler au client avant un plan de travail.");
Q("familles","Quel matériau risque de provoquer la silicose chez les façonniers ?",["Le quartz reconstitué","Le bois massif","Le liège","Le laiton"],0,"Interdit en Australie en 2024.");
VF("familles","La prescription engage la responsabilité de l'architecte d'intérieur.",true,"Oui : vérifier toute fiche technique avant prescription définitive.");
VF("familles","Les matériaux minéraux ont une faible inertie thermique.",false,"Faux : leur inertie est <b>forte</b>.");
VF("familles","Un matériau pas cher à l'achat est toujours le moins cher pour le client.",false,"Faux : entretien et durée de vie comptent (cycle de vie).");
VF("familles","L'inox résiste à la corrosion grâce au chrome qu'il contient.",true,"Au moins 10,5 % de chrome.");
IN("familles","Les 4 registres de propriétés : mécanique, physique, chimique et…",["sensoriel"],"<b>Sensoriel</b> : la perception par l'usager.");

// ---------- PANNEAUX ----------
Q("panneaux","Quel panneau est fait de fibres de bois haute densité ?",["Le MDF","L'OSB","L'aggloméré","Le contreplaqué"],0,"Tranche lisse : référence du mobilier laqué.");
Q("panneaux","Quel panneau est fait de lamelles minces orientées ?",["L'OSB","Le MDF","Le lamellé-collé","Le mélaminé"],0,"OSB = Oriented Strand Board.");
Q("panneaux","Quel panneau est fait de plis croisés collés ?",["Le contreplaqué","L'aggloméré","Le MDF","L'OSB"],0,"Excellent rapport poids / résistance.");
Q("panneaux","Quel panneau choisir pour un meuble laqué haut de gamme ?",["Le MDF","L'OSB","L'aggloméré brut","Le liège"],0,"Sa tranche lisse se laque parfaitement.");
Q("panneaux","Quel panneau choisir en zone humide ?",["Un MDF hydrofuge (V100)","Un aggloméré standard","Un carton","Un MDF standard"],0,"Hydrofuge = résiste à l'humidité.");
Q("panneaux","Quelle classe d'émission de formaldéhyde est obligatoire en Europe ?",["E1","A+","M0","AC4"],0,"À vérifier sur la fiche technique.");
Q("panneaux","Quelle finition est une fine feuille de bois véritable ?",["Le plaqué","Le mélaminé","Le stratifié","Le laqué"],0,"Noblesse du bois, coût maîtrisé.");
Q("panneaux","Qu'est-ce que le CLT ?",["Un panneau massif à couches croisées, structurel","Un type de colle","Un label forestier","Une peinture"],0,"Cross Laminated Timber.");
Q("panneaux","Dans quelle famille d'assemblage range-t-on la queue d'aronde ?",["Recouvrement","Bout à bout","Sur chant","Tenon-mortaise"],0,"Mi-bois à queue d'aronde.");
Q("panneaux","Dans quelle famille range-t-on la rainure-languette ?",["Sur chant","Bout à bout","Recouvrement","Chevillé"],0,"Plat joint, rainure-languette, bouvetage.");
Q("panneaux","Comment cintre-t-on le bois ?",["Par chaleur et humidité (étuvage)","En le congelant","En le peignant","En le clouant"],0,"Mains courantes, piétements.");
Q("panneaux","Que sont les biscuits ?",["Des galets ovales insérés dans des rainures fraisées","Des panneaux de particules","Des clous","Des chevilles en métal"],0,"Assemblage rapide et précis.");
VF("panneaux","Le cintrage du bois impose un délai de séchage dans le planning.",true,"Oui.");
VF("panneaux","FSC et PEFC garantissent une gestion durable des forêts.",true,"Oui.");
VF("panneaux","Le stratifié est fait de papiers kraft et de résine phénolique.",true,"Oui : très résistant à l'usure et à l'humidité.");
IN("panneaux","Quel panneau est fait de particules de bois encollées ?",["agglomere","l'agglomere","aggloméré"],"L'<b>aggloméré</b>.");

// ---------- REVÊTEMENTS MURAUX ----------
Q("muraux","Quelle peinture est la référence en résidentiel ?",["L'acrylique","La glycérophtalique","L'époxy","La vinylique"],0,"Phase aqueuse, séchage rapide.");
Q("muraux","Quelle peinture forme un film dur lessivable pour les boiseries ?",["La glycérophtalique","La vinylique","La lasure","L'acrylique mate"],0,"Pour les fortes sollicitations.");
Q("muraux","Quelle est la différence entre vernis et lasure ?",["Le vernis forme un film, la lasure pénètre le bois","Ils sont identiques","La lasure forme un film, le vernis pénètre","Le vernis est pour les murs"],0,"La lasure laisse respirer le bois.");
Q("muraux","Quelle peinture choisir pour une chambre d'enfant ?",["Une peinture étiquetée A+","Une peinture C","Une glycéro","N'importe laquelle"],0,"A+ = très faibles émissions de COV.");
Q("muraux","Quel est le rôle du liant dans une peinture ?",["L'accroche","La couleur","La dilution","La conservation"],0,"Pigments = couleur ; solvant = dilution ; adjuvants = conservation.");
Q("muraux","Quel effet a une teinte froide (bleu, vert) ?",["Elle apaise et donne une impression de recul","Elle rapproche les murs","Elle chauffe la pièce","Elle abaisse le plafond"],0,"Les teintes chaudes rapprochent les surfaces.");
Q("muraux","Pour que le plafond paraisse plus haut, on le peint…",["plus clair que les murs","plus foncé que les murs","en rouge","en noir mat"],0,"Plus sombre, il s'abaisse visuellement.");
Q("muraux","Quel papier peint est la référence actuelle ?",["L'intissé","Le papier traditionnel","Le vinyle expansé","Le papier journal"],0,"Fibres stables, pose la plus stable.");
Q("muraux","Pour un papier intissé, on encolle…",["le mur","le lé","le plafond","rien du tout"],0,"On encolle le mur et on pose le lé sec.");
Q("muraux","Que faut-il vérifier sur des rouleaux de papier peint ?",["Le sens de pose, le raccord et le numéro de bain","Le poids du rouleau","La date de fabrication","La couleur du carton"],0,"Le numéro de bain garantit la même teinte.");
Q("muraux","Quelle est la première étape de préparation d'un support à peindre ?",["Le diagnostic de l'état de surface","La couche de finition","La sous-couche","Le ponçage final"],0,"Diagnostic → préparation → apprêt → finition.");
VF("muraux","Une teinte claire agrandit l'espace perçu.",true,"Oui ; une teinte soutenue le resserre.");
VF("muraux","L'exposition (nord, sud…) doit orienter le choix de la teinte.",true,"Oui, systématiquement.");
VF("muraux","La peinture vinylique est très résistante.",false,"Faux : économique, peu résistante.");
IN("muraux","Comment appelle-t-on le support à peindre ? (mot du cours)",["subjectile","subjectiles","le subjectile"],"Le <b>subjectile</b>.");

// ---------- SOLS ----------
Q("sols","Que signifie la lettre P de l'UPEC ?",["Poinçonnement","Pression","Peinture","Pente"],0,"Résistance au mobilier et objets lourds.");
Q("sols","Quel classement UPEC pour une cuisine ou une salle de bains ?",["U3 P3 E2 C2","U2 P2 E1 C0","U1 P1 E0 C0","U4 P4 E3 C3"],0,"Chambre : U2 P2 E1 C0 · séjour : U3 P3 E1 C0.");
Q("sols","Quel classement UPEC pour une chambre ?",["U2 P2 E1 C0","U3 P3 E2 C2","U4 P4 E3 C2","U3 P3 E1 C0"],0,"Faible trafic, peu d'eau.");
Q("sols","Quel parquet peut être raboté plusieurs fois ?",["Le parquet massif","Le parquet contrecollé","Le stratifié","Le vinyle"],0,"Une seule essence sur toute l'épaisseur.");
Q("sols","Qu'est-ce qu'un « stratifié » de sol ?",["Un décor imprimé sur HDF, qui n'est pas un parquet","Un parquet massif","Une pierre","Un carrelage"],0,"À distinguer clairement du parquet dans la prescription.");
Q("sols","Quelle finition de parquet forme un film protecteur ?",["La vitrification","L'huilage","L'encaustiquage","Le brossage"],0,"Entretien courant simplifié.");
Q("sols","Quel produit céramique est la référence technique contemporaine ?",["Le grès cérame fin vitrifié","La faïence","La terre cuite","Le linoléum"],0,"Très faible porosité, haute résistance.");
Q("sols","Le marbre est une roche…",["métamorphique","magmatique","sédimentaire","volcanique"],0,"Transformée sous pression et chaleur.");
Q("sols","Le granit est une roche…",["magmatique","sédimentaire","métamorphique","organique"],0,"Issue du refroidissement du magma.");
Q("sols","Le calcaire est une roche…",["sédimentaire","magmatique","métamorphique","composite"],0,"Dépôt et consolidation de sédiments.");
Q("sols","De quoi est fait le linoléum ?",["Huile de lin, liège, résine","PVC","Caoutchouc synthétique","Laine"],0,"Biosourcé et bactériostatique.");
Q("sols","Qu'est-ce que le terrazzo ?",["Des éclats de marbre noyés dans un liant puis polis","Un carrelage en terre cuite","Une moquette","Un parquet italien"],0,"Technique historique réactualisée.");
Q("sols","Quelle pose de moquette est la référence haut de gamme ?",["La pose tendue","La pose libre","Les dalles plombantes","La pose agrafée"],0,"Pose tendue.");
Q("sols","Quelle pose de parquet recommande-t-on en cuisine ?",["Collée en plein + finition vitrifiée","Flottante sans sous-couche","Clouée sur lambourdes humides","Posée à sec"],0,"Pour résister à l'eau et au trafic.");
VF("sols","Le parquet contrecollé est plus stable que le massif.",true,"Oui : couche d'usure + âme + contreparement.");
VF("sols","Une résine de sol offre une surface continue sans joint.",true,"Oui (époxy, PU).");
VF("sols","Le béton désactivé s'utilise surtout à l'intérieur.",false,"Faux : surtout à l'extérieur (granulats en relief).");
IN("sols","Que signifie le E de l'UPEC ?",["eau","l'eau"],"<b>Eau</b> : stagnante ou projections.");

// ---------- PRESCRIPTION ----------
Q("prescription","Quelle est la première question d'une prescription ?",["Où ?","Combien ?","Quand ?","Pourquoi ?"],0,"Où ? Quoi ? Sur quoi ? Préparer le support ? Poser ? Finitions ? Points à vérifier ?");
Q("prescription","Dans l'exemple corrigé, que prévoit-on avant de poser le parquet ?",["La dépose du stratifié et de sa sous-couche + évacuation","Rien du tout","Un nouveau plafond","La démolition du mur"],0,"« Sur quoi ? » : on traite l'ancien sol.");
Q("prescription","Le ragréage est-il automatiquement obligatoire ?",["Non, seulement si nécessaire après vérification du support","Oui, toujours","Jamais","Seulement en cuisine"],0,"On vérifie l'état, la planéité, l'humidité, puis on décide.");
Q("prescription","Quelle pose est prévue dans l'exemple de prescription ?",["Collée sur support propre, sec, plan","Clouée","Flottante sans sous-couche","Scellée au mortier"],0,"Avec joints de dilatation en périphérie.");
Q("prescription","Quel parquet est prescrit dans l'exemple (séjour + cuisine) ?",["Contrecollé chêne, verni mat","Massif pin brut","Stratifié","Moquette"],0,"Adapté à un usage domestique et à la cuisine.");
Q("prescription","Que faut-il vérifier côté finitions ?",["Plinthes, raccords aux portes, seuils et hauteur des portes et meubles","La couleur des murs","L'éclairage","Les prises électriques"],0,"Le nouveau sol peut changer la hauteur.");
VF("prescription","Une bonne prescription précise le matériau, le lieu, la dépose, le support, la pose et les finitions.",true,"C'est la phrase « à retenir » du cours.");
VF("prescription","La présence éventuelle d'un chauffage au sol fait partie des points à vérifier.",true,"Oui : elle conditionne le choix du parquet et de la pose.");
VF("prescription","Le modèle et le coloris du parquet sont choisis sans le client.",false,"Faux : ils sont à valider avec le client.");

// =============================================================== CULTURE
// ---------- PRÉHISTOIRE ----------
Q("prehist","Comment définit-on la préhistoire ?",["La période qui précède l'écriture","La période des premières villes","Le Moyen Âge","L'Antiquité romaine"],0,"Avant l'écriture.");
Q("prehist","Quelle période correspond à l'agriculture, l'élevage et la sédentarisation ?",["Le Néolithique","Le Paléolithique","Le Mésolithique","L'Antiquité"],0,"Néolithique : premiers villages.");
Q("prehist","Quelle période correspond au nomadisme, à la chasse et à la cueillette ?",["Le Paléolithique","Le Néolithique","Le Moyen Âge","Le Mésolithique"],0,"Paléolithique : aussi le développement artistique.");
Q("prehist","Qu'est-ce que l'art mobilier ?",["Un art qu'on peut déplacer (objets sculptés, décorés)","L'art de faire des meubles","La peinture sur les parois","L'art des façades"],0,"Os, ivoire, bois de renne, pierre, argile.");
Q("prehist","Qu'est-ce que l'art pariétal ?",["Un art intégré aux parois des grottes","Un art sur des objets transportables","L'art des jardins","La sculpture sur bois"],0,"Peintures, gravures, tracés aux doigts.");
Q("prehist","Quel matériau est le plus commun dans l'art mobilier ?",["La pierre","Le métal","Le verre","Le plastique"],0,"Mais aussi l'os, l'ivoire, le bois de renne, l'argile.");
Q("prehist","Quel âge a environ la Vénus de Willendorf ?",["≈ 25 000 ans avant notre ère","≈ 2 500 ans","≈ 250 ans","≈ 250 000 ans"],0,"Proportions exagérées, pas de visage, transportable.");
Q("prehist","Qui a dessiné la lampe Pipistrello (1965) ?",["Gae Aulenti","Zaha Hadid","Tadao Ando","Peter Zumthor"],0,"« Pipistrello » = chauve-souris.");
Q("prehist","Quand la grotte de Lascaux a-t-elle été découverte ?",["En 1940","En 1994","En 1850","En 2010"],0,"En Dordogne. Chauvet : 1994.");
Q("prehist","Quel âge ont environ les peintures de la grotte Chauvet ?",["≈ 36 000 ans","≈ 3 600 ans","≈ 360 ans","≈ 360 000 ans"],0,"Lions, rhinocéros…");
Q("prehist","Dans quelle grotte trouve-t-on des bisons peints au plafond, avec pigments projetés et mains ?",["Altamira","Lascaux","Chauvet","Lalibela"],0,"Couleurs ocre, jaune, noir, blanc.");
Q("prehist","Quelles sont les 4 réflexions en architecture vues en cours ?",["Espace, matière, lumière, expérience sensorielle","Prix, délai, qualité, client","Mur, sol, toit, fenêtre","Plan, coupe, façade, détail"],0,"Le fil rouge du cours de culture architecturale.");
Q("prehist","Quelle architecte a conçu un étage tout blanc et courbe à l'hôtel Puerta América ?",["Zaha Hadid","Gae Aulenti","Tadao Ando","Le Corbusier"],0,"L'espace immobile devient vivant.");
Q("prehist","Pour l'art mobilier, quelles notions architecturales sont en jeu ?",["Volume, forme, texture","Surface, lumière, parcours","Structure, charges, fondations","Couleur, prix, marque"],0,"Pour l'art pariétal : surface, lumière, parcours, espace.");
VF("prehist","Pour les historiens, l'art préhistorique avait avant tout une fonction utilitaire.",false,"Faux : ils s'accordent sur une <b>absence de fonction utilitaire</b> (culturel, spirituel, communication).");
VF("prehist","L'art mobilier est une première réflexion sur le design.",true,"Il associe matière, forme, fonction et symbole.");
VF("prehist","Les artistes préhistoriques utilisaient les reliefs de la paroi pour donner du volume.",true,"Creux et bosses rendent les animaux plus réels.");
VF("prehist","L'art pariétal transforme la perception d'un lieu.",true,"Il ne se limite pas à un objet : il transforme un espace.");
IN("prehist","Quelle période se situe entre le Paléolithique et le Néolithique ?",["mesolithique","le mesolithique","mésolithique"],"Le <b>Mésolithique</b> : transition.");

// ---------- GROTTE ----------
Q("grotte","Dans une grotte, où se trouve l'habitat ?",["Au porche (l'entrée)","Dans la salle profonde","Dans les passages étroits","Au plafond"],0,"Lumière + évacuation des fumées ; on y trouve les vestiges.");
Q("grotte","Où trouve-t-on l'art pariétal dans une grotte ?",["Dans la salle profonde","Au porche","À l'extérieur","Dans la grande salle seulement"],0,"Espace intime, rituel, difficile d'accès, pénombre.");
Q("grotte","Quel est le rôle de la grande salle ?",["Zone de transition, volume imposant, rassemblement","Habitat principal","Lieu des sépultures uniquement","Entrée lumineuse"],0,"Entre le porche lumineux et la profondeur obscure.");
Q("grotte","Qu'organisent les galeries ?",["La circulation","L'éclairage électrique","Les fondations","La ventilation mécanique"],0,"Elles relient les espaces.");
Q("grotte","Dans quel ordre vont les 3 zones d'une grotte ?",["Porche → grande salle → salle profonde","Salle profonde → porche → grande salle","Grande salle → porche → salle profonde","Il n'y a pas d'ordre"],0,"De la lumière à l'obscurité.");
Q("grotte","Qu'est-ce que la paroi selon le cours ?",["Un élément de narration et un support de communication","Un simple mur de séparation","Une fondation","Un ornement inutile"],0,"Héritiers : fresque antique, mosaïque byzantine, peinture Renaissance, décor baroque.");
Q("grotte","Quel caractère a l'espace en profondeur ?",["Obscur, intime, mystérieux, rituel","Lumineux et festif","Bruyant","Commercial"],0,"Volonté de parcours et de mise en scène.");
VF("grotte","La grotte est un espace naturel que l'homme apprend à utiliser et transforme.",true,"Un espace habité et investi.");
VF("grotte","Le mur n'est qu'une séparation.",false,"Faux : c'est un <b>espace d'expression</b>.");
VF("grotte","On a retrouvé les vestiges (armes, os) surtout au porche.",true,"C'est la zone habitée.");
IN("grotte","Comment s'appelle l'entrée lumineuse d'une grotte, où l'on vivait ?",["porche","le porche"],"Le <b>porche</b>.");

// ---------- LUMIÈRE ----------
Q("lumiere","Quel architecte japonais travaille la lumière comme une matière ?",["Tadao Ando","Peter Zumthor","Zaha Hadid","Gae Aulenti"],0,"Autodidacte et minimaliste.");
Q("lumiere","De quel pays est Peter Zumthor ?",["La Suisse","Le Japon","L'Italie","L'Éthiopie"],0,"Pour lui, la lumière est une matière de construction.");
Q("lumiere","Quelle forme a l'ouverture de l'Église de la Lumière d'Ando ?",["Une croix","Un cercle","Un triangle","Une étoile"],0,"La lumière projetée en croix structure l'espace.");
Q("lumiere","Quels contrastes Ando crée-t-il ?",["Lumière/ombre, intérieur/extérieur, lumière naturelle/matière brute","Rouge/bleu, chaud/froid","Grand/petit, haut/bas","Ancien/moderne"],0,"Trois paires de contrastes.");
Q("lumiere","Selon le cours, la lumière en architecture est…",["un matériau de conception","un simple éclairage","un décor secondaire","un problème technique"],0,"Elle hiérarchise l'espace et crée une expérience sensible.");
Q("lumiere","Chez Zumthor, que symbolise la lumière ?",["L'intimité et le recueillement","La vitesse","La richesse","La fête"],0,"Elle crée une atmosphère.");
Q("lumiere","Que révèle la lumière chez Zumthor ?",["La rugosité des matériaux","Les défauts de peinture","Les câbles électriques","La température"],0,"Matières brutes : lumière et matière sont indissociables.");
Q("lumiere","Quelle phrase conclut la partie sur la lumière ?",["La lumière devient un outil de mise en scène","La lumière doit être évitée","La lumière est uniquement artificielle","La lumière ne change rien à l'espace"],0,"Elle guide le regard et structure l'expérience.");
VF("lumiere","La lumière modifie la perception des volumes, des profondeurs et des hauteurs.",true,"Et de la temporalité.");
VF("lumiere","Chez Ando, la lumière est abondante et directe partout.",false,"Faux : elle est rare et indirecte, elle hiérarchise l'espace.");
VF("lumiere","Tadao Ando est un architecte autodidacte.",true,"Oui.");
IN("lumiere","Nom de l'architecte suisse pour qui la lumière est une matière de construction ?",["zumthor","peter zumthor"],"<b>Peter Zumthor</b>.");

// ---------- IN SITU ----------
Q("insitu","Que signifie « in situ » ?",["Sur site : une conception liée au lieu d'implantation","Préfabriqué en usine","En hauteur","Sans fondations"],0,"La grotte en est la première forme.");
Q("insitu","Quelle est la plus ancienne architecture in situ ?",["L'habitat troglodyte","Le gratte-ciel","La maison à ossature bois","La cathédrale gothique"],0,"Creusée dans la roche.");
Q("insitu","Quelle différence entre une grotte et un habitat troglodyte ?",["La grotte est déjà faite, le troglodyte est creusé par l'homme","Aucune","Le troglodyte est construit en briques","La grotte est artificielle"],0,"Le troglodyte est creusé, pas construit.");
Q("insitu","Dans la vallée de la Loire, dans quelle pierre sont creusés les troglodytes ?",["Le tuffeau (pierre calcaire)","Le granit","Le marbre","Le basalte"],0,"Tuffeau = pierre calcaire tendre.");
Q("insitu","Quelle région de Turquie est connue pour ses troglodytes ?",["La Cappadoce","La Toscane","La Provence","La Bretagne"],0,"Habitations creusées dans la roche.");
Q("insitu","Quel est un avantage de l'habitat troglodyte ?",["Une température intérieure stable","Beaucoup de lumière naturelle","Une excellente ventilation","Une accessibilité facile"],0,"Les autres propositions sont des contraintes.");
Q("insitu","Quelle est une contrainte de l'habitat troglodyte ?",["La lumière naturelle limitée","L'économie de matériaux","L'intégration au paysage","L'identité architecturale"],0,"Aussi : humidité, ventilation, accessibilité, stabilité.");
Q("insitu","La grotte « épouse une géologie » ; l'architecture in situ…",["prend en compte la topographie et les contraintes physiques","ignore le terrain","rase le relief","copie un modèle standard"],0,"Tableau des correspondances grotte / in situ.");
VF("insitu","Dans l'architecture troglodyte, le lieu devient lui-même le matériau.",true,"Phrase clé du cours.");
VF("insitu","La forme des pièces troglodytes dépend de la nature de la roche.",true,"Oui.");
VF("insitu","L'architecture troglodyte est construite, pas creusée.",false,"Faux : elle est <b>creusée et non construite</b>.");
IN("insitu","Que veut dire « in situ » ? (2 mots)",["sur site","sur le site"],"« <b>Sur site</b> ».");

// ---------- EXCAVÉE / LALIBELA ----------
Q("excavee","Comment est créée l'architecture excavée ?",["Par soustraction : on creuse pour faire apparaître le bâtiment","Par empilement de briques","Par assemblage de bois","Par moulage de béton"],0,"Processus inversé par rapport à l'architecture classique.");
Q("excavee","Dans quel pays se trouve Lalibela ?",["L'Éthiopie","L'Égypte","La Turquie","Israël"],0,"Site religieux majeur.");
Q("excavee","Combien d'églises compte le site de Lalibela ?",["11","3","50","1"],0,"Organisées en 2 grands ensembles.");
Q("excavee","Que voulait créer le roi Lalibela ?",["Une nouvelle Jérusalem","Une forteresse militaire","Un palais royal","Un marché"],0,"Renforcer la foi, rivaliser avec Jérusalem, affirmer le pouvoir.");
Q("excavee","À quel siècle régnait le roi Lalibela ?",["Au XIIIe siècle","Au Ier siècle","Au XVIIIe siècle","Au XXe siècle"],0,"XIIIe siècle.");
Q("excavee","Dans quelle roche sont taillées les églises de Lalibela ?",["Le tuf (roche volcanique poreuse et légère)","Le marbre","Le granit","La brique"],0,"Creusée de haut en bas.");
Q("excavee","Que signifie « monolithe » ?",["Issu d'un seul bloc de pierre","Construit avec plusieurs pierres","Recouvert de métal","À un seul étage"],0,"Mono = seul, lithe = pierre.");
Q("excavee","Quelle église de Lalibela a un plan en croix grecque ?",["Bete Giyorgis","Bete Medhane Alem","Bete Maryam","Bete Amanuel"],0,"La plus célèbre.");
Q("excavee","Quelle est la plus grande église de Lalibela ?",["Bete Medhane Alem","Bete Giyorgis","Bete Maryam","Bete Amanuel"],0,"La plus grande église monolithique.");
Q("excavee","Quelle église est remarquable pour sa décoration ?",["Bete Maryam","Bete Amanuel","Bete Giyorgis","Bete Medhane Alem"],0,"Décor et importance religieuse.");
Q("excavee","Qu'est-ce qui isole les églises de la roche à Lalibela ?",["Un système de tranchées et de cours","Des murs de briques","Des grilles","Un fossé d'eau"],0,"Et des tunnels relient les églises.");
Q("excavee","Quelle est une menace majeure pour Lalibela ?",["Les infiltrations d'eau qui érodent la roche","Les termites","La pollution lumineuse","Le gel permanent"],0,"Aussi : instabilité, manque de moyens, climat, tourisme, conflits.");
Q("excavee","Quelle solution aide à conserver Lalibela ?",["Améliorer le drainage pour que l'eau ne stagne pas","Couvrir tout de béton","Interdire l'accès aux fidèles","Repeindre les façades"],0,"Aussi : UNESCO, communauté, documentation numérique 3D.");
Q("excavee","À quand remonte l'apparition de l'architecture excavée ?",["Au début du Néolithique","Au Moyen Âge","À la Renaissance","Au XXe siècle"],0,"Populations sédentarisées au Proche-Orient, habitations semi-enterrées.");
Q("excavee","Qui a découvert un village semi-enterré dans la région de Beer-Sheva dans les années 1950 ?",["Jean Perrot","Tadao Ando","Sebastiano Serlio","Gae Aulenti"],0,"En Israël.");
VF("excavee","Après la préhistoire, l'architecture excavée disparaît.",false,"Faux : elle sert à l'habitat, au stockage, à la défense, à la sépulture.");
VF("excavee","À Lalibela, on creuse la roche de haut en bas, puis on creuse l'intérieur.",true,"Oui.");
VF("excavee","Lalibela est un paysage sacré : topographie, circulation, architecture et pratique religieuse.",true,"Pas seulement un monument.");
IN("excavee","Comment appelle-t-on une construction issue d'un seul bloc de pierre ?",["monolithe","monolithique","un monolithe"],"Un <b>monolithe</b>.");

// =============================================================== GÉNÉRATEURS
const R = (a,b) => Math.floor(Math.random()*(b-a+1))+a;
const pick = a => a[Math.floor(Math.random()*a.length)];
const fr = n => String(+(+n).toFixed(2)).replace(".",",");
const ans = n => { const s=String(+(+n).toFixed(2)); return [s, s.replace(".",",")]; };
const mkqcm = (c,q,good,others,e) => { const ch=[good]; for(const o of others){ if(!ch.includes(o) && ch.length<4) ch.push(o); } return {t:"qcm",c,q,ch,a:0,e,gen:true}; };
const GENS = [
  // recouvrement 60 × Ø
  () => { const d=pick([6,8,10,12,14]); const r=60*d;
    return {t:"in",c:"chainage",q:`Chaînage armé avec des fers de ${d} mm. Longueur minimale de recouvrement, en cm ?`,a:ans(r/10),e:`60 × ${d} mm = ${r} mm = <b>${fr(r/10)} cm</b>.`,gen:true}; },
  // désignation HA
  () => { const n=pick([2,3,4,6]), d=pick([8,10,12,14,16]);
    return mkqcm("fondations",`Que signifie « ${n} HA${d} » ?`,`${n} barres haute adhérence de ${d} mm`,[`${d} barres haute adhérence de ${n} mm`,`${n} hourdis de ${d} cm`,`${n} barres lisses de ${d} cm`,`${n} m de chaînage de ${d} cm`],`HA = haute adhérence ; le nombre devant = <b>nombre de barres</b>, le nombre derrière = <b>diamètre en mm</b>.`); },
  // béton 1-2-3
  () => { const c=pick([1,2,3,4,5]);
    return {t:"in",c:"fondations",q:`Règle « 1, 2, 3 » : pour ${c} seau${c>1?"x":""} de ciment, combien de seaux de gravillons ?`,a:ans(3*c),e:`1 ciment → 3 gravillons : ${c} × 3 = <b>${3*c}</b> (et ${2*c} de sable).`,gen:true}; },
  // hauteur de solive
  () => { const p=pick([3,3.5,4,4.5,5,6]); const h=p*100/20;
    return {t:"in",c:"plbois",q:`Une solive franchit une portée de ${fr(p)} m. Ordre de grandeur de sa hauteur (portée ÷ 20), en cm ?`,a:ans(h),e:`${fr(p)} m = ${p*100} cm → ${p*100} ÷ 20 = <b>${fr(h)} cm</b> (à vérifier par le calcul).`,gen:true}; },
  // nombre de solives
  () => { const L=pick([3,3.6,4,4.8,6]), e=pick([40,50,60]); const n=Math.round(L*100/e)+1;
    if(Math.abs(L*100/e - Math.round(L*100/e))>1e-9) return {t:"in",c:"plbois",q:`Une pièce de 4 m de large, solives à 50 cm d'entraxe (une contre chaque mur). Combien de solives ?`,a:ans(9),e:`400 ÷ 50 = 8 intervalles → <b>9 solives</b>.`,gen:true};
    return {t:"in",c:"plbois",q:`Une pièce de ${fr(L)} m de large, solives à ${e} cm d'entraxe (une contre chaque mur). Combien de solives ?`,a:ans(n),e:`${fr(L*100)} ÷ ${e} = ${n-1} intervalles → <b>${n} solives</b> (intervalles + 1).`,gen:true}; },
  // épaisseur dalle pleine
  () => { const p=pick([4.5,5,6,7.5]); const lo=p*100/30, hi=p*100/25;
    return mkqcm("plbeton",`Dalle pleine de ${fr(p)} m de portée : ordre de grandeur de l'épaisseur (portée ÷ 25 à 30) ?`,`${fr(lo)} à ${fr(hi)} cm`,[`${fr(lo/10)} à ${fr(hi/10)} cm`,`${fr(p*2)} à ${fr(p*3)} cm`,`${fr(lo*3)} à ${fr(hi*3)} cm`],`${fr(p*100)} ÷ 30 = ${fr(lo)} cm et ${fr(p*100)} ÷ 25 = ${fr(hi)} cm. Le BET donne la valeur exacte.`); },
  // complexe de sol
  () => { const i=pick([4,5,6,8,10]), c=pick([4,5,6]), r=pick([1,1.5,2]); const t=i+c+r;
    return {t:"in",c:"plbeton",q:`Isolant ${i} cm + chape ${c} cm + revêtement ${fr(r)} cm. Épaisseur du complexe de sol à prévoir, en cm ?`,a:ans(t),e:`${i} + ${c} + ${fr(r)} = <b>${fr(t)} cm</b> = niveau fini − niveau brut.`,gen:true}; },
  // niveau fini
  () => { const b=pick([0,2.5,2.7,2.8]), t=pick([8,10,12,14]); const f=b+t/100;
    return {t:"in",c:"plbeton",q:`Niveau brut de la dalle : ${b?"+"+fr(b):"±0,00"} m. Complexe de sol de ${t} cm. Niveau fini, en m ?`,a:ans(f),e:`${fr(b)} + ${fr(t/100)} = <b>${fr(f)} m</b>.`,gen:true}; },
  // pente d'appui
  () => { const d=pick([15,18,20,25,30]); const h=d/10;
    return {t:"in",c:"pose",q:`Un appui de baie fait ${d} cm de profondeur avec une pente de 10 %. De combien descend-il, en cm ?`,a:ans(h),e:`10 % = 1 cm pour 10 cm → ${d} × 0,10 = <b>${fr(h)} cm</b>.`,gen:true}; },
  // lecture HNB × LNB
  () => { const h=pick([95,105,125,135,215,225]), l=pick([60,80,90,100,120,140]);
    return mkqcm("pose",`Une menuiserie est notée « ${h} × ${l} ». Que valent HNB et LNB ?`,`HNB ${fr(h/100)} m · LNB ${fr(l/100)} m`,[`HNB ${fr(l/100)} m · LNB ${fr(h/100)} m`,`HNB ${h} m · LNB ${l} m`,`HNB ${fr(h/1000)} m · LNB ${fr(l/1000)} m`],`On lit la <b>hauteur en premier</b> : HNB = ${fr(h/100)} m, LNB = ${fr(l/100)} m.`); },
  // poids chape humide
  () => { const e=pick([3,4,5,6,8]); const p=20*e;
    return {t:"in",c:"plbois",q:`Chape humide de ${e} cm sur un plancher bois (≈ 20 kg/m² par cm). Charge ajoutée, en kg/m² ?`,a:ans(p),e:`20 × ${e} = <b>${p} kg/m²</b> : il faut faire vérifier la portance.`,gen:true}; },
  // linteau
  () => { const b=pick([80,90,100,120,140,180,240]); const L=b+40;
    return {t:"in",c:"baies",q:`Une baie fait ${b} cm de large. Longueur minimale du linteau (appui de 20 cm de chaque côté), en cm ?`,a:ans(L),e:`${b} + 20 + 20 = <b>${L} cm</b>.`,gen:true}; },
  // garde-corps
  () => { const a=pick([0.6,0.7,0.8,0.85,0.95,1,1.1]); const need=a<0.9;
    return {t:"vf",c:"baies",q:`À l'étage, une fenêtre a une allège de ${fr(a)} m. Faut-il une barre d'appui et une protection jusqu'à 1 m ?`,a:need,e:need?`Oui : l'allège fait moins de 0,90 m.`:`Non : l'allège fait au moins 0,90 m.`,gen:true}; },
  // UPEC selon la pièce
  () => { const p=pick([["une chambre","U2 P2 E1 C0"],["un bureau","U2 P2 E1 C0"],["un séjour","U3 P3 E1 C0"],["une circulation","U3 P3 E1 C0"],["une cuisine","U3 P3 E2 C2"],["une salle de bains","U3 P3 E2 C2"]]);
    return mkqcm("sols",`Quel classement UPEC viser pour ${p[0]} ?`,p[1],["U2 P2 E1 C0","U3 P3 E1 C0","U3 P3 E2 C2","U4 P4 E3 C2"].filter(x=>x!==p[1]),`Chambre/bureau U2 P2 E1 C0 · séjour/circulation U3 P3 E1 C0 · cuisine/SdB U3 P3 E2 C2.`); },
  // famille d'un matériau
  () => { const m=pick([["chêne","Organiques"],["liège","Organiques"],["cuir","Organiques"],["marbre","Minéraux"],["terre cuite","Minéraux"],["verre","Minéraux"],["plâtre","Minéraux"],["laiton","Métalliques"],["inox","Métalliques"],["zinc","Métalliques"],["stratifié compact","Composites"],["Corian (solid surface)","Composites"],["béton fibré (BFUP)","Composites"]]);
    return mkqcm("familles",`À quelle famille appartient : ${m[0]} ?`,m[1],["Organiques","Minéraux","Métalliques","Composites"].filter(x=>x!==m[1]),`${m[0]} → <b>${m[1]}</b>.`); },
  // roches
  () => { const r=pick([["granit","magmatique"],["basalte","magmatique"],["calcaire","sédimentaire"],["grès","sédimentaire"],["marbre","métamorphique"],["ardoise","métamorphique"],["quartzite","métamorphique"]]);
    return mkqcm("sols",`Le ${r[0]} est une roche…`,r[1],["magmatique","sédimentaire","métamorphique","organique"].filter(x=>x!==r[1]),`Magmatique = magma refroidi · sédimentaire = dépôts · métamorphique = pression + chaleur.`); },
  // chronologie préhistoire
  () => { const p=pick([["agriculture et sédentarisation","Néolithique"],["chasse, cueillette, nomadisme","Paléolithique"],["transition et adaptation","Mésolithique"],["premiers villages","Néolithique"],["premières manifestations artistiques","Paléolithique"]]);
    return mkqcm("prehist",`Quelle période correspond à : ${p[0]} ?`,p[1],["Paléolithique","Mésolithique","Néolithique","Antiquité"].filter(x=>x!==p[1]),`Paléo = nomade · Méso = transition · Néo = sédentaire.`); },
  // églises de Lalibela
  () => { const e=pick([["la plus grande église","Bete Medhane Alem"],["le plan en croix grecque","Bete Giyorgis"],["sa décoration remarquable","Bete Maryam"],["sa façade élaborée","Bete Amanuel"]]);
    return mkqcm("excavee",`Quelle église de Lalibela est connue pour ${e[0]} ?`,e[1],["Bete Medhane Alem","Bete Giyorgis","Bete Maryam","Bete Amanuel"].filter(x=>x!==e[1]),`Medhane Alem = la plus grande · Giyorgis = croix grecque · Maryam = décor · Amanuel = façade.`); },
];
