"use strict";
(() => {
const current=window.DEIndex?.current || {title:"1st Infantry Division",patch:"1id.png"};
const flag=window.DEIndex?.year<"1935"?"../flags/german-empire.png":"../flags/germany-1935.jpg";
const seq=(n,cb)=>Array.from({length:n},(_,i)=>cb(i)).join('');
const defs=[];
const dims={};
function shape(id,w,h,content){
 dims[id]=[w,h];defs.push(`<symbol id="${id}" viewBox="0 0 ${w} ${h}">${content}</symbol>`);
}
function art(id,x,y,w,h=w*dims[id][1]/dims[id][0],extra=''){
 return `<use href="#${id}" x="${x}" y="${y}" width="${w}" height="${h}" ${extra}/>`;
}
const g=(x,y,body)=>`<g transform="translate(${x} ${y})">${body}</g>`;
const blk=d=>`<path d="${d}"/>`;
const line=(d,width,color="black")=>`<path d="${d}" stroke="${color}" stroke-width="${width}" fill="none"/>`;
const circle=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}"/>`;
const rule=(x,y,w)=>line(`M${x} ${y}h${w}`,1.9,'#acb1b5');
const label=(text,x,y,size,color="#fff",anchor="middle",weight=700)=>`<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" fill="${color}" font-weight="${weight}">${text}</text>`;

// A helmet with a flared neck skirt, a belted field blouse and tall boots.
const helmet=window.DE41Models?.helmet || blk("M15 15Q17 12 17 10C17 0 33-2 36 8L37 11 41 13 40 15 33 15 30 18 15 18Z");
const face=blk("M19 13H36L35 18 38 21 35 22 34 26 29 26 29 31 19 30 21 22Z");
const cap=blk("M18 16 17 12Q12 9 15 6L33 2Q39 1 37 8L34 11 42 14 41 16 31 15 22 17Z");
const legs=blk("M12 68 39 68 40 82 39 90 41 94 39 97 41 101 40 105 42 121 49 126 49 130 32 130 31 121 28 107 27 99 25 96 25 85 21 101 22 104 18 122 20 127 19 130 2 130 2 126 9 121 10 103 9 100 12 94 10 91 12 86 10 81Z");
const torso=blk("M18 27 29 26 36 30 39 35 36 50 37 55 40 56 40 65 38 65 42 77 29 80 25 76 23 80 7 78 11 65 8 64 8 55 12 53 9 33Z");
const pack=blk("M11 32 6 32 4 40 1 41 3 56 8 57 5 63 6 73 13 75 14 66 18 64 12 52Z");
const arms=blk("M12 31Q7 33 8 45L11 53 12 57 23 56 34 46 30 39 19 44 18 36ZM34 32 41 41 39 45 42 47 39 57 35 59 32 54Z");
const rifle=blk("M7 69 11 59 19 55 20 52 29 39 33 39 38 31 38 27 41 25 43 26 51 10 53 10 55 3 57 3 56 10 58 11 56 13 54 13 46 28 46 31 43 35 40 35 32 48 28 53 23 59 25 61 22 64 19 62 16 66 13 73Z");
const subgun=blk("M11 44 20 48 44 37 45 39 50 37 54 37 58 35 59 38 48 42 44 43 46 54 42 55 39 44 31 49 33 57 29 58 25 51 17 52Z");
shape("rifle",60,132,legs+pack+torso+helmet+face+arms+rifle);
shape("leader",60,132,legs+torso+helmet+face+arms+(window.DE41Models?.rifleLeader?rifle:subgun));
shape("crew",60,132,legs+torso+helmet+face+blk("M10 32Q4 35 6 50L5 60 6 70 11 70 13 55 15 46ZM35 30Q41 32 42 49L45 57 44 65 40 68 36 61 35 45Z"));
shape("officer",60,132,legs+torso+cap+face+blk("M10 31 4 38 0 51 1 55 10 62 14 57 8 51 14 43ZM34 30 42 33 52 47 52 51 41 61 37 57 44 49 36 42ZM7 67 40 66 43 84 31 82 27 79 22 82 5 82Z"));
shape("mg",164,57,blk("M0 22 9 20 29 16 32 12 40 12 41 8 52 8 54 12 67 12 67 15 119 15 119 12 128 12 129 15 139 15 140 10 143 10 144 16 154 16 160 13 163 13 163 22 158 22 155 20 128 20 126 23 118 23 116 20 67 20 66 24 56 24 56 31 49 32 45 26 41 26 39 36 33 35 34 25 29 25 24 23 8 31 0 30Z")+line("M121 21 103 54M122 21 141 54M99 54h6M140 54h6",3));
shape("at-rifle",150,46,blk("M2 15H9V18H24L26 11H29V16H62V9H68V15H81V18H142V15H149V23H142V21H78V25H65V32H59L56 25H45L41 36H35L36 25H29L24 22 9 25H2ZM9 22H18L9 24Z")+line("M73 22 62 44M74 22 87 44",3.6));
shape("mortar",105,95,blk("M15 82 17 75 34 75 69 10 68 7 72 2 85 8 82 14 79 15 49 76 56 77 59 87 82 87 88 91 88 94 3 94 4 88 17 88ZM43 45H63V51H43ZM60 42H73V48H60Z")+line("M62 46 77 83H24M34 79 66 79M55 45 35 33V21M30 25H42",5));


// Transport profiles. Pairs are slightly staggered so both horses remain visible.
shape("horse",155,118,blk("M5 12 22 7 35 10Q44 14 53 22L62 35Q75 42 102 35C122 29 132 34 139 43Q148 53 148 69L154 90 145 82 140 61 136 55 132 68 140 88 137 108 141 115H127L130 108 131 90 113 76 108 95 100 109 100 115H89L93 108 102 86 102 69Q82 77 57 70L56 88 64 107 63 114H51L55 107 48 92 45 77 38 104 40 114H27L30 108 34 88 32 68Q23 57 30 35L30 25 24 23 13 38 7 43 1 40 1 33 9 17 6 6 11 11 17 1 17 11Z"));
const wheel=(x,y,r)=>g(x,y,`<circle r="${r}" fill="none" stroke="black" stroke-width="4"/>`+circle(0,0,4)+seq(6,i=>`<path transform="rotate(${i*30})" d="M0 -${r}V${r}" fill="none" stroke="black" stroke-width="1.6"/>`));
shape("wagon",130,83,blk("M0 29H14L11 11H29V24H41V13H123L116 47 109 45 103 42H83L77 48H48L40 41H24L18 45H14V36H0Z")+line("M13 51H120M46 65 85 41",4)+wheel(32,63,17)+wheel(98,55,24));
shape("kitchen",128,111,blk("M9 64V46H42V61H53L52 32H61V12H56V7H72V12H69V36H74L77 30H111L113 36H119V65H112L108 70H14V65ZM34 37H36V50H26V29H34Z")+line("M1 58H114",5)+wheel(22,90,18)+wheel(91,82,26));
shape("cart",108,68,blk("M0 19H28L27 4H101L93 35H37L30 24H0Z")+wheel(67,44,21));
shape("cycle",112,70,`<g stroke="black" stroke-width="4.2" fill="none"><circle cx="22" cy="47" r="20"/><circle cx="90" cy="47" r="20"/><path d="M22 47 36 10 30 5H24M34 17H67L53 47H90L67 17 64 10M34 17 53 47M95 19H72"/></g>`+blk("M52 7H72V13H52Z")+circle(54,47,6));
function team(x,y,w,kind,n){
 const h=n*38+130, scale=w/h;
 return `<g data-draft="${n}" transform="translate(${x} ${y}) scale(${scale})">`+
   line(`M22 46H${h-72}`,3)+seq(n,j=>art("horse",j%2*19+Math.floor(j/2)*74,9-(j%2)*17,81))+
   art(kind,n*38+22,kind==="kitchen"?-20:2,108)+`</g>`;
}
const field="#777b7f",ink="#231f20",red="#ff8080";
function marker(kind,x,y,r,left,right,grade){
 const size=grade==="company"?r*.72:r*.86;
 function num(n,side) {
   const scale=n.length>5 ? .44 : n.length>3 ? .62 : n.length>1 ? .75 : 1;
   return !n ? "" : label(n,side*r*1.11,r*.89,size*scale,"#fff",side<0?"end":"start");
 }
 const mark=grade==="company"?`<rect x="${-r*.065}" y="${-r*1.59}" width="${r*.13}" height="${r*.49}" fill="${ink}"/>`:
   seq(({section:2,platoon:3,squad:1})[grade]||0,j=>circle((j-({section:.5,platoon:1,squad:0})[grade])*r*.48,-r*1.29,r*.188));
 const icon=`<path d="M0 -100 100 0 0 100 -100 0Z" fill="${red}" stroke="${ink}" stroke-width="6.8"/>`;
 const branch=emblem(kind);
 return g(x,y,mark+`<g transform="scale(${r/100})">${icon}${branch}</g>`+num(String(left??""),-1)+num(String(right??""),1));
}
function emblem(kind){
 return {
   infantry:line("M-50 -50 50 50M-50 50 50 -50",8.5,ink),
   hq:line("M-70 -30H70",10,ink),
   at:line("M-49 48 0 -43 49 48",11,ink),
   transport:`<circle r="36" stroke-width="8" stroke="${ink}" fill="none"/>`+line("M-36 0H36M0 -36V36M-25 -25 25 25M-25 25 25 -25",7,ink),
   supply:line("M-100 0H100",10,ink),
   mortar:line("M0 40V-49M-24 -24 0 -49 24 -24M-30 40H30",10,ink)+circle(0,6,13),
   arty:circle(0,0,21),
   tank:'<rect x="-54" y="-27" rx="27" width="108" height="54" fill="none" stroke="#231f20" stroke-width="9"/>',
   motor:line("M-50 -50 50 50M-50 50 50 -50",8,ink)+circle(-18,52,9)+circle(18,52,9),
   mechanized:line("M-50 -50 50 50M-50 50 50 -50",8,ink)+'<rect x="-55" y="-26" rx="26" width="110" height="52" fill="none" stroke="#231f20" stroke-width="8"/>',
   mountain:line("M-50 -50 50 50M-50 50 50 -50",8,ink)+blk("M-28 53L0 19 28 53Z"),
   airborne:line("M-50 -50 50 50M-50 50 50 -50M-28 -45Q0 -85 28 -45Z",8,ink),
   flak:line("M-60 19Q0 -68 60 19",10,ink),
   guard:label("S",0,25,75,ink),
   recon:line("M-50 50 50 -50",9,ink),
   medical:line("M-47 0H47M0 -47V47",13,ink),
   engineer:line("M-45 -24H45M-39 -27V35M0 -27V35M39 -27V35",10,ink),
   signals:line("M-64 0H-30L-12 -32 12 32 30 0H64",9,ink),
   maintenance:line("M-51 0H22",13,ink)+blk("M16 0Q16 -34 54 -27L36 -11V11L54 27Q16 34 16 0Z"),
   mg:line("M-50 -50 50 50M-50 50 50 -50M-30 35H30",9,ink),
   police:label("MP",0,16,46,ink),
   vet:label("V",0,29,81,ink),
   band:label("♪",0,27,85,ink),
   post:line("M-48 -26H48V26H-48ZM-48 -26 0 8 48 -26",7,ink),
   support:label("S",0,29,81,ink)
 }[kind];
}
function men(list,x,baseline,height,step){
 const w=height*60/132;
 return list.map((kind,i)=>art(kind,x+i*step-w/2,baseline-height,w,height,'data-man="1"')).join("");
}
const uniform=(count,kind="rifle")=>Array(count).fill(kind);
function platoon(n,company,reduced,early){
 const mortarTeam=!reduced||n===1;
 const body=[
   marker("infantry",205,64,44,n,company,"platoon"),
   men(["officer","crew","rifle","rifle","rifle"],334,98,81,51),rule(16,120,679)
 ];
 for(let i=0;i<4;i++){
   const top=126+(mortarTeam?94:119)*i;
   body.push(g(0,top,marker("infantry",77,47,32,i+1,n,"squad")+
    men(["leader",...uniform(7),"crew","crew"],167,85,77,39.5)+art("mg",559,27,133)));
 }
 if(mortarTeam){
   body.push(rule(16,505,679));
   body.push(g(reduced||early?160:0,0,marker("mortar",77,564,32,"",n,"")+
     men(["rifle","crew","crew"],164,597,74,41)+art("mortar",276,533,70)));
 }
 if(!reduced&&!early){
   body.push(line("M373 523V601",1.9,"#acb1b5"));
   body.push(men(["rifle"],409,597,74,40),line("M469 566H630",2.2));
   body.push(art("horse",439,523,96),art("cart",521,544,83),art("cart",610,544,83));
 }
 const strength=early?48:reduced?(mortarTeam?48:45):49;
 return `<g data-unit="platoon-${n}"><title>Rifle platoon ${n} · ${strength} men</title>${body.join("")}</g>`;
}
function headquarters(company,reduced,early){
 const bicycles=(x,y,w)=>seq(4,i=>art("cycle",x+i*(w+5),y,w));
 return `<g data-unit="command"><title>Company command, antitank team and trains · ${early?42:reduced?43:44} men</title>`+[
   marker("hq",80,64,42,"HQ",company,"section"),
   men(["officer",...uniform(early?10:reduced?11:12)],169,98,77,42),
   rule(16,120,679),
   marker("at",77,173,32,"",company,""),
   men(["rifle","crew","rifle","crew","rifle","crew","rifle"],166,211,76,38),
   seq(3,i=>art("at-rifle",418,132+i*28,244,29)),
   rule(16,226,679),
   marker("transport",77,277,32,"",company,""),
   art("horse",150,243,86),team(265,246,207,"wagon",reduced||early?2:4),bicycles(482,259,48),
   rule(16,327,679),
   marker("support",77,378,32,"",company,""),
   men(["crew","rifle","crew",...uniform(3),...uniform(early?5:4,"crew"),...uniform(4),"crew","rifle","rifle"],159,411,66,early?30:32.8),
   team(16,437,142,"wagon",2),team(172,437,142,"wagon",2),team(325,443,174,"kitchen",reduced||early?2:4),bicycles(506,457,43),
   rule(16,505,679),
   marker("supply",55,564,31,"",company,""),men(uniform(2),125,596,66,32),
   team(183,542,119,"wagon",2),
   line("M319 523V601",1.9,"#acb1b5"),men(uniform(early?4:5),353,597,65,32),
   early?art("motorcycle",468,548,87)+art("truck",565,531,128):
     art("cycle",509,552,57)+team(579,518,111,"wagon",2)+team(579,563,111,"wagon",2),
 ].join("")+"</g>";
}

for (const [id,args] of Object.entries(window.DE41Kit||{})) shape(id,...args);
const models = window.DE41Models?.models || {};
models.inf = {note:"KStN 131c of 1 February 1941 authorizes 191 men in this version with a horse-drawn baggage train. The command group has 20 men and the trains 24. Each 49-man platoon has four ten-man squads, a command group, a light mortar team and a driver."};
models.infE = {note:"KStN 131e illustrates the lighter rifle company of waves 13 and 14. One platoon has the company’s only 50 mm mortar. The table lists 181 men in all. The 43 figures outside the platoons represent the balance of that total."};
const canvas = document.createElement("canvas").getContext("2d");
function fit(text, size, width) {
  canvas.font = `bold ${size}px Arial`;
  return Math.min(size, Math.floor(size*width/canvas.measureText(text).width));
}

const background = `<rect x="2" y="2" width="1496" height="1496" fill="${field}" stroke="${ink}" stroke-width="4"/>`;
function flags(large,unit=current) {
  const [x,y,w,h] = large ? [895,11,594,356] : [1120,23,348,209];
  const insignia=unit.patch
    ? `<image href="${unit.patch}" ${large?'x="20" y="12" width="438" height="639"':'x="26" y="18" width="144" height="210"'}/>`
    : g(large?237:95,large?260:140,label(unit.code,0,0,fit(unit.code,large?174:63,large?390:136),"#111"));
  return `${insignia}
    <image href="${flag}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice"/>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${ink}" stroke-width="${large?11:5}"/>`;
}
function icon(title,kind,left,right,bars,unit=current) {
  const tag=(value,x,anchor)=>value ? label(value,x,1465,fit(value,350,455),ink,anchor) : "";
  const crosses=unit.level==="corps"?3:unit.brigade||unit.level==="brigade"?1:2;
  return `<svg xmlns="http://www.w3.org/2000/svg" class="unit-mark" viewBox="0 0 1500 1500" font-family="Arial, sans-serif" role="img">
  <title>${title}</title>${background}${flags(true,unit)}
  ${bars==="division" ? seq(crosses,i=>g((i-(crosses-1)/2)*170,0,line("M645 389 855 590M645 590 855 389",36,ink))) : seq(bars,i=>`<rect x="${731.5+(i-(bars-1)/2)*76.5}" y="376" width="37" height="224" fill="${ink}"/>`)}
  <g transform="translate(750 1044) scale(4.28)">
    <path d="M0 -100 100 0 0 100 -100 0Z" fill="${red}" stroke="${ink}" stroke-width="5.26"/>
    ${emblem(kind)}
  </g>${tag(left,25,"start")}${tag(right,1475,"end")}</svg>`;
}

// Pick the largest cell size that fits every person or piece of equipment.
// Keep the last row centered even when sections have different strengths.
function arrayOfSymbols(list,x,y,w,h,people) {
  if (!list.length) return "";
  const ratio=people ? 0.54 : Math.max(...list.map(id=>dims[id][0]/dims[id][1]))*1.07;
  let height=0, cols=1;
  for (let c=1;c<=list.length;c++) {
    const scale=Math.min(w/c/ratio,h/Math.ceil(list.length/c),people?126:235);
    if (scale>height) {height=scale; cols=c;}
  }
  const top=y+(h-height*Math.ceil(list.length/cols))/2;
  return list.map((id,i)=>{
    const row=Math.floor(i/cols), count=Math.min(cols,list.length-row*cols);
    const sw=height*ratio;
    const sx=x+w/2+(i%cols-count/2)*sw;
    return art(id,sx+sw*.04,top+(row+.04)*height,sw*.92,height*.92,people?'data-man="1"':"");
  }).join("");
}

function groupPanel(group,kind,w,h) {
  const name=group.name;
  const lead=/headquarters|staff/i.test(name);
  const branch=lead?"hq":/transport|wagon|trains/i.test(name)?"transport":
    /mortar/i.test(name)?"mortar":/telephone|radio|signal/i.test(name)?"signals":
    /antitank/i.test(name)?"at":/gun section|howitzer/i.test(name)?"arty":kind;
  const grade=/platoon( \d)?$/i.test(name)?"platoon":/section( \d)?$/i.test(name)?"section":
    /squad( \d)?$/i.test(name)?"squad":"";
  const body=[marker(branch,73,74,41,"","",grade),
    label(name,142,88,fit(name,43,w-174),"#fff","start"),rule(32,130,w-64)];
  const kit=Object.entries(group.kit).flatMap(([id,n])=>uniform(n,({bike:"cycle",atRifle:"at-rifle"})[id]||id));
  const people=uniform(group.men||0,group.examples?"rifle":"crew");
  if (group.examples) for(let i=0;i<people.length;i+=10) people[i]="leader";
  if (people.length) people[0]=lead?"officer":"leader";
  if (name==="Bandmaster") people[0]="officer";
  const space=h-164;
  const share=people.length ? (kit.length ? Math.max(.28,Math.min(.68,Math.sqrt(people.length)/(Math.sqrt(people.length)+Math.sqrt(kit.length*3)))) : 1) : 0;
  body.push(arrayOfSymbols(people,32,142,w-64,space*share,true));
  body.push(arrayOfSymbols(kit,32,142+space*share,w-64,space*(1-share),false));
  return `<g><title>${name}</title>${body.join("")}</g>`;
}
function panels(key,kind) {
  const {groups}=models[key];
  const rows=groups.length<=2 ? groups.length : Math.ceil(groups.length/2);
  const h=1220/rows;
  return seq(rows,row=>{
    const start=rows===groups.length ? row : row*2;
    const count=rows===groups.length ? 1 : Math.min(2,groups.length-start);
    const w=1460/count;
    return g(20,254+row*h,
      (row?rule(5,0,1450):"")+(count===2?line(`M730 12v${h-24}`,2.5,"#b9bdc1"):"")+
      seq(count,col=>g(col*w,0,groupPanel(groups[start+col],kind,w,h))));
  });
}

function diagram({title,parent,no,ref,kind,key,grade}) {
  const reduced=key==="infE", early=key==="inf40";
  const body=models[key].draw ? models[key].draw(no,{marker,men,art,g,rule,line,team,seq,uniform}) :
    key==="inf"||key==="inf42"||reduced||early ?
    line("M750 268V1477M26 870H1474",2.5,"#b9bdc1")+
    g(20,254,headquarters(no,reduced,early))+g(770,254,platoon(1,no,reduced,early))+
    g(20,876,platoon(2,no,reduced,early))+g(770,876,platoon(3,no,reduced||key==="inf42",early)) : panels(key,kind);
  return `<svg xmlns="http://www.w3.org/2000/svg" class="plate" viewBox="0 0 1500 1500" font-family="Arial, sans-serif" role="img">
    <title>${title} · ${parent} · ${current.title}</title>
    <desc>${models[key].note}</desc>
    ${background}${flags(false)}
    ${label(current.title,197,76,fit(current.title,34,412),"#fff","start")}
    ${label(title,195,139,fit(title,43,392),"#fff","start")}
    ${label(parent,197,189,fit(parent,27,no==="HQ"?352:390),"#111","start")}
    ${marker(kind,750,145,86,no,ref,grade)}
    ${rule(24,249,1452)}${body}</svg>`;
}
window.DE41Art = {icon,diagram,definitions:`<svg id="symbols" width="0" height="0" aria-hidden="true" style="position:absolute"><defs>${defs.join("")}</defs></svg>`};
})();
