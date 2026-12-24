(() => {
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
  const units = states[code]?.units?.filter(([from,to]) => from <= year && to >= year) || [];
  const index = units.findIndex(u => u[2] === name);
  if (index < 0) {
    location.replace(annual + "#state-regiments");
    return;
  }
  const [, , , service, detail, marker, reference] = units[index];
  const unitURL = (title, when = year) => {
    if (code === "NY" && (when === 1775 || title === "1st New York Regiment") && /^[1-4]\w+ New York Regiment$/.test(title))
      return title.split(" ")[0] + "-new-york.html?year=" + when;
    return "?year=" + when + "&state=" + code + "&unit=" + encodeURIComponent(title);
  };
  if (!unitURL(name).startsWith("?")) {
    location.replace(unitURL(name) + (order ? "&order=" + encodeURIComponent(order) : ""));
    return;
  }
  const state = states[code].name;
  document.title = name + " · " + year + " Home Station MTOE";
  $("board-title").textContent = "Home Station MTOE · " + year;
  $("unit-name").textContent = $("unit-label").textContent = name;
  $("summary").textContent = detail;
  document.querySelector(".eyebrow").textContent = state + " · American Revolution";
  $("annual").href = annual + "&state=" + code + "#state-regiments";
  $("annual").textContent = "← " + state + " units · " + year;
  const years = el("select");
  years.setAttribute("aria-label", "View the same unit designation in another year");
  for (let y = 1775; y <= 1783; y++) {
    if (states[code].units.some(([from,to,title]) => title === name && from <= y && y <= to)) {
      years.add(new Option(y, unitURL(name, y)));
    }
  }
  if (years.length > 1) {
    years.value = unitURL(name);
    years.onchange = () => location.assign(years.value);
    document.querySelector(".top-nav").append(years);
  }
  if (units.length < 2) $("unit-nav").hidden = true;
  else {
    const menu = $("choose-unit");
    for (const row of units) menu.add(new Option(row[2], unitURL(row[2])));
    menu.selectedIndex = index;
    menu.onchange = () => location.assign(menu.value);
    for (const [id, delta] of [["previous", -1], ["next", 1]]) {
      const target = units[(index + delta + units.length) % units.length][2];
      $(id).href = unitURL(target);
      $(id).title = target;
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
    a.href = "markers/" + code + "-" + key + ".png";
    $(id + "-marker").src = a.href;
    if (id === "unit") document.querySelector('link[rel="icon"]').href = a.href;
    popup(a, title, title + " marker");
  }

  function source([label, url]) {
    const li = el("li");
    if (Array.from($("sources").querySelectorAll("a")).some(link => link.getAttribute("href") === url)) return;
    const a = el("a", label);
    a.href = url.startsWith("us-orders.html") ? "../" + url : url;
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
    for (let i = 0; i < Math.max(total, 1); i++) {
      const company = typeof names[i] === "string" ? { captain: names[i] } : names[i] || {};
      const title = company.title || (example && unit.exampleTitle) || (example ? "Company organization" : ordinal(i + 1) + " Company");
      const roles = company.roles || unit.roles || (company.captain ? { Captain: 1 } : {});
      const field = roles["Field officer in command"] && unit.staff.find(row => row[1] === company.captain);
      const rank = field ? field[0].split(",")[0] : "Capt.";
      const captain = company.captain ? rank + " " + company.captain : "";
      const officers = (company.officers || []).map(([role, person]) => role + " " + person);
      const lines = [captain, ...officers].filter(Boolean);
      const captionText = [year > 1775 ? year : "", company.caption || unit.caption ||
        (example ? "Illustrative organization" : "")].filter(Boolean).join(" · ");
      const spec = { name, title, lines: captionText ? [...lines, captionText] : lines,
        arm: company.arm || marker.split("-")[0], roles,
        number: company.number ?? (example ? "" : String(i + 1)), parent: marker.split("-")[2] || code,
        partial: !!(unit.partialRoles || company.partialRoles || !Object.keys(roles).length), year };
      const link = el("button");
      link.type = "button";
      link.className = "company-card";
      const img = el("img");
      img.width = img.height = 48;
      img.alt = "";
      img.src = window.company1775.draw(spec, 108);
      const caption = el("div");
      caption.append(el("span", title));
      const subtitle = captain || officers[0] || company.note;
      if (subtitle) caption.append(el("small", subtitle));
      link.append(img, caption);
      const description = Object.entries(roles).map(([role, n]) => n + " " + role.toLowerCase()).join(", ");
      popup(link, title, [name, title, ...lines, company.note, captionText, description].filter(Boolean).join(" · "),
        () => window.company1775.draw(spec, 1500));
      const li = el("li");
      li.append(link);
      $("companies").append(li);
      if (lines.length || company.note || company.roles) {
        const row = el("li");
        row.value = i + 1;
        row.append(el("strong", captain || title));
        const notes = [captain && company.title, ...officers, company.note, company.roles && !unit.roles && description].filter(Boolean);
        if (notes.length) row.append(" · " + notes.join(" · "));
        list.append(row);
      }
      records.push(roles);
    }
    if (list.childElementCount) {
      const roster = el("details");
      roster.id = "officers";
      roster.append(el("summary", "Company officers and assignments · " + year), list);
      $("sources").before(roster);
    }
    const label = unit.countLabel || (unit.count ? unit.count + (unit.count === 1 ? " company" : " companies") :
      total ? total + (total === 1 ? " company record" : " company records") : "Company count unrecorded");
    $("strength").textContent = [label, unit.strength && !unit.strength.startsWith(label) && unit.strength].filter(Boolean).join(" · ");
    const roles = unit.roles || records[0];
    const varied = records.some(r => JSON.stringify(r) !== JSON.stringify(roles));
    const sum = Object.values(roles).reduce((a,b) => a + b, 0);
    const partial = unit.partialRoles || (!unit.roles && !names[0]?.roles);
    const heading = varied ? "Company model" : unit.count === 1 ? "Company" : "Each company";
    $("company-title").textContent = unit.companyTitle || unit.exampleTitle || (partial || !sum
      ? "Recorded company positions" : heading + " · " + sum + " personnel");
    for (const [role, count] of Object.entries(roles)) entry("roles", role, count);
    $("company-note").textContent = [unit.companyNote, varied && "Individual diagrams show the variations by company.",
      !unit.count && (total ? "The list covers the companies identified in the surviving records." : "The company diagram is an example. The regiment’s total number of companies is unknown.")].filter(Boolean).join(" ");
  }
  async function showUnit() {
    let unit;
    if (year === 1775) {
      await Promise.all([load("1775-" + region[code] + ".js"), window.company1775.ready]);
      unit = window.rosters1775[code][name];
    } else {
      const area = ({CT:"new-england", NH:"new-england", VT:"new-england", RI:"new-england",
        MA:"new-england", NC:"carolinas", SC:"carolinas", PA:"pa"})[code] || "atlantic";
      await Promise.all([load("war-rosters.js"), load("rosters.js"), window.company1775.ready]);
      await load("war-" + area + ".js");
      const returns = window.warLinks.returns(code, year, name);
      const match = returns.find(r => r.record.id === order && r.row[0] === query.get("entry") &&
        (!query.has("group") || r.groupIndex === Number(query.get("group"))) &&
        (!query.has("row") || r.rowIndex === Number(query.get("row"))));
      unit = window.warRosters.make(code, year, units[index], match?.record.date, query.get("period"));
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
      if (service === "Continental Army" && unit.staff[0]?.[0] === "Field officers") {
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
    if (marker.endsWith("-co")) $("staff-heading").textContent = "Company command";
    for (const [rank, person] of unit.staff || []) entry("staff", rank, person);
    if (!$("staff").childElementCount) entry("staff", "Service", service);
    showCompanies(unit);
    $("lineage").textContent = unit.note || "";
    $("notes").textContent = unit.notes ?? (unit.count === 1 || unit.companies?.[0]?.number != null ? "" :
      "Company numbers show positions in this chart. The diagrams follow the listed organization. Field returns give the strength reported on a particular date.");
    source(sources[reference]);
    for (const pair of unit.sources || []) source(pair);
    if (code === "RI" && order) source(["F. B. Heitman · Rhode Island Line, regimental numbers and commanders",
      "https://www.suvcwmo.org/uploads/3/0/9/6/30960503/heitmans_historical_register_of_officers_of_the_continental_army.pdf#page=56"]);
    if (order && year === 1775) await showReturn();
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
