// United States, 1898. Annual establishments and named detachments use the
// same marker keys, but a battle return can restrict the subunits displayed.
window.war1898 = (() => {
  "use strict";
  const era = "spanish-american-war";
  const letters = "ABCDEFGHIKLM";
  let make;
  function stateMarker(code,key,stars,name) {
    // The U.S. Volunteers and the regulars can have identical regimental
    // numbers. Preserve the shared roster code on links to both services.
    if (code==="US" && /U\.S\. Volunteer /.test(name)) return {...make("USV",key),code};
    return make(code,key);
  }
  function marker(id,stars,name) {
    const [code,key] = id.includes(":") ? id.split(":") : ["US",id];
    return key.startsWith("ship-") ? "us-orders/markers/45-"+key+".png" : stateMarker(code,key,stars,name);
  }
  function groups(year) {
    const forces = window.campaignGroups(year);
    const army = forces.get("US");
    forces.delete("US");
    return new Map([["US",army],...forces]);
  }
  async function init() {
    const {eras,tables,stateRoster} = window.usOrders;
    window.states1898.register(stateRoster);
    window.army1898.register(stateRoster);
    window.field1898.register(tables);
    tables.find(t=>t.era===era && !t.battle).scope = "Regular Army, U.S. Volunteers and state forces";
    for (const t of tables.filter(t=>t.era===era && t.battle)) {
      // Convert the original flat roster into the shared command tree.
      const tag = id=>{
        const state = /-([A-Z]{2})$/.exec(id);
        return state ? state[1]+":"+id.slice(0,-3) : "US:"+id;
      };
      t.year = 1898;
      t.groups = t.groups.map(({name,units})=>[[name],units.map(([title,detail,id,...rest])=>
        [title,detail,tag(id),...rest])]);
      t.icon = t.icon ? tag(t.icon) : t.groups[0][1][0][2];
    }
    eras[era].guide = "Open the 1898 Home Station MTOE for regulars, federal volunteers and state forces. Battle records show U.S. units in Cuba and the Philippines. Select a regiment, troop or battery to explore its organization.";
    make = await window.stateMarkers(45,window.usOriginFlags);
    if (window.troop1775) await window.troop1775.ready;
    return true;
  }
  function subtitle([,,name,service,detail],kind) {
    return [detail.includes("Rough Riders") ? "Rough Riders" : kind,service].filter(Boolean).join(" · ");
  }
  const companyKind = (name,key)=>key.startsWith("art-") ? "Battery" : key.startsWith("cav-") ? "Troop" : "Company";
  const canOpenUnit = (name,{key})=>/^(inf|cav|art|eng)-(co|bn|det)(-|$)/.test(key);

  function match(roster,year,code,key,name) {
    const rows = roster.states[code]?.units || [];
    // The 1st regular and 1st volunteer regiments share an arm and number.
    // Watson's gun crews were cavalrymen, unrelated to the Astor Battery.
    if (code==="US") {
      if (/^Troop [ACDF], 2nd U\.S\. Cavalry$/.test(name)) name = "2nd U.S. Cavalry";
      if (name==="Hotchkiss Mountain Gun Battery") name = "10th U.S. Cavalry";
      if (name==="Company A, U.S. Battalion of Engineers") name = "U.S. Battalion of Engineers";
      return rows.find(row=>row[2]===name) || null;
    }
    if (code==="UT" && key==="art-det") key = "art-bn";
    const candidates = rows.filter(row=>row[5]===key);
    return candidates.length===1 ? candidates[0] : candidates.find(row=>row[2]===name) || null;
  }

  function model() {
    const m = window.models1898.model("inf");
    return {...m,...window.graphics1898.uniform("inf"),army:"U.S. Army",title:undefined,
      hq:["officer","rifle","drummer","fifer","rifle","wagoner"],
      sectionsByPlatoon:[[26,25],[25,25]],roles:Object.entries(m.roles),
      description:m.description+" The platoons and sections illustrate one distribution at full strength."};
  }
  function annual(table) {
    return [table.groups[0],{name:"12 infantry companies",diagram:model(),
      units:Array.from(letters,id=>["Company "+id,"","inf-co-"+id])},table.groups[1]];
  }
  function armPicture(m,unit,label,id) {
    const [arm,size,own,parent] = unit.key.split("-");
    const single = size==="co" || size==="det";
    const letter = single ? own || "" : id;
    const number = single ? parent || unit.code : own || unit.code;
    const spec = {...m,...window.graphics1898.uniform(arm),arm,title:label};
    if (arm==="art") {
      spec.gunSilhouette = window.graphics1898.silhouette(m.gunType);
      spec.description = [m.description,m.gunNote].filter(Boolean).join(" ");
      if (!m.guns) spec.equipment.wagoner = spec.equipment.rifle;
    }
    if (arm==="cav") spec.description = window.troop1775.description(spec);
    if (arm==="eng") {
      const volunteer = !!m.roles.Captain;
      const section = (m.total-6)/4;
      spec.hq = [volunteer ? "officer" : "rifle","drummer","fifer","rifle"];
      spec.leaderRole = volunteer ? "officer" : "rifle";
      spec.sections = [section,section];
    }
    return window.civilWarCompanies.picture(spec,{...unit,number},letter);
  }

  function establishment(unit,year,field,row) {
    const {code,key,arm,name,detail,context,companies} = unit;
    const kind = companyKind(name,key);
    const single = /-(co|det)(-|$)/.test(key);
    let groups, note;
    const sources = [];
    if (single) {
      groups = [{arm,count:1,letters:[key.split("-")[2] || ""],label:kind}];
      note = "The diagram illustrates the wartime establishment. Actual strength varied.";
      if (arm==="eng" && field) note = "Greene assigned half of Company A to the trenches. The diagram shows the entire authorized company for comparison.";
    } else if (companies) {
      groups = [{arm,count:companies.length,letters:companies,label:context,heavy:arm==="art"}];
      note = "The field record identifies the "+(arm==="cav" ? "troops" : "batteries")+" shown here. Each diagram illustrates authorized strength. Any reported total applies to the whole command.";
    } else if (code==="US") {
      groups = window.army1898.groups(row);
      note = "The diagram shows the full wartime establishment. Letter order illustrates the grouping of subunits. Field assignments varied.";
      if (field && field.battle==="Battle of Manila" && key==="inf-reg-18") {
        groups = groups.slice(0,2);
        note = "Greene’s orders identify two battalions. The battalion numbers, letters and company strengths illustrate their organization.";
      }
    } else {
      const plan = window.states1898.plan(code,key,name);
      groups = plan.groups;
      note = plan.note;
      sources.push(...plan.sources);
    }
    if (field && !single && !companies && arm==="inf" && key!=="inf-reg-18")
      note = "The order lists the regiment without a company roll. The cards use its annual organization for comparison. "+note;

    const formation = arm==="inf" ? model() : null;
    if (formation) sources.push(...formation.sources);
    const models = new Map();
    const notes = new Set([note]);
    groups = groups.map(group=>{
      const g = {...group,kind,battery:arm==="art"};
      if (formation) {
        if (single) g.labels = [name.split(",")[0]];
        return g;
      }
      const type = g.heavy ? "heavy" : g.light ? "light" : arm;
      if (!models.has(type)) {
        const m = window.models1898.model(arm,name,detail,context,g,field);
        models.set(type,m);
        sources.push(...m.sources);
        if (m.returnOnly) {
          notes.clear();
          notes.add(m.description);
        }
        if (m.gunNote) notes.add(m.gunNote);
        if (m.guns>1) notes.add("The arrangement of the guns into platoons is illustrative.");
      }
      g.armModel = models.get(type);
      if (single) g.labels = [g.armModel.returnOnly ? g.armModel.title : kind+" organization"];
      return g;
    });
    const count = groups.reduce((n,g)=>n+g.count,0);
    const primary = single ? groups[0].armModel : null;
    const plural = {Battery:"batteries",Troop:"troops",Company:"companies"};
    const summary = single ? primary?.returnOnly ? primary.guns+" guns" : primary?.title || "Infantry company" :
      count+" "+(count===1 ? kind.toLowerCase() : plural[kind]);
    return {groups,note:[...notes].join(" "),sources,staff:[],formation,single,summary,
      armModel:primary,troops:arm==="cav"};
  }
  return {init,marker,stateMarker,groups,subtitle,originFlags:window.usOriginFlags,
    model,companyModel:model,annual,establishment,armPicture,canOpenUnit,companyKind,
    returns:{allArms:true,origin:code=>code,match,parent:window.army1898.parent},
    positionNote:" The company sequence omits J.",fieldSource:t=>t.sources[0]};
})();
