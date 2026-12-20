// Scenes use one north-up coordinate system for the chart, routes and counters.
// The Modern Era player handles the timeline, hit targets and label placement.
const Industrial = (() => {
  "use strict";
  const blue = "#165c99", red = "#b02f23", gold = "#ffbe47";
  const scale = 2;

  function scene(config) {
    let chart;
    function draw(a) {
      chart ??= terrainChart(config);
      const { ctx, w, h, i, view, still, ease, ramp, blend } = a;
      const u = still ? 1 : a.u;
      const f = ease(u);
      // Finish panning before each chapter marker so a jump while paused
      // immediately shows the same sector as the selected entry.
      const camera = config.cameras[config.follow[i]];
      const next = config.cameras[config.follow[i + 1]];
      const [x, y, width, height] = view ? config.cameras[view - 1] :
        next && !still ? blend(camera, next, ease(ramp(u, .83, 1))) : camera;
      ctx.drawImage(chart, x * scale, y * scale, width * scale, height * scale, 0, 0, w, h);
      const project = ([px, py]) => [(px - x) * 1000 / width, (py - y) * 660 / height];
      // The player returns the tip of an arrow in viewport coordinates.
      function arrow(path, ...style) {
        const [px, py] = a.arrow(path.map(project), ...style);
        return [x + px * width / 1000, y + py * height / 660];
      }
      function unit(id, p, ...style) {
        a.unit(id, project(p), ...style);
      }
      function move(id, path, progress = f, offset, alpha = 1) {
        const color = config.units[id][3] === "red" ? red : blue;
        a.line(path.map(project), color + "a0", 2, [5, 6]);
        const pos = arrow(path, color, progress, .97, 5);
        unit(id, pos, offset, alpha);
        return pos;
      }
      function burst(p, strength = 1) {
        const s = still ? .36 : (a.t * .69 + Math.abs(p[0] + 3 * p[1]) * .013) % 1;
        const at = project(p);
        ctx.save();
        ctx.globalAlpha = 1 - s;
        a.dot(at, (8 + 21 * s) * strength, "#d361244b", "#963816", 1.8);
        a.dot(at, (5 + 9 * s) * strength, "#ffb63dba", "#fff0af", 1.3);
        ctx.restore();
        a.dot(at, 4.6 * strength, gold, "#743515", 1.5);
      }
      config.draw({
        ...a, blue, red, gold, u, f, unit, arrow, move, burst,
        point: p => a.point(project(p)),
        dot: (p, ...args) => a.dot(project(p), ...args),
        area: (path, ...args) => a.area(path.map(project), ...args),
        line: (path, ...args) => a.line(path.map(project), ...args),
        label: (name, p, ...args) => a.label(name, project(p), ...args),
        note: (name, p) => a.note(name, project(p))
      });
    }
    return { ...config, draw };
  }

  // Paint the base map once, at double resolution for the close views.
  function terrainChart(config) {
    const canvas = document.createElement("canvas");
    canvas.width = 1000 * scale;
    canvas.height = 660 * scale;
    const ctx = canvas.getContext("2d", { alpha: false });
    ctx.scale(scale, scale);
    ctx.lineCap = ctx.lineJoin = "round";
    let seed = [...config.folder].reduce((n, c) => n * 31 + c.charCodeAt(0) | 0, 1);
    function random() {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      return seed / 4294967296;
    }
    const pick = list => list[Math.floor(random() * list.length)];
    function path(points, close) {
      ctx.beginPath();
      for (const p of points) ctx.lineTo(...p);
      if (close) ctx.closePath();
    }
    function stroke(color, width, dash) {
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.setLineDash(dash);
      ctx.stroke();
    }
    function line(points, color, width = 1, dash = []) {
      path(points);
      stroke(color, width, dash);
    }
    function fill(color) {
      ctx.fillStyle = color;
      ctx.fill();
    }
    function area(points, color, edge, width = 1, dash = []) {
      path(points, true);
      fill(color);
      if (edge) stroke(edge, width, dash);
    }
    function dot([x, y], radius, color, edge, width = 1) {
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      if (color) fill(color);
      if (edge) stroke(edge, width, []);
    }
    function road(points, width = 4) {
      line(points, "#6f5037ca", width + 1.8);
      line(points, "#fff2cd", width);
      line(points, "#d4985e", width * .45);
    }
    function rail(points) {
      line(points, "#f9e7ba", 5);
      line(points, "#504538", 3);
      line(points, "#faeaca", 1.65, [5, 5]);
    }
    function trench(points, color = "#604636") {
      line(points, "#eddaafbd", 7);
      line(points, color, 2.6);
      line(points, color, 6, [1, 7]);
    }
    function river(points, width = 10) {
      line(points, "#4b665a", width + 2.4);
      line(points, "#bce4d6", width + .7);
      line(points, "#599cb0", width * .82);
      line(points, "#89c5c9", width * .36);
    }
    function water() {
      const tint = ctx.createLinearGradient(0, 0, 920, 740);
      tint.addColorStop(0, "#99cdc7");
      tint.addColorStop(.55, "#65a8b7");
      tint.addColorStop(1, "#508897");
      ctx.fillStyle = tint;
      ctx.fillRect(0, 0, 1000, 660);
      for (let j = 0; j < 6400; j++) {
        const x = random() * 1000, y = random() * 660, length = 2 + random() * 16;
        line([[x, y], [x + length, y - length * .085]], j % 3 ? "#efffd926" : "#19526622", .8);
      }
      for (let x = 0; x < 1000; x += 80) line([[x, 0], [x, 660]], "#21495b45", .8);
      for (let y = 0; y < 660; y += 80) line([[0, y], [1000, y]], "#21495b45", .8);
    }
    function land(points) {
      path(points, true);
      stroke("#aeede044", 39, []);
      stroke("#ccf5df70", 18, []);
      stroke("#345e57", 5, []);
      stroke("#faeac6", 3, []);
      fill("#b4b582");
    }
    function sea(points) {
      ctx.save();
      path(points, true);
      ctx.clip();
      water();
      path(points, true);
      stroke("#dcf6dc51", 50, []);
      stroke("#c6efda73", 24, []);
      ctx.restore();
      path(points, true);
      stroke("#365e55", 2.1, []);
    }
    function lake(points) {
      area(points, "#76b5bd", "#486758", 2.3);
      stroke("#c3e1ce", 1, []);
    }
    function fields() {
      ctx.fillStyle = "#c6bf8d";
      ctx.fillRect(0, 0, 1000, 660);
      const colors = ["#c5be8969", "#e9d19393", "#939a645a", "#f3dba96e", "#ada46572", "#b3b77c90"];
      ctx.save();
      ctx.rotate(-.29);
      for (let y = 0; y < 970;) {
        const height = 18 + random() * 42;
        for (let x = -220; x < 1000;) {
          const width = 18 + random() * 60;
          ctx.fillStyle = pick(colors);
          ctx.fillRect(x, y, width, height);
          if (random() < .35) {
            for (let z = x + 2; z < x + width; z += 3.4) {
              line([[z, y], [z, y + height]], "#65512a16", .7);
            }
          }
          line([[x, y + height], [x, y], [x + width, y]], "#72683f43", .7);
          x += width;
        }
        y += height;
      }
      ctx.restore();
      // Broad translucent washes break up the regular edges of farmland.
      for (let j = 0; j < 105; j++) {
        const x = random() * 1000, y = random() * 660, r = 45 + random() * 136;
        const wash = ctx.createRadialGradient(x, y, 0, x, y, r);
        wash.addColorStop(0, pick(["#fff4c580", "#e8ca9077", "#556a483b"]));
        wash.addColorStop(1, "#ffffff00");
        dot([x, y], r, wash);
      }
    }
    function hill([x, y], rx, ry, angle = 0) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle * Math.PI / 180);
      ctx.scale(rx, ry);
      const shade = ctx.createRadialGradient(-.32, -.3, .02, 0, 0, 1.18);
      shade.addColorStop(0, "#fff4c5cb");
      shade.addColorStop(.46, "#dcc79963");
      shade.addColorStop(.74, "#6a573d66");
      shade.addColorStop(1, "#473f2100");
      dot([0, 0], 1.2, shade);
      ctx.restore();
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle * Math.PI / 180);
      for (let n = 1; n <= 6; n++) {
        const ring = [];
        for (let j = 0; j <= 60; j++) {
          const a = Math.PI * j / 30;
          const r = n / 6 * (1 + .08 * Math.sin(3 * a) + .04 * Math.cos(7 * a));
          ring.push([r * rx * Math.cos(a), r * ry * Math.sin(a)]);
        }
        line(ring, "#7c60386b", .76);
      }
      ctx.restore();
    }
    function wood([x, y], rx, ry, angle = 0) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle * Math.PI / 180);
      ctx.beginPath();
      ctx.ellipse(0, 0, rx * .94, ry * .94, 0, 0, 2 * Math.PI);
      fill("#637449ad");
      const greens = ["#667a4e", "#849354", "#90a270", "#556f48", "#748b57"];
      for (let j = 0; j < rx * ry / 6; j++) {
        const a = random() * 2 * Math.PI, r = Math.sqrt(random()) * (1 + .09 * Math.sin(a * 6));
        const dx = rx * r * Math.cos(a), dy = ry * r * Math.sin(a), size = 1.8 + random() * 2.9;
        dot([dx + 1, dy + 1.5], size, "#31472da6");
        dot([dx, dy], size, pick(greens));
        dot([dx - .9, dy - 1.2], size * .58, "#d7d88f64");
      }
      ctx.restore();
    }
    function town([x, y], radius = 18) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(random() * .7 - .35);
      dot([0, 0], radius, "#eadab295");
      for (let dx = 3 - radius; dx < radius; dx += 7) {
        for (let dy = 3 - radius; dy < radius; dy += 6) {
          if (Math.hypot(dx, dy) > radius * (.7 + random() * .43)) continue;
          const w = 3 + random() * 3, h = 2.5 + random() * 2;
          ctx.fillStyle = "#655144bf";
          ctx.fillRect(dx + 1, dy + 1.3, w, h);
          ctx.fillStyle = pick(["#8e5840", "#9c7150", "#b68158", "#775d4b"]);
          ctx.fillRect(dx, dy, w, h);
          ctx.fillStyle = "#ffe2ae88";
          ctx.fillRect(dx, dy, w, h * .45);
        }
      }
      ctx.restore();
    }
    function fort([x, y], r = 8) {
      const points = [[0,-1],[1,-.3],[.7,.85],[-.7,.85],[-1,-.3]].map(([a,b]) => [x+a*r, y+b*r]);
      area(points, "#4f4130", "#fff2c4", 2);
      dot([x, y], r * .42, "#e6bc7d");
    }
    if (config.sea) water();
    else fields();
    config.terrain({ ctx, road, rail, trench, sea, land, river, lake, wood, hill, town, fort, line, dot, area });

    // A fine stipple keeps close views from looking flat without animating the grain.
    const tile = document.createElement("canvas");
    tile.width = tile.height = 192;
    const ink = tile.getContext("2d");
    const grain = ink.createImageData(192, 192);
    for (let j = 0; j < grain.data.length; j += 4) {
      const value = random() < .5 ? 255 : 0;
      grain.data[j] = grain.data[j + 1] = grain.data[j + 2] = value;
      grain.data[j + 3] = random() * 26;
    }
    ink.putImageData(grain, 0, 0);
    ctx.resetTransform();
    ctx.fillStyle = ctx.createPattern(tile, "repeat");
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    return canvas;
  }

  return { scene };
})();
