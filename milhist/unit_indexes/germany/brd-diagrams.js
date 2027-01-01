"use strict";
(()=>{
  const index=window.BRDIndex;
  if(!index?.current)return;
  const {current:d,mini,text,img,esc,vehicle,flag,seq,year}=index;
  let serial=0;
  const soldier=`<path d="M10 10Q10 2 18 2T27 10L28 12H26L24 18 21 19V22L29 25 33 40 28 46 27 53H24L27 76 31 81H20L17 58 14 81H4L8 75 9 53H6V44L1 39 5 25 14 22V18L11 15V12H8ZM10 31 7 38 11 41ZM25 33V41L28 38Z" fill-rule="evenodd"/>`;
  const rifle=`<path d="M1 26 30 41 39 43 38 46 26 43 19 40 17 46 13 44 15 38 1 32Z"/>`;
  const rule=(x,y,w,h)=>`<path d="M${x} ${y}l${w} ${h}" stroke="#89addf" stroke-width="2" opacity=".72"/>`;
  function diagram(c,parent){
    const id="crew"+(++serial);
    const defs=new Map();
    const staff=d.service||(year===1950?"1955":"Bundeswehr · Heer");
    const personnel=(n,x,y,space,armed)=>{
      const key=id+(armed?"a":"s");
      if(!defs.has(key))defs.set(key,`<g id="${key}" fill="black">${soldier}${armed?rifle:""}</g>`);
      const spacing=Math.min(53,space/n);
      const scale=Math.min(.98,spacing/39);
      return seq(n,i=>`<use href="#${key}" transform="translate(${x+i*spacing} ${y-41*scale}) scale(${scale})"/>`).join("");
    };
    function line(r,i,cy,panel){
      const kit=r.kit;
      let gear="";
      if(kit){
        const key=id+"-"+kit;
        if(!defs.has(key))defs.set(key,`<g id="${key}">${vehicle(kit,0,0,194,82)}</g>`);
        gear=`<use href="#${key}" data-kit="${kit}" x="143" y="${cy-42}"/>`;
      }
      return `<g data-crew="${r.n}">${mini(r.role||panel.role||c.role,"squad",i+1,panel.left,4,cy-41,128)}${gear}${
        personnel(r.n,kit?351:157,cy,kit?314:490,r.armed??c.armed)}</g>`;
    }
    function panel(p,x,y,n){
      const top=y+10+(n-p.rows.length)*43;
      return `<g transform="translate(${x} ${top})" data-section="${esc(p.left)}">${mini(p.role||c.role,p.level||"platoon",p.left,c.left,227,0,217)}
        ${p.rows.map((r,i)=>line(r,i,189+88*i,p)).join("")}</g>`;
    }
    let y=263;
    let body="";
    for(let i=0;i<c.panels.length;i+=2){
      const a=c.panels[i],b=c.panels[i+1];
      const n=Math.max(2,a.rows.length,b?.rows.length||0),h=178+88*n;
      body+=rule(34,y,1372,0)+panel(a,b?33:385,y,n);
      if(b)body+=rule(720,y+20,0,h-40)+panel(b,737,y,n);
      y+=h;
    }
    const desc=esc([parent.name,c.name,c.note].join(". "));
    return `<svg class="plate" viewBox="0 0 1440 ${y+14}" role="img" aria-label="${desc}">
      <defs>${[...defs.values()].join("")}</defs>
      <rect width="1440" height="${y+14}" fill="#30388c"/>
      ${text(staff.toUpperCase(),38,73,53,532,"#fff","start")}
      ${text(parent.name,38,146,49,532,"#b9e6f9","start")}
      ${text(c.name,38,207,46,532,"#fff","start")}
      ${mini(c.role,"company",c.left,parent.left,600,6,378)}
      ${img(flag(d),1061,32,332,195)}${body}</svg>`;
  }
  index.diagram=diagram;
})();
