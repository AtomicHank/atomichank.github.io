(() => {
  const panel = document.querySelector(".replay");
  const find = selector => panel.querySelector(selector);
  const slider = find(".timeline input");
  const play = find("[data-map-play]");
  const prev = find("[data-map-prev]");
  const next = find("[data-map-next]");
  const speed = find(".speed");
  const fullscreen = find(".fullscreen");
  const stamp = find("#day");
  const count = find("#count");
  const dates = panel.querySelectorAll(".dates button");
  const entries = panel.querySelectorAll(".story");
  const roster = panel.querySelectorAll("[data-unit]");
  const views = panel.querySelectorAll("[data-view]");
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const duration = Number(slider.max);
  const perDay = duration / dates.length;
  const firstDay = { "3-187": 10, "1-506": 16, "2-501": 19, arvn: 19, pavn: 10 };
  let seconds = 0;
  let dayIndex = -1;
  let reducedMotion = motion.matches;
  let playing = !reducedMotion;
  let frame, lastTick;
  let view = "relief";
  let unit = null;
  const draw = window.createMountain(find("#terrain"), () => render(seconds));

  function render(value) {
    seconds = Math.min(duration, Math.max(0, value));
    const i = Math.min(dates.length - 1, Math.floor(seconds / perDay));
    if (i !== dayIndex) {
      dayIndex = i;
      dates.forEach((button, j) => {
        if (j === i) button.setAttribute("aria-current", "step");
        else button.removeAttribute("aria-current");
        entries[j].hidden = i !== j;
      });
      if (unit && firstDay[unit] > i + 10) highlight(null);
      stamp.textContent = (10 + i) + " May";
      stamp.dateTime = "1969-05-" + (10 + i);
      count.textContent = "Day " + (i + 1) + " of " + dates.length;
      slider.setAttribute("aria-valuetext", stamp.textContent + " 1969");
      prev.disabled = i === 0;
      next.disabled = i === dates.length - 1;
    }
    slider.value = seconds;
    slider.style.setProperty("--progress", (100 * seconds / duration) + "%");
    draw({ seconds, view, unit, reducedMotion });
  }

  function tick(now) {
    render(seconds + Math.max(0, now - lastTick) / 1000 * Number(speed.value));
    lastTick = now;
    if (seconds === duration) sync();
    else frame = requestAnimationFrame(tick);
  }

  function sync() {
    cancelAnimationFrame(frame);
    if (seconds === duration) playing = false;
    if (playing && !document.hidden) {
      lastTick = performance.now();
      frame = requestAnimationFrame(tick);
    }
    const action = playing ? "Pause" : seconds === duration ? "Replay" : "Play";
    play.setAttribute("aria-label", action);
    play.title = action;
  }

  function seek(value) {
    render(value);
    sync();
  }

  function highlight(id) {
    unit = id;
    const label = find(".focus-name");
    label.hidden = !unit;
    find(".key").hidden = !!unit;
    roster.forEach(button => {
      const active = button.dataset.unit === unit;
      button.setAttribute("aria-pressed", String(active));
      if (active) label.textContent = button.title;
    });
  }

  roster.forEach(button => {
    const id = button.dataset.unit;
    button.setAttribute("aria-label", "Trace " + button.title);
    button.addEventListener("click", () => {
      highlight(unit === id ? null : id);
      const start = (firstDay[id] - 10) * perDay;
      if (unit && (seconds < start || (id === "pavn" && seconds > 75))) seek(start);
      else render(seconds);
    });
  });
  views.forEach(button => button.addEventListener("click", () => {
    view = button.dataset.view;
    views.forEach(option => option.setAttribute("aria-pressed", String(option === button)));
    render(seconds);
  }));
  dates.forEach((button, index) => {
    entries[index].dataset.day = button.getAttribute("aria-label");
    button.addEventListener("click", () => seek(index * perDay));
  });
  play.addEventListener("click", () => {
    if (seconds === duration) {
      highlight(null);
      render(0);
    }
    playing = !playing;
    sync();
  });
  prev.addEventListener("click", () => seek((dayIndex - 1) * perDay));
  next.addEventListener("click", () => seek((dayIndex + 1) * perDay));
  slider.addEventListener("input", () => seek(Number(slider.value)));
  document.addEventListener("visibilitychange", sync);
  motion.addEventListener("change", event => {
    reducedMotion = event.matches;
    if (reducedMotion) playing = false;
    seek(seconds);
  });
  new ResizeObserver(() => render(seconds)).observe(find("#terrain"));

  if (document.fullscreenEnabled) {
    fullscreen.hidden = false;
    fullscreen.addEventListener("click", () => {
      if (document.fullscreenElement) document.exitFullscreen();
      else panel.requestFullscreen();
    });
    document.addEventListener("fullscreenchange", () => {
      fullscreen.title = document.fullscreenElement ? "Exit full screen" : "Full screen";
      fullscreen.setAttribute("aria-label", fullscreen.title);
    });
  }

  find(".controls").hidden = false;
  seek(0);
})();
