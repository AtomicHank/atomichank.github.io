(() => {
  // Positions use the campaign map's north-up grid. Each keyframe gives
  // playback seconds, east and south offsets, then illustrative elevation in meters.
  const columns = [
    { id: "3-187", label: "3/187", anchor: [-.14,-.095], route: [
      [0,144,133,738],[4,144,133,738],[7,173,148,732],[8.8,218,162,774],[10,189,147,738],[12.8,226,160,792],
      [14,224,163,786],[17,247,165,810],[21,254,173,816],[24,273,188,828],[28,285,191,816],
      [31,311,227,846],[32.5,330,246,888],[34.8,288,204,816],[36,307,213,822],[39.3,355,274,936],
      [41.6,299,210,816],[56,299,210,816],[59,351,258,930],[61,338,240,894],[62.8,296,207,816],
      [65,307,224,834],[70,326,238,870],[71,326,238,870],[73.8,376,291,936],[77,376,291,936]
    ]},
    { id: "1-506", label: "1/506", anchor: [-.106,.108], route: [
      [42,188,532,636],[44.5,133,481,810],[47,128,447,912],[49,153,435,900],[51,216,406,786],
      [55,296,397,786],[56,298,396,792],[59,330,375,858],[63,322,382,846],
      [67,343,354,870],[70,351,324,900],[73,350,312,906],[77,330,317,912]
    ]},
    { id: "2-501", label: "2/501", anchor: [.14,-.09], route: [
      [63,528,133,684],[65,528,133,684],[67.5,477,164,714],[70,452,187,768],[72,421,211,810],
      [74,407,244,828],[77,404,265,870]
    ]},
    { id: "arvn", label: "2/3", anchor: [.143,.107], route: [
      [63,547,428,750],[65.4,547,428,750],[68,507,384,804],[70,474,352,858],[72,452,338,894],
      [74,423,324,894],[76,396,303,930],[77,388,298,936]
    ]},
    { id: "pavn", label: "29th", anchor: [.218,.07], route: [
      [0,410,304,924]
    ]}
  ];
  const summit=[376,291,936], southwest=[136,439,918];
  const trenches=[
    [[250,203,798],[275,212,798]], [[283,153,798],[290,177,804],[318,200,798]],
    [[323,232,870],[340,213,858],[356,196,858],[381,193,870],[404,204,870],[407,256,840]],
    [[340,239,900],[363,245,924],[373,267,936]], [[325,280,882],[349,260,918]],
    [[307,306,912],[331,315,912],[351,316,906]], [[278,296,864],[274,327,882]],
    [[317,345,870],[343,352,870]], [[361,326,906],[353,357,888],[333,389,864]],
    [[352,386,906],[379,396,882],[399,372,852],[419,346,810]], [[373,410,858],[405,395,822],[419,361,810]],
    [[429,264,804],[454,276,810]], [[481,297,822],[510,298,810]], [[450,349,858],[476,355,858]],
    [[234,335,798],[226,364,804],[231,379,798]], [[182,330,804],[199,345,786]],
    [[114,445,882],[114,423,852],[137,410,834]], [[126,462,870],[152,463,834],[174,454,810]], [[182,412,822],[207,425,810]]
  ];
  const attacks = [
    { id: "B", route: [[28,260,259,804],[31.7,305,280,864],[34.2,264,251,798]] },
    { id: "C", route: [[28,275,227,798],[31.5,357,280,942],[33.6,288,238,816]] },
    { id: "D", route: [[28,342,153,786],[31.9,367,211,900],[34.5,338,178,810]] },
    { id: "A", route: [[35,279,212,810],[39.4,360,281,942],[41.8,302,215,822]] },
    { id: "B", route: [[35,253,237,780],[38.8,313,281,864],[41.4,265,233,786]] },
    { id: "D", route: [[35,331,172,792],[39.4,367,230,906],[41.9,339,194,816]] }
  ];
  window.createMountain = function (canvas, repaint) {
    const ctx = canvas.getContext("2d");
    const pictures = {};
    const files = ["top.webp","relief.webp","top-bare.webp","relief-bare.webp","huey.svg",
      "3-187.png","1-506.png","2-501.png","arvn.png","pavn.png"];
    for (const file of files) {
      const image = new Image();
      image.onload = repaint;
      image.src = "hamburger-hill/" + file;
      pictures[file.split(".")[0]] = image;
    }
    const ramp = (n, start, end) => Math.min(1,Math.max(0,(n-start)/(end-start)));
    const smooth = t => t*t*(3-2*t);
    const mix = (a,b,f) => a+(b-a)*f;
    const blend = (a,b,f) => a.map((v,i) => mix(v,b[i],f));
    const gold = "#ffda84";
    const red = "#ff8873";
    const ink = "#122420";
    let width, height, size, t, flat, still, selected, scX, scY, top, left;
    const occupied = [];
    const overlays = canvas.parentElement.querySelectorAll(".views, .compass, .key, .focus-name");

    // Use the same oblique projection as the relief artwork. Overhead mode
    // removes both the perspective taper and the exaggerated vertical relief.
    function project([x,y,z]) {
      const u = flat ? x : 337.5 + (x-337.5)*(.854+.146*y/570);
      const v = flat ? y : 169 + .61*y - .333*(z-450);
      return [left+u*scX, top+v*scY];
    }

    function stroke(points,color,weight) {
      ctx.beginPath();
      for (const point of points) ctx.lineTo(...point);
      ctx.strokeStyle = color;
      ctx.lineWidth = weight;
      ctx.stroke();
    }

    function dot([x,y],r,fill) {
      ctx.beginPath();
      ctx.arc(x,y,r,0,Math.PI*2);
      ctx.fillStyle=fill;
      ctx.fill();
    }

    function plate(x,y,w,h,fill,border) {
      ctx.beginPath();
      ctx.roundRect(x-w/2,y-h/2,w,h,4);
      ctx.fillStyle = fill;
      ctx.fill();
      ctx.strokeStyle = border;
      ctx.lineWidth = 1.2;
      ctx.stroke();
    }

    function landscape() {
      const name=flat ? "top" : "relief";
      const base=pictures[name], earth=pictures[name+"-bare"];
      const w=675*scX, h=(flat ? 570 : 514)*scY;
      if (!base.naturalWidth) return;
      ctx.save();
      ctx.shadowColor="#020e15aa";
      ctx.shadowBlur=18;
      ctx.shadowOffsetY=9;
      ctx.drawImage(base,left,top,w,h);
      ctx.restore();
      // The bombardment progressively removes cover. Hill 916 comes under
      // sustained attack later than the main ridge.
      if (!earth.naturalWidth) return;
      for (const [x0,span,start,end] of [[0,168,42,55],[168,300,12,59]]) {
        ctx.globalAlpha=ramp(t,start,end);
        ctx.drawImage(earth,x0*3,0,span*3,452*3,left+(60+x0)*scX,top+55*scY,span*scX,452*scY);
      }
      ctx.globalAlpha=1;
    }

    function defenses() {
      ctx.globalAlpha=(selected && selected!=="pavn" ? .32 : .93) * (1-ramp(t,73.2,76.8));
      for (const trench of trenches) {
        const points=trench.map(project);
        const path=[];
        for(let i=1;i<points.length;i++){
          const a=points[i-1],b=points[i];
          const angle=Math.atan2(b[1]-a[1],b[0]-a[0]);
          const steps=Math.max(1,Math.round(Math.hypot(b[1]-a[1],b[0]-a[0])/(10*size)));
          for(let j=0;j<steps;j++){
            const p=blend(a,b,j/steps),q=blend(a,b,(j+.46)/steps);
            const dx=Math.sin(angle)*3.3*size, dy=-Math.cos(angle)*3.3*size;
            path.push(p,[p[0]+dx,p[1]+dy],[q[0]+dx,q[1]+dy],q);
          }
        }
        path.push(points.at(-1));
        stroke(path,"#521f18",4.4*size);
        stroke(path,red,2.1*size);
      }
      ctx.globalAlpha=1;
    }

    function trace(route,time) {
      const path=[];
      for (let i=0;i<route.length;i++) {
        const [at,...pos]=route[i];
        if (at>time) {
          if(i) path.push(blend(path.at(-1),project(pos),smooth(ramp(time,route[i-1][0],at))));
          break;
        }
        path.push(project(pos));
      }
      return path;
    }

    function trail(column) {
      const path=trace(column.route,t);
      if (!path.length) return;
      if (column.id==="pavn") return path[0];
      const active=column.id===selected;
      const color=column.id==="arvn" ? "#a3f3ef" : gold;
      ctx.globalAlpha=selected && !active ? .22 : .91;
      const thickness=(active?4:2.6)*size;
      // Dim completed legs so the latest push is visible over earlier withdrawals.
      const current=Math.max(0,column.route.findLastIndex(([at])=>at<=t-6));
      const alpha=ctx.globalAlpha;
      if (current>0) {
        ctx.globalAlpha*=active ? .72 : .49;
        stroke(path.slice(0,current+1),"#132a26c9",thickness+1.6);
        stroke(path.slice(0,current+1),color,thickness*.82);
        ctx.globalAlpha=alpha;
      }
      stroke(path.slice(current),"#132a26c9",thickness+2.6);
      stroke(path.slice(current),color,thickness);
      if (active) {
        const future=trace(column.route,77).slice(path.length-1);
        ctx.setLineDash([6,5]);
        stroke([path.at(-1),...future],color,2.2);
        ctx.setLineDash([]);
      }
      const p=path.at(-1);
      const prev=path.findLast(q=>Math.hypot(p[0]-q[0],p[1]-q[1])>9*size);
      if (prev) {
        const angle=Math.atan2(p[1]-prev[1],p[0]-prev[0]);
        const tail=d=>[p[0]-Math.cos(angle+d)*10*size,p[1]-Math.sin(angle+d)*10*size];
        const arrow=[tail(.53),p,tail(-.53)];
        stroke(arrow,ink,5*size);
        stroke(arrow,color,3*size);
      }
      dot(p,5.1*size,ink);
      dot(p,3.3*size,color);
      ctx.globalAlpha=1;
      return p;
    }

    function weather() {
      if (t<56 || t>63) return;
      const rain=smooth(ramp(t,57,59.3))*(1-smooth(ramp(t,61.7,63)));
      ctx.fillStyle="rgba(34,54,76," + rain*.46 + ")";
      ctx.fillRect(0,0,width,height);
      ctx.globalAlpha=rain*.48;
      const motion=still?0:t;
      for(let i=0;i<Math.floor(width*.62);i++) {
        const depth=.35+((i*37)%109)/109;
        const x=(i*187.3+motion*315*depth)%(width+40)-20;
        const y=(i*78.23+motion*760*depth)%(height+50)-30;
        stroke([[x,y],[x+5*depth,y+12*depth]],"#cee8ee",.95*depth);
      }
      ctx.globalAlpha=1;
    }

    function helicopter(point,touchdown,heading,scale) {
      const age=t-touchdown;
      const craft=pictures.huey;
      if (!craft.naturalWidth || age < -3.4 || age>2.65 || (touchdown>60 && t<63)) return;
      const departure=ramp(age,0,1.8);
      const turn=heading<1 ? -1.32 : heading<3 ? 1.09 : -1.07;
      heading+=turn * smooth(departure);
      const travel=age<0 ? -((age/3.4)**2)*(touchdown<4 ? .198 : .6) : (age/2.65)**2*.83;
      const span=scale*size*(68+Math.min(1,Math.abs(age))*11);
      const x=point[0]+width*travel*Math.cos(heading);
      const y=point[1]+height*travel*Math.sin(heading);
      ctx.save();
      ctx.globalAlpha=touchdown>60 ? ramp(t,63,63.4) : 1;
      ctx.translate(x,y);
      ctx.rotate(heading);
      ctx.shadowColor="#10190fab";
      ctx.shadowOffsetX=5;
      ctx.shadowOffsetY=7+Math.min(18,Math.abs(age)*14);
      ctx.drawImage(craft,-span*.75,-span/6,span,span/3);
      ctx.shadowColor="transparent";
      ctx.rotate(still ? .5 : age*14);
      dot([0,0],span*.558,"#e8eada18");
      stroke([[-span*.558,0],[span*.558,0]],"#172520b8",2.4*size);
      dot([0,0],2.7*size,"#ddd6a3");
      ctx.restore();
    }

    function airlift() {
      for(const [index,at,heading] of [[0,2.6,.44],[2,65.1,2.7],[3,65.6,3.44]]){
        const site=project(columns[index].route[0].slice(1));
        helicopter(site,at,heading,1);
        if(index===0) helicopter([site[0]+20*size,site[1]+51*size],at+.77,heading,.86);
      }
    }

    function cover() {
      for(const start of [14.2,21.5,28,35,42.4,49,56.2,70]) {
        const age=t-start;
        if(age<0 || age>5.6) continue;
        const center=project(start===42.4||start===49 ? southwest : summit);
        for(let i=0;i<5;i++){
          const a=age-.53*i;
          if(a<0||a>3.1) continue;
          const x=center[0]+(Math.sin(i*9+start)*40+9*a)*size;
          const y=center[1]+(Math.cos(i*23+start)*31-14*a)*size;
          if(!still && a<.35) dot([x,y],(1-a/.35)*8*size,"#ffe7a4");
          const r=(10+12*a)*size;
          const haze=ctx.createRadialGradient(x,y,0,x,y,r);
          haze.addColorStop(0,"rgba(66,57,48,"+ (.95-a*.3)+")");
          haze.addColorStop(.55,"rgba(184,165,134,"+ (.68-a*.21)+")");
          haze.addColorStop(1,"rgba(224,217,197,0)");
          dot([x,y],r,haze);
        }
      }
    }

    // Resolve labels independently from their attachment points so that troops
    // converging on the crest remain identifiable on a narrow phone.
    function locate(target,w,h) {
      const fit=(n,lo,hi)=>Math.min(hi,Math.max(lo,n));
      const seek=(x,y)=>{
        x=fit(x,6+w/2,width-6-w/2);
        y=fit(y,6+h/2,height-6-h/2);
        const rect=[x-w/2-3,y-h/2-3,x+w/2+3,y+h/2+3];
        if(occupied.some(r=>rect[0]<r[2] && rect[2]>r[0] && rect[1]<r[3] && rect[3]>r[1]))return;
        occupied.push(rect);
        return [x,y];
      };
      let match=seek(...target);
      for(let r=9;!match && r<width;r+=9) {
        for(let j=0;!match && j<12;j++) {
          const a=Math.PI*j/6;
          match=seek(target[0]+r*Math.cos(a),target[1]+r*Math.sin(a));
        }
      }
      return match || target;
    }

    function hill(name,point,offset,main) {
      const pos=project(point);
      ctx.font="700 "+Math.max(11,(main?16:14)*size)+"px Segoe UI, sans-serif";
      const w=ctx.measureText(name).width+16, h=Math.max(19,24*size);
      const [x,y]=locate([pos[0]+offset[0]*width,pos[1]+offset[1]*height],w,h);
      stroke([pos,[x,y]],"#142322",3);
      stroke([pos,[x,y]],"#fcf3cf",1.3);
      const [px,py]=pos;
      const d=7*size;
      const peak=[[px-d,py+4],[px,py-d],[px+d,py+4],[px-d,py+4]];
      stroke(peak,ink,2.4);
      ctx.fillStyle=main?gold:"#e9efd9";
      ctx.fill();
      plate(x,y,w,h,main?"#ffdb8d":"#f2edd1",ink);
      ctx.fillStyle=ink;
      ctx.fillText(name,x,y);
    }

    function badge(column,point) {
      const {id,anchor,label}=column;
      const image=pictures[id];
      if(!image.naturalWidth) return;
      const active=selected===id;
      const redTeam=id==="pavn";
      const appear=active && !redTeam ? 1 : id==="3-187"?ramp(t,2.65,3.8):
        id==="2-501"||id==="arvn"?ramp(t,65.2,66.1):redTeam ? 1-ramp(t,74.9,76.8) : 1;
      if(!appear)return;
      const side=Math.max(34,size*(active?53:43));
      const cap=Math.max(13,16*size);
      const goal=[point[0]+width*anchor[0],point[1]+height*anchor[1]];
      const [x,y]=locate(goal,side,side+cap);
      const trim=active ? gold : "#fff3cd";
      ctx.globalAlpha=appear*(selected && !active ? .45 : 1);
      stroke([[x,y],point],ink,3.5);
      stroke([[x,y],point],trim,1.3);
      ctx.shadowColor="#102518ae";
      ctx.shadowBlur=5;
      ctx.shadowOffsetY=3;
      plate(x,y,side,side+cap,redTeam?"#792018":"#102c42",trim);
      ctx.shadowBlur=ctx.shadowOffsetY=0;
      ctx.drawImage(image,x-side/2,y-(side+cap)/2,side,side);
      ctx.fillStyle=trim;
      ctx.font="bold "+(cap-2)+"px Segoe UI, sans-serif";
      ctx.fillText(label,x,y+side/2,side-3);
      ctx.globalAlpha=1;
    }

    function companies(){
      if(selected && selected!=="3-187")return;
      for(const {route,id} of attacks){
        if(t<route[0][0] || t>route.at(-1)[0])continue;
        const path=trace(route,t);
        stroke(path,ink,3.3*size);
        stroke(path,"#fff6b8",1.8*size);
        const p=path.at(-1);
        const d=Math.max(15,18*size);
        const tag=locate(p,d,d);
        stroke([p,tag],ink,1.7);
        dot(tag,d/2+1.3,"#f1e4ae");
        dot(tag,d/2,"#183856");
        ctx.fillStyle="white";
        ctx.font="bold "+d*.7+"px Segoe UI, sans-serif";
        ctx.fillText(id,...tag);
      }
    }

    return function render({seconds,view,unit,reducedMotion}){
      width=canvas.clientWidth;
      height=canvas.clientHeight;
      if(!width || !height)return;
      const ratio=Math.min(2,window.devicePixelRatio || 1);
      if(canvas.width!==Math.round(width*ratio)||canvas.height!==Math.round(height*ratio)){
        canvas.width=Math.round(width*ratio);
        canvas.height=Math.round(height*ratio);
      }
      ctx.setTransform(ratio,0,0,ratio,0,0);
      ctx.clearRect(0,0,width,height);
      ctx.lineJoin=ctx.lineCap="round";
      ctx.textAlign="center";
      ctx.textBaseline="middle";
      t=seconds;
      selected=unit;
      flat=view==="top";
      still=reducedMotion;
      size=Math.max(.65,Math.min(1.3,width/760,height/495));
      scX=width/675;
      scY=height/(flat?570:514);
      left=top=0;
      if(!flat && width<570){
        scY=(height-52)/514;
        top=32;
      }
      occupied.length=0;
      const bounds=canvas.getBoundingClientRect();
      for (const el of overlays) {
        if (el.hidden) continue;
        const box=el.getBoundingClientRect();
        occupied.push([box.left-bounds.left,box.top-bounds.top,box.right-bounds.left,box.bottom-bounds.top]);
      }
      landscape();
      defenses();
      cover();
      weather();
      const points=columns.map(trail);
      airlift();
      hill("HILL 937",summit,[.015,-.235],true);
      hill("Hill 916",southwest,[-.094,-.119],false);
      columns.forEach((column,i)=>{if(points[i]) badge(column,points[i])});
      companies();
    };
  };
})();
