"use strict";
(()=>{
  const {R,G}=window.Century;

  R("dominion",1900,"SA","Canadian contingents in South Africa","inf","list","South African War",
    "Canada’s first contingent supplied infantry. Later contingents added mounted troops and artillery. Only the infantry battalion listed here fought at Paardeberg.",
    ["https://veterans.gc.ca/en/remembrance/military-history/south-african-war/battle-paardeberg","https://www.warmuseum.ca/cwm/exhibitions/boer/canadianarmy_e.html","https://www.warmuseum.ca/articles/for-queen-and-country-canadians-and-the-south-african-war-1899-1902","https://www.museedelaguerre.ca/cwm/exhibitions/boer/infantryregiment_e.html"],[
      G("First contingent",[
        "inf|bn|2|2nd (Special Service) Battalion, Royal Canadian Regiment of Infantry|||8"
      ]),
      G("Mounted troops",[
        "cav|bn|RCD|Royal Canadian Dragoons",
        "cav|bn|CMR|Canadian Mounted Rifles",
        "cav|bn|SH|Lord Strathcona’s Horse"
      ]),
      G("Royal Canadian Field Artillery",[
        "art|co|C|C Battery",
        "art|co|D|D Battery",
        "art|co|E|E Battery"
      ])
    ]);

  R("world-war-i",1917,"1","1st Canadian Division · Vimy Ridge","inf","division","Canadian Corps · France",
    "The roster includes battalions and brigade machine gun and trench mortar units. The mounted rifles served as infantry. Reserve and attached units appear with their brigade.",
    ["https://www.warmuseum.ca/articles/the-battle-of-vimy-ridge-april-9-to-12-1917","https://en.wikipedia.org/wiki/Battle_of_Vimy_Ridge_order_of_battle","https://rca-arc.org/part0120-the-first-world-war-1914-18/"],[
      G("1st Canadian Infantry Brigade",[
        "inf|bn|1|1st Battalion, CEF",
        "inf|bn|2|2nd Battalion, CEF",
        "inf|bn|3|3rd Battalion, CEF",
        "inf|bn|4|4th Battalion, CEF",
        "mg|co|1|1st Canadian Machine Gun Company",
        "mortar|co|1|1st Light Trench Mortar Battery"
      ],"inf","brigade","1"),
      G("2nd Canadian Infantry Brigade",[
        "inf|bn|5|5th Battalion, CEF",
        "inf|bn|7|7th Battalion, CEF",
        "inf|bn|8|8th Battalion, CEF",
        "inf|bn|10|10th Battalion, CEF",
        "mg|co|2|2nd Canadian Machine Gun Company",
        "mortar|co|2|2nd Light Trench Mortar Battery"
      ],"inf","brigade","2"),
      G("3rd Canadian Infantry Brigade",[
        "inf|bn|13|13th Battalion, CEF",
        "inf|bn|14|14th Battalion, CEF",
        "inf|bn|15|15th Battalion, CEF",
        "inf|bn|16|16th Battalion, CEF",
        "mg|co|3|3rd Canadian Machine Gun Company",
        "mortar|co|3|3rd Light Trench Mortar Battery"
      ],"inf","brigade","3"),
      G("1st Brigade · Canadian Field Artillery",[
        "art|co|1|1st Field Battery",
        "art|co|3|3rd Field Battery",
        "art|co|4|4th Field Battery",
        "art|co|2|2nd Howitzer Battery"
      ],"art","brigade","1"),
      G("2nd Brigade · Canadian Field Artillery",[
        "art|co|5|5th Field Battery",
        "art|co|6|6th Field Battery",
        "art|co|7|7th Field Battery",
        "art|co|48|48th Howitzer Battery"
      ],"art","brigade","2"),
      G("3rd Brigade · Canadian Field Artillery",[
        "art|co|10|10th Field Battery",
        "art|co|11|11th Field Battery",
        "art|co|12|12th Field Battery",
        "art|co|9|9th Howitzer Battery"
      ],"art","brigade","3"),
      G("Divisional fire support",[
        "mg|co|13|13th Canadian Machine Gun Company",
        "mortar|co|V|V Heavy Trench Mortar Battery",
        "mortar|co|X|X Trench Mortar Battery",
        "mortar|co|Y|Y Trench Mortar Battery",
        "mortar|co|Z|Z Trench Mortar Battery"
      ]),
      G("Engineers and signals",[
        "pioneer|co|1|1st Field Company",
        "pioneer|co|2|2nd Field Company",
        "pioneer|co|3|3rd Field Company",
        "pioneer|bn|107|107th Canadian Pioneer Battalion",
        "signal|co|1|1st Divisional Signal Company"
      ]),
      G("Medical and transport units",[
        "medical|co|1|1st Field Ambulance",
        "medical|co|2|2nd Field Ambulance",
        "medical|co|3|3rd Field Ambulance",
        "train|bn|1|1st Divisional Train",
        "train|bn|1|1st Divisional Ammunition Column"
      ])
    ],"9–12 April 1917");

  R("world-war-i",1917,"2","2nd Canadian Division · Vimy Ridge","inf","division","Canadian Corps · France",
    "The roster includes battalions and brigade machine gun and trench mortar units. The mounted rifles served as infantry. Reserve and attached units appear with their brigade.",
    ["https://www.warmuseum.ca/articles/the-battle-of-vimy-ridge-april-9-to-12-1917","https://en.wikipedia.org/wiki/Battle_of_Vimy_Ridge_order_of_battle","https://rca-arc.org/part0120-the-first-world-war-1914-18/"],[
      G("4th Canadian Infantry Brigade",[
        "inf|bn|18|18th Battalion, CEF",
        "inf|bn|19|19th Battalion, CEF",
        "inf|bn|20|20th Battalion, CEF",
        "inf|bn|21|21st Battalion, CEF",
        "mg|co|4|4th Canadian Machine Gun Company",
        "mortar|co|4|4th Light Trench Mortar Battery"
      ],"inf","brigade","4"),
      G("5th Canadian Infantry Brigade",[
        "inf|bn|22|22nd Battalion, CEF",
        "inf|bn|24|24th Battalion, CEF",
        "inf|bn|25|25th Battalion, CEF",
        "inf|bn|26|26th Battalion, CEF",
        "mg|co|5|5th Canadian Machine Gun Company",
        "mortar|co|5|5th Light Trench Mortar Battery"
      ],"inf","brigade","5"),
      G("6th Canadian Infantry Brigade",[
        "inf|bn|27|27th Battalion, CEF",
        "inf|bn|28|28th Battalion, CEF",
        "inf|bn|29|29th Battalion, CEF",
        "inf|bn|31|31st Battalion, CEF",
        "mg|co|6|6th Canadian Machine Gun Company",
        "mortar|co|6|6th Light Trench Mortar Battery"
      ],"inf","brigade","6"),
      G("Additional artillery",[
        "art|list|4|4th Brigade · Canadian Field Artillery"
      ]),
      G("5th Brigade · Canadian Field Artillery",[
        "art|co|17|17th Field Battery",
        "art|co|18|18th Field Battery",
        "art|co|20|20th Field Battery",
        "art|co|23|23rd Howitzer Battery"
      ],"art","brigade","5"),
      G("6th Brigade · Canadian Field Artillery",[
        "art|co|15|15th Field Battery",
        "art|co|16|16th Field Battery",
        "art|co|25|25th Field Battery",
        "art|co|22|22nd Howitzer Battery"
      ],"art","brigade","6"),
      G("Divisional fire support",[
        "mg|co|14|14th Canadian Machine Gun Company",
        "mortar|co|V|V Heavy Trench Mortar Battery",
        "mortar|co|X|X Trench Mortar Battery",
        "mortar|co|Y|Y Trench Mortar Battery",
        "mortar|co|Z|Z Trench Mortar Battery"
      ]),
      G("Engineers and signals",[
        "pioneer|co|4|4th Field Company",
        "pioneer|co|5|5th Field Company",
        "pioneer|co|6|6th Field Company",
        "pioneer|bn|2|2nd Canadian Pioneer Battalion",
        "signal|co|2|2nd Divisional Signal Company"
      ]),
      G("Medical and transport units",[
        "medical|co|4|4th Field Ambulance",
        "medical|co|5|5th Field Ambulance",
        "medical|co|6|6th Field Ambulance",
        "train|bn|2|2nd Divisional Train",
        "train|bn|2|2nd Divisional Ammunition Column"
      ])
    ],"9–12 April 1917");

  R("world-war-i",1917,"3","3rd Canadian Division · Vimy Ridge","inf","division","Canadian Corps · France",
    "The roster includes battalions and brigade machine gun and trench mortar units. The mounted rifles served as infantry. Reserve and attached units appear with their brigade.",
    ["https://www.warmuseum.ca/articles/the-battle-of-vimy-ridge-april-9-to-12-1917","https://en.wikipedia.org/wiki/Battle_of_Vimy_Ridge_order_of_battle","https://rca-arc.org/part0120-the-first-world-war-1914-18/"],[
      G("7th Canadian Infantry Brigade",[
        "inf|bn|RCR|The Royal Canadian Regiment",
        "inf|bn|PP|Princess Patricia’s Canadian Light Infantry",
        "inf|bn|42|42nd Battalion",
        "inf|bn|49|49th Battalion",
        "mg|co|7|7th Canadian Machine Gun Company",
        "mortar|co|7|7th Light Trench Mortar Battery"
      ],"inf","brigade","7"),
      G("8th Canadian Infantry Brigade",[
        "inf|bn|1|1st Battalion, Canadian Mounted Rifles",
        "inf|bn|2|2nd Battalion, Canadian Mounted Rifles",
        "inf|bn|4|4th Battalion, Canadian Mounted Rifles",
        "inf|bn|5|5th Battalion, Canadian Mounted Rifles",
        "mg|co|8|8th Canadian Machine Gun Company",
        "mortar|co|8|8th Light Trench Mortar Battery"
      ],"inf","brigade","8"),
      G("9th Canadian Infantry Brigade",[
        "inf|bn|43|43rd Battalion, CEF",
        "inf|bn|52|52nd Battalion, CEF",
        "inf|bn|58|58th Battalion, CEF",
        "inf|bn|60|60th Battalion, CEF",
        "inf|bn|116|116th Battalion, CEF",
        "mg|co|9|9th Canadian Machine Gun Company",
        "mortar|co|9|9th Light Trench Mortar Battery"
      ],"inf","brigade","9"),
      G("8th Brigade · Canadian Field Artillery",[
        "art|co|24|24th Field Battery",
        "art|co|30|30th Field Battery",
        "art|co|32|32nd Field Battery",
        "art|co|43|43rd Howitzer Battery"
      ],"art","brigade","8"),
      G("9th Brigade · Canadian Field Artillery",[
        "art|co|31|31st Field Battery",
        "art|co|33|33rd Field Battery",
        "art|co|45|45th Field Battery",
        "art|co|36|36th Howitzer Battery"
      ],"art","brigade","9"),
      G("10th Brigade · Canadian Field Artillery",[
        "art|co|38|38th Field Battery",
        "art|co|39|39th Field Battery",
        "art|co|40|40th Field Battery"
      ],"art","brigade","10"),
      G("Divisional fire support",[
        "mg|co|15|15th Canadian Machine Gun Company",
        "mortar|co|V|V Heavy Trench Mortar Battery",
        "mortar|co|X|X Trench Mortar Battery",
        "mortar|co|Y|Y Trench Mortar Battery",
        "mortar|co|Z|Z Trench Mortar Battery"
      ]),
      G("Engineers and signals",[
        "pioneer|co|7|7th Field Company",
        "pioneer|co|8|8th Field Company",
        "pioneer|co|9|9th Field Company",
        "pioneer|bn|3|3rd Canadian Pioneer Battalion",
        "pioneer|bn|123|123rd Canadian Pioneer Battalion",
        "signal|co|3|3rd Divisional Signal Company"
      ]),
      G("Medical and transport units",[
        "medical|co|8|8th Field Ambulance",
        "medical|co|9|9th Field Ambulance",
        "medical|co|10|10th Field Ambulance",
        "train|bn|3|3rd Divisional Train",
        "train|bn|3|3rd Divisional Ammunition Column"
      ])
    ],"9–12 April 1917");

  R("world-war-i",1917,"4","4th Canadian Division · Vimy Ridge","inf","division","Canadian Corps · France",
    "The roster includes battalions and brigade machine gun and trench mortar units. The mounted rifles served as infantry. Reserve and attached units appear with their brigade. The 3rd (Lahore) Division supplied the British field artillery brigades.",
    ["https://www.warmuseum.ca/articles/the-battle-of-vimy-ridge-april-9-to-12-1917","https://en.wikipedia.org/wiki/Battle_of_Vimy_Ridge_order_of_battle","https://rca-arc.org/part0120-the-first-world-war-1914-18/"],[
      G("10th Canadian Infantry Brigade",[
        "inf|bn|44|44th Battalion, CEF",
        "inf|bn|46|46th Battalion, CEF",
        "inf|bn|47|47th Battalion, CEF",
        "inf|bn|50|50th Battalion, CEF",
        "mg|co|10|10th Canadian Machine Gun Company",
        "mortar|co|10|10th Light Trench Mortar Battery"
      ],"inf","brigade","10"),
      G("11th Canadian Infantry Brigade",[
        "inf|bn|54|54th Battalion, CEF",
        "inf|bn|75|75th Battalion, CEF",
        "inf|bn|87|87th Battalion, CEF",
        "inf|bn|102|102nd Battalion, CEF",
        "mg|co|11|11th Canadian Machine Gun Company",
        "mortar|co|11|11th Light Trench Mortar Battery"
      ],"inf","brigade","11"),
      G("12th Canadian Infantry Brigade",[
        "inf|bn|38|38th Battalion, CEF",
        "inf|bn|72|72nd Battalion, CEF",
        "inf|bn|73|73rd Battalion, CEF",
        "inf|bn|78|78th Battalion, CEF",
        "inf|bn|85|85th Battalion, CEF",
        "mg|co|12|12th Canadian Machine Gun Company",
        "mortar|co|12|12th Light Trench Mortar Battery"
      ],"inf","brigade","12"),
      G("5th Brigade · Royal Field Artillery",[
        "art|co|64|64th Field Battery",
        "art|co|73|73rd Field Battery",
        "art|co|81|81st Field Battery",
        "art|co|D|D Howitzer Battery"
      ],"art","brigade","5"),
      G("11th Brigade · Royal Field Artillery",[
        "art|co|83|83rd Field Battery",
        "art|co|84|84th Field Battery",
        "art|co|85|85th Field Battery",
        "art|co|D|D Howitzer Battery"
      ],"art","brigade","11"),
      G("Divisional fire support",[
        "mg|co|16|16th Canadian Machine Gun Company",
        "mortar|co|V|V Heavy Trench Mortar Battery",
        "mortar|co|X|X Trench Mortar Battery",
        "mortar|co|Y|Y Trench Mortar Battery",
        "mortar|co|Z|Z Trench Mortar Battery"
      ]),
      G("Engineers and signals",[
        "pioneer|co|10|10th Field Company",
        "pioneer|co|11|11th Field Company",
        "pioneer|co|12|12th Field Company",
        "pioneer|bn|67|67th Canadian Pioneer Battalion",
        "pioneer|bn|124|124th Canadian Pioneer Battalion",
        "signal|co|4|4th Divisional Signal Company"
      ]),
      G("Medical and transport units",[
        "medical|co|11|11th Field Ambulance",
        "medical|co|12|12th Field Ambulance",
        "medical|co|13|13th Field Ambulance",
        "train|bn|4|4th Divisional Train",
        "train|bn|4|4th Divisional Ammunition Column"
      ])
    ],"9–12 April 1917");

  R("interwar",1936,"TK","Canadian Militia · Tank battalions","armor","list","Canada",
    "Six reserve units received the tank role in December 1936. Their conversion preceded the arrival of sufficient tanks for training. The diagrams illustrate the intended role.",
    ["https://www.canada.ca/en/army/corporate/4-canadian-division/the-windsor-regiment.html","https://www.canada.ca/en/department-national-defence/services/military-history/history-heritage/official-military-history-lineages/reports/army-headquarters-1948-1959/reorganization-canadian-militia-1936.html","https://tankmuseum.ca/blog-post/90-years-of-armour-the-beginning/"],[
      G("Ontario and Quebec",[
        "armor|bn|ON|Ontario Regiment (Tank)",
        "armor|bn|TR|Three Rivers Regiment (Tank)",
        "armor|bn|AL|Argyll Light Infantry (Tank)",
        "armor|bn|EX|Essex Regiment (Tank)"
      ]),
      G("Alberta and New Brunswick",[
        "armor|bn|CA|Calgary Regiment (Tank)",
        "armor|bn|NB|New Brunswick Regiment (Tank)"
      ])
    ],"15 December 1936");

  R("world-war-ii",1944,"3","3rd Canadian Infantry Division · Juno Beach","inf","division","Normandy",
    "The 7th and 8th Brigades led the assault. The 9th Brigade followed through the beachhead. The 2nd Canadian Armoured Brigade supported the division.",
    ["https://veterans.gc.ca/en/remembrance/military-history/second-world-war/d-day-and-battle-normandy","https://en.wikipedia.org/wiki/Juno_Beach_order_of_battle","https://junobeach.info/juno-04-20.htm","https://silverhawkauthor.com/canada-military/canadian-army/first-canadian-army-in-the-north-west-europe-campaign-1944-1945-order-of-battle/"],[
      G("7th Infantry Brigade",[
        "inf|bn|RWR|Royal Winnipeg Rifles",
        "inf|bn|RR|Regina Rifle Regiment",
        "inf|bn|CSR|Canadian Scottish Regiment"
      ],"inf","brigade","7"),
      G("8th Infantry Brigade",[
        "inf|bn|QOR|Queen’s Own Rifles of Canada",
        "inf|bn|NS|North Shore (New Brunswick) Regiment",
        "inf|bn|CH|Le Régiment de la Chaudière"
      ],"inf","brigade","8"),
      G("9th Infantry Brigade",[
        "inf|bn|HLI|Highland Light Infantry of Canada",
        "inf|bn|SDG|Stormont, Dundas and Glengarry Highlanders",
        "inf|bn|NSH|North Nova Scotia Highlanders"
      ],"inf","brigade","9"),
      G("2nd Canadian Armoured Brigade",[
        "armor|bn|6|6th Armoured Regiment (1st Hussars)",
        "armor|bn|10|10th Armoured Regiment (Fort Garry Horse)",
        "armor|bn|27|27th Armoured Regiment (Sherbrooke Fusilier Regiment)"
      ],"armor","brigade","2"),
      G("Divisional troops",[
        "mg|bn|CHC|Cameron Highlanders of Ottawa",
        "recon|bn|7|7th Reconnaissance Regiment (17th Duke of York’s Royal Canadian Hussars)",
        "art|bn|12|12th Field Regiment, Royal Canadian Artillery",
        "art|bn|13|13th Field Regiment, Royal Canadian Artillery",
        "art|bn|14|14th Field Regiment, Royal Canadian Artillery",
        "at|bn|3|3rd Anti-Tank Regiment",
        "aa|bn|4|4th Light Anti-Aircraft Regiment"
      ]),
      G("Engineers and signals",[
        "pioneer|co|6|6th Canadian Field Company",
        "pioneer|co|16|16th Canadian Field Company",
        "signal|bn|3|3rd Canadian Divisional Signals"
      ])
    ],"6 June 1944");

  R("cold-war",1951,"25","25th Canadian Infantry Brigade","inf","brigade","Korea",
    "The 2nd Battalion of the Patricias had already served with the 27th Commonwealth Brigade at Kapyong before the other Canadians arrived.",
    ["https://en.wikipedia.org/wiki/25th_Canadian_Infantry_Brigade","https://www.canada.ca/en/department-national-defence/services/military-history/history-heritage/battle-honours-honorary-distinctions/korea.html","https://www.mpva.go.kr/english/contents.do?key=1298"],[
      G("Infantry",[
        "inf|bn|2|2nd Battalion, The Royal Canadian Regiment",
        "inf|bn|2|2nd Battalion, Princess Patricia’s Canadian Light Infantry",
        "inf|bn|2|2nd Battalion, Royal 22e Régiment"
      ]),
      G("Supporting arms",[
        "armor|co|C|C Squadron, Lord Strathcona’s Horse (Royal Canadians)",
        "art|bn|2|2nd Regiment, Royal Canadian Horse Artillery",
        "pioneer|co|57|57th Independent Field Squadron, Royal Canadian Engineers"
      ])
    ]);

  R("cold-war",1974,"CY","Canadian contingent · Cyprus","airborne","list","UNFICYP · Nicosia",
    "The Canadian Airborne Regiment sent a contingent that included field engineers. The diagram shows the contributing regiment and selected supporting elements.",
    ["https://www.veterans.gc.ca/en/remembrance/military-history/peacekeeping/cyprus","https://veterans.gc.ca/en/news-and-media/articles-veterans-and-families/oral-history-peacekeeping-cyprus","https://cmea-agmc.ca/node/16026","https://cmea-agmc.ca/node/15513"],[
      G("Airborne contingent",[
        "airborne|bn|CAR|Canadian Airborne Regiment",
        "pioneer|co|1|1 Airborne Field Squadron|Detachment",
        "train|co|LOG|Logistics Company"
      ])
    ],"July 1974");

  R("cold-war",1989,"4","4 Canadian Mechanized Brigade Group","mech","brigade","Lahr · West Germany",
    "The forward brigade of 1st Canadian Division combined Leopard tanks with two mechanized infantry battalions. This roster covers its principal combat and support units.",
    ["https://en.wikipedia.org/wiki/4_Canadian_Mechanized_Brigade_Group","https://silverhawkauthor.com/canada-military/canadian-army/4-cmbg/4-canadian-mechanized-brigade-group-1968-1993-major-combat-units/"],[
      G("Manoeuvre units",[
        "armor|bn|8|8th Canadian Hussars (Princess Louise’s)|Leopard C1",
        "mech|bn|1|1st Battalion, Royal 22e Régiment",
        "mech|bn|3|3rd Battalion, The Royal Canadian Regiment"
      ]),
      G("Supporting arms",[
        "art|bn|1|1st Regiment, Royal Canadian Horse Artillery|M109",
        "aa|bn|4|4th Air Defence Regiment",
        "pioneer|bn|4|4 Combat Engineer Regiment",
        "air|list|444|444 Tactical Helicopter Squadron|CH-136 Kiowa"
      ])
    ]);

  R("post-cold-war",1999,"K","Operation Kinetic","mech","list","Kosovo · KFOR",
    "Canadian troops served in the British-led multinational brigade. The government reinforced its original contribution with an infantry battle group and tanks.",
    ["https://www.canada.ca/en/department-national-defence/services/military-history/history-heritage/past-operations/europe/kinetic.html"],[
      G("Canadian battle group",[
        "mech|bn|1|1st Battalion, Princess Patricia’s Canadian Light Infantry",
        "armor|co|SH|Lord Strathcona’s Horse (Royal Canadians)|Armoured squadron"
      ])
    ]);

  R("world-war-ii",1945,"1","1st Canadian Infantry Division","inf","division","I Canadian Corps · North-West Europe",
    "The division moved from Italy to north-west Europe during Operation Goldflake. The 1st Field Regiment belonged to the Royal Canadian Horse Artillery.",
    ["https://www.canada.ca/content/dam/themes/defence/caf/militaryhistory/dhh/official/book-1960-army-ww2-3-en.pdf#page=709","https://www.canada.ca/content/dam/themes/defence/caf/militaryhistory/dhh/official/book-1960-army-ww2-3-en.pdf#page=711","https://silverhawkauthor.com/canada-military/canadian-army/first-canadian-army-in-the-north-west-europe-campaign-1944-1945-order-of-battle/"],[
      G("1st Canadian Infantry Brigade",[
        "inf|bn|RCR|The Royal Canadian Regiment",
        "inf|bn|HPE|Hastings and Prince Edward Regiment",
        "inf|bn|48|48th Highlanders of Canada"
      ],"inf","brigade","1"),
      G("2nd Canadian Infantry Brigade",[
        "inf|bn|PP|Princess Patricia’s Canadian Light Infantry",
        "inf|bn|SH|Seaforth Highlanders of Canada",
        "inf|bn|LE|Loyal Edmonton Regiment"
      ],"inf","brigade","2"),
      G("3rd Canadian Infantry Brigade",[
        "inf|bn|22|Royal 22e Régiment",
        "inf|bn|CY|Carleton and York Regiment",
        "inf|bn|WN|West Nova Scotia Regiment"
      ],"inf","brigade","3"),
      G("Reconnaissance and machine guns",[
        "recon|bn|4|4th Princess Louise Dragoon Guards",
        "mg|bn|SLI|Saskatoon Light Infantry"
      ]),
      G("Royal Canadian Artillery",[
        "art|bn|1|1st Field Regiment",
        "art|bn|2|2nd Field Regiment",
        "art|bn|3|3rd Field Regiment",
        "at|bn|1|1st Anti-Tank Regiment",
        "aa|bn|2|2nd Light Anti-Aircraft Regiment"
      ]),
      G("Engineers and signals",[
        "pioneer|co|1|1st Canadian Field Company",
        "pioneer|co|3|3rd Canadian Field Company",
        "pioneer|co|4|4th Canadian Field Company",
        "pioneer|co|2|2nd Field Park Company",
        "signal|bn|1|1st Canadian Divisional Signals"
      ]),
      G("Medical and service units",[
        "medical|co|4|4th Canadian Field Ambulance",
        "medical|co|5|5th Canadian Field Ambulance",
        "medical|co|9|9th Canadian Field Ambulance",
        "train|co|1|1st Infantry Brigade Company",
        "train|co|2|2nd Infantry Brigade Company",
        "train|co|3|3rd Infantry Brigade Company",
        "train|co|1|Divisional Troops Company"
      ])
    ],"Spring 1945");

  R("world-war-ii",1945,"2","2nd Canadian Infantry Division","inf","division","II Canadian Corps · North-West Europe",
    "Three infantry brigades shared divisional reconnaissance, machine guns, field artillery and engineers.",
    ["https://www.canada.ca/content/dam/themes/defence/caf/militaryhistory/dhh/official/book-1960-army-ww2-3-en.pdf#page=709","https://www.canada.ca/content/dam/themes/defence/caf/militaryhistory/dhh/official/book-1960-army-ww2-3-en.pdf#page=711","https://silverhawkauthor.com/canada-military/canadian-army/first-canadian-army-in-the-north-west-europe-campaign-1944-1945-order-of-battle/"],[
      G("4th Canadian Infantry Brigade",[
        "inf|bn|RC|Royal Regiment of Canada",
        "inf|bn|RH|Royal Hamilton Light Infantry",
        "inf|bn|ES|Essex Scottish Regiment"
      ],"inf","brigade","4"),
      G("5th Canadian Infantry Brigade",[
        "inf|bn|BW|Black Watch (Royal Highland Regiment) of Canada",
        "inf|bn|RM|Le Régiment de Maisonneuve",
        "inf|bn|CH|Calgary Highlanders"
      ],"inf","brigade","5"),
      G("6th Canadian Infantry Brigade",[
        "inf|bn|QC|Queen’s Own Cameron Highlanders of Canada",
        "inf|bn|SS|South Saskatchewan Regiment",
        "inf|bn|FM|Les Fusiliers Mont-Royal"
      ],"inf","brigade","6"),
      G("Reconnaissance and machine guns",[
        "recon|bn|8|8th Reconnaissance Regiment (14th Canadian Hussars)",
        "mg|bn|TS|Toronto Scottish Regiment"
      ]),
      G("Royal Canadian Artillery",[
        "art|bn|4|4th Field Regiment",
        "art|bn|5|5th Field Regiment",
        "art|bn|6|6th Field Regiment",
        "at|bn|2|2nd Anti-Tank Regiment",
        "aa|bn|3|3rd Light Anti-Aircraft Regiment"
      ]),
      G("Engineers and signals",[
        "pioneer|co|2|2nd Canadian Field Company",
        "pioneer|co|7|7th Canadian Field Company",
        "pioneer|co|11|11th Canadian Field Company",
        "pioneer|co|1|1st Field Park Company",
        "signal|bn|2|2nd Canadian Divisional Signals"
      ]),
      G("Service units",[
        "train|co|4|4th Infantry Brigade Company",
        "train|co|5|5th Infantry Brigade Company",
        "train|co|6|6th Infantry Brigade Company",
        "train|co|2|Divisional Troops Company"
      ])
    ],"Spring 1945");

  R("world-war-ii",1945,"4","4th Canadian Armoured Division","armor","division","II Canadian Corps · North-West Europe",
    "The armoured brigade included a motor battalion. A separate infantry brigade supplied three more battalions. The Elgin Regiment delivered replacement tanks to the division.",
    ["https://www.canada.ca/content/dam/themes/defence/caf/militaryhistory/dhh/official/book-1960-army-ww2-3-en.pdf#page=709","https://www.canada.ca/content/dam/themes/defence/caf/militaryhistory/dhh/official/book-1960-army-ww2-3-en.pdf#page=711","https://silverhawkauthor.com/canada-military/canadian-army/first-canadian-army-in-the-north-west-europe-campaign-1944-1945-order-of-battle/"],[
      G("4th Canadian Armoured Brigade",[
        "armor|bn|21|21st Armoured Regiment · Governor General’s Foot Guards",
        "armor|bn|22|22nd Armoured Regiment · Canadian Grenadier Guards",
        "armor|bn|28|28th Armoured Regiment · British Columbia Regiment",
        "motor|bn|LS|Lake Superior Regiment (Motor)"
      ],"armor","brigade","4"),
      G("10th Canadian Infantry Brigade",[
        "inf|bn|LW|Lincoln and Welland Regiment",
        "inf|bn|AL|Algonquin Regiment",
        "inf|bn|AS|Argyll and Sutherland Highlanders of Canada"
      ],"inf","brigade","10"),
      G("Royal Canadian Artillery",[
        "art|bn|15|15th Field Regiment",
        "art|bn|23|23rd Field Regiment",
        "at|bn|5|5th Anti-Tank Regiment",
        "aa|bn|8|8th Light Anti-Aircraft Regiment"
      ]),
      G("Divisional troops",[
        "recon|bn|29|29th Armoured Reconnaissance Regiment · South Alberta Regiment",
        "armor|co|D|D Squadron · 25th Armoured Delivery Regiment",
        "signal|bn|4|4th Canadian Armoured Divisional Signals",
        "medical|co|12|12th Light Field Ambulance"
      ])
    ],"Spring 1945");

  R("world-war-ii",1945,"5","5th Canadian Armoured Division","armor","division","I Canadian Corps · North-West Europe",
    "The armoured brigade included a motor battalion. A separate infantry brigade supplied three more battalions. The Elgin Regiment delivered replacement tanks to the division.",
    ["https://www.canada.ca/content/dam/themes/defence/caf/militaryhistory/dhh/official/book-1960-army-ww2-3-en.pdf#page=709","https://www.canada.ca/content/dam/themes/defence/caf/militaryhistory/dhh/official/book-1960-army-ww2-3-en.pdf#page=711","https://silverhawkauthor.com/canada-military/canadian-army/first-canadian-army-in-the-north-west-europe-campaign-1944-1945-order-of-battle/"],[
      G("5th Canadian Armoured Brigade",[
        "armor|bn|2|2nd Armoured Regiment · Lord Strathcona’s Horse",
        "armor|bn|5|5th Armoured Regiment · 8th Princess Louise’s Hussars",
        "armor|bn|9|9th Armoured Regiment · British Columbia Dragoons",
        "motor|bn|WR|Westminster Regiment (Motor)"
      ],"armor","brigade","5"),
      G("11th Canadian Infantry Brigade",[
        "inf|bn|PE|Perth Regiment",
        "inf|bn|CB|Cape Breton Highlanders",
        "inf|bn|IR|Irish Regiment of Canada"
      ],"inf","brigade","11"),
      G("Royal Canadian Artillery",[
        "art|bn|17|17th Field Regiment",
        "art|bn|8|8th Field Regiment",
        "at|bn|4|4th Anti-Tank Regiment",
        "aa|bn|5|5th Light Anti-Aircraft Regiment"
      ]),
      G("Divisional troops",[
        "recon|bn|3|3rd Armoured Reconnaissance Regiment · Governor General’s Horse Guards",
        "armor|co|G|G Squadron · 25th Armoured Delivery Regiment",
        "signal|bn|5|5th Canadian Armoured Divisional Signals",
        "pioneer|co|1|1st Field Squadron",
        "pioneer|co|10|10th Field Squadron",
        "pioneer|co|4|4th Field Park Squadron",
        "mg|co|11|11th Independent Machine Gun Company"
      ])
    ],"Spring 1945");

  R("world-war-ii",1945,"3","3rd Canadian Infantry Division","inf","division","II Canadian Corps · North-West Europe",
    "The infantry brigades that landed at Juno Beach served through to the German surrender. This roster separates divisional troops from the independent 2nd Canadian Armoured Brigade that supported the landings.",
    ["https://www.generalstaff.org/NAF/Pt_I_1943-1945/945beaa.pdf#page=5","https://silverhawkauthor.com/canada-military/canadian-army/3rd-canadian-infantry-division-1940-1945/","https://www.britishmilitaryhistory.co.uk/wp-content/uploads/sites/124/2022/01/3-Canadian-Infantry-Division-1944-45.pdf#page=2","https://silverhawkauthor.com/canada-military/canadian-army/first-canadian-army-in-the-north-west-europe-campaign-1944-1945-order-of-battle/"],[
      G("7th Infantry Brigade",[
        "inf|bn|RWR|Royal Winnipeg Rifles",
        "inf|bn|RR|Regina Rifle Regiment",
        "inf|bn|CSR|Canadian Scottish Regiment"
      ],"inf","brigade","7"),
      G("8th Infantry Brigade",[
        "inf|bn|QOR|Queen’s Own Rifles of Canada",
        "inf|bn|NS|North Shore (New Brunswick) Regiment",
        "inf|bn|CH|Le Régiment de la Chaudière"
      ],"inf","brigade","8"),
      G("9th Infantry Brigade",[
        "inf|bn|HLI|Highland Light Infantry of Canada",
        "inf|bn|SDG|Stormont, Dundas and Glengarry Highlanders",
        "inf|bn|NSH|North Nova Scotia Highlanders"
      ],"inf","brigade","9"),
      G("Divisional troops",[
        "mg|bn|CHC|Cameron Highlanders of Ottawa",
        "recon|bn|7|7th Reconnaissance Regiment (17th Duke of York’s Royal Canadian Hussars)",
        "art|bn|12|12th Field Regiment, Royal Canadian Artillery",
        "art|bn|13|13th Field Regiment, Royal Canadian Artillery",
        "art|bn|14|14th Field Regiment, Royal Canadian Artillery",
        "at|bn|3|3rd Anti-Tank Regiment",
        "aa|bn|4|4th Light Anti-Aircraft Regiment"
      ]),
      G("Engineers and signals",[
        "pioneer|co|6|6th Canadian Field Company",
        "pioneer|co|16|16th Canadian Field Company",
        "signal|bn|3|3rd Canadian Divisional Signals",
        "pioneer|co|18|18th Canadian Field Company",
        "pioneer|co|3|3rd Canadian Field Park Company"
      ]),
      G("Royal Canadian Army Service Corps",[
        "train|co|7|7th Infantry Brigade Company",
        "train|co|8|8th Infantry Brigade Company",
        "train|co|9|9th Infantry Brigade Company",
        "train|co|3|3rd Infantry Divisional Troops Company"
      ])
    ],"8 May 1945");

  R("world-war-ii",1945,"1","1st Canadian Armoured Brigade","armor","brigade","First Canadian Army · North-West Europe",
    "The brigade operated independently of the two Canadian armoured divisions. The 25th Armoured Delivery Regiment supplied replacement tanks.",
    ["https://silverhawkauthor.com/canada-military/canadian-army/first-canadian-army-in-the-north-west-europe-campaign-1944-1945-order-of-battle/","https://www.generalstaff.org/NAF/Pt_I_1943-1945/945beaa.pdf#page=5"],[
      G("Armoured regiments",[
        "armor|bn|11|11th Armoured Regiment · Ontario Regiment",
        "armor|bn|12|12th Armoured Regiment · Three Rivers Regiment",
        "armor|bn|14|14th Armoured Regiment · Calgary Regiment"
      ]),
      G("25th Armoured Delivery Regiment · Elgin Regiment",[
        "armor|co|A|A Squadron",
        "armor|co|B|B Squadron"
      ])
    ],"Spring 1945");

  R("world-war-ii",1945,"2","2nd Canadian Armoured Brigade","armor","brigade","First Canadian Army · North-West Europe",
    "The brigade operated independently of the two Canadian armoured divisions. The 25th Armoured Delivery Regiment supplied replacement tanks.",
    ["https://silverhawkauthor.com/canada-military/canadian-army/first-canadian-army-in-the-north-west-europe-campaign-1944-1945-order-of-battle/","https://www.generalstaff.org/NAF/Pt_I_1943-1945/945beaa.pdf#page=5"],[
      G("Armoured regiments",[
        "armor|bn|6|6th Armoured Regiment · 1st Hussars",
        "armor|bn|10|10th Armoured Regiment · Fort Garry Horse",
        "armor|bn|27|27th Armoured Regiment · Sherbrooke Fusilier Regiment"
      ]),
      G("25th Armoured Delivery Regiment · Elgin Regiment",[
        "armor|co|C|C Squadron"
      ])
    ],"Spring 1945");
})();
