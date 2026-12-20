// The camera and all map layers use the same north-up drawing space.
// Every animation is a function of replay time, including on backward seeks.
window.createSiegeMap = function (canvas, repaint) {
  const ctx = canvas.getContext("2d", {alpha:false});
  const images = {};
  const labels = {};
  function load(id,file) {
    const img = new Image();
    images[id] = img;
    img.onload = repaint;
    img.src = "dien-bien-phu/" + file;
  }
  load("terrain","valley.webp");
  load("plane","dakota.svg");
  for (const img of document.querySelectorAll(".roster img")) {
    const id = img.getAttribute("src").split("/").pop().split(".")[0];
    labels[id] = img.alt;
    images[id] = img;
    img.addEventListener("load",repaint);
  }
  const ivory="#fff2cd", ink="#1c2a2a", red="#ad261e", blue="#143f68", amber="#ffbe47";
  const clamp = (x,a,b) => Math.min(b,Math.max(a,x));
  const mix = (a,b,f) => a+(b-a)*f;
  const blend = (a,b,f) => a.map((v,i)=>mix(v,b[i],f));
  const ease = x => x*x*(3-2*x);
  const ramp = (t,a,b) => clamp((t-a)/(b-a),0,1);
  const valley = [700,500,1040,780],center=[693,423,376,435],east=[754,443,258,283];
  const shots = [
    [690,502,613,650],valley,[801,249,473,646],[675,202,436,493],
    [620,285,399,484],[700,653,753,570],center,east,
    [640,352,368,405],east,[643,359,364,410],center,
    [710,444,324,420],[739,478,235,311],[717,486,264,298],[720,855,332,444]
  ];
  let w,h,k,t,index,sx,sy,cx,cy,still,markers,lens;
  const at = (x,y) => [w/2+(x-cx)*sx,h/2+(y-cy)*sy];
  const active = (a,b) => t>=a && t<b;
  const visible = ([x,y],pad=0) => x>=pad && y>=pad && x<w-pad && y<h-pad;
  function camera(mode) {
    const f=still?0:ease(ramp(t,8*index+6.6,8*index+8));
    const auto=blend(shots[index],shots[Math.min(index+1,15)],f);
    const [x,y,height,width]=({valley,center,east,auto})[mode];
    const scale=Math.min(h/height,w/width);
    sx=Math.max(w/1600,scale);
    sy=Math.max(h/1040,scale);
    cx=clamp(x,-100+w/(2*sx),1500-w/(2*sx));
    cy=clamp(y,-20+h/(2*sy),1020-h/(2*sy));
    lens=mode==="auto" ? index : mode==="valley" ? 1 : mode==="center" ? 6 : 7;
    const bg=images.terrain;
    if(bg.naturalWidth) {
      ctx.drawImage(bg,(cx-w/(2*sx)+100)*2.5,(cy-h/(2*sy)+20)*2.5,w/sx*2.5,h/sy*2.5,0,0,w,h);
    } else {
      ctx.fillStyle="#a5a477";
      ctx.fillRect(0,0,w,h);
    }
    const night=active(24,30)||active(56,60)||active(64,68)||active(96,101)||active(104,109)||t>=120;
    ctx.fillStyle=night?"#0c183d55":t>=80?"#54311e22":"#75593308";
    ctx.fillRect(0,0,w,h);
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

  // French position groups, with individual redoubts in the main camp.
  // Entries give the centre, radii, and the time at which control changes.
  const posts = {
    G:[678,87,28,40,29],B:[926,216,39,29,21],A:[522,240,40,24,35],
    H7:[555,310,13,10,63.5],H6:[604,318,13,11,85],H1:[624,381,12,10,89],
    H5:[609,456,12,9,99],H2:[657,440,9,14,115],H3:[664,470,9,12,115],
    D1:[742,363,10,13,58.7],D2:[790,385,12,18,59.7],D3:[744,417,10,13,100],
    D4:[702,418,12,9,115],E1:[795,444,13,9,60],E4:[782,468,14,10,110],
    E2:[782,514,17,13,109],E3:[751,531,10,13,115],E10:[744,475,8,11,114],
    HQ:[700,500,19,17,115],C3:[699,549,13,10,115],C4:[685,529,9,9,115],
    C5:[651,530,13,10,109.5],I:[722,899,46,24,125.5]
  };
  function control(id) {
    const end=posts[id][4];
    if(id==="E1" && active(76,99))return blue;
    if(id==="E2" && active(60,109))return amber;
    if(id==="H6" && active(65,68))return amber;
    if(t>=end)return red;
    return t>Math.max(16,end-2.6)?amber:blue;
  }
  function strip() {
    const runway=[at(613,329),at(680,460)];
    const s=Math.max(2,Math.min(sx,sy)*7);
    line(runway,"#c9ac71",s*2.2);
    line(runway,"#644f38",s+2);
    line(runway,t<6?"#ae9066":"#787769",s);
    if(t>5){
      line(runway,"#efe3c8",s*.15,[s*.85,s*.54]);
      const aux=[at(732,798),at(744,863)];
      line(aux,"#795335",s*.8+1.6);line(aux,"#c6af7a",s*.8);
    }
    if(t>=16)for(let i=0;i<28*ramp(t,16,54);i++){
      const p=blend(...runway,(i*.3783)%1);
      dot([p[0]+Math.cos(i*13.4)*s*.68,p[1]],s*(.12+i%4*.035),"#473521ad","#e3ba8180",.6);
    }
  }
  const front=[
    [10,[[533,300],[577,283],[642,287],[714,318],[792,344],[829,391],[824,480],[810,536],[752,552],[699,570],[619,549],[568,486],[570,407]]],
    [63,[[580,324],[598,294],[632,308],[682,353],[743,387],[765,425],[811,463],[790,536],[752,552],[699,570],[619,549],[576,484],[575,413]]],
    [85,[[591,370],[622,355],[661,370],[693,387],[743,390],[767,429],[808,452],[790,536],[752,552],[699,570],[627,548],[581,474],[588,405]]],
    [94,[[596,420],[628,407],[652,401],[695,390],[742,391],[763,431],[809,444],[791,539],[752,552],[699,570],[631,548],[582,474],[584,437]]],
    [103,[[626,452],[650,412],[678,411],[695,396],[733,408],[757,452],[799,467],[790,534],[752,550],[699,567],[632,542],[614,499],[609,466]]],
    [112,[[647,465],[645,432],[677,423],[701,407],[720,423],[739,465],[760,484],[769,519],[736,549],[700,562],[665,539],[649,499],[639,481]]]
  ];
  function perimeter() {
    if(!active(7,115.5))return;
    const i=front.findLastIndex(([s])=>s<=t);
    const [start,a]=front[Math.max(i,0)];
    const [end,b]=front[Math.min(i+1,front.length-1)];
    const f=end===start?0:ease(ramp(t,end-5,end));
    const points=a.map((p,j)=>at(...blend(p,b[j],f)));
    ctx.globalAlpha=ramp(t,7,9)*(1-ramp(t,114,115.5));
    line(points,ivory,3.8*k,[],"#629bc02e");
    points.push(points[0]);line(points,blue,2.4*k,[8*k,4*k]);
    ctx.globalAlpha=1;
  }
  // Crater locations are illustrative. Reuse a fixed scatter pattern
  // so scrubbed frames and live playback always agree.
  const scars=Array.from({length:520},(_,i)=>{
    const start=16+99*((i*.428457)%1);
    const r=Math.sqrt((.351379*i)%1);
    const a=2.4*i;
    const x=693+Math.cos(a)*r*161;
    const y=448+Math.sin(a)*r*133;
    return {start,x,y,radius:.4+(i*1.632)%1.52};
  });
  function shellholes(){
    if(t<16)return;
    for(const s of scars){
      if(s.start>t)continue;
      const p=at(s.x,s.y);
      if(!visible(p,-3))continue;
      const r=s.radius*sx;
      dot(p,r*1.4,"#57381e19");
      dot(p,r,"#50331f54","#f6dcb16e",.6*k);
    }
  }
  function forts(){
    if(t<6.9)return;
    for(const [id,[x,y,a,b]] of Object.entries(posts)){
      if(!visible(at(x,y),-90))continue;
      const pts=[];
      for(let j=0;j<14;j++){
        const d=j*Math.PI/7,r=.94+.15*Math.sin(j*23+a);
        pts.push(at(x+a*r*Math.cos(d)-.23*b*Math.sin(d),y+b*r*Math.sin(d)));
      }
      const c=control(id);
      ctx.globalAlpha=ramp(t,6.9,8);
      line(pts,ivory,3.7*k,[],c+"a4");
      pts.push(pts[0]);line(pts,c,2.1*k);
      for(let i=0;i<13;i+=3)dot(pts[i],2*k,c,ivory,.74);
      ctx.globalAlpha=1;
    }
  }
  // Saps are revealed segment by segment. Reversing time exposes the same
  // amount of excavation without carrying over state from a previous frame.
  const works=[
    [11,21,[[1103,48],[982,100],[965,147],[933,172]]],
    [13,28,[[393,43],[502,76],[553,34],[622,46],[641,69]]],
    [17,35,[[362,150],[466,152],[470,214],[488,254]]],
    [20,48,[[378,243],[440,331],[434,443],[479,511],[512,593],[642,639],[776,633],[884,575],[915,419],[887,314],[750,264],[608,262],[533,275],[440,331]]],
    [35,48,[[1021,245],[924,307],[843,318],[815,365]]],
    [39,54,[[503,689],[605,667],[708,667],[790,705],[890,713]]],
    [41,61,[[933,738],[853,808],[821,911],[773,962],[665,957],[620,897],[631,792],[702,765],[853,808]]],
    [38,62,[[434,428],[507,407],[526,335],[545,313]]],
    [44,66,[[626,266],[653,292],[725,309],[785,320],[826,368],[838,429],[815,562],[743,595],[640,590],[572,561],[533,490],[526,405],[553,343],[595,298],[646,298]]],
    [46,62,[[947,467],[865,463],[843,508],[794,517]]],
    [56,70,[[818,337],[796,370],[749,366],[727,383],[705,378],[667,346],[640,341]]],
    [63,82,[[525,353],[560,369],[585,343],[614,338],[629,309]]],
    [69,83,[[511,419],[569,421],[589,391],[613,392],[624,369]]],
    [71,89,[[708,378],[671,390],[646,367],[626,352],[602,347]]],
    [73,90,[[730,377],[698,392],[674,395],[656,405],[601,404],[584,419]]],
    [79,97,[[501,460],[568,455],[597,434],[628,431],[650,406],[686,407]]],
    [83,103,[[828,420],[805,422],[770,430],[759,386],[748,407]]],
    [83,103,[[556,496],[581,504],[622,488],[644,492]]],
    [89,109,[[830,561],[799,554],[771,560],[735,573],[677,578],[613,549],[598,480],[615,459],[641,430]]],
    [95,110,[[841,396],[810,418],[815,463],[804,488],[810,528],[778,537]]],
    [97,112,[[570,557],[613,521],[647,531],[668,558],[706,562],[734,555]]],
    [100,113,[[733,387],[731,429],[748,452],[793,475],[784,491],[777,513]]],
    [111,122,[[625,908],[660,857],[725,874],[805,868],[796,936],[722,946],[667,920]]]
  ];
  function trench([begin,end,path]){
    if(t<=begin)return;
    const pts=[at(...path[0])];
    let remaining=ramp(t,begin,end)*(path.length-1);
    for(let j=1;j<path.length && remaining>0;j++,remaining--){
      const a=path[j-1],b=path[j];
      const length=Math.hypot(b[0]-a[0],b[1]-a[1]);
      const n=Math.max(2,Math.round(length/4.2));
      for(let i=1;i<=n;i++){
        const f=Math.min(i/n,remaining);
        const traverse=Math.sin(i*2.7+j)+.62*Math.cos(i*.47+begin);
        const d=f===remaining||i===n?0:traverse*Math.min(2.4,length/7);
        pts.push(at(mix(a[0],b[0],f)+d*(a[1]-b[1])/length,mix(a[1],b[1],f)+d*(b[0]-a[0])/length));
        if(f>=remaining)break;
      }
    }
    if(!pts.some(p=>visible(p,-16)))return;
    line(pts,"#fbdfacad",3.9*k);
    line(pts,"#73291e",2.35*k);
    line(pts,"#cf5934",1.12*k);
  }

  // A transport shadows the drop zone. The canopies spread, drift and
  // descend at staggered intervals, with ground shadows closing underneath.
  function plane(x,y,size,angle,altitude) {
    if(!images.plane.naturalWidth)return;
    const p=at(x,y);
    ctx.save();
    ctx.translate(...p);
    ctx.shadowColor="#2921178f";
    ctx.shadowOffsetX=altitude*18*k;ctx.shadowOffsetY=altitude*24*k;
    ctx.shadowBlur=altitude*4;
    ctx.rotate(angle);
    const span=size*k;
    ctx.drawImage(images.plane,-.375*span,-.5*span,.75*span,span);
    ctx.restore();
  }
  function drops(x,y,start,count,span,people=false) {
    for(let i=0;i<count;i++){
      const u=(t-start-.17*i)/3.3;
      if(u<0||u>1.17)continue;
      const r=Math.max(2,(people?13:10)*k)*(1.12-.48*u);
      const f=i/(count-1);
      const drift=((i%3)-1)*span*.25+Math.cos(i*4.25)*6;
      const [x0,y0]=at(x+(.5-f)*span+u*15,y+drift+(f-.5)*28);
      const height=(1-u)*(people?94:104)*k;
      const py=y0-height;
      ctx.save();
      ctx.globalAlpha=1-ramp(u,.92,1.17);
      dot([x0+height*.31,y0+height*.13],r*.72,"#36231544");
      ctx.translate(x0,py);ctx.rotate(.15*Math.sin(6*u+i));
      ctx.scale(r,r);
      if(u<1){
        const silk=people?"#ffffeb":i%3===0?"#f59954":"#ffe6af";
        const s=new Path2D("M-1 0 A1 1 0 0 1 1 0 Q.75 -.21 .5 0 Q.25 -.21 0 0 Q-.25 -.21 -.5 0 Q-.75 -.21 -1 0Z");
        ctx.fillStyle=silk;ctx.fill(s);ctx.strokeStyle="#4a4132";ctx.lineWidth=.085;ctx.stroke(s);
        for(let j=-1;j<=1;j++){
          ctx.beginPath();ctx.moveTo(0,-1);ctx.quadraticCurveTo(j*.55,-.8,j*.49,0);
          ctx.strokeStyle="#9f906f";ctx.lineWidth=.06;ctx.stroke();
        }
        for(const z of [-1,-.5,.5,1])line([[z,0],[0,1.19]],ink,.064);
      }
      ctx.fillStyle=people?"#31392e":"#765632";
      ctx.fillRect(-.23,1,.46,.54);
      if(people)line([[-.17,1.87],[0,1.36],[.19,1.87]],ink,.13);
      ctx.restore();
    }
  }
  function airlift(){
    if(t<7){
      for(const [x,y,a] of [[555,421,-1.26],[830,653,-.86]]){
        const age=t-a;
        plane(x+41-age*125,y-104+age*26,102,-.21,.92);
        drops(x,y,a,10,165,true);
        ctx.globalAlpha=ramp(age,1.9,2.4);
        plane(x+92-(age-3)*125,y-97+(age-3)*26,84,-.21,.83);
        ctx.globalAlpha=1;
        drops(x+16,y+13,a+2.86,9,157,true);
      }
    }
    if(active(8,15)){
      const u=ease(ramp(t,8,14));
      plane(570+103*u,241+202*u,89-39*u,-2.04,1-u);
    }
    if(active(24,28))drops(646,407,23,9,102,true);
    if(active(46,55)){
      const u=ease(ramp(t,46,49));
      plane(563+88*u,231+173*u,89-44*u,-2.04,1-u);
      blast(651,404,50.2,2,18);
    }
    if(t>=48 && t<110){
      for(const start of [51,61,70,78,84.5,91.5,99.5,104]){
        if(!active(start-1.6,start+5.6))continue;
        const x=start<80?655:678,y=start<80?447:493;
        const radius=start<80?160:81;
        const a=at(x,y);
        ctx.beginPath();ctx.ellipse(...a,radius*sx*.52,radius*sy*.34,-.1,0,Math.PI*2);
        ctx.fillStyle="#f1d67338";ctx.fill();
        ctx.strokeStyle="#fff6cc";ctx.lineWidth=2*k;ctx.setLineDash([6*k,5*k]);ctx.stroke();ctx.setLineDash([]);
        plane(x-(t-start-1)*110,y-75+(t-start)*13,80,-.12,.93);
        drops(x,y,start,10,135);
      }
    }
  }
  function blast(x,y,start,period,r){
    if(!active(start,start+period))return;
    const p=at(x,y),u=(t-start)/period;
    if(!visible(p,-70))return;
    ctx.globalAlpha=1-ease(ramp(u,.54,1));
    if(u<.27)dot(p,r*k*(.36+u),ivory,"#ffbe48",r*.27*k);
    for(let i=0;i<7;i++){
      const offset=(.16+.63*u)*r*k;
      const a=p[0]+Math.cos(i*8)*offset+u*8*k,b=p[1]+Math.sin(i*8)*offset-u*18*k;
      const s=r*k*(.44+u*.88);
      const smoke=ctx.createRadialGradient(a,b,0,a,b,s);
      smoke.addColorStop(0,u<.2?"#dd6622c5":"#42382dbf");
      smoke.addColorStop(1,"#43322800");dot([a,b],s,smoke);
    }
    ctx.globalAlpha=1;
  }
  function attack(start,finish,from,to,color=red,power=18) {
    if(!active(start,finish))return;
    const u=ramp(t,start,finish),f=ease(ramp(u,0,.54));
    const a=at(...from),b=at(...to),end=blend(a,b,f);
    const dir=Math.atan2(b[1]-a[1],b[0]-a[0]);
    const tip=d=>[end[0]-16*k*Math.cos(dir+d),end[1]-16*k*Math.sin(dir+d)];
    ctx.globalAlpha=ramp(u,0,.12)*(1-ramp(u,.8,1));
    for(const shape of [[a,end],[tip(-.49),end,tip(.49)]]){
      line(shape,ivory,7.3*k);line(shape,color,4.6*k);
    }
    ctx.globalAlpha=1;
    if(color===red)blast(...to,mix(start,finish,.48),(finish-start)*.46,power);
  }
  function action(){
    for(const [start,end,from,id] of [
      [16.6,22,[1075,140],"B"],[17,22,[916,63],"B"],[18,23,[1100,298],"B"],
      [24,30,[504,69],"G"],[24.5,30.5,[802,33],"G"],[25,30,[761,182],"G"],
      [56,61,[722,278],"D1"],[56.4,61,[853,319],"D2"],[56.5,62,[888,415],"E1"],
      [58,63,[871,458],"E4"],[58,63,[865,538],"E2"],
      [64,68,[573,203],"H6"],[65,69,[683,252],"H6"],
      [88,93,[507,363],"H1"],[96,102,[499,424],"H5"],
      [96,101,[739,331],"D3"],[96,102,[878,417],"E1"],
      [104,110,[861,400],"E4"],[105,111,[868,536],"E2"],[105,111,[568,557],"C5"],
      [112,117,[741,411],"HQ"],[112,117,[778,469],"HQ"],[113,118,[616,480],"HQ"],
      [121,126,[590,837],"I"],[121,126,[860,933],"I"]
    ])attack(start,end,from,posts[id]);
    if(active(16,23)){
      for(let i=0;i<14;i++)blast(i%2?903+i*4:630+i*3,i%2?204+i*2:371+6*i,16+.27*i,1.85,18);
    }
    attack(26,31,[628,312],[659,151],blue);
    attack(32,37,[516,236],[583,304],blue);
    attack(41,46,[713,555],[713,759],blue);
    attack(42,47,[898,683],[735,664]);
    attack(67,71,[644,440],[603,328],blue);
    attack(72,77,[752,481],[794,444],blue);
    attack(81,86,[605,323],[652,435],blue);
    attack(90,95,[661,439],[624,380],blue);
    blast(787,515,104.8,3.8,39);
    attack(120,125,[717,900],[634,993],blue);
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
  function name(title,where,dx=0,dy=0,bg=ink){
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
  function unit(id,where,dx=0,dy=0){
    const img=images[id],p=at(...where);
    if(!markers||!img?.naturalWidth||!visible(p,3))return;
    const size=Math.max(28,k*48);
    const cap=Math.max(11,15*k);
    const width=Math.max(size,labels[id].length*Math.max(5.1,7*k)+4);
    const q=place([p[0]+dx*k,p[1]+dy*k],width,size+cap);
    if(!q)return;
    const [x,y]=q;
    if(Math.hypot(p[0]-x,p[1]-y)>size*.5)connect(p,q);
    overlays.push(()=>{
      ctx.shadowColor="#181a18a0";ctx.shadowOffsetY=3;ctx.shadowBlur=5;
      plate(x,y,width,size+cap,id.includes("-")?"#102e51":"#711c1a",ivory);
      ctx.shadowBlur=ctx.shadowOffsetY=0;
      ctx.drawImage(img,x-size/2,y-(size+cap)/2,size,size);
      ctx.font="bold "+(cap-1)+"px Segoe UI, sans-serif";
      ctx.fillStyle="#fff";ctx.fillText(labels[id],x,y+size/2,width-2);
    });
  }
  function note(text,x,y){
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
  function annotate(){
    occupied.length=overlays.length=0;
    occupied.push([0,0,39+24*k,42+35*k]);
    for(const key of canvas.parentElement.querySelectorAll(".map-key,.units-toggle")){
      occupied.push([key.offsetLeft-3,key.offsetTop-4,key.offsetLeft+key.offsetWidth+3,h]);
    }
    const post=(id,title,dx,dy)=>name(title,posts[id],dx,dy,control(id));
    // At valley scale show divided control when one post in a group
    // has fallen while its neighbours still hold out.
    const sector=(id,title,dx,dy,first)=>{
      name(title,posts[id],dx,dy,t>=115?red:t>=first?amber:blue);
    };
    const local=[7,9,13,14].includes(lens);
    const runway=[6,8,10,11,12].includes(lens);
    if(t<7){
      name("DZ Natacha",[557,422],68,39,blue);
      name("DZ Simone",[820,650],86,29,blue);
      name("Old airstrip",[648,398],80,-39);
      name("Mường Thanh",[743,484],92,0);
      unit("6-bpc",[559,421],-74,39);
      unit("2-1-rcp",[817,652],-46,43);
      note("Nam Yum River",738,275);
      note("Route 41",846,282);
    }else{
      if(!local && !runway){
        post("G","Gabrielle",-78,-4);
        post("B","Béatrice",81,-16);
        post("A","Anne-Marie",-88,-9);
        post("I","Isabelle",86,17);
      }
      if(runway||lens===4){
        post("H6",t<35?"Anne-Marie 3":"Huguette 6",-81,-33);
        if(lens===4)post("H7",t<35?"Anne-Marie 4":"Huguette 7",-87,11);
        post("H1","Huguette 1",-82,0);
        if(w>410||index>=11)post("H5","Huguette 5",-75,22);
        if([8,10,11].includes(lens))post("H2","H2",-42,19);
      }else if(!local){
        sector("H1","Huguette",-99,0,60);
      }
      if(local){
        post("D1","Dominique 1",-84,-11);post("D2","Dominique 2",83,-17);
        post("D3","D3",-40,-30);
        post("E1","Éliane 1",71,-29);post("E4","Éliane 4",86,0);
        post("E2","Éliane 2",72,29);
        if(w>465)post("E3","E3",8,39);
      }else if(runway){
        post("D2","Dominique 2",77,-20);
        post("E2","Éliane 2",75,18);
        if(w>470)post("E1","Éliane 1",72,-6);
      }else{
        sector("D2","Dominique",77,-20,56);
        sector("E2","Éliane",75,18,57);
      }
      if(!local || lens===14)sector("C3","Claudine",-81,23,107);
      if(local || runway || w>510)post("HQ","HQ",-51,3);
      if(!local && (w>415 || runway))name(t<49?"Airstrip":"Runway closed",[643,376],64,-47);
      if(lens===15)name("Auxiliary strip",[736,830],90,-32);
      if(markers)formations();
      if(index===1)note("Mường Thanh valley",532,741);
      if(index===5)note("Road to Isabelle",810,756);
      if(index===15)note("Toward Laos",596,977);
    }
    if(t>=7){
      note("Nam Yum River",752,193);note("Nam Yum River",658,801);
      if(local)note("Nam Yum",708,384);
      if(w>500)note("Route 41",823,300);
    }
    overlays.forEach(paint=>paint());
  }
  // Focus the order of battle on participating formations. A division
  // symbol locates its sector, not a division headquarters.
  function formations(){
    const move=(a,b,start,end)=>blend(a,b,ease(ramp(t,start,end)));
    if(index===1){
      unit("351",[1020,345],73,0);
      unit("308",[356,368]);unit("312",[939,105]);
      unit("316",[1005,543]);unit("304",[867,865]);
      if(w>495){
        unit("3-13-dble",posts.B,1,59);unit("5-7-rta",posts.G,63,0);
        unit("1-4-rtm",posts.E2,69,76);unit("3-3-rei",posts.I,-70,0);
      }
    }
    if(index===2){
      if(t<21.5)unit("3-13-dble",posts.B,-66,18);
      unit("312",move([1026,81],[950,186],17,21));
      unit("351",[1054,332]);
      unit("5-7-rta",posts.G,27,64);
    }
    if(index===3){
      if(t<29.4)unit("5-7-rta",posts.G,0,-55);
      unit("308",move([503,110],[632,70],24.5,29),-45,49);
      unit("312",move([849,110],[708,77],25,30),51,-6);
      const f=1-Math.abs(clamp(t-28,-3,3))/3;
      unit("1-bep",blend([626,322],[635,179],f),-51,25);
      unit("5-bpvn",blend([660,364],[666,191],f),49,18);
    }
    if(index===4){
      if(t<36)unit("3-bt",posts.A,-33,-56);
      unit("308",[420,164]);unit("6-bpc",[663,402],52,27);
    }
    if(index===5){
      unit("1-13-dble",posts.C3,-77,66);unit("3-3-rei",posts.I,-68,12);
      unit("304",[865,785]);unit("316",[922,528]);unit("308",[464,472]);
    }
    if(index===6){
      unit("1-2-rei",posts.H5,-40,-49);
      unit("351",[869,339]);unit("312",[735,301]);unit("308",[509,362]);
    }
    if(index===7){
      unit("312",move([792,333],[766,355],57,61),49,-17);
      unit("316",move([871,456],[819,448],57,61),30,30);
      if(t<61)unit("3-3-rta",posts.D2,-66,3);
      unit("1-4-rtm",posts.E2,-52,8);
    }
    if(index===8||index===10){
      unit("312",[666,243],35,11);unit("308",[507,335]);
      if(index===8){
        unit("2-1-rcp",move([635,401],[601,334],65,68),-44,22);
        unit("6-bpc",move([647,427],[620,345],66,69),49,-14);
      }
    }
    if(index===9){
      unit("6-bpc",move([750,481],[794,444],72,76),-59,-20);
      unit("316",[866,447],25,-5);unit("312",[806,341]);
    }
    if(index===11){
      unit("308",[522,361]);unit("312",[714,308]);
      unit("2-bep",move([663,440],[623,403],90,93),-54,9);
    }
    if(index>=12 && index<=14){
      unit("308",[557,492]);unit("316",[850,496]);
      unit("312",index===14?move([750,417],[703,499],112,116):[757,392],58,-17);
    }
    if(index===15){
      unit("304",[839,941]);if(t<125.5)unit("3-3-rei",posts.I,-83,-20);
    }
  }

  return function draw(seconds,mode,showMarkers,reduced){
    w=canvas.clientWidth;h=canvas.clientHeight;
    if(!w||!h)return;
    const ratio=Math.min(2,window.devicePixelRatio || 1);
    if(canvas.width!==Math.round(w*ratio)||canvas.height!==Math.round(h*ratio)){
      canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio);
    }
    ctx.setTransform(ratio,0,0,ratio,0,0);
    ctx.lineJoin=ctx.lineCap="round";
    ctx.textAlign="center";ctx.textBaseline="middle";
    k=clamp(Math.min(w/810,h/504),.62,1.45);
    t=seconds;index=Math.min(15,Math.floor(t/8));
    markers=showMarkers;still=reduced;
    camera(mode);
    strip();
    shellholes();
    perimeter();
    works.forEach(trench);
    forts();
    action();
    airlift();
    compass();
    annotate();
  };
};
