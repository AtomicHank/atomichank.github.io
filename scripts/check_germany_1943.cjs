// Run with node scripts/check_germany_1943.cjs. Exercise the local-file script
// order, full division pages, crosslinks and the illustrations on each chart.
"use strict";
const fs=require("node:fs");
const path=require("node:path");
const vm=require("node:vm");
const assert=require("node:assert/strict");
const root=path.resolve(__dirname,"../milhist/unit_indexes/germany");
const read=file=>fs.readFileSync(path.join(root,file),"utf8");
const files=file=>[...read(file).matchAll(/<script src="(.+?\.js)"/g)].map(m=>m[1]);
const cache=new Map();
function run(file){
  if(!cache.has(file))cache.set(file,new vm.Script(read(file),{filename:file}));
  cache.get(file).runInThisContext();
}
global.window=global;
global.location={search:"?year=1943"};
const file="division-1943.html",scripts=files(file);
const split=scripts.indexOf("1941-directory.js")+1;
const data=scripts.slice(0,split);
for(const name of data){
  assert.ok(files("third-reich.html").includes(name),name);
  assert.ok(files("insignia-1943.html").includes(name),name);
  run(name);
}
const all=DEIndex.divisions,ids=new Set(all.map(d=>d.id));
assert.equal(ids.size,all.length);
assert.equal(DEIndex.year,"1943");
assert.equal(all.length,448);
assert.equal(DEInfantry43.length,210);
assert.equal(DEMobile43.length,68);
assert.equal(DESpecial43.length,83);
assert.equal(DETraining43.length,70);
assert.equal(DEHome43.length,17);
assert.deepEqual(all.filter(d=>d.planned).map(d=>d.id).sort(),["364id","80id","ssnl"]);
assert.equal(all.filter(d=>d.group==="flak").length,24);
assert.equal(all.filter(d=>d.group==="korps").length,5);
assert.equal(all.filter(d=>d.group==="artillery").length,4);
assert.ok(read("third-reich.html").includes('class="year featured" href="?year=1943"'));
assert.match(read("years.js"),/1943: .*"stalingrad", "kursk"/);
const nodes={intro:{},roster:{addEventListener(){}},notes:{}};
global.document={body:{dataset:{year:"1943"}},getElementById:id=>nodes[id],
  querySelector:()=>({}),addEventListener(){},
  createElement:()=>({getContext:()=>({measureText:s=>({width:String(s).length*20})})})};
