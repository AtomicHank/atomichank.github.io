"use strict";
// A model starts only where the dated formation history stops. Numbers on
// repeated elements are positions in a diagram, never historical unit IDs.
((SU) => {
  const fm = "https://upload.wikimedia.org/wikipedia/commons/a/a7/Fm100-2-3_-_The_Soviet_Army%2C_Troops%2C_Organization%2C_and_Equipment.pdf#page=";
  SU.modelSources = [
    ["War Department · TM 30-430, Field Organization, March 1946", "https://digitalcommons.unl.edu/dodmilintel/23/"],
    ["U.S. Army Infantry School · Infantry, January–June 1958, Soviet rifle units", "https://mcoecbamcoepwprd01.blob.core.usgovcloudapi.net/library/INF_Magazines/INFMAG_Jan-Jun_1958.pdf#page=40"],
    ["U.S. Army · FM 30-40, 1975, appendix A, division and battalion charts", "https://djvu.online/file/THF8ukqnYp9Nr"],
    ["Defense Intelligence Agency · The Soviet Motorized Rifle Battalion, 1978, figures 18–27", "https://djvu.online/file/zR4qHv8VvI2ZH"],
    ["U.S. Army · FM 100-2-3, 1991, pp. 4-3–36, BTR and BMP regiments", fm+32],
    ["FM 100-2-3 · pp. 4-37–104, divisions, artillery and support", fm+66],
    ["FM 100-2-3 · pp. 4-105–112, independent tank battalions and tank regiments", fm+134],
    ["FM 100-2-3 · pp. 4-121–143, army and front troops", fm+150],
    ["FM 100-2-3 · pp. 4-144–154, airborne units", fm+173],
    ["WW2.dk · 2nd Special Forces Brigade and its detachments", "https://www.ww2.dk/new/army/gru/2obrsn.htm"]
  ];

  const ord = n => n + ([11,12,13].includes(n%100) ? "th" : ["th","st","nd","rd"][n%10] || "th");
  const series = (size,make) => Array.from({length:size},(_,i)=>make(i+1));
  const normalize = name => String(name || "").replace(/[‐‑–—-]/g," ").replace(/\s+/g," ").trim();
  const nonField = /\b(?:school|academy|college|faculty|institute|university|courses?|directorate|training cent(?:er|re)|storage|depot|arsenal|base|warehouse|museum|garrison|proving ground|training ground|military district|high command|fortified area|headquarters|hq)\b/i;
  const roles = [
    ["hq", /\b(?:headquarters|hq|high command|military district|combined arms army|group of|shock army|fortified area|army corps|directorate)\b/i],
    ["med", /medic|sanitary|hospital|ambulance|evacuation point/i],
    ["maint", /maintenance|repair|recovery|technical support|workshop|\btechnical (?:battalion|battery)/i],
    ["transport", /transport(?! helicopter| aviation)|motor vehicle|automobile|trucking|lorry/i],
    ["supply", /materi[ae]l|supply|service|bakery|logistic|rear support|fuel|petroleum|warehouse|storage|depot|quartermaster/i],
    ["chem", /chemical|radiation|decontamin|flame.?throw|smoke|nuclear protection|nbc defence/i],
    ["engineer", /sapper|engineer|pont[o0]+n|bridge|crossing|obstacle|road build|construction|mine clear/i],
    ["sf", /\b(?:special (?:forces|purpose|designation|operations)|spetsnaz|spetznaz|gru)\b/i],
    ["signals", /communication|signal|radio|electronic|radar|jamming|telegraph|intercept|wire\b/i],
    ["ad", /anti ?air|anti missile|air defen[cs]e|aerospace defen[cs]e|surface to air|\bsam\b|\bpvo\b/i],
    ["at", /anti ?tank|tank destroyer|anti ?armou?r|\batgm\b/i],
    ["rocket", /reactive|reaktive|rocket (?:artillery|launcher)|multiple (?:launch|rocket)|rocket propelled/i],
    ["missile", /missile|rocket|\bssm\b/i],
    ["air", /helicopter|aircraft|aviation|airfield|air base|aerodrome|air army/i],
    ["rec", /recon|intelligence|surveillance|target acquisition|observation|scout|motorcycle/i],
    ["mortar", /mortar/i],
    ["arty", /artillery|howit[zs]?er|cannon|assault gun|self propelled (?:gun|regiment)|gun battery|fortress/i],
    ["airborne", /airborne|ariborne|air assault|landing assault|airmobile|parachute|air landing/i],
    ["armor", /tank|armou?red|armour\b/i],
    ["mech", /motor(?:i[sz]ed)? (?:rifle|infantry)|mech(?:n)?an[iy][sz]ed|motorised|motorized/i],
    ["rifle", /rifle|infantry|machine gun|mountain|protection|guard battalion|security|cavalry/i]
  ];
  const marks = [
    ["area", /\b(?:academy|school|college|institute|university|military district|fortified area|storage base|training cent(?:er|re)|arsenal|depot)\b/i],
    ["group", /\b(?:high command|group of|front|contingent)\b/i],
    ["brigade", /\bbrigade\b/i], ["regiment", /\bregiment\b/i],
    ["battalion", /\b(?:batt?all?ion|batt?all?on|divizion|diviz?ion artillery group)\b/i],
    ["company", /\b(?:company|battery|squadron|troop|rot[ae])\b/i],
    ["platoon", /\b(?:platoon|flight|detachment)\b/i],
    ["section", /\b(?:section|station|workshop|point|team|post)\b/i],
    ["squad", /\bsquad\b/i], ["division", /\bdivision\b/i],
    ["corps", /\bcorps\b/i], ["army", /\barmy\b/i]
  ];
  function classify(name,parentName="") {
    const text = normalize(name);
    let role = roles.find(([,test])=>test.test(text))?.[0];
    if (!role && parentName && /\b(?:battalion|company|battery|detachment|squadron|platoon)\b/i.test(text))
      role = classify(parentName).role;
    let level = marks.find(([,test])=>test.test(text))?.[0] || "area";
    // The directory calls GRU detachments "units". Use the provisional
    // battalion organization on FM 100-2-3 p. 4-143, not the brigade chart.
    if (/Special (?:Forces|Purpose) (?:Unit|Detachment)\b/i.test(text)) level="battalion";
    if (/aviation group/i.test(text)) level="regiment";
    const number = text.match(/^(?:(?:the|guards?|independent|separate|reserve|training)\s+)*(\d+)(?:st|nd|rd|th|d)?\b/i)?.[1] || text.match(/^(\d+)(?:st|nd|rd|th)/i)?.[1];
    const code = text.match(/\(([A-Z][A-Za-z0-9]{1,7})\)\s*$/)?.[1];
    const left = number ? (+number ? number : "") :
      /^(?:Divisional |Regimental |Battalion )?(?:HQ|Headquarters)\b/i.test(text) ? "HQ" :
      ["area","group"].includes(level) && code ? code : "";
    return {role:role || "hq",level,left};
  }
  SU.classify = classify;

  // The source sometimes lists more than one vehicle model. Use the most
  // numerous applicable model for the illustration. Never count a regiment's
  // vehicles again in each subordinate battalion.
  const tankTypes = [["t80",1976],["t72",1973],["t64",1967],["t62",1962],["t55",1958],["t34",1945]];
  function context(c) {
    const name = normalize(c.name), parent = normalize(c.parent);
    const year = Number(c.year);
    const eq = String(c.equipment || "").toLowerCase().replace(/[‐‑–—]/g,"-");
    function amount(pattern) {
      const hit = eq.match(new RegExp("(?:^|[^a-z0-9])(?:(\\d+)\\s*(?:x\\s*)?)?(?:"+pattern+")(?![0-9])","i"));
      return hit ? +(hit[1] || 1) : 0;
    }
    const tanks = tankTypes.map(([k,start])=>[k,year>=start ? amount("t[ -]?"+k.slice(1)) : 0]).sort((a,b)=>b[1]-a[1]);
    const tank = tanks[0][1] ? tanks[0][0] : year<1950 && !/heavy tank/i.test(name) ? "t34" : "tank";
    const total = tanks.reduce((sum,pair)=>sum+pair[1],0) + amount("t[ -]?54");
    const bmp1 = year>=1967 ? amount("bmp[ -]?1(?!k)") : 0;
    const bmp2 = year>=1980 ? amount("bmp[ -]?2") : 0;
    const btr = amount("btr[ -]?(?:40|50|60|70|80)") || amount("btr");
    const bmp = bmp1+bmp2 || (year>=1967 && /\bbmp\b/i.test(name) ? 1 : 0);
    const td = /\btank division\b/i.test(parent);
    const carrier = bmp>btr ? (bmp2>bmp1 ? "bmp2" : "bmp1") :
      btr || /\bbtr\b/i.test(name) ? "btr" :
      year>=1975 && td ? "bmp1" : year>=1970 ? "btr" : "apc";
    const late = year>=1984;
    const crew = ["t80","t72","t64"].includes(tank) ? 3 : tank==="t34" ? 5 : year<1970 || ["t55","t62"].includes(tank) || amount("t[ -]?54") ? 4 : 3;
    return {...classify(name,parent),...c,name,parent,eq,year,late,tank,total,crew,carrier,bmp1,bmp2,td};
  }

  const node = (name,role,level,left,children=[],data={}) =>
    ({name,role,level,left:String(left),children,...data});
  const leaf = (name,role,level,left,kind=role,kit="",count=0,personnel=0,extra={}) =>
    node(name,role,level,left,[],{kind,kit,count,...(personnel ? {personnel} : {}),...extra});
  const det = (name,role,left,personnel=0,level="company",kit="",count=0) =>
    leaf(name,role,level,left,kit && ["air","ad"].includes(role) ? role : "det",kit,count,personnel);
  const hq = (form,personnel=0) => det(form+" Headquarters","hq","HQ",personnel,"section");
  const numbered = (n,name) => ord(n)+" "+name;
  const bat = (name,role,left,children) => node(name,role,"battalion",left,children);
  const unit = (n,name,role,make) => bat(numbered(n,name)+" Battalion",role,n,make());
  const guns = (name,role,n,kit,count,personnel=0) => leaf(name,role,"company",n,role==="ad" ? "ad" : "guns",kit,count,personnel);
  const batteries = (qty,name,role,kit,count,personnel=0) =>
    series(qty,n=>guns(numbered(n,name)+" Battery",role,n,kit,count,personnel));
  const signals = (size=0) => det("Signal Company","signals","SIG",size);
  const engineers = (size=0) => det("Engineer Company","engineer","EN",size);
  const med = (size=0) => det("Medical Aid Station","med","MED",size,"section","van",1);
  const workshop = (size=0) => det("Repair Workshop","maint","M",size,"section","truck",1);
  const chemical = (size=0) => det("Chemical Protection Platoon","chem","CH",size,"platoon");
  const service = (size=0) => det("Supply and Maintenance Platoon","supply","S",size,"platoon");
  const comms = (size=0) => det("Signal Platoon","signals","SIG",size,"platoon");
  const transport = (size=0) => det("Motor Transport Company","transport","MT",size,"company","truck",1);
  const repair = (size=0) => det("Maintenance Company","maint","M",size);
  const supply = (size=0) => det("Materiel Support Company","supply","S",size);
  const rec = (size=0) => det("Reconnaissance Company","rec","R",size);
  const grenades = () => det("Automatic Grenade Launcher Platoon","rifle","GL",22,"platoon");
  const airDefence = (size=0) => det("Air Defense Platoon","ad","AD",size,"platoon");

  // FM 100-2-3, pp. 4-15 and 4-105–108. The late independent battalion
  // keeps the larger chart's support elements as illustrative examples.
  function tankCompany(c,left,size=10,independent=false,name="") {
    const personnel=size*c.crew+(independent ? 2 : 0);
    return leaf(name || numbered(left,"Tank Company"),"armor","company",left,"tank",c.tank,size,personnel,
      {crew:c.crew,independent});
  }
  function tankBattalion(c,independent=false,motorParent=false) {
    const pilot = c.special==="23itb" && c.year===1990;
    if (pilot) c={...c,tank:"t80",crew:3,total:31};
    const large = (motorParent || independent) && ((c.total>=38 && c.total<=40) ||
      (motorParent && !c.total && c.year>=1978 && c.year<1989));
    const five = independent && (c.total>=48 || (!c.total && c.year>=1975 && c.year<1989));
    const size = large ? 13 : 10;
    const companies = series(five ? 5 : 3,n=>tankCompany(c,n,size,independent));
    if (independent && c.year>=1975) {
      const staff = (name,role,level,left,kind,total,vehicles,note) => leaf(name,role,level,left,kind,vehicles[0][0],1,total,{vehicles,note});
      const command = [[c.tank,"Command tank"]];
      if (pilot) command.push(["bmp1","BMP-1"],["bmp2","BMP-2"]);
      return [
        staff("Battalion Headquarters","armor","battalion","HQ","hq",12,command,pilot ?
          "One T-80 commands the battalion in this model. The return also lists one BMP-1 and one BMP-2. Their placement here is illustrative." : "One command tank is shown at headquarters."),
        ...companies,
        staff("Engineer Section","engineer","section","EN","eng",10,[["mt55","MT-55A"]],pilot ?
          "The return lists one MT-55A bridge layer. This section’s 10 personnel follow the field manual." : "The bridge layer represents engineering support."),
        staff("Communications Section","signals","section","SIG","sig",10,[["ksh","BMP-1KSh"]],pilot ?
          "The return lists a BMP-1KSh command vehicle. Its placement with the communications section is illustrative." : "The command vehicle is illustrative."),
        staff("Maintenance Section","maint","section","M","maint",15,[[c.year>=1986 ? "brem" : "truck",pilot ? "BREM-2" : "Maintenance support"]],pilot ?
          "The equipment return lists one BREM-2 recovery vehicle. The field manual supplies the 15-person section model." : "The recovery vehicle represents the section’s role."),
        staff("Support Platoon","supply","platoon","S","supply",15,[["zil","Cargo transport"]],"The truck represents transport for supplies, fuel and field services."),
        staff("Medical Section","med","section","MED","med",5,[["van","Ambulance"]],"The manual shows a five-person medical section with an ambulance.")
      ];
    }
    return [
      leaf("Battalion Headquarters","armor","section","HQ","hq",c.tank,1,c.late ? 5+(c.crew===4 ? 1 : 0) : 0),
      ...companies,
      det("Headquarters and Service Platoon","supply","S",c.late ? 40 : 0,"platoon")
    ];
  }

  function rifleCompany(c,n,mode,name="") {
    if (mode==="mounted") {
      const kind=c.carrier.startsWith("bmp") ? "bmp" : "btr";
      return leaf(name || numbered(n,"Motor Rifle Company"),"mech","company",n,kind,c.carrier,
        c.late ? 12 : 10,c.late ? 110 : 0);
    }
    if (mode==="bmd") return leaf(name || numbered(n,"Airborne Company"),"airborne","company",n,"bmd","bmd",10,75);
    const airborne=mode==="parachute";
    return leaf(name || numbered(n,airborne ? "Parachute Company" : "Rifle Company"),
      airborne ? "airborne" : "rifle","company",n,"rifle");
  }
  function rifleBattalion(c,mounted) {
    const companies = series(3,n=>rifleCompany(c,n,mounted ? "mounted" : "foot"));
    if (!mounted) return [
      hq("Battalion"),...companies,
      det("Machine Gun Company","rifle","MG"),
      guns("Mortar Company","mortar","MO","mortar",6),
      ...(c.year<1950 ? [det("Antitank Rifle Platoon","at","AT",0,"platoon"),
        det("Antitank Gun Platoon","at","G",0,"platoon","gun",2)] :
        [airDefence(),guns("Antitank Battery","at","AT","gun",2)]), med()
    ];
    // DIA's 1978 chart has six mortars. FM 100-2-3 adds the weapons
    // platoons at company level and shows an eight-tube battalion battery.
    const late = c.late;
    // Some equipment returns list 18 mortars across a regiment's three
    // battalions. Show six per battery in that case, without claiming crews.
    const sani = c.year>=1981 && /2s12\b/.test(c.eq);
    const tubes = !late || (sani && /\b(?:6|18) +2s12\b/.test(c.eq)) ? 6 : 8;
    return [
      hq("Battalion",late ? 12 : 0),...companies,
      guns("Mortar Battery","mortar","MO",sani ? "2s12" : "mortar",tubes,tubes===8 ? 75 : 0),
      ...(c.carrier.startsWith("bmp") ? [] : [det("Antitank Platoon","at","AT",late ? 28 : 0,"platoon")]),
      ...(late ? [airDefence(13),grenades()] : []),
      comms(late ? 14 : 0),det("Supply Platoon","supply","S",late ? 20 : 0,"platoon"),
      workshop(late ? 7 : 0),med(late ? 4 : 0)
    ];
  }
  function airborneBattalion(c,mode) {
    const airborne = mode==="airborne", mixed = mode==="mixed";
    const canMount = c.year>=1970 && mode!=="parachute";
    return [hq("Battalion",airborne && canMount ? 14 : 0),
      ...series(3,n=>rifleCompany(c,n,canMount && (!mixed || n===1) ? "bmd" : "parachute")),
      ...(!airborne ? [guns("Mortar Battery","mortar","MO","mortar",c.late ? 8 : 6)] : []),
      airDefence(airborne && canMount ? 12 : 0),
      ...(mixed ? [det("Reconnaissance Platoon","rec","R",0,"platoon")] : []),
      ...(!canMount ? [det("Antitank Platoon","at","AT",0,"platoon")] : []),
      ...(c.year>=1975 ? [grenades()] : []),
      ...(airborne || mixed ? [comms(airborne && canMount ? 18 : 0)] : []),
      ...(airborne ? [det("Supply and Service Platoon","supply","S",16,"platoon"),workshop(7),med(2)] : []),
      ...(mixed ? [det("Medical Platoon","med","MED",0,"platoon")] : [])
    ];
  }

  // Pick the weapon family first. A battalion may have both a light and
  // heavy component at regimental level, so artillery subtypes are explicit.
  function gunType(c,role) {
    const text = c.eq+" "+c.name;
    if (role==="rocket") return c.year>=1975 && /(?:bm.?27|9p140|uragan)/i.test(text) ? "bm27" : c.year>=1964 ? "bm21" : "truck";
    if (role==="mortar") return c.year>=1975 && /2s4\b|240.?mm/i.test(text) ? "2s4" : "mortar";
    if (role==="at") return c.year>=1970 ? "mt12" : "gun";
    if (c.year>=1975 && /2s7s?\b|203.?mm/i.test(text)) return "2s7";
    if (c.year>=1976 && /2s5s?\b|giatsint/i.test(text)) return "2s5";
    if (c.year>=1972 && /2s3s?\b/i.test(text)) return "2s3";
    if (c.year>=1972 && /2s1s?\b/i.test(text)) return "2s1";
    if (c.year>=1955 && /d.?(?:20|1[52])\b/i.test(text)) return "d20";
    if (c.year>=1953 && /m.?46\b/i.test(text)) return "m46";
    if (c.year>=1963 && /d.?30\b/i.test(text)) return "d30";
    if (/cannon|gun artillery/i.test(text)) return c.year>=1955 ? "m46" : "gun";
    return c.year>=1980 && /self.propell|division/i.test(c.name+" "+c.parent) ? "2s3" : c.year>=1963 ? "d30" : "m30";
  }
  function artilleryBattalion(c,role,kit=gunType(c,role),count=6) {
    if (role==="rocket") return [
      det("Headquarters and Headquarters Platoon","hq","HQ",c.late ? 25 : 0,"platoon"),
      ...batteries(3,"Rocket Launcher","rocket",kit,count,c.late ? 60 : 0),
      det("Service Battery","supply","S",c.late ? 50 : 0)
    ];
    if (role==="at") return [
      hq("Battalion"),...batteries(c.year>=1970 ? 2 : 3,"Antitank Gun","at",kit,count),
      ...(c.year>=1970 ? [det("Antitank Missile Battery","at","AT",0,"company","brdm",c.late ? 9 : 1)] : []),
      det("Service Battery","supply","S")
    ];
    const sp = kit==="2s1" || kit==="2s3", heavy=kit==="2s7" || kit==="2s4";
    const label = role==="mortar" ? "Mortar" : sp ? "Self-Propelled Howitzer" : heavy ? "Heavy Gun" : "Artillery";
    return [hq("Battalion",sp ? 10 : 0),
      det("Headquarters Platoon","hq","HQ",sp ? 20 : 0,"platoon"),
      ...batteries(3,label,role,kit,heavy ? 4 : count,sp && count===6 ? (kit==="2s1" ? 55 : 60) : 0),
      service(sp ? (kit==="2s1" ? 25 : 20) : 0)];
  }
  function artilleryGroup(c,role,brigade) {
    const kit=gunType(c,role);
    const divisionArtillery=role==="arty" && !brigade && /division/i.test(c.parent) &&
      !/artillery division|heavy|cannon|gun artillery|howitzer/i.test(c.parent+" "+c.name);
    const highPower = /high power/i.test(c.name);
    const num = highPower ? 2 : brigade ? 4 : divisionArtillery && c.td ? 2 : 3;
    const label = {mortar:"Mortar",rocket:"Rocket Launcher",at:"Antitank Artillery",arty:highPower ? "Heavy Artillery" : "Artillery"}[role];
    const part = (n,r,k,title) => unit(n,title,r,()=>artilleryBattalion(c,r,k));
    return [
      det("Command and Control Battery","hq","HQ",divisionArtillery && c.late ? 75 : 0),
      ...series(num,n=>part(n,role,highPower && c.year>=1975 ? "2s7" : kit,label)),
      ...(highPower ? series(2,n=>part(n,"mortar",c.year>=1975 ? "2s4" : "mortar","Heavy Mortar")) : []),
      ...(divisionArtillery && c.year>=1980 ? [bat("Rocket Launcher Battalion","rocket","RL",artilleryBattalion(c,"rocket"))] : []),
      det("Artillery Reconnaissance Battery","rec","R"),transport(),repair(),
      ...(divisionArtillery && c.late ? [chemical(18),det("Supply and Service Platoon","supply","S",20,"platoon"),med()] : [])
    ];
  }
  function airDefenceGroup(c,brigade) {
    const text=c.name+" "+c.eq;
    const missiles=c.year>=1965 && /missile|sam\b|kub|osa\b|krug|buk\b|sa[ -]?\d/i.test(text);
    if (!missiles) return [
      hq("Regimental"),det("Command Battery","hq","C"),
      ...batteries(4,"Antiaircraft","ad",c.year>=1952 ? "s60" : "gun",6),
      det("Service Battery","supply","S")
    ];
    const kit = c.year>=1980 && /sa[ -]?11|buk\b/i.test(text) ? "sa11" :
      brigade || /sa[ -]?4\b|krug/i.test(text) ? "sa4" :
      c.year>=1972 && /sa[ -]?8\b|osa\b/i.test(text) ? "sa8" : "sa6";
    if (brigade) return [hq("Brigade"),
      ...series(3,n=>unit(n,"Air Defense Missile","ad",()=>samBattalion(kit))),
      det("Technical Support and Services","maint","M")];
    return [hq("Regimental",kit==="sa8" ? 65 : 60),
      det("Early Warning Battery","rec","EW",55),det("Missile Technical Battery","maint","T",kit==="sa8" ? 75 : 85),
      ...batteries(5,"Missile Firing","ad",kit,4,kit==="sa8" ? 25 : 30),
      transport(80),chemical(24),repair(50)];
  }
  function samBattalion(kit) {
    return [hq("Battalion"),...batteries(3,"Air Defense Missile","ad",kit,kit==="sa4" ? 3 : 2)];
  }
  function missileBattalion(c,brigade) {
    const kit = c.year>=1976 && /ss.?21|tochka|9k79/i.test(c.name+" "+c.eq) ? "ss21" : brigade ? "scud" : "frog";
    const num = brigade && /\b(?:6|18) (?:tel|scud|9p)/i.test(c.eq) ? 3 : 2;
    return [hq("Battalion"),...batteries(num,"Missile Firing","missile",kit,2),det("Technical Support Battery","maint","T")];
  }

  function supportBattalion(c,role,unitName=c.name) {
    const field = c.late;
    const size = n => field ? n : 0;
    const companies = (qty,name,kind,men=0) => series(qty,n=>det(numbered(n,name)+" Company",kind,n,size(men)));
    const command = det("Headquarters and Services Company","hq","HQ");
    const truck = c.year>=1960 ? "zil" : "truck";
    switch (role) {
      case "engineer":
        if (/pont[o0]+n/i.test(unitName)) return [hq("Battalion"),...companies(2,"Pontoon Bridge","engineer")];
        if (/assault crossing/i.test(unitName)) return [command,det("Tracked Amphibian Company","engineer","A"),det("Tracked Ferry Company","engineer","F")];
        if (/road|obstacle|bridge/i.test(unitName)) {
          const job = /road|bridge/i.test(unitName) ? "Road and Bridge" : /clear/i.test(unitName) ? "Obstacle Clearing" : "Obstacle";
          return [command,...companies(2,job,"engineer")];
        }
        if (!field || !/division/i.test(c.parent)) return [command,...companies(2,"Sapper","engineer"),det("Technical Company","engineer","T")];
        return [hq("Battalion",15),det("Sapper Company","engineer","EN",65),
          det("Assault Crossing Company","engineer","A",55),det("Technical Company","engineer","T",55),
          det("Road and Bridge Construction Company","engineer","RB",65),det("Pontoon Bridge Company","engineer","PB",65),
          det("Engineer Reconnaissance Platoon","rec","R",0,"platoon"),comms(),det("Maintenance Platoon","maint","M",0,"platoon"),
          det("Service Platoon","supply","S",0,"platoon")];
      case "signals":
        if (/radio technical|radiotechnical|electronic|intercept/i.test(unitName)) return [command,
          det("Radio Intercept Company","signals","RI"),det("Radio Direction Finding Company","signals","DF"),
          det("Radar Intercept Company","signals","RD")];
        if (/wire |radio |relay /i.test(unitName)) return [command,...companies(2,/relay/i.test(unitName) ? "Radio Relay" : /wire/i.test(unitName) ? "Wire" : "Radio","signals")];
        return [hq("Battalion",size(17)),det("Radio Company","signals","R",size(110)),
          det("Telephone and Telegraph Company","signals","T",size(115)),service(size(30))];
      case "rec":
        if (/motorcycle/i.test(unitName)) return [command,...companies(2,"Motorcycle Reconnaissance","rec"),det("Armored Reconnaissance Company","rec","AR")];
        if (/artillery|target/i.test(unitName)) return [command,det("Observation Battery","rec","O"),
          det("Sound Ranging Battery","rec","SR"),...(c.year>=1960 ? [det("Radar Battery","signals","RD")] : [])];
        return [det("Headquarters and Services Company","hq","HQ",size(70)),...companies(2,field ? "Tracked Reconnaissance" : "Reconnaissance","rec",55),
          ...(field ? [det("Reconnaissance Assault Company","rec","RA",80,"company","brdm",6),det("Radio and Radar Reconnaissance Company","signals","RI",80)] : [])];
      case "maint":
        if (/\btechnical battalion/i.test(unitName)) return [command,det("Technical Support Company","maint","T"),transport()];
        return [hq("Battalion",size(15)),det("Tracked Vehicle Maintenance Company","maint","T",size(c.td ? 65 : 45)),
        det("Motor Vehicle Maintenance Company","maint","V",size(60)),det("Ordnance Maintenance Company","maint","O",size(40)),
        det("Recovery Platoon","maint","R",size(25),"platoon",c.year>=1986 ? "brem" : "",c.year>=1986 ? 1 : 0),
        ...(field ? [det("Special Maintenance Platoon","maint","SP",20,"platoon"),det("Supply and Service Platoon","supply","S",25,"platoon")] : [])];
      case "med": return [hq("Battalion",size(10)),det("Medical Company","med","MED",size(50)),
        det("Collection and Evacuation Platoon","med","EV",size(45),"platoon","van",1),
        det("Disinfection Platoon","med","D",size(15),"platoon"),det("Transport Section","transport","MT",size(35),"section",truck,1),
        det("Supply and Service Platoon","supply","S",size(20),"platoon")];
      case "chem": return [command,...companies(2,"Chemical Protection","chem"),det("Chemical Reconnaissance Company","chem","R")];
      case "supply": return [hq("Battalion",size(20)),...companies(2,"Ammunition Transport","transport",70),
        ...companies(2,"Fuel Transport","transport",90),det("Cargo Transport Company","transport","C",size(75),"company",truck,1),
        det("Maintenance Platoon","maint","M",0,"platoon"),service(),med(),
        ...(field ? [det("Mobile Field Bakery","supply","B",45)] : [])];
      case "transport": return [command,...companies(3,/fuel|petroleum/i.test(unitName) ? "Fuel Transport" : "Motor Transport","transport"),workshop()];
      case "sf": return [hq("Battalion"),...series(3,n=>leaf(numbered(n,"Special Forces Company"),"sf","company",n,"det","",0,50,
        {note:"The 1991 field manual estimates 50 to 120 personnel per company and describes the organization as provisional. This example illustrates the lower end of that range."}))];
      default: return [];
    }
  }

  function battalion(c) {
    if (/machine gun artillery|fortress/i.test(c.name)) return [hq("Battalion"),
      det("Machine Gun Company","rifle","MG"),det("Tank Turret Company","armor","T"),
      guns("Artillery Battery","arty","A","gun",6)];
    if (/tank turret/i.test(c.name)) return [hq("Battalion"),...series(3,n=>det(numbered(n,"Tank Turret Company"),"armor",n))];
    if (/guard and service/i.test(c.name)) return [hq("Battalion"),det("Guard Company","rifle","G"),det("Service Company","supply","S")];
    switch (c.role) {
      case "armor": {
        const independent = /independent|separate/i.test(c.name) && /division/i.test(c.parent) && c.year>=1975;
        return tankBattalion(c,independent,/motor|mech/i.test(c.parent));
      }
      case "rifle": case "mech":
        return rifleBattalion(c,c.role==="mech" && c.year>=1957 && !/zil.?(?:131|157)|gaz.?66/i.test(c.name+" "+c.eq));
      case "airborne": return airborneBattalion(c,/landing|assault/i.test(c.name) ? "mixed" :
        /landing|assault/i.test(c.parent) ? "parachute" : "airborne");
      case "arty": case "mortar": case "rocket": case "at": return artilleryBattalion(c,c.role);
      case "missile": return missileBattalion(c,/brigade/i.test(c.parent));
      case "ad": return /missile/i.test(c.name) && c.year>=1965 ? samBattalion(c.year>=1980 && /buk|sa.?11\b/i.test(c.eq) ? "sa11" : "sa4") :
        [hq("Battalion"),...batteries(3,"Antiaircraft","ad",c.year>=1952 ? "s60" : "gun",6)];
      case "air": return [hq("Battalion"),det("Flight Services Company","air","FS"),repair()];
      default: return supportBattalion(c,c.role);
    }
  }

  function regiment(c,brigade=false) {
    const form = brigade ? "Brigade" : "Regimental";
    const header = hq(form);
    const part = (name,role,left) => bat(name+" Battalion",role,left,supportBattalion(c,role,name+" Battalion"));
    if (/machine gun artillery/i.test(c.name)) return [header,...series(3,n=>unit(n,"Machine Gun Artillery","arty",()=>battalion(c))),signals(),engineers()];
    if (c.role==="armor" || c.role==="mech" || c.role==="rifle") {
      const tanks=c.role==="armor", mounted=c.role==="mech" && c.year>=1957;
      const bn = (n,title,role,make) => unit(n,title,role,make);
      const tankUnits = () => tankBattalion(c,false,!tanks);
      const rifleUnits = n => {
        const mixed = c.carrier.startsWith("bmp") && c.bmp1>=30 && c.bmp2>=30;
        const carrier = mixed ? (n<=Math.round(3*c.bmp1/(c.bmp1+c.bmp2)) ? "bmp1" : "bmp2") : c.carrier;
        return rifleBattalion({...c,carrier},mounted || (tanks && c.year>=1957));
      };
      if (/heavy tank|self propelled tank/i.test(c.name) && c.year<1965)
        return [det("Headquarters Company","hq","HQ"),
          ...series(4,n=>leaf(numbered(n,"Heavy Tank Company"),"armor","company",n,"tank","tank",5,20,{crew:4})),
          ...(/self propelled/i.test(c.name) ? [guns("Self-Propelled Gun Battery","arty","SP","gun",4)] : []),repair(),transport()];
      const line = tanks ? series(3,n=>bn(n,"Tank","armor",tankUnits)) :
        series(3,n=>bn(n,mounted ? "Motor Rifle" : "Rifle",mounted ? "mech" : "rifle",()=>rifleUnits(n)));
      // A tank regiment in a motor rifle division lacked the tank division
      // regiment's organic BMP battalion (FM 100-2-3, pp. 4-46 and 4-109).
      const cross = tanks ? (/motor.*rifle division/i.test(c.parent) ? [] : c.year>=1980 ? [bat("Motor Rifle Battalion","mech","MR",rifleUnits(1))] :
        c.year>=1957 ? [rifleCompany(c,"MR","mounted","Motor Rifle Company")] : []) :
        mounted ? [bat("Tank Battalion","armor","T",tankUnits())] : [];
      const sp = c.year>=1975 && (/2s1s?\b/i.test(c.eq) || (tanks || c.carrier.startsWith("bmp")) && !/d.?30/i.test(c.eq));
      const fires = c.year>=1975 && (!tanks || c.year>=1980) ?
        [bat(sp ? "Self-Propelled Howitzer Battalion" : "Howitzer Battalion","arty","A",artilleryBattalion(c,"arty",sp ? "2s1" : "d30"))] :
        tanks ? [] : [guns("Mortar Battery","mortar","MO","mortar",6)];
      return [
        hq(form,c.late && !brigade ? 65 : 0),...line,...cross,...fires,
        ...(!tanks ? [c.year>=1970 ? det("Antitank Missile Battery","at","AT",c.late ? 40 : 0,"company","brdm",9) :
          guns("Antitank Battery","at","AT","gun",6)] : []),
        c.late ? leaf("Air Defense Missile and Artillery Battery","ad","company","AD","ad","",0,60,
          {vehicles:[["zsu","Gun system"],["sa13","Missile system"]]}) :
          det("Antiaircraft Battery","ad","AD"),
        rec(c.late ? 55 : 0),engineers(c.late ? (tanks ? 70 : 60) : 0),signals(c.late ? 50 : 0),
        ...(c.late ? [chemical(24),supply(90),repair(70),det("Regimental Medical Point","med","MED",34,"section","van",1)] :
          [transport(),workshop(),med()])
      ];
    }
    switch (c.role) {
      case "arty": case "mortar": case "rocket": case "at": return artilleryGroup(c,c.role,brigade);
      case "ad": return airDefenceGroup(c,brigade);
      case "missile": return [det("Headquarters Battery","hq","HQ"),
        ...series(3,n=>unit(n,"Missile","missile",()=>missileBattalion(c,true))),
        signals(),engineers(),det("Meteorological Battery","signals","WX"),det("Technical Support","maint","M")];
      case "engineer":
        if (/pont[o0]+n/i.test(c.name)) return [det("Headquarters and Services Company","hq","HQ"),
          ...series(3,n=>unit(n,"Pontoon Bridge","engineer",()=>supportBattalion(c,"engineer","Pontoon Bridge"))),
          det("Technical Company","engineer","T")];
        return [header,...["Sapper","Road and Bridge","Obstacle","Obstacle Clearing","Pontoon Bridge"].map((job,i)=>part(job,"engineer",i+1))];
      case "airborne": {
        const assault = /assault|landing/i.test(c.name);
        const line = assault && brigade ? [
          ...series(2,n=>unit(n,"Air Assault","airborne",()=>airborneBattalion(c,"assault"))),
          ...series(2,n=>unit(n+2,"Parachute","airborne",()=>airborneBattalion(c,"parachute"))),
          bat("Composite Artillery Battalion","arty","A",[
            hq("Battalion"),...batteries(2,"Howitzer","arty",c.year>=1963 ? "d30" : "m30",6),
            guns("Rocket Battery","rocket","RL","bm21",6),service()])
        ] : series(3,n=>unit(n,"Airborne","airborne",()=>airborneBattalion(c,assault ? "mixed" : "airborne")));
        return [header,...line,rec(),det("Air Defense Battery","ad","AD"),engineers(),signals(),
          det("Parachute Rigging and Resupply Company","supply","P"),transport(),med()];
      }
      case "sf": return [header,...series(3,n=>unit(n,"Special Forces","sf",()=>supportBattalion(c,"sf"))),
        part("Signal","signals","SIG"),supply()];
      case "signals": return [header,part("Radio","signals","R"),part("Wire","signals","W"),part("Radio Relay","signals","RR")];
      case "air": {
        const attack = c.year>=1975 && !/transport|mixed/i.test(c.name);
        return [header,...series(attack ? 2 : 1,n=>det(numbered(n,attack ? "Attack Helicopter Squadron" : "Aviation Squadron"),
          "air",n,0,"company",attack ? "mi24" : c.year>=1967 ? "mi8" : "",attack ? 20 : 0)),
          ...(c.year>=1967 ? [det("Transport Helicopter Squadron","air","MT",0,"company","mi8",attack ? 20 : 1)] : []),
          repair(),det("Flight Services","air","FS")];
      }
      case "supply": case "transport": return [header,part("Motor Transport","transport","MT"),part("Fuel Transport","transport","POL"),repair()];
      case "chem": return [header,signals(),part("Chemical Protection","chem","CH"),part("Chemical Reconnaissance","chem","R")];
      case "rec": return [header,part("Artillery Reconnaissance","rec","R"),part("Radiotechnical Reconnaissance","signals","RT"),signals()];
      case "maint": return [header,part("Maintenance and Recovery","maint","M"),transport()];
      default: return [];
    }
  }
  function division(c) {
    const make = (title,role,left,brigade=false) => {
      const level = brigade ? "brigade" : "regiment";
      // Higher echelon inventory is not evidence of a particular regiment's kit.
      const ctx = context({name:title,level,role,left,parent:c.name,year:c.year});
      return node(title,role,level,left,regiment(ctx,brigade));
    };
    const part = (name,role,left) => {
      const title = name+" Battalion";
      return bat(title,role,left,battalion(context({name:title,role,parent:c.name,year:c.year})));
    };
    const head = hq("Division");
    if (c.role==="arty") return /machine gun/i.test(c.name) ? [head,
      ...series(3,n=>make(numbered(n,"Machine Gun Artillery Regiment"),"arty",n)),part("Signal","signals","SIG")] :
      [head,make("Gun Brigade","arty","G",true),make("Howitzer Brigade","arty","H",true),
        ...(c.year>=1965 ? [make("Rocket Launcher Brigade","rocket","RL",true)] : []),
        make("Antitank Brigade","at","AT",true),part("Artillery Reconnaissance","rec","R"),signals(),engineers()];
    if (!["mech","rifle","armor","airborne"].includes(c.role)) return [];
    const tank=c.role==="armor", air=c.role==="airborne", mech=c.year>=1957;
    const label = tank ? "Tank" : air ? "Airborne" : c.role==="mech" ? (mech ? "Motor Rifle" : "Mechanized") : "Rifle";
    const line = series(3,n=>make(numbered(n,label+" Regiment"+
      (c.role==="mech" && c.late ? (n===1 ? " (BMP)" : " (BTR)") : "")),c.role,n));
    const mixed = air ? [] : tank ? [make(mech ? "Motor Rifle Regiment" : "Mechanized Regiment","mech","MR")] :
      (c.role==="mech" || c.year>=1955) ? [make("Tank Regiment","armor","T")] : [];
    return [head,...line,...mixed,make("Artillery Regiment","arty","A"),
      ...(air ? [part("Antiaircraft Artillery","ad","AD")] : [make(c.year>=1970 ? "Air Defense Missile Regiment" : "Antiaircraft Artillery Regiment","ad","AD")]),
      ...(mech && !air && !tank ? [part("Antitank Artillery","at","AT")] : []),
      ...(c.year>=1960 && c.year<1989 && !air ? [part("Missile","missile","MS")] : []),
      part("Reconnaissance","rec","R"),part("Engineer","engineer","EN"),part("Signal","signals","SIG"),
      ...(c.late && !air ? [det("Chemical Protection Company","chem","CH",83),det("Artillery Command Battery","arty","AC",70)] : []),
      part("Medical","med","MED"),part("Maintenance and Recovery","maint","M"),
      c.year>=1980 ? part("Materiel Support","supply","S") : part("Motor Transport","transport","MT")];
  }

  // Use this entry point for a company or smaller element already named
  // by the source, rather than adding an extra company beneath it.
  SU.illustration = input => {
    const c=context(input);
    const {name,role,level,left,year}=c;
    const ordinary = () => det(name,role,left,0,level);
    if (level!=="company" && role!=="air") return ordinary();
    if (role==="armor" && /heavy tank/i.test(name) && year<1965)
      return leaf(name,role,level,left,"tank","tank",5,20,{crew:4});
    if (role==="armor" && !/turret|training/i.test(name)) {
      const independent=/independent.*tank battalion/i.test(c.parent) && year>=1975;
      return tankCompany(c,left,c.total===13 ? 13 : 10,independent,name);
    }
    if (role==="mech") return rifleCompany(c,left,year>=1957 ? "mounted" : "foot",name);
    if (role==="rifle" && /rifle|infantry/i.test(name)) return rifleCompany(c,left,"foot",name);
    if (role==="airborne") return rifleCompany(c,left,year>=1970 && /bmd/i.test(c.eq+" "+name) ? "bmd" : "parachute",name);
    if (["arty","rocket","mortar","at"].includes(role) && !/command|technical/i.test(name))
      return guns(name,role,left,gunType(c,role),role==="mortar" && c.late ? 8 : 6);
    if (role==="ad" && !/technical|command/i.test(name))
      return guns(name,"ad",left,/missile/i.test(name) && year>=1970 ? "sa6" : year>=1952 ? "s60" : "gun",/missile/i.test(name) ? 4 : 6);
    if (role==="missile" && !/technical|command/i.test(name)) return guns(name,role,left,/brigade/i.test(c.parent) ? "scud" : "frog",2);
    if (role==="air" && year>=1967 && /helicopter|mi.?[28]|mi.?24/i.test(name+" "+c.eq))
      return det(name,role,left,0,level,year>=1975 && /attack|mi.?24/i.test(name+" "+c.eq) ? "mi24" : "mi8",1);
    if (/pack animal/i.test(name)) return ordinary();
    if (role==="transport" || role==="supply") return det(name,role,left,0,level,"truck",1);
    return ordinary();
  };
  SU.model = input => {
    const c = context(input);
    if (!Number.isInteger(c.year) || c.year<1945 || c.year>1991 || nonField.test(c.name) ||
      /\b(?:training|mobili[sz]ation|reserve|cadre|school)\b/i.test(c.name)) return [];
    if (c.special==="23itb" && c.year===1990) return tankBattalion(c,true);
    if (c.level==="division") return division(c);
    if (c.level==="brigade" || c.level==="regiment") return regiment(c,c.level==="brigade");
    if (c.level==="battalion") return battalion(c);
    return [];
  };
})(window.SU ||= {});
