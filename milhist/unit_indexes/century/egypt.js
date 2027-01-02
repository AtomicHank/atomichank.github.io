"use strict";
(()=>{
  const {R,G}=window.Century;
  const ref={
    sudan: ["Chakoten · Sudanese infantry", "https://www.chakoten.dk/wp-content/uploads/Britains-figures-Sudanese-Infantry-1.pdf#page=2"],
    sudan2: ["Royal Holloway · Egyptian Army in Sudan", "https://repository.royalholloway.ac.uk/file/4a2a7ae3-8024-4455-98a6-d860c33151d3/1/10096425.pdf#page=45"],
    darfur: ["Darfur expedition, 1916", "https://en.wikipedia.org/wiki/Invasion_of_Darfur_%281916%29"],
    arab: ["Nafziger · Arab forces, 1918", "https://www.314th.org/Nafziger-Collection-of-Orders-of-Battle/918BBPB.pdf#page=1"],
    morris: ["Benny Morris · 1948", "https://www.rahs-open-lid.com/wp-content/uploads/2024/01/Morris-Benny-1948_-A-History-of-the-First-Arab-Israeli-War-Yale-University-Press-2008.pdf#page=250"],
    ar48: ["Steven Thomas · Arab forces in 1948", "https://balagan.info/arab-order-of-battle-in-the-1948-arab-israeli-war"],
    suez: ["Suez 1956 · Egyptian forces in Sinai", "https://www.canadianairborneforces.ca/_files/ugd/1fde60_1c68b59b9f0d42c2b5e70c5e047eecc8.pdf#page=72"],
    suez2: ["Steven Thomas · Egyptian forces in 1956", "https://balagan.info/egyptian-order-of-battle-in-the-1956-arab-israeli-war"],
    cairo: ["Suez 1956 · Egyptian Army", "https://www.canadianairborneforces.ca/_files/ugd/1fde60_1c68b59b9f0d42c2b5e70c5e047eecc8.pdf#page=65"],
    six: ["Six-Day War · Order of battle", "https://en.wikipedia.org/wiki/Six-Day_War_order_of_battle"],
    sinai: ["Combat Studies Institute · Key to the Sinai", "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/key-to-the-sinai.pdf#page=96"],
    war: ["1973 Arab–Israeli War · Orders of battle", "https://static1.1.sqspcdn.com/static/f/193949/12607833/1307560737270/Frank%27s%2BCombined%2B1973%2BHandout.pdf#page=9"],
    crossing: ["Combat Studies Institute · Suez Canal crossing", "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/mcgrath_crossing.pdf#page=162"],
    arm21: ["Second Army of Egypt", "https://en.wikipedia.org/wiki/Second_Army_(Egypt)"],
    gulf: ["Andrew Leyden · Gulf War Debriefing Book", "https://mcoecbamcoepwprd01.blob.core.usgovcloudapi.net/library/ebooks/Gulf_War_Debriefing_Book_Andrew_Leyden.pdf#page=56"],
    wavell: ["London Gazette · Wavell’s Middle East dispatch", "https://www.ibiblio.org/hyperwar/UN/UK/LondonGazette/37609.pdf#page=1"],
    csis: ["CSIS · Perilous Prospects, 1995", "https://csis-website-prod.s3.amazonaws.com/s3fs-public/legacy_files/files/media/csis/pubs/951219perilousprospects.pdf#page=51"]
  };

  const infantry=n=>`inf|bn|${n}|Infantry Battalion ${n}`;
  R("khedivate",1900,"EA","Sudanese infantry of the Egyptian Army","inf","list","Anglo-Egyptian Sudan",
    "Sudanese battalions used Roman numerals. This register covers the six battalions in the Sudanese series around 1900. The XIV Battalion disbanded in 1902.",[ref.sudan,ref.sudan2],[
      G("Sudanese regulars",["IX","X","XI","XII","XIII","XIV"].map(n=>`inf|bn|${n}|${n} Sudanese Infantry Battalion`))
    ],"c. 1900");
  const battalionSlots=(count,title,companies)=>Array.from({length:count},(_,i)=>`inf|bn|${i+1}|${title} · ${i+1}|Establishment position||${companies||""}`);
  R("khedivate",1908,"EA","Egyptian Army · Mobilised establishment","command","army","Egypt and Sudan",
    "The establishment totalled 18,000 men. Each infantry battalion added two companies on mobilisation, bringing it to six. The unit labels indicate positions in each branch.",
    [["Encyclopædia Britannica, 1911 · Egypt, army establishment of 1908","https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Egypt/1_Modern_Egypt"]],[
      G("Egyptian infantry",battalionSlots(9,"Egyptian infantry battalion",6)),
      G("Sudanese infantry",battalionSlots(6,"Sudanese infantry battalion",6)),
      G("Mounted units",["cav|co|A|Egyptian cavalry squadron A|116 men","cav|co|B|Egyptian cavalry squadron B|116 men","cav|co|S|Sudanese cavalry squadron|116 men","cav|list|CC|Camel Corps|626 men"]),
      G("Artillery",[...[1,2,3,4].map(n=>`art|co|${n}|Field battery ${n}`),"mg|co|M|Maxim battery"]),
      G("Medical and river services",["medical|list|H|Fourteen station hospitals|One mobile field hospital per brigade in wartime","navy|list|N|Seven Nile gunboats"])
    ]);
  R("sultanate",1914,"EA","Egyptian Army · Home defence","command","army","Egypt and Sudan",
    "The Egyptian Army entered the war with seventeen infantry battalions. Many served in Sudan. The chart shows the wartime starting establishment, with numbers marking slots in each arm.",
    [["Egyptian Army · First World War","https://en.wikipedia.org/wiki/Egyptian_Army#World_War_I"]],[
      G("Egyptian infantry",battalionSlots(9,"Egyptian infantry battalion")),
      G("Sudanese infantry",battalionSlots(8,"Sudanese infantry battalion")),
      G("Mounted units",[...["A","B","C"].map(n=>`cav|co|${n}|Mounted infantry company ${n}`),"cav|list|CC|Camel Corps"]),
      G("Territorial units",["inf|list|M|Local militia contingents"])
    ],"1914 establishment");
  R("sultanate",1916,"DF","Darfur expedition · Frontier column","command","list","Um Shanga",
    "The advance column crossed into Darfur on 16 March. Five companies of the Camel Corps went forward with scouts and supporting weapons. The company numbers below indicate positions in the column.",[ref.darfur],[
      G("Camel Corps",[1,2,3,4,5].map(n=>`cav|co|${n}|Camel company ${n}|Camel-mounted troops`),"cav","bn","CC"),
      G("Attached troops",["cav|list|MI|Mounted infantry scouts","art|co|12|12-pounder battery","mg|co|MG|Maxim battery"])
    ],"16 March 1916");
  R("sultanate",1916,"DF","Darfur Field Force · Advance on al-Fashir","command","list","Abiad, Sudan",
    "Philip Kelly assembled a larger column at Abiad in May. The eight infantry companies came from the XIII and XIV Sudanese and Arab battalions. Numbers identify positions across the combined contingent.",
    [ref.darfur,["London Gazette · Egyptian Army operations in Sudan","https://www.thegazette.co.uk/London/issue/31358/supplement/6488/data.pdf#page=1"]],[
      G("XIII and XIV Sudanese and Arab battalions",Array.from({length:8},(_,i)=>`inf|co|${i+1}|Infantry company ${i+1}`)),
      G("Camel Corps",[1,2,3,4].map(n=>`cav|co|${n}|Camel company ${n}`),"cav"),
      G("Support",["recon|list|MI|Sixty mounted scouts","art|list|G|Eight field guns","mg|list|M|Fourteen supporting Maxim guns|Two additional Maxims with the Camel Corps","medical|list|H|Field hospital"])
    ],"14 May 1916");
  R("sultanate",1918,"CC","Egyptian detachments with the Arab Northern Army","train","list","Aqaba and the Hejaz",
    "Nafziger records an Egyptian Camel Corps company with the British section of Faisal’s army. The transport and labour troops and wireless station appear as separate entries under that command.",[ref.arab],[
      G("British section · P. C. Joyce",["cav|co|CC|Egyptian Camel Corps company|Capt. F. G. Peake","train|list|T|Transport and labour corps","signal|list|W|Aqaba wireless station"])
    ],"February–April 1918");
  R("kingdom",1939,"RA","Royal Egyptian Army · Mobilisation","command","army","Egypt",
    "Wavell’s Middle East dispatch distinguishes the Egyptian establishment from British forces in Egypt. It enumerates units by arm. Letters and numbers identify positions in each series.",[ref.wavell],[
      G("Regular infantry",Array.from({length:9},(_,i)=>`inf|bn|${i+1}|Regular infantry battalion · ${i+1}`)),
      G("Reserve infantry",Array.from({length:9},(_,i)=>`inf|bn|${i+1}|Reserve infantry battalion · ${i+1}`)),
      G("Machine guns",["mg|bn|A|Machine gun battalion A","mg|bn|B|Machine gun battalion B"]),
      G("Mounted and motorised troops",["armor|bn|T|Light tank regiment","recon|bn|L|Light car regiment","cav|bn|C|Horsed cavalry regiment"]),
      G("Anti-tank and coast artillery",["at|co|AT|Two-pounder battery","at|co|A|Fortress anti-tank battery A","at|co|B|Fortress anti-tank battery B",...["A","B","C","D"].map(n=>"heavy|co|"+n+"|Heavy coast defence battery "+n)]),
      G("Air defence",["aa|bn|A|Anti-aircraft regiment A","aa|bn|B|Anti-aircraft regiment B","aa|bn|L|Light anti-aircraft regiment","aa|list|S|Two searchlight regiments"]),
      G("Frontier Force",Array.from({length:8},(_,i)=>`recon|co|${i+1}|Light car squadron · ${i+1}`))
    ],"September 1939");
  R("kingdom",1948,"EF","Egyptian Expeditionary Force","inf","brigade","El Arish to Gaza",
    "Ahmed Ali al-Muwawi led a reinforced brigade into Palestine. This view shows the opening force. Reinforcements arriving later in the campaign changed its composition.",[ref.morris,ref.ar48],[
      G("Infantry column",[1,6,9].map(infantry)),
      G("Fire support and reconnaissance",["mg|bn|S|Support Battalion|Machine guns and 3-inch mortars","art|bn|FA|Field Artillery Battalion|24 guns, 25-pounders","recon|bn|AC|Armoured Car Battalion|24 armoured cars","at|list|AT|Anti-tank detachment","aa|list|AA|Anti-aircraft detachment"])
    ],"15–16 May 1948");
  R("republic",1956,"3","3rd Infantry Division","inf","division","Northern Sinai",
    "Returns for the opening of the Suez campaign differ over battalion attachments. The groups show the Rafah and Abu Ageila sectors and selected El Arish troops.",[ref.suez,ref.suez2],[
      G("El Arish · 4th Infantry Brigade",[infantry(10),infantry(12),"recon|co|R|Jeep reconnaissance company","armor|co|S|Sherman tank squadron"],"inf","brigade","4"),
      G("Rafah · 5th Infantry Brigade",["inf|list|I|Three infantry battalions","armor|co|T|Tank company, 3rd Armoured Battalion","art|bn|FA|Field Artillery Battalion|25-pounders","at|co|AT|Anti-tank battery|Archer self-propelled guns"],"inf","brigade","5"),
      G("Abu Ageila · 6th Infantry Brigade",[infantry(17),infantry(18),"inf|bn|289|289th Reserve Infantry Battalion","recon|co|2|2nd Reconnaissance Company","aa|co|AA|Light anti-aircraft company","art|bn|3|3rd Artillery Regiment|16 guns, 25-pounders","at|co|78|78th Anti-tank Battery","at|co|94|94th Anti-tank Battery"],"inf","brigade","6")
    ],"October 1956");
  R("republic",1956,"4","4th Armoured Division · Strategic reserve","armor","division","West of Cairo",
    "The reserve division was still working up. The order of battle identifies two tank regiments and a self-propelled gun battalion with its 2nd Armoured Brigade.",[ref.cairo],[
      G("2nd Armoured Brigade",["armor|bn|H|Heavy tank regiment|32 IS-3 tanks","armor|bn|M|Medium tank regiment|48 T-34/85 tanks in three squadrons||3","at|bn|SP|Tank destroyer battalion|20 SU-100s"],"armor","brigade","2")
    ],"October 1956");
  R("republic",1956,"EN","Egyptian Navy · Suez Crisis","navy","list","Eastern Mediterranean",
    "The destroyer force included former British ships and two Soviet destroyers acquired in the spring. The roster groups vessels by class at the start of the crisis.",
    [["Suez 1956 · Egyptian naval forces, p. 91","https://www.canadianairborneforces.ca/_files/ugd/1fde60_1c68b59b9f0d42c2b5e70c5e047eecc8.pdf#page=91"]],[
      G("Z-class destroyers",["navy|list|Q|El-Quahar|Former HMS Myngs","navy|list|F|El-Fayeh|Former HMS Zenith"],"navy"),
      G("Skory-class destroyers",["navy|list|N|El Nasser","navy|list|Z|El-Zaffer"],"navy"),
      G("Hunt-class escorts",["navy|list|10|Ibrahim el-Awal","navy|list|11|Mohamed Ali el-Kebir"],"navy"),
      G("Black Swan-class frigate",["navy|list|41|Tarik|Former HMS Whimbrel"],"navy")
    ],"October 1956");
  R("united-arab-republic",1967,"SF","Sinai Front Command","command","army","Sinai and Gaza",
    "The front controlled six principal divisions, the Gaza-based Palestine Liberation Army formation and several independent units.",[ref.six],[
      G("Infantry divisions",[2,3,7].map(n=>`inf|list|${n}|Infantry Division ${n}`).concat("inf|list|20|20th Palestine Liberation Army Division")),
      G("Armour and mobile reserves",["armor|list|4|4th Armoured Division","mech|list|6|6th Mechanised Division","mech|list|S|Task Force Shazli","armor|list|1|1st Armoured Brigade","armor|list|125|125th Armoured Brigade"])
    ],"June 1967");
  R("united-arab-republic",1967,"2","2nd Infantry Division · Abu Ageila","inf","division","Umm Katef and Abu Ageila",
    "The 12th Infantry Brigade held the main position. The division’s reconnaissance battalion reported through both front headquarters and the brigade. The chart separates divisional support from the brigade.",[ref.sinai],[
      G("12th Infantry Brigade",["inf|list|I|Infantry battalions in the Umm Katef defences","at|list|AT|Anti-tank positions"],"inf","brigade","12"),
      G("Divisional troops",["recon|bn|2|2nd Reconnaissance Battalion|One company detached","armor|bn|T|Tank battalion|T-34/85","art|list|FA|Field artillery group"])
    ],"5–6 June 1967");
  const kinds={i:["inf","Infantry"],t:["armor","Armoured"],m:["mech","Mechanised"],a:["art","Artillery"]};
  function brigade(token){
    const [type,label]=kinds[token[0]],number=token.slice(1);
    const battalions={i:["inf","inf","mech","armor","art"],m:["mech","mech","mech","armor","art"],t:["armor","armor","armor"],a:["art","art","art","art","art","mortar"]}[token[0]];
    const roles={inf:"Infantry",mech:"Mechanised infantry",armor:"Tank",art:"Field artillery",mortar:"Heavy mortar"};
    return G(`${label} Brigade ${number}`,battalions.map((k,i)=>`${k}|bn|${i+1}|${roles[k]} battalion · ${i+1}|Establishment model`),type,"brigade",number);
  }
  for(const [n,army,units] of [[2,2,"i4 i120 m117 a59 t24"],[16,2,"i16 i112 m3 a41 t14"],[18,2,"i134 m136 t15"],[7,3,"i11 i12 m8 a49 t25"],[19,3,"i5 i7 m2 a69 t3"]]){
    R("october-war",1973,n,`Infantry Division ${n} · Canal crossing`,"inf","division",army===2?"Second Army · Northern canal zone":"Third Army · Southern canal zone",
      "The final tank brigade reinforced the infantry division for the crossing. The named brigades follow the October order of battle. Battalion numbers show positions in the brigade establishment."+ (n===18?" The 135th Brigade served separately at Port Said.":""),[ref.crossing,ref.war],units.split(" ").map(brigade),"October 1973");
  }
  R("october-war",1973,"21","21st Armoured Division","armor","division","Second Army",
    "The 14th Armoured Brigade initially supported the 16th Infantry Division. The division retained its 1st Armoured Brigade and 18th Mechanised Brigade. Battalion numbers indicate positions in a typical brigade.",[ref.arm21,ref.war],[brigade("t1"),brigade("m18"),G("Artillery and detached armour",["art|list|51|51st Artillery Brigade","armor|list|14|14th Armoured Brigade|Attached to 16th Infantry Division"])],"October 1973");
  R("october-war",1973,"182","182nd Parachute Brigade","airborne","brigade","Ismailia",
    "The brigade defended the approaches south of Ismailia in October. Each of its three parachute battalions had three companies in the published account.",[ref.arm21],[
      G("Parachute battalions",[81,85,89].map(n=>`airborne|bn|${n}|Parachute Battalion ${n}|Three companies||3`))
    ],"October 1973");
  R("peacekeeping",1991,"EF","Egyptian corps · Operation Desert Storm","command","corps","Joint Forces Command North",
    "The Egyptian ground contingent in the coalition grouped two divisions and a ranger regiment. The chart identifies the formations that crossed from Saudi Arabia into Kuwait.",[ref.gulf],[
      G("Egyptian contingent",["mech|list|3|3rd Mechanised Division","armor|list|4|4th Armoured Division","inf|reg|R|Egyptian Ranger Regiment"])
    ],"February 1991");
  const peacekeepers=["Egyptian State Information Service · Egypt and Africa, p. 62","https://africa.sis.gov.eg/media/3967/egypt-and-africa.pdf#page=62"];
  R("peacekeeping",1994,"UN","Egyptian brigade · UNOSOM II","mech","brigade","Mogadishu, Somalia",
    "Three Egyptian battalions guarded Mogadishu’s port and airport. The Egyptian contingent also helped train Somali police. Letters distinguish the battalions in the United Nations report.",
    [["United Nations · Secretary-General’s report S/1994/614, p. 6","https://digitallibrary.un.org/record/188070/files/S_1994_614-EN.pdf#page=6"],peacekeepers],[
      G("Port and airport security",["A","B","C"].map(n=>"mech|bn|"+n+"|Mechanised infantry battalion "+n),"mech")
    ],"1994 mission report");
  R("peacekeeping",1995,"EA","Egyptian Army · National establishment","command","army","Egypt",
    "The December assessment grouped the ground forces into two armies and four military districts. These are national formation totals. Strength in the field depended on reserve mobilisation.",[ref.csis],[
      G("Divisional forces",["armor|list|AD|Four armoured divisions","mech|list|MD|Eight mechanised infantry divisions"]),
      G("Independent formations",["guards|list|RG|Republican Guard armoured brigade","armor|list|A|Two independent armoured brigades","mech|list|M|Four independent mechanised brigades","airborne|list|AM|Two air-mobile brigades","airborne|list|P|One parachute brigade","inf|list|C|Seven commando groups"])
    ]);
  R("peacekeeping",1998,"UN","Egyptian contingent · MINURCA","command","list","Central African Republic",
    "The December UN return reports 125 Egyptian personnel. Egypt’s mission history identifies mechanised infantry, with support elements joining over the course of the deployment.",
    [["United Nations · MINURCA return, 17 December 1998","https://digitallibrary.un.org/record/266262/files/S_1998_1203-EN.pdf#page=14"],peacekeepers],[
      G("Personnel return",["hq|list|S|Five staff officers","mech|list|M|Mechanised infantry contingent|120 troops"])
    ],"17 December 1998");

  R("republic",1955,"A","Egyptian Army · before expansion","command","army","Egypt",
    "The military aid assessment used approximately 71,000 personnel as the army baseline for 1955. It distinguished seven infantry brigades from three armoured groups. The numbers on the cards show totals by type.",
    [["US intelligence assessment · Military Aid Program, section IV A","https://www.cia.gov/readingroom/docs/DOC_0000496350.pdf#page=21"]],[
      G("Field forces",["inf|list|7|Seven infantry brigades","armor|list|3|Three armoured groups"])
    ]);
  R("united-arab-republic",1964,"Y","Egyptian expeditionary force · Yemen","command","army","Yemen Arab Republic",
    "By 1964 General Anwar al-Qadi commanded about 70,000 personnel in Yemen. These entries identify selected land, air and sea elements from the wider intervention. The estimate covers the entire expeditionary force.",
    [["US Army Infantry · Egypt’s Yemen war, April–August 2012, p. 22","https://www.benning.army.mil/Infantry/Magazine/issues/2012/APR-AUG/pdfs/APR-AUG12.pdf#page=24"],["Mohamed Fawzi · Reconstructing a Shattered Egyptian Army, intervention in Yemen","https://www.scribd.com/document/233491228/SNEAK-PEEK-Reconstructing-a-Shattered-Egyptian-Army-War-Minister-Gen-Mohamed-Fawzi-s-Memoirs-1967-1971"]],[
      G("Selected army elements",["armor|list|1|One armoured division","inf|list|7|Seven special forces battalions","art|list|10|Ten artillery battalions"]),
      G("Air component",["airforce|list|AF|MiG-15 and MiG-17 aircraft"],"airforce"),
      G("Maritime support",["navy|list|D|One destroyer","navy|list|F|Two frigates","navy|list|T|Two troop transports","navy|list|M|One minesweeper"],"navy")
    ],"1964 · campaign strength");
  R("october-war",1979,"A","Sinai · peace treaty force limits","mech","division","Sinai zones A and B",
    "Annex I authorised up to 22,000 Egyptian personnel, 230 tanks and 480 armoured personnel vehicles in Zone A. Zone B permitted another 4,000 personnel in four lightly equipped border battalions. These are treaty ceilings. Letters and numbers distinguish authorised slots and company diagrams illustrate their roles.",
    [["UN Treaty Series · Egypt–Israel treaty, Annex I, Article II","https://peacemaker.un.org/sites/default/files/document/files/2024/05/eg20il790326egypt20and20israel20treaty20of20peace.pdf#page=7"],["Treaty of Peace · Egyptian zones A and B","https://israeled.org/wp-content/uploads/2015/06/1979-3-March-26-Peace-Treaty-between-Israel-and-Egypt.pdf#page=5"]],[
      G("Zone A · mechanized infantry division",["mech|list|3|Three mechanized infantry brigades","armor|list|1|One armoured brigade"],"mech"),
      G("Zone A · up to 126 field pieces",[1,2,3,4,5,6,7].map(n=>"art|bn|"+n+"|Field artillery battalion · "+n+" of 7"),"art"),
      G("Zone A · up to 126 guns of 37 mm or larger",[1,2,3,4,5,6,7].map(n=>"aa|bn|"+n+"|Antiaircraft artillery battalion · "+n+" of 7"),"aa"),
      G("Zone B · border units",[1,2,3,4].map(n=>"inf|bn|"+n+"|Border battalion · "+n+" of 4"))
    ],"26 March 1979");
})();
