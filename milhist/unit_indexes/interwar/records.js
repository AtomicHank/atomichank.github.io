// Use ordinary scripts and local marker files so the index works over file:// as well as HTTP.
(() => {
  "use strict";
  const data = window.interwarData;
  const { code, name, snapshot, patch, records, refs, stations, commands, troops, hq } = data;
  const assets = "../US%20Divisions/1945/" + code + "/";
  const table = [
    "https://www.goldenarrowresearch.com/wp-content/uploads/2020/05/U.S.-Army-Order-of-Battle-1919-1941.pdf#page=382",
    "Clay · Infantry regiment, 1 July 1928 · Table 23W",
  ];
  const battalionTable = [
    "https://www.generalstaff.org/NAF/Pt_I_1939-1940/940uqii.pdf#page=1",
    "Infantry battalion · Table 7-15, 1 October 1940",
  ];
  const antitankTable = [
    "https://the-military-learning-library.343.s1.nabble.com/file/n310/Army-Marine_Org_Appendix.pdf#page=42",
    "Infantry regiment · Antitank company, 1 October 1940",
  ];
  const cannonTable = [
    "https://history.army.mil/portals/143/Images/Publications/catalog/60-14.pdf#page=183",
    "Wilson · Changes to the infantry regiment, 1942",
  ];
  const entries = {}, markers = {}, order = [], nav = [];
  const byId = new Map(), parents = new Map();
  const distinct = (links) => [...new Map(links.map((link) => [link[0], link])).values()];
  const stationYears = Object.keys(stations);
  const marker = (id) => "@" + id;
  const sources = (item) => records[item.id]?.links || [];
  const steps = (record, id, fallback) => record.stages.map(([year, title, sub, symbol, ref], i) => ({
    year, title, sub, symbol: symbol || fallback || marker(id), ref: ref || record.links[0][0],
    context: !!record.comparison && i === record.stages.length - 1,
  }));
  const companySource = refs[0][0];
  const localName = (unit, parent) =>
    parent?.e === "reg" && !unit.name.includes(parent.name) ? unit.name + ", " + parent.name : unit.name;
  function add(unit, parent) {
    byId.set(unit.id, unit);
    if (parent) parents.set(unit.id, parent);
    markers[unit.id] = assets + "units/" + unit.id + ".png";
    return [unit.id, ...unit.children.flatMap((child) => add(child, unit))];
  }
  add(hq);
  order.push(["hq", "Division headquarters", []]);
  nav.push("Headquarters");
  for (const cmd of commands) {
    const [id, ...list] = add(cmd, hq);
    order.push([id, cmd.name, list]);
    nav.push(cmd.name.replace("Division Artillery", "Artillery"));
  }
  const [lead, ...rest] = troops.flatMap((u) => add(u, hq));
  order.push([lead, "Division troops and attachments", rest]);
  nav.push("Division troops");

  // Closest function on the early table. Its number may differ from the later unit.
  const roles = {
    hqco: [/^HQ (?:& M\.P\. )?Co\./, "hq", "co"],
    mp: [/M\.P\. Co\./, "mp", "co"],
    special: [/HQ, Special Troops/, "hq", "bn"],
    engineer: [/Engr\. Regt\./, "eng", "reg"],
    medical: [/Med\. Regt\./, "med", "reg"],
    med: [/Med\. Regt\./, "med", "reg"],
    sig: [/Sig\. Co\./, "sig", "co"],
    qm: [/Q\.M\. Regt\.|Q\.M\.C\./, "sup", "reg"],
    ord: [/Ord\. Co\./, "ord", "co"],
    artillery: [/F\.A\. Brig\./, "art", "bde"],
  };
  function roleStages(id) {
    if (!roles[id]) return [];
    const [match, branch, echelon] = roles[id];
    return stationYears.flatMap((year) => {
      const sheet = stations[year];
      const pair = sheet.org.find(([unit]) => match.test(unit));
      if (!pair) return [];
      const [unit, station] = pair;
      const number = unit.match(/^\d+/)?.[0] || (id === "special" ? "ST" : "HQ");
      const sub = station.replace(/^A\.A\.\s*–\s*/, "Active associate · ");
      return [{
        year: year + " · Same role", title: unit, sub,
        symbol: ["US", 48, branch, echelon, number].join("."), ref: sheet.source[0], context: true,
      }];
    });
  }
  function parentStage(parent) {
    const stage = entries[parent.id].stages.at(-2);
    if (stage && !stage.context) {
      return { ...stage, year: stage.year + " · Parent", context: true };
    }
    return { year: "WWII assignment", title: entries[parent.id].name, sub: "Parent formation",
      symbol: marker(parent.id), ref: companySource, context: true };
  }
  const contextText = "The station lists show which unit filled this role in the peacetime division. The comparison does not establish a transfer of lineage.";
  const missing = "The cited records establish the parent assignment only. A separate prewar designation has not been verified.";
  const tableNote = "In 1928 each rifle company had three rifle platoons. Companies D, H and M operated the machine guns. The October 1940 battalion table lists three rifle companies and a heavy weapons company with machine guns and 81 mm mortars. These tables show authorized roles. They cannot establish continuous service by a particular company.";
  function company(row, unit, entry, regiment, comparisons) {
    const [id, label, station, letter, info] = row;
    const own = records[id], isReg = unit.e === "reg";
    const group = isReg ? "Regimental units" : unit.name;
    let history, stages, comparison = false;
    if (own) {
      const battery = unit.k === "gun" && unit.e === "bn" ?
        ["US", 48, "art", "co", letter, unit.left].join(".") : null;
      stages = steps(own, unit.id, battery);
      history = own.body.map(([, text]) => text).join(" ");
      entry.links.push(...own.links);
      comparison = !!own.comparison;
    } else if (isReg && unit.k === "inf" && (letter === "AT" || letter === "CN") && code !== "Philippine") {
      const cannon = letter === "CN";
      const source = cannon ? cannonTable : antitankTable;
      comparison = true;
      stages = [{
        year: (cannon ? "1942" : "1940") + " table · Same role",
        title: label, sub: "Infantry regiment",
        symbol: ["US", 48, cannon ? "art" : "at", "co", letter, unit.left].join("."), ref: source[0],
      }];
      history = cannon ? "The Army added a cannon company to the infantry regiment in 1942." :
        "The October 1940 infantry regiment already included a separate antitank company.";
      entry.links.push(source);
    } else if (comparisons && ((!isReg && /^[A-IK-M]$/.test(letter)) ||
        (isReg && (letter === "HQ" || letter === "S")))) {
      const mg = !isReg && "DHM".includes(letter);
      const arm = isReg ? (letter === "S" ? "svc" : "hq") : (mg ? "mg" : "inf");
      const duty = isReg ? label : (mg ? "Machine guns" : "Rifle company");
      const state = records[regiment.id].stages.find((s) => s[3]?.includes(".inf.reg."))?.[3].split(".")[0] || "US";
      stages = [{
        year: "1928 table · Same role", title: label + " · " + regiment.name,
        sub: isReg ? "Regimental staff and support" : duty + " · " + unit.name,
        symbol: [state, 48, arm, "co", letter, regiment.left].join("."), ref: table[0],
      }];
      if (!isReg && code !== "Philippine") stages.push({
        year: "1940 table · Same role", title: mg ? "Heavy weapons company" : "Rifle company",
        sub: mg ? "Machine guns and mortars" : "Three per battalion",
        symbol: ["US", 48, arm, "co", letter, regiment.left].join("."), ref: battalionTable[0],
      });
      history = tableNote;
      comparison = true;
      entry.links.push(table, battalionTable);
    } else {
      const prior = entry.stages.at(-2);
      const isCompany = unit.e === "co" || unit.e === "plt";
      if (isCompany && !prior.context && records[unit.id]) {
        stages = entry.stages.slice(0, -1);
        history = entry.body.map(([, text]) => text).join(" ");
      } else {
        comparison = true;
        history = isCompany && prior.context ? entry.body[0][1] :
          "The earlier card identifies the parent or its wartime assignment. An individual predecessor for this " +
          (/battery/i.test(label) ? "battery" : /troop/i.test(label) ? "troop" : "unit") + " has not been verified.";
        stages = [prior.context ? prior : { ...prior, year: prior.year + " · Parent" }];
        if (prior.context && isCompany && records[unit.id]) {
          stages = entry.stages.slice(0, -1);
          history = entry.body.map(([, text]) => text).join(" ");
        }
      }
    }
    return { id, label, station: label === station ? unit.name : station, info, group, history, stages, comparison,
      breakAtEnd: comparison && stages.length === 2 && (!!own || !!records[unit.id]?.comparison),
      ref: own?.links[0][0] || companySource };
  }

  for (const [id, unit] of byId) {
    const parent = parents.get(id);
    const own = records[id], title = localName(unit, parent);
    const early = own ? steps(own, id) : roleStages(id);
    const body = own ? own.body.slice() : [];
    const links = sources(unit).slice();
    if (!early.length) {
      early.push(parentStage(parent));
      links.push(...sources(parent));
      body.push(["Wartime assignment", "The " + name + " roster places " + title +
        (parent === hq ? " among its division units. " : " under " + parent.name + ". ") + missing]);
    } else if (!own) {
      body.push(["Peacetime organization", contextText]);
      links.push(...Object.values(stations).map((s) => s.source));
    }
    const last = {year: snapshot, title, sub: unit.sub || parent?.name || "World War II organization",
      symbol: marker(id), ref: companySource};
    const entry = entries[id] = {
      name: title, shortName: unit.name, parent: parent?.id, anchor: unit.anchor,
      children: unit.children.map((u) => u.id), rows: [], body, links,
      origin: early[0].year + " · " + (early[0].title === title ? early[0].sub : early[0].title),
      stages: [...early, last],
    };
    const earlier = data.peacetime[id];
    if (data.previous[id]) {
      const division = data.previous[id];
      entry.previous = ["../army-transformation/" + division + "-division.html#unit-" + id,
        "1918 record · " + division + " Division"];
    }
    if (earlier) {
      entry.peacetime = { title: earlier.title,
        lines: earlier.lines.map((stages) => steps({ stages, links }, id)) };
    }
    const regiment = unit.e === "reg" ? unit : parent?.e === "reg" ? parent : null;
    const comparisons = regiment?.k === "inf" && regiment.id.endsWith("-inf") &&
      records[regiment.id]?.stages.some(([date]) => /19(?:1\d|2\d|3\d|40|41)/.test(date));
    entry.rows = unit.rows.map((row) => company(row, unit, entry, regiment, comparisons));
    if (comparisons) {
      entry.links.push(table, battalionTable);
      entry.body.push(["Company organization", tableNote]);
    }
    entry.links = distinct([...entry.links, ...refs]);
  }

  // Regiments open as a single complete roster. Higher commands also retain links to their units.
  for (const [id, unit] of byId) {
    const e = entries[id];
    const parts = e.children.map((child) => entries[child]);
    const combined = unit.e === "reg" || unit.e === "brig";
    const grouped = combined || e.rows.length ? parts.filter((p) => p.rows.length) : [];
    e.total = e.rows.length + grouped.reduce((sum, p) => sum + p.rows.length, 0);
    if (e.total) {
      e.links = distinct([...e.links, ...grouped.flatMap((child) => child.links)]);
      e.related = e.children.filter((k) => !entries[k].rows.length || entries[k].children.length);
      e.recordTitle = unit.k === "gun" ? "Batteries and supporting units" :
        unit.k === "cav" ? "Troop organization" : e.total === 1 ? "Wartime organization" : "Company records";
      if ([e, ...grouped].some((p) => p.rows.some((r) => r.comparison))) {
        e.caption = "Arrows connect recorded stages. A divider separates a role or parent comparison from the wartime diagram. Select an earlier marker for its evidence.";
      }
    } else if (id === "hq") {
      e.collection = [...commands, ...troops].map((u) => u.id);
    } else if (!parts.length) {
      e.collectionTitle = "Other division units";
      e.collection = troops.filter((u) => u.id !== id).map((u) => u.id);
    }
  }

  function stationTable() {
    const el = (tag, text) => {
      const node = document.createElement(tag);
      if (text) node.textContent = text;
      return node;
    };
    const details = el("details");
    details.className = "stations";
    details.append(el("summary", data.stationTitle + " · Peacetime headquarters, " + stationYears.join(" and ")));
    const grid = el("div");
    for (const year of stationYears) {
      const { org, source } = stations[year];
      const box = el("div"), table = el("table"), top = table.createTHead().insertRow();
      for (const title of ["Unit", "Headquarters"]) {
        const heading = el("th", title);
        heading.scope = "col";
        top.append(heading);
      }
      const body = table.createTBody();
      for (const [name, station] of org) {
        const row = body.insertRow();
        row.insertCell().textContent = name;
        row.insertCell().textContent = station;
      }
      const ref = el("a", source[1] + " ↗");
      ref.href = source[0];
      ref.target = "_blank";
      ref.rel = "noopener";
      box.append(el("h3", year), table, ref);
      grid.append(box);
    }
    const note = data.category === "National Guard"
      ? "An asterisk identifies an allocation or an inactive headquarters. Locations refer to headquarters."
      : "A.A. identifies the active associate. One asterisk indicates partial activation, two indicate Reserve staffing of an inactive Regular Army unit, and three indicate an inactive or unorganized unit. A listed location may be a mobilization post.";
    details.append(el("p", data.category === "Organized Reserves" ?
      "These are Reserve headquarters locations. The companies of a battalion could be in several towns." : note), grid);
    return details;
  }
  const notes = [
    "Read each row from left to right. Parent and same-role cards give context where the records do not confirm an individual predecessor. A headquarters station applies only to the headquarters listed.",
    "The final cards reproduce this site’s " + snapshot + " roster. Select a company, troop or battery to enlarge its diagram. The diagrams illustrate organization and equipment. Actual strengths varied.",
    ...data.notes,
  ];
  window.divisionLineage = {
    number: code, name, patch, snapshot, assets, order, nav, markers, entries, notes,
    board: "../US%20Divisions/" + code + "_WWII.html",
    catalog: "Inter-War Years", home: "../interwar.html#" + code, country: "../united-states.html#periods",
    subtitle: "1919–1941   /   " + data.category + "   /   World War II",
    guide: "Select a unit to see its history and company diagrams. Cards marked “Parent” or “Same role” show context where an individual lineage is unconfirmed.",
    stationTable: stationYears.length ? stationTable : null,
    base: distinct([...sources(hq), ...Object.values(stations).map((s) => s.source), ...refs]),
  };
})();
