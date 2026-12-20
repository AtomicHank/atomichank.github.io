(() => {
  const panel = document.querySelector(".replay");
  const find = selector => panel.querySelector(selector);
  const buttons = Array.from(panel.querySelectorAll(".events button"));
  const stories = panel.querySelectorAll(".story");
  const phases = Array.from(panel.querySelectorAll("[data-phase]"));
  const transport = find(".controls");
  const play = find("[data-map-play]");
  const previous = find("[data-map-prev]");
  const next = find("[data-map-next]");
  const slider = find(".timeline input");
  const ticks = panel.querySelectorAll(".ticks span");
  const view = find("#view");
  const units = find(".units-toggle");
  const speed = find(".speed");
  const fullscreen = find(".fullscreen");
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const canvas = find("#chart");
  const duration = Number(slider.max);
  const chapters = [0, 40, 80];
  const starts = buttons.map((button, i) => {
    const start = Number(button.dataset.second);
    button.addEventListener("click", () => seek(start));
    if (i) {
      const tick = document.createElement("i");
      tick.style.left = 100 * start / duration + "%";
      find(".track").append(tick);
    }
    return start;
  });
  const phaseOf = second => chapters.findLastIndex(start => start <= second);
  let seconds = 0;
  let index = -1;
  let reduced = motion.matches;
  let running = !reduced;
  let markers = true;
  let frame, last;
  const draw = window.createSiegeMap(canvas, repaint);

  function repaint() {
    draw(seconds, view.value, markers, reduced);
  }

  function render(value) {
    seconds = Math.max(0, Math.min(duration, value));
    const i = starts.findLastIndex(start => start <= seconds);
    if (i !== index) {
      index = i;
      const phase = phaseOf(seconds);
      const story = stories[i];
      find("#date").textContent = story.dataset.date;
      find("#step").textContent = String(i + 1).padStart(2, "0") + " / " + stories.length;
      find("#air").textContent = story.dataset.air;
      find(".supply").dataset.mode = i >= 14 ? "closed" : i && i < 6 ? "plane" : "chute";
      phases.forEach((b,j) => b.setAttribute("aria-pressed", String(j === phase)));
      buttons.forEach((b,j) => {
        b.hidden = phaseOf(starts[j]) !== phase;
        stories[j].hidden = i !== j;
        if (i === j) b.setAttribute("aria-current", "step");
        else b.removeAttribute("aria-current");
      });
      const tick = [0, 16, 48, 72, 96, 120].findLastIndex(s => s <= seconds);
      ticks.forEach((el,j) => el.classList.toggle("active", j === tick));
      previous.disabled = !i;
      next.disabled = i === starts.length - 1;
      const description = story.dataset.date + ", " + story.querySelector("h2").textContent;
      slider.setAttribute("aria-valuetext", description);
      canvas.setAttribute("aria-label", description + ". " + story.querySelector("p").textContent + " North is up.");
    }
    slider.value = seconds;
    slider.style.setProperty("--progress", 100 * seconds / duration + "%");
    repaint();
  }

  function tick(now) {
    // A media preference change can precede its change event by a frame.
    if (reduced !== motion.matches) {
      updateMotion();
      return;
    }
    render(seconds + Math.max(0, now - last) / 1000 * Number(speed.value));
    last = now;
    if (seconds === duration) sync();
    else frame = requestAnimationFrame(tick);
  }

  function sync() {
    cancelAnimationFrame(frame);
    if (seconds === duration) running = false;
    if (running && !document.hidden) {
      last = performance.now();
      frame = requestAnimationFrame(tick);
    }
    play.title = running ? "Pause" : seconds === duration ? "Replay" : "Play";
    play.setAttribute("aria-label", play.title);
  }

  function seek(value) {
    render(value);
    sync();
  }

  phases.forEach((button, i) => button.addEventListener("click", () => seek(chapters[i])));
  view.addEventListener("change", repaint);
  units.addEventListener("click", () => {
    markers = !markers;
    units.setAttribute("aria-pressed", String(markers));
    repaint();
  });
  document.querySelectorAll("[data-jump]").forEach(button => button.addEventListener("click", () => {
    running = false;
    view.value = "auto";
    markers = true;
    units.setAttribute("aria-pressed", "true");
    seek(starts[Number(button.dataset.jump)]);
    play.focus({ preventScroll: true });
    panel.scrollIntoView({block: "start"});
  }));
  play.addEventListener("click", () => {
    if (seconds === duration) render(0);
    running = !running;
    sync();
  });
  previous.addEventListener("click", () => seek(starts[index - 1]));
  next.addEventListener("click", () => seek(starts[index + 1]));
  slider.addEventListener("input", () => seek(Number(slider.value)));
  document.addEventListener("visibilitychange", sync);
  function updateMotion() {
    reduced = motion.matches;
    if (reduced) running = false;
    seek(seconds);
  }
  motion.addEventListener("change", updateMotion);
  const resize = new ResizeObserver(repaint);
  resize.observe(canvas);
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

  transport.hidden = false;
  seek(0);
})();
