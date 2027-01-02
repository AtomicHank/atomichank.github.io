"use strict";
(()=>{
  const {R,G}=window.Century;
  const second=["2e régiment de tirailleurs malgaches · 1908 and 1913 station lists","https://fr.wikipedia.org/wiki/2e_r%C3%A9giment_de_tirailleurs_malgaches"];
  const third=["3e RTM and 2e RMM · battalions and redesignations","https://fr.wikipedia.org/wiki/2e_r%C3%A9giment_mixte_de_Madagascar"];
  const coast=["Diégo-Suarez colonial infantry battalion · company posts","https://fr.wikipedia.org/wiki/Bataillon_d%27infanterie_coloniale_de_Di%C3%A9go-Suarez"];
  const south=["Malagasy Tirailleurs · the Tamatave and southern formations","https://fr.wikipedia.org/wiki/Bataillon_de_tirailleurs_malgaches_%28ancien_r%C3%A9giment_de_tirailleurs_malgaches%29"];
  const somali=["French Senate · Comorian troops in the Malagasy formations","https://www.senat.fr/rap/r13-149/r13-1491.html"];
  const aisne=["AEFE · Malagasy troops in the Aisne campaigns","https://aefe.gouv.fr/sites/default/files/asset/file/projet-tiraera-madagascar.pdf#page=3"];
  const front=["Musée de Tadio · Malagasy formations on the Western Front","https://www.tadio.org/wp-content/uploads/2022/04/2022-04-02-Ranaivo-complet-Musee-de-tadio.pdf#page=38"];
  const legion=["Foreign Legion Info · Madagascar, garrisons and reinforcements, 1947–51","https://foreignlegion.info/la-legion-a-madagascar-en-1947-1951/"];
  const comoros=["19e BIMa · Mixed Comorian Battalion stations","https://fr.wikipedia.org/wiki/19e_bataillon_d%27infanterie_de_marine"];
  const founding=["Le Monde · Madagascar constitutes its army, June 1960","https://www.lemonde.fr/archives/article/1960/06/11/madagascar-constitue-son-armee_2092887_1819218.html"];
  const nis=["National Intelligence Survey 62 · army organisation and stations, p. 6","https://upload.wikimedia.org/wikipedia/commons/1/1d/NATIONAL_INTELLIGENCE_SURVEY_62%3B_MALAGASY_REPUBLIC%3B_ARMED_FORCES_CIA-RDP01-00707R000200080037-7.pdf#page=12"];
  const dia=["US Defense Intelligence Agency · Malagasy army, overseas detachment and regions","https://www.dia.mil/FOIA/FOIA-Electronic-Reading-Room/FileId/238464/#page=271"];
  const forces=["US Defense Intelligence Agency · combat and service formations","https://www.dia.mil/FOIA/FOIA-Electronic-Reading-Room/FileId/238464/#page=272"];
  const study=["Library of Congress · Madagascar country study, armed forces","https://www.wildmadagascar.org/overview/loc/49-forces.html"];
  const table=["Library of Congress · security forces in 1994, table 8","https://tile.loc.gov/storage-services/master/frd/frdcstdy/in/indianoceanfivei00metz_0/indianoceanfivei00metz_0.pdf#page=382"];
  const colonial="colonial",w1="world-war-i",inter="interwar",ww="world-war-ii",post="transition",ind="independence",late="regional";
  const roll=(kind,short,title,rows,note,companyRoll=false)=>({kind,level:"co",short,title,roll:rows,note,companyRoll});
  const rifles=(n,kind="inf",name="Rifle company")=>Array.from({length:n},(_,i)=>`${kind}|co|${String.fromCharCode(i+65)}|${name} ${String.fromCharCode(i+65)}`);
  R(colonial,1905,"DS","Bataillon d’infanterie coloniale de Diégo-Suarez","inf","bn","Diégo-Suarez and Réunion",
    "A battalion detached from the 13e RIC became an independent formation. Three companies served in northern Madagascar. The fourth was across the Indian Ocean on Réunion.",[coast],[
      G("Madagascar",["inf|co|A|Camp d’Ambre · Joffreville","inf|co|B|Antsirane company B","inf|co|C|Antsirane company C"]),
      G("Detached company",["inf|co|D|Saint-Denis · Réunion"])
    ]);
  R(colonial,1905,"1","1er régiment de tirailleurs malgaches · Comorian company","inf","co","Diégo-Suarez",
    "The 1st Regiment included one company raised in the Comoros. The same formation appears on the Comoros pages under its recruiting territory.",[somali],[
      G("Selected company",["inf|co|C|Comorian rifle company"])
    ]);
  for(const [year,places] of [
    [1908,["Midongy","Ranomafana","Vondrozo","Fort-Dauphin","Ivohibe","Farafangana","Betroka","Ambovombe","Tamatave","Tamatave","Tamatave","Iakora"]],
    [1913,["Tamatave","Tamatave","Tamatave","Tamatave","Tuléar","Farafangana","Betroka","Midongy","Fort-Dauphin","Tsivory","Ambovombe","Ampanihy"]]
  ]){
    R(colonial,year,"2","2e régiment de tirailleurs malgaches · company stations","inf","reg","Tamatave and southern Madagascar",
      year===1908?"Regimental headquarters and Companies 9–11 served at Tamatave. The other nine companies occupied separate stations.":"The numbering had changed since 1908. Companies 1–4 now served with headquarters at Tamatave. Eight companies held other posts.",[second],[
        G("Regimental headquarters",["hq|list|HQ|État-major · Tamatave"],"hq"),
        G("Company stations",places.map((s,i)=>`inf|co|${i+1}|Company ${i+1} · ${s}`))
      ]);
  }
  R(w1,1914,"3","3e régiment de tirailleurs malgaches","inf","reg","Diégo-Suarez",
    "The regiment defended the naval base with three battalions of four companies each. Its strength fell to a single battalion later in the war.",[third],[
      G("Naval base garrison",["inf|reg|3|3e RTM|Three battalions with four companies each|3|4"])
    ]);
  R(w1,1917,"12","12e bataillon de tirailleurs malgaches · Chemin des Dames","inf","bn","Aisne, France",
    "The battalion fought at the Aviatik trench on 5 May. Comorians also served in its ranks. The battalion’s internal diagram is illustrative.",[aisne,front,somali],[
      G("Western Front",["inf|bn|12|12th Malagasy Tirailleur Battalion"])
    ],"5 May 1917");
  R(w1,1918,"12","12th Malagasy Battalion · Marne and Aisne","inf","bn","Rocourt, Dommiers and Terny-Sorny",
    "The battalion served with the Moroccan Division. Its 1918 engagements included Rocourt in May and June, Dommiers in July and Terny-Sorny in September.",[front,aisne],[
      G("Moroccan Division attachment",["inf|bn|12|12th Malagasy marching battalion"])
    ],"May–September 1918");
  R(inter,1926,"2","2e régiment mixte de Madagascar","inf","reg","Diégo-Suarez",
    "The former 3e RTM became a single battalion in June and combined with the colonial infantry battalion in July. Both battalions stayed at the northern naval base.",[third,coast],[
      G("Founding units",["inf|bn|T|Malagasy tirailleur battalion","inf|bn|C|Colonial infantry battalion"])
    ],"1 July 1926");
  R(inter,1926,"RT","Régiment de tirailleurs malgaches","inf","reg","Tamatave",
    "The former 2e RTM retained the tirailleur title without its number. The other regiments took mixed designations. Compare the earlier company rosters at Tamatave.",[second,south],[
      G("Tamatave garrison",["inf|reg|RT|Régiment de tirailleurs malgaches|Battalion arrangement is illustrative."])
    ],"1 June 1926");
  R(inter,1937,"BT","Bataillon de tirailleurs malgaches","inf","bn","Southern Madagascar",
    "Budget reductions cut the regiment to battalion strength. By 1939 the battalion occupied Fianarantsoa and stations in the south.",[south],[
      G("Southern garrison",["inf|bn|BT|Malagasy tirailleur battalion"])
    ],"1 June 1937");
  R(ww,1939,"RT","Mobilisation · Malagasy Tirailleur Regiment","inf","reg","Southern Madagascar",
    "The territorial battalion expanded to a two-battalion regiment on mobilisation. This change applied to the southern command.",[south],[
      G("Mobilised infantry",["inf|reg|RT|Régiment de tirailleurs malgaches|Two battalions|2"])
    ],"2 September 1939");
  R(ww,1940,"BT","Southern garrison · return to battalion strength","inf","bn","Southern Madagascar",
    "The southern regiment resumed its prewar battalion title and size in April. The 2nd Mixed Regiment in the north remained a separate force.",[south,third],[
      G("Territorial infantry",["inf|bn|BT|Bataillon de tirailleurs malgaches"])
    ],"1 April 1940");
  R(post,1947,"M","Madagascar garrison · mixed regiments and artillery","inf","list","Tananarive, Diégo-Suarez and Emyrne",
    "At the outbreak of the uprising each mixed regiment fielded three battalions. The units drew personnel from Madagascar, West Africa and the Comoros.",[legion],[
      G("Infantry",["inf|reg|1|1er RMM · Tananarive|Three battalions|3","inf|reg|2|2e RMM · Diégo-Suarez|Three battalions|3","inf|bn|BT|Bataillon de tirailleurs malgaches"]),
      G("Colonial artillery",["art|bn|DS|Diégo-Suarez group","art|bn|E|Emyrne group"],"art")
    ],"March 1947");
  R(post,1947,"DMA","Détachement motorisé autonome","motor","list","Tananarive region",
    "Lieutenant Colonel Farret commanded the combined detachment. Its infantry battalion had three Senegalese companies. The reconnaissance squadron had three armoured-car platoons.",[legion],[
      G("Motorised infantry",rifles(3,"motor","Senegalese company"),"motor","bn","BI"),
      G("Attached troops",["recon|co|R|Reconnaissance squadron · three platoons","art|co|A|Motorised artillery battery","pioneer|co|G|Engineer company","train|co|T|Transport company"],"support")
    ],"March 1947");
  R(post,1947,"6","6th Company · 2e bataillon parachutiste de choc","airborne","co","Madagascar",
    "Captain Geraud’s company arrived in April as part of the initial French reinforcement. The source gives its overall strength.",[legion],[
      G("Airborne reinforcement",[roll("airborne","6","6e compagnie",[["Company personnel",128,"rifle"]],"The return covers all company ranks.",true)],"airborne")
    ],"April 1947","fr");
  R(post,1947,"II","March battalion · 4e DBLEM","inf","bn","Tamatave",
    "Major Pierre Périn’s Foreign Legion battalion arrived from North Africa. Its command and base company supported three rifle companies. The separate roll counts the same battalion by rank.",[legion],[
      G("II Battalion",["hq|co|CB|Command and base company",...[4,5,6].map(n=>`inf|co|${n}|${n}e compagnie · fusiliers-voltigeurs`)]),
      G("Combined return",[roll("inf","II","Battalion personnel",[["Officers",20,"officer"],["NCOs",61,"rifle"],["Other ranks",456,"rifle",4]],"The four companies together numbered 537.")])
    ],"28 June 1947","fr");
  R(post,1950,"BCM","Bataillon comorien mixte · company garrisons","inf","bn","Manjakandriana, Majunga and Ramena-Orangea",
    "The battalion raised at Fort Duchesne included three Comorian companies and one Malagasy company. It took the number 19 in the marine infantry in 1958.",[comoros,somali],[
      G("Manjakandriana",["hq|co|HQ|Comorian command company","inf|co|1|Comorian combat company"]),
      G("Other posts",["inf|co|2|Comorian combat company · Majunga","inf|co|M|Malagasy combat company · Ramena-Orangea"])
    ]);
  R(ind,1960,"FA","Founding plan for the Malagasy armed forces","army","list","Tananarive, Majunga, Fianarantsoa and Tuléar",
    "The June announcement described a central command and three types of field unit. France prepared Camp Antony for the first Malagasy forces. The report gives no company totals by garrison.",[founding],[
      G("Planned arms",["hq|list|HQ|Central command","inf|list|I|Fusiliers-voltigeurs","airborne|list|P|Parachute troops","recon|list|R|Light vehicle reconnaissance","police|list|G|Gendarmerie"])
    ],"June 1960");
  for(const [n,station] of [[1,"Tananarive"],[2,"Fianarantsoa"]]){
    R(ind,1973,n,n===1?"1st Malagasy Interarms Regiment":"2nd Malagasy Interarms Regiment","inf","reg",station,
      "The army used regimental titles for battalion-sized formations. Both had four infantry companies. Letters distinguish the companies within each type."+ (n===1?" The first regiment also had two parachute companies, a motorised company and an armoured reconnaissance platoon.":""),[nis],[
        G("Infantry",rifles(4)),
        ...(n===1?[G("Mobile troops",["airborne|co|P1|Parachute company A","airborne|co|P2|Parachute company B","motor|co|M|Motorised infantry company","recon|list|R|Armoured reconnaissance platoon"],"airborne")]:[])
      ],"Early 1970s survey");
  }
  R(ind,1973,"S","Army engineers and services","support","list","Tananarive",
    "The engineering regiment had four companies, including one for heavy equipment. The services battalion combined supply, communications and administration.",[nis],[
      G("Engineer regiment",[...rifles(3,"pioneer","Engineer company"),"pioneer|co|H|Heavy equipment company"],"pioneer","reg","G"),
      G("Services battalion",["train|co|Q|Quartermaster company","signal|co|S|Signal company","support|co|A|Administration company"],"support","bn","S")
    ],"Early 1970s survey");
  R(ind,1981,"SE","Overseas detachment · Seychelles","inf","list","Seychelles",
    "The army sent a temporary detachment to support the Seychelles government in November. The survey identifies the contingent strength without a unit number.",[dia],[
      G("Deployed personnel",[roll("inf","SE","Malagasy detachment",[["Personnel",250,"soldier",2]],"One figure represents two personnel.")])
    ],"November 1981");
  R(ind,1984,"FA","Intervention forces and armour","army","list","Antananarivo and Diégo-Suarez",
    "The survey describes five battalion-sized combat regiments. It groups the infantry and airborne roles together. Estimated strengths are 750 per intervention regiment and 500 in the armoured regiment.",[dia,forces],[
      G("Intervention regiments",["inf|bn|A|Infantry and airborne regiment A","inf|bn|B|Infantry and airborne regiment B","aa|bn|AA|Air defence regiment","art|bn|A|Field artillery regiment"]),
      G("Armoured force",["armor|bn|B|Armoured regiment"],"armor")
    ],"1984–85 survey");
  R(ind,1984,"CS","Service and development forces","support","list","Antananarivo and the military regions",
    "The survey lists five development regiments and an engineer formation under civic action. These units had separate tasks from the army’s combat support organisations.",[dia,forces],[
      G("Combat support",["signal|bn|C|Communications regiment","support|bn|P|Administration and personnel regiment","support|bn|S|Combat support regiment","guards|bn|1|1st Presidential Security Regiment","pioneer|bn|G|Engineer regiment"],"support"),
      G("Development forces",[...[..."ABCDE"].map(s=>`pioneer|list|${s}|Development regiment ${s}`),"pioneer|list|G|Civic engineer regiment"],"pioneer")
    ],"1984–85 survey");
  R(late,1994,"FAP","People’s Armed Forces · ground formations","army","list","Madagascar",
    "The country study counts 20,000 army personnel in two battalion groups, three specialist regiments and seven construction regiments. Letters distinguish units in each reported category. Their subordinate layouts are illustrative.",[study,table],[
      G("Battalion groups",["inf|bn|A|Battalion group A","inf|bn|B|Battalion group B"]),
      G("Services",["pioneer|reg|G|Engineer regiment","signal|reg|S|Signals regiment","support|reg|T|Service regiment"],"support"),
      G("Construction",[..."ABCDEFG"].map(s=>`pioneer|reg|${s}|Construction regiment ${s}`),"pioneer")
    ]);
  R(late,1994,"AN","Aeronaval forces · branch strengths","airforce","list","Ivato and the coastal bases",
    "The aeronaval command divided its 1,000 personnel evenly between air and naval components. The air component had three squadrons. The naval inventory identifies one patrol boat and six amphibious craft.",[study,table],[
      G("Air component",[roll("airforce","A","Air personnel",[["Air component",500,"crew",5]],"All three squadrons and support staff."),"airforce|list|F|Fighter squadron","airforce|list|T|Transport squadron","airforce|list|H|Helicopter squadron"],"airforce"),
      G("Naval component",[roll("navy","N","Navy personnel",[["Navy",500,"crew",5]],"The force maintained five coastal bases."),roll("navy","V","Patrol and amphibious fleet",[["Patrol boat",1,"ship"],["Amphibious craft",6,"ship"]],"Ship profiles indicate vessel counts.")],"navy")
    ]);

  const invasion=["George Nafziger · Operation Ironclad, 5 May 1942, p. 1","https://www.generalstaff.org/NAF/Pt_I_1941-1942/942bemb.pdf#page=1"];
  const vichy42=["George Nafziger · Vichy French Forces in Madagascar, July 1942","https://www.generalstaff.org/NAF/Pt_I_1941-1942/942fgab.pdf#page=1"];
  const brigade29=["British official history · The War Against Japan, vol. II, Diego Suarez","https://generalstaff.org/WW2/Hist_UK/WarAgainstJapanVol2.pdf#page=185"];
  const tank42=["British official history · Five Ventures, special service squadron","https://www.generalstaff.org/WW2/Hist_UK/FiveVentures.pdf#page=197"];
  R(ww,1942,"29","Operation Ironclad · 29th Independent Infantry Brigade","inf","brigade","Diego Suarez",
    "The brigade led the British assault. One East Lancashire company landed with No. 5 Commando at Courrier Bay. The commando appears separately from the four battalions. A second card shows the tanks and artillery attached to the brigade.",[invasion,brigade29],[
      G("First wave",["inf|bn|2 SL|2nd South Lancashire Regiment","inf|bn|2 EL|2nd East Lancashire Regiment","inf|bn|1 RSF|1st Royal Scots Fusiliers","inf|bn|2 RWF|2nd Royal Welch Fusiliers"]),
      G("Courrier Bay",["inf|list|5|No. 5 Commando","inf|list|EL|Detached East Lancashire company · included above"])
    ],"5 May 1942","british");
  R(ww,1942,"29","Operation Ironclad · tanks and light artillery","armor","list","Diego Suarez",
    "The squadron brought six Valentines and six Tetrarchs. The two diagrams separate the tank types within one squadron. The 455th Light Battery combined four mountain howitzers and two field guns. Crew sizes and troop groupings illustrate the equipment totals.",[invasion,brigade29,tank42],[
      G("Special service squadron",[
        {kind:"armor",level:"co",short:"V",title:"Valentine infantry tanks",vehicle:"valentine",tanks:6,note:"Six Valentines. One command tank and two groups show this half of the squadron."},
        {kind:"armor",level:"co",short:"T",title:"Tetrarch light tanks",vehicle:"tetrarch",tanks:6,note:"Six Tetrarchs. The diagram groups the light tanks separately."}
      ],"armor"),
      G("Royal Artillery",[{kind:"art",level:"co",short:"455",title:"455th Light Battery",pieces:6,sections:[{count:4,profile:"howitzer"},{count:2,profile:"pounder"}],note:"Four 3.7-inch howitzers and two 25-pounders. The silhouettes illustrate each gun type."}],"art")
    ],"5 May 1942","british");
  R(ww,1942,"17","Operation Ironclad · 17th Infantry Brigade Group","inf","brigade","Diego Suarez",
    "The 5th Division’s 17th Brigade Group followed the first wave. The 9th Field Regiment provided artillery support.",[invasion,brigade29],[
      G("Second wave",["inf|bn|2 RSF|2nd Royal Scots Fusiliers","inf|bn|2 N|2nd Northamptonshire Regiment","inf|bn|6 SH|6th Seaforth Highlanders"]),
      G("Royal Artillery",["art|reg|9|9th Field Regiment|The chart illustrates a single regiment of three batteries.|1|3"],"art")
    ],"5 May 1942","british");
  R(ww,1942,"13","Operation Ironclad · 13th Infantry Brigade","inf","brigade","Diego Suarez",
    "The third wave comprised the other brigade of the British 5th Division in the landing force. The three battalions arrived on the following day.",[invasion],[
      G("Third wave",["inf|bn|2 C|2nd Cameronians","inf|bn|2 RI|2nd Royal Inniskilling Fusiliers","inf|bn|2 W|2nd Wiltshire Regiment"])
    ],"6 May 1942","british");
  R(ww,1942,"1","Malagasy mixed regiment · coastal posts","inf","reg","East and west coasts",
    "The July return separates battalions at Tamatave and Majunga from companies at Brickaville and Ambanja. The two Ambanja letters identify positions within the return. The Nossi-Bé sections included reservists and volunteers.",[vichy42],[
      G("East coast",["inf|bn|T|Tamatave battalion","art|list|65|Tamatave · 65 mm gun section","inf|co|B|Brickaville company"]),
      G("West coast",["inf|bn|M|Majunga battalion","inf|co|A|Ambanja company A","inf|co|B|Ambanja company B","inf|list|NB|Nossi-Bé · two reserve and volunteer sections"])
    ],"July 1942","vichy");
  R(ww,1942,"C","Central Madagascar · Tananarive garrison","inf","list","Tananarive, Mevatanana and Fianarantsoa",
    "The July ground return lists three battalions around the capital, a reconnaissance detachment, artillery and engineers. It identifies separate companies at two other posts. The battalion letters distinguish entries of the same regiment.",[vichy42],[
      G("1er régiment mixte malgache",["inf|bn|A|Tananarive battalion A","inf|bn|B|Tananarive battalion B","inf|bn|C|Tananarive battalion C","inf|co|M|Mevatanana company"]),
      G("Tananarive support",["recon|list|R|Motorised reconnaissance detachment","art|co|E|Emyrne battery","art|list|65|65 mm gun section","pioneer|co|G|Engineer company"],"support"),
      G("Territorial battalion",["inf|co|F|Fianarantsoa company"])
    ],"July 1942","vichy");
  R(ww,1942,"S","Malagasy tirailleurs · southern companies","inf","bn","Fort Dauphin and Tuléar",
    "The southern garrison return identifies two companies by station. The battalion’s other elements are outside this entry.",[vichy42],[
      G("Bataillon de tirailleurs malgaches",["inf|co|FD|Fort Dauphin company","inf|co|T|Tuléar company"])
    ],"July 1942","vichy");
  R("regional",1999,"FA","Armed forces and public security","army","list","Madagascar",
    "The armed forces numbered about 22,000 including the gendarmerie. Gendarmes covered rural districts with army support against cattle raiders. National police served the main urban centres under the Interior Ministry.",
    [["US Department of State · Madagascar 1999","https://2009-2017.state.gov/j/drl/rls/hrrpt/1999/255.htm"]],[
      G("Ministry of Armed Forces",[{"kind":"army","level":"co","short":"FA","title":"Combined estimate","roll":[["Personnel across four services",22000,"soldier",200]],"note":"","companyRoll":false},
        "army|list|A|Army",
        "airforce|list|AF|Air Force",
        "navy|list|N|Navy",
        "police|list|G|Gendarmerie"],"army"),
      G("Interior Ministry",["police|list|NP|National Police · urban districts"],"police")
    ]);
})();
