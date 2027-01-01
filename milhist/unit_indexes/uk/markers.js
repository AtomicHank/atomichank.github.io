"use strict";
(()=>{
  const index=window.FormationIndex;
  if(!index)return;
  const {current,mini,blue,esc,year,branch}=index;
  const line=d=>`<path d="${d}" fill="none" stroke="black" stroke-width="6"/>`;
  Object.assign(branch,{
    engineer:branch.pioneer,mechanized:branch.mech,para:branch.airborne,marine:branch.amphibious,
    tank:branch.armor,logistics:branch.train,airlanding:branch.airborne,squadrons:branch.airforce,
    campaign:branch.command+line("M25 79 75 47 125 79"),corps:branch.command,
    commando:branch.inf+line("M75 9V92"),armour:branch.armor,motorized:branch.motor
  });
  // The collection's divisional sign chart is a 4 by 10 sheet.
  const sheets=[
    [1,2,3,4,5,6,8,9,12,13],[15,18,23,36,38,42,43,44,45,46],
    [47,48,"49a","49b",49,50,51,52,53,54],[55,56,59,61,66,70,76,77,78,80]
  ];
  const picture=(file,x,y,width,height)=>`<image href="${file}" x="${x}" y="${y}" width="${width}" height="${height}"/>`;
  const text=code=>`<text x="208" y="213" text-anchor="middle" fill="white" font-size="${code.length>3?97:132}" font-weight="800">${esc(code)}</text>`;
  function emblem(d,kind,naval){
    if(naval||kind==="navy")return picture("white-ensign.svg",30,66,350,175);
    if(["airforce","squadrons"].includes(kind))return year<1914?text("RFC"):picture("roundel.svg",64,32,270,270);
    const sign=({airborne1:"pegasus",airborne6:"pegasus",arm11:"bull","guards-arm":"guards",arm7:year>=1944?"rat":""})[d?.id];
    if(sign&&year<=1945)return picture(sign+".svg",57,24,298,261);
    if(d?.id==="div3"&&year>=1939)return picture("div3.png",53,23,309,263);
    if(d?.id==="div1"&&year>=1994)return picture("div1.png",53,23,309,263);
    if(d?.id==="bde16"&&year>=1999)return picture("air-assault.svg",53,23,309,263);
    if(year>=1939&&year<=1945&&/^div\d+$/.test(d?.id)){
      const n=Number(d.id.slice(3));
      const key=n===49&&year<1943?year<1940?"49a":"49b":n;
      const col=sheets.findIndex(column=>column.includes(key));
      if(col!==-1){
        const r=sheets[col].indexOf(key),x=[68,302,537,772][col]-22,y=Math.round(298+72.5*r)-22;
        return `<svg x="64" y="25" width="274" height="274" viewBox="${x} ${y} 44 44" overflow="hidden">${picture("divisions.png",0,0,960,1019)}</svg>`;
      }
    }
    if(d?.kind==="campaign")return text("UK");
    return text(year<1902?"UK":year>=1946&&year<1994&&(d?.id==="baor"||d?.parent==="baor")?"BAOR":"UK");
  }
  const badges=(d,kind,naval,wide=false)=>emblem(d,kind,naval)+picture("../flags/uk-union.svg",wide?1038:548,51,419,210);
  function marker(kind,level,left,right,naval=false,big=false,d=current){
    const code=branch[kind]?kind:"command";
    return `<svg class="unit-mark${big?" division-mark":""}" aria-hidden="true" viewBox="0 0 1000 1000"><rect width="1000" height="1000" fill="${blue}"/>`+
      badges(d,kind,naval)+mini(code,level,left,right,222,520,556)+"</svg>";
  }
  const symbol=(d,big=false)=>marker(d.kind,d.level||"division",d.number,d.side||"",d.kind==="navy",big,d);
  Object.assign(index,{marker,symbol,companyBadges:current?badges(current,current.kind,false,true):""});
})();
