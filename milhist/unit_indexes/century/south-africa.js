"use strict";
(()=>{
  const {R,G}=window.Century;

  R("boer-war",1900,"NV","Natal Volunteers · Ladysmith","cav","list","Natal Colony · South African War",
    "Natal was still a British colony. These mounted units served around Ladysmith during the siege and relief operations. Detachments also served elsewhere in Natal.",
    [["South African Military History Society · Natal Carbineers","https://www.samilitaryhistory.org/vol133mc.html"],["Anglo Boer War · Natal Volunteers","https://www.angloboerwar.com/unit-information/south-african-units/natal-volunteers"]],[
      G("Mounted volunteers",[
        "cav|bn|NC|Natal Carbineers",
        "cav|bn|NMR|Natal Mounted Rifles",
        "cav|bn|BMR|Border Mounted Rifles"
      ])
    ],"","british");

  R("boer-war",1900,"ZAR","South African Republic · Biggarsberg line","cav","list","Natal · Glencoe and the Biggarsberg",
    "After the relief of Ladysmith, the Transvaal commandos occupied a new line across northern Natal. Each district raised its own mounted burghers. The number of men in each commando varied.",
    [["SA Military History Society · After the siege of Ladysmith","https://samilitaryhistory.org/vol113kg.html"]],[
      G("Eastern sector · General Lucas Meyer",[
        "cav|list|VRY|Vryheid Commando",
        "cav|list|UTR|Utrecht Commando",
        "cav|list|SWA|Swaziland Commando",
        "cav|list|PIE|Piet Retief Commando",
        "cav|list|JOH|Johannesburg Commando",
        "cav|list|KRU|Krugersdorp Commando",
        "cav|list|MID|Middelburg Commando"
      ]),
      G("Glencoe · General D. J. E. Erasmus",[
        "cav|list|PRE|Pretoria Commando",
        "cav|list|BET|Bethal Commando"
      ]),
      G("Western sector · General Schalk Burger",[
        "cav|list|CAR|Carolina Commando",
        "cav|list|LYD|Lydenburg Commando",
        "cav|list|HEI|Heidelberg Commando",
        "cav|list|STA|Standerton Commando",
        "cav|list|SOU|Soutpansberg Commando"
      ]),
      G("Reserve",[
        "cav|list|WAK|Wakkerstroom Commando",
        "cav|list|ERM|Ermelo Commando"
      ])
    ],"March 1900","transvaal");

  R("boer-war",1900,"OFS","Orange Free State · Brandwater Basin","cav","list","Eastern Free State · Surrender Hill and Golden Gate",
    "The British encircled several Free State commandos in the basin. Ficksburg and Ladybrand surrendered on 30 July. Men from Harrismith escaped at Golden Gate. The groups distinguish the units by location and affiliation.",
    [["SA Military History Society · Brandwater Basin and Golden Gate","https://samilitaryhistory.org/vol113hk.html"],["Anglo Boer War · Winburg Commando","https://www.angloboerwar.com/unit-information/boer-units/ofs-commandos/winburg-commando"],["Anglo Boer War · Harrismith Commando","https://angloboerwar.com/unit-information/boer-units/ofs-commandos/harrismith-commando"]],[
      G("Surrender Hill",[
        "cav|list|FIC|Ficksburg Commando",
        "cav|list|LAD|Ladybrand Commando"
      ]),
      G("Crowther’s division",[
        "cav|list|WIN|Winburg Commando"
      ]),
      G("Golden Gate",[
        "cav|list|HAR|Harrismith Commando"
      ])
    ],"July 1900","orange");

  R("boer-war",1900,"BV","Transvaal detachments · Witpoort","cav","list","East of Pretoria · Transvaal",
    "General Ben Viljoen drew men from the following commandos and the Johannesburg police. Each entry identifies a contributing unit, whose full strength could be considerably larger than its detachment.",
    [["SA Military History Society · Witpoort","https://www.samilitaryhistory.org/vol113dp.html"]],[
      G("District commandos",[
        "cav|list|BOK|Boksburg Commando",
        "cav|list|GER|Germiston Commando",
        "cav|list|JOH|Johannesburg Commando",
        "cav|list|FOR|Fordsburg Commando",
        "cav|list|JEP|Jeppestown Commando",
        "cav|list|KRU|Krugersdorp Commando",
        "cav|list|MID|Middelburg Commando"
      ]),
      G("Police contingent",[
        "cav|list|JP|Johannesburg Police"
      ])
    ],"16 July 1900","transvaal");

  R("boer-war",1900,"CB","Bethune’s force · Pomeroy","cav","list","Natal · British operations north of Ladysmith",
    "Lieutenant-Colonel F. C. Bethune commanded a small mixed force in the Pomeroy area. Its units included locally raised mounted and infantry volunteers and Natal’s field gunners.",
    [["SA Military History Society · After the siege of Ladysmith","https://samilitaryhistory.org/vol113kg.html"]],[
      G("Mounted troops",[
        "cav|co|5|5 Squadron · Bethune’s Mounted Infantry",
        "cav|co|UMR|Umvoti Mounted Rifles · One squadron"
      ]),
      G("Infantry and artillery",[
        "inf|bn|ILI|Imperial Light Infantry|Six companies present||6",
        "art|list|NFA|Left section · Natal Field Artillery|Two 7-pounders",
        "art|list|RN|Naval gun detachment|Two 12-pounders"
      ])
    ],"March 1900","british");

  R("boer-war",1901,"ZAR","Transvaal commandos · Bakenlaagte","cav","list","Bethal district · Eastern Transvaal",
    "General Louis Botha concentrated about 500 men to reinforce three local commandos. They converged on Lieutenant-Colonel George Benson’s column in October.",
    [["SA Military History Society · Botha’s commandos at Bakenlaagte","https://samilitaryhistory.org/jnl2/vol184rs.html"]],[
      G("Bethal district",[
        "cav|list|BE|Bethal Commando|Hans Grobler",
        "cav|list|MI|Middelburg Commando|Piet Trichardt",
        "cav|list|HE|Heidelberg Commando|Piet Viljoen"
      ]),
      G("Botha’s reinforcements",[
        "cav|list|CA|Carolina Commando · Elements",
        "cav|list|ST|Standerton Commando · Elements",
        "cav|list|SP|Swaziland Police · Detachment"
      ])
    ],"October 1901","transvaal");

  R("union",1913,"PF","South African Mounted Riflemen","cav","list","Union Defence Force · Permanent Force",
    "The Union drew on existing mounted units and police forces for its five regular regiments. The Cape Mounted Riflemen became the 1st Regiment and the Cape Mounted Police supplied the 5th.",
    [["Cape Mounted Riflemen · Unit history","https://en.wikipedia.org/wiki/Cape_Mounted_Riflemen"],["Cape Mounted Police · Incorporation in 1913","https://en.wikipedia.org/wiki/Cape_Mounted_Police"],["Statesman’s Year-Book · South African Defence Force, 1913","https://en.wikisource.org/wiki/Page%3AStatesman%27s_Year-Book_1913.djvu/326"]],[
      G("Permanent mounted regiments",[
        "cav|bn|1|1st South African Mounted Riflemen",
        "cav|bn|2|2nd South African Mounted Riflemen",
        "cav|bn|3|3rd South African Mounted Riflemen",
        "cav|bn|4|4th South African Mounted Riflemen",
        "cav|bn|5|5th South African Mounted Riflemen"
      ])
    ]);

  R("union",1913,"ACF","Active Citizen Force · Artillery","art","list","Union Defence Force",
    "The Union incorporated four existing volunteer artillery units into the Active Citizen Force in July. Three provided mobile guns and one served the coastal defences.",
    [["The Gunner · South African artillery history","https://www.gunners.org.za/wp-content/uploads/2017/03/The-Gunner-book1-1.pdf#page=6"]],[
      G("Field and horse artillery",[
        "art|bn|CFA|Cape Field Artillery",
        "art|bn|NFA|Natal Field Artillery",
        "horseArt|bn|THA|Transvaal Horse Artillery"
      ]),
      G("Coast defence",[
        "heavy|list|CGA|Cape Garrison Artillery"
      ])
    ],"1 July 1913");

  R("world-war-i",1915,"SW","South West Africa campaign","cav","list","German South West Africa",
    "The Delville Wood Museum identifies the following mounted, dismounted and artillery units from their helmet flashes. This is a selection of participating units.",
    [["Delville Wood Museum · South Africa in the First World War","https://www.delvillewood.com/premiereguerre2.htm"],["South African Military History Society · Natal Carbineers","https://www.samilitaryhistory.org/vol133mc.html"]],[
      G("Mounted units",[
        "cav|bn|HH|Hartigan’s Horse",
        "cav|bn|ER|Eastern Rifles",
        "cav|bn|8|8th Mounted Rifles"
      ]),
      G("Infantry",[
        "inf|bn|8|8th Dismounted Rifles",
        "inf|bn|WR|Witwatersrand Rifles",
        "inf|bn|CP|Cape Peninsula Rifles",
        "inf|bn|NT|Northern Transvaal Rifles",
        "inf|bn|PR|Pretoria Regiment"
      ]),
      G("South African Mounted Riflemen",[
        "art|co|2|2nd Battery",
        "art|co|4|4th Battery"
      ])
    ]);

  R("world-war-i",1916,"1","1st South African Infantry Brigade","inf","brigade","9th (Scottish) Division · Somme",
    "Each South African infantry regiment deployed as a battalion. The brigade arrived in France after service in Egypt and fought at Delville Wood in July.",
    [["Delville Wood Museum · South Africa in the First World War","https://www.delvillewood.com/premiereguerre2.htm"],["South African Military History Society · Infantry brigade","https://www.samilitaryhistory.org/vol072iu.html"]],[
      G("South African Infantry",[
        "inf|bn|1|1st South African Infantry · Cape Province",
        "inf|bn|2|2nd South African Infantry · Natal and Orange Free State",
        "inf|bn|3|3rd South African Infantry · Transvaal and Rhodesia",
        "inf|bn|4|4th South African Infantry · South African Scottish"
      ])
    ],"July 1916");

  R("world-war-i",1916,"2","2nd South African Infantry Brigade · Salaita Hill","inf","brigade","British East Africa · 2nd Division",
    "Each South African infantry regiment in the brigade fielded a single battalion. The 7th Regiment’s D Company took part in the fighting on the hill.",
    [["SA Military History Society · Salaita Hill","https://samilitaryhistory.org/vol166sk.html"]],[
      G("South African infantry",[
        "inf|bn|5|5th South African Infantry Regiment",
        "inf|bn|6|6th South African Infantry Regiment",
        "inf|bn|7|7th South African Infantry Regiment"
      ])
    ],"12 February 1916");

  R("world-war-i",1916,"1","1st Battalion · Cape Corps","inf","bn","East Africa · Taveta railway",
    "The battalion arrived at Mombasa in February. Its railway guard included C Company, half of B Company and two platoons of D Company. The battalion later fought at Square Hill in Palestine with the 160th Brigade of the 53rd (Welsh) Division.",
    [["South African History Online · Cape Corps in the First World War","https://sahistory.org.za/article/cape-coloured-corps-and-first-world-war"]],[
      G("Railway guard",[
        "inf|co|C|C Company",
        "inf|list|B|B Company|Half company",
        "inf|list|D|D Company|Two platoons"
      ])
    ]);

  R("interwar",1922,"UDF","Union Defence Force · Rand Revolt","inf","list","Witwatersrand",
    "The government sent regular mounted troops and mobilised artillery against the strikers. This selection shows two participating units.",
    [["Cape Mounted Riflemen · Unit history","https://en.wikipedia.org/wiki/Cape_Mounted_Riflemen"],["South African Gunners · Rand Revolt, 1922","https://www.gunners.org.za/wp-content/uploads/2022/03/1922-Rand-Revolt-Presentation.pdf#page=22"],["South African History Online · Rand Rebellion","https://sahistory.org.za/article/rand-rebellion-1922"]],[
      G("Mounted troops and artillery",[
        "cav|bn|1|1st South African Mounted Riflemen",
        "horseArt|bn|THA|Transvaal Horse Artillery"
      ])
    ],"March 1922");

  R("interwar",1934,"ACF","Active Citizen Force","inf","army","Union of South Africa",
    "The field organisation comprised six brigades with 24 infantry battalions. Several carried the titles of earlier mounted regiments.",
    [["East African and Abyssinian Campaigns · Appendix II","https://www.ibiblio.org/hyperwar/UN/SouthAfrica/EAfrica/EAfrica-A2.html"]],[
      G("1st Infantry Brigade",[
        "inf|bn|1NC|1st Natal Carbineers",
        "inf|bn|2NC|2nd Natal Carbineers",
        "inf|bn|NMR|Natal Mounted Rifles",
        "inf|bn|UMR|Umvoti Mounted Rifles",
        "inf|bn|DLI|Durban Light Infantry"
      ],"inf","brigade","1"),
      G("2nd Infantry Brigade",[
        "inf|bn|PAG|Prince Alfred’s Guard",
        "inf|bn|FC|First City",
        "inf|bn|KR|Kaffrarian Rifles",
        "inf|bn|DM|Die Middellandse Regiment"
      ],"inf","brigade","2"),
      G("3rd Infantry Brigade",[
        "inf|bn|DE|Duke of Edinburgh’s Own Rifles",
        "inf|bn|CTH|Cape Town Highlanders",
        "inf|bn|WP|Regiment Westelike Provinsie",
        "inf|bn|SW|Regiment Suid-Westelike Distrikte"
      ],"inf","brigade","3"),
      G("4th Infantry Brigade",[
        "inf|bn|KR|Kimberley Regiment",
        "inf|bn|DW|Regiment de Wet",
        "inf|bn|PS|Regiment President Steyn",
        "inf|bn|LW|Regiment Louw Wepener"
      ],"inf","brigade","4"),
      G("5th Infantry Brigade",[
        "inf|bn|ILH|Imperial Light Horse",
        "inf|bn|TS|Transvaal Scottish",
        "inf|bn|WR|Witwatersrand Rifles",
        "inf|bn|RLI|Rand Light Infantry"
      ],"inf","brigade","5"),
      G("6th Infantry Brigade",[
        "inf|bn|PR|Pretoria Regiment",
        "inf|bn|RB|Regiment Botha",
        "inf|bn|DLR|Regiment de la Rey"
      ],"inf","brigade","6")
    ]);

  R("world-war-ii",1941,"1","1st South African Division · East Africa Force","inf","division","Kenya · East African campaign",
    "The division included two South African brigade groups and the 25th East African Infantry Brigade Group. The South African 1st Brigade Group served separately with 12th African Division.",
    [["East African and Abyssinian Campaigns · Appendix VIII","https://www.ibiblio.org/hyperwar/UN/SouthAfrica/EAfrica/EAfrica-A8.html"]],[
      G("2nd SA Infantry Brigade Group",[
        "inf|bn|NMR|1st Natal Mounted Rifles",
        "inf|bn|1|1st Field Force Battalion",
        "inf|bn|2|2nd Field Force Battalion",
        "signal|co|3|3 Brigade Signals Company",
        "recon|co|2|2 SA Armoured Car Company",
        "pioneer|co|12|12 Field Company · SA Engineers",
        "medical|co|12|12 Field Ambulance",
        "train|list|2|2 Mobile General Workshops"
      ],"inf","brigade","2"),
      G("5th SA Infantry Brigade Group",[
        "inf|bn|SAI|1st South African Irish",
        "inf|bn|RB|2nd Regiment Botha",
        "inf|bn|TS|3rd Transvaal Scottish",
        "signal|co|1|1 Brigade Signals Company",
        "recon|co|1|1 SA Armoured Car Company",
        "pioneer|co|5|5 Field Company · SA Engineers",
        "medical|co|11|11 Field Ambulance",
        "train|list|3|3 Mobile General Workshops"
      ],"inf","brigade","5"),
      G("25th East African Infantry Brigade Group",[
        "inf|bn|2/3|2/3 King’s African Rifles",
        "inf|bn|2/4|2/4 King’s African Rifles",
        "art|co|27|27th Indian Mountain Battery",
        "recon|list|SCC|Somaliland Camel Corps · Armoured car detachment",
        "pioneer|co|3|3 Field Company · SA Engineers",
        "medical|co|6|6th Uganda Field Ambulance",
        "signal|list|25|25th East African Brigade Signals Section",
        "train|co|25|25th East African Brigade Group Company"
      ],"inf","brigade","25"),
      G("3rd Field Brigade · Transvaal Horse Artillery",[
        "art|co|7|7th Field Battery",
        "art|co|8|8th Field Battery",
        "art|co|9|9th Field Battery"
      ],"art","brigade","3"),
      G("Divisional troops",[
        "signal|co|1|1 Divisional Signals Company",
        "at|co|3|3rd Anti-Tank Battery",
        "aa|list|6|6th Anti-Aircraft Battery|One section",
        "pioneer|co|21|21st Field Park Company",
        "mg|list|1/3|1/3 King’s African Rifles · Machine-gun platoon",
        "train|co|1|1 Divisional Supply Company",
        "train|co|1|1 Divisional Ammunition Company",
        "train|co|1|1 Divisional Petrol Company",
        "hq|list|2|2 Provost Company",
        "recon|co|1|1st SA Motor-Cycle Company",
        "recon|co|2|2nd SA Motor-Cycle Company",
        "inf|co|2|2nd Abyssinian Irregular Company",
        "inf|co|5|5th Abyssinian Irregular Company"
      ])
    ],"1 January 1941");

  R("world-war-ii",1941,"1","1st South African Infantry Brigade Group","inf","brigade","East Africa Force · 12th African Division",
    "The brigade had its own armoured cars, field artillery, engineers and support units in the East African campaign.",
    [["East African and Abyssinian Campaigns · Appendix VIII","https://www.ibiblio.org/hyperwar/UN/SouthAfrica/EAfrica/EAfrica-A8.html"]],[
      G("Infantry battalions",[
        "inf|bn|RNC|1st Royal Natal Carbineers",
        "inf|bn|DOR|Duke of Edinburgh’s Own Rifles",
        "inf|bn|TS|1st Transvaal Scottish"
      ]),
      G("4th Field Brigade",[
        "art|co|10|10th Field Battery",
        "art|co|11|11th Field Battery",
        "art|co|12|12th Field Battery"
      ],"art","brigade","4"),
      G("Brigade troops",[
        "signal|co|10|10 Brigade Signals Company",
        "recon|co|3|3 SA Armoured Car Company",
        "pioneer|co|1|1 Field Company · SA Engineers",
        "train|co|1|1 Brigade Q Services Company",
        "medical|co|10|10 Field Ambulance",
        "train|list|1|1 Mobile General Workshops"
      ])
    ],"1 January 1941");

  R("world-war-ii",1942,"1","1st South African Infantry Division","inf","division","Gazala · Libya",
    "The 3rd Brigade had transferred to the 1st Division before Gazala. The supporting artillery includes two British medium regiments.",
    [["Nafziger Collection · 1st and 2nd South African Divisions, June 1942","https://www.generalstaff.org/NAF/Pt_I_1941-1942/942bfaa.pdf#page=1"],["British Military History · 1st South African Division","https://www.britishmilitaryhistory.co.uk/wp-content/uploads/sites/124/2024/12/1-South-African-Division-1941-42-V2_1.pdf#page=6"]],[
      G("1st Infantry Brigade",[
        "inf|bn|RNC|1st Royal Natal Carbineers",
        "inf|bn|DE|1st Duke of Edinburgh’s Own Rifles",
        "inf|bn|1/3|1/3rd Transvaal Scottish"
      ],"inf","brigade","1"),
      G("2nd Infantry Brigade",[
        "inf|bn|NMR|1st Natal Mounted Rifles",
        "inf|bn|CTH|Cape Town Highlanders",
        "inf|bn|1/2|1/2nd Field Force Battalion"
      ],"inf","brigade","2"),
      G("3rd Infantry Brigade",[
        "inf|bn|ILH|1st Imperial Light Horse",
        "inf|bn|DLI|1st Royal Durban Light Infantry",
        "inf|bn|RLI|1st Rand Light Infantry"
      ],"inf","brigade","3"),
      G("Divisional troops",[
        "inf|bn|2B|2nd Regiment Botha",
        "mg|bn|PS|Regiment President Steyn"
      ]),
      G("Artillery",[
        "art|bn|1|1st Field Regiment",
        "art|bn|4|4th Field Regiment",
        "art|bn|5|5th Field Regiment",
        "art|bn|7|7th Field Regiment",
        "aa|bn|1|1st Light Anti-Aircraft Regiment",
        "at|bn|1|1st Anti-Tank Regiment",
        "at|bn|2|2nd Anti-Tank Regiment",
        "heavy|bn|67|67th Medium Regiment · Royal Artillery",
        "heavy|bn|68|68th Medium Regiment · Royal Artillery"
      ]),
      G("Engineers and signals",[
        "pioneer|co|1|1st Field Company",
        "pioneer|co|2|2nd Field Company",
        "pioneer|co|3|3rd Field Company",
        "signal|co|1|1st Divisional Signals Company",
        "signal|co|5|5th Brigade Signals Company",
        "signal|co|10|10th Brigade Signals Company",
        "signal|co|3|3rd Brigade Signals Company",
        "signal|co|1|1st Divisional Artillery Signals Company"
      ]),
      G("Supply and medical services",[
        "train|co|1|1st Brigade Company · Q Services",
        "train|co|2|2nd Brigade Company · Q Services",
        "train|co|3|3rd Brigade Company · Q Services",
        "train|co|1|1st Divisional Troops Company",
        "medical|co|12|12th Field Ambulance",
        "medical|co|15|15th Field Ambulance",
        "medical|co|18|18th Field Ambulance"
      ])
    ],"2 June 1942");

  R("world-war-ii",1942,"2","2nd South African Infantry Division","inf","division","Tobruk · Libya",
    "The 4th and 6th Brigades held Tobruk with the composite Blake Group. The garrison surrendered on 21 June. B Company of Die Middellandse Regiment was away from Tobruk.",
    [["Nafziger Collection · 1st and 2nd South African Divisions, June 1942","https://www.generalstaff.org/NAF/Pt_I_1941-1942/942bfaa.pdf#page=1"],["Ditsong Museums · Surrender of Tobruk","https://ditsong.org.za/en/the-surrender-of-the-tobruk-garisson-june-1942/"]],[
      G("4th Infantry Brigade",[
        "inf|bn|DLI|2nd Royal Durban Light Infantry",
        "inf|bn|UMR|Umvoti Mounted Rifles",
        "inf|bn|KR|Kaffrarian Rifles",
        "inf|bn|BG|Blake Group"
      ],"inf","brigade","4"),
      G("6th Infantry Brigade",[
        "inf|bn|1P|1st South African Police Battalion",
        "inf|bn|2P|2nd South African Police Battalion",
        "inf|bn|2TS|2nd Transvaal Scottish"
      ],"inf","brigade","6"),
      G("Divisional troops",[
        "mg|bn|DM|Die Middellandse Regiment|Less B Company",
        "recon|bn|7|7th Reconnaissance Battalion"
      ]),
      G("Artillery",[
        "art|bn|2|2nd Field Regiment",
        "art|bn|3|3rd Field Regiment",
        "art|bn|6|6th Field Regiment",
        "aa|bn|2|2nd Light Anti-Aircraft Regiment"
      ]),
      G("Engineers and signals",[
        "pioneer|co|4|4th Field Company",
        "pioneer|co|10|10th Field Company",
        "signal|co|2|2nd Divisional Signals Company",
        "signal|co|4|4th Brigade Signals Company",
        "signal|co|6|6th Brigade Signals Company",
        "signal|co|2|2nd Divisional Artillery Signals Company"
      ]),
      G("Supply and medical services",[
        "train|co|4|4th Brigade Company · Q Services",
        "train|co|6|6th Brigade Company · Q Services",
        "train|co|2|2nd Divisional Troops Company",
        "medical|co|14|14th Field Ambulance",
        "medical|co|17|17th Field Ambulance"
      ])
    ],"20 June 1942");

  R("world-war-ii",1944,"6","6th South African Armoured Division","armor","division","Italy",
    "Combined regimental names reflect wartime amalgamations. The 24th Guards Brigade reinforced the division from May 1944 until February 1945.",
    [["British Military History · 6th South African Armoured Division, 1944–45","https://www.britishmilitaryhistory.co.uk/wp-content/uploads/sites/124/2019/12/6-South-African-Armoured-Division-1944-45.pdf#page=1"],["British and Commonwealth Orders of Battle · Italian campaign","https://homepages.force9.net/rothwell/6SAdiv.htm"]],[
      G("11th Armoured Brigade",[
        "armor|bn|PR|1st Pretoria Regiment",
        "armor|bn|PAG|Prince Alfred’s Guard",
        "armor|bn|SSB|Special Service Battalion",
        "motor|bn|ILH|Imperial Light Horse / Kimberley Regiment",
        "inf|bn|4/13|4th Battalion · 13th Frontier Force Rifles"
      ],"armor","brigade","11"),
      G("12th Infantry Brigade",[
        "inf|bn|FC|First City / Cape Town Highlanders",
        "inf|bn|RNC|Royal Natal Carbineers",
        "inf|bn|WR|Witwatersrand / De la Rey Regiment"
      ],"inf","brigade","12"),
      G("24th Guards Brigade · attached",[
        "guards|bn|1SG|1st Scots Guards",
        "guards|bn|3CG|3rd Coldstream Guards",
        "guards|bn|5GG|5th Grenadier Guards"
      ],"guards","brigade","24"),
      G("Divisional troops",[
        "recon|bn|NMR|Natal Mounted Rifles",
        "mg|bn|DLI|Royal Durban Light Infantry",
        "art|bn|1/6|1st/6th Field Regiment",
        "art|bn|4/22|4th/22nd Field Regiment",
        "heavy|bn|7/23|7th/23rd Medium Regiment",
        "at|bn|1/11|1st/11th Anti-Tank Regiment",
        "aa|bn|1/12|1st/12th Light Anti-Aircraft Regiment"
      ])
    ],"Late 1944");

  R("cold-war",1953,"1","1 SA Infantry Training Battalion","inf","bn","Oudtshoorn · Union Defence Force",
    "The battalion trained soldiers from several arms together. The infantry, artillery and armour trained with engineers, signallers and service troops. It became an infantry training unit in 1961.",
    [["DefenceWeb · A Guide to the SANDF, Army unit histories","https://defenceweb.co.za/wp-content/uploads/Repository/A-Guide-to-the-SANDF/A-guide-to-the-SANDF-chapter-9-Army-App-C-Unit-Histories.pdf#page=1"]],[
      G("Training companies, battery and squadron",[
        "inf|co|A|A Company · 1 SA Infantry",
        "art|co|12|12 Field Battery · 4 Field Regiment",
        "armor|co|C|C Squadron · 1 Special Service Battalion"
      ]),
      G("Headquarters and services",[
        "hq|list|HQ|Battalion headquarters",
        "pioneer|list|C|C Troop · 16 Field Squadron",
        "signal|list|A|A Troop · 10 Armoured Brigade Signal Squadron",
        "train|list|60|60 Field Workshop",
        "train|co|ST|Supply and Transport Company"
      ])
    ]);

  R("cold-war",1977,"7","7 SA Infantry Division","motor","division","South African Defence Force · Provisional establishment",
    "The 1977 plan assigns these units to the division. Actual brigade assignments changed over time. By 1985 the division included 71 Motorised Brigade and 82 Mechanised Brigade.",
    [["DefenceWeb · 7 SA Division","https://defenceweb.co.za/resources/fact-files/fact-file-7-sa-division/"]],[
      G("71 Motorised Brigade",[
        "motor|bn|711|711 Motorised Battalion",
        "motor|bn|712|712 Motorised Battalion",
        "motor|bn|713|713 Motorised Battalion",
        "art|bn|71|71 Field Regiment",
        "pioneer|co|71|71 Field Squadron",
        "signal|list|71|71 Signals Unit",
        "train|list|71|71 Maintenance Unit",
        "train|list|71|71 Field Workshop",
        "medical|co|71|71 Field Ambulance"
      ],"motor","brigade","71"),
      G("72 Motorised Brigade",[
        "motor|bn|721|721 Motorised Battalion",
        "motor|bn|722|722 Motorised Battalion",
        "motor|bn|723|723 Motorised Battalion",
        "art|bn|72|72 Field Regiment",
        "pioneer|co|72|72 Field Squadron",
        "signal|list|72|72 Signals Unit",
        "train|list|72|72 Maintenance Unit",
        "train|list|72|72 Field Workshop",
        "medical|co|72|72 Field Ambulance"
      ],"motor","brigade","72"),
      G("73 Motorised Brigade",[
        "motor|bn|731|731 Motorised Battalion",
        "motor|bn|732|732 Motorised Battalion",
        "motor|bn|733|733 Motorised Battalion",
        "art|bn|73|73 Field Regiment",
        "pioneer|co|73|73 Field Squadron",
        "signal|list|73|73 Signals Unit",
        "train|list|73|73 Maintenance Unit",
        "train|list|73|73 Field Workshop",
        "medical|co|73|73 Field Ambulance"
      ],"motor","brigade","73"),
      G("7 Combat Reconnaissance Brigade",[
        "recon|bn|71|71 Armoured Car Regiment",
        "recon|bn|72|72 Armoured Car Regiment",
        "recon|bn|73|73 Armoured Car Regiment"
      ],"recon","brigade","7"),
      G("Divisional artillery and air defence",[
        "art|list|17|17 Locating Regiment",
        "aa|bn|17|17 Anti-Aircraft Regiment · 35 mm",
        "aa|bn|27|27 Anti-Aircraft Regiment · 20 mm",
        "heavy|bn|17|17 Medium Regiment"
      ]),
      G("Divisional troops",[
        "pioneer|co|17|17 Field Squadron",
        "pioneer|bn|17|17 Engineer Support Regiment",
        "mech|co|17|17 Armoured Personnel Carrier Squadron",
        "signal|list|17|17 Signals Group",
        "train|list|17|17 Maintenance Unit",
        "train|list|17|17 Field Workshop",
        "medical|list|17|17 Mobile Hospital",
        "medical|co|17|17 Field Ambulance Unit",
        "hq|list|17|17 Provost Company"
      ])
    ]);

  R("cold-war",1977,"8","8 SA Armoured Division","armor","division","South African Defence Force · Provisional establishment",
    "The 1977 plan assigns these units to the division. Actual brigade assignments changed over time. By 1985 the division included 81 Armoured Brigade and the 72 and 84 Motorised Brigades.",
    [["DefenceWeb · 8 SA Division","https://defenceweb.co.za/resources/fact-files/fact-file-8-sa-division/"]],[
      G("81 Armoured Brigade",[
        "armor|bn|811|811 Tank Regiment",
        "armor|bn|812|812 Tank Regiment",
        "mech|bn|813|813 Mechanised Battalion",
        "art|bn|81|81 Medium Regiment · Self-propelled",
        "pioneer|co|81|81 Field Squadron",
        "signal|list|81|81 Signals Unit",
        "train|list|81|81 Maintenance Unit",
        "train|list|81|81 Field Workshop",
        "medical|co|81|81 Field Ambulance"
      ],"armor","brigade","81"),
      G("82 Mechanised Brigade",[
        "mech|bn|821|821 Mechanised Battalion",
        "mech|bn|822|822 Mechanised Battalion",
        "armor|bn|823|823 Tank Regiment",
        "art|bn|82|82 Field Regiment",
        "pioneer|co|82|82 Field Squadron",
        "signal|list|82|82 Signals Unit",
        "train|list|82|82 Maintenance Unit",
        "train|list|82|82 Field Workshop",
        "medical|co|82|82 Field Ambulance"
      ],"mech","brigade","82"),
      G("83 Mechanised Brigade",[
        "mech|bn|831|831 Mechanised Battalion",
        "mech|bn|832|832 Mechanised Battalion",
        "armor|bn|833|833 Tank Regiment",
        "art|bn|83|83 Field Regiment",
        "pioneer|co|83|83 Field Squadron",
        "signal|list|83|83 Signals Unit",
        "train|list|83|83 Maintenance Unit",
        "train|list|83|83 Field Workshop",
        "medical|co|83|83 Field Ambulance"
      ],"mech","brigade","83"),
      G("84 Motorised Brigade",[
        "motor|bn|841|841 Motorised Battalion",
        "motor|bn|842|842 Motorised Battalion",
        "motor|bn|843|843 Motorised Battalion",
        "art|bn|84|84 Field Regiment",
        "pioneer|co|84|84 Field Squadron",
        "signal|list|84|84 Signals Unit",
        "train|list|84|84 Maintenance Unit",
        "train|list|84|84 Field Workshop",
        "medical|co|84|84 Field Ambulance"
      ],"motor","brigade","84"),
      G("8 Combat Reconnaissance Brigade",[
        "recon|bn|81|81 Armoured Car Regiment",
        "recon|bn|82|82 Armoured Car Regiment",
        "recon|bn|83|83 Armoured Car Regiment"
      ],"recon","brigade","8"),
      G("Divisional artillery and air defence",[
        "art|list|18|18 Locating Regiment",
        "aa|bn|18|18 Anti-Aircraft Regiment · 35 mm",
        "aa|bn|28|28 Anti-Aircraft Regiment · 20 mm",
        "heavy|bn|18|18 Medium Regiment"
      ]),
      G("Divisional troops",[
        "pioneer|co|18|18 Field Squadron",
        "pioneer|bn|18|18 Engineer Support Regiment",
        "armor|bn|18|18 Tank Regiment",
        "train|co|18|18 Forward Delivery Squadron",
        "signal|list|18|18 Signals Group",
        "train|list|18|18 Maintenance Unit",
        "train|list|18|18 Field Workshop",
        "medical|list|18|18 Mobile Hospital",
        "medical|co|18|18 Field Ambulance Unit",
        "hq|list|18|18 Provost Company"
      ])
    ]);

  R("cold-war",1987,"20","20 Brigade · Operation Moduler","mech","brigade","Lomba River · Angola",
    "South African and South West Africa Territorial Force detachments formed three battle groups. The companies serving with each group came from parent battalions spread across the brigade.",
    [["Operation Moduler · Battle groups in September 1987","https://en.wikipedia.org/wiki/Operation_Moduler"],["South African Defence Force · Operations analysis","https://www.sa-soldier.com/data/09-SADF-links/UsedPDFs/SADF_OPs_analysis.pdf#page=32"]],[
      G("Battle Group Alpha",[
        "mech|co|61|Mechanised company · 61 Mech",
        "motor|co|32|Motorised company · 32 Battalion",
        "recon|co|90|Ratel-90 squadron"
      ],"mech","bn","A"),
      G("Battle Group Bravo",[
        "motor|co|32|Motorised company · 32 Battalion",
        "motor|co|101|Motorised company · 101 Battalion",
        "motor|co|101|Second motorised company · 101 Battalion",
        "recon|co|90|Ratel-90 squadron"
      ],"motor","bn","B"),
      G("Battle Group Charlie",[
        "mech|co|61|Mechanised company · 61 Mech",
        "at|list|AT|Anti-tank platoon",
        "mortar|list|81|81 mm mortar platoon"
      ],"mech","bn","C"),
      G("20 Artillery Regiment",[
        "heavy|co|Q|Q Battery · 155 mm G5",
        "art|co|P|P Battery · Multiple rocket launchers",
        "mortar|co|S|S Battery · 120 mm mortars"
      ],"art","reg","20")
    ],"5 September 1987");

  R("sandf",1997,"7","7 SA Division · Consolidation","inf","division","South African National Defence Force",
    "The Army combined three divisional commands into one. It disbanded 7 SA Division on 1 April 1999 and gave the separate branch formations responsibility for its units.",
    [["DefenceWeb · 7 SA Division","https://defenceweb.co.za/resources/fact-files/fact-file-7-sa-division/"],["DefenceWeb · 8 SA Division","https://defenceweb.co.za/resources/fact-files/fact-file-8-sa-division/"]],[
      G("Brigades and their former divisions",[
        "inf|brigade|73|73 Brigade|Units from 7 SA Division",
        "inf|brigade|74|74 Brigade|Units from 8 SA Division",
        "inf|brigade|75|75 Brigade|Units from 9 SA Division"
      ])
    ],"1 April 1997");

  R("sandf",1998,"1","1 Special Service Battalion · Operation Boleas","recon","bn","Maseru · Lesotho",
    "B Squadron crossed the Caledon River first. A Squadron reinforced the South African contingent the following night. The operation marked the first deployment of Rooikat armoured cars outside South Africa.",
    [["South African Armour · 1 Special Service Battalion","https://www.saarmour.co.za/units.cfm?itemx=3&pagez=349&toplev=1&ux=3"],["Institute for Security Studies · Operation Boleas","https://issafrica.s3.amazonaws.com/site/uploads/Mono44Full.pdf#page=96"]],[
      G("Armoured car squadrons",[
        "recon|co|B|B Squadron · Ratel-90",
        "recon|co|A|A Squadron · Rooikat"
      ])
    ],"22–23 September 1998");

  R("sandf",1998,"44","Parachute and infantry elements · Operation Boleas","airborne","list","Lesotho · Southern African Development Community intervention",
    "The parachute brigade committed two companies and its pathfinders. The infantry battalion also contributed troops. Company numbers below distinguish the two contingents because the source does not name their parent battalions.",
    [["DefenceWeb · 44 Parachute Regiment","https://defenceweb.co.za/resources/fact-files/fact-file-44-parachute-regiment/"],["DefenceWeb · A Guide to the SANDF, Army unit histories","https://defenceweb.co.za/wp-content/uploads/Repository/A-Guide-to-the-SANDF/A-guide-to-the-SANDF-chapter-9-Army-App-C-Unit-Histories.pdf#page=1"]],[
      G("44 Parachute Brigade",[
        "airborne|co|1|Parachute company 1",
        "airborne|co|2|Parachute company 2",
        "recon|list|44|44 Pathfinder Platoon"
      ],"airborne","brigade","44"),
      G("Infantry",[
        "inf|list|7|7 SA Infantry Battalion|Elements"
      ])
    ],"September 1998");
  R("union",1912,"P","Pretoria command · imperial garrison","army","army","Union of South Africa",
    "The British garrison had an establishment of 11,485 across the Transvaal, Orange Free State and Cape. The Union’s separate defence act of 14 June provided for five permanent mounted regiments.",
    [["The Statesman’s Year-Book 1913 · Union garrison and Defence Act","https://en.wikisource.org/wiki/Page%3AStatesman%27s_Year-Book_1913.djvu/326"]],[
      G("Mounted and infantry arms",[{"kind":"cav","level":"co","short":"C","title":"Four cavalry regiments","roll":[["All ranks",2368,"soldier",32]],"note":"","companyRoll":false},
        "inf|list|6|Six infantry battalions",
        "cav|list|6|Six mounted infantry companies"],"cav"),
      G("Artillery and engineers",[{"kind":"art","level":"co","short":"A","title":"Two horse and six field batteries, two garrison companies","roll":[["Artillery personnel",1572,"soldier",12]],"note":"","companyRoll":false},
        {"kind":"pioneer","level":"co","short":"E","title":"Five engineer companies","roll":[["All ranks",599,"soldier"]],"note":"","companyRoll":false}],"pioneer")
    ],"Defence Act · 14 June 1912");
})();
