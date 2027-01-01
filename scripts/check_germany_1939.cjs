// node scripts/check_germany_1939.cjs
"use strict";
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const vm=require("node:vm");
const root=path.resolve(__dirname,"../milhist/unit_indexes/germany");
const read=name=>fs.readFileSync(path.join(root,name),"utf8");
const html=read("division-1939.html");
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
assert.equal(DEIndex.year,"1939");
assert.equal(current.id,"1id");
const ids=new Set(divisions.map(d=>d.id));
assert.equal(ids.size,divisions.length);
const sept=d=>d.date==="1 September 1939";
const opening=divisions.filter(sept);
const panzers=opening.filter(d=>d.tanks);
assert.equal(DEInfantry39.length,112);
assert.equal(DEMobile39.length,22);
assert.equal(DESpecial39.length,24);
assert.equal(DEHome39.length,35);
assert.equal(DETraining39.length,25);
assert.equal(opening.length,124);
assert.equal(new Set(DEInfantry39.filter(sept).map(d=>d.id)).size,87);
assert.equal(panzers.length,11);
assert.equal(opening.filter(d=>d.type==="mobileLight").length,4);
const weapons={
  rifleA39:{mg:9,hmg:0,mortar:0},rifleB39:{mg:9,hmg:2,mortar:3},
  rifleAO39:{mg:9,hmg:0,mortar:0,truck:0},rifleBO39:{mg:9,hmg:2,mortar:3,truck:0},
  landwehr39:{mg:12,hmg:4,mortar:0},border39:{mg:16,cycle:30,motorcycle:1,wagon:4},
  mgA39:{hmg:12,heavyMortar:0},mgB39:{hmg:8,heavyMortar:6},frontier39:{hmg:2,mg:12},
  standard40:{pzI:7,pzII:16,cmdI:1},special39:{pzIII:18,pzII:5},specialMedium:{pzIV:14,pzII:5},
  specialpz35:{pz35:17,pzII:5},specialpz38:{pz38:17,pzII:5},truck39:{pzI:12,pzII:11,cmdI:1}
};
const personnel={rifleA39:165,rifleAO39:166,rifleB39:190,rifleBO39:191,landwehr39:217,mgA39:147,mgB39:177,border39:176};
const totals=new Map();
let count=0,armor=0;
for(const d of divisions){
  assert.equal(d.link,"division-1939.html?unit="+d.id);
  assert.match(d.date,/1939/,d.id);
  if(d.patch)assert.ok(fs.existsSync(path.join(root,d.patch.split("#")[0])),d.id);
  DEIndex.current=d;
  nodes.roster.innerHTML="";
  for(const script of scripts.slice(directory+1))script.runInThisContext();
  const page=[nodes.intro,nodes.roster,nodes.notes].map(n=>n.innerHTML).join("");
  assert.doesNotMatch(page,/\b(null|undefined|NaN|Infinity)\b|file:\/\/|division-194[01]|year=194[01]|href="[^"]*generalstaff\.org/,d.id);
  assert.ok(page.includes("third-reich.html?year=1939#"+d.id),d.id);
  if(d.predecessor)assert.ok(page.includes("division-1939.html?unit="+d.predecessor),d.id);
  for(const [,target] of page.matchAll(/<a href="#([^"]+)"/g))
    assert.ok((page+html).includes('id="'+target+'"'),d.id+" "+target);
  for(const [,target] of page.matchAll(/<a href="division-1939.html\?unit=([^"#]+)(?:#attached)?"/g))
    assert.ok(ids.has(target),d.id+" "+target);
  const symbols=new Set(Array.from(page.matchAll(/<symbol id="([^"]+)"/g),m=>m[1]));
  for(const [,use] of page.matchAll(/<use href="#([^"]+)"/g))assert.ok(symbols.has(use),d.id+" "+use);
  const counts={};
  for(const [,model,card] of page.matchAll(/<article class="chart" data-model="([^"]+)">([\s\S]*?)<\/article>/g)){
    count++;
    counts[model]=(counts[model]||0)+1;
    for(const [weapon,n] of Object.entries(weapons[model]||{}))
      assert.equal(card.split('href="#'+weapon+'"').length-1,n,d.id+" "+model+" "+weapon);
    if(personnel[model])assert.equal(card.split('data-man="1"').length-1,personnel[model],d.id+" "+model);
    assert.doesNotMatch(card,/\b194[01]\b|Barbarossa/,d.id+" "+model);
  }
  totals.set(d.id,counts);
  assert.ok(Object.keys(counts).length,d.id);
  if(sept(d)&&d.tanks){
    const bns=d.tanks.reduce((total,t)=>total+t.bns,0);
    armor+=bns;
    const truck=d.type==="mobileLight"&&d.n!==1;
    assert.equal(page.split("Medium Panzer Company</span>").length-1,truck?0:bns,d.id);
    assert.equal(page.split("Light Panzer Company</span>").length-1,bns*(truck?3:2),d.id);
  }
  if(d.type==="inf"&&d.wave===3)assert.equal(counts.landwehr39,36,d.id);
  if(d.id==="10pz"){
    assert.match(page,/Artillery Battalion II\/29/);
    assert.match(nodes.roster.innerHTML,/Workshop Company 3\/29/);
  }
  if(d.id==="10pz-dec")assert.ok(nodes.roster.innerHTML.includes("9th Motorized Rifle Company"));
  if(d.id==="2geb")assert.equal(page.split("1st Mountain Rifle Company</span>").length-1,3);
  if(d.id==="7pz")assert.match(page,/Panzer Battalion I\/23/);
  if(d.id==="50id")assert.match(page,/9th Rifle Company/);
}
assert.equal(armor,30);
for(const [id,expected] of Object.entries({
  "1id":{rifleBO39:27,mgB39:9,balloon39:1,lightAA39:1},"3id":{rifleB39:27},
  "52id":{rifleA39:27,mgA39:9},"61id":{rifleAO39:27},"206id":{landwehr39:36},
  "1pz":{special39:8,halftrack39:1},"1lt":{specialpz35:6},"2lt":{truck39:3},
  "3lt":{specialpz38:3},"4lt":{truck39:3},"bg15":{border39:40},
  "50id":{frontier39:27},"bg30":{rifleB39:3,geb40:6,guardCo:36},"526zbv":{border39:18},
  "trier":{landwehr39:12},"goldap":{landwehr39:12},"1kavbrig":{regMount39:8},"7flieger":{parachute:15}
}))for(const [model,n] of Object.entries(expected))assert.equal(totals.get(id)[model],n,id+" "+model);
console.log(`1939 · ${divisions.length} records, ${count} diagrams, ${armor} September tank battalions.`);
