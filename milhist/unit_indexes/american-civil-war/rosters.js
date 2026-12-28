// Load only the chosen side. Both keep the same state > unit > company links.
window.civilWarSides = {};
window.loadCivilRoster = async csa => {
  const era = csa ? "confederate" : "american-civil-war";
  if (csa) await window.confederate.init();
  const {stateRoster:roster,tables,eras} = window.usOrders;
  const field = tables.filter(t=>t.era===era && t.battle);
  const returns = csa ? window.confederateArms : window.unionArms;
  if (!csa) window.addUnionFieldArms(field);
  returns.register(roster,field);
  const flags = {...window.usOriginFlags};
  const union = new Map();
  if (csa) {
    for (const [code,f] of Object.entries(window.csaFlags)) if (f.src) flags[code] = f.src;
    roster.note += " Period flags and emblems identify origins where available. Arkansas, Kentucky, Missouri and Tennessee use their present-day flags.";
  } else {
    roster.note += " Present-day flags identify geographic origins. Named batteries and companies can also appear within their parent regiments. Count each unit once.";
    // Keep the original row numbers while sharing the searchable command tree.
    for (const t of field) {
      t.year = t.years[0];
      t.groups = t.groups.map(({name,units})=>[[name],units.map(([title,detail,id,...rest])=>
        [title,detail,id.slice(-2)+":"+id.slice(0,-3),...rest])]);
      t.icon = t.groups[0][1][0][2];
    }
    await Promise.all([34,35].map(async stars=>union.set(stars,await window.stateMarkers(stars,window.usOriginFlags))));
  }
  if (window.troop1775) await window.troop1775.ready;
  const group = eras[era];
  group.guide = "Select a year for infantry, cavalry and artillery by origin. Battle orders show the commands in each dated record. Open a regiment for its companies or a battery for its guns.";
  function groups(year) {
    const forces = window.campaignGroups(year);
    if (!forces.has("US")) return forces;
    const army = forces.get("US");
    forces.delete("US");
    return new Map([["US",army],...forces]);
  }
  for (let year=group.start;year<=group.end;year++)
    group.stateUnits[year] = [...groups(year).values()].reduce((n,f)=>n+f.units.length,0);

  const stateMarker = (code,key,stars)=>csa ? window.confederate.stateMarker(code,key) : union.get(stars)(code,key);
  const marker = (id,stars)=>{
    const [code,key] = id.includes(":") ? id.split(":") : [csa ? "" : "US",id];
    return stateMarker(code,key,stars);
  };
  window.civilWarSides[era] = {
    groups,marker,stateMarker,originFlags:flags,
    flagTitle:code=>csa && window.csaFlags[code]?.src ? window.csaFlags[code].name+" · Period flag or emblem" : "",
    subtitle:([,,name,service,,key],kind)=>{
      if (key.startsWith("mixed-")) kind = "Legion";
      if (key.startsWith("art-co")) kind = /heavy|siege/i.test(name) ? "Heavy artillery" : "Battery";
      return !service || service===kind ? kind : kind+" · "+service;
    },
    returns:{...returns,origin:code=>code,parent:returns.parent || (()=>null)},
    companyKind:(name,key)=>key.startsWith("art-") && !/heavy|siege/i.test(name) ? "Battery" : "Company",
    canOpenUnit:(name,{key})=>/^(art|cav)-(co|bn|unit)(-|$)/.test(key)
  };
  return true;
};
