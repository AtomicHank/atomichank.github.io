"use strict";
// Render each annual record through its offline page scripts.
const fs=require("node:fs"),path=require("node:path"),vm=require("node:vm"),assert=require("node:assert/strict");
const dir=path.resolve(__dirname,"../milhist/unit_indexes/uk");
const read=name=>fs.readFileSync(path.resolve(dir,name),"utf8");
const countries=read("../united-kingdom.html");
const eras={"boer-war": [1899, 1902], "reforms": [1903, 1913], "world-war-i": [1914, 1918], "interwar": [1919, 1938], "world-war-ii": [1939, 1945], "cold-war": [1946, 1963], "professional-army": [1964, 1979], "late-cold-war": [1980, 1991], "post-cold-war": [1992, 2000], "iraq-afghanistan": [2001, 2014], "army-2020": [2015, 2020], "modern": [2021, 2026]};
let pages=0,companies=0,vessels=0;
const resources=new Set(),calendar=new Set();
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
  assert.ok(countries.includes('class="topic-card period-card" href="uk/'+era+'.html"'),era);
  assert.ok(countries.includes(`${start}–${end===2026?"present":end}`));
  const years=Array.from(home.matchAll(/<a class="year featured" href="(\?year=\d+)"><img src="([^"]+)".*?<strong>([^<]+)<\/strong><span>([^<]+)<\/span>/g),
    ([,href,src,label,title])=>({getAttribute:()=>href,querySelector:tag=>({textContent:tag==="strong"?label:title,getAttribute:()=>src})}));
  assert.deepEqual(years.map(y=>Number(y.getAttribute().slice(6))),Array.from({length:end-start+1},(_,i)=>start+i));
  const scripts=Array.from(home.matchAll(/<script src="([^"]+)"/g),([,file])=>new vm.Script(read(file),{filename:file}));
  const files=Array.from(home.matchAll(/<script src="([^"]+)"/g),m=>m[1]);
  const nodes={profiles:{},intro:{},notes:{},roster:{addEventListener(){}}};
  const ctx=vm.createContext({
    URLSearchParams,location:{search:""},document:{
      querySelectorAll:()=>years,querySelector:()=>({dataset:{era},textContent:era}),
      getElementById:id=>nodes[id],addEventListener(){}
    }
  });
  ctx.window=ctx;
  for(const s of scripts)s.runInContext(ctx);
  assert.equal(ctx.FormationIndex,undefined);
  const index=files.indexOf("directory.js");
  const army=start<1939?"UKArmyEarly":start===1939?"UKArmyWW2":"UKArmyLate";
  ctx.location.search="?year="+start;
  scripts[index].runInContext(ctx);
  const byYear=new Map(Array.from({length:end-start+1},(_,i)=>[start+i,ctx.FormationIndex.annual(start+i)]));
  const all=[...byYear.values()].flat();
  const targets=new Set(all.map(d=>d.year+"/"+d.id));
  assert.equal(targets.size,all.length);
  for(const year of byYear.keys())targets.add(String(year));
  checkLinks(home,targets,era);
  for(const [year,records] of byYear){
    calendar.add(year);
    assert.ok(records.length,year);
    for(const record of records){
      assert.ok(record.groups.every(g=>Array.isArray(g.units)&&g.units.length),year+"/"+record.id);
      if(record.parent)assert.ok(targets.has(year+"/"+record.parent),record.id+" missing parent "+record.parent);
    }
    assert.ok(records.some(d=>d.kind==="navy"),year+" has no naval record");
    if(year>=1912)assert.ok(targets.has(year+"/raf"),year+" has no flying service record");
    if(year===1916)assert.equal(records.find(d=>d.id==="jutland").groups.flatMap(g=>g.units).length,150);
  }
  // Load cached records for the year under test to avoid rebuilding the same lists for every card.
  for(const key of ["UKArmyEarly","UKArmyWW2","UKArmyLate","UKNavy","UKAir","UKExpeditions","UKHerrick"])ctx[key]=()=>[];
  for(const d of all){
    ctx[army]=y=>y===d.year?byYear.get(y):[];
    const key=d.year+"/"+d.id;
    assert.ok(d.date&&d.title&&d.groups.length&&d.sources.length,key);
    for(const [title,url] of d.sources)assert.ok(title&&(/^https?:/.test(url)||!url),key+" "+url);
    for(const node of Object.values(nodes))node.innerHTML="";
    ctx.location.search="?year="+d.year+"&unit="+d.id;
    for(let i=index;i<files.length;i++)if(!files[i].endsWith("cold-war-gallery.js"))scripts[i].runInContext(ctx);
    const {current,kinds,get,structure}=ctx.FormationIndex;
    assert.equal(current.id,d.id);
    assert.ok(kinds[d.kind],key);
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
      count+=cards.length;
    }
    assert.ok(!/japan-(army|chrysanthemum|ensign|gsdf)\.svg/.test(html),key);
    if(key==="1944/div3")assert.ok(html.includes("#uk-team10")&&html.includes("Support Company"));
    if(key==="1917/div1")assert.ok(html.includes("#uk-team10"));
    if(key==="2026/div3")assert.ok(html.includes("#uk-team8"));
    assert.equal((nodes.roster.innerHTML.match(/class="plate"/g)||[]).length,count,key);
    pages++;
    companies+=count;
  }
  console.log(era,all.length,"formation records");
}
assert.equal(calendar.size,128);
console.log(calendar.size+" years,",pages+" records,",companies+" company charts,",vessels+" vessel entries");
