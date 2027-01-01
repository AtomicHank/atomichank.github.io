"use strict";
(()=>{
  const {R,G}=window.Century;
  const ref={
    old: ["Encyclopaedia Iranica · Cossack Brigade", "https://www.iranicaonline.org/articles/cossack-brigade/"],
    iranica: ["Encyclopaedia Iranica · Army", "https://www.iranicaonline.org/articles/army-vi/"],
    lashgar: ["Iranian army · Regional divisions", "https://www.kurdipedia.org/files/books/2016/93830.PDF#page=759"],
    invasion: ["Anglo-Soviet invasion of Iran", "https://en.wikipedia.org/wiki/Anglo-Soviet_invasion_of_Iran"],
    mashhad: ["77th Infantry Division of Khurasan", "https://en.wikipedia.org/wiki/77th_Infantry_Division_of_Khurasan"],
    battle: ["Operation Beit ol-Moqaddas", "https://en.wikipedia.org/wiki/Operation_Beit_ol-Moqaddas"],
    post: ["CSIS · Iranian military trends", "https://csis-website-prod.s3.amazonaws.com/s3fs-public/legacy_files/files/media/csis/pubs/iranmiltrend88-93.pdf#page=31"]
  };

  R("qajars",1900,"PC","Persian Cossack Brigade","cav","brigade","Tehran",
    "A Russian military mission trained the brigade. It grew from one cavalry regiment to two and added small artillery and infantry elements. The letters identify positions within the formation.",[ref.old],[
      G("Cavalry regiments",["cav|bn|A|Cossack cavalry regiment A","cav|bn|B|Cossack cavalry regiment B"]),
      G("Supporting troops",["art|co|G|Artillery detachment|Four pieces supplied in 1884","inf|list|I|Infantry detachment","command|list|B|Brigade band"])
    ],"c. 1900");
  R("qajars",1917,"SPR","South Persia Rifles · Southern garrisons","inf","list","Fars, Kerman and Bandar Abbas",
    "British officers raised this local force during the First World War. The two brigade groups below show the intended mix of arms. Recruiting fell short of the plan. The Bandar Abbas figure comes from the June return.",
    [["National Army Museum · Persia mission","https://www.nam.ac.uk/explore/persia-mission"],["South Persia Rifles · Organisation and recruiting, 1917","https://www.greatwar.ie/wp-content/uploads/2016/03/South-Persia-Rifles.pdf#page=15"]],[
      ...[["F","Fars Brigade · Shiraz"],["K","Kerman Brigade · Detachment at Saidabad"]].map(([code,title])=>G(title,[
        "inf|list|I|Infantry","cav|list|C|Cavalry","mg|co|MG|Machine gun company","pioneer|co|E|Engineer field company","art|list|FA|Field artillery","art|co|M|Mountain battery"
      ],"inf","brigade",code)),
      G("Coastal garrison",["inf|bn|BA|Bandar Abbas Battalion|About 650 men"])
    ],"June 1917");
  R("qajars",1921,"PC","Persian Cossack Division","cav","division","Qazvin and Tehran",
    "The brigade acquired divisional status in 1916. Reza Khan took a column from Qazvin into Tehran in February 1921. Accounts give different strengths for that column.",[ref.old,ref.iranica],[
      G("Concentration after the Gilan campaign",["cav|list|Q|Cossack Division at Qazvin","cav|list|T|Reza Khan’s Tehran column|Estimates range from 1,500 to 3,000 men"])
    ],"February 1921");
  R("qajars",1922,"A","Five regional divisions","command","army","Ministry of War",
    "The January orders called for five divisions of 10,000 men. The cities identify the planned regional headquarters. Actual strengths varied.",[ref.lashgar,ref.iranica],[
      G("Divisional headquarters",["1st Central Division|Tehran","2nd Northwestern Division|Tabriz","3rd Western Division|Hamadan","4th Southern Division|Isfahan","5th Khorasan Division|Mashhad"].map((s,i)=>`inf|list|${i+1}|${s}`))
    ],"January 1922");
  const eastern=[
    ["Qatar Digital Library · Military report on Persia, folio 45v","https://qdl.qa/en/archive/81055/vdc_100040937079.0x000060"],
    ["Qatar Digital Library · Military report on Persia, folio 46r","https://qdl.qa/en/archive/81055/vdc_100040937079.0x000061"],
    ["Qatar Digital Library · Military report on Persia, p. 80","https://www.qdl.qa/download/pdf/81055_vdc_100000000239.0x00012d_en.pdf#page=99"]
  ];
  R("pahlavis",1930,"E","Eastern Division · Khorasan and Sistan","inf","division","Mashhad",
    "The Indian General Staff recorded two composite brigades and a detached regiment. The 25th had three authorised infantry battalions. A fourth trained recruits while the unit awaited approval from Tehran.",eastern,[
      G("Mashhad Composite Brigade",["inf|reg|25|25th Shahpur Infantry Regiment|Three rifle companies per battalion|3|3","cav|bn|21|21st Bahrami Cavalry Regiment|About 450 cavalrymen||4","art|bn|19|19th Artillery Regiment|Four field guns and four mountain guns||2","cav|list|C|Additional cavalry regiment forming"],"inf","brigade","M"),
      G("Bujnurd Composite Regiment",["inf|bn|I|Infantry battalion|Three rifle companies||3","cav|co|C|Cavalry squadron","art|list|G|One mountain gun and four machine guns"],"inf","reg","B"),
      G("Sistan Composite Brigade · Sarbaz",["inf|bn|Z|Zabuli Infantry Regiment|Single battalion of about 500 men","cav|list|C|Cavalry contingent|About 250 men","art|list|G|Two guns"],"inf","brigade","S")
    ],"January–March 1930");
  R("pahlavis",1930,"25","25th Shahpur Infantry Regiment","inf","reg","Mashhad",
    "Rifle companies ran consecutively from 1 to 9 across the three battalions. Each company had three platoons with four sections per platoon. The 10th Company controlled the regiment’s machine guns.",eastern,[
      ...["I","II","III"].map((n,i)=>G("Battalion "+n,[1,2,3].map(j=>`inf|co|${3*i+j}|Rifle Company ${3*i+j}|Three platoons of four sections`),"inf","bn",n)),
      G("Regimental troops",["mg|co|10|10th Company · Machine guns","inf|list|IV|Training battalion|Raised in October 1929 above the authorised strength"])
    ],"Early 1930");
  R("pahlavis",1930,"21","21st Bahrami Cavalry Regiment","cav","reg","Mashhad Composite Brigade",
    "Each pair of squadrons formed a tactical subdivision with two Lewis guns. A squadron had three troops and a reported strength of 107 men.",
    [eastern[2]],[
      ...[1,2].map(n=>G("Squadron group "+n,[2*n-1,2*n].map(i=>`cav|co|${i}|Squadron ${i}|Three troops · 107 men`),"cav","list",n))
    ],"January 1930");
  R("pahlavis",1930,"19","19th Artillery Regiment","art","reg","Mashhad Composite Brigade",
    "The regiment fielded eight guns in two batteries. Divisional signal personnel operated the telephone exchange in Mashhad.",
    [eastern[2]],[
      G("Regimental batteries",["horseArt|co|H|Horse Artillery Battery|Two sections, each with two field guns","art|co|M|Mountain Pack Battery|Four British 10-pounder mountain guns"],"art")
    ],"January 1930");
  const central=(n,count)=>G("Central Division "+n,[
    ...Array.from({length:count},(_,i)=>`inf|reg|${i+1}|Infantry regiment ${i+1}`),
    ...[1,2,3].map(i=>`cav|bn|${i}|Cavalry regiment ${i}`),
    ...[1,2].map(i=>`art|bn|${i}|${n===1?"Mountain artillery":"Artillery"} regiment ${i}`),
    "pioneer|list|E|Engineer battalions"
  ],"inf","division",n);
  R("pahlavis",1941,"C","Central divisions and the Tehran mechanised brigade","command","list","Central Iran",
    "This establishment counts the regiments within the two central divisions. The regimental numbers show positions within each arm. The Tehran brigade’s fifty tanks per battalion represent capacity.",
    [["Iranian ground forces · Divisional structure, 1941","https://en.wikipedia.org/wiki/Structure_of_the_Iranian_Army#Divisions_of_the_Ground_Forces,_1941"]],[
      central(1,4),central(2,3),
      G("Tehran Independent Mechanised Brigade",["armor|bn|L|Light tank battalion|50 tanks","armor|bn|M|Medium tank battalion|50 tanks"],"armor","brigade","T")
    ]);
  R("pahlavis",1941,"IA","Iranian Army · Allied invasion","command","army","Iran",
    "These temporary wartime groupings show selected Iranian divisions on the southern, western and northern fronts.",[ref.invasion,ref.mashhad],[
      G("Khuzestan",[1,2,6,16].map(n=>`inf|list|${n}|Infantry Division ${n}`)),
      G("Kermanshah and Sanandaj",["inf|list|5|5th Infantry Division","inf|list|12|12th Infantry Division"]),
      G("Northern approaches",["inf|list|3|3rd Division|Azerbaijan","inf|list|15|15th Division|Ardabil","inf|list|9|9th Eastern Division|Mashhad"])
    ],"August 1941");
  const battalions=(num,k,t)=>Array.from({length:num},(_,i)=>`${k}|bn|${i+1}|${t} battalion · ${i+1}|Establishment position`);
  R("pahlavis",1977,"IG","Imperial Iranian Ground Forces","command","army","Iran",
    "The regular army fielded three armoured divisions and four infantry divisions. This establishment shows one armoured division alongside the independent brigades. The battalion labels indicate positions within each arm.",[ref.iranica],[
      G("Armoured division · Tank units",battalions(6,"armor","Tank"),"armor","division","AD"),
      G("Armoured division · Mechanised units",battalions(5,"mech","Mechanised infantry")),
      G("Independent formations",["airborne|list|AB|Airborne brigade","inf|list|SF|Special forces brigade","inf|list|I|Two independent infantry brigades","air|list|AV|Army Aviation Command"])
    ]);
  R("islamic-republic",1980,"92","92nd Armoured Division · Khuzestan","armor","division","Southwestern Iran",
    "The division covered the approaches to Khorramshahr, Ahvaz and Dezful at the start of the Iraqi invasion. Equipment included M60A1 tanks and M113 carriers.",
    [["CSIS · Iran–Iraq War, opening deployments","https://csis-website-prod.s3.amazonaws.com/s3fs-public/legacy_files/files/media/csis/pubs/9005lessonsiraniraqii-chap04.pdf#page=12"],["92nd Armoured Division · September 1980","https://en.wikipedia.org/wiki/92nd_Armored_Division"]],[
      G("Armoured brigades",["armor|list|1|1st Armoured Brigade|West of Khorramshahr and south of Ahvaz","armor|list|2|2nd Armoured Brigade|West of Dezful","armor|list|3|3rd Armoured Brigade|West of Ahvaz"],"armor"),
      G("Reconnaissance",["recon|bn|283|283rd Armoured Cavalry Battalion"],"recon")
    ],"September 1980");
  R("islamic-republic",1980,"AF","Air Force · Phantom wings","airforce","list","Mehrabad and Nojeh",
    "Two of Iran’s F-4 wings at the outbreak of war with Iraq operated both fighter and reconnaissance variants. The 11th wing shared its RF-4Es with the 1st reconnaissance wing.",
    [["Air Combat Information Group · Iranian F-4 units","https://acig.org/artman/publish/printer_366.shtml"]],[
      G("11th Tactical Fighter Wing · Mehrabad",["airforce|list|11|11th Squadron · Instructors|Fighter weapons school","airforce|list|12|12th Tactical Fighter Squadron"],"airforce"),
      G("31st Tactical Fighter Wing · Nojeh",["airforce|list|31|31st Tactical Fighter Squadron","airforce|list|32|32nd Tactical Fighter Squadron"],"airforce")
    ],"September 1980");
  const op="islamic-republic";
  const note="Regular army formations and Revolutionary Guard units operated under a joint command. The numbers assigned to unnamed battalions show their positions in each brigade.";
  function action(key,name,groups){
    R(op,1982,key,name+" Headquarters · Beit ol-Moqaddas","command","corps","Khuzestan",note,[ref.battle],groups,"April–May 1982");
  }
  action("F","Fath",[
    G("92nd Armoured Division",["armor|list|1|1st Brigade","armor|list|2|2nd Brigade|Reserve","armor|list|3|3rd Brigade"],"armor","division","92"),
    G("Other regular units",["armor|list|37|37th Armoured Brigade","airborne|list|55|55th Airborne Brigade","inf|bn|151|151st Battalion","art|list|FA|Eight artillery battalions"]),
    ...[[14,"Imam Hossein"],[8,"Najaf Ashraf"],[25,"Karbala"]].map(([n,name])=>G(`Guards · ${name} Brigade ${n}`,battalions(7,"inf","Infantry"),"inf","brigade",n))
  ]);
  action("N","Nasr",[
    G("21st Hamzeh Infantry Division",[1,2,3,4].map(n=>`inf|list|${n}|Brigade ${n}`+(n===4?"|Reserve":"")),"inf","division","21"),
    G("Army support",["airborne|list|23|23rd Airborne Special Forces Brigade","art|list|FA|Six artillery battalions","pioneer|bn|21|21st Division engineer battalion"]),
    G("Guards · 5th Nasr Division",["inf|list|7|7th Vali-e-Asr Brigade","inf|list|27|27th Mohammad Rasulullah Brigade","inf|list|46|46th Fajr Brigade","inf|list|22|22nd Badr Brigade","armor|bn|30|Tank battalion from 30th Armoured Brigade"],"inf","division","5")
  ]);
  action("Q","Qods",[
    ...[1,2,3].map(n=>G(`16th Armoured Division · Brigade ${n}`,[...battalions(2,"armor","Tank"),...battalions(n===3?1:2,"mech","Mechanised infantry")],"armor","brigade",n)),
    G("58th Zolfaqar Commando Brigade",[...battalions(4,"inf","Infantry"),"armor|bn|T|Tank battalion"],"inf","brigade","58"),
    G("Attached army units",["armor|co|254|Company from 254th Tank Battalion","art|list|FA|Six artillery battalions"]),
    ...[[31,"Ashura",7],[21,"Imam Reza",8],[37,"Noor",8],[41,"Tharallah",7],[43,"Beit ol-Moqaddas",8]].map(([n,name,size])=>G(`Guards · ${name} Brigade ${n}`,battalions(size,"inf","Infantry"),"inf","brigade",n))
  ]);
  R("islamic-republic",1988,"IR","Iranian Navy · Operation Praying Mantis","navy","list","Persian Gulf",
    "Three Iranian warships engaged US forces in separate actions on 18 April. The list excludes the Revolutionary Guard’s smaller craft.",
    [["Naval History and Heritage Command · Operation Praying Mantis","https://www.history.navy.mil/content/history/nhhc/about-us/leadership/director/directors-corner/h-grams/h-gram-018/h-018-1.html"]],[
      G("Frigates",["navy|list|74|Sahand|Sunk","navy|list|73|Sabalan|Damaged"],"navy"),
      G("Missile patrol boat",["navy|list|225|Joshan|Sunk"],"navy")
    ],"18 April 1988");
  R(op,1994,"A","Regular army · Postwar reorganisation","command","army","Iran",
    "A 1994 estimate counted twelve division equivalents in the regular army. Other estimates differed over the size of each formation. The chart excludes Revolutionary Guard formations.",[ref.post],[
      G("Ground forces",["armor|list|A|Two armoured divisions with three brigades each","armor|list|B|Two armoured divisions with four brigades each","inf|list|I|Seven infantry divisions","inf|list|SF|Special forces division|Four brigades"])
    ]);
  R("islamic-republic",1998,"A","Regular army · Regional sectors","command","army","Iran",
    "The contemporary reconstruction groups formations by operational sector. The southern and western armoured division identifications remain uncertain. Artillery entries preserve unit numbers where the sources disagree on echelon.",
    [["Iranian Army · Order of battle, circa 1998","https://en.wikipedia.org/wiki/Structure_of_the_Iranian_Army#Army_Order_of_Battle,_c._1998"],["CSIS · The Gulf and Transition, November 2000","https://csis-website-prod.s3.amazonaws.com/s3fs-public/publication/001102_gulf_mainfullreport.pdf#page=184"]],[
      G("South · Dezful",["armor|list|A|Armoured division|Reported as 81st or 92nd","inf|list|45|45th Commando Brigade"]),
      G("North · Rezaiyeh",["mech|list|28|28th Mechanised Infantry Division","inf|list|64|64th Infantry Division","inf|list|40|40th Infantry Brigade","inf|list|25|25th Commando Brigade","art|list|11|11th Artillery"]),
      G("West · Kermanshah",["armor|list|A|Armoured division|Reported as 16th or 18th","armor|list|81|81st Armoured Division","mech|list|84|84th Mechanised Infantry Division","inf|list|23|23rd Commando Division","inf|list|35|35th Commando Brigade","inf|list|58|58th Commando Brigade","pioneer|list|411|411th Engineer formation",...[22,23,44,55].map(n=>`art|list|${n}|Artillery formation ${n}`)]),
      G("East · Birjand",["armor|list|88|88th Armoured Division","inf|list|30|30th Infantry Division","inf|list|77|77th Infantry Division"]),
      G("Airmobile forces",["airborne|list|29|29th Airmobile Commando Division","airborne|list|55|55th Airborne Division"])
    ],"c. 1998");
})();
