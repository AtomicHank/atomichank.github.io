// Run with node scripts/check_germany_1941.cjs after changing the rosters or templates.
"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const root = path.resolve(__dirname, "../milhist/unit_indexes/germany");
const read = name => fs.readFileSync(path.join(root, name), "utf8");
const scripts = new Map();
function run(name) {
  if (!scripts.has(name)) scripts.set(name, new vm.Script(read(name), {filename:name}));
  scripts.get(name).runInThisContext();
}
global.window = global;
global.location = {search:""};
for (const name of ["infantry","mobile","special","training","home","patches","directory"])
  run("1941-"+name+".js");

const divisions = DEIndex.divisions;
const ids = new Set(divisions.map(d=>d.id));
assert.equal(ids.size, divisions.length);
const infantry = divisions.filter(d=>d.type==="inf" && d.date==="22 June 1941");
assert.equal(infantry.length,152);
assert.equal(new Set(infantry.flatMap(d=>d.reg)).size,440);
const pages = new Map();
const weapons={
  infE:{mortar:1,mg:12}, rifle704:{mg:9,hmg:4,mortar:1}, rifle250:{mg:12,mortar:2},
  halftrack:{carrier:14,carrierAT:3,carrierMortar:2,mg:18,hmg:4,truck:0},
  armoredMG:{carrier:12,carrierMortar:6,hmg:8}, spInfGun:{sig33:6}, assault:{stug:7}
};
let total = 0;
for (const d of divisions) {
  // Render the actual scripts, including the separate 1st Infantry Division page.
  const nodes = {intro:{}, notes:{}, roster:{addEventListener(){}}, references:{insertAdjacentHTML(){}}};
  global.document = {
    getElementById:id=>nodes[id], querySelector:()=>({}), addEventListener(){},
    createElement:()=>({getContext:()=>({measureText:text=>({width:String(text).length*20})})})
  };
  DEIndex.current=d;
  const html=read(d.link.split("?")[0]);
  for (const [,file] of html.matchAll(/<script src="([^"]+\.js)"/g)) {
    if (/^1941-(infantry|mobile|special|training|home|patches|directory)\.js$/.test(file)) continue;
    run(file);
  }
  const roster=nodes.roster.innerHTML;
  const whole=[nodes.intro.innerHTML,roster,nodes.notes.innerHTML].join("");
  assert.ok(roster && roster.includes('class="plate"'),d.id);
  assert.doesNotMatch(whole,/\b(undefined|null|NaN|Infinity)\b|file:\/\//,d.id);
  const symbols=new Set(Array.from(roster.matchAll(/<symbol id="([^"]+)"/g),m=>m[1]));
  for (const [,symbol] of roster.matchAll(/<use href="#([^"]+)"/g))
    assert.ok(symbols.has(symbol),d.id+" missing silhouette "+symbol);
  for (const [,target] of whole.matchAll(/<a href="#([^"]+)"/g))
    assert.ok(whole.includes('id="'+target+'"')||html.includes('id="'+target+'"'),d.id+" #"+target);
  if (d.patch) assert.ok(fs.existsSync(path.join(root,d.patch.split("#")[0])),d.id);
  const counts={};
  for(const [,model,card] of roster.matchAll(/<article class="chart" data-model="([^"]+)">([\s\S]*?)<\/article>/g)){
    counts[model]=(counts[model]||0)+1;
    total++;
    for(const [symbol,count] of Object.entries(weapons[model==="provisionalHalftrack"?"halftrack":model]||{}))
      assert.equal(card.split('href="#'+symbol+'"').length-1,count,d.id+" "+model+" "+symbol);
    if(model==="infE") assert.equal(card.match(/data-man="1"/g).length,181,d.id);
    if(model==="provisionalHalftrack") assert.match(card,/\(provisional\)/);
  }
  if(d.id==="16mot") assert.match(roster,/Field Replacement Battalion 66/);
  if(d.id==="11flak") assert.deepEqual(d.reg,["Flak Regiment 45","Flak Regiment 69"]);
  if(d.id==="526zbv") {
    assert.deepEqual(d.guardRegiments,[33]);
    assert.deepEqual(d.guard,[[217,0],[308,0],[871,0]]);
    assert.match(roster,/Landesschützen Regiment 33/);
  }
  pages.set(d.id,counts);
}
const count=(id,model)=>pages.get(id)[model]||0;
const sum=model=>divisions.reduce((n,d)=>n+count(d.id,model),0);
for(const [model,expected] of Object.entries({
  infE:459,rifle704:24,rifle250:27,halftrack:21,provisionalHalftrack:3,
  armoredMG:3,armoredSupport:3,spInfGun:6,panhard:4,guardHQ:245,guardCo:629
})) assert.equal(sum(model),expected,model);
for(const n of [702,704,707,710,714,717]) assert.equal(count(n+"id","band"),0);
for(const n of [702,704,16,60]) assert.equal(count(n+(n>700?"id":"mot"),"motorcycleStaff"),0);
for(const n of [8,50,297,298,299]){
  assert.equal(count(n+"id","reconHeavy"),0);
  assert.equal(count(n+"id","reconCycle"),[297,299].includes(n)?1:2);
}
assert.equal(count("16mot","replacement"),3);
assert.equal(count("22id","fuel"),2);
assert.equal(count("ssreich","ssCycleReduced"),1);
assert.equal(count("ssreich","ssCycleAdHoc"),2);
assert.equal(count("526zbv","guardDetail"),3);
console.log("Validated",pages.size,"formations and",total,"diagrams.");
