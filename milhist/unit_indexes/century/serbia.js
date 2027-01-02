"use strict";
(()=>{
  const {R,G}=window.Century;
  const refs={
    kumanovo: ["Nafziger 912SXAA · Serbian First Army in 1912","https://www.314th.org/Nafziger-Collection-of-Orders-of-Battle/912SXAA.pdf#page=1"],
    mobil: ["Serbian Army · Mobilisation and recruitment in 1914","https://en.wikipedia.org/wiki/Structure_of_the_Serbian_Army_during_World_War_I"],
    front: ["Nafziger 915AJAB · Balkan front, October–December 1915","https://www.314th.org/Nafziger-Collection-of-Orders-of-Battle/915AJAB.pdf#page=1"],
    salonika: ["Yugoslav Division · Serbian Second Army, 1918","https://en.wikipedia.org/wiki/Yugoslav_Division"],
    uzice: ["National Museum of Užice · The Užice Republic, 1941","https://nmuzice.org.rs/wp-content/uploads/2023/01/uzicka-republika-min.pdf#page=119"],
    guard: ["Istorija 20. veka · Serbian State Guard in occupied Serbia, 1942–44","https://istorija20veka.rs/wp-content/uploads/2022/07/2022_2_3_sta_323-344.pdf#page=12"],
    volunteers: ["Military History Review · Serbian Volunteer Corps","https://www.vig.mod.gov.rs/vig/209/vig_2_2019_1585826820_1711466692.pdf#page=169"],
    sdk: ["Vojska.net · Serbian Volunteer Corps, 1941–45","https://www.vojska.net/eng/world-war-2/serbia/serbian-volunteer-corps/"],
    partisans: ["21st Serbian Division · Yugoslav Partisans","https://en.wikipedia.org/wiki/21st_Division_%28Yugoslav_Partisans%29"]
  };

  const line=(n,call,units=4)=>`inf|reg|${n}|Infantry Regiment ${n} · ${call}|${units} battalions|${units}`;
  const cavalry=n=>`cav|bn|${n}|Cavalry Regiment ${n}`;
  const mounted=(n,year)=>G(`Cavalry Brigade ${n}`,[n,n+2].map(i=>cavalry(i)+(year===1915?"|Four squadrons||4":"")),"cav","brigade",n);
  const division=(name,units,code)=>G(name,units,"inf","division",code);
  const support=(n,year)=>`art|${year===1912?"reg":"list"}|A|${n} field artillery`;
  const supplementary=["inf|bn|R|Supplementary battalion","art|co|R|Supplementary battery"];
  const pioneer="pioneer|list|P|Pioneer half-battalion";
  const telegraph="signal|list|T|Telegraph detachment";
  const standard=n=>`inf|reg|${n}|Infantry Regiment ${n}`;
  const extra=n=>`inf|reg|${n}|Supernumerary Infantry Regiment ${n}`;
  for(const [code,name,regiments] of [["M","Morava",[1,2,3,16]],["D","Drina",[4,5,6,17]],["DU","Danube",[7,8,9,18]]]){
    R("kingdom",1912,code,name+" Division I · First Balkan War","inf","division","Serbian First Army",
      "The Roman numeral identifies the first mobilisation class. The divisional return lists the supplementary battalion and battery separately from the line regiments.",[refs.kumanovo],[
        G("First call",regiments.map(standard)),
        G("Divisional arms",[`cav|bn|C|${name} Cavalry Regiment`,support(name,1912)+(code==="DU"?"|Nine batteries":""),pioneer,telegraph]),
        G("Supplementary units",supplementary)
      ],"Opening mobilisation, 1912");
  }
  R("kingdom",1912,"II","Second-call divisions · First Army","command","army","First Balkan War",
    "Second-call regiments repeated the district numbers of their first-call counterparts. The Danube division also had a supernumerary regiment.",[refs.kumanovo],[
      division("Danube Division II",[...[7,8,9].map(standard),extra(4),"art|bn|A|Danube II artillery|Three batteries||3","cav|bn|C|Danube II Cavalry Regiment",pioneer,supplementary[0]],"DU"),
      division("Timok Division II",[...[13,14,15].map(standard),"art|bn|A|Timok II artillery|Twelve guns",pioneer,telegraph,...supplementary],"T")
    ]);
  R("kingdom",1912,"C","Cavalry Division · First Army","cav","division","First Balkan War",
    "The two brigades drew on four cavalry regiments. The division had its own horse artillery, engineers and telegraph detachment.",[refs.kumanovo],[
      mounted(1,1912),mounted(2,1912),G("Divisional troops",["horseArt|co|H|Horse artillery battery|Eight guns","pioneer|list|P|Pioneer detachment",telegraph,"cav|co|R|Supplementary cavalry squadron"])
    ]);

  const calls=(numbers,call)=>numbers.map(n=>line(n,call));
  const first=ns=>calls(ns,"First call");
  const second=ns=>calls(ns,"Second call");
  const veteran=n=>`inf|reg|${n}|Veteran Infantry Regiment ${n}|Four battalions|4`;
  const guns=(name,total)=>`art|reg|A|${name} artillery regiment|${total} guns`;
  const horse=n=>`cav|bn|C|Cavalry detachment|${n} squadrons||${n}`;
  R("world-war-i",1914,"I","First-call infantry · Mobilisation","command","army","Serbia",
    "Men from a recruiting district served together. The field divisions exchanged some local regiments for supernumerary units during mobilisation.",[refs.mobil],[
      division("Morava I",[1,2,3,16].map(standard),"M"),
      division("Drina I",[...[5,6,17].map(standard),extra(3)],"D"),
      division("Danube I",[...[7,8,18].map(standard),extra(4)],"DU"),
      division("Šumadija I",[10,11,12,19].map(standard),"Š"),
      division("Timok I",[13,14,15,20].map(standard),"T"),
      division("Combined Division",[1,2,5,6].map(extra),"C")
    ],"August 1914");
  R("world-war-i",1914,"II","Reserve divisions and western detachments","command","army","Serbia",
    "The second and third calls drew on successively older age groups. Attachments varied as regiments moved between the divisions and independent detachments.",[refs.mobil],[
      division("Morava II",[1,2,3].map(standard),"M"),
      division("Drina II",["inf|reg|5|5th Infantry Regiment · Second call","inf|reg|6|6th Infantry Regiment · Second call","inf|reg|6|6th Infantry Regiment · Third call","inf|bn|5|Battalion, 5th Infantry Regiment · Third call"],"D"),
      division("Šumadija II",[10,11,12].map(standard),"Š"),
      division("Timok II",[13,14,15].map(standard),"T"),
      G("Užice Brigade",["inf|reg|4|4th Infantry Regiment · Second call","inf|reg|4|4th Infantry Regiment · Third call"],"inf","brigade","U"),
      G("Mokra Gora Detachment",["inf|reg|4|4th Infantry Regiment · First call"]),
      G("Lim Detachment",["inf|reg|4|4th Cadre Regiment","inf|reg|5|5th Cadre Regiment","inf|list|4|Elements of the 4th Infantry Regiment · Third call"])
    ],"August 1914");
  const front=(code,title,where,note,groups)=>R("world-war-i",1915,code,title,"command","army",where,note,[refs.front],groups,"October–December 1915");
  front("1","First Army · Northern front","Danube front","Živojin Mišić’s command combined second-call divisions with troops from the third call and cadre formations.",[
    division("Drina II",[...second([4,5,6]),horse(2),guns("Drina II",22)],"D"),
    division("Danube II",[...first([7]),...second([8,9]),horse(2),guns("Danube II",22)],"DU"),
    division("Sokol II",[...calls([5,6],"Third call"),guns("Sokol",18)],"S"),
    division("Morava II",[...second([1,2,3]),guns("Morava II",24)],"M"),
    G("Užice Detachment",[...calls([2,4],"Third call"),"inf|reg|4|4th Cadre Regiment|Three battalions|3",guns("Detachment",26)])
  ]);
  front("3","Third Army · Northern front","Danube front","Pavle Jurišić Šturm commanded the Third Army. The Danube and Drina divisions each included a veteran regiment.",[
    division("Danube I",[...first([9,18]),veteran(4),"inf|reg|12|12th Cadre Regiment|Four battalions|4",horse(3),guns("Danube I",28)],"DU"),
    division("Drina I",[...first([5,6]),veteran(3),horse(3),guns("Drina I",36)],"D"),
    division("Timok II",[...calls([13,14,15],"Third call"),horse(2),guns("Timok II",20)],"T"),
    G("Braničevo Detachment",["inf|list|8|8th Infantry Regiment · Third call","inf|list|9|9th Infantry Regiment · Third call","cav|co|C|Cavalry squadron","art|list|A|Artillery detachment|44 guns"])
  ]);
  front("2","Second Army · Eastern front","Bulgarian frontier","Stepa Stepanović’s three infantry divisions and the Tumba Detachment faced the Bulgarian army.",[
    division("Morava I",[...first([1,2,16]),horse(2),guns("Morava I",38)],"M"),
    division("Timok I",[...first([13,14,15,20]),"inf|bn|IV|IV Battalion, 16th Infantry Regiment · Third call",horse(2),guns("Timok I",44)],"T"),
    division("Šumadija I",[...first([11,12,19]),horse(3),guns("Šumadija I",36)],"Š"),
    G("Tumba Detachment",[line(10,"First call",5),guns("Detachment",10)])
  ]);
  front("T","Timok Army Detachment","Eastern front","The Combined Division grouped four veteran regiments. Negotin also had a battalion from the 13th Regiment.",[
    division("Combined Division",[...[1,2,5,6].map(veteran),"cav|co|C|Cavalry squadron",guns("Combined Division",44)],"C"),
    division("Šumadija II",[...second([10]),"inf|reg|4|4th Cadre Regiment|Four battalions|4","inf|reg|S|Additional Šumadija Regiment|Four battalions|4",horse(2),guns("Šumadija II",22)],"Š"),
    G("Negotin Detachment",[...first([8]),"inf|bn|13|Battalion, 13th Infantry Regiment · Third call",guns("Negotin",10)])
  ]);
  R("world-war-i",1915,"CD","Cavalry Division","cav","division","Serbian field army",
    "Each of the four cavalry regiments fielded four squadrons.",[refs.front],[mounted(1,1915),mounted(2,1915)]);
  R("world-war-i",1918,"Y","Yugoslav Volunteer Division","inf","division","Serbian Second Army · Macedonian front",
    "The division served in the Serbian army during the Allied breakthrough. The letters identify the two regimental positions in each brigade.",[refs.salonika],
    ["Yugoslav","Vardar"].map(name=>G(name+" Brigade",["A","B"].map(letter=>`inf|reg|${letter}|${name} Brigade · Regiment ${letter}`),"inf","brigade",name[0])),"September 1918");

  R("world-war-ii",1941,"U","Užice Partisan Detachment · Resistance","inf","list","German-occupied western Serbia",
    "The Partisans reorganised the detachment in October. The Slovenian Ivan Cankar Company joined on 5 November.",[refs.uzice],[
      G("Partisan battalions",["inf|bn|U|Užice Battalion","inf|bn|A|Arilje Battalion","inf|bn|W|Workers’ Battalion"]),
      G("Attached company",["inf|co|IC|Ivan Cankar Company|Albin Pibernik"])
    ],"November 1941","partisans");
  R("world-war-ii",1942,"SDS","Serbian State Guard · Motorised Detachment","motor","list","German-occupied Serbia",
    "The collaborationist administration’s police force raised this mobile detachment for operations against the Partisans. The State Guard also guarded the Banjica concentration camp.",[refs.guard],[
      G("Motorised Detachment",["recon|co|MC|Motorcycle company","motor|co|C|Automobile company"],"motor")
    ],"Autumn 1942");
  R("world-war-ii",1943,"SDS","Serbian State Guard · Mobile battalions","inf","list","German-occupied Serbia",
    "The collaborationist State Guard dissolved its Motorised Detachment in February and formed two battalions from its members and personnel from the districts.",[refs.guard],[
      G("Guard battalions",["inf|bn|1|1st State Guard Battalion|Belgrade","inf|bn|2|2nd State Guard Battalion|Niš"])
    ],"February 1943");
  R("world-war-ii",1943,"SDK","Serbian Volunteer Corps · Collaborationist forces","inf","list","German-occupied Serbia",
    "German liaison officers worked with the battalions of this collaborationist corps. It began January with five battalions and added mobile units on 4 January.",[refs.volunteers,refs.sdk],[
      G("Initial battalions",[...["A","B","C","D"].map(letter=>`inf|bn|${letter}|Volunteer infantry battalion ${letter}|Position in the four-battalion group`),"inf|bn|C|Chetnik battalion"]),
      G("Mobile and air elements",["recon|bn|AC|Armoured car battalion","cav|co|C|Cavalry squadron","airforce|list|A|Six aircraft|Primarily courier duties"])
    ],"January 1943");
  R("world-war-ii",1944,"21","21st Serbian Assault Division · Yugoslav Partisans","inf","division","Radan Mountain, Serbia",
    "The Partisans formed the 1st Serbian Division on 20 May and redesignated it the 21st on 14 June. Its initial three brigades together numbered about a thousand fighters.",[refs.partisans],[
      G("Founding brigades",[4,5,6].map(n=>`inf|list|${n}|Serbian Brigade ${n}`))
    ],"May–June 1944","partisans");

  R("kingdom",1903,"VI","VI Infantry Regiment · May Coup","inf","reg","Belgrade · Banjica",
    "General Jovica Jovičić’s account identifies the regiment in the events at Banjica. The displayed battalions and companies illustrate a regiment and do not assign the whole unit to the coup.",
    [["Čačak National Museum · Generals Jovičić and Milić on the 1903 coup","https://zbornik.cacakmuzej.org.rs/files/nmcacak_zbornik_29.pdf#page=179"]],[
      G("Belgrade infantry",[
        "inf|reg|VI|VI Infantry Regiment"
      ],"inf")
    ]);
})();
