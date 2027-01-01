"use strict";
// Run with node scripts/check_germany_empire.cjs. Use the page's own script order.
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),assert=require('node:assert/strict');
const base=path.resolve(__dirname,"../milhist/unit_indexes/germany");
const read=file=>fs.readFileSync(path.resolve(base,file),"utf8");
const page=read("second-reich.html");
const files=[...page.matchAll(/<script src="(.+?\.js)"/g)].map(m=>m[1]);
const codes=files.map(f=>new vm.Script(read(f),{filename:f}));
const idx=files.indexOf("empire-index.js");
const chart=files.indexOf("empire-chart.js");
global.window=global;
global.location={search:""};
const nodes={intro:{},roster:{addEventListener(){}},notes:{}};
global.document={getElementById:id=>nodes[id],addEventListener(){},
  createElement:()=>({getContext:()=>({measureText:s=>({width:String(s).length*20})})})};
codes.slice(0,idx+1).forEach(s=>s.runInThisContext());
const {all,periods}=DEIndex;
const key=d=>d.year+"/"+d.id;
const keys=new Set(all.map(key));
assert.equal(keys.size,all.length,"duplicate year and formation ID");
assert.ok(read("../germany.html").includes('href="germany/second-reich.html"'));
assert.equal(page.match(/class="year featured"/g).length,9);
for(const [,file] of page.matchAll(/(?:src|href)="([^"?]+)"/g)){
  if(!/^https?:/.test(file))assert.ok(fs.existsSync(path.resolve(base,file.split("#")[0])),file);
}
const people={linePeace:144,line14:275,jaeger14:274,foot:113};
const checked=new Set();
let plates=0,links=0;
for(const year of Object.keys(periods)){
  assert.ok(page.includes('href="?year='+year+'"'));
  location.search="?year="+year;
  codes[idx].runInThisContext();
  const {divisions,branch}=DEIndex;
  const before=plates;
  const markers=new Set();
  for(const d of divisions){
    const id=key(d);
    assert.match(d.id,/^[a-z0-9_-]+$/,id);
    const mark=[d.level||"division",d.code,d.mark,d.number].join("-");
    assert.ok(!markers.has(mark),id+" indistinguishable marker "+mark);
    markers.add(mark);
    assert.ok(d.sources.length&&d.date&&d.title&&d.groups.length,id);
    for(const group of d.groups){
      assert.ok(group.units.length,id+" "+group.title);
      for(const unit of group.units){
        assert.ok(unit.title&&branch[unit.kind],id+" "+unit.title+" "+unit.kind);
        assert.ok(!unit.level||["co","bn","reg"].includes(unit.level),id+" "+unit.level);
      }
    }
    DEIndex.current=d;
    for(const node of Object.values(nodes))node.innerHTML="";
    try{
      for(let i=idx+1;i<chart;i++)if(files[i]!=="empire-gallery.js")codes[i].runInThisContext();
      codes[chart].runInThisContext();
    }catch(ex){throw new Error(id+": "+ex.stack);}
    const roster=nodes.roster.innerHTML;
    const html=nodes.intro.innerHTML+roster+nodes.notes.innerHTML;
    assert.ok(!/\b(undefined|null|NaN|Infinity)\b|germany-1935|file:\/\/|1id\.png|KStN/.test(html),id+" invalid content");
    assert.ok(html.includes("german-empire.png"),id);
    const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
    const anchors=new Set(ids);
    assert.equal(ids.length,anchors.size,id+" duplicate anchor");
    anchors.add("notes");anchors.add("division");
    for(const [,symbol] of html.matchAll(/<use href="#([^"]+)"/g))assert.ok(anchors.has(symbol),id+" symbol "+symbol);
    for(const [,link] of html.matchAll(/<a href="([^"]+)"/g)){
      if(link.startsWith("https://")||link.startsWith("http://"))continue;
      if(link.startsWith("#"))assert.ok(anchors.has(link.slice(1)),id+" "+link);
      else{
        const url=new URL(link.replaceAll("&amp;","&"),"file:///second-reich.html");
        const yr=url.searchParams.get("year");
        assert.ok(periods[yr],id+" "+link);
        const command=url.searchParams.get("command");
        if(command)assert.ok(divisions.some(v=>[v.army,v.corps,v.command?.army,v.command?.corps].includes(command)),id+" "+command);
        const peer=url.searchParams.get("unit")||url.hash.slice(1);
        if(peer)assert.ok(keys.has(yr+"/"+peer),id+" "+link);
      }
      links++;
    }
    const counts={};
    for(const [,model,card] of roster.matchAll(/<article class="chart" data-model="([^"]+)">([\s\S]*?)<\/article>/g)){
      plates++;
      counts[model]=(counts[model]||0)+1;
      if(checked.has(model))continue;
      assert.ok(card.includes('aria-expanded="false"')&&card.includes('class="plate"'),id);
      if(people[model])assert.equal(card.split('data-man="1"').length-1,people[model],id+" "+model);
      if(model==="fieldAir"||model==="fortressAir")assert.equal(card.split('<use href="#biplane"').length-1,model==="fieldAir"?6:4);
      const gun=model.match(/^(maxim|haubitze|fk96|krupp)(\d+)$/);
      if(gun)assert.equal(card.split('<use href="#'+gun[1]+'"').length-1,+gun[2],id+" "+model);
      checked.add(model);
    }
    assert.ok(Object.keys(counts).length,id+" no diagrams");
    if(d.id==="19res"&&year==="1914"){
      const detached=roster.split("<h2>III Battalion, 79th Reserve Infantry Regiment</h2>")[1].split("</section>")[0];
      assert.ok(detached.includes("9th Rifle Company")&&detached.includes("12th Rifle Company")&&!detached.includes("1st Rifle Company"),id);
    }
    if(d.id==="1id"){
      if(year==="1914"){
        assert.equal(counts.line14,48);assert.equal(counts.maxim6,4);
        assert.ok(html.includes("unit=ak-i"));
      }
      if(year==="1918"){assert.equal(counts.line18,36);assert.equal(counts.maxim12,9);}
    }
    if(d.groups.some(g=>g.units.some(u=>u.halfBn)))assert.ok(html.includes("14th Rifle Company"),id);
  }
  console.log(year,divisions.length,"records,",plates-before,"diagrams");
  assert.ok(divisions.length>0,year);
}
for(const model of ["squadron","foot","linePeace","line14","line17","line18","maxim12","trench","haubitze4","fk966","fk964","fieldAir","fortressAir","searchlight","airship"])assert.ok(checked.has(model),model);
console.log(all.length+" formation records, "+plates+" diagrams, "+links+" internal links and "+checked.size+" company and support templates checked.");