const pages=new Map();
const weapons={
  inf42:{mg:12,"at-rifle":3,mortar:2},grenadier43:{mg:16,heavyMortar:2},
  mg43:{mg:3,hmg:12,mortar120:4},guns43:{mg:5,infGun:6,heavyInfGun:2},
  at43:{mg:13,at:12},halftrack43:{carrier:14,carrierAT:3,carrierGun43:2,carrierMortar:2},
  pzIVshort43:{pzIV:14},pzIV43:{pzIV:22},tiger43:{tiger43:14},stug43:{stug:14},
  wespe43:{wespe43:6},hummel43:{hummel43:6},nebel42:{nebel:6},
  kanone17:{kanone17:3},moerser21:{moerser21:3},assault741:{stug:10},
  cossack43:{horse:16,mg:9,mortar:2}
};
const seen=new Set();
let total=0,links=0;
for(const d of all){
  assert.equal(d.link,file+"?unit="+d.id);
  assert.ok(!d.mobile43||d.group!=="flak",d.id);
  assert.match(d.date,/1943$/,d.id);
  assert.match(d.source,/^https?:\/\//,d.id);
  for(const id of d.related||[])assert.ok(ids.has(id),d.id+" -> "+id);
  if(d.patch)assert.ok(fs.existsSync(path.join(root,d.patch.split("#")[0])),d.id);
  DEIndex.current=d;
  for(const node of Object.values(nodes))node.innerHTML="";
  scripts.slice(split).forEach(run);
  const roster=nodes.roster.innerHTML;
  const html=nodes.intro.innerHTML+roster+nodes.notes.innerHTML;
  if(/\b(undefined|null|NaN|Infinity)\b|file:\/\//.test(html))throw Error(d.id+" has invalid content");
  const targets=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
  const anchors=new Set(targets);
  assert.equal(anchors.size,targets.length,d.id+" duplicate anchor");
  anchors.add("division");anchors.add("notes");
  for(const [,ref] of html.matchAll(/<use href="#([^"]+)"/g))assert.ok(anchors.has(ref),d.id+" silhouette "+ref);
  for(const [,ref] of html.matchAll(/<a href="([^"]+)"/g)){
    if(ref.startsWith("#"))assert.ok(anchors.has(ref.slice(1)),ref);
    else if(ref.startsWith("division-1943.html?unit="))assert.ok(ids.has(ref.split("=")[1]),ref);
    else if(ref.startsWith("third-reich.html?year=1943#"))assert.equal(ref.split("#")[1],d.id);
    else if(ref.startsWith("insignia-1943.html#"))assert.ok(d.patch&&ref.endsWith("#"+d.id));
    else {assert.match(ref,/^https?:\/\//);continue;}
    links++;
  }
  const count={};
  for(const [,key,card] of roster.matchAll(/<article class="chart" data-model="([^"]+)">([\s\S]*?)<\/article>/g)){
    count[key]=(count[key]||0)+1;
    total++;
    assert.ok(card.includes('aria-expanded="false"')&&card.includes('class="plate"'),d.id);
    if(!weapons[key]||seen.has(key))continue;
    for(const [weapon,qty] of Object.entries(weapons[key])){
      assert.equal(card.split('<use href="#'+weapon+'"').length-1,qty,d.id+" "+key+" "+weapon);
    }
    seen.add(key);
  }
  if(d.planned&&d.type==="inf"){
    assert.equal(Object.keys(count).length,0,d.id);
    for(const reg of d.reg)assert.ok(roster.includes(DEIndex.ordinal(reg)+" Grenadier Regiment"),d.id);
    continue;
  }
  assert.ok(Object.keys(count).length,d.id);
  if(d.mobile43){
    assert.ok(d.note&&html.includes(d.note),d.id+" formation note");
    for(const [field,key] of [["armoredRifles","halftrack"],["modernRifles","halftrack43"]]){
      assert.equal(count[key]||0,Object.values(d[field]||{}).flat().length,d.id+" "+field);
    }
  }
  if(d.rocketBattalion)assert.equal(count.nebel42,2,d.id);
  if(d.schnell)assert.ok(roster.includes("Mobile Battalion"),d.id);
  if(d.static43)assert.equal(count.regAT42,d.reg.length*2,d.id);
  if(d.newType){
    assert.equal(count.guns43,d.reg.length,d.id);
    assert.equal(count.at43,d.reg.length,d.id);
    assert.equal(count.grenadier43,count.mg43*3,d.id);
  }
  if(d.fortressBns)for(const n of d.fortressBns)assert.ok(roster.includes("Fortress Infantry Battalion "+n));
  if(d.regGroups)for(const r of d.regGroups.flat().filter(Boolean))assert.ok(roster.includes("Regimental Group "+r),d.id);
  if(d.artCodes)for(const r of d.artCodes)assert.ok(roster.includes("Artillery Battalion "+r),d.id);
  if(d.id==="1id")assert.ok(roster.includes("III/43")&&!roster.includes(">II/43<"));
  if(d.id==="1pz")assert.ok(roster.includes("II/1"));
  if(d.id==="168id")assert.ok(roster.includes("V/248"));
  if(d.id==="nr192")assert.ok(roster.includes("Training Regiment 32")&&!roster.includes("Training Regiment 75"));
  pages.set(d.id,count);
}
for(const k of Object.keys(weapons))assert.ok(seen.has(k),k);
for(const [id,key,count] of [
  ["345mot","tankExample42",4],["386mot","tankExample42",3],["ss14","replacement",5],["1id","inf42",18],["1id","mg",6],["265id","regAT42",6],
  ["352id","grenadier43",21],["352id","mg43",7],["korpsc","guns43",3],
  ["1pz","pzIVshort43",4],["4pz","halftrack43",3],["1kos","cossack43",48],
  ["18art","wespe43",2],["18art","hummel43",1],["18art","kanone17",3],["18art","moerser21",3],
  ["22lfd","staffGroup",1],["nr192","training",8],["160res","training",8]
])assert.equal(pages.get(id)[key],count,id+" "+key);
console.log(all.length+" records, "+total+" diagrams, "+links+" internal links and "+all.filter(d=>d.patch).length+" insignia credits checked.");
