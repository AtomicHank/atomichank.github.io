(() => {
  const panel = document.querySelector(".replay");
  const find = selector => panel.querySelector(selector);
  const slider = find(".scrub input");
  const play = find("[data-map-play]");
  const prev = find("[data-map-prev]");
  const next = find("[data-map-next]");
  const view = find(".view");
  const speed = find(".speed");
  const fullscreen = find(".fullscreen");
  const clock = find("#clock");
  const tide = find("#tide-status");
  const track = find(".tide-track");
  const progress = find("#progress");
  const captions = panel.querySelectorAll(".narration > div");
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const duration = Number(slider.max);
  const events = Array.from(panel.querySelectorAll(".chapters button"), button => {
    const [hour, min] = button.querySelector("time").textContent.split(":").map(Number);
    const second = Number(button.dataset.second);
    button.style.left = second / duration * 100 + "%";
    button.addEventListener("click", () => seek(second));
    return { button, second, minute: hour * 60 + min };
  });

  // Give the short landings more screen time than the wait for the next tide.
  // The graph and both views use this same piecewise clock, even during a seek.
  function localTime(seconds) {
    const index = events.findLastIndex(event => event.second <= seconds);
    const start = events[index];
    const end = events[index + 1];
    let minute = start.minute;
    if (end) minute += (end.minute - start.minute) * (seconds - start.second) / (end.second - start.second);
    const high = 6 * 60 + 59;
    const period = 12 * 60 + 20;
    const level = (1 + Math.cos(2 * Math.PI * (minute - high) / period)) / 2;
    const low = high + period / 2;
    const label = Math.abs(minute - high) < 4 ? "High tide" :
      Math.abs(minute - low) < 15 ? "Low tide" :
      minute > high && minute < low ? "Falling tide" : "Rising tide";
    return { index, minute, level, label };
  }

  const waveY = level => 41 - 32 * level;
  const points = Array.from({ length: 321 }, (_, i) =>
    [i * 2, waveY(localTime(i * duration / 320).level)]);
  const curve = "M" + points.map(p => p.join(" ")).join(" L");
  find("#waterline").setAttribute("d", curve);
  find("#fill").setAttribute("d", curve + "V48H0Z");
  progress.setAttribute("d", curve);
  // Normalized path length differs slightly from the horizontal distance.
  let distance = 0;
  const lengths = points.map(([x, y], i) => {
    if (i) distance += Math.hypot(x - points[i - 1][0], y - points[i - 1][1]);
    return distance;
  });

  let seconds = 0;
  let index = -1;
  let playing = !motion.matches;
  let frame, lastTick;
  const harbor = window.createHarbor(find("#harbor"), () => render(seconds));
  const seawall = window.createSeawall(find("#seawall"));
  const pad = number => String(Math.floor(number)).padStart(2, "0");

  function render(value) {
    seconds = Math.max(0, Math.min(duration, value));
    const time = localTime(seconds);
    if (time.index !== index) {
      index = time.index;
      events.forEach(({ button }, i) => {
        if (i === index) button.setAttribute("aria-current", "step");
        else button.removeAttribute("aria-current");
        captions[i].hidden = i !== index;
      });
      prev.disabled = index === 0;
      next.disabled = index === events.length - 1;
    }
    const { minute, level, label } = time;
    const stamp = pad(minute / 60) + ":" + pad(minute % 60);
    if (clock.textContent !== stamp) clock.textContent = stamp;
    if (tide.textContent !== label) tide.textContent = label;
    const position = seconds / duration;
    track.style.setProperty("--progress", position * 100 + "%");
    track.style.setProperty("--height", waveY(level) / 48 * 100 + "%");
    const i = position * (lengths.length - 1);
    const len = lengths[Math.floor(i)] + (lengths[Math.ceil(i)] - lengths[Math.floor(i)]) * (i % 1);
    progress.style.strokeDasharray = len / distance + " 1";
    slider.value = seconds;
    slider.setAttribute("aria-valuetext", stamp + " local time, " + label);
    const scene = { seconds, minute, level, reducedMotion: motion.matches, view: view.value };
    harbor(scene);
    seawall(scene);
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

  play.addEventListener("click", () => {
    if (seconds === duration) render(0);
    playing = !playing;
    sync();
  });
  prev.addEventListener("click", () => seek(events[index - 1].second));
  next.addEventListener("click", () => seek(events[index + 1].second));
  slider.addEventListener("input", () => seek(Number(slider.value)));
  view.addEventListener("change", () => render(seconds));
  document.addEventListener("visibilitychange", sync);
  motion.addEventListener("change", () => {
    if (motion.matches) playing = false;
    seek(seconds);
  });
  const resize = new ResizeObserver(() => render(seconds));
  resize.observe(find("#harbor"));
  resize.observe(find("#seawall"));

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
