// The annual record loads just its own era. Markers remain usable from file://.
(() => {
  "use strict";

  function element(tag, text, cls) {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (cls) node.className = cls;
    return node;
  }

  // Match the existing 600 px period markers without storing a PNG for every
  // combination of regiment, state and flag. Draw only the groups opened.
  function periodMarker(flag, pixels, state, arm, size, number) {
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
    text("US", 144, 91, 105, 230);
    const bars = { reg: 3, bn: 2, co: 1 }[size];
    for (let i = 0; i < bars; i++) {
      const x = 300 + (i - (bars - 1) / 2) * 44;
      line(x, 219, x, 315, 20);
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
    if (number) text(number, 49, 551, number.length > 2 ? 48 : 83, 90);
    text(state, 550, 551, 59, 90);
    return canvas.toDataURL();
  }

  window.showStateUnits = async (container, year, stars, unitCard, stateNav) => {
    const { states, note, sources, flags } = window.usOrders.stateRoster;
    const groups = Object.entries(states).map(([code, { name, units }]) => ({
      code, name, units: units.filter(([first, last]) => first <= year && year <= last)
    })).filter(group => group.units.length);
    const types = new Set(groups.flatMap(g => g.units.map(unit => unit[3])));
    const flag = new Image();
    if (flags) {
      flag.src = flags[stars];
      await flag.decode();
    }
    // Filtering a large state should not re-encode hundreds of full-size PNGs.
    const markers = new Map();
    function marker(code, key) {
      const id = code + "-" + key;
      if (!flags) return "american-revolution/markers/" + id + ".png";
      if (!markers.has(id)) {
        const draw = pixels => periodMarker(flag, pixels, code, ...key.split("-"));
        markers.set(id, { preview: draw(200), original: () => draw(600) });
      }
      return markers.get(id);
    }
    const controls = element("div", "", "us-controls");
    function selector(label) {
      const box = element("select");
      box.setAttribute("aria-label", label);
      box.add(new Option(label, ""));
      controls.append(box);
      return box;
    }
    const state = selector("All states");
    for (const g of groups) state.add(new Option(g.name + " (" + g.units.length + ")", g.code));
    const requested = new URLSearchParams(location.search).get("state");
    if (groups.some(g => g.code === requested)) state.value = requested;
    if (stateNav) {
      for (const {code, name, units} of groups) {
        const link = element("a");
        link.href = "?era=american-revolution&year=" + year + "&state=" + code + "#state-regiments";
        const flag = element("img");
        flag.src = "american-revolution/flags/" + code.toLowerCase() +
          ({ CT: ".jpg", MD: ".png" }[code] || ".svg");
        flag.alt = "";
        link.append(flag, element("strong", name), element("small", units.length + (units.length === 1 ? " unit" : " units")));
        stateNav.append(link);
      }
    }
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
      if (stateNav) {
        for (const link of stateNav.children) {
          if (new URL(link.href).searchParams.get("state") === state.value) link.setAttribute("aria-current", "true");
          else link.removeAttribute("aria-current");
        }
      }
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
          for (const [, , title, type, detail, key, ref] of matches) {
            grid.append(unitCard(title, type, marker(code, key), name + " · " + type, detail, sources[ref], code));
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
        count + (count === 1 ? " record" : " records") + (stateNav
          ? " · Select a unit to see its organization and company diagrams."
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
