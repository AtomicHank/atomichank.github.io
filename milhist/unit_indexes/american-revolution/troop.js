// The symbol frame and the infantry silhouettes are shared with the
// Revolutionary company card. Riders are drawn over the saddled horse.
(() => {
  "use strict";
  const horse = new Image();
  horse.src = window.dragoonHorse;
  const ready = horse.decode();
  const sprites = new Map();
  function rider(role,dress) {
    const key = role + (dress || "");
    if (sprites.has(key)) return sprites.get(key);
    const cv = document.createElement("canvas");
    cv.width = 820;
    cv.height = 960;
    const c = cv.getContext("2d");
    c.translate(10,350);
    c.drawImage(horse,0,0,788,600);
    const fill = d=>c.fill(new Path2D(d));
    const stroke = (d,w)=>{
      c.lineWidth = w;
      c.lineCap = "round";
      c.stroke(new Path2D(d));
    };
    // Boots, skirts, riding coat and the raised collar.
    fill("M292 74 L408 70 L493 134 L465 246 L447 360 L487 374 Q504 397 480 401 L399 400 L397 366 L412 234 L394 165 L212 183 L261 112 Z");
    fill("M283 98 Q287 66 284 54 L257 -52 Q239 -119 272 -148 L303 -162 L305 -182 L369 -178 L370 -152 Q401 -144 409 -103 L403 -29 L389 43 L419 92 L412 120 L341 104 L274 126 Z");
    fill("M302 -179 Q285 -190 281 -234 Q281 -273 332 -275 L377 -267 L380 -239 L391 -221 L381 -216 L375 -191 Q374 -178 354 -181 L353 -150 L310 -153 Z");
    if (dress === "cap") {
      fill("M276 -223 L259 -281 Q257 -301 278 -305 L370 -305 Q401 -304 393 -279 L381 -248 L431 -229 L418 -222 L367 -233 L301 -227 Z");
    } else if (dress === "campaign") {
      fill("M168 -252 Q200 -232 257 -255 L276 -303 Q285 -340 321 -329 L341 -323 Q386 -340 397 -294 L411 -256 L489 -238 Q492 -218 404 -224 L323 -230 Q181 -202 168 -252Z");
    } else if (dress === "hat") {
      fill("M177 -248 Q233 -237 268 -252 L282 -307 Q289 -321 311 -316 L361 -317 Q383 -317 388 -300 L403 -254 L475 -247 Q501 -231 447 -228 L258 -219 Q185 -220 177 -248Z");
    } else {
      // Tailed helmet, short visor, crest and queue.
      fill("M265 -211 L267 -246 Q277 -295 325 -289 Q372 -291 384 -246 L416 -232 L409 -225 L351 -236 L304 -224 L282 -186 L245 -164 L216 -174 L244 -184 Z");
      fill("M259 -271 Q274 -321 328 -316 L352 -310 L357 -298 L379 -282 L378 -258 L332 -280 L281 -252 L247 -231 Z");
      fill("M286 -221 Q270 -181 245 -170 L231 -172 L217 -147 L179 -140 L202 -160 Q211 -185 242 -187 L267 -224 Z");
    }
    if (role==="officer") {
      if (!dress) fill("M282 -259 Q260 -276 261 -299 Q246 -292 232 -317 Q259 -352 280 -319 L298 -278 Z");
      stroke("M373 -104 L456 -58 L501 -145",40);
      stroke("M493 -123 L523 -185",12);
      stroke("M480 -166 L540 -142",9);
      fill("M506 -155 Q551 -261 635 -341 L542 -191 L521 -147 Z");
    } else if (role==="trumpeter") {
      stroke("M382 -104 L459 -65 L493 -177",40);
      stroke("M378 -208 L629 -186",10);
      stroke("M440 -202 C412 -163 433 -152 513 -155 C572 -151 561 -186 553 -193",10);
      fill("M560 -197 Q635 -191 673 -224 L666 -133 Q640 -176 556 -182 Z");
    } else {
      stroke("M204 46 L245 72 L337 -78",17);
      fill("M165 42 L189 23 L236 44 L347 -154 L382 -167 L344 -101 L256 74 L233 87 L170 69 Z");
    }
    // Bridle to the forward hand.
    stroke("M362 -100 L417 -8 L488 -18",39);
    stroke("M471 -14 L508 -19",32);
    stroke("M503 -19 Q564 31 678 85 M508 -23 Q522 44 608 87",7);
    sprites.set(key,cv);
    return cv;
  }

  const totalOf = roles=>Object.values(roles).reduce((sum,n)=>sum+(Number.isInteger(n) ? n : 0),0);
  function plan(spec) {
    const recorded = totalOf(spec.roles);
    // Officer-only rolls are retained in the text, alongside the 1777 example.
    const comparison = spec.comparison || (!spec.strength && (spec.partial || !recorded));
    const total = spec.strength || (comparison ? 44 : recorded);
    const headquarters = spec.contingent ? 0 : Math.min(4,Math.max(1,total-2-4*Math.floor((total-3)/4)));
    const remaining = total-headquarters-(spec.contingent ? 0 : 2);
    const squads = Array.from({length:4},(_,i)=>Math.floor(remaining/4)+(i<remaining%4 ? 1 : 0));
    return {total,headquarters,squads,comparison};
  }
  function description(spec) {
    const {total,headquarters,squads,comparison} = plan(spec);
    const kind = spec.dismounted ? "on foot" : "mounted";
    const line = total+" "+kind+" figures"+(comparison ? " in the 1777 comparison model." : ".");
    if (spec.contingent) return line;
    return line+" "+headquarters+" at headquarters, two platoon leaders and four illustrative squads of "+squads.join(", ")+".";
  }
  function draw(spec,{c,line,symbol,person,label}) {
    const {total,headquarters,squads,comparison} = plan(spec);
    let shown=0;
    function figure(role,x,base,h) {
      if (spec.dismounted) person(role==="officer" ? 1 : role==="trumpeter" ? 2 : 0,x,base,h);
      else {
        const w=h*820/960;
        c.drawImage(rider(role,spec.riderHat),x-w/2,base-h,w,h);
      }
      shown++;
    }
    const id = spec.number;
    const rows = [];
    c.font = "700 42px Arial";
    for (const word of spec.name.toUpperCase().split(" ")) {
      const next = rows.at(-1)+" "+word;
      if (!rows.length || c.measureText(next).width>420) rows.push(word);
      else rows[rows.length-1]=next;
    }
    const step = Math.min(48,198/rows.length);
    const top = Math.min(102,(comparison ? 256 : 284)-step*rows.length);
    rows.forEach((value,i)=>label(value,48,top+i*step,step*.86,420,"left"));
    label(spec.title,48,top+step*rows.length+7,34,425,"left",spec.subtitleColor || "#88d6f6");
    if (comparison) label("1777 comparison",48,top+step*rows.length+52,30,425,"left");
    symbol(750,99,304,202,id,spec.parent);
    line(44,349,1456,349);
    function grid(n,x,top,width,height) {
      const columns = Math.ceil(Math.sqrt(n*width/height*(spec.dismounted ? 1.6 : 1)));
      const lines = Math.ceil(n/columns);
      const h = Math.min(144,height/lines-4,width/columns*(spec.dismounted ? 1.65 : 1.07));
      const spacing = Math.min(width/columns,h*(spec.dismounted ? .84 : 1.08));
      for (let i=0;i<lines;i++) {
        const count = Math.floor(n/lines)+(i<n%lines ? 1 : 0);
        const base = top+(i+.5)*height/lines+h/2;
        for (let j=0;j<count;j++) figure("trooper",x+(j-(count-1)/2)*spacing,base,h);
      }
    }
    if (spec.contingent) {
      grid(total,750,390,1360,1050);
    } else {
      symbol(1250,66,144,96,"HQ",id,2);
      const stride = Math.min(120,390/headquarters);
      for (let i=0;i<headquarters;i++) {
        const musician = comparison || /trumpet|musician|drumm|bugler/i.test(Object.keys(spec.roles).join(" "));
        const role = i===0 ? "officer" : i===headquarters-1 && musician ? "trumpeter" : "trooper";
        figure(role,1240+(i-(headquarters-1)/2)*stride,314,Math.min(126,stride*1.1));
      }
      line(750,379,750,1458);
      for (let p=1;p<=2;p++) {
        const x=p===1 ? 390 : 1110;
        symbol(x-44,412,168,112,p,id,3);
        figure("officer",x+176,532,152);
        line(x-316,553,x+316,553);
        line(x-279,1009,x+279,1009);
        for (let s=1;s<=2;s++) {
          const y=s===1 ? 600 : 1056;
          symbol(x,y,111,74,s,p,1);
          grid(squads[(p-1)*2+s-1],x,y+90,612,301);
        }
      }
    }
    if (shown!==total) throw new Error("Troop figure total differs from its model");
    return c.canvas.toDataURL("image/png");
  }
  window.troop1775 = {ready,draw,plan,description};
})();
