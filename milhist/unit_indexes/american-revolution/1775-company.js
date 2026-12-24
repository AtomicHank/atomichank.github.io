// The same 1500 px square and Minuteman silhouettes as the New York cards.
// Generate only a thumbnail until a company is opened. No server is required.
(() => {
  "use strict";
  const figures = new Image();
  figures.src = window.figures1775;
  const ready = figures.decode();
  const face = "#88d6f6", rule = "#5f73c4";

  function draw(spec, pixels) {
    const { name, title, arm, number, parent, lines, roles, partial } = spec;
    const cv = document.createElement("canvas");
    cv.width = cv.height = pixels;
    const c = cv.getContext("2d", { alpha: false });
    c.scale(pixels / 1500, pixels / 1500);
    c.imageSmoothingQuality = "high";
    c.fillStyle = "#2d3691";
    c.fillRect(0, 0, 1500, 1500);

    function line(x, y, x2, y2, width = 2, color = rule) {
      c.beginPath();
      c.moveTo(x, y);
      c.lineTo(x2, y2);
      c.lineWidth = width;
      c.strokeStyle = color;
      c.stroke();
    }
    function label(text, x, y, size, width, align = "center", color = "white") {
      c.textAlign = align;
      c.fillStyle = color;
      c.font = "700 " + size + "px Arial";
      c.fillText(text, x, y, width);
    }
    function symbol(x, y, width, height, left, right, hq) {
      const l = x - width / 2, r = l + width, b = y + height, stroke = width * .0305;
      c.fillStyle = face;
      c.fillRect(l, y, width, height);
      c.strokeStyle = "black";
      c.lineWidth = stroke;
      c.strokeRect(l, y, width, height);
      c.fillStyle = "black";
      if (arm === "art") {
        c.beginPath();
        c.arc(x, y + height / 2, height * .21, 0, Math.PI * 2);
        c.fill();
      } else {
        if (arm !== "cav") line(l, y, r, b, stroke, "black");
        line(r, y, l, b, stroke, "black");
        if (arm === "light") line(x, y, x, b, stroke, "black");
      }
      if (hq) {
        for (const dx of [-16, 16]) {
          c.beginPath();
          c.arc(x + dx, y - 18, 12, 0, Math.PI * 2);
          c.fill();
        }
      } else line(x, y - 74, x, y - 13, 12.5, "black");
      label(left, l - width * .07, b - 3, hq ? 51 : 104, hq ? 96 : 106, "right");
      label(right, r + width * .07, b - 3, hq ? 51 : 104, hq ? 76 : 114, "left");
    }
    let painted = 0;
    function person(role, x, base, height) {
      const w = height * 100 / 224;
      c.drawImage(figures, role * 100, 0, 100, 224, x - w / 2, base - height, w, height);
      painted++;
    }
    const width = String(number).length > 1 ? 410 : 460;
    label(name.toUpperCase(), 48, 85, 35, width, "left");
    label(title, 48, 141, 35, width, "left", face);
    const gap = Math.min(36, 144 / Math.max(lines.length - 1, 1));
    lines.forEach((value, i) => label(value, 48, 184 + i * gap, Math.min(26, gap - 3), width, "left"));
    symbol(750, 99, 304, 202, number, parent, false);
    symbol(1250, 66, 144, 96, "HQ", number, true);
    line(44, 349, 1456, 349);

    const leaders = [], musicians = [], groups = [];
    let total = 0;
    for (const [rank, n] of Object.entries(roles)) {
      if (!Number.isInteger(n) || n < 1) continue;
      total += n;
      if (/^(capt|lieut|ensign|cornet|quartermaster|subaltern|officer|first lieut|second lieut|third lieut|1st lieut|2nd lieut|3rd lieut|clerk|commander|company officer|commissioned|field officer)/i.test(rank)) {
        for (let j = 0; j < n; j++) leaders.push(/clerk/i.test(rank) ? 0 : 1);
      } else if (/drum|fife|music|trumpet/i.test(rank)) {
        for (let j = 0; j < n; j++) musicians.push(/^fife/i.test(rank) || (n > 1 && j % 2) ? 3 : 2);
      } else {
        groups.push([rank, n]);
      }
    }
    const officersOnly = groups.length === 0;
    const platoons = spec.year >= 1776 && total === 90 && roles.Lieutenants === 2 &&
      roles.Sergeants === 4 && roles.Corporals === 4 && roles.Privates === 76;
    const hq = officersOnly ? [] : platoons ? [1,1,...musicians] : [...leaders, ...musicians];
    const spread = Math.min(64, 403 / Math.max(1, hq.length));
    hq.forEach((role, i) => person(role, 1240 + (i - (hq.length - 1) / 2) * spread, 307, Math.min(116, spread * 2)));
    if (!hq.length) label(partial ? "Partial record" : "Company", 1250, 267, 34, 385, "center", face);

    function group(rank, n, x, y, w, h, role = 0) {
      label(rank, x, y + 51, 40, w - 24, "center", face);
      const area = h - 92;
      const rows = Math.max(1, Math.round(Math.sqrt(.44 * n * area / w)));
      const step = Math.min(112, w / Math.ceil(n / rows));
      const height = Math.min(196, area / rows - 10, step * 2);
      for (let k = 0; k < rows; k++) {
        const count = Math.floor(n / rows) + (k < n % rows ? 1 : 0);
        const base = y + 75 + (k + .5) * area / rows + height / 2;
        for (let j = 0; j < count; j++) person(role, x + (j - (count - 1) / 2) * step, base, height);
      }
    }

    if (platoons) {
      // The captain and ensign remain at headquarters. Each lieutenant
      // commands two squads of one sergeant, one corporal and 19 privates.
      line(750, 383, 750, 1450);
      for (let i = 0; i < 2; i++) {
        const x = 390 + 720 * i;
        label((i ? "2nd" : "1st") + " Platoon", x, 424, 44, 595, "center", face);
        person(1, x, 582, 130);
        for (let j = 0; j < 2; j++) {
          const y = 618 + j * 425;
          line(x - 307, y, x + 307, y);
          label((j ? "2nd" : "1st") + " Squad", x, y + 57, 34, 560, "center", face);
          for (let k = 0; k < 21; k++) person(0, x + (k % 7 - 3) * 84, y + 166 + Math.floor(k / 7) * 110, 97);
        }
      }
    } else if (officersOnly) {
      // The record may establish the command cadre without a return of other ranks.
      const rows = Object.entries(roles).filter(([,n]) => Number.isInteger(n) && n > 0);
      if (rows.length === 1 && rows[0][1] === 1) {
        label(rows[0][0], 750, 501, 54, 1100, "center", face);
        person(1, 750, 1190, 585);
      } else if (rows.length) {
        const cell = 960 / rows.length;
        rows.forEach(([rank,n],i) => group(rank, n, 750, 363 + i * cell, 1340, cell, 1));
      } else {
        symbol(750, 665, 540, 360, number, parent, false);
      }
      label("Enlisted strength unrecorded", 750, 1410, 38, 1300, "center", face);
    } else {
      const [rank, n] = groups.splice(groups.reduce((best, row, i) =>
        row[1] > groups[best][1] ? i : best, 0), 1)[0];
      if (groups.length) {
        const w = 1420 / groups.length;
        groups.forEach(([role, count], i) => {
          if (i) line(40 + i * w, 377, 40 + i * w, 620);
          group(role, count, 40 + (i + .5) * w, 363, w - 30, 267);
        });
        line(44, 638, 1456, 638);
      }
      const top = groups.length ? 650 : 372;
      group(rank, n, 750, top, 1380, 1480 - top);
    }
    if (painted !== total) throw new Error("Company count mismatch for " + name);
    return cv.toDataURL("image/png");
  }
  window.company1775 = { ready, draw };
})();
