(async () => {
  "use strict";
  const $ = id => document.getElementById(id);
  const el = (tag, text) => {
    const node = document.createElement(tag);
    if (text != null) node.textContent = text;
    return node;
  };
  function entry(id, label, value) {
    const row = el("div");
    row.append(el("dt", label), el("dd", value || "Name unrecorded"));
    $(id).append(row);
  }
  function load(file) {
    return new Promise((resolve, reject) => {
      const script = el("script");
      script.src = file;
      script.onload = resolve;
      script.onerror = reject;
      document.head.append(script);
    });
  }

  window.rosters1775 = {};
  const { states, sources } = window.usOrders.stateRoster;
  const query = new URLSearchParams(location.search);
  const code = query.get("state");
  const name = query.get("unit");
  const year = Number(query.get("year"));
  const region = { MA: "ma", CT: "new-england", NH: "new-england", RI: "new-england",
    NC: "carolinas", SC: "carolinas", DE: "mid-atlantic", GA: "mid-atlantic", MD: "mid-atlantic",
    PA: "mid-atlantic", NJ: "mid-atlantic", VA: "mid-atlantic" };
  const annual = "../us-orders.html?era=american-revolution&year=" + year;
  const order = query.get("order");
  if (year === 1775 && ["CT","NC","SC"].includes(code)) {
    try {
      await load("1775-" + region[code] + ".js");
      window.revolutionForces.registerAttachments();
    } catch (error) {
      $("summary").textContent = "The 1775 militia roster could not be loaded.";
      console.error(error);
      return;
    }
  }
  const record = states[code]?.units?.find(([from,to,title]) => from <= year && to >= year && title === name);
  if (!record) {
    location.replace(annual + "#state-regiments");
    return;
  }
  const [, , , service, detail, marker, reference] = record;
  const force = window.revolutionForces.groups(year).get(service === "Continental Army" ? "US" : code);
  const units = force.units;
  const index = units.findIndex(u => u.row === record);
  const origin = units[index].origin;
  const mounted = window.revolutionCavalry.isMounted(record);
  const artillery = marker.startsWith("art-");
  const buildUnit = window.revolutionForces.builder(record);
  const unitURL = (title, when = year, origin = code) => {
    if (origin === "NY" && (when === 1775 || title === "1st New York Regiment") && /^[1-4]\w+ New York Regiment$/.test(title))
      return title.split(" ")[0] + "-new-york.html?year=" + when;
    return "?year=" + when + "&state=" + origin + "&unit=" + encodeURIComponent(title);
  };
  if (!unitURL(name).startsWith("?")) {
    location.replace(unitURL(name) + (order ? "&order=" + encodeURIComponent(order) : ""));
    return;
  }
  const state = states[origin].name;
  document.title = name + " · " + year + " Home Station MTOE";
  $("board-title").textContent = "Home Station MTOE · " + year;
  $("unit-name").textContent = $("unit-label").textContent = name;
  $("summary").textContent = detail;
  document.querySelector(".eyebrow").textContent = state + " · American Revolution";
  $("annual").href = annual + "#force-" + force.id;
  $("annual").textContent = "← " + force.name + (force.id === "US" ? "" : " units") + " · " + year;
  if (mounted) $("companies").setAttribute("aria-label", "Troop and company diagrams");
  if (artillery) $("companies").setAttribute("aria-label", "Artillery batteries and companies");
  const years = el("select");
  years.setAttribute("aria-label", "View the same unit designation in another year");
  for (let y = 1775; y <= 1783; y++) {
    const same = states[code].units.find(([from,to,title,,,key]) => from <= y && y <= to &&
      (title === name || (code === "US" && /^(cav|art)-reg-\d+$/.test(marker) && marker === key)));
    if (same) years.add(new Option(y, unitURL(same[2], y)));
  }
  if (years.length > 1) {
    years.value = unitURL(name);
    years.onchange = () => location.assign(years.value);
    document.querySelector(".top-nav").append(years);
  }
  if (units.length < 2) $("unit-nav").hidden = true;
  else {
    const menu = $("choose-unit");
    for (const item of units) menu.add(new Option(item.row[2], unitURL(item.row[2], year, item.code)));
    menu.selectedIndex = index;
    menu.onchange = () => location.assign(menu.value);
    for (const [id, delta] of [["previous", -1], ["next", 1]]) {
      const target = units[(index + delta + units.length) % units.length];
      $(id).href = unitURL(target.row[2], year, target.code);
      $(id).title = target.row[2];
    }
  }

  const viewer = document.querySelector(".company-viewer");
  const large = viewer.querySelector("img");
  function popup(link, title, alt, getImage) {
    link.setAttribute("aria-haspopup", "dialog");
    link.addEventListener("click", e => {
      if (!getImage && (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || !viewer.showModal)) return;
      e.preventDefault();
      viewer.setAttribute("aria-label", title);
      large.alt = alt;
      large.src = getImage ? getImage() : link.href;
      viewer.showModal();
    });
  }
  viewer.onclick = event => { if (event.target === viewer) viewer.close(); };
  for (const [id, key, title] of [["unit", marker, name], ["hq", "hq", state + " headquarters"]]) {
    const a = $(id + "-link");
    a.href = "markers/" + origin + "-" + key + ".png";
    $(id + "-marker").src = a.href;
    if (id === "unit") document.querySelector('link[rel="icon"]').href = a.href;
    popup(a, title, title + " marker");
  }

  function source([label, url]) {
    const li = el("li");
    if (url.startsWith("us-orders.html")) url = "../" + url;
    if (Array.from($("sources").querySelectorAll("a")).some(link => link.getAttribute("href") === url)) return;
    const a = el("a", label);
    a.href = url;
    li.append(a);
    $("sources").append(li);
  }
  function ordinal(i) {
    return i + (i % 100 >= 11 && i % 100 <= 13 ? "th" : ["th","st","nd","rd"][i % 10] || "th");
  }
  function showCompanies(unit) {
    const names = unit.companies || [];
    const total = Math.max(unit.count || 0, names.length);
    const list = el("ol");
    const example = total === 0;
    const records = [];
    let hasInfantry = false, hasBattery = false, exampleGuns = false;
    let comparison = false, formation = false;
    const rangers = mounted && name === "3rd South Carolina Regiment";
    const noun = mounted && !rangers ? "Troop" : "Company";
    for (let i = 0; i < Math.max(total, 1); i++) {
      const company = typeof names[i] === "string" ? { captain: names[i] } : names[i] || {};
      const title = company.title || (example && unit.exampleTitle) || (example ? noun + " organization" : ordinal(i + 1) + " " + noun);
      const arm = company.arm || marker.split("-")[0];
      // An attached battery has its own roll, independent of the infantry model.
      const roles = company.roles || (arm === "art" && !artillery ? null : unit.roles) || (company.captain ? { Captain: 1 } : {});
      const field = roles["Field officer in command"] && unit.staff.find(row => row[1] === company.captain);
      const rank = field ? field[0].split(",")[0] : "Capt.";
      const captain = company.captain ? rank + " " + company.captain : "";
      const officers = (company.officers || []).map(([role, person]) => role + " " + person);
      const lines = [captain, ...officers].filter(Boolean);
      const captionLabel = company.caption || unit.caption || (example ? "Illustrative organization" : "");
      const captionText = [year > 1775 && !captionLabel.includes(String(year)) ? year : "", captionLabel].filter(Boolean).join(" · ");
      // Zero is explicit for artificers. Only missing quantities use the field example.
      const illustrative = arm === "art" && company.guns == null;
      const pieces = illustrative ? 2 : company.guns;
      hasBattery ||= arm === "art" && !!pieces;
      exampleGuns ||= illustrative;
      const context = [captionText, illustrative ? "Two-gun example" : company.guns && company.note].filter(Boolean);
      const spec = { name: unit.parent || name, title, lines: [...lines,...context],
        arm, roles, rosterOnly: unit.rosterOnly,
        dismounted: company.dismounted, contingent: company.contingent, strength: company.diagramStrength,
        guns:pieces,howitzers:company.howitzers,
        number: company.number ?? (example || (company.arm === "cav" && year === 1775) ? "" : String(i + 1)),
        parent: unit.parentNumber || marker.split("-")[2] || origin,
        comparison: example && mounted,
        partial: !!(unit.partialRoles || company.partialRoles || !Object.keys(roles).length), year };
      const troop = spec.arm === "cav" || spec.dismounted;
      const plan = troop && window.troop1775.plan(spec);
      if (troop) {
        comparison ||= plan.comparison;
        formation ||= !spec.contingent;
      }
      const link = el("button");
      link.type = "button";
      link.className = "company-card";
      const img = el("img");
      img.width = img.height = 48;
      img.alt = "";
      img.src = window.company1775.draw(spec, 108);
      const caption = el("div");
      caption.append(el("span", title));
      const model = troop && (plan.comparison ? "Comparison · " + plan.total :
        plan.total + (spec.dismounted ? " on foot" : " mounted"));
      const guns = illustrative ? "Two-gun example" : pieces && pieces + (pieces === 1 ? " gun" : " guns");
      const subtitle = [captain || officers[0] || company.note, model,
        guns && (illustrative || captain || officers[0] || !company.note) && guns].filter(Boolean).join(" · ");
      if (subtitle) caption.append(el("small", subtitle));
      link.append(img, caption);
      const infantry = window.company1775.infantry(spec);
      hasInfantry ||= infantry;
      const description = Object.entries(roles).map(([role, n]) => n + " " + role.toLowerCase()).join(", ");
      const alt = troop ? [name, title, ...lines, window.troop1775.description(spec)] :
        infantry ? [name, title, window.company1775.description] :
        [name, title, ...lines, company.note, captionText, description, guns, pieces && "Illustrative platoon layout"];
      popup(link, title, alt.filter(Boolean).join(" · "),
        () => window.company1775.draw(spec, 1500));
      const li = el("li");
      li.append(link);
      $("companies").append(li);
      const distinct = company.roles && (!unit.roles || ((infantry || troop) && JSON.stringify(roles) !== JSON.stringify(unit.roles)));
      if (lines.length || company.note || (troop ? distinct && description : company.roles)) {
        const row = el("li");
        row.value = i + 1;
        row.append(el("strong", captain || title));
        // The infantry illustration is shared, so retain company-specific returns in the roster.
        const notes = [captain && company.title, ...officers, company.note, distinct && description].filter(Boolean);
        if (notes.length) row.append(" · " + notes.join(" · "));
        list.append(row);
      }
      records.push(roles);
    }
    if (list.childElementCount) {
      const roster = el("details");
      roster.id = "officers";
      roster.append(el("summary", (artillery ? "Artillery" : noun) + " officers and assignments · " + year), list);
      $("sources").before(roster);
    }
    const label = unit.countLabel || (mounted && !rangers ? (total ? total + (total === 1 ? " troop record" : " troop records") : "Troop count unrecorded") :
      unit.count ? unit.count + (unit.count === 1 ? " company" : " companies") :
      total ? total + (total === 1 ? " company record" : " company records") : "Company count unrecorded");
    $("strength").textContent = [label, unit.strength && !unit.strength.startsWith(label) && unit.strength].filter(Boolean).join(" · ");
    const roles = unit.roles || records[0];
    const varied = records.some(r => JSON.stringify(r) !== JSON.stringify(roles));
    const sum = Object.values(roles).reduce((a,b) => a + b, 0);
    const partial = unit.partialRoles || (!unit.roles && !names[0]?.roles);
    const heading = varied ? noun + " model" : unit.count === 1 ? noun : "Each " + noun.toLowerCase();
    $("company-title").textContent = unit.companyTitle || unit.exampleTitle || (partial || !sum
      ? "Recorded " + noun.toLowerCase() + " positions" : heading + " · " + sum + " personnel");
    for (const [role, count] of Object.entries(roles)) entry("roles", role, count);
    if (comparison) {
      source(["Wright · Continental light dragoon troop, 1777, chart 7",
        "https://webdoc.sub.gwdg.de/ebook/p/2005/CMH_2/www.army.mil/cmh-pg/books/revwar/contarmy/ca-cht07.jpg"]);
    }
    if (exampleGuns) {
      source(["Robert K. Wright Jr. · The Continental Army, field artillery, p. 104",
        "https://history.army.mil/portals/143/Images/Publications/catalog/60-4-1.pdf#page=124"]);
    }
    if (mounted) {
      $("company-note").textContent = [unit.companyNote,
        !unit.countLabel && !unit.count && (total ? "The list covers the captains identified for this year." : "The number of troops is unknown."),
        comparison && !unit.companyNote?.includes("44") && !unit.exampleTitle && "Cards marked Comparison use the 44 positions of a 1777 Continental troop because individual strengths are unknown.",
        formation && "The two platoons and four squads illustrate how the men could be grouped."].filter(Boolean).join(" ");
      return;
    }
    $("company-note").textContent = [unit.companyNote, varied && !hasInfantry && "Individual diagrams show the variations by company.",
      exampleGuns && "Where the gun count is unknown, the cards use the two-gun field example described for 1777.",
      hasBattery && "The platoon layout and crew assignments are illustrative.",
      !unit.count && !unit.countLabel && (total ? "The list covers the companies identified in the surviving records." : "The company diagram is an example. The regiment’s total number of companies is unknown.")].filter(Boolean).join(" ");
    if (hasInfantry) window.company1775.showFormation(year);
    if (comparison) $("companies").after(el("p", "Mounted troop strengths are unknown. The horse diagrams use the 44-man Continental troop of 1777 for comparison."));
  }
  async function showUnit() {
    let unit;
    if (mounted || year === 1775) await window.troop1775.ready;
    if (year === 1775 && !buildUnit) {
      if (!window.rosters1775[code]) await load("1775-" + region[code] + ".js");
      await window.company1775.ready;
      unit = window.rosters1775[code][name];
    } else {
      const area = ({CT:"new-england", NH:"new-england", VT:"new-england", RI:"new-england",
        MA:"new-england", NC:"carolinas", SC:"carolinas", PA:"pa"})[code] || "atlantic";
      await Promise.all([load("war-rosters.js"), load("rosters.js"), window.company1775.ready]);
      if (!buildUnit) await load("war-" + area + ".js");
      const returns = window.warLinks.returns(code, year, name);
      const match = returns.find(r => r.record.id === order && r.row[0] === query.get("entry") &&
        (!query.has("group") || r.groupIndex === Number(query.get("group"))) &&
        (!query.has("row") || r.rowIndex === Number(query.get("row"))));
      unit = buildUnit ? buildUnit(year, match?.record.date, query.get("period")) :
        window.warRosters.make(code, year, record, match?.record.date, query.get("period"));
      if (unit.switchPeriod) {
        const toggle = el("a", unit.switchPeriod);
        const url = new URL(location.href);
        url.searchParams.set("period", unit.early ? "late" : "early");
        toggle.href = url.href;
        document.querySelector(".top-nav").append(toggle);
      }
      showReturns(returns, match);
      // Some returns record only a surname. Keep it tied to its source date
      // rather than assigning the same commander to an entire year.
      if (!mounted && !artillery && service === "Continental Army" && unit.staff[0]?.[0] === "Field officers") {
        const attribution = result => {
          const label = result.row[1].split(" · ")[0].replace(/^under /i, "");
          return /^[A-Za-z. ’-]+$/.test(label) && !/^(?:formerly|no return|unknown|vacant)/i.test(label) ? label : "";
        };
        const field = match || returns.find(attribution);
        if (field && attribution(field)) {
          const item = el("div");
          const date = el("a", field.record.date);
          date.href = "../us-orders.html?order=" + encodeURIComponent(field.record.id);
          const label = el("dt","Field command · ");
          label.append(date);
          item.append(label,el("dd",attribution(field)));
          $("staff").append(item);
        }
      }
    }
    $("summary").textContent = unit.summary || detail || service + " · " + state + " · " + year;
    if (unit.parent) {
      const parent = el("a", unit.parent);
      parent.href = unitURL(unit.parent);
      document.querySelector(".top-nav").append(parent);
    }
    if (marker.endsWith("-co")) $("staff-heading").textContent = mounted ? "Troop command" : artillery ? "Battery command" : "Company command";
    for (const [rank, person] of unit.staff || []) entry("staff", rank, person);
    if (!$("staff").childElementCount) entry("staff", "Service", service);
    showCompanies(unit);
    $("lineage").textContent = unit.note || "";
    $("notes").textContent = unit.notes ?? (mounted || unit.count === 1 || unit.companies?.[0]?.number != null ? "" :
      "Company numbers show positions in this chart. Field returns give the strength reported on a particular date.");
    source(sources[reference]);
    for (const pair of unit.sources || []) source(pair);
    if (code === "RI" && order) source(["F. B. Heitman · Rhode Island Line, regimental numbers and commanders",
      "https://www.suvcwmo.org/uploads/3/0/9/6/30960503/heitmans_historical_register_of_officers_of_the_continental_army.pdf#page=56"]);
    if (order && year === 1775 && !buildUnit) await showReturn();
  }
  function showReturns(rows, match) {
    if (!rows.length) return;
    const details = el("details");
    details.id = "field-returns";
    details.append(el("summary", "Field records · " + year + " (" + rows.length + ")"));
    const list = el("ul");
    for (const result of rows) {
      const {record, group, row} = result;
      const line = el("li");
      const link = el("a", record.date + " · " + record.title);
      link.href = "../us-orders.html?order=" + encodeURIComponent(record.id);
      const text = " · " + [group.parent, group.name, row[0], row[1]].filter(Boolean).join(" · ");
      line.append(link, text);
      const pdf = el("a", record.file + " · p. " + row[3]);
      pdf.href = location.protocol === "file:" ? "file:///Y:/Wargaming/Force%20Structure/Nafziger/1700-1799/" +
        encodeURIComponent(record.file) + "#page=" + row[3] : link.href;
      line.append(" · ", pdf);
      list.append(line);
      if (result === match) {
        $("return").hidden = false;
        $("return").append("← ", link.cloneNode(true), text, " · ", pdf.cloneNode(true));
      }
    }
    details.append(list);
    $("sources").before(details);
    const jump = el("a", "Field records (" + rows.length + ")");
    jump.href = "#field-returns";
    jump.onclick = () => { details.open = true; };
    document.querySelector(".top-nav").append(jump);
  }
  async function showReturn() {
    await load("rosters.js");
    const record = window.revolutionOrders.rosters.find(r => r.id === order && r.date.endsWith("1775"));
    if (!record) return;
    const original = query.get("entry");
    const group = record.groups.find(g => g.units.some(row => row[0] === original));
    if (!group) return;
    const [, strength, , page] = group.units.find(row => row[0] === original);
    const back = el("a", "← " + record.title + " · " + record.date);
    back.href = "../us-orders.html?order=" + encodeURIComponent(order);
    $("return").hidden = false;
    $("return").append(back, " · " + [group.parent, group.name, original, strength].filter(Boolean).join(" · "));
    const href = location.protocol === "file:" ? "file:///Y:/Wargaming/Force%20Structure/Nafziger/1700-1799/" + encodeURIComponent(record.file) + "#page=" + page : back.href;
    source([record.file + " · PDF page " + page, href]);
  }
  showUnit().catch(error => {
    console.error(error);
    $("summary").textContent = "The unit roster could not be loaded. Return to " + state + " units to choose another record.";
  });
})();
