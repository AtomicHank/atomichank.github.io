(() => {
  const replay = document.querySelector(".replay");
  const map = replay.querySelector(".map");
  const chapters = [...replay.querySelectorAll(".chapters button")];
  const descriptions = replay.querySelectorAll(".narration p");
  const play = replay.querySelector("[data-map-play]");
  const previous = replay.querySelector("[data-map-prev]");
  const next = replay.querySelector("[data-map-next]");
  const slider = replay.querySelector("input");
  const elapsed = document.getElementById("elapsed");
  const speed = replay.querySelector("select");
  const fullscreen = replay.querySelector(".fullscreen");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const duration = Number(slider.max);
  const phaseLength = duration / chapters.length;
  const clamp = value => Math.max(0, Math.min(1, value));

  // Each pair gives a playback second and the fraction of the route covered.
  // All positions and effects derive from the same clock, including after a seek.
  function route(id, stops) {
    const unit = document.getElementById(id);
    const path = document.getElementById(id + "-route");
    const arrow = document.getElementById(id + "-arrow");
    const length = path.getTotalLength();
    return { unit, path, arrow, length, stops };
  }

  const routes = {
    ghost: route("ghost", [[0, 0], [8, .36], [16, .89], [20, 1]]),
    eagle: route("eagle", [[0, 0], [8, .18], [10, .2], [14, .34], [18, .57], [24, .77], [31, 1]]),
    iron: route("iron", [[0, 0], [8, .2], [16, .35], [24, .48], [28, .55], [36, 1]]),
    counter: route("counter", [[31, 0], [36.5, 1]])
  };

  function move({ unit, path, arrow, length, stops }, time) {
    let progress = 0;
    for (let i = 1; i < stops.length; i++) {
      const [start, from] = stops[i - 1];
      const [end, to] = stops[i];
      progress = from + (to - from) * clamp((time - start) / (end - start));
      if (time <= end) break;
    }

    const distance = length * progress;
    const point = path.getPointAtLength(distance);
    if (arrow && time < 9) {
      // Limit the dashed direction arrow to the ground ahead of the unit.
      const ahead = Math.min(245, length - distance);
      const start = path.getPointAtLength(distance + 65);
      const mid = path.getPointAtLength(distance + (ahead + 65) / 2);
      const end = path.getPointAtLength(distance + ahead);
      arrow.setAttribute("d", `M${start.x} ${start.y} Q${mid.x} ${mid.y} ${end.x} ${end.y}`);
      arrow.style.strokeDashoffset = reducedMotion.matches ? 0 : -time * 26;
    }
    if (arrow) arrow.style.opacity = clamp((9 - time) / 2);
    unit.style.setProperty("--x", point.x);
    unit.style.setProperty("--y", point.y);
    path.style.strokeDasharray = distance + " " + length;
    return point;
  }

  const defenders = [
    ["brigade", 14], ["north", 21], ["reserve", 26], ["south", 28]
  ].map(([id, end]) => ({ unit: document.getElementById(id), end }));
  const defenses = replay.querySelector(".defenses");
  const contacts = document.getElementById("contacts");
  const svg = name => document.createElementNS("http://www.w3.org/2000/svg", name);

  // Short exchanges mark contact, followed by smoke drifting from the position.
  function contact(source, start, x, y) {
    const line = svg("line");
    const effect = svg("g");
    const burst = svg("use");
    burst.setAttribute("href", "#impact");
    const smoke = svg("circle");
    smoke.setAttribute("fill", "url(#smoke)");
    effect.append(smoke, burst);
    contacts.append(line, effect);
    return { source, start, x, y, line, effect, burst, smoke };
  }

  const exchanges = [
    contact("eagle", 7.9, 374, 299),
    contact("eagle", 12.1, 518, 216),
    contact("ghost", 17.5, 906, 100),
    contact("eagle", 23.8, 810, 216),
    contact("iron", 25.8, 590, 381),
    contact("ghost", 35.6, 901, 104)
  ];

  // Keep the impact symbols circular when the terrain fits a narrow screen.
  new ResizeObserver(([entry]) => {
    const { width, height } = entry.contentRect;
    if (!width || !height) return;
    const scale = Math.sqrt((height / 480) / (width / 1200));
    for (const { x, y, effect } of exchanges) {
      effect.setAttribute("transform", `translate(${x} ${y}) scale(${scale} ${1 / scale})`);
    }
  }).observe(map);

  function drawExchange({ source, start, x, y, line, burst, smoke }, time, positions) {
    const age = time - start;
    const active = age >= 0 && age < 3.4;
    const cycle = age % 1.15;
    const flash = active && !reducedMotion.matches;
    const travel = clamp(cycle / .24);
    line.style.opacity = flash ? clamp((.38 - cycle) * 7) : 0;
    burst.style.opacity = flash ? Math.sin(clamp((cycle - .18) / .97) * Math.PI) : 0;
    if (flash) {
      const origin = positions[source];
      const tail = clamp(travel - .4);
      line.setAttribute("x1", origin.x + (x - origin.x) * tail);
      line.setAttribute("y1", origin.y + (y - origin.y) * tail);
      line.setAttribute("x2", origin.x + (x - origin.x) * travel);
      line.setAttribute("y2", origin.y + (y - origin.y) * travel);
      burst.setAttribute("transform", `scale(${.35 + cycle})`);
    }
    smoke.style.opacity = clamp(age / 2) * clamp((10 - age) / 6);
    if (age > 0 && age < 10) {
      smoke.setAttribute("cx", age * 5);
      smoke.setAttribute("cy", age * -6);
      smoke.setAttribute("r", 16 + age * 5);
    }
  }

  function drawMap(time) {
    const positions = {};
    for (const [name, track] of Object.entries(routes)) {
      positions[name] = move(track, time);
    }
    routes.counter.unit.style.opacity = clamp(time - 31);
    defenses.style.opacity = 1 - .8 * clamp((time - 14) / 15);
    map.style.setProperty("--dusk", clamp((time - 29) / 8));
    for (const { unit, end } of defenders) {
      unit.style.opacity = clamp((end - time) / 1.4);
    }
    exchanges.forEach(exchange => drawExchange(exchange, time, positions));
  }

  let time = 0;
  let phase = -1;
  let playing = !reducedMotion.matches;
  let frame;
  let lastTick;

  function syncPlayback() {
    // Suspend the clock in background tabs without losing the user's play state.
    cancelAnimationFrame(frame);
    if (time === duration) playing = false;
    if (playing && !document.hidden) {
      lastTick = performance.now();
      frame = requestAnimationFrame(tick);
    }

    const action = playing ? "Pause" : time === duration ? "Replay" : "Play";
    play.setAttribute("aria-label", action);
    play.title = action;
  }

  function render(seconds) {
    time = Math.min(duration, seconds);
    const index = Math.min(chapters.length - 1, Math.floor(time / phaseLength));
    if (index !== phase) {
      phase = index;
      chapters.forEach((chapter, i) => {
        if (phase === i) chapter.setAttribute("aria-current", "step");
        else chapter.removeAttribute("aria-current");
        descriptions[i].hidden = phase !== i;
      });
      previous.disabled = phase === 0;
      next.disabled = phase === chapters.length - 1;
    }
    slider.value = time;
    slider.style.setProperty("--progress", (time / duration * 100) + "%");
    elapsed.textContent = "0:" + String(Math.floor(time)).padStart(2, "0");
    drawMap(time);
  }

  function tick(now) {
    render(time + Math.max(0, now - lastTick) / 1000 * Number(speed.value));
    lastTick = now;
    if (time === duration) syncPlayback();
    else frame = requestAnimationFrame(tick);
  }

  function seek(seconds) {
    render(seconds);
    syncPlayback();
  }

  play.addEventListener("click", () => {
    if (time === duration) render(0);
    playing = !playing;
    syncPlayback();
  });
  previous.addEventListener("click", () => seek((phase - 1) * phaseLength));
  next.addEventListener("click", () => seek((phase + 1) * phaseLength));
  slider.addEventListener("input", () => seek(Number(slider.value)));
  chapters.forEach((chapter, i) => {
    descriptions[i].dataset.title = chapter.lastChild.textContent;
    chapter.addEventListener("click", () => seek(i * phaseLength));
  });
  document.addEventListener("visibilitychange", syncPlayback);

  if (document.fullscreenEnabled) {
    fullscreen.hidden = false;
    fullscreen.addEventListener("click", () => {
      if (document.fullscreenElement) document.exitFullscreen();
      else replay.requestFullscreen();
    });
    document.addEventListener("fullscreenchange", () => {
      fullscreen.title = document.fullscreenElement ? "Exit full screen" : "Full screen";
      fullscreen.setAttribute("aria-label", fullscreen.title);
    });
  }

  seek(0);
  replay.querySelector(".controls").hidden = false;
})();
