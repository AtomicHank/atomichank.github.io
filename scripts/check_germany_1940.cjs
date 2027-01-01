// node scripts/check_germany_1940.cjs
"use strict";
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const vm=require("node:vm");
const root=path.resolve(__dirname,"../milhist/unit_indexes/germany");
const read=name=>fs.readFileSync(path.join(root,name),"utf8");
const html=read("division-1940.html");
const files=[...html.matchAll(/<script src="([^"]+)"/g)].map(m=>m[1]);
const scripts=files.map(name=>new vm.Script(read(name),{filename:name}));
global.window=global;
global.location={search:"?unit=1id"};
const nodes={intro:{},roster:{addEventListener(){}},notes:{}};
global.document={
  body:{dataset:{year:html.match(/data-year="(\d+)"/)[1]}},
  getElementById:id=>nodes[id],querySelector:()=>({}),addEventListener(){},
  createElement:()=>({getContext:()=>({measureText:t=>({width:String(t).length*20})})})
};
const directory=files.indexOf("1941-directory.js");
for(const script of scripts.slice(0,directory+1)) script.runInThisContext();
const {divisions,current}=DEIndex;
assert.equal(DEIndex.year,"1940");
assert.equal(current.id,"1id");
const ids=new Set(divisions.map(d=>d.id));
assert.equal(ids.size,divisions.length);
assert.equal(ids.size,304);
assert.equal(divisions.filter(d=>d.type==="home").length,38);
assert.equal(divisions.filter(d=>d.type==="training").length,31);
const may=d=>d.date==="10 May 1940";
assert.equal(divisions.filter(d=>d.type==="inf"&&may(d)).length,135);
assert.equal(divisions.filter(d=>d.planned).length,9);
assert.equal(divisions.filter(d=>d.type==="panzer").length,20);
const weapons={
  inf40:{mg:12,mortar:3,"at-rifle":3},foot9:{mg:9,mortar:0},foot12:{mg:12,mortar:0},foot6:{mg:6},
  mg:{hmg:12,heavyMortar:6},mgReduced:{hmg:12,heavyMortar:0},eightMG:{hmg:8},
  armor40:{mg:18,hmg:4,carrier:14,mortar:3},truckMG:{hmg:8,heavyMortar:6},mortarCompany:{heavyMortar:8},
  specialpzIII:{pzIII:17,pzII:5},specialMedium:{pzIV:14,pzII:5},modifiedMedium:{pzIV:8,pzII:6,cmdI:1},
  specialpz35:{pz35:17,pzII:5},specialpz38:{pz38:17,pzII:5},mixed38:{pz38:16,pzI:7,cmdI:1},
  geb40:{mg:9,hmg:2,mortar:3},rider40:{mg:9},polishBattery:{gun:6},polishHeavy:{gun:4}
};
let total=0,battalions=0,halftracks=0;
const charts=new Map();
for(const d of divisions){
  assert.equal(d.link,"division-1940.html?unit="+d.id);
  assert.match(d.date,/1940/);
  if(d.patch)assert.ok(fs.existsSync(path.join(root,d.patch.split("#")[0])),d.id);
  DEIndex.current=d;
  nodes.roster.innerHTML="";
  for(const script of scripts.slice(directory+1)) script.runInThisContext();
  const page=[nodes.intro,nodes.roster,nodes.notes].map(n=>n.innerHTML).join("");
  assert.doesNotMatch(page,/\b(null|undefined|NaN|Infinity)\b|file:\/\/|division-1941|year=1941/,d.id);
  assert.ok(page.includes("third-reich.html?year=1940#"+d.id),d.id);
  assert.doesNotMatch(page,/href="[^"]*generalstaff\.org/,d.id);
  if(d.id==="1id") assert.match(page,/940GEAC/);
  if(d.id==="2geb") assert.match(page,/940GEAD\), p\. 2/);
  if(d.id==="270id") assert.match(page,/Artillery Regiment 270/);
  if(d.id==="273id") assert.match(page,/Artillery Battalion 273/);
  if(d.id==="405zbv") assert.match(page,/Landesschützen Regiment 51/);
  if(d.id==="16id") assert.match(page,/unit=16mot/);
  for(const [,target] of page.matchAll(/<a href="#([^"]+)"/g))
    assert.ok((page+html).includes('id="'+target+'"'),d.id+" "+target);
  for(const [,target] of page.matchAll(/<a href="division-1940.html\?unit=([^"]+)"/g))
    assert.ok(ids.has(target),d.id+" "+target);
  const symbols=new Set(Array.from(page.matchAll(/<symbol id="([^"]+)"/g),m=>m[1]));
  for(const [,use] of page.matchAll(/<use href="#([^"]+)"/g))assert.ok(symbols.has(use),d.id+" "+use);
  const counts={};
  for(const [,model,card] of page.matchAll(/<article class="chart" data-model="([^"]+)">([\s\S]*?)<\/article>/g)){
    total++;
    counts[model]=(counts[model]||0)+1;
    for(const [weapon,count] of Object.entries(weapons[model]||{}))
      assert.equal(card.split('href="#'+weapon+'"').length-1,count,d.id+" "+model+" "+weapon);
    if(model==="inf40")assert.equal(card.split('data-man="1"').length-1,186);
    assert.doesNotMatch(card,/\b1941\b|Barbarossa/,d.id+" "+model);
  }
  charts.set(d.id,counts);
  if(d.planned){
    assert.deepEqual(counts,{});
    assert.match(page,/Formation canceled/);
  }else assert.ok(Object.keys(counts).length,d.id);
  if(d.type==="panzer"&&may(d)){
    const bns=d.tanks.reduce((total,t)=>total+t.bns,0);
    assert.equal(page.split("Medium Panzer Company</span>").length-1,bns);
    assert.equal(page.split("Light Panzer Company</span>").length-1,bns*2);
    battalions+=bns;
    halftracks+=counts.armor40;
    assert.equal(counts.armor40,d.n===1?7:1);
  }
}
assert.equal(battalions,35);
assert.equal(halftracks,16);
for(const [id,expected] of Object.entries({
  "1id":{inf40:27,mg:9},"52id":{foot9:27,mgReduced:9},"555id":{foot6:36,polishHeavy:1,polishBattery:8},
  "sspolizei":{mortarCompany:3},"14pz":{formingLight:6},"1lvk":{staffGroup:1},
  "93id":{mortarCompany:3},"351id":{eightMG:9,polishBattery:1},"1kav":{rider40:18},
  "1pz":{specialpzIII:4,modified40:4},"9pz":{specialpzIII:2,standard40:2},
  "6pz":{specialpz35:6},"7pz":{mixed38:6},"8pz":{specialpz38:6},"7flieger":{parachute:15}
}))for(const [model,count] of Object.entries(expected))assert.equal(charts.get(id)[model],count,id+" "+model);
console.log(`1940 · ${divisions.length} records, ${total} diagrams, ${battalions} May tank battalions and ${halftracks} armored rifle companies checked.`);
