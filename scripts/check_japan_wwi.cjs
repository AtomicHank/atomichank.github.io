"use strict";
// Exercise every offline WWI chart and follow the internal links.
const fs=require("node:fs"),path=require("node:path"),vm=require("node:vm"),assert=require("node:assert/strict");
const dir=path.resolve(__dirname,"../milhist/unit_indexes/japan");
const read=file=>fs.readFileSync(path.resolve(dir,file),"utf8");
const home=read("wwi.html");
assert.match(read("../japan.html"),/<a class="topic-card period-card" href="japan\/wwi.html"/);
const scripts=Array.from(home.matchAll(/<script src="([^"]+)"/g),([,filename])=>({filename,script:new vm.Script(read(filename),{filename})}));
const start=scripts.findIndex(s=>s.filename==="wwi.js");
const periods=Array.from(home.matchAll(/<a class="year featured" href="(\?year=\d+)"><img src="([^"]+)".*?<strong>([^<]+)<\/strong><span>([^<]+)<\/span>/g),
  ([,href,src,text,title])=>({getAttribute:()=>href,querySelector:tag=>({textContent:tag==="strong"?text:title,getAttribute:()=>src})}));
assert.deepEqual(periods.map(p=>p.getAttribute()),["?year=1912","?year=1914","?year=1915","?year=1916","?year=1917","?year=1918"]);
const nodes={profiles:{},intro:{},notes:{},roster:{addEventListener(){}}};
global.window=global;
global.document={querySelectorAll:()=>periods,getElementById:id=>nodes[id],addEventListener(){}};
global.location={search:""};
for(const {script} of scripts)script.runInThisContext();
assert.equal(global.FormationIndex,undefined);
location.search="?year=1914";
scripts[start].script.runInThisContext();
const {all}=FormationIndex;
const key=d=>d.year+"/"+d.id;
const targets=new Set(all.map(key));
assert.equal(targets.size,all.length);
const resources=new Set();
let diagrams=0,links=0,ships=0;
function checkLinks(html,id,ids){
  for(const [,url] of html.matchAll(/(?:href|src)="([^"]+)"/g)){
    if(/^https?:/.test(url))continue;
    if(url.startsWith("#")){
      assert.ok(ids.has(url.slice(1)),id+" missing "+url);
    }else if(url.startsWith("?")){
      const q=new URL(url.replaceAll("&amp;","&"),"https://example.test/");
      const year=q.searchParams.get("year"),unit=q.searchParams.get("unit")||q.hash.slice(1)||"guards";
      assert.ok(targets.has(year+"/"+unit),id+" link "+url);
    }else if(!resources.has(url)){
      const [file,anchor]=url.split("#");
      assert.ok(fs.existsSync(path.resolve(dir,file)),url);
      if(anchor)assert.ok(read(file).includes(`id="${anchor}"`),url);
      resources.add(url);
    }
    links++;
  }
}
checkLinks(home,"home",new Set());
for(const period of periods){
  const year=Number(period.getAttribute().slice(6));
  const records=all.filter(d=>d.year===year);
  const units=JPDivisions(year).flatMap(d=>d.groups.flatMap(g=>g.units));
  const infantry=units.filter(u=>u.kind==="inf"&&u.level==="reg");
  assert.equal(new Set(infantry.map(u=>u.title)).size,year<1916?76:82);
  assert.ok(units.filter(u=>u.kind==="art"&&u.level==="reg").every(u=>u.guns===(year<1915?6:4)));
  const markers=new Map();
  const before=diagrams;
  for(const d of records){
    const id=key(d);
    assert.ok(d.date&&d.title&&d.groups.length&&d.sources.length,id);
    for(const [label,url] of d.sources)assert.ok(label&&/^https?:/.test(url),id+" "+label);
    location.search="?year="+year+"&unit="+d.id;
    for(const el of Object.values(nodes))el.innerHTML="";
    for(const {filename,script} of scripts.slice(start)){
      if(!filename.endsWith("cold-war-gallery.js"))script.runInThisContext();
    }
    const {current,kinds,symbol,get,structure}=FormationIndex;
    assert.equal(current.id,d.id);
    assert.ok(kinds[d.kind],id);
    const mark=symbol(current);
    assert.ok(!markers.has(mark),id+" duplicate symbol "+markers.get(mark));
    markers.set(mark,d.id);
    const html=Object.values(nodes).map(e=>e.innerHTML).join("");
    assert.ok(!/undefined|NaN|object Object/.test(html),id+" invalid markup");
    const ids=new Set(["notes","division"]);
    for(const [,anchor] of html.matchAll(/ id="([^"]+)"/g)){
      assert.ok(!ids.has(anchor),id+" duplicate "+anchor);
      ids.add(anchor);
    }
    checkLinks(html,id,ids);
    let count=0;
    for(const group of current.groups)for(const u of group.units){
      if(u.link)assert.ok(get(u.link),id+" missing "+u.link);
      if(u.level==="ship")ships++;
      const s=structure(u);
      const cards=[...s.attached,...s.battalions.flatMap(b=>b.children)];
      if(u.level==="reg"&&u.kind==="inf"){
        assert.equal(s.battalions.length,u.bns??3);
        for(const b of s.battalions)assert.equal(b.children.filter(c=>c.kind==="inf").length,4);
      }
      if(u.part===2)assert.deepEqual(cards.slice(1).map(c=>c.left),[5,6,7,8]);
      assert.equal(!!cards.length,!["list","ship"].includes(u.level),id+" "+u.title);
      for(const card of cards)assert.ok(card.name&&card.note,id+" "+u.title);
      count+=cards.length;
    }
    assert.equal((nodes.roster.innerHTML.match(/class="plate"/g)||[]).length,count,id);
    if(id==="1914/qingdao")assert.equal((html.match(/data-model="inf"/g)||[]).length,6*12+2*4);
    if(id==="1918/siberia")for(const n of [3,7,12])assert.ok(nodes.intro.innerHTML.includes("unit=div"+n));
    if(d.id==="malta")assert.equal((html.match(/class="ship"/g)||[]).length,year===1917?9:15);
    diagrams+=count;
  }
  console.log(year,records.length,"records,",diagrams-before,"diagrams");
}
console.log({records:all.length,diagrams,ships,links,resources:resources.size});
