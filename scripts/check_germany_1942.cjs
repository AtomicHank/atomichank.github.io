// Run with node scripts/check_germany_1942.cjs. Exercise the local-file script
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
global.location={search:"?year=1942"};
const file="division-1942.html",scripts=files(file);
const split=scripts.indexOf("1941-directory.js")+1;
const data=scripts.slice(0,split);
for(const name of data){
  assert.ok(files("third-reich.html").includes(name),name);
  assert.ok(files("insignia-1942.html").includes(name),name);
  run(name);
}
const all=DEIndex.divisions,ids=new Set(all.map(d=>d.id));
assert.equal(ids.size,all.length);
assert.equal(DEIndex.year,"1942");
assert.equal(DEInfantry42.length,182);
assert.equal(DEMobile42.length,50);
assert.equal(DESpecial42.length,69);
assert.equal(DETraining42.length,75);
assert.equal(DEHome42.length,18);
assert.deepEqual(all.filter(d=>d.planned).map(d=>d.id),["22lfd"]);
assert.equal(all.filter(d=>d.tank).flatMap(d=>d.tankCompanies.flat()).length,217);
const nodes={intro:{},roster:{addEventListener(){}},notes:{}};
global.document={body:{dataset:{year:"1942"}},getElementById:id=>nodes[id],
  querySelector:()=>({}),addEventListener(){},
  createElement:()=>({getContext:()=>({measureText:s=>({width:String(s).length*20})})})};
const pages=new Map();
const weapons={
  inf42:{mg:12,"at-rifle":3,mortar:2},motor42:{mg:18,hmg:4,heavyMortar:2},
  halftrack:{carrier:14,carrierAT:3,carrierMortar:2},nebel42:{nebel:6},
  support385:{nebel:3,heavyMortar:8},legion42:{mg:13,mortar:3},regMG42:{hmg:8},
  pzIII42:{pzIII:17,pzII:5},pzMedium42:{pzIV:10,pzII:5},africa42:{pzIII:22},
  threeLight:{gun:3},threeHeavy:{heavyGun:3},search42:{searchlight:6}
};
const seen=new Set();
let total=0,links=0;
for(const d of all){
  assert.equal(d.link,file+"?unit="+d.id);
  assert.match(d.date,/1942$/,d.id);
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
    else if(ref.startsWith("division-1942.html?unit="))assert.ok(ids.has(ref.split("=")[1]),ref);
    else if(ref.startsWith("third-reich.html?year=1942#"))assert.equal(ref.split("#")[1],d.id);
    else if(ref.startsWith("insignia-1942.html#"))assert.ok(d.patch&&ref.endsWith("#"+d.id));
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
  assert.ok(Object.keys(count).length,d.id);
  if(d.staffOnly)assert.equal(Object.values(count).reduce((a,b)=>a+b),1);
  if(d.rocketBattalion)assert.equal(count.nebel42,2,d.id);
  if(d.armoredRifles)assert.equal(count.halftrack||0,Object.values(d.armoredRifles).flat().length+(d.motoArmored||0),d.id);
  if(d.schnell)assert.ok(roster.includes("Mobile Battalion")&&!roster.includes("Antitank Battalion"),d.id);
  if(d.fortressBns)for(const n of d.fortressBns)assert.ok(roster.includes("Fortress Infantry Battalion "+n));
  if(d.id==="1id")assert.ok(roster.includes("III/43")&&!roster.includes(">II/43<"));
  if(d.id==="20pz")assert.ok(roster.includes("I/112"));
  if(d.id==="21pz")assert.ok(!count.observer);
  if(d.id==="1pz")assert.ok(roster.includes("II/1")&&roster.includes("7th Light Panzer Company"));
  pages.set(d.id,count);
}
for(const k of Object.keys(weapons))assert.ok(seen.has(k),k);
for(const [id,key,count] of [
  ["1id","inf42",18],["1id","mg",6],["79id","regMG42",3],["79id","engineerMotor",1],
  ["15pz","africaRifle",12],["21pz","africaRifle",12],["90lt","africaRifle90",24],
  ["25pz","bicycle42",6],["gd","gdAssault42",3],["162id","legion42",15],
  ["162id","construction42",15],["sscav","mounted",18],["385id","support385",3]
])assert.equal(pages.get(id)[key],count,id+" "+key);
console.log(all.length+" records, "+total+" diagrams, "+links+" internal links and "+all.filter(d=>d.patch).length+" insignia credits checked.");
