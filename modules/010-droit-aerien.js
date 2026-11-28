/* Learning IFR — ATPL 010 Droit aérien (Air Law)
   Fiches et questions rédigées à partir du manuel Oxford ATPL « Air Law » (édition 2014, programme EASA).
   Fiches en français avec les termes anglais de l'examen entre parenthèses. Questions originales (pas celles du manuel).
   Attention : certaines valeurs ont pu évoluer depuis 2014 (SERA, Part-FCL) ; l'examen suit les LO EASA en vigueur. */
(function(){
const B=[];
/* ---- Schémas (SVG sur fond sombre) ---- */
const FIG=(svg,vb)=>`<figure class="fig"><svg viewBox="${vb}" role="img">${svg}</svg></figure>`;
const LC={W:'#FFFFFF',R:'#FF4D4D',G:'#3ECF6E',Y:'#FFD23F',B:'#4D8DFF'};
/* PAPI : 4 lettres W/R vues du pilote, de gauche à droite */
const papi=s=>FIG(`<rect x="10" y="44" width="260" height="10" fill="#3A4148"/>`+[...s].map((c,i)=>`<circle cx="${40+i*34}" cy="30" r="11" fill="${LC[c]}"/>`).join('')+`<text x="190" y="52">piste →</text>`,'0 0 280 62');
const sign=(c,t)=>`<span class="sg ${c}">${t}</span>`;
const FIG_HOLD=FIG(`
<path d="M150 110 L150 15 A95 95 0 0 1 239.3 142.5 Z" fill="#6FDCFA" fill-opacity=".22"/>
<path d="M150 110 L60.7 77.5 A95 95 0 0 1 150 15 Z" fill="#F064B2" fill-opacity=".3"/>
<path d="M150 110 L239.3 142.5 A95 95 0 0 1 60.7 77.5 Z" fill="#52C78C" fill-opacity=".22"/>
<line x1="35" y1="68" x2="265" y2="152" stroke="#E5ECF1" stroke-dasharray="4 4"/>
<line x1="150" y1="8" x2="150" y2="110" stroke="#E5ECF1" stroke-dasharray="4 4"/>
<path d="M150 190 L150 110 A20 20 0 0 1 190 110 L190 190 A20 20 0 0 1 150 190" fill="none" stroke="#FFD23F" stroke-width="2.5"/>
<path d="M144 150 L150 138 L156 150" fill="none" stroke="#FFD23F" stroke-width="2.5"/>
<circle cx="150" cy="110" r="4.5" fill="#fff"/>
<text x="196" y="62">1 · parallèle</text><text x="196" y="76">110°</text>
<text x="62" y="40">2 · décalée</text><text x="62" y="54">70°</text>
<text x="40" y="160">3 · directe</text><text x="40" y="174">180°</text>
<text x="200" y="160">attente</text><text x="200" y="174">à droite</text>
<text x="230" y="120">70°</text>`,'0 0 300 216');
const FIG_RWY=FIG(`
<rect x="10" y="20" width="320" height="80" fill="#3A4148"/>
${[0,1,2,3,4,5].map(i=>`<rect x="16" y="${24+i*5.4}" width="28" height="3" fill="#fff"/><rect x="16" y="${66+i*5.4}" width="28" height="3" fill="#fff"/>`).join('')}
<text x="66" y="60" transform="rotate(90 66 60)" text-anchor="middle" style="font:700 22px var(--f-mono);fill:#fff">09</text>
${[100,140,180,220,260,300].map(x=>`<rect x="${x}" y="58.5" width="22" height="3" fill="#fff"/>`).join('')}
${[[104,3],[214,2],[254,2],[294,1]].map(([x,k])=>[...Array(k)].map((_,j)=>`<rect x="${x}" y="${26+j*5}" width="18" height="3" fill="#fff"/><rect x="${x}" y="${91-j*5}" width="18" height="3" fill="#fff"/>`).join('')).join('')}
<rect x="150" y="34" width="44" height="8" fill="#fff"/><rect x="150" y="78" width="44" height="8" fill="#fff"/>
<text x="10" y="14">seuil</text><text x="56" y="14">numéro</text><text x="150" y="14">point d'aiming</text>
<text x="10" y="116">→ approche</text><text x="196" y="116">zone de toucher · axe</text>`,'0 0 340 122');
const FIG_HPM=FIG(`
<rect x="30" y="18" width="90" height="120" fill="#3A4148"/><rect x="180" y="18" width="90" height="120" fill="#3A4148"/>
<rect x="10" y="0" width="280" height="14" fill="#3A4148"/><text x="122" y="11">piste</text>
<line x1="75" y1="18" x2="75" y2="138" stroke="#FFD23F" stroke-width="2"/><line x1="225" y1="18" x2="225" y2="138" stroke="#FFD23F" stroke-width="2"/>
<line x1="30" y1="60" x2="120" y2="60" stroke="#FFD23F" stroke-width="3" stroke-dasharray="7 5"/>
<line x1="30" y1="67" x2="120" y2="67" stroke="#FFD23F" stroke-width="3" stroke-dasharray="7 5"/>
<line x1="30" y1="76" x2="120" y2="76" stroke="#FFD23F" stroke-width="3"/>
<line x1="30" y1="83" x2="120" y2="83" stroke="#FFD23F" stroke-width="3"/>
<line x1="180" y1="62" x2="270" y2="62" stroke="#FFD23F" stroke-width="3"/><line x1="180" y1="80" x2="270" y2="80" stroke="#FFD23F" stroke-width="3"/>
${[...Array(12)].map((_,i)=>`<line x1="${184+i*7.5}" y1="62" x2="${184+i*7.5}" y2="80" stroke="#FFD23F" stroke-width="2.5"/>`).join('')}
<text x="38" y="152">schéma A</text><text x="188" y="152">schéma B</text>
<text x="124" y="122">↑ on</text><text x="124" y="134">roule</text>`,'0 0 300 160');
const FIG_LIGHTS=FIG(`
<rect x="70" y="28" width="250" height="54" fill="#3A4148"/>
${[12,22,32,42,52,62].map(x=>`<circle cx="${x}" cy="55" r="2.6" fill="${LC.W}"/>`).join('')}${[41,47,63,69].map(y=>`<circle cx="32" cy="${y}" r="2.6" fill="${LC.W}"/>`).join('')}
${[...Array(9)].map((_,i)=>`<circle cx="72" cy="${31+i*6}" r="2.6" fill="${LC.G}"/>`).join('')}
${[...Array(12)].map((_,i)=>{const x=86+i*20;const c=x>250?LC.Y:LC.W;return `<circle cx="${x}" cy="28" r="2.6" fill="${c}"/><circle cx="${x}" cy="82" r="2.6" fill="${c}"/>`}).join('')}
${[...Array(24)].map((_,i)=>{const x=82+i*10;const c=x>=290?LC.R:x>=240?(i%2?LC.R:LC.W):LC.W;return `<circle cx="${x}" cy="55" r="2" fill="${c}"/>`}).join('')}
${[...Array(9)].map((_,i)=>`<circle cx="318" cy="${31+i*6}" r="2.6" fill="${LC.R}"/>`).join('')}
<text x="4" y="20">rampe</text><text x="66" y="20">seuil vert</text><text x="206" y="20">bords jaunes</text>
<text x="86" y="98">axe blanc</text><text x="326" y="98" text-anchor="end">puis rouge/blanc, rouge</text><text x="326" y="111" text-anchor="end">extrémité rouge</text>`,'0 0 330 116');


/* ================= 1. Définitions ================= */
B.push({id:'010-01',title:'1 · Définitions',
memo:`
<h3>Aérodrome et circulation</h3>
<dl>
<dt>Aire de manœuvre (manoeuvring area)</dt><dd>décollage, atterrissage, roulage — <b>sans</b> les aires de trafic</dd>
<dt>Aire de mouvement (movement area)</dt><dd>aire de manœuvre <b>+</b> aires de trafic (aprons)</dd>
<dt>Circulation d'aérodrome (aerodrome traffic)</dt><dd>tout trafic sur l'aire de manœuvre + aéronefs en vol au voisinage</dd>
<dt>Trafic aérien (air traffic)</dt><dd>aéronefs en vol ou sur l'aire de manœuvre</dd>
<dt>Taxiing</dt><dd>déplacement au sol par ses propres moyens, hors décollage et atterrissage</dd>
</dl>
<h3>Espaces et services</h3>
<dl>
<dt>CTR (control zone)</dt><dd>espace contrôlé <b>depuis la surface</b> jusqu'à une limite supérieure</dd>
<dt>CTA (control area)</dt><dd>espace contrôlé à partir d'une limite <b>au-dessus du sol</b></dd>
<dt>Airway</dt><dd>CTA en forme de couloir, balisée par des aides radio</dd>
<dt>Espace contrôlé</dt><dd>classes A, B, C, D, E</dd>
<dt>Service ATC</dt><dd>prévenir les collisions (entre aéronefs ; sur l'aire de manœuvre avec obstacles) et accélérer/ordonner le trafic</dd>
<dt>Clearance limit</dt><dd>point jusqu'où porte la clairance</dd>
<dt>Changeover point</dt><dd>point de bascule entre deux VOR, normalement tous les 60 NM</dd>
</dl>
<h3>Niveaux</h3>
<dl>
<dt>Altitude</dt><dd>distance verticale mesurée depuis le niveau moyen de la mer</dd>
<dt>Hauteur (height)</dt><dd>depuis une référence spécifiée</dd>
<dt>Niveau de vol</dt><dd>surface isobare référencée à 1013,2 hPa</dd>
<dt>Altitude de transition</dt><dd>à ou sous laquelle on vole en altitudes</dd>
<dt>Level</dt><dd>terme générique : hauteur, altitude ou niveau de vol</dd>
</dl>
<h3>Temps et météo</h3>
<dl>
<dt>Nuit (ICAO)</dt><dd>de la fin du crépuscule civil du soir au début du crépuscule civil du matin (soleil 6° sous l'horizon)</dd>
<dt>Temps de vol (flight time)</dt><dd>du premier mouvement en vue du décollage à l'arrêt final : « bloc à bloc »</dd>
<dt>Plafond (ceiling)</dt><dd>base de la plus basse couche couvrant plus de la moitié du ciel</dd>
<dt>IMC</dt><dd>conditions inférieures aux minima VMC (visibilité, distance aux nuages, plafond)</dd>
<dt>Visibilité</dt><dd>voir et identifier des objets non éclairés de jour, éclairés de nuit</dd>
<dt>RVR</dt><dd>distance à laquelle le pilote voit les feux ou marques de piste depuis la zone de toucher</dd>
</dl>
<h3>Approches</h3>
<dl>
<dt>Approche de précision</dt><dd>guidage en azimut <b>et</b> en site (ILS, MLS, PAR)</dd>
<dt>DH</dt><dd>hauteur de remise de gaz en approche de précision sans références visuelles</dd>
<dt>MDH</dt><dd>hauteur sous laquelle on ne descend pas sans références visuelles (non-précision)</dd>
<dt>EAT</dt><dd>heure à laquelle l'ATC prévoit que l'avion quittera l'attente</dd>
<dt>ETA (IFR)</dt><dd>heure d'arrivée au point de début de la procédure d'approche</dd>
</dl>
<h3>Licences</h3>
<dl>
<dt>Revalidation</dt><dd>action <b>pendant</b> la validité d'une qualification</dd>
<dt>Renouvellement (renewal)</dt><dd>action <b>après</b> expiration</dd>
<dt>Rendering valid</dt><dd>un État accepte la licence d'un autre au lieu d'émettre la sienne</dd>
<dt>Résidence normale</dt><dd>au moins 185 jours par année civile</dd>
<dt>PICUS / SPIC</dt><dd>copilote qui fait le travail du CdB supervisé / élève CdB observé par l'instructeur</dd>
<dt>Mile nautique</dt><dd>1852 m</dd>
</dl>`,
bank:[
{q:"L'aire de mouvement (movement area) d'un aérodrome comprend :",c:["L'aire de manœuvre et les aires de trafic","L'aire de manœuvre uniquement","Les pistes et les voies de circulation uniquement","Les aires de trafic uniquement"],why:"Movement area = manoeuvring area + aprons. L'aire de manœuvre exclut les aires de trafic."},
{q:"Une CTR (control zone) est un espace contrôlé :",c:["S'étendant vers le haut à partir de la surface","S'étendant à partir d'une limite au-dessus du sol","Établi le long d'une route ATS","Réservé aux vols IFR"],why:"CTR = depuis la surface. La CTA commence à une limite au-dessus du sol."},
{q:"Selon l'OACI, la nuit commence :",c:["À la fin du crépuscule civil du soir","Au coucher du soleil","30 minutes après le coucher du soleil","Quand le soleil est à 12° sous l'horizon"],why:"Nuit OACI : de la fin du crépuscule civil du soir (centre du soleil 6° sous l'horizon) au début du crépuscule civil du matin."},
{q:"Le temps de vol (flight time) d'un avion se compte :",c:["Du premier mouvement en vue du décollage jusqu'à l'arrêt final","Du décollage à l'atterrissage","De la mise en route à l'arrêt moteur","Du lâcher des freins au point d'attente jusqu'à la sortie de piste"],why:"C'est le temps « bloc à bloc »."},
{q:"Une approche de précision fournit un guidage :",c:["En azimut et en site","En azimut uniquement","En site uniquement","Par GNSS uniquement"],why:"ILS, MLS ou PAR : guidage latéral et vertical."},
{q:"L'action administrative effectuée après l'expiration d'une qualification s'appelle :",c:["Le renouvellement (renewal)","La revalidation","La validation (rendering valid)","La conversion"],why:"Revalidation : avant expiration. Renewal : après expiration."},
{q:"Le plafond (cloud ceiling) est la hauteur de la base de la plus basse couche nuageuse couvrant :",c:["Plus de la moitié du ciel","Au moins un quart du ciel","La totalité du ciel","Plus de trois huitièmes du ciel"],why:"Définition du manuel : couche suffisante pour masquer plus de la moitié du ciel visible."},
{q:"Un niveau de vol (flight level) est une surface isobare rapportée à :",c:["1013,2 hPa","Le QNH","Le QFE","La pression au niveau de la mer du jour"],why:"Pression standard 1013,2 hPa."},
{q:"La résidence normale d'un pilote est le lieu où il vit au moins :",c:["185 jours par année civile","90 jours par année civile","6 mois consécutifs","365 jours"],why:"185 jours par année civile, pour liens personnels et professionnels."},
{q:"L'heure prévue d'approche (EAT) est l'heure à laquelle l'ATC prévoit que l'aéronef :",c:["Quittera le point d'attente pour l'approche","Atterrira","Arrivera au repère d'approche initiale sans attente","Sera transféré à la tour"],why:"Expected Approach Time : sortie de l'attente après un retard."},
{q:"La distance entre deux points de changement de VOR (changeover points) est normalement :",c:["60 NM","30 NM","100 NM","Variable sans valeur type"],why:"Le manuel donne normalement 60 NM."},
{q:"Le terme « level » désigne :",c:["Indifféremment une hauteur, une altitude ou un niveau de vol","Uniquement un niveau de vol","Uniquement une altitude","Une altitude de croisière en IFR"],why:"Level est le terme générique."}
]});

/* ================= 2. Accords et organisations internationaux ================= */
B.push({id:'010-02',title:'2 · Accords et organisations',
memo:`
<h3>Convention de Chicago (déc. 1944)</h3>
<dl>
<dt>Principe</dt><dd>souveraineté complète et exclusive de chaque État sur son espace aérien</dd>
<dt>Articles</dt><dd>96 ; 52 États présents</dd>
<dt>Article 38</dt><dd>un État qui ne peut appliquer un standard notifie la <b>différence</b> à l'OACI et la publie dans son AIP</dd>
<dt>Documents à bord (vol international)</dt><dd>certificat d'immatriculation, CDN, licences équipage, carnet de route, licence station radio, liste passagers, manifeste cargo</dd>
<dt>Fouille</dt><dd>un État peut inspecter un aéronef étranger à l'arrivée ou au départ, sans retard excessif</dd>
</dl>
<h3>OACI (ICAO)</h3>
<dl>
<dt>Siège</dt><dd>Montréal ; agence spécialisée de l'ONU</dd>
<dt>Assemblée</dt><dd>organe souverain, au moins tous les 3 ans, une voix par État</dd>
<dt>Conseil</dt><dd>organe permanent, 33 États élus pour 3 ans ; <b>adopte</b> les SARPs (majorité 2/3)</dd>
<dt>Commission de navigation aérienne</dt><dd>prépare les SARPs</dd>
<dt>Bureaux régionaux</dt><dd>7 bureaux (dont Paris) pour 9 régions</dd>
<dt>Standard</dt><dd>« nécessaire » : les États s'y conforment, sinon différence obligatoire</dd>
<dt>Pratique recommandée</dt><dd>« souhaitable » : les États s'efforcent de s'y conformer</dd>
<dt>PANS</dt><dd><b>approuvés</b> par le Conseil (les SARPs sont adoptés). PANS-OPS = Doc 8168 ; PANS-ATM = Doc 4444</dd>
<dt>SUPPs</dt><dd>procédures régionales, Doc 7030</dd>
</dl>
<h3>Les 18 annexes</h3>
<dl>
<dt>1 · 2 · 3</dt><dd>Licences · Règles de l'air · Météo</dd>
<dt>4 · 5 · 6</dt><dd>Cartes · Unités de mesure · Exploitation des aéronefs</dd>
<dt>7 · 8 · 9</dt><dd>Nationalité et immatriculation · Navigabilité · Facilitation</dd>
<dt>10 · 11 · 12</dt><dd>Télécommunications · Services ATS · Recherche et sauvetage</dd>
<dt>13 · 14 · 15</dt><dd>Enquêtes accidents · Aérodromes · Information aéronautique</dd>
<dt>16 · 17 · 18</dt><dd>Environnement · Sûreté · Marchandises dangereuses</dd>
</dl>
<h3>Libertés de l'air</h3>
<dl>
<dt>1re (technique)</dt><dd>survoler sans atterrir</dd>
<dt>2e (technique)</dt><dd>escale non commerciale (carburant, réparation)</dd>
<dt>3e</dt><dd>débarquer dans un autre État du trafic pris dans l'État d'immatriculation</dd>
<dt>4e</dt><dd>embarquer dans un autre État du trafic vers l'État d'immatriculation</dd>
<dt>5e</dt><dd>transporter du trafic entre deux États étrangers, en route vers ou depuis son État</dd>
<dt>Accords</dt><dd>Transit Agreement = libertés 1 et 2 ; Transport Agreement = 3, 4, 5</dd>
<dt>Cabotage</dt><dd>transport intérieur par un transporteur étranger : généralement refusé (pas entre États UE)</dd>
</dl>
<h3>Conventions à connaître</h3>
<dl>
<dt>Varsovie 1929</dt><dd>responsabilité du transporteur (passagers, bagages, fret, retard)</dd>
<dt>Rome 1952</dt><dd>dommages causés aux tiers au sol par un aéronef étranger</dd>
<dt>Genève 1948</dt><dd>droits sur les aéronefs (hypothèques), interdit la double immatriculation</dd>
<dt>Tokyo 1963</dt><dd>infractions à bord ; compétence de l'État d'immatriculation ; pouvoirs du commandant</dd>
<dt>La Haye 1970</dt><dd>capture illicite (détournement)</dd>
<dt>Montréal 1971</dt><dd>actes illicites contre la sécurité (sabotage, bombe, fausse info) ; protocole 1988 : aéroports</dd>
<dt>Montréal 1999</dt><dd>modernise Varsovie : jusqu'à 100 000 DTS par passager (valeur du manuel), le transporteur ne peut ni exclure ni limiter sa responsabilité</dd>
</dl>
<h3>Commandant de bord (Tokyo)</h3>
<ul><li>Peut <b>ordonner</b> l'aide de l'équipage, seulement <b>demander</b> celle des passagers pour maîtriser une personne.</li>
<li>Peut prendre des mesures raisonnables, y compris la contrainte, pour la sécurité, le bon ordre ou remettre la personne aux autorités.</li></ul>
<h3>Europe</h3>
<dl>
<dt>ECAC</dt><dd>1955, harmonisation des politiques aviation en Europe</dd>
<dt>JAA</dt><dd>organe associé à l'ECAC, a produit les JAR ; remplacée par l'AESA dans l'UE</dd>
<dt>AESA (EASA)</dt><dd>règlementation, certification de type, standardisation</dd>
<dt>Eurocontrol</dt><dd>1960 ; centre de Maastricht ; gestion des flux (CFMU)</dd>
<dt>Règlement 261/2004</dt><dd>droits passagers : 250 / 400 / 600 € selon distance (&lt; 1500 km, 1500–3500, &gt; 3500 hors UE)</dd>
</dl>`,
bank:[
{q:"La Convention de Chicago a été signée en :",c:["1944","1919","1929","1947"],why:"Décembre 1944, à Chicago. 1919 = Convention de Paris."},
{q:"Quel organe de l'OACI adopte les SARPs ?",c:["Le Conseil","L'Assemblée","La Commission de navigation aérienne","Le Secrétariat"],why:"La Commission les prépare, le Conseil les adopte à la majorité des 2/3."},
{q:"Le Conseil de l'OACI est composé de :",c:["33 États élus pour 3 ans","Tous les États contractants","18 États permanents","52 États fondateurs"],why:"33 États élus par l'Assemblée pour 3 ans."},
{q:"Un État qui ne peut se conformer à un standard OACI doit :",c:["Notifier la différence à l'OACI (article 38) et la publier dans son AIP","Quitter l'OACI","Demander une dérogation à l'AESA","Appliquer la pratique recommandée à la place"],why:"Article 38 : notification obligatoire des différences."},
{q:"L'annexe 14 traite :",c:["Des aérodromes","Des services de la circulation aérienne","De la sûreté","Des enquêtes sur les accidents"],why:"11 ATS, 13 enquêtes, 14 aérodromes, 17 sûreté."},
{q:"L'annexe 17 traite :",c:["De la sûreté (actes d'intervention illicite)","Des marchandises dangereuses","De l'environnement","De la facilitation"],why:"16 environnement, 17 sûreté, 18 marchandises dangereuses."},
{q:"L'annexe 7 traite :",c:["De la nationalité et de l'immatriculation des aéronefs","De la navigabilité","Des licences du personnel","De l'exploitation des aéronefs"],why:"7 immatriculation, 8 navigabilité, 1 licences, 6 exploitation."},
{q:"Le droit d'atterrir dans un autre État pour se ravitailler, sans embarquer ni débarquer de trafic, est la :",c:["2e liberté","1re liberté","3e liberté","5e liberté"],why:"2e liberté : escale technique."},
{q:"Une compagnie française qui embarque des passagers à Rome pour Athènes, sur un vol Paris–Rome–Athènes, utilise la :",c:["5e liberté","3e liberté","4e liberté","Cabotage"],why:"Trafic entre deux États étrangers, en route depuis son État : 5e liberté."},
{q:"Le cabotage, c'est :",c:["Transporter du trafic entre deux points d'un même État avec un aéronef immatriculé dans un autre État","Survoler un État sans atterrir","Faire une escale technique","Transporter du trafic entre deux États étrangers"],why:"Généralement refusé, sauf entre États de l'UE."},
{q:"Les PANS sont :",c:["Approuvés par le Conseil de l'OACI","Adoptés par l'Assemblée","Ratifiés par chaque État","Publiés par l'AESA"],why:"SARPs adoptés, PANS approuvés par le Conseil."},
{q:"La Convention de Tokyo (1963) concerne :",c:["Les infractions commises à bord et les pouvoirs du commandant","Le détournement d'aéronefs","Les dommages causés aux tiers au sol","La responsabilité du transporteur"],why:"La Haye 1970 : détournement. Rome : tiers au sol. Varsovie : transporteur."},
{q:"Pour maîtriser un passager violent, le commandant de bord peut :",c:["Ordonner l'aide de l'équipage et demander celle des passagers","Ordonner l'aide des passagers","Seulement demander l'aide de l'équipage","Ne rien faire sans l'accord des autorités au sol"],why:"Il ne peut pas obliger un passager à l'aider."},
{q:"La Convention de Rome (1952) traite :",c:["Des dommages causés aux tiers à la surface par des aéronefs étrangers","Des droits sur les aéronefs","De la capture illicite","Des libertés de l'air"],why:"Rome = tiers au sol."},
{q:"La Convention de La Haye (1970) traite :",c:["De la répression de la capture illicite d'aéronefs","Des actes illicites contre la sécurité de l'aviation","Des infractions à bord","De la responsabilité du transporteur"],why:"Détournement. Montréal 1971 : sabotage et autres actes illicites."},
{q:"Le siège de l'OACI est à :",c:["Montréal","Genève","Chicago","Paris"],why:"Montréal ; Paris accueille un des 7 bureaux régionaux."},
{q:"Une pratique recommandée (recommended practice) est une spécification :",c:["Jugée souhaitable, à laquelle les États s'efforcent de se conformer","Obligatoire, avec notification des différences","Applicable uniquement en Europe","Approuvée par l'AESA"],why:"Standard : nécessaire. Pratique recommandée : souhaitable."},
{q:"Selon le règlement UE 261/2004, l'indemnisation pour un vol de moins de 1500 km est de :",c:["250 €","400 €","600 €","125 €"],why:"250 / 400 / 600 € selon la distance."}
]});

/* ================= 3. Navigabilité ================= */
B.push({id:'010-03',title:'3 · Navigabilité des aéronefs',
memo:`
<h3>Annexe 8 (Airworthiness)</h3>
<dl>
<dt>Domaine</dt><dd>avions de plus de <b>5700 kg</b> de MTOM, au moins 2 moteurs, transport international de passagers, fret ou courrier</dd>
<dt>Lien</dt><dd>l'annexe 8 (ingénierie) est complétée par l'annexe 6 (exploitation, performances)</dd>
<dt>Équivalent AESA</dt><dd>Certification Specifications (CS)</dd>
</dl>
<h3>Qui fait quoi</h3>
<dl>
<dt>État de conception</dt><dd>certificat de type ; programme d'intégrité structurale et de lutte contre la corrosion (&gt; 5700 kg)</dd>
<dt>État d'immatriculation</dt><dd>délivre le <b>certificat de navigabilité (CDN)</b> ; juge le maintien de la navigabilité ; décide si un avion endommagé reste navigable et approuve les réparations</dd>
<dt>Information</dt><dd>en immatriculant un avion, l'État d'immatriculation informe l'État de conception</dd>
</dl>
<h3>Certificat de navigabilité</h3>
<ul><li>Contient : marques de nationalité et d'immatriculation, constructeur et désignation, numéro de série, catégorie d'exploitation.</li>
<li>Reste valable tant que des inspections périodiques confirment la navigabilité (périodicité fixée par l'État).</li>
<li>Prototype en essais : laissez-passer (permit to fly) de l'État constructeur.</li>
<li>Manuel de vol obligatoire avec les limitations ; machmètre si les vitesses limites sont en Mach.</li></ul>`,
bank:[
{q:"Qui délivre le certificat de navigabilité d'un aéronef ?",c:["L'État d'immatriculation","L'État de conception","L'État de l'exploitant","L'OACI"],why:"Le CDN est délivré et maintenu par l'État d'immatriculation."},
{q:"Le programme d'intégrité structurale, incluant la lutte contre la corrosion, relève de :",c:["L'État de conception","L'État d'immatriculation","L'exploitant seul","L'atelier d'entretien"],why:"Exigé de l'État de conception pour les avions de plus de 5700 kg."},
{q:"Les standards de navigabilité de l'annexe 8 s'appliquent aux avions dont la MTOM certifiée dépasse :",c:["5700 kg","2000 kg","8618 kg","15 000 kg"],why:"Plus de 5700 kg, au moins 2 moteurs, transport international."},
{q:"Un avion est endommagé. Qui décide s'il reste navigable ?",c:["L'État d'immatriculation","L'État de conception","Le commandant de bord","L'État où l'avion se trouve"],why:"L'État d'immatriculation juge la navigabilité et approuve les réparations."},
{q:"Un CDN reste valable tant que :",c:["Des inspections périodiques confirment le maintien de la navigabilité","L'avion vole au moins une fois par an","L'exploitant détient un CTA","Le certificat de type n'est pas modifié"],why:"Périodicité des inspections fixée par l'État."},
{q:"Lorsqu'un État inscrit pour la première fois un aéronef sur son registre, il doit en informer :",c:["L'État de conception","L'OACI","L'État de l'exploitant","Eurocontrol"],why:"Annexe 8 : information de l'État de conception."}
]});

/* ================= 4. Nationalité et immatriculation ================= */
B.push({id:'010-04',title:'4 · Nationalité et immatriculation',
memo:`
<h3>Annexe 7</h3>
<dl>
<dt>Contenu</dt><dd>uniquement des <b>standards</b>, aucune pratique recommandée</dd>
<dt>Marque</dt><dd>nationalité <b>puis</b> immatriculation (F-GLIF : F = nationalité)</dd>
<dt>Trait d'union</dt><dd>si le premier caractère de l'immatriculation est du même type que le dernier de la nationalité</dd>
<dt>Nationalité</dt><dd>tirée des indicatifs radio attribués par l'<b>UIT</b> (ITU)</dd>
<dt>Marque commune</dt><dd>pour un exploitant multinational ; attribuée par l'UIT, l'OACI désigne l'État faisant office d'État d'immatriculation</dd>
</dl>
<h3>Combinaisons interdites</h3>
<ul><li>Celles qui se confondent avec la détresse ou l'urgence : <b>SOS, PAN, XXX, TTT</b>.</li>
<li>Les codes Q (QNH, QFE…).</li>
<li>Les combinaisons de <b>5 lettres</b> du Code international de signaux.</li></ul>
<h3>Taille et position</h3>
<dl>
<dt>Ailes</dt><dd>intrados (dessous), au moins <b>50 cm</b></dd>
<dt>Fuselage et dérive</dt><dd>au moins <b>30 cm</b> (fuselage entre ailes et empennage, ou moitié haute de la dérive)</dd>
<dt>Pérennité</dt><dd>peintes ou fixées de façon équivalente, propres et visibles</dd>
</dl>
<h3>Certificat d'immatriculation</h3>
<ul><li>Toujours à bord.</li>
<li>Contient : marques, désignation constructeur, numéro de série, nom et adresse du propriétaire, attestation d'inscription, signature datée.</li></ul>
<h3>Classification</h3>
<dl><dt>Plus léger que l'air</dt><dd>ballon (non motorisé), dirigeable (motorisé)</dd>
<dt>Plus lourd que l'air</dt><dd>planeur (non motorisé) ; avion, giravion, ornithoptère (motorisés)</dd></dl>`,
bank:[
{q:"Quelle combinaison est interdite dans une immatriculation ?",c:["TTT","LLL","RCC","DDD"],why:"TTT (sécurité en morse), comme SOS, PAN et XXX."},
{q:"Les combinaisons du Code international de signaux interdites dans une immatriculation sont celles de :",c:["5 lettres","3 lettres","4 lettres","2 lettres"],why:"Les combinaisons de 5 lettres du Code international de signaux."},
{q:"Sur l'intrados des ailes d'un avion, les marques doivent mesurer au moins :",c:["50 cm","30 cm","20 cm","75 cm"],why:"50 cm sur les ailes, 30 cm sur le fuselage et la dérive."},
{q:"Sur le fuselage ou la dérive, la hauteur minimale des marques est :",c:["30 cm","50 cm","15 cm","40 cm"],why:"30 cm."},
{q:"La marque de nationalité est choisie parmi les indicatifs attribués par :",c:["L'Union internationale des télécommunications (UIT)","L'OACI","L'AESA","L'IATA"],why:"Elle provient des séries d'indicatifs radio de l'UIT."},
{q:"L'annexe 7 contient :",c:["Uniquement des standards","Uniquement des pratiques recommandées","Des standards et des pratiques recommandées","Des PANS"],why:"Annexe 7 : aucune pratique recommandée."},
{q:"Le certificat d'immatriculation doit :",c:["Se trouver à bord en permanence","Être conservé par le propriétaire","Être affiché dans le hangar","Être présenté uniquement lors d'un vol international"],why:"Il doit être à bord en permanence."},
{q:"Un dirigeable appartient à la catégorie :",c:["Plus léger que l'air, motorisé","Plus léger que l'air, non motorisé","Plus lourd que l'air, motorisé","Plus lourd que l'air, non motorisé"],why:"Ballon = plus léger que l'air non motorisé ; dirigeable = motorisé."}
]});

/* ================= 5. Licences (Part-FCL / Part-MED) ================= */
B.push({id:'010-05',title:'5 · Licences et aptitude médicale',
memo:`
<p>Le manuel traite l'annexe 1 et JAR-FCL au chapitre 5, puis Part-FCL/Part-MED en addendum (chapitre 28). La fiche suit <b>Part-FCL</b>, la référence actuelle de l'examen.</p>
<h3>Licences avion</h3>
<dl>
<dt>LAPL(A)</dt><dd>17 ans ; monomoteur piston ou TMG ≤ <b>2000 kg</b>, 3 passagers max (4 à bord) ; 30 h dont 15 h double, 6 h solo (3 h nav, 1 vol 150 km)</dd>
<dt>LAPL : récence</dt><dd>sur 24 mois : 12 h CdB, 12 décollages et atterrissages, 1 h avec instructeur</dd>
<dt>PPL(A)</dt><dd>17 ans ; 45 h (5 h FSTD max) dont 25 h double, 10 h solo (5 h nav, 1 nav de <b>270 km / 150 NM</b> avec 2 atterrissages complets ailleurs)</dd>
<dt>LAPL → PPL</dt><dd>15 h après la LAPL, dont 10 h en ATO (4 h solo dont 2 h nav, 1 nav de 150 NM)</dd>
<dt>CPL(A)</dt><dd>18 ans ; CdB hors transport public ; CdB en CAT sur monopilote ; copilote en CAT</dd>
<dt>MPL</dt><dd>18 ans ; copilote uniquement sur avion multipilote ; 240 h en 4 phases</dd>
<dt>ATPL(A)</dt><dd>21 ans ; CdB en transport aérien commercial</dd>
</dl>
<h3>ATPL(A) : expérience</h3>
<dl>
<dt>Total</dt><dd><b>1500 h</b> (100 h simulateur max, dont 25 h FNPT max)</dd>
<dt>Multipilote</dt><dd>500 h</dd>
<dt>CdB</dt><dd>500 h PICUS, ou 250 h CdB, ou 70 h CdB + reste en PICUS</dd>
<dt>Navigation</dt><dd>200 h, dont 100 h CdB ou PICUS</dd>
<dt>Instruments</dt><dd>75 h, dont 30 h au sol max</dd>
<dt>Nuit</dt><dd>100 h CdB ou copilote</dd>
<dt>Prérequis</dt><dd>MPL, ou CPL(A) + IR multimoteur + MCC</dd>
</dl>
<h3>Examens théoriques</h3>
<dl>
<dt>Note</dt><dd><b>75 %</b>, pas de points négatifs</dd>
<dt>Recommandation ATO</dt><dd>valable 12 mois</dd>
<dt>Délai</dt><dd>tout réussir en <b>18 mois</b> (depuis la fin du mois de la 1re tentative), <b>4 tentatives</b> max par épreuve, <b>6 sessions</b> max</dd>
<dt>Validité du succès</dt><dd>LAPL/PPL 24 mois ; CPL/IR 36 mois ; ATPL 7 ans après la dernière validité d'une IR</dd>
</dl>
<h3>Qualifications</h3>
<dl>
<dt>IR(A)</dt><dd>valable <b>1 an</b> ; revalidation dans les 3 mois avant expiration ; DH mini 200 ft ; 50 h nav CdB en prérequis (10 h en avion)</dd>
<dt>IR non revalidée 7 ans</dt><dd>repasser théorique et test pratique</dd>
<dt>Classe/type</dt><dd>1 an ; monomoteur monopilote : <b>2 ans</b></dd>
<dt>Type multipilote</dt><dd>70 h CdB, IR multimoteur, théorique ATPL, MCC</dd>
<dt>Qualification de nuit</dt><dd>5 h de nuit dont 3 h double (1 h nav de 50 km), 5 décollages et 5 atterrissages complets en solo</dd>
<dt>Instructeur</dt><dd>certificat valable 3 ans ; FI pour CPL : 500 h dont 200 h d'instruction</dd>
</dl>
<h3>Règles générales</h3>
<ul><li>Une seule licence par catégorie d'aéronef.</li>
<li>À bord : licence, certificat médical, pièce d'identité avec photo.</li>
<li>Récence pour transporter des passagers : <b>3 décollages, approches et atterrissages en 90 jours</b> ; de nuit, 1 en 90 jours (ou IR).</li>
<li>Anglais : niveau 4 (réévalué tous les 4 ans), niveau 5 (6 ans), niveau 6 (pas de réévaluation).</li>
<li>CAT : de 60 à 64 ans, seulement en équipage multipilote et seul pilote de 60 ans ou plus ; interdit à partir de 65 ans.</li>
<li>Copilote ou PICUS : tout le temps compte pour une licence de niveau supérieur.</li></ul>
<h3>Médical (Part-MED)</h3>
<dl>
<dt>Classes</dt><dd>PPL : classe 2 ; CPL, MPL, ATPL : classe 1 ; LAPL : médical LAPL</dd>
<dt>Classe 1</dt><dd>12 mois ; 6 mois après 60 ans, ou après 40 ans en CAT monopilote avec passagers</dd>
<dt>Classe 2</dt><dd>60 mois jusqu'à 40 ans (au plus jusqu'à 42) ; 24 mois de 40 à 50 ans (au plus jusqu'à 51) ; 12 mois après 50 ans</dd>
<dt>Délivrance initiale</dt><dd>classe 1 : AeMC ; classe 2 : AeMC ou AME</dd>
<dt>Revalidation</dt><dd>jusqu'à 45 jours avant l'expiration</dd>
<dt>Expiré &gt; 5 ans</dt><dd>examen comme une délivrance initiale</dd>
<dt>IR sur PPL</dt><dd>audiométrie au standard classe 1 ; qualification de nuit : vision des couleurs sûre</dd>
<dt>Limitations</dt><dd>OML (classe 1) : avec copilote qualifié ; OSL : un autre pilote aux commandes ; OPL : sans passagers</dd>
</dl>
<ul><li>Consulter un médecin aéronautique sans délai après : chirurgie, nouveau traitement régulier, blessure ou maladie significative, grossesse, hospitalisation, premières lunettes correctrices.</li></ul>`,
bank:[
{q:"Âge minimum pour obtenir une ATPL(A) :",c:["21 ans","18 ans","17 ans","23 ans"],why:"LAPL et PPL 17 ans, CPL et MPL 18 ans, ATPL 21 ans."},
{q:"Expérience totale minimale pour l'ATPL(A) :",c:["1500 h","1000 h","500 h","200 h"],why:"1500 h dont 500 h en multipilote."},
{q:"Pour l'ATPL(A), le temps aux instruments requis est de :",c:["75 h, dont 30 h au sol au maximum","50 h, dont 25 h au sol au maximum","100 h, dont 40 h au sol au maximum","40 h, dont 10 h au sol au maximum"],why:"75 h, dont 30 h maximum d'instrument au sol."},
{q:"Pour l'ATPL(A), le temps de vol de nuit requis est de :",c:["100 h comme CdB ou copilote","50 h comme CdB","25 h comme CdB","200 h comme copilote"],why:"100 h de nuit."},
{q:"La note minimale aux examens théoriques EASA est de :",c:["75 %","70 %","80 %","60 %"],why:"75 %, sans points négatifs."},
{q:"Toutes les épreuves de l'ATPL doivent être réussies dans un délai de :",c:["18 mois à compter de la fin du mois de la première tentative","12 mois après la recommandation de l'ATO","24 mois après la première épreuve","36 mois"],why:"18 mois, 4 tentatives par épreuve, 6 sessions au maximum."},
{q:"Nombre maximal de tentatives pour une même épreuve théorique :",c:["4","3","6","Illimité dans les 18 mois"],why:"4 tentatives par épreuve, 6 sessions au total."},
{q:"Le succès à l'examen théorique ATPL(A) reste valable :",c:["7 ans après la dernière date de validité d'une IR inscrite sur la licence","36 mois","24 mois","5 ans"],why:"ATPL : 7 ans à partir de la dernière validité d'une IR."},
{q:"Une IR(A) est valable :",c:["1 an","2 ans","3 ans","6 mois"],why:"Revalidation dans les 3 mois qui précèdent l'expiration."},
{q:"Une qualification de classe monomoteur monopilote (SEP) est valable :",c:["2 ans","1 an","3 ans","5 ans"],why:"Classe et type : 1 an, sauf SEP monopilote : 2 ans."},
{q:"Pour emmener des passagers, un pilote doit avoir fait dans les 90 jours précédents au moins :",c:["3 décollages, approches et atterrissages sur le même type ou la même classe","1 décollage et 1 atterrissage","3 vols de plus de 30 minutes","5 décollages et atterrissages"],why:"Et de nuit : au moins 1 de nuit, sauf s'il détient une IR."},
{q:"En transport aérien commercial, un pilote de 62 ans peut voler :",c:["En équipage multipilote, s'il est le seul pilote de 60 ans ou plus","En monopilote avec un médical de 6 mois","Uniquement comme copilote","Plus du tout"],why:"De 60 à 64 ans : multipilote et seul pilote de 60 ans ou plus. À 65 ans : interdit."},
{q:"Le niveau 4 (opérationnel) de compétence linguistique doit être réévalué tous les :",c:["4 ans","6 ans","3 ans","Jamais"],why:"Niveau 4 : 4 ans ; niveau 5 : 6 ans ; niveau 6 : pas de réévaluation."},
{q:"Un certificat médical de classe 2 délivré à un pilote de 35 ans est valable :",c:["60 mois, sans dépasser ses 42 ans","24 mois","12 mois","60 mois, sans dépasser ses 40 ans"],why:"60 mois jusqu'à 40 ans, mais pas au-delà de 42 ans s'il est délivré avant 40 ans."},
{q:"Un certificat médical de classe 1 pour un pilote de 45 ans en multipilote est valable :",c:["12 mois","6 mois","24 mois","60 mois"],why:"12 mois ; 6 mois après 60 ans, ou après 40 ans en CAT monopilote avec passagers."},
{q:"La délivrance initiale d'un certificat médical de classe 1 est faite par :",c:["Un centre aéromédical (AeMC)","Un médecin examinateur (AME)","Un médecin généraliste","L'autorité de l'aviation civile"],why:"Classe 1 initiale : AeMC. Classe 2 : AeMC ou AME."},
{q:"La revalidation d'un certificat médical peut se faire au plus tôt :",c:["45 jours avant l'expiration","90 jours avant l'expiration","30 jours avant l'expiration","3 mois avant l'expiration"],why:"Jusqu'à 45 jours avant ; au-delà, c'est un renouvellement."},
{q:"Un titulaire de PPL avec une IR doit en plus :",c:["Passer l'audiométrie au standard de la classe 1","Détenir un médical de classe 1 complet","Repasser un médical tous les 6 mois","Rien de plus"],why:"Audiométrie selon la périodicité et le standard de la classe 1."},
{q:"La limitation OSL sur un médical impose :",c:["Un autre pilote qualifié CdB aux commandes, avion à double commande","De ne pas transporter de passagers","De voler avec un copilote qualifié en multipilote","De ne voler que de jour"],why:"OSL : safety pilot. OPL : sans passagers. OML : multipilote avec copilote qualifié."},
{q:"Le vol de navigation solo exigé pour la PPL(A) fait au moins :",c:["270 km (150 NM) avec 2 atterrissages complets sur d'autres aérodromes","150 km (80 NM) avec 1 atterrissage","540 km (300 NM) avec 2 atterrissages","100 NM sans escale"],why:"PPL : 150 NM. LAPL : 80 NM. CPL : 300 NM."},
{q:"Le titulaire d'une LAPL(A) peut piloter un avion d'une MTOM au maximum de :",c:["2000 kg, avec 4 personnes à bord au plus","5700 kg","2000 kg, avec 6 personnes à bord au plus","1200 kg, avec 2 personnes à bord"],why:"2000 kg, 3 passagers maximum."},
{q:"Un pilote doit avoir sur lui en exerçant ses privilèges :",c:["Sa licence, son certificat médical et une pièce d'identité avec photo","Sa licence et son carnet de vol","Sa licence uniquement","Son certificat médical et son carnet de vol"],why:"Le carnet de vol se présente sur demande, sans délai excessif."},
{q:"Pour suivre une qualification de type multipilote, il faut notamment :",c:["70 h de CdB sur avion, une IR multimoteur, le théorique ATPL et le MCC","1500 h de vol","500 h en multipilote","Une ATPL déjà délivrée"],why:"Prérequis Part-FCL pour un type multipilote."}
]});

/* ================= 6. Règles de l'air ================= */
B.push({id:'010-06',title:"6 · Règles de l'air",
memo:`
<h3>Application (annexe 2)</h3>
<ul><li>Au-dessus de la <b>haute mer</b> : règles OACI sans exception.</li>
<li>Au-dessus d'un État étranger : les règles de cet État priment.</li>
<li>Le commandant de bord a l'autorité finale sur l'aéronef. On ne déroge aux règles que si la sécurité l'exige.</li>
<li>Alcool (JAR-OPS) : pas plus de 0,2 ‰.</li></ul>
<h3>VMC</h3>
<dl>
<dt>Classes A à E, ≥ FL100</dt><dd>8 km ; 1500 m horizontal, 1000 ft vertical des nuages</dd>
<dt>Classes A à E, &lt; FL100</dt><dd>5 km ; 1500 m, 1000 ft</dd>
<dt>Classes F, G, ≥ FL100</dt><dd>8 km ; 1500 m, 1000 ft</dd>
<dt>F, G, de 3000 ft AMSL à FL100</dt><dd>5 km ; 1500 m, 1000 ft</dd>
<dt>F, G, sous 3000 ft AMSL ou 1000 ft sol</dt><dd>5 km, hors nuages et en vue de la surface</dd>
</dl>
<h3>VFR</h3>
<dl>
<dt>Décollage, atterrissage, entrée en circuit dans une CTR</dt><dd>sans clairance ATC : plafond ≥ <b>1500 ft</b> et visibilité au sol ≥ <b>5 km</b></dd>
<dt>Hauteurs minimales</dt><dd>1000 ft au-dessus de l'obstacle le plus haut dans 600 m (agglomération, rassemblement) ; 500 ft ailleurs</dd>
<dt>Clairance obligatoire</dt><dd>au-dessus du FL200 ; en transsonique ou supersonique</dd>
<dt>Interdit</dt><dd>au-dessus du FL285 en espace RVSM ; en classe A</dd>
<dt>Niveaux VFR</dt><dd>milliers + 500 ft, selon la règle semi-circulaire</dd>
<dt>Sans radio</dt><dd>possible en classes E, F, G</dd>
<dt>SVFR</dt><dd>dans une CTR seulement, sous les VMC, avec clairance ; visibilité au sol ≥ <b>1500 m</b> (JAR-OPS : 3000 m)</dd>
</dl>
<h3>IFR</h3>
<dl>
<dt>Altitude minimale</dt><dd>sauf altitude publiée : <b>2000 ft</b> au-dessus de l'obstacle le plus haut dans <b>8 km</b> en relief ; <b>1000 ft</b> ailleurs</dd>
<dt>Règle semi-circulaire</dt><dd>route magnétique 000–179 : niveaux impairs ; 180–359 : pairs</dd>
<dt>RVSM</dt><dd>du FL290 au FL410, séparation 1000 ft, VFR interdit, ACAS et approbation requis</dd>
<dt>Passer IFR → VFR</dt><dd>« cancelling my IFR flight », seulement à l'initiative du pilote, pour une période raisonnable de VMC</dd>
<dt>Hors espace contrôlé</dt><dd>compte rendu 30 min après la sortie, puis toutes les heures</dd>
</dl>
<h3>Priorités</h3>
<ul><li>Face à face : chacun vire à <b>droite</b>.</li>
<li>Routes convergentes : celui qui a l'autre à sa <b>droite</b> cède le passage.</li>
<li>Ordre : avion &lt; dirigeable &lt; planeur &lt; ballon. Un aéronef qui remorque est prioritaire sur les motorisés.</li>
<li>Dépassement (dans un angle de moins de 70° de l'axe arrière) : le dépassé est prioritaire, on dépasse par la droite.</li>
<li>À l'atterrissage, le plus bas est prioritaire (sans en abuser). Un aéronef au sol cède le passage à celui qui atterrit ou décolle.</li>
<li>L'aéronef prioritaire maintient cap et vitesse.</li>
<li>Circuit d'aérodrome : virages à gauche sauf indication contraire.</li></ul>
<h3>Plan de vol</h3>
<dl>
<dt>Obligatoire</dt><dd>vol contrôlé ; IFR en espace à service consultatif ; passage de frontière ; zones désignées</dd>
<dt>Dépôt</dt><dd>au moins <b>60 min</b> avant le départ ; en vol, reçu au moins 10 min avant l'entrée en espace contrôlé</dd>
<dt>Retard</dt><dd>modifier ou annuler au-delà de <b>30 min</b> après l'EOBT (vol contrôlé), 1 h (non contrôlé)</dd>
<dt>Case 8</dt><dd>I, V, Y (IFR puis VFR), Z (VFR puis IFR)</dd>
<dt>EET (case 16)</dt><dd>VFR : jusqu'à la verticale de destination ; IFR : jusqu'à l'IAF</dd>
<dt>Écarts à signaler</dt><dd>TAS ± 5 % ; estimée modifiée de plus de 3 min</dd>
<dt>RPL</dt><dd>vols répétitifs : au moins 10 fois</dd>
</dl>
<h3>Panne radio (IFR)</h3>
<dl>
<dt>En VMC</dt><dd>rester VMC, atterrir sur l'aérodrome convenable le plus proche, prévenir l'ATC</dd>
<dt>En IMC, zone radar</dt><dd>7600, garder le plan de vol en cours <b>7 min</b>, puis vitesse et niveau du plan de vol déposé</dd>
<dt>En IMC, sans radar</dt><dd><b>20 min</b> après le point de compte rendu manqué</dd>
<dt>Ensuite</dt><dd>vers l'aide de destination, descente à l'EAT (sinon l'ETA), atterrir si possible dans les <b>30 min</b></dd>
</dl>
<h3>Transpondeur</h3>
<dl><dt>7700</dt><dd>urgence (détresse)</dd><dt>7600</dt><dd>panne radio</dd><dt>7500</dt><dd>intervention illicite</dd>
<dt>7000</dt><dd>VFR sans service radar</dd><dt>2000</dt><dd>entrée dans une zone radar sans code attribué</dd><dt>Toujours</dt><dd>avec le mode C</dd></dl>
<h3>Interception</h3>
<ul><li>Suivre les instructions de l'intercepteur, même si elles contredisent l'ATC (et demander des éclaircissements).</li>
<li>Appeler sur <b>121,5 MHz</b> (puis 243,0), transpondeur <b>7700</b> + C.</li>
<li>« Suivez-moi » : battements d'ailes, puis virage lent, en général à gauche. « Vous pouvez continuer » : dégagement brusque en montée d'au moins 90°.</li>
<li>Intervention illicite sans contact ATC : 121,5, 7500, et voler à 1000 ft d'un niveau IFR au-dessus du FL290, 500 ft en dessous.</li></ul>
<h3>Signaux lumineux de la tour</h3>
<dl>
<dt>Vert fixe</dt><dd>en vol : autorisé à atterrir ; au sol : autorisé à décoller</dd>
<dt>Rouge fixe</dt><dd>en vol : céder le passage, continuer à tourner ; au sol : stop</dd>
<dt>Vert clignotant</dt><dd>en vol : revenez atterrir, attendez l'autorisation ; au sol : roulage autorisé</dd>
<dt>Rouge clignotant</dt><dd>en vol : aérodrome dangereux, n'atterrissez pas ; au sol : dégagez l'aire d'atterrissage</dd>
<dt>Blanc clignotant</dt><dd>en vol : atterrissez ici après autorisation, puis aire de trafic ; au sol : retour au point de départ</dd>
<dt>Fusée rouge</dt><dd>n'atterrissez pas pour le moment, quelles que soient les instructions précédentes</dd>
<dt>Accusé de réception</dt><dd>en vol : battements d'ailes de jour, phares deux fois de nuit ; au sol : gouvernes</dd>
</dl>
<h3>Signaux au sol</h3>
<dl>
<dt>T blanc</dt><dd>sens de décollage et d'atterrissage (le long de la hampe)</dd>
<dt>Haltère blanc</dt><dd>circulation au sol sur les surfaces revêtues uniquement</dd>
<dt>Croix blanche double</dt><dd>vol à voile en cours</dd>
<dt>Panneau rouge, croix jaune</dt><dd>aérodrome inutilisable, atterrissage interdit</dd>
<dt>Panneau rouge, diagonale jaune</dt><dd>aire de manœuvre en mauvais état</dd>
<dt>Flèche rouge et jaune</dt><dd>circuit à droite</dd>
<dt>Fusées rouges et vertes toutes les 10 s</dt><dd>vous entrez dans une zone réglementée, interdite ou dangereuse</dd>
</dl>
<ul><li>Feux anticollision allumés en vol de jour comme de nuit, et au sol moteurs tournants.</li>
<li>Identifiant de zone P, R ou D : non réutilisé pendant au moins 12 mois.</li>
<li>Vol en IMC simulée : double commande et pilote de sécurité qualifié aux commandes.</li></ul>`,
bank:[
{q:"VMC en classe C sous le FL100 :",c:["5 km de visibilité, 1500 m horizontalement et 1000 ft verticalement des nuages","8 km, 1500 m et 1000 ft","5 km, hors nuages et en vue de la surface","1500 m, hors nuages"],why:"A à E sous FL100 : 5 km, 1500 m, 1000 ft. 8 km au-dessus du FL100."},
{q:"VMC en classe G sous 3000 ft AMSL :",c:["5 km, hors nuages et en vue de la surface","8 km, 1500 m et 1000 ft des nuages","1500 m, 1000 ft des nuages","3 km, hors nuages"],why:"Sous 3000 ft AMSL ou 1000 ft sol, en F et G : 5 km, hors nuages, en vue de la surface."},
{q:"Sans clairance ATC, un VFR ne peut décoller d'un aérodrome situé dans une CTR que si :",c:["Le plafond est d'au moins 1500 ft et la visibilité au sol d'au moins 5 km","Le plafond est d'au moins 1000 ft et la visibilité de 3 km","La visibilité est d'au moins 1500 m","Le plafond est d'au moins 3000 ft"],why:"Plafond 450 m (1500 ft), visibilité au sol 5 km."},
{q:"Visibilité au sol minimale pour un vol VFR spécial (OACI) :",c:["1500 m","800 m","3000 m","5 km"],why:"OACI : 1500 m. JAR-OPS demande 3000 m pour commencer un SVFR."},
{q:"Un vol VFR spécial n'est possible que :",c:["Dans une CTR, avec clairance ATC","Dans un espace de classe G","Hors espace contrôlé, de jour","Au-dessus du FL100"],why:"SVFR : vol VFR autorisé dans une CTR en conditions inférieures aux VMC."},
{q:"Sauf altitude minimale publiée, un vol IFR en région montagneuse doit passer au moins :",c:["2000 ft au-dessus de l'obstacle le plus haut dans un rayon de 8 km","1000 ft au-dessus de l'obstacle le plus haut dans un rayon de 8 km","2000 ft au-dessus de l'obstacle le plus haut dans un rayon de 5 km","1500 ft au-dessus du relief"],why:"2000 ft en relief, 1000 ft ailleurs, dans 8 km (5 NM) de la position estimée."},
{q:"Deux avions se rapprochent face à face :",c:["Chacun vire à droite","Celui qui a l'autre à sa droite cède le passage","Le plus haut monte, le plus bas descend","Le plus rapide cède le passage"],why:"Face à face : les deux virent à droite."},
{q:"Deux avions convergent à la même altitude. Qui cède le passage ?",c:["Celui qui a l'autre à sa droite","Celui qui a l'autre à sa gauche","Le plus rapide","Le plus lourd"],why:"Celui qui voit l'autre à sa droite cède, en passant derrière."},
{q:"Un avion motorisé et un planeur convergent :",c:["L'avion cède le passage","Le planeur cède le passage","Celui qui a l'autre à sa droite cède","Les deux virent à droite"],why:"Avion < dirigeable < planeur < ballon."},
{q:"Un aéronef en dépasse un autre. Il doit :",c:["Le dépasser par la droite","Le dépasser par la gauche","Le dépasser par-dessus","Le dépasser par-dessous"],why:"Le dépassé est prioritaire ; le dépassant modifie son cap vers la droite."},
{q:"Pour un vol contrôlé, le plan de vol doit être déposé au moins :",c:["60 min avant le départ","30 min avant le départ","10 min avant l'entrée en espace contrôlé","2 h avant le départ"],why:"60 min. En vol : reçu au moins 10 min avant l'entrée en espace contrôlé."},
{q:"Un vol contrôlé a un retard de plus de 30 min sur l'EOBT. Le plan de vol doit être :",c:["Modifié, ou annulé et redéposé","Maintenu tel quel","Annulé définitivement","Prolongé automatiquement d'une heure"],why:"30 min pour un vol contrôlé, 1 h pour un vol non contrôlé."},
{q:"Un vol commence en IFR et se termine en VFR. Case 8 du plan de vol :",c:["Y","Z","I","V"],why:"Y = IFR puis VFR. Z = VFR puis IFR."},
{q:"Dans un plan de vol IFR, l'EET (case 16) est le temps estimé :",c:["Du décollage jusqu'au repère d'approche initiale (IAF)","Du décollage jusqu'à l'atterrissage","Bloc à bloc","Du décollage jusqu'à la verticale de destination"],why:"IFR : jusqu'à l'IAF. VFR : jusqu'à la verticale de destination."},
{q:"Il faut prévenir l'ATC si la TAS moyenne en croisière varie de :",c:["± 5 %","± 3 %","± 10 kt","± 10 %"],why:"Et si une estimée change de plus de 3 min."},
{q:"Panne radio en IMC dans une zone sous contrôle radar. Le pilote garde le plan de vol en cours pendant :",c:["7 min, puis vitesse et niveau du plan de vol déposé","20 min","3 min","30 min"],why:"7 min en zone radar, 20 min hors radar."},
{q:"Après une panne radio en IFR, l'atterrissage doit se faire si possible dans les :",c:["30 min après l'ETA ou la dernière EAT acquittée, la plus tardive des deux","15 min après l'ETA","60 min après l'ETA","10 min après le début de l'approche"],why:"Descente à l'EAT (sinon l'ETA), atterrissage dans les 30 min."},
{q:"Panne radio en IFR alors que l'avion est en VMC :",c:["Rester en VMC, atterrir sur l'aérodrome convenable le plus proche et prévenir l'ATC","Continuer vers la destination au niveau assigné","Revenir à l'aérodrome de départ","Monter au niveau du plan de vol déposé"],why:"Procédure VMC, que le vol soit IFR ou VFR."},
{q:"Code transpondeur en cas d'intervention illicite :",c:["7500","7600","7700","7000"],why:"7500 illicite, 7600 radio, 7700 urgence."},
{q:"Un avion intercepté affiche au transpondeur :",c:["7700 avec le mode C","7500 avec le mode C","7600 avec le mode C","2000 avec le mode C"],why:"Sauf instruction contraire de l'ATC."},
{q:"Les instructions de l'intercepteur contredisent celles de l'ATC. Le pilote intercepté :",c:["Suit l'intercepteur et demande des éclaircissements","Suit l'ATC","Choisit l'instruction la plus sûre","Affiche 7500"],why:"On obéit à l'intercepteur."},
{q:"L'intercepteur dégage brusquement en montée d'au moins 90° sans couper la trajectoire. Cela signifie :",c:["Vous pouvez continuer","Suivez-moi","Atterrissez sur cet aérodrome","Vous êtes en détresse"],why:"Signal « you may proceed »."},
{q:"En vol, la tour vous adresse des éclats verts. Cela signifie :",c:["Revenez pour atterrir et attendez l'autorisation","Autorisé à atterrir","Céder le passage et continuer à tourner","Atterrissez ici puis rejoignez l'aire de trafic"],why:"Vert fixe : autorisé à atterrir. Vert clignotant : revenez et attendez."},
{q:"Au sol, la tour vous adresse des éclats rouges. Cela signifie :",c:["Dégagez l'aire d'atterrissage","Stop","Retournez au point de départ","Roulage autorisé"],why:"Rouge fixe au sol : stop. Rouge clignotant : dégagez l'aire d'atterrissage."},
{q:"En vol, une fusée rouge tirée depuis le sol signifie :",c:["N'atterrissez pas pour le moment, malgré les instructions précédentes","Aérodrome inutilisable","Vous entrez dans une zone interdite","Revenez atterrir"],why:"Rouge clignotant : aérodrome dangereux. Fusées rouges et vertes : zone réglementée."},
{q:"Dans l'aire à signaux, une double croix blanche horizontale indique :",c:["Vol à voile en cours","Piste inutilisable","Aérodrome fermé","Largage de banderoles"],why:"Croix blanches simples sur une piste : partie inutilisable."},
{q:"Dans l'aire à signaux, un haltère blanc indique :",c:["Circulation au sol limitée aux surfaces revêtues","Décollages et atterrissages sur piste, roulage libre","Circuit à droite","Hélicoptères uniquement"],why:"Avec bandes noires : décollage et atterrissage sur piste, roulage pas limité aux revêtements."},
{q:"Un vol VFR nécessite une clairance ATC au-dessus du :",c:["FL200","FL195","FL100","FL285"],why:"Et en vol transsonique ou supersonique. Interdit au-dessus du FL285 en RVSM."},
{q:"Route magnétique 095° en IFR sous le FL290. Niveau correct :",c:["FL110","FL100","FL115","FL120"],why:"Routes 000–179 : niveaux impairs ; FL115 serait un niveau VFR."},
{q:"Route magnétique 200° en VFR au-dessus de l'altitude de transition. Niveau correct :",c:["FL65","FL60","FL55","FL70"],why:"Routes 180–359 : pairs + 500 ft en VFR."},
{q:"Les feux anticollision, s'ils sont installés, doivent être allumés :",c:["En vol de jour comme de nuit, et au sol moteurs tournants","De nuit uniquement","Seulement en espace contrôlé","Seulement au roulage"],why:"Ils signalent aussi qu'un avion est habité et que les moteurs peuvent démarrer."},
{q:"Un IFR veut annuler son plan de vol IFR et continuer en VFR. Il annonce :",c:["« Cancelling my IFR flight »","« Cancelling my flight plan »","« Request VFR »","« Changing to VFR »"],why:"Le changement de règles se fait à l'initiative du pilote."},
{q:"Un identifiant de zone dangereuse supprimée ne peut être réutilisé avant :",c:["12 mois","6 mois","3 mois","5 ans"],why:"Pour permettre la réimpression des cartes."},
{q:"Pour signaler qu'il doit atterrir sans autre assistance (panne radio), un avion :",c:["Allume et éteint plusieurs fois ses phares d'atterrissage","Bat des ailes","Lance une fusée rouge","Affiche 7700"],why:"Situation sans urgence vitale."}
]});

/* ================= 7. Départs aux instruments ================= */
B.push({id:'010-07',title:'7 · Départs aux instruments',
memo:`
<h3>Référence</h3>
<dl>
<dt>PANS-OPS</dt><dd>Doc 8168 : vol. 1 procédures de vol (pilotes), vol. 2 construction des procédures</dd>
<dt>Opérations par faible visibilité</dt><dd>RVR &lt; 800 m</dd>
<dt>Hypothèse</dt><dd>tous moteurs en fonctionnement ; la panne après V1 relève de l'exploitant</dd>
</dl>
<h3>Pente et marges</h3>
<dl>
<dt>PDG</dt><dd><b>3,3 %</b> = 2,5 % (surface OIS) + 0,8 % de marge croissante</dd>
<dt>MOC au DER</dt><dd><b>0</b>, puis + 0,8 % de la distance parcourue</dd>
<dt>Zone de début de virage</dt><dd>MOC 90 m (295 ft)</dd>
<dt>Relief</dt><dd>marge accrue si vent moyen ≥ 37 km/h avec rabattants</dd>
</dl>
<h3>Types de départ</h3>
<dl>
<dt>Départ rectiligne</dt><dd>route initiale à moins de <b>15°</b> de l'axe de piste ; guidage acquis dans les 20 km (10,8 NM) après le DER</dd>
<dt>Départ avec virage</dt><dd>virage de plus de 15° ; vol rectiligne jusqu'à au moins <b>120 m (394 ft)</b> au-dessus du DER ; guidage dans les 10 km (5,4 NM) après le virage</dd>
<dt>Omnidirectionnel</dt><dd>sans guidage ; montée dans l'axe jusqu'à 394 ft, 295 ft de marge avant un virage de plus de 15°, pas de virage avant 600 m du début de piste</dd>
</dl>
<h3>À retenir</h3>
<ul><li>Le pilote corrige le vent sur les routes publiées ; en guidage radar, il suit le cap donné sans corriger.</li>
<li>Le relief autour de l'aérodrome est le premier facteur de conception d'une procédure.</li>
<li>La catégorie d'avion fixe la vitesse maximale à respecter sur le départ.</li>
<li>Un SID part du DER et se termine à l'entrée dans le réseau en route.</li>
<li><b>MSA</b> : 300 m (984 ft) de marge dans un rayon de <b>25 NM</b> autour de l'aide.</li>
<li>Virages RNAV : fly-by, fly-over, à une altitude, à rayon fixe (RNP).</li></ul>`,
bank:[
{q:"Un départ rectiligne a une route initiale alignée sur l'axe de piste à moins de :",c:["15°","10°","30°","5°"],why:"Au-delà de 15°, c'est un départ avec virage."},
{q:"La pente de calcul d'une procédure de départ (PDG) est normalement de :",c:["3,3 %","2,5 %","0,8 %","5 %"],why:"2,5 % de surface OIS + 0,8 % de marge."},
{q:"La marge de franchissement d'obstacles au DER (fin de piste au départ) vaut :",c:["0","90 m","0,8 %","35 ft"],why:"Elle part de 0 au DER et croît de 0,8 % de la distance."},
{q:"Sur un départ avec virage, on vole en ligne droite au moins jusqu'à :",c:["120 m (394 ft) au-dessus du DER","90 m (295 ft) au-dessus du DER","300 m (984 ft) au-dessus de l'aérodrome","1500 ft"],why:"Puis le virage commence à une altitude, un repère ou une aide."},
{q:"Dans la zone de début de virage d'un départ, la marge minimale d'obstacles est :",c:["90 m (295 ft)","120 m (394 ft)","300 m (984 ft)","50 m (164 ft)"],why:"90 m dans la zone de début de virage."},
{q:"Le guidage d'un départ rectiligne doit être acquis dans les :",c:["20 km (10,8 NM) après le DER","10 km (5,4 NM) après le DER","5 NM après le décollage","25 NM"],why:"10 km après la fin du virage pour un départ avec virage."},
{q:"La MSA garantit 300 m de marge dans un rayon de :",c:["25 NM","15 NM","30 NM","10 NM"],why:"25 NM autour de l'aide, de l'IAF ou de l'IF."},
{q:"DER signifie :",c:["Departure End of Runway","Distance to End of Route","Departure End of Route","Distance to End of Runway"],why:"Extrémité de piste au départ."},
{q:"En guidage radar sur un départ, le pilote :",c:["Suit les caps donnés sans corriger le vent","Corrige le vent pour garder la route publiée","Rejoint le SID dès que possible","Vole le cap de piste"],why:"Sur les routes publiées, il corrige le vent ; en guidage radar, non."},
{q:"Les procédures de départ PANS-OPS supposent :",c:["Tous les moteurs en fonctionnement","Un moteur en panne après V1","Une panne au décollage","Une pente de 2,5 %"],why:"Les procédures de panne moteur relèvent de l'exploitant."}
]});

/* ================= 8. Procédures d'approche ================= */
B.push({id:'010-08',title:"8 · Procédures d'approche",
memo:`
<h3>Catégories d'avions (Vat = 1,3 Vs0)</h3>
<dl>
<dt>A</dt><dd>Vat &lt; 91 kt ; circling 100 kt max</dd>
<dt>B</dt><dd>91–120 kt ; circling 135 kt</dd>
<dt>C</dt><dd>121–140 kt ; circling 180 kt</dd>
<dt>D</dt><dd>141–165 kt ; circling 205 kt</dd>
<dt>E</dt><dd>166–210 kt ; circling 240 kt</dd>
</dl>
<h3>Cinq segments</h3>
<dl>
<dt>Arrivée</dt><dd>de la route en route à l'IAF ; STAR si l'aide est à 25 NM ou plus</dd>
<dt>Initial</dt><dd>IAF → IF ; MOC <b>300 m</b> ; interception de l'IF jusqu'à 90° (précision) ou 120° (non-précision) ; segment DR : 45° max, 10 NM max</dd>
<dt>Intermédiaire</dt><dd>IF → FAF ; MOC de 300 m réduite à <b>150 m</b> ; on prépare vitesse et configuration</dd>
<dt>Final</dt><dd>alignement et descente ; FAF idéalement à <b>5 NM</b> (10 NM max) ; en ILS, il commence au <b>FAP</b></dd>
<dt>Approche interrompue</dt><dd>pente 2,5 %</dd>
</dl>
<h3>Précision ILS (OACI)</h3>
<dl>
<dt>CAT I</dt><dd>DH ≥ 200 ft ; RVR ≥ 550 m ou visibilité ≥ 800 m ; altimètre barométrique</dd>
<dt>CAT II</dt><dd>DH 100–200 ft ; RVR ≥ 350 m ; radioaltimètre et directeur de vol</dd>
<dt>CAT IIIA</dt><dd>DH &lt; 100 ft ou pas de DH ; RVR ≥ 200 m</dd>
<dt>CAT IIIB</dt><dd>DH &lt; 50 ft ou pas de DH ; RVR 50–200 m</dd>
<dt>CAT IIIC</dt><dd>ni DH ni RVR</dd>
<dt>Tenue</dt><dd>la marge d'obstacles suppose au plus <b>la moitié de la déviation</b> du CDI</dd>
<dt>Glide</dt><dd>2,5° à 3,5° ; 3° obligatoire en CAT II/III ; glide en panne = non-précision</dd>
<dt>Hauteur roues/antenne glide</dt><dd>A, B 6 m ; C, D 7 m</dd>
</dl>
<h3>OCA/H et minima</h3>
<ul><li>OCA/H est fixée par l'<b>autorité de l'État</b> : la MDA/H ne peut pas être plus basse.</li>
<li>Référence : seuil en précision ; altitude de l'aérodrome en non-précision (ou seuil s'il est plus de 2 m plus bas).</li>
<li>Minima système (OACI) : CAT I 200 ft, CAT II 100 ft.</li>
<li>Pente finale optimale 5,2 % (300 ft/NM, 3°) ; maximale 6,5 % (400 ft/NM, 3,8°).</li>
<li>Une approche non-précision est dite « directe » si la route finale converge à 30° au plus avec l'axe.</li>
<li>Sous la MSA uniquement si : aérodrome et relief en vue, guidage radar, ou procédure publiée.</li></ul>
<h3>Poursuite de l'approche</h3>
<ul><li>On ne passe pas le repère OM (précision), ni 1000 ft au-dessus de l'aérodrome (non-précision), si la visibilité ou la RVR annoncée est sous le minimum.</li>
<li>Une fois passé ce point, si elle baisse, on peut continuer jusqu'à la DA/H ou la MDA/H.</li></ul>
<h3>Inversions et hippodromes</h3>
<dl>
<dt>Virage conventionnel 45°/180°</dt><dd>branche à 45° de <b>1 min</b> (cat A, B) ou <b>1 min 15</b> (C, D, E)</dd>
<dt>Virage 80°/260°</dt><dd>80° puis 260° en sens inverse, 2 min en air calme</dd>
<dt>Virage de base</dt><dd>routes aller et retour <b>non</b> réciproques</dd>
<dt>Hippodrome</dt><dd>quand l'orientation de l'attente ne permet pas les deux autres</dd>
</dl>
<h3>Approche interrompue</h3>
<dl>
<dt>Initiale</dt><dd>du MAPt jusqu'à la montée établie, sans virage</dd>
<dt>Intermédiaire</dt><dd>MOC 30 m, pente 2,5 %, virages de 15° au plus ; jusqu'à obtenir 50 m de marge</dd>
<dt>Finale</dt><dd>à partir de 50 m (164 ft) de marge ; virages autorisés</dd>
</dl>
<ul><li>Remise de gaz avant le MAPt : rejoindre le MAPt puis suivre la procédure (on peut le survoler plus haut).</li>
<li>Établi sur un NDB : à 5° près de la route finale.</li></ul>`,
bank:[
{q:"Une procédure d'approche comporte :",c:["5 segments : arrivée, initial, intermédiaire, final, approche interrompue","4 segments : initial, intermédiaire, final, atterrissage","3 segments : initial, final, approche interrompue","6 segments"],why:"Chaque segment commence et finit à un repère désigné."},
{q:"La marge d'obstacles dans le segment initial est de :",c:["300 m (984 ft)","150 m (492 ft)","600 m","90 m"],why:"300 m, réduite à 150 m dans le segment intermédiaire."},
{q:"Dans le segment intermédiaire, la marge d'obstacles :",c:["Passe de 300 m à 150 m","Est de 300 m constants","Est de 150 m constants","Passe de 150 m à 90 m"],why:"De 300 m à l'IF à 150 m à la fin du segment."},
{q:"Distance optimale du FAF au seuil en approche non-précision :",c:["5 NM","10 NM","3 NM","15 NM"],why:"5 NM optimal, 10 NM maximum."},
{q:"En approche de précision ILS, le segment final commence au :",c:["FAP","FAF","IF","MAPt"],why:"FAP : point où l'altitude intermédiaire intercepte le glide."},
{q:"Angle maximal d'interception de l'IF depuis le segment initial en non-précision :",c:["120°","90°","45°","30°"],why:"90° en précision, 120° en non-précision, 45° pour un segment DR."},
{q:"Longueur maximale d'un segment DR pour intercepter l'axe :",c:["10 NM","5 NM","10 min","15 NM"],why:"Avec 45° d'interception au plus."},
{q:"Critères OACI de l'ILS CAT II :",c:["DH entre 100 et 200 ft, RVR d'au moins 350 m","DH d'au moins 200 ft, RVR d'au moins 550 m","DH sous 100 ft, RVR d'au moins 200 m","Pas de DH, RVR d'au moins 50 m"],why:"CAT I 200 ft/550 m, CAT II 100 ft/350 m, CAT IIIA < 100 ft/200 m."},
{q:"Visibilité au sol minimale pour une approche ILS CAT I (OACI) :",c:["800 m","550 m","350 m","1500 m"],why:"RVR 550 m ou visibilité 800 m."},
{q:"La marge d'obstacles d'un ILS est garantie si le pilote reste à :",c:["Au plus la moitié de la déviation sur le localizer et le glide","Au plus une déviation complète","Au plus un quart de déviation","Au plus 1,5 point"],why:"Demi-échelle du CDI."},
{q:"Qui détermine l'OCA/H d'une procédure ?",c:["L'autorité de l'État","L'exploitant","Le commandant de bord","Le contrôle d'approche"],why:"L'exploitant en déduit ensuite ses minima (DA/H, MDA/H)."},
{q:"En approche non-précision directe, la MDA/H ne peut pas être inférieure à :",c:["L'OCA/H","200 ft","350 ft","400 ft"],why:"L'OCA/H est la limite basse de la MDA/H."},
{q:"Pente de descente maximale autorisée en finale (hors procédure spéciale) :",c:["6,5 % (environ 3,8°)","5,2 % (3°)","4,5°","10 %"],why:"Optimum 5,2 %, maximum 6,5 %."},
{q:"Pente de montée normale en approche interrompue :",c:["2,5 %","3,3 %","5 %","0,8 %"],why:"2,5 %."},
{q:"La phase intermédiaire d'une approche interrompue se termine quand on obtient et peut maintenir :",c:["50 m de marge d'obstacles","30 m de marge","90 m de marge","120 m de marge"],why:"MOC de 30 m pendant la phase, fin à 50 m (164 ft)."},
{q:"La phase initiale de l'approche interrompue se termine :",c:["Quand la montée est établie","Au MAPt","Quand 50 m de marge sont obtenus","À l'altitude d'approche interrompue"],why:"Elle commence au MAPt, sans virage."},
{q:"Sur un virage conventionnel 45°/180°, un avion de catégorie C vole la branche à 45° pendant :",c:["1 min 15 s","1 min","1 min 30 s","2 min"],why:"1 min pour A et B, 1 min 15 pour C, D, E."},
{q:"Une inversion où les routes aller et retour ne sont pas réciproques s'appelle :",c:["Un virage de base (base turn)","Un virage conventionnel (procedure turn)","Un hippodrome","Un 80°/260°"],why:"Procedure turn : routes réciproques."},
{q:"Vat d'un avion de catégorie B :",c:["91 à 120 kt","Moins de 91 kt","121 à 140 kt","141 à 165 kt"],why:"A < 91, B 91–120, C 121–140, D 141–165, E 166–210."},
{q:"Une approche non-précision est considérée comme directe si la route finale converge avec l'axe à au plus :",c:["30°","15°","45°","10°"],why:"Sinon c'est une approche indirecte (circling)."},
{q:"On peut descendre sous la MSA lorsque :",c:["L'aérodrome et le relief sont en vue et le resteront, ou en guidage radar, ou sur une procédure publiée","Le relief seul est en vue","L'ATC l'autorise sans guidage radar","On est à moins de 10 NM"],why:"Les trois cas du manuel."},
{q:"Une remise de gaz est décidée avant le MAPt. Le pilote :",c:["Rejoint le MAPt puis suit la procédure d'approche interrompue","Vire immédiatement vers le cap d'approche interrompue","Monte à la MSA sur place","Rejoint l'IAF"],why:"Pour rester dans l'espace protégé ; on peut survoler le MAPt plus haut."},
{q:"Pour un avion de catégorie C ou D, la distance verticale maximale entre les roues et l'antenne glide est de :",c:["7 m","6 m","3 m","8 m"],why:"A et B : 6 m ; C et D : 7 m ; DL : 8 m."},
{q:"Si le glide d'un ILS tombe en panne, l'approche devient :",c:["Une approche de non-précision","Une approche CAT I dégradée","Une approche à vue","Interdite"],why:"Il ne reste que le guidage latéral."}
]});

/* ================= 9. Approche indirecte ================= */
B.push({id:'010-09',title:'9 · Approche indirecte (circling)',
memo:`
<h3>Principe</h3>
<ul><li>Phase <b>à vue</b> après une approche aux instruments, pour atterrir sur une piste mal placée pour une approche directe.</li>
<li>Toujours considérée comme <b>non-précision</b>, quel que soit le type d'approche.</li>
<li>On garde la piste en vue. Si on la perd : virage en montée vers la piste d'atterrissage, puis approche interrompue de la piste aux instruments.</li></ul>
<h3>Aire de manœuvre à vue</h3>
<ul><li>Arcs centrés sur chaque seuil, reliés par des tangentes ; le rayon dépend de la catégorie et de la vitesse.</li>
<li>Hypothèses : vent de 25 kt, inclinaison de 20° ou taux 1 (le plus faible).</li>
<li>Un secteur avec un obstacle gênant peut être exclu : le circling y est interdit.</li>
<li>L'OCA/H est calculée par catégorie et peut différer.</li></ul>
<h3>Valeurs OACI</h3>
<dl>
<dt>Cat A</dt><dd>MOC 295 ft ; OCH min 394 ft ; visibilité 1,9 km</dd>
<dt>Cat B</dt><dd>MOC 295 ft ; OCH min 492 ft ; visibilité 2,8 km</dd>
<dt>Cat C</dt><dd>MOC 394 ft ; OCH min 591 ft ; visibilité 3,7 km</dd>
<dt>Cat D</dt><dd>MOC 394 ft ; OCH min 689 ft ; visibilité 4,6 km</dd>
<dt>Cat E</dt><dd>MOC 492 ft ; OCH min 787 ft ; visibilité 6,5 km</dd>
<dt>Vitesses max</dt><dd>A 100, B 135, C 180, D 205, E 240 kt</dd>
</dl>`,
bank:[
{q:"Vitesse maximale en manœuvre à vue (circling) pour un avion de catégorie B :",c:["135 kt","120 kt","150 kt","100 kt"],why:"A 100, B 135, C 180, D 205, E 240 kt."},
{q:"Une approche indirecte (circling) est :",c:["Une manœuvre à vue en gardant la piste en vue","Une manœuvre sous guidage radar","Une manœuvre en vue du sol uniquement","Une manœuvre effectuée en IMC"],why:"Visual manoeuvring : la piste reste en vue."},
{q:"Perte des références visuelles en vent arrière lors d'un circling :",c:["Virage en montée vers la piste d'atterrissage, puis approche interrompue publiée","Virage de 90° vers la piste en attendant de la revoir","Continuer à l'altitude de circling","Rejoindre le FAF"],why:"Puis on suit l'approche interrompue de la piste aux instruments."},
{q:"Visibilité minimale OACI pour un circling en catégorie B :",c:["2,8 km","1,9 km","3,7 km","1500 m"],why:"A 1,9 ; B 2,8 ; C 3,7 ; D 4,6 ; E 6,5 km."},
{q:"L'OCA/H de circling est déterminée :",c:["Pour chaque catégorie, et peut différer selon la catégorie","Une seule fois pour toutes les catégories","Seulement pour les catégories A et B","Par l'exploitant"],why:"L'aire dépend de la vitesse, donc de la catégorie."},
{q:"Un secteur contenant un obstacle important est exclu de l'aire de circling. La procédure publiée :",c:["Interdit le circling dans ce secteur","Interdit tout circling vers cette piste","Autorise le circling seulement en VMC","Recommande d'éviter ce secteur"],why:"Le secteur est interdit."},
{q:"Quel que soit le type d'approche utilisé avant, un circling est classé :",c:["Non-précision","Précision","CAT I","Approche à vue"],why:"La descente se fait vers une MDA/H."}
]});

/* ================= 10. Attentes ================= */
B.push({id:'010-10',title:'10 · Procédures d\'attente',
memo:`${FIG_HOLD}<p class="tip">Attente standard à droite, axe d'arrivée vers le repère. Les secteurs dépendent du cap d'arrivée sur le repère ; ±5° de tolérance aux limites.</p>
<h3>Circuit standard</h3>
<dl>
<dt>Sens</dt><dd>virages à <b>droite</b> (gauche si publié)</dd>
<dt>Virages</dt><dd>taux 1 ou 25° d'inclinaison, le plus faible des deux</dd>
<dt>Branche d'éloignement</dt><dd><b>1 min</b> jusqu'à 14 000 ft ; <b>1 min 30</b> au-dessus</dd>
<dt>Chrono</dt><dd>départ à la verticale ou au travers du repère, le plus tardif ; sinon en fin de virage</dd>
<dt>Vent</dt><dd>corriger cap et temps pour tenir les routes</dd>
<dt>Niveau</dt><dd>stabilisé au niveau d'attente au moins <b>5 NM</b> avant le repère</dd>
</dl>
<h3>Vitesses maximales</h3>
<dl>
<dt>Jusqu'à 14 000 ft</dt><dd>230 kt (170 kt cat A/B) ; 280 kt en turbulence</dd>
<dt>14 000 à 20 000 ft</dt><dd>240 kt</dd>
<dt>20 000 à 34 000 ft</dt><dd>265 kt</dd>
<dt>Au-dessus de 34 000 ft</dt><dd>Mach 0,83</dd>
</dl>
<h3>Entrées (secteurs ± 5°)</h3>
<dl>
<dt>Secteur 1 : parallèle</dt><dd>à la verticale, virage pour suivre la route d'éloignement parallèle, côté non-attente ; puis virage à gauche vers le repère</dd>
<dt>Secteur 2 : décalée</dt><dd>route à <b>30°</b> de l'inverse de la route d'approche, côté attente ; puis virage à droite pour rejoindre</dd>
<dt>Secteur 3 : directe</dt><dd>virage à droite et on suit le circuit</dd>
<dt>Durée branche d'entrée</dt><dd>1 min ou 1 min 30 selon l'altitude</dd>
</dl>
<h3>Marges et ATC</h3>
<ul><li>MOC de 300 m dans l'aire d'attente (600 m en montagne), plus une zone tampon de 5 NM où elle décroît jusqu'à 0.</li>
<li>« Shuttle » : monter ou descendre dans l'attente.</li>
<li>Séparation verticale entre avions empilés : 1000 ft.</li>
<li>Pour un départ à heure fixe, ajuster les branches pour quitter le repère à l'heure.</li></ul>`,
bank:[
{fig:FIG_HOLD,q:"Attente standard à droite, axe d'arrivée 360°. Tu arrives sur le repère au cap 220°. Quelle entrée ?",c:["Parallèle","Décalée (teardrop)","Directe","Indifférente"],why:"Caps d'arrivée de 180° à 290° : parallèle (secteur 1, 110°)."},
{fig:FIG_HOLD,q:"Attente standard à droite, axe d'arrivée 360°. Tu arrives sur le repère au cap 150°. Quelle entrée ?",c:["Décalée (teardrop)","Parallèle","Directe","Indifférente"],why:"Caps d'arrivée de 110° à 180° : décalée (secteur 2, 70°)."},
{fig:FIG_HOLD,q:"Attente standard à droite, axe d'arrivée 360°. Tu arrives sur le repère au cap 040°. Quelle entrée ?",c:["Directe","Parallèle","Décalée (teardrop)","Indifférente"],why:"Caps d'arrivée de 290° à 110° (par le nord) : directe (secteur 3, 180°)."},
{q:"Sauf indication contraire, les virages d'un circuit d'attente se font :",c:["À droite","À gauche","Dans le sens du vent","Au choix du pilote"],why:"Circuit standard à droite."},
{q:"Dans une attente, l'inclinaison est de :",c:["Taux 1 ou 25°, la plus faible des deux","Taux 1 ou 20°, la plus faible","25° constants","30° maximum"],why:"Taux 1 ou 25°."},
{q:"À FL150, la branche d'éloignement d'une attente dure :",c:["1 min 30","1 min","2 min","45 s"],why:"1 min jusqu'à 14 000 ft, 1 min 30 au-dessus."},
{q:"Le chronométrage de la branche d'éloignement commence :",c:["À la verticale ou au travers du repère, le plus tardif des deux","À la verticale du repère","Au début du virage d'éloignement","En fin de branche d'approche"],why:"Si le travers est indéterminable : en fin de virage."},
{q:"Autorisé à attendre à 6000 ft, le pilote doit être stabilisé à ce niveau au moins :",c:["5 NM avant le repère","10 NM avant le repère","5 min avant le repère","À la verticale du repère"],why:"5 NM avant le repère d'attente."},
{q:"Vitesse maximale en attente jusqu'à 14 000 ft (conditions normales, cat C et plus) :",c:["230 kt","240 kt","265 kt","280 kt"],why:"280 kt réservés à la turbulence, après accord ATC."},
{q:"Une montée ou une descente dans un circuit d'attente s'appelle :",c:["Un shuttle","Un virage conventionnel","Un hippodrome","Un virage de base"],why:"Shuttle."},
{q:"L'entrée décalée (secteur 2) se fait sur une route à :",c:["30° de l'inverse de la route d'approche, côté attente","45° de la route d'approche","Parallèle à la route d'approche, côté non-attente","90° de la route d'approche"],why:"Offset : 30°."},
{q:"Durée maximale de la branche décalée à 30° d'une entrée en attente :",c:["1 min 30","1 min","2 min","3 min"],why:"1 min jusqu'à 14 000 ft, 1 min 30 au-dessus."},
{q:"Autour de l'aire d'attente, la zone tampon où la marge décroît mesure :",c:["5 NM","2 NM","10 NM","25 NM"],why:"MOC de 300 m (600 m en montagne) dans l'aire, puis 5 NM de zone tampon."}
]});

/* ================= 11. Calage altimétrique ================= */
B.push({id:'010-11',title:'11 · Calage altimétrique',
memo:`
<h3>Calages</h3>
<dl>
<dt>QNH</dt><dd>au sol, l'altimètre lit l'altitude de l'aérodrome</dd>
<dt>QFE</dt><dd>au sol, il lit 0 ; utilisable si on reste dans le circuit</dd>
<dt>SPS</dt><dd>calage standard 1013 hPa → niveaux de vol</dd>
<dt>QNE</dt><dd>ce que lit l'altimètre au sol <b>avec 1013 affiché</b> (pas 1013 lui-même)</dd>
</dl>
<h3>Transition</h3>
<dl>
<dt>Altitude de transition</dt><dd>fixée par l'<b>État</b> pour chaque aérodrome ; aussi basse que possible, normalement <b>≥ 3000 ft</b> ; publiée dans l'AIP</dd>
<dt>Niveau de transition</dt><dd>premier niveau de vol disponible au-dessus de l'altitude de transition ; varie avec le QNH ; fixé par le contrôle d'approche ou la tour</dd>
<dt>Couche de transition</dt><dd>entre les deux</dd>
<dt>En montée</dt><dd>on affiche 1013 à l'<b>altitude</b> de transition</dd>
<dt>En descente</dt><dd>on affiche le QNH au <b>niveau</b> de transition</dd>
<dt>Annonce dans la couche</dt><dd>en montée : niveau de vol ; en descente : altitude</dd>
</dl>
<h3>Règles</h3>
<ul><li>À ou sous l'altitude de transition : position verticale en <b>altitude</b>. Au-dessus du niveau de transition : en niveau de vol.</li>
<li>QNH donné dans la clairance de roulage ; niveau de transition donné avant de l'atteindre en descente ou dans la clairance d'approche.</li>
<li>Après une clairance d'approche, on peut passer en altitude au-dessus du niveau de transition pour une descente continue.</li>
<li>Niveau de vol utilisable le plus bas : celui qui correspond à l'altitude minimale de vol ou juste au-dessus.</li>
<li>Tolérance altimètre au sol : ± 60 ft (essai jusqu'à 30 000 ft), ± 80 ft (jusqu'à 50 000 ft).</li>
<li>Sur les cartes : <b>2000 (1485)</b> = altitude, et hauteur entre parenthèses.</li>
<li>1 hPa ≈ 27 ft en atmosphère standard (manuel).</li></ul>`,
bank:[
{q:"L'altitude de transition est normalement d'au moins :",c:["3000 ft","1000 ft","1500 ft","5000 ft"],why:"Aussi basse que possible, normalement pas moins de 3000 ft."},
{q:"Qui fixe l'altitude de transition d'un aérodrome ?",c:["L'autorité de l'État","Le contrôle d'approche","L'exploitant","La tour de contrôle"],why:"Le niveau de transition, lui, est déterminé par l'approche ou la tour."},
{q:"Le niveau de transition est :",c:["Le premier niveau de vol disponible au-dessus de l'altitude de transition","Le niveau le plus haut sous l'altitude de transition","Le sommet de la CTR","Toujours le FL50"],why:"Il varie avec le QNH."},
{q:"En montée, un IFR passe du QNH à 1013 :",c:["En franchissant l'altitude de transition","En franchissant le niveau de transition","Dans la couche de transition","Quand l'ATC le demande"],why:"Montée : altitude de transition. Descente : niveau de transition."},
{q:"En descente, le QNH de l'aérodrome est affiché :",c:["En franchissant le niveau de transition","En franchissant l'altitude de transition","À 3000 ft AMSL","À 1000 ft sol"],why:"Sauf clairance d'approche qui permet de passer en altitude plus tôt."},
{q:"À ou sous l'altitude de transition, la position verticale est exprimée en :",c:["Altitude","Niveau de vol","Hauteur","Au choix du pilote"],why:"Au-dessus : niveau de vol."},
{q:"En montée dans la couche de transition, la position verticale est annoncée en :",c:["Niveau de vol","Altitude","Hauteur","Altitude puis niveau"],why:"Montée : 1013 déjà affiché, donc niveau de vol. Descente : QNH affiché, donc altitude."},
{q:"Le QNE est :",c:["L'indication de l'altimètre au sol quand 1013 hPa est affiché","La pression standard 1013 hPa","Le QNH corrigé de la température","Le QFE ramené au niveau de la mer"],why:"Utilisé quand le QNH sort de la plage du calage."},
{q:"Tolérance d'un altimètre testé sur une plage de 0 à 30 000 ft :",c:["± 60 ft","± 80 ft","± 30 ft","± 100 ft"],why:"± 80 ft pour une plage de 0 à 50 000 ft."},
{q:"Le niveau de transition est communiqué à l'équipage :",c:["Avant de l'atteindre en descente, dans la clairance d'approche, ou sur demande","Uniquement dans l'ATIS","Uniquement au roulage","Uniquement sur demande"],why:"Trois cas prévus."},
{q:"Sur une carte, « 2000 (1485) » signifie :",c:["2000 ft d'altitude, soit 1485 ft de hauteur","2000 ft de hauteur, 1485 ft d'altitude","Un niveau de vol 20 et une hauteur de 1485 ft","2000 m et 1485 ft"],why:"Altitude en gras, hauteur entre parenthèses."}
]});

/* ================= 12. Pistes parallèles ================= */
B.push({id:'010-12',title:'12 · Pistes parallèles',
memo:`
<h3>Les 4 modes</h3>
<dl>
<dt>Mode 1</dt><dd>approches parallèles <b>indépendantes</b> : pas de séparation radar entre les deux axes</dd>
<dt>Mode 2</dt><dd>approches parallèles <b>dépendantes</b> : séparation radar appliquée entre les axes</dd>
<dt>Mode 3</dt><dd>départs parallèles indépendants : routes divergeant d'au moins <b>15°</b> dès le décollage ; identification radar à 1 NM du DER</dd>
<dt>Mode 4</dt><dd>exploitation séparée : une piste pour les arrivées, une pour les départs</dd>
<dt>Semi-mixte</dt><dd>combinaison des modes</dd>
</dl>
<h3>Distances entre axes</h3>
<dl>
<dt>Mode 1</dt><dd><b>1035 m</b></dd>
<dt>Mode 2</dt><dd><b>915 m</b></dd>
<dt>Modes 3 et 4</dt><dd><b>760 m</b> (en dessous : traiter comme une seule piste pour la turbulence de sillage)</dd>
<dt>Seuils décalés</dt><dd>30 m de moins (ou de plus) par 150 m de décalage</dd>
</dl>
<h3>Conditions</h3>
<ul><li>Radar obligatoire quelle que soit la météo, contrôleurs et fréquences dédiés ; sans radar, retour à une seule piste.</li>
<li>Approches directes uniquement, pas d'inversion.</li>
<li>Interception du localizer à <b>30°</b> au plus, avec 1 NM en palier avant l'interception, et 2 NM sur le localizer avant le glide.</li>
<li>Séparation verticale de <b>1000 ft</b> (côté haut / côté bas) ou radar de 5 NM jusqu'à l'établissement sur le localizer.</li>
<li>Approches interrompues divergeant d'au moins <b>30°</b>.</li>
<li>NOZ : zone d'évolution normale autour de chaque axe. NTZ : couloir central d'au moins <b>610 m</b> ; si un avion y entre, le contrôleur dégage immédiatement celui d'à côté.</li></ul>`,
bank:[
{q:"Distance minimale entre axes de pistes pour des approches parallèles indépendantes (mode 1) :",c:["1035 m","915 m","760 m","610 m"],why:"Mode 1 : 1035 m ; mode 2 : 915 m ; modes 3 et 4 : 760 m."},
{q:"Distance minimale entre axes pour des approches parallèles dépendantes (mode 2) :",c:["915 m","1035 m","760 m","1310 m"],why:"915 m."},
{q:"Dans le mode 4 (exploitation séparée) :",c:["Une piste sert aux arrivées, l'autre aux départs","Les deux pistes servent aux arrivées indépendantes","Les deux pistes servent aux départs","Les pistes sont exploitées comme une seule"],why:"C'est le mode de Londres-Heathrow."},
{q:"En approches parallèles, les trajectoires d'approche interrompue doivent diverger d'au moins :",c:["30°","15°","45°","20°"],why:"Les routes de départ divergent de 15° (mode 3)."},
{q:"Angle maximal d'interception du localizer en approches parallèles :",c:["30°","45°","20°","15°"],why:"Avec au moins 1 NM en palier avant l'interception."},
{q:"Largeur minimale de la zone interdite (NTZ) entre deux axes d'approche en mode 1 :",c:["610 m","510 m","710 m","1035 m"],why:"610 m, visible sur l'écran radar."},
{q:"En mode 1, la séparation verticale à assurer jusqu'à l'établissement sur le localizer est de :",c:["300 m (1000 ft)","150 m (500 ft)","200 m","600 m (2000 ft)"],why:"Un côté haut et un côté bas séparés de 1000 ft."},
{q:"Sans radar, les approches parallèles :",c:["Sont suspendues : on revient à une seule piste","Continuent si la météo est VMC","Continuent en mode 2","Continuent avec 2000 ft de séparation"],why:"Le radar est obligatoire dans tous les modes."},
{q:"En départs parallèles indépendants (mode 3), les routes divergent dès le décollage d'au moins :",c:["15°","30°","45°","10°"],why:"Identification radar au plus tard à 1 NM du DER."}
]});

/* ================= 13. SSR et ACAS ================= */
B.push({id:'010-13',title:'13 · Transpondeur et ACAS',
memo:`
<h3>Transpondeur (SSR)</h3>
<ul><li>Utilisé <b>en permanence</b> en vol s'il est installé et en état, avec ou sans service ATC.</li>
<li>Codes à 4 chiffres de 0 à 7 (4096 codes) : 8 ou 9 n'existent pas.</li>
<li>Collationner le <b>mode et le code</b> : « Squawking Alpha 2161 ».</li>
<li>« Ident » uniquement à la demande du contrôleur.</li>
<li>Pour changer de code : passer d'abord en STBY.</li>
<li>Si l'avion est déjà identifié et qu'une urgence survient, garder le code attribué.</li></ul>
<h3>Codes réservés</h3>
<dl><dt>7700</dt><dd>urgence</dd><dt>7600</dt><dd>panne radio</dd><dt>7500</dt><dd>intervention illicite</dd>
<dt>7000</dt><dd>visibilité, sans service radar</dd><dt>2000</dt><dd>sans instruction ATC (ex. entrée depuis l'océanique)</dd><dt>0000</dt><dd>transpondeur défaillant</dd></dl>
<h3>Mode C</h3>
<ul><li>Altitude codée par rapport à 1013 hPa ; toujours sélectionné.</li>
<li>Valide si à ± <b>300 ft</b> du niveau annoncé (beaucoup d'États : ± 200 ft).</li>
<li>Niveau quitté : plus de 300 ft d'écart ; niveau atteint : à moins de 300 ft.</li></ul>
<h3>Panne avant le départ</h3>
<ul><li>Prévenir l'ATS, si possible avant le dépôt du plan de vol, et inscrire « N » en case 10.</li>
<li>Demander une dérogation si l'emport est obligatoire ; l'ATS peut imposer d'aller réparer sur l'aérodrome convenable le plus proche.</li></ul>
<h3>ACAS (TCAS)</h3>
<ul><li>TA (traffic advisory) : on ne manœuvre <b>pas</b> sur un TA seul.</li>
<li>RA (resolution advisory) : on suit <b>immédiatement</b>, même contre une instruction ATC, sauf danger.</li>
<li>Priorité aux alarmes de décrochage, de cisaillement de vent et au GPWS.</li>
<li>Prévenir l'ATC dès que possible du RA et de l'écart, puis du retour à la clairance.</li>
<li>Un RA ne peut être ignoré que si le conflit est identifié visuellement et jugé sans risque (ATC prévenu).</li>
<li>Obligatoire en espace RVSM.</li></ul>`,
bank:[
{q:"Pour accuser réception d'une instruction transpondeur, le pilote collationne :",c:["Le mode et le code","Le code seulement","« Roger »","« Wilco »"],why:"« Squawking Alpha 2161 »."},
{q:"Un transpondeur en état de marche doit être utilisé :",c:["En permanence en vol, dans ou hors zone radar","Seulement en espace contrôlé","Seulement sur instruction ATC","Seulement en zone radar"],why:"Sauf instruction contraire de l'ATC."},
{q:"Lequel de ces codes est impossible ?",c:["A5678","A5555","A2345","A7777"],why:"Chiffres de 0 à 7 : le 8 n'existe pas."},
{q:"Un avion déjà identifié par son code radar a une urgence. Le pilote :",c:["Garde le code attribué","Affiche immédiatement 7700","Affiche 7600","Affiche 7500"],why:"Le contrôleur le connaît déjà ; 7700 sert surtout sans code attribué."},
{q:"Une information de mode C est considérée comme exacte si elle est à moins de :",c:["300 ft du niveau annoncé","100 ft","200 ft","500 ft"],why:"OACI : ± 300 ft. Beaucoup d'États appliquent ± 200 ft."},
{q:"Le transpondeur tombe en panne avant le départ et ne peut être réparé. Le pilote :",c:["Prévient l'ATS et inscrit N en case 10 du plan de vol","Ne peut pas partir","Part en VFR uniquement","Affiche 0000 et part normalement"],why:"L'ATS fera son possible pour que le vol continue."},
{q:"Sur un avis de trafic (TA) de l'ACAS, le pilote :",c:["Cherche le trafic mais ne manœuvre pas","Monte immédiatement","Suit les instructions de l'ACAS","Prévient l'ATC et descend"],why:"Le TA prépare à un éventuel RA."},
{q:"Un RA de l'ACAS contredit une instruction de l'ATC. Le pilote :",c:["Suit le RA et prévient l'ATC dès que possible","Suit l'instruction ATC","Demande confirmation à l'ATC avant d'agir","Ignore le RA s'il est en espace contrôlé"],why:"Le RA est prioritaire, sauf alarme décrochage, cisaillement ou GPWS."},
{q:"Quelle alarme est prioritaire sur un RA de l'ACAS ?",c:["L'alarme GPWS","L'alarme de trafic TA","Une instruction ATC","Aucune"],why:"Décrochage, cisaillement de vent et GPWS passent avant l'ACAS."},
{q:"Le pilote peut ignorer un RA :",c:["S'il voit le trafic en cause et juge qu'aucun écart n'est nécessaire","Si l'ATC l'y autorise","S'il est en espace de classe A","Jamais"],why:"Il doit quand même prévenir l'ATC."}
]});

/* ================= 14. Espaces aériens ================= */
B.push({id:'010-14',title:'14 · Espaces aériens',
memo:`
<h3>Découpage</h3>
<dl>
<dt>FIR</dt><dd>unité de base : service d'information de vol (FIS) et d'alerte</dd>
<dt>UIR</dt><dd>partie haute ; en Europe à partir du FL195 (FL180 aux États-Unis) ; limite inférieure = niveau VFR ; règles pas forcément identiques à celles du dessous</dd>
<dt>FIR « ouverte »</dt><dd>hors CTA et CTR : FIS et alerte seulement</dd>
<dt>Océanique (OCA)</dt><dd>au-dessus du FL55 sur les océans</dd>
<dt>Zones P, R, D</dt><dd>indicatif pays + lettre + numéro 001–999 (ex. EG D001)</dd>
</dl>
<h3>Espaces contrôlés</h3>
<dl>
<dt>Fonction</dt><dd>contrôler les vols <b>IFR</b></dd>
<dt>CTR</dt><dd>depuis la surface ; au moins <b>5 NM</b> du centre de l'aérodrome côté approches ; jusqu'à la base de la CTA si elle est dessous</dd>
<dt>CTA</dt><dd>base à au moins <b>200 m (700 ft)</b> sol ; limite supérieure en niveau VFR</dd>
<dt>Limite haute</dt><dd>en général FL660</dd>
<dt>Classe E</dt><dd>ne peut pas servir de CTR</dd>
</dl>
<h3>Classes A à G</h3>
<dl>
<dt>A</dt><dd>IFR seulement ; tous séparés</dd>
<dt>B</dt><dd>IFR et VFR ; <b>tous séparés de tous</b></dd>
<dt>C</dt><dd>IFR séparé de tous ; VFR séparé des IFR, info trafic sur les VFR</dd>
<dt>D</dt><dd>IFR séparé des IFR, info sur les VFR ; VFR : info sur tous</dd>
<dt>E</dt><dd>IFR séparé des IFR ; VFR sans clairance ni radio obligatoires</dd>
<dt>F</dt><dd>service consultatif aux IFR participants ; FIS aux VFR</dd>
<dt>G</dt><dd>FIS uniquement</dd>
<dt>250 kt IAS sous FL100</dt><dd>VFR en C ; tous les vols en D, E, F, G ; pas de limite en A et B</dd>
<dt>Sans radio</dt><dd>VFR possible en E, F, G</dd>
<dt>FIS (risques de collision)</dt><dd>C à G</dd>
<dt>SVFR</dt><dd>dans toute classe pouvant comporter une CTR</dd>
</dl>
<h3>RNP et routes</h3>
<ul><li>RNP X : position à moins de X NM pendant <b>95 %</b> du temps ; fixée par l'<b>État</b> sur la base d'accords régionaux (RAN).</li>
<li>Exemple NAT : RNP 20 → routes espacées de 60 NM.</li>
<li>Préfixes : U route supérieure, S supersonique, K hélicoptère basse altitude.</li>
<li>Suffixes : F consultatif, G FIS, Y RNP 1 ≥ FL200 (rayon 22,5 NM), Z RNP 1 ≤ FL190 (rayon 15 NM).</li></ul>`,
bank:[
{q:"Dans quelle classe tous les vols sont-ils séparés entre eux, VFR compris ?",c:["B","A","C","D"],why:"En A, VFR interdit. En B, IFR et VFR tous séparés."},
{q:"En classe C, sont séparés :",c:["Les IFR de tous les vols, et les VFR des IFR","Tous les vols entre eux","Les IFR entre eux seulement","Les IFR des IFR et des VFR, les VFR des VFR"],why:"Les VFR reçoivent une information de trafic sur les autres VFR."},
{q:"Classe où les IFR sont séparés des IFR et informés des VFR, et où les VFR sont informés de tous les vols :",c:["D","C","E","B"],why:"Classe D."},
{q:"Limitation de vitesse sous le FL100 en classe B :",c:["Aucune","250 kt IAS pour tous","250 kt IAS pour les VFR","200 kt IAS"],why:"Pas de limite en A et B. En C, 250 kt pour les VFR ; de D à G, pour tous."},
{q:"Limitation de vitesse sous le FL100 en classe E :",c:["250 kt IAS pour les IFR et les VFR","250 kt IAS pour les VFR seulement","250 kt TAS","Aucune"],why:"Classes D à G : tous les vols."},
{q:"Un vol VFR sans radio est possible dans les classes :",c:["E, F et G","D, E, F et G","F et G uniquement","G uniquement"],why:"Radio obligatoire de A à D."},
{q:"En classe E, un vol VFR :",c:["N'a besoin ni de clairance ni de radio","A besoin d'une clairance et de la radio","A besoin d'une clairance seulement","A besoin de la radio seulement"],why:"Les IFR y sont contrôlés, pas les VFR."},
{q:"Une CTR s'étend, côté approches, à au moins :",c:["5 NM du centre de l'aérodrome","10 NM","15 NM","20 NM"],why:"5 NM du point de référence de l'aérodrome."},
{q:"La base d'une CTA est au moins à :",c:["200 m (700 ft) au-dessus du sol ou de l'eau","150 m","300 m","500 ft"],why:"700 ft sol."},
{q:"La limite inférieure d'une UIR est :",c:["Un niveau de vol VFR","Un niveau de vol IFR","Le FL245","Non spécifiée"],why:"En Europe, le FL195."},
{q:"Fonction principale des CTR et des CTA :",c:["Contrôler les vols IFR","Contrôler tous les vols près des aérodromes","Fournir le FIS","Séparer les VFR"],why:"Les VFR y reçoivent un service selon la classe."},
{q:"Classe où les IFR participants reçoivent un service consultatif et les VFR le FIS :",c:["F","E","G","D"],why:"Espace consultatif, en principe temporaire."},
{q:"L'information sur les risques de collision (FIS) est fournie dans les classes :",c:["C à G","A à G","F et G","A à E"],why:"En A et B, la séparation est assurée par l'ATC."},
{q:"RNP 4 signifie que l'avion est à moins de 4 NM de sa position prévue pendant :",c:["95 % du temps","99 % du temps","90 % du temps","100 % du temps"],why:"Valeur de confinement de 95 %."},
{q:"Qui fixe la RNP d'un espace ?",c:["L'État, sur la base d'accords régionaux","L'OACI seule","L'ATC","L'exploitant"],why:"Regional Air Navigation agreements."},
{q:"Une route RNP 1 avec le suffixe Z (FL190 et dessous) impose des virages de 30 à 90° sur un arc de rayon :",c:["15 NM","22,5 NM","10 NM","30 NM"],why:"Y : FL200 et au-dessus, 22,5 NM."},
{q:"Une zone dangereuse est désignée par :",c:["L'indicatif du pays, la lettre D et un numéro","La lettre D et un numéro","L'indicatif du pays et un numéro","Un nom et une altitude"],why:"Exemple : EG D001."}
]});

/* ================= 15. Services de la circulation aérienne ================= */
B.push({id:'010-15',title:'15 · Services ATS',
memo:`
<h3>Cadre</h3>
<dl>
<dt>Annexe 11</dt><dd>SARPs des services ATS ; détails dans le <b>Doc 4444</b> (PANS-ATM)</dd>
<dt>Objectifs</dt><dd>prévenir les collisions en vol et sur l'aire de manœuvre, ordonner le trafic, informer, alerter</dd>
<dt>3 services</dt><dd>contrôle (ATC), information de vol (FIS), alerte</dd>
<dt>Contrôle</dt><dd>régional (CTA, ACC), d'approche (CTR), d'aérodrome (tour)</dd>
<dt>ATSU</dt><dd>unités de contrôle (ATCU) et centres d'information de vol (FIC)</dd>
<dt>ACAS</dt><dd>n'est pas pris en compte pour décider du niveau de service</dd>
</dl>
<h3>Clairances</h3>
<ul><li>Servent uniquement à accélérer et séparer le trafic connu. Elles ne dégagent pas le pilote de sa responsabilité (relief, règles de l'air) ; en guidage radar, le contrôleur assure la marge d'obstacles.</li>
<li>Contenu : identification, limite de clairance, route, niveau, autres instructions (SID/STAR, fréquences, expiration).</li>
<li>Clairance de route : délivrée par l'ACC de la FIR de départ, coordonnée au moins avec la FIR suivante.</li>
<li><b>À collationner</b> : clairances de route ; tout ce qui touche la piste (atterrir, décoller, traverser, entrer, remonter, attendre avant) ; piste en service, calages, codes transpondeur, niveaux, caps, vitesses, niveau de transition.</li>
<li>QNH donné : au roulage ; à la première clairance sous le niveau de transition ; dans la clairance d'approche et d'entrée en circuit.</li>
<li>Horloges ATS à ± 30 s de l'UTC ; heure arrondie à la minute la plus proche.</li></ul>
<h3>Aérodrome</h3>
<ul><li>Opérations par faible visibilité : visibilité au sol &lt; 800 m ; protection des zones sensibles ILS en CAT II/III (&lt; 550 m).</li>
<li>Véhicules : cèdent aux aéronefs qui atterrissent, roulent ou décollent ; cèdent aux véhicules qui remorquent un avion ; les véhicules d'urgence sont prioritaires.</li></ul>
<h3>FIS et ATIS</h3>
<ul><li>FIS fourni à tous les aéronefs concernés : ceux sous contrôle et ceux connus des services ATS. Les AFIS (« information ») ne font pas de contrôle.</li>
<li>Contenu : SIGMET, AIRMET (vols à basse altitude), volcans, nuages toxiques, aides radio, aérodromes, ballons libres ; risques de collision en classes C à G.</li>
<li>ATIS : fréquence VHF dédiée ou voie d'un VOR, <b>jamais</b> d'un ILS ; 30 s maximum ; mise à jour à tout changement significatif ; accuser réception de la lettre au premier contact.</li>
<li>Nuages dans l'ATIS : base sous 5000 ft ou sous la MSA la plus haute, ou présence de CB.</li></ul>
<h3>Service d'alerte</h3>
<dl>
<dt>Bénéficiaires</dt><dd>vols contrôlés ; autant que possible vols avec plan de vol ou connus ; vols sous intervention illicite</dd>
<dt>INCERFA (incertitude)</dt><dd>pas de nouvelles <b>30 min</b> après un contact prévu, ou pas arrivé 30 min après l'ETA</dd>
<dt>ALERFA (alerte)</dt><dd>échec des recherches de contact ; pas atterri <b>5 min</b> après l'autorisation d'atterrir ; capacités dégradées ; intervention illicite</dd>
<dt>DETRESFA (détresse)</dt><dd>détresse probable ; carburant épuisé ; atterrissage forcé probable ou effectué</dd>
<dt>Qui déclenche</dt><dd>FIC ou ATCU, qui transmettent au RCC</dd>
</dl>
<h3>Divers</h3>
<ul><li>Réglage de vitesse : par 10 kt IAS sous le FL250, M 0,01 au-dessus ; ± 20 kt en approche ; aucun réglage à moins de 4 NM du seuil.</li>
<li>AIREP SPECIAL : turbulence forte, givrage fort, onde orographique forte, orages, tempête de sable, cendres volcaniques.</li>
<li>Un aéronef en urgence (y compris intervention illicite) est prioritaire.</li></ul>`,
bank:[
{q:"Les trois services de la circulation aérienne sont :",c:["Contrôle, information de vol et alerte","Régional, approche et aérodrome","Radar, procédural et information","Contrôle, recherche et sauvetage, information"],why:"Le contrôle se divise lui-même en régional, approche et aérodrome."},
{q:"Le service de contrôle comprend :",c:["Le contrôle régional, d'approche et d'aérodrome","Le radar, le procédural et le FIS","Le FIS et l'alerte","Le contrôle sol et le contrôle tour"],why:"Area, Approach, Aerodrome."},
{q:"La phase d'incertitude (INCERFA) est déclarée quand aucune nouvelle n'est reçue :",c:["30 min après l'heure prévue d'un contact","5 min après l'autorisation d'atterrir","15 min après l'ETA","1 h après le départ"],why:"Ou 30 min après l'ETA à destination."},
{q:"Un avion autorisé à atterrir ne s'est pas posé 5 min plus tard et ne répond plus. Phase déclarée :",c:["ALERFA","INCERFA","DETRESFA","Aucune"],why:"5 min après l'autorisation d'atterrir : alerte."},
{q:"Le carburant à bord est considéré comme épuisé. Phase déclarée :",c:["DETRESFA","ALERFA","INCERFA","Aucune, sauf message de l'équipage"],why:"Détresse."},
{q:"Un avion fait l'objet d'une intervention illicite. Phase déclarée au minimum :",c:["ALERFA","INCERFA","DETRESFA","Aucune"],why:"Intervention illicite connue : phase d'alerte."},
{q:"La phase d'alerte est déclenchée par :",c:["Le FIC ou l'organisme de contrôle concerné","Le RCC","L'exploitant","L'État d'immatriculation"],why:"Ils transmettent ensuite au centre de coordination de sauvetage."},
{q:"L'ATIS vocal peut être diffusé :",c:["Sur une fréquence VHF dédiée ou sur la voie d'un VOR","Sur la fréquence d'un ILS","Uniquement sur la fréquence tour","Sur une fréquence HF"],why:"Jamais sur un ILS."},
{q:"Un message ATIS est mis à jour :",c:["Dès qu'un changement significatif survient","Toutes les 30 minutes","Toutes les heures","Uniquement au changement de piste"],why:"Chaque version a une lettre."},
{q:"Dans l'ATIS, la couverture nuageuse est donnée si la base est sous :",c:["5000 ft ou la MSA la plus haute (la plus élevée des deux), ou s'il y a des CB","1500 ft","3000 ft","10 000 ft"],why:"Ou en présence de cumulonimbus."},
{q:"Le pilote doit collationner :",c:["Les instructions de niveau, de cap, de vitesse et les codes transpondeur","Uniquement les clairances de décollage et d'atterrissage","Uniquement les clairances de route","Les informations de trafic"],why:"Plus les clairances de route, de piste, les calages et le niveau de transition."},
{q:"Le contrôle de vitesse ne s'applique plus à moins de :",c:["4 NM du seuil","2 NM du seuil","8 NM du seuil","10 NM du seuil"],why:"Et en approche, les changements se limitent à ± 20 kt IAS."},
{q:"Sous le FL250, les réglages de vitesse se font par multiples de :",c:["10 kt IAS","5 kt IAS","M 0,01","20 kt IAS"],why:"M 0,01 au FL250 et au-dessus."},
{q:"Une AIREP SPECIAL est obligatoire en cas de :",c:["Turbulence forte","Turbulence modérée","Givrage léger","Vent fort en croisière"],why:"Aussi givrage fort, onde forte, orages, tempête de sable, cendres."},
{q:"Sur l'aire de manœuvre, un véhicule :",c:["Cède le passage aux véhicules qui remorquent un avion","A priorité sur les avions qui roulent","A priorité sur les véhicules qui remorquent","Ne suit que les instructions de son responsable"],why:"Et cède aux avions qui atterrissent, roulent ou décollent."},
{q:"Une clairance ATC dégage-t-elle le pilote de sa responsabilité vis-à-vis du relief ?",c:["Non, sauf en guidage radar où le contrôleur assure la marge","Oui, toujours","Oui, en espace contrôlé","Non, jamais, même en guidage radar"],why:"En guidage radar, le contrôleur donne des clairances qui respectent la marge d'obstacles."}
]});

/* ================= 16. Séparation ================= */
B.push({id:'010-16',title:'16 · Séparation',
memo:`
<h3>Qui est séparé</h3>
<ul><li>Tous les vols en classes A et B ; IFR entre eux en C, D, E ; IFR et VFR en C ; IFR et VFR spéciaux ; VFR spéciaux entre eux si l'autorité le prévoit.</li>
<li>Types : vertical, horizontal (latéral, longitudinal), <b>composite</b> (moitié de chaque).</li>
<li>Trafic essentiel : vols contrôlés qui devraient être séparés mais ne le sont pas → information de trafic essentiel.</li>
<li>Séparation propre en VMC : classes D et E, <b>de jour</b>, sous 10 000 ft, à la demande du pilote, avec accord de l'autre et de l'ATC.</li></ul>
<h3>Verticale</h3>
<dl>
<dt>Hors RVSM</dt><dd>1000 ft sous FL290, 2000 ft au-dessus</dd>
<dt>RVSM</dt><dd>1000 ft du FL290 au FL410 inclus, 2000 ft au-dessus</dd>
<dt>Niveau libéré</dt><dd>réattribuable dès le compte rendu de départ (sauf turbulence forte ou croisière ascendante)</dd>
<dt>Priorité</dt><dd>l'avion déjà au niveau ; à niveau égal, celui de devant</dd>
</dl>
<h3>Latérale (à 15 NM du point commun)</h3>
<dl><dt>VOR</dt><dd>15° de divergence</dd><dt>NDB</dt><dd>30°</dd><dt>Estime (DR)</dt><dd>45°</dd></dl>
<h3>Longitudinale en temps, même niveau</h3>
<dl>
<dt>Même route</dt><dd><b>15 min</b> ; 10 min avec aides permettant un suivi fréquent ; 5 min si le premier est plus rapide de 20 kt (même point de départ ou de compte rendu) ; 3 min s'il l'est de 40 kt</dd>
<dt>Routes croisées</dt><dd>15 min ; 10 min avec suivi fréquent</dd>
<dt>Montée/descente même route</dt><dd>15 min ; 10 min ; 5 min si le changement commence dans les 10 min après le passage de l'autre sur un point précis</dd>
<dt>Routes opposées</dt><dd>séparation verticale 10 min avant et après le croisement estimé</dd>
<dt>Définitions</dt><dd>même route : écart &lt; 45° ; opposées : 135° à 225° ; croisées : entre les deux</dd>
</dl>
<h3>Distance</h3>
<dl>
<dt>DME, même niveau</dt><dd><b>20 NM</b> ; 10 NM si le premier est plus rapide de 20 kt</dd>
<dt>DME, montée/descente</dt><dd>10 NM</dd>
<dt>Technique du Mach</dt><dd>10 min ; puis 9, 8, 7, 6, 5 min pour un écart de M 0,02 à 0,06 en faveur du premier</dd>
<dt>RNAV</dt><dd>80 NM (150 km) au lieu de 10 min</dd>
<dt>RNP 20 / RNP 10</dt><dd>80 NM / 50 NM</dd>
</dl>
<h3>Radar</h3>
<dl><dt>Standard</dt><dd><b>5 NM</b></dd><dt>Réduit</dt><dd>3 NM selon le radar</dd><dt>Même localizer, à moins de 10 NM du seuil</dt><dd><b>2,5 NM</b></dd><dt>Approches parallèles dépendantes</dt><dd>2 NM entre localizers voisins</dd></dl>
<h3>Turbulence de sillage</h3>
<dl>
<dt>Catégories (MTOM)</dt><dd>Heavy ≥ 136 000 kg ; Medium entre 7000 et 136 000 kg ; Light ≤ 7000 kg</dd>
<dt>Annonce</dt><dd>suffixe « heavy » au premier contact</dd>
<dt>Arrivées chronométrées</dt><dd>medium derrière heavy 2 min ; light derrière medium ou heavy 3 min</dd>
<dt>Départs</dt><dd>2 min (même piste, parallèles à moins de 760 m, trajectoires qui se croisent) ; 3 min si décollage d'une intersection</dd>
<dt>Radar</dt><dd>H-H 4 NM ; H-M 5 NM ; H-L 6 NM ; M-L 5 NM</dd>
<dt>Zone touchée</dt><dd>au niveau de l'avion et jusqu'à 1000 ft en dessous</dd>
</dl>
<h3>Aérodrome</h3>
<ul><li>Départs IFR : 5 min ; 2 min si le premier est plus rapide de 40 kt ; 1 min si les routes divergent de 45° ou plus.</li>
<li>Arrivée en approche directe : un départ peut décoller dans n'importe quelle direction jusqu'à <b>5 min</b> avant l'arrivée au-dessus de la piste ; à 45° de l'inverse de l'approche jusqu'à 3 min avant.</li>
<li>Approche à vue IFR : références visuelles du sol et plafond au moins égal à l'altitude d'approche initiale.</li>
<li>EAT donnée à l'entrée en attente ; « no delay expected » si l'attente doit durer moins de 20 min ; révisée par tranches de 5 min.</li>
<li>Priorité dans l'empilement : urgence (MAYDAY, PAN PAN), vols sanitaires (PAN PAN MEDICAL), recherche et sauvetage.</li></ul>`,
bank:[
{q:"Les types de séparation appliqués par l'ATC sont :",c:["Verticale, horizontale et composite","Verticale, latérale et chronométrée","Horizontale, longitudinale et chronométrée","Verticale, radar et procédurale"],why:"L'horizontale se divise en latérale et longitudinale."},
{q:"Séparation verticale minimale au-dessus du FL290 hors espace RVSM :",c:["2000 ft","1000 ft","500 ft","4000 ft"],why:"RVSM : 1000 ft jusqu'au FL410."},
{q:"Séparation latérale entre deux avions sur le même VOR : divergence à 15 NM du VOR de :",c:["15°","30°","45°","60°"],why:"VOR 15°, NDB 30°, estime 45°."},
{q:"Séparation latérale avec le même NDB :",c:["30° à 15 NM ou plus","15° à 15 NM","45° à 15 NM","30° à 10 NM"],why:"NDB : 30°."},
{q:"Séparation longitudinale de base, même route et même niveau, sans aide permettant un suivi fréquent :",c:["15 min","10 min","5 min","20 min"],why:"10 min si les aides permettent un suivi fréquent de la position et de la vitesse."},
{q:"Même niveau, aides permettant un suivi fréquent, l'avion de tête plus rapide de 40 kt :",c:["3 min","5 min","10 min","2 min"],why:"5 min avec 20 kt, 3 min avec 40 kt."},
{q:"Séparation longitudinale par DME, même route et même niveau :",c:["20 NM","10 NM","5 NM","15 NM"],why:"10 NM si l'avion de tête est plus rapide de 20 kt."},
{q:"Technique du nombre de Mach : l'avion de tête vole M 0,04 plus vite. Séparation :",c:["7 min","10 min","8 min","5 min"],why:"10 min à égalité ; 9, 8, 7, 6, 5 min pour M 0,02 à 0,06."},
{q:"Séparation longitudinale RNAV remplaçant les 10 min de la technique du Mach :",c:["80 NM","50 NM","60 NM","20 NM"],why:"150 km (80 NM)."},
{q:"Séparation radar standard :",c:["5 NM","3 NM","2,5 NM","10 NM"],why:"Réductible à 3 NM selon les capacités du radar."},
{q:"Séparation radar réduite entre deux avions établis sur le même localizer à moins de 10 NM du seuil :",c:["2,5 NM","2 NM","3 NM","5 NM"],why:"2 NM entre localizers voisins en approches dépendantes."},
{q:"Un avion de 140 000 kg de MTOM est de catégorie de sillage :",c:["Heavy","Medium","Light","Super"],why:"Heavy à partir de 136 000 kg."},
{q:"Arrivées chronométrées : un medium derrière un heavy doit être espacé de :",c:["2 min","3 min","4 min","1 min"],why:"Light derrière medium ou heavy : 3 min."},
{q:"Séparation radar de sillage : light derrière heavy :",c:["6 NM","5 NM","4 NM","3 NM"],why:"H-H 4, H-M 5, H-L 6, M-L 5 NM."},
{q:"Un light décolle d'une intersection derrière un heavy sur la même piste. Séparation :",c:["3 min","2 min","1 min","4 min"],why:"2 min depuis le début de piste, 3 min depuis une intersection."},
{q:"Séparation propre en VMC pour monter à travers le niveau d'un autre vol :",c:["En classes D et E, de jour, sous 10 000 ft, à la demande du pilote et avec l'accord de l'ATC","De jour comme de nuit, sur demande","Interdite en espace contrôlé","Sur simple décision du pilote"],why:"Avec aussi l'accord de l'autre pilote et des instructions en cas de perte des VMC."},
{q:"Le trafic essentiel est :",c:["Un trafic contrôlé qui devrait être séparé mais ne l'est pas","Un vol prioritaire (sanitaire, VIP)","Tout trafic conflictuel","Un trafic radar non identifié"],why:"L'ATC donne alors une information de trafic essentiel."},
{q:"Arrivée en approche directe : un départ peut décoller dans n'importe quelle direction jusqu'à :",c:["5 min avant l'arrivée prévue au-dessus de la piste","3 min avant","2 min avant","10 min avant"],why:"Ensuite, seulement à 45° de l'inverse de l'approche, jusqu'à 3 min avant."},
{q:"Entre deux départs IFR, la séparation peut descendre à 2 min si :",c:["Le premier est plus rapide de 40 kt ou plus","Le premier est plus rapide de 20 kt","Les routes divergent de 45°","Le second est plus rapide de 40 kt"],why:"1 min si les routes divergent d'au moins 45°."},
{q:"Montée à travers le niveau d'un avion sur la même route, sans aide de suivi fréquent :",c:["15 min","10 min","5 min","20 min"],why:"10 min avec suivi fréquent ; 5 min sous condition de compte rendu."},
{q:"Les deux routes divergent de 160°. C'est le cas :",c:["De routes opposées","De la même route","De routes croisées","De routes parallèles"],why:"Opposées : entre 135° et 225°."}
]});

/* ================= 17. Contrôle des aéronefs ================= */
B.push({id:'010-17',title:'17 · Contrôle des aéronefs',
memo:`
<h3>Radar</h3>
<ul><li>Services : contrôle radar en route, contrôle radar d'approche, guidage (vectoring), approches PAR et SRA. Uniquement en espace contrôlé (information hors espace contrôlé possible).</li>
<li>Séparation radar unique : <b>5 NM</b> (réductions vues au chapitre 16).</li>
<li>Identification avant tout service : code transpondeur (le plus rapide), position géographique ou par rapport à une aide, virage d'au moins <b>30°</b> puis retour, transfert radar. Le contrôleur indique comment il a identifié (« radar contact… »).</li>
<li>Code attribué conservé jusqu'à nouvel ordre ; pas de 7700 si déjà identifié.</li>
<li>Fin de service : « radar service terminated », « resume own navigation ».</li></ul>
<h3>Guidage radar</h3>
<ul><li>Dans une aire de guidage (RVA) ; pas à moins de la moitié de la séparation radar ou <b>2,5 NM</b> du bord.</li>
<li>Caps magnétiques : le contrôleur corrige le vent, pas le pilote.</li>
<li>Pas de descente sous l'altitude de sécurité de la RVA avant d'être établi sur le localizer ou la finale, ou en approche à vue.</li>
<li>Interception du localizer à <b>45°</b> au plus (30° en pistes parallèles), cap tenu au moins 1 NM.</li></ul>
<h3>PAR et SRA</h3>
<dl>
<dt>PAR</dt><dd>précision ; guidage azimut et site jusqu'à la DH ; le contrôleur obtient l'autorisation d'atterrir (vers 4 NM, au plus tard 2 NM)</dd>
<dt>SRA</dt><dd>non-précision ; hauteurs conseillées et distance ; arrêt à la RTR (souvent 2 NM) ; infos chaque NM (chaque 0,5 NM si RTR 1)</dd>
<dt>Perte du contact radar</dt><dd>dans les 2 derniers NM : remise de gaz</dd>
</dl>
<h3>Contrôle d'aérodrome</h3>
<ul><li>Gère l'accès à la piste ; un seul avion sur la piste à la fois.</li>
<li>Décollage autorisé quand le précédent a franchi l'extrémité de piste ou a viré.</li>
<li>Atterrissage : autorisation vers 4 NM, au plus tard <b>2 NM</b> ; sans autorisation à 2 NM : remise de gaz.</li>
<li>« Piste dégagée » : quand tout l'avion a franchi le point d'attente.</li>
<li>« Land after » : de jour, piste sèche, précédent en vue en permanence, occupation de piste limitée à 50 s, piste entière visible de la tour.</li>
<li>Avant le roulage : piste, vent, QNH, température (turbines), visibilité ou RVR, heure. Vent en degrés <b>magnétiques</b>.</li>
<li>Pas posé 5 min après l'autorisation d'atterrir : la tour prévient l'ACC ou le FIC, phase d'alerte.</li></ul>
<h3>Contrôle d'approche</h3>
<ul><li>Obligatoire dans une CTR ; consultatif hors CTR.</li>
<li>Choisir de décoller hors vent face reste la décision du commandant de bord.</li>
<li>Retard de plus de <b>30 min</b> : prévenir l'exploitant.</li>
<li>Approche à vue IFR : références visuelles du sol et plafond au moins égal au niveau d'approche initiale, ou annonce du pilote ; séparation des autres arrivées et départs assurée.</li>
<li>Terrain en vue avant la fin de la procédure : on la termine, sauf demande et autorisation d'approche à vue.</li>
<li>Pilote qui ne connaît pas la procédure : l'ATC donne niveau initial, virage, route finale (seulement la route finale en approche directe).</li>
<li>Vent significatif en début de finale : face 10 kt, arrière <b>2 kt</b>, travers 5 kt.</li></ul>
<h3>Attente et EAT</h3>
<ul><li>Premier arrivé, plus bas niveau ; séparation verticale avec les avions en route à moins de 5 min de l'attente.</li>
<li>EAT transmise au plus tard au début de la descente ; révisée si l'écart atteint 5 min ; transmise d'urgence si l'attente atteint 30 min.</li>
<li>L'avion suivant quitte l'attente quand le précédent annonce pouvoir finir sans IMC, ou est en vue de la tour avec atterrissage probable.</li></ul>`,
bank:[
{q:"Séparation radar standard (hors réductions) :",c:["5 NM","3 NM","10 NM","2,5 NM"],why:"Il n'existe qu'un standard de base : 5 NM."},
{q:"Pour identifier un avion par manœuvre, le contrôleur demande un virage d'au moins :",c:["30°","15°","45°","90°"],why:"Puis retour sur la route."},
{q:"En guidage radar, la correction de vent est faite par :",c:["Le contrôleur","Le pilote","Les deux","Personne"],why:"Le pilote vole le cap magnétique donné."},
{q:"Un avion n'est pas guidé à moins de quelle distance du bord de l'aire de guidage radar ?",c:["La moitié de la séparation radar ou 2,5 NM, la plus grande","1 NM","5 NM","3 NM"],why:"Pour tenir compte des imprécisions."},
{q:"Angle maximal d'interception du localizer en guidage radar (piste unique) :",c:["45°","30°","60°","20°"],why:"30° en pistes parallèles."},
{q:"Une SRA (radar de surveillance) est :",c:["Une approche de non-précision","Une approche de précision","Une approche à vue","Une approche CAT I"],why:"PAR : précision. SRA : non-précision avec RTR."},
{q:"En approche PAR, l'autorisation d'atterrir est obtenue par :",c:["Le contrôleur radar, normalement vers 4 NM","Le pilote, sur la fréquence tour","Le contrôleur radar à 1 NM","Personne : elle est implicite"],why:"Le pilote reste sur la fréquence PAR ; sans autorisation à 2 NM, remise de gaz."},
{q:"Un avion en approche aux instruments n'a pas reçu d'autorisation d'atterrir. Il remet les gaz à :",c:["2 NM du seuil","4 NM du seuil","La DH","1 NM du seuil"],why:"L'autorisation est donnée vers 4 NM, au plus tard 2 NM."},
{q:"L'avion suivant reçoit l'autorisation de décoller quand le précédent :",c:["A franchi l'extrémité de piste ou a commencé à virer","A quitté le sol","Est à 1000 ft","A annoncé « airborne »"],why:"Un seul avion sur la piste à la fois."},
{q:"Le compte rendu « piste dégagée » se fait quand :",c:["Tout l'avion a franchi le point d'attente","L'avion a quitté l'axe de piste","L'avion a atteint la voie de circulation","L'avion est arrêté"],why:"Tout l'avion au-delà du point d'attente."},
{q:"Une autorisation « land after » nécessite notamment :",c:["Le jour, une piste sèche et l'avion précédent en vue en permanence","La nuit avec radar","Une piste mouillée et un vent faible","L'accord de l'exploitant"],why:"Plus 50 s d'occupation de piste maximum et piste entière visible de la tour."},
{q:"Le vent transmis par la tour est donné en degrés :",c:["Magnétiques","Vrais","Grille","Compas"],why:"Pour être comparé directement au compas."},
{q:"Le contrôle d'approche prévient l'exploitant d'un retard au départ dépassant :",c:["30 min","15 min","1 h","2 h"],why:"Retenir l'avion au sol évite de l'attente à destination."},
{q:"Un IFR voit le terrain avant la fin de la procédure. Il :",c:["Termine la procédure, sauf s'il demande et obtient une approche à vue","Passe automatiquement en approche à vue","Annule son IFR","Descend directement sous la MDA"],why:"La procédure doit être exécutée en entier sans clairance d'approche à vue."},
{q:"En début de finale, une composante de vent arrière est significative à partir de :",c:["2 kt","5 kt","10 kt","15 kt"],why:"Face 10 kt, arrière 2 kt, travers 5 kt."},
{q:"L'EAT est retransmise au pilote dès qu'elle change de :",c:["5 min ou plus","2 min","10 min","15 min"],why:"Et elle doit être transmise d'urgence si l'attente atteint 30 min."},
{q:"Dans une CTR, le contrôle d'approche est :",c:["Obligatoire","Consultatif","Facultatif","Réservé aux IFR la nuit"],why:"Hors CTR, il est consultatif."}
]});

/* ================= 18. Information aéronautique ================= */
B.push({id:'010-18',title:'18 · Information aéronautique (AIS)',
memo:`
<h3>Annexe 15</h3>
<ul><li>Chaque État fournit un AIS (seul, en commun, ou délégué) et reste responsable de l'information publiée.</li>
<li>Disponibilité : 24 h/24, sinon pendant le vol dans sa zone plus 2 h avant et après.</li>
<li>Coordonnées en <b>WGS-84</b> depuis 1998.</li></ul>
<h3>Paquet intégré (IAIP)</h3>
<p>AIP et amendements · suppléments AIP · NOTAM et PIB · AIC · listes de contrôle et récapitulatifs.</p>
<h3>AIP</h3>
<dl>
<dt>GEN</dt><dd>réglementation, administratif ; <b>différences avec l'OACI en GEN 1.7</b> ; tableaux, codes, services, redevances</dd>
<dt>ENR</dt><dd>en route : règles, classes d'espace, attente, approche et départ, radar, calage, plan de vol, interception ; FIR, routes, aides, zones P/R/D</dd>
<dt>AD</dt><dd>aérodromes et hélistations</dd>
<dt>Contenu</dt><dd>information permanente ; <b>pas</b> de minima opérationnels (exploitant)</dd>
</dl>
<h3>AIRAC</h3>
<ul><li>Changements opérationnels importants à dates communes tous les <b>28 jours</b>.</li>
<li>Diffusés au moins <b>42 jours</b> avant la date d'effet (56 jours pour les changements majeurs) ; inchangés au moins 28 jours après.</li>
<li>Un NOTAM annonce chaque amendement ou supplément AIRAC.</li></ul>
<h3>Suppléments, NOTAM, AIC</h3>
<dl>
<dt>Supplément AIP</dt><dd>changement temporaire de <b>3 mois ou plus</b>, ou court mais avec beaucoup de texte/graphiques ; pages jaunes ; liste mensuelle</dd>
<dt>NOTAM</dt><dd>information temporaire de courte durée, ou changement important à bref délai ; préavis souhaité de 24 h ; durée estimée d'une panne</dd>
<dt>Pas de NOTAM</dt><dd>pannes partielles d'éclairage, maintenance courante, travaux sur piste non utilisée, parachutage local</dd>
<dt>Liste de contrôle NOTAM</dt><dd>au moins une fois par mois</dd>
<dt>AIC</dt><dd>prévisions de changements, information explicative ou administrative ; liste au moins annuelle</dd>
<dt>AIC au Royaume-Uni</dt><dd>rose sécurité, jaune opérations, blanc administratif, mauve espaces réservés, vert cartes</dd>
</dl>
<h3>SNOWTAM et ASHTAM</h3>
<ul><li>SNOWTAM : neige, glace, eau sur l'aire de mouvement ; validité <b>24 h</b> maximum ; frottement : 0,40 et plus = bon (5), 0,25 et moins = mauvais (1).</li>
<li>Piste : sèche, humide (damp), mouillée (wet), flaques (water patches, au moins 25 % de la longueur), inondée (flooded).</li>
<li>ASHTAM : activité volcanique ; validité 24 h. Rouge : éruption, cendres au-dessus du FL250 ; orange : sous le FL250 ; jaune : activité accrue ; vert : retour à la normale.</li>
<li>SNOCLO : aérodrome fermé pour neige (VOLMET).</li></ul>`,
bank:[
{q:"Les différences d'un État avec les normes OACI figurent dans l'AIP en :",c:["GEN 1.7","ENR 1.7","AD 1.7","GEN 3"],why:"Partie GEN, section 1."},
{q:"Les procédures d'attente, d'approche et de départ figurent dans la partie :",c:["ENR","GEN","AD","AIC"],why:"ENR 1."},
{q:"Le cycle AIRAC est de :",c:["28 jours","30 jours","42 jours","56 jours"],why:"Dates d'effet communes tous les 28 jours."},
{q:"Une information AIRAC est diffusée au moins :",c:["42 jours avant la date d'effet","28 jours avant","56 jours avant","14 jours avant"],why:"56 jours pour les changements majeurs."},
{q:"Un changement temporaire de 3 mois ou plus est publié par :",c:["Un supplément AIP","Un NOTAM","Une AIC","Un amendement AIP"],why:"Les suppléments sont sur papier jaune."},
{q:"La validité maximale d'un SNOWTAM est de :",c:["24 h","12 h","48 h","6 h"],why:"Comme l'ASHTAM."},
{q:"Un code ASHTAM rouge indique une éruption avec des cendres :",c:["Au-dessus du FL250","Sous le FL250","Limitées au sol","Sans cendres"],why:"Orange : cendres sous le FL250."},
{q:"L'AIP ne contient pas :",c:["Les minima opérationnels d'aérodrome","Les procédures d'approche","Les fréquences radio","Les zones dangereuses"],why:"Les minima sont fixés par l'exploitant."},
{q:"Le paquet d'information intégré (IAIP) comprend :",c:["L'AIP, ses suppléments, les NOTAM et PIB, les AIC, les listes de contrôle","L'AIP et les NOTAM uniquement","L'AIP, les cartes et la météo","Les NOTAM et les AIC uniquement"],why:"Plus le service d'amendement de l'AIP."},
{q:"Une liste de contrôle des NOTAM en vigueur est publiée au moins :",c:["Une fois par mois","Une fois par semaine","Tous les 28 jours AIRAC","Une fois par an"],why:"La liste des AIC, elle, est au moins annuelle."},
{q:"« Water patches » est annoncé quand l'eau stagnante couvre au moins :",c:["25 % de la longueur de piste","10 %","50 %","Toute la piste"],why:"Le freinage peut être affecté par l'aquaplanage."},
{q:"Depuis 1998, les coordonnées géographiques aéronautiques sont exprimées dans le système :",c:["WGS-84","ED-50","NAD-27","Lambert"],why:"World Geodetic System 1984."}
]});

/* ================= 19. Aérodromes : caractéristiques physiques ================= */
B.push({id:'010-19',title:'19 · Aérodromes : caractéristiques',
memo:`
<h3>Annexe 14</h3>
<ul><li>Aérodromes ouverts au public. Pas d'aire à signaux = pas de trafic sans radio.</li>
<li>Aire de mouvement = aire de manœuvre + aires de trafic (+ zones d'entretien). L'aire de trafic sert aussi à vérifier l'altimètre (tolérance d'élévation 3 m / 10 ft).</li>
<li>Altitude de l'aérodrome : point le plus haut de l'aire d'atterrissage.</li>
<li>ARP : point de référence, en général près du centre de la piste principale.</li></ul>
<h3>Code de référence</h3>
<dl>
<dt>Chiffre (longueur de référence)</dt><dd>1 &lt; 800 m · 2 : 800–1200 m · 3 : 1200–1800 m · 4 : ≥ 1800 m</dd>
<dt>Lettre (envergure)</dt><dd>A &lt; 15 m · B 15–24 · C 24–36 · D 36–52 · E 52–65 · F 65–80 m</dd>
<dt>Lettre (voie des roues extérieures)</dt><dd>A &lt; 4,5 m · B 4,5–6 · C 6–9 · D, E 9–14 · F 14–16 m</dd>
</dl>
<h3>Résistance et distances</h3>
<ul><li>ACN/PCN pour les avions de plus de 5700 kg : utilisation possible si <b>PCN ≥ ACN</b>.</li>
<li><b>TORA</b> : roulement ; <b>TODA</b> = TORA + prolongement dégagé (clearway), au plus 1,5 × TORA ; <b>ASDA</b> = TORA + prolongement d'arrêt (stopway) ; <b>LDA</b> : atterrissage.</li>
<li>Clearway : longueur au plus la moitié de la TORA, au moins 75 m de part et d'autre de l'axe.</li>
<li>Stopway : même largeur que la piste ; pour s'arrêter après un décollage interrompu.</li></ul>
<h3>Pistes</h3>
<ul><li>Coefficient d'utilisation (vent traversier) d'au moins <b>95 %</b>.</li>
<li>Seuil décalé : barre transversale blanche et flèches.</li>
<li>Repères de distance tous les 300 m, à partir de 300 m du seuil.</li>
<li>Largeur : code 4 = <b>45 m</b> (60 m en F) ; code 3 : 30 m (45 m en D).</li>
<li>Bande de piste : 60 m au-delà des extrémités (30 m pour un code 1 à vue) ; largeur 150 m de part et d'autre pour un code 3 ou 4 aux instruments, 75 m pour 1 et 2.</li>
<li>RESA : au moins 90 m (recommandé 240 m en codes 3 et 4), deux fois la largeur de piste.</li>
<li>Aire du radioaltimètre : 300 m avant le seuil, 60 m de part et d'autre.</li></ul>
<h3>Voies de circulation</h3>
<dl>
<dt>Largeur</dt><dd>A 7,5 m · B 10,5 m · C 15 m (18 m si empattement ≥ 18 m) · D 18 m (23 m si voie ≥ 9 m) · E 23 m · F 25 m</dd>
<dt>Marge roue-bord</dt><dd>A 1,5 m · B 2,25 m · C 3 m (4,5 m) · D à F 4,5 m</dd>
<dt>Sortie rapide</dt><dd>50 kt (codes 3, 4) ou 35 kt (1, 2) sur piste mouillée ; angle de 25 à 45°, idéalement 30°</dd>
<dt>Point d'attente piste</dt><dd>code 3/4 : 75 m (à vue ou non-précision), 90 m (précision) ; code 1/2 : 30–40 m (à vue), 60 m (CAT I)</dd>
</dl>
<ul><li>Aire d'isolement (intervention illicite) : au moins <b>100 m</b> des autres postes, bâtiments, zones publiques et réseaux enterrés.</li>
<li>Espacement entre avions au parking : 3 m (code A), 7,5 m (code D et plus).</li></ul>`,
bank:[
{q:"Le chiffre de code 4 correspond à une longueur de référence de :",c:["1800 m ou plus","1200 à 1800 m","800 à 1200 m","2400 m ou plus"],why:"1 < 800, 2 : 800–1200, 3 : 1200–1800, 4 : ≥ 1800 m."},
{q:"La lettre de code d'aérodrome dépend de :",c:["L'envergure et la voie des roues extérieures du train principal","La longueur de référence","La masse maximale","La longueur du fuselage"],why:"Élément 2 : envergure et voie extérieure."},
{q:"Lettre de code E : envergure de :",c:["52 à moins de 65 m","36 à moins de 52 m","65 à 80 m","24 à moins de 36 m"],why:"D 36–52, E 52–65, F 65–80 m."},
{q:"Quel code de référence est valide ?",c:["2B","6B","4G","7G"],why:"Chiffres de 1 à 4, lettres de A à F."},
{q:"La TODA comprend :",c:["La TORA et le prolongement dégagé (clearway)","La TORA et le prolongement d'arrêt (stopway)","La TORA seule","La LDA et la clearway"],why:"ASDA = TORA + stopway."},
{q:"Un prolongement d'arrêt (stopway) sert à :",c:["Arrêter un avion après un décollage interrompu","Prolonger la distance d'atterrissage","Effectuer une partie de la montée initiale","Accueillir les gros porteurs"],why:"Il a la même largeur que la piste."},
{q:"Longueur maximale d'un prolongement dégagé (clearway) :",c:["La moitié de la TORA","La TORA","300 m","90 m"],why:"Et au moins 75 m de part et d'autre de l'axe."},
{q:"Un avion peut utiliser une chaussée si :",c:["Son ACN est inférieur ou égal au PCN","Son ACN est supérieur au PCN","Sa masse est inférieure à 5700 kg","Le PCN est publié en NOTAM"],why:"PCN ≥ ACN."},
{q:"Largeur minimale d'une piste de code 4 :",c:["45 m","30 m","60 m","23 m"],why:"60 m pour la lettre F."},
{q:"L'aire du radioaltimètre s'étend avant le seuil d'une piste de précision sur au moins :",c:["300 m","200 m","500 m","100 m"],why:"Et 60 m de part et d'autre de l'axe prolongé."},
{q:"Une barre transversale blanche sur une piste signale :",c:["Un seuil décalé","Une piste fermée","Une piste de plus de 2400 m","Une zone de toucher"],why:"Accompagnée de flèches vers le seuil."},
{q:"Largeur d'une voie de circulation de code D pour des avions dont la voie extérieure est inférieure à 9 m :",c:["18 m","23 m","15 m","10,5 m"],why:"Sinon 23 m."},
{q:"La RESA (aire de sécurité d'extrémité de piste) mesure au moins :",c:["90 m","240 m","60 m","300 m"],why:"240 m recommandés pour les codes 3 et 4."},
{q:"Le marquage des distances fixes commence à :",c:["300 m du seuil","150 m du seuil","300 m du point d'aiming","Au seuil"],why:"Repères tous les 300 m."},
{q:"Le coefficient d'utilisation d'un aérodrome (vent traversier) doit être d'au moins :",c:["95 %","90 %","99 %","80 %"],why:"Selon le nombre et l'orientation des pistes."},
{q:"Une aire de stationnement isolée doit être à au moins :",c:["100 m des autres postes, bâtiments et zones publiques","50 m","200 m","500 m"],why:"Pour un avion sous intervention illicite."},
{q:"Point d'attente d'une piste de précision CAT I de code 4 : distance de l'axe :",c:["90 m","75 m","60 m","107,5 m"],why:"107,5 m pour la lettre F."},
{q:"Vitesse de conception d'une sortie rapide sur piste mouillée, code 3 ou 4 :",c:["50 kt","35 kt","60 kt","25 kt"],why:"35 kt pour les codes 1 et 2."}
]});

/* ================= 20. Aides visuelles, marques et panneaux ================= */
B.push({id:'010-20',title:'20 · Marques et panneaux',
memo:`${FIG_RWY}${FIG_HPM}<p>${sign('red','09-27')}${sign('red','CAT II')}${sign('loc','B')}${sign('dir','← A')}${sign('dir','C →')}</p><p class="tip">Obligation : blanc sur rouge · Position : jaune sur noir · Direction : noir sur jaune.</p>
<h3>Aides de signalisation</h3>
<ul><li>Manche à air : cône tronqué d'au moins 3,6 m de long, 0,9 m de diamètre ; blanche ou orange ; la principale entourée d'un cercle blanc de 15 m ; éclairée si usage de nuit.</li>
<li>T d'atterrissage : blanc ou orange.</li>
<li>Projecteur de signalisation en tour : rouge, vert, blanc ; morse à au moins 4 mots/min.</li>
<li>Aire à signaux : au moins 9 m de côté, bordure blanche de 0,3 m, visible à 10° au-dessus de l'horizon depuis 300 m.</li></ul>
<h3>Marques de piste (blanches)</h3>
<dl>
<dt>Numéro</dt><dd>QFU magnétique ÷ 10 arrondi ; L, C, R de gauche à droite vu de l'approche ; 4 pistes : 09L 09R 10L 10R</dd>
<dt>Axe</dt><dd>trait + intervalle de 50 à 75 m ; trait d'au moins 30 m</dd>
<dt>Seuil (« touches de piano »)</dt><dd>à 6 m du seuil ; 18 m → 4 bandes · 23 m → 6 · 30 m → 8 · <b>45 m → 12</b> · 60 m → 16</dd>
<dt>Seuil décalé</dt><dd>barre transversale + flèches avant le seuil</dd>
<dt>Point d'aiming (2 bandes)</dt><dd>LDA &lt; 800 m : 150 m · 800–1200 : 250 m · 1200–2400 : 300 m · <b>≥ 2400 m : 400 m</b></dd>
<dt>Zone de toucher</dt><dd>paires tous les 150 m ; 6 paires pour 2400 m et plus ; schéma A simple ou B codé distance</dd>
<dt>Bandes latérales</dt><dd>sur les pistes de précision</dd>
</dl>
<h3>Marques de voie de circulation (jaunes)</h3>
<ul><li>Axe : ligne jaune continue. Bandes jaunes latérales : bord non porteur.</li>
<li><b>Schéma A</b> (deux lignes continues + deux pointillés) : point d'attente le plus proche de la piste ; point d'attente « à vue ».</li>
<li><b>Schéma B</b> (« échelle ») : points d'attente plus éloignés (CAT II/III).</li>
<li>Point d'attente intermédiaire : une ligne jaune pointillée.</li></ul>
<h3>Panneaux</h3>
<dl>
<dt>Obligation</dt><dd>blanc sur <b>rouge</b> : piste, CAT I/II/III, point d'attente, NO ENTRY ; seuls panneaux rouges</dd>
<dt>Position</dt><dd>jaune sur <b>noir</b> (bordure jaune)</dd>
<dt>Direction, destination, sortie</dt><dd>noir sur <b>jaune</b></dd>
<dt>Piste dégagée</dt><dd>reproduit le marquage du schéma A ; on sort de la zone sensible ILS</dd>
<dt>Chiffres seuls</dt><dd>réservés aux pistes</dd>
<dt>Côté</dt><dd>au moins à gauche ; à gauche pour les virages à gauche, à droite pour les virages à droite</dd>
<dt>Éclairage</dt><dd>RVR &lt; 800 m ; de nuit pour pistes aux instruments ; de nuit pour pistes à vue de code 3 ou 4</dd>
<dt>Lettres évitées</dt><dd>I, O, X pour les voies de circulation</dd>
</dl>`,
bank:[
{fig:`<p>${sign('red','27-09')}</p>`,q:"Ce panneau est :",c:["Un panneau d'obligation (point d'attente de piste)","Un panneau de position","Un panneau de direction","Un panneau de destination"],why:"Blanc sur rouge = obligation : on ne le franchit pas sans autorisation."},
{fig:`<p>${sign('loc','B')}</p>`,q:"Ce panneau indique :",c:["La voie de circulation sur laquelle tu te trouves","La direction de la voie B","Une interdiction d'entrer sur B","Le point d'attente B"],why:"Jaune sur noir = panneau de position."},
{fig:`<p>${sign('dir','← A')}</p>`,q:"Ce panneau indique :",c:["La direction de la voie de circulation A","Ta position sur la voie A","Un point d'attente sur A","La fin de la voie A"],why:"Noir sur jaune = direction ou destination."},
{fig:FIG_HPM,q:"Tu roules vers la piste (du bas vers le haut). Quel marquage correspond au point d'attente le plus proche de la piste ?",c:["Le schéma A, lignes continues de ton côté","Le schéma B","Aucun, ce sont des marques de bord","Les deux sont équivalents"],why:"Schéma A : on s'arrête devant les lignes continues ; on peut franchir dans l'autre sens (côté pointillés) pour dégager."},
{fig:FIG_RWY,q:"Cette piste fait 45 m de large. Combien de bandes de seuil doit-elle avoir ?",c:["12","8","16","6"],why:"6 de chaque côté de l'axe : 12 bandes pour 45 m."},
{q:"Une piste de 45 m de large comporte un marquage de seuil de :",c:["12 bandes","8 bandes","16 bandes","6 bandes"],why:"18 m → 4, 23 m → 6, 30 m → 8, 45 m → 12, 60 m → 16."},
{q:"Sur une piste de 2400 m de LDA ou plus, le point d'aiming commence à :",c:["400 m du seuil","300 m du seuil","250 m du seuil","150 m du seuil"],why:"300 m entre 1200 et 2400 m de LDA."},
{q:"Les marques de piste sont :",c:["Blanches","Jaunes","Blanches et rouges","Jaunes cernées de noir"],why:"Voies de circulation et parkings : jaunes."},
{q:"Un panneau d'obligation se présente en :",c:["Lettres blanches sur fond rouge","Lettres noires sur fond jaune","Lettres jaunes sur fond noir","Lettres rouges sur fond blanc"],why:"Le rouge est réservé aux panneaux d'obligation."},
{q:"Un panneau de position (location sign) se présente en :",c:["Lettres jaunes sur fond noir","Lettres noires sur fond jaune","Lettres blanches sur fond rouge","Lettres blanches sur fond bleu"],why:"Direction et destination : noir sur jaune."},
{q:"Le marquage de point d'attente le plus proche de la piste est :",c:["Le schéma A (deux lignes continues et deux pointillées)","Le schéma B (échelle)","Une ligne jaune pointillée","Une barre rouge"],why:"Schéma B pour les points d'attente plus éloignés (CAT II/III)."},
{q:"Sur trois pistes parallèles orientées au 090, on lit de gauche à droite vu de l'approche :",c:["09L, 09C, 09R","09R, 09C, 09L","09, 10, 11","09L, 09R, 10L"],why:"Quatre pistes : 09L 09R 10L 10R."},
{q:"Les touches de piano du seuil commencent à :",c:["6 m du seuil","3 m du seuil","Au seuil exactement","30 m du seuil"],why:"Bandes d'au moins 30 m de long."},
{q:"Les paires de marques de zone de toucher sont espacées de :",c:["150 m","300 m","100 m","50 m"],why:"6 paires pour une piste de 2400 m ou plus."},
{q:"Les panneaux doivent être éclairés quand la RVR est inférieure à :",c:["800 m","550 m","350 m","1500 m"],why:"Et de nuit pour les pistes aux instruments et les pistes à vue de code 3 ou 4."},
{q:"Un panneau ne portant que des chiffres désigne :",c:["Une piste","Une voie de circulation","Un poste de stationnement","Une fréquence"],why:"Les chiffres seuls sont réservés aux pistes."},
{q:"La manche à air principale est repérée par :",c:["Un cercle blanc de 15 m de diamètre","Un carré blanc de 9 m","Un T blanc","Un cercle jaune de 10 m"],why:"Bande de 1,2 m de large."}
]});

/* ================= 21. Balisage lumineux ================= */
B.push({id:'010-21',title:'21 · Balisage lumineux',
memo:`${FIG_LIGHTS}${papi('WWRR')}<p class="tip">PAPI sur le plan : deux blancs, deux rouges.</p>
<h3>Généralités</h3>
<ul><li>Feux surélevés : frangibles et assez bas pour les hélices et les nacelles.</li>
<li>Feux éteints : rallumables en moins d'1 h. Sans alimentation de secours, feux de secours au moins sur la piste principale.</li>
<li>Phare d'aérodrome : éclats blancs, ou blancs et verts (terre) ; blancs et jaunes (hydrobase).</li>
<li>Phare d'identification : indicatif morse en vert (terre), jaune (hydrobase).</li></ul>
<h3>Rampe d'approche (blanche)</h3>
<dl>
<dt>Simple</dt><dd>axe sur au moins <b>420 m</b>, barre transversale à 300 m ; pistes à vue ou non-précision</dd>
<dt>CAT I</dt><dd><b>900 m</b> ; Calvert : 5 barres espacées de 150 m ; OACI : barrettes et une barre à 300 m</dd>
<dt>CAT II/III</dt><dd>900 m ; 300 derniers mètres renforcés, barrettes latérales <b>rouges</b></dd>
<dt>Barrette</dt><dd>au moins 3 feux rapprochés</dd>
</dl>
<h3>Indicateurs de pente</h3>
<ul><li><b>PAPI</b> : 4 feux en ligne. 2 blancs + 2 rouges = sur le plan ; 3 blancs = un peu haut ; 4 blancs = trop haut ; 3 rouges = un peu bas ; 4 rouges = trop bas.</li>
<li>Un PAPI de chaque côté si la piste sert au circling.</li>
<li>MEHT : hauteur minimale de l'œil au seuil sur le plan ; à 400 m d'aiming, environ 65 ft.</li>
<li>VASI : 2 barres. Blanc devant + rouge derrière = sur le plan ; tout blanc = trop haut ; tout rouge = trop bas.</li></ul>
<h3>Feux de piste</h3>
<dl>
<dt>Bord</dt><dd>blancs ; <b>rouges</b> avant un seuil décalé (vu de l'approche) ; <b>jaunes</b> sur les 600 derniers mètres (ou le dernier tiers)</dd>
<dt>Seuil</dt><dd><b>verts</b> vers l'approche ; barres latérales si seuil décalé</dd>
<dt>Identification du seuil</dt><dd>éclats blancs</dd>
<dt>Extrémité</dt><dd><b>rouges</b>, au moins 6</dd>
<dt>Axe</dt><dd>blancs ; rouge et blanc alternés de 900 à 300 m de la fin ; tout rouge sur les 300 derniers mètres ; obligatoires en CAT II/III et pour décoller sous 400 m de RVR</dd>
<dt>Zone de toucher</dt><dd>blancs, sur 900 m (CAT II/III)</dd>
<dt>Prolongement d'arrêt</dt><dd>rouges vers la piste</dd>
</dl>
<h3>Feux de circulation</h3>
<dl>
<dt>Bord de voie</dt><dd><b>bleus</b>, omnidirectionnels</dd>
<dt>Axe de voie</dt><dd><b>verts</b> ; verts et jaunes alternés dans la zone sensible ILS et sur les sorties rapides ; requis sous 350 m de RVR</dd>
<dt>Barre d'arrêt</dt><dd><b>rouge</b> ; on ne la franchit qu'éteinte et avec autorisation ; à chaque point d'attente sous 350 m de RVR</dd>
<dt>Point d'attente intermédiaire</dt><dd>3 feux jaunes fixes</dd>
<dt>Feux de protection de piste</dt><dd>jaunes clignotants (configurations A et B)</dd>
</dl>`,
bank:[
{fig:papi('WWWR'),q:"Que t'indique ce PAPI ?",c:["Légèrement au-dessus du plan","Sur le plan","Légèrement en dessous du plan","Très en dessous du plan"],why:"3 blancs + 1 rouge = un peu haut. 2 + 2 = sur le plan."},
{fig:papi('RRRR'),q:"Que t'indique ce PAPI ?",c:["Nettement en dessous du plan","Légèrement en dessous du plan","Sur le plan","Nettement au-dessus du plan"],why:"4 rouges = trop bas : remettre de la puissance, voire remise de gaz."},
{fig:papi('WRRR'),q:"Que t'indique ce PAPI ?",c:["Légèrement en dessous du plan","Sur le plan","Légèrement au-dessus du plan","Nettement en dessous du plan"],why:"1 blanc + 3 rouges = un peu bas."},
{fig:papi('WWRR'),q:"Que t'indique ce PAPI ?",c:["Sur le plan","Légèrement au-dessus du plan","Légèrement en dessous du plan","PAPI en panne"],why:"Deux blancs, deux rouges : sur le plan nominal (en général 3°)."},
{fig:FIG_LIGHTS,q:"Sur ce schéma, quelle couleur ont les feux de seuil ?",c:["Verts","Rouges","Blancs","Jaunes"],why:"Seuil vert vers l'approche, extrémité rouge."},
{q:"Une rampe d'approche Calvert complète comporte :",c:["5 barres","4 barres","3 barres","2 barres"],why:"Espacées de 150 m sur 900 m."},
{q:"Longueur d'une rampe d'approche CAT I :",c:["900 m","420 m","600 m","1200 m"],why:"Rampe simple : au moins 420 m."},
{q:"Les feux d'extrémité de piste sont :",c:["Rouges","Verts","Blancs","Jaunes"],why:"Les feux de seuil sont verts vers l'approche."},
{q:"Les feux de seuil de piste sont :",c:["Verts","Rouges","Blancs","Jaunes"],why:"Fixes, unidirectionnels vers l'approche."},
{q:"Les feux de bord de voie de circulation sont :",c:["Bleus","Verts","Jaunes","Blancs"],why:"Les feux d'axe de voie sont verts."},
{q:"Les feux d'axe de piste, sur les 300 derniers mètres, sont :",c:["Rouges","Rouges et blancs alternés","Blancs","Jaunes"],why:"Rouge et blanc alternés de 900 à 300 m de la fin."},
{q:"Sur les 600 derniers mètres, les feux de bord de piste peuvent être :",c:["Jaunes","Rouges","Verts","Bleus"],why:"Zone de prudence : 600 m ou le dernier tiers."},
{q:"Feux de bord de piste vus de l'approche entre le début de piste et un seuil décalé :",c:["Rouges","Blancs","Jaunes","Verts"],why:"Partie non utilisable pour l'atterrissage."},
{q:"PAPI : trois feux blancs et un rouge indiquent :",c:["Légèrement au-dessus du plan","Sur le plan","Légèrement en dessous","Très au-dessus"],why:"2 blancs + 2 rouges = sur le plan."},
{q:"VASI : les deux barres apparaissent rouges. L'avion est :",c:["Trop bas","Sur le plan","Trop haut","À droite de l'axe"],why:"Blanc devant + rouge derrière = sur le plan."},
{q:"Les feux d'axe de voie de circulation dans la zone sensible ILS sont :",c:["Verts et jaunes alternés","Verts","Bleus","Rouges et blancs"],why:"Aussi sur les sorties rapides."},
{q:"Une barre d'arrêt allumée signifie :",c:["Arrêt : on ne la franchit pas avant extinction et autorisation","Céder le passage puis continuer","Piste fermée","Point d'attente intermédiaire"],why:"Obligatoire à chaque point d'attente sous 350 m de RVR."},
{q:"Les feux de protection de piste (runway guard lights) sont :",c:["Jaunes clignotants","Rouges fixes","Verts clignotants","Blancs à éclats"],why:"Ils avertissent qu'on va entrer sur une piste en service."},
{q:"Le phare d'un aérodrome terrestre émet des éclats :",c:["Blancs, ou blancs et verts","Blancs et jaunes","Verts uniquement","Rouges"],why:"Blancs et jaunes pour une hydrobase."},
{q:"Les feux de zone de toucher s'étendent depuis le seuil sur :",c:["900 m","300 m","600 m","1200 m"],why:"Sur les pistes CAT II/III de 1800 m et plus."}
]});

/* ================= 22. Balisage des obstacles et services d'aérodrome ================= */
B.push({id:'010-22',title:"22 · Obstacles et services d'aérodrome",
memo:`
<h3>Obstacles</h3>
<ul><li>OIS (surface d'identification des obstacles) : jusqu'à <b>15 km</b> de l'aérodrome ; plan intérieur jusqu'à 45 m, plan extérieur jusqu'à 150 m. Obstacles publiés dans l'AIP.</li>
<li>En route (au-delà de 15 km) : obstacle si plus de <b>150 m</b> de haut.</li>
<li>Couleurs : orange ou rouge (alternées avec du blanc) ; sinon fanions ou balises. Câbles aériens : sphères colorées.</li>
<li>Véhicules : couleur vive unique ; jaune pour les véhicules de service, rouge ou vert-jaune pour les véhicules d'urgence ; feux <b>jaunes à éclats</b> basse intensité ; remorques et passerelles : rouge fixe. Urgence en intervention : feux bleus à éclats en plus.</li></ul>
<h3>Feux d'obstacle</h3>
<dl>
<dt>Basse intensité</dt><dd>rouges fixes</dd>
<dt>Moyenne intensité</dt><dd>rouges à éclats, 20 à 60/min (blancs à éclats si associés à la haute intensité) ; objet étendu ou plus de 45 m</dd>
<dt>Haute intensité</dt><dd><b>blancs à éclats</b>, 40 à 60/min, de jour comme de nuit ; objet de plus de 150 m ; sur un pylône : milieu, sommet, bas</dd>
<dt>Objet haut</dt><dd>feux intermédiaires espacés de 45 m au plus</dd>
</dl>
<h3>Zones à usage restreint</h3>
<ul><li>Piste ou voie fermée : croix, <b>blanche</b> sur piste (à chaque extrémité, puis tous les 300 m au plus), <b>jaune</b> sur voie de circulation. Fermeture définitive : marquages normaux effacés, feux éteints.</li>
<li>Avant le seuil, surface revêtue de plus de 60 m non utilisable : chevrons jaunes pointant vers la piste.</li></ul>
<h3>Sauvetage et lutte incendie (RFF)</h3>
<ul><li>Objectif : sauver des vies.</li>
<li>Catégorie de l'aérodrome selon la <b>longueur hors tout</b> du plus long avion, puis +1 si le fuselage est plus large que le maximum de la catégorie. 10 catégories (cat 1 &lt; 9 m … cat 10 jusqu'à 90 m).</li>
<li>Moins de 700 mouvements de l'avion de la plus haute catégorie sur les 3 mois les plus chargés : une catégorie en dessous permise.</li>
<li>Délai d'intervention : <b>3 minutes</b> jusqu'à l'extrémité de chaque piste, dans de bonnes conditions ; le premier véhicule projette au moins 50 % de son débit.</li>
<li>Routes d'accès d'urgence vers les zones d'approche jusqu'à 1000 m du seuil.</li></ul>`,
bank:[
{q:"Les feux d'obstacle haute intensité sont :",c:["Blancs à éclats","Rouges fixes","Rouges à éclats","Jaunes à éclats"],why:"Utilisés de jour comme de nuit, pour les objets de plus de 150 m."},
{q:"Les feux d'obstacle basse intensité sur un objet fixe sont :",c:["Rouges fixes","Rouges à éclats","Blancs à éclats","Jaunes fixes"],why:"Moyenne intensité : rouges à éclats."},
{q:"Les véhicules sur l'aire de mouvement portent des feux :",c:["Jaunes à éclats basse intensité","Rouges fixes","Bleus fixes","Blancs à éclats haute intensité"],why:"Bleus à éclats en plus pour les véhicules d'urgence en intervention."},
{q:"Le délai d'intervention visé par le service de sauvetage et lutte incendie est :",c:["3 minutes jusqu'à l'extrémité de chaque piste","2 minutes jusqu'au milieu de la piste","5 minutes n'importe où sur l'aérodrome","1 minute jusqu'au seuil"],why:"Dans des conditions optimales de visibilité et d'état de surface."},
{q:"La catégorie RFF d'un aérodrome se détermine d'abord par :",c:["La longueur hors tout du plus long avion l'utilisant","La masse maximale au décollage","Le nombre de passagers","La longueur de la piste"],why:"Puis +1 catégorie si la largeur du fuselage dépasse le maximum."},
{q:"Une croix sur une voie de circulation fermée est :",c:["Jaune","Blanche","Rouge","Orange"],why:"Blanche sur une piste."},
{q:"Sur une piste fermée, les croix sont espacées au maximum de :",c:["300 m","150 m","500 m","600 m"],why:"Plus une à chaque extrémité."},
{q:"Au-delà de 15 km d'un aérodrome, un objet est en général considéré comme obstacle en route s'il dépasse :",c:["150 m","45 m","100 m","300 m"],why:"Moins haut s'il est près de routes d'hélicoptères."},
{q:"Sur un objet de plus de 45 m balisé en basse ou moyenne intensité, on ajoute des feux intermédiaires espacés de :",c:["45 m au plus","30 m au plus","90 m au plus","150 m au plus"],why:"Répartis entre le sommet et le sol."},
{q:"Une surface revêtue de plus de 60 m avant le seuil, non utilisable, est marquée par :",c:["Des chevrons pointant vers la piste","Des flèches blanches","Une croix jaune","Des bandes latérales rouges"],why:"Pour décourager toute utilisation."}
]});

/* ================= 23. Facilitation ================= */
B.push({id:'010-23',title:'23 · Facilitation',
memo:`
<h3>Cadre</h3>
<ul><li><b>Annexe 9</b> : entrée et sortie des aéronefs, équipages, passagers, bagages et fret (douane, immigration, santé).</li>
<li>Articles 22, 23 et 37 de Chicago : faciliter, éviter les retards, normaliser les procédures.</li>
<li>Procédures pas moins favorables que pour les autres modes de transport ; aucun document hors Annexe 9 exigé.</li></ul>
<h3>Documents</h3>
<dl>
<dt>Déclaration générale</dt><dd>immatriculation, vol, route, nombre d'équipage et de passagers, déclaration sanitaire ; signée par le <b>commandant de bord ou l'agent autorisé</b></dd>
<dt>Manifestes</dt><dd>passagers ; fret (n° de LTA, nombre de colis, nature)</dd>
<dt>Liste d'avitaillement</dt><dd>biens pour passagers et équipage, et pour l'exploitation (carburant, lubrifiants)</dd>
<dt>Exemplaires</dt><dd>3 au plus de chaque document</dd>
<dt>Forme</dt><dd>tapés, électroniques ou manuscrits à l'encre ou crayon indélébile, en capitales</dd>
<dt>Bagages</dt><dd>pas de liste du nombre de bagages accompagnés ; déclaration <b>orale</b> acceptée ; bagages non accompagnés : procédure simplifiée du fret</dd>
</dl>
<h3>Arrivée et séjour</h3>
<ul><li>Vol non régulier, atterrissage pour raison non commerciale : le plan de vol vaut préavis s'il est reçu au moins <b>2 h</b> avant l'arrivée, sur un aéroport international désigné.</li>
<li>Certificat de membre d'équipage (CMC) : gratuit ; vaut admission temporaire sans passeport ni visa si l'équipage reste à l'aéroport ou en ville voisine et repart sur le même vol ou le suivant.</li>
<li>Équipage de vol non régulier : admission temporaire s'il repart sur le premier vol de l'avion.</li>
<li>Passagers en transit : 2 jours au plus en zone de transit.</li>
<li>La responsabilité de l'exploitant sur les passagers cesse à leur admission dans l'État.</li>
<li>Voyageur dispensé de visa : aucun autre document d'identité que le passeport.</li></ul>`,
bank:[
{q:"L'annexe OACI qui traite de la facilitation est :",c:["L'Annexe 9","L'Annexe 6","L'Annexe 15","L'Annexe 17"],why:"Annexe 17 : sûreté. Annexe 15 : AIS."},
{q:"La déclaration générale est signée par :",c:["Le commandant de bord ou l'agent autorisé","Le commandant de bord uniquement","L'exploitant","N'importe quel membre d'équipage"],why:"La section sanitaire peut devoir être signée par un membre d'équipage si l'agent a signé."},
{q:"Une déclaration orale du contenu des bagages est :",c:["Acceptable","Jamais acceptable","Acceptée pour l'équipage seulement","Acceptée pour les passagers seulement"],why:"Avec un contrôle aléatoire possible."},
{q:"Pour un vol non régulier qui atterrit pour raison non commerciale, le plan de vol sert de préavis s'il est reçu au moins :",c:["2 h avant l'arrivée","1 h avant l'arrivée","4 h avant l'arrivée","12 h avant l'arrivée"],why:"Sur un aéroport international désigné."},
{q:"Les documents d'entrée peuvent être remplis :",c:["À la main en capitales à l'encre ou crayon indélébile, à la machine ou en format électronique","Uniquement à la machine","Uniquement en format électronique","Au choix de l'État d'arrivée"],why:"Seule la lisibilité compte."},
{q:"Nombre maximal d'exemplaires de la déclaration générale qu'un État peut exiger :",c:["3","2","4","1"],why:"Idem pour le manifeste de fret et la liste d'avitaillement."},
{q:"Durée maximale de séjour d'un passager en zone de transit :",c:["2 jours","24 heures","7 jours","Illimitée"],why:"Sans formalités d'entrée."},
{q:"Le certificat de membre d'équipage (CMC) permet :",c:["L'admission temporaire sans passeport ni visa sous conditions","De remplacer la licence de pilote","De voyager comme passager sans billet","D'entrer dans n'importe quel État sans limite de durée"],why:"Si l'équipage reste près de l'aéroport et repart sur le même vol ou le suivant."},
{q:"La responsabilité de l'exploitant sur la garde des passagers cesse :",c:["Dès leur admission dans l'État","À la sortie de l'avion","À la sortie de l'aéroport","24 h après l'arrivée"],why:"Avant cela, l'exploitant les garde (en cas de refus d'entrée, il les réachemine)."},
{q:"La liste d'avitaillement (stores list) contient :",c:["Les biens destinés aux passagers et à l'équipage et ceux nécessaires à l'exploitation, carburant compris","Les noms des passagers","Les numéros de lettres de transport aérien","Les bagages non accompagnés"],why:"Le manifeste de fret contient les n° de LTA et les colis."}
]});

/* ================= 24. Recherche et sauvetage (SAR) ================= */
B.push({id:'010-24',title:'24 · Recherche et sauvetage',
memo:`
<h3>Phases d'urgence</h3>
<dl>
<dt>INCERFA</dt><dd>phase d'incertitude : doute sur la sécurité de l'aéronef</dd>
<dt>ALERFA</dt><dd>phase d'alerte : inquiétude sur la sécurité</dd>
<dt>DETRESFA</dt><dd>phase de détresse : quasi-certitude d'un danger grave et imminent</dd>
</dl>
<p>Les ATS préviennent immédiatement le RCC dès qu'une phase est déclenchée.</p>
<h3>Organisation</h3>
<ul><li>Service SAR assuré <b>24 h/24</b>, quelle que soit la nationalité de l'aéronef ou des survivants.</li>
<li>Régions SAR sans chevauchement, calées autant que possible sur les FIR ; un <b>RCC</b> par région, des sous-centres si utile.</li>
<li>Entrée immédiate des unités de sauvetage étrangères, sous conditions ; demande au RCC de l'État concerné, accusé de réception immédiat.</li></ul>
<h3>Sur place</h3>
<ul><li>Premier avion sur les lieux (non SAR) : son commandant dirige les autres avions jusqu'à l'arrivée du premier avion SAR ; s'il ne peut contacter le RCC ou les ATS, il passe la main d'un commun accord à un avion qui le peut.</li>
<li>Guider un navire : tourner au moins une fois autour, couper sa route à basse hauteur devant lui en battant des ailes (ou gaz, ou pas d'hélice), puis partir dans la direction à suivre.</li>
<li>Assistance plus nécessaire : couper son sillage derrière lui, à basse hauteur, en battant des ailes.</li>
<li>Signal au sol compris : de jour, battement d'ailes ; de nuit, phares d'atterrissage (ou feux de navigation) allumés et éteints <b>deux fois</b>. Pas de signal = pas compris.</li></ul>
<h3>Signaux sol-air</h3>
<dl>
<dt>Survivants</dt><dd><b>V</b> besoin d'assistance · <b>X</b> besoin d'assistance médicale · <b>N</b> non · <b>Y</b> oui · <b>flèche</b> nous partons dans cette direction</dd>
<dt>Équipes de recherche</dt><dd><b>LLL</b> opération terminée · <b>LL</b> tout le monde retrouvé · <b>++</b> une partie retrouvée · <b>XX</b> impossible de continuer, retour · <b>NN</b> rien trouvé, on continue</dd>
</dl>
<h3>Colis largués (rubans)</h3>
<p><b>Rouge</b> médical · <b>Bleu</b> vivres et eau · <b>Jaune</b> couvertures et vêtements · <b>Noir</b> matériel divers.</p>
<h3>Fréquences</h3>
<p>121,5 MHz (VHF) · 243 MHz (UHF) · 2182 kHz (maritime HF) · 406 MHz (balises de détresse, qui émettent aussi sur 121,5). Navires côtiers : VHF canal 16.</p>`,
bank:[
{q:"Le service SAR d'un État contractant est assuré :",c:["24 h sur 24","Pendant les heures d'ouverture de la FIR","Pendant les heures de vol commercial","Du lever au coucher du soleil"],why:"Et quelle que soit la nationalité de l'aéronef."},
{q:"Signal sol-air des survivants « X » :",c:["Besoin d'assistance médicale","Besoin d'assistance","Non","Nous partons dans cette direction"],why:"V = besoin d'assistance."},
{q:"Signal sol-air des survivants « V » :",c:["Besoin d'assistance","Besoin d'assistance médicale","Oui","Opération terminée"],why:"X = assistance médicale."},
{q:"De nuit, pour indiquer qu'un signal au sol a été compris :",c:["Allumer et éteindre deux fois les phares d'atterrissage","Battre des ailes","Tourner en rond au-dessus","Passer au ras du sol"],why:"De jour : battement d'ailes. Faute de phares : feux de navigation."},
{q:"Avion 1 arrive le premier mais ne peut joindre le RCC ; avion 2 le peut ; avion 3 (SAR) arrive en dernier. Qui dirige ?",c:["L'avion 1, puis l'avion 2 par accord mutuel, puis l'avion 3 à son arrivée","L'avion 1 jusqu'au bout","L'avion 3 seulement","L'avion 2 dès son arrivée, sans accord"],why:"Le premier sur place dirige jusqu'au premier avion SAR, avec passation possible à un avion qui communique."},
{q:"Signal des équipes de recherche « LLL » :",c:["Opération terminée","Tout le personnel retrouvé","Rien trouvé, on continue","Retour à la base"],why:"LL = tout le monde retrouvé ; NN = rien trouvé."},
{q:"La phase de détresse s'appelle :",c:["DETRESFA","ALERFA","INCERFA","MAYDAY"],why:"INCERFA incertitude, ALERFA alerte, DETRESFA détresse."},
{q:"Un colis largué avec un ruban bleu contient :",c:["Des vivres et de l'eau","Du matériel médical","Des couvertures et vêtements","Du matériel divers"],why:"Rouge médical, jaune couvertures, noir divers."},
{q:"Pour diriger un navire vers une détresse, l'avion :",c:["Tourne autour, coupe sa route devant lui à basse hauteur en battant des ailes, puis part dans la direction à suivre","Coupe son sillage derrière lui en battant des ailes","Lance des fusées rouges","Fait clignoter ses feux de navigation trois fois"],why:"Couper le sillage derrière = assistance plus nécessaire."},
{q:"Fréquence de détresse maritime HF que veillent les navires :",c:["2182 kHz","121,5 MHz","243 MHz","406 MHz"],why:"En côtier : VHF FM canal 16."},
{q:"Les régions SAR doivent :",c:["Ne pas se chevaucher et coïncider si possible avec les FIR","Se chevaucher pour assurer la redondance","Coïncider avec les frontières nationales","Être définies par l'OACI"],why:"Un RCC par région SAR."}
]});

/* ================= 25. Sûreté ================= */
B.push({id:'010-25',title:'25 · Sûreté',
memo:`
<h3>Cadre</h3>
<ul><li><b>Annexe 17</b> : sûreté (protection contre les actes d'intervention illicite).</li>
<li>Objectif premier : la sécurité des passagers, équipages, personnel au sol et du public.</li>
<li>Chaque État : programme national de sûreté de l'aviation civile, autorité désignée, comités de sûreté d'aéroport, copie à l'OACI. Exploitants : programme de sûreté écrit (vérifié aussi chez le partenaire en code share).</li></ul>
<h3>Définitions</h3>
<dl>
<dt>Côté piste (airside)</dt><dd>aire de mouvement et zones à accès contrôlé</dd>
<dt>Zone de sûreté à accès réglementé</dt><dd>partie du côté piste à risque prioritaire : salles d'embarquement après filtrage, tri bagages, fret, traiteur…</dd>
<dt>Inspection-filtrage</dt><dd>détecter armes, explosifs, objets dangereux</dd>
<dt>Bagage non identifié</dt><dd>non récupéré ni rattaché à un passager</dd>
</dl>
<h3>Mesures préventives</h3>
<ul><li>Passagers filtrés jamais mélangés avec des non filtrés ; sinon nouveau filtrage avant l'embarquement.</li>
<li>Bagage d'un passager absent : pas transporté, sauf s'il fait l'objet d'autres contrôles et est rangé à part.</li>
<li>Personnes armées en service : autorisation spéciale ; le commandant connaît leur nombre et leurs places.</li>
<li>Expulsés et personnes sous escorte : exploitant et commandant informés ; embarqués <b>avant</b> les autres passagers.</li>
<li>Fret et courrier : filtrage, agents habilités et chargeurs connus, contrôle d'accès.</li>
<li>Porte du poste : verrouillable, de l'intérieur seulement. À bord : liste de fouille anti-bombe et emplacement de moindre risque.</li></ul>
<h3>Intervention illicite en vol</h3>
<ul><li>Transpondeur <b>7500</b> ; prévenir les ATS si possible.</li>
<li>Sinon : rester sur la route et au niveau assignés jusqu'à pouvoir prévenir ou être sous couverture radar.</li>
<li>Si on doit quitter route ou niveau sans contact : diffuser sur 121,5, appliquer les procédures régionales ; à défaut, voler à un niveau décalé de <b>1000 ft au-dessus du FL290</b>, <b>500 ft en dessous</b>.</li>
<li>L'État où l'avion se pose le retient au sol, sauf devoir supérieur de protéger des vies.</li>
<li>Après l'acte : le commandant fait un rapport sans délai à l'autorité locale.</li></ul>`,
bank:[
{q:"L'annexe OACI consacrée à la sûreté est :",c:["L'Annexe 17","L'Annexe 9","L'Annexe 13","L'Annexe 2"],why:"Annexe 9 : facilitation ; Annexe 13 : enquêtes."},
{q:"Objectif premier des États en matière de sûreté :",c:["La sécurité des passagers, de l'équipage, du personnel au sol et du public","La protection des aéronefs","La régularité des vols","La protection du fret"],why:"Avant les biens et la régularité."},
{q:"Des passagers filtrés ont été mélangés à des personnes non filtrées. Il faut :",c:["Filtrer à nouveau passagers et bagages cabine avant l'embarquement","Informer le commandant de bord","Fouiller l'avion","Rien si le mélange a duré moins de 10 minutes"],why:"Aucun contact n'est permis après l'inspection-filtrage."},
{q:"Les expulsés et personnes sous escorte embarquent :",c:["Avant les autres passagers","Après les autres passagers","En même temps que les autres","Au choix de l'escorte"],why:"Le commandant et l'exploitant sont informés."},
{q:"Sans procédure régionale, un avion détourné qui quitte son niveau au-dessus du FL290 sans contact ATS vole à un niveau décalé de :",c:["1000 ft","500 ft","2000 ft","300 ft"],why:"500 ft en dessous du FL290."},
{q:"La porte du poste de pilotage doit être verrouillable :",c:["De l'intérieur seulement","De l'extérieur seulement","Des deux côtés","Par le chef de cabine"],why:"Annexe 6."},
{q:"Un avion victime d'une capture illicite se pose dans un État. Cet État :",c:["Le retient au sol, sauf si la protection de vies humaines impose son départ","Doit le laisser repartir immédiatement","Le renvoie vers l'État d'immatriculation","Le confisque"],why:"Avec consultation de l'État de l'exploitant si possible."},
{q:"Le bagage d'un passager qui n'est pas à bord :",c:["N'est pas transporté, sauf contrôles supplémentaires et rangement à part","Est toujours transporté","Est détruit","Est transporté en cabine"],why:"Rapprochement passagers-bagages."},
{q:"Le commandant de bord doit connaître, pour des agents armés à bord :",c:["Leur nombre et leurs places","Seulement leur présence","Le type de leurs armes","Leur nationalité"],why:"Leur transport nécessite une autorisation spéciale des États concernés."},
{q:"Après un acte d'intervention illicite, le commandant :",c:["Fait un rapport sans délai à l'autorité locale désignée","Fait un rapport à l'OACI sous 10 jours","Informe uniquement l'exploitant","N'a aucune obligation de rapport"],why:"Annexe 6."}
]});

/* ================= 26. Enquêtes accidents et incidents ================= */
B.push({id:'010-26',title:'26 · Enquêtes accidents',
memo:`
<h3>Cadre</h3>
<ul><li><b>Annexe 13</b>. En Europe : règlement (UE) 996/2010 (qui a remplacé la directive 94/56 citée dans le manuel) ; comptes rendus d'événements : règlement 376/2014 (ex-directive 2003/42).</li>
<li>Seul objectif : la <b>prévention</b> ; jamais d'attribution de faute ou de responsabilité.</li></ul>
<h3>Accident</h3>
<p>Entre l'embarquement d'une personne avec l'intention de voler et le débarquement de tous, si :</p>
<ul><li>une personne est tuée ou <b>grièvement blessée</b> (à bord, par contact avec l'avion ou une pièce détachée, ou par le souffle des réacteurs) — sauf causes naturelles, blessures auto-infligées ou infligées par autrui, passagers clandestins ;</li>
<li>ou l'aéronef subit des dommages qui altèrent sa résistance, ses performances ou son comportement et exigent une grosse réparation — sauf dommages limités au moteur, capots, hélices, saumons, antennes, pneus, freins, carénages, petites bosses ou perforations ;</li>
<li>ou l'aéronef est disparu ou inaccessible.</li></ul>
<h3>Définitions</h3>
<dl>
<dt>Incident</dt><dd>événement autre qu'un accident qui compromet ou pourrait compromettre la sécurité</dd>
<dt>Incident grave</dt><dd>un accident a failli se produire ; ne diffère de l'accident que par le résultat (quasi-collision, CFIT évité de justesse, feu même éteint, oxygène de secours de l'équipage, incapacité d'un pilote, urgence carburant, sortie de piste…)</dd>
<dt>Blessure grave</dt><dd>hospitalisation de plus de <b>48 h</b> commençant dans les 7 jours ; fracture (sauf doigts, orteils, nez) ; déchirure avec hémorragie grave ou lésion nerf/muscle/tendon ; organe interne ; brûlure 2e ou 3e degré ou plus de 5 % du corps ; exposition à des substances infectieuses ou des radiations</dd>
</dl>
<h3>Qui enquête</h3>
<ul><li>L'<b>État d'occurrence</b> ouvre l'enquête. Hors de tout territoire, ou lieu inconnu : l'<b>État d'immatriculation</b>. Si l'État d'occurrence refuse : immatriculation ou exploitant.</li>
<li>Représentés de droit : États d'immatriculation, de l'exploitant, de conception, de construction ; tout État ayant fourni information ou experts ; un État dont des ressortissants ont été tués ou blessés peut nommer un expert.</li>
<li>OACI notifiée si masse maximale &gt; <b>2250 kg</b> ; rapport final à l'OACI si &gt; <b>5700 kg</b>.</li>
<li>UE : organisme d'enquête permanent et indépendant ; rapport final publié si possible sous <b>12 mois</b>, avec recommandations de sécurité.</li></ul>`,
bank:[
{q:"Seul objectif d'une enquête accident :",c:["Prévenir les accidents et incidents futurs","Établir les responsabilités","Aider les procédures judiciaires","Déterminer les indemnisations"],why:"Jamais d'attribution de faute."},
{q:"Qui ouvre l'enquête sur un accident survenu sur le territoire d'un État contractant ?",c:["L'État d'occurrence","L'État d'immatriculation","L'OACI","L'État de l'exploitant"],why:"L'État d'immatriculation enquête si l'accident a lieu hors de tout territoire."},
{q:"Accident en haute mer, hors de tout territoire. L'enquête est ouverte par :",c:["L'État d'immatriculation","L'État le plus proche","L'OACI","L'État de construction"],why:"Idem si le lieu ne peut être déterminé."},
{q:"Une blessure est grave si l'hospitalisation dure plus de :",c:["48 h, commençant dans les 7 jours","24 h, commençant dans les 48 h","72 h, commençant dans les 10 jours","7 jours"],why:"Ou fracture, brûlure 2e/3e degré, organe interne…"},
{q:"Une fracture simple du nez lors d'un événement est :",c:["Exclue de la définition de blessure grave","Une blessure grave","Toujours un accident","Un incident grave"],why:"Doigts, orteils et nez sont exclus."},
{q:"Différence entre un accident et un incident grave :",c:["Uniquement le résultat","La gravité de la faute","Le nombre de personnes à bord","La phase de vol"],why:"L'incident grave est un accident qui a failli se produire."},
{q:"Dommages limités à l'hélice et aux saumons d'aile, sans blessé :",c:["Pas un accident au sens de l'Annexe 13","Un accident","Un incident grave dans tous les cas","Un acte d'intervention illicite"],why:"Hélices, saumons, antennes, pneus, freins, carénages sont exclus."},
{q:"L'OACI est notifiée d'un accident si la masse maximale de l'aéronef dépasse :",c:["2250 kg","5700 kg","1000 kg","10 000 kg"],why:"Rapport final envoyé à l'OACI au-delà de 5700 kg."},
{q:"Feu en cabine éteint par l'équipage, sans blessé ni dommage majeur :",c:["Un incident grave","Un accident","Un simple incident","Une irrégularité d'exploitation"],why:"Feu ou fumée, même éteint, figure dans les exemples d'incidents graves."},
{q:"Sont représentés de droit à une enquête :",c:["Les États d'immatriculation, de l'exploitant, de conception et de construction","Seulement l'État d'immatriculation","Seulement l'État d'occurrence et l'OACI","Les assureurs"],why:"Plus les États ayant fourni information ou experts."},
{q:"Un passager clandestin caché dans le train d'atterrissage est blessé. Au sens de l'Annexe 13 :",c:["Ce n'est pas un accident à ce titre","C'est un accident","C'est un incident grave","C'est un acte d'intervention illicite"],why:"Les blessures des clandestins cachés hors des zones passagers sont exclues."}
]});

LI.register({id:'010',code:'010',kind:'atpl',title:'Droit aérien',
 intro:"Air Law : conventions internationales, licences, règles de l'air, procédures, espaces, services ATS, aérodromes. Une fiche et des QCM par chapitre du manuel.",
 blocks:B});
})();
