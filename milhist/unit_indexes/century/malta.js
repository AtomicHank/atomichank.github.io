"use strict";
(()=>{
  const {R,G}=window.Century;

  R("garrison",1903,"RMA","Royal Malta Artillery · overseas service","art","reg","Fort Lascaris · British Army",
    "The regiment kept four companies in Malta and one in Egypt. Its Egyptian headquarters moved to Alexandria in January, leaving a detachment at Cairo.",
    [["Malta RAMC • Royal Malta Artillery station records","https://maltaramc.com/regmltgar/rymaltartillery.html"]],[
      G("Malta garrison",[
        "art|co|1|No. 1 Company|Fort Lascaris",
        "art|co|2|No. 2 Company|Crucifix Bastion",
        "art|co|3|No. 3 Company|Spinola Camp",
        "art|co|4|No. 4 Company|Fort St Angelo",
        "train|co|D|Depot Company|Fort Lascaris"
      ]),
      G("Egypt detachment",[
        "art|co|5|No. 5 Company|Alexandria and Cairo"
      ])
    ],"December 1903");

  R("garrison",1914,"MLT","Coastal mobilisation · Maltese troops","inf","command","Malta Command · British service",
    "Both militia battalions occupied coastal positions on 6 August. The Royal Malta Artillery added a fourth company on 6 November to take over forts from the Royal Garrison Artillery.",
    [["Malta RAMC • Royal Malta Artillery station records","https://maltaramc.com/regmltgar/rymaltartillery.html"],["Malta RAMC • Malta militia battalions","https://www.maltaramc.com/regmltgar/1rymaltmilitia.html"]],[
      G("King’s Own Royal Malta Regiment of Militia",[
        "inf|bn|1|1st Militia Battalion",
        "inf|bn|2|2nd Militia Battalion"
      ],"inf","reg","KM"),
      G("Royal Malta Artillery",[
        "art|co|1|No. 1 Company|Forts Lascaris, San Leonardo and Tigné",
        "art|co|2|No. 2 Company|Fort Binġemma",
        "art|co|3|No. 3 Company|Fort Mosta",
        "art|co|4|No. 4 Company|Tigné"
      ],"art","reg","RA")
    ],"November 1914");

  R("garrison",1918,"RMA","Royal Malta Artillery · wartime expansion","art","reg","Malta · British Army",
    "No. 5 Company joined on 25 May at Fort San Rocco. The expanded establishment called for 800 officers and men.",
    [["Malta RAMC • Royal Malta Artillery station records","https://maltaramc.com/regmltgar/rymaltartillery.html"]],[
      G("Coastal positions",[
        "art|co|1|No. 1 Company|Forts Lascaris, San Leonardo and Tigné",
        "art|co|2|No. 2 Company|Fort Binġemma · regimental headquarters attached",
        "art|co|3|No. 3 Company|Fort Mosta",
        "art|co|4|No. 4 Company|Tigné",
        "art|co|5|No. 5 Company|Fort San Rocco"
      ])
    ],"May 1918");

  R("garrison",1931,"KM","King’s Own Malta Regiment","inf","reg","Malta · British establishment",
    "The regiment re-formed with a single infantry battalion ten years after disbandment of the militia regiment.",
    [["Times of Malta • King’s Own Malta Regiment","https://timesofmalta.com/article/which-kings-own-regiment.116523"],["Vassallo History • Malta’s armed forces","https://vassallohistory.wordpress.com/armed-forces/"]],[
      G("Infantry",[
        "inf|bn|1|1st Battalion, King’s Own Malta Regiment"
      ])
    ]);

  R("world-war-ii",1940,"RMA","Royal Malta Artillery · initial defences","art","command","Malta Command · coast and air defence",
    "When Italy entered the war in June 1940, Maltese gunners manned the harbour defences, heavy anti-aircraft guns and searchlights.",
    [["The Royal Artillery 1939–45 • 1st Heavy Regiment","https://ra39-45.co.uk/units/royal-malta-artillery-regiments/1-heavy-regiment-royal-malta-artillery"],["The Royal Artillery 1939–45 • 2nd Heavy Anti-Aircraft Regiment","https://ra39-45.co.uk/units/royal-malta-artillery-regiments/2-heavy-anti-aircraft-regiment-royal-malta-artillery"],["The Royal Artillery 1939–45 • 11th Heavy Anti-Aircraft Regiment","https://ra39-45.co.uk/units/heavy-anti-aircraft-regiments/11-heavy-anti-aircraft-regiment-royal-malta-artillery"]],[
      G("1st Heavy Regiment",[
        "heavy|co|1|1st Heavy Battery|Fort San Rocco and Delimara",
        "heavy|co|2|2nd Heavy Battery|Fort Tigné and Campbell Battery",
        "heavy|co|3|3rd Heavy Battery|Fort St Elmo and Fort Ricasoli"
      ],"heavy","reg","1"),
      G("2nd Heavy Anti-Aircraft Regiment",[
        "aa|co|6|6th Heavy Anti-Aircraft Battery|Spinola and San Pietru",
        "aa|co|7|7th Heavy Anti-Aircraft Battery|Tigné",
        "aa|list|8|8th Searchlight Battery|Ta Karach"
      ],"aa","reg","2"),
      G("11th Heavy Anti-Aircraft Regiment",[
        "aa|co|20|20th Heavy Anti-Aircraft Battery|Delimara",
        "aa|co|21|21st Heavy Anti-Aircraft Battery|Tal Krok"
      ],"aa","reg","11")
    ],"June 1940");

  R("world-war-ii",1942,"RMA","Royal Malta Artillery · siege batteries","art","command","Malta Command · locally raised artillery",
    "The 5th Coast Regiment took over two batteries in June. In the air defences the 7th Anti-Aircraft Brigade controlled the light guns and searchlights, while the 10th controlled the heavy batteries.",
    [["The Royal Artillery 1939–45 • 1st Coast Regiment","https://ra39-45.co.uk/units/royal-malta-artillery-regiments/1-coast-regiment-royal-malta-artillery"],["The Royal Artillery 1939–45 • 5th Coast Regiment","https://ra39-45.co.uk/units/royal-malta-artillery-regiments/5-coast-regiment-royal-malta-artillery"],["The Royal Artillery 1939–45 • 2nd Heavy Anti-Aircraft Regiment","https://ra39-45.co.uk/units/royal-malta-artillery-regiments/2-heavy-anti-aircraft-regiment-royal-malta-artillery"],["The Royal Artillery 1939–45 • 11th Heavy Anti-Aircraft Regiment","https://ra39-45.co.uk/units/heavy-anti-aircraft-regiments/11-heavy-anti-aircraft-regiment-royal-malta-artillery"],["The Royal Artillery 1939–45 • 3rd Light Anti-Aircraft Regiment","https://ra39-45.co.uk/units/royal-malta-artillery-regiments/3-light-anti-aircraft-regiment-royal-malta-artillery"],["British Military History • Malta Command, 1943","https://www.britishmilitaryhistory.co.uk/wp-content/uploads/sites/124/2018/04/Malta-Command-1943.pdf#page=5"]],[
      G("1st Coast Regiment",[
        "heavy|co|1|1st Coast Battery",
        "heavy|co|2|2nd Coast Battery",
        "heavy|co|3|3rd Coast Battery"
      ],"heavy","reg","1"),
      G("5th Coast Regiment",[
        "heavy|co|4|4th Coast Battery",
        "heavy|co|17|17th Coast Battery"
      ],"heavy","reg","5"),
      G("2nd Heavy Anti-Aircraft Regiment",[
        "aa|co|6|6th Heavy Anti-Aircraft Battery",
        "aa|co|7|7th Heavy Anti-Aircraft Battery",
        "aa|co|9|9th Heavy Anti-Aircraft Battery",
        "aa|co|14|14th Heavy Anti-Aircraft Battery"
      ],"aa","reg","2"),
      G("11th Heavy Anti-Aircraft Regiment",[
        "aa|co|20|20th Heavy Anti-Aircraft Battery",
        "aa|co|21|21st Heavy Anti-Aircraft Battery",
        "aa|co|23|23rd Heavy Anti-Aircraft Battery"
      ],"aa","reg","11"),
      G("3rd Light Anti-Aircraft Regiment",[
        "aa|co|10|10th Light Anti-Aircraft Battery",
        "aa|co|15|15th Light Anti-Aircraft Battery",
        "aa|co|22|22nd Light Anti-Aircraft Battery",
        "aa|co|30|30th Light Anti-Aircraft Battery"
      ],"aa","reg","3"),
      G("4th Searchlight Regiment",[
        "aa|list|8|8th Searchlight Battery|Royal Malta Artillery"
      ],"aa","reg","4")
    ],"June 1942");

  R("world-war-ii",1943,"KM","King’s Own Malta Regiment · island defence","inf","reg","Malta Command · infantry brigades",
    "The four locally raised battalions served under three different brigades. Only the Maltese infantry component of each brigade appears here.",
    [["British Military History • Malta Command, 1943","https://www.britishmilitaryhistory.co.uk/wp-content/uploads/sites/124/2018/04/Malta-Command-1943.pdf#page=5"],["Times of Malta • King’s Own Malta Regiment","https://timesofmalta.com/article/which-kings-own-regiment.116523"]],[
      G("1st (Malta) Infantry Brigade",[
        "inf|bn|2|2nd Battalion, King’s Own Malta Regiment",
        "inf|bn|3|3rd Battalion, King’s Own Malta Regiment"
      ],"inf","brigade","1"),
      G("2nd (Malta) Infantry Brigade",[
        "inf|bn|1|1st Battalion, King’s Own Malta Regiment"
      ],"inf","brigade","2"),
      G("3rd (Malta) Infantry Brigade",[
        "inf|bn|10|10th Battalion, King’s Own Malta Regiment"
      ],"inf","brigade","3")
    ],"Early 1943");

  R("postwar",1952,"TF","Malta Territorial Force · reconstitution","inf","command","Malta · British service",
    "The King’s Own entered the Territorial Force in 1951. The two territorial artillery regiments re-formed in October 1952 at Fort St Elmo and Hompesch.",
    [["The Royal Artillery 1939–45 • 3rd Light Anti-Aircraft Regiment","https://ra39-45.co.uk/units/royal-malta-artillery-regiments/3-light-anti-aircraft-regiment-royal-malta-artillery"],["The Royal Artillery 1939–45 • 11th Heavy Anti-Aircraft Regiment","https://ra39-45.co.uk/units/heavy-anti-aircraft-regiments/11-heavy-anti-aircraft-regiment-royal-malta-artillery"],["Regiments.org • King’s Own Malta Regiment","https://www.regiments.org/regiments/europe/volmil/mt-vregts/KOMR.html"],["Vassallo History • Malta’s armed forces","https://vassallohistory.wordpress.com/armed-forces/"]],[
      G("King’s Own Malta Regiment",[
        "inf|bn|1|1st Battalion, King’s Own Malta Regiment",
        "inf|bn|2|2nd Battalion, King’s Own Malta Regiment"
      ],"inf","reg","KM"),
      G("Territorial Royal Malta Artillery",[
        "aa|bn|3|3rd Light Anti-Aircraft Regiment|Fort St Elmo",
        "aa|bn|11|11th Heavy Anti-Aircraft Regiment|Hompesch"
      ])
    ],"October 1952");

  R("postwar",1963,"1","1st Regiment · Royal Malta Artillery","train","reg","West Germany · British Army of the Rhine",
    "The Maltese regulars went to Germany in 1962. In June 1963 they worked in the transport role normally performed by the Royal Army Service Corps.",
    [["Soldier • Rhine Army report, June 1963","https://soldier.army.mod.uk/media/2lqhr4zj/june-1963-vol-19-no6.pdf#page=8"],["Armed Forces of Malta • Timeline of the force","https://afm.gov.mt/timeline-of-afms-lineage/"]],[
      G("Transport duties",[
        "train|bn|1|1st Regiment, Royal Malta Artillery|Transport role during the Rhine posting"
      ])
    ],"June 1963");

  R("independence",1965,"MLF","Malta Land Force · territorial regiments","inf","command","Malta · national command",
    "The Maltese government took responsibility for the Territorial Force in April. The two artillery regiments merged into the 3rd/11th in June 1966.",
    [["Armed Forces of Malta • Regimental colours","https://afm.gov.mt/afm-colours/"],["Times of Malta • Origins of the Malta Land Force","https://timesofmalta.com/article/AFM-missing-five-years.591823"]],[
      G("Territorial infantry",[
        "inf|list|KM|King’s Own Malta Regiment"
      ]),
      G("Royal Malta Artillery (Territorial)",[
        "aa|bn|3|3rd Light Air Defence Regiment",
        "aa|bn|11|11th Light Air Defence Regiment"
      ])
    ],"April 1965");

  R("independence",1970,"MLF","Malta Land Force · regular transfer","art","command","Malta · integration of regular personnel",
    "The Royal Malta Artillery transferred from the British Army on 1 October. Maltese engineers and signallers joined the regular force. The Maritime Troop followed in November.",
    [["Armed Forces of Malta • Timeline of the force","https://afm.gov.mt/timeline-of-afms-lineage/"],["Times of Malta • Origins of the Malta Land Force","https://timesofmalta.com/article/AFM-missing-five-years.591823"],["Vassallo History • Malta’s armed forces","https://vassallohistory.wordpress.com/armed-forces/"],["Regiments.org • Armed Forces of Malta","https://www.regiments.org/formations/forces/mt-forces.html"]],[
      G("Regular force",[
        "art|bn|1|1st Regiment, Royal Malta Artillery",
        "pioneer|list|RE|Royal Engineers (Malta) personnel",
        "signal|list|Sig|Royal Signals personnel",
        "navy|list|M|Maritime Troop"
      ])
    ],"November 1970");

  R("independence",1973,"AFM","Armed Forces of Malta · Pioneer Corps","pioneer","command","Malta · national forces",
    "The Malta Land Force adopted the name Armed Forces of Malta in April. The first pioneer battalion formed in June as part of a new volunteer labour corps.",
    [["Armed Forces of Malta • Timeline of the force","https://afm.gov.mt/timeline-of-afms-lineage/"],["Vassallo History • Malta’s armed forces","https://vassallohistory.wordpress.com/armed-forces/"],["Regiments.org • Maltese pioneer and labour corps","https://www.regiments.org/MILHIST/europe/mt-regts/reserve.html"]],[
      G("Regular force",[
        "art|bn|1|1st Regiment, Royal Malta Artillery"
      ]),
      G("Malta Pioneer Corps",[
        "pioneer|bn|1|1st Pioneer Battalion|Labour and public works",
        "pioneer|bn|2|2nd Pioneer Battalion|Labour and public works",
        "pioneer|bn|3|3rd Pioneer Battalion|Labour and public works"
      ])
    ],"1973 expansion");

  R("republic",1980,"TF","Task Force and Armed Forces of Malta","inf","command","Malta · separate commands",
    "The former 1st Regiment became a separately commanded Task Force in April 1980. The 2nd Regiment retained the engineers and gained the air-defence element. Both commands reunited in May 1988.",
    [["Armed Forces of Malta • Timeline of the force","https://afm.gov.mt/timeline-of-afms-lineage/"],["Armed Forces of Malta • Regimental colours","https://afm.gov.mt/afm-colours/"],["Vassallo History • Malta’s armed forces","https://vassallohistory.wordpress.com/armed-forces/"],["Regiments.org • 2nd Regiment, AFM","https://www.regiments.org/regiments/europe/mt-regts/2-AFM.html"]],[
      G("Task Force · former 1st Regiment",[
        "inf|co|Inf|Infantry Company",
        "navy|list|M|Maritime Squadron",
        "air|list|H|Helicopter Flight"
      ]),
      G("2nd Regiment · AFM",[
        "pioneer|co|E|Engineer Squadron",
        "train|co|EME|Electrical and Mechanical Engineering Squadron",
        "aa|co|AD|Air Defence Battery"
      ],"pioneer","reg","2"),
      G("AFM headquarters",[
        "train|list|D|AFM Depot"
      ])
    ],"April 1980");

  R("republic",1992,"AFM","Armed Forces of Malta · support reorganisation","inf","command","Malta · combined command",
    "The 2nd Regiment took over air and maritime support. The new 3rd Regiment received both engineer squadrons and combined ammunition and explosive ordnance specialists in a single company.",
    [["Regiments.org • 2nd Regiment, AFM","https://www.regiments.org/regiments/europe/mt-regts/2-AFM.html"],["Regiments.org • 3rd Regiment, AFM","https://www.regiments.org/regiments/europe/mt-regts/3-AFM.html"],["Aeroflight • Aviation history of the Armed Forces of Malta","https://www.aeroflight.co.uk/user/history-ops/armed-forces-of-malta-narrative-history"],["Vassallo History • Malta’s armed forces","https://vassallohistory.wordpress.com/armed-forces/"]],[
      G("2nd (Composite) Regiment",[
        "aa|co|AD|Air Defence Battery",
        "air|list|A|Air Squadron|Former Helicopter Flight",
        "navy|list|M|Maritime Squadron"
      ],"aa","reg","2"),
      G("3rd (Support) Regiment",[
        "train|co|EME|Electrical and Mechanical Engineering Squadron",
        "pioneer|co|E|Engineer Squadron",
        "pioneer|co|AE|Ammunition and Explosives Company|Includes explosive ordnance disposal",
        "command|list|RS|Revenue Security Corps",
        "hq|list|B|Armed Forces of Malta Band"
      ],"pioneer","reg","3")
    ],"22 July 1992");
})();
