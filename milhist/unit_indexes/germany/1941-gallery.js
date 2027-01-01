"use strict";
(() => {
  const {divisions,groups,year,prewar}=DEIndex;
  if (new URLSearchParams(location.search).get("year")!==year) return;
  const records=document.getElementById("records");
  const directory=document.createElement("div");
  const controls=document.createElement("div");
  const active=Object.keys(groups).filter(group=>divisions.some(d=>d.group===group));
  if(year>="1944"){
    const order=["inf","volks","panzer","mot","mountain","light","cavalry","airborne","marine","ss","artillery","korps",
      "security","special","flak","lwfield","home","training","reserve","fieldTraining","shadow","cover","plans"];
    active.sort((a,b)=>order.indexOf(a)-order.indexOf(b));
  }
  const params=new URLSearchParams(location.search);
  const nav=records.querySelector(".links");
  const maps=document.getElementById("maps");
  records.replaceChildren(controls,directory,...(maps?.childElementCount?[maps]:[]),nav);
  controls.innerHTML=`<div class="catalog-tools"><label>Find a division
    <input type="search" autocomplete="off" placeholder="Number, name or regiment"></label>
    <label>Formation type<select><option value="">All formations</option>${active.map(k=>
      `<option value="${k}">${groups[k][0]} (${divisions.filter(d=>d.group===k).length})</option>`).join("")}</select></label>
    <output aria-live="polite"></output></div>
    <nav class="links catalog-links" aria-label="Division types">${active.map(k=>`<a href="#group-${k}">${groups[k][0]}</a>`).join("")}</nav>`;
  if(maps?.childElementCount) controls.querySelector(".catalog-links").insertAdjacentHTML("beforeend",'<a href="#maps">Battle maps</a>');
  const box=controls.querySelector("input"), select=controls.querySelector("select");
  box.value=params.get("q")||"";
  if(active.includes(params.get("type"))) select.value=params.get("type");
  const clean=s=>s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").trim();
  const catalog=active.map(group=>{
    const section=document.createElement("section");
    section.className="catalog";
    section.id="group-"+group;
    section.innerHTML=`<h2>${groups[group][0]} <a href="#records" aria-label="Back to filters">↑</a></h2><div class="formation-grid"></div>`;
    const cards=divisions.filter(d=>d.group===group).map(d=>{
      const a=document.createElement("a");
      a.href=d.link;
      a.id=d.id;
      a.className="division-card";
      const marker=year==="1941"&&d.id==="1id"?'<img class="unit-mark" src="1id-marker.png" alt="">':
        DE41Art.icon(d.title,d.mark,"",d.number,"division",d);
      a.innerHTML=`${marker}<div><strong>${d.title}</strong><span lang="de">${d.german}</span><small>${d.planned?"Plan · ":d.coverOnly?"Cover · ":d.assembly?"Assembly · ":""}${d.date||year}</small></div>`;
      section.lastElementChild.append(a);
      const search=clean([d.german,d.title,d.id,d.alias,d.higher,d.commander,d.date,
        ...((d.fortressBns||[]).map(n=>"fortress battalion "+n)),
        ...(d.bnNames||[]).flat(),...(d.regGroups||[]).flat().filter(Boolean).map(n=>"regimental group "+n),
        ...(d.regStations||[]).flat(),...Object.values(d.regLabels||{}),
        ...(d.battalionNames||[]).flat().map(name=>"battalion "+name),
        ...(d.reg||[]).map(n=>typeof n==="number"?"regiment "+n:n),
        ...(d.children||[]).flatMap(units=>(units||[]).map(n=>"replacement battalion "+n)),
        ...(d.attachments||[]).map(([ref])=>"battalion "+ref),
        ...(d.sectors||[]).flatMap(s=>[s.name,s.place]),
        ...(d.tanks||[]).map(t=>(t.independent?"panzer battalion ":"panzer regiment ")+t.reg),
        d.wave?"wave "+d.wave:"",...(d.guardRegiments||[]).map(n=>"Landesschützen Regiment "+n),
        ...(d.guard||[]).map(([n])=>"Landesschützen Battalion "+n),
        ...(d.guardGroups||[]).flatMap(([,units])=>units.map(([n])=>"Landesschützen Battalion "+n)),
        d.attachedParachute?"Parachute Regiment "+d.attachedParachute:"",...(d.extra||[]),d.art?"artillery regiment "+d.art:"",d.tank?(d.tankSolo?"panzer battalion ":"panzer regiment ")+d.tank:"",
        d.heavyIG&&!Array.isArray(d.heavyIG)?"heavy infantry gun company "+d.heavyIG:"",
        typeof d.field==="number"?"field replacement battalion "+d.field:""].join(" "));
      return {a,d,search};
    });
    directory.append(section);
    return {group,section,cards,link:controls.querySelector(`a[href="#group-${group}"]`)};
  });
  const empty=document.createElement("p");
  empty.innerHTML='No divisions match. <button type="button">Clear filters</button>';
  directory.append(empty);
  function filter(update) {
    const q=clean(box.value);
    let found=0;
    for (const {section,link,cards,group} of catalog) {
      let count=0;
      for(const {a,d,search} of cards) {
        const matches=/^\d+$/.test(q) ? String(d.n)===q : /\d$/.test(q) ? (search+" ").includes(q+" ") : search.includes(q);
        a.hidden=!matches||!!select.value&&select.value!==group;
        if (!a.hidden) count++;
      }
      section.hidden=link.hidden=!count;
      found+=count;
    }
    empty.hidden=found!==0;
    controls.querySelector("output").textContent=found+" of "+divisions.length+(year==="1941"?" formations":" records");
    if (update) {
      const url=new URL(location.href);
      for(const [k,v] of [["type",select.value],["q",box.value]]) v?url.searchParams.set(k,v):url.searchParams.delete(k);
      url.hash="";
      // Local file URLs do not allow query-string history changes in every browser.
      if(location.protocol!=="file:") history.replaceState(null,"",url);
    }
  }
  box.addEventListener("input",()=>filter(true));
  select.addEventListener("change",()=>filter(true));
  empty.querySelector("button").onclick=()=>{box.value=select.value="";filter(true);box.focus()};
  window.addEventListener("pageshow",()=>filter(false));
  filter(false);
  if(prewar){
    const symbols=year<"1935"?"The black, white and red tricolor was one of Germany’s two national flags. Abbreviations identify the formations.":
      'Emblems identify the formations and may date from later campaigns. <a href="insignia-prewar.html?year='+year+'">Insignia sources</a>';
    const rosterNote=year==="1934"?' The 21 infantry rosters list 166 battalions including training units. <a href="https://www.bundesarchiv.de/assets/bundesarchiv/de/Publikationen/BArch/Publikation_Schriften_Formationsgeschichte_Wehrmacht.pdf#page=39">Tessin’s summary</a> gives 165. These charts retain each listed battalion.':"";
    document.getElementById("flags").innerHTML="Each card opens a dated peacetime roster. Company diagrams illustrate the organization for that period. "+symbols+rosterNote+
      ' <a href="https://www.bundesarchiv.de/assets/bundesarchiv/de/Publikationen/BArch/Publikation_Schriften_Formationsgeschichte_Wehrmacht.pdf#page=31">Bundesarchiv · Formation history</a>';
    return;
  }
  const scope=year==="1945"?"The dates distinguish winter rosters from formations raised or renamed during the spring. Related charts link replacement units with their field formations. Cover designations and canceled plans appear separately.":
    year==="1944"?"Dates distinguish winter and summer returns from late-year reorganizations. Follow the links between parent formations, replacements and Volksgrenadier divisions. The diagrams illustrate establishments when actual equipment returns are incomplete.":
    year==="1943"?"These charts cover different dates in 1943. Follow the links between reorganized units, including the five Korps-Abteilungen. Company diagrams illustrate authorized or typical equipment.":
    year==="1942"?"Most field charts show the summer of 1942. The date on each card identifies its roster or reorganization. Dated notes distinguish earlier evidence and representative establishments.":
    year==="1939"?"The principal roster is dated 1 September 1939. Later entries trace mobilization, conversions and new formations.":
    year==="1940"?"The May campaign is the main reference date. Later formations have their own dates. Canceled plans appear in a separate group.":"The directory covers German ground formations active during 1941. Dates identify the chart used for each entry.";
  document.getElementById("flags").innerHTML=`${scope} A conversion can appear under two names. Replacement divisions and district commands are listed separately. Where a divisional insignia could not be verified, a branch abbreviation occupies its place. <a href="insignia-${year}.html">Insignia sources</a>`;
})();
