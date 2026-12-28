// Read the dated returns alongside the annual list. A company or battery may
// appear under a local name in one return and its captain's name in another.
(() => {
  "use strict";

  // Only identify named batteries, never "Virginia Battery", a gun position,
  // or a commander's surname without a state. Aliases are scoped to one state.
  // https://civilwarintheeast.com/things/confederate-artillery-battery-names/
  // Also see the double designations and named commanders in the field returns.
  const batteries = {
    AL: [
      "Eufaula|Eufaual", "Jeff Davis|Reese", "Hardaway|Hurt", "Ketchum",
      "Fowler", "Lumsden", "Gage", "Semple", "Selden", "Tarrant", "Garrity",
      "Robertson", "Dent", "Goldthwaite", "Barbour", "Bellamy", "Emery", "Phelan"
    ],
    AR: ["Calvert|Key", "Wiggins|J.H. Wiggin", "Trigg", "Blocher", "Hubbard"],
    FL: ["Marion|Perry", "McCants"],
    GA: [
      "Carlton|Troup", "Fraser|Pulaski", "Milledge", "Howell", "Van Den Corput|Corput|Cherokee",
      "Blackshear", "Irwin", "Patterson", "Ross", "Wingfield", "Havis", "Callaway",
      "Girardey", "Stephens", "Massenburg", "Scogin", "Rowan", "Anderson", "Ferrell"
    ],
    KY: ["Cobb|Lyon"],
    LA: ["Green|Guard", "Moody|Madison", "Landry|Donaldsonville", "Fenner", "Le Gardeur", "Watson", "Boone"],
    MD: ["1st|Dement", "2nd|Griffin|Brockenbrough", "3rd", "4th|Chesapeake|Chew"],
    MS: [
      "Bradford", "Darden|Jefferson|Harper", "Richards|Richard|Madison", "Roberts",
      "Swett|Warren", "Turner", "Stanford", "Vaiden", "Hudson|Pettus", "Smith",
      "English", "Cowan", "Hoskin"
    ],
    MO: ["Landis", "Lowe", "Guibor", "Wade", "Barret"],
    NC: ["Branch|Flanner", "Charlotte", "Lloyd", "Williams", "Cumming", "Miller"],
    SC: [
      "Beauregard|Ferguson", "Fickling|Flicking|Brooks|Rhett", "Garden|Palmetto",
      "Hart", "Zimmerman|Pee Dee", "German", "Culpeper"
    ],
    TN: ["Baxter", "McClung", "Lynch", "Carnes", "Rutledge", "Hoxton", "Mebane|Phillip", "Huwald", "Morton", "Scott", "Ramsey", "White", "Marshall"],
    TX: ["Douglas"],
    VA: [
      "B.H. Smith|3rd Richmond", "Bryan", "Cayce|Purcell", "Clutter", "Cooper|Stafford",
      "Courtney|Tanner", "Dance|Powhatan", "Donald|2nd Rockbridge|Lusk", "Fry|Orange",
      "Garber|Staunton|Stauton", "Grandy", "Griffin|Saleam", "Jackson", "Jeffress",
      "Moore|Huger", "Parker", "Pegram|Branch", "Shoemaker|Moorman|Lynchburg Beauregard",
      "Taylor|Eubank|Eubanks", "Thompson", "Turner", "Young",
      "1st Richmond|McCarthy", "2nd Richmond", "Alexandria", "Loudoun", "Culpeper",
      "Rockbridge|Pendelton", "Wise", "Allegheny|Carpenter", "Amherst|Kirkpatrick",
      "Ashland|Woolfolk", "Bedford|Jordan", "Danville|Price", "Charlottesville|Charlotteville|Carrington",
      "Hampden|Sullivan", "King William|W.P. Carters", "Morris|Montgomery", "Lee|Hardwicke",
      "Letcher|Brander", "Fluvanna|Massie", "2nd Fluvanna", "Fredericksburg", "Crenshaw",
      "Fauquier|Marshall", "Brooke|Utterback", "Staunton Horse|McClanahan", "Chew|Thomson",
      "Pelham|Breathed", "Lurty", "Botetourt", "Cutshaw", "Huckstep", "Pamunkey|Ellett",
      "Dixie", "Wimbish", "Lamkin", "Lewis|Penick", "Caroline", "Surry", "Macon", "Neblett"
    ]
  };
  const names = new Map();
  for (const [code, groups] of Object.entries(batteries)) {
    for (const group of groups) {
      const [id, ...aliases] = group.split("|");
      for (const name of [id, ...aliases]) names.set(code + ":" + name, id);
    }
  }

  function battery(code, state, title) {
    if (code === "VA") {
      const howitzer = /^(?:Richmond Howitzers, )?([123](?:st|nd|rd)) (?:Company(?: Richmond Artillery)?|Richmond\b)/.exec(title);
      if (howitzer) return names.get("VA:" + howitzer[1] + " Richmond");
      if (title.includes("Fluvanna") && title.includes("Ancell")) return "2nd Fluvanna";
      if (title.includes("Staunton") && title.includes("Horse")) return "Staunton Horse";
    }
    const label = title.replace(state.name, "").replace(/\([^)]*\)/g, "")
      .replace(/['’]s?\b|['’]/g, "").replace(/\s+/g, " ")
      .replace(/\b(?:(?:Light|Field|Horse|Flying) )?(?:Artillery|Battery|Company)\b.*/i, "")
      .trim().replace(/,$/, "");
    return names.get(code + ":" + label);
  }

  // Include only distinct companies identified by name in a dated return.
  // Other companies are anonymous or identified only by their parent regiment.
  const cavalry = {
    GA: ["Georgia Dragoons"], KY: ["Thompson’s Company, Kentucky Cavalry"],
    LA: ["Greenleaf’s Company, Louisiana Cavalry", "Nutt’s (Louisiana) Cavalry Company"],
    MS: ["Foules’ Company Mississippi Cavalry"],
    TN: ["Clark’s Tennessee Cavalry Company", "Sander’s Company, Tennessee Cavalry"],
    VA: ["Amherst Mounted Rangers", "Appomattox Rangers", "Campbell Rangers",
      "Clay Dragoons", "Wise Troop", "Randolph’s Company Virginia Cavalry"]
  };

  function describe(state, code, key, name, year) {
    if (key.startsWith("art-co")) {
      const id = battery(code, state, name);
      if (!id) return null;
      // Blackshear's battery had disbanded by the January 1863 return.
      // https://antietam.aotw.org/officers.php?from=results&officer_id=815
      if (code === "GA" && id === "Blackshear" && year !== 1862) return null;
      const canonical = state.units.find(r => r[5].startsWith("art-co") && battery(code, state, r[2]) === id);
      if (canonical) return [canonical[2], canonical[5]];
      return [name.replace(/\s+Capt\..*$/, "").replace(/\*+$/, ""), key];
    }
    if (cavalry[code]?.includes(name)) return [name, "cav-co"];
    if (code === "TN" && name === "Jackson’s Tennessee Cavalry Company") return ["Jackson’s Company, Tennessee Cavalry", "cav-co"];
    if (code === "AR" && name === "Wright’s Arkansas Cavalry Regiment") return ["Wright’s Regiment, Arkansas Cavalry", key];
    if (code === "MO" && name === "Hunter’s Missouri Cavalry Regiment") return ["Hunter’s Regiment, Missouri Cavalry", key];

    // Do not infer identity from the numeral alone. Battalion and regiment
    // numbers overlap, as do several differently raised mounted formations.
    if (/^cav-(?:reg|bn)-\d+$/.test(key)) {
      const title = name.replace(/ \(Dismounted\)$/, "").replace(/ \(Carter’s Regiment\)$/, "")
        .replace(" (Woodward’s)", "").replace(/ Cavalry$/, " Cavalry Regiment");
      if (state.units.some(r => r[0] <= year && year <= r[1] && r[2] === title && r[5] === key)) return [title, key];
      if (name === "17th Virginia Cavalry Battalion" || name === "9th Louisiana Battalion Partisan Rangers") return [name, key];
    }
    if (/^art-(?:reg|bn)-\d+$/.test(key)) {
      // The Secessionville return used the earlier number of Lamar's regiment.
      if (code === "SC" && year === 1862) return null;
      const title = name.replace(/ (?:LTC|Major) .+$/, "").replace(" Light Artillery Battalion", " Artillery Battalion")
        .replace(/ Artillery$/, " Artillery Regiment");
      if (state.units.some(r => r[2] === title && r[5] === key)) return [title, key];
    }
    return null;
  }

  function exact(state, year, key, name) {
    return state.units.find(r => r[0] <= year && year <= r[1] && r[2] === name && r[5] === key) || null;
  }

  function match(roster, year, code, key, name, table) {
    const state = roster.states[code];
    if (!state || !/^(?:cav|art)-/.test(key) || !name || (table && table.year !== year)) return null;
    const direct = exact(state, year, key, name);
    if (direct) return direct;
    const target = describe(state, code, key, name, year);
    return target && exact(state, year, target[1], target[0]);
  }

  function sourceIndex(roster, table, page) {
    // First Manassas uses the NPS order of battle (page zero). The hosted
    // catalog keeps Nafziger's PDF label even when no file URL is available.
    const ref = table.sources[page === 0 ? 1 : 0];
    if (!ref) return -1;
    const title = ref[0] + (page ? " · p. " + page : "");
    const url = page && ref[1] ? ref[1].split("#")[0] + "#page=" + page : ref[1];
    let index = roster.sources.findIndex(r => r[0] === title && r[1] === url);
    if (index < 0) index = roster.sources.push([title, url]) - 1;
    return index;
  }

  function register(roster, tables) {
    for (const table of tables) {
      const {year, groups} = table;
      if (!table.battle || !groups) continue;
      for (const [path, units] of groups) {
        for (const [name, detail, marker, page] of units) {
          const [code, key] = marker.split(":");
          const state = roster.states[code];
          if (!state || !/^(?:cav|art)-/.test(key) || exact(state, year, key, name)) continue;
          const target = describe(state, code, key, name, year);
          if (!target || exact(state, year, target[1], target[0])) continue;
          const source = sourceIndex(roster, table, page);
          if (source < 0) continue;
          const [title, id] = target;
          const context = [table.date, table.battle, path.at(-1), title !== name && name, detail].filter(Boolean).join(" · ");
          state.units.push([year, year, title, id.startsWith("art-") ? "Artillery" : "Cavalry", context, id, source]);
        }
      }
    }
  }

  window.confederateArms = {register, match};
})();
