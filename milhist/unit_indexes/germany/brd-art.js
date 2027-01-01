"use strict";
(()=>{
  const index=window.BRDIndex;
  if(!index)return;
  const {flag,current,year,roles,levels,get,kinds,esc,nav}=index;
  const badges=window.BRDBadges;
  const used=new Set();
  const seq=(n,make)=>Array.from({length:n},(_,i)=>make(i));
  const text=(value,x,y,size,width,fill="#fff",align="middle")=>{
    const s=String(value??"");
    const em=Array.from(s,c=>/[ilItj .,:]/.test(c)?.32:/[mwMW]/.test(c)?.95:/[A-Z]/.test(c)?.77:.61).reduce((a,b)=>a+b,0);
    return `<text font-family="Arial,sans-serif" font-weight="bold" text-anchor="${align}" x="${x}" y="${y}" font-size="${Math.min(size,Math.floor(width/Math.max(1,em)))}" fill="${fill}">${esc(s)}</text>`;
  };
  const img=(url,x,y,w,h)=>`<image href="${esc(url)}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid meet"/>`;
  const branch={
    hq:'<path d="M0 108H900"/>',rifle:'<path d="M0 0L900 600M0 600 900 0"/>',
    armor:'<rect x="123" y="128" width="654" height="344" rx="172"/>',
    mountain:'<path d="M220 600 450 358 680 600"/>',
    airborne:'<path d="M262 600Q450 332 638 600M450 465V600"/>',
    rec:'<path d="M0 600 900 0"/>',arty:'<circle cx="450" cy="300" r="115" fill="black"/>',
    mortar:'<path d="M450 176V520H301M450 520H599"/><circle cx="450" cy="195" r="85" fill="black"/>',
    rocket:'<path d="M289 513V203L450 47 611 203V513M450 47V533"/><circle cx="450" cy="331" r="87" fill="black"/>',
    missile:'<path d="M450 539V59M270 237 450 59 630 237M316 537 450 410 584 537"/>',
    ad:'<path d="M0 600Q450-310 900 600"/>',at:'<path d="M0 600 450 0 900 600"/>',
    engineer:'<path d="M160 444V147H740V444M450 145V444"/>',
    med:'<path d="M450 0V600M0 300H900"/>',signals:'<path d="M90 426 384 161 500 395 811 137"/>',
    supply:'<path d="M0 516H900M252 515V167H648V515"/>',
    transport:'<path d="M195 139H505V383H195ZM505 203H650L721 286V383H505"/><circle cx="286" cy="425" r="56"/><circle cx="616" cy="425" r="56"/>',
    maint:'<path d="M334 95V242L399 320V525H501V320L566 242V95L506 183H394Z"/>',
    air:'<path d="M116 145 784 455M116 455 784 145"/><circle cx="450" cy="300" r="79" fill="black"/>',
    chem:'<circle cx="450" cy="163" r="131"/><circle cx="317" cy="401" r="131"/><circle cx="583" cy="401" r="131"/>',
    training:text("A",450,450,410,750,"black")
  };
  branch.mech=branch.rifle+branch.armor;
  branch.airborne=branch.rifle+branch.airborne;
  branch.mountain=branch.rifle+branch.mountain;
  const grades={company:1,battalion:2,regiment:3,brigade:1,division:2,corps:3,army:4,area:0,platoon:3,section:2,squad:1};
  function core(role,level,left,right){
    const n=grades[level]??0;
    const xmark=["brigade","division","corps","army"].includes(level),dots=["squad","platoon","section"].includes(level);
    const bars=seq(n,i=>{
      const cx=750+(i-(n-1)/2)*(xmark?195:dots?157:105);
      if(xmark)return `<path d="M${cx-75} 574l150 160m0-160-150 160" stroke="#06080d" stroke-width="47"/>`;
      if(dots)return `<circle cx="${cx}" cy="695" r="61"/>`;
      return `<path d="M${cx} 540V770" stroke="#06080d" stroke-width="49"/>`;
    }).join("");
    return `<g fill="#06080d">${bars}<g transform="translate(300 817)" stroke="#06080d" stroke-width="34" fill="none" stroke-linejoin="round"><rect width="900" height="600" fill="#86d6f4"/>${branch[role]||""}</g>
      ${text(left,140,1415,235,257)}${text(right,1360,1415,235,257)}</g>`;
  }
  const num=s=>String(s||"").match(/\d+[a-z]?$/i)?.[0]||String(s||"").split(" ")[0];
  function crest(d,g){
    if(year<1965)return "";
    const no=Number(num(g?.code||d.number));
    if(g?.level==="bde"&&/Brig/.test(g.code)&&year>=1985&&badges["b"+no])return "b"+no;
    if(badges[d.id])return d.id;
    if(d.kind==="corps"&&/^(I|II|III)$/.test(d.number))return "corps"+d.number.length;
    return "";
  }
  function marker(role,level,no,parent,stamp,big=false,d=current,g){
    const key=crest(d,g);
    if(key)used.add(key);
    return `<svg class="unit-mark${big?" division-mark":""}" aria-hidden="true" viewBox="0 0 1500 1500">
      <rect width="1500" height="1500" fill="#30388c"/>
      ${key?img("brd/"+key+".svg",62,19,490,495):text(stamp||d.service||"Heer",337,327,197,585)}
      ${img(flag(d),731,37,709,426)}${core(role,level,no,parent)}</svg>`;
  }
  function symbol(d,big=false){
    const [,role,level,stamp]=kinds[d.kind];
    return marker(roles[d.branch]||role,levels[d.level]||level,d.number,get(d.parent)?.number,d.service||stamp,big,d);
  }
  const mini=(role,level,no,parent,x,y,w)=>`<svg x="${x}" y="${y}" width="${w}" height="${w*.64}" viewBox="0 514 1500 960">${core(role,level,no,parent)}</svg>`;
  const badgeCredits=()=>used.size?`<details><summary>Formation insignia and sources</summary><div class="formation-grid">${
    [...used].map(key=>`<div class="credit"><img loading="lazy" src="brd/${key}.svg" alt=""><div>${nav("https://commons.wikimedia.org/wiki/File:"+encodeURIComponent(badges[key]),badges[key].replaceAll("_"," ").replace(".svg",""))}<p>Wikimedia Commons · original SVG</p></div></div>`).join("")}</div></details>`:"";
  Object.assign(index,{text,img,core,seq,mini,num,marker,symbol,used});
  Object.defineProperty(index,"credits",{get:badgeCredits});
})();
