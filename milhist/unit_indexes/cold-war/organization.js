"use strict";
(function (cw) {
  const ordinal = n => n + (n % 100 >= 11 && n % 100 <= 13 ? "th" : ["th", "st", "nd", "rd"][n % 10] || "th");
  const series = (n, name) => Array.from({length:n}, (_, i) => ordinal(i + 1) + " " + name);
  const division = r => r.id && r.type !== "headquarters" && /Division\b/.test(r.name) && !/Brigade|Battalion|Squadron|Regiment|Group|Command/.test(r.name);
  cw.slug = r => r.component + "-" + (division(r) ? r.id : r.name.replace(" (Mechanized)","")).toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/-$/,"");
  const archives = ["1960s", "1970s", "1980s"].flatMap(era => window.usOrders.divisions[era]).filter(row => cw.charts[row[1]]);
  const snapshot = (r, y) => division(r) && archives.find(([,file,,,first,last]) =>
    file.startsWith(r.id + "_") && y >= first && y <= last);
  function structure(r, y) {
    if (r.cadre) return "cadre";
    if (r.trainingSupport) return "trainingSupport";
    if (r.exercise) return "exercise";
    if (r.institutional) return "institutional";
    if (r.type === "training") return "training";
    if (r.modular) return "modular";
    if (r.id === "4ID" && y >= 1997) return "forceXXI";
    if (r.structure) return r.structure;
    if (y >= 1977 && division(r)) {
      if (r.id === "101ID") return "airassault";
      if (r.id === "82ID") return "airborne";
      if (r.id === "2ID" && y >= 1990) return "mixed";
      if (r.id === "9ID" && y >= 1980) return y < 1986 ? "testbed" : "motorized";
      if (["6ID","10ID","29ID"].includes(r.id) || (r.id === "7ID" && y >= 1985) ||
          (r.id === "25ID" && y >= 1987)) return "light";
      if (y === 1984 && ["40ID","49AD","50AD"].includes(r.id)) return "road";
      if (y >= 1984) return ["armor","mechanized"].includes(base(r)) ? "division86" : "standard";
    }
    if (y >= 1963 || /Brigade/.test(r.type)) return "road";
    if (r.type === "armor") return "combat";
    return y >= (r.component === "ra" ? 1957 : 1959) ? "pentomic" : "triangular";
  }
  function branch(name, parent = "infantry") {
    if (/Administration|Headquarters|Adjutant General|Finance|Military Intelligence|Military Police/i.test(name)) return "headquarters";
    if (/Artillery|Howitzer|Cannon|Rocket|Mortar|Gun Battalion/i.test(name)) return "artillery";
    if (/Signal|Communication/i.test(name)) return "signal";
    if (/Engineer|Construction|Bridge/i.test(name)) return "engineer";
    if (/Medical|Ambulance|Hospital/i.test(name)) return "medical";
    if (/Aviation|Helicopter|Air Cavalry|Air Combat/i.test(name)) return "aviation";
    if (/Maintenance|Ordnance|Recovery/i.test(name)) return "maintenance";
    if (/Training|School|Academy/i.test(name)) return "training";
    if (/Transport|Supply|Quartermaster|Support|Service|Truck|Logistic/i.test(name)) return "support";
    if (/Constabulary|Squadron|Reconnaissance|Armored Cavalry|^Troop /i.test(name)) return "cavalry";
    if (/Armored Infantry|Mechanized/i.test(name)) return "mechanized";
    if (/Tank|Armor/i.test(name)) return "armor";
    if (/Infantry|Rifle|Airborne|Battle Group/i.test(name)) return /mechanized|armor/.test(parent) ? "mechanized" : "infantry";
    if (/Cavalry/i.test(name)) return parent === "infantry" ? "infantry" : "cavalry";
    if (/Command|Corps|Army/i.test(name)) return "headquarters";
    return parent;
  }
  function echelon(name) {
    if (/^Company |^Battery |^Troop |Company$|Battery$|Troop$|Detachment|Station Hospital/.test(name)) return "company";
    if (/Battle Group|Battalion|Squadron/.test(name)) return "battalion";
    if (/Regiment/.test(name)) return "regiment";
    if (/Brigade|Command|Group|Division Artillery/.test(name)) return "brigade";
    if (/Constabulary$/.test(name)) return "division";
    if (/Division/.test(name)) return "division";
    if (/Corps/.test(name)) return "corps";
    if (/Army$/.test(name)) return "army";
    return "battalion";
  }
  const base = r => /Stryker/.test(r.name) && r.type==="infantryBrigade" ? "stryker" : /Mechanized/.test(r.name) ? "mechanized" : ({
    armorBrigade:"armor", infantryBrigade:"infantry", airborneBrigade:"infantry",
    airborne:"infantry", airmobile:"infantry", cavalryRegiment:"cavalry", infantryRegiment:"infantry",
    infantryBattalion:"infantry", airCavalryBrigade:"aviation"
  }[r.type] || r.type);
  function key(r) {
    if (division(r)) return r.id;
    if (/Berlin Brigade/i.test(r.name)) return "Berlin";
    if (/Brigade/.test(r.name) && !r.id && parseInt(r.name)) return parseInt(r.name) + "BDE";
  }
  function lineages(r, y) {
    if (r.type === "training" || r.type === "headquarters" || r.cadre || r.reduced) return [];
    // The infantry histories identify separate infantry brigades by number.
    // Different branches can share that number in the same year.
    if (y >= 1977 && !division(r) && !["infantryBrigade","airborneBrigade"].includes(r.type)) return [];
    const bg = structure(r,y) === "pentomic";
    const assignments = y===2001 && !r.collection.startsWith("gwot-") ? cw.septemberAssignments : cw.assignments;
    return (assignments[key(r)] || []).filter(([first,last]) => y >= first && y <= last)
      .map(([, ,reg, bn]) => bn ? `${ordinal(bn)} ${bg ? "Battle Group" : "Battalion"}, ${ordinal(reg)} Infantry` :
        ordinal(reg) + " Infantry Regiment");
  }
  function roster(r,y) {
    const groups = homeRoster(r,y);
    if (r.response?.year===y) groups.push([r.response.title,r.response.units]);
    return groups;
  }
  function homeRoster(r,y) {
    const chart = snapshot(r,y);
    if (chart && y >= 1977) return cw.charts[chart[1]];
    if (chart && r.type !== "training" && !["1ID","5ID","101ID"].includes(r.id)) return cw.charts[chart[1]];
    const names = [...(r.units || [])];
    if (y >= 1977 && y !== 1989 && names.length) {
      // Retain each battalion once, including when the roster specifies its type.
      for (const unit of lineages(r,y)) {
        if (!names.some(name=>name===unit || name.startsWith(unit + " "))) names.push(unit);
      }
    }
    if (names.length) {
      if (!division(r) || names.length < 6) return [["Recorded units", names]];
      const sections = new Map();
      for (const name of names) {
        const role = branch(name, base(r));
        const title = /Brigade|Combat Command/.test(name) ? "Brigade and command headquarters" :
          /Battle Group/.test(name) ? "Battle groups" :
          ({infantry:"Infantry",mechanized:"Mechanized infantry",armor:"Armor",artillery:"Division artillery",
            cavalry:"Cavalry and reconnaissance",medical:"Division support",maintenance:"Division support",
            support:"Division support"})[role] || "Division troops";
        if (!sections.has(title)) sections.set(title,[]);
        sections.get(title).push(name);
      }
      return [...sections];
    }
    // Do not infer a battalion's location from its parent during a split deployment.
    if ((r.id === "5ID" && y >= 1968 && y <= 1971) || (r.id === "82ID" && y === 1968) ||
        (r.id === "101ID" && y >= 1965 && y <= 1967)) return [];
    const linked = lineages(r,y);
    return linked.length ? [["Infantry assignments from regimental histories", linked]] : [];
  }

  // Models describe echelons. A model never creates a numbered historical assignment.
  const company = (name, role, tag) => ({name, role, tag});
  const hq = (name = "Headquarters Company") => company(name, "headquarters", "HQ");
  const letters = (sequence, role, noun = "Company") => [...sequence].map(l => company(noun + " " + l, role, l));
  const named = (name, role) => company(name, role, (name.match(/^(?:Battery|Troop|Company) (\w)\b/) || [])[1] || parseInt(name) || "");
  function companies(role, name, r, y, i = 0) {
    if (y >= 1977) {
      const late = cw.lateCompanies(role,name,r,y,i);
      if (late) return late;
    }
    if (/Battle Group/i.test(name)) {
      const early = r.rifles ? r.rifles === 4 : y < 1959;
      return [hq(early ? "HQ and Service Company" : "Headquarters Company"),
        ...letters(early ? "ABCD" : "ABCDE", role),
        early ? company("Mortar Battery","mortar","M") : company("Combat Support Company","weapons","CS")];
    }
    if (r.type === "airCavalryBrigade" && /Squadron/.test(name)) {
      return [hq("Headquarters Troop"), ...letters("ABC",/^7th/.test(name) ? "attack" : "scout","Troop")];
    }
    if (role === "cavalry") return [hq("Headquarters Troop"), ...letters(/Constabulary/.test(r.name + name) && y === 1946 ? "ABCDE" : ["ABC","EFG","IKL"][i], role, "Troop")];
    if (role === "artillery") return [hq("Headquarters Battery"), ...letters("ABC",role,"Battery"), company("Service Battery","support","S")];
    if (role === "medical") return [hq(),company("Ambulance Company",role,"A"),company("Clearing Company",role,"C")];
    if (role === "training") return [hq(),...letters("ABCDE",role)];
    if (role === "infantry" && structure(r,y) === "triangular") {
      const seq = ["ABCD","EFGH","IKLM"][i];
      return [hq(),...letters(seq.slice(0,3),role),company("Company " + seq[3] + " · Weapons","weapons",seq[3])];
    }
    if (role === "headquarters") return [hq()];
    const line = [hq(),...letters("ABC",role)];
    if (y >= 1973 && ["infantry","mechanized","armor"].includes(role)) line.push(company("Combat Support Company","weapons","CS"));
    return line;
  }
  function group(name, role, level, children = [], model = false) {
    return {name,role,level,children,model};
  }
  function node(name, r, y, fallback = base(r), model = false, pictures) {
    const role = r.type === "airCavalryBrigade" && /Squadron/.test(name) ? "aviation" :
      /Aviation Support Battalion/.test(name) ? "support" : branch(name, fallback);
    const level = echelon(name);
    if (y >= 2002 && /Brigade Combat Team/.test(name) && level === "brigade") {
      return cw.brigadeTeam(name,r,y,model);
    }
    if (pictures) {
      const children = pictures.map(([label,file])=>{
        const tag = label.match(/^(?:Company|Battery|Troop) ([A-Z])\b/)?.[1];
        const hq = /^HH|^HQ/.test(label);
        const kind = hq ? "headquarters" : /Service Battery|Transport|Supply/.test(label) ? "support" :
          /Maintenance/.test(label) ? "maintenance" : role;
        return {name:level === "company" && pictures.length === 1 ? name : label, role:kind,
          tag:hq ? "HQ" : tag || parseInt(label) || "", picture:"US%20Divisions/" + file};
      });
      return group(name,role,level,children);
    }
    if (level === "company") return group(name,role,level,[named(name,role)],model);
    if (level === "regiment" || (/^\d+(st|nd|rd|th) Infantry$/.test(name) && structure(r,y) === "triangular")) {
      const cav = role === "cavalry";
      const children = series(3, cav && (y >= 1957 || /Constabulary/.test(name)) ? "Squadron" : "Battalion").map((label,i) =>
        group(label, role, "battalion", companies(role,label+" "+name,r,y,i)));
      if (role === "training") return group(name,role,level,children,model);
      const staff = [hq(cav ? "Headquarters Troop" : "Headquarters Company"), company("Service Company","support","S")];
      if (!cav && role === "infantry") {
        if (y < 1948) staff.push(company("Cannon Company","artillery","C"),company("Antitank Company","weapons","AT"));
        else staff.push(company("Tank Company","armor","T"),company("Heavy Mortar Company","mortar","M"));
      }
      return group(name,role,"regiment",[group("Regimental troops","headquarters","company",staff),...children],model);
    }
    if (level === "brigade" && role === "training" && !r.exercise && !r.specialized) {
      const count = /Advanced/.test(name) ? 3 : /Support/.test(name) ? 2 : 4;
      return group(name,role,level,series(count,"Training Battalion").map(label =>
        group(label,role,"battalion",companies(role,label,r,y))),model);
    }
    if (level === "brigade" || level === "division" || level === "army" || level === "corps") {
      return group(name, role, level, [hq(role === "artillery" ? "Headquarters Battery" : "Headquarters Company")],model);
    }
    const index = /^[123](st|nd|rd) Battalion/.test(name) ? parseInt(name) - 1 : 0;
    return group(name,role,level,companies(role,name,r,y,index),model);
  }
  function build(r,y) {
    const type = structure(r,y);
    const sections = [];
    const from = roster(r,y);
    const pictures = cw.companyCards[snapshot(r,y)?.[1]];
    const namedUnits = from.flatMap(([,names]) => names);
    const hasLine = namedUnits.some(n => /Battle Group|Infantry|Tank Battalion|Battalion, .*Armor|Cavalry Regiment/.test(n));
    const sample = (title, names, role) => sections.push([title,names.map(n=>node(n,r,y,role,true))]);
    const rootRole = base(r);
    if (division(r) && !r.cadre) {
      sample("Division headquarters",["Headquarters Company"],"headquarters");
      if (!r.reduced && !r.modular && (type === "road" || (y >= 1977 && r.type !== "training")) &&
          !namedUnits.some(n=>/Brigade/.test(n)) && !from.some(([title])=>/Brigade/.test(title))) {
        sample("Brigade headquarters",series(3,"Brigade"),"headquarters");
      }
      if (type === "combat" && !namedUnits.some(n=>/Combat Command/.test(n))) {
        sample("Combat commands",["Combat Command A","Combat Command B","Reserve Command"],"armor");
      }
    }
    for (const [title, names] of from) {
      const units = names.map(n=>node(n,r,y, /Mechanized Infantry/.test(title) ? "mechanized" : rootRole,false,pictures?.[title]?.[n]));
      sections.push([title,units]);
    }
    if (pictures || r.cadre || r.reduced || r.exercise || r.specialized) return sections;
    if (r.modular && r.type !== "training") {
      if (!namedUnits.some(n=>/Brigade Combat Team/.test(n))) {
        const name = r.teamType ? r.teamType+" Brigade Combat Team" : /Brigade Combat Team/.test(r.name) ? r.name :
          ["mechanized","armor"].includes(rootRole) ? "Armored Brigade Combat Team" : "Infantry Brigade Combat Team";
        sections.push(["Brigade organization",[cw.brigadeTeam(name,r,y,true)]]);
      }
      return sections;
    }
    if (division(r) && r.component === "ra" && y >= 2000 && ["mechanized","armor"].includes(rootRole)) {
      sample("Brigade reconnaissance",["Brigade Reconnaissance Troop"],"cavalry");
    }
    if (r.model) {
      sample("Brigade organization",r.model,rootRole);
    } else if (r.type === "airCavalryBrigade" && namedUnits.length) {
      return sections;
    } else if (r.type === "training") {
      if (r.component === "usar" && y >= 1959 && y <= 1967) {
        sample("Replacement training", [...series(3,"Basic Training Regiment"),"Advanced Individual Training Regiment","Common Specialist Training Regiment"],"training");
      } else if (!namedUnits.some(n => /Battalion|Brigade/.test(n))) {
        sample("Training organization",["Basic Training Battalion"],"training");
      }
    } else if (division(r)) {
      if (type === "motorized") {
        sample("Motorized battalions",["Combined Arms Battalion (Heavy)","Combined Arms Battalion (Light)","Light Attack Battalion"],"infantry");
      } else if (r.id === "2ID" && y >= 1977) {
        const mix = ["Mechanized Infantry Battalion","Tank Battalion"].filter(n=>
          !namedUnits.some(label => branch(label,rootRole)===branch(n)));
        if (mix.length) sample("Maneuver examples",mix,rootRole);
      } else if (!hasLine) {
        if (type === "triangular") sample("Regimental organization",["Infantry Regiment A","Infantry Regiment B","Infantry Regiment C"],"infantry");
        else if (type === "pentomic") sample("Battle group organization",["A","B","C","D","E"].map(letter=>"Battle Group "+letter),"infantry");
        else sample("Maneuver examples",[rootRole === "mechanized" || rootRole === "armor" ? "Mechanized Infantry Battalion":"Infantry Battalion"],rootRole);
      }
      if (["armor","mechanized"].includes(rootRole) && !namedUnits.some(n=>/Tank Battalion|Battalion, .*Armor/.test(n))) {
        sample("Armor example",["Tank Battalion"],"armor");
      }
      const support = ["Field Artillery Battalion","Engineer Battalion","Signal Company","Medical Battalion"]
        .filter(n => !namedUnits.some(label => label.includes(n.split(" ").at(-2))));
      if (support.length) sample("Supporting arms and services",support,"support");
    } else if (/Regiment|Regimental/.test(r.name) && !namedUnits.length) {
      sample("Regimental organization",[r.name],rootRole);
    } else if (r.name === "157th Infantry Brigade (Mechanized)" && !hasLine) {
      sample("Brigade organization",["Headquarters Company","Mechanized Infantry Battalion A","Mechanized Infantry Battalion B","Tank Battalion"],rootRole);
    } else if (r.name === "29th Infantry Brigade" && y >= 1963 && y <= 1964) {
      sample("Brigade organization",["Headquarters Company",...series(3,"Infantry Battalion")],rootRole);
    } else if (/Brigade|Combat Command/.test(r.name) && !hasLine && !["headquarters","artillery","support"].includes(rootRole)) {
      sample("Brigade organization",["Headquarters Company",rootRole === "armor" ? "Tank Battalion" :
        rootRole === "aviation" ? "Aviation Battalion" : rootRole === "engineer" ? "Engineer Battalion" : "Infantry Battalion"],rootRole);
    } else if (!namedUnits.length) {
      const example = {artillery:"Field Artillery Battalion", signal:"Signal Battalion", medical:"Medical Company"};
      sample("Organization example",[/Battalion|Squadron|Battle Group/.test(r.name) ? r.name : example[rootRole] || "Headquarters Company"],rootRole);
    }
    return sections;
  }
  Object.assign(cw, {ordinal, division, snapshot, archives, structure, branch, echelon, base, roster, build});
})(window.coldWar);
