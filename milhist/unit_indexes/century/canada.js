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

  R("interwar",1919,"CEF","Canadian Expeditionary Force · Siberia","inf","list","Vladivostok, Russia",
    ["The two Canadian rifle battalions reached Vladivostok in January. The company locations below identify where the men were recruited. Both battalions returned to Canada in May.",
     "The roster covers the Canadian contingent under Major-General James Elmsley. It excludes British troops under his command."],
    [["Department of National Defence · Siberia, 1918–19","https://www.canada.ca/en/department-national-defence/services/military-history/history-heritage/battle-honours-honorary-distinctions/siberia.html"],
     ["Canada’s Siberian Expedition · Mobilisation by company","https://siberianexpedition.ca/story/mobilization.php.html"],
     ["Canadian Siberian Expeditionary Force · Formation and units","https://silverhawkauthor.com/canada-military/canadian-army/canadian-expeditionary-force-cef/canadian-expeditionary-forces-29-canadian-siberian-expeditionary-force/"],
     ["The Canadian Philatelist · Expeditionary force roster, p. 71","https://rpsc.org/tcp/index.php?file=135&vloc=TCPlist#page=18"]],[
      G("16th Canadian Infantry Brigade",[
        "hq|list|16|Brigade headquarters|Brigadier-General H. L. Bickford",
        "inf|bn|259|259th Battalion, Canadian Rifles|A from Toronto district, B from Kingston and London, C from Montréal, D from Québec City||4",
        "inf|bn|260|260th Battalion, Canadian Rifles|A from Nova Scotia and New Brunswick, B from Manitoba, C from Saskatchewan and Alberta, D from British Columbia||4",
        "cav|co|B|B Squadron, Royal North West Mounted Police|Brigade cavalry"
      ],"inf","brigade","16"),
      G("Artillery, machine guns, engineers and signals",[
        "art|co|85|85th Battery, Canadian Field Artillery",
        "mg|co|20|20th Machine Gun Company",
        "pioneer|co|16|16th Field Company, Canadian Engineers",
        "signal|co|6|6th Signal Company"
      ]),
      G("Base, transport and medical services",[
        "hq|list|HQ|Base headquarters",
        "train|co|1|No. 1 Company, Divisional Train",
        "medical|co|16|16th Field Ambulance",
        "medical|list|11|11th Stationary Hospital",
        "support|list|9|9th Ordnance Detachment",
        "support|list|5|5th Postal Detachment"
      ])
    ],"January 1919");

  // Canadian home establishments. Annual returns give men on strength separately
  // from the authorised and limited establishments. Never split those totals
  // among nominal companies unless the return specifies the distribution.
  {
    const report21=["Militia and Defence · Report for 1920–21, pp. 12, 20–22","https://www.canada.ca/content/dam/themes/defence/caf/militaryhistory/dhh/reports/militia-reports/militia-defence-canada-report-part1-1921-03-31.pdf"];
    const report23=["National Defence · Militia Service, 1922–23, pp. 46–47","https://www.canada.ca/content/dam/themes/defence/caf/militaryhistory/dhh/reports/militia-reports/national-defence-canada-report-part1-1923-03-31.pdf"];
    const rca=["Royal Canadian Artillery · The inter-war period","https://rca-arc.org/part0130-the-inter-war-period/"];

    R("interwar",1920,"PF","Permanent Force · Camps of instruction","inf","list","Canada",
      "The Permanent Force resumed its peacetime status on 31 May. These are the units that left their normal training areas for camp. The locations and weeks refer to training, not permanent garrisons.",
      [report21,rca],[
        G("Cavalry and infantry",[
          "cav|list|RCD|Royal Canadian Dragoons|Petawawa · 6 weeks",
          "cav|list|LSH|Lord Strathcona’s Horse (Royal Canadians)|Sarcee · 10 weeks",
          "inf|list|RCR|The Royal Canadian Regiment|Valcartier · 12 weeks"
        ]),
        G("Royal Canadian Horse Artillery",[
          "horseArt|list|RHA|Royal Canadian Horse Artillery Brigade|Petawawa · 4 weeks. The camp return does not name individual batteries."
        ]),
        G("Royal Canadian Garrison Artillery",[
          "art|co|1|No. 1 Company|Halifax · 6 weeks",
          "art|co|2|No. 2 Company|Halifax · 6 weeks",
          "art|co|3|No. 3 Company|Petawawa · 4 weeks",
          "art|list|4|Detachment of No. 4 Company|Halifax · 9 weeks",
          "art|co|5|No. 5 Company|Rodd Hill, British Columbia · 3 weeks"
        ]),
        G("Royal Canadian Engineers",[
          "pioneer|list|1|1st Fortress Company · one section|Halifax · 8 weeks"
        ])
      ],"Summer 1920");

    R("interwar",1921,"NP","Non-Permanent Active Militia · Peace establishment","inf","list","Canada",
      "Each infantry battalion had four double companies. The 571 authorised posts include the battalion staff and exclude attached personnel. The report gives no breakdown of those posts among the companies. Cavalry and mounted rifle regiments each had three squadrons.",
      [report21],[
        G("Infantry battalion · authorised strength",[
          {kind:"inf",level:"co",short:"Inf",title:"Four double companies and battalion staff",note:"571 posts in the battalion",roll:[["Officers",31,"officer"],["Other ranks",540,"rifle",5]]}
        ]),
        G("Cavalry or mounted rifle regiment",[
          "cav|bn|Cav|Three squadrons|Squadron letters and troop sizes are illustrative.||3"
        ]),
        G("Canadian Engineers · interim organisation",[
          "hq|list|11|11 divisional or district headquarters",
          "pioneer|list|15|15 field companies|The full plan allowed for 33.",
          "pioneer|list|2|2 fortress companies",
          "pioneer|list|7|7 field troops"
        ]),
        G("Signals and reconnaissance · planned organisation",[
          "signal|list|11|11 signal battalions",
          "signal|list|2|2 fortress signal companies",
          "signal|list|7|7 signal troops",
          "signal|list|6|2 sound-ranging and 4 artillery observation sections",
          "recon|list|12|Corps of Guides · 12 cyclist companies|Replaced 11 mounted detachments"
        ]),
        G("Canadian Army Medical Corps · planned field services",[
          "medical|list|7|7 cavalry field ambulances",
          "medical|list|27|27 field ambulances",
          "medical|list|7|7 casualty clearing stations",
          "medical|list|3|3 motor ambulance convoys",
          "medical|list|11|11 sanitary sections"
        ])
      ],"31 March 1921");

    // Each row gives the two annual returns as [authorised, limited, officers, other ranks].
    const returns=[
      ["Cavalry",[
        ["cav","RCD","Royal Canadian Dragoons",[533,310,18,268],[544,285,18,257]],
        ["cav","LSH","Lord Strathcona’s Horse (Royal Canadians)",[544,247,17,193],[523,228,18,187]]
      ]],
      ["Infantry and machine guns",[
        ["inf","RCR","The Royal Canadian Regiment",[957,549,36,458],[960,478,29,405]],
        ["inf","PPL","Princess Patricia’s Canadian Light Infantry",[719,323,25,269],[719,300,28,251]],
        ["inf","22",["22nd Regiment","Royal 22nd Regiment"],[412,229,12,198],[436,201,13,182]],
        ["mg","MG",["Canadian Permanent Machine Gun Brigade","Royal Canadian Machine Gun Brigade · officers remaining"],[527,185,25,138],[527,13,12,0]]
      ]],
      ["Artillery, engineers and signals",[
        ["art","RCA","Royal Canadian Artillery",[1090,811,66,690],[1065,708,59,604]],
        ["pioneer","RCE","Royal Canadian Engineers",[408,298,38,244],[408,287,33,214]],
        ["signal","Sig",["Canadian Permanent Signal Corps","Royal Canadian Corps of Signals"],[20,19,5,21],[63,63,6,53]]
      ]],
      ["Transport, medical and supply services",[
        ["train","ASC","Royal Canadian Army Service Corps",[445,379,33,329],[445,265,27,227]],
        ["medical","AMC","Royal Canadian Army Medical Corps",[144,103,31,74],[144,110,29,77]],
        ["medical","AVC","Royal Canadian Army Veterinary Corps",[30,28,7,15],[30,14,6,7]],
        ["support","OC","Royal Canadian Ordnance Corps",[734,560,34,579],[732,454,33,415]]
      ]],
      ["Administration and instruction",[
        ["support","Pay","Royal Canadian Army Pay Corps",[140,100,25,76],[140,97,19,67]],
        ["hq","Clk","Corps of Military Staff Clerks",[231,213,6,190],[231,197,8,187]],
        ["inf","Sch",["Canadian School of Musketry","Canadian Small Arms School"],[17,9,3,2],[5,5,2,2]]
      ]]
    ];
    for(const [i,year] of [1921,1923].entries()){
      const groups=returns.map(([name,units])=>G(name,units.map(([kind,short,titles,...years])=>{
        const title=Array.isArray(titles)?titles[i]:titles;
        const [full,limit,officers,other]=years[i];
        const roll=[["Officers",officers,"officer"]];
        if(other)roll.push(["Other ranks",other,"soldier"]);
        return {kind,level:"co",short,title,roll,note:`${officers+other} on strength · ${limit} limited establishment · ${full} authorised`};
      })));
      if(i)groups.push(G("Royal Canadian Engineers · 13 detachments",
        ["London","Toronto","Kingston","Montréal","Québec","Halifax","Saint John","Petawawa","Ottawa","Winnipeg","Esquimalt","Regina","Calgary"]
          .map((place,n)=>`pioneer|list|${n+1}|No. ${n+1} Detachment|${place}`)));
      R("interwar",year,"PF","Permanent Force · Regimental and corps returns","inf","list","Canada",
        [`The Permanent Force reported ${i?"3,475":"4,125"} personnel. Each chart counts the officers and other ranks of the whole named unit or corps. The limited establishment was the recruiting ceiling.`,
          i?"The engineers replaced two fortress companies with 13 detachments. The machine gun brigade ceased active duties. The Royal Canadian Regiment and Princess Patricia’s each formed a machine gun company, and the Royal 22nd formed a machine gun platoon.":"The 22nd Regiment had a headquarters and two companies. It mustered 210 of its 412 authorised personnel."],
        [i?report23:report21],groups,`31 March ${year}`);
    }

    // Keep comparative branch totals separate from the individual permanent batteries.
    for(const year of [1927,1932]){
      const early=year===1927;
      const stats=early?["Canada Year Book 1927–28 · Military forces, p. 977","https://www66.statcan.gc.ca/eng/1927-28/192710190977_p.%20977.pdf"]:
        ["Canada Year Book 1933 · Military forces, p. 1037","https://www66.statcan.gc.ca/eng/1933/193310811037_p.%201037.pdf"];
      R("interwar",year,"AM","Active Militia · National establishment","inf","list","Canada",
        [early?"The Non-Permanent Active Militia had 126,774 authorised posts, including 10,658 officers. The year book records 3,572 personnel in the Permanent Force.":"The Non-Permanent Active Militia had 134,751 authorised posts, including 9,029 officers. The year book records 3,771 personnel in the Permanent Force.",
          "The first three groups count non-permanent units and posts across Canada. The final groups show selected regular batteries separately."],
        [stats,rca],[
          G("Non-permanent infantry and mounted units",[
            early?"inf|list|122|122 infantry battalions|73,226 posts":"inf|list|123|123 infantry battalions|79,866 posts",
            early?"cav|list|34|34 cavalry and mounted rifle regiments|12,411 posts":"cav|list|35|35 cavalry and mounted rifle regiments|16,637 posts",
            early?"mg|list|15|15 machine gun units|6,502 posts":"mg|list|15|15 machine gun units|6,516 posts",
            ...(early?["recon|list|12|12 cyclist companies|1,416 posts"]:[])
          ]),
          G("Non-permanent artillery",[
            early?"art|list|63|63 field batteries|9,160 posts":"art|list|69|69 field batteries|9,071 posts",
            early?"art|list|12|12 medium batteries|1,449 posts":"art|list|14|14 medium batteries|2,012 posts",
            "art|list|11|11 heavy batteries",
            "aa|list|3|3 anti-aircraft sections"
          ]),
          G("Non-permanent engineers, signals and services",[
            "pioneer|list|15|15 field companies, 2 fortress companies and 7 field troops|3,421 engineer posts",
            early?"signal|list|19|19 signal companies":"signal|list|10|10 divisional signals units",
            "signal|list|2|2 fortress signal companies and 7 signal troops",
            early?"train|list|12|12 divisional trains|1,345 Army Service Corps posts":"train|list|12|12 divisional Army Service Corps units|1,286 posts",
            early?"medical|list|60|60 medical units":"medical|list|51|51 medical units"
          ]),
          G("Permanent Force · Royal Canadian Horse Artillery",[
            "horseArt|co|A|A Battery|Kingston"+(early?"":" · mechanised in 1930"),
            "horseArt|co|B|B Battery|Kingston"+(early?"":" · mechanised in 1930"),
            "horseArt|co|C|C Battery|Winnipeg · horse-drawn"
          ],"horseArt","brigade","RHA"),
          G("Permanent Force · Medium artillery",[
            "art|co|3|3rd Medium Battery|Kingston · "+(early?"horse-drawn":"four Leyland tractors issued in 1929 to tow 60-pounders")
          ])
        ]);
    }

  }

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

  R("interwar",1937,"AM","Active Militia · Reorganisation by arm","inf","list","Canada",
    "The League of Nations recorded 11 military areas in July. The non-permanent infantry total of 91 battalions includes six with the tank role. The permanent squadrons and batteries below belong to a separate regular force.",
    [["League of Nations · Canada, July 1937, pp. 220–221","https://deriv.nls.uk/dcn23/1952/8738/195287389.23.pdf#page=230"],
     ["Royal Canadian Artillery · The inter-war period","https://rca-arc.org/part0130-the-inter-war-period/"]],[
      G("Non-Permanent Active Militia · Brigades",[
        "inf|list|19|19 infantry brigades|59 rifle, 26 machine gun and 6 tank battalions in the infantry arm",
        "cav|list|5|5 cavalry brigades|20 cavalry and armoured car regiments in the cavalry arm",
        "mg|list|2|2 motor machine gun brigades",
        "art|list|27|27 field artillery brigades|109 field batteries",
        "art|list|6|6 medium artillery brigades|21 medium batteries",
        "heavy|list|2|2 coast artillery brigades|10 heavy batteries",
        "aa|list|5|4 anti-aircraft batteries and 1 light anti-aircraft battery"
      ]),
      G("Non-permanent engineers and signals",[
        "pioneer|list|17|17 field companies and 1 field squadron",
        "pioneer|list|6|6 field park companies and 9 army troops companies",
        "pioneer|list|2|2 fortress, 2 anti-aircraft and 2 corps survey companies",
        "pioneer|list|2|1 electrical and mechanical company and 1 workshop and park company",
        "signal|list|2|2 corps, 4 divisional and 7 district signals units",
        "signal|list|9|7 cavalry and 2 armoured car signal troops",
        "signal|list|2|2 fortress signal companies and 10 specialist sections"
      ]),
      G("Permanent Force · Cavalry and infantry",[
        "cav|bn|RCD|Royal Canadian Dragoons|Headquarters and two squadrons||2",
        "cav|bn|LSH|Lord Strathcona’s Horse (Royal Canadians)|Headquarters and two squadrons||2",
        "inf|list|7|Seven companies across three infantry regiments"
      ]),
      G("Permanent Force · Artillery and engineers",[
        "horseArt|co|A|A Battery, RCHA|Kingston",
        "horseArt|co|B|B Battery, RCHA|Kingston",
        "horseArt|co|C|C Battery, RCHA|Winnipeg",
        "art|co|3|3rd Medium Battery|Kingston",
        "aa|co|4|4th Anti-Aircraft Battery|Kingston · four 3-inch guns",
        "heavy|list|3|Coast artillery headquarters and three heavy batteries",
        "pioneer|list|1|One field company and 14 detachments|The field company had a headquarters and two sections."
      ])
    ],"July 1937");

  // Militia districts at home, distinct from the brigades of the overseas force.
  // Match the district titles and dates exactly for directory.js cross-links.
  {
    const date="3 September 1939";
    const source=page=>["George Nafziger · Canadian Army, 3 September 1939","https://www.generalstaff.org/NAF/Pt_I_1939-1940/939bibd.pdf#page="+page];
    const districts=[];
    const ord=n=>n+([11,12,13].includes(n%100)?"th":({1:"st",2:"nd",3:"rd"}[n%10]||"th"));
    const district=(n,hq,region,page,groups)=>districts.push({n,hq,region,page,groups,title:"Military District No. "+n+" · "+hq});
    const brigade=(n,hq,units,kind="inf")=>G(ord(n)+(kind==="cav"?" Cavalry":" Infantry")+" Brigade · "+hq,units,kind,"brigade",String(n));
    const infantry=(short,title,station,kind="inf")=>({kind,level:"bn",short,title,station,companies:4});
    const mg=(short,title,station)=>infantry(short,title+" (MG)",station,"mg");
    const tank=(short,title,station)=>"armor|list|"+short+"|"+title+" (Tank)|"+station+" · attached";
    const cavalry=(short,title,station)=>"cav|list|"+short+"|"+title+"|"+station;
    const regular=(n,...units)=>G("Permanent Force",[
      ...units,
      "pioneer|list|"+n+"|No. "+n+" Detachment, Royal Canadian Engineers",
      ...(n===11?[]:["signal|list|"+n+"|No. "+n+" Detachment, Royal Canadian Corps of Signals"])
    ]);
    const engineers=(...units)=>G("Militia engineers and signals",units);
    // Each line groups named batteries sharing a station and type.
    const guns=(name,rows)=>G(name,rows.flatMap(([numbers,station,type="Field",kind="art"])=>
      numbers.split(" ").map(short=>({short,station,kind,level:kind==="support"?"list":"co",title:ord(+short)+" "+type+" Battery"}))));
    const field=(n,hq,rows)=>guns(ord(n)+" Field Brigade, RCA · "+hq,rows);
    const medium=(n,hq,rows)=>guns(ord(n)+" Medium Brigade, RCA · "+hq,rows);
    const coast=(n,hq,heavy,lights)=>guns(ord(n)+" Coast Brigade, RCA · "+hq,[
      ...heavy.map(([nos,town])=>[nos,town,"Heavy","heavy"]),
      ...(lights?[ [lights[0],lights[1],"Searchlight","support"] ]:[])
    ]);

    district(1,"London","Southwestern Ontario",1,[
      regular(1,"hq|list|RCR|The Royal Canadian Regiment · Headquarters|London","inf|co|C|C Company, RCR|London"),
      brigade(1,"London",[
        infantry("Elg","Elgin Regiment","St. Thomas · D Company at Aylmer"),
        infantry("ES","Essex Scottish","Windsor"),
        infantry("MH","Middlesex and Huron Regiment","Strathroy · B at London, C at Goderich, D at Seaforth"),
        mg("Kt","Kent Regiment","Chatham"),
        mg("CF","Canadian Fusiliers (City of London Regiment)","London · attached"),
        tank("Ex","Essex Regiment","Windsor")
      ]),
      brigade(2,"Kitchener",[
        infantry("HLI","Highland Light Infantry of Canada","Galt · D at Preston"),
        infantry("Ox","Oxford Rifles","Woodstock · D at Ingersoll"),
        infantry("SF","Scots Fusiliers of Canada","Kitchener"),
        mg("Per","Perth Regiment","Stratford · D at St. Marys")
      ]),
      G("District cavalry",[cavalry("1","1st Hussars","London")]),
      field(7,"London",[["12 55","London"],["26","Sarnia"],["48","Watford","Howitzer"]]),
      field(11,"Guelph",[["16 43 63","Guelph"],["29","Guelph","Howitzer"]]),
      field(21,"Listowel",[["97","Walkerton","Howitzer"],["98","Port Elgin"],["99","Wingham"],["100","Listowel"]]),
      engineers("pioneer|co|7|7th Field Company|London","pioneer|co|11|11th (Lambton) Field Company|Sarnia",
        "pioneer|co|1|1st (Lambton) Field Park Company|Sarnia","pioneer|co|1|1st Army Troops Company|London",
        "signal|list|1|No. 1 District Signals|London","signal|list|1|No. 1 Tank Battalion Signal Section|Windsor")
    ]);

    district(2,"Toronto","Central and northern Ontario",2,[
      regular(2,"inf|co|B|B Company, Royal Canadian Regiment|Toronto",
        "cav|list|RCD|Royal Canadian Dragoons · HQ and B Squadron|Toronto",
        "armor|list|AFV|Canadian Armoured Fighting Vehicle Training Centre|Camp Borden"),
      brigade(1,"Toronto",[
        cavalry("GG","Governor General’s Horse Guards","Toronto"),
        cavalry("2/10","2nd/10th Dragoons","Hamilton · A at St. Catharines, C at Brantford")
      ],"cav"),
      brigade(4,"Hamilton",[
        infantry("DH","Dufferin and Haldimand Rifles of Canada","Brantford · HQ Company at Dunnville, C at Paris, D at Hagersville"),
        infantry("LW","Lincoln and Welland Regiment","St. Catharines · A and B at Niagara Falls, C at Fort Erie"),
        infantry("RH","Royal Hamilton Light Infantry (Wentworth Regiment)","Hamilton"),
        mg("AS","Argyll and Sutherland Highlanders of Canada (Princess Louise’s)","Hamilton")
      ]),
      brigade(5,"Barrie",[
        infantry("Alg","Algonquin Regiment","North Bay · HQ Company at Haileybury, A at Parry Sound, C at Kirkland Lake, D at Timmins"),
        infantry("GS","Grey and Simcoe Foresters","Owen Sound · HQ Company at Barrie, B at Meaford, C at Orillia"),
        infantry("LS","Lorne Scots (Peel, Dufferin and Halton Regiment)","Brampton · B at Oakville, C at Milton, D at Orangeville"),
        mg("SS","Sault Ste. Marie and Sudbury Regiment","Sault Ste. Marie · C and D at Sudbury"),
        tank("Ont","Ontario Regiment","Oshawa · D at Whitby")
      ]),
      brigade(6,"Toronto",[
        infantry("48","48th Highlanders of Canada","Toronto"),
        infantry("QOR","Queen’s Own Rifles of Canada","Toronto"),
        infantry("RRC","Royal Regiment of Canada","Toronto"),
        mg("Ir","Irish Regiment of Canada","Toronto"),
        mg("QYR","Queen’s York Rangers (1st American Regiment)","Toronto · attached"),
        mg("TS","Toronto Scottish Regiment","Toronto · attached")
      ]),
      field(3,"Toronto · 7th (Toronto) Regiment",[["9","Toronto","Howitzer"],["15 30 53","Toronto"]]),
      medium(4,"Toronto · 7th (Toronto) Regiment",[["21","Toronto","Medium"],["23 24 25","Toronto","Medium Howitzer"]]),
      field(8,"Hamilton",[["10","St. Catharines"],["11 40","Hamilton"],["54","Hamilton","Howitzer"]]),
      field(25,"Simcoe · Norfolk",[["41","Simcoe"],["46","Simcoe","Howitzer"],["42","Delhi"],["33","Port Rowan"]]),
      guns("Independent field batteries",[["69","Brantford"],["102","Dundas"]]),
      engineers("pioneer|co|2|2nd Field Company|Toronto","pioneer|co|8|8th Field Company|Toronto",
        "pioneer|co|18|18th Field Company|Toronto","pioneer|co|2|2nd Field Park Company|Toronto",
        "pioneer|co|2|2nd Army Troops Company|North Bay","pioneer|co|1|1st Field Squadron|Hamilton",
        "pioneer|co|2|2nd Corps Field Survey Company|Toronto","signal|list|A|A Corps Signals|Companies 1 and 2 at Toronto, 3 at Hamilton",
        "signal|list|B|B Troop, Cavalry Signals|Barrie","signal|list|2|2nd Divisional Signals|Toronto",
        "signal|list|2|No. 2 Tank Battalion and No. 2 RCAF Wing signal sections|Toronto")
    ]);

    district(3,"Kingston","Eastern Ontario and the Ottawa Valley",3,[
      regular(3,"hq|list|RCA|Royal Canadian Artillery headquarters|Kingston",
        "hq|list|RHA|Royal Canadian Horse Artillery headquarters|Kingston",
        "horseArt|co|A|A Battery, RCHA|Kingston","horseArt|co|B|B Battery, RCHA|Kingston",
        "art|co|3|3rd Medium Battery|Kingston","aa|co|4|4th Anti-Aircraft Battery|Kingston",
        "pioneer|list|RCE|Royal Canadian Engineers headquarters|Ottawa · No. 8 Detachment at Petawawa, No. 9 and Survey Detachment at Ottawa",
        "signal|list|Sig|Royal Canadian Corps of Signals headquarters|Ottawa · No. 9 Detachment at Ottawa, training centre at Barriefield"),
      brigade(8,"Ottawa",[
        infantry("GG","Governor General’s Foot Guards","Ottawa","guards"),
        infantry("LR","Lanark and Renfrew Scottish","Perth · HQ Company at Renfrew, A at Pembroke, B at Arnprior, C at Smiths Falls"),
        infantry("Hull","Le Régiment de Hull","Hull"),
        mg("CH","Cameron Highlanders of Ottawa","Ottawa"),
        infantry("BR","Brockville Rifles","Brockville · attached")
      ]),
      brigade(9,"Kingston",[
        infantry("SDG","Stormont, Dundas and Glengarry Highlanders","Cornwall · A at Berwick, D at Alexandria"),
        infantry("HPE","Hastings and Prince Edward Regiment","Trenton · HQ Company, C and D at Picton, B at Madoc"),
        infantry("Mid","Midland Regiment (Northumberland and Durham)","Cobourg · B at Campbellford, C at Millbrook, D at Orono"),
        mg("PW","Princess of Wales’s Own Regiment","Kingston"),
        mg("PWR","Prince of Wales’s Rangers (Peterborough Regiment)","Peterborough · attached"),
        tank("AL","Argyll Light Infantry","Belleville")
      ]),
      G("District cavalry",[cavalry("4","4th Princess Louise Dragoon Guards","Ottawa · C at Prescott")]),
      field(1,"Ottawa",[["1 25 51","Ottawa"],["2","Ottawa","Howitzer"]]),
      field(4,"Cobourg",[["4","Peterborough"],["14","Cobourg"],["45","Lindsay","Howitzer"],["56","Lindsay"],["22","Cobourg · attached","Medium"]]),
      field(9,"Kingston",[["3","Gananoque"],["32","Kingston"],["34","Belleville"],["47","Napanee","Howitzer"]]),
      engineers("pioneer|co|3|3rd Field Company|Ottawa","pioneer|co|5|5th Field Company|Ottawa",
        "pioneer|co|3|3rd Army Troops Company|Ottawa","pioneer|co|1|1st Corps Field Survey Company|Ottawa",
        "pioneer|co|1|1st Electrical and Mechanical Company|Peterborough","signal|list|A|A Troop, Cavalry Signals|Kingston",
        "signal|list|3|3rd Divisional Signals|Ottawa","signal|list|3|No. 3 Tank Battalion Signal Section|Belleville")
    ]);

    district(4,"Montréal","Western Québec",5,[
      regular(4,"inf|co|D|D Company, Royal Canadian Regiment|Saint-Jean","cav|list|A|A Squadron, Royal Canadian Dragoons|Saint-Jean"),
      brigade(3,"Montréal",[
        cavalry("6","6th Duke of Connaught’s Royal Canadian Hussars","Montréal · armoured cars"),
        cavalry("17","17th Duke of York’s Royal Canadian Hussars","Montréal")
      ],"cav"),
      brigade(10,"Sherbrooke",[
        infantry("FS","Les Fusiliers de Sherbrooke","Sherbrooke"),
        infantry("SH","Le Régiment de Saint-Hyacinthe","Saint-Hyacinthe"),
        mg("Sh","Sherbrooke Regiment","Sherbrooke"),
        tank("TR","Three Rivers Regiment","Trois-Rivières")
      ]),
      brigade(11,"Montréal",[
        infantry("Jol","Le Régiment de Joliette","Joliette · C at Shawinigan Falls, D at Lachute"),
        infantry("Mais","Le Régiment de Maisonneuve","Montréal"),
        infantry("FMR","Les Fusiliers Mont-Royal","Montréal"),
        mg("Ch","Le Régiment de Châteauguay","Saint-Lambert · D at Saint-Jean")
      ]),
      brigade(12,"Montréal",[
        infantry("1","1st Battalion, Black Watch (Royal Highland Regiment) of Canada","Montréal"),
        infantry("2","2nd Battalion, Black Watch (Royal Highland Regiment) of Canada","Montréal"),
        infantry("VR","Victoria Rifles of Canada","Montréal"),
        mg("RM","Royal Montreal Regiment","Westmount"),
        infantry("CGG","Canadian Grenadier Guards","Montréal","guards")
      ]),
      field(2,"Montréal · 2nd (Montreal) Regiment",[["5","Westmount"],["7 66","Montréal"],["27","Montréal","Howitzer"]]),
      medium(2,"Montréal · 2nd (Montreal) Regiment",[["1","Montréal","Medium"],["3 7 10","Montréal","Medium Howitzer"]]),
      G("2nd (Montreal) Regiment, RCA · Other units",["aa|co|5|5th Anti-Aircraft Battery|Montréal","pioneer|co|2|2nd Survey Company|Montréal"]),
      field(6,"Sherbrooke",[["24","Granby"],["35","Sherbrooke","Howitzer"],["79","Montréal"],["81","Shawinigan Falls"]]),
      field(27,"Coaticook",[["72","Coaticook"],["73","Magog","Howitzer"],["74","Stanstead"],["75","Cowansville"]]),
      engineers("pioneer|co|4|4th Field Company|Montréal","pioneer|co|16|16th Field Company|Montréal",
        "pioneer|co|19|19th Field Company|Drummondville","pioneer|co|3|3rd Field Park Company|Drummondville",
        "pioneer|co|4|4th Army Troops Company|Victoriaville","signal|list|B|B Corps Signals|Companies 1, 2 and 3 at Montréal",
        "signal|list|F|F Group, Cavalry Signals|Montréal","signal|list|4|4th Divisional Signals|Montréal",
        "signal|list|11|No. 11 Cable and No. 4 RCAF Wing signal sections|Montréal",
        "signal|list|4|No. 4 Tank Battalion Signal Section|Trois-Rivières")
    ]);

    district(5,"Québec","Eastern Québec",6,[
      regular(5,"inf|list|22|Royal 22e Régiment|Québec"),
      brigade(13,"Québec",[
        infantry("FSL","Les Fusiliers du Saint-Laurent","Rimouski · A at Rivière-du-Loup, C at Mont-Joli"),
        infantry("Mon","Le Régiment de Montmagny","Montmagny · B at Saint-Jean-Port-Joli, C at Sainte-Anne-de-la-Pocatière, D at Saint-Charles-de-Bellechasse"),
        infantry("Sag","Le Régiment du Saguenay","Chicoutimi · B at Grande-Baie, C at Kénogami, D at Arvida"),
        mg("Cha","Le Régiment de la Chaudière","Lac-Mégantic · HQ Company and A at Sainte-Marie-de-Beauce, C at Plessisville, D at East Broughton")
      ]),
      brigade(15,"Québec",[
        infantry("Lév","Le Régiment de Lévis","Lévis"),
        infantry("RR","Royal Rifles of Canada","Québec"),
        infantry("VQ","Les Voltigeurs de Québec","Québec"),
        mg("Qc","Le Régiment de Québec","Beauport")
      ]),
      G("District cavalry",[cavalry("7/11","7th/11th Hussars","Bury · HQ Squadron at Cookshire, A at Danville, B at Richmond, C at Bishopton")]),
      field(13,"Québec",[["57 94","Québec"],["82","Gaspé"]]),
      medium(6,"Lévis",[["57","Québec","Medium Howitzer"],["58","Lévis","Medium Howitzer"],["59","Lévis · attached","Heavy","heavy"]]),
      guns("District air defence",[["3","Lévis","Anti-Aircraft","aa"]]),
      engineers("pioneer|co|15|15th Field Company|Thetford Mines","pioneer|co|5|5th Army Troops Company|Thetford Mines",
        "signal|list|5|No. 5 District Signals|Québec · C Troop, Cavalry Signals attached")
    ]);

    district(6,"Halifax","Nova Scotia and Prince Edward Island",7,[
      regular(6,"inf|co|A|A Company, Royal Canadian Regiment|Halifax",
        "pioneer|co|1|1st Field Company, RCE|At Victoriaville en route from Petawawa to Halifax",
        "hq|list|RCA|Halifax artillery headquarters|Halifax","heavy|co|1|1st Heavy Battery|Halifax",
        "heavy|co|2|2nd Heavy Battery|Halifax","signal|list|E|Eastern Fortress Establishment|Halifax"),
      brigade(17,"Halifax",[
        infantry("HR","Halifax Rifles","Halifax"),
        infantry("WN","West Nova Scotia Regiment","Bridgewater · A at Lunenburg, B at Annapolis, C at Middleton"),
        mg("PL","Princess Louise Fusiliers","Halifax · D at Dartmouth")
      ]),
      brigade(18,"Halifax",[
        infantry("CB","Cape Breton Highlanders","Sydney · A at Baddeck, C at New Waterford, D at Glace Bay"),
        infantry("PH","Pictou Highlanders","Stellarton · A at Pictou, B at Westville, D at New Glasgow"),
        infantry("PEI","Prince Edward Island Highlanders","Charlottetown · B at New Wiltshire, C at Summerside, D at Montague"),
        mg("NN","North Nova Scotia Highlanders","Amherst · A and C at Truro, D at New Glasgow")
      ]),
      G("District cavalry",[cavalry("PEI","Prince Edward Island Light Horse","Charlottetown · B at Summerside, C at Montague")]),
      field(14,"Yarmouth",[["52","Weymouth"],["87","Kentville"],["88","Windsor"]]),
      medium(1,"Charlottetown",[["2 8","Charlottetown","Medium Howitzer"]]),
      coast(1,"Halifax",[["51 52 53","Halifax"]],["10","Halifax"]),
      coast(16,"Sydney",[["6","Sydney"],["36","Sydney Mines"],["86","Antigonish"]],["9","Glace Bay · attached"]),
      guns("Other district batteries",[["9","Halifax","Heavy Howitzer","heavy"],["1","Halifax","Anti-Aircraft","aa"],
        ["6","Yarmouth","Anti-Aircraft","aa"],["7","Stellarton","Anti-Aircraft","aa"]]),
      engineers("pioneer|co|2|2nd Fortress (Electrical and Mechanical) Company|Halifax",
        "pioneer|co|3|3rd Fortress (Electrical and Mechanical) Company|Sydney",
        "signal|list|6|No. 6 District Signals|Charlottetown","signal|co|5|No. 5 Fortress Signal Company|Glace Bay",
        "signal|co|6|No. 6 Fortress Signal Company|Halifax")
    ]);

    district(7,"Saint John","New Brunswick",9,[
      regular(7),
      brigade(16,"Saint John",[
        infantry("CY","Carleton and York Regiment","St. Stephen · HQ Company and B at Woodstock, A at Fredericton, D at Edmundston"),
        infantry("NB","New Brunswick Rangers","Sussex · A at Clifton, C at Moncton, D at Salisbury"),
        infantry("NS","North Shore (New Brunswick) Regiment","Newcastle · HQ Company and A at Chatham, C at Campbellton, D at Bathurst"),
        mg("SJ","Saint John Fusiliers","Saint John"),
        tank("NB","New Brunswick Regiment","Moncton")
      ]),
      G("District cavalry",[cavalry("8","8th Princess Louise’s New Brunswick Hussars","Hampton · A at Sussex, B at Springfield, C at Sackville")]),
      field(12,"Fredericton",[["89","Woodstock"],["90","Fredericton","Howitzer"],["104","Fredericton"],["105","St. George"]]),
      field(23,"Moncton",[["8","Moncton"],["28","Newcastle"],["103","Campbellton"]]),
      coast(3,"Saint John · Loyal Company of Artillery",[["15 4","Saint John"]],["1","Saint John · attached"]),
      guns("District air defence",[["8","Saint John","Anti-Aircraft","aa"]]),
      engineers("pioneer|co|1|1st (Brighton) Fortress Company|Saint John · electrical and mechanical",
        "signal|list|7|No. 7 District Signals|Saint John","signal|list|7|No. 7 Tank Battalion Signal Section|Moncton",
        "signal|co|4|No. 4 Fortress Signal Company|Saint John")
    ]);

    district(10,"Winnipeg","Manitoba and northwestern Ontario",10,[
      regular(10,"hq|list|PPL|Princess Patricia’s Canadian Light Infantry headquarters|Winnipeg",
        "inf|co|A|A Company, PPCLI|Winnipeg","cav|list|A|A Squadron, Lord Strathcona’s Horse (Royal Canadians)|Winnipeg",
        "horseArt|co|C|C Battery, Royal Canadian Horse Artillery|Winnipeg"),
      brigade(4,"Winnipeg",[
        cavalry("12","12th Manitoba Dragoons","Virden · B at Souris, C at Minnedosa"),
        cavalry("MMR","Manitoba Mounted Rifles","Portage la Prairie · A at Manitou, B at Altamont"),
        cavalry("FG","Fort Garry Horse","Winnipeg · B at Gunton, C at Dauphin"),
        "recon|list|2|2nd Armoured Car Regiment|Winnipeg · attached"
      ],"cav"),
      brigade(7,"Winnipeg",[
        infantry("Cam","Queen’s Own Cameron Highlanders of Canada","Winnipeg"),
        infantry("RWR","Royal Winnipeg Rifles","Winnipeg"),
        mg("WG","Winnipeg Grenadiers","Winnipeg"),
        mg("WLI","Winnipeg Light Infantry","Winnipeg"),
        infantry("LS","Lake Superior Regiment","Port Arthur · C and D at Fort William")
      ]),
      field(5,"Winnipeg",[["13 17 19","Winnipeg"],["38","Winnipeg","Howitzer"]]),
      field(26,"Brandon",[["37","Portage la Prairie"],["59 70","Brandon"],["71","Brandon","Howitzer"]]),
      medium(7,"Winnipeg",[["11","Winnipeg","Medium Howitzer"],["17","Fort Frances","Medium Howitzer"],
        ["18","Port Arthur","Medium"],["16","Kenora","Medium Howitzer"]]),
      engineers("pioneer|co|12|12th Field Company|Winnipeg","pioneer|co|7|7th Army Troops Company|Winnipeg",
        "pioneer|co|1|1st Workshop and Park Company|Winnipeg","signal|list|10|No. 10 District Signals|Winnipeg",
        "signal|list|G|G Troop, Cavalry Signals|Winnipeg","signal|list|8|No. 8 Wireless Section|Winnipeg",
        "signal|list|7/8|Nos. 7 and 8 Construction Sections|Port Arthur")
    ]);

    district(11,"Vancouver","British Columbia and Yukon",11,[
      regular(11,"inf|co|B|B Company, Princess Patricia’s Canadian Light Infantry|Esquimalt",
        "heavy|co|5|5th Heavy Battery|Esquimalt","signal|list|W|Western Fortress Establishment|Victoria"),
      brigade(14,"Vancouver",[
        infantry("BC","British Columbia Regiment (Duke of Connaught’s Own Rifles)","Vancouver"),
        infantry("IF","Irish Fusiliers of Canada (The Vancouver Regiment)","Vancouver"),
        infantry("Sea","Seaforth Highlanders of Canada","Vancouver"),
        mg("Wes","Westminster Regiment","New Westminster · C at Mission, D at Chilliwack"),
        infantry("1","1st Battalion, Canadian Scottish Regiment","Victoria"),
        mg("2","2nd Battalion, Canadian Scottish Regiment","Nanaimo · A at Duncan, C at Courtenay, D at Saanich"),
        infantry("RMR","Rocky Mountain Rangers","Kamloops · HQ Company and B at Salmon Arm, C at Armstrong, D at Revelstoke")
      ]),
      G("District cavalry",[cavalry("BC","British Columbia Dragoons","Kelowna · A at Vernon, C at Penticton")]),
      field(24,"Cranbrook · Kootenay",[["107","Cranbrook"],["111","Nelson"],["109","Trail"],["108","Kimberley","Howitzer"]]),
      coast(5,"Victoria",[["55 56 60","Victoria"]],["17","Esquimalt · attached"]),
      coast(15,"Vancouver",[["31 58 85","Vancouver"]]),
      guns("1st Anti-Aircraft Regiment · Vancouver",[["9 10 11","Vancouver","Anti-Aircraft","aa"]]),
      G("1st Searchlight Regiment · Vancouver",[
        "support|list|1|1st Searchlight Battery|Vancouver",
        "support|list|2|2nd Searchlight Battery|Prince Rupert · attached",
        "support|list|3|3rd Searchlight Battery|Vancouver"
      ]),
      guns("Independent district batteries",[["62","Duncan","Howitzer"],["102","Prince Rupert","Heavy","heavy"],["2","Victoria","Anti-Aircraft","aa"]]),
      engineers("pioneer|co|6|6th Field Company|North Vancouver",
        "pioneer|co|4|4th Fortress (Electrical and Mechanical) Company|Sections 1 and 2 at Vancouver, 3 at Victoria",
        "signal|list|11|11th Divisional Signals|Vancouver","signal|co|9|No. 9 Fortress Signal Company|Vancouver",
        "signal|co|10|No. 10 Fortress Signal Company|Vancouver","signal|co|11|No. 11 Fortress Signal Company|Victoria")
    ]);

    district(12,"Regina","Saskatchewan",12,[
      regular(12),
      brigade(7,"Regina",[
        cavalry("14","14th Light Horse","Climax · HQ Squadron at Shaunavon, A at Maple Creek, B at Swift Current"),
        cavalry("16/22","16th/22nd Saskatchewan Horse","Lloydminster · A at Yorkton, B at Saltcoats, C at Lashburn")
      ],"cav"),
      brigade(19,"Regina",[
        infantry("PAB","Prince Albert and Battleford Volunteers","North Battleford · HQ Company and A at Prince Albert, B at Shellbrook, D at Battleford"),
        infantry("RR","Regina Rifle Regiment","Regina"),
        infantry("SS","South Saskatchewan Regiment","Estevan · HQ Company and A at Weyburn, C at Assiniboia, D at Oxbow"),
        mg("KO","King’s Own Rifles of Canada","Moose Jaw"),
        mg("SLI","Saskatoon Light Infantry","Saskatoon · C at Melfort · attached")
      ]),
      field(10,"Regina",[["18","Regina"],["113","Regina","Howitzer"],["60","Aneroid"],["77","Moose Jaw"]]),
      field(17,"Saskatoon",[["21","Saskatoon","Howitzer"],["44","Prince Albert"],["64","Yorkton"],
        ["67","Rosetown"],["1","Canora · attached","Light Anti-Aircraft","aa"]]),
      field(22,"Moosomin · Assiniboia",[["65","Grenfell"],["76","Indian Head"],["101","Moosomin"],["110","Broadview","Howitzer"]]),
      engineers("pioneer|co|14|14th Field Company|Regina","pioneer|co|5|5th Field Park Company|Prince Albert",
        "pioneer|co|8|8th Army Troops Company|Saskatoon","signal|list|12|No. 12 District Signals|Saskatoon · No. 11 Wireless Section attached",
        "signal|list|D|D Troop, Cavalry Signals|Swift Current")
    ]);

    district(13,"Calgary","Alberta and Mackenzie",13,[
      regular(13,"cav|list|LSH|Lord Strathcona’s Horse (Royal Canadians) · HQ and B Squadron|Calgary",
        "signal|list|NW|Northwest Detachment, Royal Canadian Corps of Signals|Edmonton"),
      brigade(2,"Chauvin",[
        cavalry("15","15th Alberta Light Horse","Calgary · HQ Squadron at High River, A at Innisfail, B at Claresholm, C at Pincher Creek"),
        cavalry("19","19th Alberta Dragoons","Edmonton · HQ Squadron at Westlock, A at Chauvin, B at South Edmonton, C at Vegreville")
      ],"cav"),
      brigade(3,"Calgary",[
        infantry("CH","Calgary Highlanders","Calgary"),
        infantry("Ed","Edmonton Regiment","Edmonton"),
        infantry("SA","South Alberta Regiment","Medicine Hat · C at Redcliff"),
        mg("EF","Edmonton Fusiliers","Edmonton · D at Wetaskiwin"),
        tank("Cal","Calgary Regiment","Calgary")
      ]),
      field(18,"Lethbridge",[["112 20 39","Lethbridge"],["93","Macleod","Howitzer"]]),
      field(19,"Calgary",[["22","Gleichen"],["23","Calgary","Howitzer"],["91 95","Calgary"]]),
      field(20,"Edmonton",[["61 96","Edmonton"],["92","Edmonton","Howitzer"],["78","Red Deer"]]),
      engineers("pioneer|co|13|13th Field Company|Calgary","pioneer|co|6|6th Field Park Company|Lethbridge",
        "pioneer|co|9|9th Army Troops Company|Edmonton","signal|list|13|No. 13 District Signals|Calgary · No. 9 Construction Section attached",
        "signal|list|E|E Troop, Cavalry Signals|Edmonton")
    ]);

    const region=(name,ids)=>G(name,districts.filter(d=>ids.includes(d.n)).map(d=>({
      kind:"hq",level:"list",short:String(d.n),title:d.title,station:d.region,
      note:d.groups.filter(g=>g.level==="brigade").map(g=>g.title.split(" · ")[0]).join(", ")
    })));
    R("interwar",1939,"MD","Canadian Militia · Home military districts","hq","list","Canada",
      ["The 11 districts administered units across Canada. Follow a district to see its Permanent Force stations and Non-Permanent Active Militia brigades. The district numbers skip 8 and 9.",
       "These are home assignments on 3 September. The overseas force drew units from several districts and formed its own brigades."],
      [source(1)],[
        region("Ontario and the Ottawa Valley",[1,2,3]),
        region("Québec and the Maritimes",[4,5,6,7]),
        region("Western Canada and the North",[10,11,12,13])
      ],date);
    for(const d of districts){
      R("interwar",1939,String(d.n),d.title,"hq","list",d.region,
        ["District headquarters at "+d.hq+". The Permanent Force appears first, followed by the local militia. The roster covers combat units, engineers and signals. It omits university training contingents.",
         "Company and squadron letters in the station notes identify detachments recorded away from headquarters. MG indicates a machine gun unit. The diagrams illustrate organisation and do not give actual strength or equipment on hand."],
        [source(d.page)],d.groups,date);
    }
  }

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

  // National Defence, AHQ Report 57, paras 34–44. The section totals include leaders.
  const tableSource=page=>["Canadian Army Historical Section · Report 57, pp. 17–20 · infantry establishments",
    "https://www.canada.ca/content/dam/themes/defence/caf/militaryhistory/dhh/reports/ahq-reports/ahq057.pdf#page="+page];
  function warTable(year,date,title,page,officers,otherRanks,companies,strength,platoon,section,change){
    const first=year===1939,final=year===1944,commands=year<=1940?[6,5,5]:Array(3).fill(platoon-3*section);
    const headquarters=strength-commands.reduce((sum,n)=>sum+n,0)-9*section;
    const total=officers+otherRanks;
    const attached=[];
    function staff(left,name,officers,otherRanks,note){
      attached.push({kind:left==="S"?"support":"hq",left,name,companyRoll:left!=="B",
        roll:[["Officers",officers,"officer"],["Other ranks",otherRanks,"rifle"]],note});
    }
    if(first){
      staff("B","Battalion headquarters",4,43,"The British mobilisation table lists 47 at battalion headquarters.");
      staff("HQ","Headquarters Company",5,210,"Signals, anti-aircraft, mortar, carrier, pioneer and administrative platoons.");
    }else if(final){
      staff("B","Battalion headquarters",6,54,"The final table assigns 60 personnel to battalion headquarters.");
      staff("HQ","Headquarters Company",5,94,"Signals and administrative platoons.");
      staff("S","Support Company",7,184,"Mortar, carrier, anti-tank and pioneer platoons.");
    }else{
      const others=total-companies*strength;
      attached.push({kind:"hq",left:"HQ",name:"Battalion headquarters and supporting troops",
        roll:[["Outside the rifle companies",others,"rifle"]],
        note:"The balance of the battalion after subtracting the rifle companies. The return gives no separate strengths for these elements."});
    }
    for(let i=0;i<companies;i++){
      const left="ABCD"[i];
      attached.push({kind:"inf",left,i,name:"Rifle Company "+left,platoons:3,groups:3,hq:headquarters,
        platoonHQ:commands,sizes:Array(3).fill(section),
        note:strength+" all ranks. "+headquarters+" at company headquarters. "+
          (year===1940?"The chart illustrates a gain of three men per section, using the earlier distribution of headquarters personnel.":first?"One officer led 29 other ranks. Two warrant officers led the other platoons of 29 each. The order here is illustrative.":
            "Each platoon has "+platoon+" personnel, including three sections of "+section+".")});
    }
    const table={attached,battalions:[]};
    const unit={kind:"inf",short:"R",level:"bn",title:"Infantry (rifle) battalion",establishment:table,
      note:total+" all ranks · "+companies+" rifle companies of "+strength};
    R("world-war-ii",year,"WE","Rifle battalion · "+title,"inf","bn","Canadian Army · war establishment",
      [change,"The table authorises "+officers+" officers and "+otherRanks+" other ranks. Company letters and platoon numbers indicate positions in the chart."],
      [tableSource(page)],[G("Battalion organisation",[unit])],date);
    return table;
  }
  warTable(1939,"6 September 1939","Mobilisation",19,21,641,4,100,29,8,
    "The Canadian battalions mobilised on the British table. Its totals exclude the extra Canadian paymaster and batman and the six pipers allowed to Scottish and Irish battalions.");
  warTable(1940,"May 1940","Larger rifle sections",19,33,753,4,127,39,11,
    "In March each section gained three privates. In May officers replaced the warrant officers who had led platoons. The company figures carry forward the March increase of 27 per company. The battalion total includes Canadian pay personnel.");
  warTable(1941,"1 August 1941","Canadian establishment",20,32,767,4,124,37,10,
    "The Canadian table introduced ten-man sections. Each had a corporal and nine privates.");
  warTable(1942,"3 September 1942","Support wing",20,37,782,4,115,34,9,
    "A support wing brought the carrier, mortar, anti-tank and pioneer platoons together. Rifle sections fell to nine men.");
  warTable(1943,"31 January 1943","Three rifle companies",21,31,741,3,147,45,12,
    "The new table for battalions in Britain combined a headquarters company and a support company with three larger rifle companies. Each section had a corporal, a lance-corporal and ten privates.");
  const fourCompanies=warTable(1943,"27 April 1943","Fourth rifle company restored",21,37,811,4,127,37,10,
    "The 1st Canadian Infantry Division adopted the table first for Sicily. The other battalions followed in August. A further amendment made all four company commanders majors.");
  const lateTable=warTable(1944,"30 September 1944","Final wartime establishment",22,38,812,4,125,37,10,
    "The September amendment added a scout officer and seven other ranks to the normal battalion. This standard infantry division table remained in force through 1945.");
  // Apply the tables only to the ordinary rifle battalions of infantry divisions.
  for(const d of window.Century.data){
    if(d.period!=="world-war-ii"||d.level!=="division"||d.kind!=="inf"||![1944,1945].includes(d.year))continue;
    const normandy=d.year===1944;
    for(const g of d.groups)if(g.title.endsWith("Infantry Brigade")){
      for(const unit of g.units)if(unit.level==="bn"&&unit.kind==="inf")unit.establishment=normandy?fourCompanies:lateTable;
    }
    d.notes.push("Rifle battalions show the authorised "+(normandy?"848-man":"850-man")+" organisation. Strength in action varied.");
    d.sources.push(tableSource(normandy?21:22));
  }

  R("post-cold-war",1995,"UNA","UNAMIR · UN Assistance Mission for Rwanda","command","list","Rwanda",
    "The military return separates deployed troops from individual observers.",
    [["UN Security Council · S/1995/457, annex","https://digitallibrary.un.org/record/198528/files/S_1995_457-EN.pdf#page=15"]],[
      G("National contingent",[
        {kind:"inf",level:"co",short:"T",title:"Troops",roll:[["Troops",105,"soldier",1]],note:"105 personnel in the national return."},
        {kind:"command",level:"co",short:"O",title:"Military observers",roll:[["Observers",19,"officer",1]],note:"19 personnel in the national return."}
      ],"command")
    ],"31 May 1995");
  R("post-cold-war",2000,"UNT","UNTAET · UN Transitional Administration in East Timor","command","list","East Timor",
    "The return counts all military personnel including observers. The national figure does not specify their distribution among units.",
    [["UN Security Council · S/2000/738, paragraph 55","https://digitallibrary.un.org/record/419525/files/S_2000_738-EN.pdf#page=8"]],[
      G("National contingent",[
        {kind:"inf",level:"co",short:"T",title:"Troops",roll:[["All military personnel",3,"soldier",1]],note:"3 personnel in the national return."}
      ],"command")
    ],"July 2000");

  R("dominion",1901,"2","2nd Regiment, Canadian Mounted Rifles","cav","reg","South African contingent · authorised establishment",
    "Militia Order 271 authorised four squadrons. The strength return gives 26 officers, 31 non-commissioned officers and 540 rank and file. The allocation within squadrons is illustrative.",
    [["Department of Militia and Defence · Report for 1901, Militia Order 271","https://www.canada.ca/content/dam/themes/defence/caf/militaryhistory/dhh/reports/militia-reports/militia-defence-dominion-canada-report-1901-12-31.pdf#page=46"]],[
      G("Mounted squadrons",[
        "cav|co|1|Mounted squadron 1",
        "cav|co|2|Mounted squadron 2",
        "cav|co|3|Mounted squadron 3",
        "cav|co|4|Mounted squadron 4"
      ],"cav"),
      G("Authorised regimental strength",[
        {kind:"cav",level:"co",short:"597",title:"Regimental return · 597 all ranks",roll:[["Officers",26,"officer"],["NCOs",31,"rifle"],["Rank and file",540,"rifle",5]]}
      ],"cav")
    ],"29 November 1901");

  R("world-war-i",1915,"K","Kitchener’s Wood · counterattack force","inf","brigade","Gravenstafel · Ypres salient",
    "The 1st Canadian Division drew battalions and bombers from two brigades. The cards identify the battalions by their own brigade. The company diagrams illustrate their organisation.",
    [["Department of National Defence · Gravenstafel","https://www.canada.ca/en/department-national-defence/services/military-history/history-heritage/battle-honours-honorary-distinctions/gravenstafel.html"],
      ["Department of National Defence · Ypres 1915","https://www.canada.ca/en/department-national-defence/services/military-history/history-heritage/battle-honours-honorary-distinctions/ypres-1915.html"]],[
      G("2nd Canadian Infantry Brigade",[
        "inf|bn|10|10th Canadian Infantry Battalion",
        "inf|list|B|Brigade bombers"
      ],"inf"),
      G("3rd Canadian Infantry Brigade",[
        "inf|bn|16|16th Canadian Infantry Battalion",
        "inf|list|B|Brigade bombers"
      ],"inf")
    ],"22–23 April 1915");
})();
