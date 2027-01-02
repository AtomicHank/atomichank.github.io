"use strict";
(()=>{
  const {R,G}=window.Century;

  R("home-guard",1914,"42","42nd Home Guard Infantry Division","inf","division","Zagreb · Royal Croatian-Slavonian Home Guard",
    "The Croatian-Slavonian Home Guard belonged to the Hungarian half of Austria-Hungary. Four recruiting centres furnished the infantry of the division at mobilisation.",
    [["Review of Croatian History • Croatia in the First World War","https://hrcak.srce.hr/file/204354#page=5"],["Matica hrvatska • Home Guard infantry brigades","https://www.matica.hr/media/uploads/odjeci/2014/10/Knjigasazetaka.pdf#page=34"]],[
      G("83rd Infantry Brigade · Zagreb",[
        "inf|reg|25|25th Home Guard Infantry Regiment|Zagreb",
        "inf|reg|26|26th Home Guard Infantry Regiment|Karlovac"
      ],"inf","brigade","83"),
      G("84th Infantry Brigade · Osijek",[
        "inf|reg|27|27th Home Guard Infantry Regiment|Sisak",
        "inf|reg|28|28th Home Guard Infantry Regiment|Osijek"
      ],"inf","brigade","84"),
      G("Cavalry and artillery",[
        "cav|reg|10|10th Cavalry Regiment|Varaždin",
        "art|bn|7|7th Field Artillery Group",
        "art|bn|8|8th Field Artillery Group"
      ])
    ],"August 1914");

  R("world-war-ii",1941,"1","1st Home Guard Corps · Sisak","inf","corps","Sisak · Independent State of Croatia",
    "The Home Guard was the regular force of the Axis-aligned Independent State of Croatia. This return covers the corps and its divisions. The Ustaša militia had a separate command.",
    [["Vojska • Croatian Home Guard, November 1941","http://www.vojska.net/hrv/drugi-svjetski-rat/nezavisna-drzava-hrvatska/ustroj/1941/studeni/"]],[
      G("1st Infantry Division · Bjelovar",[
        "inf|reg|1|1st Infantry Regiment|Bjelovar",
        "inf|reg|2|2nd Infantry Regiment|Zagreb",
        "inf|reg|11|11th Infantry Regiment|Sisak",
        "art|bn|1|1st Artillery Group|Varaždin",
        "art|bn|2|2nd Artillery Group|Zagreb",
        "train|co|1|1st Transport Company|Zagreb"
      ],"inf","division","1"),
      G("2nd Infantry Division · Bihać",[
        "inf|reg|3|3rd Infantry Regiment|Karlovac",
        "inf|reg|12|12th Infantry Regiment|Otočac",
        "inf|reg|15|15th Infantry Regiment|Knin",
        "art|bn|8|8th Artillery Group|Bihać",
        "art|bn|10|10th Artillery Group|Zagreb"
      ],"inf","division","2"),
      G("Corps troops",[
        "cav|reg|ZG|Zagreb Cavalry Regiment",
        "pioneer|bn|1|1st Pioneer Battalion|Sisak",
        "pioneer|bn|3|3rd Pioneer Battalion|Karlovac",
        "recon|bn|B|Bicycle Battalion|Koprivnica",
        "signal|co|P|Carrier Pigeon Company|Zagreb"
      ])
    ],"1 November 1941");

  R("world-war-ii",1941,"2","2nd Home Guard Corps · Slavonski Brod","inf","corps","Slavonski Brod · Independent State of Croatia",
    "The Home Guard was the regular force of the Axis-aligned Independent State of Croatia. This return covers the corps and its divisions. The Ustaša militia had a separate command.",
    [["Vojska • Croatian Home Guard, November 1941","http://www.vojska.net/hrv/drugi-svjetski-rat/nezavisna-drzava-hrvatska/ustroj/1941/studeni/"]],[
      G("3rd Infantry Division · Vinkovci",[
        "inf|reg|4|4th Infantry Regiment|Osijek",
        "inf|reg|6|6th Infantry Regiment|Vinkovci",
        "art|bn|3|3rd Artillery Group|Osijek",
        "art|bn|4|4th Artillery Group|Petrovaradin",
        "train|co|3|3rd Transport Company|Osijek"
      ],"inf","division","3"),
      G("4th Infantry Division · Doboj",[
        "inf|reg|5|5th Infantry Regiment|Požega",
        "inf|reg|8|8th Infantry Regiment|Tuzla",
        "inf|reg|10|10th Infantry Regiment|Banja Luka",
        "art|bn|6|6th Artillery Group|Tuzla",
        "art|bn|7|7th Artillery Group|Banja Luka",
        "train|co|4|4th Transport Company|Banja Luka"
      ],"inf","division","4"),
      G("Corps troops",[
        "pioneer|bn|2|2nd Pioneer Battalion|Brčko",
        "pioneer|bn|4|4th Pioneer Battalion|Osijek",
        "signal|bn|S|Signals Battalion|Požega",
        "pioneer|bn|R|Railway Battalion|Slavonski Brod",
        "inf|bn|5|5th Military Frontier Battalion",
        "train|co|3|3rd Motor Transport Company",
        "train|co|6|6th Motor Transport Company"
      ])
    ],"1 November 1941");

  R("world-war-ii",1941,"3","3rd Home Guard Corps · Sarajevo","inf","corps","Sarajevo · Independent State of Croatia",
    "The Home Guard was the regular force of the Axis-aligned Independent State of Croatia. This return covers the corps and its divisions. The Ustaša militia had a separate command.",
    [["Vojska • Croatian Home Guard, November 1941","http://www.vojska.net/hrv/drugi-svjetski-rat/nezavisna-drzava-hrvatska/ustroj/1941/studeni/"]],[
      G("5th Infantry Division · Sarajevo",[
        "inf|reg|7|7th Infantry Regiment|Sarajevo",
        "inf|reg|9|9th Infantry Regiment|Travnik",
        "art|bn|5|5th Artillery Group|Sarajevo",
        "train|co|5|5th Transport Company|Sarajevo"
      ],"inf","division","5"),
      G("6th Infantry Division · Mostar",[
        "inf|reg|13|13th Infantry Regiment|Mostar",
        "inf|reg|14|14th Infantry Regiment|Trebinje",
        "art|bn|9|9th Artillery Group|Mostar",
        "train|co|6|6th Transport Company|Mostar"
      ],"inf","division","6"),
      G("Corps troops",[
        "train|bn|3|3rd Motor Transport Battalion|Sarajevo",
        "cav|bn|C|Independent Cavalry Group|Sarajevo",
        "inf|bn|1|1st Military Frontier Battalion",
        "inf|bn|2|2nd Military Frontier Battalion",
        "inf|bn|3|3rd Military Frontier Battalion",
        "inf|bn|4|4th Military Frontier Battalion"
      ])
    ],"1 November 1941");

  R("world-war-ii",1942,"1","1st Mountain Division","inf","division","Bjelovar · Croatian Home Guard",
    "Four mountain brigades shared the same structure. Each had a mountain battery and an engineer platoon alongside its infantry.",
    [["Vojska • Croatian Home Guard, October 1942","http://www.vojska.net/hrv/drugi-svjetski-rat/nezavisna-drzava-hrvatska/ustroj/1942/rujan/"]],[
      G("1st Mountain Brigade",[
        "inf|bn|1|1st Mountain Battalion",
        "inf|bn|2|2nd Mountain Battalion",
        "inf|bn|3|3rd Mountain Battalion",
        "inf|bn|4|4th Mountain Battalion",
        "art|co|A|Mountain Artillery Battery",
        "pioneer|list|P|Pioneer Platoon"
      ],"inf","brigade","1"),
      G("2nd Mountain Brigade",[
        "inf|bn|1|1st Mountain Battalion",
        "inf|bn|2|2nd Mountain Battalion",
        "inf|bn|3|3rd Mountain Battalion",
        "inf|bn|4|4th Mountain Battalion",
        "art|co|A|Mountain Artillery Battery",
        "pioneer|list|P|Pioneer Platoon"
      ],"inf","brigade","2"),
      G("3rd Mountain Brigade",[
        "inf|bn|1|1st Mountain Battalion",
        "inf|bn|2|2nd Mountain Battalion",
        "inf|bn|3|3rd Mountain Battalion",
        "inf|bn|4|4th Mountain Battalion",
        "art|co|A|Mountain Artillery Battery",
        "pioneer|list|P|Pioneer Platoon"
      ],"inf","brigade","3"),
      G("4th Mountain Brigade",[
        "inf|bn|1|1st Mountain Battalion",
        "inf|bn|2|2nd Mountain Battalion",
        "inf|bn|3|3rd Mountain Battalion",
        "inf|bn|4|4th Mountain Battalion",
        "art|co|A|Mountain Artillery Battery",
        "pioneer|list|P|Pioneer Platoon"
      ],"inf","brigade","4"),
      G("Divisional troops",[
        "armor|co|Tk|Armoured Company"
      ])
    ],"October 1942");

  R("independence",1991,"2","2nd Guards Brigade · Gromovi","inf","brigade","Trstenik Barracks · Croatian National Guard",
    "The brigade raised three infantry battalions at different locations between mid-May and late June.",
    [["2nd Guards Brigade • Formation history","https://en.wikipedia.org/wiki/2nd_Guards_Brigade_%28Croatia%29"]],[
      G("Original infantry battalions",[
        "inf|bn|1|1st Infantry Battalion|Trstenik near Dugo Selo · 15 May",
        "inf|bn|2|2nd Infantry Battalion|Sisak · 3 June",
        "inf|bn|3|3rd Infantry Battalion|Duga Resa · 21 June"
      ])
    ],"21 June 1991");

  R("independence",1995,"ST","Split Military District · Operation Storm","inf","corps","Croatian Army · Dalmatia",
    "The district grouped regular Guards formations and mobilised Home Guard regiments for the operation. The list covers Croatian Army forces, with the 9th Guards represented by one battalion.",
    [["ICTY • Gotovina et al., Volume I, Split Military District","https://www.icty.org/x/cases/gotovina/tjug/en/110415_judgement_vol1.pdf#page=42"]],[
      G("Guards",[
        "guards|list|4|4th Guards Brigade",
        "guards|list|7|7th Guards Brigade",
        "guards|bn|2|2nd Battalion, 9th Guards Brigade",
        "guards|bn|81|81st Guards Battalion"
      ]),
      G("Infantry brigades",[
        "inf|list|112|112th Brigade",
        "inf|list|113|113th Brigade",
        "inf|list|141|141st Brigade",
        "inf|list|144|144th Brigade"
      ]),
      G("Home Guard",[
        "inf|reg|6|6th Home Guard Regiment",
        "inf|reg|7|7th Home Guard Regiment",
        "inf|reg|15|15th Home Guard Regiment",
        "inf|reg|126|126th Home Guard Regiment",
        "inf|reg|134|134th Home Guard Regiment",
        "inf|reg|142|142nd Home Guard Regiment"
      ])
    ],"August 1995");

  R("postwar",1998,"HV","Croatian Army · General Staff and military districts","inf","army","Zagreb · Republic of Croatia",
    "The General Staff retained two mechanised Guards brigades. District commands controlled additional Guards units, Home Guard regiments and supporting troops.",
    [["Vojska • Croatian Army, January 1998","http://www.vojska.net/eng/armed-forces/croatia/organization/1998/"]],[
      G("General Staff · Zagreb",[
        "mech|list|1|1st Guards Mechanised Brigade",
        "mech|list|7|7th Guards Mechanised Brigade",
        "pioneer|list|33|33rd Engineer Brigade",
        "art|list|16|16th Rocket Artillery Brigade",
        "at|list|15|15th Anti-Armour Rocket Artillery Brigade",
        "guards|list|1|1st Croatian Guards Brigade · Zdrug",
        "signal|reg|40|40th Signals Regiment",
        "command|bn|66|66th Military Police Battalion"
      ]),
      G("1st District · Karlovac",[
        "mech|list|2|2nd Guards Mechanised Brigade · Gromovi",
        "command|bn|67|67th Military Police Battalion"
      ]),
      G("2nd District · Đakovo and Osijek",[
        "mech|list|5|5th Guards Mechanised Brigade",
        "aa|list|201|201st Air Defence Brigade",
        "command|bn|68|68th Military Police Battalion"
      ]),
      G("3rd Guards Motorised Brigade · 2nd District",[
        "motor|bn|1|1st Motorised Battalion",
        "motor|bn|2|2nd Motorised Battalion",
        "motor|bn|3|3rd Motorised Battalion",
        "motor|bn|4|4th Battalion · Baranjski banovi"
      ],"motor","brigade","3"),
      G("3rd District · Knin",[
        "motor|list|4|4th Guards Motorised Brigade",
        "command|bn|72|72nd Military Police Battalion"
      ]),
      G("4th District · Ston and Dubrovnik",[
        "command|bn|75|75th Military Police Battalion"
      ]),
      G("5th District · Pazin and Rijeka",[
        "inf|list|111|111th Brigade",
        "inf|list|128|128th Brigade",
        "inf|reg|8|8th Home Defence Regiment",
        "inf|reg|119|119th Home Defence Regiment",
        "inf|reg|138|138th Home Defence Regiment",
        "inf|reg|154|154th Home Defence Regiment",
        "aa|list|203|203rd Air Defence Brigade",
        "at|reg|9|9th Anti-Armour Rocket Artillery Regiment",
        "art|reg|12|12th Artillery Regiment",
        "command|bn|71|71st Military Police Battalion",
        "recon|co|268|268th Reconnaissance and Command Company",
        "signal|co|255|255th Signals Company"
      ]),
      G("6th District · Varaždin",[
        "command|co|69|69th Military Police Company"
      ])
    ],"1 January 1998");

  R("home-guard",1916,"42","42nd Home Guard Infantry Division","inf","division","Bukovina · Brusilov offensive",
    "The Croatian Home Guard fought under Austro-Hungarian command. The battle account identifies the 28th and 27th at Okna and elements of III Battalion of the 25th. Company diagrams illustrate the battalion structure.",
    [["Nikola Tominac · Croatian troops in the Brusilov offensive","https://hrcak.srce.hr/en/file/282255#page=15"],
      ["Royal Croatian Home Guard · infantry regiments","https://en.wikipedia.org/wiki/Royal_Croatian_Home_Guard"]],[
      G("Croatian Home Guard regiments",[
        "inf|reg|25|25th Home Guard Infantry Regiment|Zagreb",
        "inf|reg|26|26th Home Guard Infantry Regiment|Karlovac",
        "inf|reg|27|27th Home Guard Infantry Regiment|Sisak",
        "inf|reg|28|28th Home Guard Infantry Regiment|Osijek"
      ],"inf")
    ],"June 1916");

  R("postwar",2000,"1","1st Croatian Guards Corps · change of command","guards","corps","Zagreb · Brijuni · Sinj",
    "The corps had four guard battalions and a separate combat formation. In March the latter disbanded and its personnel transferred to military intelligence and special operations. Company diagrams are illustrative.",
    [["Hrvatski vojnik · Hrvatski gardijski zbor","https://hrvatski-vojnik.hr/hrvatski-gardijski-zbor/"]],[
      G("Guard battalions",[
        "guards|bn|1|1st Ceremonial Guard Battalion",
        "guards|bn|2|2nd Guard Garrison Battalion",
        "guards|bn|3|3rd Naval Ceremonial Guard Battalion|Brijuni",
        "guards|bn|4|4th Special Purpose Guard Battalion|Personal protection duties"
      ],"guards"),
      G("Distinct elements",[
        "cav|list|4|4th Cavalry Platoon|Sinj",
        "guards|list|1|1st Croatian Guards Zdrug|Combat formation disbanded in March"
      ],"guards")
    ],"Early 2000");
})();
