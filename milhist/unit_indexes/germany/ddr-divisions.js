// Active divisions. Snapshot dates refer to the organization, not a unit strength return.
(() => {
  "use strict";
  const years = [1956,1962,1972,1980,1988,1989,1990];
  const ordinal = n => n + ((n % 100 >= 11 && n % 100 <= 13) ? "th" : ({1:"st",2:"nd",3:"rd"}[n % 10] || "th"));
  const divisionHistory = (n,pd) => ["Division history, garrisons and redesignations · German Wikipedia",
    "https://de.wikipedia.org/wiki/" + n + "._" + (pd ? "Panzerdivision" : "Mot.-Sch%C3%BCtzendivision") + "_(NVA)"];
  const airDefense = n => ["Rolf Stolpe · Air defense unit history, No. " + n,
    "https://www.rwd-mb3.de/tla-zeittafel/hist/fr-" + n + ".html"];
  const missileHistory = n => ["Tactical missile battalion chronology · RA-" + n,
    "https://raketentruppen.de/ra-" + n + "/html/geschichte.html"];
  const lateSources = [
    ["NVA 1.0 · 1988 establishments down to company and battery", "https://de.scribd.com/document/977030551/nva-10"],
    ["P. Müller · Divisional artillery holdings before December 1988", "https://www.rwd-mb3.de/bestand/best_stan.htm"],
    ["Rolf Stolpe · Divisional missile batteries in 1988", "https://www.rwd-mb3.de/tla-zeittafel/nva/1987-1989.html"],
    ["Die Nationale Volksarmee · 1989 station lists and training bases", "https://static.wixstatic.com/ugd/a4b752_c24ed2b1d8cf4e5fbd04deed8ac8642a.pdf"]
  ];
  // Garrison changes are applied at the first snapshot following the move.
  function roster(n,year) {
    const start = year === 1956, late = year >= 1988, cut = year >= 1989, last = year === 1990;
    const pd = n === 7 || n === 9, kind = pd ? "pd" : "msd";
    const station = {1:"Potsdam",4:"Erfurt",6:"Prenzlau",7:"Dresden",8:"Schwerin",9:"Eggesin",11:"Halle (Saale)"}[n];
    const sources = [divisionHistory(n,pd)];
    if (n !== 6) sources.push(airDefense(n));
    const notes = [];
    const maneuver = [], fire = [], support = [], services = [], training = [];
    const add = (list,kind,level,prefix,num,title,station,props) =>
      list.push({kind,level,code:prefix+"-"+num,title:ordinal(num)+" "+title,station,...props});
    const unit = (list,kind,level,prefix,title,where,props) => add(list,kind,level,prefix,n,title,where,props);
    const tankModel = start ? ([9,11].includes(n) ? "t54" : "t34") :
      year === 1962 ? (pd || n === 11 ? "t54" : "t34") :
      (n === 9 && late) || (n === 7 && cut) ? "t72" : "t55";
    const truck = start && [4,6,8].includes(n);
    const carrier = truck ? "truck" : year < 1972 ? "btr" :
      year === 1972 ? (pd ? "btr50" : "btr60") : late ? "btr70" : "btr60";
    function msr(num,where,bmp=false,note="") {
      const mech = start && n === 9;
      let equip = bmp && year >= 1980 ? "bmp1" : carrier;
      if (num === 2 && year === 1988) equip = "btr60";
      if (num === 23 && year === 1972) equip = "btr";
      if (num === 9 && late) note = "Two companies used BMP-2s, one each in I and II Battalions. The diagrams follow the 1988 roster’s numbering.";
      if (num === 23 && year >= 1980) note = "The regiment exchanged its SPW-152 carriers for BMP-1s by the end of 1976.";
      const props = {bn:3,equip,note,tank:n===4 && year===1972 ? "t54" : tankModel};
      if (cut && (n===8 || n===11)) props.bnEquip=["bmp1","btr70","btr70"];
      if (late) props.arty = n===4 ? "d30" : "2s1";
      add(maneuver,"motor","reg",mech ? "MR" : "MSR",num,mech ? "Mechanized Regiment" : "Motor Rifle Regiment",where,props);
    }
    function pr(num,where,base) {
      if (base && cut) {
        add(training,"training","reg","Abas",base,"Training Base",where,{
          bn:2,equip:tankModel,note:"Formed at the former PR-"+num+" garrison. The rifle battalion also supplied civilian work details."
        });
        notes.push("The 1989 reductions replaced PR-"+num+" at "+where+" with Training Base "+base+".");
        return;
      }
      const props = {bn:3,equip:tankModel,motorBn:pd && late ? 1 : 0};
      if (year===1988 && [1,8].includes(num)) props.arty="2s1";
      if (year===1988 && num===14) props.bnEquip=["t55","t55","t72"];
      if (year===1988 && num===16) {
        props.equip="t72";
        props.bnEquip=["t72","t72","t55"];
      }
      if (num===23 && year===1980) {
        props.bn=4;
        props.bnEquip=["t55","t55","t55","t72"];
        props.note="The additional IV Battalion introduced the T-72 at Stallberg in 1978.";
      }
      if (num===15 && cut) props.note="The T-72 conversion was incomplete. The September 1990 inventory still lists 28 T-55s here.";
      add(maneuver,"tank","reg","PR",num,"Tank Regiment",where,props);
    }
    switch(n) {
      case 1:
        msr(1,"Oranienburg");
        msr(2,start ? "Potsdam" : "Stahnsdorf");
        msr(3,"Brandenburg an der Havel",true);
        pr(1,year<1983 ? "Burg" : "Beelitz",4);
        if (start) notes.push("The mechanized division raised at Potsdam in April became a motor rifle division in December. Its first two regiments were mechanized and its third began as infantry.");
        if (year===1988) sources.push(["PR-1 · Regimental artillery at Beelitz","https://de.wikipedia.org/wiki/Panzerregiment_1_%E2%80%9EFriedrich_Wolf%E2%80%9C"]);
        break;
      case 4:
        msr(22,"Mühlhausen");
        msr(23,start ? "Gotha" : "Bad Salzungen",true);
        msr(24,start ? "Gera" : "Erfurt",false,start ? "A cadre regiment at formation." : "");
        pr(4,"Gotha",21);
        if (start) notes.push("The 4th Infantry Division entered service on 15 June. It and its three rifle regiments took motor rifle designations on 30 November, while vehicles were still arriving.");
        break;
      case 6:
        msr(11,"Pinnow");
        msr(12,"Prenzlau");
        msr(13,"Drögeheide");
        pr(6,"Drögeheide");
        notes.push("The division formed at Prenzlau on 31 October 1956. It disbanded on 9 December 1958 and provided personnel for training regiments. The later mobilization division reused its number.");
        break;
      case 7:
        pr(14,"Spremberg");
        pr(15,start ? "Spremberg" : "Cottbus");
        pr(16,year<1963 ? "Löbau" : "Großenhain",6);
        msr(7,"Marienberg",true,year===1962 ? "III Battalion was stationed separately in Frankenberg." : "");
        if (start) notes.push("Raised in Dresden on 20 August, the division began with T-34s. Deliveries of T-54s began in April 1957.");
        if (year===1962) notes.push("The T-54 diagram illustrates the medium tank battalions. Heavy battalions also used IS-2s and substitute T-34s in the early years.");
        if (year===1988) notes.push("PR-14 and PR-16 were changing over to the T-72. The battalion equipment follows the 1988 roster.");
        if (cut) notes.push("Tanks from PR-16 went to the other regiments and the training base. The division still held both T-55s and T-72s in 1990.");
        sources.push(["MSR-7 · Regimental chronology","https://www.msr-7.de/chronik-msr-7.htm"]);
        break;
      case 8:
        msr(27,"Schwerin · Stern Buchholz",true);
        if (!last) msr(28,"Rostock",false,"The regiment also trained for amphibious landings.");
        msr(29,year<1980 ? "Prora" : "Hagenow");
        pr(8,year<1964 ? "Prora" : "Goldberg",30);
        if (start) notes.push("The 8th Infantry Division and its regiments changed to motor rifle designations in late 1956. Prora on the island of Rügen housed the tank regiment, artillery and much of the division’s training establishment.");
        if (last) {
          notes.push("On 28 February 1990 the 28th Motor Rifle Regiment left the division for the Volksmarine as Coastal Defense Regiment 18.");
          sources.push(["Naval account · Transfer of MSR-28 to the Volksmarine","https://www.kuestenraketen.de/wp-content/uploads/2017/06/Elite-Einheit-Goedde.pdf#page=31"]);
        }
        break;
      case 9:
        pr(21,"Torgelow · Spechtberg");
        pr(22,"Torgelow · Spechtberg");
        pr(23,year<1977 ? "Eggesin · Karpin" : "Stallberg",8);
        msr(9,year<1974 ? "Eggesin · Karpin" : "Drögeheide",true);
        if (start) notes.push("The division entered service on 15 September with both T-34 and T-54 tanks. Its mechanized regiment took the MSR-9 designation in December 1957.");
        if (late) {
          notes.push("The order of battle uses companies 1 and 4 for the BMP-2s in MSR-9. The division history identifies companies 3 and 6 instead.");
          sources.push(["MSR-9 · Organization and equipment table, December 1986","https://www.msr-7.de/struktur/MSR-9_STAN_1986.pdf"]);
        }
        break;
      case 11:
        msr(16,year<1972 ? "Leipzig" : "Bad Frankenhausen",true,start ? "Formed at cadre strength." : "");
        msr(17,"Halle (Saale)");
        msr(18,"Weißenfels");
        pr(11,year<1976 ? "Zeithain" : "Sondershausen",19);
        if (start) notes.push("The Halle police formation became the 11th Motor Rifle Division on 22 October. MSR-16 later trained reservists before returning to the line in 1958.");
        if (year===1972) notes.push("MSR-16 moved from Leipzig to Bad Frankenhausen in November 1972.");
        if (late) sources.push(["Halle NVA history group · 11th Division equipment and units","https://www.nva-interessengemeinschaft-halle.de/division21/msd2.htm"]);
        break;
    }

    // Divisional artillery, rocket launchers, tactical missiles and air defense.
    const arStation = {
      1:year<1975 ? "Oranienburg" : "Lehnitz",4:station,6:"Drögeheide",
      7:year<1963 ? "Zittau" : "Frankenberg/Sachsen",8:year<1967 ? "Prora" : "Rostock",
      9:"Eggesin · Karpin",11:start ? "Weißenfels" : "Wolfen"
    }[n];
    const arNum = year<1971 ? ({4:12,8:16}[n] || n) : n;
    const ar = {};
    if (year>=1972) ar.equip = pd && late ? "2s1" : "d30";
    if (year===1972 || year===1980) {
      notes.push("The artillery diagram uses the D-30 to illustrate the changeover from older towed howitzers. Individual issue dates varied.");
      sources.push(["Military District III · D-30 introduction, 1971–1983","https://www.rwd-mb3.de/pages/d30.htm"]);
    }
    if (late) {
      ar.bnEquip = pd ? ["2s1","2s1","2s1","2s3"] : ["d30","d30",n===4 ? "d20" : "2s3"];
      if (pd && !cut) ar.bnEquip.splice(3,0,"2s1");
      ar.bn=ar.bnEquip.length;
      if (pd && !cut) ar.note="The establishment includes IV Battalion on mobilization.";
    }
    if (year===1972 && [4,8].includes(n)) ar.note="Redesignated from AR-"+(n===4 ? 12 : 16)+" in December 1971.";
    add(fire,"arty","reg","AR",arNum,"Artillery Regiment",arStation,ar);
    if (year>=1980 && !(n===8 && cut)) {
      const integrated = n===11 && cut;
      const site = {1:late ? "Beelitz" : "Klietz",8:"Schwerin · Stern Buchholz"}[n] || arStation;
      if (integrated) {
        fire.push({kind:"rocket",level:"bn",code:"IV/AR-11",title:"IV Battalion, 11th Artillery Regiment",station:site,
          equip:"rm70",note:"GeWA-11 joined the artillery regiment as its fourth battalion in December 1989."});
      } else {
        unit(fire,"rocket","bn","GeWA","Multiple Rocket Launcher Battalion",site,{equip:late ? "rm70" : "bm21"});
      }
    }
    if (year>=1980 && !pd) {
      const site = {1:late ? "Beelitz" : "Klietz",4:"Bad Salzungen",8:"Schwerin · Stern Buchholz",11:station}[n];
      if (n===1 && late) unit(fire,"arty","bn","AA","Separate Artillery Battalion",site,
        {equip:"d30",note:"Formerly the 1st Antitank Battalion. The diagram retains the D-30 pending confirmation of the planned D-20 changeover."});
      else unit(fire,"at","bn",cut ? "PAA" : "PJA","Antitank Battalion",site);
    }
    const district = [1,6,8,9].includes(n) ? 5 : 3;
    if (year>=1972 || (year===1962 && [4,8,9].includes(n))) {
      sources.push(missileHistory(n));
      if (last) {
        notes.push("The summer reorganization placed RA-"+n+" under the "+ordinal(district)+" Missile Brigade as the NVA wound down its missile forces.");
        sources.push(["Missile troops · 1990 reorganization","https://www.raketentruppen.de/rt/html/zeittafel.html"]);
        sources.push(["Brigade history · Transfer of the division’s missile battalion","https://de.wikipedia.org/wiki/"+district+"._Raketenbrigade"]);
      } else {
        const site = {1:"Groß Behnitz",4:year===1962 ? "Bad Klosterlausnitz" : station,
          7:"Zeithain",8:year===1962 ? "Brück" : "Goldberg",9:"Torgelow · Spechtberg",11:"Hermsdorf"}[n];
        const early = year===1962;
        const equip = pd && late ? "tochka" : early || (year===1972 && [1,4,11].includes(n)) ? "luna" : "lunam";
        unit(fire,"missile","bn",early ? "sAA" : "RA",early ? "Independent Artillery Battalion" : "Tactical Missile Battalion",site,
          {equip,note:early ? "A tactical missile unit under its original artillery designation." : ""});
      }
    }
    const adSite = {
      1:year<1980 ? station : "Brück",4:start ? "Gotha" : station,6:"Drögeheide",
      7:year<1963 ? "Zittau" : year<1982 ? "Döbeln" : "Zeithain",
      8:start ? "Prora" : year<1967 ? "Rostock" : "Schwerin · Stern Buchholz",
      9:start ? "Altwarp" : "Eggesin · Karpin",11:start ? station : "Weißenfels"
    }[n];
    if (late || (year===1980 && n!==7)) {
      const osa = late && [8,11].includes(n);
      unit(fire,"sam","reg","FRR","Air Defense Missile Regiment",adSite,
        {equip:osa ? "sa8" : "sa6",bn:late && ![1,4].includes(n) ? 5 : 4});
    } else {
      const regiment = start || year===1980 || (year===1972 && [4,8].includes(n));
      unit(fire,"aa",regiment ? "reg" : "bn",regiment ? "FR" : "FAbt",
        regiment ? "Antiaircraft Regiment" : "Antiaircraft Battalion",adSite,regiment ? {bn:4} : {});
    }

    // Separate units reporting to division headquarters.
    const reconSite = {
      1:year<1963 ? station : year<1981 ? "Lehnin" : "Beelitz",4:year<1975 ? station : "Bad Salzungen",6:"Stallberg",
      7:start ? "Frankenberg/Sachsen" : year===1962 ? "Marienberg" : station,8:year<1981 ? station : "Hagenow",
      9:year<1968 ? "Eggesin · Karpin" : "Drögeheide",11:year<1975 ? station : "Bad Frankenhausen"
    }[n];
    const engineerSite = {
      1:"Kirchmöser",4:start ? "Weimar" : year<1975 ? "Jena" : "Bad Salzungen",6:"Pasewalk",
      7:"Pirna",8:year<1964 ? "Prora" : year<1981 ? "Goldberg" : "Hagenow",9:"Eggesin · Karpin",11:"Zeithain"
    }[n];
    const chemSite = {
      1:year<1976 ? station : year<1986 ? "Burg" : "Lehnitz",4:station,6:"Pasewalk",7:start ? station : "Pirna",
      8:year<1964 ? "Rostock" : year<1981 ? station : "Karow",9:"Eggesin · Karpin",11:year<1975 ? station : "Bad Frankenhausen"
    }[n];
    const reconCo = year===1962, chemBn = year>=1980 || (n===7 && year===1972);
    unit(support,"hq","co","StK","Headquarters Company",station);
    unit(support,"recon",reconCo ? "co" : "bn",reconCo ? "AklK" : "AB",reconCo ? "Reconnaissance Company" : "Reconnaissance Battalion",reconSite);
    unit(support,"engineer","bn","PiB","Engineer Battalion",engineerSite);
    unit(support,"signal","bn","NB","Signal Battalion",n===1 ? "Potsdam · Eiche" : station);
    unit(support,"chemical",chemBn ? "bn" : "co",chemBn ? "BChA" : start ? "ChKp" : "KChA",
      chemBn ? "Chemical Defense Battalion" : "Chemical Defense Company",chemSite);
    if (n===11 && late) unit(support,"signal","co","KFEK","Electronic Warfare Company",station);
    if (late) {
      const site = {1:"Lehnitz",8:"Schwerin · Stern Buchholz",9:"Eggesin · Karpin"}[n] || station;
      unit(support,"hq","co","FüBttr/CRA","Missile and Artillery Command Battery",site);
      unit(support,"hq","co","FüBttr/CTLA","Air Defense Command Battery",site);
    }

    const supplySite = {
      1:year<1973 ? station : "Damsdorf",4:station,6:station,7:station,8:year<1967 ? station : "Karow",
      9:year<1968 ? "Eggesin · Karpin" : "Drögeheide",11:year===1972 ? "Bad Düben" : station
    }[n];
    const medSite = {
      1:year<1967 ? station : year<1973 ? "Karow" : "Damsdorf",4:year<1965 ? "Gotha" : station,
      6:station,7:station,8:year<1967 ? "Prora" : "Karow",9:year<1964 ? "Ueckermünde" : "Eggesin · Karpin",11:station
    }[n];
    if (late || (year===1980 && [4,7,8].includes(n))) {
      unit(services,"supply","bn","BMS","Materiel Support Battalion",supplySite);
    } else {
      const co = start && ![1,8].includes(n);
      unit(services,"transport",co ? "co" : "bn",co ? "TK" : year>=1972 ? "KfzTB" : "TB",
        co ? "Transport Company" : "Transport Battalion",supplySite);
    }
    if (year>=1972) {
      const site = {1:station,4:"Gotha",7:"Spremberg",8:cut ? "Karow" : "Schwerin and Rostock",
        9:year<1976 ? "Eggesin · Karpin" : "Drögeheide",11:station}[n];
      unit(services,"repair","bn","IB","Maintenance Battalion",site);
    } else {
      const site = {4:"Gotha",6:"Stallberg",7:"Spremberg",11:station}[n];
      if (site) unit(services,"repair","co","PzW","Tank Workshop",site);
    }
    if (start || (n===9 && year===1962)) unit(services,"med","co","DMP","Division Medical Post",medSite);
    else if (cut && n!==1) unit(services,"med","co","SanK","Medical Company",medSite);
    else unit(services,"med","bn","SanB","Medical Battalion",medSite);
    if (start) {
      unit(training,"training","bn","LB","Training Battalion",
        {1:"Burg",4:station,6:"Stallberg",7:"Spremberg",8:"Prora",9:station,11:"Zeithain"}[n]);
      notes.push("The new regiments were still taking delivery of vehicles. Company diagrams illustrate the establishment and do not count vehicles on hand.");
    }
    if (late) sources.push(...lateSources);
    if (cut && (n===8 || n===11)) {
      notes.push("The 1989 redistribution spread BMP-1s across the motor rifle regiments. The charts reconstruct one tracked battalion and two wheeled battalions per regiment. The exact sequence of transfers is uncertain.");
      sources.push(["Kunze, Schirmer and Wünsche · 1989 vehicle transfers","https://peters-ada.de/Art1.pdf#page=12"]);
      if (n===11) sources.push(["MSR-16 veterans · Battalion vehicle changes in 1989","https://f13958.nexusboard.de/t16f200-RE-Struktur-des-MSR.html"]);
    }
    if (last) sources.push(["Bundesarchiv · The final hours of the NVA","https://www.bundesarchiv.de/staat-militaer-und-gesellschaft/armee-im-umbruch/die-letzten-stunden-der-nva/"]);
    return {
      year,id:n+kind,kind,number:String(n),parent:"mb"+district,station,
      title:ordinal(n)+(pd ? " Tank Division" : " Motor Rifle Division"),
      german:n+". "+(pd ? "Panzerdivision" : "Mot.-Schützendivision")+(n===9 && late ? " „Heinz Hoffmann“" : ""),
      date:(last ? "August " : year===1988 ? "November " : "December ")+year,notes,sources,
      groups:[
        {title:"Maneuver regiments",units:maneuver},
        {title:"Artillery and air defense",units:fire},
        {title:"Headquarters and combat support",units:support},
        {title:"Logistics and medical units",units:services},
        {title:"Training units",units:training}
      ].filter(group=>group.units.length)
    };
  }
  for (const year of years) {
    for (const n of [1,4,6,7,8,9,11]) if (n!==6 || year===1956) window.DDR.push(roster(n,year));
  }
})();
