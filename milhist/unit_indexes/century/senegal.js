"use strict";
(()=>{
  const {R,G}=window.Century;
  const early="colonial",w1="world-war-i",inter="interwar",w2="world-war-ii",post="transition",army="independence";
  const first=["1er régiment de tirailleurs sénégalais · organisation and campaigns","https://fr.wikipedia.org/wiki/1er_r%C3%A9giment_de_tirailleurs_s%C3%A9n%C3%A9galais"];
  const fourth=["4e régiment de tirailleurs sénégalais · companies and redesignations","https://fr.wikipedia.org/wiki/4e_r%C3%A9giment_de_tirailleurs_s%C3%A9n%C3%A9galais"];
  const seventh=["7e régiment de tirailleurs sénégalais · stations and titles","https://fr.wikipedia.org/wiki/7e_r%C3%A9giment_de_tirailleurs_s%C3%A9n%C3%A9galais"];
  const garrison=["Fortif’Séré · French colonial troops, 1914","https://fortifsere.fr/fortiffsere/armee1914/index_fichiers/Page2837.html"];
  const aisne=["Chemin des Dames · regimental journals for 16 April 1917","https://www.chemindesdames.fr/fr/le-chemin-des-dames/histoire/focus-sur/les-bataillons-de-tirailleurs-senegalais-lepreuve-du-16-avril-1917"];
  const eve=["L’Ancre d’Or · colonial troops before mobilisation, 1939","https://www.aamtdm.net/images/stories/histoire/From%20site%20TDM.org/1939%20troupes%20coloniales%20veille%20mobilisation.pdf#page=8"];
  const naf=["George Nafziger · French Forces in West Africa, 12 August 1943, pp. 1–2 (local collection)",""];
  const date="12 August 1943";
  const creation=["Djibril Cissé · formation of the Senegalese armed forces","https://indexmedicus.afro.who.int/iah/fulltext/cisse_djibril.pdf#page=9"];
  const report=["US Defense Intelligence Agency · Senegal, organisation and station returns","https://www.dia.mil/FOIA/FOIA-Electronic-Reading-Room/FileId/238464/#page=388"];
  const overseas=["US Department of State · Senegal, military deployments","https://2009-2017.state.gov/outofdate/bgn/senegal/82314.htm"];
  const line=(reg,ids)=>ids.map(n=>`inf|bn|${n}/${reg}|${n} Battalion · ${reg}e RTS`);
  const gun=(short,mm,pieces,label="",kind=mm>=138?"heavy":"art")=>({kind,level:"co",short:String(short),pieces,title:(label?label+" · ":"")+`${mm} mm battery`,note:`${pieces} guns`});
  const roll=(short,title,n)=>({kind:"inf",level:"co",short,title,companyRoll:true,roll:[["Company strength",n,"soldier"]],note:`The survey reports ${n} personnel in this company.`});
  R(early,1903,"1","1er régiment de tirailleurs sénégalais · reorganisation","inf","reg","Saint-Louis and detachments",
    "The decree of 19 September assigned four companies to each of three battalions. In French service the term tirailleurs sénégalais covered recruits from across West Africa.",[first],[
      G("Infantry",["inf|reg|1|1er RTS|Three battalions of four companies|3|4"])
    ],"19 September 1903");
  R(early,1904,"4","4e régiment de tirailleurs sénégalais · first companies","inf","reg","Grand-Lahou, Côte d’Ivoire",
    "The new regiment combined companies detached from the 1er RTS with the earlier Côte d’Ivoire battalion. The 8th began with two officers and eighteen men on 22 April. Eighty frontier guards joined in June.",[first,fourth],[
      G("From 1er RTS",[1,2,7].map(n=>`inf|co|${n}|Company ${n}`)),
      G("Former Côte d’Ivoire battalion",[5,6,3,4].map((n,i)=>`inf|co|${n}|Company ${n}|Former company ${i+1}`)),
      G("New company",[{kind:"inf",level:"co",short:"8",title:"8th Company · initial cadre",companyRoll:true,roll:[["Officers",2,"officer"],["Other ranks",18,"rifle"]],note:"Initial strength on 22 April before reinforcements arrived."}])
    ],"April 1904");
  R(early,1911,"1","1er RTS · eleven companies across three territories","inf","reg","Saint-Louis, Mauritania and Côte d’Ivoire",
    "Order 42 dispersed eleven companies among three territories. Three of the four companies in Senegal were at Saint-Louis and one at Podor. The source identifies one mounted company without specifying its post.",[first],[
      G("Senegal",["inf|co|A|Rifle company A","inf|co|B|Rifle company B","inf|co|C|Rifle company C","cav|co|M|Mounted company"]),
      G("Mauritania",["inf|co|PE|Port-Étienne company","inf|co|K|Kaédi company"]),
      G("Côte d’Ivoire",["Bouaflé","Zuénoula","Daloa","Sinfra","Oumé"].map((s,i)=>`inf|co|${i+1}|${s} company`))
    ],"31 May 1911");
  R(w1,1914,"AOF","West Africa Group · Senegal stations","inf","list","Saint-Louis and Dakar",
    "The headquarters at Saint-Louis supervised a much larger area than Senegal. This return isolates units based in Senegal. Each of the two tirailleur regiments had a mounted company. The 1er RTS also had four camel sections and a mountain artillery section.",[garrison],[
      G("Saint-Louis",["hq|list|HQ|West Africa Group headquarters","inf|reg|1|1er RTS|Three battalions|3","cav|co|S|Senegalese Spahi Squadron","cav|list|M|Four camel sections · 1er RTS","art|list|80|80 mm mountain section · 1er RTS"]),
      G("Dakar",["inf|reg|4|4e RTS|Three battalions|3","inf|bn|AOF|French West Africa Colonial Infantry Battalion|Three companies||3"])
    ]);
  R(w1,1914,"6","6e régiment d’artillerie coloniale","art","reg","Dakar and Kati",
    "The regiment held six batteries in Dakar, with its mountain battery at Kati in French Sudan. The two mounted batteries and four foot batteries have separate letters to show their places in the list.",[garrison],[
      G("Dakar batteries",["horseArt|co|A|Mounted battery A","horseArt|co|B|Mounted battery B",...[..."CDEF"].map(s=>`art|co|${s}|Foot battery ${s}`)],"art"),
      G("Kati detachment",["art|co|M|Mountain battery"],"art"),
      G("Other local troops",["support|co|8|8th Workers Company · Lower Senegal","pioneer|list|G|Engineer section · Dakar"])
    ]);
  R(w1,1916,"43","43e bataillon de tirailleurs sénégalais · Verdun","inf","bn","Douaumont, France",
    "The 43rd Battalion fought at Verdun in October 1916. It subsequently served on the Chemin des Dames in 1917 and returned to the fighting in France in 1918.",[["Chemin des Dames · 43e BTS","https://www.chemindesdames.fr/fr/node/2813"]],[
      G("Tirailleurs",["inf|bn|43|43e BTS"])
    ],"October 1916");
  R(w1,1917,"I","I Colonial Corps · Chemin des Dames","inf","corps","Aisne, France",
    "The corps history identifies seven Senegalese battalions in this sector. Some fought as battalions and others contributed individual companies. The chart gives each parent formation once.",[aisne],[
      G("Tirailleur battalions",[5,51,59,61,62,64,65].map(n=>`inf|bn|${n}|${n}e bataillon de tirailleurs sénégalais`))
    ],"16 April 1917");
  R(w1,1917,"61","Mont des Singes · attack and reinforcements","inf","bn","Entrepont and Moisy, France",
    "One company from the 5th reinforced the 61st at the Entrepont trench. The account also identifies two engaged companies from the 64th at Moisy. Letters distinguish those companies.",[aisne],[
      G("Mont des Singes",["inf|bn|61|61e BTS","inf|co|5|Attached company · 5e BTS"]),
      G("Moisy",["inf|co|A|Company A · 64e BTS","inf|co|B|Company B · 64e BTS"])
    ],"16 April 1917");
  R(inter,1926,"7","7e RTS · Dakar naval base defence","inf","reg","Dakar and Rufisque",
    "The 4th Regiment stationed in Senegal took the number 7 in February. Defence of the French naval base at Dakar was one of its duties. The battalion and company groupings illustrate the regiment.",[fourth,seventh],[
      G("Garrison regiment",["inf|reg|7|7e régiment de tirailleurs sénégalais|Former 4e RTS in Senegal"])
    ],"22 February 1926");
  R(w2,1939,"AOF","Senegal garrison · eve of mobilisation","inf","list","Dakar and Saint-Louis",
    "The pre-mobilisation survey lists four battalions in each of the two infantry regiments. The artillery regiment had two groups, including one for coastal and air defence.",[eve,first,seventh],[
      G("Infantry",["inf|reg|1|1er RTS · Saint-Louis and Senegal|Four battalions|4","inf|reg|7|7e RTS · Dakar, Ouakam, Thiaroye and Rufisque|Four battalions|4"]),
      G("6e régiment d’artillerie coloniale",["art|bn|A|Artillery group","heavy|bn|B|Coastal and air defence group","art|list|T|Training batteries · Kindia and Bobo-Dioulasso"],"art","reg","6")
    ],"Before mobilisation, 1939");
  R(w2,1943,"2","2nd Colonial Division · re-forming in Dakar","inf","division","Dakar",
    "Nafziger lists battalions drawn from several territories while the division re-formed. The translated titles follow the return. The division and the Dakar base command appear separately.",[naf],[
      G("Senegalese units",["inf|reg|T|Senegalese Tirailleur Training Regiment|I, II and III Battalions|3","inf|bn|I|I Battalion · 17e RTS"]),
      G("Other West African units",["inf|reg|S|Sudan Tirailleur Regiment|Three battalions|3","inf|bn|II|II Battalion · Guinea Tirailleur Regiment","inf|reg|NB|Nigerian Border Tirailleur Regiment|Three battalions|3","inf|bn|I|I Battalion · Nigerian West Tirailleur Regiment","inf|bn|III|III Battalion · Nigerian West Tirailleur Regiment"]),
      G("Divisional troops",["art|bn|105|105 mm artillery battalion","pioneer|bn|P|Motorised pioneer battalion","train|bn|5|5th Transportation Battalion"])
    ],date);
  R(w2,1943,"D","Dakar Support Base · land forces","inf","list","Dakar",
    "The base return identifies the infantry and specialist detachments separately from the 2nd Colonial Division. The 6th Colonial Artillery Regiment has its own battery chart.",[naf],[
      G("4e RTS",[...line(4,["I","II"]),"inf|co|31|31st Garrison Company","inf|co|51|51st Coastal Defence Company","inf|co|52|52nd Coastal Defence Company"],"inf","reg","4"),
      G("7e RTS",[...line(7,["I","II","III","IV"]),"recon|list|5|5th Armoured Car Platoon"],"inf","reg","7"),
      G("Moroccan troops",["inf|bn|M|Moroccan Independent Infantry Battalion","inf|co|B|Bicycle Company","armor|list|5|5th Light Tank Platoon"]),
      G("Artillery",["art|list|6|6th Colonial Artillery Regiment"],"art"),
      G("Pioneers and services",["pioneer|bn|I|I AOF Pioneer Battalion","signal|co|1|1st Colonial Signals Company",...[601,603,604].map(n=>`pioneer|co|${n}|Colonial Construction Company ${n}`)])
    ],date);
  R(w2,1943,"6","6th Colonial Artillery Regiment · Dakar batteries","art","reg","Dakar Support Base and land front",
    "The return separately lists two batteries numbered 6 under different battalions. It gives no weapon count for the two anti-aircraft batteries. The charts retain the published 23rd Battalion designation. Letters identify unnumbered batteries.",[naf],[
      G("1st Battalion",[gun("A",240,2),gun("B",155,4),gun("C",240,2),gun("D",150,4),gun("E",90,3),gun("F",47,4,"Motorised","at")],"art","bn","1"),
      G("2nd Battalion",[gun(4,138,4,"4th"),gun(5,138,4,"5th"),gun(6,240,3,"6th")],"heavy","bn","2"),
      G("23rd Battalion",[gun(6,240,2,"6th"),"aa|list|7|7th Anti-Aircraft Battery|Armament unknown","aa|list|8|8th Anti-Aircraft Battery|Armament unknown",gun(9,138,4,"9th")],"art","bn","23"),
      G("Dakar land front",[gun("A",75,4),gun("B",90,11),gun("C",94,2),gun("D",155,4)],"art")
    ],date);
  R(w2,1943,"SM","Senegal–Mauritania Division","inf","division","Senegal and Mauritania",
    "The division held the second and third battalions of both the 1st and 17th Senegalese regiments. The artillery regiment opens separately. Its regional groupings follow the same return.",[naf],[
      G("1er RTS",[...["II","III"].map(n=>`inf|bn|${n}|${n} Battalion · 1er RTS`),"inf|co|G|Garrison Company"],"inf","reg","1"),
      G("AOF Colonial Infantry Regiment",["inf|reg|AOF|AOF Colonial Infantry Regiment|Three battalions|3","recon|list|R|Light armoured platoon"]),
      G("17e RTS",[...line(17,["II","III"]),"motor|co|M|Motorised infantry company","recon|list|R|Light armoured platoon"],"inf","reg","17"),
      G("Other combat units",["art|list|SM|Senegal–Mauritania Artillery Regiment","cav|co|C|Cavalry squadron · Mixed Colonial Infantry Regiment",...[..."ABCD"].map(s=>`inf|co|${s}|Mauritanian nomad infantry company ${s}`)]),
      G("Services",["pioneer|bn|II|II AOF Pioneer Battalion","signal|bn|S|Mixed Signals Battalion","pioneer|bn|M|Mauret Construction Battalion",...[605,606,607].map(n=>`pioneer|bn|${n}|Colonial Construction Battalion ${n}`),"train|bn|II|II Colonial Transportation Battalion"])
    ],date);
  R(w2,1943,"SM","Senegal–Mauritania Artillery Regiment","art","reg","Senegal–Mauritania Division",
    "The North Group includes an entry labelled a 75 mm battalion with only two guns. The chart preserves that description. In the South Group the return indents four entries under the 15th Battery. They appear below as separate equipment groups without an additional total for the 15th.",[naf],[
      G("1st Battalion · North Group",[gun(11,75,4,"11th motorised"),gun(12,75,4,"12th motorised"),gun("A",75,4),gun("B",164,4),{...gun("C",75,2),title:"75 mm battalion · two-gun entry"}],"art","bn","1"),
      G("2nd Battalion · South Group",["aa|list|13|13th Anti-Aircraft Battery|Strength unspecified",gun(14,90,2,"14th")],"art","bn","2"),
      G("15th Battery · entries under South Group",[gun("A",75,4,"Mountain"),gun("B",90,4),gun("C",90,4),gun("D",90,4)],"art"),
      G("4th Battalion",[gun(16,90,4,"16th"),gun(17,138,4,"17th"),gun(18,138,4,"18th")],"art","bn","4")
    ],date);
  R(post,1947,"7","7e RTS · postwar garrison","inf","reg","Dakar and Rufisque",
    "The regiment retained its two garrison towns after the war. Colonel Bazillon commanded it from 1947 to 1949. The lower structure illustrates a postwar regiment.",[seventh],[
      G("Garrison",["inf|reg|7|7e régiment de tirailleurs sénégalais"])
    ],"1947–49");
  R(post,1958,"67","Redesignation of the tirailleur regiments","inf","list","Dakar, Rufisque and Mauritania",
    "The French Army gave the two regiments marine infantry titles in 1958. The 7e RTS took the number 67 in December. The 1er RTS became the 61st in Mauritania.",[seventh,first],[
      G("French marine infantry",["marine|reg|67|67e régiment d’infanterie de marine|Former 7e RTS","marine|reg|61|61e régiment d’infanterie de marine|Former 1er RTS"],"marine")
    ],"December 1958","fr");
  R(army,1960,"SN","First national battalion · Camp Lat-Dior","inf","bn","Camp Lat-Dior",
    "Senegal brought together soldiers from the French Army and the former Mali Federation. The first battalion included the services needed to support the new force.",[creation,["Early army organisation · Dakar military region","https://mcours.net/fra19/fra19rapham728.pdf#page=7"]],[
      G("National army",["inf|bn|1|First national battalion"])
    ]);
  R(army,1962,"SN","New technical companies and armed services","army","army","Senegal",
    "In 1961 and 1962 the armed forces organised separate engineer, signals and medical companies. The navy and air force also date to this expansion.",[creation],[
      G("Army companies",["pioneer|co|G|Engineer company","signal|co|T|Signals company","medical|co|S|Medical company"]),
      G("Other services",["navy|list|MN|National Navy","airforce|list|AF|Air Force"])
    ],"1961–62");
  R(army,1978,"P","Parachute battalion · Inter-African Force","airborne","bn","Shaba, Zaire",
    "Senegal provided a parachute battalion from Thiaroye following the second Shaba conflict. Colonel Osmane Ndoye commanded the Senegalese contingent.",[["Armed Forces of Senegal · army history","https://en.wikipedia.org/wiki/Armed_Forces_of_Senegal"]],[
      G("Senegalese contingent",["airborne|bn|P|Parachute battalion · Thiaroye"],"airborne")
    ]);
  R(army,1984,"SN","Senegalese Army · battalion stations","army","army","Senegal and overseas",
    "The survey counts seven infantry battalions, five at home and one each in The Gambia and Lebanon. The domestic battalion strength was about 600. The two overseas contingents appear separately.",[report],[
      G("Home infantry",["Dakar","Saint-Louis","Kaolack","Tambacounda","Ziguinchor"].map((town,i)=>`inf|bn|${i+1}|Infantry Battalion ${i+1} · ${town}`)),
      G("Overseas infantry",["inf|list|GM|Senegalese contingent · The Gambia","inf|list|12|12th Battalion · UNIFIL"]),
      G("Dakar combat troops",["armor|bn|B|Armoured battalion","art|bn|A|Artillery battalion","pioneer|bn|G|Engineer battalion","inf|bn|C|Commando battalion","airborne|bn|P|Airborne battalion","recon|co|R|Reconnaissance squadron"]),
      G("Dakar services",["train|bn|T|Motor transport battalion","signal|co|S|Communications company","medical|co|M|Medical company","train|co|R|Supply company"])
    ]);
  R(army,1984,"GM","Senegalese contingent · The Gambia","inf","bn","Bakau and Brikama",
    "The army and navy supplied about 450 personnel. The battalion had a headquarters and service company and three operational companies. Two sections of naval commandos reinforced them.",[report],[
      G("Infantry battalion",["hq|co|HQ|Headquarters and service company",...[..."ABC"].map(s=>roll(s,`Operational company ${s}`,100))]),
      G("Naval reinforcement",[{kind:"marine",level:"co",short:"NC",title:"Two naval commando sections",roll:[["First section",30,"soldier"],["Second section",30,"soldier"]],note:"The two sections each had 30 commandos."}],"marine")
    ]);
  R(army,1984,"5","Ziguinchor · Casamance reinforcements","inf","bn","Ziguinchor, Bignona and Cap Skirring",
    "The 5th Battalion provided detachments in Bignona and Cap Skirring. The 3rd sent one company from Kaolack. The field account gives 300 airborne personnel here, while the national table gives 600 for the parent battalion.",[report],[
      G("5th Infantry Battalion",["inf|co|B|Bignona company","inf|list|C|Cap Skirring platoon"],"inf","bn","5"),
      G("Reinforcements",[roll("3","3rd Infantry Battalion · Kaolack company",120),"airborne|list|P|Airborne battalion contingent|300 personnel","recon|list|R|Light reconnaissance detachment|Three armoured cars","police|list|G|Gendarmerie contingent|400 personnel","police|list|P|Police contingent|400 personnel"])
    ]);
  R(army,1984,"12","12th Battalion · UNIFIL","inf","bn","Southern Lebanon",
    "Colonel Papa Assane Mbodje commanded the Senegalese peacekeeping battalion in Lebanon. The survey lists this battalion in its total of seven.",[report],[
      G("UN Interim Force in Lebanon",["inf|bn|12|12th Infantry Battalion"])
    ]);
  R(army,1991,"SN","Desert Storm · Senegalese contingent","inf","list","Saudi Arabia and Kuwait",
    "Senegal joined the coalition in the Gulf. The sources identify the national contingent but give no company breakdown.",[overseas,["Contemporary report · Senegalese troops in the Gulf","https://web.stanford.edu/group/tomzgroup/pmwiki/uploads/3957-1991-03-22-PQ-a-IEM.pdf#page=1"]],[
      G("Coalition service",["inf|list|SN|Senegalese field contingent"])
    ]);
  R(army,1992,"SN","ECOMOG · Senegalese contingent","inf","list","Liberia",
    "The US Department of State puts the contingent at 1,500 personnel. The available summary gives only the overall strength.",[overseas],[
      G("ECOMOG",[{kind:"inf",level:"co",short:"SN",title:"Senegalese contingent",roll:[["Contingent strength",1500,"soldier",15]],note:"Each figure represents fifteen personnel."}])
    ]);
  R(army,1994,"SN","UN assistance mission · Rwanda","inf","bn","Rwanda",
    "Senegal supplied a battalion-sized force for the UN peacekeeping mission. Its internal organisation is illustrative.",[overseas],[
      G("UNAMIR",["inf|bn|SN|Senegalese battalion group"])
    ]);
  R(army,2000,"SN","MONUC · Senegalese battalion","inf","bn","Democratic Republic of the Congo",
    "The State Department records a battalion for MONUC. In the same year Senegal agreed to contribute a separate battalion to the UN mission in Sierra Leone.",[overseas],[
      G("MONUC",["inf|bn|SN|Senegalese infantry battalion"]),
      G("Separate commitment",["inf|list|SL|Battalion pledged for UNAMSIL"])
    ]);
  R("interwar",1935,"1","1er régiment de tirailleurs sénégalais · Saint-Louis","inf","reg","Saint-Louis du Sénégal",
    "The French defence archive identifies the 1st Regiment at Saint-Louis in both 1921 and 1935. The station record does not enumerate its battalions. The chart illustrates the regimental structure.",
    [["Service historique de la Défense · GR 2 K 342 1, camps and posts","https://www.servicehistorique.sga.defense.gouv.fr/ark/1494611"]],[
      G("Saint-Louis garrison",["inf|reg|1|1er régiment de tirailleurs sénégalais"])
    ]);
})();
