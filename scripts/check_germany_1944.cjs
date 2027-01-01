// Run with node scripts/check_germany_1944.cjs. Exercise the local-file script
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
global.location={search:"?year=1944"};
const file="division-1944.html",scripts=files(file);
const split=scripts.indexOf("1941-directory.js")+1;
const data=scripts.slice(0,split);
for(const name of data){
  assert.ok(files("third-reich.html").includes(name),name);
  assert.ok(files("insignia-1944.html").includes(name),name);
  run(name);
}
const all=DEIndex.divisions,ids=new Set(all.map(d=>d.id));
assert.equal(ids.size,all.length);
assert.equal(DEIndex.year,"1944");
assert.equal(all.length,582);
assert.deepEqual([DEInfantry44,DEMobile44,DESpecial44,DETraining44,DEHome44].map(list=>list.length),[324,73,101,65,19]);
assert.deepEqual(all.filter(d=>d.planned).map(d=>d.id).sort(),["10fj","394fad","8fj","ss29"]);
assert.equal(all.filter(d=>d.group==="korps").length,8);
assert.equal(all.filter(d=>d.group==="artillery").length,4);
assert.equal(all.filter(d=>d.group==="flak").length,28);
assert.equal(all.filter(d=>d.group==="volks").length,70);
assert.equal(all.filter(d=>d.group==="shadow").length,17);
assert.ok(read("third-reich.html").includes('class="year featured" href="?year=1944"'));
assert.match(read("years.js"),/1944: .*"normandy"/);
const nodes={intro:{},roster:{addEventListener(){}},notes:{}};
global.document={body:{dataset:{year:"1944"}},getElementById:id=>nodes[id],
  querySelector:()=>({}),addEventListener(){},
  createElement:()=>({getContext:()=>({measureText:s=>({width:String(s).length*20})})})};
