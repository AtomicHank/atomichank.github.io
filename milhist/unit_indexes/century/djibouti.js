"use strict";
(()=>{
  const {R,G}=window.Century;
  const guard=["Djibouti · governor’s guard order of 2 June 1910, articles 1–2","https://djibouti.frontafrique.org/?ID=149&posID=137&toDo=docs"];
  const initial=["Journal officiel · first Somali recruitment order","https://www.journalofficiel.dj/texte-juridique/arrete-n-24-230-1916-relalif-au-recrutement-des-indigenes-somalis-desirant-contracter-des-engagements-dans-un-corps-de-troupes-jour-la-duree-de-la-guerre/"];
  const somali=["1er bataillon de tirailleurs somalis · service, strength and lineage","https://fr.wikipedia.org/wiki/1er_bataillon_de_tirailleurs_somalis"];
  const station=["Djibouti · militia reorganisation, articles 4–6, Gazette No. 438","https://www.journalofficiel.dj/texte-juridique/decret-n-02-438-4933-reorganisation-de-la-milice-indigene-de-la-cote-francaise-des-somalis/"];
  const camels=["Djibouti · Order 1116 establishing two camel platoons","https://www.journalofficiel.dj/texte-juridique/arrete-n-1116-portant-creation-de-deux-pelotons-meharistes-et-suppression-de-la-milice-indigene/"];
  const force=["Côte française des Somalis · garrison and campaign history","https://fr.wikipedia.org/wiki/R%C3%A9giment_de_tirailleurs_s%C3%A9n%C3%A9galais_de_la_C%C3%B4te_fran%C3%A7aise_des_Somalis"];
  const troops=["Revue historique des armées · French forces in Djibouti before World War II","https://www.persee.fr/doc/rharm_0035-3299_1971_num_27_3_9143?pageId=T2_22"];
  const reg=["L’Ancre d’Or · 5e RIAOM and the 57e RIAOM succession","https://www.troupesdemarine-ancredor.org/fnaom/Regiments/Fichiers/14-5RIAOM.pdf#page=2"];
  const origins=["La Nation · formation of the Armée nationale de Djibouti","https://www.lanation.dj/celebration-du-42eme-anniversaire-des-fad-sous-le-double-signe-du-progres-et-de-lunite/"];
  const creation=["French Senate · army strengths at independence","https://www.senat.fr/rap/1978-1979/i1978_1979_0268.pdf#page=4"];
  const legion=["13e DBLE · Djibouti garrison, company changes and deployments","https://www.histoiredumonde.net/13e-demi-brigade-de-Legion-etrangere-13eDBLE.html"];
  const dia=["US Defense Intelligence Agency · Djibouti and French forces","https://www.dia.mil/FOIA/FOIA-Electronic-Reading-Room/FileId/238464/#page=112"];
  const senate=["French Senate · French forces in Djibouti, 1990–91 session","https://www.senat.fr/rap/1990-1991/i1990_1991_0085_03_46.pdf#page=90"];
  const peace=["University of Notre Dame · Djibouti peace agreement and military reform","https://peaceaccords.nd.edu/accord/accord-de-paix-et-de-la-reconciliation-nationale"];
  const demob=["World Bank · Djibouti, strength and demobilisation figures","https://documents1.worldbank.org/curated/en/796931468028782546/pdf/multi0page.pdf#page=2"];
  const early="colonial",war="world-war-i",inter="interwar",ww="world-war-ii",post="transition",ind="independence",late="regional";
  function returnCard(kind,short,title,roll,note){
    return {kind,level:"co",short,title,roll,note};
  }
  const tally=(id,label,n,scale,note)=>returnCard("inf",id,label,[["Personnel",n,"soldier",scale]],note);
  R(early,1910,"BI","Brigade de gardes indigènes · founding establishment","guards","list","Djibouti",
    "The governor created a guard force for internal policing. Article 2 specifies thirteen colonial infantry officers and NCOs, eighteen detached tirailleurs and two hundred local guards. Its 231 authorised posts were much smaller than a field brigade.",[guard],[
      G("Colonial infantry cadre",[returnCard("hq","HQ","Command and administration",[["Captain",1,"officer"],["Junior officers",2,"officer"],["NCOs",10,"rifle"]],"The ten NCOs included three responsible for accounts.")],"hq"),
      G("Guards",[returnCard("guards","T","Tirailleur cadre",[["Sergeants",4,"rifle"],["Corporals",12,"rifle"],["Buglers",2,"rifle"]],"The government detached these eighteen men from the tirailleurs."),
        returnCard("guards","G","Local guard",[["First and second class guards",200,"rifle"]],"The order groups both classes together.")],"guards")
    ],"2 June 1910");
  R(war,1915,"S","First Somali rifle company","inf","co","French Somaliland",
    "The administration formed an initial company in February 1915. It disbanded the following year, when a larger recruitment drive supplied the new battalion.",[somali,initial],[
      G("Local troops",["inf|co|S|Compagnie de tirailleurs somalis"])
    ],"22 February 1915");
  R(war,1916,"1","1er bataillon de tirailleurs somalis · formation","inf","bn","Majunga and Fréjus",
    "Recruits from French Somaliland assembled at Majunga in Madagascar on 11 May as the 6th Somali March Battalion. The unit took its new title at Fréjus in June. Its initial assignment was rear-area work.",[somali],[
      G("French expeditionary forces",["inf|bn|1|1st Somali Tirailleur Battalion|Former 6e bataillon de marche somali"])
    ],"10 June 1916");
  R(war,1916,"1","Douaumont · cited rifle companies","inf","bn","Verdun, France",
    "The battalion fought alongside the Régiment d’infanterie coloniale du Maroc. Its 2nd and 4th companies received army-level citations. This selection identifies the two cited companies.",[somali],[
      G("1st Somali Battalion",["inf|co|2|2nd Company","inf|co|4|4th Company"])
    ],"24 October 1916");
  R(war,1916,"1","1st Somali Battalion · supporting weapons","inf","bn","Fréjus and Saint-Raphaël",
    "The December reorganisation added a machine-gun company and a platoon of 37 mm guns as the unit converted to a combat battalion.",[somali],[
      G("New supporting arms",["mg|co|MG|Machine-gun company","art|list|37|37 mm gun platoon"],"mg")
    ],"December 1916");
  R(inter,1919,"1","Somali battalion · return before dissolution","inf","bn","France",
    "The 1 January return counted 835 men after initial demobilisation. The unit dissolved on 23 January. Its remaining personnel formed two companies for Madagascar. The figures follow the origin categories in the return.",[somali],[
      G("Personnel return",[returnCard("inf","1","1st Somali Battalion · 835 men",[["Somali",526,"rifle",2],["Comorian",209,"rifle"],["Yemeni",70,"rifle"],["Abyssinian",30,"rifle"]],"The first row uses a scale of two men per figure. All other rows show one man per figure.")])
    ],"1 January 1919");
  R(inter,1933,"M","Militia · foot brigade and camel platoon","police","list","French Somaliland",
    "Articles 4–6 put a colonial infantry captain in charge. The order assigns six European cadre and 180 local personnel to the foot brigade, with a further 52 personnel in the camel platoon. The captain appears separately.",[station],[
      G("Militia command",["hq|list|C|Captain commanding the militia"],"hq"),
      G("Foot brigade",[returnCard("guards","B","Foot brigade · 186 personnel",[["European cadre",6,"officer"],["Local warrant officer and NCOs",7,"rifle"],["Corporals",16,"rifle"],["Guards",157,"rifle"]],"The European cadre included one officer and five NCOs.")],"guards"),
      G("Camel platoon",[returnCard("cav","M","Peloton méhariste · 52 personnel",[["Specialist NCOs",2,"rifle"],["Local sergeants",2,"rifle"],["Corporals",4,"rifle"],["Riders",44,"rifle"]],"The order gives personnel by rank but omits the number of mounts.")],"cav")
    ],"Gazette of 31 May 1933");
  R(inter,1934,"C","Tirailleur company of French Somaliland","inf","co","Djibouti",
    "A company dispatched in 1933 took the name of the territory on 1 January 1934. The militia and camel patrols remained distinct from the army company.",[force,station],[
      G("Colonial infantry",["inf|co|C|Compagnie de tirailleurs sénégalais de la Côte française des Somalis"])
    ],"1 January 1934");
  R(inter,1935,"CFS","Côte française des Somalis regiment · first establishment","inf","reg","Djibouti",
    "France expanded the garrison as tension with Italy increased. The first regimental establishment combined two battalions with a battery, an armoured-car platoon and engineers.",[force,troops],[
      G("Tirailleurs",["inf|bn|I|I Battalion","inf|bn|II|II Battalion"]),
      G("Supporting arms",["art|co|A|Colonial artillery battery","recon|list|R|Armoured car platoon","pioneer|list|G|Engineer elements"],"support")
    ],"September 1935");
  R(inter,1938,"CFS","Garrison and West African reinforcements","inf","list","Djibouti",
    "The regiment had contracted to one local battalion in 1937. A march battalion from the 8e RTS joined the garrison in 1938 as France reinforced the territory.",[force,troops],[
      G("Selected battalions",["inf|bn|CFS|Territorial tirailleur battalion","inf|bn|8|March battalion · 8e RTS"])
    ]);
  R(ww,1939,"CFS","RTS de la Côte française des Somalis · mobilisation","inf","reg","French Somaliland",
    "The September roster counts seven infantry battalions, a company with twelve Renault FT tanks and a platoon with six armoured cars. Letters distinguish the battalions where the account omits their individual numbers.",[force,troops],[
      G("Tirailleur battalions",[..."ABCDEFG"].map(s=>`inf|bn|${s}|Tirailleur battalion ${s}`)),
      G("Armoured elements",[{kind:"armor",level:"co",short:"FT",title:"Renault FT tank company",tanks:12,vehicle:"ft",note:"Twelve Renault FT tanks. The division into platoons is illustrative."},"recon|list|AC|Armoured car platoon · six vehicles"],"armor")
    ],"September 1939");
  R(ww,1940,"M","Two camel platoons under the governor","cav","list","French Somaliland",
    "Order 1116 replaced the territorial militia with two camel platoons. The head of the military cabinet inspected both. The governor retained authority over their strengths.",[camels],[
      G("Pelotons méharistes",["cav|list|A|Camel platoon A","cav|list|B|Camel platoon B"],"cav")
    ],"16 December 1940","vichy");
  R(ww,1943,"CFS","French Somaliland · march battalions","inf","list","Djibouti",
    "The territory rallied to Free France in December 1942. The former Free French detachment became the Somali garrison battalion in January. Three Senegalese tirailleur battalions then received march numbers from February through April.",[force,somali],[
      G("Somali troops",["inf|bn|S|Bataillon somali de souveraineté"]),
      G("March battalions",[1,2,4].map(n=>`inf|bn|${20+n}|Bataillon de marche No. ${20+n}|Former CFS tirailleur battalion No. ${n}`))
    ],"January–April 1943","free-france");
  R(ww,1944,"S","Somali battalions · garrison and expeditionary force","inf","list","Djibouti and Sousse",
    "The garrison battalion raised a separate march battalion on 16 May. The latter received the First World War battalion’s colours in August and assembled at Sousse in September.",[somali],[
      G("Somali battalions",["inf|bn|S|Bataillon somali de souveraineté · Djibouti","inf|bn|M|Bataillon de marche somali · Sousse"])
    ],"May–September 1944");
  R(ww,1945,"AEF","Régiment d’Afrique-Équatoriale française et Somalie","inf","reg","Royan and Pointe de Grave, France",
    "The Somali march battalion joined two Equatorial African battalions in February. All three fought on the Atlantic coast. The April strength of 860 covers only the Somali battalion.",[somali],[
      G("March battalions",["inf|bn|14|Bataillon de marche No. 14","inf|bn|15|Bataillon de marche No. 15","inf|bn|S|Bataillon de marche somali"]),
      G("Somali return",[returnCard("inf","S","Somali battalion strength",[["Personnel",860,"rifle",5]],"Each figure represents five men in the battalion shown above.")])
    ],"April 1945");
  R(post,1946,"CFS","Postwar garrison · Somali traditions company","inf","bn","Djibouti",
    "In June the mixed Senegalese and Malagasy battalion became the territorial tirailleur battalion. The separate Somali garrison battalion contracted to a company in August and entered the territorial battalion.",[force,somali],[
      G("Bataillon de tirailleurs sénégalais de la CFS",["inf|co|S|Compagnie somalie · traditions company"])
    ],"1 August 1946");
  R(post,1948,"CFS","Motorisation and the Madagascar detachment","motor","list","Djibouti and Madagascar",
    "The home battalion became a semi-motorised formation in October. The Somali company had left for Madagascar in 1947 and served with Reinforcement Battalion No. 3 from July 1948 to October 1949.",[force,somali],[
      G("Home garrison",["motor|bn|CFS|Autonomous semi-motorised colonial infantry battalion"],"motor"),
      G("Madagascar",["inf|co|S|Somali company · reinforcement battalion No. 3"])
    ],"October 1948");
  R(post,1958,"S","Somali company · marine infantry conversion","inf","co","Madagascar",
    "The Somali traditions company received an autonomous marine infantry designation in December 1958. It became the 3rd Company of the 12e BIMa in November 1960.",[somali],[
      G("Company lineage",["inf|co|1|1re compagnie autonome d’infanterie de marine"])
    ],"1 December 1958");
  R(post,1969,"5","5e régiment interarmes d’outre-mer","inf","reg","Djibouti",
    "The 57e RIAOM had served here since January 1965. Its redesignation as the 5e RIAOM preserved the local garrison and the traditions of the Somali battalion. The combined arms regiment’s internal chart is illustrative.",[reg,["5e RIAOM · succession in Djibouti","https://fr.wikipedia.org/wiki/5e_r%C3%A9giment_interarmes_d%27outre-mer"]],[
      G("Garrison",["inf|reg|5|5e RIAOM · former 57e RIAOM"])
    ],"1 November 1969");
  R(ind,1977,"AND","Armée nationale de Djibouti · independence","army","list","Djibouti",
    "Djibouti founded its national army in June, shortly before independence. The French Senate counted 1,500 personnel on 27 June. French forces remained a separate command.",[origins,creation],[
      G("National army",[tally("AND","Army strength at independence",1500,10,"Each figure represents ten soldiers of the national army.")])
    ],"27 June 1977");
  R(ind,1979,"13","13e demi-brigade de Légion étrangère · garrison change","inf","reg","Djibouti and Arta",
    "The French disbanded the 4th Company and handed its Hol Hol post to Djibouti’s army. The Foreign Legion retained the companies and squadron shown here, including a rotating parachute company at Arta.",[legion,["13e DBLE · 2e compagnie de travaux","https://www.legia-cudzoziemska.pl/jednostki-13dble-fr.html"]],[
      G("13e DBLE",["hq|co|HQ|Command, support and services company","inf|co|3|3rd Infantry Company","pioneer|co|2|2e compagnie de travaux","recon|co|R|Reconnaissance squadron"]),
      G("Arta",["airborne|co|P|Rotating company · 2e REP"],"airborne")
    ],"1979","fr");
  R(ind,1984,"AND","National army · headquarters and field forces","army","list","Djibouti",
    "The US survey estimates 2,600 army personnel. It places the parachute company and armoured squadron under headquarters. The army inventory included twenty Panhard AML armoured cars, without a squadron allocation.",[dia],[
      G("Army headquarters",["hq|list|HQ|General headquarters and staff","airborne|co|P|Parachute company","recon|co|B|Armoured squadron"],"hq"),
      G("Field forces",["inf|co|I|Commando intervention company","inf|list|F|Frontier commando group","police|list|G|Gendarmerie group"])
    ],"1984–85 survey");
  R(ind,1984,"FR","French ground forces in Djibouti","army","list","Djibouti",
    "The same survey lists 3,800 French ground personnel separately. The two artillery diagrams illustrate an even distribution of the sixteen howitzers in the return. The reported equipment also included 33 AMX-13 light tanks and eleven armoured reconnaissance vehicles.",[dia],[
      G("Infantry",[..."ABC"].map(s=>`inf|co|${s}|Infantry company ${s}`)),
      G("Armour",["armor|co|A|Armoured squadron A","armor|co|B|Armoured squadron B"],"armor"),
      G("Artillery",["A","B"].map(s=>({kind:"art",level:"co",short:s,title:`Howitzer battery ${s}`,pieces:8,note:"Illustrative allocation of eight of the sixteen howitzers."})),"art")
    ],"1984–85 survey","fr");
  R(late,1990,"FR","French garrison · army and support commands","army","list","Djibouti",
    "The French Senate report identifies two principal combat formations plus army aviation and support units. The diagrams illustrate each formation’s role. Their exact internal organisation is unspecified.",[senate],[
      G("Ground combat forces",["inf|reg|5|5e régiment interarmes d’outre-mer","inf|reg|13|13e demi-brigade de Légion étrangère","air|list|A|Army light aviation detachment"]),
      G("Support units",["support|bn|10|10th Command and Support Battalion","support|list|C|Commissariat group","support|list|M|Equipment support detachment"],"support")
    ],"1990–91 session","fr");
  R(late,1991,"DJ","Government forces at the outbreak of war","army","list","Djibouti",
    "The World Bank estimates 4,500 personnel in the army and national police combined before mobilisation. The total excludes French forces and gives no division by service.",[demob],[
      G("Government forces",[tally("DJ","Army and national police",4500,25,"Each figure represents twenty-five personnel in the combined return.")])
    ],"Prewar estimate, 1991");
  R(late,1994,"DJ","Government forces · wartime expansion","army","list","Djibouti",
    "The World Bank estimates a combined army and national police strength of 17,000 by the end of the main fighting. The government began demobilising personnel before the 1994 agreement.",[demob,peace],[
      G("Mobilised government forces",[tally("DJ","Army and national police",17000,100,"Each figure represents one hundred personnel in the wartime estimate.")])
    ],"1993–94 estimate");
  R(late,1995,"AND","Integration of former FRUD personnel","army","list","Hol Hol camp",
    "A November ceremony marked the entry of former FRUD fighters into the national army under the peace agreement. The account identifies officers and NCOs among them without a full strength return.",[peace],[
      G("National integration",["inf|list|A|Armée nationale de Djibouti","inf|list|F|Former FRUD personnel entering the army"])
    ],"November 1995");
  R(late,2000,"13","13e DBLE · rotating infantry company","inf","co","Djibouti",
    "The garrison replaced its permanent 3rd Infantry Company with one rotating company. The 2e REI and 2e REP supplied successive contingents.",[legion],[
      G("13e DBLE",["inf|co|R|Rotating company · 2e REI or 2e REP"])
    ],"2000","fr");
  R("colonial",1912,"BG","Brigade indigène · Obock and police duties","police","list","Obock and Djibouti",
    "Decision 133 assigned annual allowances of 300 francs each to two NCO posts. The order distinguishes the detachment commander from the instructor who trained police askaris.",
    [["Journal officiel · decision 133 of 27 March 1912, articles 1–3","https://www.journalofficiel.dj/texte-juridique/decision-n-133-allouant-a-deux-sous-officiers-de-la-brigade-indigene-diverses-indemnites-annuelles/"]],[
      G("Brigade appointments",[{"kind":"police","level":"co","short":"O","title":"Obock detachment","roll":[["NCO commanding",1,"rifle"]],"note":"","companyRoll":false},
        {"kind":"train","level":"co","short":"I","title":"Police training","roll":[["NCO instructor",1,"rifle"]],"note":"","companyRoll":false}],"police")
    ],"1 April 1912");
})();
