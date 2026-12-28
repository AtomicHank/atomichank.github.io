// The same 1500 px coordinate system as the Revolutionary company cards.
// The annual establishment sets the headcount. The section split is illustrative.
(() => {
  "use strict";

  function model(confederate, year) {
    const hq = ["officer", "rifle", "drummer", "fifer"];
    let total, sections, staff;
    if (!confederate) {
      total = 101;
      sections = [24, 23];
      hq.push("wagoner");
      staff = "an officer, the first sergeant, two musicians and a wagoner";
    } else {
      total = year === 1861 ? 115 : 135;
      sections = year === 1861 ? [27, 27] : [31, 31];
      hq.unshift("officer");
      staff = "two officers, the first sergeant and two musicians";
      if (year >= 1862) {
        hq.push("cook", "cook", "cook", "cook");
        staff += ", followed by the four company cooks";
      }
    }
    const split = sections[0] === sections[1] ? "two sections of " + sections[0] :
      "sections of " + sections.join(" and ");
    const description = "The full-strength model shows " + total + " people. The HQ row groups " + staff +
      ". Each of two platoons shows one officer and " + split + ".";
    return {confederate, year, hq, total, sections, description};
  }

  // Small solid profiles keep the hat, coat, weapon and instruments legible
  // when the entire company is reduced to a thumbnail.
  const path = d => new Path2D(d);
  const head = path("M32 29 Q27 38 32 44 L35 47 L34 53 L49 57 L49 50 L55 49 L56 45 L55 43 L57 42 L57 39 L60 38 L56 31 L55 24 L34 22Z");
  const kepi = path("M28 34 L27 23 Q28 20 34 19 L52 21 L56 26 L56 29 L66 32 Q61 35 54 34 L47 31 L39 33 L35 36Z");
  const hat = path("M12 32 Q10 29 15 29 L26 27 L29 17 Q31 13 40 14 L49 15 Q54 15 55 21 L57 27 L70 29 Q75 32 65 33 L44 34 L24 36Z");
  const legs = path("M22 124 L65 124 L63 145 L66 157 L63 161 L66 170 L66 191 L68 195 L65 199 L68 204 L65 206 L67 210 Q71 214 79 215 Q83 217 81 221 L66 222 L59 220 L58 222 L49 221 L50 213 L49 211 L51 205 L48 198 L49 183 L45 163 L43 154 L39 173 L36 177 L36 199 L33 203 L34 206 L31 211 L41 216 L42 221 L28 221 L21 219 L19 222 L10 220 L11 214 L14 208 L13 204 L16 201 L15 195 L16 185 L16 172 L19 160 L18 152Z");
  const coat = path("M33 48 L50 50 L50 55 Q60 59 61 67 L63 82 L59 98 L61 103 L60 111 L68 133 L56 135 L47 134 L42 130 L38 136 L16 135 L20 121 L21 106 L18 95 L22 83 L21 65 Q22 57 32 54Z");
  const pack = path("M14 58 Q9 57 8 63 L7 87 L9 91 L19 92 L25 62Z M13 103 Q5 105 8 116 Q10 124 19 123 L27 113 L21 102Z M54 103 L68 101 L70 116 L57 119Z");
  const musket = path("M69 220 L70 181 L75 149 L75 112 L72 109 L72 102 L76 98 L77 59 L79 42 L79 29 L82 29 L83 1 L85 17 L85 32 L82 33 L81 97 L83 103 L81 115 L81 152 L78 184 L83 218Z");
  const arms = path("M24 59 Q18 61 17 75 L17 90 L24 103 L30 105 L43 100 L61 95 L74 93 Q83 96 84 87 L81 84 L75 83 L70 86 L54 85 L38 88 L34 80 L35 65Z M56 64 L62 69 L66 92 L73 101 L79 100 L84 105 L82 112 L75 113 L58 102 L53 86Z");
  const officer = path("M23 58 L9 76 Q5 82 10 87 L27 103 L31 109 L38 108 L40 103 L35 99 L31 100 L20 83 L30 73Z M53 61 L62 68 L64 83 L72 101 L79 103 L80 110 L73 114 L65 109 L55 94Z M22 105 L63 104 L73 140 L51 143 L44 137 L41 143 L12 142Z M69 109 L73 109 L88 212 L85 217Z M63 115 L82 111 L82 115 L63 119Z M72 98 Q94 95 81 115 L78 114 Q89 98 72 102Z");
  const drum = path("M21 62 L14 87 L17 92 L39 105 L47 101 L44 93 L29 83 L34 68Z M56 63 L62 70 L69 87 L80 92 L76 99 L57 96Z M41 108 L93 102 L94 108 L92 110 L96 142 L98 144 L98 149 L45 156 L44 151 L46 149 L42 115 L40 114Z M37 97 L78 109 L77 112 L37 101Z M73 96 L92 72 L94 74 L76 101Z");
  const fife = path("M22 61 Q19 66 23 72 L43 83 Q49 85 54 80 L71 52 L71 46 L65 43 L60 47 L59 54 L45 65 L34 58Z M52 60 L62 76 Q66 80 71 76 L85 52 L83 46 L78 45 L74 51 L66 59 L59 55Z M55 40 L99 46 L99 50 L54 44Z");
  const sleeves = path("M24 59 Q17 60 15 79 L16 99 L20 116 L18 124 L23 130 L28 126 L28 113 L30 94 L35 70Z M56 63 L62 66 L64 90 L75 101 L81 102 L83 107 L79 112 L72 111 L54 99Z");
  const pail = path("M66 128 Q66 105 78 106 Q91 104 92 128 L89 128 Q88 109 78 109 Q69 109 69 128Z M63 127 L94 127 L94 132 L91 133 L89 153 Q77 158 67 153 L65 133 L63 132Z");
  const tools = {
    rifle: [pack, musket, arms], officer: [officer], drummer: [drum], fifer: [fife],
    wagoner: [sleeves], cook: [sleeves, pail]
  };

  function drawPerson(c, spec, role, x, base, height) {
    c.save();
    c.translate(x, base);
    c.scale(height / 224, height / 224);
    c.translate(-46, -222);
    c.fillStyle = "black";
    const headgear = spec.headgear || (spec.confederate || role === "wagoner" ? hat : kepi);
    const equipment = spec.equipment?.[role] || tools[role];
    for (const shape of [legs, coat, head, headgear, ...equipment]) c.fill(shape);
    if (spec.coattails) c.fill(spec.coattails);
    c.restore();
  }

  function draw(spec, unit, letter, pixels) {
    const {confederate, hq, sections, total} = spec;
    const cv = document.createElement("canvas");
    cv.width = cv.height = pixels;
    const c = cv.getContext("2d", {alpha: false});
    c.scale(pixels / 1500, pixels / 1500);
    const ink = confederate ? "#231f20" : "#000";
    const type = confederate ? ink : "#fff";
    const face = confederate ? "#ff8080" : "#88d6f6";
    const rule = confederate ? "#75797e" : "#5f73c4";
    c.fillStyle = confederate ? "#a7a9ac" : "#2d3691";
    c.fillRect(0, 0, 1500, 1500);

    let painted = 0;
    function person(role, x, base, height) {
      drawPerson(c,spec,role,x,base,height);
      painted++;
    }
    function line(x, y, x2, y2, width = 2, color = rule) {
      c.beginPath();
      c.moveTo(x, y);
      c.lineTo(x2, y2);
      c.strokeStyle = color;
      c.lineWidth = width;
      c.stroke();
    }
    function label(value, x, y, size, width, align = "left", color = type) {
      c.fillStyle = color;
      c.textAlign = align;
      c.font = "700 " + size + "px Arial";
      c.fillText(value, x, y, width);
    }
    function symbol(x, y, w, h, left, right, dots = 0) {
      const cy = y + h / 2;
      const stroke = w * .0305;
      c.fillStyle = face;
      c.lineWidth = stroke;
      c.strokeStyle = ink;
      const half = confederate ? h * .56 : w / 2;
      if (confederate) {
        c.beginPath();
        c.moveTo(x, cy - half);
        c.lineTo(x + half, cy);
        c.lineTo(x, cy + half);
        c.lineTo(x - half, cy);
        c.closePath();
        c.fill();
        c.stroke();
        const d = half / 2;
        if (spec.arm !== "art") {
          if (spec.arm !== "cav") line(x-d, cy-d, x+d, cy+d, stroke, ink);
          line(x-d, cy+d, x+d, cy-d, stroke, ink);
        }
      } else {
        c.fillRect(x-half, y, w, h);
        c.strokeRect(x-half, y, w, h);
        if (spec.arm === "eng") {
          const left = x-w*.28, right = x+w*.28, bar = y+.3*h;
          line(left,bar,right,bar,stroke,ink);
          for (const pos of [left,x,right]) line(pos,bar,pos,y+h,stroke,ink);
        } else if (spec.arm !== "art") {
          if (spec.arm !== "cav") line(x-half, y, x+half, y+h, stroke, ink);
          line(x+half, y, x-half, y+h, stroke, ink);
        }
        if (spec.rifle) line(x,y,x,y+h,stroke,ink);
      }
      if (spec.arm === "art") {
        c.fillStyle = ink;
        c.beginPath();
        c.arc(x,cy,h*(confederate ? .135 : .21),0,2*Math.PI);
        c.fill();
      }
      const top = confederate ? cy - half : y;
      if (dots) {
        const r = w / 12;
        c.fillStyle = ink;
        for (let i=0; i<dots; i++) {
          c.beginPath();
          c.arc(x + (i-(dots-1)/2)*r*2.52, top-r*1.5, r, 0, Math.PI*2);
          c.fill();
        }
      } else line(x, top-65, x, top-13, 12.5, ink);
      const baseline = confederate ? cy + w * .14 : y + h - 3;
      const offset = half + w * .07;
      label(left, x-offset, baseline, w*.36, 105, "right");
      label(right, x+offset, baseline, w*.36, dots ? 76 : 107);
    }

    const name = unit.name || spec.army || (confederate ? "Confederate Army" : "Union Army");
    // The earlier campaigns supply the troop and battery layouts. Use this
    // period’s figures, colors and echelon symbols in both.
    const crew = (role,...pos) => person(role ? ["","officer","drummer","fifer"][role] :
      spec.arm==="art" ? "wagoner" : "rifle", ...pos);
    if (spec.arm==="cav" || (spec.arm==="art" && spec.guns===0)) {
      return window.troop1775.draw({...spec,name,number:letter,parent:unit.number || "",dismounted:spec.arm==="art" || spec.dismounted,
        riderHat:spec.riderHat || (confederate ? "hat" : "cap"),subtitleColor:confederate ? "#74192b" : face},
        {c,line,symbol,label,person:crew});
    }
    const rows = [];
    c.font = "700 42px Arial";
    for (const word of name.toUpperCase().split(" ")) {
      const next = rows.at(-1) + " " + word;
      if (!rows.length || c.measureText(next).width > 438) rows.push(word);
      else rows[rows.length-1] = next;
    }
    const leading = Math.min(49, 212 / rows.length);
    const start = Math.min(103, 291 - leading * rows.length);
    rows.forEach((value,i) => label(value, 48, start+i*leading, leading*.86, 438));
    label(spec.title || (spec.rifle ? "Rifle Company " : "Infantry Company ") + letter, 48, start+leading*rows.length+5, 33, 438, "left",
      confederate ? "#74192b" : face);
    symbol(750, 99, 304, 202, letter, unit.number || "");
    if (spec.arm==="art") {
      const plan = window.company1775.batteryPlan(spec);
      if (plan.hq.length) symbol(1250, 66, 144, 96, "HQ", letter, 2);
      line(44,349,1456,349);
      window.company1775.drawBattery({...spec,number:letter},plan,{c,line,symbol,person:crew});
      if (painted!==total) throw new Error("Incomplete artillery illustration for "+name);
      return cv.toDataURL("image/png");
    }
    symbol(1250, 66, 144, 96, "HQ", letter, 2);
    hq.forEach((role,i) => person(role, 1241 + (i-(hq.length-1)/2)*(hq.length>5 ? 49 : 64), 308, 119));
    line(44,349,1456,349);
    line(750,379,750,1458);
    for (let p = 1; p <= 2; p++) {
      const x = p === 1 ? 390 : 1110;
      symbol(x-44,412,168,112,p,letter,3);
      person(spec.leaderRole || "officer",x+154,526,140);
      line(x-316,553,x+316,553);
      line(x-279,1009,x+279,1009);
      (spec.sectionsByPlatoon?.[p-1] || sections).forEach((n, i) => {
        const y = 600 + i*456;
        symbol(x,y,111,74,i+1,p,2);
        // Keep three centered rows, including incomplete last rows.
        const cols = Math.ceil(n / 3);
        for (let k=0; k<n; k++) {
          const row = Math.floor(k / cols);
          const count = Math.min(cols, n-row*cols);
          const dx = (k%cols - (count-1)/2) * Math.min(90, 515 / Math.max(1,cols-1));
          person("rifle", x+dx, y+185+row*99, 90);
        }
      });
    }
    if (painted !== total) throw new Error("Incomplete company illustration");
    return cv.toDataURL("image/png");
  }

  function picture(spec, unit, letter) {
    return {
      formation: true,
      title: (unit.name ? unit.name + " · " : "") + (spec.title || "Company " + letter),
      description: spec.description,
      preview: draw(spec, unit, letter, 480),
      original: () => draw(spec, unit, letter, 1500)
    };
  }
  // The Union tables have a single aggregate row. Expand it only on the annual
  // infantry model, leaving the field records and the other eras unchanged.
  function unionAnnual(groups) {
    return groups.flatMap(group => {
      const units = group.units.filter(([, , key]) => key !== "inf-co");
      if (units.length === group.units.length) return [group];
      return [{...group, units}, {
        name: "10 infantry companies",
        units: Array.from("ABCDEFGHIK", letter => ["Company " + letter, "", "inf-co-" + letter])
      }];
    });
  }
  window.civilWarCompanies = {model, picture, unionAnnual, drawPerson};
})();
