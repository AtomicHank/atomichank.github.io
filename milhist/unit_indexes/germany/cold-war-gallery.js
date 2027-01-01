"use strict";
(()=>{
  const index=window.FormationIndex||window.BRDIndex||window.DDRIndex;
  if(!index)return;
  const {records,params,year,current,period,periods,titles,kinds,esc,nav,path,symbol,ex,get,country,home,context}=index;
  const el=id=>document.getElementById(id);
  const trail=document.querySelector(".trail");
  trail.lastElementChild.removeAttribute("aria-current");
  el("years").hidden=true;
  if(current){
    el("chart").hidden=false;
    el("overview").hidden=el("banner").hidden=true;
    document.querySelector("main").id="division";
    trail.insertAdjacentHTML("beforeend",nav("?year="+year+"#"+current.id,period.label));
    document.title=current.title+" · "+current.date+" · "+country;
    return;
  }
  document.title=period.label+" · "+period.title+" · "+country;
  trail.insertAdjacentHTML("beforeend",`<span aria-current="page">${period.label}</span>`);
  el("banner").innerHTML=`<div><span class="kicker">${country} · ${ex}</span><h1>${period.label} · ${period.title}</h1><p>${context[year]}</p></div>${index.bannerFlag||`<img src="${period.flag}" alt="">`}`;
  const categories=Object.keys(kinds).filter(k=>records.some(d=>d.kind===k));
  const parents=records.filter(v=>records.some(d=>d.parent===v.id));
  const options=(items,value,title)=>items.map(x=>`<option value="${esc(value(x))}">${esc(title(x))}</option>`).join("");
  const container=el("records");
  container.hidden=false;
  container.innerHTML=`<div class="catalog-tools">
    <label>Find a formation<input id="query" type="search" autocomplete="off" placeholder="Name, unit code or garrison"></label>
    ${categories.length>1?`<label>Formation type<select id="type"><option value="">All formations</option>${options(categories,k=>k,k=>kinds[k][0])}</select></label>`:""}
    ${parents.length?`<label>Higher command<select id="command"><option value="">All commands</option>${options(parents,d=>d.id,d=>d.title)}</select></label>`:""}
    <output aria-live="polite"></output></div>
    <nav class="links catalog-links" aria-label="Formation types">${categories.map(k=>nav("#group-"+k,kinds[k][0])).join("")}</nav>
    <div id="directory"></div>
    <p id="empty" hidden>No formations match. <button type="button">Clear filters</button></p>
    <nav class="links" aria-label="Periods">${nav(home,"All periods")}${Array.from(periods,([y,p])=>nav("?year="+y,p.label,y===year)).join("")}</nav>`;
  const clean=s=>s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/ß/g,"ss").replace(/[.‑–\s-]/g,"");
  const groups=categories.map(k=>{
    const section=document.createElement("section");
    section.className="catalog";
    section.id="group-"+k;
    section.innerHTML=`<h2>${kinds[k][0]} <a href="#records" aria-label="Back to filters">↑</a></h2><div class="formation-grid"></div>`;
    const cards=records.filter(d=>d.kind===k).map(d=>{
      const a=document.createElement("a");
      a.className="division-card";
      a.id=d.id;
      a.href=path(d);
      const summary=[titles[d.parent],d.station].filter(Boolean).join(" · ")||d.german||d.japanese;
      a.innerHTML=symbol(d)+`<div><strong>${esc(d.title)}</strong>${summary?`<span>${esc(summary)}</span>`:""}<small>${esc(d.date)}</small></div>`;
      section.lastElementChild.append(a);
      const chain=new Set([d.id]);
      for(let p=get(d.parent);p&&!chain.has(p.id);p=get(p.parent))chain.add(p.id);
      const terms=[d.title,d.german,d.japanese,d.id,d.number,d.station,d.date,titles[d.parent],
        ...d.groups.flatMap(g=>[g.title,g.code,g.short,g.station,...g.units.flatMap(u=>[u.title,u.code,u.short,u.station,u.equip])])];
      return {a,chain,terms:terms.filter(Boolean).map(t=>clean(String(t)))};
    });
    el("directory").append(section);
    return {k,cards,section,jump:container.querySelector('a[href="#group-'+k+'"]')};
  });
  const query=el("query"),type=el("type"),command=el("command");
  const inputs=[query,type,command].filter(Boolean);
  function filter(change){
    const q=clean(query.value);
    let total=0;
    for(const {k,cards,section,jump} of groups){
      let shown=0;
      for(const {a,chain,terms} of cards){
        const match=!q||terms.some(t=>t.includes(q));
        a.hidden=!match||!!type?.value&&type.value!==k||!!command?.value&&!chain.has(command.value);
        if(!a.hidden)shown++;
      }
      total+=shown;
      section.hidden=jump.hidden=!shown;
    }
    container.querySelector("output").textContent=total+" of "+records.length+" records";
    el("empty").hidden=!!total;
    if(change&&location.protocol!=="file:"){
      const url=new URL(location.href);
      url.hash="";
      for(const input of inputs){
        if(input.value)url.searchParams.set(input.id,input.value);
        else url.searchParams.delete(input.id);
      }
      history.replaceState(null,"",url);
    }
  }
  for(const input of inputs){
    input.value=params.get(input.id)||"";
    input.addEventListener(input===query?"input":"change",()=>filter(true));
  }
  el("empty").querySelector("button").onclick=()=>{inputs.forEach(i=>i.value="");filter(true);query.focus()};
  window.addEventListener("pageshow",()=>filter(false));
  filter(false);
  const info=index.overview||(year<1956?"The early records stop at the lowest documented unit where company details are unavailable.":
    "Each roster describes a particular date. Training and mobilization units appear separately from active field divisions.");
  el("overview").innerHTML=`<p>${info} Open a formation for its sources.</p>`+
    (window.DDRIndex&&year===1989?`<p>${nav("../../modern/Soviet%20Union%20OOB%201989/sgfg.html#corps7","1989 Germany chart · Soviet and East German formations")}</p>`:"");
})();
