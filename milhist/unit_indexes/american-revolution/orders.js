(() => {
  const panel = document.getElementById("revolution-orders");
  const folder = "american-revolution/";
  let loaded = false;

  // Keep the other period cards light. A script also works when opened directly from disk.
  function loadOrders() {
    if (loaded || !panel) return;
    loaded = true;
    const scripts = ["rosters.js","artillery-links.js","war-links.js","1775-figures.js","1775-company.js"];
    const files = scripts.map(path => new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.async = false;
      script.src = folder + path;
      script.onload = resolve;
      script.onerror = reject;
      document.head.append(script);
    }));
    Promise.all([...files, window.loadRevolutionRoster()]).then(() => window.company1775.ready).then(() => showOrders(window.revolutionOrders), () => {
      panel.textContent = "The roster files could not be loaded.";
    });
  }
  loadOrders();

  function showOrders({ flags, rosters }) {
    const $ = selector => panel.querySelector(selector);
    const make = (tag, style, text) => {
      const node = document.createElement(tag);
      if (style) node.className = style;
      if (text) node.textContent = text;
      return node;
    };
    const link = (label, href) => {
      const a = make("a", "", label);
      a.href = href;
      return a;
    };
    const markerPath = key => folder + "markers/" + key + ".png";
    // Combined returns and county names such as "Chester Co" keep their own markers.
    function companyDiagram(group,[name,detail,key]) {
      if (/-(inf|light|guard)-co$/.test(key) && /\bcompany\b|^1 Co,/i.test(name))
        return window.usOrders.eras["american-revolution"].infantryCompany;
      // These small field detachments have equipment returns but no company
      // designation. Exclude captured ordnance and army-wide inventories.
      if (key !== "US-art-unit" || !["Artillery","Maxwell’s Brigade"].includes(group.name)) return null;
      const count = /^([2-7]) (?:guns$|(?:× )?\d+-pounders\b)/i.exec(name);
      if (!count) return null;
      const guns = Number(count[1]);
      const men = /^(\d+)(?: men)?$/.exec(detail);
      const roles = men ? {Personnel:Number(men[1])} : /^Cpt\./.test(detail) ? {Captain:1} : {};
      const spec = {name:current.title,title:name,arm:"art",number:"",parent:"US",guns,roles,
        lines:[current.date,group.name,detail].filter(Boolean)};
      const caption = "The return gives " + guns + " guns. " +
        (men ? "The crew assignments and platoon layout are illustrative." : "Crew strength is unknown. The platoon layout is illustrative.");
      return {src:window.company1775.draw(spec,108),original:()=>window.company1775.draw(spec,1500),
        alt:[current.title,name,detail,caption].filter(Boolean).join(" · "),caption};
    }
    const codes = key => key.split("-")[0].match(/../g);
    const origin = key => codes(key).map(code => flags[code]?.name || "American forces").join(" and ");
    const yearOf = roster => roster.date.slice(-4);
    const local = location.protocol === "file:";
    function sourceFile(roster, page) {
      const label = roster.file + (page ? " · PDF page " + page : "");
      if (!local) return label;
      const file = "file:///Y:/Wargaming/Force%20Structure/Nafziger/1700-1799/" + encodeURIComponent(roster.file);
      const a = link(label, file + (page ? "#page=" + page : ""));
      a.target = "_blank";
      a.rel = "noopener";
      a.title = "Open the original in the Nafziger folder on Y:";
      return a;
    }
    const searchText = s => s.toLowerCase().replace(/['’.,]/g, "").trim();
    const requested = new URLSearchParams(location.search).get("order");
    let current = rosters.find(r => r.id === requested) || rosters.find(r => r.id === "31-january-1778-valley-forge");
    let matches = [];

    panel.innerHTML = `<details class="oob-key oob-search">
    <summary>Search all ${rosters.length} Nafziger rosters</summary>
    <div class="oob-controls">
      <label>Year<select id="order-year"><option value="">All years</option></select></label>
      <label>Battle or return<select id="order-list"></select></label>
      <label>Battle, unit or commander<input type="search" placeholder="1st Pennsylvania" id="order-search"></label>
    </div>
    </details>
    <div class="oob-links">
      <span id="order-count" role="status"></span>
      <button type="button" class="oob-clear" hidden>Clear search</button>
      <div>
        <button type="button" class="oob-prev" aria-label="Previous roster">← Previous</button>
        <button type="button" class="oob-next" aria-label="Next roster">Next →</button>
      </div>
    </div>
    <details class="oob-key">
      <summary>How to read the markers and returns</summary>
      <p>Choose View MTOE to see a unit’s organization. Select a company or troop to enlarge its diagram. Other cards open the marker and source page. Three bars mark a regiment, two a battalion and one a company, troop or battery. An X above the symbol marks a brigade. DET marks a detachment.</p>
      <p>Individual infantry companies use an example from the <a href="us-orders.html?era=american-revolution&amp;year=1776#companies">1776 establishment</a>. The figures in each return give the strength reported for that unit.</p>
      <div class="oob-examples">
        <span><img loading="lazy" src="american-revolution/markers/US-inf-co.png" alt="One bar">Company</span>
        <span><img loading="lazy" src="american-revolution/markers/US-cav-co.png" alt="One bar over a diagonal">Cavalry troop</span>
        <span><img loading="lazy" src="american-revolution/markers/US-inf-bn.png" alt="Two bars">Battalion</span>
        <span><img loading="lazy" src="american-revolution/markers/US-inf-reg.png" alt="Three bars">Regiment</span>
        <span><img loading="lazy" src="american-revolution/markers/US-inf-bde.png" alt="An X above the rectangle">Brigade</span>
      </div>
      <p>The 13-star U.S. flag appears at upper right on every marker. The flags at upper left show the unit’s origins. A ring of stars at upper left means the origin is unclear.</p>
      <p>Inside the rectangle, crossed lines mark infantry, an extra vertical line indicates rifles or light infantry, a single diagonal marks mounted troops and a dot marks artillery. Three dots indicate mixed or unspecified troops.</p>
      <p>Read four figures in order as officers, noncommissioned officers, staff officers and rank and file present under arms. The roster keeps incomplete figures as printed. A brigade return covers the formation as a whole. A missing return does not imply zero strength.</p>
      <p>George F. Nafziger compiled the source PDFs in the 1700–1799 collection. Many army returns draw on Charles H. Lesser’s <cite>The Sinews of Independence</cite>. The cards follow the American entries, including detachments and repeated names. Spellings and dates have been standardized where possible.</p>
    </details>
    <details class="oob-key">
      <summary>Colony flags and historical sources</summary>
      <p>Flags identify places of origin. Some colonies lacked a common flag, so the markers also use period militia, naval and regimental designs. They do not establish which color each unit carried. A marker can show several origins. Vermont appears separately for the Green Mountain units.</p>
      <p>For example, the <a href="https://msa.maryland.gov/megafile/msa/speccol/sc3500/sc3520/017800/017809/html/17809bio.html">German Battalion</a> recruited in both Maryland and Pennsylvania. Its marker shows both flags.</p>
      <p>Pennsylvania <a href="https://www.pa.gov/content/dam/copapwp-pagov/en/dgs/documents/siteassets/the-pennsylvania-manual/vol%20121%20-%20entire%20manual.pdf#page=21">authorized its first state flag in 1799</a>. The Pennsylvania Associators flag represents Pennsylvania on these cards.</p>
      <div id="order-flags"></div>
    </details>
    <div id="order-chart"></div>
    <dialog aria-labelledby="marker-name">
      <form method="dialog"><button aria-label="Close unit marker">Close ×</button></form>
      <div id="marker-details"></div>
    </dialog>`;

    const year = $("#order-year"), list = $("#order-list"), search = $("#order-search");
    const tools = $(".oob-search");
    tools.open = new URLSearchParams(location.search).has("browse");
    const chart = $("#order-chart"), dialog = $("dialog");
    for (const y of new Set(rosters.map(yearOf))) year.add(new Option(y, y));

    function flagCredit(code, full) {
      const flag = flags[code];
      const row = make("div", "oob-credit");
      if (!flag) {
        row.append(make("span", "", "The source does not establish a single colony of origin."));
        return row;
      }
      const img = make("img");
      img.src = folder + "flags/" + flag.file;
      img.alt = flag.title;
      img.loading = "lazy";
      const credit = make("div");
      credit.append(make("strong", "", flag.name + " · "), link(flag.title, flag.url));
      if (full || flag.regimentUrl) credit.append(make("p", "", flag.note));
      if (flag.regimentUrl) credit.append(link("View the 1st Pennsylvania Regiment’s Domari Nolo color", flag.regimentUrl));
      const source = make("small");
      source.append(link(flag.credit, flag.imageUrl));
      if (flag.licenseUrl) source.append(" · ", link("License", flag.licenseUrl));
      credit.append(source);
      row.append(img, credit);
      return row;
    }
    for (const code of Object.keys(flags)) $("#order-flags").append(flagCredit(code, true));

    function enlarge(group, [name, detail, key, page], company) {
      const img = make("img", "oob-large");
      img.src = company?.original?.() || company?.src || markerPath(key);
      img.alt = company?.alt || name + " · " + origin(key);
      const h = make("h3", "", name);
      h.id = "marker-name";
      const save = link(local && !company?.original ? "Open original PNG" : "Download PNG", img.src);
      if (company?.original) {
        save.download = current.id + "-" + name.replace(/[^A-Za-z0-9]+/g, "-") + ".png";
      } else if (local) {
        save.target = "_blank";
        save.rel = "noopener";
      } else {
        save.download = company ? company.src.split("/").pop() : name.replace(/[^A-Za-z0-9]+/g, "-") + ".png";
      }
      const content = $("#marker-details");
      content.replaceChildren(h, make("p", "", [group.parent, group.name, current.date].filter(Boolean).join(" · ")));
      if (detail) content.append(make("strong", "", detail));
      const source = make("p", "oob-source");
      source.append(sourceFile(current, page));
      if (company) content.append(make("p", "oob-note", company.caption));
      content.append(img, save);
      if (company) {
        const unitMarker = link("Open unit marker", markerPath(key));
        unitMarker.target = "_blank";
        unitMarker.rel = "noopener";
        content.append(" · ", unitMarker);
      }
      content.append(source);
      for (const code of codes(key)) content.append(flagCredit(code, false));
      dialog.showModal();
      dialog.scrollTop = 0;
    }
    dialog.addEventListener("click", e => {
      if (e.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      if (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom) dialog.close();
    });

    // Keep Nafziger’s printed wording on the card. Only route definite matches.
    function homeStation1775(name, key) {
      let state = key.slice(0, 2);
      let title;
      if (key === "MA-inf-reg") {
        const commander = name.replace(/ Massachusetts Regiment$/, "").replace(/’s?$/, "");
        const aliases = {
          Thomas: "Bailey", Heath: "Greaton", Fellow: "Fellows", Doolitlte: "Doolittle",
          "J. Brewer": "Jonathan Brewer", "D. Brewer": "David Brewer", "Sargen’ts": "Sargent",
          Witcomb: "Whitcomb", Gardener: "Gardner", Frey: "Frye"
        };
        const colonel = aliases[commander] || commander;
        if (["Bailey","Bridge","Cotton","Danielson","David Brewer","Doolittle","Fellows","Frye",
          "Gardner","Gerrish","Glover","Greaton","Jonathan Brewer","Learned","Little","Mansfield",
          "Nixon","Paterson","Phinney","Prescott","Read","Sargent","Scammon","Walker","Ward",
          "Whitcomb","Woodbridge"].includes(colonel)) title = colonel + (colonel.endsWith("s") ? "’ Regiment" : "’s Regiment");
      } else if (key === "MACT-inf-reg-8") {
        state = "CT";
        title = "8th Connecticut Regiment";
      } else if (state === "CT" && name === "Putnam Connecticut Regiment") {
        title = "3rd Connecticut Regiment";
      } else if (state === "NH" && name === "Stark New Hampshire Regiment") {
        title = "1st New Hampshire Regiment";
      } else if (state === "NH" && name === "Reed New Hampshire Regiment") {
        title = "3rd New Hampshire Regiment";
      } else if (state === "RI" && /^RI-inf-reg-[123]$/.test(key)) {
        title = ["Varnum", "Hitchcock", "Church"][Number(key.at(-1)) - 1] + "’s Regiment";
      } else if (/^(CT|NH|NC)-inf-reg-[1-8]$/.test(key) || key === "PA-light-reg" || key === "VA-inf-bn") {
        title = name;
      } else if (key === "VA-inf-reg-2") {
        title = "2nd Virginia Regiment";
      }
      if (!title) return "";
      return folder + "regiment.html?year=1775&state=" + state + "&unit=" + encodeURIComponent(title) +
        "&order=" + encodeURIComponent(current.id) + "&entry=" + encodeURIComponent(name);
    }

    function unitCard(group, row) {
      const [name, detail, key] = row;
      const regiment = window.usOrders.eras["american-revolution"].regimentPages[name];
      let href = regiment ? regiment + "?year=" + yearOf(current) + "&order=" + encodeURIComponent(current.id)
        : yearOf(current) === "1775" && homeStation1775(name, key);
      if (!href && (yearOf(current) !== "1775" || key.includes("-art-"))) {
        const target = window.warLinks.lookup(Number(yearOf(current)), row, current.date);
        if (target) {
          const original = current.groups.find(g => g.units.includes(row));
          href = folder + "regiment.html?" + new URLSearchParams({
            year: yearOf(current), state: target.code, unit: target.title, order: current.id,
            entry: name, group: current.groups.indexOf(original), row: original.units.indexOf(row)
          });
        }
      }
      if (href) {
        const card = link("", href);
        card.className = "oob-unit us-regiment-link";
        const marker = make("img");
        marker.src = markerPath(key);
        marker.alt = origin(key);
        marker.loading = "lazy";
        card.append(marker, make("strong", "", name));
        if (detail) card.append(make("span", "", detail));
        card.append(make("small", "", "View MTOE →"));
        return card;
      }
      const company = companyDiagram(group,row);
      const btn = make("button", "oob-unit");
      btn.type = "button";
      btn.title = origin(key) + " · " + (company?.caption || "Enlarge marker");
      btn.setAttribute("aria-haspopup", "dialog");
      const img = make("img");
      img.alt = origin(key);
      img.src = company?.src || markerPath(key);
      img.loading = "lazy";
      btn.append(img, make("strong", "", name));
      if (detail) btn.append(make("span", "", detail));
      btn.addEventListener("click", () => enlarge(group, row, company));
      return btn;
    }

    function render() {
      const index = matches.findIndex(m => m.roster === current);
      $(".oob-prev").disabled = index <= 0;
      $(".oob-next").disabled = index < 0 || index === matches.length - 1;
      $(".oob-clear").hidden = !search.value;
      list.disabled = !matches.length;
      chart.replaceChildren();
      if (index < 0) {
        $("#order-count").textContent = "No matching rosters";
        chart.append(make("p", "", "Try all years, a surname or a shorter unit name."));
        return;
      }
      list.value = current.id;
      panel.dispatchEvent(new CustomEvent("rosterchange", { detail: current }));
      const { groups } = matches[index];
      const count = groups.reduce((n, g) => n + g.units.length, 0);
      $("#order-count").textContent = "Roster " + (index + 1) + " of " + matches.length + " · " + count + (count === 1 ? " entry" : " entries");
      if (current.commander) chart.append(make("p", "oob-commander", current.commander));
      const source = make("div", "oob-source");
      source.append(link("Link to this roster", "?order=" + current.id), " · ", sourceFile(current));
      chart.append(source);
      if (current.note) {
        const note = make("p", "oob-note", current.note);
        if (current.reference) note.append(" ", link("Command history", current.reference));
        chart.append(note);
      }
      let parent = "";
      for (const g of groups) {
        if (parent !== g.parent && g.parent) chart.append(make("h4", "oob-parent", g.parent));
        parent = g.parent;
        const section = make("section", "oob-group");
        const header = make("h4", "", g.name);
        if (g.detail) header.append(make("span", "", g.detail));
        const grid = make("div", "oob-grid");
        for (const row of g.units) grid.append(unitCard(g, row));
        section.append(header, grid);
        chart.append(section);
      }
      const back = make("button", "oob-back", "↑ Choose another roster");
      back.type = "button";
      back.onclick = () => { tools.open = true; panel.scrollIntoView(); list.focus({ preventScroll: true }); };
      chart.append(back);
    }

    function filter() {
      const query = searchText(search.value);
      matches = [];
      list.replaceChildren();
      for (const r of rosters) {
        if (year.value && yearOf(r) !== year.value) continue;
        const all = !query || searchText(r.title + " " + r.commander).includes(query);
        const groups = all ? r.groups : r.groups.map(g => {
          if (searchText([g.parent, g.name, g.detail].join(" ")).includes(query)) return g;
          const units = g.units.filter(row => {
            const [name, detail, key] = row;
            const mounted = key.includes("-cav-") || window.revolutionCavalry.lookup(Number(yearOf(r)), row) ||
              (yearOf(r) === "1776" && /^3rd South Carolina Regiment/.test(name));
            return searchText([name, detail, origin(key), mounted ? "cavalry" : "", key.includes("-art-") ? "artillery" : ""].join(" ")).includes(query);
          });
          return { ...g, units };
        }).filter(g => g.units.length);
        if (!groups.length) continue;
        matches.push({ roster: r, groups });
        list.add(new Option(r.date + " · " + r.title, r.id));
      }
      if (matches.length && !matches.some(m => m.roster === current)) current = matches[0].roster;
      render();
    }

    search.addEventListener("input", filter);
    $(".oob-clear").onclick = () => { search.value = ""; filter(); tools.open = true; search.focus(); };
    year.onchange = filter;
    list.onchange = () => { current = matches[list.selectedIndex].roster; render(); };
    $(".oob-prev").onclick = () => { current = matches[list.selectedIndex - 1].roster; render(); };
    $(".oob-next").onclick = () => { current = matches[list.selectedIndex + 1].roster; render(); };
    filter();
  }
})();
