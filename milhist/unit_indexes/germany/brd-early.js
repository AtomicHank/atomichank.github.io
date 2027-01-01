// Year keys select intervals. Each entry dates its own establishment.
// The flag denotes the employing authority. German personnel in Allied
// services remained outside the federal forces.
(() => {
  "use strict";
  const archives = ["Bundesarchiv · German organizations under occupation", "https://www.bundesarchiv.de/im-archiv-recherchieren/archivgut-recherchieren/nach-themen/deutsche-streitkraefte-1945-bis-1949-57/"];
  const services = ["Helmut R. Hammerich · German services under Allied command, pp. 59–60", "https://api.pageplace.de/preview/DT0400.9783486711875_A22203909/preview-9783486711875_A22203909.pdf#page=69"];
  const gsu = ["German Security Unit · chronology of the British services", "https://www.gsu-history.com/zeitstrahl"];
  const labor = ["U.S. Army in Germany · Labor Service history", "https://www.usarmygermany.com/units/HqUSAREUR/USAREUR_LaborSvc.htm"];
  const roster = ["U.S. Army in Germany · Labor Service unit rosters and stations", "https://www.usarmygermany.com/ext/LaborService/units.LS.htm"];
  const group = (title, ...units) => ({title, units});
  // Stop at the named element when the record gives no internal structure.
  const element = (code, title, kind = "hq", station = "", note = "") =>
    ({code, title, kind, station, note, level:"hq"});
  const company = (code, title, kind, station = "", note = "", equip = "foot") =>
    ({code, title, kind, station, note, level:"co", equip});
  const add = record => window.BRD.push({level:"hq", authority:"DE", branch:"hq", ...record});

  add({
    year:1945, id:"north", number:"N", kind:"service", authority:"UK", service:"DHQ",
    title:"German Headquarters North", german:"Deutsches Hauptquartier Nord",
    station:"Hamburg", date:"1945–46",
    notes:[
      "After the German surrender in May 1945, the British used German staff officers in Hamburg to help administer surrendered personnel. The western zones had no independent German army. The Federal Republic came into being in May 1949.",
      "The Hamburg staff began bringing labor companies together on 1 October 1945. German officers directed the work under British supervision. The Labour Service reached about 140,000 personnel in early 1946.",
      "The engineer company below illustrates British employment of German specialists. Its British parent formations changed over time."
    ],
    groups:[
      group("Administration of surrendered personnel",
        element("Nord","Northern Staff","hq","Hamburg","The Wehrmachtstab Nord became the German Headquarters North."),
        element("LS","Labour Service","supply","British zone","Work parties drew heavily on German prisoners of war.")),
      group("British engineer support · August 1945",
        company("104","104th (German) Army Troops Company","engineer","British zone","A former German engineer captain organized the company."))
    ],
    sources:[archives,gsu,services]
  });

  add({
    year:1945, id:"clearance", number:"RLP", kind:"service", branch:"engineer", authority:"FR", service:"EOD",
    title:"Rhineland-Palatinate Clearance Teams", german:"Entmunitionierungskommandos in Rheinland-Pfalz",
    station:"French zone", date:"1946–49",
    notes:[
      "Cities and districts first hired their own specialists or contracted with private firms to clear wartime ordnance. The French occupation authorities later supervised the work. These civilian teams operated separately in each district.",
      "In 1949 the French military government transferred responsibility to German authorities. The state of Rhineland-Palatinate took the district workers into public service."
    ],
    groups:[
      group("Rhine Hesse and the Palatinate · 1946",
        element("WO","Central Explosives Office","engineer","Worms","The Zentralstelle für Sprengwesen handled ordnance disposal. A private firm cleared mines.")),
      group("District clearance teams",
        element("TR","Trier District","engineer","Trier","Clearance began in 1946."),
        element("KO","Koblenz District","engineer","Koblenz","Clearance began in mid-1947."),
        element("MT","Montabaur District","engineer","Montabaur","Clearance began in mid-1947."))
    ],
    sources:[["Rhineland-Palatinate · 75 years of the state ordnance disposal service",
      "https://add.rlp.de/service/presse/detail/75-jahre-kampfmittelraeumdienst-kompetenz-mut-ruhe-durchblick"]]
  });

  add({
    year:1945, id:"transport-304", number:"304", kind:"service", branch:"transport", authority:"UK", service:"GCLO",
    title:"304th Transport Service Group", german:"Deutsche Zivile Arbeitsorganisation",
    station:"British zone", date:"1949",
    notes:[
      "The British established the German Civil Labour Organisation on 1 August 1947. Former members of the Labour Service could volunteer for civilian employment.",
      "The 304th moved supplies and joined British Army of the Rhine exercises from 1949. Its six transport columns shared 142 three-ton trucks. Column numbers here show positions in the diagram. The source gives only a group total."
    ],
    groups:[
      group("Headquarters and maintenance",
        element("HQ","Group Headquarters"),element("WS","Workshop Section","repair")),
      group("Six transport columns",
        ...Array.from({length:6}, (_, i) => company(String(i+1),"Transport Column " + (i+1),"transport","","","truck")))
    ],
    sources:[services,gsu]
  });

  const airliftCompany = (number, station, date) =>
    company(String(number), "Labor Service Company " + number, "supply", station, "Organized in " + date + " for airlift support.");
  add({
    year:1945, id:"airlift", number:"QM", kind:"service", branch:"supply", authority:"US", service:"LS",
    title:"Berlin Airlift Labor Companies", german:"Deutsche Arbeitskompanien der US-Armee",
    station:"Eschborn and Frankfurt-Zeilsheim", date:"August 1948 – September 1949",
    notes:[
      "The U.S. Army recruited German workers in Hesse to handle cargo for the Berlin Airlift. The first two companies assembled at Fulda on 15 August 1948.",
      "The eight companies are grouped by camp. Their airlift assignments ended in 1949. Some company numbers then appeared in other services."
    ],
    groups:[
      group("Eschborn",
        airliftCompany(7441,"Eschborn","August 1948"),airliftCompany(2905,"Eschborn","August 1948"),
        airliftCompany(2958,"Eschborn","February 1949"),airliftCompany(8958,"Eschborn","June 1949")),
      group("Frankfurt-Zeilsheim",
        airliftCompany(4543,"Frankfurt-Zeilsheim","March 1949"),airliftCompany(4052,"Frankfurt-Zeilsheim","March 1949"),
        airliftCompany(8512,"Frankfurt-Zeilsheim","April 1949"),airliftCompany(4060,"Frankfurt-Zeilsheim","May 1949"))
    ],
    sources:[labor,roster]
  });

  const medical = (code, station, note) => company(code, "Medical Service Company " + code, "med", station, note);
  add({
    year:1945, id:"technical-ls", number:"TS", kind:"service", branch:"supply", authority:"US", service:"LS",
    title:"German Technical and Labor Units", german:"Deutsche Dienstgruppen der US-Armee",
    station:"U.S. Army posts in western Germany", date:"October 1949",
    notes:[
      "This selection follows the U.S. Army post roster for October 1949. It includes personnel identified as German in a multinational Labor Service. The posts grouped the units geographically.",
      "A company with detachments at several posts appears once. The notes identify detached platoons where the roster records them."
    ],
    groups:[
      group("Frankfurt Post",
        company("8002","Signal Construction Company 8002","signal","Eschborn"),
        medical("8040","Frankfurt","Platoons 1, 2, 3 and 6."),
        element("8502","Bridge Maintenance Platoon 8502","engineer","Gelnhausen"),
        company("8761","Signal Depot Company 8761","signal","Hanau"),
        company("8958","Ordnance Depot Company 8958","supply","Eschborn")),
      group("Heidelberg and Stuttgart Posts",
        company("7565","Engineer Dump Truck Company 7565","engineer","Mannheim","","truck"),
        medical("8041","Bad Cannstatt","Headquarters and platoons 2 and 4 at Bad Cannstatt. Platoons 1 and 5 at Heidelberg."),
        element("8065","Medical Dispensary Platoon 8065","med","Rhine General Depot")),
      group("Munich and Nuremberg Posts",
        medical("8043","Munich"),medical("8042","Nuremberg")),
      group("Wetzlar Post",
        ...["4030","4033","4054"].map(code => company(code,"Quartermaster Labor Company " + code,"supply","Gießen")),
        medical("8049","Gießen","Platoons 4 and 5.")),
      group("Würzburg Post and Bremerhaven Port of Embarkation",
        {...company("4032","Transportation Service Company 4032","transport","Hammelburg",
          "Headquarters and three platoons at Hammelburg. Two detached platoons supported the Bremerhaven port command.","truck"),platoons:5})
    ],
    sources:[roster,labor]
  });

  const watch = (code, title, platoons) => ({
    ...company(code,title,"security","British sector of Berlin","Company headquarters and " + platoons + " watch platoons."),
    platoons
  });
  add({
    year:1950, id:"watchmen", number:"WS", kind:"service", branch:"security", authority:"UK", service:"GSO",
    title:"Berlin Watchmen’s Service", german:"German Service Organisation Berlin",
    station:"British sector of Berlin", date:"December 1950 – 1955",
    notes:[
      "Berlin retained its special occupation status. The British recruited German guards to secure coal depots and other installations. Small posts often consisted of two or three watchmen.",
      "The original two companies had about 350 personnel between them. In 1955 the service combined them into a single company of about 200. The rows show successive organizations."
    ],
    groups:[
      group("December 1950 · two companies",watch("1","Watch Company 1",4),watch("2","Watch Company 2",4)),
      group("1955 · consolidated company",watch("WS","Watch Company",5))
    ],
    sources:[
      ["248 German Security Unit · 1950–68 organization", "https://www.248gsu.de/geschichte/abzeichen/abzeichen-1950-1968/"],
      ["248 German Security Unit · foundation and service", "https://www.248gsu.de/verein/satzung/"],gsu
    ]
  });

  add({
    year:1950, id:"labor-6941", number:"6941", kind:"service", branch:"security", authority:"US", service:"LS",
    title:"6941st Labor Service Center", german:"Deutsche Wachkompanien der US-Armee",
    station:"Berlin-Lichterfelde", date:"1950–55",
    notes:[
      "German guards protected U.S. facilities in the American sector of Berlin. The 6901st Labor Service Area organized in 1950 became the 6941st Labor Service Center in 1952.",
      "The company list pairs the 1950 activation dates with the companies later assigned to the center. The Guard Battalion designation came in 1969."
    ],
    groups:[
      group("Headquarters",element("6941","Labor Service Center","hq","Roosevelt Barracks")),
      group("Guard companies · August 1950",
        ...["4077","4078"].map(code => company(code,"Guard Company " + code,"security","Berlin","Activated 28 August 1950."))),
      group("Guard companies · September 1950",
        ...["4012","4014"].map(code => company(code,"Guard Company " + code,"security","Berlin","Activated 1 September 1950.")))
    ],
    sources:[roster,
      ["U.S. Army in Germany · Berlin guard service", "https://www.usarmygermany.com/Units/Berlin%20Brigade/USAREUR_Berlin%20Brigade%206.htm"],
      ["6941st Guard Battalion · designations and company history", "https://de.wikipedia.org/wiki/6941st_Guard_Battalion"]
    ]
  });

  add({
    year:1950, id:"french-auxiliaries", number:"AUX", kind:"service", branch:"engineer", authority:"FR", service:"FFA",
    title:"German Auxiliaries in French Service", german:"Deutsche Dienstgruppen bei den französischen Streitkräften",
    station:"French occupation zone", date:"1951",
    notes:[
      "French authorities drew on existing German work details to form labor, guard and transport units. They recruited former German general Kurt Weckmann to help organize the service.",
      "By mid-1951 two German-led engineer battalions served in the French 12th Engineer Regiment. The battalion labels distinguish the two elements. Their official numbers and company rosters are unavailable in the cited account."
    ],
    groups:[
      group("French auxiliary services",
        element("FAMO","Auxiliary Labor Formations","supply","","Formations auxiliaires de main-d’œuvre"),
        element("FAT","Auxiliary Transport Formations","transport","","Formations auxiliaires de transport")),
      {title:"12e régiment du génie · French 12th Engineer Regiment",code:"12",level:"reg",kind:"engineer",units:[
        element("A","German Engineer Battalion A","engineer"),
        element("B","German Engineer Battalion B","engineer")
      ]}
    ],
    sources:[services,archives]
  });

  const bgsChart = ["Federal Border Guard · organization on 15 October 1954", "https://dr-herzfeld.de/autoflaggen/bw/images/bgs-organigramme1954.gif"];
  const bgsKey = ["Federal Border Guard · organization charts and abbreviation key", "https://dr-herzfeld.de/autoflaggen/bw/bg_allg_gl.htm"];
  const bgsHistory = ["Bundesgrenzschutz · organization in 1951–59", "https://de.wikipedia.org/wiki/Bundesgrenzschutz#1951%E2%80%931959"];
  const bgsPosts = ["Gewerkschaftliche Monatshefte · regional commands, May 1953", "https://library.fes.de/gmh/main/pdf-files/gmh/1953/1953-05-a-298.pdf"];
  const bgs = {year:1950, kind:"police", service:"BGS", branch:"police", date:"15 October 1954"};
  add({
    ...bgs, id:"bgs", number:"HQ", title:"Federal Border Guard", german:"Bundesgrenzschutz",
    station:"Bonn",
    notes:[
      "The Federal Republic established the Bundesgrenzschutz in March 1951. It was a federal police force under the Interior Ministry. Many of its members later volunteered for the Bundeswehr.",
      "The October 1954 chart shows four regional commands. Seven land groups each had three battalion-sized Abteilungen. Four Hundertschaften in each Abteilung gave a total of 84 line companies. Signal and construction units served the regional commands directly.",
      "The markers show the closest Army echelon for each police formation. The chart records the establishment. Actual personnel strengths varied."
    ],
    groups:[
      group("Federal Ministry of the Interior",
        element("PKD","Passport Control Directorate","police","","Ten passport control offices reported to the directorate."),
        element("Sch","Border Guard Schools Command","training"),
        element("ZD","Central Offices"))
    ],
    sources:[bgsChart,bgsKey,bgsHistory,bgsPosts]
  });

  const posts = {"III/2":"Coburg","II/5":"Braunschweig","III/5":"Hannover"};
  const borderGroup = number => ({
    title:"Border Guard Group " + number + " · Grenzschutzgruppe " + number,
    level:"reg", kind:"police", code:"GSG " + number,
    units:["I","II","III"].map((roman, i) => {
      const code = roman + "/" + number;
      return {code, title:"Grenzschutzabteilung " + code, level:"bn", kind:"police",
        station:posts[code] || "", equip:"foot", companies:4, start:4*i+1};
    })
  });
  const sector = (suffix, title, german, station, firstGroup, extra = []) => {
    const coastal = firstGroup === 7;
    const support = group("Regional support",
      company("FmH","Signal Company","signal","","Fernmeldehundertschaft"));
    if (!coastal) support.units.push({code:"Bau",title:"Construction Battalion",kind:"engineer",
      level:"bn",equip:"foot",companies:1,start:1,note:"Grenzschutzabteilung Bau with one Bauhundertschaft."});
    const naval = {title:"Maritime Border Guard Group · Grenzschutzgruppe See",level:"reg",kind:"police",code:"See",
      units:[element("I","Seegrenzschutzverband I","police"),element("II","Seegrenzschutzverband II","police")]};
    add({
      ...bgs, id:"bgs-" + suffix.toLowerCase(), number:suffix, parent:"bgs", level:"bde",
      title:title + " Border Guard Command", german:"Grenzschutzkommando " + german, station,
      notes:[
        "The regional headquarters at " + station + " reported to the Federal Ministry of the Interior. The date and unit titles follow the October 1954 organization chart.",
        "Each land group numbered its twelve police companies (Hundertschaften) in three sets of four. Roman numerals identify the Abteilung and the number after the slash identifies its group.",
        coastal ? "Coastal Command also directed two maritime formations. The chart gives no land companies for these units."
          : "A signal company and a construction battalion supported the regional command. The construction battalion had one construction company."
      ],
      groups:[borderGroup(firstGroup),coastal ? naval : borderGroup(firstGroup + 1),support],
      sources:[bgsChart,bgsKey,bgsHistory,bgsPosts,...extra]
    });
  };
  sector("S","Southern","Süd","Munich",1,[
    ["BGS Oerlenbach · III/2 at Coburg", "https://bgsk-oerlenbach.de/wp-content/uploads/2024/07/Bau-und-Bezug-der-BGS-Unterkunft-Oerl.pdf#page=6"]
  ]);
  sector("M","Central","Mitte","Kassel",3);
  sector("N","Northern","Nord","Hannover",5,[
    ["Lower Saxony Archives · Northern Command", "https://www.arcinsys.niedersachsen.de/arcinsys/showFondsDetails?fondsId=2210"],
    ["Siegfried Barracks · Group 5 stations", "https://grenzstreife.de/BGS/Siegfried-Kaserne/siegfried-kaserne.html"]
  ]);
  sector("K","Coastal","Küste","Lübeck",7,[
    ["Kiel chronology · move of Coastal Command in 1955", "https://www.kiel-wiki.de/1954"]
  ]);

  const army = ["Bundeswehr · the Blank Office and Department V", "https://www.bundeswehr.de/de/selbstverstaendnis/geschichte-bundeswehr/geschichte-heer"];
  const build = ["Bundeswehr Centre for Military History · raising the armed services", "https://zms.bundeswehr.de/de/publikationen-ueberblick/zmg-2026-1-bose-70-jahre-aufstellung-teilstreitkraefte-6059428"];
  add({
    year:1950, id:"blank", number:"AB", kind:"command", service:"BK",
    title:"Office of Theodor Blank", german:"Dienststelle Blank · Amt Blank",
    station:"Bonn", date:"26 October 1950 – 7 June 1955",
    notes:[
      "Chancellor Konrad Adenauer appointed Theodor Blank to deal with matters arising from the expansion of Allied forces in Germany. His office also planned a West German contribution to European defense.",
      "The staff initially worked toward a European Defence Community. After the treaty failed in 1954, planning shifted to a national force within NATO. The Federal Republic joined the alliance in May 1955.",
      "These departments formed a planning staff. The field divisions followed after the Ministry of Defence took over its work."
    ],
    groups:[
      group("Office of the Federal Chancellor · summer 1952",
        element("I","Administration and Budget"),
        element("II","Military Planning"),
        element("III","Law and Economics"),
        element("IV","Accommodation and Real Estate"))
    ],
    sources:[army,build,
      ["The Blank Office, 1950–55 · departmental organization", "https://www.degruyterbrill.com/document/doi/10.1524/mgzs.1975.17.1.99/pdf#page=3"]
    ]
  });
  add({
    year:1950, id:"army-v", number:"V", kind:"command", service:"Heer",
    title:"Army Department V", german:"Bundesministerium für Verteidigung · Abteilung V Heer",
    station:"Bonn", date:"June – December 1955",
    notes:[
      "The Blank Office became the Federal Ministry of Defence on 7 June 1955. Theodor Blank became the first defense minister. The Army department had three subdivisions.",
      "On 12 November 1955, Blank presented appointment papers to the first 101 volunteers at the Ermekeil Barracks in Bonn. This date marks the founding of the Bundeswehr.",
      "The military police company at Andernach was among the Army’s first teaching units. It began forming in December. Instruction started in January 1956."
    ],
    groups:[
      group("Army staff · Bonn",
        element("Fü","Command and Training","training","Bonn"),
        element("Org","Organization","hq","Bonn"),
        element("Log","Logistics","supply","Bonn")),
      group("First teaching units · example from 15 December 1955",
        company("MP","Military Police Training Company","police","Andernach",
          "Militärpolizei-Lehrkompanie under Major Bürkner. The unit history lists 6 officers, 137 noncommissioned officers and 33 enlisted soldiers."))
    ],
    sources:[army,build,
      ["Bundeswehr Centre for Military History · Andernach", "https://zms.bundeswehr.de/de/mediathek/angetreten-in-andernach-6037178"],
      ["Feldjäger association · first military police training company", "https://www.feldjaeger.de/gs_orden-in-andernach.html"]
    ]
  });
})();
