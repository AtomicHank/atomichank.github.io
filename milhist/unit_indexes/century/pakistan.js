"use strict";
(()=>{
  const {R,G}=window.Century;

  R("partition",1947,"AC","Armoured Corps · Partition","armor","command","Dominion of Pakistan",
    "Pakistan received six armoured regiments in the division of the British Indian Army. The regiments retained their cavalry names. Each regiment appears at battalion scale with its squadrons.",
    [["World Wars Muslim Memorial Trust · Partition of the armed forces","https://wwmmt.org/history-what-happened-to-the-armed-forces-when-india-and-pakistan-became-independent"],["Pakistan Army Armoured Corps · Original regiments","https://en.wikipedia.org/wiki/Pakistan_Army_Armoured_Corps"]],[
      G("Armoured regiments",[
        "armor|bn|5|5th Horse · Probyn’s Horse",
        "armor|bn|6|6th Duke of Connaught’s Own Lancers",
        "armor|bn|11|11th Prince Albert Victor’s Own Cavalry",
        "armor|bn|13|13th Lancers",
        "armor|bn|19|19th Lancers · Fane’s Horse",
        "armor|bn|G|Guides Cavalry · Frontier Force"
      ],"armor","list","AC")
    ],"August 1947");

  R("partition",1947,"INF","Infantry regiments at partition","inf","command","Dominion of Pakistan",
    "Eight infantry regiments passed to the new army. The two detailed Punjab regiments each had four active battalions. Other entries identify the regimental organisations.",
    [["World Wars Muslim Memorial Trust · Partition of the armed forces","https://wwmmt.org/history-what-happened-to-the-armed-forces-when-india-and-pakistan-became-independent"],["14th Punjab Regiment · Battalion lineages","https://en.wikipedia.org/wiki/14th_Punjab_Regiment"],["15th Punjab Regiment · Battalion lineages","https://en.wikipedia.org/wiki/15th_Punjab_Regiment"]],[
      G("14th Punjab Regiment",[
        "inf|bn|1|1st Battalion · 14th Punjab|||4",
        "inf|bn|2|2nd Battalion · 14th Punjab|||4",
        "inf|bn|3|3rd Battalion · 14th Punjab|||4",
        "inf|bn|4|4th Battalion · 14th Punjab|||4"
      ],"inf","reg","14"),
      G("15th Punjab Regiment",[
        "inf|bn|1|1st Battalion · 15th Punjab|||4",
        "mg|bn|2|2nd Battalion · 15th Punjab|Medium machine gun battalion||4",
        "inf|bn|3|3rd Battalion · 15th Punjab|||4",
        "inf|bn|4|4th Battalion · 15th Punjab|||4"
      ],"inf","reg","15"),
      G("Other infantry regiments",[
        "inf|list|1|1st Punjab Regiment",
        "inf|list|8|8th Punjab Regiment",
        "inf|list|16|16th Punjab Regiment",
        "inf|list|10|10th Baluch Regiment",
        "inf|list|FF|Frontier Force Regiment",
        "inf|list|FFR|Frontier Force Rifles"
      ])
    ],"August 1947");

  R("partition",1948,"EB","East Pakistan garrison","inf","brigade","Eastern wing · Pakistan Army",
    "Brigadier Ayub Khan commanded the small garrison. Its two battalions had only five rifle companies between them. The sources give conflicting identifications for the Punjab battalion.",
    [["Eastern Command · Divisional organisation in East Pakistan","https://en.wikipedia.org/wiki/Eastern_Command_%28Pakistan%29"]],[
      G("Infantry",[
        "inf|list|1|1 East Bengal|First battalion of the East Bengal Regiment",
        "inf|list|P|Punjab battalion|Reported as either 1/14 Punjab or 3/8 Punjab"
      ]),
      G("Combined strength",[
        "inf|co|1|Rifle company 1|Position in combined strength",
        "inf|co|2|Rifle company 2|Position in combined strength",
        "inf|co|3|Rifle company 3|Position in combined strength",
        "inf|co|4|Rifle company 4|Position in combined strength",
        "inf|co|5|Rifle company 5|Position in combined strength"
      ])
    ]);

  R("partition",1948,"P","Battle of Pandu · Detachments and support","inf","command","Kashmir · Jhelum Valley",
    "The Pakistani account identifies two companies from the 2nd Azad Battalion in Major Karamat Ullah’s column. Two companies of 2 Frontier Force subsequently reinforced the force on Pandu. The company numbers below distinguish the reported detachments.",
    [["Army Institute of Military History · Battle of Pandu, columns and artillery","https://aimh.gov.pk/wp-content/uploads/2025/09/The-Battle-of-Pandu-1948.pdf#page=4"],["Army Institute of Military History · Battle of Pandu, reinforcements","https://aimh.gov.pk/wp-content/uploads/2025/09/The-Battle-of-Pandu-1948.pdf#page=6"]],[
      G("Nardajian column",[
        "inf|co|1|2 Azad · First company present",
        "inf|co|2|2 Azad · Second company present",
        "inf|list|KR|Khyber Rifles|Two platoons",
        "inf|list|L|Local lashkars|Two groups"
      ]),
      G("2 Frontier Force",[
        "inf|co|1|First reinforcement company",
        "inf|co|2|Second reinforcement company"
      ],"inf","bn","2"),
      G("Artillery under Major A. R. Shami",[
        "art|co|1|1 Mountain Regiment · Battery",
        "art|co|2|2 Field Regiment · Battery",
        "art|co|3|3 Self-Propelled Regiment · Battery",
        "heavy|list|8|8 Medium Regiment · Section"
      ]),
      G("Other supporting elements",[
        "mg|list|1/15|1/15 Punjab · Medium machine gun platoon",
        "pioneer|list|71|71 Field Company · Engineer platoon"
      ])
    ],"July 1948");

  R("partition",1956,"P","Punjab Regiment · Battalion lineages","inf","reg","Mardan · Combined regimental centre",
    "Four Punjab regiments amalgamated. The battalions retained their individual identities with new numbers. Each row gives the 1956 designation and its predecessor.",
    [["14th Punjab Regiment · Battalion lineages","https://en.wikipedia.org/wiki/14th_Punjab_Regiment"],["15th Punjab Regiment · Battalion lineages","https://en.wikipedia.org/wiki/15th_Punjab_Regiment"]],[
      G("Former 1st Punjab Regiment",[
        "inf|bn|1|1 Punjab|Formerly 1/1st Punjab||4",
        "inf|bn|2|2 Punjab|Formerly 2/1st Punjab||4",
        "inf|bn|3|3 Punjab|Formerly 3/1st Punjab||4",
        "inf|bn|4|4 Punjab|Formerly 5/1st Punjab||4",
        "inf|bn|18|18 Punjab|Formerly 7/1st Punjab||4",
        "inf|bn|20|20 Punjab|Formerly 14/1st Punjab||4"
      ]),
      G("Former 14th Punjab Regiment",[
        "inf|bn|5|5 Punjab|Formerly 1/14th Punjab||4",
        "inf|bn|6|6 Punjab|Formerly 2/14th Punjab||4",
        "inf|bn|7|7 Punjab|Formerly 3/14th Punjab||4",
        "inf|bn|8|8 Punjab|Formerly 4/14th Punjab||4",
        "inf|bn|16|16 Punjab|Formerly 5/14th Punjab||4"
      ]),
      G("Former 15th Punjab Regiment",[
        "inf|bn|9|9 Punjab|Formerly 1/15th Punjab||4",
        "inf|bn|10|10 Punjab|Formerly 2/15th Punjab||4",
        "inf|bn|11|11 Punjab|Formerly 3/15th Punjab||4",
        "inf|bn|12|12 Punjab|Formerly 4/15th Punjab||4"
      ]),
      G("Former 16th Punjab Regiment",[
        "inf|bn|13|13 Punjab|Formerly 1/16th Punjab||4",
        "inf|bn|14|14 Punjab|Formerly 2/16th Punjab||4",
        "inf|bn|15|15 Punjab|Formerly 3/16th Punjab||4",
        "inf|bn|17|17 Punjab|Formerly 4/16th Punjab||4",
        "inf|bn|19|19 Punjab|Formerly 7/16th Punjab||4"
      ])
    ]);

  R("wars",1960,"UN","Transport contingent · ONUC","train","co","Léopoldville · Republic of the Congo",
    "The UN troop location return lists the Pakistani transport company at Léopoldville with one platoon detached.",
    [["UN Security Council · Locations of the UN Force, Congo, 1960","https://digitallibrary.un.org/record/604479/files/S_SUPP_1960_4--%5EOR_SC_1960_IV%5E-EN.pdf#page=42"]],[
      G("UN Operation in the Congo",[
        "train|co|T|Transport company|Less one platoon"
      ])
    ]);

  R("wars",1965,"25","25 Cavalry · Sialkot sector","armor","bn","Gadgor and Chawinda",
    "B Squadron fought at Gadgor on 8 September alongside elements of the 24th Infantry Brigade. Major General Abrar Husain’s 6th Armoured Division subsequently concentrated its defence around Chawinda.",
    [["Army Institute of Military History · The Steel Knuckle","https://aimh.gov.pk/wp-content/uploads/2024/01/9-Bugle-Trumpet-Summer-2023.pdf#page=27"],["Army Institute of Military History · Battle for Milestone 5, Chawinda 1965","https://aimh.gov.pk/wp-content/uploads/2025/09/Battle-for-Milestone-5-Chawinda-1965-1.pdf#page=3"]],[
      G("25 Cavalry",[
        "armor|co|B|B Squadron"
      ],"armor","bn","25"),
      G("Other formations in the sector",[
        "inf|list|24|24 Infantry Brigade",
        "armor|list|6|6 Armoured Division"
      ])
    ],"8 September 1965");

  R("wars",1971,"14","14 Infantry Division · Eastern Command","inf","division","East Pakistan · Before Operation Searchlight",
    "Four infantry brigades served under the only divisional headquarters in the eastern wing. The March dispositions preceded the wider reorganisation after the crackdown on the night of 25 March.",
    [["Operation Searchlight · Eastern Command before 25 March","https://en.wikipedia.org/wiki/Operation_Searchlight"],["Eastern Command · Divisional organisation in East Pakistan","https://en.wikipedia.org/wiki/Eastern_Command_%28Pakistan%29"],["Banglapedia · War of Liberation, sector and brigade rosters","https://en.banglapedia.org/index.php?title=War_of_Liberation%2C_The"]],[
      G("Brigade stations",[
        "inf|list|57|57 Infantry Brigade|Dhaka",
        "inf|list|53|53 Infantry Brigade|Comilla",
        "inf|list|23|23 Infantry Brigade|Rangpur",
        "inf|list|107|107 Infantry Brigade|Jessore"
      ]),
      G("Additional forces in the east",[
        "armor|bn|29|29 Cavalry · Rangpur",
        "airborne|bn|3|3 Commando Battalion",
        "art|list|5|Five field artillery regiments",
        "aa|bn|LA|Light anti-aircraft regiment"
      ])
    ],"March 1971");

  R("wars",1971,"EC","Eastern Command · May reorganisation","inf","army","East Pakistan",
    "The 9th and 16th Divisions reinforced the 14th. Commands changed as headquarters moved into their new sectors. This list follows the May assignments.",
    [["Eastern Command · Divisional organisation in East Pakistan","https://en.wikipedia.org/wiki/Eastern_Command_%28Pakistan%29"]],[
      G("9th Infantry Division · Jessore",[
        "inf|list|107|107 Infantry Brigade|Jessore",
        "inf|list|57|57 Infantry Brigade|Jhenida"
      ],"inf","division","9"),
      G("16th Infantry Division · Bogra",[
        "inf|list|23|23 Infantry Brigade|Rangpur",
        "inf|list|205|205 Infantry Brigade|Bogra",
        "inf|list|34|34 Infantry Brigade|Natore"
      ],"inf","division","16"),
      G("14th Infantry Division · Dhaka",[
        "inf|list|27|27 Infantry Brigade|Mymensingh",
        "inf|list|313|313 Infantry Brigade|Sylhet",
        "inf|list|117|117 Infantry Brigade|Comilla"
      ],"inf","division","14"),
      G("Independent and reserve forces",[
        "inf|list|97|97 Independent Brigade|Chittagong",
        "inf|list|53|53 Infantry Brigade|Dhaka · Command reserve"
      ])
    ],"May 1971");

  R("wars",1971,"9","9 Infantry Division · Southwestern sector","inf","division","Jessore and Khulna · East Pakistan",
    "Major General M. Hussain Ansari commanded three sector brigades and a divisional reserve. The 3rd Independent Armoured Squadron passed to 107 Brigade on 20 November.",
    [["Army Institute of Military History · 3 Independent Armoured Squadron at Gharibpur","https://aimh.gov.pk/wp-content/uploads/2024/01/9-Bugle-Trumpet-Summer-2023.pdf#page=39"],["Army Institute of Military History · A subaltern’s account of Garibpur","https://aimh.gov.pk/wp-content/uploads/2025/09/Begs-Stories%E2%80%94A-Subalterns-Account-of-the-1971-War-in-East-Pakistan-and-Thereafter.pdf#page=8"]],[
      G("Sector headquarters",[
        "inf|list|57|57 Infantry Brigade|Kushtia",
        "inf|list|107|107 Infantry Brigade|Jessore",
        "inf|list|314|314 Ad Hoc Brigade|Khulna"
      ]),
      G("Division reserve",[
        "inf|bn|6|6 Punjab|||4",
        "inf|bn|21|21 Punjab|Less two companies||2",
        "armor|co|3|3 Independent Armoured Squadron",
        "airborne|list|SSG|Special Service Group · Section"
      ])
    ],"November 1971");

  R("wars",1971,"107","107 Infantry Brigade · Garibpur","inf","brigade","Chowgacha · Jessore sector",
    "The division placed an independent armoured squadron under Brigadier Mohammad Hayat. These are the Pakistani elements the unit account identifies in the opening contact and reinforcement.",
    [["Army Institute of Military History · 107 Brigade on 20 November","https://www.aimh.gov.pk/wp-content/uploads/2025/09/Begs-Stories%E2%80%94A-Subalterns-Account-of-the-1971-War-in-East-Pakistan-and-Thereafter.pdf#page=9"],["Army Institute of Military History · A subaltern’s account of Garibpur","https://aimh.gov.pk/wp-content/uploads/2025/09/Begs-Stories%E2%80%94A-Subalterns-Account-of-the-1971-War-in-East-Pakistan-and-Thereafter.pdf#page=8"],["Army Institute of Military History · 3 Independent Armoured Squadron at Gharibpur","https://aimh.gov.pk/wp-content/uploads/2024/01/9-Bugle-Trumpet-Summer-2023.pdf#page=39"]],[
      G("Units in the account",[
        "inf|list|38|38 Frontier Force · Patrol",
        "armor|co|3|3 Independent Armoured Squadron|Major Maqsood"
      ])
    ],"20–21 November 1971");

  R("cold-war",1987,"SSG","Special Service Group · Siachen","airborne","command","Khaplu · Saltoro Ridge",
    "Elements of two commando battalions assembled at Khaplu for Operation Qaidat. Their parent battalions appear here because the published account does not identify the strengths of the detachments.",
    [["Siachen conflict · September 1987","https://en.wikipedia.org/wiki/Siachen_conflict"]],[
      G("Contributing battalions",[
        "airborne|bn|1|1st Commando Battalion|Elements",
        "airborne|bn|3|3rd Commando Battalion|Elements"
      ])
    ],"September 1987");

  R("cold-war",1989,"323","323 Infantry Brigade · Chumik Glacier","inf","brigade","Siachen region",
    "The Chumik account identifies three infantry battalions, a commando battalion and supporting artillery and aviation. The list covers units involved during the operation, including detachments.",
    [["Chumik Glacier conflict · Units and chronology","https://en.wikipedia.org/wiki/Chumik_Glacier_Conflict_%281989%29"]],[
      G("Infantry",[
        "inf|bn|9|9 Azad Kashmir|||4",
        "inf|bn|6|6th Battalion · Northern Light Infantry|||4",
        "inf|bn|9|9th Battalion · Northern Light Infantry|||4"
      ]),
      G("Other participating units",[
        "airborne|bn|2|2 Commando Battalion",
        "art|bn|78|78 Field Regiment",
        "air|list|8|8 Army Aviation Squadron"
      ])
    ],"Spring 1989");

  R("post-cold-war",1993,"UN","Pakistani contingent · UNITAF","inf","command","Somalia · Operation Restore Hope",
    "The US Marine Corps roster distinguishes these two Pakistani battalions serving with the Unified Task Force from the troops already assigned to UNOSOM I.",
    [["US Marine Corps · Restoring Hope, Pakistan’s UNITAF forces","https://www.marines.mil/Portals/1/Publications/Restoring%20Hope%20In%20Somalia%20with%20the%20Unified%20Task%20Force%201992-1993%20PCN%2019000413500_7.pdf#page=42"]],[
      G("Infantry battalions",[
        "inf|bn|6|6 Punjab|||4",
        "inf|bn|7|7 Frontier Force|||4"
      ])
    ],"1992–93 deployment");

  R("post-cold-war",1993,"10","10 Baloch · UNOSOM II","inf","bn","Mogadishu · Somalia",
    "Pakistani peacekeepers were inspecting arms storage sites on 5 June. The UN contingent lost 24 Pakistani soldiers that day. The Pakistani account identifies 10 Baloch among the troops involved.",
    [["Hilal · 10 Baloch and UNOSOM II","https://hilal.gov.pk/uploads/ebook/pdf/6f4922f45568161a8cdf4ad2299f6d23.pdf#page=157"],["US Army · The US Army in Somalia, 1992–94","https://history.army.mil/portals/143/Images/Publications/catalog/70-81-1.pdf#page=16"]],[
      G("Pakistan Army contingent",[
        "inf|bn|10|10 Baloch|Baloch Regiment||4"
      ])
    ],"5 June 1993");

  R("post-cold-war",1993,"15","Quick reaction force · Mogadishu","mech","command","Mogadishu · UNOSOM II",
    "Pakistani infantry with armoured personnel carriers and a tank squadron took part in the multinational rescue operation after the loss of two US helicopters.",
    [["Hilal · Pakistani quick reaction force in Mogadishu","https://hilal.gov.pk/uploads/ebook/pdf/6f4922f45568161a8cdf4ad2299f6d23.pdf#page=170"],["Frontier Force Regiment · UN service in Somalia","https://en.wikipedia.org/wiki/Frontier_Force_Regiment"]],[
      G("Pakistan Army elements",[
        "mech|bn|15|15 Frontier Force|Quick reaction force elements",
        "armor|co|19|19 Lancers · Tank squadron"
      ])
    ],"3–4 October 1993");

  R("post-cold-war",1999,"NLI","Northern Light Infantry · Kargil","inf","reg","Kargil sector · Line of Control",
    "Indian Army officials identified these seven Northern Light Infantry battalions from recovered records. Pakistan’s account gave a smaller number. The list identifies reported parent units without assuming that every battalion deployed at full strength.",
    [["Rediff · Indian Army account of Kargil formations","https://www.rediff.com/news/2006/sep/25kargil.htm?zcc=rl"],["Northern Light Infantry · Kargil campaign","https://nationalwarmemorial.org/Bharat/Northern_Light_Infantry_Regiment"]],[
      G("Battalions identified by the Indian Army",[
        "inf|bn|3|3rd Battalion · Northern Light Infantry|Elements reported||4",
        "inf|bn|4|4th Battalion · Northern Light Infantry|Elements reported||4",
        "inf|bn|5|5th Battalion · Northern Light Infantry|Elements reported||4",
        "inf|bn|6|6th Battalion · Northern Light Infantry|Elements reported||4",
        "inf|bn|8|8th Battalion · Northern Light Infantry|Elements reported||4",
        "inf|bn|11|11th Battalion · Northern Light Infantry|Elements reported||4",
        "inf|bn|12|12th Battalion · Northern Light Infantry|Elements reported||4"
      ])
    ],"May–July 1999");
})();
