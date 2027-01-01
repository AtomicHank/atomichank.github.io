"use strict";
(() => {
  const {year,periods,current,divisions,kinds,esc,nav}=DEIndex;
  if(!periods[year])return;
  const [label,summary]=periods[year];
  const el=id=>document.getElementById(id);
  const trail=document.querySelector(".trail");
  trail.lastElementChild.removeAttribute("aria-current");
  el("years").hidden=true;
  if(current){
    el("chart").hidden=false;
    document.querySelector("main").id="division";
    el("overview").hidden=el("banner").hidden=true;
    trail.insertAdjacentHTML("beforeend",nav("?year="+year+"#"+current.id,label));
    document.title=current.title+" · "+current.date+" · Second Reich";
    return;
  }
  document.title="Imperial German Army · "+label+" · Second Reich";
  trail.insertAdjacentHTML("beforeend",'<span aria-current="page">'+label+'</span>');
  el("banner").innerHTML='<div><span class="kicker">Second Reich · Imperial German Army</span><h1>'+label+'</h1><p>'+summary+'</p></div><img src="../flags/german-empire.png" alt="">';
  const records=el("records");
  records.hidden=false;
  const params=new URLSearchParams(location.search);
  const byKind=Object.keys(kinds).filter(k=>divisions.some(d=>d.kind===k));
  const chain=d=>[d.army,d.corps,d.command?.army,d.command?.corps].filter(Boolean);
  const commands=[...new Set(divisions.flatMap(chain))];
  const campaigns=[...new Set(divisions.map(d=>d.command?.battle).filter(Boolean))];
  const maps={
    1914:[["tannenberg","Tannenberg · Eighth Army"]],
    1916:[["verdun","Verdun · Fifth Army"],["jutland","Jutland · High Seas Fleet"]],
    1917:[["cambrai","Cambrai · Second Army"]]
  }[year];
  const opts=(keys,display)=>keys.map(k=>'<option value="'+esc(k)+'">'+esc(display(k))+'</option>').join("");
  const quick=byKind.map(k=>nav("#group-"+k,kinds[k][0])).join("");
  records.innerHTML=`<div class="catalog-tools">
    <label>Find a formation<input id="query" type="search" autocomplete="off" placeholder="Name, regiment or garrison"></label>
    <label>Formation type<select id="type"><option value="">All formations</option>${opts(byKind,k=>kinds[k][0]+" ("+divisions.filter(d=>d.kind===k).length+")")}</select></label>
    ${commands.length?`<label>${campaigns.length?"Selected field commands":"Higher command"}<select id="command"><option value="">All commands</option>${opts(commands.sort((a,b)=>a.localeCompare(b,"en",{numeric:true})),v=>v)}</select></label>`:""}
    <output aria-live="polite"></output></div>
    <nav class="links catalog-links" aria-label="Formation types">${quick}${maps?nav("#maps","Battle maps"):""}</nav>
    <div id="directory"></div>
    <p id="empty" hidden>No formations match. <button type="button">Clear filters</button></p>
    ${maps?`<section id="maps"><h2>Battle maps</h2><nav class="links" aria-label="Battle maps">${maps.map(([id,title])=>nav("../../industrial/"+id+".html",title)).join("")}</nav></section>`:""}
    <nav class="links" aria-label="Periods">${nav("second-reich.html","All periods")}${Object.entries(periods).map(([key,[text]])=>nav("?year="+key,text,Number(key)===year)).join("")}</nav>`;
  const clean=s=>s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/ß/g,"ss").trim();
  const directory=el("directory");
  const groups=byKind.map(kind=>{
    const section=document.createElement("section");
    section.className="catalog";
    section.id="group-"+kind;
    section.innerHTML='<h2>'+kinds[kind][0]+' <a href="#records" aria-label="Back to filters">↑</a></h2><div class="formation-grid"></div>';
    const cards=divisions.filter(d=>d.kind===kind).map(d=>{
      const a=document.createElement("a");
      a.href=d.link;
      a.id=d.id;
      a.className="division-card";
      const sub=d.command?[d.command.battle,d.command.corps].join(" · "):
        [d.level==="corps"?d.army:d.corps||d.army,d.station].filter(Boolean).join(" · ")||d.german||d.state;
      const mark=DE41Art.icon(esc(d.title),d.mark,"",d.number,"division",d);
      a.innerHTML=mark+"<div><strong>"+esc(d.title)+"</strong>"+(sub?"<span>"+esc(sub)+"</span>":"")+"<small>"+esc(d.date)+"</small></div>";
      section.lastElementChild.append(a);
      const words=clean([d.title,d.german,d.state,...chain(d),d.command?.battle,d.station,d.id,d.date,
        ...d.groups.flatMap(g=>[g.title,...g.units.flatMap(u=>[u.title,u.station,/Regiment/.test(u.title)?"regiment "+u.short:""])]),
        ...(d.details||[]).flat()].join(" "));
      return {a,d,words};
    });
    directory.append(section);
    return {kind,cards,section,jump:records.querySelector('a[href="#group-'+kind+'"]')};
  });
  const inputs=["query","type","command"].map(el).filter(Boolean);
  const [query,type,command]=inputs;
  for(const input of inputs){
    const val=params.get(input.id==="query"?"q":input.id);
    if(val)input.value=val;
  }
  function filter(change){
    const q=clean(query.value);
    let total=0;
    for(const {kind,cards,section,jump} of groups){
      let shown=0;
      for(const {a,d,words} of cards){
        const match=/^\d+$/.test(q)?parseInt(d.short,10)===Number(q):words.includes(q);
        a.hidden=!match||!!type.value&&kind!==type.value||!!command?.value&&!chain(d).includes(command.value);
        if(!a.hidden)shown++;
      }
      section.hidden=jump.hidden=!shown;
      total+=shown;
    }
    el("empty").hidden=!!total;
    records.querySelector("output").textContent=total+" of "+divisions.length+" records";
    if(change&&location.protocol!=="file:"){
      const url=new URL(location.href);
      url.hash="";
      for(const input of inputs){
        const key=input.id==="query"?"q":input.id;
        if(input.value)url.searchParams.set(key,input.value);
        else url.searchParams.delete(key);
      }
      history.replaceState(null,"",url);
    }
  }
  inputs.forEach(input=>input.addEventListener(input===query?"input":"change",()=>filter(true)));
  el("empty").querySelector("button").onclick=()=>{inputs.forEach(i=>i.value="");filter(true);query.focus()};
  window.addEventListener("pageshow",()=>filter(false));
  filter(false);
  const note=year<1914?"Each card represents a dated garrison roster within this period. Compare the same division across periods using the links above its brigades.":
    year===1914?"August assignments follow the field army returns. Later formations carry their own dates. Corps troops have their own entries.":
    "Annual rosters can include transfers, replacements and units that served only part of the year. The formations shown did not necessarily serve together on the same day.";
  el("overview").innerHTML="<p>"+note+(campaigns.length?" The command filter covers selected assignments at "+campaigns.join(" and ")+".":"")+" Select a formation to see its sources and company diagrams.</p>";
})();
