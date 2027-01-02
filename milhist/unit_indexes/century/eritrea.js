"use strict";
(()=>{
  const {R,G}=window.Century;
  const ness=n=>["Leland Ness · Colonial and Foreign Units, Italian East Africa, PDF p. "+n,"https://tacticalorganization.com/wp-content/uploads/2023/07/Italy-Colonial-Foreign-text.pdf#page="+n];
  const ch=n=>["UN Commission of Inquiry on Eritrea · chapter "+n,"https://www.ohchr.org/sites/default/files/Documents/HRBodies/HRCouncil/CoIEritrea/A_HRC_29_CRP-1_Chapter_"+n+".pdf"];
  const study=["Eritrean Army · corps and divisional organisation","https://en.wikipedia.org/wiki/Eritrean_Army"];
  const border=["Africa Confidential · The border war, vol. 40, no. 22","https://library.fes.de/libalt/journals/swetsfulltext/6654766.pdf#page=2"];
  const bns=ids=>ids.map(i=>`inf|bn|${i}|Colonial Infantry Battalion ${i}`);
  const blocks=[
    [1902,"First regular battalions","The formal establishment of the colonial corps in April followed the recruitment of the original askari battalions in 1888.",["I","II","III","IV"],"April 1902"],
    [1914,"Reactivated battalions","The second set of four battalions returned to service between 1912 and 1914. Eritrean units rotated through the Libyan campaigns.",["V","VI","VII","VIII"],"1912–14"],
    [1918,"Wartime expansion","These ten battalions mobilised between 1913 and 1918. The date marks the end of the recruiting period.",["IX","X","XI","XII","XIII","XIV","XV","XVI","XVII","XVIII"],"1913–18"],
    [1925,"Interwar expansion","Recruiting between 1921 and 1925 extended the battalion series to XXVIII. The list records formations raised over five years.",["XIX","XX","XXI","XXII","XXIII","XXIV","XXV","XXVI","XXVII","XXVIII"],"1921–25"]
  ];
  for(const [y,title,note,ids,date] of blocks){
    R("colony",y,"RC","Eritrean Colonial Corps · "+title,"inf","list","Italian Eritrea",note,[ness(3)],[
      G("Eritrean askari",bns(ids))
    ],date,"it");
  }
  R("east-africa",1935,"RC","Eritrean Colonial Corps · mobilisation","inf","army","Italian Eritrea",
    "Two divisional headquarters and four brigade headquarters mobilised. Of the infantry, 27 battalions served in the field. The mountain artillery had three batteries of 65/17 guns per battalion. Letters distinguish units whose numbers the return omits.",[ness(3)],[
      G("Infantry and machine guns",["inf|list|F|27 field infantry battalions","inf|bn|C|Coastal infantry battalion","mg|bn|MG|Machine gun battalion"]),
      G("Artillery",[...[..."ABCD"].map(n=>`art|bn|${n}|Mountain artillery battalion ${n}|65/17 guns||3`),"art|list|M|Two motorised artillery battalions"],"art")
    ],"Early 1935","it");
  R("east-africa",1935,"1","1st Eritrean Brigade","inf","brigade","1st Eritrean Division · Ethiopian front",
    "The division deployed around this brigade. Three infantry groups commanded three battalions each.",[ness(3)],[
      G("1st Infantry Group",bns(["I","VI","XVI"]),"inf","reg","1"),
      G("5th Infantry Group",bns(["VII","XV","XXIII"]),"inf","reg","5"),
      G("6th Infantry Group",bns(["II","XII","XXIV"]),"inf","reg","6")
    ],"Invasion of Ethiopia, 1935","it");
  for(const [year,ids] of [[1936,["II","IX"]],[1938,["XV"]]]){
    R("east-africa",year,"C","Colonial cavalry · Eritrean recruiting area","cav","list","Eritrea",
      "These groups raised mounted troops in Eritrea. A group had two or three squadrons and a horse-drawn gun platoon. The diagrams show the two-squadron variant.",[ness(8)],
      ids.map(id=>G("Colonial Cavalry Group "+id,["cav|co|A|Mounted squadron A","cav|co|B|Mounted squadron B","horseArt|list|G|Horse-drawn gun platoon"],"cav","bn",id)),"August "+year,"it");
  }
  for(const [n,ids] of [[5,[97,105,106]],[8,[101,102]],[12,[35,36,43]],[42,[100,103,110,111]],[43,[26,31,41,44,104]]]){
    R("east-africa",1940,n,"Colonial Brigade "+n+" · Eritrea command","inf","brigade","Northern Zone · Italian East Africa",
      "The July return lists these battalions under Eritrea headquarters. The colonial infantry establishment provided three rifle companies and one machine gun company per battalion.",[ness(5),ness(6)],[
        G("Infantry",bns(ids)),...(n===42?[]:[G("Pack artillery",[`art|bn|${n}|Colonial Pack Artillery Battalion ${n}|Three batteries||3`],"art")])
      ],"July 1940","it");
  }
  R("federation",1950,"EP","Eritrean police · personnel return","police","list","British administration",
    "A parliamentary answer reports the strength of the police by origin. Britain withheld the troop figures. The totals below cover the police service alone.",
    [["Hansard · Eritrea and Italian Somaliland, 20 June 1950","https://hansard.parliament.uk/Commons/1950-06-20/debates/61d0f4d2-8578-4305-814d-79921f0ac1d0/EritreaAndItalianSomaliland"]],[
      G("Police personnel",["police|list|ER|2,367 Eritreans","police|list|IT|180 Italians","police|list|GB|73 British personnel"],"police")
    ],"20 June 1950","british");
  R("federation",1951,"PF","Police Field Force · Wireless Service","signal","list","Eritrea",
    "By the end of 1951 Eritrean personnel staffed all 28 mobile wireless stations. The diagram counts stations. Staffing per station is unknown.",
    [["United Nations · A/2233, report on the British administration, p. 25","https://digitallibrary.un.org/record/1643155/files/A_2233-EN.pdf#page=26"]],[
      G("Wireless network",[{kind:"signal",level:"co",short:"W",title:"Field Force Wireless Service",note:"One radio symbol represents one station.",roll:[["Mobile stations",28,"radio"]]}],"signal")
    ],"End of 1951","british");
  R("federation",1952,"PF","Police Field Force · transfer of authority","police","list","Asmara and Hamasien",
    "As the British administration approached the handover, Eritreans took command of every rural police station in Hamasien. The UN return identifies the field force headquarters in Asmara.",
    [["United Nations · A/2233, administration report and table III","https://digitallibrary.un.org/record/1643155/files/A_2233-EN.pdf#page=63"]],[
      G("Headquarters and posts",["hq|list|HQ|Police Field Force headquarters · Asmara","police|list|H|Hamasien rural stations"],"police")
    ],"August 1952","british");
  R("liberation",1962,"ELF","Eritrean Liberation Front · early field units","inf","list","Western lowlands",
    "Hamid Idris Awate’s group began fighting in 1961. Eritreans who left the Sudan Defence Force joined the group in 1962. After Awate’s death it became part of the ELF.",[ch("III")],[
      G("Initial force",["inf|list|A|Awate’s guerrilla group","inf|list|S|Former Sudan Defence Force personnel"])
    ],"1961–62","elf");
  R("liberation",1965,"ELF","Eritrean Liberation Front · regional organisation","command","list","Kassala conference",
    "The Supreme Council organised the field force geographically. The initial four zones drew on the Algerian experience. A fifth zone came later.",[ch("III"),["The Eritrean Liberation Front · territorial organisation","https://scispace.com/pdf/the-eritrean-liberation-front-social-and-political-factors-3rna43xat2.pdf#page=85"]],[
      G("First regional commands",[1,2,3,4].map(i=>`command|list|${i}|Military zone ${i}`),"command")
    ],"June 1965","elf");
  R("liberation",1985,"EPLA","People’s Liberation Army · mobile brigade","inf","brigade","Eritrea",
    "The armed wing of the EPLF grouped three battalions in a brigade. Each battalion had three companies, or hayli. Each company contained three ganta, the platoon equivalent. Letters identify positions in the model.",[ch("V"),["Inside the EPLF · mobile army","https://www.eritrearising.com/index.php?Itemid=111&catid=21&id=28&option=com_content&view=article"]],[
      G("Brigade organisation",[..."ABC"].map(n=>`inf|bn|${n}|Battalion ${n} · bottoloni`))
    ],"Mid-1980s","eplf");
  R("liberation",1990,"F","Operation Fenkil · Massawa","mech","list","Massawa",
    "The Eritrean account describes a combined operation by infantry, mechanised and naval forces. It identifies three tanks prepared for the causeway assault.",[ch("III"),["Eritrean Ministry of Information · Operation Fenkil","https://shabait.com/2021/02/10/operation-fenkil-at-its-31st-anniversary/"]],[
      G("EPLF elements",["inf|list|I|Infantry","mech|list|M|Mechanised force","navy|list|N|Naval force"]),
      G("Causeway assault",["armor|list|J|Jaguar","armor|list|T|Tiger","armor|list|C|Commander"],"armor")
    ],"8–10 February 1990","eplf");
  R("liberation",1991,"HQ","People’s Liberation Army · final campaigns","command","army","Eritrea",
    "In February the EPLA assigned its divisions to four corps. These numbers continued into the postwar army.",[study,ch("III")],[
      G("Corps",[161,271,381,491].map(i=>`command|list|${i}|Corps ${i}`),"command")
    ],"February 1991","eplf");
  R("independence",1999,"271","271 Corps · Badme front","command","corps","Merab–Setit sector",
    "General Teklai Habteselassie’s corps opened the June attack with three infantry divisions and one mechanised division. Supporting units came from four other corps and a commando division.",[border],[
      G("Organic divisions",["inf|list|I|Three infantry divisions","mech|list|M|Mechanised division"]),
      G("Supporting formations",["command|list|381|381 Corps","command|list|161|161 Corps","command|list|2001|Elements of 2001 Corps","command|list|491|Elements of 491 Corps","inf|list|525|525 Commando Division"])
    ],"18 June 1999");
  for(const [k,title,brigades] of [["inf","Infantry",["inf|list|I|Three infantry brigades"]],["mech","Mechanised",["armor|list|T|Tank brigade","art|list|A|Three artillery brigades"]]]){
    R("independence",1999,title[0],title+" division · border war",k,"division","Badme front",
      "The contemporary account describes the brigade organisation. The lower diagrams illustrate one battalion from each type of brigade.",[border],[
        G("Divisional structure",brigades,k),
        G("Illustrative battalions",k==="inf"?["inf|bn|I|Infantry battalion"]:["armor|bn|T|Tank battalion","art|bn|A|Artillery battalion"],k)
      ]);
  }
  R("independence",2000,"BA","Barentu · western front","inf","list","Barentu, Eritrea",
    "The Associated Press account places four infantry divisions on the ridges above Barentu. It gives no divisional numbers. Letters mark positions in the account. The separate army estimate covers the entire country.",
    [["Associated Press · Andrew England at Barentu, 22 May 2000","https://www.geocities.ws/dagmawi.geo/NewsMay2000/Eritrea_Barentu_Battle.html"]],[
      G("Barentu defenders",["inf|list|A|Infantry division A","inf|list|B|Infantry division B","inf|list|C|Infantry division C","inf|list|D|Infantry division D"]),
      G("National strength estimate",[{"kind":"army","level":"co","short":"E","title":"Eritrean Army · lower estimate","roll":[["Estimated army · low end",250000,"soldier",2500]],"note":"Estimates ranged from 250,000 to 300,000 across all fronts.","companyRoll":false}],"army")
    ],"18 May 2000");
})();
