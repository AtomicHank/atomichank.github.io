"use strict";
(()=>{
  const {R,G}=window.Century;

  R("trucial",1951,"TOL","Trucial Oman Levies · Founding cadre","inf","list","Trucial Coast",
    "The British political authorities established the Levies to keep order, suppress trafficking and escort officials. A small cadre from the Arab Legion helped raise the force locally.",
    [["American University of Beirut · Formation of the Levies","https://scholarworks.aub.edu.lb/server/api/core/bitstreams/5757d9c4-e431-4ee3-af9d-7bf05f3df05b/content#page=65"],["Emirates News Agency · Al Jahili exhibition on the Scouts","https://www.wam.ae/en/article/hszr616h-jahili-exhibition-trucial-scouts"],["American University of Beirut · Organization at the 1971 handover","https://scholarworks.aub.edu.lb/server/api/core/bitstreams/5757d9c4-e431-4ee3-af9d-7bf05f3df05b/content#page=53"]],[
      G("Initial organization",[
        "hq|list|HQ|Force command · Major Hankin-Turvin",
        "inf|list|AL|Arab Legion cadre|Two Jordanian officers and 32 enlisted men accompanied the commander",
        "inf|list|TOL|Locally recruited levies"
      ])
    ]);

  R("trucial",1955,"TOL","Buraimi · Levies detachment","motor","bn","Hamasa · Buraimi Oasis",
    "Two rifle squadrons operated alongside a guard detachment from Muscat and Oman. The roster covers only the Levies. The source does not identify the squadron letters.",
    [["Trucial Oman Scouts · Buraimi operation","https://en.wikipedia.org/wiki/Trucial_Oman_Scouts"],["British Army · Soldier, January 1956, the Levies","https://soldier.army.mod.uk/media/rk1bd3sk/january-1956-vol-11-no11.pdf#page=20"]],[
      G("Trucial Oman Levies",[
        "motor|co|I|Rifle squadron · first of two",
        "motor|co|II|Rifle squadron · second of two"
      ])
    ],"October 1955");

  R("trucial",1962,"TOS","Trucial Oman Scouts · Force establishment","motor","reg","Sharjah and outstations",
    "The 1962 signals papers describe five squadrons, a mortar troop and separate communications and training elements. The establishment retained D and X Squadrons from the earlier desert formation.",
    [["UK National Archives · FO 371/163045, Scouts establishment and signals, 1962","https://agda.ae/en/archives/TNA/FO/371/163045"],["American University of Beirut · The 1961 reorganization","https://scholarworks.aub.edu.lb/server/api/core/bitstreams/5757d9c4-e431-4ee3-af9d-7bf05f3df05b/content#page=72"]],[
      G("Force headquarters",[
        "hq|list|HQ|Force headquarters",
        "signal|co|SIG|Signal Squadron",
        "command|list|TRG|Training establishment"
      ]),
      G("Field elements",[
        "motor|co|A|A Squadron",
        "motor|co|B|B Squadron",
        "motor|co|C|C Squadron",
        "motor|co|D|D Squadron",
        "motor|co|X|X Squadron",
        "mortar|list|M|Mortar Troop"
      ])
    ]);

  R("trucial",1971,"TOS","Trucial Oman Scouts · Field squadrons","motor","reg","Sharjah, Ham Ham, Manama, Masafi and Buraimi",
    "The rifle squadrons rotated between posts. Each had a headquarters and light and heavy troops. Light troops used four Land Rovers. Heavy troops had a Land Rover and a three-ton truck.",
    [["American University of Beirut · Trucial Oman Scouts, Appendix III","https://scholarworks.aub.edu.lb/server/api/core/bitstreams/5757d9c4-e431-4ee3-af9d-7bf05f3df05b/content#page=167"],["American University of Beirut · Organization at the 1971 handover","https://scholarworks.aub.edu.lb/server/api/core/bitstreams/5757d9c4-e431-4ee3-af9d-7bf05f3df05b/content#page=53"],["American University of Beirut · Squadron stations and rotations","https://scholarworks.aub.edu.lb/server/api/core/bitstreams/5757d9c4-e431-4ee3-af9d-7bf05f3df05b/content#page=76"]],[
      G("Scouts headquarters · Rifle squadrons",[
        "motor|co|A|Rifle Squadron A",
        "motor|co|B|Rifle Squadron B",
        "motor|co|C|Rifle Squadron C",
        "motor|co|D|Rifle Squadron D",
        "motor|co|X|Rifle Squadron X|Excluded from the rotation to Buraimi"
      ]),
      G("Support Squadron · Manama",[
        "inf|co|SUP|Support Squadron|Machine-gun and reconnaissance troop, mortar troop and administrative section",
        "mg|list|MG|Machine-gun section|Two general-purpose machine guns",
        "mortar|list|M|Mortar section|Two 81 mm mortars"
      ])
    ],"December 1971");

  R("trucial",1971,"MG","Trucial Oman Scouts · Garrison and depot","train","reg","Al Heira near Sharjah and Manama",
    "Murqaab provided communications, supply, maintenance, medical care and education. The training depot at Manama occupied a separate camp from the rotating rifle squadron.",
    [["American University of Beirut · Trucial Oman Scouts, Appendix III","https://scholarworks.aub.edu.lb/server/api/core/bitstreams/5757d9c4-e431-4ee3-af9d-7bf05f3df05b/content#page=167"],["American University of Beirut · Murqaab garrison and services","https://scholarworks.aub.edu.lb/server/api/core/bitstreams/5757d9c4-e431-4ee3-af9d-7bf05f3df05b/content#page=55"],["American University of Beirut · Squadron stations and rotations","https://scholarworks.aub.edu.lb/server/api/core/bitstreams/5757d9c4-e431-4ee3-af9d-7bf05f3df05b/content#page=76"]],[
      G("Murqaab garrison",[
        "hq|co|HQ|Headquarters Squadron",
        "signal|co|SIG|Signal Squadron",
        "train|co|T|Transport Squadron",
        "medical|co|MED|Medical Squadron",
        "train|list|QM|Quartermaster",
        "pioneer|list|W|Workshops",
        "train|list|SS|Scouts Stores",
        "pioneer|list|WS|Work Services Organization",
        "command|list|ED|Education Unit and Boys School"
      ]),
      G("Manama",[
        "inf|co|TRG|Training Squadron and depot"
      ])
    ],"December 1971");

  R("federation",1971,"UDF","Union Defence Force · Federal handover","motor","reg","United Arab Emirates",
    "The former Trucial Oman Scouts became the nucleus of the federal force at independence. This chart follows the inherited field establishment at handover. Abu Dhabi and Dubai retained their own forces.",
    [["Emirates News Agency · Al Jahili exhibition on the Scouts","https://www.wam.ae/en/article/hszr616h-jahili-exhibition-trucial-scouts"],["Federal Research Division · Persian Gulf States, UAE armed forces","https://countrystudies.us/persian-gulf-states/101.htm"],["American University of Beirut · Trucial Oman Scouts, Appendix III","https://scholarworks.aub.edu.lb/server/api/core/bitstreams/5757d9c4-e431-4ee3-af9d-7bf05f3df05b/content#page=167"]],[
      G("Former Scouts · Federal service",[
        "motor|co|A|Rifle Squadron A",
        "motor|co|B|Rifle Squadron B",
        "motor|co|C|Rifle Squadron C",
        "motor|co|D|Rifle Squadron D",
        "motor|co|X|Rifle Squadron X",
        "inf|co|S|Support Squadron"
      ])
    ],"December 1971");

  R("federation",1971,"AD","Abu Dhabi Defence Force","inf","army","Abu Dhabi",
    "Abu Dhabi retained its own land, air and maritime forces. The country study describes three army battalions and an artillery battery in the early federation. The ordinals distinguish the three battalions in the chart.",
    [["Federal Research Division · Persian Gulf States, UAE armed forces","https://countrystudies.us/persian-gulf-states/101.htm"],["Khaleej Times · The 1976 unification decision","https://www.khaleejtimes.com/uae/uae-armed-forces-unification-day-50-years"]],[
      G("Army component",[
        "inf|bn|I|Army battalion I",
        "inf|bn|II|Army battalion II",
        "inf|bn|III|Army battalion III",
        "art|co|B|Artillery battery"
      ]),
      G("Air and sea components",[
        "airforce|list|AW|Air wing · Hawker Hunters",
        "navy|list|SW|Sea defence wing · Patrol boats"
      ])
    ],"Early federation","abu");

  R("federation",1971,"DDF","Dubai Defence Force · Separate command","inf","list","Dubai",
    "Dubai retained a force outside the new federal command. British equipment correspondence distinguishes its scout-car requirements from those of the Union Defence Force.",
    [["Federal Research Division · Persian Gulf States, UAE armed forces","https://countrystudies.us/persian-gulf-states/101.htm"],["UK National Archives · FCO 8/1937, UAE equipment correspondence","https://agda.ae/en/archives/TNA/FCO/8/1937"],["Khaleej Times · The 1976 unification decision","https://www.khaleejtimes.com/uae/uae-armed-forces-unification-day-50-years"]],[
      G("Emirate force",[
        "inf|list|DDF|Dubai Defence Force",
        "recon|list|SC|Scout-car element · Equipment planned"
      ])
    ],"December 1971","dubai");

  R("federation",1972,"RAK","Ras Al Khaimah Mobile Force","motor","list","Ras Al Khaimah",
    "David Neild raised the Mobile Force in 1968. When the emirate joined the UAE in 1972, the force remained separate from both the federal organization and the local police.",
    [["The National · David Neild and the Ras Al Khaimah Mobile Force","https://www.thenationalnews.com/arts-culture/new-memoir-from-british-soldier-on-the-friendships-and-personalities-of-the-arabian-gulf-1.33170?videoId=5714072770001"],["UK National Archives · FCO 8/1937, UAE equipment correspondence","https://agda.ae/en/archives/TNA/FCO/8/1937"]],[
      G("Emirate command",[
        "motor|list|MF|Mobile Force",
        "recon|list|SC|Scout-car element · Equipment planned"
      ])
    ],"1972","ras");

  R("federation",1973,"AD","Abu Dhabi Defence Force · Oman detachment","inf","bn","Northern Oman",
    "Oman requested help maintaining order. Lieutenant Colonel P. I. B. Stevenson led two Abu Dhabi infantry squadrons. The British file covers their command arrangements through January 1974.",
    [["UK National Archives · FCO 8/2021, Abu Dhabi deployment to Oman","https://agda.ae/en/archives/TNA/FCO/8/2021"]],[
      G("Deployed squadrons",[
        "inf|co|I|Infantry squadron · first of two",
        "inf|co|II|Infantry squadron · second of two"
      ])
    ],"October 1973","abu");

  R("unification",1976,"UAE","Armed forces unification","command","army","Abu Mureikha · Abu Dhabi",
    "On 6 May the rulers agreed to a single military command. Three regional headquarters carried forward the emirate forces. The federal units remained identifiable during integration.",
    [["Khaleej Times · The 1976 unification decision","https://www.khaleejtimes.com/uae/uae-armed-forces-unification-day-50-years"],["Federal Research Division · Persian Gulf States, UAE armed forces","https://countrystudies.us/persian-gulf-states/101.htm"],["US House Committee on International Relations · Emirate forces, p. 67","https://www.govinfo.gov/content/pkg/CPRT-95HPRT94891O/pdf/CPRT-95HPRT94891O.pdf#page=79"]],[
      G("Regional commands",[
        "command|list|W|Western Military Command · Abu Dhabi",
        "command|list|C|Central Military Command · Dubai",
        "command|list|N|Northern Military Command · Ras Al Khaimah"
      ]),
      G("Federal force",[
        "motor|list|UDF|Union Defence Force"
      ])
    ],"6 May 1976");

  R("unification",1976,"ADF","Arab Deterrent Force · Lebanon","inf","list","Lebanon",
    "The UAE contributed troops to the Arab League mission in Lebanon. Photographs place Emirati infantry in the Bekaa Valley in 1978. The sources do not identify a parent battalion.",
    [["UAE Ministry of Foreign Affairs · Overseas peacekeeping operations","https://www.mofa.gov.ae/en/mediahub/news/2020/9/21/21-09-2020-uae-peace"],["US House Committee on International Relations · Emirate forces, p. 67","https://www.govinfo.gov/content/pkg/CPRT-95HPRT94891O/pdf/CPRT-95HPRT94891O.pdf#page=79"],["Military in the Middle East · UAE infantry in the Bekaa Valley, 1978","https://milinme.wordpress.com/2012/11/01/uae-adf-1978/"]],[
      G("Arab League mission",[
        "inf|list|UAE|Emirati contingent"
      ])
    ],"1976–78");

  R("unification",1977,"UDF","Union Defence Force · Mobile rifle units","motor","reg","Federal forces",
    "A US congressional survey counted about 3,000 personnel, six mobile rifle squadrons and an armored reconnaissance squadron. Roman numerals distinguish the squadrons without assuming earlier Scout letters survived.",
    [["US House Committee on International Relations · December 1977 survey, pp. 66–67","https://www.govinfo.gov/content/pkg/CPRT-95HPRT94891O/pdf/CPRT-95HPRT94891O.pdf#page=78"],["US House Committee on International Relations · Emirate forces, p. 67","https://www.govinfo.gov/content/pkg/CPRT-95HPRT94891O/pdf/CPRT-95HPRT94891O.pdf#page=79"]],[
      G("Federal field squadrons",[
        "motor|co|I|Mobile rifle squadron I",
        "motor|co|II|Mobile rifle squadron II",
        "motor|co|III|Mobile rifle squadron III",
        "motor|co|IV|Mobile rifle squadron IV",
        "motor|co|V|Mobile rifle squadron V",
        "motor|co|VI|Mobile rifle squadron VI",
        "recon|co|AR|Armored reconnaissance squadron"
      ])
    ]);

  R("unification",1977,"W","Western Military Command · Abu Dhabi","armor","army","Abu Dhabi",
    "The congressional survey recorded the former Abu Dhabi Defence Force separately during integration. Its army had three brigades and two regiments, with air and naval forces alongside.",
    [["US House Committee on International Relations · December 1977 survey, pp. 66–67","https://www.govinfo.gov/content/pkg/CPRT-95HPRT94891O/pdf/CPRT-95HPRT94891O.pdf#page=78"]],[
      G("Land forces",[
        "armor|list|AB|Armored brigade",
        "inf|list|I|Infantry brigade · first of two",
        "inf|list|II|Infantry brigade · second of two",
        "art|reg|AR|Artillery regiment|25-pounder howitzers",
        "inf|list|TR|Training regiment"
      ]),
      G("Air and maritime forces",[
        "airforce|list|M|Two Mirage fighter and attack squadrons",
        "navy|list|P|Naval patrol craft"
      ])
    ],"1977","abu");

  R("unification",1977,"C","Central Military Command · Dubai","motor","reg","Dubai",
    "Dubai operated its air and naval assets within the same service as its army. The armored cars included Ferrets and Saladins. The three infantry squadron labels show the reported count.",
    [["US House Committee on International Relations · December 1977 survey, pp. 66–67","https://www.govinfo.gov/content/pkg/CPRT-95HPRT94891O/pdf/CPRT-95HPRT94891O.pdf#page=78"],["US House Committee on International Relations · Emirate forces, p. 67","https://www.govinfo.gov/content/pkg/CPRT-95HPRT94891O/pdf/CPRT-95HPRT94891O.pdf#page=79"]],[
      G("Dubai Defence Force",[
        "recon|co|AC|Armored car squadron",
        "inf|co|I|Infantry squadron I",
        "inf|co|II|Infantry squadron II",
        "inf|co|III|Infantry squadron III",
        "inf|co|SUP|Support squadron",
        "guards|list|PG|Palace Guard"
      ]),
      G("Other elements",[
        "airforce|list|A|Light aircraft and helicopters",
        "navy|list|N|Patrol and landing craft"
      ])
    ],"1977","dubai");

  R("unification",1977,"N","Northern Military Command · Ras Al Khaimah","motor","bn","Ras Al Khaimah",
    "The 1977 survey estimated 300 personnel in three squadrons. The Mobile Force operated Ferret and Saladin armored cars, 81 mm mortars and small patrol craft.",
    [["US House Committee on International Relations · Emirate forces, p. 67","https://www.govinfo.gov/content/pkg/CPRT-95HPRT94891O/pdf/CPRT-95HPRT94891O.pdf#page=79"]],[
      G("Mobile Force",[
        "recon|co|AR|Armored squadron",
        "inf|co|I|Infantry squadron · first of two",
        "inf|co|II|Infantry squadron · second of two"
      ])
    ],"1977","ras");

  R("unification",1988,"AD","Air defense · Transfer of missile units","aa","list","United Arab Emirates",
    "The air force took responsibility for surface-to-air missiles in 1988 to improve coordination with aircraft. Army units retained light guns for local air defense.",
    [["Federal Research Division · Persian Gulf States, UAE armed forces","https://countrystudies.us/persian-gulf-states/101.htm"]],[
      G("Air force",[
        "aa|list|SAM|Surface-to-air missile units"
      ]),
      G("Army",[
        "aa|list|AAA|Tactical gun units · 20 mm and 30 mm"
      ])
    ]);

  R("gulf-war",1991,"OM","Task Force Omar · Emirati contingent","motor","bn","Joint Forces Command East · Kuwait campaign",
    "The Emirati motorized infantry battalion served alongside the Saudi 10th Mechanized Brigade under Task Force Omar. Table 3.12 identifies the battalion by nationality and type.",
    [["Anthony Cordesman · Gulf War, table 3.12, Joint Forces Command East","https://csis-website-prod.s3.amazonaws.com/s3fs-public/160628_GW-3_Forces_Engaged_10-1-94.pdf#page=73"],["UAE Ministry of Foreign Affairs · Overseas peacekeeping operations","https://www.mofa.gov.ae/en/mediahub/news/2020/9/21/21-09-2020-uae-peace"]],[
      G("Task Force Omar",[
        "motor|bn|UAE|UAE motorized infantry battalion"
      ])
    ],"February 1991");

  R("gulf-war",1993,"UDF","Land forces · Home establishment","mech","army","United Arab Emirates",
    "The country study identifies six brigade-level formations, including the Royal Guard. Dubai supplied one of the two infantry brigades through Central Military Command.",
    [["Federal Research Division · Persian Gulf States, UAE armed forces","https://countrystudies.us/persian-gulf-states/101.htm"]],[
      G("Maneuver brigades",[
        "mech|list|ME|Mechanized infantry brigade",
        "armor|list|AR|Armored brigade",
        "inf|list|IN|Infantry brigade",
        "inf|list|C|Infantry brigade · Central Military Command"
      ]),
      G("Artillery and guard",[
        "art|list|FA|Artillery brigade",
        "guards|list|RG|Royal Guard · Brigade strength"
      ]),
      G("Illustrative companies within the brigades",[
        "armor|co|T|Tank company · AMX-30|Representative of federal armour. Dubai also operated OF-40 tanks.",
        "mech|co|M|Mechanized infantry company",
        "inf|co|I|Rifle company",
        "art|co|FA|Field artillery battery",
        "guards|co|RG|Royal Guard company"
      ])
    ]);

  R("gulf-war",1993,"AD","Air Defense Brigade","aa","brigade","UAE Air Force",
    "The brigade operated Rapier, Crotale and RBS 70 missiles. The country study gives thirteen batteries without identifying individual designations or system assignments. Five Improved Hawk batteries then forming are excluded.",
    [["Federal Research Division · Persian Gulf States, UAE armed forces","https://countrystudies.us/persian-gulf-states/101.htm"]],[
      G("Missile batteries · Counted positions",[
        "aa|co|1|Air defense battery · 1 of 13",
        "aa|co|2|Air defense battery · 2 of 13",
        "aa|co|3|Air defense battery · 3 of 13",
        "aa|co|4|Air defense battery · 4 of 13",
        "aa|co|5|Air defense battery · 5 of 13",
        "aa|co|6|Air defense battery · 6 of 13",
        "aa|co|7|Air defense battery · 7 of 13",
        "aa|co|8|Air defense battery · 8 of 13",
        "aa|co|9|Air defense battery · 9 of 13",
        "aa|co|10|Air defense battery · 10 of 13",
        "aa|co|11|Air defense battery · 11 of 13",
        "aa|co|12|Air defense battery · 12 of 13",
        "aa|co|13|Air defense battery · 13 of 13"
      ])
    ]);

  R("gulf-war",1993,"UN","Somalia · UN contingent","inf","bn","Somalia",
    "The UAE Ministry of Foreign Affairs identifies an army battalion serving with the United Nations in 1993. It does not specify a battalion number.",
    [["UAE Ministry of Foreign Affairs · Overseas peacekeeping operations","https://www.mofa.gov.ae/en/mediahub/news/2020/9/21/21-09-2020-uae-peace"]],[
      G("United Nations mission",[
        "inf|bn|UAE|Emirati army battalion"
      ])
    ]);

  R("gulf-war",1999,"KFOR","Kosovo Force and refugee relief","inf","list","Kosovo and Kukës, Albania",
    "The UAE joined the NATO-led Kosovo Force and established a separate refugee camp across the border in Albania. Emirati personnel later guarded the bridge at Mitrovica.",
    [["UAE Ministry of Foreign Affairs · Overseas peacekeeping operations","https://www.mofa.gov.ae/en/mediahub/news/2020/9/21/21-09-2020-uae-peace"],["The National · Emirati forces in Kosovo","https://www.thenationalnews.com/uae/special-report-the-day-emirati-troops-came-to-help-war-torn-kosovo-1.891416"]],[
      G("Kosovo peacekeeping mission",[
        "inf|list|KFR|UAE KFOR contingent"
      ]),
      G("Humanitarian support in Albania",[
        "train|list|KUK|Kukës refugee camp support"
      ])
    ],"1999–2000");
})();
