(() => {
  const panel = document.querySelector(".replay");
  const find = selector => panel.querySelector(selector);
  const buttons = Array.from(panel.querySelectorAll(".events button"));
  const stories = panel.querySelectorAll(".story");
  const maps = Array.from(panel.querySelectorAll("[data-map]"));
  const transport = find(".controls");
  const play = find("[data-map-play]");
  const previous = find("[data-map-prev]");
  const next = find("[data-map-next]");
  const slider = find(".timeline input");
  const ticks = panel.querySelectorAll(".ticks span");
  const compare = find(".compare");
  const comparison = find(".comparison");
  const stage = find(".stage");
  const speed = find(".speed");
  const fullscreen = find(".fullscreen");
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const canvas = find("#chart");
  const xray = find("#perimeter");
  const albany = find("#column");
  const clock = find("#clock");
  const date = find("#date");
  const duration = Number(slider.max);
  const chapters = [0, 48, 68];
  const events = buttons.map((button, i) => {
    const start = Number(button.dataset.second);
    const day = Number(button.dataset.day);
    const time = button.querySelector("time");
    time.dataset.date = day + " Nov";
    stories[i].dataset.when = day + " November · " + time.textContent;
    button.addEventListener("click", () => seek(start));
    if (i) {
      const tick = document.createElement("i");
      tick.style.left = 100 * start / duration + "%";
      find(".track").append(tick);
    }
    return { day, start, stamp: time.textContent, scene: chapters.findLastIndex(s => s <= start) };
  });
  let seconds = 0;
  let index = -1;
  let reduced = motion.matches;
  let running = !reduced;
  let comparing = false;
  let resume = false;
  let frame, last;
  const draw = window.createAtlas(repaint);

  function repaint() {
    if (comparing) {
      draw(xray, 23.8, true);
      draw(albany, 76.65, true);
    } else {
      draw(canvas, seconds, reduced);
    }
  }

  function render(value) {
    seconds = Math.max(0, Math.min(duration, value));
    const i = events.findLastIndex(entry => entry.start <= seconds);
    if (i !== index) {
      index = i;
      const { day, stamp, scene } = events[i];
      date.textContent = day + " November 1965";
      clock.textContent = stamp;
      if (stamp.includes(":")) clock.dateTime = "1965-11-" + day + "T" + stamp;
      else clock.dateTime = "1965-11-" + day;
      find("#sequence").textContent = ["LZ X-Ray", "The march", "LZ Albany"][scene];
      maps.forEach((b,j) => b.setAttribute("aria-pressed", String(j === scene)));
      buttons.forEach((b,j) => {
        b.hidden = events[j].scene !== scene;
        stories[j].hidden = i !== j;
        if (i === j) b.setAttribute("aria-current", "step");
        else b.removeAttribute("aria-current");
      });
      ticks.forEach((tick,j) => tick.classList.toggle("active", day === j + 14));
      previous.disabled = !i;
      next.disabled = i === events.length - 1;
      const description = stories[i].querySelector("h2").textContent;
      slider.setAttribute("aria-valuetext", day + " November, " + stamp + ", " + description);
      canvas.setAttribute("aria-label", find("#sequence").textContent + ". " + description + ". " +
        stories[i].querySelector("p").textContent + " North is up.");
    }
    slider.value = seconds;
    slider.style.setProperty("--progress", 100 * seconds / duration + "%");
    repaint();
  }

  function tick(now) {
    render(seconds + Math.max(0, now - last) / 1000 * Number(speed.value));
    last = now;
    if (seconds === duration) sync();
    else frame = requestAnimationFrame(tick);
  }

  function sync() {
    cancelAnimationFrame(frame);
    if (seconds === duration) running = false;
    if (running && !document.hidden && !comparing) {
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

  function setComparison(show) {
    if (show === comparing) return;
    if (show) resume = running;
    running = show ? false : resume;
    comparing = show;
    compare.setAttribute("aria-pressed", String(show));
    stage.hidden = transport.hidden = show;
    comparison.hidden = !show;
    if (show) maps.forEach(b => b.setAttribute("aria-pressed", "false"));
    else index = -1;
    seek(seconds);
  }

  maps.forEach((button, i) => button.addEventListener("click", () => {
    setComparison(false);
    seek(chapters[i]);
  }));
  compare.addEventListener("click", () => setComparison(!comparing));
  find(".back").addEventListener("click", () => {
    setComparison(false);
    compare.focus();
  });
  document.addEventListener("keydown", event => {
    if (comparing && event.key === "Escape") setComparison(false);
  });
  play.addEventListener("click", () => {
    if (seconds === duration) render(0);
    running = !running;
    sync();
  });
  previous.addEventListener("click", () => seek(events[index - 1].start));
  next.addEventListener("click", () => seek(events[index + 1].start));
  slider.addEventListener("input", () => seek(Number(slider.value)));
  document.addEventListener("visibilitychange", sync);
  motion.addEventListener("change", event => {
    reduced = event.matches;
    if (reduced) running = resume = false;
    seek(seconds);
  });
  const resize = new ResizeObserver(repaint);
  [canvas,xray,albany].forEach(element => resize.observe(element));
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
