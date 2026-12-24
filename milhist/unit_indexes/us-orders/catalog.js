(() => {
  "use strict";
  const { eras, divisions, revolution, tables } = window.usOrders;
  const params = new URLSearchParams(location.search);
  const el = (tag, cls, label) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (label) node.textContent = label;
    return node;
  };
  function link(label, href, cls) {
    const a = el("a", cls, label);
    a.href = href;
    return a;
  }
  function img(src, alt = "") {
    const i = el("img");
    i.alt = alt;
    i.src = src;
    i.loading = "lazy";
    return i;
  }

  const orderURL = id => "us-orders.html?order=" + encodeURIComponent(id);
  const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/-$/, "");
  const yearURL = (era, y) => "us-orders.html?era=" + era + "&year=" + y;
  const recordURL = (era, y, table) => yearURL(era, y) + (table.battle ? "&battle=" + slug(table.battle) : "");
  const divisionsIn = (era, y) => (divisions[era] || []).filter(d => d[4] <= y && y <= d[5]);
  const flagStars = (era, y) => eras[era].yearFlags?.[y] || eras[era].stars;
  function marker(era, y, key) {
    if (key.includes("/")) return key;
    if (era === "american-revolution") return "american-revolution/markers/US-" + key + ".png";
    return "us-orders/markers/" + flagStars(era, y) + "-" + key + ".png";
  }
  const revMarker = record => "american-revolution/markers/" + record.icon + ".png";

  function recordsFor(era, y) {
    const data = tables.filter(t => t.era === era && t.years.includes(y));
    const rev = era === "american-revolution" ? revolution.filter(r => r.year === y) : [];
    const annual = data.find(t => !t.battle);
    const battles = data.filter(t => t.battle).map(t => ({
      title: t.battle.replace(/^Battle of /, ""), date: t.date, scope: t.title, href: recordURL(era, y, t),
      icon: marker(era, y, t.icon || t.groups[0].units[0][2])
    }));
    for (const r of rev.filter(r => r.kind !== "Return")) {
      battles.push({ title: r.title.replace(/^Battle of /, ""), date: r.date,
        icon: revMarker(r), href: orderURL(r.id), camp: r.kind === "Camp" });
    }
    return { annual, battles, returns: rev.filter(r => r.kind === "Return") };
  }

  function card(label, date, detail, href, picture, annual = false) {
    const a = link("", href, "us-card" + (annual ? " us-annual" : ""));
    const copy = el("div", "us-copy");
    copy.append(el("small", "", date), el("strong", "", label));
    if (detail) copy.append(el("span", "", detail));
    a.append(img(picture), copy);
    return a;
  }

  function makeCatalog(panel) {
    const era = panel.dataset.era;
    const { start, end, stateUnits } = eras[era];
    const years = [];
    for (let y = start; y <= end; y++) years.push({ y, ...recordsFor(era, y) });
    const hasBattles = years.some(r => r.battles.length);
    const controls = el("div", "us-controls");
    const filters = el("div", "us-filters");
    filters.setAttribute("role", "group");
    filters.setAttribute("aria-label", "View by organization");
    const year = el("select");
    year.setAttribute("aria-label", "Show year");
    year.add(new Option("All years", ""));
    for (const row of years) year.add(new Option(row.y, row.y));
    const body = el("div", "us-years");
    const note = el("p", "us-guide", "Home Station MTOE shows the authorized organization for a representative unit." +
      (stateUnits ? " Each year also lists state regiments by place of origin." : "") +
      (hasBattles ? " Battle OOB shows the forces recorded for a specific action or campaign." : ""));
    const nav = el("div", "us-jump");
    nav.append(link("← All U.S. eras", "#periods"));
    if (divisions[era]) nav.append(link("Division index →", "US%20Divisions/index.html#" + era));
    if (era === "american-revolution") nav.append(link("Search all Nafziger rosters →", orderURL("31-january-1778-valley-forge") + "&browse=1"));
    let mode = "all";
    function draw() {
      body.replaceChildren();
      body.classList.toggle("us-annual-grid", !hasBattles || mode === "annual");
      for (const btn of filters.children) btn.setAttribute("aria-pressed", String(btn.dataset.mode === mode));
      for (const { y, annual, battles, returns } of years) {
        if (year.value && y !== Number(year.value)) continue;
        if (mode === "battle" && !battles.length) continue;
        const row = el("section", "us-year");
        row.append(el("h3", "", String(y)));
        const cards = el("div", "us-cards");
        if (annual && mode !== "battle") {
          const key = annual.icon || annual.groups[0].units[0][2];
          const count = stateUnits?.[y] || divisionsIn(era, y).length;
          const label = stateUnits ? y + " · " + count + " state records" :
            count ? y + " · " + count + (count === 1 ? " unit record" : " unit records") : String(y);
          const scope = y === 1775 ? "Forces of the thirteen colonies" : annual.title;
          cards.append(card("Home Station MTOE", label, scope, yearURL(era, y), marker(era, y, key), true));
        }
        if (mode !== "annual") {
          for (const b of battles) cards.append(card(b.title + " OOB", b.date, b.camp ? "Winter encampment" : b.scope, b.href, b.icon));
        }
        row.append(cards);
        if (returns.length && mode === "all") {
          const extra = el("details", "us-returns");
          extra.append(el("summary", "", "Army returns and supporting records (" + returns.length + ")"));
          const links = el("div", "us-return-links");
          for (const r of returns) links.append(link(r.date + " · " + r.title, orderURL(r.id)));
          extra.append(links);
          row.append(extra);
        }
        body.append(row);
      }
      if (!body.children.length) body.append(el("p", "", "No battle roster is listed for this year. Choose another year or view the Home Station MTOE."));
    }
    if (hasBattles) {
      for (const [key, caption] of [["all", "All"], ["annual", "Home Station MTOE"], ["battle", "Battle OOB"]]) {
        const button = el("button", "", caption);
        button.type = "button";
        button.dataset.mode = key;
        button.onclick = () => { mode = key; draw(); };
        filters.append(button);
      }
      controls.append(filters);
    }
    if (years.length > 1) controls.append(year);
    year.onchange = draw;
    panel.append(nav, note);
    if (controls.children.length) panel.append(controls);
    panel.append(body);
    draw();
  }

  function showEra() {
    const id = location.hash.slice(1);
    const panel = document.getElementById(id)?.querySelector(".us-catalog");
    if (!panel) return;
    if (id === "american-revolution" && revolution.some(r => r.id === params.get("order"))) {
      location.replace(orderURL(params.get("order")));
      return;
    }
    if (!panel.hasChildNodes()) makeCatalog(panel);
  }

  const view = document.getElementById("us-record");
  if (!view) {
    window.addEventListener("hashchange", showEra);
    showEra();
    return;
  }

  const record = revolution.find(r => r.id === params.get("order"));
  const era = record ? "american-revolution" : params.get("era");
  const y = record ? record.year : Number(params.get("year"));
  const group = eras[era];
  const table = tables.find(t => t.era === era && t.years.includes(y) &&
    (t.battle ? slug(t.battle) === params.get("battle") : !params.has("battle")));
  if (!group || (!record && !table)) {
    view.append(el("h1", "", "U.S. orders of battle"), link("Choose a historical era", "united-states.html#periods"));
    return;
  }
  const back = "united-states.html#" + era;
  const trail = document.querySelector(".us-trail");
  trail.append(link(group.name, back));
  const banner = el("header", "us-heading");
  const heading = el("div");
  const caption = el("p", "dates");
  const title = el("h1");
  const related = el("nav", "us-related");
  related.setAttribute("aria-label", "Related records");
  heading.append(caption, title);
  const flag = group.yearFlags?.[y] ? "flags/united-states-" + flagStars(era, y) + ".svg" : group.flag;
  banner.append(heading, img(flag));
  view.append(banner, related);
  const returnLink = link("← " + group.name, back);
  function header(label, date, kind, annual, study) {
    title.textContent = label;
    caption.textContent = (annual ? group.name : date) + " · " + kind;
    document.title = label + " · " + (annual ? group.name : date) + " | United States";
    related.replaceChildren(link("← " + group.name, back));
    if (!annual) {
      const yr = Number(date.slice(-4));
      related.append(link(yr + " Home Station MTOE", yearURL(era, yr)));
    }
    if (study) related.append(link("Battle study →", study));
  }
  if (record) {
    // The original viewer keeps its full-text search, marker credits and direct PDF pages.
    const host = el("div");
    host.id = "revolution-orders";
    view.append(host, returnLink);
    host.addEventListener("rosterchange", e => {
      const r = e.detail;
      const current = new URL(location.href);
      if (current.searchParams.get("order") !== r.id) {
        current.searchParams.set("order", r.id);
        // Some browsers restrict changing query strings when reading local files.
        try { history.replaceState(null, "", current); } catch { /* The direct roster link remains available. */ }
      }
      const label = r.kind === "Return" && r.title !== "Valley Forge" ? "Army return" : r.title === "Valley Forge" ? "Encampment OOB" : "Battle OOB";
      header(r.title, r.date, label, false, r.title.includes("Saratoga") ? "../gunpowder/saratoga.html" : "");
    });
    const script = el("script");
    script.src = "american-revolution/orders.js";
    document.head.append(script);
    return;
  }

  header(table.battle ? table.battle.replace(/^Battle of /, "") + " OOB" : y + " Home Station MTOE",
    table.date || String(y), table.battle ? group.name : "Authorized organization", !table.battle, table.study);
  const summary = el("section", "us-summary");
  summary.append(el("h2", "", table.title), el("p", "", table.note));
  const sources = el("details", "us-returns");
  sources.append(el("summary", "", "Sources and related records"));
  for (const [text, url] of table.sources) sources.append(link(text, url));
  summary.append(sources);
  const chart = el("div", "us-chart");
  const dialog = el("dialog", "us-modal");
  dialog.setAttribute("aria-labelledby", "us-marker-title");
  const close = el("button", "", "Close ×");
  close.type = "button";
  close.onclick = () => dialog.close();
  dialog.addEventListener("click", e => {
    if (e.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom) dialog.close();
  });
  const colonies = era === "american-revolution" && !table.battle;
  function unitCard(name, detail, picture, context, note = detail, source, code) {
    // A named establishment can supply its own illustration for the company row.
    const company = typeof picture === "string" && /-(inf|light)-co\.png$/.test(picture)
      ? (context === "Companies" && table.infantryCompany) || group.infantryCompany : null;
    const preview = typeof picture === "string" ? picture : picture.preview;
    const regiment = table.regimentPages?.[name] || group.regimentPages?.[name];
    if (regiment || (colonies && code)) {
      const href = regiment ? regiment + "?year=" + y :
        "american-revolution/regiment.html?year=" + y + "&state=" + code + "&unit=" + encodeURIComponent(name);
      const card = link("", href, "us-unit us-regiment-link");
      card.append(img(preview), el("strong", "", name), el("span", "", detail), el("small", "", "View MTOE →"));
      return card;
    }
    const button = el("button", "us-unit");
    button.type = "button";
    button.setAttribute("aria-haspopup", "dialog");
    button.append(img(company?.src || preview), el("strong", "", name));
    if (company) button.title = company.caption;
    if (detail) button.append(el("span", "", detail));
    button.onclick = () => {
      const src = company?.src || (typeof picture === "string" ? picture : picture.original());
      const label = el("h3", "", name);
      label.id = "us-marker-title";
      const original = link("Open original PNG", src);
      if (src.startsWith("data:")) {
        original.download = y + "-" + slug(name) + ".png";
        original.textContent = "Download PNG";
      } else {
        original.target = "_blank";
        original.rel = "noopener";
      }
      dialog.replaceChildren(close, label, el("p", "", context + " · " + y));
      if (note) dialog.append(el("strong", "", note));
      if (source) dialog.append(link(source[0], source[1], "us-unit-source"));
      if (company) dialog.append(el("p", "us-company-caption", company.caption));
      dialog.append(img(src, company?.alt || name), original);
      if (company) {
        const unitMarker = link("Open unit marker", preview);
        unitMarker.target = "_blank";
        unitMarker.rel = "noopener";
        dialog.append(" · ", unitMarker);
      }
      dialog.showModal();
      dialog.scrollTop = 0;
    };
    return button;
  }
  for (const section of table.groups) {
    const block = el("section", "us-command");
    if (group.infantryCompany && section.name === "Companies") {
      block.id = "companies";
      if (!colonies) related.append(link("Companies ↓", "#companies"));
    }
    block.append(el("h3", "", section.name));
    const units = el("div", "us-units");
    for (const [name, detail, key] of section.units) {
      units.append(unitCard(name, detail, marker(era, y, key), section.name));
    }
    block.append(units);
    chart.append(block);
  }
  let stateNav;
  if (colonies) {
    stateNav = el("nav", "us-colonies");
    stateNav.setAttribute("aria-label", y === 1775 ? "Choose a colony" : "Choose a state");
    const example = el("details", "us-returns");
    example.open = location.hash === "#companies";
    example.append(el("summary", "", y === 1775 ? "New York’s regimental establishment and company example" :
      table.title + " · " + y + " example"), summary, chart);
    const years = el("select");
    years.setAttribute("aria-label", "Home Station MTOE year");
    for (let year = group.start; year <= group.end; year++) years.add(new Option(year, year));
    years.value = y;
    years.onchange = () => {
      const state = document.querySelector(".us-states select")?.value;
      const keep = state && window.usOrders.stateRoster.states[state].units.some(([from,to]) => from <= years.value && to >= years.value);
      location.assign(yearURL(era, years.value) + (keep ? "&state=" + state + "#state-regiments" : ""));
    };
    related.append(years);
    view.append(el("h2", "", y === 1775 ? "Forces of the thirteen colonies" : "American forces by state"), stateNav, example, dialog);
  } else {
    view.append(summary, chart, dialog);
  }
  if (!table.battle) {
    if (group.stateUnits?.[y]) {
      const states = el("section", "us-field us-states");
      states.id = "state-regiments";
      states.append(el("h2", "", "State regiments · " + y));
      related.append(link("State regiments (" + group.stateUnits[y] + " records) ↓", "#state-regiments"));
      view.append(states);
      const script = el("script");
      script.src = "us-orders/states/" + era + ".js";
      script.onload = () => window.showStateUnits(states, y, flagStars(era, y), unitCard, stateNav);
      script.onerror = () => states.append(el("p", "", "The state roster could not be loaded."));
      document.head.append(script);
    }
    const records = recordsFor(era, y);
    const field = el("section", "us-field");
    if (records.battles.length || records.returns.length) {
      field.id = "field-records";
      if (group.stateUnits) related.append(link("Field records ↓", "#field-records"));
      field.append(el("h2", "", "Field records · " + y));
      for (const b of records.battles) field.append(link(b.date + " · " + b.title + " OOB", b.href));
      for (const r of records.returns) field.append(link(r.date + " · " + r.title + " return", orderURL(r.id)));
      view.append(field);
    }
    const dated = divisionsIn(era, y);
    if (dated.length) {
      const jump = link("Division records (" + dated.length + ") ↓", "#divisions");
      related.append(jump);
      const collection = el("section", "us-field");
      collection.id = "divisions";
      collection.append(el("h2", "", "Division and brigade records · " + y));
      const cards = el("div", "us-cards");
      for (const [name, path, pic, dates] of dated) {
        cards.append(card(name, dates, "", "US%20Divisions/" + path, "US%20Divisions/" + pic));
      }
      collection.append(cards);
      view.append(collection);
    }
    if (divisions[era]) related.append(link("All division records", "US%20Divisions/index.html#" + era));
  }
  view.append(returnLink);
})();
