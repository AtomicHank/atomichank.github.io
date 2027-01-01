"use strict";
(()=>{
  const index=window.FormationIndex||window.BRDIndex||window.DDRIndex;
  if(!index?.current)return;
  const {current:d,year,period,periods,all,records,roles,levels,kinds,get,esc,nav,marker,symbol,path,structure}=index;
  const el=id=>document.getElementById(id);
  const back="?year="+year+"#"+d.id;
  const journey=all.filter(v=>v.id===d.id||v.successor===d.id||d.successor&&v.id===d.successor).sort((a,b)=>a.year-b.year);
  const children=records.filter(v=>v.parent===d.id);
  const parent=get(d.parent);
  const jump=(label,links)=>links?`<nav class="links" aria-label="${esc(label)}"><span>${esc(label)}</span>${links}</nav>`:"";
  const type=kinds[d.kind][0];
  const locationLine=[parent&&nav(path(parent),parent.title),esc(d.station)].filter(Boolean).join(" · ");
  const btns=journey.map(v=>nav(path(v),periods.get(v.year).label,v===d)).join("");
  const groupLinks=d.groups.map((g,i)=>nav("#g"+i,g.title)).join("");
  const hasDiagrams=d.groups.some(g=>g.units.some(u=>!["hq","list","ship"].includes(u.level)));
  el("intro").innerHTML=`<header>${symbol(d,true)}<div><span class="kicker">${esc(type)} · ${esc(d.date)}</span>
    <h1>${esc(d.title)}</h1>${d.japanese?`<p lang="ja">${esc(d.japanese)}</p>`:""}${d.german?`<p lang="de">${esc(d.german)}</p>`:""}${locationLine?`<p>${locationLine}</p>`:""}</div></header>
    ${journey.length>1?jump("Compare periods",btns):""}
    ${d.notes?.length?`<p class="division-note">${esc(d.notes[0])}</p>`:""}
    ${index.related?jump("Related orders of battle",index.related):""}
    ${jump("Subordinate formations",children.filter(v=>v.kind!=="reserve").map(v=>nav(path(v),v.title)).join(""))}
    ${jump("Mobilization plans",children.filter(v=>v.kind==="reserve").map(v=>nav(path(v),v.title)).join(""))}
    <nav class="links" aria-label="Unit groups">${groupLinks}${nav("#notes","Sources")}</nav>
    ${hasDiagrams?`<p class="hint">Select a diagram to enlarge it here. ${index.hint||(d.kind==="reserve"?"These diagrams show a planned wartime organization.":"The diagrams show typical organization. Actual strengths varied.")}</p>`:""}`;
  const displayNo=code=>String(code||"").match(/-(\d+)$/)?.[1]||String(code||"").split("/")[0];
  function chart(card,parent,id="",detail=""){
    const graphic=index.diagram(card,parent,{year});
    return `<article class="chart"${id?` id="${id}"`:""} data-model="${esc(card.kind)}"><button type="button" aria-expanded="false">${graphic}<span>${esc(card.name)}${detail?`<small>${esc(detail)}</small>`:""}</span></button><p hidden>${esc(card.note)}</p></article>`;
  }
  function header(icon,title,detail,level,top){
    return `<div class="heading">${icon}<div><h${level}>${esc(title)}</h${level}>${detail?`<p>${esc(detail)}</p>`:""}</div>${top?nav("#division","↑"):""}</div>`;
  }
  const tiles=(cards,above)=>`<div class="tiles">${cards.map(card=>chart(card,above)).join("")}</div>`;
  function unit(u,id){
    const {battalions,attached}=structure(u,d);
    const code=displayNo(u.code);
    const reg=["reg","bde"].includes(u.level);
    const desc=[u.code,u.station,u.note].filter(Boolean).join(" · ");
    const role=u.equip==="su76"?"arty":roles[u.kind];
    const stamp=u.code?.split("-")[0];
    const badge=stamp&&stamp.length<=8?stamp:undefined;
    const icon=marker(role,levels[u.level],code,d.number,badge);
    let html=header(icon,u.title,desc,2,true);
    if(battalions.length){
      html+='<div class="columns">';
      for(const b of battalions){
        const title=reg?header(marker(b.role,"battalion",b.left,code),b.name,u.code,3,false):"";
        const parentCard={left:reg?b.left:code,name:reg?b.name+" · "+u.code:u.title};
        html+=`<article class="column">${title}${b.children.map(c=>chart(c,parentCard)).join("")}</article>`;
      }
      html+="</div>";
    }
    if(attached.length){
      const higher=u.level==="co"?{name:d.title,left:d.number}:{name:u.title,left:code};
      const label=reg&&battalions.length?`<h3>${u.kind==="training"?"Base":"Regimental"} troops</h3>`:"";
      html+=`<div class="attached">${label}${tiles(attached,higher)}</div>`;
    }
    return `<section class="unit" id="${id}">${html}</section>`;
  }
  function group(g,i){
    if(index.group)return index.group(g,i,{header,chart,tiles});
    const uid=j=>"g"+i+"-u"+j;
    const links=[],expanded=[],listed=[],companies=[];
    g.units.forEach((u,j)=>{
      if(u.level==="hq"){
        const number=displayNo(u.code);
        const caption=[u.code,u.station,u.note].filter(Boolean).join(" · ");
        listed.push(`<article class="listed">${marker(roles[u.kind],"area",number,d.number)}<div><h3>${esc(u.title)}</h3><p>${esc(caption)}</p></div></article>`);
      }else{
        if(g.units.length>1)links.push(nav("#"+uid(j),u.code||u.title));
        if(u.level==="co"){
          const detail=[u.code,u.station,u.note].filter(Boolean).join(" · ");
          companies.push(chart(structure(u,d).attached[0],{name:d.title,left:d.number},uid(j),detail));
        }else expanded.push(unit(u,uid(j)));
      }
    });
    return `<div class="brigade" id="g${i}"><div><h2>${esc(g.title)}</h2>${links.length?`<nav class="links" aria-label="${esc(g.title)}">${links.join("")}</nav>`:""}</div></div>`+
      (listed.length?`<div class="formation-grid listed-units">${listed.join("")}</div>`:"")+expanded.join("")+
      (companies.length?`<div class="tiles independent">${companies.join("")}</div>`:"");
  }
  const roster=el("roster");
  roster.innerHTML=d.groups.map(group).join("");
  const refs=new Map();
  const cite=(title,url)=>{
    const key=(url||title).replace("://www.","://").split("#page=")[0];
    if(!refs.has(key))refs.set(key,[title,url]);
  };
  for(const [title,url] of d.sources)cite(title,url);
  index.references(d,cite);
  const siblings=records.filter(v=>v.kind===d.kind),i=siblings.indexOf(d);
  const note=index.note||(year>=1956?"Where records stop at a regiment or battalion, the diagrams use a typical structure for that arm and period. Support teams and aircraft groups are representative. Related vehicle variants can share a silhouette. Company numbers in reconstructed charts indicate positions in the organization.":
    "Some records identify only a headquarters, school or branch. Those entries stop at the last documented level. Training diagrams illustrate how units were organized.");
  el("notes").innerHTML=`<h2>Organization and sources</h2>
    ${(d.notes||[]).slice(1).map(n=>`<p>${esc(n)}</p>`).join("")}<p>${note}</p>
    <ul>${Array.from(refs.values(),([title,url])=>`<li>${/^https?:/.test(url)?nav(url,title):esc(title)}</li>`).join("")}</ul>
    ${index.credits||""}
    <nav class="links" aria-label="Nearby formations">${i?nav(path(siblings[i-1]),"‹ "+siblings[i-1].title):""}
    ${nav(back,period.label+" directory")}${nav("#division","Back to top")}
    ${siblings[i+1]?nav(path(siblings[i+1]),siblings[i+1].title+" ›"):""}</nav>`;
  let opened;
  function expand(button,on){
    const article=button.closest(".chart");
    article.classList.toggle("open",on);
    button.setAttribute("aria-expanded",String(on));
    article.querySelector("p").hidden=!on;
    opened=on?button:null;
  }
  roster.addEventListener("click",event=>{
    const button=event.target.closest(".chart button");
    if(!button)return;
    const show=button!==opened;
    if(opened)expand(opened,false);
    if(show)expand(button,true);
    button.scrollIntoView({block:show?"start":"nearest"});
  });
  document.addEventListener("keydown",event=>{
    if(event.key==="Escape"&&opened){
      const button=opened;
      expand(button,false);
      button.focus({preventScroll:true});
      button.scrollIntoView({block:"nearest"});
    }
  });
})();