const pages=new Map();
const weapons={
  grenadier44:{mg:13,hmg:2,heavyMortar:2},heavy44:{hmg:6,mg:3,heavyMortar:6,mortar120:4},
  at44:{pak40_44:3,panzerschreck44:36},wave24AT:{pak40_44:4,panzerschreck44:36},
  barrier44:{mg:9,hmg:4},barrierHeavy44:{mortar120:4,heavyMortar:6,panzerschreck44:18},
  barrierGuns44:{infGun:12},atBattery44:{pak40_44:6},
  volks44:{mg:9,stg44:2},volksSept44:{mg:9,stg44:0},volksHeavy44:{hmg:8,infGun:4,heavyMortar:6},
  volksAT44:{panzerschreck44:54},volksGuns44:{infGun:4,mortar120:8},
  volks75:{infGun:6},volks105:{gun:6},volks150:{heavyGun:6},
  alpine44:{mg:11,heavyMortar:2},jaeger44:{mg:10},alpineMG44:{hmg:12},jaegerMG44:{hmg:12},
  panther44Co17:{panther44:17},armor44:{carrier:12,carrierAA44:7,carrierMortar:2},
  motor44:{mg:18,hmg:4,heavyMortar:2},jagd44:{jagd44:10},
  neptune_lefh:{gun:4},neptune_pak88:{flak88:4},caenAA:{aa:12,gun:6},spFourteen43:{spPak42:14},
  kanone17:{kanone17:3},moerser21:{moerser21:3},assault741:{stug:10}
};
const seen=new Set();
let total=0,links=0;
for(const d of all){
  assert.equal(d.link,file+"?unit="+d.id);
  assert.ok(!d.mobile43||d.group!=="flak",d.id);
  assert.match(d.date,/1944$/,d.id);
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
    else if(ref.startsWith("division-1944.html?unit="))assert.ok(ids.has(ref.split("=")[1]),ref);
    else if(ref.startsWith("third-reich.html?year=1944#"))assert.equal(ref.split("#")[1],d.id);
    else if(ref.startsWith("insignia-1944.html#"))assert.ok(d.patch&&ref.endsWith("#"+d.id));
    else {assert.match(ref,/^https?:\/\//);continue;}
    links++;
  }
  const count={};
  for(const [,key,card] of roster.matchAll(/<article class="chart" data-model="([^"]+)">([\s\S]*?)<\/article>/g)){
    count[key]=(count[key]||0)+1;
    total++;
    assert.ok(card.includes('aria-expanded="false"')&&card.includes('class="plate"'),d.id);
    if(key==="volks44"||key==="volksSept44"){
      assert.equal(card.split('data-man="1"').length-1,119,d.id);
      assert.equal(card.split(">Assault platoon ").length-1,2,d.id);
      assert.equal(card.split(">Rifle platoon ").length-1,1,d.id);
    }
    if(!weapons[key]||seen.has(key))continue;
    for(const [weapon,qty] of Object.entries(weapons[key])){
      assert.equal(card.split('<use href="#'+weapon+'"').length-1,qty,d.id+" "+key+" "+weapon);
    }
    seen.add(key);
  }
  if(d.planned)assert.equal(Object.keys(count).length,0,d.id);
  if(!d.planned)assert.ok(Object.keys(count).length,d.id);
  if(d.volks){
    const rifle=/November|December/.test(d.date)?"volks44":"volksSept44";
    assert.ok(count[rifle]>0,d.id);
    assert.equal(count[rifle],count.volksHeavy44*3,d.id);
    assert.equal(count.volksAT44,d.reg.length,d.id);
    assert.equal(count.volksGuns44,d.reg.length,d.id);
    assert.equal(count.volks75,3,d.id);
    assert.equal(count.volks105,4,d.id);
    assert.equal(count.volks150,2,d.id);
  }
  if(d.barrier) {
    assert.equal(count.barrierGuns44,d.reg.length,d.id);
    assert.equal(count.atBattery44,3,d.id);
  }
  if(d.fortressBns)for(const n of d.fortressBns)assert.ok(roster.includes("Fortress Infantry Battalion "+n));
  if(d.regGroups)for(const r of d.regGroups.flat().filter(Boolean))assert.ok(roster.includes("Regimental Group "+r),d.id);
  if(d.type==="korps"&&d.artCodes)for(const r of d.artCodes)assert.ok(roster.includes("Artillery Battalion "+r),d.id);
  if(d.id==="1id")assert.ok(roster.includes("III/43")&&!roster.includes(">II/43<"));
  if(d.id==="1re")assert.ok(roster.includes("II/43")&&d.patch==="1id.png");
  if(d.id==="nr401")assert.ok(roster.includes("Replacement Regiment 521")&&!roster.includes("Replacement Regiment 228"));
  if(d.id==="157res")assert.ok(!roster.includes("Reserve Grenadier Regiment 7<"));
  if(d.id==="182res")assert.ok(roster.includes("Cossack Battalion 570"));
  if(d.id==="438zbv")assert.ok(roster.includes("Landesschützen Battalion 921")&&roster.includes("Guard Company 1/937"));
  pages.set(d.id,count);
}
for(const k of Object.keys(weapons))assert.ok(seen.has(k),k);
for(const [id,key,count] of [
  ["18art","wespe43",2],["18art","hummel43",1],["18art","kanone17",3],["18art","moerser21",3],
  ["1id","grenadier44",18],["1re","grenadier44",27],["1pz","panther44Co17",4],
  ["91id","fjRifle44",9],["91id","neptune_mountain105",6],["91id","neptune_pak88",3],
  ["352id","neptune_lefh",9],["352id","neptune_sfh",3],["352id","spFourteen43",1],["352id","stugBattery43",1],
  ["243id","cotentinAA",1],["716id","caenAA",1],["709id","neptune_french155",3],
  ["438zbv","guardCo",48],["nr469","staffGroup",1],["demba","staffGroup",1],
  ["388fad","training",7],["160res","training",8]
])assert.equal(pages.get(id)[key],count,id+" "+key);
console.log(all.length+" records, "+total+" diagrams, "+links+" internal links and "+all.filter(d=>d.patch).length+" insignia credits checked.");
