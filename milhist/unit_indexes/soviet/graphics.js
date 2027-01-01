"use strict";
// Hostile unit diamonds and black equipment PNGs come from Unit Markers.
// The East German directory shares this renderer and supplies its own colors, flag and equipment.
(function (SU) {
const esc=s=>String(s ?? "").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
const sequence=n=>Array.from({length:n},(_,i)=>i);
const theme=SU.theme||{};
const roles=new Set("armor mech hq arty missile rocket at ad air engineer signals maint supply med chem transport blank rifle airborne".split(" "));
const img=(key,x,y,w,h)=>`<image href="${key==="flag"?(theme.flag||"flags/soviet-union.png"):(theme.art||"soviet/art/")+key+".png"}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid meet"/>`;
const rank={squadron:1,battery:1,section:2,platoon:3,company:1,battalion:2,regiment:3,brigade:1,division:2,corps:3,army:4,group:5};
function icon(role,level,unit,parent="",field=false){
 const xs=["brigade","division","corps","army","group"].includes(level),dots=["platoon","section","squad"].includes(level);
 const n=level==="area"?0:rank[level]||1;
 const bars=sequence(n).map(i=>{
   const x=750+(i-(n-1)/2)*(xs?218:dots?123:77);
   if(xs)return `<path d="M${x-83} 382l166 166m0-166-166 166" stroke="#231f20" stroke-width="47"/>`;
   if(dots)return `<circle cx="${x}" cy="512" r="52"/>`;
   return `<rect x="${x-19}" y="375" width="38" height="222"/>`;
 }).join("");
 const text=(s,x)=>`<text x="${x}" y="1461" text-anchor="middle" font-family="Arial,sans-serif" font-size="${Math.min(343,(/[a-z]/i.test(s)?442:584)/Math.max(1,String(s).length))}" font-weight="bold">${esc(s)}</text>`;
 const shape=role==="sf"?img("blank",300,594,900,900)+'<text x="750" y="1124" font-size="226" text-anchor="middle" font-family="Arial" font-weight="bold">SF</text>':role==="rec"?'<path d="M750 603 1192 1045 750 1487 308 1045Z" fill="#ff8080" stroke="#231f20" stroke-width="22"/><path d="M534 1260 966 828" stroke="#231f20" stroke-width="34"/>':img(roles.has(role)?role:role==="mortar"?"arty":"blank",300,594,900,900);
 return `<g fill="#231f20">${field?"":'<rect width="1500" height="1500" fill="'+(theme.marker||"#be1e2d")+'"/><rect x="785" y="4" width="713" height="367"/>'+img("flag",794,12,695,350)}${bars}${shape}${text(unit,213)}${text(parent,1287)}</g>`;
}
SU.mark=function(role,level,unit,parent=""){
 return `<svg aria-hidden="true" viewBox="0 0 1500 1500" class="mark">${icon(role,level,unit,parent)}</svg>`;
};
const mini=(role,level,no,parent,x,y,w)=>`<svg x="${x}" y="${y}" width="${w}" height="${w*.79}" viewBox="0 320 1500 1180">${icon(role,level,no,parent,true)}</svg>`;
const label=(s,x,y,size=32,fill="white",anchor="start")=>`<text x="${x}" y="${y}" font-size="${size}" font-weight="700" fill="${fill}" text-anchor="${anchor}">${esc(s)}</text>`;
// Original black crew and cargo-truck profiles for the unit diagrams.
const figure=`<path fill="#000" fill-rule="evenodd" d="M14 4q1-3 5-3l1-1 3 1 3-1 3 2q5 1 6 7v5l-2 1-1 5-3 3 1 3 8 3 4 5 2 13 3 13-1 6-4 1-1 6-4 1-1-7 1-3-3-10-1 9 2 7-1 12-2 10 1 13-1 6 1 10 6 5-1 3H26l-2-4 1-5-2-11 1-8-2-14-2 13 1 10-3 10 1 6-2 3H4l-1-3 7-5 1-8-2-6 1-13-1-8 1-15-2-4 2-9-3 8 1 6-4 2-2-7-2-2 1-8 3-9 2-13 2-5 10-5 1-3-4-3-2-4-1-7Zm-2 39-3 11-1 6 3-5zm22 0 2 10 3 6-2-10Z"/>`;
const truck=`<g fill="black"><path d="M8 86 14 82 18 61 53 57 60 32 70 28h38l4 12v41h6V20l7-6h163v69h-9v10h-12a26 26 0 0 0-48 1h-1a26 26 0 0 0-49 0h-16v7h-35v-5H76a26 26 0 0 0-50-2H7v-6Zm59-51-5 22h18V35Zm18 0v22h17V35Z" fill-rule="evenodd"/><path d="M13 76h271v9H13zM128 92h140v7H128zM113 36h5v51h-5zM27 68H4v-2h23"/><circle cx="51" cy="102" r="23"/><circle cx="193" cy="102" r="23"/><circle cx="243" cy="102" r="23"/><path d="M71 30h32v-4H71zM12 83h-8v9h8z"/></g>`;
// Schematic vehicle symbols for items absent from the profile library.
const tracks=`<path d="M18 85h259l7 6-2 8-23 18-16 5H59l-15-4L18 99l-3-7Z"/><path d="M20 90h260l-18 15H37Z"/>
 ${sequence(6).map(i=>`<circle cx="${54+38*i}" cy="106" r="17"/>`).join("")}`;
const chassis=`${tracks}<path d="M13 85 9 74 39 66 85 52 276 53 283 82 281 92 20 93ZM27 69l-4-10h11l1 7M91 53v-5h14v5M267 55V41h4v14M260 53V21h2v32"/><rect x="266" y="64" width="17" height="17"/>`;
const profiles={
 zil:truck,
 ksh:`${chassis}<path d="m86 52 12-10h74l12 11 2 6H79Zm19-10v-6h42v8h-42Zm10 0V25h9v18Zm52 7V26h6v23M71 59 68 6h2l3 53M204 57l7-52h2l-6 52M250 54l-4-40h2l4 40Z"/><rect x="106" y="23" width="162" height="7"/><rect x="202" y="19" width="61" height="4"/><rect x="201" y="40" width="45" height="14"/>`,
 brem:`${chassis}<path d="M12 79 1 72l6 28-6 15h21l3-9L14 96l3-16M84 54l5-14 14-2V26h25l7 14-2 16M140 50l10-8 78 1v10M230 53v-8h19v8"/><path d="m102 28 31-8 122 5 6 5-127 2-25 6Z"/><path d="M250 24v18h4V24M123 29l8-10 7 1 1 9M109 27l-3-8H92v-6h14v-3h6v9l6 8M65 54l-1-26h2l3 25Z"/><path d="M90 14h-23v2h23"/>`,
 mt55:`<path d="M4 11h29l31 7h54l39 3 69-2 69-9v7l-32 12-48 6H142l-42-3-40-2-42-8Z"/><path d="M4 54 15 43l50-5 35-3h45l63 3 55 5 31 10v4l-98-4-46-2-74 3Z"/><circle cx="148" cy="34" r="7"/><path d="m140 21 2-8h18l5 9M137 42l-13 14h9l8-11 15 1 13 13h8l-15-16M61 56l1-9h43v12M221 51h13v16h-9ZM49 53l25 26h-9L40 53ZM58 49l32 30h9L68 49Z"/><g transform="translate(36 18) scale(.76 .86)">${tracks}<path d="m12 91 4-17 24-7 10-10 27-2 3-6h49l7 9h107l15 4v7h27v19H7Z"/><path d="M5 70h11v38H3v-9l5-6Z"/></g>`,
 van:`<path fill-rule="evenodd" d="M12 101v-26l11-41Q26 21 41 20h144q11 2 11 12l1 64 5 1v8h-19a23 23 0 0 0-46-1H83a23 23 0 0 0-46 0H9v-5ZM29 32l-7 28h13l9-28Zm20 0-9 28h25v-28Zm44 0v21h27V32Zm46 0v21h29V32Z"/><circle cx="60" cy="105" r="19"/><circle cx="160" cy="105" r="19"/><rect x="101" y="14" width="14" height="7"/><rect x="11" y="55" width="8" height="10"/>`
};
// Where the collection has no exact side view, use drawn profiles. The
// caption distinguishes a supplied equipment name from an illustrative one.
const names={
  tank:"Tank",t34:"T-34",t55:"T-55",t62:"T-62",t64:"T-64",t72:"T-72",t80:"T-80",
  apc:"Armored carrier",bmp1:"BMP-1",bmp2:"BMP-2",btr:"BTR",bmd:"BMD",brdm:"BRDM-2",brm:"BRM",
  ksh:"BMP-1KSh",mtlb:"MT-LB",brem:"BREM-2",mt55:"MT-55A",zil:"Cargo truck",truck:"Truck",
  van:"Ambulance",jeep:"Utility vehicle",radio:"Radio truck",dozer:"Bulldozer",mi8:"Mi-8",mi24:"Mi-24",mi2:"Mi-2",
  gun:"Field gun",mortar:"Mortar",mt12:"MT-12",m46:"M-46",m30:"M-30",d20:"D-20",d30:"D-30",
  "2s1":"2S1","2s3":"2S3","2s4":"2S4","2s5":"2S5","2s7":"2S7","2s12":"2S12",
  bm21:"BM-21",bm27:"BM-27",sa4:"SA-4",sa6:"SA-6",sa8:"SA-8",sa11:"SA-11",
  sa13:"SA-13",s60:"S-60",zsu:"ZSU-23-4",scud:"Scud",frog:"FROG",ss21:"SS-21"
};
function tankProfile(wheels,gun,early=false) {
  const turret=early ? "M141 63l-3-22 7-9h15v-6h18v6h30l12 9-8 19Z" :
    "M126 65Q107 43 160 32l3-6h16v5h15v-3h16v6q25 9 14 29Z";
  return `<path d="M67 84l20-16 28-6V57h133v6h30l13 9v13h-8l2 10-16 17H101L71 97Zm2 1h216v7H69Z"/>
    <path d="${turret}M126 57l-10-2-8-4v-8l14-2 22 4Zm-15-8H${gun}v-5h111ZM188 37V6h2v37Z"/>
    ${sequence(wheels).map(i=>`<circle cx="${105+i*156/(wheels-1)}" cy="105" r="${wheels===5?19:16}"/>`).join("")}
    <path d="M73 93v7l29 24h161l22-22v-6l-24 24H103Z"/>`;
}
function fieldGun(x,angle) {
  return `<g transform="rotate(${angle} 136 70)">
    <path d="M${x} 63h138v8H${x}zM${x} 61h13v12H${x}ZM76 71h73v7H76ZM107 56h55v20h-55Z"/>
    </g><path d="M107 58h6l11 17 34-4 39 15 75 22h25v15h-8v-5l-40-5-105-24h-30Z"/>
    <circle cx="132" cy="98" r="26"/>`;
}
const wheels=(xs,r=18)=>xs.map(x=>`<circle cx="${x}" cy="${125-r}" r="${r}"/>`).join("");
const missileBody='<path d="M10 77 24 43h61l10 13h180l16 20v22H4V84Zm12-4h29V53H32Zm35 0h18V53H57Z" fill-rule="evenodd"/>';
const missileRail='<path d="M7 36 54 26h183l38-16h11l-5 16h15v21h-15l5 15h-11l-38-16H54Z"/>';
Object.assign(profiles,{
  tank:tankProfile(5,23),t34:tankProfile(5,35,true),t55:tankProfile(5,12),
  t62:tankProfile(5,3),t64:tankProfile(6,3),truck,
  radio:`<g transform="translate(0 35) scale(1 .72)">${truck}</g><path d="M138 47V4h3v43M241 48V11h3v37M164 44v-6h44v8Z"/>`,
  dozer:`<g transform="translate(69 0) scale(.76 1)">${tracks}</g><path fill-rule="evenodd" d="M82 86V52l88-3 14-38h67v77Zm107-67-10 30h26V19Zm23 0v30h30V19ZM14 53h14l16 55h26v16H22l-5-4 7-13Zm8 27h76v16H28ZM38 64h52v6H39ZM111 27h6v27h-6Z"/>`,
  jeep:`<path fill-rule="evenodd" d="M30 96V66l66-9 16-37h146l9 12v52h11v17H21v-6Zm74-37h43V28h-32Zm52 0h35V28h-35Zm43 0h44V28h-44Z"/>${wheels([71,223],24)}`,
  apc:`<path d="M9 68h49l19-31h175l38 40v23H13L3 91ZM66 46V30h4v24Z"/>${wheels([50,193,243],23)}`,
  bmd:`<g transform="translate(10) scale(.96 1)">${tracks}</g><path d="M13 66l43-10 53-4 12-19h42l20 18 72 2 24 12v27H30ZM32 34h105v6H32ZM115 27h48v5h-48ZM172 16h2v31h-2Z"/>`,
  brm:`${chassis}<path d="M32 34h107l10-8h36l22 25-79 6-5-17H32ZM170 8h29v17h-29Z"/>`,
  gun:fieldGun(17,14),m30:fieldGun(56,16),m46:fieldGun(2,13),
  mortar:'<path d="M87 12l10-6 79 106h26v9h-57l14-10-44-57-20 67h-9l25-75Zm24 45 29 62h6l-27-66Z"/>',
  s60:`<path d="M8 5l138 60h24v9h-42L6 10ZM80 77h141v22H80ZM90 61l26-14 4 33H97ZM174 63h14v24h-14Z"/>${wheels([91,204],22)}`,
  "2s7":`<g transform="translate(68 8) scale(.79 .93)">${tracks}</g><path d="M66 90 79 61h39l14 13h68l36-19 14 7v30H65ZM9 17l214 44 7-10L12 9ZM252 72l42 46-3 5-47-38Z"/>`,
  bm27:`${missileBody}${wheels([36,116,177,258],19)}<path d="M96 19h193v35H96ZM142 53h104v16H142Z"/>`,
  frog:`${missileBody}${wheels([36,116,177,258],19)}${missileRail}`,
  scud:`${missileBody}${wheels([40,88,205,253],21)}${missileRail}`,
  ss21:`${wheels([58,143,248],19)}<path d="M7 76l29-34 28-2 11-11h215v56l-19 15H38L5 87Z"/>`,
  sa4:`${tracks}<path d="M20 67h238l15 26H13ZM115 26l-27 44h132l-39-35Z"/>${missileRail}`,
  sa6:`${tracks}<path d="M19 68h238l15 24H11ZM119 42l-32 38h132l-26-32Z"/><g transform="rotate(8 150 38)">${missileRail}</g>`,
  zsu:`${tracks}<path d="M14 64h254v27H17Zm66 6V42l24-17h78l32 26v23ZM86 50 7 14l2-5 79 34ZM86 57 4 23l2-4 85 33ZM187 28l32-16q21 3 20 31l-27-17-20 14Z"/>`,
  mi2:`<path d="M16 84Q24 47 51 45h11l6-16h27l12 22 37 5 117-26 13-21h8l-4 34-109 25-41 19-8 11H52ZM90 96l11 21h6L98 95ZM36 90l-4 23 5 1 6-23ZM18 21h185v4H18ZM76 20h5v14h-5Z"/><circle cx="36" cy="116" r="7"/><circle cx="105" cy="116" r="9"/><path d="M250 7l47 38M296 7l-46 39" stroke="#000" stroke-width="4"/>`
});

Object.assign(names,theme.names);
Object.assign(profiles,theme.profiles);
const crew=(n,x,y,h=87,gap=43,rifles=false)=>sequence(n).map(i=>{
  const id=rifles?"rifleman":"tanker";
  return `<use href="#${id}" x="${x+gap*i}" y="${y}" width="${h*(rifles ? .52 : .37)}" height="${h}" data-man="1"/>`;
}).join("");
const line=(x,y,w)=>`<path d="M${x} ${y}h${w}" stroke="#f79591" stroke-width="3"/>`;
const vehicle=(type,x,y,w,h)=>{
  if(!Object.hasOwn(names,type))return "";
  const profile=profiles[type];
  const content=profile?`<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 ${type==="van"?213:300} 128" fill="#000">${profile}</svg>`:img(type,x,y,w,h);
  return `<g data-vehicle="${type}"><title>${names[type]}</title>${content}</g>`;
};
const fitted=(s,size,width)=>{
  const em=Array.from(String(s),c=>/[iljftI .,:]/.test(c) ? .32 : /[mwWM]/.test(c) ? .96 : /[A-Z]/.test(c) ? .78 : .62).reduce((a,b)=>a+b,0);
  return Math.min(size,Math.floor(width/Math.max(1,em)));
};
const id=c=>c.left??c.tag??"";
// All plates on a page share a document, including their SVG fragment IDs.
let plateNumber=0;
const plate=(c,parent,content,height,desc)=>{
  const title=c.name, above=parent.name||"";
  const prefix="crew-"+(++plateNumber)+"-";
  const drawing=content.replaceAll('<use href="#', `<use href="#${prefix}`);
  return `<svg class="plate" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 ${height}" role="img" aria-label="${esc(desc||title)}" font-family="Arial, sans-serif">
    <defs><symbol id="${prefix}tanker" viewBox="0 0 48 130">${figure}</symbol>
      <symbol id="${prefix}rifleman" viewBox="0 0 68 130">
        <path fill-rule="evenodd" d="M14 12Q14 2 25 2t12 10l2 3h-5l-2 8-3 2 1 3 9 3 4 12 4 7-5 10-6 4 1 13-4 17 1 12-2 13 7 7-1 3H26l-3-4 1-7-2-16 1-5-2-12-3 11 1 12-3 10 1 7-2 4H2v-4l6-6 1-13-1-12 2-21 1-10-8-6 1-11 4-14 9-4 1-4-3-4-1-5h-3Zm-1 30-3 9 4 4Zm22 2 1 10 3-5Z"/>
        <path d="M5 71 19 53l4 1 4-7 12-11 4 1 12-14 3-1 6-8 2 2-7 9 2 2-3 1-2-1-9 13 1 4-8 7 5 7-3 4-7-7-12 11-1 5-3-1-6 7Z"/>
      </symbol></defs>
    <rect width="1440" height="${height}" fill="${theme.banner||"#be1e2d"}"/><rect y="237" width="1440" height="${height-237}" fill="${theme.field||"#cf4450"}"/>
    ${label(theme.service||"SOVIET GROUND FORCES",41,67,41)}${label(above,41,123,fitted(above,36,680),"#ffd3c6")}${label(title,41,190,fitted(title,52,680))}
    ${mini(c.role,c.level,id(c),id(parent),735,6,280)}${img("flag",1067,25,330,165)}
    <path d="M36 236H1404" stroke="#ffac9f" stroke-width="3"/>${drawing}</svg>`;
};
const cross='<path d="M720 268V1280M38 775H1402" stroke="#f79591" stroke-width="3"/>';
const is23=ctx=>ctx.special==="23itb";
const kitFor=c=>c.kit||({tank:"tank",bmp:"bmp1",btr:"btr",bmd:"bmd",guns:"gun"}[c.kind]);
function tankCompany(c,parent,context) {
  const n=id(c), type=kitFor(c);
  const independent=is23(context)||c.independent;
  const perTank=c.crew||(["t34","t55","t62"].includes(type)?4:3);
  const size=c.count===13?4:3;
  let body=cross;
  for(const i of sequence(4)){
    const x=i%2?720:0, y=252+Math.floor(i/2)*528;
    body+=mini("armor",i?"platoon":"section",i||"HQ",n,x+245,y,230);
    const rows=i?size:independent?2:1;
    const h=rows===4?72:91;
    for(let j=0;j<rows;j++){
      const top=y+202+j*(rows===4?79:102)+(i?0:independent?30:85);
      const tank=i||!j;
      body+=mini(tank?"armor":"transport","squad",j?j+1:"HQ",i||"HQ",x+45,top+2,h/.79);
      body+=vehicle(tank?type:"zil",x+176,top,300,h);
      body+=crew(tank?perTank:2,x+502,top,h,perTank>=4?43:51);
    }
  }
  return plate(c,parent,body,1320,`${c.name}, ${parent.name}. One command tank${independent?" and a cargo truck":""}, then three platoons of ${size} tanks. ${perTank} crew per tank.`);
}

// The later motor rifle table has a headquarters, a weapons platoon in
// two vehicles and three line platoons. Earlier ten-vehicle tables omit
// the weapons platoon. The airborne squad carries seven soldiers.
function rifleCompany(c,parent) {
  const kind=c.kind, n=id(c), mounted=kind!=="rifle", bmd=kind==="bmd";
  const type=kitFor(c), weapons=mounted && c.count===12;
  const squad=c.squad||(bmd?7:9), hqCount=c.hqCount||6;
  const commandVehicle=mounted&&c.count===13;
  const role=c.role||"rifle";
  const hqRole=mounted?role:"hq";
  let body=cross;
  const squadLine=(x,y,tag,sub,total,weapon=false)=>{
    const sym=weapon?"rifle":role;
    const size=mounted?65:78;
    let row=mini(sym,tag==="HQ"?"section":"squad",tag,sub,x+36,y,110);
    if(mounted)row+=vehicle(type,x+151,y+3,172,76);
    row+=crew(total,x+(mounted?335:192),y+8,size,mounted?38:52,true);
    return row;
  };
  if(weapons){
    body+=mini(hqRole,"section","HQ",n,37,280,155);
    body+=vehicle(type,208,288,185,99)+crew(6,405,296,83,46,true);
    body+=line(38,427,642);
    body+=mini("rifle","platoon",kind==="btr"?"AT":"MG",n,223,443,160)+crew(1,404,466,87,43,true);
    body+=squadLine(0,578,1,kind==="btr"?"AT":"MG",8,true);
    body+=squadLine(0,679,2,kind==="btr"?"AT":"MG",8,true);
  }else{
    body+=mini(hqRole,"section","HQ",n,245,261,230);
    if(mounted)body+=vehicle(type,198,470,324,117);
    body+=hqCount>7?crew(Math.ceil(hqCount/2),175,597,78,74,true)+crew(Math.floor(hqCount/2),175,681,78,74,true):
      crew(hqCount,155,mounted?620:530,108,70,true);
  }
  for(let i=1;i<=3;i++){
    const x=i%2?720:0, y=252+Math.floor(i/2)*528;
    body+=mini(role,"platoon",i,n,x+(commandVehicle?61:188),y+8,209);
    if(commandVehicle)body+=vehicle(type,x+284,y+52,185,88);
    body+=crew(2,x+(commandVehicle?499:420),y+52,103,69,true);
    for(let j=0;j<3;j++)body+=squadLine(x,y+197+105*j,j+1,i,squad);
  }
  const desc=`${c.name}. Headquarters${weapons?" and a weapons platoon":""}, three platoons with two leaders and three squads of ${squad} soldiers each.`;
  return plate(c,parent,body,1320,desc);
}

// Two columns preserve the section and platoon relationships even when the
// organization changes from three guns per firing platoon to four.
const mixedAirDefense=c=>c.role==="ad" && c.vehicles?.length===2 && c.vehicles[0][0]==="zsu" && c.vehicles[1][0]==="sa13";
function battery(c,parent) {
  const mixed=mixedAirDefense(c), kit=kitFor(c), total=mixed?8:c.count;
  const crewSize=c.crew||(c.role==="mortar"?6:4), n=id(c);
  const extra=Math.max(0,(c.personnel||0)-crewSize*total);
  const rows=total/2, bottom=495+rows*189, height=bottom+(extra?220:0);
  let body=`<path d="M720 270V${bottom-40}" stroke="#f79591" stroke-width="3"/>`;
  for(let i=0;i<2;i++){
    const x=i*720, platform=mixed?c.vehicles[1-i][0]:kit;
    body+=mini(c.role,"platoon",i+1,n,x+239,255,242)+line(x+44,473,632);
    for(let j=0;j<rows;j++){
      const top=507+189*j;
      body+=mini(c.role,"section",j+1,i+1,x+41,top+9,135);
      body+=vehicle(platform,x+186,top,258,130);
      const gap=Math.min(56,239/crewSize), h=Math.min(108,gap*2.23);
      body+=crew(crewSize,x+461,top+(130-h)/2,h,gap);
    }
  }
  if(extra){
    const half=Math.ceil(extra/2), gap=Math.min(65,990/half);
    body+=line(46,bottom-20,1348)+mini("hq","section","HQ",n,65,bottom,191);
    body+=crew(half,325,bottom,80,gap)+crew(extra-half,325,bottom+96,80,gap);
  }
  const description=mixed?"Four missile launchers and four self-propelled guns.":`Two firing platoons of ${rows} sections with ${names[kit]} equipment.`;
  return plate(c,parent,body,height,`${c.name}. ${description}`);
}

// Single profiles on undated equipment lines represent a function. Never
// add a profile to a unit whose inventory is already supplied by the model.
function representative(c,context) {
  if(/pack animal/i.test(c.name))return [];
  const late=+context.year>=1970;
  const common={
    hq:["jeep","Command vehicle"], signals:["radio","Radio truck"],
    med:[late?"van":"truck","Medical transport"], maint:["truck","Mobile workshop"],
    rec:late?["brdm","Reconnaissance vehicle"]:["jeep","Scout vehicle"],
    supply:["truck","Supply transport"],transport:["truck","Cargo truck"],
    chem:["truck","Chemical protection equipment"],air:["truck","Ground services"],
    engineer:["dozer","Engineer equipment"]
  };
  if(/radar|early warning|sound ranging/i.test(c.name))return [["radio","Communications vehicle"]];
  if(c.role==="engineer" && /bridge|ferry|crossing|amphibian/i.test(c.name))
    return [late && /bridge/i.test(c.name) && !/pontoon/i.test(c.name)?["mt55","Bridge layer"]:["truck","Engineer transport"]];
  if(c.role==="ad" && !late && +context.year>=1952)return [["s60","Antiaircraft gun"]];
  if(c.role==="ad" && late && c.level==="company")return [["zsu","Self-propelled antiaircraft gun"]];
  return common[c.role]?[common[c.role]]:[];
}

// Keep the 23rd Battalion's headquarters and supporting elements at the
// proportions of the original plate. Larger companies wrap on more lines.
function detachment(c,parent,context) {
  const total=c.personnel||c.crew||5;
  const vehicles=c.vehicles || (c.kit?[[c.kit,names[c.kit]]]:representative(c,context));
  const ranks=total===1?1:total<=16?2:Math.ceil(total/12);
  const across=Math.ceil(total/ranks);
  const gap=Math.min(108,928/across), h=Math.min(148,1.45*gap,588/ranks);
  const pitch=h+Math.min(26,h/6);
  const base=total<=16?675:354+pitch*ranks;
  let body=mini(c.role,c.level,id(c),id(parent),62,338,261);
  for(let i=0;i<ranks;i++){
    const men=Math.floor(total/ranks)+Number(i<total%ranks);
    const top=total===1?371:total<=16?297+174*i:290+pitch*i;
    body+=crew(men,856-(men-1)*gap/2,top,h,gap,["sf","rifle","airborne"].includes(c.role));
  }
  if(vehicles.length){
    body+=line(46,base,1348);
    const cell=1440/vehicles.length;
    vehicles.forEach(([type,caption],i)=>{
      const mid=(i+.5)*cell, width=Math.min(442,cell-24);
      body+=vehicle(type,mid-width/2,base+85,width,144);
      body+=label(caption||names[type]||"",mid,base+295,fitted(caption||names[type],38,width),"white","middle");
    });
  }
  return plate(c,parent,body,base+(vehicles.length?365:20),`${c.name}. Representative detachment of ${total}.`);
}

// Numbered platforms in a grid are equipment counts. They do not imply
// another echelon or split a composite unit into invented platoons.
function equipment(c,parent) {
  const type=kitFor(c);
  const count=c.count||1, cols=count===1?1:count>=16?4:count>8?3:2;
  const rows=Math.ceil(count/cols), w=1440/cols, pitch=cols===1?544:cols===2?274:247;
  const height=312+pitch*rows;
  let body="";
  const people=c.personnel;
  for(let i=0;i<count;i++){
    const j=i%cols,row=Math.floor(i/cols);
    const mid=(j+.5)*w, top=280+row*pitch;
    if(row && !j)body+=line(48,top-14,1344);
    const men=people?Math.floor(people/count)+Number(i<people%count):c.crew||3;
    const gap=Math.min(cols===1?99:49,(w-80)/Math.max(1,men));
    const h=Math.min(cols===1?186:91,1.9*gap);
    body+=vehicle(type,mid-w*.41,top,w*.82,pitch*.54);
    body+=crew(men,mid-((men-1)*gap+h*.37)/2,top+pitch*.575,h,gap);
  }
  return plate(c,parent,body,height,`${c.name}. ${count} × ${names[type]}.`);
}
function layout(c) {
  if(mixedAirDefense(c))return battery;
  if(c.vehicles?.length)return detachment;
  if(c.kind==="tank" && [10,13].includes(c.count))return tankCompany;
  if(["rifle","bmp","btr","bmd"].includes(c.kind) && c.level==="company")return rifleCompany;
  if(c.kind==="guns" && ([6,8].includes(c.count)||c.paired))return battery;
  if(kitFor(c) && (c.count>1||(!c.personnel&&!c.vehicles)))return equipment;
  return detachment;
}
SU.diagram=function(c,parent={},context={}) {
  if(c.draw)return c.draw(c,parent,{plate,mini,crew,line,vehicle,label});
  return layout(c)(c,parent,context);
};
SU.diagramNote=function(c,parent={},context={}) {
  if(c.note)return c.note;
  const type=kitFor(c);
  const variant=layout(c);
  if(variant===tankCompany){
    if(is23(context))return "Company model from FM 100-2-3, p. 4-106. The headquarters has a command tank, a cargo truck and five men. Each platoon has three tanks with three crewmen apiece.";
    const perTank=c.crew||(["t34","t55","t62"].includes(type)?4:3);
    const command=c.independent?"a command tank and a cargo truck":"one command tank";
    return `The company model shows ${command} at headquarters and three platoons of ${(c.count-1)/3} tanks. Each ${type==="tank"?"tank":names[type]} has ${perTank} crew members. The equipment profile is illustrative.`;
  }
  if(variant===rifleCompany){
    if(c.kind==="rifle")return "The illustration groups three squads in each of three rifle platoons. The figures show an example strength.";
    if(c.kind==="bmd")return "The airborne company model shows one BMD at headquarters and three platoons of three vehicles. Each platoon has two leaders and three seven-man squads.";
    if(c.count===12){
      const support=c.kind==="btr"?"machine gun and antitank":"machine gun";
      const page=c.kind==="btr"?"4-4":"4-27";
      return `FM 100-2-3, p. ${page}. The company has six personnel at headquarters, 17 in the ${support} platoon and 29 in each of three rifle platoons. The 110 figures include the vehicle crews.`;
    }
    return "The ten-vehicle model places one carrier at headquarters and three in each of three rifle platoons. Personnel numbers and vehicle profiles are illustrative.";
  }
  if(variant===battery){
    if(mixedAirDefense(c))return "FM 100-2-3, p. 4-18. This 60-person battery has four missile launchers and four self-propelled guns. The SA-13 and ZSU-23-4 are examples. The lower group represents headquarters, maintenance and transport.";
    const staff=c.personnel?`The ${c.personnel} figures include headquarters and support personnel. Their grouping is illustrative.`:"Crew figures are illustrative. Headquarters and support personnel are omitted.";
    return `The model groups ${c.count} × ${names[type]} in two firing platoons. ${staff}`;
  }
  if(variant===equipment)return `The diagram shows ${c.count||1} × ${names[type]}. The profiles and crew figures illustrate the unit’s role. Equipment and personnel could vary by date and assignment.`;
  if(!c.personnel)return "The figures show a sample team. They illustrate the unit’s role without assigning a full personnel strength or equipment inventory.";
  return `This model shows ${c.personnel} personnel. Equipment profiles illustrate the unit’s role. Actual staffing and equipment could vary.`;
};
})(window.SU ||= {});
