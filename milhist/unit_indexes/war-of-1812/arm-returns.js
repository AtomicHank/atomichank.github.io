// The field lists retain their original names, strengths and marker keys.
// Link only identified formations and their detachments to annual units.
(() => {
  "use strict";
  const rolls = ["Louisiana National Guard Museums · Louisiana militia muster rolls, pp. 7–8",
    "https://geauxguardmuseums.com/wp-content/uploads/2022/12/2013.005.070_war_of_1812_muster_rolls_finding_aid.pdf#page=7"];

  // The return places both troops with Carroll. The Louisiana muster rolls
  // identify their home organization as Orleans cavalry.
  function origin(code, key, name) {
    if (code === "US" && key === "cav-co" &&
        (name === "Ogden’s cavalry company" || name === "Chaveau’s horse volunteers")) return "LA";
    return code;
  }

  // [first year, last year, annual title, marker, annual detail, field captions]
  const local = {
    OH: [
      [1812,1812,"Cincinnati Light Dragoons","cav-co",
        "Capt. Sloan led 48 men at Fort Findlay on 27 June 1812."]
    ],
    NY: [
      [1814,1814,"Boughton’s New York Cavalry Company","cav-co",
        "Capt. C. V. Boughton’s mounted volunteers served with Porter at Chippawa and Lundy’s Lane. The Fort Erie return lists 100 fighting on foot.",
        ["New York Mounted Volunteers"]]
    ],
    DC: [
      [1814,1814,"Washington Irish Artillery","art-co",
        "Capt. Burch’s company had 75 men at Bladensburg on 24 August 1814."]
    ],
    LA: [
      [1814,1815,"Teche Volunteer Hussars","cav-co",
        "Capt. Joseph Dubuclet’s troop appears in the December returns under Teche. The Attakapas detachment shared a strength entry with Ogden’s troop on 8 January.",
        ["Attakapas Dragoons"]],
      [1814,1815,"St. Geme’s Orleans Dragoons","cav-co",
        "The December return records 78 dismounted dragoons with Plauché. Men from this troop served at Battery 1 on 8 January.",
        ["Dismounted dragoons"]],
      [1814,1815,"Ogden’s Orleans Dragoons","cav-co",
        "The 8 January return combines Ogden’s company and the Attakapas detachment in one total of 50 men.",
        ["Ogden’s cavalry company"]],
      [1814,1815,"Chaveau’s Horse Volunteers","cav-co",
        "Capt. Jean Chaveau’s Orleans cavalry company furnished 30 men on 8 January 1815.",
        ["Chaveau’s horse volunteers"]]
    ]
  };
  function localUnit(code, year, key, name) {
    return local[code]?.find(([from,to,title,id,,aliases]) =>
      from <= year && year <= to && id.split("-")[0] === key.split("-")[0] &&
      (title === name || aliases?.includes(name)));
  }
  // A named battery can appear both as a company in a strength return and
  // as a battery in battle. Keep a single annual card and retain its parent.
  const parents = new Map();
  function companyName(key, name) {
    if (key === "cav-co" && name === "2nd U.S. Light Dragoons") return "Harris’ Troop, 2nd U.S. Light Dragoons";
    if (key !== "art-co" || name === "Douglass’ Bombardiers") return null;
    if (name === "Capt. Archer’s Artillery") return "Archer’s Artillery Company";
    return name.replace(/^(Towson’s|Biddle’s|Ritchie’s|Williams’) Company$/, "$1 Battery");
  }
  function register(roster, records) {
    for (const record of records) {
      for (const [,rows] of record.groups) {
        for (const [name,fieldDetail,id] of rows) {
          const [fieldCode,key] = id.split(":");
          const code = origin(fieldCode,key,name);
          if (code === "US") {
            const title = companyName(key,name);
            if (!title) continue;
            const y = record.year;
            const units = roster.states.US.units;
            if (units.some(([from,to,n]) => from <= y && y <= to && n === title)) continue;
            const parent = regularKey(y,key,name,record);
            const ref = roster.sources.indexOf(record.sources[0]);
            const note = [record.date,record.battle,fieldDetail].filter(Boolean).join(" · ");
            const row = [y,y,title,key === "art-co" ? "Artillery" : "Light dragoons",note,key,ref];
            units.push(row);
            if (parent) parents.set(row,units.find(([a,b,,,,id])=>a<=y && y<=b && id===parent));
            continue;
          }
          const spec = localUnit(code,record.year,key,name);
          if (!spec) continue;
          const [from,to,title,marker,detail,aliases] = spec;
          const {units} = roster.states[code];
          if (units.some(([a,b,n]) => a <= to && b >= from && (n === title || aliases?.includes(n)))) continue;
          // For the four Louisiana troops the state roll establishes the full
          // service interval. The dated Nafziger links supply their field totals.
          const source = code === "LA" ? rolls : record.sources[0];
          let ref = roster.sources.indexOf(source);
          if (ref < 0) ref = roster.sources.push(source) - 1;
          units.push([from,to,title,marker === "art-co" ? "Artillery" : "Cavalry",detail,marker,ref]);
        }
      }
    }
  }

  // The two numbered dragoon regiments and the merged regiment all have
  // annual entries in 1814. Keep explicit field numbers when they survive.
  function regularKey(y, key, name, table) {
    if (key.startsWith("cav-")) {
      if (name === "2nd U.S. Light Dragoons" || (y === 1814 && name === "Harris’ Dragoons")) return "cav-reg-2";
      if (y >= 1814 && /^(light dragoons|dragoons|dragoon squadron)$/i.test(name)) return "cav-reg";
      return null;
    }
    if (/^(?:Regiment of )?Light Artillery$/i.test(name) || name === "Leonard’s light artillery company")
      return "art-reg";
    // The 1813 Army Register lists Maj. Thomas Pitts and Brevet Lt. Col.
    // Abraham Eustis in the light regiment. Two artillery captains named
    // Leonard served in different regiments, so his surname alone is unsafe.
    if (y === 1813 && table?.battle === "Grenadier Island" &&
        (name === "Maj. Pitt’s Artillery" || name === "Lt. Col. Eustis’s Artillery")) return "art-reg";
    if (key === "art-det-2" && name === "2nd U.S. Artillery detachment") return "art-reg-2";
    // The National Archives lists Samuel Archer's company in the 2nd
    // Artillery. Its parent entered the Corps of Artillery in March 1814.
    if (y === 1813 && (name === "Archer’s Artillery Company" || name === "Capt. Archer’s Artillery"))
      return "art-reg-2";
    if (y === 1814) {
      if (/^(Corps of Artillery|Artillery Corps|(?:Annapolis |Fort Washington )?Artillerists)$/i.test(name))
        return "art-corps";
      // Hindman's Niagara battalion, U.S. Army CMH Publication 70-27, p. 67
      // of the PDF. The return alternates between company and battery.
      if (key === "art-co" && /^(?:Towson’s|Biddle’s|Ritchie’s|Williams’|Fontaine’s|Archer’s) (Company|Battery)$/.test(name))
        return "art-corps";
    }
    return null;
  }

  function match(roster, y, code, key, name, table) {
    if (!/^(art|cav)-/.test(key)) return null;
    code = origin(code,key,name);
    const active = (roster.states[code]?.units || []).filter(([from,to]) => from <= y && y <= to);
    const exact = active.filter(([, ,title,,,marker]) => key === marker && name === title);
    if (exact.length === 1) return exact[0];
    let rows;
    const spec = localUnit(code,y,key,name);
    if (spec) {
      rows = active.filter(([, ,title,,,marker]) =>
        marker === spec[3] && (title === spec[2] || spec[5]?.includes(title)));
    } else if (code === "MS" && key.startsWith("cav-") &&
        /^(Mounted dragoons|Mississippi dragoons|Hinds’s dragoons|Mississippi cavalry)$/.test(name)) {
      rows = active.filter(row => row[2] === "Hinds’s Mississippi Territorial Dragoons");
    } else if (code === "US") {
      const company = companyName(key,name);
      if (company) {
        const row = active.find(r=>r[2]===company && r[5]===key);
        if (row) return row;
      }
      const target = regularKey(y,key,name,table);
      if (target) rows = active.filter(row => row[5] === target);
    }
    // An unnumbered regiment, a gun count or a mixed field battery cannot be
    // identified by sharing a marker alone.
    return rows?.length === 1 ? rows[0] : null;
  }

  window.armReturns1812 = {register, match, origin, parent:row=>parents.get(row)};
})();
