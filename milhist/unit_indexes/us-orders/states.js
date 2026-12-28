// The annual record loads just its own era. Markers remain usable from file://.
(() => {
  "use strict";

  // Load in order from disk as well as over HTTP. The final script registers
  // each unit with its Continental or state formation.
  window.loadRevolutionRoster = (year) => Promise.all([
    "us-orders/states/american-revolution.js",
    ...(year === 1775 ? ["american-revolution/1775-carolinas.js", "american-revolution/1775-new-england.js"] : []),
    ...["dragoon-regiments","dragoon-legions","dragoon-states","cavalry",
        "artillery-continental","artillery-states","forces"].map(name => "american-revolution/" + name + ".js")
  ].map(path => new Promise((resolve,reject) => {
    const script = document.createElement("script");
    script.async = false;
    script.src = path;
    script.onload = resolve;
    script.onerror = reject;
    document.head.append(script);
  }))).then(() => {
    if (year === 1775) window.revolutionForces.registerAttachments();
  });

  function element(tag, text, cls) {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (cls) node.className = cls;
    return node;
  }

  // Match the existing 600 px period markers without storing a PNG for every
  // combination of regiment, state and flag. Draw only the groups opened.
  function periodMarker(flag, originFlag, pixels, state, arm, size, number, parent) {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = pixels;
    const c = canvas.getContext("2d", { alpha: false, willReadFrequently: true });
    c.scale(pixels / 600, pixels / 600);
    const text = (value, x, y, font, max, fill = "white") => {
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.font = "bold " + font + "px Arial";
      c.fillStyle = fill;
      c.fillText(value, x, y, max);
    };
    const line = (x, y, x2, y2, width = 16) => {
      c.lineWidth = width;
      c.beginPath();
      c.moveTo(x, y);
      c.lineTo(x2, y2);
      c.stroke();
    };
    c.fillStyle = "#30358d";
    c.fillRect(0, 0, 600, 600);
    const ratio = flag.naturalWidth / flag.naturalHeight;
    const w = Math.min(286, 155 * ratio);
    const h = w / ratio;
    c.fillStyle = "rgba(255,255,255,.55)";
    c.fillRect(438 - w / 2, 90 - h / 2, w + 4, h + 4);
    c.drawImage(flag, 440 - w / 2, 92 - h / 2, w, h);
    const early = Number(flag.dataset.stars) <= 29;
    const federal = state === "US" || state === "USV";
    if (originFlag) {
      const ratio = originFlag.naturalWidth / originFlag.naturalHeight;
      const width = Math.min(194,111*ratio);
      c.drawImage(originFlag,144-width/2,69-width/ratio/2,width,width/ratio);
      text(state,144,164,64,194);
    } else {
      text(early || federal ? state : "US", 144, 91, 105, 230);
    }
    const bars = { reg: 3, bn: 2, co: 1 }[size];
    for (let i = 0; i < bars; i++) {
      const x = 300 + (i - (bars - 1) / 2) * 44;
      line(x, 219, x, 315, 20);
    }
    if (size === "bde" || size === "div" || size === "corps") {
      const crosses = {bde:1,div:2,corps:3}[size];
      for (let i=0; i<crosses; i++) {
        const x = 300 + (i-(crosses-1)/2)*120;
        line(x-44,219,x+44,307,18);
        line(x-44,307,x+44,219,18);
      }
    }
    c.fillStyle = "#88d6f1";
    c.fillRect(106, 336, 388, 247);
    c.lineWidth = 15;
    c.strokeRect(106, 336, 388, 247);
    if (arm === "inf" || arm === "light") {
      line(106, 336, 494, 583);
      line(106, 583, 494, 336);
    }
    if (arm === "light") line(300, 342, 300, 579, 13);
    if (arm === "cav") line(106, 583, 494, 336);
    if (arm === "art") {
      c.fillStyle = "black";
      c.beginPath();
      c.arc(300, 459, 57, 0, 2 * Math.PI);
      c.fill();
    }
    if (arm === "eng") {
      line(192, 400, 192, 581, 19);
      line(408, 400, 408, 581, 19);
      line(192, 409, 408, 409, 19);
      line(300, 415, 300, 581, 19);
    }
    if (arm === "mixed") text("• • •", 300, 467, 86, 250, "black");
    if (arm === "nav") text("NAV",300,463,84,290,"black");
    if (arm === "hq") text("HQ",300,463,100,290,"black");
    if (arm === "med") {
      line(300,342,300,578,25);
      line(112,459,488,459,25);
    }
    if (arm === "sig") {
      line(106,570,330,415,18);
      line(330,410,270,505,18);
      line(270,500,494,350,18);
    }
    if (arm === "wagon") text("WGN",300,463,94,300,"black");
    if (arm === "aero") text("AERO",300,463,94,300,"black");
    if (number) text(number, 49, 551, number.length > 2 ? 48 : 83, 90);
    const sideLabel = early || originFlag || federal ? parent : state;
    if (sideLabel) text(sideLabel, 550, 551, 59, 90);
    return canvas.toDataURL();
  }

  const originImages = new WeakMap();
  window.stateMarkers = async (stars, originFlags = {}, flags = window.usOrders.stateRoster.flags) => {
    if (!flags) return (code,key) => "american-revolution/markers/" + code + "-" + key + ".png";
    const flag = new Image();
    flag.dataset.stars = stars;
    flag.src = flags[stars];
    if (!originImages.has(originFlags)) {
      const images = {};
      for (const code of Object.keys(originFlags)) {
        images[code] = new Image();
        images[code].src = originFlags[code];
      }
      originImages.set(originFlags,images);
    }
    const images = originImages.get(originFlags);
    const exportSize = stars <= 29 || Object.keys(images).length ? 1500 : 600;
    await Promise.all([flag,...Object.values(images)].map(image=>image.decode()));
    // Filtering a large state should not re-encode hundreds of full-size PNGs.
    const markers = new Map();
    return (code, key) => {
      const id = code + "-" + key;
      if (!markers.has(id)) {
        const draw = pixels => periodMarker(flag, images[code], pixels, code, ...key.split("-"));
        markers.set(id, { code, key, preview: draw(200), original: () => draw(exportSize) });
      }
      return markers.get(id);
    };
  };
  window.campaignGroups = year => {
    const forces = new Map();
    const rank = ({row}) => /^(cav|art|mixed)-/.test(row[5]) ? 0 : 1;
    for (const [code,state] of Object.entries(window.usOrders.stateRoster.states)) {
      const units = state.units.filter(([a,b]) => a <= year && year <= b)
        .map(row => ({code,origin:code,row})).sort((a,b) => rank(a)-rank(b));
      if (units.length) forces.set(code,{id:code,name:state.name,units});
    }
    return forces;
  };

  // Jump cards open a command's entire roster, including all its arms.
  window.showForceRoster = (container, nav, forces, unitCard, marker, period, nationalFlag) => {
    const roster = window.usOrders.stateRoster;
    const types = {inf:"Infantry",light:"Light infantry",guard:"Guards",cav:"Cavalry",mixed:"Legion",art:"Artillery",eng:"Engineers"};
    const query = new URLSearchParams(location.search);
    const requested = location.hash.startsWith("#force-") ? location.hash.slice(7) : query.get("state");
    const selected = forces.has(requested) ? requested : forces.has("US") ? "US" : forces.keys().next().value;
    container.append(element("p",roster.note));
    for (const {id,name,units} of forces.values()) {
      const group = element("details", "", "us-state");
      group.id = "force-" + id;
      const link = element("a");
      link.href = "#" + group.id;
      const flag = element("img");
      flag.alt = "";
      if (period) {
        flag.src = id === "US" ? nationalFlag : period.originFlags[id];
        if (id !== "US") flag.title = period.flagTitle?.(id) || "Present-day flag for " + name.replace(" Territory","");
      } else {
        flag.src = id === "US" ? "flags/united-states-13.png" : "american-revolution/flags/" + id.toLowerCase() +
          ({ CT: ".jpg", MD: ".png" }[id] || ".svg");
      }
      link.append(flag, element("strong",name), element("small",units.length + (units.length === 1 ? " unit" : " units")));
      nav.append(link);
      const summary = element("summary",name);
      summary.append(element("span",String(units.length)));
      const grid = element("div","","us-units");
      function populate() {
        if (!group.open || grid.childElementCount) return;
        for (const {code,row,origin} of units) {
          const [,,title,service,detail,key,ref] = row;
          const kind = types[key.split("-")[0]];
          const label = id === "US" ? origin === "US" ? "" : roster.states[origin].name : service;
          const subtitle = period ? period.subtitle(row,kind) : [kind,label].filter(Boolean).join(" · ");
          const note = period?.unitNote ? period.unitNote(row) : detail;
          grid.append(unitCard(title,subtitle,marker(origin,key,title),name,note,roster.sources[ref],code));
        }
      }
      group.append(summary,grid);
      group.ontoggle = populate;
      group.open = id === selected;
      populate();
      link.onclick = () => { group.open = true; populate(); };
      container.append(group);
    }
    // Existing state bookmarks still lead to an open roster without hiding
    // any other command. Wait until all the jump targets exist before scrolling.
    const jump = () => {
      const target = location.hash.startsWith("#force-") ? document.getElementById(location.hash.slice(1)) :
        location.hash === "#state-regiments" && requested ? document.getElementById("force-" + selected) :
        document.getElementById(location.hash.slice(1));
      if (target?.classList.contains("us-state")) target.open = true;
      for (const link of nav.children) {
        if (link.hash === "#" + target?.id) link.setAttribute("aria-current","location");
        else link.removeAttribute("aria-current");
      }
      target?.scrollIntoView();
    };
    window.addEventListener("hashchange",jump);
    if (location.hash) requestAnimationFrame(jump);
  };

  window.showStateUnits = async (container, year, stars, unitCard, stateMarker) => {
    const { states, note, sources } = window.usOrders.stateRoster;
    const groups = Object.entries(states).map(([code, { name, units }]) => ({
      code, name, units: units.filter(([first, last]) => first <= year && year <= last)
    })).filter(group => group.units.length);
    const types = new Set(groups.flatMap(g => g.units.map(unit => unit[3])));
    const marker = stateMarker || await window.stateMarkers(stars);
    const controls = element("div", "", "us-controls");
    function selector(label) {
      const box = element("select");
      box.setAttribute("aria-label", label);
      box.add(new Option(label, ""));
      controls.append(box);
      return box;
    }
    const state = selector(states.US ? "All origins" : "All states");
    for (const g of groups) state.add(new Option(g.name + " (" + g.units.length + ")", g.code));
    const requested = new URLSearchParams(location.search).get("state");
    if (groups.some(g => g.code === requested)) state.value = requested;
    const service = selector("All services");
    for (const t of [...types].sort()) service.add(new Option(t, t));
    service.hidden = types.size < 2;
    const search = element("input");
    search.type = "search";
    search.placeholder = "Find a regiment or county";
    search.setAttribute("aria-label", "Find a regiment or county");
    const reset = element("button", "Reset");
    reset.type = "button";
    controls.append(search, reset);
    const status = element("p", "", "us-state-count");
    status.setAttribute("role", "status");
    const list = element("div");
    container.append(element("p", note), controls, status, list);

    function draw() {
      const query = search.value.toLowerCase().trim().split(/\s+/);
      list.replaceChildren();
      let count = 0;
      for (const { code, name, units } of groups) {
        if (state.value && code !== state.value) continue;
        const matches = units.filter(([, , title, type, detail]) => {
          if (service.value && service.value !== type) return false;
          const text = [name, code, title, type, detail].join(" ").toLowerCase();
          return query.every(word => text.includes(word));
        });
        if (!matches.length) continue;
        const group = element("details", "", "us-state");
        const summary = element("summary", name);
        summary.append(element("span", String(matches.length)));
        const grid = element("div", "", "us-units");
        function populate() {
          if (!group.open || grid.childElementCount) return;
          for (const [, , title, type, detail, key, ref,,,mustered] of matches) {
            const note = mustered ? detail + " " + mustered + " men at muster." : detail;
            grid.append(unitCard(title, type, marker(code, key), name + " · " + type, note, sources[ref], code));
          }
        }
        group.append(summary, grid);
        group.ontoggle = populate;
        group.open = count === 0;
        populate();
        list.append(group);
        count += matches.length;
      }
      status.textContent = count === 0 ? "No matching units. Try a different name or reset the filters." :
        count + (count === 1 ? " record" : " records") + (states.US || (year >= 1861 && year <= 1865) ? " · Select a regiment to see its companies."
          : " · Select a unit for its marker and source.");
    }
    state.onchange = service.onchange = draw;
    search.oninput = draw;
    reset.onclick = () => {
      state.value = service.value = search.value = "";
      draw();
    };
    draw();
    if (location.hash === "#state-regiments" || location.hash === "#field-records") {
      document.querySelector(location.hash)?.scrollIntoView();
    }
  };
})();
