// Shared by the state rosters and the dedicated New York pages.
// Keep the modeled infantry formation independent of the historical return.
(() => {
  "use strict";
  const figures = new Image();
  if (window.figures1775) figures.src = window.figures1775;
  const ready = window.figures1775 ? figures.decode() : Promise.resolve();
  const face = "#88d6f6", rule = "#5f73c4";
  const infantry = ({arm, rosterOnly, dismounted}) => !rosterOnly && !dismounted && ["inf","light","guard"].includes(arm);
  const description = "Infantry company model, 90 figures. A captain, ensign, drummer and fifer at headquarters. " +
    "Each of two lieutenants leads a platoon of two 21-man squads. Each squad has a sergeant, a corporal and 19 privates.";

  // A single gun can also be positioned next to its crew on a platoon card.
  function fieldPiece(c,x,y,scale,howitzer=false) {
    c.save();
    c.translate(x,y);
    c.scale(scale,scale);
    c.fillStyle = c.strokeStyle = "black";
    c.fill(new Path2D("M-157 64 L-140 62 L-16 -23 L56 -26 L68 -8 L-125 79 L-157 79 Z"));
    c.save();
    c.rotate(howitzer ? -.23 : -.07);
    if (howitzer) c.scale(.69,1.22);
    c.fill(new Path2D("M-64 -55 L-54 -55 Q-53 -70 -33 -70 L123 -62 L148 -66 L148 -32 L123 -35 L-33 -29 Q-53 -29 -54 -43 L-64 -43 Z"));
    c.fillRect(-34,-74,9,47);
    c.fillRect(131,-68,9,38);
    c.restore();
    c.rotate(-.07);
    c.translate(6,10);
    c.lineWidth = 10;
    c.beginPath();
    c.arc(0,0,66,0,2*Math.PI);
    c.stroke();
    c.lineWidth = 5;
    for (let j=0; j<7; j++) {
      c.rotate(Math.PI/7);
      c.beginPath();
      c.moveTo(-66,0);
      c.lineTo(66,0);
      c.stroke();
    }
    c.beginPath();
    c.arc(0,0,15,0,2*Math.PI);
    c.fill();
    c.restore();
  }

  function siegeMortar(c,x,y,scale) {
    c.save();
    c.translate(x,y);
    c.scale(scale,scale);
    c.fillStyle = "black";
    c.fill(new Path2D("M-114 68 L-114 46 L-94 44 L-84 6 L-58 -6 L-9 -6 L22 25 L87 37 L104 64 L104 68Z"));
    c.rotate(-.94);
    c.fill(new Path2D("M-72 -15 Q-71 -55 -31 -58 L57 -48 L59 -54 L76 -54 L76 32 L58 32 L56 26 L-37 34 Q-69 27 -72 -15Z"));
    c.restore();
  }

  // The campaigns share a gun and crew layout. The individual roster
  // supplies the number of pieces and the people actually accounted for.
  function batteryPlan({guns,roles,returnOnly,platoons,total}) {
    const groups = platoons || [Math.ceil(guns/2),Math.floor(guns/2)].filter(Boolean);
    let officers = 0, personnel = 0;
    for (const [rank,n] of Object.entries(roles)) {
      personnel += n;
      if (/^(captain|lieutenant|first lieutenant|second lieutenant|third lieutenant|ensign|officers$)/i.test(rank))
        officers += n;
    }
    // Reserve a commander at HQ. Incomplete rolls and unranked totals
    // must not acquire extra officers simply because two platoons are shown.
    const leaders = returnOnly ? 0 : Math.min(groups.length,Math.max(0,officers-1));
    const hq = Array(returnOnly ? 0 : officers-leaders).fill(1);
    const music = roles.Musicians || (roles.Drummer || roles.Drummers || 0) + (roles.Fifer || roles.Fifers || 0);
    for (let i=0;!returnOnly && i<music;i++) hq.push(2+i%2);
    return {platoons:groups,leaders,hq,total:total ?? personnel};
  }

  function drawBattery({number,guns,howitzers=0,mortars=0,gunSilhouette=fieldPiece},{platoons,leaders,hq,total},{c,line,symbol,person}) {
    const stride = Math.min(75,374 / Math.max(1,hq.length));
    hq.forEach((role,i)=>person(role,1255+(i-(hq.length-1)/2)*stride,307,Math.min(116,stride*1.95)));
    const available = total - hq.length - leaders;
    // Scale both platoons to the busiest row so identical pieces and crews
    // stay the same size even when the platoons have different numbers of guns.
    const band = 905/Math.max(...platoons);
    const maxCrew = Math.max(1,Math.ceil(available/guns));
    const rows = Math.max(1,Math.round(Math.sqrt(maxCrew*(band-34)*.46/355)));
    const columns = Math.ceil(maxCrew/rows);
    const h = Math.min(152,(band-34)/rows-5,350/columns*1.88);
    function crew(n,x,y) {
      const step = Math.min(350/columns,h*.59);
      for(let row=0;row<rows;row++) {
        const count = Math.floor(n/rows)+(row < n%rows ? 1 : 0);
        const base = y + (row-(rows-1)/2)*(h+5) + h/2;
        for(let i=0;i<count;i++) person(0,x+(i-(count-1)/2)*step,base,h);
      }
    }

    if (platoons.length===2) line(750,379,750,1458);
    let piece = 0;
    platoons.forEach((count,p)=>{
      const x = platoons.length===1 ? 750 : p===0 ? 390 : 1110;
      const leader = p < leaders;
      symbol(x-(leader ? 44 : 0),412,168,112,p+1,number,3);
      if (leader) person(1,x+160,526,134);
      line(x-316,553,x+316,553);
      const step = 905/count;
      for(let i=0;i<count;i++,piece++) {
        if(i) line(x-302,553+i*step,x+302,553+i*step);
        const y = 553+(i+.5)*step;
        const n = Math.floor(available/guns)+(piece < available%guns ? 1 : 0);
        // Distribute special pieces across platoons, starting with the last row.
        const position = (count-1-i)*platoons.length+p;
        const drawPiece = position < mortars ? siegeMortar : gunSilhouette;
        drawPiece(c,n ? x-190 : x,y,n ? Math.min(.76,band/226) : Math.min(1.65,band/226),position < mortars+howitzers);
        if(n) crew(n,x+128,y);
      }
    });
  }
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
    function symbol(x, y, width, height, left, right, dots = 0) {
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
      if (dots) {
        const radius = width / 12;
        for (let i = 0; i < dots; i++) {
          const dx = (i - (dots - 1) / 2) * radius * 2.52;
          c.beginPath();
          c.arc(x + dx, y - 1.5 * radius, radius, 0, Math.PI * 2);
          c.fill();
        }
      } else line(x, y - 74, x, y - 13, 12.5, "black");
      const size = width * .36;
      label(left, l - width * .07, b - 3, size, dots ? 96 : 106, "right");
      label(right, r + width * .07, b - 3, size, dots ? 76 : 114, "left");
    }
    let painted = 0;
    function person(role, x, base, height) {
      const w = height * 100 / 224;
      if (spec.person) spec.person(c,role,x,base,height);
      else c.drawImage(figures, role * 100, 0, 100, 224, x - w / 2, base - height, w, height);
      painted++;
    }
    if (arm === "cav" || spec.dismounted) return window.troop1775.draw(spec,{c,line,symbol,person,label});
    const formation = infantry(spec);
    const battery = arm === "art" && spec.guns > 0 && batteryPlan(spec);
    const id = formation && !number ? "A" : number;
    const width = String(id).length > 1 ? 410 : 440;
    let titleY = 157;
    if (spec.person || battery) {
      const rows = [""];
      for (const word of name.toUpperCase().split(" ")) {
        if (rows.at(-1).length && rows.at(-1).length + word.length > 18) rows.push("");
        rows[rows.length-1] = (rows.at(-1) + " " + word).trim();
      }
      const step = Math.min(42,(battery && lines.length ? 148 : 210)/rows.length);
      const first = Math.max(63,107-(rows.length-1)*step);
      rows.forEach((value,i)=>label(value,48,first+i*step,step-1,width,"left"));
      titleY = first+(rows.length-1)*step+44;
    } else label(name.toUpperCase(), 48, 103, 42, width, "left");
    label(title, 48, titleY, 33, width, "left", face);
    const start = battery ? titleY + 36 : 195;
    const gap = Math.min(36, (339-start) / Math.max(lines.length - 1, 1));
    if (!formation) lines.forEach((value, i) => label(value, 48, start + i * gap, Math.min(26, gap - 3), width, "left"));
    symbol(750, 99, 304, 202, id, parent);
    if (!battery || battery.hq.length) symbol(1250, 66, 144, 96, "HQ", id, 2);
    line(44, 349, 1456, 349);

    if (battery) {
      drawBattery(spec,battery,{c,line,symbol,person});
      if (painted !== battery.total) throw new Error("Battery count mismatch for " + name);
      return cv.toDataURL("image/png");
    }

    // Match 1776-infantry-company.png at both thumbnail and popup scale.
    // Dots mark echelon: two for HQ, three for a platoon, one for a squad.
    if (formation) {
      [1,1,2,3].forEach((role,i) => person(role, 1127 + i * 68, 308, 116));
      line(750, 379, 750, 1458);
      for (let p = 1; p <= 2; p++) {
        const x = p === 1 ? 390 : 1110;
        symbol(x - 44, 412, 168, 112, p, id, 3);
        person(1, x + 154, 526, 134);
        line(x - 316, 553, x + 316, 553);
        line(x - 279, 1009, x + 279, 1009);
        for (let squad = 1; squad <= 2; squad++) {
          const y = squad === 1 ? 600 : 1056;
          symbol(x, y, 111, 74, squad, p, 1);
          for (let k = 0; k < 21; k++) {
            person(0, x + (k % 7 - 3) * 73, y + 185 + Math.floor(k / 7) * 99, 88);
          }
        }
      }
      if (painted !== 90) throw new Error("Incomplete infantry formation");
      return cv.toDataURL("image/png");
    }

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
    const hq = officersOnly ? [] : [...leaders, ...musicians];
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

    if (officersOnly) {
      // The record may establish the command cadre without a return of other ranks.
      const rows = Object.entries(roles).filter(([,n]) => Number.isInteger(n) && n > 0);
      if (rows.length === 1 && rows[0][1] === 1) {
        label(rows[0][0], 750, 501, 54, 1100, "center", face);
        person(1, 750, 1190, 585);
      } else if (rows.length) {
        const cell = 960 / rows.length;
        rows.forEach(([rank,n],i) => group(rank, n, 750, 363 + i * cell, 1340, cell, 1));
      } else {
        symbol(750, 665, 540, 360, number, parent);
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
  function showFormation(year) {
    const title = document.getElementById("company-title");
    const section = title.parentElement;
    const historical = document.createElement("details");
    historical.className = "company-record";
    const summary = document.createElement("summary");
    summary.textContent = year + " company record";
    historical.append(summary, title, document.getElementById("roles"), document.getElementById("company-note"));
    const heading = document.createElement("h3");
    heading.textContent = "Infantry company model · 90";
    const breakdown = document.createElement("dl");
    for (const [label, value] of [
      ["Headquarters", "Captain, ensign, drummer and fifer"],
      ["2 platoons", "1 lieutenant and 2 squads each"],
      ["4 squads of 21", "1 sergeant, 1 corporal and 19 privates each"]
    ]) {
      const row = document.createElement("div");
      const term = document.createElement("dt");
      const detail = document.createElement("dd");
      term.textContent = label;
      detail.textContent = value;
      row.append(term, detail);
      breakdown.append(row);
    }
    section.append(heading, breakdown, historical);
  }
  window.company1775 = { ready, draw, batteryPlan, drawBattery, infantry, description, showFormation };
})();
