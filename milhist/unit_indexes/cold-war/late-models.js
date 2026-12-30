"use strict";
(function (cw) {
  const history = "https://webdoc.sub.gwdg.de/ebook/p/2005/CMH_2/www.army.mil/cmh-pg/books/lineage/m-f/chapter";
  cw.lateSources = [
    ["U.S. Army · The Total Army and the ROAD battalion", history + "13.htm"],
    ["U.S. Army · Division 86 and the Army of Excellence", history + "14.htm"],
    ["U.S. Army · FM 101-10-1/1, unit tables, October 1987", "https://bits.de/NRANEU/others/amd-us-archive/FM101-10-11%2887%29.pdf#page=51"],
    ["Johnson and Callahan · NATO Order of Battle 1989, Mod 8, pp. 48–54", "https://studylib.net/doc/27872854/nato-order-of-battle-mod-8"]
  ];

  // Wilson, Maneuver and Firepower, tables 35–38. Keep these dated totals
  // separate from the named rosters. Omit ambiguous columns in the web tables.
  const mixes = new Map();
  function mix(date, keys, ...counts) {
    for (const k of keys.split(" ")) mixes.set(date + k, counts);
  }
  // Infantry, mechanized infantry, armor, airborne, air assault, light, combined arms.
  mix(1978,"1AD 3AD 49AD 50AD",0,5,6);
  mix(1978,"1CD",0,4,5);
  mix(1978,"1ID",0,5,4);
  mix(1978,"2AD 3ID 8ID 40ID",0,6,5);
  mix(1978,"2ID",4,2,2);
  mix(1978,"4ID",0,7,5);
  mix(1978,"5ID",0,3,3);
  mix(1978,"7ID 25ID",6);
  mix(1978,"24ID",0,4,2);
  mix(1978,"26ID 28ID 38ID 42ID 47ID",8,1,1);
  mix(1978,"82ID",0,0,1,9);
  mix(1978,"101ID",0,0,0,0,9);
  mix(1978,"29B 33B 39B 41B 45B 53B 58B 73B 116B 187B",3);
  mix(1978,"48B 67B 69B 81B 197B 218B 256B",0,2,1);
  mix(1978,"92B",4);
  mix(1978,"194A",0,1,2);
  mix(1978,"205B",0,0,0,0,0,3);
  mix(1989,"1AD 3AD 1ID 49AD 50AD",0,4,6);
  mix(1989,"1CD",0,2,3);
  mix(1989,"2AD 4ID",0,4,5);
  // The note to table 37 identifies 2nd Division's three air assault battalions.
  mix(1989,"2ID",0,2,2,0,3);
  mix(1989,"3ID 8ID 35ID 40ID",0,5,5);
  mix(1989,"5ID 24ID",0,3,3);
  mix(1989,"6ID",3);
  mix(1989,"7ID 25ID 29ID",0,0,0,0,0,9);
  mix(1989,"9ID",0,0,1,0,0,2,4);
  mix(1989,"10ID",0,0,0,0,0,6);
  mix(1989,"26ID",8,0,2);
  mix(1989,"28ID 38ID 47ID",8,1,1);
  mix(1989,"42ID",6,1,3);
  mix(1989,"82ID",0,0,0,9);
  mix(1989,"101ID",0,0,0,0,9);
  mix(1989,"27B",0,0,0,0,0,3);
  mix(1989,"29B 33B 39B 41B 45B 53B 73B 187B 205B Berlin",3);
  mix(1989,"30A 31A 116A 163A 194A",0,1,2);
  mix(1989,"30B 32B 157B 197B 218B",0,2,1);
  mix(1989,"48B 81B 155A 256B",0,2,2);
  mix(1989,"92B",4);
  mix(1989,"193B",0,0,0,1,0,2);

  function lateStrength(r,y) {
    if (y < 1977 || y > 1990 || r.type === "training" || r.type === "headquarters") return;
    const division = cw.division(r);
    const brigade = /^(\d+)(?:st|nd|rd|th) (Armored|Cavalry|Infantry|Airborne) Brigade/.exec(r.name);
    const code = division ? r.id : r.name === "Berlin Brigade" ? "Berlin" :
      brigade ? brigade[1] + (/Armored|Cavalry/.test(brigade[2]) ? "A" : "B") : "";
    const date = y < 1984 ? 1978 : 1989;
    const counts = mixes.get(date + code);
    if (!counts || !cw.rows.some(t => t.from <= date && date <= t.to && cw.slug(t) === cw.slug(r))) return;
    const labels = ["infantry","mechanized","armor","airborne","air assault","light infantry","combined arms"];
    const roles = ["infantry","mechanized","armor"];
    const number = (date === 1978 ? 35 : 37) + (division ? 0 : 1);
    return {
      title:(date === y ? "" : "Comparison · ") + "Maneuver battalions · " + date,
      level:"battalion",
      parts:counts.map((n,i)=>[n,labels[i],roles[i] || "infantry"]).filter(v=>v[0]),
      source:["Maneuver and Firepower · Table " + number, history + (date === 1978 ? 13 : 14) + ".htm"]
    };
  }

  // Model boundaries describe a representative table, not conversion dates for
  // individual battalions. Several Guard divisions retained the older tables.
  const standardGuard = r => r.component === "ng" && r.type === "infantry" && ["26ID","28ID","34ID","38ID","42ID","47ID"].includes(r.id);
  const modern = (r,y) => y >= (["40ID","49AD","50AD"].includes(r.id) ? 1985 : 1984) && !standardGuard(r);
  const light = (r,y) => cw.structure(r,y) === "light" || (y >= 1986 && /^27th Infantry Brigade/.test(r.name));
  const air = (r,y) => y >= 1986 && ["82ID","101ID","2ID"].includes(r.id);
  const motor = (r,y) => r.id === "9ID" && y >= 1986;
  const heavy = r => ["mechanized","armor"].includes(cw.base(r));
  const unit = (name,role,tag,kind) => ({name,role,tag,kind});
  const hq = (noun="Company",kind) => unit("Headquarters "+noun,"headquarters","HQ",kind);
  const letters = (sequence,role,noun="Company",kind) => [...sequence].map(l=>unit(noun+" "+l,role,l,kind));
  const support = () => unit("Combat Support Company","weapons","CS");
  function lateCompanies(role,name,r,y,i=0) {
    if (y < 1977) return null;
    if (y >= 2000 && /Interim|Stryker/.test(r.name) && ["infantry","stryker"].includes(role)) {
      return [hq("Company","strykerHQ"),...letters("ABC","stryker")];
    }
    if (r.modular && role==="infantry") {
      return [hq("Company","lightHQ"),...letters("ABC",role),unit("Company D · Weapons","weapons","D","assault")];
    }
    if (role === "cavalry" && /Squadron/.test(name)) {
      const head = hq("Troop");
      if (y>=2000 && /Interim|Stryker/.test(r.name)) return [head,...letters("ABC",role,"Troop","stryker")];
      if (r.modular || (y>=1997 && /^2nd Armored Cavalry/.test(r.name))) return [head,...letters("ABC",role,"Troop",heavy(r) ? "armor" : "infantry")];
      if (r.type === "cavalryRegiment" || /Armored Cavalry Regiment/.test(r.name)) {
        const troops = letters(["ABC","EFG","IKL"][i] || "ABC","cavalry","Troop","regimental");
        const tank = unit("Tank Company "+("DHM"[i] || "D"),"armor","DHM"[i] || "D");
        return [head,...troops,tank,unit("Howitzer Battery","artillery","HB")];
      }
      if (!modern(r,y)) return [head,...letters("ABC","cavalry","Troop"),...letters("D","scout","Air Troop")];
      const [ground,flying] = ({ "82ID":["A","BCD"],"101ID":["","ABCD"],"2ID":["AB","CDE"],"9ID":["","AB"] })[r.id] || ["AB","CD"];
      const troops = [head,...letters(ground,"cavalry","Troop"),...letters(flying,"scout","Air Troop")];
      if (motor(r,y)) troops.push(unit("Antiarmor Troop","weapons","AT","motorTOW"));
      return troops;
    }
    if (role === "armor" || role === "mechanized") {
      const head = hq("Company","heavyHQ");
      if (r.modular || (r.component==="ra" && y >= (r.id==="4ID" ? 1997 : 2000))) return [head,...letters("ABC",role)];
      if (!modern(r,y)) return [head,...letters("ABC",role),support()];
      const units = [head,...letters("ABCD",role)];
      if (role === "mechanized") units.push(unit("Company E · Antiarmor","weapons","E","trackedTOW"));
      return units;
    }
    if (role === "infantry") {
      if (motor(r,y)) {
        if (/Light Attack/i.test(name)) return [hq(),...letters("ABC","infantry","Company","attack"),support()];
        const split = /Heavy/.test(name) ? 2 : 1;
        return [hq(),...letters("ABC".slice(0,split),"weapons","TOW Company","motorTOW"),
          ...letters("ABC".slice(split),"infantry","Motorized Company","motor"),support()];
      }
      if (air(r,y)) return [hq("Company","airHQ"),...letters("ABC",role),unit("Company D · Antiarmor","weapons","D","airTOW")];
      if (light(r,y) || /Ranger/.test(name)) return [hq("Company","lightHQ"),...letters("ABC",role)];
      return [hq(),...letters("ABC",role),support()];
    }
    if (role === "support" && modern(r,y) && /Forward Support/.test(name)) {
      return [hq(),unit("Company A · Supply","support","A"),unit("Company B · Maintenance","maintenance","B"),
        unit("Company C · Medical","medical","C")];
    }
    if (role === "aviation" && /Attack/.test(name)) return [hq(),...letters("ABC","attack")];
    if (role === "artillery" && /Air Defense/.test(name)) {
      return [hq("Battery"),...letters("ABC",role,"Battery","airDefense")];
    }
    return null;
  }

  // Use the same marker, grid and dialog as the early charts. A vehicle
  // variant stands in for its family. These are representative platoons.
  function lateDiagram(r,y,c,parent) {
    const {role,kind} = c;
    const converted = modern(r,y);
    const recent = y >= 2000;
    const prototype = y<2002 && /Interim/.test(r.name);
    const tracked = kind==="armor" || role==="mechanized" || role==="armor" || kind==="heavyHQ" ||
      (heavy(r) && kind!=="infantry" && kind!=="stryker" && role!=="stryker");
    const wheeled = y >= 1986;
    const car = wheeled ? "HMMWV" : "M151A2_Jeep";
    const tow = wheeled ? "HMMWV_TOW" : "M151A2_TOW";
    const truck = recent ? "M977_HEMTT_Cargo" : y >= 1985 ? "M923A1_Cargo" : "M35A2_Cargo";
    const ambulance = tracked ? "M113_MED" : wheeled ? "M997_HMMWV_Ambulance" : "M35A2_Cargo";
    const abrams = recent || (y>=1997 && r.component==="ra") || converted && ((r.component === "ra" && !["2ID","9ID","82ID"].includes(r.id)) ||
      (y >= 1989 && /^256th Infantry Brigade/.test(r.name)));
    const tank = r.id === "82ID" ? "M551_Sheridan" : abrams ? "M1A2_Abrams_MBT" : "M60A3_Patton";
    const bradley = recent || converted && ((y >= 1986 && ["1AD","2AD","3AD","3ID","8ID","1CD"].includes(r.id)) ||
      (y >= 1991 && r.component === "ra" && heavy(r)));
    const carrier = bradley ? "M2A2_Bradley_IFV" : "M113";
    const rotor = wheeled ? "UH-60" : "UH-1H_Iroquois";
    const attack = recent || y >= 1987 && r.component === "ra" ? "AH64" : "AH-1F_Cobra";
    const fuel = wheeled ? "M978_HEMTT_Fuel" : truck;
    const sections = [];
    const equipment = key => '<img src="cold-war/sil/'+key+'.png" alt="'+(key==="Rifleman" ? "" : key.replaceAll("_"," "))+'">';
    const people = n => '<span class="crew">'+equipment("Rifleman").repeat(n)+'</span>';
    const repeat = (n,item,crew) => Array(n).fill([item,crew]);
    function part(label,type,items,tag) {
      const icon = cw.marker({},y,"platoon",type,tag || sections.length+1,c.tag);
      const rows = items.map(([item,n])=>'<div class="kit">'+(item ? equipment(item) : "")+people(n)+'</div>');
      sections.push('<div class="platoon"><div>'+icon+'<strong>'+label+'</strong></div>'+rows.join("")+'</div>');
    }
    function line(label,type,items,n=3) {
      for (let i=1;i<=n;i++) part(cw.ordinal(i)+" "+label,type,items,i);
    }
    let header = car;
    let note = "Personnel, equipment variants and support teams are illustrative.";
    if (kind==="strykerHQ" || role==="stryker") {
      header = null;
      if (kind==="strykerHQ") {
        part("Command","headquarters",repeat(2,"M1126",3),"HQ");
        part("Scouts","cavalry",repeat(3,"M1126",4));
        part("Mortars","mortar",repeat(3,"81mm_Mortar",4));
        part("Support","support",[[truck,3],[ambulance,2]]);
      } else {
        part("Company HQ","stryker",repeat(2,"M1126",3),"HQ");
        line("Rifle Platoon","stryker",[["M1126",4],...repeat(3,"M1126",9),["M240_LMG",3]]);
      }
      note = prototype ? "Interim brigade design. The M1126 silhouette illustrates the planned vehicle. These brigades were still converting at Fort Lewis." :
        "M1126 silhouettes represent the Stryker family. Crews and dismounted teams are illustrative.";
    } else if (kind==="assault") {
      line("Assault Platoon","weapons",[[tow,3],["HMMWV_Mk19",3],["HMMWV_M2",3]],4);
    } else if (role === "armor") {
      const count = converted ? 4 : 5;
      header = null;
      part("Company HQ",role,[...repeat(2,tank,4),["M113",3],["M88A1_Recovery",3],...(converted ? [["M60_AVLB",2]] : [])],"HQ");
      line("Tank Platoon",role,repeat(count,tank,4));
      note = "Two command tanks and three platoons of "+count+". The silhouette represents the "+
        (r.id === "82ID" ? "M551 Sheridan" : abrams ? "M1 Abrams" : "M60 Patton")+" family.";
    } else if (role === "mechanized") {
      header = null;
      part("Company HQ",role,[[carrier,3],[recent ? carrier : "M113",3],["M88A1_Recovery",3]],"HQ");
      line("Rifle Platoon",role,[[carrier,3],...repeat(3,carrier,9),[recent ? "M240_LMG" : "M60_Machine_Gun",7]]);
      note = "Each platoon has four "+(bradley ? "Bradleys" : "M113s")+". The weapons squad shares the platoon headquarters vehicle. Crew sizes illustrate the model.";
    } else if (kind === "motor") {
      line("Motorized Platoon","infantry",[...repeat(3,"HMMWV_Mk19",4),["M47_Dragon",2]]);
      note = "A motorized company of the 9th Infantry Division. Each platoon shows vehicles and a sample Dragon team.";
    } else if (kind === "attack") {
      line("Light Attack Platoon","infantry",[...repeat(3,tow,3),...repeat(2,"HMMWV_Mk19",3)]);
      note = "Light attack company of the 9th Infantry Division. The diagram shows the TOW vehicles and a sample of the grenade launcher carriers.";
    } else if (role === "infantry") {
      const parachute = air(r,y);
      const infantry = light(r,y);
      const squad = !recent && parachute && r.id === "2ID" ? 11 : 9;
      const mortar = recent || infantry || parachute ? "60mm_Mortar" : "81mm_Mortar";
      line("Rifle Platoon",role,[["",infantry ? 7 : 2],...repeat(3,"",squad),
        ...(!infantry ? [[recent ? "M240_LMG" : "M60_Machine_Gun",parachute && r.id !== "2ID" ? 9 : 7]] : [])]);
      part("Company weapons","weapons",[...repeat(2,mortar,3),...repeat(2,recent ? "Javelin" : "M47_Dragon",2)]);
      note = "Three rifle platoons and a selection of company weapons. Teams and headquarters personnel are illustrative.";
    } else if (role === "training") {
      line("Training Platoon",role,repeat(3,"",9));
    } else if (kind === "trackedTOW" || kind === "motorTOW" || kind === "airTOW") {
      const trackedTOW = kind === "trackedTOW";
      const per = kind === "motorTOW" ? 5 : 4;
      const count = kind === "airTOW" && r.id !== "2ID" ? 5 : kind === "motorTOW" ? 4 : 3;
      if (trackedTOW) header = "M113";
      line("Antiarmor Platoon","weapons",repeat(per,trackedTOW ? "M901_ITV" : tow,trackedTOW ? 4 : 3),count);
      note = "Representative TOW platoons. The diagram omits platoon command vehicles.";
    } else if (role === "weapons") {
      part("Scouts","cavalry",repeat(3,tracked ? "M113" : car,3));
      part("Mortars","mortar",repeat(motor(r,y) ? 6 : 4,tracked ? "M106A2_Mortar_Carrier" : "M30_107mm_Mortar",4));
      if (/Armor|Tank/.test(parent)) part("Bridging","engineer",repeat(2,"M60_AVLB",2));
      else part("Antiarmor","weapons",repeat(4,tracked && y >= 1982 ? "M901_ITV" : tow,3));
    } else if (kind === "airDefense") {
      if (y>=1997) line("Stinger Teams","artillery",repeat(3,"Stinger",2),2);
      else {
        part("Vulcan","artillery",repeat(3,tracked ? "M163_Vulcan" : "M167_Vulcan",4));
        part("Missiles","artillery",repeat(3,"M48_Chaparral",4));
      }
      part("Support","support",repeat(2,truck,3));
    } else if (role === "artillery" || role === "mortar") {
      const launch = /Rocket|MLRS/.test(parent) && y >= 1983;
      const gun = launch ? "M270_MLRS" : role === "mortar" ? recent ? "81mm_Mortar" : "M30_107mm_Mortar" :
        recent ? tracked ? "M109A6_Paladin" : /Interim|Stryker/.test(r.name) || kind==="stryker" || /155/.test(parent) ?
          y>=2006 ? "M777" : "M198_Howitzer" : "M119_Howitzer" :
        tracked || /Cavalry Regiment/.test(r.name) ? "M109" :
        /155/.test(parent) && y >= 1980 ? "M198_Howitzer" : "M102_Howitzer";
      line(launch ? "Launcher Platoon" : "Firing Platoon",role,repeat(gun === "M109" && converted ? 4 : 3,gun,4),2);
      part("Ammunition","support",repeat(2,truck,3));
    } else if (role === "cavalry") {
      if (/Brigade Reconnaissance Troop/.test(c.name)) {
        line("Scout Platoon",role,[...repeat(3,"HMMWV_Mk19",3),...repeat(3,"HMMWV_M2",3)],2);
      } else if (kind==="stryker") {
        line("Scout Platoon",role,repeat(4,"M1126",4));
        note = prototype ? "The Stryker represents the interim brigade’s planned reconnaissance vehicle." : "M1126 silhouettes stand in for the reconnaissance variant.";
      } else if (kind === "regimental" && converted) {
        header = tank;
        line("Scout Platoon","cavalry",repeat(6,"M3A1_Bradley_CFV",3),2);
        line("Tank Platoon","armor",repeat(4,tank,4),2);
      } else if (tracked || kind === "regimental" || r.id === "2ID") {
        const scout = recent || converted && ["3ID","24ID","1ID","1CD","2AD","3AD"].includes(r.id);
        line("Scout Platoon","cavalry",scout ? repeat(6,"M3A1_Bradley_CFV",3) :
          [...repeat(3,"M113",3),...repeat(3,"M60A3_Patton",4)]);
      } else {
        line("Scout Platoon","cavalry",repeat(4,wheeled ? "HMMWV_M2" : car,3));
      }
    } else if (role === "attack" || role === "scout" || role === "aviation") {
      if (role !== "aviation") {
        part("Scouts","aviation",repeat(4,"OH-58A_Kiowa",2));
        part("Attack","aviation",repeat(4,attack,2));
      } else line("Flight","aviation",repeat(3,rotor,3),2);
      part("Ground support","support",[[fuel,2],[truck,3]]);
    } else if (role === "engineer") {
      line("Engineer Platoon",role,[[tracked ? "M113" : truck,5],[tracked ? "M728_Combat_Engineer" : "D7G_Dozer",2]]);
    } else if (role === "signal") {
      line("Signal Platoon",role,[["M35A2_Radio_Shelter",3],[car,3]],2);
    } else if (role === "maintenance") {
      part("Recovery",role,repeat(2,"M88A1_Recovery",3));
      part("Repair",role,repeat(2,truck,4));
    } else if (role === "medical") {
      part("Treatment",role,repeat(2,"",6));
      part("Evacuation",role,repeat(3,ambulance,2));
    } else if (role === "support") {
      line("Transport Platoon",role,repeat(3,truck,2),2);
      part("Fuel","support",repeat(2,fuel,2));
    } else if (kind === "heavyHQ" && converted) {
      part("Command","headquarters",[...repeat(2,/Armor|Tank/.test(parent) ? tank : carrier,3),...repeat(3,"M577A2_Command_Post",3)]);
      part("Scouts","cavalry",repeat(6,bradley ? "M3A1_Bradley_CFV" : "M113",3));
      part("Mortars","mortar",repeat(6,"M106A2_Mortar_Carrier",4));
      part("Support","support",[["M113_MED",2],["M88A1_Recovery",3],["M60_AVLB",2]]);
    } else if (kind === "lightHQ" || kind === "airHQ") {
      part("Scouts","cavalry",repeat(3,"",6));
      part("Mortars","mortar",repeat(4,"81mm_Mortar",4));
      if (kind === "lightHQ") part("Antiarmor","weapons",repeat(4,tow,3));
      part("Support","support",[[ambulance,2],[truck,3]]);
    } else {
      part("Command","headquarters",[[tracked ? "M577A2_Command_Post" : car,3]]);
      part("Communications","signal",[["M35A2_Radio_Shelter",3]]);
      part("Supply","support",[[truck,4]]);
    }
    const badge = cw.marker(r,y,"company",role,c.tag,cw.parentNumber(parent));
    const head = header ? '<div class="hq"><b>HQ</b>'+equipment(header)+people(3)+'</div>' : "";
    return '<div class="cw-diagram late-model"><div class="company-head">'+badge+
      '<div><strong>'+c.name+'</strong><span>'+parent+'</span></div>'+head+
      '</div><div class="platoons">'+sections.join("")+'</div></div><p>'+note+'</p>';
  }
  Object.assign(cw,{lateCompanies,lateStrength,lateDiagram});
})(window.coldWar);
