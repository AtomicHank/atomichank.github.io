(async () => {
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
  function wwiiLinks(nav) {
    nav.append(link("WWII division charts →", "US%20Divisions/index.html#wwii"), link("Interwar unit histories →", "interwar.html"));
  }
  function koreaLinks(nav) {
    nav.append(link("Korean War division charts →", "US%20Divisions/index.html#korea"));
  }
  const divisionsIn = (era, y) => (divisions[era] || []).filter(d => d[4] <= y && y <= d[5]);
  const flagStars = (era, y) => eras[era].yearFlags?.[y] || eras[era].stars;
  const campaigns = {
    "war-of-1812": { files:["regulars","early","niagara","districts","state-arms","arm-returns","arm-models","mounted","battery","war"], api:()=>window.war1812 },
    "mexican-american-war": { files:["musters","taylor","scott","west","state-arms","arm-returns","arm-models","gun-returns","arms","war"], api:()=>window.war1846 },
    "spanish-american-war": { files:["army","field","states","models","graphics","war"], api:()=>window.war1898 }
  };
  // The state lists fill the same global during initialization. Finish one
  // before loading the next if the visitor switches periods while loading.
  let pending = Promise.resolve();
  const diagramScripts = ["american-revolution/dragoon-horse", "american-revolution/troop", "american-revolution/1775-company"];
  const loadScripts = paths=>Promise.all(paths.map(path=>new Promise((resolve,reject)=>{
    const script = el("script");
    script.async = false;
    script.src = path + ".js";
    script.onload = resolve;
    script.onerror = reject;
    document.head.append(script);
  })));
  function loadCampaign(host,era) {
    const campaign = campaigns[era];
    if (!campaign.loading) {
      const scripts = ["us-orders/origin-flags", "us-orders/states/" + era, ...campaign.files.map(file=>era + "/" + file)];
      if (params.has("entry") || params.has("unit") || params.has("regiment")) {
        scripts.push(...diagramScripts);
      }
      campaign.loading = pending = pending.then(()=>loadScripts(scripts)).then(() => campaign.api().init()).catch(error => {
        console.error(error);
        host.append(el("p","","Could not load the U.S. " + eras[era].name + " records. Reload the page to try again."));
        return false;
      });
    }
    return campaign.loading;
  }
  const civil = era => era === "american-civil-war" || era === "confederate";
  window.usOrders.periodFor = era => campaigns[era]?.api() || window.civilWarSides?.[era];
  const civilLoads = {};
  function loadCivilWar(host,era) {
    if (!civilLoads[era]) {
      const csa = era==="confederate";
      const files = csa ? ["establishments","regiments","battles","flags","confederate","confederate-arms"] :
        ["union-field","union-arms"];
      const paths = files.map(file=>"american-civil-war/"+file);
      if (!csa) paths.unshift("us-orders/states/american-civil-war");
      if (params.has("unit") || params.has("entry") || params.has("regiment"))
        paths.push("american-civil-war/arm-models",...diagramScripts);
      civilLoads[era] = pending = pending.then(async()=>{
        if (!window.civilWarSides) paths.unshift("us-orders/origin-flags","american-civil-war/rosters");
        await loadScripts(paths);
        return window.loadCivilRoster(csa);
      }).catch(error=>{
        console.error(error);
        host.append(el("p","","Could not load the Civil War records. Reload the page to try again."));
        return false;
      });
    }
    return civilLoads[era];
  }
  function marker(era, y, key, record, name) {
    if (campaigns[era]) return campaigns[era].api().marker(key, record?.stars || flagStars(era,y), name);
    if (civil(era)) return window.civilWarSides[era].marker(key,flagStars(era,y));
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
      icon: marker(era, y, t.icon || t.groups[0].units[0][2], t), kind: t.kind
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
    a.append(img(picture.preview || picture), copy);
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
    const note = el("p", "us-guide", eras[era].guide || "Home Station MTOE shows the authorized organization for a representative unit." +
      (stateUnits ? " Each year also lists state regiments by place of origin." : "") +
      (hasBattles ? " Battle OOB shows the forces recorded for a specific action or campaign." : ""));
    const nav = el("div", "us-jump");
    nav.append(link(["american-civil-war", "confederate"].includes(era) ? "← Both sides" : "← All U.S. eras", "#periods"));
    if (era === "wwii") wwiiLinks(nav);
    else if (era === "korea") koreaLinks(nav);
    else if (divisions[era]) nav.append(link("Division index →", "US%20Divisions/index.html#" + era));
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
          const label = era === "wwii" || era === "korea" ? y + " · Company charts" :
            stateUnits ? y + " · " + count + (campaigns[era] || civil(era) || era === "american-revolution" ? " unit records" : " state records") :
            count ? y + " · " + count + (count === 1 ? " unit record" : " unit records") : String(y);
          const scope = annual.scope || (civil(era) ? "Infantry, cavalry and artillery" : campaigns[era] ? "Regular Army, militia and volunteers" :
            y === 1775 ? "Forces of the thirteen colonies" : annual.title);
          cards.append(card("Home Station MTOE", label, scope, yearURL(era, y), marker(era, y, key), true));
        }
        if (mode !== "annual") {
          for (const b of battles) cards.append(card(b.title + (b.kind === "return" ? " · Field return" : " OOB"), b.date, b.camp ? "Winter encampment" : b.scope, b.href, b.icon));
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
      for (const [key, caption] of [["all", "All"], ["annual", "Home Station MTOE"], ["battle", era === "confederate" || campaigns[era] ? "Battle OOB and returns" : "Battle OOB"]]) {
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

  async function showEra() {
    const id = location.hash.slice(1);
    const target = document.getElementById(id);
    // Keep bookmarks to eras that have moved to their own pages working.
    if (target?.matches("a.period-card")) {
      location.replace(target.href);
      return;
    }
    const panel = target?.querySelector(".us-catalog[data-era]");
    if (!panel) return;
    if (id === "american-revolution" && revolution.some(r => r.id === params.get("order"))) {
      location.replace(orderURL(params.get("order")));
      return;
    }
    if (civil(panel.dataset.era) && !await loadCivilWar(panel,panel.dataset.era)) return;
    if (campaigns[panel.dataset.era] && !await loadCampaign(panel,panel.dataset.era)) return;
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
  if (era === "1980s" && y !== 1989) {
    const {start, end} = eras[era];
    location.replace("cold-war.html?" + (y >= start && y <= end ? "year=" + y : "era=late"));
    return;
  }
  const csa = era === "confederate";
  if (campaigns[era] && !await loadCampaign(view,era)) return;
  const war = campaigns[era]?.api();
  if (civil(era) && !await loadCivilWar(view,era)) return;
  const period = window.usOrders.periodFor(era);
  const group = eras[era];
  const table = tables.find(t => t.era === era && t.years.includes(y) &&
    (t.battle ? slug(t.battle) === params.get("battle") : !params.has("battle")));
  if (!group || (!record && !table)) {
    view.append(el("h1", "", "U.S. orders of battle"), link("Choose a historical era", "united-states.html#periods"));
    return;
  }
  const side = war ? "United States" : csa ? "Confederate" : era === "american-civil-war" ? "Union" : "";
  const back = side && !war ? "american-civil-war.html#" + side.toLowerCase() : "united-states.html#" + era;
  const backLabel = war ? group.name : side || group.name;
  const trail = document.querySelector(".us-trail");
  if (side && !war) trail.append(link("American Civil War", "american-civil-war.html"));
  trail.append(link(backLabel, back));
  const banner = el("header", "us-heading");
  const heading = el("div");
  const caption = el("p", "dates");
  const title = el("h1");
  const related = el("nav", "us-related");
  related.setAttribute("aria-label", "Related records");
  heading.append(caption, title);
  const stars = table?.stars || flagStars(era,y);
  const flag = table?.stars || group.yearFlags?.[y] ? "flags/united-states-" + stars + ".svg" : group.flag;
  banner.append(heading, img(flag));
  view.append(banner, related);
  const returnLink = link("← " + backLabel, back);
  function header(label, date, kind, annual, study) {
    title.textContent = label;
    caption.textContent = (annual ? group.name : date) + " · " + kind;
    document.title = label + " · " + (annual ? group.name : date) + " | United States";
    related.replaceChildren(link("← " + backLabel, back));
    if (!annual) {
      const yr = record ? Number(date.slice(-4)) : y;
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

  header(table.battle ? table.battle.replace(/^Battle of /, "") + (table.kind === "return" ? " · Field return" : " OOB") : y + " Home Station MTOE",
    table.date || String(y), table.battle ? group.name : "Authorized organization", !table.battle, table.study);
  const summary = el("section", "us-summary");
  summary.append(el("h2", "", table.title), el("p", "", table.note));
  const sources = el("details", "us-returns");
  sources.append(el("summary", "", "Sources and related records"));
  for (const [text, url] of table.sources) sources.append(url ? link(text, url) : el("p", "", text));
  summary.append(sources);
  if (csa) summary.append(window.confederate.flagNotes());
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
  const combined = colonies || (period?.groups && !table.battle);
  const companies = window.civilWarCompanies;
  const formation = side && !table.battle ? (war ? war.model(y) : companies.model(csa, y)) : null;
  const campaignMarker = (code,key,name) => period.stateMarker(code,key,stars,name);
  function unitCard(name, detail, picture, context, note = detail, source, code, entry) {
    // A named establishment can supply its own illustration for the company row.
    const company = typeof picture === "string" && /-(inf|light)-co\.png$/.test(picture)
      ? (context === "Companies" && table.infantryCompany) || group.infantryCompany : null;
    if (war && (entry || code) && /^(inf|light)-co\b/.test(picture.key) && !/Marine company/i.test(name)) {
      const base = picture;
      const [arm,,id,parent] = base.key.split("-");
      const model = war.companyModel(y,base.code,arm,note,table);
      picture = companies.picture(model,{name,number:parent},id || "");
      picture.title = name;
      picture.marker = base.original;
      picture.source = source;
      picture.note = note;
      picture.total = model.total;
    }
    const preview = typeof picture === "string" ? picture : picture.preview;
    const regiment = table.regimentPages?.[name] || group.regimentPages?.[name];
    const cwLink = side && (entry || code) && !picture.formation && window.civilWarRegiments.destination(
      recordURL(era, y, table), name, picture, entry, period?.canOpenUnit(name,picture,y,table));
    if (cwLink || regiment || (colonies && code)) {
      const href = cwLink || (regiment ? regiment + "?year=" + y :
        "american-revolution/regiment.html?year=" + y + "&state=" + code + "&unit=" + encodeURIComponent(name));
      const card = link("", href, "us-unit us-regiment-link");
      card.append(img(preview), el("strong", "", name));
      if (detail) card.append(el("span", "", detail));
      const kind = {bn:"battalion",det:"detachment",corps:"corps",unit:"organization",co:period?.companyKind?.(name,picture.key)?.toLowerCase()}[picture.key?.split("-")[1]] || "regiment";
      card.append(el("small", "", cwLink ? "View " + kind : "View MTOE →"));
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
        original.download = y + "-" + slug(picture.formation ? side + " " + picture.title : name) + ".png";
        original.textContent = "Download PNG";
      } else {
        original.target = "_blank";
        original.rel = "noopener";
      }
      dialog.classList.toggle("cw-viewer", !!picture.formation);
      if (picture.formation) {
        label.textContent = side + " · " + y + " · " + name;
        const toolbar = el("div", "cw-toolbar");
        const unitMarker = link("Unit marker", picture.marker());
        if (unitMarker.protocol === "data:") {
          unitMarker.download = original.download.replace(/\.png$/, "-marker.png");
          unitMarker.title = "Download the original unit marker";
        } else {
          unitMarker.target = "_blank";
          unitMarker.rel = "noopener";
          unitMarker.title = "Open the original unit marker";
        }
        toolbar.append(label, original, unitMarker, close);
        dialog.replaceChildren(toolbar, img(src, picture.title + ". " + picture.description));
        if (picture.source) {
          const [text,url] = picture.source;
          const reference = el("details","cw-reference");
          reference.append(el("summary","",picture.total + " figures · Source and diagram notes"),
            el("p","",[picture.note,picture.description].filter(Boolean).join(" ")),
            url ? link(text,url) : el("p","",text));
          dialog.append(reference);
        }
        dialog.showModal();
        dialog.scrollTop = 0;
        return;
      }
      dialog.replaceChildren(close, label, el("p", "", context + " · " + y));
      if (note) dialog.append(el("strong", "", note));
      if (source) dialog.append(source[1] ? link(source[0], source[1], "us-unit-source") : el("p", "", source[0]));
      if (period?.returns && entry && /^(art|cav)-/.test(picture.key)) {
        const {code,key} = picture;
        const row = period.returns.match(window.usOrders.stateRoster,y,code,key,name,table);
        if (row) {
          const href = window.civilWarRegiments.destination(yearURL(era,y),row[2],{code,key:row[5]},null,true);
          dialog.append(link(row[2] + " · Annual MTOE",href,"us-unit-source"));
        }
      }
      if (csa) window.confederate.unitLinks(dialog, picture, name, y, !!table.battle);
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
  function loadStateRoster() {
    if (colonies) return window.loadRevolutionRoster(y).then(() => true, () => false);
    return new Promise(resolve => {
      const script = el("script");
      script.src = "us-orders/states/" + era + ".js";
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.head.append(script);
    });
  }
  const regimentView = side && (table.battle ? params.has("entry") : params.has("unit") || params.has("regiment"));
  const roster = !period && (!table.battle || regimentView) && group.stateUnits?.[y] ? loadStateRoster() : null;
  if (regimentView) {
    if (!period && !await roster) {
      view.append(el("p", "", "The state roster could not be loaded."), returnLink);
      return;
    }
    const stateMarker = period ? campaignMarker : await window.stateMarkers(stars);
    const board = window.civilWarRegiments.board({
      params, table, tables, y, side, csa, war, stateMarker, unitCard, related, title, caption,
      recordURL: t => recordURL(era, y, t), yearURL: yr => yearURL(era, yr)
    });
    if (board) {
      view.append(board, dialog, returnLink);
      if (location.hash === "#companies") board.querySelector("#companies")?.scrollIntoView();
      return;
    }
    view.append(el("p", "", "This regiment could not be matched to the record. Select it from the list below."));
  }
  if (period && table.battle) {
    window.usField.order(chart, table, unitCard, (key,name) => marker(era, y, key, table, name),
      csa ? window.csaFlags : window.usOrders.stateRoster.states);
    view.append(summary, chart, dialog, returnLink);
    return;
  }
  let sections = table.groups;
  if (formation) {
    if (war) {
      sections = war.annual(table,y);
    } else if (!csa) {
      sections = companies.unionAnnual(table.groups);
      sources.append(link("New York State Military Museum · Volunteer infantry company strength",
        "https://museum.dmna.ny.gov/unit-history/conflict/us-civil-war-1861-1865/civil-war-muster-rolls"));
    }
    if (!war) sources.append(link("William J. Hardee · Rifle and Light Infantry Tactics, 1861 · Platoons and sections",
      "https://www.carolana.com/NC/Civil_War/Hardees_Rifle_and_Light_Infantry_Tactics_1861.pdf#page=34"));
  }
  for (const [groupIndex,section] of sections.entries()) {
    const block = el("section", "us-command");
    const companyRow = section.diagram || (section.name === "10 infantry companies" && formation);
    if (companyRow || (group.infantryCompany && section.name === "Companies")) {
      block.id = section.diagram && section.name.includes("peace") ? "peace-companies" : "companies";
      if (!combined) related.append(link(block.id === "companies" ? "Companies ↓" : "Peace establishment ↓", "#" + block.id));
    }
    block.append(el("h3", "", section.name));
    if (companyRow) {
      block.classList.add("cw-companies");
      block.append(el("p", "", companyRow.description + (war ? war.positionNote ?? " Numbers mark positions in the model." : " Company letters and section counts are illustrative. Field returns give actual strengths.")));
    }
    const units = el("div", "us-units");
    for (const [rowIndex,[name, detail, key]] of section.units.entries()) {
      if (companyRow) {
        const letter = name.split(" ").at(-1);
        const diagram = companies.picture(companyRow, {}, letter);
        if (block.id === "peace-companies") diagram.title += " · Peace establishment";
        diagram.marker = () => marker(era,y,key).original();
        units.append(unitCard(name, "", diagram, section.name));
      } else {
        const entry = side && table.battle ? groupIndex + "." + rowIndex : null;
        units.append(unitCard(name, detail, marker(era, y, key), section.name, detail, null, null, entry));
      }
    }
    block.append(units);
    chart.append(block);
  }
  let stateNav;
  if (combined) {
    const scope = colonies ? "Continental Army and state militias" : csa ? "Confederate forces by state" :
      civil(era) ? "Union forces by origin" : "U.S. Regular Army, states and territories";
    stateNav = el("nav", "us-colonies");
    stateNav.setAttribute("aria-label", scope);
    const example = el("details", "us-returns");
    example.open = ["#companies","#peace-companies"].includes(location.hash);
    example.append(el("summary", "", y === 1775 ? "New York’s regimental establishment and company example" :
      table.title + " · " + y + " example"), summary, chart);
    const years = el("select");
    years.setAttribute("aria-label", "Home Station MTOE year");
    for (let year = group.start; year <= group.end; year++) years.add(new Option(year, year));
    years.value = y;
    years.onchange = () => {
      const target = location.hash.startsWith("#force-") ? location.hash.slice(7) : params.get("state");
      const keep = target && (period || window.revolutionForces)?.groups(Number(years.value)).has(target);
      location.assign(yearURL(era, years.value) + (keep ? "#force-" + target : ""));
    };
    if (years.length>1) related.append(years);
    view.append(el("h2", "", scope), stateNav, example, dialog);
  } else {
    view.append(summary, chart, dialog);
  }
  if (!table.battle) {
    if (group.stateUnits?.[y]) {
      const states = el("section", "us-field us-states");
      states.id = "state-regiments";
      states.append(el("h2", "", (combined ? "Unit roster · " : war ? "Regular Army and state units · " : "State regiments · ") + y));
      related.append(link((combined ? "Unit roster (" : "State regiments (") + group.stateUnits[y] + " records) ↓", "#state-regiments"));
      view.append(states);
      if (period) {
        window.showForceRoster(states, stateNav, period.groups(y), unitCard, campaignMarker, period, flag);
      } else {
        roster.then(loaded => {
          if (loaded && colonies) window.showForceRoster(states, stateNav, window.revolutionForces.groups(y), unitCard, (code,key) =>
            "american-revolution/markers/" + code + "-" + key + ".png");
          else if (loaded) window.showStateUnits(states, y, flagStars(era, y), unitCard);
          else states.append(el("p", "", "The state roster could not be loaded."));
        });
      }
    }
    const records = recordsFor(era, y);
    const field = el("section", "us-field");
    if (records.battles.length || records.returns.length) {
      field.id = "field-records";
      if (group.stateUnits) related.append(link("Field records ↓", "#field-records"));
      field.append(el("h2", "", "Field records · " + y));
      for (const b of records.battles) field.append(link(b.date + " · " + b.title + (b.kind === "return" ? " · Field return" : " OOB"), b.href));
      for (const r of records.returns) field.append(link(r.date + " · " + r.title + " return", orderURL(r.id)));
      view.append(field);
    }
    // The Korean division boards are snapshots from November 1951 and July 1953.
    const rosterYear = era === "korea" && (y === 1950 || y === 1952) ? y + 1 : y;
    const dated = divisionsIn(era, rosterYear);
    if (dated.length) {
      const jump = link((rosterYear === y ? "" : rosterYear + " ") + "Division records (" + dated.length + ") ↓", "#divisions");
      related.append(jump);
      const collection = el("section", "us-field");
      collection.id = "divisions";
      collection.append(el("h2", "", (rosterYear === y ? "Division and brigade records" : "Division charts for comparison") + " · " + rosterYear));
      const cards = el("div", "us-cards");
      for (const [name, path, pic, dates] of dated) {
        cards.append(card(name, dates, "", "US%20Divisions/" + path, "US%20Divisions/" + pic));
      }
      collection.append(cards);
      view.append(collection);
    }
    if (divisions[era] && era !== "wwii" && era !== "korea") related.append(link("All division records", "US%20Divisions/index.html#" + era));
  }
  view.append(returnLink);
  if (era === "wwii") wwiiLinks(related);
  if (era === "korea") koreaLinks(related);
  if ((era === "wwii" && (!table.battle || table.battle === "Normandy")) ||
      (era === "korea" && (!table.battle || table.battle === "Inchon"))) {
    // Both eras share the same organization layout and single-image popup.
    function branches(section, id, description) {
      const detail = el("div", "wwii-detail");
      detail.id = id;
      const grid = el("div", "wwii-branches");
      if (description) detail.append(el("p", "wwii-description", description));
      detail.append(grid);
      section.append(detail);
      return grid;
    }
    function diagram(block, { label, src, title, note, reference }) {
      const row = link("", src, "wwii-company");
      row.setAttribute("aria-label", title);
      row.setAttribute("aria-haspopup", "dialog");
      const caption = el("span", "", label);
      if (note) caption.append(el("br"), el("small", "", note));
      row.append(img(src), caption);
      row.onclick = event => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        const toolbar = el("div", "cw-toolbar");
        const heading = el("h3", "", title);
        heading.id = "us-marker-title";
        const original = link("Open PNG", src);
        original.target = "_blank";
        original.rel = "noopener";
        toolbar.append(heading);
        if (reference) toolbar.append(link(...reference));
        toolbar.append(original, close);
        const image = img(src, title);
        image.loading = "eager";
        dialog.classList.add("cw-viewer");
        dialog.replaceChildren(toolbar, image);
        dialog.showModal();
        dialog.scrollTop = 0;
      };
      block.append(row);
    }
    await loadScripts(["us-orders/" + era]);
    window[era + "Charts"]({ y, table, chart, summary, sources, related, el, link, diagram, branches });
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
  }
  if (formation && ["#companies","#peace-companies"].includes(location.hash)) chart.querySelector(location.hash)?.scrollIntoView();
})();
