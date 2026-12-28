"use strict";
(function (cw) {
  const main = document.querySelector("main");
  const trail = document.querySelector(".us-trail");
  const dialog = document.querySelector(".cw-view");
  const params = new URLSearchParams(location.search);
  const year = Number(params.get("year"));
  const periodAt = y => cw.periods.find(p => y >= p.start && y <= p.end);
  const period = periodAt(year) || cw.periods.find(p => p.key === params.get("period"));
  const range = (a,b) => Array.from({length:b-a+1},(_,i) => i+a);
  const esc = s => String(s).replaceAll("&","&amp;").replaceAll('"',"&quot;").replaceAll("<","&lt;").replaceAll(">","&gt;");
  const components = y => ({ra:"Regular Army",ng:"Army National Guard",usar:y < 1948 ? "Organized Reserves" : y < 1952 ? "Organized Reserve Corps" : "Army Reserve"});
  const span = p => `${p.start}–${p.end}`;
  const url = (y,slug) => `cold-war.html?year=${y}${slug ? "&amp;unit="+slug : ""}`;
  const periodUrl = p => "cold-war.html?period=" + p.key;
  const slug = cw.slug;
  const timelineUrl = r => "cold-war.html?unit=" + slug(r);
  const at = (r,y) => y >= r.from && y <= r.to;
  const annual = y => cw.rows.filter(r => at(r,y));
  const sort = (a,b) => Number(!!cw.division(b))-Number(!!cw.division(a)) || a.name.localeCompare(b.name,"en",{numeric:true});
  const dates = p => range(p.start,p.end).map(y=>`<a ${y === year ? 'aria-current="page"' : ""} href="${url(y)}">${y}</a>`).join("");
  const flag = y => `<img class="flag" alt="${y < 1959 ? 48 : y === 1959 ? 49 : 50}-star United States flag" src="${cw.flag(y)}">`;
  const ref = ([label,href]) => `<a href="${esc(href)}">${esc(label)}</a>`;
  const notes = (refs,copy="") => `<details class="sources"><summary>Organization and sources</summary>${copy}<ul>${refs.map(s=>`<li>${ref(s)}</li>`).join("")}</ul></details>`;
  const titles = {triangular:"Regimental organization",combat:"Combat commands",pentomic:"Pentomic organization",road:"ROAD organization",training:"Training organization"};
  function heading(title, label, copy, icon) {
    document.title = title + " · " + (year ? year + " · " : "") + "U.S. Army";
    return `<header class="us-heading"><div><p class="dates">${label}</p><h1>${title}</h1>${copy ? `<p>${copy}</p>` : ""}</div>${icon}</header>`;
  }
  function crumb(label,href) {
    trail.insertAdjacentHTML("beforeend",`<a href="${href}">${label}</a>`);
  }
  function overview() {
    const cards = cw.periods.map(p => {
      const r = annual(p.end).find(r=>cw.division(r) && r.id === p.icon);
      return `<article class="era">
        <a class="era-main" href="${periodUrl(p)}">
          ${cw.symbol(r,p.end,r.name,cw.base(r),"division")}
          <div><small>${span(p)}</small><h2>${p.title}</h2><p>${p.lead}</p></div>
        </a><nav class="year-links" aria-label="${p.title} years">${dates(p)}</nav></article>`;
    }).join("");
    const examples = [[1955,"3 infantry regiments"],[1960,"5 battle groups"],[1964,"3 brigade headquarters"]];
    const comparison = examples.map(([y,label])=>{
      const r = annual(y).find(r=>r.id==="3ID");
      return `<a href="${url(y,slug(r))}">${cw.symbol(r,y,r.name,cw.base(r),"division")}<span><b>${y} · ${r.station.split(",")[0]}</b>${label}</span></a>`;
    }).join("");
    const options = Object.entries(components(1976)).map(([key,label])=>{
      const units = new Map(cw.rows.filter(r=>r.component===key).sort(sort).map(r=>[slug(r),r]));
      return `<optgroup label="${label}">${[...units].map(([id,r])=>`<option value="${id}" ${id==="ra-3id" ? "selected":""}>${esc(r.name)}</option>`).join("")}</optgroup>`;
    }).join("");
    const finder = `<section class="era finder">
      <div><h2>Follow a unit</h2><p>Compare stations and organizations across the years.</p></div>
      <div class="us-controls"><select aria-label="Unit to follow">${options}</select>
      <a href="cold-war.html?unit=ra-3id">View timeline →</a></div></section>`;
    main.innerHTML = heading("Cold War Army","United States · 1946–1976","U.S. Army units outside Korea and Vietnam. Choose a period or go straight to a year.",flag(1976)) +
      `<section class="eras">${cards}${finder}</section>
      <section class="compare"><h2>Follow the 3rd Infantry Division</h2><div>${comparison}</div></section>
      <p class="scope">Each year groups units by component and station. A formation can appear here before or after a combat deployment. Detached formations have their own entries where the records identify them.</p>` +
      notes(cw.periods.map(p=>p.source).concat([["Smithsonian · U.S. flag designs","https://access.si.edu/spotlight/flag-day/flag-facts?page=1"]]));
    const select = main.querySelector(".finder select");
    const update = () => { main.querySelector(".finder a").href = "cold-war.html?unit=" + select.value; };
    select.addEventListener("change",update);
    window.addEventListener("pageshow",update);
  }
  function timeline(r) {
    const records = cw.rows.filter(v=>slug(v)===slug(r)).sort((a,b)=>a.from-b.from);
    const sections = [];
    for (const row of records) {
      for (const y of range(row.from,row.to)) {
        const type = cw.division(row) ? titles[cw.structure(row,y)] : "";
        const last = sections.at(-1);
        if (last && last.row === row && last.type === type) last.end = y;
        else sections.push({row, type, start:y, end:y});
      }
    }
    const cards = sections.map(({row,type,start,end})=>{
      const years = range(start,end).map(y=>`<a href="${url(y,slug(row))}">${y}</a>`).join("");
      const label = start === end ? start : start + "–" + end;
      return `<article class="era">${cw.symbol(row,end,row.name,cw.base(row))}<div>
        <small>${label} · ${row.station}</small><h2>${row.name}${type ? " · "+type : ""}</h2>
        <p>${row.note || ""}</p><nav class="year-links" aria-label="Charts for ${label}">${years}</nav>
        </div></article>`;
    }).join("");
    main.innerHTML = heading(r.name,components(1976)[r.component]+" · 1946–1976",
      "Select a year for the unit chart and sources. This timeline shows documented service outside Korea and Vietnam. Gaps can also reflect inactive years or missing records.",flag(records.at(-1).to)) +
      `<section class="timeline">${cards}</section><a href="cold-war.html">← All Cold War periods</a>`;
  }
  function neighbors(list,current,label,href) {
    const i = list.indexOf(current);
    const prev = list[i-1], next = list[i+1];
    return `<nav class="adjacent" aria-label="Adjacent records">
      ${prev ? `<a href="${href(prev)}">← ${label(prev)}</a>` : "<span></span>"}
      ${next ? `<a href="${href(next)}">${label(next)} →</a>` : ""}</nav>`;
  }
  function periodIndex(p) {
    const cards = range(p.start,p.end).map(y=>{
      const units = annual(y);
      const counts = Object.entries(components(y)).map(([k,label])=>`<span>${label} <b>${units.filter(r=>r.component===k).length}</b></span>`).join("");
      return `<a class="year-card" href="${url(y)}"><div><strong>${y}</strong>${flag(y)}</div>${counts}</a>`;
    }).join("");
    main.innerHTML = heading(p.title, span(p),p.focus,flag(p.start)) +
      `<h2>Annual unit charts</h2><p class="hint">Numbers count the formations indexed here for each component.</p>
      <div class="year-cards">${cards}</div>` +
      neighbors(cw.periods,p,v=>v.title,periodUrl) + notes([p.source]);
  }
  function yearPage(p) {
    const units = annual(year).sort(sort);
    const labels = components(year);
    const jump = Object.entries(labels).map(([key,label])=>`<a href="#${key}">${label}</a>`).join("");
    const index = Object.entries(labels).map(([k,label])=>{
      const cards = units.filter(r=>r.component===k).map(r=>{
        const group = cw.division(r) ? titles[cw.structure(r,year)] : "";
        const search = [r.name,r.station,r.id || "",group,...cw.roster(r,year).flatMap(([,names])=>names)].join(" ");
        return `<a class="us-card" href="${url(year,slug(r))}" data-search="${esc(search)}">
          ${cw.symbol(r,year,r.name,cw.base(r))}
          <span class="us-copy"><strong>${r.name}</strong><span>${r.station}</span>${group ? `<small>${group}</small>`:""}</span></a>`;
      }).join("");
      return `<section class="component" id="${k}"><h2>${label} <small></small><a href="#us-record">↑ Top</a></h2><div class="us-cards">${cards}</div></section>`;
    }).join("");
    const era = year>=1960 && year<=1969 ? "1960s" : year>=1973 ? "1970s" : "";
    const model = era ? `<a href="us-orders.html?era=${era}&amp;year=${year}">Home Station MTOE · ${year}</a>` : "";
    const dated = cw.archives.filter(d=>year>=d[4] && year<=d[5]);
    const boards = dated.length ? `<details class="sources"><summary>Dated division charts · ${dated.length}</summary>
      <p>These charts show the formations at their stated dates, including units that deployed later in the year.</p>
      <ul>${dated.map(([name,file,,date])=>`<li><a href="US%20Divisions/${file}">${name} · ${date}</a></li>`).join("")}</ul></details>` : "";
    main.innerHTML = heading(`${year} · ${p.title}`,"Cold War Army · " + span(p),"Choose a unit to see its station, organization and company diagrams.",flag(year)) +
      `<nav class="year-links" aria-label="Years in this period">${dates(p)}</nav>
      <p class="scope">Stations generally reflect year-end service outside Korea and Vietnam. Unit notes identify moves and dated exceptions. Coverage includes selected independent and support units.</p>
      <nav class="shortcuts">${jump}${model}</nav>
      <div class="us-controls"><input type="search" aria-label="Find units and stations" placeholder="Find a unit, station or regiment" autocomplete="off"><output aria-live="polite"></output></div>
      ${boards}${index}` + neighbors(range(1946,1976),year,n=>n,n=>url(n)) + notes([p.source]);
    const input = main.querySelector("input");
    const normalize = s => s.toLowerCase().normalize("NFD").replace(/\p{M}/gu,"").trim();
    function filter() {
      const words = normalize(input.value).split(/\s+/);
      let total = 0;
      for (const group of main.querySelectorAll(".component")) {
        let visible = 0;
        for (const card of group.querySelectorAll("[data-search]")) {
          const haystack = normalize(card.dataset.search);
          card.hidden = !words.every(w=>haystack.includes(w));
          if (!card.hidden) visible++;
        }
        group.hidden = !visible;
        main.querySelector(`.shortcuts a[href="#${group.id}"]`).hidden = !visible;
        group.querySelector("h2 small").textContent = visible;
        total += visible;
      }
      main.querySelector("output").textContent = total ? total + (total === 1 ? " formation" : " formations") : "No matches in " + year;
    }
    input.addEventListener("input",filter);
    window.addEventListener("pageshow",filter);
    filter();
  }
  function unitPage(r) {
    const models = cw.build(r,year);
    const record = cw.snapshot(r,year);
    const mix = cw.mix(r,year);
    const mixChart = mix ? `<section class="mix"><div>${mix.title}</div>${mix.parts.map(([count,label,role])=>
      `<div><span>${count} ${label}</span><div>${cw.marker({},year,mix.level,role,"").repeat(count)}</div></div>`).join("")}</section>` : "";
    const buttons = [];
    let expanded = false;
    const linked = new Set();
    const years = range(1946,1976).filter(y=>cw.rows.some(v=>at(v,y) && slug(v)===slug(r)));
    const yearsNav = years.map(y=>`<a href="${url(y,slug(r))}" ${year===y ? 'aria-current="page"':""}>${y}</a>`).join("");
    const popup = (html,label,body) => {
      const id = buttons.push([label,body])-1;
      return `<button type="button" aria-haspopup="dialog" data-view="${id}">${html}</button>`;
    };
    function company(c,parent) {
      const icon = cw.marker(r,year,"company",c.role,c.tag,parseInt(parent)||"");
      return popup(`${icon}<span>${c.name}</span>`,c.name + " · " + parent,()=>cw.diagram(r,year,c,parent));
    }
    function tile(n,parent="") {
      const title = parent ? n.name + ", " + parent : n.name;
      const icon = cw.symbol(r,year,title,n.role,n.level);
      const regiment = n.name.match(/(\d+)(st|nd|rd|th) (?:Airborne )?Infantry( Regiment)?$/);
      if (regiment && !n.model && Number(regiment[1]) <= 200) linked.add(Number(regiment[1]));
      const label = icon + `<strong>${n.name}</strong>`;
      if (n.children[0]?.children) {
        const open = !expanded;
        expanded = true;
        return `<details class="regiment" ${open ? "open" : ""}><summary>${label}<span>View companies</span></summary>
          <div class="branches">${n.children.map(child=>tile(child,n.name)).join("")}</div></details>`;
      }
      const direct = n.level === "company" && n.children.length === 1 && n.name === n.children[0].name;
      const top = direct ? company(n.children[0],r.name) : popup(label,title,()=>`<div class="enlarged">${icon}</div>`);
      return `<article class="branch">${top}${direct ? "" : `<div>${n.children.map(c=>company(c,title)).join("")}</div>`}</article>`;
    }
    const sections = models.map(([label,units],i)=>{
      const model = units[0].model;
      const contents = units.map(n=>tile(n)).join("");
      return `<section class="unit-section" id="group-${i}"><h2>${label}${model ? '<small>Model</small>' : ""}</h2>
        <div class="branches">${contents}</div></section>`;
    }).join("");
    const history = [...linked].sort((a,b)=>a-b).map(n=>`<a href="US%20Infantry%20Regiments/${n}RGT_timeline.html">${cw.ordinal(n)} Infantry</a>`).join("");
    const direct = record ? `<a href="US%20Divisions/${record[1]}">Division chart · ${record[3]}</a>` : "";
    const mainIcon = cw.symbol(r,year,r.name,cw.base(r));
    const refs = [...r.sources,period.source,
      ["Army Lineage Series · Battle groups and infantry battalions","https://history.army.mil/portals/143/Images/Publications/catalog/60-3-1.pdf#page=107"],
      ["U.S. Army · 1951 infantry battalion","https://www.armyupress.army.mil/Portals/7/educational-services/staff-rides/2_The_Lost_Patrol_Readings_Exportable.pdf#page=31"],
      ["Army Lineage Series · The ROAD rifle company","https://history.army.mil/portals/143/Images/Publications/catalog/60-3-1.pdf#page=118"]];
    if (record) refs.unshift([`${r.name} · ${record[3]}`,"US%20Divisions/"+record[1]]);
    if (mix?.source) refs.unshift(mix.source);
    if (r.id === "12ID") refs.push(["Philippine Scouts Heritage Society · 12th Division insignia","https://www.philippinescouts.org/the-scouts/insignia-symbols/44th-infantry-ps-insignia"]);
    const chartLabel = cw.division(r) ? " · "+titles[cw.structure(r,year)] : "";
    const nav = models.map(([name],i)=>`<a href="#group-${i}">${name}</a>`).join("");
    main.innerHTML = heading(r.name,`${year} · ${components(year)[r.component]}${chartLabel}`,r.station,
      popup(mainIcon,r.name,()=>`<div class="enlarged">${mainIcon}</div>`)) +
      `<p class="unit-note">${r.note || ""}</p>${direct}
       ${years.length>1 ? `<div class="shortcuts"><a href="${timelineUrl(r)}">Follow this unit over time →</a>
         <details><summary>Change year</summary><nav class="year-links">${yearsNav}</nav></details></div>` : ""}
       ${mixChart}
       <p class="scope">Select a company, troop or battery to enlarge its diagram. Named units follow the cited rosters and may cover only part of the formation. Model sections and company diagrams illustrate typical organizations.</p>
       <nav class="shortcuts">${nav}</nav><div class="chart">${sections}</div>
       ${history ? `<h2>Regimental histories</h2><nav class="shortcuts">${history}</nav>` : ""}` +
       notes(refs, "<p>Station records and published tables can represent different dates within a year. A timeline records a parent assignment. It does not establish each detachment’s location. Silhouettes come from Unit Markers. Vehicle variants and crews are illustrative.</p>") +
       `<a href="${url(year)}#${r.component}">← ${components(year)[r.component]} · ${year}</a>`;
    main.addEventListener("click",e=>{
      const button = e.target.closest("[data-view]");
      if (!button) return;
      const [title,body] = buttons[button.dataset.view];
      dialog.querySelector("h2").textContent = title;
      dialog.querySelector("#view-content").innerHTML = body();
      dialog.showModal();
      dialog.scrollTop = 0;
    });
    dialog.addEventListener("click",e=>{if (e.target === dialog) dialog.close();});
  }
  const selected = cw.rows.find(r=>slug(r)===params.get("unit"));
  if (period || selected) crumb("Cold War Army","cold-war.html");
  if (periodAt(year)) {
    crumb(period.title,periodUrl(period));
    const r = annual(year).find(r=>slug(r) === params.get("unit"));
    if (r) {
      crumb(String(year),url(year));
      unitPage(r);
    } else yearPage(period);
  } else if (selected) timeline(selected);
  else if (period) periodIndex(period);
  else overview();
})(window.coldWar);
