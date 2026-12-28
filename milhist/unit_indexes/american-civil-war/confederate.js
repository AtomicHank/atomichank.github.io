// Shared by the Civil War catalog and the annual and field record pages.
(() => {
  "use strict";
  const loadedFlags = new Map(), markers = new Map();
  const el = (tag, text, cls) => {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (cls) node.className = cls;
    return node;
  };
  function link(label, url) {
    const a = el("a", label);
    a.href = url;
    return a;
  }
  const {source} = window.usField;
  async function init() {
    const { states, note, sources, credits } = window.csaRegiments;
    const { eras, tables } = window.usOrders;
    const stateUnits = {};
    for (let year = 1861; year <= 1865; year++) {
      const count = Object.values(states).reduce((n, state) =>
        n + state.units.filter(([a,b]) => a <= year && year <= b).length, 0);
      stateUnits[year] = count;
      const model = window.csaEstablishments[year];
      tables.push({ ...model, era: "confederate", years: [year], icon: "TX:inf-reg-1",
        sources: [...model.sources, ...credits, ["The Civil War in the East · Confederate battery names and commanders",
          "https://civilwarintheeast.com/things/confederate-artillery-battery-names/"]] });
    }
    for (const battle of window.csaBattles) {
      const pdf = source(["George F. Nafziger · " + battle.file.replace(/\.pdf$/, ""), battle.file]);
      tables.push({ ...battle, era: "confederate", years: [battle.year], sources: [pdf, ...(battle.sources || [])] });
    }
    eras.confederate = {
      name: "Confederate forces", flag: "flags/confederate-states-13.svg", start: 1861, end: 1865, stateUnits,
      guide: "Home Station MTOE shows the authorized infantry regiment and the units recorded in each state. Battle orders and dated field returns show how commanders grouped those units in the field."
    };
    window.usOrders.stateRoster = {states, note, sources: sources.map(source)};
    await Promise.all(Object.entries(window.csaFlags).map(async ([code, flag]) => {
      const src = flag.src || window.usOriginFlags[code];
      if (!src) return;
      const image = new Image();
      image.src = src;
      await image.decode();
      loadedFlags.set(code, image);
    }));
    return true;
  }

  // The dimensions follow markers/CSA-TX-inf-reg-1.svg. The upper right flag is
  // a common identifier for the side throughout the series, including later returns.
  function draw(code, key, pixels) {
    const [arm, size, number, parent] = key.split("-");
    const canvas = el("canvas");
    canvas.width = canvas.height = pixels;
    const c = canvas.getContext("2d", {alpha:false});
    c.scale(pixels / 1500, pixels / 1500);
    c.imageSmoothingQuality = "high";
    const ink = "#231f20";
    function box(x, y, w, h, width) {
      c.strokeStyle = ink;
      c.lineWidth = width;
      c.strokeRect(x, y, w, h);
    }
    function text(value, x, y, font, max) {
      c.textAlign = "center";
      c.fillStyle = ink;
      c.font = "bold " + font + "px Arial";
      c.fillText(value, x, y, max);
    }
    function line(x1, y1, x2, y2, width) {
      c.beginPath();
      c.moveTo(x1, y1);
      c.lineTo(x2, y2);
      c.strokeStyle = ink;
      c.lineWidth = width;
      c.stroke();
    }
    c.fillStyle = "#a7a9ac";
    c.fillRect(0,0,1500,1500);
    box(2,2,1496,1496,4);

    const state = loadedFlags.get(code);
    if (state) {
      const w = Math.min(610, 356 * state.naturalWidth / state.naturalHeight);
      const left = Math.max(10, 277 - w / 2);
      c.drawImage(state, left, 10, w, 356);
      box(left,10,w,356,11);
      text(code, left + w / 2, 505, 147.5, 225);
    } else {
      text(code || "CS", 277, 245, 147.5, 225);
    }

    c.fillStyle = "#bf0a30";
    c.fillRect(791,10,702,356);
    c.fillStyle = "white";
    c.fillRect(791,10+356/3,702,356/3);
    c.fillStyle = "#00205b";
    c.fillRect(791,10,712/3,712/3);
    c.fillStyle = "white";
    for (let i=0; i<13; i++) {
      const a = i * Math.PI * 2 / 13;
      const x = 791 + 356/3 + 105 * 356/450 * Math.sin(a);
      const y = 10 + 356/3 - 105 * 356/450 * Math.cos(a);
      c.beginPath();
      for (let j=0; j<10; j++) {
        const angle = a + j * Math.PI / 5;
        const r = (j%2 ? 8.4 : 22) * 356/450;
        c.lineTo(x + r * Math.sin(angle), y - r * Math.cos(angle));
      }
      c.fill();
    }
    box(791,10,702,356,11);

    c.fillStyle = ink;
    const bars = {reg:3,bn:2,co:1}[size] || 0;
    for (let j=0; j<bars; j++) c.fillRect(731.5 + (j-(bars-1)/2)*76.5,376,37,224);
    if (size === "bde") {
      line(646,382,854,590,44);
      line(646,590,854,382,44);
    }
    c.save();
    c.translate(750,1044);
    c.fillStyle = "#ff8080";
    c.lineWidth = 22.5;
    c.beginPath();
    c.moveTo(0,-428);
    c.lineTo(428,0);
    c.lineTo(0,428);
    c.lineTo(-428,0);
    c.closePath();
    c.fill();
    c.stroke();
    c.fillStyle = ink;
    if (["inf","light","cav"].includes(arm)) line(-214,214,214,-214,34);
    if (["inf","light"].includes(arm)) line(-214,-214,214,214,34);
    if (arm === "light") line(0,-410,0,410,26);
    if (arm === "art") {
      c.beginPath();
      c.arc(0,0,84,0,Math.PI*2);
      c.fill();
    }
    if (arm === "eng") {
      line(-160,-104,160,-104,36);
      for (const x of [-145,0,145]) line(x,-104,x,122,36);
    }
    if (arm === "medical") {
      line(0,-178,0,178,84);
      line(-178,0,178,0,84);
    }
    if (arm === "signal") {
      line(-145,135,0,-80,28);
      line(0,-80,0,80,28);
      line(0,80,145,-135,28);
    }
    if (arm === "hq") text("HQ",0,70,202,410);
    if (arm === "support") text("SUP",0,60,158,430);
    if (arm === "mixed") text("• • •",0,44,154,404);
    c.restore();
    if (number) text(number, 254, 1465, 350, 492);
    if (parent) text(parent, 1253, 1465, 350, 480);
    return canvas.toDataURL("image/png");
  }
  function marker(id) {
    if (!markers.has(id)) {
      const [code, key] = id.includes(":") ? id.split(":") : ["", id];
      const approved = id === "TX:inf-reg-1" ? "american-civil-war/markers/CSA-TX-inf-reg-1.png" : "";
      markers.set(id, {id, code, key, preview: approved || draw(code,key,220),
        original: () => approved || draw(code,key,1500)});
    }
    return markers.get(id);
  }

  function flagNotes() {
    const notes = el("details", "", "us-returns");
    notes.append(el("summary", "Marker flags and historical sources"));
    notes.append(el("p", "The 13-star first national flag identifies the Confederate side on every marker. State flags and period emblems identify origins. Actual regimental colors varied. Present-day flags identify Arkansas, Kentucky, Missouri and Tennessee. Those states had no official state flag during the war. CS denotes a general model or a unit without a single identified state."));
    const list = el("ul");
    for (const f of Object.values(window.csaFlags)) {
      const row = el("li");
      row.append(link(f.name, f.source), " · " + f.note.replace("The marker uses the state abbreviation alone.", "The modern flag identifies the state."));
      if (f.art) row.append(" ",link("Illustration",f.art));
      list.append(row);
    }
    notes.append(list);
    return notes;
  }
  const yearURL = y => "us-orders.html?era=confederate&year=" + y;
  function unitLinks(dialog, picture, name, year, battle) {
    const {code,key} = picture;
    if (battle && code && window.csaRegiments.states[code]) {
      dialog.append(link("Browse " + window.csaFlags[code].name + " units", yearURL(year) + "&state=" + code + "#state-regiments"));
    }
    if (/^inf-co(?:-[A-K])?$/.test(key) && /Company\b|\bCo\.|^[A-K]\//.test(name) && !name.startsWith("Det/")) {
      dialog.append(link("Compare the standard infantry company", yearURL(year) + "#companies"));
    }
  }

  window.confederate = { init, marker, flagNotes, unitLinks, source,
    stateMarker: (code, key) => marker(code + ":" + key) };
})();
