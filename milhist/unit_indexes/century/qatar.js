"use strict";
(()=>{
  const {R,G}=window.Century;
  const refs={
    book: ["Yates and Lord · The Military and Police Forces of the Gulf States, vol. 4, Qatar, pp. 71–73","https://www.helion.co.uk/military-history-books/the-military-and-police-forces-of-the-gulf-states-volume-4-bahrain-kuwait-qatar-1921-1980.php"],
    khafji: ["US Marine Corps · Al-Khafji, Qatari brigade and attached armour","https://www.usmcu.edu/Portals/218/Khafji%20Battle%20Study.pdf#page=28"],
    assault: ["US Marine Corps · Liberating Kuwait, 7th Battalion assault","https://www.govinfo.gov/content/pkg/GOVPUB-D214-PURL-gpo52758/pdf/GOVPUB-D214-PURL-gpo52758.pdf#page=139"],
    joint: ["Cordesman and Wagner · The Gulf War, table 3.12","https://csis-website-prod.s3.amazonaws.com/s3fs-public/160628_GW-3_Forces_Engaged_10-1-94.pdf#page=73"],
    war: ["Library of Congress · Qatar in the Persian Gulf War","https://tile.loc.gov/storage-services/master/frd/frdcstdy/pe/persiangulfstate00metz_0/persiangulfstate00metz_0.pdf#page=406"],
    totals: ["Library of Congress · Qatar, national security profile","https://tile.loc.gov/storage-services/master/frd/frdcstdy/pe/persiangulfstate00metz_0/persiangulfstate00metz_0.pdf#page=195"],
    equipment: ["Library of Congress · Persian Gulf States, table 40","https://tile.loc.gov/storage-services/master/frd/frdcstdy/pe/persiangulfstate00metz_0/persiangulfstate00metz_0.pdf#page=461"],
    jet: ["Institute for National Security Studies · Qatar, combat aircraft","https://www.inss.org.il/he/wp-content/uploads/sites/2/systemfiles/Qatar.pdf#page=8"],
    late: ["CSIS · The Challenge of Southern Gulf Alliances, Qatar","https://csis-website-prod.s3.amazonaws.com/s3fs-public/publication/001102_subsoutherngulf.pdf#page=85"]
  };

  R("independence",1971,"QAF","From Security Force to Armed Forces","command","list","Doha",
    "The Qatar Security Force became the Qatar Armed Forces at independence. The 1971 provisional constitution designated the ruler supreme commander. Hamad bin Khalifa Al Thani took up the commander-in-chief appointment in 1972.",[refs.book],[
      G("National command",["hq|list|QAF|Qatar Armed Forces|Former Qatar Security Force"])
    ],"1971–72");
  const infantry=(kind)=>[..."ABC"].map(id=>`${kind}|co|${id}|Infantry squadron ${id}`);
  R("independence",1974,"1G","1st Guard Regiment","guards","bn","Qatari army brigade group",
    "The guard used squadron terminology for its company-sized infantry. The letters distinguish the three infantry squadrons in the published establishment.",[refs.book],[
      G("Regimental establishment",["hq|list|HQ|Headquarters squadron",...infantry("guards"),"mortar|list|M|Mortar troop"])
    ]);
  R("independence",1974,"1M","1st Mobile Regiment","motor","bn","Qatari army brigade group",
    "The mobile regiment had a mortar squadron and a pioneer troop in addition to its three infantry squadrons. Letters identify the unnamed infantry elements.",[refs.book],[
      G("Regimental establishment",["hq|list|HQ|Headquarters squadron",...infantry("motor"),"mortar|co|M|Mortar squadron","pioneer|list|P|Pioneer troop"])
    ]);
  R("independence",1974,"BG","Special Guard, armour and artillery","inf","list","Qatari army brigade group",
    "The remaining elements of the brigade group included the Special Guard, an armoured regiment, a one-troop battery and a training depot. Armoured cars preceded the first tank deliveries in 1977.",[refs.book],[
      G("Special Guard Regiment",["hq|list|HQ|Headquarters squadron","guards|co|SG|Guard squadron"],"guards","bn","SG"),
      G("Armoured Regiment",["recon|co|A|Armoured car squadron A","recon|co|B|Armoured car squadron B"],"armor","bn","AR"),
      G("Artillery and training",["art|co|A|Artillery battery|One troop","hq|list|D|Army Training Depot"])
    ]);
  R("independence",1975,"AF","Emiri Air Force · first aircraft","airforce","list","Qatar",
    "Qatar’s new air force inherited four Hunters from the security forces in 1974. The following year brought fixed-wing and helicopter transport aircraft.",[refs.book],[
      G("Combat and conversion training",["airforce|list|H|Three Hunter fighter-bombers","airforce|list|T|One Hunter T.79 trainer"]),
      G("Transport",["airforce|list|BN|One BN-2 Islander","airforce|list|2A|Three Commando 2A troop transports","airforce|list|2C|One Commando 2C VIP transport"])
    ]);
  R("independence",1976,"Q","Barzan-class patrol ships","navy","list","Qatar",
    "Six Vosper Thornycroft patrol ships entered service in 1975–76. The hull numbers and transliterations follow Yates and Lord.",[refs.book],[
      G("Patrol force",["Barzan","Hwar","That Assurai","Ak Wusaail","Feten Al Khair","Tariq"].map((name,i)=>`navy|list|Q${11+i}|Q${11+i} ${name}|110-foot patrol ship`))
    ],"1975–76");
  R("independence",1977,"AR","First main battle tanks","armor","list","Qatar",
    "The first tank delivery included 24 AMX-30Bs and a recovery vehicle. Deliveries of 18 AMX-10P infantry fighting vehicles followed in 1977–78.",[refs.book],[
      G("Armour and mounted infantry",["armor|list|30|AMX-30B tank force|24 tanks","train|list|D|AMX-30D recovery vehicle","mech|list|10|AMX-10P infantry contingent|18 vehicles"])
    ],"1977–78");
  R("independence",1984,"N","Missile craft and coastal defense","navy","list","Qatari coast",
    "The three French-built Combattante IIIM missile craft arrived in 1983–84. The navy also took delivery of two truck-mounted Exocet batteries in 1983.",[refs.book],[
      G("Missile craft",["navy|list|D|Damsah","navy|list|G|Al Ghariyah","navy|list|R|Rbigah"]),
      G("Coastal defense",["navy|list|CD|Two mobile Exocet batteries"])
    ],"1983–84");
  R("gulf-war",1991,"Q","Qatari brigade · Joint Forces Command East","mech","brigade","Al-Khafji sector",
    "Lieutenant Colonel Ali Saeed commanded the Qatari brigade. The coalition table identifies a mechanized battalion and the Federal Research Division describes the tank battalion. Individual tank companies also supported Saudi units.",[refs.joint,refs.khafji,refs.war],[
      G("Qatari ground elements",["mech|bn|M|Mechanized battalion","armor|bn|T|Tank battalion|AMX-30"])
    ],"January 1991");
  R("gulf-war",1991,"T","Al-Khafji · tank companies","armor","bn","Al-Khafji, Saudi Arabia",
    "Two Qatari tank companies supported the 7th Battalion of the Saudi 2nd National Guard Brigade in its attack on Al-Khafji. A and B distinguish the companies in the account. The Saudi battalion was the supported unit.",[refs.assault,refs.khafji],[
      G("Qatari tank support",["armor|co|A|AMX-30 tank company A","armor|co|B|AMX-30 tank company B"])
    ],"30–31 January 1991");
  R("gulf-war",1991,"E","Advance into Kuwait","armor","bn","Eastern coalition sector",
    "The same Qatari battalion that fought at Al-Khafji joined the coalition’s ground offensive toward Kuwait City. The Federal Research Division records one tank lost during the advance.",[refs.war],[
      G("Ground offensive",["armor|bn|T|Qatari tank battalion|Joint Forces Command East"])
    ],"24 February 1991");
  R("modern",1992,"LF","Land forces · equipment return","armor","list","Qatar",
    "The Library of Congress tabulates equipment by service. These are national army holdings. The return gives no allocation by squadron.",[refs.equipment],[
      G("Armour and infantry",["armor|list|T|24 AMX-30 tanks","mech|list|IFV|30 AMX-10P infantry fighting vehicles","motor|list|VAB|160 VAB personnel carriers"]),
      G("Artillery and antitank weapons",["art|list|G5|Twelve G5 155 mm howitzers","art|list|F3|Six F3 self-propelled 155 mm guns","at|list|AT|MILAN and vehicle-mounted HOT systems"])
    ]);
  R("modern",1993,"QAF","Service strengths after the war","command","list","Qatar",
    "The national profile reports approximately 9,500 personnel across the three services. About 30 percent of the army were Qatari citizens.",[refs.totals],[
      G("Armed forces",["inf|list|LF|Army|8,000 personnel","navy|list|N|Navy|700 personnel and three missile craft","airforce|list|AF|Air Force|800 personnel, Alpha Jets, Mirage F1s and helicopters"])
    ],"Mid-1993");
  R("modern",1997,"AF","Mirage 2000 conversion","airforce","list","Qatar",
    "The air force introduced the Mirage 2000 in 1997. The twelve fighters formed its front-line combat fleet by 2000.",[refs.jet,refs.late],[
      G("Fighter force",["airforce|list|M|Mirage 2000 contingent|Twelve aircraft"])
    ]);
  R("modern",2000,"Q","Qatari army establishment","inf","army","Qatar",
    "CSIS reported an army of 8,500 with one tank battalion, four infantry battalions, a guard regiment and a company-sized special forces unit. Letters distinguish the unnamed infantry battalions.",[refs.late],[
      G("Manoeuvre troops",["armor|bn|T|Tank battalion|AMX-30",...[..."ABCD"].map(s=>`inf|bn|${s}|Infantry battalion ${s}`)]),
      G("Guard and special troops",["guards|list|RG|Royal Guard Regiment","inf|co|SF|Special forces unit|Company strength"]),
      G("Artillery holdings",["art|list|F3|28 F3 self-propelled guns","art|list|G5|Twelve G5 towed guns","art|list|ML|Four ASTROS II rocket launchers"])
    ],"November 2000");

  const shield=page=>["Anthony Cordesman · Lessons of the Gulf War, PDF p. "+page,"https://csis-website-prod.s3.amazonaws.com/s3fs-public/160628_Lessons_of_the_Gulf_War_1990-1991_full.pdf#page="+page];
  R("gulf-war",1990,"Q","Desert Shield · Qatari battalion","mech","bn","Saudi Arabia",
    "Qatar sent a battalion during the November–December reinforcement. Cordesman estimates the wartime contribution at 1,600 personnel, 25 tanks, 60 other armoured vehicles and three to five artillery pieces. The vehicle figures describe the force as a whole.",
    [shield(96),shield(230)],[
      G("Ground contingent",[{kind:"mech",level:"co",short:"Q",title:"Mechanized battalion group",roll:[["Personnel",1600,"rifle",10]],note:"Estimated contribution."}],"mech"),
      G("Equipment",["armor|list|25|25 tanks","mech|list|60|60 other armoured vehicles","art|list|3–5|Three to five artillery pieces"])
    ],"November–December 1990");
})();
