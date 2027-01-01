"use strict";
(()=>{
  const index=window.FormationIndex;
  if(!index)return;
  const {esc}=index;
  const blue="#30388c",sky="#89d9f3";
  const line=(d,w=4)=>`<path d="${d}" fill="none" stroke="black" stroke-width="${w}"/>`;
  const text=(s,x,y,size,color="white",anchor="middle")=>`<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="700" fill="${color}">${esc(s)}</text>`;
  const disk=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}"/>`;
  const series=(n,spacing,draw)=>Array.from({length:n},(_,i)=>draw(75+(i-(n-1)/2)*spacing)).join("");
  const echelon={
    squad:disk(75,-14,7),section:series(2,17,x=>disk(x,-14,7)),platoon:series(3,17,x=>disk(x,-14,7)),
    co:line("M75 -33V-5",6),bn:series(2,14,x=>line(`M${x} -33V-5`,6)),
    reg:series(3,14,x=>line(`M${x} -33V-5`,6)),
    ...Object.fromEntries(["brigade","division","corps","army"].map((level,i)=>[level,
      series(i+1,31,x=>line(`M${x-13} -32l26 26m0 -26-26 26`,5))]))
  };
  const dot=disk(75,50,15);
  const cross=line("M0 0 150 100M0 100 150 0");
  const anchor=line("M75 28V81M54 35H96M33 57Q75 105 117 57M31 73V55H49M119 73V55H101",6)+
    `<circle cx="75" cy="20" r="8" fill="none" stroke="black" stroke-width="5"/>`;
  const branch={
    inf:cross,guards:cross,campaign:cross,cav:line("M0 100 150 0"),
    art:dot,heavy:dot+line("M38 85H112",6),mountain:dot+line("M6 96 40 60 74 96"),
    horseArt:dot+line("M0 100 150 0"),pioneer:line("M26 74V29H124V74M75 29V74",7),
    train:line("M0 50H150",6),medical:line("M0 50H150M75 0V100",8),
    signal:line("M0 50 63 27 47 73 150 46",6),air:line("M12 99Q75 -61 138 99",6),
    mg:line("M75 89V14M49 41 75 14 101 41M44 62H106",6),
    navy:anchor,hq:line("M0 27H150",5),command:line("M0 27H150",5)
  };
  branch.support=branch.signal;
  branch.armor='<rect x="19" y="20" width="112" height="60" rx="30" fill="none" stroke="black" stroke-width="6"/>';
  branch.recon=branch.cav;
  branch.motor=cross+line("M15 115H135",6);
  branch.airborne=cross+line("M25 44Q75 -22 125 44M25 44 75 79 125 44",4);
  branch.mixed=cross;
  branch.at=line("M5 94 75 12 145 94",6);
  branch.area=branch.army=branch.station=branch.hq;
  branch.navalStation=branch.navy;
  branch.light=branch.tankette=branch.armor;
  branch.truck=branch.train;
  branch.gun=branch.art;
  if(index.postwar||index.serviceProfiles){
    branch.mech=cross+branch.armor;
    branch.mcv=branch.armor+series(4,28,x=>disk(x,90,7));
    branch.aa=branch.air;
    branch.air=line("M14 23 136 77M14 77 136 23M75 18V82",7)+disk(75,50,10);
    branch.airforce=line("M8 65 75 38 142 65M75 38V19",7);
    branch.navalAir=branch.airforce;
    branch.space='<ellipse cx="75" cy="50" rx="60" ry="20" transform="rotate(-29 75 50)" fill="none" stroke="black" stroke-width="5"/>'+dot;
    branch.mortar=branch.mg+line("M52 88H98",7);
    branch.amphibious=cross+line("M12 78q16 -12 32 0t32 0t32 0t32 0",5);
    branch.joint=branch.command;
    branch.mission=branch.hq+disk(75,63,13);
    branch.civil=line("M30 40H120M30 60H120",6);
  }
  function mini(kind,level,left,right,x,y,width,frame){
    const label=(value,at,align)=>value?text(value,at,99,Math.min(43,48/String(value).length*1.4),"white",align):"";
    return `<g transform="translate(${x} ${y}) scale(${width/150})">`+
      (frame??(`<rect width="150" height="100" fill="${sky}" stroke="black" stroke-width="5"/>`+branch[kind]))+
      (echelon[level]||"")+label(left,-7,"end")+label(right,157,"start")+"</g>";
  }
  const badges=(naval=false)=>`<image href="../flags/japan-chrysanthemum.svg" x="38" y="33" width="270" height="270"/>`+
    `<image href="../flags/japan-${naval?"ensign":"army"}.svg" x="591" y="45" width="372" height="248"/>`;
  function defenseBadges(kind,naval){
    const y=index.year,air=["airforce","space"].includes(kind);
    const national=y<1999?"imperial":"modern";
    const flag=(name,x)=>`<image href="../flags/japan-${name}.svg" x="${x}" y="45" width="372" height="248"/>`;
    const left=y<1954||kind==="mission"||kind==="joint"?
      text(kind==="civil"?"DEM":kind==="joint"?(y>=2025?"JJOC":"JTF"):kind==="mission"?"JSDF":naval?y<1952?"MS":"GUARD":y<1952?"NPR":"NSF",218,224,naval?104:119):
      air?'<circle cx="224" cy="168" r="123" fill="white"/><circle cx="224" cy="168" r="105" fill="#bd0029"/>':
      flag(naval?"ensign":"gsdf",37);
    return left+flag(national,591);
  }
  function marker(kind,level,left,right,naval=false,big=false){
    return `<svg class="unit-mark${big?" division-mark":""}" aria-hidden="true" viewBox="0 0 1000 1000"><rect width="1000" height="1000" fill="${blue}"/>`+
      (index.postwar?defenseBadges(kind,naval||kind==="navy"):badges(naval))+mini(kind,level,left,right,222,520,556)+"</svg>";
  }
  function symbol(d,big=false){
    const reinforced=d.id==="qingdao"&&d.year===1914;
    return marker(d.kind,d.level||"division",d.number,reinforced?"+":d.kind==="navalStation"||d.kind==="station"?"R":"",d.kind==="navy"||d.kind==="navalStation",big);
  }
  if(index.postwar&&index.current){
    index.companyBadges=defenseBadges(index.current.kind,false).replace('x="591"','x="1091"');
  }
  Object.assign(index,{symbol,marker,mini,blue,branch});
})();
