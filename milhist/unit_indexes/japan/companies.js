"use strict";
(()=>{
  const index=window.FormationIndex;
  if(!index?.current)return;
  const {esc,art,mini,blue,year}=index;
  const row=(n,draw)=>Array.from({length:n},(_,i)=>draw(i)).join("");
  const group=(x,y,body)=>`<g transform="translate(${x} ${y})">${body}</g>`;
  const rule=d=>`<path d="${d}" fill="none" stroke="#788acf" stroke-width="3"/>`;
  const artillery=k=>["art","horseArt","mountain","heavy"].includes(k);
  function note(kind,guns){
    if(artillery(kind))return `${guns} guns in ${guns/2} pairs. ${kind==="art"?"The field battery changed from six guns to four in 1915.":"The gun teams illustrate a typical battery. Equipment and crew sizes varied by unit."}`;
    return ({
      inf:"Rifle company model with eight at headquarters and three platoons of 72 men. Each row shows twelve soldiers. The grouping illustrates the earlier 224-man wartime establishment.",
      cav:"The squadron diagram places twelve riders at headquarters and 36 in each of three platoons. The distribution of the 120 riders is illustrative.",
      mg:"Six machine guns in three pairs. The crews shown represent the gun teams. The Army began raising permanent machine gun companies in 1917 and introduced them in stages.",
      hq:"Representative command party, messengers, medical personnel and baggage. The staff and support elements varied by echelon.",
      train:"Illustrative horse-drawn supply columns. Each team represents a wagon and its drivers.",
      pioneer:"Three illustrative engineer platoons with personnel, tool carts and horse transport.",
      signal:"Representative telegraph crews with cable reels and horse-drawn transport."
    })[kind];
  }
  function card(kind,left,name,guns){
    if(artillery(kind))guns??=kind==="art"&&year<1915?6:4;
    return {kind,left,name,guns,note:note(kind,guns)};
  }
  // The upper-left panel shows company headquarters.
  function personnel(kind){
    if(kind==="cav")return art("rider-line",40,65,620)+art("rider-line",40,220,620);
    const men=kind==="inf"?"rifle":"crew";
    return row(2,i=>art("officer",248+120*i,27,84))+
      row(6,i=>art(men,83+i*92,230,72));
  }
  function ranks(kind,platoon){
    const mounted=kind==="cav";
    return row(6,i=>mini(kind,"squad",i+1,platoon,82,24+74*i,68)+
      art(mounted?"rider-line":"rifle-line",mounted?225:200,13+i*74,mounted?392:465));
  }
  function weapons(kind){
    const weapon={heavy:"howitzer",mg:"mg"}[kind]||"gun";
    return row(2,i=>group(0,i*217,art(weapon,30,25,275)+art("crew-line",323,51,345)));
  }
  function teams(kind){
    return row(3,i=>group(0,13+146*i,art("horse",40,5,169)+art(kind==="mountain"?"cart":"wagon",203,9,184)+
      row(3,j=>art("crew",418+j*79,2,60))));
  }
  function specialist(kind){
    if(kind==="train")return teams(kind);
    if(kind==="pioneer"||kind==="signal")return row(2,i=>group(0,30+i*205,
      art(kind==="signal"?"wire":"cart",26,8,175)+art("crew-line",232,32,430)));
    return "";
  }
  function panels(c){
    const k=c.kind;
    const specialized=index.panels?.(c);
    if(specialized)return specialized;
    const hq={kind:k,number:"HQ",body:personnel(k)};
    if(k==="hq")return [hq,
      {kind:"signal",number:"",body:art("rider-line",50,48,600)+art("wire",105,222,175)+art("crew-line",300,225,345)},
      {kind:"medical",number:"",body:row(2,i=>group(0,212*i,art("crew",100,12,80)+art("stretcher",184,38,305)+art("crew",489,12,80)))},
      {kind:"train",number:"",body:teams("train")}
    ];
    const result=[hq];
    const platoons=c.guns?c.guns/2:3;
    for(let i=1;i<=platoons;i++){
      const body=k==="inf"||k==="cav"?ranks(k,i):artillery(k)||k==="mg"?weapons(k):specialist(k);
      result.push({kind:k,number:i,body});
    }
    if(platoons===2)result.push({kind:"train",number:"",body:teams(k)});
    return result;
  }
  function diagram(c,parent){
    const label=c.name+" · "+parent.name;
    const body=panels(c).map(({kind,number,body},i)=>group(25+(i%2)*750,i<2?326:920,
      mini(kind,number==="HQ"||!number?"section":"platoon",number,c.left,281,32,138)+
      rule("M35 144H665")+`<g transform="translate(35 144) scale(.9)">${body}</g>`)).join("");
    return `<svg class="plate" role="img" aria-label="${esc(label)}" viewBox="0 0 1500 1500">`+
      `<rect width="1500" height="1500" fill="${blue}"/>`+
      (index.companyBadges||`<image href="../flags/japan-chrysanthemum.svg" x="95" y="45" width="210" height="210"/>`+
      `<image href="../flags/japan-army.svg" x="1145" y="50" width="308" height="205"/>`)+
      mini(c.kind,c.level||"co",c.left,parent.left,617,90,266)+rule("M40 302H1460M750 325V1478M40 899H1460")+body+"</svg>";
  }
  Object.assign(index,{card,artillery,diagram,row,group,personnel,teams,weapons});
})();
