"use strict";
(()=>{
  const {R,G}=window.Century;

  R("colonial",1916,"BP","Burma Pioneers · First companies","pioneer","list","Mandalay · British Indian Army",
    "Two pioneer companies formed in November. The force later expanded to four companies and supplied the nucleus of the 70th Burma Rifles. Company numbers distinguish the original pair.",
    [["Burma Rifles · Regimental chronology","https://nationalwarmemorial.org/Bharat/Burma_Rifles"],["National Army Museum · Four wartime battalions","https://collection.nam.ac.uk/detail.php?acc=2013-10-20-46-15"]],[
      G("Pioneer companies",[
        "pioneer|co|1|1st pioneer company",
        "pioneer|co|2|2nd pioneer company"
      ])
    ],"November 1916");

  R("colonial",1918,"70","70th Burma Rifles","inf","reg","Burma and the Middle East",
    "The first two battalions served in the Middle East. The regiment added its third and fourth battalions in 1918. The separate 85th Burman Rifles drew on military police personnel.",
    [["National Army Museum · Four wartime battalions","https://collection.nam.ac.uk/detail.php?acc=2013-10-20-46-15"],["National Army Museum · 2nd Battalion, 70th Burma Rifles","https://collection.nam.ac.uk/detail.php?acc=2013-10-20-46-3"],["Burma Rifles · Regimental chronology","https://nationalwarmemorial.org/Bharat/Burma_Rifles"]],[
      G("70th Burma Rifles",[
        "inf|bn|1|1st Battalion · 70th Burma Rifles",
        "inf|bn|2|2nd Battalion · 70th Burma Rifles",
        "inf|bn|3|3rd Battalion · 70th Burma Rifles",
        "inf|bn|4|4th Battalion · 70th Burma Rifles"
      ]),
      G("Separate regiment",[
        "inf|list|85|85th Burman Rifles"
      ])
    ]);

  R("colonial",1922,"20","20th Burma Rifles · Amalgamation","inf","reg","British Indian Army",
    "The army combined the 70th Burma Rifles and 85th Burman Rifles in its post-war reorganisation. A territorial battalion supplemented the four regular battalions.",
    [["Burma Rifles · Regimental chronology","https://nationalwarmemorial.org/Bharat/Burma_Rifles"],["National Army Museum · 2nd Battalion, 70th Burma Rifles","https://collection.nam.ac.uk/detail.php?acc=2013-10-20-46-3"],["National Army Museum · Burma Rifles and the Chindits","https://collection.nam.ac.uk/detail.php?acc=2013-10-20-46-36"]],[
      G("20th Burma Rifles",[
        "inf|bn|1|1st Battalion · 20th Burma Rifles",
        "inf|bn|2|2nd Battalion · 20th Burma Rifles",
        "inf|bn|3|3rd Battalion · 20th Burma Rifles",
        "inf|bn|4|4th Battalion · 20th Burma Rifles"
      ]),
      G("Territorial element",[
        "inf|bn|11|11th Territorial Battalion"
      ])
    ]);

  R("colonial",1937,"BR","Burma Rifles · Separation from India","inf","reg","Burma Command",
    "The separation of Burma from British India brought the regiment into the new Burma Command. This return covers the two resident regular battalions.",
    [["British Military History · Burma Command, 1937","https://www.britishmilitaryhistory.co.uk/wp-content/uploads/sites/124/2020/08/Burma-Command-1937.pdf#page=2"],["National Army Museum · Burma Rifles and the Chindits","https://collection.nam.ac.uk/detail.php?acc=2013-10-20-46-36"]],[
      G("Regular battalions",[
        "inf|bn|1|1st Battalion · Burma Rifles",
        "inf|bn|2|2nd Battalion · Burma Rifles"
      ])
    ],"April 1937");

  R("world-war-ii",1941,"1","1st Burma Infantry Division","inf","division","Toungoo · Burma Command",
    "Major General James Bruce Scott took command in July. The roster follows the divisional grouping in British Military History, including supporting units that joined as the division assembled.",
    [["British Military History · 1 Burma Division, 1941–42","https://www.britishmilitaryhistory.co.uk/wp-content/uploads/sites/124/2020/08/1-Burma-Division-1941-42.pdf"]],[
      G("1st Burma Infantry Brigade",[
        "inf|bn|KO|2nd Battalion · King’s Own Yorkshire Light Infantry",
        "inf|bn|1|1st Battalion · Burma Rifles",
        "inf|bn|3|3rd Battalion · Burma Rifles",
        "inf|bn|5|5th Battalion · Burma Rifles"
      ],"inf","brigade","1"),
      G("2nd Burma Infantry Brigade",[
        "inf|bn|2|2nd Battalion · Burma Rifles",
        "inf|bn|4|4th Battalion · Burma Rifles",
        "inf|bn|6|6th Battalion · Burma Rifles",
        "inf|bn|8|8th (Frontier Force) Battalion · Burma Rifles"
      ],"inf","brigade","2"),
      G("13th Indian Infantry Brigade",[
        "inf|bn|5/1|5/1 Punjab Regiment",
        "inf|bn|2/7|2/7 Rajput Regiment",
        "inf|bn|1/18|1/18 Royal Garhwal Rifles"
      ],"inf","brigade","13"),
      G("Divisional artillery",[
        "art|co|2|2nd Mountain Battery · Derajat",
        "art|co|12|12th Mountain Battery · Poonch",
        "art|co|23|23rd Mountain Battery",
        "art|co|5|5th Field Battery · Burma Auxiliary Force"
      ]),
      G("Engineers and communications",[
        "pioneer|co|56|56th Field Company · Madras Sappers and Miners",
        "signal|list|1|1st Burma Divisional Signals"
      ]),
      G("Transport and support",[
        "train|co|1|1st Burma General Purpose Transport Company",
        "train|list|28|28th Mule Company · Indian Army Service Corps",
        "train|list|2|2nd Mule Company · Burma Auxiliary Force",
        "train|co|7|7th Mobile Workshop Company",
        "train|co|1|Divisional Recovery Company",
        "hq|list|1|Divisional Provost Company"
      ]),
      G("Medical services",[
        "medical|co|57|57th Field Ambulance · Indian Medical Service",
        "medical|co|1|1st Field Ambulance · Burma Auxiliary Force",
        "medical|co|2|2nd Field Ambulance · Burma Auxiliary Force"
      ])
    ],"1941 · Formation");

  R("world-war-ii",1942,"BA","Burma Army · Army troops","inf","army","Burma campaign",
    "Burma Army and I Burma Corps shared some of these troops during the retreat. The Frontier Force battalions retained their geographical names.",
    [["British Military History · Burma Army Troops, 1942","https://www.britishmilitaryhistory.co.uk/wp-content/uploads/sites/124/2020/08/Burma-Army-Troops-1942.pdf#page=1"]],[
      G("Burma Rifles",[
        "inf|bn|9|9th Battalion · Burma Rifles",
        "inf|bn|10|10th Battalion · Burma Rifles"
      ]),
      G("Burma Frontier Force",[
        "inf|bn|Bh|Bhamo Battalion",
        "inf|bn|Ch|Chin Hills Battalion",
        "inf|bn|My|Myitkyina Battalion",
        "inf|bn|No|Northern Shan States Battalion",
        "inf|bn|So|Southern Shan States Battalion",
        "inf|bn|Re|Reserve Battalion",
        "inf|bn|Ko|Kokine Battalion"
      ]),
      G("Levies and supporting arms",[
        "inf|list|KL|Karen Levies",
        "aa|bn|1|1st Heavy Anti-Aircraft Regiment · Burma Auxiliary Force",
        "pioneer|co|1|1st Burma Artizan Works Company",
        "pioneer|co|6|6th Indian Field Survey Company",
        "medical|list|1|1st Burma Casualty Clearing Station",
        "medical|list|4|4th Burma General Hospital"
      ])
    ],"Early 1942","british");

  R("world-war-ii",1942,"CH","Chin Hills Battalion · Burma Frontier Force","inf","bn","Falam · Chin Hills",
    "Major Hyde recalls Chin troops and companies drawn from other communities. The battalion helped the civil authorities as military police. The account does not establish how many Chin companies were present.",
    [["Burma Star · Major W. A. S. Hyde, Chin Hills Battalion","https://burmastarmemorial.org/archive/stories/1405904-chin-hills-battalion-burma-frontier-force-1942-1944-major-was-hyde-mc-mid"],["British Military History · Burma Army Troops, 1942","https://www.britishmilitaryhistory.co.uk/wp-content/uploads/sites/124/2020/08/Burma-Army-Troops-1942.pdf#page=1"]],[
      G("Companies and supporting personnel",[
        "inf|list|CH|Chin companies",
        "inf|co|G|Gurkha company",
        "inf|co|K|Kamony company",
        "train|list|S|Specialists and clerks"
      ])
    ],"","british");

  R("world-war-ii",1942,"BDA","Burma Defence Army · Reorganisation","inf","army","Burma · Japanese occupation",
    "About 3,000 men selected from the Burma Independence Army formed a smaller force under Aung San. The three battalions are identified by their commanders.",
    [["Modern Asian Studies · Race and Resistance in Burma, 1942–1945","https://www.cambridge.org/core/journals/modern-asian-studies/article/race-and-resistance-in-burma-19421945/F5CC65CC035A1756D99D06FF4BBE5130"]],[
      G("Burmese battalions",[
        "inf|bn|NW|Battalion under Ne Win",
        "inf|bn|YN|Battalion under Yan Naing",
        "inf|bn|ZY|Battalion under Ze Ya"
      ])
    ],"July 1942","bda");

  R("world-war-ii",1944,"2","2nd Burma Rifles · Chindits","inf","bn","Northern Burma",
    "The reconstituted 2nd Battalion served on the Chindit expeditions after the 1942 retreat. This record isolates the Burma Rifles contribution to the long-range penetration force.",
    [["National Army Museum · Burma Rifles and the Chindits","https://collection.nam.ac.uk/detail.php?acc=2013-10-20-46-36"],["Burma Rifles · Regimental chronology","https://nationalwarmemorial.org/Bharat/Burma_Rifles"]],[
      G("Burma Rifles",[
        "inf|bn|2|2nd Battalion · Burma Rifles"
      ])
    ],"","british");

  R("world-war-ii",1944,"BNA","Burma National Army · regular forces","inf","army","State of Burma",
    "The Burma Defence Army became the Burma National Army in 1943. A British account of the 1944–45 campaign estimates about seven regular battalions and distinguishes training units and irregulars. The letters identify positions in this estimate.",
    [["Historical Dictionary of Burma · Burma National Army","https://ndl.ethernet.edu.et/bitstream/123456789/54155/1/61.pdf.pdf#page=159"],
     ["Australian Army Journal · Campaign of the Fourteenth Army, 1944–45","https://researchcentre.army.gov.au/sites/default/files/aaj_015_aug_1950.pdf#page=56"]],[
      G("Regular infantry",[..."ABCDEFG"].map(s=>"inf|bn|"+s+"|Regular battalion "+s)),
      G("Other elements",["support|list|T|Training units","inf|list|I|Irregulars"])
    ],"Late 1944","bna");

  R("independence",1947,"HQ","Burma Army · Transfer of command","command","army","Maymyo and Mingaladon",
    "The army merged its northern and southern area headquarters with brigades ahead of independence. Brigadiers Ne Win and Saw Kyar Doe took command of the two sub-districts in December.",
    [["Maung Aung Myoe · Regional command histories, appendix 5","https://bookshop.iseas.edu.sg/component/get/9769#page=12"]],[
      G("North Burma Sub-District · Maymyo",[
        "inf|list|64|64 Infantry Brigade|Merged with North Burma Area",
        "inf|list|1|1 Infantry Brigade|Attached"
      ]),
      G("South Burma Sub-District · Mingaladon",[
        "inf|list|2|2 Infantry Brigade|Merged with South Burma Area"
      ])
    ],"December 1947");

  R("independence",1948,"BA","Union of Burma · Infantry battalions","inf","army","Burma Army",
    "The names follow the 1948 battalion table in Building the Tatmadaw. Former Burma Patriotic Forces personnel served in Burma Rifles battalions 3–6. The 4th Burma Regiment battalion had a Gurkha complement.",
    [["Maung Aung Myoe · Building the Tatmadaw, appendix 1","https://bookshop.iseas.edu.sg/component/get/9769#page=3"]],[
      G("Burma Rifles",[
        "inf|bn|1|1st Battalion · Burma Rifles",
        "inf|bn|2|2nd Battalion · Burma Rifles",
        "inf|bn|3|3rd Battalion · Burma Rifles",
        "inf|bn|4|4th Battalion · Burma Rifles",
        "inf|bn|5|5th Battalion · Burma Rifles",
        "inf|bn|6|6th Battalion · Burma Rifles"
      ]),
      G("Karen Rifles",[
        "inf|bn|1|1st Battalion · Karen Rifles",
        "inf|bn|2|2nd Battalion · Karen Rifles",
        "inf|bn|3|3rd Battalion · Karen Rifles"
      ]),
      G("Kachin Rifles",[
        "inf|bn|1|1st Battalion · Kachin Rifles",
        "inf|bn|2|2nd Battalion · Kachin Rifles"
      ]),
      G("Chin Rifles",[
        "inf|bn|1|1st Battalion · Chin Rifles",
        "inf|bn|2|2nd Battalion · Chin Rifles"
      ]),
      G("Burma Regiment",[
        "inf|bn|4|4th Battalion · Burma Regiment"
      ])
    ]);

  R("independence",1950,"HQ","Northern and Southern Commands","command","army","Burma Army",
    "The former sub-districts became regional commands. The northern headquarters moved from Maymyo to Mandalay in June 1957.",
    [["Maung Aung Myoe · Regional command histories, appendix 5","https://bookshop.iseas.edu.sg/component/get/9769#page=12"]],[
      G("Regional headquarters",[
        "command|list|N|Northern Command · Maymyo",
        "command|list|S|Southern Command · Mingaladon"
      ])
    ],"18 May 1950");

  R("independence",1955,"BTA","Burma Territorial Army · Conversion","inf","list","Union of Burma",
    "The thirteen remaining Sitwundan battalions transferred to the Burma Territorial Army. The markers distinguish positions in the reported total, as the history gives no individual designations in this passage.",
    [["Building the Tatmadaw · Development of the territorial forces","https://dokumen.pub/building-the-tatmadaw-myanmar-armed-forces-since-1948-9789812308498.html"]],[
      G("Burma Regiment · Territorial Army",[
        "inf|bn|1|1st battalion in return|Position in the total",
        "inf|bn|2|2nd battalion in return|Position in the total",
        "inf|bn|3|3rd battalion in return|Position in the total",
        "inf|bn|4|4th battalion in return|Position in the total",
        "inf|bn|5|5th battalion in return|Position in the total",
        "inf|bn|6|6th battalion in return|Position in the total",
        "inf|bn|7|7th battalion in return|Position in the total",
        "inf|bn|8|8th battalion in return|Position in the total",
        "inf|bn|9|9th battalion in return|Position in the total",
        "inf|bn|10|10th battalion in return|Position in the total",
        "inf|bn|11|11th battalion in return|Position in the total",
        "inf|bn|12|12th battalion in return|Position in the total",
        "inf|bn|13|13th battalion in return|Position in the total"
      ])
    ],"1 January 1955");

  R("military-rule",1966,"77","77 Light Infantry Division · Mobile forces","inf","division","Hmawbi and Bago",
    "The army established 77 Division as its first light infantry division for mobile operations. The chart illustrates a single infantry battalion of this type. The historical record dates the formation of the division and gives no battalion number here.",
    [["Maung Aung Myoe · Formation dates of light infantry divisions","https://www.researchgate.net/profile/Maung-Myoe/publication/272092747_Building_the_Tatmadaw/links/54dac5d50cf2ba88a68de69a/Building-the-Tatmadaw.pdf#page=93"],["Maung Aung Myoe · Army reorganisation and battalion establishments","https://www.researchgate.net/profile/Maung-Myoe/publication/272092747_Building_the_Tatmadaw/links/54dac5d50cf2ba88a68de69a/Building-the-Tatmadaw.pdf#page=92"],["Australian National University · Andrew Selth, Burma’s Order of Battle","https://openresearch-repository.anu.edu.au/server/api/core/bitstreams/0e1800fb-3a32-4f85-8e83-701f8b60abe1/content#page=17"]],[
      G("Mobile infantry",[
        "inf|bn|LI|Representative light infantry battalion|Illustrative divisional component"
      ])
    ],"6 June 1966");

  R("military-rule",1972,"HQ","Reorganisation of regional headquarters","command","army","Mandalay and Taungoo",
    "A new headquarters at Taungoo coordinated operations in the Bago Yoma area. The Central Command commander held this additional appointment.",
    [["Maung Aung Myoe · Regional command histories, appendix 5","https://bookshop.iseas.edu.sg/component/get/9769#page=12"]],[
      G("Regional commands",[
        "command|list|NW|North West Command · Mandalay|Reorganised 8 August",
        "command|list|C|Central Command · Taungoo|18 September",
        "command|list|BY|Bago Yoma Special Operation Command|Temporary headquarters"
      ])
    ],"August–September 1972");

  R("military-rule",1987,"LID","Light infantry divisions · Selected formations","inf","army","Burma Army",
    "The army established 22 Division in June 1987. These entries trace five of its mobile formations. Dates give the establishment of each headquarters.",
    [["Maung Aung Myoe · Formation dates of light infantry divisions","https://www.researchgate.net/profile/Maung-Myoe/publication/272092747_Building_the_Tatmadaw/links/54dac5d50cf2ba88a68de69a/Building-the-Tatmadaw.pdf#page=93"]],[
      G("Headquarters by formation date",[
        "inf|list|77|77 Light Infantry Division|6 June 1966 · Hmawbi and Bago",
        "inf|list|88|88 Light Infantry Division|1 May 1967 · Magway",
        "inf|list|66|66 Light Infantry Division|28 August 1976 · Pyay and Innma",
        "inf|list|44|44 Light Infantry Division|4 April 1979 · Thaton and Kyaikhto",
        "inf|list|22|22 Light Infantry Division|23 June 1987 · Hpa-an"
      ])
    ]);

  R("post-1988",1988,"RG","Rangoon · August uprising","inf","command","Rangoon",
    "An account of the suppression of the August protests identifies elements from three light infantry divisions in Rangoon. The September command list provides the wider headquarters structure.",
    [["The repression of the August 1988 uprising · Troop deployments","https://www.sciencespo.fr/mass-violence-war-massacre-resistance/en/document/repression-august-8-12-1988-8-8-88-uprising-burmamyanmar.html"],["Maung Aung Myoe · Regional and division commanders, September 1988","https://bookshop.iseas.edu.sg/component/get/9769#page=18"]],[
      G("Divisional elements",[
        "inf|list|22|22nd Light Infantry Division|Elements",
        "inf|list|44|44th Light Infantry Division|Elements",
        "inf|list|77|77th Light Infantry Division|Elements"
      ])
    ],"August 1988");

  R("post-1988",1995,"TV","Army battalions · Tavoy district","inf","list","Tenasserim · Southeastern Burma",
    "Residents interviewed by the Karen Human Rights Group identified three battalions during accounts of forced labour and requisitions. The battalion numbers identify the units mentioned in the testimony.",
    [["Karen Human Rights Group · Mergui–Tavoy, July 1995","https://khrg.org/1995/07/khrg9525/field-reports-mergui-tavoy-district"]],[
      G("Reported units",[
        "inf|bn|401|401st Battalion|Elements reported",
        "inf|bn|267|267th Battalion|Elements reported",
        "inf|bn|269|269th Battalion|Elements reported"
      ])
    ],"July 1995 · Field report");

  R("post-1988",1997,"DP","Dooplaya offensive","inf","army","Karen State · Dooplaya",
    "The Karen Human Rights Group reported a February offensive involving elements of at least six divisions, together with non-divisional troops. Only part of each division deployed.",
    [["Karen Human Rights Group · Dooplaya, May 1997","https://www.khrg.org/1997/05/khrg9707/refugees-slorc-occupation-0"]],[
      G("Contributing divisions",[
        "inf|list|22|22nd Light Infantry Division|Elements",
        "inf|list|44|44th Light Infantry Division|Elements",
        "inf|list|55|55th Light Infantry Division|Elements",
        "inf|list|77|77th Light Infantry Division|Elements",
        "inf|list|88|88th Light Infantry Division|Elements",
        "inf|list|101|101st Light Infantry Division|Elements"
      ])
    ],"12 February 1997");

  R("post-1988",1998,"PP","Papun and eastern Nyaunglebin · Battalion rotation","inf","list","Karen State and Bago region",
    "The February report lists units seen across the 1997–98 campaign. It records the withdrawal of light infantry battalions 106, 107 and 391 and the arrival of infantry battalions 39, 57 and 59. Entries cover successive deployments.",
    [["Karen Human Rights Group · Papun and eastern Nyaunglebin, February 1998","https://www.khrg.org/1998/02/slorcspdc-campaign-obliterate-all-hill-villages-papun-and-eastern-nyaunglebin-districts"]],[
      G("Divisional elements",[
        "inf|list|44|44th Light Infantry Division",
        "inf|list|77|77th Light Infantry Division"
      ]),
      G("Infantry battalions",[
        "inf|bn|19|19th Infantry Battalion",
        "inf|bn|39|39th Infantry Battalion",
        "inf|bn|57|57th Infantry Battalion",
        "inf|bn|59|59th Infantry Battalion"
      ]),
      G("Light infantry battalions",[
        "inf|bn|20|20th Light Infantry Battalion",
        "inf|bn|36|36th Light Infantry Battalion",
        "inf|bn|106|106th Light Infantry Battalion",
        "inf|bn|107|107th Light Infantry Battalion",
        "inf|bn|340|340th Light Infantry Battalion",
        "inf|bn|341|341st Light Infantry Battalion",
        "inf|bn|349|349th Light Infantry Battalion",
        "inf|bn|350|350th Light Infantry Battalion",
        "inf|bn|356|356th Light Infantry Battalion",
        "inf|bn|391|391st Light Infantry Battalion",
        "inf|bn|434|434th Light Infantry Battalion",
        "inf|bn|546|546th Light Infantry Battalion",
        "inf|bn|547|547th Light Infantry Battalion",
        "inf|bn|548|548th Light Infantry Battalion",
        "inf|bn|701|701st Light Infantry Battalion",
        "inf|bn|703|703rd Light Infantry Battalion",
        "inf|bn|704|704th Light Infantry Battalion",
        "inf|bn|706|706th Light Infantry Battalion",
        "inf|bn|710|710th Light Infantry Battalion"
      ])
    ],"February 1998 · Field report");
})();
