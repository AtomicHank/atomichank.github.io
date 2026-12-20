// The chart uses the 1200 by 560 coordinate system of harbor.webp. Project
// positions first, then paint symbols at screen size so the counters stay square.
window.createHarbor = function (canvas, repaint) {
  const ctx = canvas.getContext("2d");
  const images = {};
  for (const file of ["harbor.webp", "vessels.svg", "3-5.png", "1-5.png", "2-5.png", "2-1.png", "3-1.png", "kpa.png", "kpa-3-226.png"]) {
    const image = new Image();
    image.onload = repaint;
    image.src = "inchon/" + file;
    images[file.split(".")[0]] = image;
  }
  const clamp = x => Math.min(1, Math.max(0, x));
  const ramp = (t, a, b) => clamp((t - a) / (b - a));
  const ease = x => x * x * (3 - 2 * x);
  const mix = (a, b, t) => a + (b - a) * t;
  const blend = (a, b, t) => a.map((v, i) => mix(v, b[i], t));
  const full = [0, 0, 1200, 560];
  const frames = {
    harbor: full, green: [40, 100, 506, 290],
    red: [245, 0, 525, 285], blue: [562, 232, 636, 328]
  };
  const morning = [0, 49, 635, 370];
  const island = [135, 105, 392, 243];
  const landings = [275, 0, 842, 560];
  function camera(t, view, still) {
    if (view !== "follow") return frames[view];
    if (still) return t < 19 ? morning : t < 46 ? full : landings;
    if (t <= 12) return blend(morning, island, ease(ramp(t, 1, 12)));
    if (t <= 24) return blend(island, full, ease(ramp(t, 15, 24)));
    if (t <= 54) return blend(full, landings, ease(ramp(t, 39, 49)));
    return blend(landings, full, ease(ramp(t, 57, 64)));
  }

  // At low water the exposed edge advances away from the fixed shore.
  // Pairs are points on the shore and their corresponding low-water edge.
  const banks = [
    [[604,0,434,0],[538,18,408,17],[531,48,426,58],[509,63,399,91],
     [500,99,351,90],[494,126,298,131],[484,160,287,125],[414,192,264,151],
     [370,182,242,171],[340,176,251,205],[311,201,293,211]],
    [[412,204,413,204],[485,171,466,212],[512,225,465,265],[545,245,404,317],
     [478,286,369,338],[417,320,344,316]],
    [[772,331,648,327],[821,363,710,388],[851,423,671,413],[874,478,687,461],
     [814,492,676,491],[830,517,729,517],[863,535,773,524],[910,560,795,560]]
  ];
  const waves = [
    // Short, staggered formations approaching perpendicular to the seawalls.
    // Between seconds 46 and 54, 25 local minutes elapse. The first waves
    // reach Blue at 17:32 (+0.64 seconds) and Red at 17:33 (+0.96).
    { id: "3-5", label: "3/5", from: [115,206], beach: [302,216], goal: [360,242], start: 0, shore: 8, inside: 17 },
    { id: "1-5", label: "1/5", from: [136,58], beach: [503,83], goal: [577,62], start: 40, shore: 46.96, inside: 54 },
    { id: "2-5", label: "2/5", from: [96,145], beach: [489,139], goal: [613,171], start: 40, shore: 46.96, inside: 64 },
    { id: "2-1", label: "2/1", from: [294,430], beach: [834,386], goal: [992,324], start: 35, shore: 46.64, inside: 63, tracked: true },
    { id: "3-1", label: "3/1", from: [369,507], beach: [865,460], goal: [1030,478], start: 35, shore: 46.64, inside: 64, tracked: true }
  ];
  const beaches = [
    ["Green", "#146340", [311,201], [292,234], [244,289]],
    ["Red", "#a52b20", [509,63], [484,161], [381,35]],
    ["Blue", "#174c9d", [821,363], [874,478], [728,329]]
  ];
  let width, height, size, sx, sy, x0, y0, t, drift;
  const xy = ([x, y]) => [(x - x0) * sx, (y - y0) * sy];
  const used = [];

  function line(points, stroke, weight, fill) {
    ctx.beginPath();
    for (const p of points) ctx.lineTo(...p);
    if (fill) {
      ctx.closePath();
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = weight;
      ctx.stroke();
    }
  }

  function circle(x, y, radius, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, 2 * Math.PI);
    ctx.fill();
  }

  function box(x, y, w, h, color, stroke) {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, 3);
    ctx.fillStyle = color;
    ctx.fill();
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 1.2;
      ctx.stroke();
    }
  }

  function mudflats(level) {
    const exposed = ease(ramp(1 - level, .09, .94));
    if (exposed <= 0) return;
    for (const bank of banks) {
      const coast = bank.map(p => xy(p));
      const edge = amount => bank.map(([x, y, a, b]) => xy([mix(x,a,amount), mix(y,b,amount)]));
      for (const [k, fill] of [[1,"#8c8a75b5"], [.83,"#b19e7fbb"], [.53,"#ccaf87b8"]]) {
        const margin = edge(k * exposed);
        line([...coast, ...margin.slice().reverse()], null, 0, fill);
        line(margin, k === 1 ? "#daf1dda8" : "#7a6e5552", 1.2);
      }
    }
  }

  function terrain(level, minute) {
    ctx.drawImage(images.harbor, -x0 * sx, -y0 * sy, 1200 * sx, 560 * sy);
    mudflats(level);
    const light = clamp((475 - minute) / 90) * .14 + ramp(minute, 1020, 1132) * .41;
    if (light) {
      const gradient = ctx.createLinearGradient(0, 0, width, height);
      gradient.addColorStop(0, "#ffaf53");
      gradient.addColorStop(1, "#372749");
      ctx.globalAlpha = light;
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);
      ctx.globalAlpha = 1;
    }
    for (let x = 25; x < 1200; x += 100) {
      line([xy([x,0]),xy([x,560])], "#103a4830", .8);
      for (let y = 25; y < 560; y += 100) {
        const [u,v] = xy([x,y]);
        line([[u-5,v],[u+5,v]], "#173b444a", 1);
        line([[u,v-5],[u,v+5]], "#173b444a", 1);
      }
    }
    for (let y = 25; y < 560; y += 100) line([xy([0,y]),xy([1200,y])], "#103a4830", .8);
    for (const [,color,a,b] of beaches) {
      line([xy(a),xy(b)], "#fff6dc", size * 9);
      line([xy(a),xy(b)], color, size * 5.5);
    }
  }

  function vessel(center, angle, kind, length, speed) {
    const sheet = images.vessels;
    if (!sheet.naturalWidth) return;
    const rect = [[0,0,240,44],[0,44,124,58],[0,102,124,62]][kind];
    const beam = length * rect[3] / rect[2];
    ctx.save();
    ctx.translate(...center);
    ctx.rotate(angle);
    if (speed > 0) {
      // A broken pair of crests and a translucent propeller wash.
      const trail = length * speed;
      const wash = ctx.createLinearGradient(-trail * 1.7, 0, 0, 0);
      wash.addColorStop(0, "#f5ffff00");
      wash.addColorStop(1, "#edffffc2");
      line([[0,0],[-trail * 1.7,-beam],[-trail * 1.7,beam]], null, 0, wash);
      for (const sign of [-1,1]) {
        const offset = (drift * 1.7) % 1;
        for (let i = 0; i < 6; i++) {
          const u = (i + offset) / 6;
          line([[-trail*u, sign*beam*(.35+.64*u)],[-trail*(u+.115), sign*beam*(.43+.64*u)]], "#edffffd9", 1.35);
        }
      }
    }
    ctx.drawImage(sheet, ...rect, -length/2, -beam/2, length, beam);
    ctx.restore();
  }

  // A battalion symbol appears only once Marines are on land. The small
  // groups in front of it show parties moving inland from the landing point.
  function landing(wave) {
    const { id, label, from, beach, goal, start, shore, inside, tracked } = wave;
    if (t < start) return;
    const a = xy(from), b = xy(beach), c = xy(goal);
    const angle = Math.atan2(b[1] - a[1], b[0] - a[0]);
    const length = Math.min(47, Math.max(19, 22 + 15 * (sx - .55))) * size;
    const approach = ramp(t, start, shore);
    const advance = ease(ramp(t, shore + .8, inside));
    const opacity = 1 - ramp(t, shore + 1.9, shore + 4.2);
    const column = id === "3-5" ? 2 : 1;
    const bow = [b[0] - length * .45, b[1]];
    const lead = blend(a, bow, approach);
    if (opacity > 0) {
      ctx.globalAlpha = opacity;
      for (let rank = 2; rank >= 0; rank--) {
        for (let file = 0; file < column; file++) {
          const lag = rank * length * (1.36 - .33 * approach);
          const side = (file - (column - 1) / 2) * length * .66 + (rank % 2 ? .24 : -.08) * length;
          vessel([lead[0] - lag, lead[1] - lag * Math.sin(angle) + side], angle,
            tracked ? 2 : 1, length, 1.6 * (1 - ramp(approach, .87, 1)));
        }
      }
      ctx.globalAlpha = 1;
    }
    if (t < shore) {
      const lift = length * (column === 2 ? .95 : .56) + 10;
      tag(id === "3-5" ? "G + H   ·   3/5" : label, [lead[0] - .85 * length, lead[1] - lift], "#103b60");
      return;
    }
    const position = blend(b,c,advance);
    if (advance > 0) {
      ctx.setLineDash([4,3]);
      line([b,position], "#1d4388ca", 2.8);
      ctx.setLineDash([]);
    }
    const reveal = ramp(t, shore + 1.3, shore + 3.1);
    if (advance < 1) {
      for (let i = 0; i < 3; i++) {
        if (t < shore + i * .72) continue;
        const f = ease(ramp(t, shore + i * .72, inside - 1 + .4 * i));
        const [x,y] = blend(b,c,f);
        const j = (i - 1) * 10 * size;
        for (let k = 0; k < 4; k++) {
          const dx = x - (k%2) * 6 + 4, dy = y + j - (k>>1) * 5;
          circle(dx,dy,2.7*size,"#ffefd2");
          circle(dx,dy,1.9*size,"#173866");
        }
      }
    }
    if (reveal) counter(position, label, id, reveal);
  }

  function reserve(x, y, w, h, required = false) {
    const r = [x-w/2-2, y-h/2-2, x+w/2+2, y+h/2+2];
    if (r[0] < 0 || r[2] > width || r[1] < 0 || r[3] > height) return false;
    if (!required && used.some(b => r[0] < b[2] && r[2] > b[0] && r[1] < b[3] && r[3] > b[1])) return false;
    used.push(r);
    return true;
  }

  function tag(label, [x, y], color, link) {
    ctx.font = "bold " + Math.max(10, 12.5 * size) + "px Segoe UI, sans-serif";
    const w = ctx.measureText(label).width + 13, h = 22 * size;
    if (link && (link[0] < 0 || link[1] < 0 || link[0] > width || link[1] > height)) return;
    if (!link && (x < -w/2 || x > width+w/2 || y < -h || y > height)) return;
    if (link && y < 55 && x < 60 + w/2) x = 60 + w/2;
    x = Math.max(w/2+4, Math.min(width-w/2-4, x));
    y = Math.max(h/2+4, Math.min(height-h/2-4, y));
    for (const dy of [0, h+6, -h-6, 2*h+11, -2*h-11]) {
      if (!reserve(x, y+dy, w, h)) continue;
      if (link) line([[x,y+dy],link], "#18353aea", 1.4);
      box(x-w/2, y+dy-h/2, w, h, color, "#fff9e5");
      ctx.fillStyle = "#fff";
      ctx.fillText(label, x, y+dy);
      return;
    }
  }

  function counter([x,y], label, id, visibility) {
    const image = images[id];
    if (!image.naturalWidth || visibility <= 0) return;
    const kpa = id.startsWith("kpa");
    const density = Math.min(1, Math.max(.74, sy * 1.5));
    const s = Math.min(60, (kpa ? 36 : 42) * size * (1 + clamp(sx-1)*.32)) * density;
    const h = Math.max(11, 16 * size * density);
    if (x < 0 || y < 0 || x > width || y > height) return;
    const center = [x, y];
    // Adjacent battalions land very close together. Keep their labels apart
    // without changing the route, even in a small whole-harbor view.
    const spacing = s + h + 5;
    const redGap = Math.max(0, spacing - 56 * sy) * (1 - ramp(t,51,56));
    const blueGap = Math.max(0, spacing - 74 * sy) * (1 - ramp(t,51,56));
    if (id === "1-5") y -= redGap * .42;
    if (id === "2-5") y += redGap * .58;
    if (id === "2-1") y -= blueGap * .8;
    if (id === "3-1") y += blueGap * .2;
    x = Math.min(width - s/2 - 4, Math.max(s/2+4, x));
    y = Math.min(height - s/2 - h - 4, Math.max(s/2+4, y));
    if (!reserve(x, y+h/2, s, s+h, true)) return;
    if (Math.abs(y-center[1]) > s/2) line([center,[x,y]], "#123b5a", 1.3);
    ctx.globalAlpha = visibility;
    ctx.shadowColor = "#1f241e75";
    ctx.shadowBlur = 4;
    ctx.shadowOffsetY = 2;
    box(x-s/2, y-s/2, s, s+h, kpa ? "#79221a" : "#102f56", "#f7eaca");
    ctx.shadowBlur = ctx.shadowOffsetY = 0;
    ctx.drawImage(image, x-s/2, y-s/2, s, s);
    ctx.font = "bold " + (h-2) + "px Segoe UI, sans-serif";
    ctx.fillStyle = "#fff";
    ctx.fillText(label, x, y+s/2+h/2);
    ctx.globalAlpha = 1;
  }

  function place(label, pos, scale, water = false, capital = false) {
    let [x,y] = xy(pos);
    const font = Math.max(11, scale * size);
    ctx.font = (capital ? "bold " : "italic bold ") + font + "px Georgia, serif";
    const w = ctx.measureText(label).width;
    if (!reserve(x,y,w,font*1.1)) {
      if (label === "Wolmi-do") y += 14;
      else if (label.endsWith("Hill")) x += 35;
      else return;
      if (!reserve(x,y,w,font*1.1)) return;
    }
    ctx.strokeStyle = water ? "#dbf4ebde" : "#fff3d4f5";
    ctx.lineWidth = 3;
    ctx.strokeText(label,x,y);
    ctx.fillStyle = water ? "#11384a" : "#493423";
    ctx.fillText(label,x,y);
  }

  function labels(level, view) {
    for (const [name,color,a,b,pos] of beaches) {
      tag(name.toUpperCase() + (width > 455 ? " BEACH" : ""), xy(pos), color, xy(blend(a,b,.5)));
    }
    place("Wolmi-do", [366,325], 19, true);
    place("I N C H O N", [807,244], 22, false, true);
    place("Cemetery Hill", [703,57], 15);
    place("Observatory Hill", [751,158], 15);
    if (sx > 1.15 && t < 14) place("Radio Hill", [357,185], 14);
    if (level < .35) place("Mudflats", [765,459], 16, true);
    if (sx > .7 && level > .38) place("Causeway", [455,218], 13, true);
    if (view === "harbor" || view === "follow") place("To Seoul ↗", [1112,129], 15);
  }

  function smoke(point, start) {
    const age = t - start;
    if (age < 0 || age > 8) return;
    const [x,y] = xy(point);
    const f = ramp(age,0,8);
    for (let i=0; i<7; i++) {
      const px = x + (32*f + Math.sin(i*3)*11) * size;
      const py = y - (47*f + Math.cos(i*2)*9) * size;
      circle(px, py, (5 + 15*f + i*.8)*size, "rgba(54,47,38," + .19*(1-f) + ")");
    }
  }

  function navalCover(still) {
    const visible = 1 - ramp(t,14,18) + ramp(t,33,36) - ramp(t,49,53);
    if (!visible) return;
    const length = Math.min(146, 60 + sx * 38) * size;
    ctx.globalAlpha = visible;
    vessel(xy([107,330]), -.58, 0, length, .42);
    vessel(xy([191,386]), -.65, 0, length*.85, .44);
    ctx.globalAlpha = 1;
    const salvos = [[0,[350,221]], [2,[373,204]], [4.1,[346,258]], [6,[380,231]],
      [35,[538,130]], [37,[874,410]], [40,[552,88]], [42,[939,440]]];
    for (const [start,point] of salvos) {
      if (t < start || t > start + 9) continue;
      const age = t - start;
      if (!still && age < .5) {
        const [x,y] = xy([107,330]);
        circle(x+length*.32,y-length*.23, 8*(1-age*2), "#fff5be");
      }
      smoke(point,start+.46);
    }
  }

  function flare() {
    const f = ramp(t,54,58.4);
    if (f === 0 || f === 1) return;
    const [x,y] = xy([570,61]);
    const tip = [x + 12 + 30*f,y - (y-10) * Math.sin(Math.PI * f)];
    ctx.globalAlpha = 1 - ramp(f,.62,1);
    line([[x,y],tip], "#fff3b1cf", 2);
    ctx.shadowColor = "#ec7500";
    ctx.shadowBlur = 18;
    circle(...tip, 8, "#ffad1b");
    ctx.shadowBlur = 0;
    circle(...tip, 4, "#fff6cd");
    ctx.globalAlpha = 1;
  }

  return function render({ seconds, minute, level, reducedMotion, view }) {
    if (!images.harbor.naturalWidth) return;
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    if (!width || !height) return;
    const ratio = Math.min(2, window.devicePixelRatio || 1);
    if (canvas.width !== Math.round(width * ratio) || canvas.height !== Math.round(height * ratio)) {
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
    }
    ctx.setTransform(ratio,0,0,ratio,0,0);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.lineCap = ctx.lineJoin = "round";
    t = seconds;
    drift = reducedMotion ? 0 : t;
    size = Math.max(.69, Math.min(1.25, width / 790));
    const [left,top,w,h] = camera(t,view,reducedMotion);
    // Expand the camera around its center where the chart has room.
    const frameW = Math.min(1200, Math.max(w,h*width/height));
    const frameH = Math.min(560, Math.max(h,w*height/width));
    x0 = Math.max(0, Math.min(1200-frameW,left+(w-frameW)/2));
    y0 = Math.max(0, Math.min(560-frameH,top+(h-frameH)/2));
    sx = width/frameW;
    sy = height/frameH;
    used.length = 0;
    used.push([0,0,Math.min(65,width*.128),Math.min(86,height*.21)], [0,height-50,145,height]);
    terrain(level,minute);
    navalCover(reducedMotion);
    counter(xy([400,246]), "3/226", "kpa-3-226", 1-ramp(t,11,15));
    counter(xy([619,114]), "KPA", "kpa", 1-ramp(t,47.5,50));
    counter(xy([977,395]), "KPA", "kpa", 1-ramp(t,48,51));
    waves.forEach(landing);
    labels(level,view);
    if (!reducedMotion) flare();
  };
};
