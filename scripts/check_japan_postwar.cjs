"use strict";
// Render each annual record through its offline page scripts.
const fs=require("node:fs"),path=require("node:path"),vm=require("node:vm"),assert=require("node:assert/strict");
const dir=path.resolve(__dirname,"../milhist/unit_indexes/japan");
const read=name=>fs.readFileSync(path.resolve(dir,name),"utf8");
const countries=read("../japan.html");
const eras={postwar:[1945,1954],"cold-war":[1954,1991],"post-cold-war":[1991,2018],modern:[2018,2026]};
let pages=0,companies=0,vessels=0;
const resources=new Set(),unique=new Set(),calendar=new Set();
let distinctCharts=0;
function checkLinks(html,targets,id){
  const anchors=new Set(id.includes("/")?["notes","division"]:[]);
  for(const [,anchor] of html.matchAll(/ id="([^"]+)"/g)){
    assert.ok(!anchors.has(anchor),id+" duplicate "+anchor);
    anchors.add(anchor);
  }
  for(const [,url] of html.matchAll(/(?:href|src)="([^"]+)"/g)){
    if(/^https?:/.test(url))continue;
    if(url.startsWith("#"))assert.ok(anchors.has(url.slice(1)),id+" missing "+url);
    else if(url.startsWith("?")){
      const dst=new URL(url.replaceAll("&amp;","&"),"https://example.org/");
      const unit=dst.searchParams.get("unit")||dst.hash.slice(1);
      const year=dst.searchParams.get("year");
      assert.ok(unit?targets.has(year+"/"+unit):targets.has(year),id+" "+url);
    }else if(!resources.has(url)){
      const [file,anchor]=url.split("#");
      assert.ok(fs.existsSync(path.resolve(dir,file.split("?")[0])),url);
      if(anchor)assert.ok(read(file).includes(`id="${anchor}"`),url);
      resources.add(url);
    }
  }
}
for(const [era,[start,end]] of Object.entries(eras)){
  const home=read(era+".html");
  assert.ok(countries.includes('class="topic-card period-card" href="japan/'+era+'.html"'),era);
  assert.ok(countries.includes(`${start}–${end===2026?"present":end}`));
  const years=Array.from(home.matchAll(/<a class="year featured" href="(\?year=\d+)"><img src="([^"]+)".*?<strong>([^<]+)<\/strong><span>([^<]+)<\/span>/g),
    ([,href,src,label,title])=>({getAttribute:()=>href,querySelector:tag=>({textContent:tag==="strong"?label:title,getAttribute:()=>src})}));
  assert.deepEqual(years.map(y=>Number(y.getAttribute().slice(6))),Array.from({length:end-start+1},(_,i)=>start+i));
  const scripts=Array.from(home.matchAll(/<script src="([^"]+)"/g),([,file])=>new vm.Script(read(file),{filename:file}));
  const files=Array.from(home.matchAll(/<script src="([^"]+)"/g),m=>m[1]);
  const nodes={profiles:{},intro:{},notes:{},roster:{addEventListener(){}}};
  const ctx=vm.createContext({
    URLSearchParams,location:{search:""},document:{
      querySelectorAll:()=>years,querySelector:()=>({dataset:{era}}),
      getElementById:id=>nodes[id],addEventListener(){}
    }
  });
  ctx.window=ctx;
  for(const s of scripts)s.runInContext(ctx);
  assert.equal(ctx.FormationIndex,undefined);
  const index=files.indexOf("wwi.js");
  ctx.location.search="?year="+start+"&unit="+ctx.JapanPeriod.records(start)[0].id;
  scripts[index].runInContext(ctx);
  const {all}=ctx.FormationIndex;
  // Supply the annual records already loaded by the page for its individual chart checks.
  const byYear=new Map(years.map(y=>Number(y.getAttribute().slice(6))).map(y=>[y,all.filter(d=>d.year===y)]));
  const targets=new Set(all.map(d=>d.year+"/"+d.id));
  assert.equal(targets.size,all.length);
  for(const year of byYear.keys())targets.add(String(year));
  checkLinks(home,targets,era);
  const marks=new Map();
  for(const [year,records] of byYear){
    calendar.add(year);
    assert.ok(records.length,year);
    for(const record of records){
      assert.ok(record.groups.every(g=>Array.isArray(g.units)&&g.units.length),year+"/"+record.id);
      if(record.parent)assert.ok(targets.has(year+"/"+record.parent),record.id+" missing parent "+record.parent);
    }
    if(year>=1954)assert.ok(targets.has(year+"/sea-districts"));
    if(year>=1958)assert.ok(targets.has(year+"/air-rescue"));
    if(year>=1961)assert.ok(targets.has(year+"/sea-air"));
    if(year>=1983)assert.ok(targets.has(year+"/air-warning"));
    if(year<1950)assert.ok(records.every(d=>["navy","civil"].includes(d.kind)));
    if(year>=1962)for(let n=1;n<=13;n++)assert.ok(targets.has(year+"/div"+n));
  }
  // Each year and formation has already been loaded above. Only one annual
  // roster is needed for link and diagram validation within the year.
  let lastYear;

  let charts=0;
  for(const d of all){
    if(d.year!==lastYear){
      ctx.JapanPeriod.records=y=>d.year===y?byYear.get(y):[];
      lastYear=d.year;
    }
    const key=d.year+"/"+d.id;
    assert.ok(d.date&&d.title&&d.groups.length&&d.sources.length,key);
    for(const [title,url] of d.sources)assert.ok(title&&(/^https?:/.test(url)||!url),key+" "+url);
    for(const node of Object.values(nodes))node.innerHTML="";
    ctx.location.search="?year="+d.year+"&unit="+d.id;
    for(let i=index;i<files.length;i++)if(!files[i].endsWith("cold-war-gallery.js"))scripts[i].runInContext(ctx);
    const {current,kinds,symbol,get,structure}=ctx.FormationIndex;
    assert.equal(current.id,d.id);
    assert.ok(kinds[d.kind],key);
    const mark=d.year+"/"+symbol(d);
    assert.ok(!marks.has(mark),key+" duplicate symbol "+marks.get(mark));
    marks.set(mark,d.id);
    const html=Object.values(nodes).map(e=>e.innerHTML).join("");
    const invalid=html.search(/undefined|NaN|object Object/);
    if(invalid>=0)assert.fail(key+" invalid markup "+html.slice(invalid-50,invalid+60));
    checkLinks(html,targets,key);
    let count=0;
    for(const g of current.groups)for(const u of g.units){
      if(u.link)assert.ok(get(u.link),key+" missing "+u.link);
      if(u.level==="ship")vessels++;
      const s=structure(u),cards=[...s.attached,...s.battalions.flatMap(b=>b.children)];
      assert.equal(!!cards.length,!["list","ship"].includes(u.level),key+" "+u.title);
      for(const c of cards)assert.ok(c.note&&c.name,key+" "+u.title);
      if(u.title==="1st Infantry Regiment"&&d.id==="div1"){
        if(d.year===1954)assert.equal(s.battalions.length,3);
        if(d.year===1962||d.year===2026)assert.equal(s.battalions.length,0);
      }
      count+=cards.length;
    }
    assert.doesNotMatch(html,/japan-(army|chrysanthemum)\.svg|wartime establishments|224 men/);
    if(d.year<1954)assert.doesNotMatch(html,/japan-(ensign|gsdf)\.svg/);
    if(key==="2026/helo1")assert.ok(nodes.roster.innerHTML.includes("#jp-osprey"));
    if(key==="2026/space")assert.ok(html.includes("4th Space Operations Squadron"));
    if(key==="2026/div1")assert.ok(html.includes("#jp-team10")&&html.includes("#jp-m120"));
    if(key==="2026/joint")for(const id of ["gcc","sea-fleet","air-defense"])assert.ok(html.includes("unit="+id));
    assert.equal((nodes.roster.innerHTML.match(/class="plate"/g)||[]).length,count,key);
    if(!unique.has(key))distinctCharts+=count;
    unique.add(key);
    charts+=count;
  }
  console.log(era,all.length,"records,",charts,"charts");
  pages+=all.length;
  companies+=charts;
}
assert.equal(calendar.size,82);
console.log({pages,companies,vessels,calendarYears:calendar.size,distinctRecords:unique.size,distinctCharts});
