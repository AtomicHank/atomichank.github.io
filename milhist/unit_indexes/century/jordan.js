"use strict";
(()=>{
  const {R,G}=window.Century;
  const ref={
    naf: ["Nafziger · Arab forces, 1918", "https://www.314th.org/Nafziger-Collection-of-Orders-of-Battle/918BBPB.pdf#page=1"],
    tj: ["Transjordan Frontier Force", "https://en.wikipedia.org/wiki/Transjordan_Frontier_Force"],
    ar48: ["Steven Thomas · Arab forces in 1948", "https://balagan.info/arab-order-of-battle-in-the-1948-arab-israeli-war"],
    legion: ["Arab Legion", "https://en.wikipedia.org/wiki/Arab_Legion"],
    b67: ["Steven Thomas · Jordanian forces in 1967", "https://balagan.info/jordanian-order-of-battle-in-the-1967-arab-israeli-war"],
    six: ["Six-Day War · Order of battle", "https://en.wikipedia.org/wiki/Six-Day_War_order_of_battle"],
    war: ["1973 Arab–Israeli War · Orders of battle", "https://static1.1.sqspcdn.com/static/f/193949/12607833/1307560737270/Frank%27s%2BCombined%2B1973%2BHandout.pdf#page=12"],
    jaf: ["Jordan Armed Forces · Army history", "https://www.jaf.mil.jo/Assets/File/hestoryPdfEn.pdf#page=146"],
    csis: ["CSIS · Perilous Prospects, 1995", "https://csis-website-prod.s3.amazonaws.com/s3fs-public/legacy_files/files/media/csis/pubs/951219perilousprospects.pdf#page=51"]
  };

  R("arab-revolt",1917,"AQ","Approach to Aqaba · Abu al-Lissan","cav","list","Southern Transjordan",
    "The Arab expedition had grown from a small party of camel riders to a mounted force by July. The figures describe the two groups in the action at Abu al-Lissan four days before Aqaba fell.",
    [["Battle of Aqaba · Abu al-Lissan action","https://en.wikipedia.org/wiki/Battle_of_Aqaba"]],[
      G("Mounted irregulars",["cav|list|H|Horsemen under Auda abu Tayi|About 50 riders","cav|list|C|Camel riders under Sharif Nasir and T. E. Lawrence|About 400 riders"],"cav")
    ],"2 July 1917");
  R("arab-revolt",1918,"AN","Faisal’s Arab Northern Army","command","army","Hejaz railway and Aqaba",
    "Faisal’s field army brought Arab regulars and tribal contingents together with Allied detachments. The roster predates the formation of Transjordan.",[ref.naf],[
      G("Arab regular army · Jaʿfar al-Askari",["inf|list|I|Infantry brigade","inf|bn|M|Mule-mounted battalion","cav|bn|C|Camel Corps battalion","art|list|A|Artillery detachment|Eight guns"]),
      G("Tribal column",["cav|list|T|Arab tribal contingents","mg|list|MG|Indian machine gun section"]),
      G("British section at Aqaba",["recon|co|H|Hejaz armoured car battery|Two 10-pounders and mountain guns","airforce|list|F|Royal Flying Corps flight","cav|co|CC|Egyptian Camel Corps company","train|list|T|Transport and labour troops","signal|list|W|Wireless station"]),
      G("French section · Captain Pisani",["art|list|30|30th Battery detachment, 2nd Mountain Artillery Regiment|Two guns","mg|list|MG|Four machine guns and ten automatic rifles"])
    ],"February–April 1918");
  const cavalry=["A","B","C"].map(n=>`cav|co|${n}|${n} Squadron|Three rifle troops and a machine gun troop`);
  R("transjordan",1926,"FF","Transjordan Frontier Force","cav","list","Sarafand",
    "The British raised the Frontier Force with a nucleus from the Arab Legion. The early mounted arm included both horses and camels.",[ref.tj],[
      G("Force headquarters and mounted units",["hq|list|HQ|Headquarters Wing",...cavalry,"cav|co|CC|Camel Company"])
    ],"April 1926");
  R("transjordan",1939,"AL","Arab Legion · Desert Mobile Force","recon","list","Transjordan",
    "The Arab Legion had about 1,350 men on the eve of war. Two mechanised cavalry companies accounted for 350 of them. Letters distinguish their places in the roster.",
    [["Library of Congress · Jordan, a country study","https://tile.loc.gov/storage-services/master/frd/frdcstdy/jo/jordancountrystu00metz/jordancountrystu00metz.pdf#page=273"]],[
      G("Desert Mobile Force",["recon|co|A|Mechanised cavalry company A","recon|co|B|Mechanised cavalry company B"],"recon"),
      G("Internal security",["command|list|P|Police contingent|About 1,000 men"])
    ],"Eve of the Second World War");
  R("transjordan",1941,"FF","Transjordan Frontier Force · Regimental organisation","command","list","Jordan valley and Irbid",
    "In 1941 the force grouped its mounted units in two regiments. L Company took shape in May when the Mobile Guard assumed route protection.",[ref.tj],[
      G("1st Cavalry Regiment · Jisr el Majamie",cavalry,"cav","reg","1"),
      G("1st Mechanised Regiment · Irbid",["D","E","L"].map(n=>`motor|co|${n}|${n} Mechanised Company`),"motor","reg","1"),
      G("Force troops",["hq|list|HQ|Headquarters Wing","recon|co|MG|Mobile Guard Squadron"])
    ],"May 1941");
  R("transjordan",1945,"AL","Arab Legion · Wartime establishment","motor","list","Palestine and Transjordan",
    "A mechanised brigade and fifteen garrison companies served in Palestine. A sixteenth company trained replacements. The regiment letters and company numbers below identify places in the establishment.",
    [["Cambridge University Press · The Arab Legion at war’s end","https://resolve.cambridge.org/core/services/aop-cambridge-core/content/view/4DD7EFBE4097A9FA1B2D885F50F93A30/9781316823125c1_p33-53_CBO.pdf/1946_treaty_palestine_and_the_preclusion_of_the_arab_legions_planned_postwar_disbandment.pdf#page=1"]],[
      G("Mechanised Brigade",["A","B","C"].map(n=>`motor|bn|${n}|Mechanised regiment ${n}|732 men`),"motor","brigade","M"),
      G("Garrison infantry",Array.from({length:15},(_,i)=>`inf|co|${i+1}|Garrison company ${i+1}|About 200 men`)),
      G("Reinforcements",["inf|co|T|Training and replacement company"])
    ]);
  const legion=n=>`motor|bn|${n}|Mechanised Regiment ${n}|A single battalion with four motorised companies in this reconstruction||4`;
  R("kingdom",1948,"AL","Arab Legion · Palestine field force","motor","division","Latrun and Jerusalem",
    "Each regiment operated at battalion strength. Contemporary accounts differ on company numbers. The four-company model follows the regimental reconstruction. Habis al-Majali led the 4th Regiment at Latrun.",[ref.ar48,ref.legion],[
      G("1st Mechanised Brigade",[legion(1),legion(3),"signal|list|S|Brigade signals detachment"],"motor","brigade","1"),
      G("3rd Mechanised Brigade",[legion(2),legion(4),"signal|list|S|Brigade signals detachment"],"motor","brigade","3"),
      G("Artillery group",["art|co|A|Field battery A|Four 25-pounders","art|co|B|Field battery B|Four 25-pounders"])
    ],"May 1948");
  R("kingdom",1956,"AL","Arab Legion · End of British command","command","army","Jordan and West Bank",
    "Three infantry brigades contained ten regiments between them. Numbers show places across the three brigades because the account gives no individual assignments. The National Guard recruited heavily in West Bank villages.",
    [["Joseph Massad · Nationalizing the Military","https://ciaotest.cc.columbia.edu/book/maj01/maj01_04.pdf#page=15"]],[
      G("Infantry brigades",Array.from({length:10},(_,i)=>`inf|bn|${i+1}|Infantry regiment · ${i+1}|Battalion-sized formation`)),
      G("Mounted and armoured troops",["armor|list|A|Armoured brigade","cav|list|DP|Desert Patrol camel troops","recon|co|R|Reconnaissance Squadron"]),
      G("Territorial defence",["inf|list|NG|National Guard|About 30,000 men"])
    ],"c. 1956");
  R("arab-command",1959,"AF","Royal Jordanian Air Force · First three squadrons","airforce","list","Jordan",
    "Two jet squadrons formed in 1958. A third squadron brought fixed-wing transports and helicopters into one unit the following year.",
    [["Royal Jordanian Air Force · Squadron histories","https://en.wikipedia.org/wiki/Royal_Jordanian_Air_Force#Squadrons"]],[
      G("Jet squadrons",["airforce|list|1|No. 1 Squadron|Hawker Hunter","airforce|list|2|No. 2 Squadron|Initially equipped with de Havilland Vampires"],"airforce"),
      G("Transport",["airforce|list|3|No. 3 Squadron|Fixed-wing aircraft and helicopters"],"airforce")
    ]);
  function rifles(no,name,...bns){
    return G(name+" Brigade",bns.map(n=>`inf|bn|${n}|Infantry Battalion ${n}`),"inf","brigade",no);
  }
  const armor=n=>`armor|bn|${n}|Armoured Regiment ${n}|M48 Patton`;
  R("arab-command",1967,"W","Western Command","command","corps","West Bank",
    "The Jordan River divided the two regional commands. This order groups the seven infantry brigades and the mobile formations assigned to the western sector.",[ref.b67,ref.six],[
      rifles(25,"Khalid ibn al-Walid",19,20,21),rifles(1,"Princess Alia",5,7,14),rifles(6,"Qadisiya",41,43,45),
      rifles(3,"King Talal",2,4,8),rifles(2,"Hashimi",6,9,10),rifles(29,"Hittin",37,39,49),rifles(27,"Imam Ali",31,33,35),
      G("40th Armoured Brigade",[armor(2),armor(4),"mech|bn|1|1st Mechanised Battalion|M113"],"armor","brigade","40"),
      G("60th Armoured Brigade",[armor(3),armor(5),"mech|bn|3|3rd Royal Guard Mechanised Battalion|M113"],"armor","brigade","60"),
      G("Supporting armour",["armor|bn|10|10th Armoured Regiment|Centurion","armor|bn|12|12th Armoured Regiment|M47 Patton"])
    ],"June 1967");
  R("arab-command",1967,"E","Eastern Command","command","corps","East Bank",
    "The eastern formations remained responsible for the kingdom’s interior. The Royal Guard appears separately from the infantry brigades.",[ref.b67,ref.six],[
      rifles("Y","Yarmouk",24,26,28),rifles("H","Hussein bin Ali",3,15,16),G("Royal Guard",["guards|list|RG|Royal Guard Brigade"])
    ],"June 1967");
  R("arab-command",1973,"40","40th Armoured Brigade","armor","brigade","Syrian front",
    "Jordan sent the 40th Armoured Brigade to Syria with artillery and engineers. The divisional headquarters and the 192nd Brigade appear separately in the source.",[ref.war],[
      G("Manoeuvre units",[armor(2),armor(4),"mech|bn|1|1st Mechanised Battalion"]),
      G("Supporting arms",["art|bn|7|7th Artillery Regiment","pioneer|bn|5|5th Assault Engineer Regiment|Attached"])
    ],"October 1973");
  const divisions=()=>G("Divisional commands",["armor|list|3|3rd Royal Armoured Division","armor|list|5|5th Royal Armoured Division","mech|list|4|4th Royal Mechanised Division","mech|list|12|12th Mechanised Infantry Division"]);
  R("arab-command",1977,"JA","Reorganisation of the Jordanian Army","command","army","Jordan",
    "The 1977 reorganisation combined the 1st Infantry Division with the 4th Mechanised Division command. The 2nd Division became the 12th.",[ref.jaf],[
      divisions(),G("Other commands",["command|list|S|Southern Military Command","inf|list|H|Hussein bin Ali Brigade","inf|list|SF|Special Forces"])
    ],"1 February 1977");
  R("peacekeeping",1995,"JA","Jordanian land forces","command","army","Jordan",
    "The 1995 assessment describes four standing divisions. The brigade labels in the armoured division model show establishment positions. Special forces and the Royal Guard reported separately.",[ref.jaf,ref.csis],[
      divisions(),G("Independent formations",["inf|list|SF|Special Forces Brigade","guards|list|RG|Royal Guard Brigade"]),
      G("Armoured division · Brigade structure",["armor|list|A|Armoured brigade A","armor|list|B|Armoured brigade B","mech|list|M|Mechanised infantry brigade"],"armor","division","AD")
    ]);
  R("peacekeeping",1995,"UN","Jordanian peacekeepers in Croatia","command","list","Croatia",
    "UN archives identify the Jordanian battalion by its mission abbreviation, JORBAT. Its reports span the transition from UNPROFOR to the follow-on operation in Croatia.",
    [["UN Archives · Jordanian battalion reports, April–May 1995","https://search.archives.un.org/downloads/united-nations-protection-force-unprofor-1992-1995-united-nations-peace-forces-unpf-1995-1996.pdf#page=141"],["UN Archives · Battalion locations","https://search.archives.un.org/downloads/united-nations-protection-force-unprofor-1992-1995-united-nations-peace-forces-unpf-1995-1996.pdf#page=115"]],[
      G("Jordanian contingent",["inf|bn|JO|Jordanian Battalion · JORBAT|Novska, Glina and Gračac appear in the UN mission records"])
    ],"1995 deployment");
  R("peacekeeping",1998,"SF","Royal Jordanian Special Operations Command","command","list","Jordan",
    "The new command brought the Royal Guard and special forces together in late 1996. The 1998 account describes the brigade’s supporting companies and the Air Force units that provided lift.",
    [["Soldier of Fortune · Jordanian special forces, July 1998","https://rhodesiansecurityforces.com/SOF/1998/Soldier%20of%20Fortune%201998-07-ocr.pdf#page=40"]],[
      G("Special Forces Brigade",["inf|list|SF|Special Forces Group","airborne|bn|AB|Airborne Battalion","inf|bn|R|Ranger Battalion","art|bn|FA|Airborne Artillery Battalion","command|list|S|Special Forces School"],"airborne","brigade","SF"),
      G("Brigade support",["aa|co|AA|Anti-aircraft company|Stinger","air|co|AO|Air operations company","at|co|AT|Anti-tank company|TOW on Land Rovers"]),
      G("Other formation",["guards|list|RG|Royal Guard"]),
      G("Air Force support",["airforce|list|T|Air Lift Wing|C-130 and CASA 212A","airforce|list|SO|Special Operations Squadron|Forming with UH-1 helicopters"],"airforce")
    ],"July 1998");
})();
