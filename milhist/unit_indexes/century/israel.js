"use strict";
(()=>{
  const {R,G}=window.Century;
  const ref={
    i48: ["Steven Thomas · Israeli forces in 1948", "https://balagan.info/israeli-order-of-battle-in-the-1948-arab-israeli-war"],
    pal: ["Palmach archive · Harel Brigade", "https://palmach.org.il/en/history/database/?itemId=5612"],
    harel: ["Harel Brigade", "https://en.wikipedia.org/wiki/Harel_Brigade"],
    i56: ["Suez 1956 · Israeli forces", "https://www.canadianairborneforces.ca/_files/ugd/1fde60_1c68b59b9f0d42c2b5e70c5e047eecc8.pdf#page=97"],
    i56b: ["Steven Thomas · Israeli forces in 1956", "https://balagan.info/israeli-order-of-battle-in-the-1956-arab-israeli-war"],
    idf: ["IDF · Sinai campaign, 1956", "https://www.idf.il/en/mini-sites/wars-and-operations/what-was-the-1956-sinai-campaign/"],
    six: ["Six-Day War · Order of battle", "https://en.wikipedia.org/wiki/Six-Day_War_order_of_battle"],
    golani: ["IDF · Golani Brigade", "https://www.idf.il/en/mini-sites/what-is-the-idf-golani-brigade/"],
    war: ["1973 Arab–Israeli War · Orders of battle", "https://static1.1.sqspcdn.com/static/f/193949/12607833/1307560737270/Frank%27s%2BCombined%2B1973%2BHandout.pdf#page=1"],
    golan: ["1973 Arab–Israeli War · Golan front", "https://static1.1.sqspcdn.com/static/f/193949/12607833/1307560737270/Frank%27s%2BCombined%2B1973%2BHandout.pdf#page=7"],
    tanks: ["ARMOR · Golan Heights, 1973", "https://www.benning.army.mil/Armor/eArmor/content/issues/2019/Fall/4Kichen19.pdf#page=1"],
    leb: ["1982 Lebanon War", "https://en.wikipedia.org/wiki/1982_Lebanon_War"],
    bfort: ["Ministry of Defense archive · Battle of the Beaufort", "https://archives.mod.gov.il/sites/English/Exhibitions/Pages/The-Battle-of-the-Beaufort.aspx"],
    bfort2: ["Battle of the Beaufort, 1982", "https://en.wikipedia.org/wiki/Battle_of_the_Beaufort_(1982)"],
    fly: ["IDF · Helicopter disaster, 1997", "https://www.idf.il/en/mini-sites/israeli-air-force/a-national-tragedy-in-15-minutes/"],
    end: ["Government of Israel · Withdrawal, May 2000", "https://www.gov.il/en/pages/lebanon-withdrawal-completed-25-may-2000"],
    liaison: ["LCCC · Southern Lebanon", "https://www.10452lccc.com/aaaaanews10/aaaa.mayl.english22.10.htm"],
    last: ["Ynet · Lebanon withdrawal", "https://www.ynetnews.com/article/58930950"]
  };

  R("founding",1948,"7","7th Brigade · Latrun","mech","brigade","Jerusalem corridor",
    "The brigade fought twice at Latrun in May. The 71st Battalion joined the second attack. The last group identifies attachments from different dates.",[ref.i48],[
      G("Brigade battalions",["inf|bn|71|71st Infantry Battalion|Four rifle companies||4","inf|bn|72|72nd Infantry Battalion|Four rifle companies||4","recon|bn|73|73rd Armoured Battalion|Armoured cars and improvised armoured vehicles"]),
      G("Infantry attachments",["inf|bn|32|32nd Infantry Battalion|Alexandroni Brigade · First battle","inf|bn|52|52nd Infantry Battalion|Givati Brigade · Second battle"])
    ],"May 1948");
  R("founding",1948,"10","Harel Brigade · Palmach","inf","brigade","Road to Jerusalem",
    "The Palmach organised the 4th and 5th Battalions for the Jerusalem road. The Jerusalem battalion became the 6th. This view follows their grouping in Harel.",[ref.pal,ref.harel],[
      G("Palmach battalions",["inf|bn|4|4th Battalion · Portzim|Three infantry companies||3","inf|bn|5|5th Battalion · Sha’ar HaGai|Three infantry companies||3","inf|bn|6|6th Battalion · Jerusalem"])
    ],"Spring 1948");
  R("founding",1948,"IDF","Brigades of the new army","command","army","Israel",
    "This register covers the main brigades formed during the war. The units entered the field at different times.",[ref.i48],[
      G("Infantry brigades",["Golani","Carmeli","Alexandroni","Kiryati","Givati","Etzioni"].map((s,i)=>`inf|list|${i+1}|${s} Brigade`)),
      G("Mobile and other brigades",["mech|list|7|7th Brigade","armor|list|8|8th Armoured Brigade","inf|list|9|Oded Brigade"]),
      G("Palmach brigades",["inf|list|10|Harel Brigade","inf|list|Y|Yiftach Brigade","inf|list|12|Negev Brigade"])
    ]);
  R("founding",1948,"AF","Israeli Air Force · War of Independence","airforce","list","Sde Dov, Tel Nof and Ramat David",
    "These four squadrons entered service at different points in the campaign. The aircraft shown reflect the equipment each used during 1948.",
    [["World Machal · Air Force in the War of Independence","https://www.machal.org.il/air-force/the-israeli-air-force-iaf-in-the-war-of-independence/"]],[
      G("Light aircraft and fighters",["airforce|list|1|No. 1 Squadron|Piper Cubs and Austers at Sde Dov","airforce|list|101|101 Squadron|Began fighter operations with four Avia S-199s at Tel Nof"],"airforce"),
      G("Ramat David",["airforce|list|69|69 Squadron · The Hammers|Three B-17 Flying Fortresses in July","airforce|list|103|103 Squadron|Three C-47 Dakotas in June. The squadron later added Beaufighters."],"airforce")
    ]);
  R("sinai",1956,"202","202nd Parachute Brigade","airborne","brigade","Mitla Pass and Nakhl",
    "The 890th Battalion parachuted into Sinai on 29 October while other brigade elements moved overland. The Nahal battalion also supplied the later El Tor drop.",[ref.i56,ref.i56b,ref.idf],[
      G("Parachute battalions",["airborne|bn|890|890th Parachute Battalion","airborne|bn|88|88th Nahal Parachute Battalion","airborne|bn|771|771st Reserve Parachute Battalion"]),
      G("Reconnaissance",["recon|list|R|Brigade reconnaissance detachment|Truck transport"])
    ],"October–November 1956");
  R("sinai",1956,"S","Sinai campaign · Northern and central axes","command","corps","Sinai",
    "The field groupings changed as reserve units arrived. This selection identifies infantry brigades and two of the 7th Armoured Brigade’s tank battalions.",[ref.i56b,ref.idf],[
      G("Northern axis",["inf|list|1|1st Golani Brigade","mech|list|27|27th Reserve Brigade","inf|list|11|11th Infantry Brigade","inf|list|12|12th Infantry Brigade"]),
      G("Central axis",["inf|list|4|4th Reserve Infantry Brigade","inf|list|10|10th Reserve Infantry Brigade","armor|list|37|Elements of the 37th Armoured Brigade"]),
      G("7th Armoured Brigade",["armor|bn|79|79th Tank Battalion|AMX-13","armor|bn|82|82nd Tank Battalion|Sherman"],"armor","brigade","7")
    ],"October–November 1956");
  const six="six-day-war";
  R(six,1967,"S","Southern Command · Sinai","command","army","Sinai",
    "The task forces under Israel Tal, Avraham Yoffe and Ariel Sharon combined armour, infantry and artillery. Attached brigades could transfer to other fronts.",[ref.six],[
      G("84th Division · Tal",["armor|list|7|7th Armoured Brigade","armor|list|60|60th Armoured Brigade","airborne|list|202|Parachute brigade under Rafael Eitan","armor|bn|46|46th Tank Battalion","art|reg|215|215th Artillery Regiment"],"armor","division","84"),
      G("31st Division · Yoffe",["armor|list|200|200th Armoured Brigade","armor|list|520|520th Armoured Brigade"],"armor","division","31"),
      G("38th Division · Sharon",["armor|list|14|14th Armoured Brigade","inf|list|99|99th Infantry Brigade","airborne|list|80|80th Parachute Brigade","art|reg|214|214th Artillery Regiment","armor|bn|226|226th Tank Battalion"],"armor","division","38")
    ],"June 1967");
  R(six,1967,"N","Northern and Central Commands","command","army","Golan Heights and Jerusalem",
    "The 55th Brigade transferred between commands. The register places it with the force that entered Jerusalem. The Golani battalion fought at Tel Faher.",[ref.six,ref.golani],[
      G("Northern Command",["inf|list|1|1st Golani Brigade","inf|list|2|2nd Carmeli Brigade","inf|list|3|3rd Alexandroni Brigade","armor|list|37|37th Armoured Brigade","armor|list|45|45th Armoured Brigade","armor|list|8|8th Armoured Brigade|Reinforcement"]),
      G("Golani Brigade · Tel Faher",["inf|bn|12|12th Battalion · Barak"],"inf","brigade","1"),
      G("Central Command",["inf|list|4|4th Kiryati Brigade","inf|list|5|5th HaSharon Brigade","inf|list|16|16th Etzioni Brigade","mech|list|10|10th Harel Brigade","airborne|list|55|55th Parachute Brigade"])
    ],"June 1967");
  const october="october-war";
  R(october,1973,"36","36th Armoured Division · Golan Heights","armor","division","Northern front",
    "The regular 7th and 188th Brigades reinforced the division. These groupings follow the parent units. The two brigades exchanged battalions as the fighting developed.",[ref.war,ref.golan,ref.tanks],[
      G("7th Armoured Brigade",["armor|bn|77|77th Tank Battalion · Oz","armor|bn|82|82nd Tank Battalion","mech|bn|75|75th Armoured Infantry Battalion","armor|bn|71|71st Tank Battalion|Armour school reinforcement"],"armor","brigade","7"),
      G("188th Armoured Brigade · Barak",["armor|bn|53|53rd Tank Battalion","armor|bn|74|74th Tank Battalion"],"armor","brigade","188"),
      G("Divisional units",["armor|list|679|679th Armoured Brigade","art|reg|212|212th Artillery Regiment|Illustrative wartime artillery establishment|5"])
    ],"October 1973");
  for(const [id,front,tanks,mechanised,reg] of [[143,"Sinai",[14,421,600],[],214],[146,"Golan Heights",[205],[4,670],213],[162,"Sinai",[217,460,500],[],215],[210,"Golan Heights",[179],[9],282],[252,"Sinai",[164,401],[875],0]]){
    const groups=tanks.map(n=>G(`Armoured Brigade ${n}`,["recon|co|R|Reconnaissance company",...[1,2,3].map(i=>`armor|bn|${i}|Tank battalion · ${i}|Three tank companies in the establishment||3`)],"armor","brigade",n));
    for(const n of mechanised)groups.push(G(`Mechanised Brigade ${n}`,["recon|co|R|Reconnaissance company","armor|bn|T|Tank battalion|Four tank companies||4","mech|bn|1|Mechanised battalion · 1|Four infantry companies||4","mech|bn|2|Mechanised battalion · 2|Four infantry companies||4","mortar|bn|M|Mortar battalion|120 mm"],"mech","brigade",n));
    if(reg)groups.push(G(`Artillery Regiment ${reg}`,[1,2,3].map(n=>`art|bn|${n}|Self-propelled howitzer battalion · ${n}|155 mm`).concat("mortar|bn|4|Self-propelled mortar battalion|120 mm","mortar|bn|5|Self-propelled mortar battalion|160 mm"),"art","reg",reg));
    R(october,1973,id,`Armoured Division ${id}`,"armor","division",front,
      "The wartime roster includes transferred brigades. It represents a campaign grouping as units changed hands. The numbers of battalions within each brigade show establishment positions.",[ref.war],groups,"October 1973");
  }
  R("lebanon",1982,"N","Operation Peace for Galilee","command","army","Southern Lebanon",
    "The formations operated on several axes. The division listings show selected forces during the opening advance. The Golani detachments fought at Beaufort.",[ref.leb,ref.bfort,ref.bfort2],[
      G("Coastal sector",["inf|list|91|91st Division","armor|list|211|211th Armoured Brigade","inf|list|1|Golani Brigade","airborne|list|96|Landing force of the 96th Division|Awali River"]),
      G("Golani Brigade · Beaufort",["pioneer|co|E|Engineering company detachment|65 men","recon|co|R|Reconnaissance detachment|23 men"],"inf","brigade","1"),
      G("Eastern sector",["armor|list|90|90th Division","armor|list|252|252nd Division","command|list|V|Vardi Force","command|list|SM|Special Manoeuvre Force"])
    ],"June 1982");
  R("lebanon",1997,"N","Nahal Brigade · Air movement","inf","brigade","Northern Israel",
    "Two helicopters carrying soldiers to the security zone collided in February 1997. This entry identifies the participating formations and aircraft. It covers only the air movement.",[ref.fly],[
      G("Flight to southern Lebanon",["inf|list|N|Nahal Brigade contingent","airforce|list|IAF|Israeli Air Force transport flight|Two CH-53 helicopters"])
    ],"4 February 1997");
  R("modern",2000,"N","Withdrawal from southern Lebanon","command","army","Northern border",
    "The Lebanon Liaison Unit and Galilee Division shared responsibility in southern Lebanon. A soldier from Golani’s 13th Battalion recalled the closing days of the May withdrawal.",[ref.end,ref.liaison,ref.last,["The Jerusalem Post via inkl · Twenty years out of Lebanon","https://www.inkl.com/news/twenty-years-out-of-lebanon-the-war-with-no-name-that-would-never-end"]],[
      G("Northern Command",["command|list|LLU|Lebanon Liaison Unit|Benny Gantz","inf|list|91|91st Galilee Division"]),
      G("Golani Brigade",["inf|bn|13|13th Battalion"],"inf","brigade","1")
    ],"May 2000");

  R("founding",1949,"12","Negev Brigade · Operation Uvda","inf","brigade","Beersheba to Umm Rashrash",
    "The brigade left on 5 March. The advance party included eight patrol jeeps from the 9th Battalion and two air force jeeps. They are part of the column shown here. A and B distinguish the two jeep companies. Diagrams illustrate company functions.",
    [["Palmach Museum · Negev Brigade expedition to Umm Rashrash","https://www.palmach.org.il/en/history/database/?itemId=8508"]],[
      G("Brigade column",["hq|list|HQ|Negev Brigade headquarters","inf|co|8|Infantry company · 8th Battalion","recon|co|A|Jeep company A · 9th Battalion","recon|co|B|Jeep company B · 9th Battalion"]),
      G("Fire support",["at|co|AT|Antitank gun company","art|co|120|120 mm battery","at|co|AT|Antitank battery"],"art"),
      G("Support",["train|list|T|Transport unit","airforce|list|AF|Sde Avraham airfield party","support|list|W|Mobile workshop","pioneer|list|E|Engineer detachment","medical|list|M|Medical unit"],"support")
    ],"5 March 1949");
  R("sinai",1955,"K","Operation Kinneret · participating units","airborne","list","Sea of Galilee",
    "Ariel Sharon commanded the operation. Regular and reserve paratroopers served alongside elements of Nahal and Givati. The battalion diagrams show parent organisations. Only elements took part.",
    [["Israel Ministry of Defense Archives · Operation Olive Leaves","https://archives.mod.gov.il/sites/English/Exhibitions/Pages/Operation-Olive-Leaves-.aspx"],["Operation Olive Leaves · unit identifications","https://en.wikipedia.org/wiki/Operation_Olive_Leaves"]],[
      G("Paratroopers",["airborne|bn|890|890th Paratroop Battalion · elements","airborne|bn|771|771st Reserve Paratroop Battalion · elements"],"airborne"),
      G("Other participants",["inf|list|N|Nahal personnel","inf|list|G|Givati personnel"])
    ],"December 1955");
  R(six,1969,"R","Operation Raviv · joint task force","armor","list","Gulf of Suez",
    "Lieutenant Colonel Baruch Harel led the approximately 100 men ashore. The force used captured Soviet-built vehicles. Naval personnel supported the landing separately.",
    [["Israel Ministry of Defense Archives · Operation Raviv","https://archives.mod.gov.il/sites/English/Exhibitions/Pages/Operation-Raviv.aspx"],["Operation Raviv · participating units and vehicles","https://en.wikipedia.org/wiki/Operation_Raviv"]],[
      G("Landing force",[{kind:"mech",level:"co",short:"R",title:"Harel’s landing force",roll:[["Estimated personnel",100,"rifle"]],note:"About 100 soldiers."},"armor|list|6|Six Tiran 5 tanks · T-55","mech|list|3|Three BTR-50 carriers"],"armor"),
      G("Naval support",["navy|list|11|Shayetet 11 · three landing craft","navy|list|13|Shayetet 13 · beach party"],"navy")
    ],"9 September 1969");
  R(october,1981,"IAF","Israeli Air Force · Operation Opera","airforce","list","Etzion",
    "The air force identifies fourteen fighters in the main group. Nos. 110 and 117 Squadrons contributed their eight F-16s jointly. Other aircraft supporting the operation are outside the count.",
    [["Israel Defense Forces · Operation Opera, 7 June 1981","https://www.idf.il/en/articles/2023/operation-opera-an-inside-look-into-one-of-the-most-infamous-idf-operations/"]],[
      G("Fighter group",["airforce|list|16|110 and 117 Squadrons · eight F-16s","airforce|list|15|Escort · six F-15As"],"airforce")
    ],"7 June 1981");
})();
