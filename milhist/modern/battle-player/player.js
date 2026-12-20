// Standalone player for the adjacent historical maps. A scene provides its
// chronology and a deterministic draw function. Each event lasts 8 seconds.
(() => {
  "use strict";
  const battle = window.battle;
  const panel = document.querySelector(".replay");
  const find = selector => panel.querySelector(selector);
  find(".player").innerHTML = `
      <div class="locations" role="group" aria-label="Jump to a phase">
        <label class="camera">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2ZM9 3v16m6-14v16"/></svg>
          <select aria-label="Map view" id="view">
          </select>
        </label>
      </div>
      <div class="stage">
        <div class="scene">
          <canvas id="chart" role="img" aria-label="Battle map"></canvas>
          <div class="map-key">
          </div>
          <button type="button" class="units-toggle" aria-pressed="true" title="Show or hide unit counters">
            <svg viewBox="0 0 18 18" aria-hidden="true"><path d="M1 4h16v10H1ZM1 4l16 10M1 14 17 4"/></svg>Units
          </button>
        </div>
        <div class="journal">
          <div class="entry" aria-live="polite" aria-atomic="true">
            <div class="stamp"><span id="date"></span><span id="step"></span></div>
          </div>
          <div class="supply">
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8"/><path d="M12 0v7m0 10v7M0 12h7m10 0h7M12 10v4m-2-2h4"/></svg>
            <span id="air"></span>
          </div>
          <div class="events" role="group" aria-label="Events in this phase"></div>
        </div>
      </div>
      <div class="controls" hidden>
        <div class="transport">
          <button type="button" data-map-prev aria-label="Previous event" title="Previous event" disabled>
            <svg viewBox="0 0 24 24"><path d="M4 4h3v16H4zm16 0L8 12l12 8z"/></svg>
          </button>
          <button type="button" data-map-play aria-label="Play" title="Play">
            <svg viewBox="0 0 24 24">
              <path class="play" d="M6 3v18l15-9z"/>
              <path class="pause" d="M5 3h5v18H5zm9 0h5v18h-5z"/>
              <path class="restart" d="M3 3v7h7L7 7a7 7 0 1 1-2 7H2a10 10 0 1 0 3-9Z"/>
            </svg>
          </button>
          <button type="button" data-map-next aria-label="Next event" title="Next event">
            <svg viewBox="0 0 24 24"><path d="M20 4h-3v16h3zM4 4l12 8-12 8z"/></svg>
          </button>
        </div>
        <div class="timeline">
          <div class="track">
            <input type="range" min="0" step="0.05" value="0" aria-label="Battle playback position">
          </div>
          <div class="ticks" aria-hidden="true"></div>
        </div>
        <select class="speed" aria-label="Playback speed" title="Playback speed">
          <option value="0.5">0.5×</option>
          <option value="1" selected>1×</option>
          <option value="1.5">1.5×</option>
          <option value="2">2×</option>
        </select>
        <button type="button" class="fullscreen" aria-label="Full screen" title="Full screen" hidden>
          <svg viewBox="0 0 24 24">
            <path class="expand" d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"/>
            <path class="shrink" d="M9 3v6H3m18 0h-6V3m0 18v-6h6M3 15h6v6"/>
          </svg>
        </button>
      </div>

  `;
  function add(parent, tag, text = "", className) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    node.textContent = text;
    if (tag === "button") node.type = "button";
    parent.append(node);
    return node;
  }
  const pad = n => String(n).padStart(2, "0");
  const interval = 8;
  const chapters = battle.phases.map(([, first]) => first * interval);
  const phaseOf = second => chapters.findLastIndex(start => start <= second);
  const view = find("#view");
  if (battle.views?.length) {
    battle.views.forEach((name, i) => add(view, "option", name).value = i);
  } else find(".camera").hidden = true;
  const phases = battle.phases.map(([title], i) => {
    const button = add(find(".locations"), "button", title);
    button.dataset.phase = i;
    const prefix = add(button, "span", pad(i + 1));
    button.prepend(prefix);
    find(".camera").before(button);
    return button;
  });
  for (const [title, color] of battle.key) {
    add(find(".map-key"), "span", title).style.setProperty("--swatch", color);
  }
  const stories = [];
  const buttons = battle.events.map(([short, date, title, caption], i) => {
    const story = add(find(".entry"), "div", "", "story");
    story.dataset.date = date;
    add(story, "h2", title);
    add(story, "p", caption);
    stories.push(story);
    const button = add(find(".events"), "button", title);
    button.dataset.second = i * interval;
    const stamp = add(button, "span", short);
    if (battle.eventHints?.[i]) add(stamp, "small", battle.eventHints[i]);
    button.prepend(stamp);
    button.setAttribute("aria-label", date + ", " + title);
    return button;
  });
  add(panel, "p", "Choose a date or drag the timeline to explore the battle. The unit guide jumps to each formation. Maps show selected forces and approximate positions. Time is compressed between events.", "map-note");
  const guide = document.createElement("details");
  guide.className = "units";
  panel.after(guide);
  const summary = add(guide, "summary", "Unit guide");
  add(summary, "span", Object.keys(battle.units).length + " formations");
  add(guide, "p", "Choose a counter to pause the map at an event involving that unit. Each counter can represent part of a larger formation.");
  const roster = add(guide, "div", "", "roster");
  const counters = {};
  for (const [id, [label, title, jump]] of Object.entries(battle.units)) {
    const button = add(roster, "button");
    button.dataset.jump = jump;
    const img = add(button, "img");
    img.alt = "";
    img.src = battle.folder + "/" + id + ".png";
    counters[id] = img;
    const caption = add(button, "span", title);
    caption.prepend(add(caption, "strong", label));
  }
  const ticks = [0, Math.floor(buttons.length / 2), buttons.length - 1].map((n,j) => {
    const tick = add(find(".ticks"), "span", battle.events[n][0]);
    tick.dataset.part = j;
    return tick;
  });
  const images = {};
  for (const [id, file] of Object.entries(battle.art || {})) {
    const img = new Image();
    img.src = battle.folder + "/" + file;
    images[id] = img;
  }
  const transport = find(".controls");
  const play = find("[data-map-play]");
  const previous = find("[data-map-prev]");
  const next = find("[data-map-next]");
  const slider = find(".timeline input");
  const units = find(".units-toggle");
  const speed = find(".speed");
  const fullscreen = find(".fullscreen");
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const canvas = find("#chart");
  const duration = interval * buttons.length;
  slider.max = duration;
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
  let seconds = 0;
  let index = -1;
  let reduced = motion.matches;
  let running = false;
  let markers = true;
  let frame, last;
  const draw = createArtist(canvas, images, counters, battle);
  for (const img of [...Object.values(images), ...Object.values(counters)]) {
    img.addEventListener("load", repaint);
  }

  function repaint() {
    draw(seconds, index, seconds / interval - index, Number(view.value), markers, reduced);
  }

  function render(value) {
    seconds = Math.max(0, Math.min(duration, value));
    const i = starts.findLastIndex(start => start <= seconds);
    if (i !== index) {
      index = i;
      const phase = phaseOf(seconds);
      const story = stories[i];
      find("#date").textContent = story.dataset.date;
      find("#step").textContent = pad(i + 1) + " / " + pad(stories.length);
      find("#air").textContent = battle.events[i][4];
      phases.forEach((b,j) => b.setAttribute("aria-pressed", String(j === phase)));
      buttons.forEach((b,j) => {
        b.hidden = phaseOf(starts[j]) !== phase;
        stories[j].hidden = i !== j;
        if (i === j) b.setAttribute("aria-current", "step");
        else b.removeAttribute("aria-current");
      });
      const tick = i < Math.floor(buttons.length / 2) ? 0 : i === buttons.length - 1 ? 2 : 1;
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
    view.value = "0";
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
  // Don't skip the opening while the terrain loads on a slow connection.
  let touched = false;
  const interact = () => { touched = true; };
  for (const root of [panel, guide]) {
    for (const event of ["pointerdown", "keydown", "input", "click"]) {
      root.addEventListener(event, interact, {once:true, capture:true});
    }
  }
  function start() {
    if (!touched && !reduced) running = true;
    sync();
  }
  if (document.readyState === "complete") start();
  else window.addEventListener("load", start, {once:true});

  // Each scene draws in a common 1000 by 660 coordinate space.
  function createArtist(canvas, images, counters, battle) {
    const ctx=canvas.getContext("2d",{alpha:false});
    const ivory="#fff2cd", ink="#1c2a2a", amber="#ffbe47";
    const clamp=(n,lo,hi)=>Math.max(lo,Math.min(n,hi));
    const mix=(a,b,f)=>a+(b-a)*f;
    const blend=(a,b,f)=>a.map((v,i)=>mix(v,b[i],f));
    const ease=f=>f*f*(3-2*f);
    const ramp=(n,a,b)=>clamp((n-a)/(b-a),0,1);
    let w,h,k,markers;
    const at=(x,y)=>[x*w/1000,y*h/660];
    const point=([x,y])=>at(x,y);
    const visible=([x,y],pad=0)=>x>=pad && y>=pad && x<w-pad && y<h-pad;
    function bg(id,[x,y,b,d]=[0,0,1000,660]) {
      const img=images[id];
      if(!img?.naturalWidth)return;
      const dx=img.naturalWidth/1000,dy=img.naturalHeight/660;
      ctx.drawImage(img,x*dx,y*dy,b*dx,d*dy,0,0,w,h);
    }
    function line(points,color,weight=1,dash=[],fill=null) {
      ctx.beginPath();
      for(const p of points)ctx.lineTo(...p);
      if(fill){ctx.closePath();ctx.fillStyle=fill;ctx.fill()}
      ctx.strokeStyle=color;ctx.lineWidth=weight;
      ctx.setLineDash(dash);ctx.stroke();ctx.setLineDash([]);
    }
    function dot([x,y],r,fill,edge,width=1) {
      ctx.beginPath();ctx.arc(x,y,r,0,2*Math.PI);
      if(fill){ctx.fillStyle=fill;ctx.fill()}
      if(edge){ctx.strokeStyle=edge;ctx.lineWidth=width;ctx.stroke()}
    }
    function plate(x,y,b,d,bg,outline) {
      ctx.beginPath();ctx.roundRect(x-b/2,y-d/2,b,d,3);
      ctx.fillStyle=bg;ctx.fill();
      ctx.strokeStyle=outline;ctx.lineWidth=1.2;ctx.stroke();
    }
    function compass(){
      const x=18+12*k,y=24+16*k,r=17*k;
      dot([x,y],r,ivory+"e8",ink,1.3);
      for(let i=0;i<16;i++){
        const a=i*Math.PI/8,dx=Math.cos(a),dy=Math.sin(a);
        line([[x+dx*r,y+dy*r],[x+dx*(r+3*k),y+dy*(r+3*k)]],ink,1);
      }
      line([[x,y-r+2],[x+6*k,y+r*.73],[x,y+r*.36],[x-6*k,y+r*.73]],ink,1,[],ink);
      ctx.font="bold "+Math.max(11,14*k)+"px Segoe UI";
      ctx.strokeStyle=ivory;ctx.lineWidth=3;
      ctx.strokeText("N",x,y-r-10*k);ctx.fillStyle=ink;ctx.fillText("N",x,y-r-10*k);
    }


    // A path is revealed by length so an arrow moves at a steady speed
    // even where the points defining its direction are close together.
    function arrow(path,color,progress=1,opacity=1,width=4){
      const pts=path.map(point);
      const lengths=pts.map(([x,y],i)=>i?Math.hypot(x-pts[i-1][0],y-pts[i-1][1]):0);
      const total=lengths.reduce((sum,n)=>sum+n,0);
      let remaining=clamp(progress,0,1)*total;
      if(remaining<.001)return path[0];
      const shaft=[pts[0]];
      for(let i=1;i<pts.length;i++){
        if(!lengths[i])continue;
        if(remaining<=lengths[i]){
          shaft.push(blend(pts[i-1],pts[i],remaining/lengths[i]));
          break;
        }
        shaft.push(pts[i]);
        remaining-=lengths[i];
      }
      const end=shaft.at(-1),start=shaft.at(-2);
      const direction=Math.atan2(end[1]-start[1],end[0]-start[0]);
      const size=Math.min(16*k,total*progress*.68);
      const side=d=>[end[0]-size*Math.cos(direction+d),end[1]-size*Math.sin(direction+d)];
      ctx.save();ctx.globalAlpha*=clamp(opacity,0,1);
      for(const shape of [shaft,[side(.45),end,side(-.45)]]){
        line(shape,ivory,(width+2.6)*k);
        line(shape,color,width*k);
      }
      ctx.restore();
      return [end[0]*1000/w,end[1]*660/h];
    }
    // Leaders allow labels to move on small displays while their geographic
    // anchors stay attached to the same fort, runway or unit.
    const occupied=[],overlays=[];
    function place(p,width,height){
      const tryAt=(x,y)=>{
        x=clamp(x,width/2+5,w-width/2-5);
        y=clamp(y,height/2+5,h-height/2-5);
        const box=[x-width/2-2,y-height/2-2,x+width/2+2,y+height/2+2];
        if(occupied.some(b=>box[0]<b[2]&&box[2]>b[0]&&box[1]<b[3]&&box[3]>b[1]))return;
        occupied.push(box);
        return [x,y];
      };
      let match=tryAt(...p);
      for(let r=9;!match && r<138;r+=8)for(let j=0;!match && j<12;j++){
        const a=j*Math.PI/6;
        match=tryAt(p[0]+Math.cos(a)*r,p[1]+Math.sin(a)*r);
      }
      return match;
    }
    function connect(a,b){
      line([a,b],ink,3.3);line([a,b],ivory,1.45);dot(a,2.4,ivory,ink,1.1);
    }
    function label(title,where,[dx,dy]=[0,0],bg=ink){
      const p=at(...where);
      if(!visible(p,2))return;
      const font=Math.max(10.2,15*k);
      ctx.font="bold "+font+"px Segoe UI, sans-serif";
      const face=ctx.font;
      const width=ctx.measureText(title).width+11*k,height=font+9*k;
      const q=place([p[0]+dx*k,p[1]+dy*k],width,height);
      if(!q)return;
      const [x,y]=q;
      if(Math.abs(x-p[0])>width/2||Math.abs(y-p[1])>height/2)connect(p,q);
      overlays.push(()=>{
        plate(x,y,width,height,bg,bg===amber?ink:ivory);
        ctx.font=face;ctx.fillStyle=bg===amber?ink:"#fffceb";
        ctx.fillText(title,x,y);
      });
    }
    function unit(id,where,[dx,dy]=[0,0],alpha=1){
      const img=counters[id],p=point(where);
      if(!markers||alpha<=.01||!img?.naturalWidth||!visible(p,1))return;
      const [caption,,,side="blue"]=battle.units[id];
      const colors={red:"#741d19",blue:"#102e51",green:"#183d2d"};
      const size=Math.max(28,k*48);
      const cap=Math.max(11,15*k);
      const width=Math.max(size,caption.length*Math.max(5.1,7*k)+4);
      const q=place([p[0]+dx*k,p[1]+dy*k],width,size+cap);
      if(!q)return;
      const [x,y]=q;
      ctx.save();ctx.globalAlpha=clamp(alpha,0,1);
      if(Math.hypot(p[0]-x,p[1]-y)>size*.5)connect(p,q);
      ctx.restore();
      overlays.push(()=>{
        ctx.globalAlpha=clamp(alpha,0,1);
        ctx.shadowColor="#181a18a0";ctx.shadowOffsetY=3;ctx.shadowBlur=5;
        plate(x,y,width,size+cap,colors[side]||side,ivory);
        ctx.shadowBlur=ctx.shadowOffsetY=0;
        ctx.drawImage(img,x-size/2,y-(size+cap)/2,size,size);
        ctx.font="bold "+(cap-1)+"px Segoe UI, sans-serif";
        ctx.fillStyle="#fff";ctx.fillText(caption,x,y+size/2,width-2);
        ctx.globalAlpha=1;
      });
    }
    function note(text,[x,y]){
      const p=at(x,y);
      if(!visible(p,14))return;
      const font=Math.max(11,16*k);
      ctx.font="italic bold "+font+"px Georgia, serif";
      const face=ctx.font, b=ctx.measureText(text).width;
      if(p[0]<b/2||p[0]>w-b/2)return;
      const q=place(p,b+6,font+6);
      if(!q||Math.hypot(p[0]-q[0],p[1]-q[1])>20)return;
      overlays.push(()=>{
        ctx.font=face;ctx.strokeStyle="#fff2cded";ctx.lineWidth=3.5;
        ctx.strokeText(text,...q);ctx.fillStyle="#253933";ctx.fillText(text,...q);
      });
    }
    const api={
      ctx, images, bg, point, unit, label, note, arrow, ramp, mix, blend, ease,
      line:(pts,color,width=1,dash=[])=>line(pts.map(point),color,width*k,dash.map(x=>x*k)),
      dot:(p,r,fill,edge,width=1)=>dot(point(p),r*k,fill,edge,width*k),
      area:(pts,fill,edge,width=1,dash=[])=>line(pts.map(point),edge||"transparent",width*k,dash.map(x=>x*k),fill)
    };
    return function draw(t,i,u,view,showMarkers,still){
      w=canvas.clientWidth;h=canvas.clientHeight;
      if(!w||!h||i<0)return;
      const ratio=Math.min(2,window.devicePixelRatio || 1);
      if(canvas.width!==Math.round(w*ratio)||canvas.height!==Math.round(h*ratio)){
        canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio);
      }
      ctx.setTransform(ratio,0,0,ratio,0,0);
      ctx.lineJoin=ctx.lineCap="round";
      ctx.textAlign="center";ctx.textBaseline="middle";
      k=clamp(Math.min(w/810,h/504),.62,1.42);
      markers=showMarkers;
      occupied.length=overlays.length=0;
      occupied.push([0,0,39+24*k,42+35*k]);
      for(const key of canvas.parentElement.querySelectorAll(".map-key,.units-toggle")){
        occupied.push([key.offsetLeft-3,key.offsetTop-4,key.offsetLeft+key.offsetWidth+3,h]);
      }
      ctx.fillStyle="#a3a682";ctx.fillRect(0,0,w,h);
      ctx.save();
      battle.draw({...api,w,h,k,i,u,t,view,still});
      ctx.restore();
      compass();
      overlays.forEach(paint=>paint());
    };
  }
})();
