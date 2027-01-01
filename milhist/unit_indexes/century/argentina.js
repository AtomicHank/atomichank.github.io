"use strict";
(()=>{
  const {R,G}=window.Century;
  const refs={
    order: ["Ministry of War · Army establishment of 31 January 1907","https://cdi.mecon.gob.ar/greenstone/collect/registr1/index/assoc/HASH9286.dir/doc.pdf#page=124"],
    development: ["Militaria Argentina · Military regions and garrison lists","https://www.militariarg.com/operational-and-organizational-structure.html"],
    d1: ["1st Army Division and X Brigade · Organization","https://es.wikipedia.org/wiki/X_Brigada_Mecanizada"],
    d2: ["2nd Army Division · Organization","https://es.wikipedia.org/wiki/2.%C2%AA_Divisi%C3%B3n_de_Infanter%C3%ADa_%28Argentina%29"],
    d3: ["3rd Army Division · Organization","https://es.wikipedia.org/wiki/3.%C2%AA_Divisi%C3%B3n_de_Infanter%C3%ADa_%28Argentina%29"],
    d4: ["4th Army Division · Organization","https://es.wikipedia.org/wiki/4.%C2%AA_Divisi%C3%B3n_de_Ej%C3%A9rcito_%28Argentina%29"],
    d5: ["5th Army Division · Organization","https://es.wikipedia.org/wiki/5.%C2%AA_Divisi%C3%B3n_de_Ej%C3%A9rcito_%28Argentina%29"],
    book: ["Almanaque del Mensajero · Distribution of the army, 1920","https://upload.wikimedia.org/wikipedia/commons/c/c4/Almanaque_del_Mensajero_1920.pdf#page=185"],
    soprano: ["Germán Soprano · Argentine Army divisions, 1930, table 1","https://revistas.unla.edu.ar/saludcolectiva/article/download/2160/1520#page=6"],
    cav: ["2nd Cavalry Division · Formation","https://es.wikipedia.org/wiki/2.%C2%AA_Divisi%C3%B3n_de_Caballer%C3%ADa"],
    horse: ["1st Cavalry Division · 1943 establishment","https://es.wikipedia.org/wiki/1.%C2%AA_Divisi%C3%B3n_de_Caballer%C3%ADa_%28Argentina%29"],
    south: ["24th Motorized Infantry · Río Gallegos","https://es.wikipedia.org/wiki/Regimiento_de_Infanter%C3%ADa_Mecanizado_24"],
    pat: ["25th Infantry · Patagonia Group","https://es.wikipedia.org/wiki/Regimiento_de_Infanter%C3%ADa_Mecanizado_25"],
    tanks: ["Fundación Soldados · M4 Sherman and the first armored groups","https://digital.fundacionsoldados.com.ar/m4-sherman-en-el-ejercito-argentino-1ra-parte/"],
    brigade: ["I Armored Brigade · Unit history","https://es.wikipedia.org/wiki/I_Brigada_Blindada"],
    tucuman: ["Chamber of Deputies · Forces in Operation Independencia","https://www2.hcdn.gob.ar/proyectos/proyectoTP.jsp?exp=0513-D-2019"],
    ground: ["Argentine ground forces · Falklands War order of battle","https://en.wikipedia.org/wiki/Falklands_War_order_of_battle%3A_Argentine_ground_forces"],
    malvinas: ["Argentine military archives · Ground component return","https://www.argentina.gob.ar/sites/default/files/ar_faa_mlv_c82_004.pdf#page=25"],
    commanders: ["Argentina · Malvinas commanders’ reports, archive guide","https://www.argentina.gob.ar/sites/default/files/informe_malvinas.pdf#page=125"],
    air: ["IV Airborne Brigade · Mainland task forces","https://es.wikipedia.org/wiki/IV_Brigada_Aerotransportada"],
    gulf: ["Argentine Navy · Operation Alfil","https://www.argentina.gob.ar/2020-misiones-de-paz-de-la-armada-argentina/golfo-persico"],
    peace: ["Argentine Army Battalion · UNPROFOR deployments","https://es.wikipedia.org/wiki/Batall%C3%B3n_Ej%C3%A9rcito_Argentino"],
    joint: ["De Natale · Argentina in Croatia and Kosovo","https://cefadigital.edu.ar/bitstream/1847939/1164/1/TFI%2012-2017%20DE%20NATALE.pdf#page=10"],
    kosovo: ["Argentina · Decree 875/1999, Kosovo deployment","https://www.argentina.gob.ar/normativa/nacional/59341/texto"]
  };

  const ri=(n,loc="",count="")=>`inf|reg|${n}|Infantry Regiment ${n}|${loc}|${count}`;
  const rc=(n,loc="")=>`cav|bn|${n}|Cavalry Regiment ${n}|${loc}`;
  const ga=n=>`art|reg|${n}|Artillery Regiment ${n}`;
  const home=(era,y,n,where,notes,sources,groups)=>R(era,y,n,`Army Division ${n}`,"inf","division",where,notes,sources,groups);
  R("early",1907,"EA","Regular army reorganization","inf","army","Buenos Aires",
    "The Ministry of War authorized twenty infantry battalions of three companies and nine four-squadron cavalry regiments. Its order reassigned two existing fourth companies.",[refs.order],[
      G("Transfers to the first battalions",["inf|co|4|4th Company, I/2nd Infantry|Transferred to I/4th Infantry","inf|co|4|4th Company, I/8th Infantry|Transferred to I/14th Infantry"]),
      G("Cavalry establishment",["cav|list|5|Five divisional regiments","cav|list|4|Four independent regiments"])
    ],"31 January 1907");
  R("early",1915,"RM","Military regions · Brigade headquarters","command","army","Argentina",
    "Regional headquarters controlled brigade staffs before the creation of the five army divisions. The towns identify the infantry brigade headquarters.",[refs.development],[
      G("First Military Region",["command|list|I|Capital headquarters|Buenos Aires"]),
      ...[["II","Mercedes","La Plata"],["III","Corrientes","Sorrento"],["IV","Río Cuarto","San Luis"],["V","Santiago del Estero","Jujuy"]].map(([r,...cities],i)=>G(`Military Region ${r}`,cities.map((town,k)=>`inf|list|${3+2*i+k}|Infantry Brigade ${3+2*i+k}|${town}`)))
    ]);
  for(const [n,where,foot,horse,other] of [
    [1,"Palermo, Buenos Aires",[1,2,3],[1,8],[ga(1)]],
    [2,"Campo de Mayo",[5,6,7,8],[2,10],["art|reg|2|2nd Mounted Artillery Regiment","heavy|reg|1|1st Howitzer Regiment"]],
    [3,"Paraná",[9,11,12,13],[3,6,9,11],["art|reg|3|3rd Mounted Artillery Regiment"]],
    [4,"Córdoba",[13,14,15,16],[4,7],["art|reg|4|4th Mounted Artillery Regiment","art|bn|1|1st Mountain Artillery Group"]],
    [5,"Tucumán",[17,18,19],[],[]]
  ]){
    // The Paraná and Córdoba accounts both claim RI 13 at formation.
    home("early",1917,n,where,n===5?"The northern division formed at Tucumán. The cited history identifies three founding regiments.":n===3||n===4?"Accounts of the Paraná and Córdoba divisions both list Infantry Regiment 13. Its assignment remains unresolved, so it appears as a reference in both lists.":"The army transferred regional responsibilities to divisional commands in 1917. The roster shows the founding organization.",n===3||n===4?[refs.d3,refs.d4]:[refs["d"+n]],[
      G("Infantry",foot.map(i=>i===13?"inf|list|13|Infantry Regiment 13|Disputed divisional assignment":ri(i))),
      ...(horse.length?[G("Mounted and supporting arms",[...horse.map(i=>rc(i)),...other])]:[])
    ]);
  }
  R("early",1918,"A","Esteban de Luca Arsenal Battalion","train","bn","Argentina",
    "Two of the new arsenal battalion’s companies served outside Buenos Aires.",[refs.development],[
      G("Detached companies",["train|co|3|3rd Company|San Lorenzo Arsenal, Puerto Borghi","train|co|4|4th Company|José María Rojas Arsenal, Holmberg"])
    ]);
  R("interwar",1920,"EA","Permanent army establishment","command","army","Argentina",
    "The 1920 almanac lists twenty two-battalion infantry regiments, twelve cavalry regiments and five mounted artillery regiments. The chart shows one of each, alongside the specialist arms.",[refs.book],[
      G("Regimental establishments",["inf|reg|I|Infantry regiment|Two battalions|2","cav|bn|C|Cavalry regiment|Three squadrons||3","art|bn|A|Mounted artillery regiment|Four batteries||4"]),
      G("Specialist units",["pioneer|bn|F|Railway battalion|Four companies||4","mg|co|R|Wheeled machine-gun squadron","mg|co|M|Pack machine-gun squadron","pioneer|co|T|Topographic company"])
    ]);
  R("interwar",1929,"EP","El Palomar military aviation","airforce","list","El Palomar",
    "The new air base brought together the aviation school and three flying groups.",[refs.development],[
      G("Army aviation",["airforce|list|E|Military Aviation School","airforce|list|1|1st Observation Group","airforce|list|1|1st Fighter Group","airforce|list|1|1st Bombardment Group"])
    ]);
  R("interwar",1930,"M","Andean mountain detachments","inf","list","Mendoza and Salta",
    "The mountain detachments paired highland infantry with pack artillery and local guides. The two artillery groups carry their 1930 designations.",[refs.soprano],[
      G("Cuyo",["inf|reg|16|16th Mountain Infantry Regiment","recon|list|1|1st Baqueanos scout section","art|bn|8|8th Mountain Artillery Group","pioneer|co|1|1st Mountain Sapper Company"]),
      G("Norte",["inf|reg|20|20th Mountain Infantry Regiment · Cazadores de los Andes","recon|list|2|2nd Baqueanos scout section","art|bn|5|5th Mountain Artillery Group"])
    ]);
  R("interwar",1936,"2","2nd Cavalry Division","cav","division","Concordia",
    "Martín Federico Gras commanded the new division. Its four regiments formed two brigades.",[refs.cav,refs.d3],[
      G("Mounted regiments",[3,11,6,9].map(i=>rc(i)))
    ]);
  R("interwar",1938,"RI","Infantry garrisons","inf","army","Argentina",
    "This station list covers 1936–38. Regiments had two battalions with two rifle companies apiece, plus a machine-gun company at regimental headquarters.",[refs.development],[
      ...[["Capital and Buenos Aires",1,"Capital Federal","Capital Federal","Capital Federal","Campo de Mayo","Bahía Blanca","Mercedes","La Plata"],
        ["Patagonia and the littoral",8,"Comodoro Rivadavia","Corrientes","Campo de Mayo","Rosario","Santa Fe"],
        ["Central and western provinces",13,"Córdoba","Río Cuarto","San Juan and La Rioja","Mendoza"],
        ["North",17,"Catamarca","Santiago del Estero","Tucumán","Jujuy"]].map(([title,start,...places])=>G(title,places.map((p,i)=>ri(start+i,p,2)+"|2")))
    ],"1936–38");
  for(const [id,place,units,more] of [
    [1,"Buenos Aires",[[1,"Palermo"],[2,"Palermo"],[3,"Capital Federal"]],[]],
    [3,"Paraná",[[9,"Corrientes"],[11,"Rosario"],[12,"Mercedes, Corrientes"]],["recon|list|3|3rd Reconnaissance Detachment"]],
    [4,"Córdoba",[[13,"Córdoba"],[14,"Río Cuarto"],[15,"La Rioja"]],[]],
    [5,"Northwestern Argentina",[[17,"Catamarca"],[18,"Santiago del Estero"],[19,"Tucumán"]],[]]
  ])home("world-war-ii",1943,id,place,"The wartime home establishment records the divisional infantry and artillery commands. Locations are garrisons in Argentina.",[refs["d"+id]],[
    G("Infantry command",units.map(([i,p])=>ri(i,p))),G("Divisional arms",[ga(id),...more]),
    ...(id===5?[G("Northern Mountain Detachment · Jujuy",[ri(20,"Jujuy"),rc(5,"Salta"),"art|bn|2|2nd Mountain Artillery Group|Jujuy"])]:[])
  ]);
  R("world-war-ii",1943,"1","1st Cavalry Division","cav","division","Campo de Mayo",
    "The division still included mounted grenadiers and three numbered cavalry regiments before its conversion to armor after the war.",[refs.horse],[
      G("Mounted regiments",[rc(8),"cav|bn|G|Regiment of Mounted Grenadiers",rc(2,"Transferred to Olavarría in 1941"),rc(10)])
    ]);
  R("world-war-ii",1943,"9","9th Motorized Detachment","motor","list","Río Gallegos",
    "The army formed this detachment around the 24th Regiment. The regiment maintained a detached company across the Strait of Magellan from 1942 through 1944.",[refs.south],[
      G("Mainland units",["motor|reg|24|24th Motorized Infantry Regiment","art|bn|9|9th Light Artillery Group","pioneer|co|1|1st Motorized Sapper Company"]),
      G("Tierra del Fuego",["motor|co|3|3rd Company, 24th Regiment|Río Grande"])
    ],"1 October 1943");
  R("world-war-ii",1944,"P","Patagonia Group · 25th Infantry","inf","list","Sarmiento, Chubut",
    "The 25th first occupied Las Heras, then Puerto Deseado in December 1943. Sarmiento became its permanent station in August 1944.",[refs.pat],[
      G("Chubut garrison",[ri(25,"Sarmiento")])
    ],"31 August 1944");
  R("cold-war",1948,"1","1st Armored Cavalry Division","armor","division","Campo de Mayo and Junín",
    "Three cavalry regiments provided the new armored groups. The 2nd Group fielded one or two rifle companies according to need. The chart shows the smaller arrangement.",[refs.tanks],[
      G("1st Armored Group · former 8th Cavalry",["armor|list|T|Sherman tanks","mech|co|I|Armored rifle company|M5 half-tracks"]),
      G("2nd Armored Group · former 10th Cavalry",["armor|co|T|Sherman tank company","mech|co|I|Armored rifle company|M5 half-tracks"]),
      G("3rd Armored Group · Junín",["armor|bn|15|Former 15th Cavalry|Crusaders, T16E2 carriers and assault guns"]),
      G("Division artillery",["art|bn|1|1st Armored Artillery Group|105 mm self-propelled guns"])
    ]);
  const bnRI=(n,loc,kind="inf")=>`${kind}|bn|${n}|Infantry Regiment ${n}|${loc}`;
  R("cold-war",1964,"X","X Infantry Brigade","inf","brigade","Palermo, Buenos Aires",
    "The corps and brigade reorganization ended the former divisional system. Three battalion-sized infantry regiments formed the new brigade.",[refs.d1,refs.d2],[
      G("Infantry",[bnRI(3,"La Tablada"),bnRI(6,"Mercedes"),bnRI(7,"La Plata")])
    ],"16 November 1964");
  R("cold-war",1974,"I","I Armored Brigade · Azul garrison","armor","brigade","Azul, Buenos Aires",
    "The garrison included the armored rifle regiment and artillery group at the time of the ERP attack on 19–20 January.",[refs.brigade],[
      G("Azul",["mech|bn|10|10th Armored Rifle Cavalry Regiment","art|bn|1|1st Armored Artillery Group"])
    ],"January 1974");
  R("cold-war",1975,"V","V Infantry Brigade · Operation Independencia","inf","brigade","Tucumán",
    "The brigade drew rotating task forces from four northern provinces. The roster shows their parent units during the counterinsurgency campaign.",[refs.tucuman],[
      G("Infantry",[bnRI(19,"Tucumán"),"inf|bn|20|20th Mountain Infantry Regiment|Jujuy","inf|bn|28|28th Jungle Infantry Regiment|Tartagal"]),
      G("Support",["recon|list|105|105th Armored Cavalry Reconnaissance Detachment|Salta","art|bn|5|5th Artillery Group|Jujuy","signal|co|5|5th Signals Company|Tucumán","train|co|5|5th Ordnance Company|Tucumán","pioneer|co|5|5th Engineer Company|Salta","medical|co|5|5th Medical Company|Salta"])
    ]);
  R("cold-war",1981,"8","I Armored Brigade · First TAM tanks","armor","brigade","Magdalena",
    "The 8th became the first Argentine cavalry regiment to receive the locally manufactured Tanque Argentino Mediano.",[refs.brigade],[
      G("Tank regiment",["armor|bn|8|8th Tank Cavalry Regiment|TAM"])
    ]);
  const islands=(code,title,kind,level,loc,notes,groups,date="April–June 1982")=>R("south-atlantic",1982,code,title,kind,level,loc,notes,[refs.ground,refs.malvinas,refs.commanders],groups,date);
  islands("40","Operation Rosario · Task Group 40.1","marine","list","Stanley and Mullet Creek","Rear Admiral Carlos Büsser commanded the amphibious force. Army reinforcements arrived by C-130.",[
    G("Landing force",["marine|bn|2|2nd Marine Infantry Battalion|ARA Cabo San Antonio and ARA Almirante Irízar","marine|list|CA|Amphibious Commandos Group|ARA Santísima Trinidad","recon|list|BT|Tactical divers|ARA Santa Fe"]),
    G("Airlift",["inf|co|A|A Company, 25th Infantry Regiment"])
  ],"2 April 1982");
  islands("III","III Infantry Brigade · Island garrisons","inf","brigade","East and West Falkland","The 8th Infantry came from IX Brigade. Locations show the regiments’ principal positions over the course of the campaign.",[
    G("East Falkland",[bnRI(4,"Mount Harriet and Two Sisters"),bnRI(12,"Darwin and Goose Green")]),
    G("West Falkland",[bnRI(5,"Port Howard"),bnRI(8,"Fox Bay")])
  ]);
  islands("X","X Mechanized Brigade","mech","brigade","Stanley sector","The brigade drew additional troops from IX Brigade. The 25th split its companies between the airport and outlying positions.",[
    G("Brigade infantry",[bnRI(3,"Stanley","mech"),bnRI(6,"Stanley Common","mech"),bnRI(7,"Mount Longdon and Wireless Ridge","mech")]),
    G("Attachments",[bnRI(25,"Airport, Goose Green and San Carlos"),"recon|co|181|181st Armored Cavalry Squadron|Panhard armored cars"])
  ]);
  islands("Z","Reserve Z","recon","list","Stanley","The original reserve formed on 7 April around the 181st Squadron. The later grouping drew companies from two of the regiments already listed under X Brigade.",[
    G("Mobile reserve",["recon|co|181|181st Armored Cavalry Squadron|Stanley Racecourse","recon|co|10|10th Reconnaissance Squadron|Dismounted, Moody Valley","inf|co|P|Piribebuy Company, 6th Infantry","inf|co|T|Tacuarí Company, 3rd Infantry"])
  ]);
  islands("IM","Naval infantry · Stanley defenses","marine","list","Mount Tumbledown and Stanley Common","Commander Carlos Robacio’s 5th Marine Infantry Battalion defended the approaches to Stanley. Naval supporting arms operated around Stanley Common.",[
    G("Infantry",["marine|bn|5|5th Marine Infantry Battalion|Tumbledown, Mount William and Sapper Hill"]),
    G("Support",["mg|co|MG|Heavy Machine Gun Company|12.7 mm","pioneer|co|P|Amphibious Engineer Company","art|co|B|B Battery, 1st Marine Field Artillery Battalion"])
  ]);
  islands("A","Field and air defense artillery","art","list","Stanley and Goose Green","The two main field artillery groups used 105 mm guns. The 101st provided additional heavy guns for the Stanley sector.",[
    G("Field artillery",["art|bn|3|3rd Artillery Group|Lieutenant Colonel Martín Balza","art|bn|4|4th Airborne Artillery Group|Lieutenant Colonel Carlos Quevedo","heavy|list|101|101st Artillery Group detachment|155 mm guns"]),
    G("Air defense",["aa|bn|601|601st Air Defense Artillery Group","aa|co|B|B Battery, 101st Air Defense Artillery Group"])
  ]);
  islands("E","Engineers, commandos and aviation","pioneer","list","Falkland Islands","These units supported the garrison under separate commands. Numbers repeat across service branches.",[
    G("Engineers",["pioneer|bn|601|601st Engineer Battalion","pioneer|co|9|9th Engineer Company","pioneer|co|10|10th Engineer Company"]),
    G("Special troops",["inf|co|601|601st Commando Company|Major Mario Castagneto","inf|co|602|602nd Commando Company|Major Aldo Rico","air|bn|601|601st Combat Aviation Battalion"])
  ]);
  R("south-atlantic",1982,"IV","IV Airborne Brigade · Mainland reserve","airborne","brigade","Comodoro Rivadavia",
    "The infantry remained on the mainland. The 4th Airborne Artillery Group deployed to Stanley under X Brigade.",[refs.air],[
      G("Task Force Rayo",[bnRI(2,"Airborne","airborne")]),G("Task Force Trueno",[bnRI(14,"Airborne","airborne"),bnRI(17,"Airborne","airborne")])
    ],"1982 campaign");
  R("democracy",1990,"A","Operation Alfil","navy","list","Persian Gulf",
    "The first pair sailed on 25 September 1990. The relief group took over in 1991 during enforcement of the UN embargo on Iraq.",[refs.gulf],[
      G("First deployment",["navy|list|AB|ARA Almirante Brown|Destroyer","navy|list|S|ARA Spiro|Corvette"]),
      G("Relief group",["navy|list|R|ARA Rosales|Corvette","navy|list|B|ARA Bahía San Blas|Transport"])
    ],"1990–91");
  R("democracy",1993,"BEA","Argentine Army Battalion · UNPROFOR","inf","bn","Western Slavonia, Croatia",
    "The Argentine battalion served in Sector West. Each rifle company fielded three platoons and an 81 mm mortar group. The air force supported rotations through Zagreb.",[refs.peace,refs.joint],[
      G("Headquarters at Polom Camp",["hq|co|HQ|Headquarters Company","train|co|S|Service Company"]),
      G("Rifle companies",["Bijela","Toranj","Pakrac","Batinjani","Španovica"].map((p,i)=>`inf|co|${"ABCDE"[i]}|Company ${"ABCDE"[i]}|${p}`)),
      G("Airlift",["airforce|list|V|V Squadron, 1st Air Brigade|Boeing 707"])
    ],"1993–94");
  R("democracy",1999,"K","Argentine Joint Group · KFOR","command","list","Kosovo",
    "The military contribution combined army, navy and air force personnel. The counts refer to the October deployment.",[refs.joint,refs.kosovo],[
      G("Joint contingent",["medical|list|H|Deployable joint hospital|66 personnel","pioneer|list|E|Reinforced engineer platoon|42 personnel","command|list|L|KFOR headquarters liaison team|Three officers"])
    ],"October 1999");
})();
