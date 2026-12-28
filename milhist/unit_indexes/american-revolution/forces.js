// The origin supplies the flags and unit URL. Service determines the roster.
(() => {
  "use strict";
  const roster = window.usOrders.stateRoster;
  const army = "Continental Army";
  const states = roster.states = {US:{name:army,units:[]}, ...roster.states};
  const builders = new Map();
  for (const data of [window.dragoonRegiments, window.dragoonLegions, window.dragoonStates,
                      window.continentalArtillery, window.stateArtillery]) {
    const offset = roster.sources.length;
    roster.sources.push(...data.sources);
    for (const [code, units] of Object.entries(data.states || {US:data.units})) {
      for (const original of units) {
        const row = original.slice();
        row[6] += offset;
        states[code].units.push(row);
        builders.set(row, (year,date,period) => data.states
          ? data.make(code,year,original,date,period) : data.make(year,original,date,period));
      }
    }
  }

  // Local horse and artillery sometimes appear only in the 1775 foot regiment
  // rolls. Use the same appointments on both the parent and the attached card.
  function registerAttachments() {
    for (const code of ["CT","NC","SC"]) {
      const units = states[code].units;
      for (const [parent, unit] of Object.entries(window.rosters1775[code] || {})) {
        const owner = units.find(([from,to,name]) => from <= 1775 && to >= 1775 && name === parent);
        if (!owner) continue;
        for (const company of unit.companies || []) {
          const artillery = company?.arm === "art";
          if (!artillery && company?.arm !== "cav") continue;
          const kind = artillery ? "battery" : "troop";
          const title = code === "SC" && company.title !== "Artillery Company"
            ? company.title : parent + " · " + company.title;
          const detail = [parent, company.captain && "Capt. " + company.captain].filter(Boolean).join(" · ");
          const row = [1775,1775,title,owner[3],detail,company.arm + "-co",owner[6]];
          units.push(row);
          builders.set(row, () => ({
            parent, parentNumber:owner[5].split("-")[2] || code,
            summary:"Attached to the " + parent + ".", count:1, countLabel:"1 attached " + kind,
            staff:[...(company.captain ? [["Captain",company.captain]] : []), ...(company.officers || [])],
            roles:company.roles || {Captain:1}, partialRoles:true, companies:[company],
            companyTitle:"Recorded " + kind + " officers", companyNote:"The surviving appointments do not give a full " + kind + " strength.",
            note:"This " + kind + " also appears in the parent regiment’s company list. Count it once.",
            notes:company.note || "", sources:unit.sources
          }));
        }
      }
    }
  }

  // Independent companies kept a local identity after their transfer. The
  // Continental key remains stable for links from the field returns.
  function origin(code,row) {
    if (code !== "US" || row[5] !== "art-co") return code;
    const title = row[2];
    if (/^(Lamb|Wool|Bauman)’.+Artillery/.test(title)) return "NY";
    if (/^(Romans|Jones|Freeman)’.+Artillery/.test(title)) return "PA";
    return Object.keys(states).find(id => id !== "US" && title.includes(states[id].name)) || code;
  }

  function groups(year) {
    const forces = new Map();
    const order = Object.keys(states);
    for (const [code, state] of Object.entries(states)) {
      for (const row of state.units) {
        if (row[0] > year || row[1] < year) continue;
        const id = row[3] === army ? "US" : code;
        if (!forces.has(id)) forces.set(id, {id,name:states[id].name,units:[]});
        forces.get(id).units.push({code,row,origin:origin(code,row)});
      }
    }
    // Keep each state's Continental units together in the Army roster.
    // Preserve the original order of the line regiments within each state.
    const rank = ({row}) => /^(cav|art|mixed)-/.test(row[5]) ? 0 : 1;
    for (const force of forces.values()) {
      force.units.sort((a,b) => order.indexOf(a.origin) - order.indexOf(b.origin) || rank(a) - rank(b));
    }
    return forces;
  }

  window.revolutionForces = {groups, registerAttachments, builder:row => builders.get(row)};
})();
