/* Learning IFR — ATPL 010 Droit aérien (Air Law)
   Fiches et questions rédigées à partir du manuel Oxford ATPL « Air Law » (édition 2014, programme EASA).
   Fiches en français avec les termes anglais de l'examen entre parenthèses. Questions originales (pas celles du manuel).
   Attention : certaines valeurs ont pu évoluer depuis 2014 (SERA, Part-FCL) ; l'examen suit les LO EASA en vigueur. */
(function(){
const B=[];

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

LI.register({id:'010',code:'010',kind:'atpl',title:'Droit aérien',
 intro:"Air Law : conventions internationales, licences, règles de l'air, procédures, espaces, services ATS, aérodromes. Une fiche et des QCM par chapitre du manuel.",
 blocks:B});
})();
