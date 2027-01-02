"use strict";
(()=>{
  const index=window.FormationIndex;
  if(!index?.current)return;
  const {slug,year,art,esc,mini,blue,companyBadges,diagram}=index;
  const shape=d=>`<path d="${d}"/>`;
  const officer=shape("M22 26L17 21 21 17 36 16 42 21 40 25 47 27 40 29 40 35 37 39 37 43 47 48 51 74 48 89 43 88 44 70 40 58 41 84 40 114 50 120 50 124 33 124 29 89 25 118 29 124 11 124 16 117 17 81 19 60 15 72 15 88 10 89 8 72 13 48 24 42 25 38 22 34Z");
  const guard=shape("M16 21Q16 10 24 8L20 1Q38 1 37 15L43 23 36 24 36 31 32 34V38Q49 38 45 53L51 58 56 56 56 63 49 66 37 59 37 71Q47 78 38 90L41 121 48 126 34 126 27 95 21 121 23 126 9 126 15 116 14 89Q6 78 16 70L16 55 12 62 17 71 12 75 4 64 9 51Q5 39 23 37L22 33 18 29 17 24H9L8 21Z");
  const halberd=guard+shape("M53 129V22L47 17 53 18 55 0 57 17 65 14 64 29 57 25V129Z");
  const cutter=shape("M3 61L89 59 119 48 279 42 253 76 230 84H23L10 77ZM45 59V47H107V37H131V21H177V29H187V38H203V52ZM67 50V20H84V49ZM215 47V36H215L222 31 233 32 237 39V47Z")+
    '<path d="M232 34L262 30M105 45V4M96 7H118M104 10L77 33M104 12L146 29M180 24V8M10 64V34" stroke="black" fill="none" stroke-width="3"/>';
  const trawler=shape("M7 59H190L209 51H277L262 76 230 84H46L15 74ZM48 60V50H84V44H96V28H138V41H150V58ZM71 51L66 17H78L85 51ZM183 61V52H201V60ZM225 55V44L232 40H241L246 45V55Z")+
    '<path d="M24 60V26H43V60M45 39H14M109 29V2M96 10H122M192 61V6M182 14H202M192 12L139 44M192 9L263 53M192 36L242 55M236 42L260 37" fill="none" stroke="black" stroke-width="3"/>';
  const figures={
    officer,guard,halberd,ship:cutter,trawler,chaplain:officer+shape("M19 66H39L48 119H11Z"),
    drummer:guard+shape("M23 55H56V82H23Z")+'<path d="M29 59L50 40M53 57L34 41" stroke="black" stroke-width="4"/>',
    marker:shape("M33 30C6 30 4 56 11 69L33 103 55 69C62 56 60 30 33 30Z")+'<circle cx="33" cy="55" r="11" fill="#89d9f3"/>'
  };
  const text=(s,x,y,size,fill="white",anchor="start")=>`<text font-size="${size}" font-weight="700" text-anchor="${anchor}" x="${x}" y="${y}" fill="${fill}">${esc(s)}</text>`;
  // One figure per person or vessel unless the caption gives a scale.
  function strip([label,count,role="officer",scale=1],y,h){
    const vessel=role==="ship"||role==="trawler";
    const n=count/scale,ratio=vessel?3.2:role==="helicopter"?2.5:role==="rider"?155/167:
      ["longtom","how203"].includes(role)?2.8:role==="m41"?2.5:
      ["stuart","how240"].includes(role)?2:.52;
    const targetRows=Math.max(1,Math.round(Math.sqrt(n*(h-100)*ratio/1340)));
    const cols=Math.ceil(n/targetRows),rows=Math.ceil(n/cols);
    const height=Math.min(315,(h-100)/rows,1340/(cols*ratio));
    const width=height*ratio;
    const caption=scale>1?`${count.toLocaleString("en")} · 1 figure = ${scale}`:count;
    let body=`<path d="M50 ${y}H1450" stroke="#7387cc" stroke-width="3"/>`+
      text(label,65,y+62,Math.min(48,1560/label.length),"#89d9f3")+text(caption,1430,y+62,46,"white","end");
    for(let i=0;i<n;i++){
      const r=Math.floor(i/cols),span=Math.min(cols,n-r*cols);
      const x=750+(i%cols-span/2)*width,top=y+80+(h-100-height*rows)/2+r*height;
      body+=figures[role]?`<svg x="${x}" y="${top}" width="${width*.96}" height="${height*.96}" viewBox="0 0 ${vessel?"285 90":"65 132"}">${figures[role]}</svg>`:art(role,x,top,width*.96,height*.96);
    }
    return body;
  }
  function swiss(){
    if(year===1943)return [["At guard posts · maximum",37,"rifle"],["Remaining at full deployment",25,"rifle"]];
    const early=year<1959,late=year>=1998;
    return [["Officers",early?6:late?5:4],["Chaplain",1,"chaplain"],["Noncommissioned officers",early?15:late?27:23,"guard"],
      ...(!early&&!late?[["Drummers",2,"drummer"]]:[]),["Halberdiers",early?110:late?77:year===1976?60:70,"halberd"]];
  }
  function profile(c){
    if(c.roll)return c.roll;
    if(slug==="vatican-city"&&c.left==="SG")return swiss();
    if(slug==="monaco"&&c.kind==="guards"){
      return [["Palace detail · two NCOs and a brigadier",3],["Guards on palace duty",8]];
    }
  }
  index.diagram=(c,parent,options)=>{
    const rows=profile(c);
    if(!rows)return diagram(c,parent,options);
    const weights=rows.map(([,n,,scale=1])=>Math.min(3.5,1+Math.sqrt(n/scale)*.25));
    const step=1140/weights.reduce((a,b)=>a+b,0);
    let y=320;
    const body=rows.map((r,i)=>{
      const h=step*weights[i],s=strip(r,y,h);y+=h;return s;
    }).join("");
    const label=rows.map(([name,count])=>name+" "+count).join(", ");
    return `<svg class="plate" role="img" aria-label="${esc(c.name+" · "+label)}" viewBox="0 0 1500 1500">`+
      `<rect width="1500" height="1500" fill="${blue}"/>`+(c.badges||companyBadges)+
      mini(c.kind,c.roll&&!c.companyRoll?"list":"co",c.left,"",630,96,258)+body+"</svg>";
  };
})();
