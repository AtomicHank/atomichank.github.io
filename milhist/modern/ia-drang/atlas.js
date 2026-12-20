// Original north-up sketches in a shared 1000 x 660 drawing space. The
// three scenes have different ground scales. All motion follows replay time.
window.createAtlas = function (repaint) {
  const images = {};
  const files = ["xray.webp","march.webp","albany.webp","huey.svg",
    "1-7.png","2-7.png","2-5.png","33.png","66.png","a-1-5.png","b-1-5.png","2-b-1-7.png",
    "a-2-5.png","b-2-5.png","c-2-5.png",
    ...["a","b","c","d"].flatMap(c => [c+"-1-7.png",c+"-2-7.png"])];
  for (const file of files) {
    const img = new Image();
    img.onload = repaint;
    img.src = "ia-drang/" + file;
    images[file.split(".")[0]] = img;
  }
  const ramp = (t,a,b) => Math.min(1,Math.max(0,(t-a)/(b-a)));
  const ease = x => x*x*(3-2*x);
  const mix = (a,b,f) => a+(b-a)*f;
  const blend = (a,b,f) => a.map((v,i) => mix(v,b[i],f));
  const blue = "#16476c", red = "#b82e24", ivory = "#fff6da", dark = "#112b2a";
  const stay = (t,a,b) => ramp(t,a,a+.55)*(1-ramp(t,b-.55,b));
  let ctx, w, h, k, t, still;
  const point = ([x,y]) => [w*x/1000,h*y/660];
  const occupied = [];
  const labels = [];
  const overlays = [];
  const at = stops => {
    let pos = stops[0].slice(1);
    for(let i=1;i<stops.length;i++) {
      const [end,x,y] = stops[i];
      pos = blend(pos,[x,y],ease(ramp(t,stops[i-1][0],end)));
      if(t<=end) break;
    }
    return pos;
  };

  function line(points,color,weight,dash=[]) {
    ctx.beginPath();
    for(const p of points) ctx.lineTo(...p);
    ctx.strokeStyle=color;
    ctx.lineWidth=weight;
    ctx.setLineDash(dash);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  function circle([x,y],r,fill,stroke,weight=1) {
    ctx.beginPath();
    ctx.arc(x,y,r,0,Math.PI*2);
    if(fill) {ctx.fillStyle=fill;ctx.fill()}
    if(stroke) {ctx.strokeStyle=stroke;ctx.lineWidth=weight;ctx.stroke()}
  }

  function plate(x,y,width,height,fill,border) {
    ctx.beginPath();
    ctx.roundRect(x-width/2,y-height/2,width,height,3);
    ctx.fillStyle=fill;
    ctx.fill();
    ctx.strokeStyle=border;
    ctx.lineWidth=1.15;
    ctx.stroke();
  }

  // Only labels are displaced for a small screen. A leader stays attached
  // to the actual position when the icon cannot sit directly on the route.
  function place(target,width,height) {
    const trial = (x,y) => {
      x=Math.max(width/2+4,Math.min(w-width/2-4,x));
      y=Math.max(height/2+4,Math.min(h-height/2-4,y));
      const box=[x-width/2-2,y-height/2-2,x+width/2+2,y+height/2+2];
      if(occupied.some(b=>box[0]<b[2]&&box[2]>b[0]&&box[1]<b[3]&&box[3]>b[1]))return;
      occupied.push(box);
      return [x,y];
    };
    let match=trial(...target);
    for(let r=9;!match && r<Math.max(w,h);r+=8) {
      for(let j=0;!match && j<12;j++) {
        const a=Math.PI*j/6;
        match=trial(target[0]+r*Math.cos(a),target[1]+r*Math.sin(a));
      }
    }
    return match || target;
  }

  function name(text,pos,style="field") {
    const anchor=point(pos);
    const big=style==="lz";
    const small=style==="note";
    const font=Math.max(10.3,(big?18:small?13:15)*k);
    const height=font+(big?12:7)*k;
    const face=(small?"italic bold ":"bold ")+font+(small?"px Georgia, serif":"px Segoe UI, sans-serif");
    ctx.font=face;
    const width=ctx.measureText(text).width+14*k;
    const [x,y]=place(anchor,width,height);
    overlays.push(() => {
      ctx.font=face;
      if(big || style==="focus") {
        plate(x,y,width,height,big?dark:"#f9d175",big?ivory:"#614214");
        ctx.fillStyle=big?ivory:dark;
      } else {
        ctx.strokeStyle="#faf2cce8";
        ctx.lineWidth=3.5;
        ctx.strokeText(text,x,y);
        ctx.fillStyle=style==="water"?"#155065":"#23392d";
      }
      ctx.fillText(text,x,y);
    });
  }

  function unit(id,label,where,opacity=1,offset=[0,0]) {
    if(opacity>.025) labels.push({id,label,where,opacity,offset});
  }

  function badge({id,label,where,opacity,offset}) {
    const image=images[id];
    if(!image.naturalWidth)return;
    const enemy=id==="33"||id==="66";
    const side=Math.max(28,k*(id==="2-b-1-7"?39:47));
    const cap=Math.max(12,k*16);
    const pos=point(where);
    const target=[pos[0]+offset[0]*w/1000,pos[1]+offset[1]*h/660];
    const [x,y]=place(target,side,side+cap);
    ctx.globalAlpha=opacity;
    if(Math.hypot(pos[0]-x,pos[1]-y)>side*.5) {
      line([pos,[x,y]],dark,3.8);
      line([pos,[x,y]],ivory,1.5);
      circle(pos,3*k,ivory,dark,1.4);
    }
    ctx.globalAlpha=1;
    overlays.push(() => {
      ctx.globalAlpha=opacity;
      ctx.shadowColor="#17201190";
      ctx.shadowBlur=5;
      ctx.shadowOffsetY=3;
      plate(x,y,side,side+cap,enemy?"#751f18":"#102e51",ivory);
      ctx.shadowBlur=ctx.shadowOffsetY=0;
      ctx.drawImage(image,x-side/2,y-(side+cap)/2,side,side);
      ctx.fillStyle="white";
      ctx.font="bold "+(cap-1)+"px Segoe UI, sans-serif";
      ctx.fillText(label,x,y+side/2,side-3);
      ctx.globalAlpha=1;
    });
  }

  function compass() {
    const r=18*k,x=12+r,y=17+1.6*r;
    occupied.push([0,0,2*x,2*y-4]);
    circle([x,y],r,"#fff6dcc7",dark,1.2);
    for (let i=0;i<16;i++) {
      const a=i*Math.PI/8;
      line([[x+Math.cos(a)*r,y+Math.sin(a)*r],[x+Math.cos(a)*(r+3*k),y+Math.sin(a)*(r+3*k)]],dark,1);
    }
    line([[x,y-r+2],[x+6*k,y+r*.73],[x,y+r*.36],[x-6*k,y+r*.73],[x,y-r+2]],dark,1);
    ctx.fillStyle=dark;ctx.fill();
    ctx.font="bold "+Math.max(10,13*k)+"px Segoe UI, sans-serif";
    ctx.strokeStyle=ivory;
    ctx.lineWidth=2;
    ctx.strokeText("N",x,y-r-10*k);
    ctx.fillText("N",x,y-r-10*k);
  }

  // Lines and dots follow the actual length of each polyline, including
  // the turn at the fork and the intervals between groups in the column.
  function route(points) {
    const path=points.map(point);
    const length=[0];
    for(let i=1;i<path.length;i++){
      const [x,y]=path[i];
      length.push(length[i-1]+Math.hypot(x-path[i-1][0],y-path[i-1][1]));
    }
    const sample=f=>{
      const s=length.at(-1)*Math.min(1,Math.max(0,f));
      const i=Math.max(1,length.findIndex(v=>v>=s));
      return blend(path[i-1],path[i],ramp(s,length[i-1],length[i]));
    };
    const position=f=>{
      const [x,y]=sample(f);
      return [1000*x/w,660*y/h];
    };
    function arrow(f,color,alpha=1,weight=4) {
      if(f<=.001||alpha<=0)return;
      ctx.globalAlpha=alpha;
      const end=sample(f);
      const start=sample(f-.09);
      const direction=Math.atan2(end[1]-start[1],end[0]-start[0]);
      const tail=d=>[end[0]-15*k*Math.cos(direction+d),end[1]-15*k*Math.sin(direction+d)];
      const shaft=path.filter((_,i)=>length[i]<length.at(-1)*f);
      shaft.push(end);
      const tip=[tail(.44),end,tail(-.44)];
      for(const draw of [shaft,tip]) {
        line(draw,ivory,(weight+2.7)*k);
        line(draw,color,weight*k);
      }
      ctx.globalAlpha=1;
    }
    return {sample,position,arrow};
  }

  function perimeter(coords,alpha) {
    if(alpha<=0)return;
    const p=coords.map(point);
    p.push(p[0]);
    ctx.globalAlpha=alpha;
    ctx.beginPath();
    p.forEach(v=>ctx.lineTo(...v));
    ctx.fillStyle="#80d6fc27";ctx.fill();
    line(p,"#edf8dc",5*k);
    line(p,blue,3.4*k,[10*k,4*k]);
    ctx.globalAlpha=1;
  }

  function assault(points,begin,end) {
    if(t<begin || t>=end)return;
    const u=ramp(t,begin,end);
    route(points).arrow(ease(ramp(u,0,.49)),red,1-ramp(u,.78,1),5);
    const site=point(points.at(-1));
    if(u<.36)return;
    const age=(u-.36)*3;
    for(let i=0;i<5;i++){
      const p=[site[0]+(Math.sin(i*9+begin)*10+age*7)*k,site[1]+(Math.cos(i*5)*11-age*14)*k];
      const r=(10+7*age)*k;
      const smoke=ctx.createRadialGradient(...p,0,...p,r);
      smoke.addColorStop(0,"#43372cbc");
      smoke.addColorStop(1,"#57504400");
      ctx.globalAlpha=1-ramp(u,.6,1);
      circle(p,r,smoke);
    }
    ctx.globalAlpha=1;
  }

  function flight(landing,time,heading=3.32,count=3) {
    if(!images.huey.naturalWidth || t<time-3.6 || t>time+3.4)return;
    const dest=point(landing);
    for(let i=0;i<count;i++) {
      const age=t-time-i*.32;
      const turn=ease(ramp(age,0,2.1));
      const angle=heading+turn*1.25;
      const progress=age<0 ? -.66*(age/3.6)**2 : .98*(age/3.2)**2;
      const offset=(i-(count-1)/2)*54*k;
      const x=dest[0]+w*progress*Math.cos(angle)-offset*Math.sin(heading);
      const y=dest[1]+h*progress*Math.sin(angle)+offset*Math.cos(heading);
      const span=(65+15*ramp(Math.abs(age),0,1.8))*k;
      ctx.save();
      ctx.translate(x,y);
      ctx.globalAlpha=stay(age,-3.6,2.9);
      if(Math.abs(age)<1.2) {
        const dust=ctx.createRadialGradient(0,0,0,0,0,span*.88);
        dust.addColorStop(0,"#fff1c1e0"); dust.addColorStop(1,"#e8c67d00");
        circle([0,0],span*.88,dust);
      }
      ctx.rotate(angle);
      ctx.shadowColor="#18271694";ctx.shadowOffsetX=4;ctx.shadowOffsetY=4+Math.min(15,Math.abs(age)*9);
      ctx.drawImage(images.huey,-.75*span,-span/6,span,span/3);
      ctx.shadowColor="transparent";
      ctx.rotate(still ? .5 : age*13);
      circle([0,0],span*.557,"#f7f7db27","#1531325a");
      line([[-.557*span,0],[.557*span,0]],"#131c22dd",2.5*k);
      circle([0,0],3*k,"#e3cf85",dark);
      ctx.restore();
    }
  }

  function xray() {
    const landing=[[412,285],[488,238],[631,230],[727,275],[782,348],[778,451],[693,515],[555,533],[404,491],[344,405],[356,330]];
    const isolated=[223,128];
    const ring=ramp(t,16.5,23)*(1-ramp(t,44,47.8));
    perimeter(landing,ring);
    const breakAway=route([[446,259],[379,210],[323,193],[268,151],isolated]);
    const split=ease(ramp(t,8,12.5));
    const rescue=ease(ramp(t,33,36.4));
    const back=ease(ramp(t,36.6,39.6));
    if(t>=8 && t<39.6) {
      breakAway.arrow(split,blue,.74*(1-ramp(t,12.2,15)));
      route([[456,265],[404,218],[327,203]]).arrow(ease(ramp(t,16,18.3)),blue,stay(t,16,20));
      const relief=route([[468,294],[351,241],[312,180],isolated]);
      relief.arrow(rescue,blue,1-back*.82);
      const loc=back ? relief.position(1-back) : breakAway.position(split);
      if(t>=12.5 && t<36.5) {
        const r=(still?43:43+3*Math.sin(t*3))*k;
        circle(point(isolated),r,"#fbd37432","#fff6d8",3*k);
        circle(point(isolated),r,null,"#ac3925",1.8*k);
      }
      unit("2-b-1-7","2/B",loc,stay(t,8,39.6));
    }
    // Company B lands first. The platoon's position remains independent
    // of the company perimeter through the following day's relief effort.
    unit("1-7","1/7",[444,329],1-ramp(t,2.4,4));
    unit("b-1-7","B/1-7",at([[2.6,549,360],[7.8,442,264],[15.4,442,264],[18.6,369,207],
      [21,451,257],[32.6,451,257],[36.4,296,133],[39.6,451,257],[43,451,257],[45,545,345]]),stay(t,2.6,45));
    unit("a-1-7","A/1-7",at([[5.5,524,408],[10.5,350,382],[15.8,350,382],[18.4,306,282],
      [20.4,350,382],[43,350,382],[45.5,520,401]]),stay(t,5.5,45.5));
    unit("c-1-7","C/1-7",at([[10,610,389],[14.5,546,514],[28,546,514],[31.6,466,420]]),stay(t,10,43));
    unit("d-1-7","D/1-7",at([[13.3,630,381],[16,759,379],[28,759,379],[32,666,441]]),stay(t,13.3,43));
    unit("b-2-7","B/2-7",at([[20.3,584,329],[23.25,633,245],[27.2,633,245],[31.6,580,511],
      [43.2,580,511],[45.7,580,422]]),stay(t,20.3,45.7));
    unit("a-2-7","A/2-7",at([[28.1,671,317],[31,635,242]]),stay(t,28.1,45));
    // Show 2/5 by company during the relief. B stays inside X-Ray.
    const byCompany=stay(t,31.5,40);
    const tully=at([[29,957,550],[32,782,427],[35,763,398],[44.5,763,398],[47.6,646,417]]);
    unit(byCompany>.5?"b-2-5":"2-5",byCompany>.5?"B/2-5":"2/5",tully,ramp(t,29,30));
    unit("a-2-5","A/2-5",at([[32,546,285],[33,394,288],[36.4,212,214],
      [36.8,212,214],[39.8,476,281]]),byCompany);
    unit("c-2-5","C/2-5",at([[32,667,341],[33.6,442,338],[36.5,301,253],
      [36.9,301,253],[39.8,598,320]]),byCompany);
    unit("2-7","2/7",at([[43.4,907,264],[47.6,468,316]]),ramp(t,43.4,45.3));
    unit("66","66th",[150,336],stay(t,6.3,43.4));
    unit("33","33rd",[337,573],stay(t,11,43.6),[-80,-25]);
    for(const [a,b] of [[10.5,15.2],[16.4,21.5],[24.3,28.8]]) {
      assault([[115,57],[139,112],[179,123]],a,b);
      assault([[231,253],[199,220],[217,175]],a+.4,b+.4);
    }
    for(const y of [265,347,432])assault([[34,y],[175,y+32],[308,y+9]],11+(y%3),17.6);
    for(const x of [393,511,650]){
      assault([[x-50,646],[x-8,605],[x,534]],23.9+(x%3)*.52,30.5);
      assault([[x-50,646],[x-15,582],[x,534]],39.6+(x%3)*.25,43.7);
    }
    assault([[962,474],[900,406],[792,393]],25,30.6);
    assault([[572,43],[585,134],[600,200]],40,43.2);
    flight([564,389],1.8);
    flight([545,397],6.1,3.55,2);
    flight([596,399],11.7,3.38,2);
    flight([598,365],20.5,3.1,2);
    flight([590,356],28.3,3.35,2);
    flight([546,407],45.5,3.1,2);
    name("LZ X-RAY",[562,373],"lz");
    if(t>=12.4 && t<36.6)name("Isolated platoon",w<500?[495,63]:[222,50],"focus");
    if(t>=36.6 && t<39.6)name("Platoon reached",w<500?[495,63]:[230,59],"focus");
    if(t<7 || t>40 || (w>520 && t>18))name("Dry creek bed",[393,108],"note");
    if(w>510 && t<23)name("Chu Pong foothills",[159,491],"note");
    if(t<7.5)name("First lifts",[787,177],"focus");
    if(t>=29 && t<=32)name("From LZ Victor",[848,580],"note");
  }

  function march() {
    const from=[325,542],fork=[604,283],albany=[449,99],columbus=[804,210];
    const marchOut=route([from,[401,487],[472,419],[550,346],fork]);
    const east=route([fork,[664,256],[716,251],columbus]);
    const north=route([fork,[620,229],[618,186],[600,157],[567,130],[508,106],albany]);
    const lead=ease(ramp(t,48,55));
    const following=ease(ramp(t,49.5,56.5));
    const headingEast=ease(ramp(t,55,61));
    const headingNorth=.66*ease(ramp(t,56.5,62))+.34*ease(ramp(t,64.9,68));
    marchOut.arrow(lead,blue,.84);
    east.arrow(headingEast,blue);
    north.arrow(headingNorth,blue);
    for(let i=0;i<17;i++) {
      const lag=i/80;
      const p=following===1 && headingNorth>=lag ? north.sample(headingNorth-lag) : marchOut.sample(following-lag+headingNorth);
      circle(p,3.6*k,blue,ivory,1);
    }
    const a=headingEast?east.position(headingEast):marchOut.position(lead);
    const b=headingNorth?north.position(headingNorth):marchOut.position(following);
    unit("2-5","2/5",a,1,[58,54]);
    unit("2-7","2/7",b,1,[-72,-34]);
    for(const loc of [from,albany,columbus]){
      circle(point(loc),9*k,ivory,dark,1.8);
      circle(point(loc),4*k,dark);
    }
    name("LZ X-RAY",[237,544],"lz");
    name("LZ ALBANY",[425,41],"lz");
    name("LZ COLUMBUS",[822,154],"lz");
    name("Ia Drang River",[237,72],"water");
    name("Chu Pong",[135,407],"note");
    name("LZ Tango",[330,335],"note");
    if(t>54.7) {
      circle(point(fork),6*k,"#ffd278",dark,2);
      name("Routes split",[611,374],"focus");
    }
    if(t>=62&&t<65)name("Halt",[682,83],"focus");
  }

  // At Albany the point enters the clearing while the rest of the battalion
  // is still in column. The chain separates into small groups under attack.
  function albany() {
    const head=[254,219],tail=[815,480];
    const track=route([[965,544],tail,[695,421],[575,366],[455,305],[361,264],head]);
    const moving=ease(ramp(t,68,73));
    const broken=ease(ramp(t,75,79.7));
    const connect=ease(ramp(t,91,97.3));
    const relief=ease(ramp(t,84,86.4));
    const arrived=stay(t,71,98.8);
    const stop=1-.18*(1-moving);
    const front=track.position(stop);
    const rear=blend(blend(track.position(stop-.78),[714,433],relief),[313,274],connect);
    const rearPos=point(rear);
    const aCompany=blend(front,[220,225],broken);
    const cCompany=blend(track.position(stop-.33),[340,310],broken);
    const dCompany=blend(track.position(stop-.49),[656,417],broken);
    const bGround=blend(blend([953,433],[770,373],relief),[353,190],connect);
    const through=route([[820,480],[715,433],[613,388],[484,348],[369,306],[278,237]]);
    track.arrow(stop,blue,.8*(1-broken));
    for(let i=0;i<=64;i++){
      const group=i/64;
      const from=track.sample(stop-group*.78);
      const target=group<.44 ? point([245+group*215,224+group*162]) : rearPos;
      const spread=broken*(1-connect)*(.32+.68*Math.sin(group*Math.PI));
      const x=mix(from[0],target[0],broken*.7+connect*.3)+k*Math.cos(i*53)*55*spread;
      const y=mix(from[1],target[1],broken*.7+connect*.3)+k*Math.sin(i*31)*43*spread;
      ctx.globalAlpha=1-connect;
      circle([x,y],3.1*k,blue,ivory,.9);
    }
    ctx.globalAlpha=1;
    const ring=[[123,187],[205,138],[302,155],[366,210],[338,302],[271,355],[165,327],[116,274]];
    perimeter(ring,arrived);
    if(broken>0){
      const shape=[[-81,-17],[-12,-53],[50,-36],[77,12],[55,52],[-26,54],[-77,18]];
      perimeter(shape.map(([x,y])=>[x+rear[0],y+rear[1]]),broken*(1-connect));
    }
    if(t>=91)through.arrow(.19+.81*connect,blue);
    if(t>=83)route([[987,456],[882,427],[772,418]]).arrow(ramp(t,83,85),blue,1-ramp(t,90,93));
    for(let i=0;i<5;i++){
      const x=339+i*115,y=245+i*55;
      assault([[x+112,y-132],[x+56,y-126],[x+27,y-100],[x,y]],75.2+i*.23,83+i*.5);
    }
    for(const [a,b] of [[[45,143],[139,201]],[[62,349],[167,306]],[[110,78],[184,153]],[[306,53],[286,143]]]){
      assault([a,b],75,82.4);
    }
    flight([241,212],88.45,3.73,2);
    unit("a-2-7","A/2-7",aCompany,1,[-65,-25]);
    unit("c-2-7","C/2-7",cCompany,1-ramp(t,80,84),[-13,78]);
    unit("d-2-7","D/2-7",dCompany,1-ramp(t,81,85),[-12,80]);
    unit("a-1-5","A/1-5",rear,1,[-12,73]);
    unit("b-1-5","B/1-5",bGround,ramp(t,82,83.5),[61,-34]);
    unit("b-2-7","B/2-7",[266,162],ramp(t,88.6,89.6),[-21,-71]);
    unit("33","33rd",[86,237],stay(t,71,91.4),[-21,-4]);
    unit("66","66th",[646,152],stay(t,72,91.4),[101,-16]);
    name("LZ ALBANY",[233,263],"lz");
    if(t<75) {
      const hq=track.position(stop-.64);
      name("HQ",[hq[0],hq[1]+42],"field");
      name("Scouts",[135,170],"note");
    }
    if(t>=78&&t<91.8)name("Rear perimeter",[766,556],"focus");
    if(t>=83&&t<87.5)name("From Columbus",[876,335],"note");
    if(t>=91.8)name(connect<1?"Moving to Albany":"Linkup",[597,307],"focus");
    if(w>490 && t<75)name("Direction of march",[708,514],"note");
  }

  return function draw(canvas,seconds,reducedMotion) {
    w=canvas.clientWidth;h=canvas.clientHeight;
    if(!w||!h)return;
    const ratio=Math.min(2,window.devicePixelRatio || 1);
    if(canvas.width!==Math.round(w*ratio)||canvas.height!==Math.round(h*ratio)){
      canvas.width=Math.round(w*ratio);
      canvas.height=Math.round(h*ratio);
    }
    ctx=canvas.getContext("2d");
    ctx.setTransform(ratio,0,0,ratio,0,0);
    ctx.textAlign="center";ctx.textBaseline="middle";
    ctx.lineJoin=ctx.lineCap="round";
    t=seconds;still=reducedMotion;
    k=Math.max(.62,Math.min(w/810,h/505,1.35));
    const artwork=t<48?images.xray:t<68?images.march:images.albany;
    if(!artwork.naturalWidth)return;
    ctx.drawImage(artwork,0,0,w,h);
    const dusk=.29*stay(t,21.8,24.8)+.22*stay(t,39.8,43.2)+.32*stay(t,88,92);
    ctx.fillStyle="rgba(22,31,66,"+dusk+")";
    ctx.fillRect(0,0,w,h);
    occupied.length=labels.length=overlays.length=0;
    const key=canvas.parentElement.querySelector(".map-key");
    if(key)occupied.push([0,h-key.offsetHeight-14,key.offsetLeft+key.offsetWidth,h]);
    compass();
    if(t<48)xray();
    else if(t<68)march();
    else albany();
    // Reserve room for place names first. Paint all plates over the leaders.
    labels.forEach(badge);
    overlays.forEach(paint => paint());
  };
};
