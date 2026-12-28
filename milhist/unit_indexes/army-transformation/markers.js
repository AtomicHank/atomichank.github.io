window.makeLineageMarkers = async function (division) {
  "use strict";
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
    if (Array.isArray(originFlag)) {
      const codes = state.split("+"),
        ww = 255 / originFlag.length;
      originFlag.forEach((f, i) => {
        const w = Math.min(ww - 10, (100 * f.naturalWidth) / f.naturalHeight),
          h = (w * f.naturalHeight) / f.naturalWidth,
          x = 144 + ww * (i - (originFlag.length - 1) / 2);
        c.drawImage(f, x - w / 2, 76 - h / 2, w, h);
        text(codes[i], x, 159, 56, ww - 7);
      });
    } else if (originFlag) {
      const ratio = originFlag.naturalWidth / originFlag.naturalHeight;
      const width = Math.min(194, 111 * ratio);
      c.drawImage(originFlag, 144 - width / 2, 69 - width / ratio / 2, width, width / ratio);
      text(state, 144, 164, 64, 194);
    } else {
      text(early || federal ? state : "US", 144, 91, 105, 230);
    }
    if (size === "plt") {
      c.fillStyle = "black";
      for (const x of [238, 300, 362]) {
        c.beginPath();
        c.arc(x, 277, 24, 0, 2 * Math.PI);
        c.fill();
      }
    }
    const bars = { reg: 3, bn: 2, co: 1 }[size];
    for (let i = 0; i < bars; i++) {
      const x = 300 + (i - (bars - 1) / 2) * 44;
      line(x, 219, x, 315, 20);
    }
    if (size === "bde" || size === "div" || size === "corps") {
      const crosses = { bde: 1, div: 2, corps: 3 }[size];
      for (let i = 0; i < crosses; i++) {
        const x = 300 + (i - (crosses - 1) / 2) * 120;
        line(x - 44, 219, x + 44, 307, 18);
        line(x - 44, 307, x + 44, 219, 18);
      }
    }
    c.fillStyle = "#88d6f1";
    c.fillRect(106, 336, 388, 247);
    c.lineWidth = 15;
    c.strokeRect(106, 336, 388, 247);
    if (arm === "abn") {
      c.strokeStyle = "black";
      c.lineWidth = 14;
      c.beginPath();
      c.arc(300, 353, 88, 0, Math.PI);
      c.stroke();
      line(212, 352, 388, 352, 12);
      line(300, 357, 300, 440, 9);
    }
    if (arm === "mech" || arm === "armor") {
      c.strokeStyle = "black";
      c.lineWidth = 14;
      c.beginPath();
      c.ellipse(300, 459, 148, 92, 0, 0, Math.PI * 2);
      c.stroke();
    }
    if (arm === "inf" || arm === "light" || arm === "mech") {
      line(106, 336, 494, 583);
      line(106, 583, 494, 336);
    }
    if (arm === "light") line(300, 342, 300, 579, 13);
    if (arm === "cav") line(106, 583, 494, 336);
    if (arm === "at") {
      line(112, 579, 300, 343, 13);
      line(300, 343, 488, 579, 13);
    }
    if (arm === "supply") {
      line(142, 460, 406, 460, 13);
      line(176, 460, 176, 511, 13);
      line(228, 460, 228, 511, 13);
      line(176, 495, 228, 495, 13);
      c.beginPath();
      c.ellipse(432, 460, 26, 78, 0, 0, 2 * Math.PI);
      c.stroke();
    }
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
    if (arm === "nav") text("NAV", 300, 463, 84, 290, "black");
    if (arm === "hq") text("HQ", 300, 463, 100, 290, "black");
    if (arm === "med") {
      line(300, 342, 300, 578, 25);
      line(112, 459, 488, 459, 25);
    }
    if (arm === "sig") {
      line(106, 570, 330, 415, 18);
      line(330, 410, 270, 505, 18);
      line(270, 500, 494, 350, 18);
    }
    if (arm === "wagon") text("WGN", 300, 463, 94, 300, "black");
    if (arm === "aero") text("AERO", 300, 463, 94, 300, "black");
    if (arm === "mg" && division.number === 27) text("MG", 300, 462, 82, 330, "black");
    else if (arm === "mg") {
      line(300, 340, 300, 575, 15);
      line(300, 340, 260, 386, 12);
      line(300, 340, 340, 386, 12);
      line(242, 460, 358, 460, 14);
      line(242, 495, 358, 495, 14);
      line(261, 576, 339, 576, 14);
    }
    if (["mp", "ammo", "eod", "trn", "fin", "trk", "sup", "ord", "svc", "log", "spt", "ada", "ar"].includes(arm))
      text(arm.toUpperCase(), 300, 462, 82, 330, "black");
    if (number) text(number, 49, 551, number.length > 2 ? 48 : 83, 90);
    const sideLabel = early || originFlag || federal ? parent : state;
    if (sideLabel) text(sideLabel, 550, 551, 59, 90);
    return canvas.toDataURL();
  }
  function earlyFlag(rows) {
    let data =
      '<svg xmlns="http://www.w3.org/2000/svg" width="494" height="260" viewBox="0 0 494 260"><path fill="white" d="M0 0H494V260H0Z"/>';
    const stripes = rows.reduce((a, b) => a + b, 0) === 15 ? 15 : 13;
    for (let i = 0; i < stripes; i += 2)
      data += '<path fill="#bf0a30" d="M0 ' + (i * 260) / stripes + "h494v" + 260 / stripes + 'H0Z"/>';
    data += '<path fill="#00205b" d="M0 0H198V140H0Z"/>';
    rows.forEach((n, i) => {
      for (let j = 0; j < n; j++)
        data +=
          '<path fill="white" transform="translate(' +
          ((j + 0.5) * 198) / n +
          " " +
          ((i + 0.5) * 140) / rows.length +
          ") scale(" +
          (rows.length > 6 ? 0.72 : 1) +
          ')" d="M0-10 2.25-3 9.51-3 3.63 1.2 5.88 8.1 0 3.8-5.88 8.1-3.63 1.2-9.51-3-2.25-3Z"/>';
    });
    return "data:image/svg+xml;base64," + btoa(data + "</svg>");
  }

  // Additional period patterns used on the cards. The 27th uses its own New York set.
  const patterns = {
    15: [5, 5, 5],
    23: [6, 5, 6, 6],
    24: [6, 6, 6, 6],
    26: [7, 6, 7, 6],
    28: [7, 7, 7, 7],
    30: [6, 6, 6, 6, 6],
    31: [6, 6, 7, 6, 6],
    32: [6, 7, 6, 7, 6],
    33: [7, 6, 7, 6, 7],
    34: [7, 7, 6, 7, 7],
    35: [7, 7, 7, 7, 7],
    36: [8, 6, 8, 6, 8],
    37: [8, 7, 7, 7, 8],
    38: [8, 7, 8, 7, 8],
    44: [8, 7, 7, 7, 7, 8],
    46: [8, 7, 8, 8, 7, 8],
    50: [6, 5, 6, 5, 6, 5, 6, 5, 6],
  };
  const flags = { ...window.lineageFlags };
  for (const [n, rows] of Object.entries(patterns)) {
    if (!flags[n] || division.number === 27) flags[n] = earlyFlag(rows);
  }

  // Decode only the flags actually needed. Drawing external files on a canvas
  // prevents PNG downloads when a reader opens the page directly from disk.
  const loaded = {};
  const needed = new Set();
  for (const e of Object.values(division.entries)) {
    const stages = [...e.stages, ...(e.branch?.stages || []), ...(e.peacetime?.lines.flat() || []),
      ...e.rows.flatMap((r) => r.stages)];
    for (const { symbol } of stages) {
      if (symbol.startsWith("@")) continue;
      const [states, n] = symbol.split(".");
      needed.add(n);
      for (const state of states.split("+")) if (state !== "US") needed.add(state);
    }
  }
  await Promise.all(
    [...needed].map(async (key) => {
      const img = new Image();
      img.dataset.stars = key;
      img.src = flags[key] || window.usOriginFlags[key];
      await img.decode();
      loaded[key] = img;
    }),
  );
  const cache = new Map();
  return function mark(n, size, num = "", up = "", arm = "inf", state = "US") {
    const key = [n, size, num, up, arm, state].join("-");
    if (!cache.has(key)) {
      const origins =
        state === "US" ? null : state.includes("+") ? state.split("+").map((code) => loaded[code]) : loaded[state];
      cache.set(key, periodMarker(loaded[n], origins, 600, state, arm, size, String(num), String(up)));
    }
    return cache.get(key);
  };
};
