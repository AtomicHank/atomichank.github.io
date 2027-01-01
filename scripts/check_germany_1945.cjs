// Run with node scripts/check_germany_1945.cjs. Exercise the local-file script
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
global.location={search:"?year=1945"};
const file="division-1945.html",scripts=files(file);
const split=scripts.indexOf("1941-directory.js")+1;
const data=scripts.slice(0,split);
for(const name of data){
  assert.ok(files("third-reich.html").includes(name),name);
  assert.ok(files("insignia-1945.html").includes(name),name);
  run(name);
}
const all=DEIndex.divisions,ids=new Set(all.map(d=>d.id));
assert.equal(ids.size,all.length);
assert.equal(DEIndex.year,"1945");
assert.deepEqual([DEInfantry45,DEMobile45,DESpecial45,DETraining45,DEHome45].map(list=>list.length),[219,88,114,46,11]);
assert.deepEqual(all.filter(d=>d.coverOnly).map(d=>d.id),["63id","219id","249id","703id"]);
assert.equal(all.filter(d=>d.group==="volks").length,56);
assert.equal(all.filter(d=>d.group==="marine").length,3);
assert.equal(all.filter(d=>d.group==="flak").length,31);
assert.ok(read("third-reich.html").includes('class="year featured" href="?year=1945"'));
const nodes={intro:{},roster:{addEventListener(){}},notes:{}};
global.document={body:{dataset:{year:"1945"}},getElementById:id=>nodes[id],
  querySelector:()=>({}),addEventListener(){},
  createElement:()=>({getContext:()=>({measureText:s=>({width:String(s).length*20})})})};
const pages=new Map();
const weapons={
  volks44:{mg:9,stg44:2},heavy45:{hmg:8,mg:1,infGun:4,heavyMortar:6},
  regSupport45:{heavyInfGun:2,mortar120:8},regAT45:{panzerschreck44:72,mg:4},
  fusilier45:{mg:9,stg44:2},cyclePioneer45:{flame45:6,mg:9,hmg:2,heavyMortar:2},
  tow45:{pak40_44:12,mg:12},flak45:{aa:9,mg:5},field75_45:{pak40_44:6,mg:3},
  howitzer105_45:{gun:4},howitzer150_45:{heavyGun:4},skiTank45:{t34ski:22},
  skiStuG45:{stug:10},pantherTen45:{panther44:10},pzIVTen45:{pzIV:10},
  horseMG45:{hmg:12},horseMortar45:{heavyMortar:12}
};
const people={volks44:119,heavy45:196,regAT45:167,fusilier45:128,horse45:222};
const seen=new Set();
let total=0,links=0;
for(const d of all){
  assert.equal(d.link,file+"?unit="+d.id);
  assert.ok(!d.mobile43||d.group!=="flak",d.id);
  assert.match(d.date,/1945$/,d.id);
  assert.match(d.source,/^(?:https?:\/\/|local:George Nafziger)/,d.id);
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
    else if(ref.startsWith("division-1945.html?unit="))assert.ok(ids.has(ref.split("=")[1]),ref);
    else if(ref.startsWith("third-reich.html?year=1945#"))assert.equal(ref.split("#")[1],d.id);
    else if(ref.startsWith("insignia-1945.html#"))assert.ok(d.patch&&ref.endsWith("#"+d.id));
    else {assert.match(ref,/^https?:\/\//);continue;}
    links++;
  }
  const count={};
  for(const [,key,card] of roster.matchAll(/<article class="chart" data-model="([^"]+)">([\s\S]*?)<\/article>/g)){
    count[key]=(count[key]||0)+1;
    total++;
    assert.ok(card.includes('aria-expanded="false"')&&card.includes('class="plate"'),d.id);
    if(people[key])assert.equal(card.split('data-man="1"').length-1,people[key],d.id+" "+key);
    if(key==="volks44"){
      assert.equal(card.split(">Assault platoon ").length-1,2,d.id);
      assert.equal(card.split(">Rifle platoon ").length-1,1,d.id);
    }
    if(!weapons[key]||seen.has(key))continue;
    for(const [weapon,qty] of Object.entries(weapons[key])){
      assert.equal(card.split('<use href="#'+weapon+'"').length-1,qty,d.id+" "+key+" "+weapon);
    }
    seen.add(key);
  }
  if(d.planned||d.coverOnly)assert.equal(Object.keys(count).length,0,d.id);
  else assert.ok(Object.keys(count).length,d.id);
  assert.ok(!count.volksSept44,d.id+" uses September 1944 table");
  if(d.type45&&d.type==="inf"&&d.battalions&&!d.staffOnly&&!d.coverOnly){
    const sizes=d.reg.map((_,i)=>(Array.isArray(d.battalions)?d.battalions[i]:d.battalions));
    assert.equal(count.volks44||0,3*sizes.reduce((a,b)=>a+b,0),d.id+" rifle companies");
    assert.equal(count.regSupport45||0,sizes.filter(Boolean).length,d.id+" regimental support");
    assert.equal(count.regAT45||0,sizes.filter(Boolean).length,d.id+" tank destroyers");
    if(d.wave===35)assert.ok(!count.replacement45,d.id);
  }
  assert.ok(!roster.includes("Supply Regiment Supply Regiment"),d.id);
  if(d.id==="1id")assert.ok(roster.includes("Reconnaissance Battalion 1")&&!roster.includes("Bicycle Füsilier Battalion"));
  if(d.id==="schill"||d.id==="476id")assert.ok(!count.regSupport45&&!count.guns43,d.id);
  if(d.id==="nr404")assert.ok(roster.includes("Training Battalion 514")&&roster.includes("Training Battalion 476"));
  if(d.id==="166res")assert.ok(roster.includes("8th Training Company"));
  if(d.id==="352re")assert.ok(html.includes("unit=nr805"));
  pages.set(d.id,count);
}
for(const k of Object.keys(weapons))assert.ok(seen.has(k),k);
for(const [id,key,count] of [
  ["1id","grenadier44",27],["18vg","volks44",18],["18vg","heavy45",7],["18vg","fusilier45",3],
  ["18vg","replacement45",5],["18vg","howitzer105_45",6],["18vg","field75_45",3],["18vg","howitzer150_45",2],
  ["18vg","pioneer45",1],["18vg","cyclePioneer45",2],["baerwalde","alarm45",27],
  ["schlageter","howitzer105_45",4],["schlageter","howitzer150_45",2],
  ["jahn","field75_45",2],["jahn","howitzer150_45",3],
  ["3cav","horse45",12],["13pz","pantherTen45",2],["1ski","skiTank45",1],
  ["nr404","training",7],["438zbv","guardCo",48]
])assert.equal(pages.get(id)[key],count,id+" "+key);
console.log(all.length+" records, "+total+" diagrams, "+links+" internal links and "+all.filter(d=>d.patch).length+" insignia credits checked.");
