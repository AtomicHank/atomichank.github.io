"use strict";
(()=>{
  const {R,G}=window.Century;

  R("colonies",1900,"NSW","New South Wales mounted contingents","cav","list","South Africa",
    "Separate contingents from one colony served with different British columns. The Imperial Bushmen raised six mounted squadrons.",
    ["https://www.awm.gov.au/collection/U52012","https://www.awm.gov.au/collection/U52007","https://www.awm.gov.au/collection/U52011"],[
      G("New South Wales",[
        "cav|bn|1|1st New South Wales Mounted Rifles|||3",
        "cav|bn|CB|New South Wales Citizen Bushmen",
        "cav|bn|IB|New South Wales Imperial Bushmen|||6"
      ])
    ]);

  R("federation",1902,"ACH","Australian Commonwealth Horse","cav","list","South African War",
    "The Commonwealth raised eight battalions in three contingents. Some arrived too late to see action. Company diagrams illustrate mounted squadrons.",
    ["https://www.awm.gov.au/indigenous/boer22","https://www.awm.gov.au/collection/C318477","https://www.bwm.cibaweb.com.au/contingents.php","https://en.wikipedia.org/wiki/Australian_Commonwealth_Horse"],[
      G("First contingent",[
        "cav|bn|1|1st Battalion, Australian Commonwealth Horse",
        "cav|bn|2|2nd Battalion, Australian Commonwealth Horse"
      ]),
      G("Second contingent",[
        "cav|bn|3|3rd Battalion, Australian Commonwealth Horse",
        "cav|bn|4|4th Battalion, Australian Commonwealth Horse"
      ]),
      G("Third contingent",[
        "cav|bn|5|5th Battalion, Australian Commonwealth Horse",
        "cav|bn|6|6th Battalion, Australian Commonwealth Horse",
        "cav|bn|7|7th Battalion, Australian Commonwealth Horse",
        "cav|bn|8|8th Battalion, Australian Commonwealth Horse"
      ])
    ]);

  R("world-war-i",1915,"1","1st Australian Division","inf","division","Gallipoli",
    "The 3rd Brigade led the landing on 25 April. The field artillery and engineer units listed here belonged to the division, with different landing schedules.",
    ["https://www.awm.gov.au/collection/U51449","https://en.wikipedia.org/wiki/Structure_of_the_Australian_Army_during_World_War_I","https://aif.adfa.edu.au/OrderOfBattle/1st_Division.html"],[
      G("1st Infantry Brigade",[
        "inf|bn|1|1st Battalion, Australian Imperial Force",
        "inf|bn|2|2nd Battalion, Australian Imperial Force",
        "inf|bn|3|3rd Battalion, Australian Imperial Force",
        "inf|bn|4|4th Battalion, Australian Imperial Force"
      ],"inf","brigade","1"),
      G("2nd Infantry Brigade",[
        "inf|bn|5|5th Battalion, Australian Imperial Force",
        "inf|bn|6|6th Battalion, Australian Imperial Force",
        "inf|bn|7|7th Battalion, Australian Imperial Force",
        "inf|bn|8|8th Battalion, Australian Imperial Force"
      ],"inf","brigade","2"),
      G("3rd Infantry Brigade",[
        "inf|bn|9|9th Battalion, Australian Imperial Force",
        "inf|bn|10|10th Battalion, Australian Imperial Force",
        "inf|bn|11|11th Battalion, Australian Imperial Force",
        "inf|bn|12|12th Battalion, Australian Imperial Force"
      ],"inf","brigade","3"),
      G("Divisional artillery",[
        "art|bn|1|1st Field Artillery Brigade",
        "art|bn|2|2nd Field Artillery Brigade",
        "art|bn|3|3rd Field Artillery Brigade"
      ]),
      G("Divisional engineers",[
        "pioneer|co|1|1st Field Company, Australian Engineers",
        "pioneer|co|2|2nd Field Company, Australian Engineers",
        "pioneer|co|3|3rd Field Company, Australian Engineers"
      ])
    ],"April 1915");

  R("world-war-i",1918,"1","1st Australian Division","inf","division","Australian Corps · Western Front",
    "The four-battalion infantry brigades had a light trench mortar battery each. The division concentrated its Vickers guns in a machine gun battalion. Some infantry battalions amalgamated later in 1918.",
    ["https://aif.adfa.edu.au/OrderOfBattle/1st_Division.html","https://en.wikipedia.org/wiki/Structure_of_the_Australian_Army_during_World_War_I","https://anzacportal.dva.gov.au/wars-and-missions/ww1/military-organisation/structure-of-forces","https://www.gutenberg.org/files/51163/51163-h/51163-h.htm"],[
      G("1st Infantry Brigade",[
        "inf|bn|1|1st Battalion, Australian Imperial Force",
        "inf|bn|2|2nd Battalion, Australian Imperial Force",
        "inf|bn|3|3rd Battalion, Australian Imperial Force",
        "inf|bn|4|4th Battalion, Australian Imperial Force",
        "mortar|co|1|1st Light Trench Mortar Battery|Eight Stokes mortars"
      ],"inf","brigade","1"),
      G("2nd Infantry Brigade",[
        "inf|bn|5|5th Battalion, Australian Imperial Force",
        "inf|bn|6|6th Battalion, Australian Imperial Force",
        "inf|bn|7|7th Battalion, Australian Imperial Force",
        "inf|bn|8|8th Battalion, Australian Imperial Force",
        "mortar|co|2|2nd Light Trench Mortar Battery|Eight Stokes mortars"
      ],"inf","brigade","2"),
      G("3rd Infantry Brigade",[
        "inf|bn|9|9th Battalion, Australian Imperial Force",
        "inf|bn|10|10th Battalion, Australian Imperial Force",
        "inf|bn|11|11th Battalion, Australian Imperial Force",
        "inf|bn|12|12th Battalion, Australian Imperial Force",
        "mortar|co|3|3rd Light Trench Mortar Battery|Eight Stokes mortars"
      ],"inf","brigade","3"),
      G("1st Field Artillery Brigade",[
        "art|co|1|1st Field Battery|Six 18-pounders",
        "art|co|2|2nd Field Battery|Six 18-pounders",
        "art|co|3|3rd Field Battery|Six 18-pounders",
        "art|co|101|101st Howitzer Battery|Six 4.5-inch howitzers"
      ],"art","brigade","1"),
      G("2nd Field Artillery Brigade",[
        "art|co|4|4th Field Battery|Six 18-pounders",
        "art|co|5|5th Field Battery|Six 18-pounders",
        "art|co|6|6th Field Battery|Six 18-pounders",
        "art|co|102|102nd Howitzer Battery|Six 4.5-inch howitzers"
      ],"art","brigade","2"),
      G("1st Machine Gun Battalion",[
        "mg|co|1|1st Machine Gun Company",
        "mg|co|2|2nd Machine Gun Company",
        "mg|co|3|3rd Machine Gun Company",
        "mg|co|21|21st Machine Gun Company"
      ],"mg","bn","1"),
      G("Medium trench mortars",[
        "mortar|co|1|1st Medium Trench Mortar Battery",
        "mortar|co|2|2nd Medium Trench Mortar Battery"
      ]),
      G("Engineers and signals",[
        "pioneer|co|1|1st Field Company",
        "pioneer|co|2|2nd Field Company",
        "pioneer|co|3|3rd Field Company",
        "signal|co|1|1st Signal Company",
        "pioneer|bn|1|1st Pioneer Battalion"
      ]),
      G("Medical services",[
        "medical|co|1|1st Field Ambulance",
        "medical|co|2|2nd Field Ambulance",
        "medical|co|3|3rd Field Ambulance",
        "medical|list|2|2nd Sanitary Section"
      ]),
      G("1st Division Train",[
        "train|co|1|1st Australian Army Service Corps Company",
        "train|co|2|2nd Australian Army Service Corps Company",
        "train|co|3|3rd Australian Army Service Corps Company",
        "train|co|4|4th Australian Army Service Corps Company"
      ],"train","bn","1"),
      G("Other divisional services",[
        "train|bn|1|1st Divisional Ammunition Column",
        "train|list|1|1st Salvage Section",
        "medical|list|1|1st Mobile Veterinary Section"
      ])
    ],"First half of 1918");

  R("world-war-i",1918,"2","2nd Australian Division","inf","division","Australian Corps · Western Front",
    "The four-battalion infantry brigades had a light trench mortar battery each. The division concentrated its Vickers guns in a machine gun battalion. Some infantry battalions amalgamated later in 1918.",
    ["https://aif.adfa.edu.au/OrderOfBattle/2nd_Division.html","https://en.wikipedia.org/wiki/Structure_of_the_Australian_Army_during_World_War_I","https://anzacportal.dva.gov.au/wars-and-missions/ww1/military-organisation/structure-of-forces","https://www.gutenberg.org/files/51163/51163-h/51163-h.htm"],[
      G("5th Infantry Brigade",[
        "inf|bn|17|17th Battalion, Australian Imperial Force",
        "inf|bn|18|18th Battalion, Australian Imperial Force",
        "inf|bn|19|19th Battalion, Australian Imperial Force",
        "inf|bn|20|20th Battalion, Australian Imperial Force",
        "mortar|co|5|5th Light Trench Mortar Battery|Eight Stokes mortars"
      ],"inf","brigade","5"),
      G("6th Infantry Brigade",[
        "inf|bn|21|21st Battalion, Australian Imperial Force",
        "inf|bn|22|22nd Battalion, Australian Imperial Force",
        "inf|bn|23|23rd Battalion, Australian Imperial Force",
        "inf|bn|24|24th Battalion, Australian Imperial Force",
        "mortar|co|6|6th Light Trench Mortar Battery|Eight Stokes mortars"
      ],"inf","brigade","6"),
      G("7th Infantry Brigade",[
        "inf|bn|25|25th Battalion, Australian Imperial Force",
        "inf|bn|26|26th Battalion, Australian Imperial Force",
        "inf|bn|27|27th Battalion, Australian Imperial Force",
        "inf|bn|28|28th Battalion, Australian Imperial Force",
        "mortar|co|7|7th Light Trench Mortar Battery|Eight Stokes mortars"
      ],"inf","brigade","7"),
      G("4th Field Artillery Brigade",[
        "art|co|10|10th Field Battery|Six 18-pounders",
        "art|co|11|11th Field Battery|Six 18-pounders",
        "art|co|12|12th Field Battery|Six 18-pounders",
        "art|co|104|104th Howitzer Battery|Six 4.5-inch howitzers"
      ],"art","brigade","4"),
      G("5th Field Artillery Brigade",[
        "art|co|13|13th Field Battery|Six 18-pounders",
        "art|co|14|14th Field Battery|Six 18-pounders",
        "art|co|15|15th Field Battery|Six 18-pounders",
        "art|co|105|105th Howitzer Battery|Six 4.5-inch howitzers"
      ],"art","brigade","5"),
      G("2nd Machine Gun Battalion",[
        "mg|co|5|5th Machine Gun Company",
        "mg|co|6|6th Machine Gun Company",
        "mg|co|7|7th Machine Gun Company",
        "mg|co|22|22nd Machine Gun Company"
      ],"mg","bn","2"),
      G("Medium trench mortars",[
        "mortar|co|3|3rd Medium Trench Mortar Battery",
        "mortar|co|4|4th Medium Trench Mortar Battery"
      ]),
      G("Engineers and signals",[
        "pioneer|co|5|5th Field Company",
        "pioneer|co|6|6th Field Company",
        "pioneer|co|7|7th Field Company",
        "signal|co|2|2nd Signal Company",
        "pioneer|bn|2|2nd Pioneer Battalion"
      ]),
      G("Medical services",[
        "medical|co|5|5th Field Ambulance",
        "medical|co|6|6th Field Ambulance",
        "medical|co|7|7th Field Ambulance",
        "medical|list|1|1st Sanitary Section"
      ]),
      G("2nd Division Train",[
        "train|co|15|15th Australian Army Service Corps Company",
        "train|co|16|16th Australian Army Service Corps Company",
        "train|co|17|17th Australian Army Service Corps Company",
        "train|co|20|20th Australian Army Service Corps Company"
      ],"train","bn","2"),
      G("Other divisional services",[
        "train|bn|2|2nd Divisional Ammunition Column",
        "train|co|2|2nd Salvage Company",
        "medical|list|2|2nd Mobile Veterinary Section"
      ])
    ],"First half of 1918");

  R("world-war-i",1918,"3","3rd Australian Division","inf","division","Australian Corps · Western Front",
    "The four-battalion infantry brigades had a light trench mortar battery each. The division concentrated its Vickers guns in a machine gun battalion. Some infantry battalions amalgamated later in 1918.",
    ["https://aif.adfa.edu.au/OrderOfBattle/3rd_Division.html","https://en.wikipedia.org/wiki/Structure_of_the_Australian_Army_during_World_War_I","https://anzacportal.dva.gov.au/wars-and-missions/ww1/military-organisation/structure-of-forces","https://www.gutenberg.org/files/51163/51163-h/51163-h.htm"],[
      G("9th Infantry Brigade",[
        "inf|bn|33|33rd Battalion, Australian Imperial Force",
        "inf|bn|34|34th Battalion, Australian Imperial Force",
        "inf|bn|35|35th Battalion, Australian Imperial Force",
        "inf|bn|36|36th Battalion, Australian Imperial Force",
        "mortar|co|9|9th Light Trench Mortar Battery|Eight Stokes mortars"
      ],"inf","brigade","9"),
      G("10th Infantry Brigade",[
        "inf|bn|37|37th Battalion, Australian Imperial Force",
        "inf|bn|38|38th Battalion, Australian Imperial Force",
        "inf|bn|39|39th Battalion, Australian Imperial Force",
        "inf|bn|40|40th Battalion, Australian Imperial Force",
        "mortar|co|10|10th Light Trench Mortar Battery|Eight Stokes mortars"
      ],"inf","brigade","10"),
      G("11th Infantry Brigade",[
        "inf|bn|41|41st Battalion, Australian Imperial Force",
        "inf|bn|42|42nd Battalion, Australian Imperial Force",
        "inf|bn|43|43rd Battalion, Australian Imperial Force",
        "inf|bn|44|44th Battalion, Australian Imperial Force",
        "mortar|co|11|11th Light Trench Mortar Battery|Eight Stokes mortars"
      ],"inf","brigade","11"),
      G("7th Field Artillery Brigade",[
        "art|co|25|25th Field Battery|Six 18-pounders",
        "art|co|26|26th Field Battery|Six 18-pounders",
        "art|co|27|27th Field Battery|Six 18-pounders",
        "art|co|107|107th Howitzer Battery|Six 4.5-inch howitzers"
      ],"art","brigade","7"),
      G("8th Field Artillery Brigade",[
        "art|co|29|29th Field Battery|Six 18-pounders",
        "art|co|30|30th Field Battery|Six 18-pounders",
        "art|co|31|31st Field Battery|Six 18-pounders",
        "art|co|108|108th Howitzer Battery|Six 4.5-inch howitzers"
      ],"art","brigade","8"),
      G("3rd Machine Gun Battalion",[
        "mg|co|9|9th Machine Gun Company",
        "mg|co|10|10th Machine Gun Company",
        "mg|co|11|11th Machine Gun Company",
        "mg|co|23|23rd Machine Gun Company"
      ],"mg","bn","3"),
      G("Medium trench mortars",[
        "mortar|co|5|5th Medium Trench Mortar Battery",
        "mortar|co|6|6th Medium Trench Mortar Battery"
      ]),
      G("Engineers and signals",[
        "pioneer|co|9|9th Field Company",
        "pioneer|co|10|10th Field Company",
        "pioneer|co|11|11th Field Company",
        "signal|co|3|3rd Signal Company",
        "pioneer|bn|3|3rd Pioneer Battalion"
      ]),
      G("Medical services",[
        "medical|co|9|9th Field Ambulance",
        "medical|co|10|10th Field Ambulance",
        "medical|co|11|11th Field Ambulance",
        "medical|list|3|3rd Sanitary Section"
      ]),
      G("3rd Division Train",[
        "train|co|22|22nd Australian Army Service Corps Company",
        "train|co|23|23rd Australian Army Service Corps Company",
        "train|co|24|24th Australian Army Service Corps Company",
        "train|co|25|25th Australian Army Service Corps Company"
      ],"train","bn","3"),
      G("Other divisional services",[
        "train|bn|3|3rd Divisional Ammunition Column",
        "train|co|3|3rd Salvage Company",
        "medical|list|3|3rd Mobile Veterinary Section"
      ])
    ],"First half of 1918");

  R("world-war-i",1918,"4","4th Australian Division","inf","division","Australian Corps · Western Front",
    "The four-battalion infantry brigades had a light trench mortar battery each. The division concentrated its Vickers guns in a machine gun battalion. Some infantry battalions amalgamated later in 1918.",
    ["https://aif.adfa.edu.au/OrderOfBattle/4th_Division.html","https://en.wikipedia.org/wiki/Structure_of_the_Australian_Army_during_World_War_I","https://anzacportal.dva.gov.au/wars-and-missions/ww1/military-organisation/structure-of-forces","https://www.gutenberg.org/files/51163/51163-h/51163-h.htm"],[
      G("4th Infantry Brigade",[
        "inf|bn|13|13th Battalion, Australian Imperial Force",
        "inf|bn|14|14th Battalion, Australian Imperial Force",
        "inf|bn|15|15th Battalion, Australian Imperial Force",
        "inf|bn|16|16th Battalion, Australian Imperial Force",
        "mortar|co|4|4th Light Trench Mortar Battery|Eight Stokes mortars"
      ],"inf","brigade","4"),
      G("12th Infantry Brigade",[
        "inf|bn|45|45th Battalion, Australian Imperial Force",
        "inf|bn|46|46th Battalion, Australian Imperial Force",
        "inf|bn|47|47th Battalion, Australian Imperial Force",
        "inf|bn|48|48th Battalion, Australian Imperial Force",
        "mortar|co|12|12th Light Trench Mortar Battery|Eight Stokes mortars"
      ],"inf","brigade","12"),
      G("13th Infantry Brigade",[
        "inf|bn|49|49th Battalion, Australian Imperial Force",
        "inf|bn|50|50th Battalion, Australian Imperial Force",
        "inf|bn|51|51st Battalion, Australian Imperial Force",
        "inf|bn|52|52nd Battalion, Australian Imperial Force",
        "mortar|co|13|13th Light Trench Mortar Battery|Eight Stokes mortars"
      ],"inf","brigade","13"),
      G("10th Field Artillery Brigade",[
        "art|co|37|37th Field Battery|Six 18-pounders",
        "art|co|38|38th Field Battery|Six 18-pounders",
        "art|co|39|39th Field Battery|Six 18-pounders",
        "art|co|110|110th Howitzer Battery|Six 4.5-inch howitzers"
      ],"art","brigade","10"),
      G("11th Field Artillery Brigade",[
        "art|co|41|41st Field Battery|Six 18-pounders",
        "art|co|42|42nd Field Battery|Six 18-pounders",
        "art|co|43|43rd Field Battery|Six 18-pounders",
        "art|co|111|111th Howitzer Battery|Six 4.5-inch howitzers"
      ],"art","brigade","11"),
      G("4th Machine Gun Battalion",[
        "mg|co|4|4th Machine Gun Company",
        "mg|co|12|12th Machine Gun Company",
        "mg|co|13|13th Machine Gun Company",
        "mg|co|24|24th Machine Gun Company"
      ],"mg","bn","4"),
      G("Medium trench mortars",[
        "mortar|co|7|7th Medium Trench Mortar Battery",
        "mortar|co|8|8th Medium Trench Mortar Battery"
      ]),
      G("Engineers and signals",[
        "pioneer|co|4|4th Field Company",
        "pioneer|co|12|12th Field Company",
        "pioneer|co|13|13th Field Company",
        "signal|co|4|4th Signal Company",
        "pioneer|bn|4|4th Pioneer Battalion"
      ]),
      G("Medical services",[
        "medical|co|4|4th Field Ambulance",
        "medical|co|12|12th Field Ambulance",
        "medical|co|13|13th Field Ambulance",
        "medical|list|4|4th Sanitary Section"
      ]),
      G("4th Division Train",[
        "train|co|7|7th Australian Army Service Corps Company",
        "train|co|14|14th Australian Army Service Corps Company",
        "train|co|26|26th Australian Army Service Corps Company",
        "train|co|27|27th Australian Army Service Corps Company"
      ],"train","bn","4"),
      G("Other divisional services",[
        "train|bn|4|4th Divisional Ammunition Column",
        "train|co|4|4th Salvage Company",
        "medical|list|4|4th Mobile Veterinary Section"
      ])
    ],"First half of 1918");

  R("world-war-i",1918,"5","5th Australian Division","inf","division","Australian Corps · Western Front",
    "The four-battalion infantry brigades had a light trench mortar battery each. The division concentrated its Vickers guns in a machine gun battalion. Some infantry battalions amalgamated later in 1918.",
    ["https://aif.adfa.edu.au/OrderOfBattle/5th_Division.html","https://en.wikipedia.org/wiki/Structure_of_the_Australian_Army_during_World_War_I","https://anzacportal.dva.gov.au/wars-and-missions/ww1/military-organisation/structure-of-forces","https://www.gutenberg.org/files/51163/51163-h/51163-h.htm"],[
      G("8th Infantry Brigade",[
        "inf|bn|29|29th Battalion, Australian Imperial Force",
        "inf|bn|30|30th Battalion, Australian Imperial Force",
        "inf|bn|31|31st Battalion, Australian Imperial Force",
        "inf|bn|32|32nd Battalion, Australian Imperial Force",
        "mortar|co|8|8th Light Trench Mortar Battery|Eight Stokes mortars"
      ],"inf","brigade","8"),
      G("14th Infantry Brigade",[
        "inf|bn|53|53rd Battalion, Australian Imperial Force",
        "inf|bn|54|54th Battalion, Australian Imperial Force",
        "inf|bn|55|55th Battalion, Australian Imperial Force",
        "inf|bn|56|56th Battalion, Australian Imperial Force",
        "mortar|co|14|14th Light Trench Mortar Battery|Eight Stokes mortars"
      ],"inf","brigade","14"),
      G("15th Infantry Brigade",[
        "inf|bn|57|57th Battalion, Australian Imperial Force",
        "inf|bn|58|58th Battalion, Australian Imperial Force",
        "inf|bn|59|59th Battalion, Australian Imperial Force",
        "inf|bn|60|60th Battalion, Australian Imperial Force",
        "mortar|co|15|15th Light Trench Mortar Battery|Eight Stokes mortars"
      ],"inf","brigade","15"),
      G("13th Field Artillery Brigade",[
        "art|co|49|49th Field Battery|Six 18-pounders",
        "art|co|50|50th Field Battery|Six 18-pounders",
        "art|co|51|51st Field Battery|Six 18-pounders",
        "art|co|113|113th Howitzer Battery|Six 4.5-inch howitzers"
      ],"art","brigade","13"),
      G("14th Field Artillery Brigade",[
        "art|co|53|53rd Field Battery|Six 18-pounders",
        "art|co|54|54th Field Battery|Six 18-pounders",
        "art|co|55|55th Field Battery|Six 18-pounders",
        "art|co|114|114th Howitzer Battery|Six 4.5-inch howitzers"
      ],"art","brigade","14"),
      G("5th Machine Gun Battalion",[
        "mg|co|8|8th Machine Gun Company",
        "mg|co|14|14th Machine Gun Company",
        "mg|co|15|15th Machine Gun Company",
        "mg|co|25|25th Machine Gun Company"
      ],"mg","bn","5"),
      G("Medium trench mortars",[
        "mortar|co|9|9th Medium Trench Mortar Battery",
        "mortar|co|10|10th Medium Trench Mortar Battery"
      ]),
      G("Engineers and signals",[
        "pioneer|co|8|8th Field Company",
        "pioneer|co|14|14th Field Company",
        "pioneer|co|15|15th Field Company",
        "signal|co|5|5th Signal Company",
        "pioneer|bn|5|5th Pioneer Battalion"
      ]),
      G("Medical services",[
        "medical|co|8|8th Field Ambulance",
        "medical|co|14|14th Field Ambulance",
        "medical|co|15|15th Field Ambulance",
        "medical|list|5|5th Sanitary Section"
      ]),
      G("5th Division Train",[
        "train|co|10|10th Australian Army Service Corps Company",
        "train|co|18|18th Australian Army Service Corps Company",
        "train|co|28|28th Australian Army Service Corps Company",
        "train|co|29|29th Australian Army Service Corps Company"
      ],"train","bn","5"),
      G("Other divisional services",[
        "train|bn|5|5th Divisional Ammunition Column",
        "train|co|5|5th Salvage Company",
        "medical|list|5|5th Mobile Veterinary Section"
      ])
    ],"First half of 1918");

  R("interwar",1921,"3","3rd Division · Citizen Forces","inf","division","Victoria",
    "The peacetime division reused Imperial Force numbers. Territorial recruiting associated the 39th Battalion with Hawthorn and Kew.",
    ["https://www.awm.gov.au/collection/U56122","https://en.wikipedia.org/wiki/3rd_Division_%28Australia%29"],[
      G("4th Infantry Brigade",[
        "inf|bn|14|14th Battalion",
        "inf|bn|22|22nd Battalion",
        "inf|bn|29|29th Battalion",
        "inf|bn|46|46th Battalion"
      ],"inf","brigade","4"),
      G("10th Infantry Brigade",[
        "inf|bn|24|24th Battalion",
        "inf|bn|37|37th Battalion",
        "inf|bn|39|39th Battalion",
        "inf|bn|48|48th Battalion"
      ],"inf","brigade","10"),
      G("15th Infantry Brigade",[
        "inf|bn|57|57th Battalion",
        "inf|bn|58|58th Battalion",
        "inf|bn|59|59th Battalion",
        "inf|bn|60|60th Battalion"
      ],"inf","brigade","15"),
      G("Divisional artillery",[
        "art|bn|2|2nd Field Brigade",
        "art|bn|4|4th Field Brigade",
        "art|bn|8|8th Field Brigade"
      ]),
      G("Engineers",[
        "pioneer|co|3|3rd Field Park Company",
        "pioneer|co|4|4th Field Company",
        "pioneer|co|10|10th Field Company",
        "pioneer|co|15|15th Field Company"
      ]),
      G("Medical services",[
        "medical|list|4|4th Field Ambulance",
        "medical|list|10|10th Field Ambulance",
        "medical|list|15|15th Field Ambulance"
      ])
    ]);

  R("world-war-ii",1942,"NG","New Guinea Force · Kokoda Track","inf","corps","Papua",
    "This campaign roll covers successive reinforcements and reliefs. Only part of the force fought at any one engagement.",
    ["https://www.awm.gov.au/collection/U56122","https://en.wikipedia.org/wiki/Kokoda_Track_campaign_order_of_battle","https://anzacportal.dva.gov.au/wars-and-missions/ww2/where/swpa/png/kokoda-1942"],[
      G("30th Infantry Brigade",[
        "inf|bn|39|39th Battalion",
        "inf|bn|53|53rd Battalion",
        "inf|bn|3|3rd Battalion"
      ],"inf","brigade","30"),
      G("21st Infantry Brigade",[
        "inf|bn|2/14|2/14th Battalion",
        "inf|bn|2/16|2/16th Battalion",
        "inf|bn|2/27|2/27th Battalion"
      ],"inf","brigade","21"),
      G("25th Infantry Brigade",[
        "inf|bn|2/25|2/25th Battalion",
        "inf|bn|2/31|2/31st Battalion",
        "inf|bn|2/33|2/33rd Battalion"
      ],"inf","brigade","25"),
      G("16th Infantry Brigade",[
        "inf|bn|2/1|2/1st Battalion",
        "inf|bn|2/2|2/2nd Battalion",
        "inf|bn|2/3|2/3rd Battalion"
      ],"inf","brigade","16"),
      G("Other combat units",[
        "inf|bn|PIB|Papuan Infantry Battalion",
        "pioneer|bn|2/1|2/1st Pioneer Battalion",
        "inf|co|2/6|2/6th Independent Company",
        "art|bn|14|14th Field Regiment"
      ]),
      G("Field engineers",[
        "pioneer|co|2/5|2/5th Field Company",
        "pioneer|co|2/6|2/6th Field Company"
      ])
    ],"July–November 1942");

  R("cold-war",1951,"27","27th British Commonwealth Brigade · Kapyong","inf","brigade","Korea",
    "The Australians and Canadians occupied opposite sides of the valley. New Zealand field artillery supported both battalions.",
    ["https://www.awm.gov.au/articles/encyclopedia/kapyong","https://anzacportal.dva.gov.au/wars-and-missions/korean-war/operations/battle-kapyong-1951"],[
      G("Forward battalions",[
        "inf|bn|3|3rd Battalion, Royal Australian Regiment",
        "inf|bn|2|2nd Battalion, Princess Patricia’s Canadian Light Infantry"
      ]),
      G("Reserve and fire support",[
        "inf|bn|1|1st Battalion, Middlesex Regiment",
        "art|bn|16|16th Field Regiment, Royal New Zealand Artillery"
      ])
    ],"23–25 April 1951");

  R("cold-war",1966,"1","1st Australian Task Force","inf","brigade","Nui Dat · South Vietnam",
    "The task force initially had two infantry battalions. D Company of the 6th Battalion fought at Long Tan on 18 August.",
    ["https://www.awm.gov.au/collection/E84327","https://anzacportal.dva.gov.au/wars-and-missions/vietnam-war/army/infantry","https://www.awm.gov.au/collection/C1375421","https://www.hq1atf.org/dbpage.php?pg=history"],[
      G("Royal Australian Regiment",[
        "inf|bn|5|5th Battalion, Royal Australian Regiment",
        "inf|bn|6|6th Battalion, Royal Australian Regiment"
      ]),
      G("Supporting units",[
        "recon|co|A|A Squadron, 3rd Cavalry Regiment",
        "art|bn|1|1st Field Regiment, Royal Australian Artillery",
        "pioneer|co|1|1st Field Squadron, Royal Australian Engineers"
      ])
    ]);

  R("post-cold-war",1999,"3","3rd Brigade · INTERFET","inf","brigade","East Timor",
    "The initial landing brought brigade headquarters and troops of 2 RAR into Dili. The roster includes reinforcements that followed during the deployment.",
    ["https://www.awm.gov.au/collection/U61336","https://researchcentre.army.gov.au/sites/default/files/aaj_2000.pdf#page=10","https://airpower.airforce.gov.au/sites/default/files/2021-03/AAP1000-H-The-Australian-Experience-of-Air-Power-2nd-Edition.pdf#page=164","https://57rar.com/history/"],[
      G("Royal Australian Regiment",[
        "inf|bn|2|2nd Battalion, Royal Australian Regiment",
        "inf|bn|3|3rd Battalion, Royal Australian Regiment",
        "mech|bn|5/7|5th/7th Battalion, Royal Australian Regiment"
      ]),
      G("Combat support",[
        "pioneer|bn|3|3rd Combat Engineer Regiment",
        "recon|list|2|2nd Cavalry Regiment|Reconnaissance elements",
        "recon|list|SAS|Special Air Service Regiment|Advance elements"
      ])
    ]);

  R("world-war-ii",1941,"9","9th Australian Division · Siege of Tobruk","inf","division","Tobruk · Libya",
    "The Australian War Memorial lists the units that served during the siege. The 18th Brigade reinforced the garrison from the 7th Division. The roster spans reliefs and attachments from April to November. British and Indian units are outside this Australian contingent.",
    ["https://www.awm.gov.au/articles/encyclopedia/tobruk/577","https://www.ibiblio.org/hyperwar/USA/CSI/CSI-Tobruk/miller.asp.html","https://www.awm.gov.au/articles/encyclopedia/tobruk"],[
      G("20th Infantry Brigade",[
        "inf|bn|2/13|2/13th Battalion|||4",
        "inf|bn|2/15|2/15th Battalion|||4",
        "inf|bn|2/17|2/17th Battalion|||4",
        "at|co|20|20th Anti-Tank Company"
      ],"inf","brigade","20"),
      G("24th Infantry Brigade",[
        "inf|bn|2/28|2/28th Battalion|||4",
        "inf|bn|2/43|2/43rd Battalion|||4",
        "inf|bn|2/32|2/32nd Battalion|Under command||4",
        "at|co|24|24th Anti-Tank Company"
      ],"inf","brigade","24"),
      G("26th Infantry Brigade",[
        "inf|bn|2/23|2/23rd Battalion|||4",
        "inf|bn|2/24|2/24th Battalion|||4",
        "inf|bn|2/48|2/48th Battalion|||4",
        "at|co|26|26th Anti-Tank Company"
      ],"inf","brigade","26"),
      G("18th Infantry Brigade · attached from 7th Division",[
        "inf|bn|2/9|2/9th Battalion|||4",
        "inf|bn|2/10|2/10th Battalion|||4",
        "inf|bn|2/12|2/12th Battalion|||4",
        "at|co|16|16th Anti-Tank Company"
      ],"inf","brigade","18"),
      G("Artillery and pioneers",[
        "art|bn|2/12|2/12th Field Regiment",
        "at|bn|3|3rd Anti-Tank Regiment|Less one battery",
        "aa|co|8|8th Light Anti-Aircraft Battery|Fortress troops",
        "pioneer|bn|2/1|2/1st Pioneer Battalion"
      ]),
      G("Field ambulances",[
        "medical|co|2/3|2/3rd Field Ambulance",
        "medical|co|2/5|2/5th Field Ambulance",
        "medical|co|2/8|2/8th Field Ambulance",
        "medical|co|2/11|2/11th Field Ambulance"
      ])
    ],"April–November 1941");

  R("world-war-ii",1942,"1","1st Australian Armoured Division","armor","division","Australia · Land Headquarters reserve",
    "The original armoured brigades trained in Australia. A support group joined in February. The 2/6th Armoured Regiment later detached to New Guinea.",
    ["https://en.wikipedia.org/wiki/1st_Armoured_Division_%28Australia%29","https://cgsc.contentdm.oclc.org/digital/api/collection/p15040coll6/id/5242/download#page=3","https://en.wikipedia.org/wiki/Structure_of_the_Australian_Army_during_World_War_II"],[
      G("1st Armoured Brigade",[
        "armor|bn|2/5|2/5th Armoured Regiment",
        "armor|bn|2/6|2/6th Armoured Regiment",
        "armor|bn|2/7|2/7th Armoured Regiment"
      ],"armor","brigade","1"),
      G("2nd Armoured Brigade",[
        "armor|bn|2/8|2/8th Armoured Regiment",
        "armor|bn|2/9|2/9th Armoured Regiment",
        "armor|bn|2/10|2/10th Armoured Regiment"
      ],"armor","brigade","2"),
      G("1st Support Group",[
        "motor|bn|17|17th Motor Regiment",
        "at|bn|108|108th Anti-Tank Regiment",
        "art|bn|16|16th Field Regiment"
      ]),
      G("Divisional troops",[
        "recon|bn|2/11|2/11th Armoured Car Regiment",
        "pioneer|co|2/3|2/3rd Field Squadron",
        "pioneer|co|4|4th Field Squadron",
        "pioneer|co|2/1|2/1st Field Park Squadron"
      ])
    ],"April 1942");

  R("world-war-ii",1942,"8","8th Australian Division · Malaya Command","inf","division","Malaya and Singapore",
    "The division fought in Malaya and Singapore with two infantry brigades. The 23rd Brigade’s battalions deployed separately to Rabaul, Ambon and Timor.",
    ["https://www.230battalion.org.au/History/War/OrderOfBattle.htm","https://anzacportal.dva.gov.au/resources/bitter-fate-australians-malaya-singapore","https://www.britishmilitaryhistory.co.uk/wp-content/uploads/sites/124/2019/12/8-Australian-Division-1941-42-2.pdf#page=2"],[
      G("22nd Infantry Brigade",[
        "inf|bn|2/18|2/18th Infantry Battalion",
        "inf|bn|2/19|2/19th Infantry Battalion",
        "inf|bn|2/20|2/20th Infantry Battalion"
      ],"inf","brigade","22"),
      G("27th Infantry Brigade",[
        "inf|bn|2/26|2/26th Infantry Battalion",
        "inf|bn|2/29|2/29th Infantry Battalion",
        "inf|bn|2/30|2/30th Infantry Battalion"
      ],"inf","brigade","27"),
      G("Machine guns and artillery",[
        "mg|bn|2/4|2/4th Machine Gun Battalion",
        "art|bn|2/10|2/10th Field Regiment",
        "art|bn|2/15|2/15th Field Regiment",
        "at|bn|4|4th Anti-Tank Regiment|13th, 15th and 16th Batteries||3"
      ]),
      G("Engineers and signals",[
        "pioneer|co|2/10|2/10th Field Company",
        "pioneer|co|2/12|2/12th Field Company",
        "pioneer|co|2/6|2/6th Field Park Company",
        "signal|bn|8|8th Division Signals"
      ]),
      G("Medical and supply",[
        "medical|co|2/9|2/9th Field Ambulance",
        "medical|co|2/10|2/10th Field Ambulance",
        "medical|list|2/4|2/4th Casualty Clearing Station",
        "train|co|1|1st Australian Army Service Corps Company",
        "train|co|2|2nd Australian Army Service Corps Company",
        "train|co|2/3|2/3rd Reserve Motor Transport Company",
        "train|co|2/4|2/4th Reserve Motor Transport Company"
      ])
    ],"January–February 1942");

  R("world-war-ii",1945,"3","3rd Australian Division · Bougainville","inf","division","II Australian Corps · Solomon Islands",
    "The division operated alongside two independent brigades of II Corps. A squadron of the 2/4th Armoured Regiment and two field regiments supported the divisional brigades.",
    ["https://clik.dva.gov.au/book/export/html/14651","https://anzacportal.dva.gov.au/resources/bougainville-1942-1945","https://s3-ap-southeast-2.amazonaws.com/awm-media/collection/RCDIG1070495/document/5519778.PDF#page=9"],[
      G("7th Infantry Brigade",[
        "inf|bn|9|9th Infantry Battalion",
        "inf|bn|25|25th Infantry Battalion",
        "inf|bn|61|61st Infantry Battalion"
      ],"inf","brigade","7"),
      G("15th Infantry Brigade",[
        "inf|bn|24|24th Infantry Battalion",
        "inf|bn|57/60|57th/60th Infantry Battalion",
        "inf|bn|58/59|58th/59th Infantry Battalion"
      ],"inf","brigade","15"),
      G("29th Infantry Brigade",[
        "inf|bn|15|15th Infantry Battalion",
        "inf|bn|42|42nd Infantry Battalion",
        "inf|bn|47|47th Infantry Battalion"
      ],"inf","brigade","29"),
      G("Supporting arms",[
        "inf|co|2/8|2/8th Commando Squadron",
        "armor|co|2/4|Squadron · 2/4th Armoured Regiment",
        "art|bn|2|2nd Field Regiment",
        "art|bn|4|4th Field Regiment"
      ])
    ]);

  R("world-war-ii",1945,"II","II Australian Corps · Independent brigades","inf","corps","Bougainville and adjacent islands",
    "The 11th and 23rd Brigades served directly under corps headquarters alongside the 3rd Division.",
    ["https://clik.dva.gov.au/book/export/html/14651","https://anzacportal.dva.gov.au/resources/bougainville-1942-1945","https://en.wikipedia.org/wiki/Structure_of_the_Australian_Army_during_World_War_II"],[
      G("11th Infantry Brigade",[
        "inf|bn|26|26th Infantry Battalion",
        "inf|bn|31/51|31st/51st Infantry Battalion",
        "inf|bn|55/53|55th/53rd Infantry Battalion"
      ],"inf","brigade","11"),
      G("23rd Infantry Brigade",[
        "inf|bn|7|7th Infantry Battalion",
        "inf|bn|8|8th Infantry Battalion",
        "inf|bn|27|27th Infantry Battalion"
      ],"inf","brigade","23")
    ]);

  R("world-war-ii",1945,"5","5th Australian Division · New Britain","inf","division","First Army · New Britain",
    "The 4th Brigade joined the other two brigades in January. The 11th Division headquarters subsequently relieved the 5th on New Britain. A slash between militia battalion numbers denotes a wartime amalgamation.",
    ["https://clik.dva.gov.au/book/export/html/14651","https://en.wikipedia.org/wiki/5th_Division_%28Australia%29","https://en.wikipedia.org/wiki/11th_Division_%28Australia%29"],[
      G("4th Infantry Brigade",[
        "inf|bn|22|22nd Infantry Battalion",
        "inf|bn|29/46|29th/46th Infantry Battalion",
        "inf|bn|37/52|37th/52nd Infantry Battalion"
      ],"inf","brigade","4"),
      G("6th Infantry Brigade",[
        "inf|bn|14/32|14th/32nd Infantry Battalion",
        "inf|bn|19|19th Infantry Battalion",
        "inf|bn|36|36th Infantry Battalion"
      ],"inf","brigade","6"),
      G("13th Infantry Brigade",[
        "inf|bn|11|11th Infantry Battalion",
        "inf|bn|16|16th Infantry Battalion",
        "inf|bn|28|28th Infantry Battalion"
      ],"inf","brigade","13")
    ],"First half of 1945");

  R("world-war-ii",1945,"6","6th Australian Division · Aitape–Wewak","inf","division","First Army · New Guinea",
    "The 16th, 17th and 19th Brigades formed the division. The 8th Brigade served in the Madang area before moving to Wewak.",
    ["https://clik.dva.gov.au/book/export/html/14651","https://clik.dva.gov.au/book/export/html/14799","https://www.diggerhistory.info/pages-conflicts-periods/ww2/pages-2aif-cmf/who-was-there.htm"],[
      G("16th Infantry Brigade",[
        "inf|bn|2/1|2/1st Infantry Battalion",
        "inf|bn|2/2|2/2nd Infantry Battalion",
        "inf|bn|2/3|2/3rd Infantry Battalion"
      ],"inf","brigade","16"),
      G("17th Infantry Brigade",[
        "inf|bn|2/5|2/5th Infantry Battalion",
        "inf|bn|2/6|2/6th Infantry Battalion",
        "inf|bn|2/7|2/7th Infantry Battalion"
      ],"inf","brigade","17"),
      G("19th Infantry Brigade",[
        "inf|bn|2/4|2/4th Infantry Battalion",
        "inf|bn|2/8|2/8th Infantry Battalion",
        "inf|bn|2/11|2/11th Infantry Battalion"
      ],"inf","brigade","19"),
      G("8th Infantry Brigade · First Army",[
        "inf|bn|4|4th Infantry Battalion",
        "inf|bn|30|30th Infantry Battalion",
        "inf|bn|35|35th Infantry Battalion"
      ],"inf","brigade","8"),
      G("Additional formations in the sector",[
        "art|bn|2/1|2/1st Field Regiment",
        "inf|bn|2|2nd New Guinea Infantry Battalion"
      ])
    ]);

  R("world-war-ii",1945,"7","7th Australian Division · Balikpapan","inf","division","I Australian Corps · Borneo",
    "The three Australian brigades landed with divisional artillery and engineers. I Corps attached armor, anti-aircraft guns and additional pioneers for the amphibious operation.",
    ["https://clik.dva.gov.au/book/export/html/14651","https://en.wikipedia.org/wiki/Borneo_campaign_%281945%29_order_of_battle","https://ijnh.seahistory.org/the-australian-experience-of-joint-and-combined-operations-borneo-1945/"],[
      G("18th Infantry Brigade",[
        "inf|bn|2/9|2/9th Infantry Battalion",
        "inf|bn|2/10|2/10th Infantry Battalion",
        "inf|bn|2/12|2/12th Infantry Battalion"
      ],"inf","brigade","18"),
      G("21st Infantry Brigade",[
        "inf|bn|2/14|2/14th Infantry Battalion",
        "inf|bn|2/16|2/16th Infantry Battalion",
        "inf|bn|2/27|2/27th Infantry Battalion"
      ],"inf","brigade","21"),
      G("25th Infantry Brigade",[
        "inf|bn|2/25|2/25th Infantry Battalion",
        "inf|bn|2/31|2/31st Infantry Battalion",
        "inf|bn|2/33|2/33rd Infantry Battalion"
      ],"inf","brigade","25"),
      G("Divisional troops",[
        "recon|bn|2/7|2/7th Cavalry Commando Regiment",
        "pioneer|bn|2/1|2/1st Pioneer Battalion",
        "mg|bn|2/1|2/1st Machine Gun Battalion",
        "guards|co|B|B Company · 2/1st Guard Regiment"
      ]),
      G("Artillery",[
        "art|bn|2/4|2/4th Field Regiment",
        "art|bn|2/5|2/5th Field Regiment",
        "art|bn|2/6|2/6th Field Regiment",
        "at|bn|2/2|2/2nd Tank Attack Regiment"
      ]),
      G("Engineers",[
        "pioneer|co|2/4|2/4th Field Company",
        "pioneer|co|2/5|2/5th Field Company",
        "pioneer|co|2/6|2/6th Field Company",
        "pioneer|co|2/9|2/9th Field Company",
        "pioneer|co|2/25|2/25th Field Park Company"
      ]),
      G("Attached from I Corps",[
        "armor|bn|1|1st Armoured Regiment|Matilda tanks",
        "aa|bn|2/1|2/1st Composite Anti-Aircraft Regiment",
        "pioneer|bn|2/2|2/2nd Pioneer Battalion",
        "pioneer|co|2/11|2/11th Field Company"
      ])
    ],"July 1945");

  R("world-war-ii",1945,"9","9th Australian Division · Borneo","inf","division","I Australian Corps · North Borneo and Tarakan",
    "The 26th Brigade Group landed at Tarakan in May under I Corps. The 20th and 24th Brigades landed in North Borneo in June. The supporting units below served with the Tarakan group.",
    ["https://clik.dva.gov.au/book/export/html/14651","https://en.wikipedia.org/wiki/Borneo_campaign_%281945%29_order_of_battle","https://www.awm.gov.au/collection/U54397","https://ijnh.seahistory.org/the-australian-experience-of-joint-and-combined-operations-borneo-1945/"],[
      G("20th Infantry Brigade",[
        "inf|bn|2/13|2/13th Infantry Battalion",
        "inf|bn|2/15|2/15th Infantry Battalion",
        "inf|bn|2/17|2/17th Infantry Battalion"
      ],"inf","brigade","20"),
      G("24th Infantry Brigade",[
        "inf|bn|2/28|2/28th Infantry Battalion",
        "inf|bn|2/32|2/32nd Infantry Battalion",
        "inf|bn|2/43|2/43rd Infantry Battalion"
      ],"inf","brigade","24"),
      G("26th Infantry Brigade · Tarakan",[
        "inf|bn|2/23|2/23rd Infantry Battalion",
        "inf|bn|2/24|2/24th Infantry Battalion",
        "inf|bn|2/48|2/48th Infantry Battalion"
      ],"inf","brigade","26"),
      G("Tarakan supporting arms",[
        "pioneer|bn|2/3|2/3rd Pioneer Battalion",
        "recon|co|2/4|2/4th Cavalry Commando Squadron",
        "mg|bn|2/2|2/2nd Machine Gun Battalion",
        "art|bn|2/7|2/7th Field Regiment",
        "pioneer|co|2/13|2/13th Field Company",
        "pioneer|co|2|2nd Field Company",
        "medical|co|2/12|2/12th Field Ambulance"
      ])
    ],"May–June 1945");

  R("cold-war",1983,"1","1st Brigade · Mechanisation trials","mech","brigade","Australia · 1st Division",
    "The 1st Armoured Regiment joined the brigade during mechanisation trials in 1982. The 5th/7th Battalion began receiving armoured personnel carriers in July 1983. The 3rd Battalion developed its parachute role in parallel.",
    ["https://en.wikipedia.org/wiki/1st_Brigade_%28Australia%29","https://vwma.org.au/explore/units/365/","https://rarnational.org.au/history/"],[
      G("Armour and infantry",[
        "armor|bn|1|1st Armoured Regiment",
        "mech|bn|5/7|5th/7th Battalion, Royal Australian Regiment",
        "airborne|bn|3|3rd Battalion, Royal Australian Regiment"
      ])
    ],"Late 1983");

  R("world-war-i",1918,"ANZ","Anzac Mounted Division","cav","division","Palestine · Desert Mounted Corps",
    "Two Australian light horse brigades served alongside the New Zealand Mounted Rifles Brigade. The British 18th Horse Artillery Brigade provided three batteries.",
    ["https://aif.adfa.edu.au/OrderOfBattle/Anzac_Mounted_Division.html"],[
      G("1st Light Horse Brigade",[
        "cav|bn|1|1st Light Horse Regiment|||3",
        "cav|bn|2|2nd Light Horse Regiment|||3",
        "cav|bn|3|3rd Light Horse Regiment|||3",
        "mg|co|1|1st Machine Gun Squadron",
        "signal|list|1|1st Signal Troop"
      ],"cav","brigade","1"),
      G("2nd Light Horse Brigade",[
        "cav|bn|5|5th Light Horse Regiment|||3",
        "cav|bn|6|6th Light Horse Regiment|||3",
        "cav|bn|7|7th Light Horse Regiment|||3",
        "mg|co|2|2nd Machine Gun Squadron",
        "signal|list|2|2nd Signal Troop"
      ],"cav","brigade","2"),
      G("New Zealand Mounted Rifles Brigade",[
        "cav|bn|A|Auckland Mounted Rifles|||3",
        "cav|bn|C|Canterbury Mounted Rifles|||3",
        "cav|bn|W|Wellington Mounted Rifles|||3",
        "mg|co|1|1st New Zealand Machine Gun Squadron",
        "signal|list|NZ|Mounted Brigade Signal Troop"
      ],"cav","brigade","NZ"),
      G("18th British Horse Artillery Brigade",[
        "horseArt|co|S|Somerset Battery",
        "horseArt|co|I|Inverness Battery",
        "horseArt|co|A|Ayr Battery"
      ],"horseArt","brigade","18"),
      G("Engineers and signals",[
        "pioneer|co|1|1st Field Squadron",
        "signal|co|1|1st Signal Squadron"
      ]),
      G("Medical services",[
        "medical|co|1|1st Light Horse Field Ambulance",
        "medical|co|2|2nd Light Horse Field Ambulance",
        "medical|co|NZ|New Zealand Mounted Field Ambulance",
        "medical|list|7|7th Sanitary Section"
      ]),
      G("Divisional train",[
        "train|co|32|32nd Australian Army Service Corps Company",
        "train|co|33|33rd Australian Army Service Corps Company",
        "train|co|34|34th Australian Army Service Corps Company",
        "train|co|5|5th New Zealand Army Service Corps Company",
        "train|list|26|26th Depot Unit of Supply"
      ])
    ],"February 1918");

  R("world-war-i",1918,"AM","Australian Mounted Division","cav","division","Palestine · Desert Mounted Corps",
    "The 5th Light Horse Brigade combined two Australian regiments, French cavalry and a New Zealand machine gun squadron. The British 19th Horse Artillery Brigade supported the division.",
    ["https://aif.adfa.edu.au/OrderOfBattle/Australian_Mounted_Division.html"],[
      G("3rd Light Horse Brigade",[
        "cav|bn|8|8th Light Horse Regiment|||3",
        "cav|bn|9|9th Light Horse Regiment|||3",
        "cav|bn|10|10th Light Horse Regiment|||3",
        "mg|co|3|3rd Machine Gun Squadron",
        "signal|list|3|3rd Signal Troop"
      ],"cav","brigade","3"),
      G("4th Light Horse Brigade",[
        "cav|bn|4|4th Light Horse Regiment|||3",
        "cav|bn|11|11th Light Horse Regiment|||3",
        "cav|bn|12|12th Light Horse Regiment|||3",
        "mg|co|4|4th Machine Gun Squadron",
        "signal|list|4|4th Signal Troop"
      ],"cav","brigade","4"),
      G("5th Light Horse Brigade",[
        "cav|bn|14|14th Light Horse Regiment|||3",
        "cav|bn|15|15th Light Horse Regiment|||3",
        "cav|bn|1|1er Régiment mixte de cavalerie du Levant|French contingent",
        "mg|co|2|2nd New Zealand Machine Gun Squadron",
        "signal|list|5|5th Signal Troop"
      ],"cav","brigade","5"),
      G("19th British Horse Artillery Brigade",[
        "horseArt|co|1|1/1 Nottingham Battery",
        "horseArt|co|A|A Battery · Honourable Artillery Company",
        "horseArt|co|B|B Battery · Honourable Artillery Company"
      ],"horseArt","brigade","19"),
      G("Engineers and signals",[
        "pioneer|co|2|2nd Field Squadron",
        "signal|co|2|2nd Signal Squadron"
      ]),
      G("Medical services",[
        "medical|co|3|3rd Light Horse Field Ambulance",
        "medical|co|4|4th Light Horse Field Ambulance",
        "medical|co|5|5th Light Horse Field Ambulance",
        "medical|list|8|8th Sanitary Section"
      ]),
      G("Divisional train",[
        "train|co|35|35th Australian Army Service Corps Company",
        "train|co|36|36th Australian Army Service Corps Company",
        "train|co|37|37th Australian Army Service Corps Company",
        "train|co|38|38th Australian Army Service Corps Company",
        "train|list|27|27th Depot Unit of Supply"
      ])
    ],"July 1918");
})();
