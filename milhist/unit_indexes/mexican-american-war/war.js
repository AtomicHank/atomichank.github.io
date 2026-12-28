// U.S. forces in the Mexican-American War. A dated field order may give a
// smaller command than its parent regiment or identify particular companies.
window.war1846 = (() => {
  "use strict";
  const era = "mexican-american-war";
  const {register,refs} = window.musters1846;
  const months = "January February March April May June July August September October November December".split(" ");
  const day = date => 32 * months.findIndex(m=>date.includes(m)) + (parseInt(date,10)||0);
  const alphabet = "ABCDEFGHIKLMNOPQRSTUVWXYZ";
  const flags = new Map();
  const stateMarker = (code,key,stars)=>flags.get(stars)(code,key);
  const marker = (id,stars)=>{
    const [code,key] = id.includes(":") ? id.split(":") : ["US",id];
    return stateMarker(code,key,stars);
  };
  let armySources;
  let roster;
  const isBattalion = key => /-bn(?:-|$)/.test(key);
  function companyKind(name,key) {
    return key.startsWith("art-") ? "Battery" : key.startsWith("cav-") ? "Troop" : "Company";
  }
  function canOpenUnit(name,{key,code},y) {
    if (/^(cav|art)-(co|bn|det)(-|$)/.test(key)) return !/^Ordnance( Department)?$/.test(name);
    return isBattalion(key) && roster.states[code]?.units.some(([a,b,n,,,k])=>a<=y && b>=y && n===name && k===key);
  }
  function subtitle([,,name,service,,key],kind) {
    if (service!=="Volunteers") return service;
    if (key.startsWith("mixed-")) kind = "Mixed battalion";
    if (key.startsWith("cav-")) kind = "Cavalry";
    return [kind,service].filter(Boolean).join(" · ");
  }
  function unitNote(row) {
    return row[4] + (row[9] ? " "+row[9].toLocaleString("en-US")+" men at muster." : "");
  }
  const returns = window.armReturns1846;
  function addArms(annual,tables,selected) {
    // Keep the original War Department totals separate from named subunits.
    const extra = window.stateArms1846;
    const offset = roster.sources.length;
    roster.sources.push(...extra.sources);
    for (const [code,units] of Object.entries(extra.states)) {
      for (const [a,b,name,service,detail,key,ref] of units)
        roster.states[code].units.push([a,b,name,service,detail,key,offset+ref,1]);
    }
    returns.register(roster,tables.filter(t=>t.era===era && t.battle));
    for (const year of annual.years) {
      selected.stateUnits[year] = [...window.campaignGroups(year).values()].reduce((n,f)=>n+f.units.length,0);
    }
    roster.note += " Present-day state flags identify geographic origins. A named company listed alongside its parent regiment is part of that regiment. Count it only once.";
  }
  async function init() {
    const {eras,tables,stateRoster} = window.usOrders;
    roster = stateRoster;
    const records = [...window.taylor1846,...window.scott1847,...window.west1846,...register(roster)];
    const original = tables.filter(t=>t.era===era);
    const annual = original.find(t=>!t.battle);
    armySources = annual.sources;
    const selected = eras[era];
    selected.guide = "Home Station MTOEs list U.S. regulars and volunteers by year. Select a battle or return to see the units present. Open a regiment, troop or battery for its organization.";
    await Promise.all([27,28,29].map(async n=>flags.set(n,await window.stateMarkers(n,window.usOriginFlags))));
    for (const t of original) tables.splice(tables.indexOf(t),1);
    for (const year of annual.years) {
      const note = year===1846 ?
        "The Army entered the war with eight regular infantry regiments. On May 13 Congress authorized up to 100 privates per company. The first actions on the Rio Grande used the smaller prewar establishment." :
        year===1847 ? "In February Congress authorized the 9th through 16th Infantry, the Voltigeurs and the 3rd Dragoons. The existing infantry regiments also gained a second major." :
        "The wartime roster includes commands that left service during 1848. The 9th through 16th Infantry, Voltigeurs and 3rd Dragoons disbanded after the war.";
      tables.push({...annual,years:[year],title:"Regular Army infantry regiment",note,
        sources:[...armySources,refs.regular,refs.volunteer,refs.officers,refs.tableA,refs.tableC,
          ...(year===1846 ? [] : [refs.expansion,refs.march]),refs.flags]});
    }
    for (const r of records.sort((a,b)=>a.year-b.year || day(a.date)-day(b.date))) {
      const earlier = original.find(t=>t.battle===r.battle);
      const sources = [...r.sources];
      for (const s of earlier?.sources || []) if (!sources.some(x=>x[1]===s[1])) sources.push(s);
      if (r.file) sources.unshift(window.usField.source(["George F. Nafziger · "+r.file.slice(0,-4),r.file]));
      const rows = r.groups.flatMap(([,units])=>units);
      const icon = (rows.find(row=>row[2].includes("-reg")) || rows[0])[2];
      // The national flag changed on July 4, not on the admission date.
      const stars = r.year-1819 + (day(r.date)>=day("4 July") ? 1 : 0);
      tables.push({...r,era,years:[r.year],stars,icon,sources});
    }
    addArms(annual,tables,selected);
    if (window.troop1775) await window.troop1775.ready;
    return true;
  }

  // Flat-topped forage cap for regulars, brimmed hat for volunteers.
  const cap = new Path2D("M26 32 L22 18 Q20 13 32 12 L51 12 Q59 13 58 18 L55 28 L69 33 L65 35 L49 31 L33 33 L29 37Z");
  const hat = new Path2D("M10 28 Q15 32 26 27 L29 14 Q32 10 39 13 L48 12 Q52 11 54 16 L57 27 L72 29 Q74 32 67 34 L32 35 Q10 36 10 28Z");
  function model(year,code="US",arm="inf",privates=code==="US" ? 100 : 64,strength) {
    const hq = ["officer","drummer","fifer"];
    const total = strength || privates+13;
    const ranks = total-hq.length-2;
    const sizes = Array.from({length:4},(_,i)=>Math.floor(ranks/4)+(i<ranks%4 ? 1 : 0));
    const sections = sizes.slice(0,2);
    const description = (strength ? "The return reports "+total+" men." :
      "The "+(code!=="US" ? "volunteer" : privates===42 ? "prewar" : "wartime maximum")+" model shows "+total+" people.")+
      " The captain and two musicians appear at headquarters. Each platoon has a lieutenant and two sections. Section assignments are illustrative.";
    return {year,hq,total,sections,sectionsByPlatoon:[sections,sizes.slice(2)],description,army:"U.S. Army",
      headgear:code==="US" ? cap : hat,rifle:arm==="light",
      roles:[["Commissioned officers","Captain, first lieutenant and second lieutenant"],
        ["Noncommissioned officers","4 sergeants and 4 corporals"],["Musicians","2"],["Privates",String(privates)]]};
  }
  const prewar = t=>t?.year===1846 && day(t.date)<day("13 May");
  function companyModel(y,code,arm,detail,table) {
    const strength = /\b(\d{2,3}) men\b/.exec(detail);
    const volunteer = code!=="US" || table.muster || !table.battle;
    return model(y,volunteer ? "VOL" : code,arm,volunteer ? 64 : prewar(table) ? 42 : 100,strength ? Number(strength[1]) : null);
  }
  function headquarters(y,local,battalion,temporary) {
    if (battalion) return [["Command","Lieutenant colonel or major"],["Staff","Adjutant, sergeant major, quartermaster sergeant and principal musician"]];
    const later = !local && y>=1847;
    const staff = [["Field officers","Colonel, lieutenant colonel and "+(later ? "two majors" : "major")],
      ["Staff",later ? "Adjutant and regimental quartermaster" : "Adjutant from a line company"],
      ["Enlisted staff","Sergeant major, quartermaster sergeant and two principal musicians"]];
    if (temporary) staff.push(["Medical officers","Surgeon and two assistant surgeons authorized"]);
    return staff;
  }
  function annual(table,y) {
    const diagram = model(y);
    return [
      {name:"Regimental organization",units:headquarters(y,false,false,false).map(row=>[...row,"hq"])},
      {name:"10 infantry companies",diagram,units:Array.from(alphabet.slice(0,10),letter=>["Company "+letter,"","inf-co-"+letter])},
      {name:"Each regular infantry company",units:diagram.roles.map(([name,value],i)=>[name,i===3 ? "Up to "+value : value,i ? "inf-unit" : "hq"])}
    ];
  }
  function armPicture(m,unit,label,id) {
    return window.arms1846.picture(m,unit,label,id,m.riderHat==="cap" ? cap : hat);
  }
  function establishment(unit,y,field,match) {
    const {arm,code,key,number,detail,companies,name} = unit;
    const origin = returns.origin(code,key,name);
    const volunteer = match?.[3]==="Volunteers" || origin!=="US";
    const battalion = isBattalion(key);
    const temporary = !volunteer && (arm==="light" || (arm==="inf" && Number(number)>8));
    const groups = [];
    const size = key.split("-")[1];
    const report = field && !field.muster;
    const mounted = arm==="cav";
    const gunners = arm==="art";
    const onFoot = gunners && report && /serving as infantry/i.test(detail);
    const stated = report && /\b(\d+) compan(?:y|ies)\b/i.exec(detail);
    const counted = companies?.length || (stated && Number(stated[1]));
    const counts = match?.[7];
    const detached = size==="det" || ((mounted || gunners) && report && /detachment|detached companies/i.test(detail));
    const measured = report && mounted && !counted && window.arms1846.strength(detail);
    const single = size==="co" || !!measured || (detached && !counted && !(match?.[5]===key && counts>1));
    const sources = volunteer ? [refs.volunteer,refs.officers] :
      gunners ? [refs.artillery,refs.march] : mounted ? [refs.regular,refs.mounted,refs.expansion] :
      [...armySources,...(y>=1847 ? [refs.expansion,refs.march] : [])];
    let example = false;
    function add(branch,count,letters) {
      const label = {art:"Artillery",cav:"Cavalry",inf:"Infantry",light:"Riflemen"}[branch];
      const kind = branch==="art" ? "Battery" : branch==="cav" ? "Troop" : "Company";
      const group = {arm:branch,label,kind,battery:branch==="art",count,
        letters:letters || Array.from({length:count},(_,i)=>String(i+1))};
      groups.push(group);
      if (branch==="art" || branch==="cav") {
        const model = window.arms1846.company({...unit,code:origin},y,field,match,branch,single);
        group.armModel = model;
        sources.push(...model.sources);
        if (single) {
          example = detached && !model.returnOnly;
          const fieldLabel = branch==="art" ? "Artillery diagram" : model.dismounted ? "Dismounted troops" : "Mounted troops";
          group.labels = [model.returnOnly ? fieldLabel : example ? "Example "+kind.toLowerCase() : kind+" organization"];
        }
      }
    }
    let note;
    if (onFoot) {
      add("inf",counted || 1,companies);
      example = !counted;
      note = "These artillerymen served as infantry. The infantry diagram illustrates their role on foot.";
    } else if (single) {
      add(arm,1);
      const m = groups[0].armModel;
      note = m.returnOnly ? m.description :
        detached ? "The return does not give a company breakdown. The diagram shows one illustrative "+groups[0].kind.toLowerCase()+"." :
        "The diagram illustrates the company establishment. Actual strength varied.";
    } else if (counted) {
      if (mounted && counted===3 && /Love.*artillery/i.test(detail)) {
        add("cav",2);
        add("art",1);
        groups[1].labels = ["Love’s battery"];
        note = "Two companies served mounted. Lt. Love’s company served the guns.";
      } else {
        add(arm,counted,companies);
        note = companies ? "The field record identifies the companies shown here." :
          "The field record gives a company count. Numbers mark places in the list because the return omits the company letters.";
      }
    } else if (volunteer && counts && (match[5]===key || size==="reg")) {
      if (Array.isArray(counts)) counts.forEach((n,i)=>{if(n) add(["inf","cav","art"][i],n);});
      else add(arm,counts);
      note = "The War Department muster table gives the company count. Numbers mark positions within each branch.";
      if (match[8]) note+=" The table counts "+match[8].toLocaleString("en-US")+" volunteers over the reporting period, including later additions.";
    } else if ((volunteer || battalion) && (mounted || gunners)) {
      add(arm,1);
      example = true;
      note = "The record gives no company breakdown. The diagram is an example of one company.";
    } else {
      const n = gunners && (y===1848 || (y===1847 && (!field || day(field.date)>=day("3 March")))) ? 12 : 10;
      add(arm,n,alphabet.slice(0,n).split(""));
      note = "The "+(n===12 ? "twelve" : "ten")+" lettered positions show the regular establishment.";
      if (arm==="light") note+=" Ordnance troops provided the rocket and mountain howitzer battery separately.";
    }
    if (report && !counted && !single && !example) note+=" The field record gives no exact count. The tree shows the parent organization, and only part of it may have served here.";
    for (const g of groups) {
      const m = g.armModel;
      if (m?.gunNote) note+=" "+m.gunNote;
      if (m?.dismounted && !m.returnOnly) note+=" The diagram shows the mounted troops fighting on foot.";
      if (m?.guns && m.returnOnly && m.guns>1) note+=" The platoon layout is illustrative.";
    }
    const infantry = groups.find(g=>["inf","light"].includes(g.arm));
    const formation = infantry ? model(y,volunteer ? "VOL" : "US",infantry.arm,volunteer ? 64 : prewar(field) ? 42 : 100) : null;
    if (formation && volunteer) note+=" The May 1846 company model uses 64 privates. Later authorizations allowed up to 100 and an additional second lieutenant.";
    if (temporary) note+=" The March 1847 act also permitted an extra second lieutenant. The diagram uses the original officer complement.";
    const staffYear = y===1847 && field && day(field.date)<day("11 February") ? 1846 : y;
    const primary = groups[0].armModel;
    const plural = {Battery:"batteries",Troop:"troops",Company:"companies"};
    let summary;
    if (example) summary = "Illustrative "+groups[0].kind.toLowerCase();
    else if (single && primary.returnOnly) summary = [
      primary.total && primary.total+" personnel",
      primary.guns && !primary.gunExample && primary.guns+(primary.guns===1 ? " piece" : " pieces")
    ].filter(Boolean).join(" · ");
    else if (single) summary = primary.title;
    else summary = groups.map(g=>g.count+" "+(g.count===1 ? g.kind.toLowerCase() : plural[g.kind])).join(" · ");
    return {groups,note,sources,formation,staff:headquarters(staffYear,volunteer,battalion,temporary),
      single,example,summary,armModel:single ? primary : null};
  }
  return {init,marker,stateMarker,canOpenUnit,companyKind,groups:window.campaignGroups,subtitle,unitNote,returns,
    originFlags:window.usOriginFlags,armPicture,annual,model,companyModel,establishment,
    positionNote:" The company sequence omits J.",fieldSource:t=>t.sources.at(-1)};
})();
