// Illustrated section through the wall at Red Beach. The harbor recedes
// behind the cut, while the near waterline rises and falls against the stone.
window.createSeawall = function createSeawall(canvas) {
  const c = canvas.getContext("2d", { alpha: false });
  const clamp = n => Math.max(0, Math.min(1, n));
  const ease = n => clamp(n) ** 2 * (3 - 2 * clamp(n));
  const paths = new Map();
  function draw(d, fill, stroke, weight = 1) {
    if (!paths.has(d)) paths.set(d, new Path2D(d));
    const path = paths.get(d);
    if (fill) {
      c.fillStyle = fill;
      c.fill(path);
    }
    if (stroke) {
      c.lineWidth = weight;
      c.strokeStyle = stroke;
      c.stroke(path);
    }
    return path;
  }
  function box(x, y, w, h, color) {
    c.fillStyle = color;
    c.fillRect(x, y, w, h);
  }
  function disc(x, y, r, color) {
    c.beginPath();
    c.arc(x, y, r, 0, Math.PI * 2);
    c.fillStyle = color;
    c.fill();
  }
  function band(y, end, ...colors) {
    const gradient = c.createLinearGradient(0, y, 0, end);
    colors.forEach((color, i) => gradient.addColorStop(i / (colors.length - 1), color));
    return gradient;
  }

  // Repeatable texture keeps the mud, masonry and ripples in place on seeks.
  let seed = 1950;
  function random() {
    seed = seed * 16807 % 2147483647;
    return seed / 2147483647;
  }
  const marks = Array.from({ length: 170 }, () => [random(), random(), random()]);
  const grain = document.createElement("canvas");
  grain.width = 720;
  grain.height = 360;
  const brush = grain.getContext("2d");
  const paper = brush.createImageData(720, 360);
  for (let i = 0; i < paper.data.length; i += 4) {
    paper.data[i] = paper.data[i + 1] = paper.data[i + 2] = random() < .5 ? 255 : 0;
    paper.data[i + 3] = random() * 18;
  }
  brush.putImageData(paper, 0, 0);

  function harbor(minute, light, time) {
    box(0, 0, 720, 151, band(0, 150, "#6298b1", "#bee1df", "#fff4d4"));
    c.globalAlpha = light;
    box(0, 0, 720, 151, band(0, 145, "#675978", "#f39260", "#ffd987"));
    c.globalAlpha = 1;
    const x = 483 - (minute - 385) * .405;
    const y = 111 - 187 * Math.sin(Math.PI * (minute - 370) / 770);
    const glow = c.createRadialGradient(x, y, 12, x, y, 106);
    glow.addColorStop(0, "#ffe8a6cc");
    glow.addColorStop(1, "#ffdf9a00");
    disc(x, y, 106, glow);
    disc(x, y, 20, "#fffae1");
    c.save();
    c.translate(-time * .62, 0);
    draw("M-5 37H212L161 33Q147 24 118 26Q91 13 67 21L50 28Q33 27 30 32ZM239 58H460L430 54Q413 45 390 49Q350 33 310 51L285 53ZM408 20H650L612 16Q582 4 557 10L497 14Z", "#fff1d788");
    draw("M73 80H245L217 76L146 77ZM310 89H425L391 86ZM570 46H773V33L696 39L648 38Z", "#fff0ce85");
    c.restore();
    draw("M0 94L37 100 87 76 101 81 165 67 193 84 219 85 277 109 335 92 348 97 387 86 415 99 429 98 495 117 572 72 624 85 696 61 721 62V157H0Z", "#8298a7");
    draw("M0 104L79 82 104 94 124 92 156 112 185 116 228 126 280 128 352 111 384 113 425 105 481 124 615 79 720 91V153H0Z", "#597888");
    draw("M0 117L38 102 73 113 108 116 170 142H332L435 128 493 111 508 114 584 94 660 98 720 90V155H0Z", "#355662");
    box(0, 100, 720, 50, band(100, 150, "#f9e4c900", "#ffedc08c"));
    // Breakwater and a pair of derricks across the basin.
    draw("M307 149V143H389V136H410V129L427 122 447 129V137H461V131H474V124H500V130H526V115H552V149Z", "#455965");
    draw("M355 144V114H365V144M350 115H369L334 86 355 115M334 86L365 114 357 101 334 86V110M410 131V102H418V131M406 102H424L389 78 410 102M389 78L419 102 411 91 389 78V99", null, "#435663", 2);
    draw("M539 177V120H565V109H592V80H625V112H649V97H690V76H720V177Z", "#52616a");
    draw("M559 176V135L610 110 651 128 668 118 720 125V177Z", "#b5865c");
    draw("M608 110L671 97 720 113V134L650 130Z", "#414952");
    draw("M554 137L608 109 655 132M610 109L670 96 720 111", null, "#282f3a", 5);
    for (let i = 0; i < 7; i++) {
      box(576 + i * 21, 139, 13, 16, "#293f4b");
      box(576 + i * 21, 139, 13, 3, "#e4c186");
    }
    draw("M651 100L654 33H667L671 100ZM684 102L687 55H696L698 107Z", "#76554b");
    box(651, 28, 19, 7, "#48383a");
    box(685, 53, 14, 5, "#48383a");
    box(654, 35, 4, 64, "#e4a866");
    draw("M603 168V77M588 85H617M591 95H615", null, "#382f2f", 4);
    draw("M459 120Q542 136 590 84Q620 100 720 54M479 124Q547 143 614 85Q633 110 720 74", null, "#272d33", 1.5);
    box(540, 162, 180, 13, "#413f3c");
    return x;
  }

  function ship(x, y, scale) {
    c.save();
    c.translate(x, y);
    c.scale(scale, scale);
    draw("M0 0L-7 -12H12V-17H25V-12H30V-18H52V-26H68V-35H79V-25H91V-20H105V-29H117V-18H125V-13H134V-19H148V-13H151L170 -17 155 -2Z", "#273d4c");
    draw("M30 -17L49 -66 103 -17M49 -66V-18M37 -53H61M117 -22L134 -42V-16M22 -15L1 -20M145 -17L163 -22", null, "#273d4c", 2.2);
    box(0, -4, 156, 3, "#775246");
    box(49, 1, 110, 2, "#f3f0c1");
    c.restore();
  }

  // Perspective ripples meet the horizontal section at the front of the scene.
  function water(surface, sun, time, light) {
    box(0, 148, 550, surface - 146, band(148, surface, "#a9c5c0", "#54929f", "#3c7785"));
    c.globalAlpha = light * .84;
    box(0, 148, 550, surface - 146, band(148, surface, "#f7b578", "#bb7270", "#395a71"));
    c.globalAlpha = 1;
    for (const [x, y, n] of marks) {
      const left = 548 * x + Math.sin(n * 178 + time * 1.45) * 4;
      const glint = Math.abs(left - sun) < 12 + y * 66;
      const color = glint ? "#fff0bbbd" : n > .5 ? "#eef9e657" : "#1d54636b";
      box(left - 9, 148 + y * (surface - 148), 3 + n * 27, 1 + y * 1.6, color);
    }
    ship(206, 154, .46);
    ship(24, 165, .86);
    draw("M14 169H145L80 171 78 174H130L31 176Z", "#19364569");
    box(0, surface, 545, 360 - surface, band(surface, 360, "#256679", "#104458", "#0c3446"));
    for (const [x, y, n] of marks) {
      box(540 * x, surface + y * (350 - surface), n * 12 + 1, 1.4, "#8bd4c832");
    }
    box(0, surface - 1, 542, 3, "#b0e7dc");
    box(0, surface + 3, 542, 7, "#73c7be47");
  }

  function flats(surface) {
    const width = (surface - 265) * 7.5;
    if (width > 0) {
      const edge = 540 - width;
      c.save();
      c.beginPath();
      c.moveTo(540, 168);
      c.bezierCurveTo(540 - width * .27, 194, edge + width * .16, 173, edge + width * .16, 218);
      c.bezierCurveTo(edge + width * .12, 246, edge - width * .06, surface - 30, edge, surface);
      c.strokeStyle = "#dce6c8";
      c.lineWidth = 2.7;
      c.stroke();
      c.lineTo(540, surface);
      c.closePath();
      c.clip();
      box(0, 165, 540, 175, band(165, 335, "#756354", "#c5a376", "#926a4c"));
      for (const [x, y, n] of marks) {
        box(540 * x, 170 + y * 170, 5 + n * 32, 1.2 + n * 1.6, n > .55 ? "#614f3f6b" : "#f1d3a586");
      }
      draw("M159 236L396 240 268 254 310 261 489 265 271 266 243 254 349 242 156 240ZM47 304L235 290 186 304 286 306 132 309 214 293ZM392 204L522 201 464 198Z", "#96b7ae");
      c.restore();
    }
    c.save();
    c.clip(draw("M-4 338L41 332 68 334 131 319 163 320 202 308 235 308 280 298 298 300 383 284 407 285 451 276 478 278 530 264H547V360H-4Z", band(262, 360, "#745a46", "#443932")));
    for (const [x, y, n] of marks) {
      box(x * 540, 267 + y * 90, 2 + n * 22, n * 3 + 1, "#e9c1884a");
    }
    box(0, surface, 540, 360 - surface, "#0b354589");
    c.restore();
  }

  function wall() {
    box(538, 176, 182, 184, "#453b39");
    for (let row = 0; row < 9; row++) {
      for (let col = 0; col < 5; col++) {
        const x = 538 + col * 54 - (row % 2 ? 23 : 0);
        const y = 184 + row * 21;
        const start = Math.max(x, 538);
        const tone = ["#967859", "#856748", "#a48965", "#99714d"][(row + col * 3) % 4];
        box(start, y, x + 51 - start, 18, tone);
        box(start, y, x + 51 - start, 2.2, "#e9cc94a1");
        box(start, y, 4, 18, "#e9c582a6");
      }
    }
    box(538, 181, 182, 179, band(182, 319, "#53342420", "#274440a9", "#122f3aeb"));
    box(531, 171, 189, 10, "#e5bd87");
    box(531, 177, 189, 5, "#74543a");
    box(538, 182, 182, 5, "#30252189");
    box(553, 156, 12, 15, "#1c2a2e");
    box(549, 154, 20, 6, "#253538");
    // Alternating bands on a tide staff provide a fixed visual reference.
    box(588, 192, 21, 151, "#282b2a");
    for (let i = 0; i < 14; i++) {
      box(591, 195 + i * 10, 15, 10, i % 2 ? "#b64130" : "#ffe5af");
    }
  }

  function craft(bow, y, time, minute) {
    c.save();
    c.translate(bow, y);
    c.globalAlpha = 1 - ease((minute - 1050) / 4);
    draw("M-170 -7L-237 1 -188 1 -260 6 -143 4 -104 2Z", "#f1f8dbbd");
    for (let i = 0; i < 21; i++) {
      const x = (time * 47 + i * 31) % 122;
      disc(-165 - x, -Math.sin(Math.PI * x / 122) * (i % 7) + i % 5, (122 - x) / 30, "#f5fff0a1");
    }
    c.globalAlpha = 1;
    draw("M-172 -17H-132V-29H-113V-16H-17L-8 -27H1L-6 10H-167Z", "#2a3841");
    draw("M-168 -16L-141 -17V-22H-120V-15H-11L-8 -19 -12 0H-166Z", "#7d9297");
    draw("M-164 -14H-13M-155 -6H-32", null, "#bed0c7", 2);
    box(-166, 0, 159, 6, "#873a29");
    box(-162, -45, 2, 30, "#283941");
    // The coxswain stays astern as each man in turn moves up to the bow.
    for (let i = 6; i >= 0; i--) {
      const until = 1057 + 9 * i - minute;
      const driver = i === 6;
      if (!driver && until <= 0) continue;
      const rise = driver ? 0 : ease(1 - until / 2);
      const queue = Math.min(i, Math.max(0, (until - 2) / 9));
      const x = driver ? -139 : -37 - queue * 17 + 27 * rise;
      const top = driver ? -35 : -27 + (i % 2) * 2 - 13 * rise;
      box(x - 5, top + 3, 11, 7 + 11 * rise, "#41482e");
      disc(x, top, 4.7, "#29312a");
      box(x - 5, top - 1, 11, 2, "#566042");
    }
    box(-172, 2, 178, 12, "#1c5e70ba");
    draw("M-183 1L-105 0 -18 1 4 -3 13 1 -9 3 -47 2 -101 4Z", "#fbf3d9");
    c.restore();
  }

  function marine(x, y, slope, step) {
    c.save();
    c.translate(x, y);
    const stride = Math.sin(step) * 5;
    c.strokeStyle = "#1f2c2d";
    c.lineWidth = 3.8;
    c.beginPath();
    for (const side of [-1, 1]) {
      const offset = side * stride;
      c.moveTo(0, -12);
      c.lineTo(2 + offset * .55, -6);
      c.lineTo(offset - 1, -offset * slope);
      c.moveTo(1, -21);
      c.lineTo(slope ? 9 : 5 - offset, slope ? -20 - offset : -14);
    }
    c.stroke();
    draw("M-6 -23L4 -25 6 -15 -3 -10 -7 -12Z", "#26332a");
    box(-8, -23, 6, 8, "#51543d");
    disc(3, -26, 4.8, "#27332c");
    box(-2, -28, 11, 2, "#596140");
    c.restore();
  }

  function landing(minute, surface, time) {
    if (minute < 1032) return;
    const approach = 1 - clamp((1053 - minute) / 21) ** 1.4;
    const raise = ease((minute - 1053) / 4);
    const base = surface - 14 + Math.sin(time * 2.6) * 1.35;
    const rise = base - 170;
    const span = Math.sqrt(Math.max(0, 62 ** 2 - rise ** 2));
    const bow = -26 + (578 - span) * approach;
    craft(bow, base + 14, time, minute);
    c.save();
    c.translate(bow - 10, base);
    c.rotate(-Math.PI + (Math.PI - Math.atan2(rise, span)) * raise);
    box(-3, -5, 76, 2.8, "#583d21");
    box(-3, 2, 76, 2.8, "#583d21");
    for (let j = 0; j < 11; j++) box(j * 7, -4, 2.5, 8, "#f3cf86");
    c.restore();

    for (let i = 0; i < 6; i++) {
      const age = minute - 1057 - i * 9;
      if (age < 0 || age > 28) continue;
      const climb = clamp(age / 7);
      const walk = Math.max(0, age - 7);
      marine(542 - span * (1 - climb) + walk * 10, base - rise * climb, climb < 1 ? rise / span : 0, age * 3.6);
    }
  }

  return function render({ minute, level, seconds, reducedMotion }) {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const width = Math.round(canvas.clientWidth * ratio);
    const height = Math.round(canvas.clientHeight * ratio);
    if (!width || !height) return;
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
    c.setTransform(width / 720, 0, 0, height / 360, 0, 0);
    const time = reducedMotion ? 0 : seconds;
    const surface = 336 - 130 * clamp(level);
    const sunset = ease((minute - 955) / 177);
    const light = ease((555 - minute) / 220) * .65 + sunset;
    const sun = harbor(minute, light, time);
    water(surface, sun, time, light);
    flats(surface);
    wall();
    landing(minute, surface, time);
    c.globalAlpha = sunset * .37;
    box(0, 0, 720, 360, band(0, 360, "#332552", "#b5512200", "#211c3e"));
    c.globalAlpha = 1;
    c.drawImage(grain, 0, 0);
  };
};
