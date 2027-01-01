// Soviet occupation zone, HVA and KVP. The year keys open period cards.
// Dates distinguish successive establishments within each period.
(() => {
  "use strict";

  const timeline = ["NVA Forum · police, training units, schools and KVP establishments", "https://nva-forum.de/projekte/zeitleiste_nvabw/zeitleiste_nvabw_c.htm"];
  const formation = ["Helmut Schmidt University · creation of the police formations and HVA", "https://openhsu.ub.hsu-hh.de/bitstream/10.24405/553/1/openHSU_553.pdf#page=59"];
  const medical = ["Medical service chronology · police establishments and training structure", "https://militaermedizin.de/html/zeittafel.html"];
  const earlyAA = ["Army air defense chronology · early police and mixed units", "http://www.tla-der-nva.de/TLA-Geschichte.html"];
  const batteries = ["Rolf Stolpe · KVP air defense commands, stations and batteries in 1955", "https://www.rwd-mb3.de/tla-zeittafel/kvp/kvp.html"];
  const prora = ["Rüdiger Wenzke · the infantry school and military formations at Prora", "https://lernen-aus-der-geschichte.de/wp-content/uploads/2013/01/wenzke-nva-a1a.pdf#page=5"];
  const dresden = ["Gerold Möller collection · Dresden mechanized formation, 1955", "https://commons.wikimedia.org/wiki/File:KVP-Mech.-Bereitschaft-Struktur-1955.jpg"];

  // A roster entry at level hq stops at the named unit. A headquarters marker
  // must not generate a later NVA battalion or a fictitious vehicle allotment.
  const unit = (code, title, kind, station = "", note = "", level = "hq", equip) =>
    ({code, title, kind, station, note, level, ...(equip ? {equip} : {})});
  const group = (title, ...units) => ({title, units});
  const three = fn => [1, 2, 3].map(fn);
  const add = record => window.DDR.push(record);

  add({
    year:1945, id:"vp", number:"GP/B", kind:"police", level:"hq", branch:"hq", title:"Police Readiness Units",
    german:"Deutsche Verwaltung des Innern · Hauptabteilung Grenzpolizei und Bereitschaften",
    station:"Soviet occupation zone", date:"December 1948",
    notes:[
      "German local authorities began rebuilding civilian police forces in May 1945. In Dresden, for example, the city set up a police post in the municipal offices. Border police began work in November 1946.",
      "In 1948 the Soviet military administration ordered 40 police readiness units of 250 personnel each. These units provided a pool of recruits for later military training. The German Democratic Republic came into existence in October 1949.",
      "The diagram shows the common organization once. Each of the four platoons had three squads. The 10,000 authorized police in the readiness units counted separately from the border police."
    ],
    groups:[
      group("Barracked police · 40 readiness units",
        unit("VPB","Police Readiness Unit","police","","Standard establishment of 250 personnel, including a headquarters and bicycle detachment.","co")),
      group("Border police and regional administration",
        unit("GP","Border Police","police","Soviet occupation zone","The border police and readiness units shared a central directorate until July 1949."),
        unit("BB","Brandenburg Police Detachment","police","Berlin perimeter","Brandenburg state police staffed the cordon around the western sectors."),
        unit("TH","Thuringian Border and Readiness Department","hq","Weimar","Hermann Vogt headed the state department in 1948.")),
      group("Medical support",
        unit("VPK","People’s Police Hospital","med","Berlin","The hospital opened in the former garrison hospital in summer 1948."),
        unit("SAN","Medical Training Center","training","Tabarz","Thuringia trained police medical orderlies and infirmary supervisors here."))
    ],
    sources:[formation,timeline,medical,
      ["Hermann Vogt’s memoirs · Dresden police in May 1945","https://www.nva-interessengemeinschaft-halle.de/nva70/1945b.htm"],
      ["Hermann Vogt’s memoirs · Thuringia and Naumburg","https://www.nva-interessengemeinschaft-halle.de/nva70/1945c.htm"]]
  });

  // The first training year ended in October 1950. A and B etc. denote
  // specialties. Appended station keys disambiguate cards, not unit numbers.
  const branches = [
    ["A","Infantry","Infanterie","infantry","974",[
      ["AP","Apolda"],["AO","Apollendorf"],["BE","Berlin"],["DE","Dessau"],["EF","Erfurt"],
      ["F1","Frankenberg",1],["F2","Frankenberg",2],["GE","Gera"],["GO","Gotha"],
      ["KI","Kirchmöser"],["KÜ","Küchensee"],["LA","Langensalza"],["L1","Leipzig",1],
      ["L2","Leipzig",2],["LÖ","Löbau"],["ME","Meiningen"],["MÜ","Mühlhausen"],
      ["PR","Prenzlau"],["QU","Quedlinburg"],["RO","Rostock"],["SB","Stern-Buchholz"],
      ["SU","Suhl"],["WE","Weißenfels"]]],
    ["B","Artillery","Artillerie","arty","815",[
      ["EI","Eiche"],["EF","Erfurt"],["LE","Leipzig"],["LÖ","Löbau"],["KL","Klietz"],
      ["MÜ","Mühlhausen"],["PO","Potsdam"],["SE","Selterhof"]]],
    ["C","Tank","Panzer","tank","1,227",[["BU","Burg"],["PI","Pinnow"],["GR","Großenhain"]]],
    ["D1","Signals","Nachrichten","signal","1,157",[["1","Kochstedt",1],["2","Kochstedt",2]]],
    ["D2","Engineer","Pioniere","engineer","1,148",[["1","Hohenstücken",1],["2","Hohenstücken",2]]]
  ];
  const school = (code,title,station) => unit(code, title+" School","training",station);
  add({
    year:1949, id:"hva", number:"HVA", kind:"command", level:"hq", title:"Main Training Administration",
    german:"Ministerium des Innern · Hauptverwaltung Ausbildung", station:"Berlin", date:"October 1950",
    notes:[
      "The Interior Ministry inherited the training system after the GDR was founded on 7 October 1949. Schools trained officers. The branch units trained junior leaders.",
      "By the end of the first training year the HVA had 38 branch units and 16 schools. The 23 infantry, eight artillery, three tank, two signals and two engineer units appear as separate cards.",
      "Order 500/50 of 22 November 1950 replaced the single-branch system with 24 mixed units. The separate Prora chart shows how the new organization worked in 1951."
    ],
    groups:[
      group("Ten branch schools",
        ...["Döbeln","Naumburg","Prenzlau","Prora","Rostock"].map((town,i)=>school("A"+(i+1),"Infantry",town)),
        ...["Eggesin","Glöwen","Zittau"].map((town,i)=>school("B"+(i+1),"Artillery",town)),
        school("C","Tank","Priemerwald"),school("D","Signals and Engineer","Pirna")),
      group("Six specialist schools",
        school("PK","Political","Torgau"),school("H","Senior Officers’","Kochstedt"),
        school("WT","Weapons Technology","Doberlug"),school("T","Technical","Gotha"),
        school("SP","Sports","Potsdam"),school("DOL","Interpreter","Leipzig")),
      group("Medical support",unit("VPK","Central Police Hospital","med","Leipzig-Wiederitzsch","The hospital trained medical personnel for the schools and branch units."))
    ],
    sources:[timeline,medical,formation,earlyAA]
  });
  for (const [code,title,german,kind,strength,locations] of branches) {
    for (const [key,station,index] of locations) {
      const number = code+key;
      add({
        year:1949, id:"vp-"+number.toLowerCase().replaceAll("ü","ue").replaceAll("ö","oe"),
        number, kind:"police", level:"reg", branch:kind, parent:"hva", date:"October 1950", station,
        title:station+" "+title+" Training Unit"+(index ? " · "+index : ""),
        german:code+"-Bereitschaft · "+german,
        notes:[
          "The HVA chronology reports "+strength+" personnel per "+title.toLowerCase()+" training unit. The letter code "+code+" identified the branch. Additional marker characters distinguish locations and units on this chart.",
          "Each Kommando had three company-sized Abteilungen, each with three platoons. The figures represent trainees. The roster gives no issue of weapons or vehicles for this station."
        ],
        groups:[group("Training battalions",
          ...three(i=>unit(code+"-"+i,["First","Second","Third"][i-1]+" "+title+" Training Battalion",kind,station,"Kommando "+i,"bn","foot")))],
        sources:[timeline,medical,formation]
      });
    }
  }

  add({
    year:1949, id:"prora", number:"PRO", kind:"police", level:"reg", parent:"hva", date:"1951",
    title:"Prora Mixed Training Unit", german:"Gemischte VP-Bereitschaft Prora", station:"Prora, Rügen",
    notes:[
      "The HVA reorganized its infantry school on Rügen as a mixed training unit in 1950. Werner Pilz commanded this regiment-sized formation of about 1,800 personnel.",
      "This chart applies the mixed training establishment to Prora. It shows the three infantry commands, artillery command and specialist detachments. Many S-5 batteries initially lacked guns.",
      "From 1953 Prora housed much of the Schwerin KVP formation. Its artillery, tanks and engineers later helped form the 8th Division."
    ],
    groups:[
      group("A and B commands",
        ...three(i=>unit("A-"+i,["First","Second","Third"][i-1]+" Infantry Training Battalion","infantry","Prora","A-Kommando "+i,"bn","foot")),
        unit("B","Artillery Training Battalion","arty","Prora","B-Kommando")),
      group("Specialist detachments",
        unit("S1","Reconnaissance","recon"),unit("S2","Signals","signal"),
        unit("S3","Engineers","engineer"),unit("S4","Antitank","at"),
        unit("S5","Antiaircraft Battery","aa"),unit("S6","Mortars","mortar"),unit("S7","Tanks","tank"))
    ],
    sources:[prora,earlyAA,timeline,formation]
  });

  // Stolpe distinguishes divisional S-5 units from the territorial commands.
  // The battery numbers below indicate sequence within the chart.
  function airDefense(station, type) {
    const guns = type==="infantry" ? 2 : 4;
    const units = Array.from({length:guns},(_,index)=>{
      const mm = type==="territorial" && index>=2 ? 85 : 37;
      return unit("S5-"+(index+1),["First","Second","Third","Fourth"][index]+" Antiaircraft Battery",
        "aa",station,"Six "+mm+" mm guns","co",mm+"mm");
    });
    if(type!=="territorial") units.push(unit("S5-M","Antiaircraft Machine Gun Company","aa",station,"Twelve 12.7 mm machine guns","co","dshk"));
    return group("S-5 "+(type==="infantry"?"Abteilung":"Kommando")+" · "+station,...units);
  }

  const kvp = data => add({year:1952, date:"December 1955", kind:"command", ...data});
  kvp({
    id:"kvp", number:"HQ", level:"hq", title:"KVP Main Staff",
    german:"Hauptstab der Kasernierten Volkspolizei", station:"Strausberg",
    notes:[
      "The Ministry of the Interior formed the Barracked People’s Police (KVP) from the HVA units on 1 July 1952. The formation at Pasewalk led the first expansion into division-sized readiness formations.",
      "The 1953 reorganization consolidated the regional staffs into two territorial commands. The main staff controlled the Potsdam mechanized formation directly. It moved its own headquarters from Berlin to Strausberg in 1954.",
      "This directory covers ground forces. Seven readiness formations supplied the divisions that entered the National People’s Army in 1956."
    ],
    groups:[
      group("Direct services",
        unit("S5","Antiaircraft Command","aa","Eggersdorf","S-5 Kommando"),
        unit("Kfz","Motor Transport Command","transport","Strausberg-Vorstadt","The KVP formed this command in 1954. It became the nucleus of the defense ministry transport regiment.")),
      group("Selected medical establishments",
        unit("ZKH","KVP Central Hospital","med","Bad Saarow"),
        unit("KH","KVP Hospital","med","Leipzig-Wiederitzsch"),
        unit("MMS","Military Medical Section","training","Greifswald","The university trained military physicians, dentists and pharmacists."))
    ],
    sources:[batteries,medical,timeline,
      ["Strausberg district records · headquarters move","https://www.kek-spk.de/projekt/bestand-rat-des-kreises-strausberg-gereinigt-und-verpackt"],
      ["Motor Transport Regiment 2 · KVP predecessors","https://www.kfz-regiment2.de/geschichte/"]]
  });

  for (const north of [true,false]) {
    const aaStation = north ? "Pasewalk II" : "Leipzig III";
    const groups = [airDefense(aaStation,"territorial")];
    if(north)groups.unshift(group("Separate territorial troops",
      unit("B","Artillery Regiment","arty"),unit("S4","Antitank Regiment","at"),
      unit("D1","Signals Regiment","signal"),unit("D2","Engineer Battalion","engineer")));
    kvp({
      id:north?"tvn":"tvs", number:north?"N":"S", level:"corps", parent:"kvp",
      title:"Territorial Administration "+(north?"North":"South"), german:"Territorialverwaltung "+(north?"Nord":"Süd"),
      station:north?"Pasewalk":"Leipzig", groups,
      notes:[
        north?"The northern administration directed the infantry formations at Prenzlau and Schwerin and the mechanized formation at Eggesin.":
          "The southern administration directed the infantry formations at Erfurt and Halle and the mechanized formation at Dresden. Many units retained only a cadre.",
        "The S-5 command answered directly to the territorial staff. Two batteries had 37 mm guns and two had 85 mm guns. Each battery had six guns.",
        "The chart includes the command’s own documented units. Each subordinate readiness formation has a separate roster."
      ],
      sources:[batteries,timeline,earlyAA]
    });
  }

  const gotha = ["U.S. intelligence report · Gotha tank regiment, 5 March 1954","https://archive.org/details/cia-readingroom-document-cia-rdp80-00810a003800920001-8"];
  const rifle = (code,station,note="",role="Infantry") =>
    unit(code,role+" Command"+(station?" · "+station:""),role==="Infantry"?"infantry":"motor",station,note,"reg","truck");
  const mech = (code,station,note) => rifle(code,station,note,"Mechanized");
  const tank = station => unit("C","Medium Tank Command","tank",station,"C-Kommando","reg","t34");
  const heavy = station => unit("C/S","Heavy Tank and Self-Propelled Gun Command","tank",station,"Schweres C- und SFL-Kommando");
  const mixed = station => unit("C","Tank and Self-Propelled Gun Command","tank",station,"C- und SFL-Kommando");
  const guns = station => unit("B","Artillery Command","arty",station,"B-Kommando");
  const mortars = station => unit("S6","Mortar Command","mortar",station);
  const service = (recon,signal,engineer,school,medical,transport,chemical) => group("Reconnaissance and services",
    unit("S1","Motorcycle Reconnaissance Battalion","recon",recon),
    unit("D1","Signals Battalion","signal",signal),
    unit("D2","Engineer Battalion","engineer",engineer),
    unit("CL","Tank Training Battalion","training",school),
    unit("San","Medical Battalion","med",medical),
    unit("Kfz","Motor Transport Company","transport",transport),
    unit("Sch","Chemical Defense Company","chemical",chemical));
  const regiments = (...units) => group("Regimental commands",...units);

  function readiness(n,number,parent,station,mechanized,description,groups,sources=[]) {
    const tankDivision=n===7||n===9;
    const name=mechanized?"Mechanized":"Infantry";
    const division=tankDivision?"Tank":"Motor Rifle";
    const wiki=tankDivision?"Panzerdivision":"Mot.-Sch%C3%BCtzendivision";
    const ordinal=n+(n===1?"st":"th");
    kvp({
      id:"kvp"+n, number, parent, kind:"kvp", branch:mechanized?"motor":"infantry",
      title:station+" "+name+" Formation", station,
      german:(mechanized?"Mechanisierte Bereitschaft":"A-Bereitschaft")+" "+station,
      successor:n+(tankDivision?"pd":"msd"), groups,
      notes:[
        description,
        "This reconstruction uses the 1955 roster and the units recorded at the 1956 handover to the NVA. A Kommando here was generally regiment-sized. Company diagrams illustrate typical organization. Actual strengths and equipment varied.",
        "The formation supplied the "+ordinal+" "+division+" Division. The marker uses a station abbreviation to distinguish the KVP formations."
      ],
      sources:[...sources,batteries,timeline,medical,
        [ordinal+" "+division+" Division · KVP origins and changes of station","https://de.wikipedia.org/wiki/"+n+"._"+wiki+"_(NVA)"]]
    });
  }

  readiness(1,"POT","kvp","Potsdam",true,
    "The main staff combined three formations west of Berlin under the Potsdam headquarters. Their men entered two mechanized regiments and one infantry regiment in 1956. The S-5 command appears at its documented station. Its exact battery returns are unavailable.",[
      regiments(mech("A-O","Oranienburg","Predecessor of Mechanized Regiment 1"),
        mech("A-P","Potsdam","Predecessor of Mechanized Regiment 2"),
        rifle("A-B","Brandenburg an der Havel","Predecessor of Infantry Regiment 3"),heavy("Burg"),guns("Oranienburg")),
      group("Air defense",unit("S5","Antiaircraft Command","aa","Potsdam VIII")),
      service("","Potsdam","","Burg","","","")
    ]);

  readiness(6,"PRE","tvn","Prenzlau",false,
    "The second and third infantry commands supplied Motor Rifle Regiments 12 and 13. Artillery personnel from the Karpin mortar command joined the Prenzlau artillerymen during conversion.",[
      regiments(rifle("A1","","First infantry command in the standard establishment"),
        rifle("A2","Prenzlau","Second A-Kommando"),rifle("A3","Drögeheide","Third A-Kommando"),
        mixed("Drögeheide"),guns("Prenzlau")),
      airDefense("Torgelow V","infantry"),
      service("","Prenzlau","","Stallberg","","","")
    ]);

  readiness(8,"SCH","tvn","Schwerin",false,
    "The staff moved to Schwerin in 1953. Prora on Rügen remained a major garrison, with the artillery, tanks, air defense, engineers and tank training unit. The S-1 reconnaissance unit moved to Schwerin in October 1953.",[
      regiments(rifle("A1","Stern-Buchholz","First motorized A-Kommando","Motorized Infantry"),
        rifle("A2","Rostock","Second A-Kommando"),rifle("A3","Prora","The infantry regiment at Prora became IR-29."),
        mixed("Prora"),guns("Prora")),
      airDefense("Prora","infantry"),
      service("Schwerin","Schwerin","Prora","Prora","Prora","","Rostock"),
      group("Drivers",unit("KFS","Motor Vehicle School","training","Prora"))
    ],[prora,["8th Division reconnaissance history · move to Schwerin and S-1 company organization","https://api.pageplace.de/preview/DT0400.9783956559556_A35785823/preview-9783956559556_A35785823.pdf#page=48"]]);

  readiness(9,"EGG","tvn","Eggesin",true,
    "The northern mechanized formation had separate medium and heavy tank commands. Its second mechanized command furnished Tank Regiment 23, while the third formed the core of Mechanized Regiment 9.",[
      regiments(mech("A1","","First command in the mechanized establishment"),
        mech("A2","Karpin","Second mechanized command"),mech("A3","Karpin","Third mechanized command"),
        tank("Spechtberg"),heavy(""),guns("Karpin"),mortars("Karpin")),
      airDefense("Altwarp I","mechanized"),
      service("","Eggesin","Eggesin","Eggesin","Ueckermünde","",""),
      group("Drivers",unit("KFS","Motor Vehicle School","training","Eggesin"))
    ]);

  readiness(4,"ERF","tvs","Erfurt",false,
    "Infantry commands at Mühlhausen, Gotha and Gera formed Infantry Regiments 22, 23 and 24. A separate chart gives the earlier organization of the Gotha tank command.",[
      regiments(rifle("A-M","Mühlhausen","Predecessor of Infantry Regiment 22"),
        rifle("A-G","Gotha","Predecessor of Infantry Regiment 23"),rifle("A-R","Gera","Predecessor of Infantry Regiment 24"),
        mixed("Gotha"),guns("Erfurt")),
      airDefense("Gotha II","infantry"),
      service("Weimar","Erfurt","Weimar","","Erfurt","Erfurt","Erfurt"),
      group("Additional divisional units",
        unit("S4","Antitank Battalion","at","Erfurt"),
        unit("KFS","Motor Vehicle School","training","Weimar"),
        unit("L","Readiness Unit Depot","supply","Erfurt"),unit("FB","Field Bakery","supply","Erfurt"),
        unit("BW","Artillery Workshop","repair","Erfurt"),unit("KW","Vehicle and Tractor Workshop","repair","Gotha"),
        unit("KD","Commandant’s Company","security","Erfurt"),unit("FK","Artillery Command Company","hq","Erfurt"),
        unit("LS","Flash and Sound Ranging Company","arty","Erfurt"))
    ],[gotha]);

  readiness(11,"HAL","tvs","Halle",false,
    "The Halle command drew its infantry from three garrisons. The first and second motorized commands supplied Motor Rifle Regiments 16 and 17. The third command provided the nucleus of Motor Rifle Regiment 18.",[
      regiments(rifle("A1","Leipzig","First motorized A-Kommando","Motorized Infantry"),
        rifle("A2","Halle","Second motorized A-Kommando","Motorized Infantry"),
        rifle("A3","Weißenfels","Third A-Kommando"),mixed("Zeithain"),guns("Weißenfels")),
      airDefense("Halle V","infantry"),
      service("","","Zeithain","Zeithain","","Halle","Halle"),
      group("Additional divisional units",
        unit("KFS","Motor Vehicle School","training","Halle"),unit("L","Readiness Unit Depot","supply","Halle"),
        unit("FB","Field Bakery","supply","Halle XII","Part of the second motorized command"),
        unit("BW","Artillery Workshop","repair","Weißenfels"),unit("KW","Motor Vehicle Workshop","repair","Halle"),
        unit("KD","Commandant’s Company","security","Halle"),unit("FK","Artillery Command Company","hq","Halle"),
        unit("LS","Flash and Sound Ranging Company","arty","Halle"))
    ],[["Gerold Möller · origins of the Halle formation","https://www.nva-interessengemeinschaft-halle.de/nva70/1956.htm"]]);

  readiness(7,"DRS","tvs","Dresden",true,
    "The 1955 Dresden organizational chart places three mechanized commands in Saxony, both tank commands at Spremberg and the artillery and air defense at Zittau. The command staff occupied the Albertstadt barracks.",[
      regiments(mech("A-L","Löbau"),mech("A-F","Frankenberg"),mech("A-B","Bärenstein and Marienberg"),
        tank("Spremberg"),heavy("Spremberg"),guns("Zittau"),mortars("")),
      airDefense("Zittau","mechanized"),
      service("Frankenberg","Dresden","Dresden","Spremberg","Dresden","Dresden","Dresden"),
      group("Headquarters and additional services",
        unit("FK","Command Company","hq","Dresden"),
        unit("KFS","Motor Vehicle School","training","Frankenberg"),
        unit("PW","Tank Workshop","repair","Spremberg"),unit("KW","Motor Vehicle Workshop","repair","Dresden"),
        unit("BW","Artillery Workshop","repair","Dresden"),unit("L","Readiness Unit Depot","supply","Dresden"))
    ],[dresden]);

  kvp({
    id:"gotha", number:"GOT", parent:"kvp4", date:"Report of 5 March 1954", kind:"kvp", level:"reg", branch:"tank",
    title:"Gotha Tank Command", german:"C-Kommando Gotha · Bereitschaft Erfurt", station:"Gotha, Flak-Kaserne",
    notes:[
      "The five tank companies had an authorized strength of 50 tanks. Each company called for one command tank and three platoons of three. At the end of 1953 the source reported only three T-34/76s on hand in the entire regiment, all used for training.",
      "The self-propelled gun battalion had all 17 reported SU-76s. Two served with battalion headquarters and five with each of three companies. Each company had a headquarters gun and two platoons of two guns.",
      "The company diagrams show the reported establishment. This single-source report predates the December 1955 division charts."
    ],
    groups:[
      group("Regimental headquarters and support",
        unit("HQ","Headquarters Company","hq","Gotha","Reconnaissance, signals, engineer and tank platoons"),
        unit("W","Maintenance Company","repair","Gotha","Three maintenance platoons"),
        unit("San","Medical Company","med","Gotha"),unit("V","Supply Platoon","supply","Gotha")),
      group("Tank companies",...["1st","2nd","3rd","4th","5th"].map((name,i)=>
        unit("C"+(i+1),name+" Tank Company","tank","Gotha","Authorized ten tanks. The regiment had three on hand.","co","t3476"))),
      group("Self-propelled gun battalion",
        unit("SFL","Battalion Headquarters","arty","Gotha","Two SU-76 self-propelled guns"),
        ...three(i=>unit("S"+i,["1st","2nd","3rd"][i-1]+" Self-Propelled Gun Company","tank","Gotha","Five SU-76s","co","su76")))
    ],
    sources:[gotha]
  });
})();
