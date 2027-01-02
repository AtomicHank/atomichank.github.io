"use strict";
(()=>{
  const el=id=>document.getElementById(id);
  const params=new URLSearchParams(location.search);
  const slug=document.querySelector("main").dataset.country;
  const country=document.querySelector(".trail a:nth-child(2)").textContent;
  const catalog=JSON.parse(el("period-data").textContent);
  const ids=Object.keys(catalog);
  const phase=ids.includes(params.get("period"))?params.get("period"):ids[0];
  const [from,to,ex,file,changes]=catalog[phase];
  const dates=from===to?String(from):`${from}–${to}`;
  const home="?period="+phase;
  const flagFor=(y,record)=>{
    // A unit in foreign service can carry a different flag from its home territory.
    if(slug==="somalia"&&record?.affiliation==="british"&&y>=1903&&y<1960)
      return "../flags/somalia-"+(y<1950?"1903":y<1952?"1950":"1952")+".svg";
    if(record?.affiliation==="us"&&["haiti","cuba","dominican-republic","panama","nicaragua","grenada"].includes(slug))
      return "../flags/united-states"+(y<1908?"-45.svg":y<1912?"-46.svg":y<1959?"-48.svg":y===1959?"-49.svg":".png");
    const serviceFlag={
      egyptian:"egypt-union",federation:"west-indies-1958",usww2:"united-states-48",nz:"new-zealand-national",
      usaustralia:"australia-national",australia:"australia-national",india:"india-national",
      jp:"japan-imperial",japan:"japan-imperial",indonesia:"indonesia-national",un:"western-sahara-un",
      aden:y>=1937&&y<1963?"yemen-aden":"uk-union",pdry:"yemen-south",yar:"yemen-north",
      rus:"russia",roc:"china-roc",
      ma:"morocco-national",mr:"mauritania-1959",polisario:"western-sahara-national",
      minurso:"western-sahara-un",anyany:"south-sudan-anyanya",
      splm:y<1995?"south-sudan-spla-1983":y===1995?"south-sudan-spla-1995":"sudan-spla",
      be:"belgium-national","free-france":"france-free",vichy:"france",
      pt:y<1910?"portugal-kingdom":"portugal-national",paigc:"guinea-bissau-paigc",
      mpla:"angola-mpla",fnla:"angola-fnla",unita:"angola-unita",
      frelimo:"mozambique-frelimo",renamo:"mozambique-renamo",
      de:"tanzania-german",tanganyika:"tanzania-1961",sa:y<1928?"south-africa-1912":"south-africa-1928",
      swapo:"namibia-swapo",zanla:"zimbabwe-zanla",zipra:"zimbabwe-zipra",spla:"sudan-spla",
      ethiopia:y<1974?"ethiopia-1914":y<1975?"ethiopia-1974":y<1987?"ethiopia-1975":"ethiopia-1987",
      elf:"eritrea-1952",eplf:"eritrea-eplf",dervish:"somalia-dervish",
      somaliland:y<1996?"somalia-1991":"somalia-somaliland",
      biafra:"nigeria-biafra",northern:"nigeria-north",southern:"nigeria-south",
      fr:"france",tr:"turkey-ottoman",it:y<1946?"italy-savoy":"somalia-1946",
      es:y<1931?"spain-royal":y<1936?"spain-2nd":y<1939?"spain-nationalist":"spain-franco",
      british:slug==="myanmar"&&y===1942?"myanmar-1941":"uk-union",
      bda:"japan-imperial",
      bna:"myanmar-1943",taliban:"afghanistan-1997",abu:"united-arab-emirates-abu",
      dubai:"united-arab-emirates-dubai",ras:"united-arab-emirates-ras"
    }[record?.affiliation];
    if(serviceFlag)return "../flags/"+serviceFlag+".svg";
    // Optional keys in a period's fifth field are the first years of successive flags.
    if(changes){
      let name=file;
      for(const start of Object.keys(changes))if(y>=Number(start))name=changes[start];
      return "../flags/"+name;
    }
    if(slug==="guyana"&&y>=1955&&y<1966)return "../flags/guyana-1955.svg";
    if(slug==="venezuela")return "../flags/venezuela-"+(y<1905?1863:y<1930?1905:1930)+".svg";
    if(slug==="peru"&&y<1950)return "../flags/peru-1884.svg";
    if(slug==="sri-lanka"&&y>=1951&&y<1972)return "../flags/sri-lanka-1951.svg";
    if(slug==="malaysia"&&y<1950)return "../flags/malaysia-1896.svg";
    if(slug==="north-korea")return "../flags/north-korea-"+(y<1948?1946:y<1992?1948:1992)+".svg";
    if(slug==="south-korea")return "../flags/south-korea-"+(y<1948?1945:y<=1949?1948:y<1984?1949:y<1997?1984:1997)+".svg";
    if(slug==="singapore"&&y<1965){
      if(y>=1963)return "../flags/malaysia-national.svg";
      if(y>=1959)return "../flags/singapore-national.svg";
      return "../flags/singapore-"+(y<1904?1874:y<1925?1904:y<1946?1925:y<1952?1946:1952)+".svg";
    }
    if(slug==="philippines"){
      if(record?.affiliation==="us")return "../flags/united-states-48.svg";
      if(phase==="insular")return "../flags/united-states-"+(y<1908?45:y<1912?46:48)+".svg";
      if(phase==="commonwealth"&&y===1935)return "../flags/philippines-1919.svg";
      if(phase==="republic"&&y>=1998)return "../flags/philippines-national.svg";
    }
    if(slug==="andorra"&&y>=1939&&y<1949)return "../flags/andorra-1939.svg";
    if(slug==="liechtenstein"&&y>=1937)return "../flags/liechtenstein-national.svg";
    if(slug==="chile"&&y>=1912)return "../flags/chile-national.svg";
    if(slug==="brazil"&&y<1992)return "../flags/brazil-"+(y<1960?1889:y<1968?1960:1968)+".svg";
    if(slug==="south-africa"){
      if(record?.affiliation)return "../flags/south-africa-"+record.affiliation+".svg";
      if(y>=1910&&y<1994)return "../flags/south-africa-"+(y<1912?1910:y<1928?1912:1928)+".svg";
    }
    if(slug==="iceland"&&record?.affiliation==="us")return "../flags/united-states-48.svg";
    if(slug==="bosnia-and-herzegovina"){
      if(record?.affiliation)return "../flags/"+slug+"-"+record.affiliation+".svg";
      if(y<1998)return "../flags/bosnia-and-herzegovina-1992.svg";
    }
    if(slug==="north-macedonia"&&y>=1995)return "../flags/north-macedonia-national.svg";
    if(slug==="albania"){
      if(y===1916)return "../flags/albania-korce.svg";
      if(y>=1914&&y<1920)return "../flags/albania-1914.svg";
      if(y>=1920&&y<1925)return "../flags/albania-1920.svg";
      if(y>=1925&&y<1928)return "../flags/albania-1925.svg";
      if(y===1943)return "../flags/albania-1943.svg";
    }
    if(slug==="belarus"&&y<1995)return "../flags/belarus-1918.svg";
    if(slug==="montenegro"&&y<1905)return "../flags/montenegro-1860.svg";
    if(slug==="serbia"&&record?.affiliation==="partisans")return "../flags/serbia-partisans.svg";
    if(slug==="malta"&&y>=1923&&y<1943)return "../flags/malta-1923.svg";
    if(slug==="malta"&&y>=1943&&y<1964)return "../flags/malta-1943.svg";
    if(slug==="greece"){
      if(y>=1970&&y<=1974)return "../flags/greece-1970.svg";
      if(y>=1924&&y<1935||y>=1941&&y<=1944||y>=1975&&y<1979)return "../flags/greece-land.svg";
      if(y<1970)return "../flags/greece-royal.svg";
    }
    if(slug==="hungary"&&y>=1949&&y<=1956)return "../flags/hungary-1949.svg";
    if(slug==="canada"&&phase==="cold-war"&&y<1965)return "../flags/canada-red-ensign.svg";
    if(slug==="australia"&&phase==="federation"&&y>=1909)return "../flags/australia-national.svg";
    if(slug==="syria"&&phase==="assad"&&y>=1980)return "../flags/egypt-union.svg";
    if(slug==="egypt"&&phase==="october-war"&&y>=1984)return "../flags/egypt-national.svg";
    return "../flags/"+file;
  };
  const esc=s=>String(s??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
  const nav=(href,label,on=false)=>`<a href="${esc(href.startsWith("?year=")?home+"&"+href.slice(1):href)}"${on?' aria-current="page"':""}>${esc(label)}</a>`;
  const path=d=>`${home}&year=${d.year}&unit=${d.id}`;
  const all=window.Century.data.filter(d=>d.period===phase).sort((a,b)=>a.year-b.year);
  const byYear=new Map();
  for(const d of all){
    if(!byYear.has(d.year))byYear.set(d.year,[]);
    byYear.get(d.year).push(d);
  }
  const periods=new Map([...byYear].map(([year,records])=>[year,{label:String(year),title:ex,flag:flagFor(year),records}]));
  const year=Number(params.get("year"));
  const kinds={
    police:["Police"],rescue:["Civil protection"],campaign:["Campaigns"],army:["Armies and army groups"],command:["Commands and corps"],hq:["Headquarters"],
    guards:["Guards"],inf:["Infantry"],cav:["Cavalry"],armor:["Armour"],mech:["Mechanised infantry"],
    motor:["Motorised infantry"],airborne:["Airborne forces"],marine:["Marines"],recon:["Reconnaissance"],
    art:["Artillery"],horseArt:["Horse artillery"],heavy:["Heavy artillery"],aa:["Air defence"],at:["Anti-tank"],
    mg:["Machine guns"],mortar:["Mortars"],pioneer:["Engineers"],train:["Transport and supply"],signal:["Signals"],
    medical:["Medical services"],navy:["Naval forces"],air:["Army aviation"],airforce:["Air forces"],support:["Support units"]
  };
  const pos=ids.indexOf(phase);
  const relative=i=>ids[i]?nav("?period="+ids[i],(i<pos?"← ":"")+catalog[ids[i]][2]+(i>pos?" →":"")):"";
  const origin=`../${slug}.html#${slug==="soviet-union"?"early-periods":phase}`;
  const service=["andorra","liechtenstein","monaco","san-marino","vatican-city"].includes(slug)||slug==="iceland"&&phase!=="world-war-ii"||slug==="kosovo"&&phase==="protection";
  const intro=service?"Choose a date to see the organisation, assigned duties and recorded strengths of the service.":"A dated order of battle shows which units served together. Company diagrams use the organisation of the arm and period where individual returns are incomplete.";
  el("phase").textContent=ex;
  el("phase").href=home;
  if(!byYear.has(year)){
    document.title=`${country} · ${ex} · ${dates}`;
    el("banner").innerHTML=`<div><span class="kicker">${esc(country)} · ${dates}</span><h1>${esc(ex)}</h1><p>${all.length===1?"Open the dated roster or search its units.":`Choose a year or search the ${all.length} rosters for a unit or station.`}</p></div><img src="${flagFor(to)}" alt="">`;
    const years=Array.from(byYear,([y,list])=>`<a class="year featured" href="${home}&amp;year=${y}"><img src="${flagFor(y)}" alt=""><strong>${y}</strong><span>${list.length===1?"1 roster":list.length+" rosters"}</span></a>`).join("");
    const link=d=>`<a class="formation" href="${esc(path(d))}"><img src="${flagFor(d.year,d)}" alt=""><div><small>${esc(d.date)} · ${esc(kinds[d.kind][0])}</small><h3>${esc(d.title)}</h3><p>${esc(d.station)}</p></div></a>`;
    el("years").innerHTML=`<h2>Orders of battle by year</h2><div class="annual">${years}</div>
      <div class="search-line"><h2>Formations and operations</h2><label>Find a formation or unit<input type="search" placeholder="Name, number or station" id="lookup"></label></div>
      <div class="formation-grid">${all.map(link).join("")}</div><p id="no-results" hidden>No matching formations.</p>`;
    const search=el("lookup");
    const clean=s=>s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f.’'\s-]+/g,"");
    const entries=all.map(d=>clean([d.year,d.title,d.station,d.number,...d.groups.flatMap(g=>[g.title,...g.units.flatMap(u=>[u.title,u.station,u.short,u.note])])].join(" ")));
    const links=el("years").querySelectorAll(".formation");
    search.addEventListener("input",()=>{
      const text=clean(search.value);
      let count=0;
      links.forEach((a,i)=>{a.hidden=!entries[i].includes(text);if(!a.hidden)count++});
      el("no-results").hidden=!!count;
    });
    el("overview").innerHTML=`<p>${intro} Each year card opens a documented snapshot. ${from<1900?"This series begins with the revolutionary army’s 1898 establishment.":"Dates cover the part of this period between 1900 and 2000."}</p>
      <p>${nav(origin,"Historical background")} · ${nav("../"+slug+".html","All periods for "+country)}</p>
      <nav class="links" aria-label="Other periods">${relative(pos-1)}${relative(pos+1)}</nav>`;
    return;
  }
  const period=periods.get(year),records=period.records,lookup=new Map(records.map(d=>[d.id,d]));
  const get=id=>lookup.get(id),current=get(params.get("unit"));
  const flag=flagFor(year,current);
  // Cross-link formations in the same return without conflating different campaigns.
  const matching=new Map();
  for(const d of records){
    for(const name of new Set([d.title,d.title.split(" · ")[0]])){
      const key=d.date+"/"+name;
      matching.set(key,matching.has(key)?null:d);
    }
  }
  const related=[];
  for(const d of records)for(const g of d.groups)for(const u of g.units){
    if(u.level!=="list"&&!u.detailLabel)continue;
    const match=matching.get(d.date+"/"+u.title);
    if(!match||match===d)continue;
    u.link=match.id;
    if(match===current)related.push(nav(path(d),d.title));
  }
  const titles=Object.fromEntries(records.map(d=>[d.id,d.title]));
  const hint=service?"Open the source notes for the scope of each diagram.":"Company and battery charts show typical organisation. Field strength and equipment could vary.";
  const note=service?"The diagrams summarise the dated records below. Symbols identify functions and the captions distinguish reported strengths from authorised numbers.":"Named units and attachments come from the sources below. Where a source stops at a regiment or battalion, the diagrams illustrate a typical establishment. Letters and numbers on modelled elements identify their positions. Figures and vehicles illustrate their roles.";
  const context={[year]:intro};
  const references=(d,cite)=>{for(const ref of window.Century.establishmentSources||[])cite(...ref)};
  window.FormationIndex={params,year,period,periods,country,slug,phase,ex,flag,flagFor,nav,esc,home,path,get,current,records,all,kinds,titles,
    hint,note,context,references,related:related.join(""),overview:intro,serviceProfiles:true,credits:`<p>${nav(origin,"Historical background and flag notes")}</p>`};
})();
