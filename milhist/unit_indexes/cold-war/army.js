"use strict";
(function (cw) {
  const main = document.querySelector("main");
  const trail = document.querySelector(".us-trail");
  const dialog = document.querySelector(".cw-view");
  const params = new URLSearchParams(location.search);
  const year = Number(params.get("year"));
  // Preserve bookmarks to the former 1990 campaign card.
  if (!year && params.get("period") === "desert-shield") {
    location.replace("desert-shield-storm.html#desert-shield");
    return;
  }
  const {early,late,drawdown,gwot} = cw.eras;
  const requested = Object.hasOwn(cw.eras,params.get("era")) ? cw.eras[params.get("era")] : early;
  const periodAt = y => {
    const matches = cw.periods.filter(p => y >= p.start && y <= p.end);
    return matches.find(p => cw.eraOf(p) === requested) || matches[0];
  };
  const period = periodAt(year) || cw.periods.find(p => p.key === params.get("period"));
  const era = period ? cw.eraOf(period) : requested;
  const periods = cw.periodsFor(era);
  const rows = cw.recordsIn(era);
  const range = (a,b) => Array.from({length:b-a+1},(_,i) => i+a);
  const esc = s => String(s).replaceAll("&","&amp;").replaceAll('"',"&quot;").replaceAll("<","&lt;").replaceAll(">","&gt;");
  const components = y => ({ra:"Regular Army",ng:"Army National Guard",usar:y < 1948 ? "Organized Reserves" : y < 1952 ? "Organized Reserve Corps" : "Army Reserve"});
  const span = p => p.start === p.end ? String(p.start) : `${p.start}–${p.end}`;
  const stamp = (y,book=era) => y !== 2001 ? String(y) : book === gwot ? "31 Dec 2001" : "10 Sep 2001";
  const url = (y,slug,book=era) => {
    const scope = book === gwot ? "era=gwot&amp;" : book === drawdown && y >= drawdown.start ? "era=drawdown&amp;" : "";
    return `cold-war.html?${scope}year=${y}${slug ? "&amp;unit="+slug : ""}`;
  };
  const periodUrl = p => "cold-war.html?period=" + p.key;
  const slug = cw.slug;
  const timelinePath = era => era.home + (era.home.includes("?") ? "&" : "?") + "unit=";
  const timelineUrl = (r,scope=era) => timelinePath(scope) + slug(r);
  const at = (r,y) => y >= r.from && y <= r.to;
  const annual = y => rows.filter(r => at(r,y));
  const sort = (a,b) => Number(!!cw.division(b))-Number(!!cw.division(a)) || a.name.localeCompare(b.name,"en",{numeric:true});
  const dates = p => range(p.start,p.end).map(y=>`<a ${y === year ? 'aria-current="page"' : ""} href="${url(y)}">${stamp(y)}</a>`).join("");
  const periodSources = p => [p.source,...(p.related || [])];
  function changeover(unit) {
    const other = era === gwot ? drawdown : gwot;
    if (unit && !cw.recordsIn(other).some(r=>at(r,2001) && slug(r)===slug(unit))) return "";
    const label = other === drawdown ? "10 September 2001 · Prewar MTOE" : "31 December 2001 · Global War on Terror";
    return `<a href="${url(2001,unit && slug(unit),other)}">${label} →</a>`;
  }
  const flag = y => `<img class="flag" alt="${y < 1959 ? 48 : y === 1959 ? 49 : 50}-star United States flag" src="${cw.flag(y)}">`;
  const ref = ([label,href]) => `<a href="${esc(href)}">${esc(label)}</a>`;
  const notes = (refs,copy="") => `<details class="sources"><summary>Organization and sources</summary>${copy}<ul>${refs.map(s=>`<li>${ref(s)}</li>`).join("")}</ul></details>`;
  const titles = {triangular:"Regimental organization",combat:"Combat commands",pentomic:"Pentomic organization",road:"ROAD organization",training:"Training organization",
    division86:"Modernized heavy division",airborne:"Airborne division",airassault:"Air assault division",light:"Light infantry division",
    testbed:"High Technology Test Bed",motorized:"Motorized division",standard:"Standard infantry division",mixed:"Mixed armor, mechanized and air assault",
    cadre:"Zero-strength headquarters",exercise:"Exercise division",institutional:"Institutional training",
    trainingSupport:"Training support",modular:"Modular division",forceXXI:"Force XXI heavy division"};
  function heading(title, label, copy, icon) {
    document.title = title + " · " + (year && !title.startsWith(stamp(year)) ? stamp(year) + " · " : "") + "U.S. Army";
    return `<header class="us-heading"><div><p class="dates">${label}</p><h1>${title}</h1>${copy ? `<p>${copy}</p>` : ""}</div>${icon}</header>`;
  }
  function crumb(label,href) {
    trail.insertAdjacentHTML("beforeend",`<a href="${href}">${label}</a>`);
  }
  function divisionTable(first,last) {
    const years = range(first,last);
    const headings = years.map(y=>`<th scope="col"><a href="${url(y)}" aria-label="${stamp(y)}">${y}</a></th>`).join("");
    const totals = Object.entries(components(drawdown.end)).map(([key,label])=>{
      const cells = years.map(y=>{
        const count = annual(y).filter(r=>r.component===key && cw.division(r) && !r.cadre).length;
        return `<td><a href="${url(y)}#${key}" aria-label="${label}, ${stamp(y)}, ${count} divisions"
          style="--strength:${100*count/18}%">${count}</a></td>`;
      }).join("");
      return `<tr><th scope="row">${label}</th>${cells}</tr>`;
    }).join("");
    return `<table aria-label="Divisions by component, ${first}–${stamp(last)}"><thead><tr><th scope="col">Component</th>${headings}</tr></thead>
      <tbody>${totals}</tbody></table>`;
  }
  function drawdownComparison() {
    const station = (id,y)=>{
      const unit = annual(y).find(r=>cw.division(r) && r.id===id);
      return `<a href="${url(y,slug(unit))}">
        ${cw.symbol(unit,y,unit.name,cw.base(unit),"division")}
        <span><b>${y}</b>${unit.name}</span></a>`;
    };
    const stations = drawdown.reflagging.map(([post,before,after])=>
      `<article class="era"><h3>${post}</h3>${station(before,1995)}${station(after,1996)}</article>`).join("");
    return `<section class="drawdown"><h2>Divisions by component</h2>
      <p>Choose a number to see the units. The counts cover each December through 2000 and 10 September 2001.</p>
      <div class="division-tables">${divisionTable(1990,1996)}${divisionTable(1997,2001)}</div>
      <p class="scope">The active count excludes the 2nd Armored Division’s zero-strength headquarters in 1991 and headquarters that supervised Guard brigades. Reserve counts include training and exercise divisions.</p>
      <h2>Changing division flags</h2>
      <p>Compare the division headquarters at each station before and after the 1996 reflagging.</p>
      <div class="stations">${stations}</div></section>`;
  }
  function overview() {
    const cards = periods.map(p => {
      const r = annual(p.end).find(r=>cw.division(r) && r.id === p.icon);
      return `<article class="era">
        <a class="era-main" href="${periodUrl(p)}">
          ${cw.symbol(r,p.end,r.name,cw.base(r),"division")}
          <div><small>${span(p)}</small><h2>${p.title}</h2><p>${p.lead}</p></div>
        </a><nav class="year-links" aria-label="${p.title} years">${dates(p)}</nav></article>`;
    }).join("");
    const example = rows.find(r=>r.id===era.example && cw.division(r));
    const comparison = era.comparisons?.map(([y,label])=>{
      const r = annual(y).find(r=>slug(r)===slug(example));
      return `<a href="${url(y,slug(r))}">${cw.symbol(r,y,r.name,cw.base(r),"division")}<span><b>${stamp(y)} · ${r.station.split(",")[0]}</b>${label}</span></a>`;
    }).join("");
    const options = Object.entries(components(era.end)).map(([key,label])=>{
      const units = new Map(rows.filter(r=>r.component===key).sort(sort).map(r=>[slug(r),r]));
      return `<optgroup label="${label}">${[...units].map(([id,r])=>`<option value="${id}" ${id===slug(example) ? "selected":""}>${esc(r.name)}</option>`).join("")}</optgroup>`;
    }).join("");
    const finder = `<section class="era finder">
      <div><h2>Follow a unit</h2><p>Compare stations and organizations across the years.</p></div>
      <div class="us-controls"><select aria-label="Unit to follow">${options}</select>
      <a href="${timelineUrl(example)}">View timeline →</a></div></section>`;
    const boundary = era === drawdown || era === gwot ? `<nav class="shortcuts" aria-label="September 2001">
      <a href="${url(2001,null,drawdown)}">10 September 2001 · Home Station MTOE</a>
      <a href="cold-war.html?period=opening-campaigns">11 September 2001 · Start of GWOT →</a></nav>` : "";
    main.innerHTML = heading(era.title,"United States · "+span(era),era.lead + " Choose a period or go straight to a year.",flag(era.end)) + boundary +
      `<section class="eras">${cards}${finder}</section>
      ${era === drawdown ? drawdownComparison() : `<section class="compare"><h2>Follow the ${example.name}</h2><div>${comparison}</div></section>`}
      <p class="scope">Each year groups units by component and station. ${era.scope} Detached formations have their own entries where the records identify them.</p>` +
      notes(periods.flatMap(periodSources).concat([["Smithsonian · U.S. flag designs","https://access.si.edu/spotlight/flag-day/flag-facts?page=1"]]));
    const select = main.querySelector(".finder select");
    const update = () => { main.querySelector(".finder a").href = timelinePath(era) + select.value; };
    select.addEventListener("change",update);
    window.addEventListener("pageshow",update);
  }
  function timeline(r) {
    const records = rows.filter(v=>slug(v)===slug(r)).sort((a,b)=>a.from-b.from);
    const sections = [];
    for (const row of records) {
      for (const y of range(Math.max(era.start,row.from), Math.min(era.end,row.to))) {
        const type = cw.division(row) ? titles[cw.structure(row,y)] : "";
        const last = sections.at(-1);
        if (last && last.row === row && last.type === type) last.end = y;
        else sections.push({row, type, start:y, end:y});
      }
    }
    const cards = sections.map(({row,type,start,end})=>{
      const years = range(start,end).map(y=>`<a href="${url(y,slug(row))}">${stamp(y)}</a>`).join("");
      const label = start === end ? stamp(start) : stamp(start) + "–" + stamp(end);
      return `<article class="era">${cw.symbol(row,end,row.name,cw.base(row))}<div>
        <small>${label} · ${row.station}</small><h2>${row.name}${type ? " · "+type : ""}</h2>
        <p>${row.note || ""}</p><nav class="year-links" aria-label="Charts for ${label}">${years}</nav>
        </div></article>`;
    }).join("");
    const continuation = Object.values(cw.eras)
      .filter(other=>other !== era && cw.recordsIn(other).some(v=>slug(v)===slug(r)))
      .map(other=>`<a href="${timelineUrl(r,other)}">${other.title} · ${span(other)}</a>`).join("");
    main.innerHTML = heading(r.name,components(era.end)[r.component]+" · "+span(era),
      "Select a year for the unit chart and sources. " + era.scope + " Gaps can reflect inactive years or missing records.",flag(records.at(-1).to)) +
      `<section class="timeline">${cards}</section><nav class="shortcuts"><a href="${era.home}">← All ${era.title} periods</a>${continuation}</nav>`;
  }
  function neighbors(list,current,label,href) {
    const i = list.indexOf(current);
    const prev = list[i-1], next = list[i+1];
    return `<nav class="adjacent" aria-label="Adjacent records">
      ${prev ? `<a href="${href(prev)}">← ${label(prev)}</a>` : "<span></span>"}
      ${next ? `<a href="${href(next)}">${label(next)} →</a>` : ""}</nav>`;
  }
  function periodIndex(p) {
    const responder = annual(p.start).find(r=>r.response?.year===p.start);
    const opening = responder ? `<article class="era">
        <a class="era-main" href="${url(p.start,slug(responder))}#september-response">
          ${cw.symbol(responder,p.start,responder.name,cw.base(responder))}
          <div><small>${responder.response.title}</small><h2>42nd Infantry Division</h2>
            <p>Four New York National Guard battalions responded to the World Trade Center attacks. Open the division chart to see the units involved.</p></div>
        </a></article>` : "";
    const cards = range(p.start,p.end).map(y=>{
      const units = annual(y);
      const counts = Object.entries(components(y)).map(([k,label])=>`<span>${label} <b>${units.filter(r=>r.component===k).length}</b></span>`).join("");
      return `<a class="year-card" href="${url(y)}"><div><strong>${stamp(y)}</strong>${flag(y)}</div>${counts}</a>`;
    }).join("");
    main.innerHTML = heading(p.title, span(p),p.focus,flag(p.start)) + opening +
      `<h2>Annual unit charts</h2><p class="hint">Numbers count the formations indexed here for each component.</p>
      <div class="year-cards">${cards}</div>` +
      neighbors(cw.periods,p,v=>v.title,periodUrl) + notes(periodSources(p));
  }
  function yearPage(p) {
    const units = annual(year).sort(sort);
    const labels = components(year);
    const jump = Object.entries(labels).map(([key,label])=>`<a href="#${key}">${label}</a>`).join("");
    const index = Object.entries(labels).map(([k,label])=>{
      const cards = units.filter(r=>r.component===k).map(r=>{
        const group = cw.division(r) ? titles[cw.structure(r,year)] : "";
        const units = cw.roster(r,year).flatMap(([,names])=>names);
        const shorthand = units.map(name=>name.replace(/^(\d+)(?:st|nd|rd|th) (?:Battalion|Squadron), (\d+)(?:st|nd|rd|th).*/, "$1-$2")).filter((s,i)=>s!==units[i]);
        const search = [r.name,r.station,r.id || "",group,...units,...shorthand].join(" ");
        return `<a class="us-card" href="${url(year,slug(r))}" data-search="${esc(search)}">
          ${cw.symbol(r,year,r.name,cw.base(r))}
          <span class="us-copy"><strong>${r.name}</strong><span>${r.station}</span>${group ? `<small>${group}</small>`:""}</span></a>`;
      }).join("");
      return `<section class="component" id="${k}"><h2>${label} <small></small><a href="#us-record">↑ Top</a></h2><div class="us-cards">${cards}</div></section>`;
    }).join("");
    const archive = year>=1960 && year<=1969 ? "1960s" : year>=1973 && year<=1979 ? "1970s" : year===1989 ? "1980s" : "";
    const model = archive ? `<a href="us-orders.html?era=${archive}&amp;year=${year}">Home Station MTOE · ${year}</a>` : "";
    const dated = cw.archives.filter(d=>year>=d[4] && year<=d[5]);
    const boards = dated.length ? `<details class="sources"><summary>Dated division charts · ${dated.length}</summary>
      <p>These charts show the formations at their stated dates, including units that deployed later in the year.</p>
      <ul>${dated.map(([name,file,,date])=>`<li><a href="US%20Divisions/${file}">${name} · ${date}</a></li>`).join("")}</ul></details>` : "";
    const title = year === 2001 && era === drawdown ? "10 Sep 2001 · Home Station MTOE" : stamp(year)+" · "+p.title;
    const sequence = [...range(early.start,2000),"prewar","year-end",...range(2002,gwot.end)];
    const current = year === 2001 ? (era === drawdown ? "prewar" : "year-end") : year;
    const adjacent = neighbors(sequence,current,n=>n==="prewar" ? stamp(2001,drawdown) : n==="year-end" ? stamp(2001,gwot) : n,
      n=>n==="prewar" ? url(2001,null,drawdown) : n==="year-end" ? url(2001,null,gwot) : url(n));
    main.innerHTML = heading(title,era.title+" · " + span(p),"Choose a unit to see its station, organization and company diagrams.",flag(year)) +
      `<nav class="year-links" aria-label="Years in this period">${dates(p)}</nav>
      <p class="scope">${era.scope} Unit notes identify moves and dated exceptions. Coverage includes selected independent and support units.</p>
      <nav class="shortcuts">${jump}${model}${year === 1990 || year === 1991 ? '<a href="desert-shield-storm.html">Desert Shield / Desert Storm →</a>' : ""}${year === 2001 ? changeover() : ""}</nav>
      <div class="us-controls"><input type="search" aria-label="Find units and stations" placeholder="Find a unit, station or regiment" autocomplete="off"><output aria-live="polite"></output></div>
      ${boards}${index}` + adjacent + notes(periodSources(p));
    const input = main.querySelector("input");
    const normalize = s => s.toLowerCase().normalize("NFD").replace(/\p{M}/gu,"").trim();
    function filter() {
      const words = normalize(input.value).split(/\s+/);
      const match = words.map(word=>/^\d+(?:st|nd|rd|th|-\d+|id|ad|cd)$/.test(word) ?
        new RegExp("\\b"+word+"\\b") : word);
      let total = 0;
      for (const group of main.querySelectorAll(".component")) {
        let visible = 0;
        for (const card of group.querySelectorAll("[data-search]")) {
          const haystack = normalize(card.dataset.search);
          card.hidden = !match.every(w=>typeof w === "string" ? haystack.includes(w) : w.test(haystack));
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
    const years = range(era.start,era.end).filter(y=>rows.some(v=>at(v,y) && slug(v)===slug(r)));
    const yearsNav = years.map(y=>`<a href="${url(y,slug(r))}" ${year===y ? 'aria-current="page"':""}>${stamp(y)}</a>`).join("");
    const popup = (html,label,body) => {
      const id = buttons.push([label,body])-1;
      return `<button type="button" aria-haspopup="dialog" data-view="${id}">${html}</button>`;
    };
    function company(c,parent) {
      const icon = cw.marker(r,year,"company",c.role,c.tag,cw.parentNumber(parent));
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
        const description = n.team ? icon + `<strong>${n.name}<small>${n.name.includes(n.team) ? "" : n.team+" · "}Model battalions and companies</small></strong>` : label;
        return `<details class="regiment" ${open ? "open" : ""}><summary>${description}<span>View companies</span></summary>
          <div class="branches">${n.children.map(child=>tile(child,n.name)).join("")}</div></details>`;
      }
      const direct = n.level === "company" && n.children.length === 1 && n.name === n.children[0].name;
      const top = direct ? company(n.children[0],r.name) : popup(label,title,()=>`<div class="enlarged">${icon}</div>`);
      return `<article class="branch">${top}${direct ? "" : `<div>${n.children.map(c=>company(c,title)).join("")}</div>`}</article>`;
    }
    const groupId = (label,i) => label===r.response?.title ? "september-response" : "group-"+i;
    const sections = models.map(([label,units],i)=>{
      const model = units[0].model;
      const contents = units.map(n=>tile(n)).join("");
      const event = label===r.response?.title ? '<p class="scope">These four battalions provided immediate assistance at the World Trade Center. The company diagrams show their typical organization. Only part of each unit may have responded.</p>' : "";
      return `<section class="unit-section" id="${groupId(label,i)}"><h2>${label}${model ? '<small>Model</small>' : ""}</h2>${event}
        <div class="branches">${contents}</div></section>`;
    }).join("");
    const history = [...linked].sort((a,b)=>a-b).map(n=>`<a href="US%20Infantry%20Regiments/${n}RGT_timeline.html">${cw.ordinal(n)} Infantry</a>`).join("");
    const direct = record ? `<a href="US%20Divisions/${record[1]}">Division chart · ${record[3]}</a>` : "";
    const mainIcon = cw.symbol(r,year,r.name,cw.base(r));
    const refs = era !== early ? [...r.sources,...periodSources(period),...(year >= 1997 ? cw.modernSources : cw.lateSources)] : [...r.sources,period.source,
      ["Army Lineage Series · Battle groups and infantry battalions","https://history.army.mil/portals/143/Images/Publications/catalog/60-3-1.pdf#page=107"],
      ["U.S. Army · 1951 infantry battalion","https://www.armyupress.army.mil/Portals/7/educational-services/staff-rides/2_The_Lost_Patrol_Readings_Exportable.pdf#page=31"],
      ["Army Lineage Series · The ROAD rifle company","https://history.army.mil/portals/143/Images/Publications/catalog/60-3-1.pdf#page=118"]];
    if (record) refs.unshift([`${r.name} · ${record[3]}`,"US%20Divisions/"+record[1]]);
    if (mix?.source) refs.unshift(mix.source);
    if (r.id === "12ID") refs.push(["Philippine Scouts Heritage Society · 12th Division insignia","https://www.philippinescouts.org/the-scouts/insignia-symbols/44th-infantry-ps-insignia"]);
    const chartLabel = cw.division(r) ? " · "+titles[cw.structure(r,year)] : "";
    const nav = models.map(([name],i)=>`<a href="#${groupId(name,i)}">${name}</a>`).join("");
    main.innerHTML = heading(r.name,`${stamp(year)} · ${components(year)[r.component]}${chartLabel}`,r.station,
      popup(mainIcon,r.name,()=>`<div class="enlarged">${mainIcon}</div>`)) +
      `<p class="unit-note">${r.note || ""}</p>${direct}
       <div class="shortcuts">${years.length>1 ? `<a href="${timelineUrl(r)}">Follow this unit over time →</a>
         <details><summary>Change year</summary><nav class="year-links">${yearsNav}</nav></details>` : ""}${year === 2001 ? changeover(r) : ""}</div>
       ${mixChart}
       <p class="scope">Select a company, troop or battery to enlarge its diagram. Named units follow the cited rosters and may cover only part of the formation. ${record && cw.companyCards[record[1]] ? "Company diagrams come from the dated division chart." : "Model sections and company diagrams illustrate typical organizations."}</p>
       <nav class="shortcuts">${nav}</nav><div class="chart">${sections}</div>
       ${history ? `<h2>Regimental histories</h2><nav class="shortcuts">${history}</nav>` : ""}` +
       notes([...new Map(refs.map(s=>[s[1],s])).values()], "<p>Station records and published tables can represent different dates within a year. A timeline records a parent assignment. It does not establish each detachment’s location. Silhouettes come from Unit Markers. Vehicle variants and crews are illustrative.</p>" +
         (year >= 1997 ? "<p>Brigade and company models illustrate common organizations. A named brigade can have modeled subordinate units. Conversions took place at different times, and equipment shown represents its vehicle family.</p>" :
          era === drawdown ? "<p>Company diagrams illustrate the Army of Excellence tables in use during the drawdown. Equipment and organization varied as formations reorganized.</p>" :
          era === late ? "<p>Model companies use representative tables. Heavy units began changing organization in the 1980s, and individual units converted at different times. Dated charts take precedence where available.</p>" : "")) +
       `<a href="${url(year)}#${r.component}">← ${components(year)[r.component]} · ${stamp(year)}</a>`;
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
  const selected = rows.find(r=>slug(r)===params.get("unit"));
  if (period || selected) crumb(era.title,era.home);
  if (periodAt(year)) {
    crumb(period.title,periodUrl(period));
    const r = annual(year).find(r=>slug(r) === params.get("unit"));
    if (r) {
      crumb(stamp(year),url(year));
      unitPage(r);
    } else yearPage(period);
  } else if (selected) timeline(selected);
  else if (period) periodIndex(period);
  else overview();
})(window.coldWar);
