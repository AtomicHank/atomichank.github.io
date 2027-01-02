"use strict";
(()=>{
  const {R,G}=window.Century;

  R("british-raj",1905,"IA","Army in India · Kitchener reforms","command","army","Indian subcontinent and Aden",
    "Three commands controlled eight numbered divisions. Army Headquarters retained the Secunderabad and Burma divisions. The independent frontier brigades also appear here.",
    ["https://www.nam.ac.uk/explore/herbert-kitchener","https://en.wikipedia.org/wiki/British_Indian_Army"],[
      G("Northern Command",[
        "inf|list|1|1st (Peshawar) Division",
        "inf|list|2|2nd (Rawalpindi) Division",
        "inf|list|3|3rd (Lahore) Division",
        "inf|list|K|Kohat Brigade",
        "inf|list|B|Bannu Brigade",
        "inf|list|D|Derajat Brigade"
      ]),
      G("Western Command",[
        "inf|list|4|4th (Quetta) Division",
        "inf|list|5|5th (Mhow) Division",
        "inf|list|6|6th (Poona) Division",
        "inf|list|A|Aden Brigade"
      ]),
      G("Eastern Command",[
        "inf|list|7|7th (Meerut) Division",
        "inf|list|8|8th (Lucknow) Division"
      ]),
      G("Army Headquarters",[
        "inf|list|9|9th (Secunderabad) Division",
        "inf|list|B|Burma Division"
      ])
    ]);

  R("world-war-i",1914,"3","3rd (Lahore) Division","inf","division","Indian Corps · France",
    "The Indian Expeditionary Force combined British and Indian battalions in each brigade. This roll covers the core infantry before the addition of Territorial reinforcements.",
    ["https://en.wikipedia.org/wiki/3rd_(Lahore)_Division","https://api.pageplace.de/preview/DT0400.9781139898652_A23869230/preview-9781139898652_A23869230.pdf#page=21"],[
      G("Ferozepore Brigade",[
        "inf|bn|1|1st Connaught Rangers",
        "inf|bn|9|9th Bhopal Infantry",
        "inf|bn|57|57th Wilde’s Rifles",
        "inf|bn|129|129th Duke of Connaught’s Own Baluchis"
      ],"inf","brigade","F"),
      G("Jullundur Brigade",[
        "inf|bn|1|1st Manchester Regiment",
        "inf|bn|40|40th Pathans",
        "inf|bn|47|47th Sikhs",
        "inf|bn|59|59th Scinde Rifles"
      ],"inf","brigade","J"),
      G("Sirhind Brigade",[
        "inf|bn|1|1st Highland Light Infantry",
        "inf|bn|15|15th Ludhiana Sikhs",
        "inf|bn|1/1|1/1st Gurkha Rifles",
        "inf|bn|1/4|1/4th Gurkha Rifles"
      ],"inf","brigade","S")
    ]);

  R("world-war-i",1915,"7","7th (Meerut) Division · Neuve Chapelle","inf","division","Indian Corps · France",
    "The Garhwal Brigade took part in the opening attack. The roster also shows the other brigades and supporting arms of the parent division.",
    ["https://collection.nam.ac.uk/detail.php?acc=1972-08-67-1-19","https://nationalwarmemorial.org/Bharat/7th_%28Meerut%29_Division","https://www.mea.gov.in/Images/pdf1/France_Flanders_eng.pdf#page=8","https://en.wikipedia.org/wiki/7th_(Meerut)_Division"],[
      G("Garhwal Brigade",[
        "inf|bn|2|2nd Leicestershire Regiment",
        "inf|bn|1/39|1/39th Garhwal Rifles",
        "inf|bn|2/39|2/39th Garhwal Rifles",
        "inf|bn|2/3|2/3rd Gurkha Rifles"
      ],"inf","brigade","G"),
      G("Dehra Dun Brigade",[
        "inf|bn|1|1st Seaforth Highlanders",
        "inf|bn|6|6th Jat Light Infantry",
        "inf|bn|2/2|2/2nd Gurkha Rifles",
        "inf|bn|1/9|1/9th Gurkha Rifles"
      ],"inf","brigade","D"),
      G("Bareilly Brigade",[
        "inf|bn|2|2nd Black Watch",
        "inf|bn|41|41st Dogras",
        "inf|bn|58|58th Vaughan’s Rifles",
        "inf|bn|2/8|2/8th Gurkha Rifles"
      ],"inf","brigade","B"),
      G("Divisional troops",[
        "cav|bn|4|4th Cavalry",
        "pioneer|bn|107|107th Pioneers",
        "signal|co|S|Meerut Signal Company",
        "pioneer|co|3|3rd Company, 1st Sappers and Miners",
        "pioneer|co|4|4th Company, 1st Sappers and Miners"
      ])
    ],"March 1915");

  R("interwar",1922,"1","1st Punjab Regiment","inf","reg","Jhelum",
    "A single regimental centre linked five line battalions, a training battalion and a Territorial battalion. The former titles trace the 1922 consolidation.",
    ["https://collection.nam.ac.uk/detail.php?acc=2013-10-20-27-189","https://collection.nam.ac.uk/detail.php?acc=2013-10-20-27-50","https://en.wikipedia.org/wiki/1st_Punjab_Regiment"],[
      G("Regular battalions",[
        "inf|bn|1|1st Battalion, 1st Punjab Regiment|Formerly 62nd Punjabis",
        "inf|bn|2|2nd Battalion, 1st Punjab Regiment|Formerly 66th Punjabis",
        "inf|bn|3|3rd Battalion, 1st Punjab Regiment|Formerly 76th Punjabis",
        "inf|bn|4|4th Battalion, 1st Punjab Regiment|Formerly 1st Brahmans",
        "inf|bn|5|5th Battalion, 1st Punjab Regiment|Formerly 82nd Punjabis"
      ]),
      G("Training and Territorial units",[
        "inf|list|10|10th (Training) Battalion|Formerly 84th Punjabis",
        "inf|bn|11|11th (Territorial) Battalion|Formerly 1st Territorial Battalion, 62nd Punjabis"
      ])
    ]);

  R("world-war-ii",1941,"4","4th Indian Infantry Division · Keren","inf","division","Eritrea",
    "Two Indian infantry brigades formed the core of this division at Keren. Mobile detachments also operated under temporary commands.",
    ["https://www.ibiblio.org/hyperwar/UN/India/EAfrica/EAfrica-7.html","https://collection.nam.ac.uk/detail.php?acc=1992-08-37-21","https://www.nam.ac.uk/explore/independence-and-partition-1947","https://en.wikipedia.org/wiki/Battle_of_Keren_order_of_battle"],[
      G("5th Infantry Brigade",[
        "inf|bn|1|1st Royal Fusiliers",
        "inf|bn|3/1|3/1st Punjab Regiment",
        "inf|bn|4/6|4/6th Rajputana Rifles"
      ],"inf","brigade","5"),
      G("11th Infantry Brigade",[
        "inf|bn|2|2nd Cameron Highlanders",
        "inf|bn|1/6|1/6th Rajputana Rifles",
        "inf|bn|3/14|3/14th Punjab Regiment"
      ],"inf","brigade","11"),
      G("Divisional support",[
        "recon|bn|CIH|Central India Horse",
        "art|bn|1|1st Field Regiment, Royal Artillery",
        "art|bn|25|25th Field Regiment, Royal Artillery",
        "at|co|5|5th Indian Infantry Brigade Anti-Tank Company",
        "at|co|11|11th Indian Infantry Brigade Anti-Tank Company"
      ])
    ],"February–March 1941");

  R("world-war-ii",1941,"5","5th Indian Infantry Division · Keren","inf","division","Eritrea",
    "Selected units include the three infantry brigades, field artillery, engineers and transport. Skinner’s Horse spent part of the battle with Gazelle Force.",
    ["https://en.wikipedia.org/wiki/Battle_of_Keren_order_of_battle","https://www.britishmilitaryhistory.co.uk/wp-content/uploads/sites/124/2020/10/5-Indian-Division-1940-41.pdf#page=3"],[
      G("9th Infantry Brigade",[
        "inf|bn|2|2nd West Yorkshire Regiment",
        "inf|bn|3/5|3/5th Mahratta Light Infantry",
        "inf|bn|3/12|3/12th Frontier Force Regiment"
      ],"inf","brigade","9"),
      G("10th Infantry Brigade",[
        "inf|bn|2|2nd Highland Light Infantry",
        "inf|bn|4/10|4/10th Baluch Regiment",
        "inf|bn|3/18|3/18th Royal Garhwal Rifles"
      ],"inf","brigade","10"),
      G("29th Infantry Brigade",[
        "inf|bn|1|1st Worcestershire Regiment",
        "inf|bn|3/2|3/2nd Punjab Regiment",
        "inf|bn|6/13|6/13th Frontier Force Rifles"
      ],"inf","brigade","29"),
      G("Divisional support",[
        "recon|bn|1|1st Horse (Skinner’s Horse)",
        "art|bn|4|4th Field Regiment, Royal Artillery",
        "art|bn|144|144th Field Regiment, Royal Artillery",
        "pioneer|co|2|2nd Field Company, Sappers and Miners",
        "pioneer|co|20|20th Field Company, Sappers and Miners",
        "pioneer|co|21|21st Field Company, Sappers and Miners",
        "train|co|14|14th Mechanical Transport Company",
        "train|co|15|15th Mechanical Transport Company",
        "train|co|29|29th Mechanical Transport Company"
      ])
    ],"February–March 1941");

  R("independence",1947,"161","161 Infantry Brigade · Defence of Srinagar","inf","brigade","Kashmir",
    "1 Sikh flew into Srinagar on 27 October. D Company of 4 Kumaon fought at Badgam on 3 November, with 1 Punjab moving to the area. The diagrams show the parent battalions.",
    ["https://www.pib.gov.in/newsite/PrintRelease.aspx?lang=2&reg=48&relid=129998","https://indianexpress.com/article/cities/chandigarh/military-digest-india-infantry-day-pakistan-invaders-1947-9641190/","https://en.wikipedia.org/wiki/Battle_of_Badgam"],[
      G("Indian infantry",[
        "inf|bn|1|1st Battalion, Sikh Regiment",
        "inf|bn|4|4th Battalion, Kumaon Regiment",
        "inf|bn|1|1st Battalion, Punjab Regiment"
      ])
    ],"October–November 1947");

  R("republic",1971,"IV","IV Corps · Eastern Command","inf","corps","Agartala · Eastern front",
    "Indian mountain divisions and attached formations operated alongside the Mukti Bahini. The brigade lists cover the Indian formations on the eastern approach to Dhaka.",
    ["https://www.bharat-rakshak.com/iaf/history/1971war/special-heli-borne-ops-east-pakistan/4/","https://nationalwarmemorial.gov.in/war-depictions/details/5","https://en.wikipedia.org/wiki/Mitro_Bahini_order_of_battle","https://veekay-militaryhistory.blogspot.com/2016/01/chapter-6-indo-pak-war-1971-eastern.html"],[
      G("8th Mountain Division",[
        "inf|list|59|59th Mountain Brigade",
        "inf|list|81|81st Mountain Brigade",
        "art|list|2|2nd Mountain Artillery Brigade"
      ],"inf","division","8"),
      G("57th Mountain Division",[
        "inf|list|311|311th Mountain Brigade",
        "inf|list|73|73rd Mountain Brigade",
        "inf|list|61|61st Mountain Brigade",
        "art|list|57|57th Mountain Artillery Brigade"
      ],"inf","division","57"),
      G("23rd Mountain Division",[
        "inf|list|301|301st Mountain Brigade",
        "inf|list|181|181st Mountain Brigade",
        "inf|list|83|83rd Mountain Brigade",
        "art|list|23|23rd Mountain Artillery Brigade"
      ],"inf","division","23"),
      G("Corps troops",[
        "pioneer|bn|4|4th Engineer Regiment",
        "pioneer|bn|62|62nd Engineer Regiment",
        "pioneer|bn|234|234th Engineer Regiment",
        "art|list|IV|IV Corps Artillery Brigade"
      ])
    ],"December 1971");

  R("post-cold-war",1999,"XV","XV Corps · Kargil","inf","corps","Dras, Kargil and Batalik",
    "Battalions changed brigade assignments during the campaign. This list includes selected infantry and airborne battalions from the mountain and infantry sectors.",
    ["https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=154940&id=154940&lang=2&reg=3","https://en.wikipedia.org/wiki/Kargil_War_order_of_battle"],[
      G("56th Mountain Brigade",[
        "inf|bn|1|1st Naga Regiment",
        "inf|bn|2/5|2/5th Gorkha Rifles",
        "inf|bn|2|2nd Rajputana Rifles",
        "inf|bn|3|3rd Rajputana Rifles",
        "inf|bn|18|18th Garhwal Rifles",
        "inf|bn|13|13th Jammu and Kashmir Rifles",
        "inf|bn|1/3|1/3rd Gorkha Rifles"
      ],"inf","brigade","56"),
      G("192nd Mountain Brigade",[
        "inf|bn|18|18th Grenadiers",
        "inf|bn|8|8th Sikh Regiment"
      ],"inf","brigade","192"),
      G("79th Mountain Brigade",[
        "inf|bn|17|17th Jat Regiment",
        "inf|bn|28|28th Rashtriya Rifles",
        "inf|bn|12|12th Mahar Regiment",
        "inf|bn|2|2nd Naga Regiment"
      ],"inf","brigade","79"),
      G("70th Infantry Brigade",[
        "inf|bn|1/11|1/11th Gorkha Rifles",
        "inf|bn|12|12th Jammu and Kashmir Light Infantry",
        "inf|bn|1|1st Bihar Regiment",
        "inf|bn|17|17th Garhwal Rifles",
        "inf|bn|14|14th Sikh Regiment"
      ],"inf","brigade","70"),
      G("50th Independent Parachute Brigade",[
        "airborne|bn|6|6th Battalion, Parachute Regiment",
        "airborne|bn|7|7th Battalion, Parachute Regiment",
        "airborne|bn|1|1st Battalion, Parachute Regiment"
      ],"airborne","brigade","50")
    ]);

  R("republic",1962,"7","7 Infantry Brigade · Namka Chu","inf","brigade","4 Infantry Division · North-East Frontier Agency",
    "One day before the main assault, the battalions held a series of bridge crossings and tracks. Three of 2 Rajput’s companies held separate crossings. The other company remained with battalion headquarters at Bridge IV.",
    ["https://www.bharat-rakshak.com/army/history/1962war/namka-chu/","https://www.bharat-rakshak.com/army/wp-content/uploads/sites/2/2006/10/1962Chapter04.pdf#page=17"],[
      G("Infantry battalions",[
        "inf|bn|4|4 Grenadiers|Bridge I, Drokung Sambha and Serkhim||4",
        "inf|bn|9|9 Punjab|Bridges II and V, Tsangle||4",
        "inf|bn|2|2 Rajput|A Company at Bridge III, B at Log Bridge and C at Temporary Bridge||4",
        "inf|bn|1/9|1/9 Gorkha Rifles|Che Dong to Tsangdhar track and Bridge II||4"
      ]),
      G("Supporting detachments",[
        "inf|list|AR|Assam Rifles|One platoon at Che Dong",
        "mortar|co|34|34 Heavy Mortar Battery|Less one platoon",
        "art|list|17|17 Parachute Field Regiment|One troop",
        "mg|co|6|Machine Gun Company · 6 Mahar|One platoon detached to 1/9 Gorkha Rifles",
        "pioneer|co|100|100 Field Company|Rong La"
      ])
    ],"19 October 1962");

  R("british-raj",1904,"ST","Sikkim–Tibet Mission Force · Guru","inf","brigade","Thuna and Guru · Tibet",
    "The mission escort drew on Indian Army pioneers, mounted infantry and sappers. The dispatch of 1 April records three companies of the 23rd Pioneers on the march and one left in Thuna. Two companies of the 32nd were to guard the depot at Guru.",
    ["https://pahar.in/pahar/Books%20and%20Articles/Tibet%20and%20China/2005%20Younghusband--Troubled%20Campaign%20by%20Sood%20s.pdf#page=73","https://pahar.in/pahar/Books%20and%20Articles/Tibet%20and%20China/2005%20Younghusband--Troubled%20Campaign%20by%20Sood%20s.pdf#page=47","https://pahar.in/pahar/Books%20and%20Articles/Indian%20Subcontinent/1989%20Postal%20History%20of%20Indian%20Military%20Campaigns--Sikkim%20Tibet%201903-1908%20by%20Virk%20s.pdf#page=18"],[
      G("Pioneer detachments",[
        "pioneer|bn|23|23rd Sikh Pioneers|Companies at Guru and Thuna||4",
        "pioneer|bn|32|32nd Sikh Pioneers|Two companies detailed for depot duty||2"
      ]),
      G("Escort and support",[
        "cav|co|2|2nd Mounted Infantry Company",
        "pioneer|co|3|No. 3 Company · 1st Sappers and Miners",
        "art|co|7|No. 7 Mountain Battery|Two guns with the column",
        "medical|list|76|No. 76 Native Field Hospital"
      ])
    ],"31 March 1904");

  R("post-cold-war",1995,"UNA","UNAMIR · UN Assistance Mission for Rwanda","command","list","Rwanda",
    "The military return separates deployed troops from individual observers.",
    [["UN Security Council · S/1995/457, annex","https://digitallibrary.un.org/record/198528/files/S_1995_457-EN.pdf#page=15"]],[
      G("National contingent",[
        {kind:"inf",level:"co",short:"T",title:"Troops",roll:[["Troops",934,"soldier",2]],note:"934 personnel in the national return."},
        {kind:"command",level:"co",short:"O",title:"Military observers",roll:[["Observers",20,"officer",1]],note:"20 personnel in the national return."}
      ],"command")
    ],"31 May 1995");

  R("interwar",1939,"RP","Northern Command · Rawalpindi District","inf","command","Rawalpindi, Abbottabad and Campbellpore",
    "The district would have supplied headquarters for the projected 1st Indian Infantry Division. The division never activated. The two brigades, district troops and the four mountain batteries below follow the district order of battle.",
    [["British Military History · Northern Command, India 1939, pp. 9–10","https://www.britishmilitaryhistory.co.uk/wp-content/uploads/sites/124/2020/10/Northern-Command-India-1939.pdf#page=9"]],[
      G("Campbellpore · district troops",[
        "inf|bn|11|11th Battalion, 13th Frontier Force Rifles · Indian Territorial Force",
        "art|co|73|73rd Field Battery, Royal Artillery"
      ]),
      G("1st (Abbottabad) Infantry Brigade",[
        "inf|list|10|10th Battalion, 13th Frontier Force Rifles · regimental centre",
        "inf|bn|1|1st Battalion, 5th Royal Gurkha Rifles",
        "inf|bn|2|2nd Battalion, 6th Gurkha Rifles"
      ],"inf","brigade","1"),
      G("Abbottabad · 23rd Indian Mountain Regiment",[
        "hq|list|HQ|Regimental headquarters",
        "art|co|3|3rd (Peshawar) Mountain Battery",
        "art|co|8|8th (Lahore) Mountain Battery",
        "art|co|12|12th (Poonch) Mountain Battery",
        "art|co|17|17th (Nowshera) Mountain Battery"
      ],"art","reg","23"),
      G("2nd (Rawalpindi) Infantry Brigade",[
        "inf|bn|1|1st Battalion, Devonshire Regiment",
        "inf|bn|1|1st Battalion, Royal Ulster Rifles",
        "inf|bn|2|2nd Battalion, Worcestershire Regiment",
        "cav|reg|14|The Scinde Horse · 14th Prince of Wales’s Own Cavalry||0|3",
        "inf|bn|2|2nd Battalion, 4th Bombay Grenadiers",
        "inf|bn|2|2nd Battalion, 8th Punjab Regiment",
        "inf|bn|4|4th (Sikhs) Battalion, 12th Frontier Force Regiment"
      ],"inf","brigade","2"),
      G("Rawalpindi · artillery, engineers and signals",[
        "art|reg|5|5th Field Regiment, Royal Artillery",
        "pioneer|co|5|5th Field Company, Bengal Sappers and Miners",
        "pioneer|co|41|41st Divisional HQ Company, Bengal Sappers and Miners",
        "signal|list|1|1st Indian Divisional Signals"
      ],"pioneer")
    ]);

  R("world-war-ii",1942,"44","44th Indian Infantry Brigade · Singapore","inf","brigade","Singapore",
    "The three Punjab battalions served under Australian 8th Division during the defence of Singapore. Company diagrams show standard battalion structure. The brigade entered the campaign with shortages of experienced leaders.",
    [["44th Indian Infantry Brigade · composition and attachments","https://en.wikipedia.org/wiki/44th_Indian_Infantry_Brigade"],
     ["Tuas and Pasir Laba · Australian divisional account","https://coastalsg.wordpress.com/2026/06/13/tuas-pasir-laba-maps-1942/?cst=&query-0-page=4"]],[
      G("Brigade infantry",[
        "inf|bn|6/1|6th Battalion, 1st Punjab Regiment|||4",
        "inf|bn|7/8|7th Battalion, 8th Punjab Regiment|||4",
        "inf|bn|6/14|6th Battalion, 14th Punjab Regiment|||4"
      ])
    ],"February 1942");
  R("independence",1948,"77","77 Parachute Brigade · Operation Bison","inf","brigade","Baltal and Zoji La",
    "The 14 October plan assigned four infantry battalions and three batteries. Snow postponed the operation until 1 November. These infantry entries follow the planning account. The National War Memorial separately names 3 JAT and 9 JAT as supporting the attack.",
    [["Jammu Kashmir Study Centre · Brigadier Atal’s October order","https://jksc.org/november-1-1948-the-story-of-the-battle-of-zojila-and-how-ladakh-was-saved-during-the-india-pakistan-war-of-1947-48/"],
     ["National War Memorial · Zoji La and the Madras Sappers","https://nationalwarmemorial.gov.in/war-depictions/details/3"]],[
      G("Infantry in the October plan",[
        "inf|bn|5|5 Mahratta",
        "inf|bn|1/5|1st Battalion, 5th Royal Gurkha Rifles",
        "inf|bn|1|1 Patiala|One company detached to follow the tanks.",
        "inf|bn|4|4 Rajput"
      ]),
      G("Armoured and engineer support",[
        "armor|co|C|C Squadron, 7 Cavalry|Stuart light tanks. The vehicle count shown is illustrative.",
        "pioneer|list|ME|Madras Sappers · field companies"
      ],"armor"),
      G("Artillery",[
        "art|co|30|30 Field Battery",
        "art|co|51|51 (Para) Field Battery",
        "art|co|JK|Jammu and Kashmir Mountain Battery"
      ],"art")
    ],"14 October–1 November 1948");
})();
