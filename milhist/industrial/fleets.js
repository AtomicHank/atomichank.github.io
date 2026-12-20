// The naval charts share a heading convention of degrees clockwise from north.
function Fleet({ ctx, point, line, dot, unit, blend, f, i, t, k, still, gold, burst, blue, red }) {
  const ivory = "#fff4d5", ink = "#122e3d";
  const scale = (point([100,0])[0] - point([0,0])[0]) / 100;
  const distance = (p, q) => Math.hypot(q[0] - p[0], q[1] - p[1]);
  function bearing(p, q) {
    return Math.atan2(q[0] - p[0], p[1] - q[1]) * 180 / Math.PI;
  }
  function vessel(p, heading, color, kind = "ship", alpha = 1, moving = true) {
    const heavy = kind === "carrier";
    const size = Math.min(k * 1.6, scale) * (heavy ? 1.75 : kind === "ship" ? 1 : .72);
    ctx.save();
    ctx.translate(...point(p));
    ctx.rotate(heading * Math.PI / 180);
    ctx.scale(size, size);
    ctx.globalAlpha *= alpha;
    if (moving) {
      ctx.strokeStyle = "#f3ffffbb";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(-9, 24);
      ctx.lineTo(-3, 5);
      ctx.lineTo(3, 5);
      ctx.lineTo(9, 24);
      ctx.stroke();
      ctx.fillStyle = "#dbffff85";
      ctx.fillRect(-2, 11, 4, still ? 9 : 9 + 2 * Math.sin(t * 7 + p[0] / 13));
    }
    // Colored hull, pale deck edge and centerline fittings.
    ctx.beginPath();
    ctx.moveTo(0, -16);
    ctx.quadraticCurveTo(6, -11, 5, 6);
    ctx.quadraticCurveTo(5, 14, 0, 14);
    ctx.quadraticCurveTo(-5, 14, -5, 6);
    ctx.quadraticCurveTo(-6, -11, 0, -16);
    ctx.fillStyle = color;
    ctx.strokeStyle = ink;
    ctx.lineWidth = 3.2;
    ctx.stroke();
    ctx.strokeStyle = ivory;
    ctx.lineWidth = 1.9;
    ctx.stroke();
    ctx.fill();
    if (heavy) {
      ctx.fillRect(-5, -12, 10, 25);
      ctx.fillStyle = ivory;
      ctx.fillRect(-4, -11, 8, 23);
      ctx.fillStyle = color;
      ctx.fillRect(-3.2, -10.5, 6.4, 22);
      ctx.fillStyle = ink;
      ctx.fillRect(3, -5, 3, 7);
      ctx.fillStyle = ivory;
      for (let y = -9; y <= 9; y += 4) ctx.fillRect(-.45, y, .9, 2.4);
    } else {
      ctx.fillStyle = ink;
      ctx.fillRect(-2.8, -5, 5.6, 10);
      ctx.fillStyle = ivory;
      ctx.fillRect(-2.2, -3, 4.4, 2.5);
      if (kind === "ship") {
        ctx.fillRect(-2, -10, 4, 4);
        ctx.fillRect(-2, 6, 4, 4);
      }
    }
    ctx.restore();
  }

  // A track starts with a position, then a point or list of turns per event.
  // Each ship follows its predecessor through the same turning point.
  function sail(id, track, count, offset, first = 0, kind = "ship", alpha = 1) {
    const step = i - first;
    if (step < 0 || step + 1 >= track.length) return [];
    const color = window.battle.units[id][3] === "red" ? red : blue;
    const positions = [track[0]];
    let start = 0;
    for (let n = 1; n <= step + 1; n++) {
      if (n === step + 1) start = positions.length - 1;
      const waypoints = track[n];
      if (Array.isArray(waypoints[0])) positions.push(...waypoints);
      else positions.push(waypoints);
    }
    const lengths = [0];
    for (let n = 1; n < positions.length; n++) {
      lengths.push(lengths[n-1] + distance(positions[n-1], positions[n]));
    }
    const head = lengths[start] + f * (lengths.at(-1) - lengths[start]);
    function locate(d) {
      let n = 1;
      while (n < lengths.length - 1 && lengths[n] < d) n++;
      const a = positions[n-1], b = positions[n];
      return blend(a, b, (d - lengths[n-1]) / (lengths[n] - lengths[n-1] || 1));
    }
    const spacing = kind === "ship" ? 40 : 30;
    const tail = Math.max(0, head - Math.max(165, spacing * count));
    const wake = [locate(tail), ...positions.filter((p, n) => lengths[n] > tail && lengths[n] < head), locate(head)];
    line(positions.slice(start), color + "bc", 2, [5, 6]);
    line(wake, "#fff4d5c9", 5);
    line(wake, color, 2.6);
    const ships = [];
    for (let j = 0; j < count; j++) {
      const d = head - j * spacing, p = locate(d);
      vessel(p, bearing(locate(d - 6), locate(d + 6)), color, kind, alpha);
      ships.push(p);
    }
    unit(id, ships[0], offset, alpha);
    return ships;
  }
  function salvo(from, to, phase = 0, torpedo = false) {
    const u = still ? .65 : (t * (torpedo ? .26 : .52) + phase) % 1;
    const color = torpedo ? "#f5ffff" : gold;
    line([from, to], torpedo ? "#e1ffff90" : "#9739068c", 1.5, [3, 6]);
    if (u < .82) {
      const p = blend(from, to, u / .82);
      line([blend(from, to, Math.max(0, u / .82 - .13)), p], color, 2.8);
      dot(p, 3.8, color, ink);
    }
    if (u >= .82 || still) burst(to, .7);
  }
  function wreck([x, y]) {
    for (const sign of [-1, 1]) {
      const stroke = [[x - 8, y + sign*8], [x + 8, y - sign*8]];
      line(stroke, ivory, 6);
      line(stroke, ink, 3);
    }
  }
  return { sail, vessel, salvo, bearing, wreck };
}
