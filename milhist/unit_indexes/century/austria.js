"use strict";
(()=>{
  const {R,G}=window.Century;

  R("first-republic",1921,"BH","Bundesheer · Infantry establishment","inf","army","First Republic · Austria",
    "The infantry regulations distinguished line infantry, alpine infantry and cyclist battalions. Each line battalion had three rifle companies and a machine gun company. Alpine regiments varied from two to three battalions.",
    [["Austrian State Archives · Infantry organisation, annex 2","https://www.oesta.gv.at/dam/jcr%3A7bd721bd-e110-4f01-a17a-5e2eeb481a5a/AT-OeStA_AdR-MRang-MR-1.-Rep.-KRP-193.pdf#page=119"],["First Republic Bundesheer · Brigades and divisions","https://de.wikipedia.org/wiki/Bundesheer_%281._Republik%29"]],[
      G("Infantry regiments",[
        "inf|reg|1|1st Infantry Regiment||3|4",
        "inf|reg|2|2nd Infantry Regiment||3|4",
        "inf|reg|3|3rd Infantry Regiment||3|4",
        "inf|reg|4|4th Infantry Regiment||3|4",
        "inf|reg|5|5th Infantry Regiment||3|4",
        "inf|reg|6|6th Infantry Regiment||3|4"
      ]),
      G("Alpine regiments",[
        "inf|reg|7|Alpenjägerregiment 7||3|4",
        "inf|reg|8|Alpenjägerregiment 8||2|4",
        "inf|reg|9|Alpenjägerregiment 9||3|4",
        "inf|reg|10|Alpenjägerregiment 10||2|4",
        "inf|reg|11|Alpenjägerregiment 11||2|4",
        "inf|reg|12|Alpenjägerregiment 12||2|4"
      ]),
      G("Independent battalions",[
        "inf|bn|1|1st Independent Infantry Battalion",
        "inf|bn|2|2nd Independent Infantry Battalion",
        "inf|bn|3|3rd Independent Alpine Battalion",
        "inf|bn|4|4th Independent Alpine Battalion",
        "recon|bn|1|1st Cyclist Battalion",
        "recon|bn|2|2nd Cyclist Battalion",
        "recon|bn|3|3rd Cyclist Battalion",
        "recon|bn|4|4th Cyclist Battalion",
        "recon|bn|5|5th Cyclist Battalion",
        "recon|bn|6|6th Cyclist Battalion"
      ])
    ]);

  R("first-republic",1926,"B","Bundesheer · Six mixed brigades","inf","army","Federal provinces",
    "The proposed 1926 shift to divisions lacked personnel, equipment and funding. Each brigade retained the mixed establishment, shown by role. The two infantry regiments could include alpine infantry. Numbers within the brigade represent establishment positions.",
    [["First Republic Bundesheer · Brigades and divisions","https://de.wikipedia.org/wiki/Bundesheer_%281._Republik%29"],["Austrian State Archives · Brigade and division commands","https://www.archivinformationssystem.at/detail.aspx?ID=585570"]],[
      G("Regional brigades",[
        "inf|list|1|1st Brigade · Burgenland",
        "inf|list|2|2nd Brigade · Vienna",
        "inf|list|3|3rd Brigade · Lower Austria",
        "inf|list|4|4th Brigade · Upper Austria",
        "inf|list|5|5th Brigade · Styria",
        "inf|list|6|6th Brigade · Carinthia, Salzburg, Tyrol and Vorarlberg"
      ]),
      G("Mixed brigade establishment",[
        "inf|reg|1|First infantry regiment",
        "inf|reg|2|Second infantry regiment",
        "recon|bn|FJ|Cyclist battalion",
        "cav|co|D|Dragoon squadron",
        "art|bn|A|Artillery battalion",
        "pioneer|bn|P|Engineer battalion"
      ])
    ]);

  R("federal-state",1938,"1","1st Infantry Division","inf","division","Vienna · Burgenland",
    "The roster shows the Austrian formation before the March annexation. Some regiments assigned battalions to other garrisons. Detached battalions appear with the formation they served.",
    [["Austrian Army · March 1938 formations and garrisons","https://www.lexikon-wehrmacht.de/Wehrmachtbis39/Bundesheer-R.htm"],["First Republic Bundesheer · Brigades and divisions","https://de.wikipedia.org/wiki/Bundesheer_%281._Republik%29"],["Documentation Centre of Austrian Resistance · Army integration in 1938","https://www.doew.at/erkennen/ausstellungen/online-ausstellungen/anschluss-1938/die-eingliederung-des-oesterreichischen-bundesheeres"]],[
      G("Infantry and attached battalions",[
        "inf|reg|1|Infanterieregiment 1 · Kaiser Franz Joseph I|Wiener Neustadt|3|4",
        "inf|bn|II/2|II Battalion · Infanterieregiment 2|Vienna||4",
        "inf|bn|III/2|III Battalion · Infanterieregiment 2|Vienna||4",
        "inf|reg|13|Infanterieregiment 13 · Carl Herzog von Lothringen|Eisenstadt|3|4",
        "inf|bn|III/12|III Battalion · Infanterieregiment 12",
        "recon|bn|2|Feldjägerbataillon 2|Pinkafeld"
      ]),
      G("Artillery and support",[
        "art|reg|1|Leichtes Artillerieregiment 1||3|3",
        "pioneer|bn|1|Pionierbataillon 1",
        "signal|bn|1|Telegraphenbataillon 1",
        "train|bn|1|Kraftfahrabteilung 1"
      ])
    ],"March 1938");

  R("federal-state",1938,"2","2nd Infantry Division","inf","division","Vienna",
    "The roster shows the Austrian formation before the March annexation. Some regiments assigned battalions to other garrisons. Detached battalions appear with the formation they served.",
    [["Austrian Army · March 1938 formations and garrisons","https://www.lexikon-wehrmacht.de/Wehrmachtbis39/Bundesheer-R.htm"],["First Republic Bundesheer · Brigades and divisions","https://de.wikipedia.org/wiki/Bundesheer_%281._Republik%29"],["Documentation Centre of Austrian Resistance · Army integration in 1938","https://www.doew.at/erkennen/ausstellungen/online-ausstellungen/anschluss-1938/die-eingliederung-des-oesterreichischen-bundesheeres"]],[
      G("Infantry and attached battalions",[
        "inf|reg|3|Infanterieregiment 3 · Erzherzog Carl|Vienna|3|4",
        "inf|reg|4|Infanterieregiment 4 · Hoch- und Deutschmeister|Vienna · less III Battalion|2|4",
        "inf|reg|15|Infanterieregiment 15 · Babenberg|Vienna|3|4",
        "inf|bn|III|III Battalion · Tiroler Jägerregiment",
        "guards|bn|G|Gardebataillon"
      ]),
      G("Artillery and support",[
        "art|reg|2|Leichtes Artillerieregiment 2||3|3",
        "at|bn|2|Infanteriekanonenabteilung 2",
        "pioneer|bn|2|Pionierbataillon 2",
        "signal|bn|2|Telegraphenbataillon 2",
        "train|bn|2|Kraftfahrabteilung 2"
      ])
    ],"March 1938");

  R("federal-state",1938,"3","3rd Infantry Division","inf","division","St. Pölten · Lower Austria",
    "The roster shows the Austrian formation before the March annexation. Some regiments assigned battalions to other garrisons. Detached battalions appear with the formation they served.",
    [["Austrian Army · March 1938 formations and garrisons","https://www.lexikon-wehrmacht.de/Wehrmachtbis39/Bundesheer-R.htm"],["First Republic Bundesheer · Brigades and divisions","https://de.wikipedia.org/wiki/Bundesheer_%281._Republik%29"],["Documentation Centre of Austrian Resistance · Army integration in 1938","https://www.doew.at/erkennen/ausstellungen/online-ausstellungen/anschluss-1938/die-eingliederung-des-oesterreichischen-bundesheeres"]],[
      G("Infantry and attached battalions",[
        "inf|reg|5|Infanterieregiment 5 · Carl Vaugoin|Groß-Enzersdorf|3|4",
        "inf|reg|6|Infanterieregiment 6 · Hesser|Krems, St. Pölten and Horn|4|4"
      ]),
      G("Artillery and support",[
        "art|reg|3|Leichtes Artillerieregiment 3||3|3",
        "at|bn|3|Infanteriekanonenabteilung 3",
        "pioneer|bn|3|Pionierbataillon 3",
        "signal|bn|3|Telegraphenbataillon 3",
        "train|bn|3|Kraftfahrabteilung 3"
      ])
    ],"March 1938");

  R("federal-state",1938,"4","4th Infantry Division","inf","division","Linz · Upper Austria",
    "The roster shows the Austrian formation before the March annexation. Some regiments assigned battalions to other garrisons. Detached battalions appear with the formation they served.",
    [["Austrian Army · March 1938 formations and garrisons","https://www.lexikon-wehrmacht.de/Wehrmachtbis39/Bundesheer-R.htm"],["First Republic Bundesheer · Brigades and divisions","https://de.wikipedia.org/wiki/Bundesheer_%281._Republik%29"],["Documentation Centre of Austrian Resistance · Army integration in 1938","https://www.doew.at/erkennen/ausstellungen/online-ausstellungen/anschluss-1938/die-eingliederung-des-oesterreichischen-bundesheeres"]],[
      G("Infantry and attached battalions",[
        "inf|reg|8|Alpenjägerregiment 8 · Kaiserin Maria Theresia|Wels and Gmunden|3|4",
        "inf|reg|14|Infanterieregiment 14 · Hessen|Linz|3|4",
        "inf|reg|17|Infanterieregiment 17|Ried and Braunau|3|4"
      ]),
      G("Artillery and support",[
        "art|reg|4|Leichtes Artillerieregiment 4||3|3",
        "at|bn|4|Infanteriekanonenabteilung 4",
        "pioneer|bn|4|Pionierbataillon 4",
        "signal|bn|4|Telegraphenbataillon 4",
        "train|bn|4|Kraftfahrabteilung 4"
      ])
    ],"March 1938");

  R("federal-state",1938,"5","5th Infantry Division","inf","division","Graz · Styria",
    "The roster shows the Austrian formation before the March annexation. Some regiments assigned battalions to other garrisons. Detached battalions appear with the formation they served.",
    [["Austrian Army · March 1938 formations and garrisons","https://www.lexikon-wehrmacht.de/Wehrmachtbis39/Bundesheer-R.htm"],["First Republic Bundesheer · Brigades and divisions","https://de.wikipedia.org/wiki/Bundesheer_%281._Republik%29"],["Documentation Centre of Austrian Resistance · Army integration in 1938","https://www.doew.at/erkennen/ausstellungen/online-ausstellungen/anschluss-1938/die-eingliederung-des-oesterreichischen-bundesheeres"]],[
      G("Infantry and attached battalions",[
        "inf|reg|9|Alpenjägerregiment 9 · Daun|Graz and Straß|3|4",
        "inf|reg|10|Alpenjägerregiment 10 · Conrad von Hötzendorf|Graz and Radkersburg|3|4",
        "inf|reg|11|Infanterieregiment 11 · Laudon|Leoben and Bruck|3|4"
      ]),
      G("Artillery and support",[
        "art|reg|5|Leichtes Artillerieregiment 5||3|3",
        "at|bn|5|Infanteriekanonenabteilung 5",
        "pioneer|bn|5|Pionierbataillon 5",
        "signal|bn|5|Telegraphenbataillon 5",
        "train|bn|5|Kraftfahrabteilung 5"
      ])
    ],"March 1938");

  R("federal-state",1938,"6","6th Infantry Division","inf","division","Innsbruck · Tyrol and Vorarlberg",
    "The roster shows the Austrian formation before the March annexation. Some regiments assigned battalions to other garrisons. Detached battalions appear with the formation they served.",
    [["Austrian Army · March 1938 formations and garrisons","https://www.lexikon-wehrmacht.de/Wehrmachtbis39/Bundesheer-R.htm"],["First Republic Bundesheer · Brigades and divisions","https://de.wikipedia.org/wiki/Bundesheer_%281._Republik%29"],["Documentation Centre of Austrian Resistance · Army integration in 1938","https://www.doew.at/erkennen/ausstellungen/online-ausstellungen/anschluss-1938/die-eingliederung-des-oesterreichischen-bundesheeres"]],[
      G("Infantry and attached battalions",[
        "inf|reg|TJ|Tiroler Jägerregiment|Innsbruck · less III Battalion|2|4",
        "inf|reg|TL|Tiroler Landesschützenregiment|Solbad Hall|3|4",
        "inf|bn|III/4|III Battalion · Infanterieregiment 4|Landeck",
        "inf|bn|4|Alpenjägerbataillon 4|Bregenz"
      ]),
      G("Artillery and support",[
        "art|reg|6|Leichtes Artillerieregiment 6||3|3",
        "signal|bn|6|Telegraphenbataillon 6",
        "train|bn|6|Kraftfahrabteilung 6"
      ])
    ],"March 1938");

  R("federal-state",1938,"7","7th Infantry Division","inf","division","Klagenfurt · Carinthia and East Tyrol",
    "The roster shows the Austrian formation before the March annexation. Some regiments assigned battalions to other garrisons. Detached battalions appear with the formation they served.",
    [["Austrian Army · March 1938 formations and garrisons","https://www.lexikon-wehrmacht.de/Wehrmachtbis39/Bundesheer-R.htm"],["First Republic Bundesheer · Brigades and divisions","https://de.wikipedia.org/wiki/Bundesheer_%281._Republik%29"],["Documentation Centre of Austrian Resistance · Army integration in 1938","https://www.doew.at/erkennen/ausstellungen/online-ausstellungen/anschluss-1938/die-eingliederung-des-oesterreichischen-bundesheeres"]],[
      G("Infantry and attached battalions",[
        "inf|reg|7|Infanterieregiment 7 · Khevenhüller|Klagenfurt and Wolfsberg|3|4",
        "inf|bn|1|Alpenjägerbataillon 1|Spittal",
        "inf|bn|3|Alpenjägerbataillon 3 · Andreas Hofer|Lienz",
        "inf|bn|5|Alpenjägerbataillon 5|Villach"
      ]),
      G("Artillery and support",[
        "art|reg|7|Leichtes Artillerieregiment 7||3|3",
        "pioneer|bn|7|Pionierbataillon 7",
        "signal|bn|7|Telegraphenbataillon 7",
        "train|bn|7|Kraftfahrabteilung 7"
      ])
    ],"March 1938");

  R("federal-state",1938,"8","8th Infantry Brigade","inf","brigade","Salzburg",
    "The roster shows the Austrian formation before the March annexation. The Salzburg brigade remained independent when the earlier mixed brigades became divisions.",
    [["Austrian Army · March 1938 formations and garrisons","https://www.lexikon-wehrmacht.de/Wehrmachtbis39/Bundesheer-R.htm"],["First Republic Bundesheer · Brigades and divisions","https://de.wikipedia.org/wiki/Bundesheer_%281._Republik%29"],["Documentation Centre of Austrian Resistance · Army integration in 1938","https://www.doew.at/erkennen/ausstellungen/online-ausstellungen/anschluss-1938/die-eingliederung-des-oesterreichischen-bundesheeres"]],[
      G("Infantry and attached battalions",[
        "inf|reg|12|Infanterieregiment 12 · Rainer|Salzburg · less III Battalion|2|4",
        "inf|bn|I/2|I Battalion · Infanterieregiment 2|Saalfelden"
      ]),
      G("Artillery and support",[
        "art|reg|8|Leichtes Artillerieregiment 8||2|3",
        "pioneer|bn|8|Pionierbataillon 8"
      ])
    ],"March 1938");

  R("federal-state",1938,"SD","Schnelle Division","motor","division","Vienna",
    "The mobile division combined truck-borne infantry and horse cavalry. Its armoured battalion at Bruckneudorf had one armoured car company and four light tank companies.",
    [["Austrian Army · March 1938 formations and garrisons","https://www.lexikon-wehrmacht.de/Wehrmachtbis39/Bundesheer-R.htm"],["First Republic Bundesheer · Brigades and divisions","https://de.wikipedia.org/wiki/Bundesheer_%281._Republik%29"]],[
      G("Motorised infantry",[
        "motor|bn|1|Kraftfahrjägerbataillon 1|Neusiedl",
        "motor|bn|2|Kraftfahrjägerbataillon 2|Vienna · Radetzky",
        "motor|bn|3|Kraftfahrjägerbataillon 3|Stockerau · Kopal",
        "motor|bn|4|Kraftfahrjägerbataillon 4|Vienna"
      ]),
      G("Dragoons",[
        "cav|bn|1|Dragonerregiment 1 · Prinz Eugen|Stockerau",
        "cav|bn|2|Dragonerregiment 2 · Montecuccoli|Enns"
      ]),
      G("Panzerwagenbataillon",[
        "recon|co|P|ADGZ armoured car company",
        "armor|co|1|1st Light Tank Company|CV 33 and CV 35",
        "armor|co|2|2nd Light Tank Company|CV 33 and CV 35",
        "armor|co|3|3rd Light Tank Company|CV 33 and CV 35",
        "armor|co|4|4th Light Tank Company|CV 33 and CV 35"
      ],"armor","bn","PW"),
      G("Support",[
        "art|reg|9|Leichtes Artillerieregiment 9",
        "pioneer|co|E|Motorised engineer company",
        "signal|bn|S|Motorised signals battalion"
      ])
    ],"March 1938");

  R("occupation",1952,"BG","B-Gendarmerie · Regional schools","inf","list","Western occupation zones",
    "Austria organised mobile police formations as gendarmerie schools while the country remained under Allied occupation. The five staffed schools served as battalion cadres. Tyrol II initially existed only on paper.",
    [["Austrian Bundesheer · Founding of the B-Gendarmerie","https://www.bundesheer.at/fileadmin/Bilder/100_Unser_Bundesheer/140_Geschichte/B-Gendarmerie/bgend-mehr-als-episode.pdf#page=5"],["Interior Ministry · From B-Gendarmerie to Bundesheer","https://www.bmi.gv.at/magazinfiles/2015/09_10/files/60_jahre_bundesheer.pdf#page=1"]],[
      G("Gendarmerieschulen",[
        "inf|bn|O1|Oberösterreich I",
        "inf|bn|O2|Oberösterreich II",
        "inf|bn|ST|Steiermark",
        "inf|bn|K|Kärnten",
        "inf|bn|T1|Tirol I",
        "inf|list|T2|Tirol II|Planned only"
      ])
    ],"October 1952");

  R("cold-war",1958,"7","7. Gebirgsbrigade","inf","brigade","Carinthia",
    "The mountain brigade formed in 1956. An artillery battalion followed in 1957 and engineers joined the next year.",
    [["Austrian Bundesheer · 7th Jäger Brigade history and units","https://www.bundesheer.at/download_archiv/pdfs/wissenswertes_7jgbrig.pdf#page=1"]],[
      G("Mountain infantry and support",[
        "inf|bn|25|Feldjägerbataillon 25",
        "inf|bn|26|Jägerbataillon 26",
        "art|bn|7|Brigadeartillerieabteilung 7",
        "pioneer|bn|7|Pionierbataillon 7"
      ])
    ]);

  R("cold-war",1963,"7","7. Jägerbrigade","inf","brigade","Carinthia",
    "The 1962 reform changed the brigade designation. A headquarters battalion and the 27th training battalion formed in 1963.",
    [["Austrian Bundesheer · 7th Jäger Brigade history and units","https://www.bundesheer.at/download_archiv/pdfs/wissenswertes_7jgbrig.pdf#page=1"]],[
      G("Brigade troops",[
        "hq|bn|7|Stabsbataillon 7",
        "inf|bn|25|Jägerbataillon 25",
        "inf|bn|26|Jägerbataillon 26",
        "inf|bn|27|Jägerbataillon 27|Training",
        "art|bn|7|Brigadeartillerieabteilung 7",
        "pioneer|bn|7|Pionierbataillon 7"
      ])
    ]);

  R("cold-war",1989,"P3","3. Panzergrenadierbrigade","mech","brigade","Mautern",
    "The standing brigade combined M60 tanks and mechanised infantry with M109 self-propelled artillery. An army reconnaissance battalion reinforced the brigade in the mobilisation plan.",
    [["NATO Order of Battle, Mod 8 · Austria, land forces","https://studylib.net/doc/27872854/nato-order-of-battle-mod-8"],["Austrian Army · 1980s brigade establishments","https://www.fireandfury.com/orbats/modcwaustria.pdf#page=2"],["1st Panzergrenadier Division · Formation history","https://de.wikipedia.org/wiki/1._Panzergrenadierdivision_%28Bundesheer%29"]],[
      G("Brigade battalions",[
        "hq|bn|3|Panzerstabsbataillon 3",
        "armor|bn|10|Panzerbataillon 10",
        "mech|bn|9|Panzergrenadierbataillon 9",
        "recon|bn|HA|Heeresaufklärungsbataillon|Attached",
        "art|bn|3|Panzerartilleriebataillon 3"
      ])
    ]);

  R("cold-war",1989,"P4","4. Panzergrenadierbrigade","mech","brigade","Linz",
    "The standing brigade combined M60 tanks and mechanised infantry with M109 self-propelled artillery. A separate tank destroyer battalion operated Kürassiers.",
    [["NATO Order of Battle, Mod 8 · Austria, land forces","https://studylib.net/doc/27872854/nato-order-of-battle-mod-8"],["Austrian Army · 1980s brigade establishments","https://www.fireandfury.com/orbats/modcwaustria.pdf#page=2"],["1st Panzergrenadier Division · Formation history","https://de.wikipedia.org/wiki/1._Panzergrenadierdivision_%28Bundesheer%29"]],[
      G("Brigade battalions",[
        "hq|bn|4|Panzerstabsbataillon 4",
        "armor|bn|14|Panzerbataillon 14",
        "mech|bn|13|Panzergrenadierbataillon 13",
        "at|bn|7|Jagdpanzerbataillon 7",
        "art|bn|4|Panzerartilleriebataillon 4"
      ])
    ]);

  R("cold-war",1989,"P9","9. Panzergrenadierbrigade","mech","brigade","Götzendorf",
    "The standing brigade combined M60 tanks and mechanised infantry with M109 self-propelled artillery. A separate tank destroyer battalion operated Kürassiers.",
    [["NATO Order of Battle, Mod 8 · Austria, land forces","https://studylib.net/doc/27872854/nato-order-of-battle-mod-8"],["Austrian Army · 1980s brigade establishments","https://www.fireandfury.com/orbats/modcwaustria.pdf#page=2"],["1st Panzergrenadier Division · Formation history","https://de.wikipedia.org/wiki/1._Panzergrenadierdivision_%28Bundesheer%29"],["9th Panzergrenadier Brigade · Battalions and garrisons","https://de.wikipedia.org/wiki/9._Panzergrenadierbrigade"]],[
      G("Brigade battalions",[
        "hq|bn|9|Panzerstabsbataillon 9",
        "armor|bn|33|Panzerbataillon 33",
        "mech|bn|35|Panzergrenadierbataillon 35",
        "at|bn|1|Jagdpanzerbataillon 1",
        "art|bn|9|Panzerartilleriebataillon 9"
      ])
    ]);

  R("cold-war",1989,"J1","1. Jägerbrigade","motor","brigade","Lower Austria",
    "The wartime organisation paired three motorised infantry battalions with a headquarters battalion and brigade artillery. Mobilisation brought the reserve elements up to strength.",
    [["NATO Order of Battle, Mod 8 · Austria, land forces","https://studylib.net/doc/27872854/nato-order-of-battle-mod-8"],["Austrian Army · 1980s brigade establishments","https://www.fireandfury.com/orbats/modcwaustria.pdf#page=2"]],[
      G("Brigade battalions",[
        "hq|bn|1|Stabsbataillon 1",
        "motor|bn|1|Jägerbataillon 1",
        "motor|bn|2|Jägerbataillon 2",
        "motor|bn|3|Jägerbataillon 3",
        "art|bn|1|Brigadeartilleriebataillon 1|105 mm M101 howitzers"
      ])
    ]);

  R("cold-war",1989,"J2","2. Jägerbrigade","motor","brigade","Wiener Neustadt and Baden",
    "The wartime organisation paired three motorised infantry battalions with a headquarters battalion and brigade artillery. Mobilisation brought the reserve elements up to strength.",
    [["NATO Order of Battle, Mod 8 · Austria, land forces","https://studylib.net/doc/27872854/nato-order-of-battle-mod-8"],["Austrian Army · 1980s brigade establishments","https://www.fireandfury.com/orbats/modcwaustria.pdf#page=2"]],[
      G("Brigade battalions",[
        "hq|bn|2|Stabsbataillon 2",
        "motor|bn|4|Jägerbataillon 4",
        "motor|bn|5|Jägerbataillon 5",
        "motor|bn|6|Jägerbataillon 6",
        "art|bn|2|Brigadeartilleriebataillon 2|105 mm M101 howitzers"
      ])
    ]);

  R("cold-war",1989,"J3","3. Jägerbrigade","motor","brigade","Klosterneuburg and Krems",
    "The wartime organisation paired three motorised infantry battalions with a headquarters battalion and brigade artillery. Mobilisation brought the reserve elements up to strength.",
    [["NATO Order of Battle, Mod 8 · Austria, land forces","https://studylib.net/doc/27872854/nato-order-of-battle-mod-8"],["Austrian Army · 1980s brigade establishments","https://www.fireandfury.com/orbats/modcwaustria.pdf#page=2"]],[
      G("Brigade battalions",[
        "hq|bn|3|Stabsbataillon 3",
        "motor|bn|10|Jägerbataillon 10",
        "motor|bn|11|Jägerbataillon 11",
        "motor|bn|12|Jägerbataillon 12",
        "art|bn|3|Brigadeartilleriebataillon 3|105 mm M101 howitzers"
      ])
    ]);

  R("cold-war",1989,"J4","4. Jägerbrigade","motor","brigade","Linz",
    "The wartime organisation paired three motorised infantry battalions with a headquarters battalion and brigade artillery. Mobilisation brought the reserve elements up to strength.",
    [["NATO Order of Battle, Mod 8 · Austria, land forces","https://studylib.net/doc/27872854/nato-order-of-battle-mod-8"],["Austrian Army · 1980s brigade establishments","https://www.fireandfury.com/orbats/modcwaustria.pdf#page=2"]],[
      G("Brigade battalions",[
        "hq|bn|4|Stabsbataillon 4",
        "motor|bn|14|Jägerbataillon 14",
        "motor|bn|15|Jägerbataillon 15",
        "motor|bn|16|Jägerbataillon 16",
        "art|bn|4|Brigadeartilleriebataillon 4|105 mm M101 howitzers"
      ])
    ]);

  R("cold-war",1989,"J5","5. Jägerbrigade","motor","brigade","South-west Styria",
    "The wartime organisation paired three motorised infantry battalions with a headquarters battalion and brigade artillery. Mobilisation brought the reserve elements up to strength.",
    [["NATO Order of Battle, Mod 8 · Austria, land forces","https://studylib.net/doc/27872854/nato-order-of-battle-mod-8"],["Austrian Army · 1980s brigade establishments","https://www.fireandfury.com/orbats/modcwaustria.pdf#page=2"]],[
      G("Brigade battalions",[
        "hq|bn|5|Stabsbataillon 5",
        "motor|bn|17|Jägerbataillon 17",
        "motor|bn|18|Jägerbataillon 18",
        "motor|bn|19|Jägerbataillon 19",
        "art|bn|5|Brigadeartilleriebataillon 5|105 mm M101 howitzers"
      ])
    ]);

  R("cold-war",1989,"J6","6. Jägerbrigade","motor","brigade","Tyrol",
    "The wartime organisation paired three motorised infantry battalions with a headquarters battalion and brigade artillery. Mobilisation brought the reserve elements up to strength.",
    [["NATO Order of Battle, Mod 8 · Austria, land forces","https://studylib.net/doc/27872854/nato-order-of-battle-mod-8"],["Austrian Army · 1980s brigade establishments","https://www.fireandfury.com/orbats/modcwaustria.pdf#page=2"]],[
      G("Brigade battalions",[
        "hq|bn|6|Stabsbataillon 6",
        "motor|bn|21|Jägerbataillon 21",
        "motor|bn|22|Jägerbataillon 22",
        "motor|bn|24|Jägerbataillon 24",
        "art|bn|6|Brigadeartilleriebataillon 6|105 mm M101 howitzers"
      ])
    ]);

  R("cold-war",1989,"J7","7. Jägerbrigade","motor","brigade","Eastern Carinthia",
    "The wartime organisation paired three motorised infantry battalions with a headquarters battalion and brigade artillery. Mobilisation brought the reserve elements up to strength.",
    [["NATO Order of Battle, Mod 8 · Austria, land forces","https://studylib.net/doc/27872854/nato-order-of-battle-mod-8"],["Austrian Army · 1980s brigade establishments","https://www.fireandfury.com/orbats/modcwaustria.pdf#page=2"]],[
      G("Brigade battalions",[
        "hq|bn|7|Stabsbataillon 7",
        "motor|bn|25|Jägerbataillon 25",
        "motor|bn|26|Jägerbataillon 26",
        "motor|bn|27|Jägerbataillon 27",
        "art|bn|7|Brigadeartilleriebataillon 7|105 mm M101 howitzers"
      ])
    ]);

  R("cold-war",1989,"J8","8. Jägerbrigade","motor","brigade","Salzburg",
    "The wartime organisation paired three motorised infantry battalions with a headquarters battalion and brigade artillery. Mobilisation brought the reserve elements up to strength.",
    [["NATO Order of Battle, Mod 8 · Austria, land forces","https://studylib.net/doc/27872854/nato-order-of-battle-mod-8"],["Austrian Army · 1980s brigade establishments","https://www.fireandfury.com/orbats/modcwaustria.pdf#page=2"]],[
      G("Brigade battalions",[
        "hq|bn|8|Stabsbataillon 8",
        "motor|bn|29|Jägerbataillon 29",
        "motor|bn|30|Jägerbataillon 30",
        "motor|bn|31|Jägerbataillon 31",
        "art|bn|8|Brigadeartilleriebataillon 8|105 mm M101 howitzers"
      ])
    ]);

  R("post-cold-war",1999,"7","7. Jägerbrigade · Reorganisation","inf","brigade","Klagenfurt · Carinthia",
    "The brigade reformed on 1 April with a regular cadre and three Jäger battalions. Its headquarters battalion included reconnaissance and engineer companies in separate garrisons.",
    [["Austrian Bundesheer · 7th Jäger Brigade history and units","https://www.bundesheer.at/download_archiv/pdfs/wissenswertes_7jgbrig.pdf#page=1"]],[
      G("Infantry battalions",[
        "inf|bn|18|Jägerbataillon 18|St. Michael",
        "inf|bn|25|Jägerbataillon 25|Khevenhüller-Kaserne",
        "inf|bn|26|Jägerbataillon 26|Spittal an der Drau"
      ]),
      G("Stabsbataillon 7",[
        "recon|co|AU|Aufklärungskompanie|Bleiburg",
        "pioneer|co|PI|Pionierkompanie|Leibnitz"
      ],"hq","bn","7")
    ],"April 1999");

  R("cold-war",1960,"P9","9. Panzergrenadierbrigade · Formation","mech","brigade","Götzendorf · Lower Austria",
    "Two tank battalions served with the brigade at formation. The armoured artillery contribution was initially a single company.",
    [["9th Panzergrenadier Brigade · Battalions and garrisons","https://de.wikipedia.org/wiki/9._Panzergrenadierbrigade"]],[
      G("Armour and infantry",[
        "armor|bn|33|Panzerbataillon 33|Götzendorf",
        "armor|bn|34|Panzerbataillon 34|Zwölfaxing",
        "mech|bn|35|Panzergrenadierbataillon 35|Großmittel"
      ]),
      G("Artillery and supply",[
        "art|co|3|3. Kompanie · Panzerartillerieabteilung 9|Kaisersteinbruch",
        "train|bn|9|Panzerversorgungsbataillon 9|Götzendorf"
      ])
    ],"1 August 1960");

  R("post-cold-war",1998,"P9","9. Panzergrenadierbrigade · Final establishment","mech","brigade","Lower Austria",
    "The brigade disbanded on 1 November 1998. Its headquarters and armoured staff battalion contributed personnel to the new command for international operations.",
    [["9th Panzergrenadier Brigade · Battalions and garrisons","https://de.wikipedia.org/wiki/9._Panzergrenadierbrigade"]],[
      G("Brigade units",[
        "hq|bn|9|Panzerstabsbataillon 9|Götzendorf",
        "armor|bn|33|Panzerbataillon 33|Zwölfaxing",
        "at|bn|1|Jagdpanzerbataillon 1|Wiener Neustadt",
        "mech|bn|35|Panzergrenadierbataillon 35|Großmittel",
        "art|bn|9|Panzerartilleriebataillon 9|Baden"
      ])
    ],"Before November 1998");

  R("occupation",1955,"BG","B-Gendarmerie · border security transition","police","list","Austria",
    "About 7,500 personnel formed the nucleus of the new army. In July the provisional frontier detachments succeeded the gendarmerie formations.",
    [["Austrian Armed Forces · formation of the Second Republic’s army","https://www.bmlv.gv.at/facts/50jahrebh/geschichte/index.shtml"]],[
      G("Transition",[
        {kind:"police",level:"co",short:"BG",title:"B-Gendarmerie",note:"Approximate national strength",roll:[["All ranks",7500,"rifle",50]]},
        "inf|list|GS|Provisional frontier security detachments",
        "command|list|LV|Office of National Defence"
      ],"police")
    ],"July 1955");
  const lineCompanies1937=()=>[
    {kind:"inf",short:"1",title:"Rifle Company 1"},
    {kind:"inf",short:"2",title:"Rifle Company 2"},
    {kind:"inf",short:"3",title:"Rifle Company 3"},
    {kind:"mg",short:"MG",title:"Machine Gun Company"}
  ];
  R("federal-state",1937,"1","Division 1 · Burgenland","inf","division","Vienna",
    "The standing army table lists this division under Vienna. A line regiment had three battalions. Each battalion had three rifle companies and one machine-gun company. Numbers within branches show places in the table.",
    [["League of Nations · Armaments Year-Book 1937 · Austria","https://deriv.nls.uk/dcn23/1952/8738/195287389.23.pdf#page=53"]],[
      G("Infantry and specialist units",[
        {kind:"inf",level:"reg",short:"1",title:"Infantry regiment 1",bns:3,subunits:lineCompanies1937()},
        {kind:"inf",level:"reg",short:"2",title:"Infantry regiment 2",bns:3,subunits:lineCompanies1937()},
        {kind:"inf",level:"reg",short:"3",title:"Infantry regiment 3",bns:3,subunits:lineCompanies1937()},
        "inf|bn|L|Light infantry battalion"
      ],"inf"),
      G("Divisional troops",[
        "art|reg|A|Light artillery regiment",
        "pioneer|bn|E|Pioneer battalion",
        "signal|bn|S|Telegraph battalion",
        "train|list|T|Motor transport group"
      ],"support")
    ]);
  R("federal-state",1937,"2","Division 2 · Vienna","inf","division","Vienna",
    "The standing army table lists this division under Vienna. A line regiment had three battalions. Each battalion had three rifle companies and one machine-gun company. Numbers within branches show places in the table.",
    [["League of Nations · Armaments Year-Book 1937 · Austria","https://deriv.nls.uk/dcn23/1952/8738/195287389.23.pdf#page=53"]],[
      G("Infantry and specialist units",[
        {kind:"inf",level:"reg",short:"1",title:"Infantry regiment 1",bns:3,subunits:lineCompanies1937()},
        {kind:"inf",level:"reg",short:"2",title:"Infantry regiment 2",bns:3,subunits:lineCompanies1937()},
        {kind:"inf",level:"reg",short:"3",title:"Infantry regiment 3",bns:3,subunits:lineCompanies1937()},
        "guards|bn|G|Guards battalion"
      ],"inf"),
      G("Divisional troops",[
        "art|reg|A|Light artillery regiment",
        "pioneer|bn|E|Pioneer battalion",
        "signal|bn|S|Telegraph battalion",
        "train|list|T|Motor transport group"
      ],"support")
    ]);
  R("federal-state",1937,"3","Division 3 · Lower Austria","inf","division","St. Pölten",
    "The standing army table lists this division under St. Pölten. A line regiment had three battalions. Each battalion had three rifle companies and one machine-gun company. Numbers within branches show places in the table.",
    [["League of Nations · Armaments Year-Book 1937 · Austria","https://deriv.nls.uk/dcn23/1952/8738/195287389.23.pdf#page=53"]],[
      G("Infantry and specialist units",[
        {kind:"inf",level:"reg",short:"1",title:"Infantry regiment 1",bns:3,subunits:lineCompanies1937()},
        {kind:"inf",level:"reg",short:"2",title:"Infantry regiment 2",bns:3,subunits:lineCompanies1937()},
        "pioneer|bn|B|Bridging battalion"
      ],"inf"),
      G("Divisional troops",[
        "art|reg|A|Light artillery regiment",
        "pioneer|bn|E|Pioneer battalion",
        "signal|bn|S|Telegraph battalion",
        "train|list|T|Motor transport group"
      ],"support")
    ]);
  R("federal-state",1937,"4","Division 4 · Upper Austria","inf","division","Linz",
    "The standing army table lists this division under Linz. A line regiment had three battalions. Each battalion had three rifle companies and one machine-gun company. Numbers within branches show places in the table.",
    [["League of Nations · Armaments Year-Book 1937 · Austria","https://deriv.nls.uk/dcn23/1952/8738/195287389.23.pdf#page=53"]],[
      G("Infantry and specialist units",[
        {kind:"inf",level:"reg",short:"1",title:"Infantry regiment 1",bns:3,subunits:lineCompanies1937()},
        {kind:"inf",level:"reg",short:"M",title:"Alpine infantry regiment",bns:3,subunits:lineCompanies1937()}
      ],"inf"),
      G("Divisional troops",[
        "art|reg|A|Light artillery regiment",
        "pioneer|bn|E|Pioneer battalion",
        "signal|bn|S|Telegraph battalion",
        "train|list|T|Motor transport group"
      ],"support")
    ]);
  R("federal-state",1937,"5","Division 5 · Styria","inf","division","Graz",
    "The standing army table lists this division under Graz. A line regiment had three battalions. Each battalion had three rifle companies and one machine-gun company. Numbers within branches show places in the table.",
    [["League of Nations · Armaments Year-Book 1937 · Austria","https://deriv.nls.uk/dcn23/1952/8738/195287389.23.pdf#page=53"]],[
      G("Infantry and specialist units",[
        {kind:"inf",level:"reg",short:"1",title:"Infantry regiment 1",bns:3,subunits:lineCompanies1937()},
        {kind:"inf",level:"reg",short:"I",title:"Alpine infantry regiment I",bns:3,subunits:lineCompanies1937()},
        {kind:"inf",level:"reg",short:"II",title:"Alpine infantry regiment II",bns:3,subunits:lineCompanies1937()}
      ],"inf"),
      G("Divisional troops",[
        "art|reg|A|Light artillery regiment",
        "pioneer|bn|E|Pioneer battalion",
        "signal|bn|S|Telegraph battalion",
        "train|list|T|Motor transport group"
      ],"support")
    ]);
  R("federal-state",1937,"6","Division 6 · Salzburg, North Tyrol and Vorarlberg","inf","division","Innsbruck",
    "The standing army table lists this division under Innsbruck. A line regiment had three battalions. Each battalion had three rifle companies and one machine-gun company. Numbers within branches show places in the table.",
    [["League of Nations · Armaments Year-Book 1937 · Austria","https://deriv.nls.uk/dcn23/1952/8738/195287389.23.pdf#page=53"]],[
      G("Infantry and specialist units",[
        {kind:"inf",level:"reg",short:"F",title:"Tyrolean fusiliers",bns:3,subunits:lineCompanies1937()},
        {kind:"inf",level:"reg",short:"I",title:"Tyrolean infantry",bns:3,subunits:lineCompanies1937()},
        "inf|bn|M|Alpine infantry battalion",
        "art|co|M|Mountain howitzer battery"
      ],"inf"),
      G("Divisional troops",[
        "art|reg|A|Light artillery regiment",
        "signal|bn|S|Telegraph battalion",
        "train|list|T|Motor transport group"
      ],"support")
    ]);
  R("federal-state",1937,"7","Division 7 · Carinthia and East Tyrol","inf","division","Klagenfurt",
    "The standing army table lists this division under Klagenfurt. A line regiment had three battalions. Each battalion had three rifle companies and one machine-gun company. Numbers within branches show places in the table.",
    [["League of Nations · Armaments Year-Book 1937 · Austria","https://deriv.nls.uk/dcn23/1952/8738/195287389.23.pdf#page=53"]],[
      G("Infantry and specialist units",[
        {kind:"inf",level:"reg",short:"1",title:"Infantry regiment 1",bns:3,subunits:lineCompanies1937()},
        "inf|bn|M1|Alpine battalion I",
        "inf|bn|M2|Alpine battalion II",
        "inf|bn|M3|Alpine battalion III"
      ],"inf"),
      G("Divisional troops",[
        "art|reg|A|Light artillery regiment",
        "pioneer|bn|E|Pioneer battalion",
        "signal|bn|S|Telegraph battalion",
        "train|list|T|Motor transport group"
      ],"support")
    ]);
})();
