// node scripts/check_germany_prewar.cjs
"use strict";
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const vm=require("node:vm");
const root=path.resolve(__dirname,"../milhist/unit_indexes/germany");
const read=name=>fs.readFileSync(path.join(root,name),"utf8");
const html=read("division-prewar.html");
const files=[...html.matchAll(/<script src="([^"]+)"/g)].map(m=>m[1]);
const scripts=files.map(name=>new vm.Script(read(name),{filename:name}));
global.window=global;
global.location={};
const nodes={intro:{},roster:{addEventListener(){}},notes:{}};
global.document={
  body:{dataset:{year:"prewar"}},
  getElementById:id=>nodes[id],querySelector:()=>({}),addEventListener(){},
  createElement:()=>({getContext:()=>({measureText:t=>({width:String(t).length*20})})})
};
const directory=files.indexOf("1941-directory.js");
for(const script of scripts.slice(0,directory))script.runInThisContext();
const allLinks=new Set(),targets=new Set();
let charts=0,records=0;
const tests={rwRifle:{mg:9},rwMG:{sledMG:12},rwMG16:{hmg:16},rwMortars:{trench:6,mediumTrench:2},
  rwTank37:{pzI:22},rifleB39:{mg:9,hmg:2,mortar:3},rifleBO39:{mg:9,hmg:2,mortar:3},mgB39:{hmg:8,heavyMortar:6}};
for(const y of [1933,1934,1935,1936,1937,1938]){
  location.search="?year="+y+"&unit=1id";
  scripts[directory].runInThisContext();
  const {divisions,current,year}=DEIndex;
  assert.equal(Number(year),y);
  assert.equal(current.id,"1id");
  assert.equal(divisions.length,new Set(divisions.map(d=>d.id)).size);
  assert.equal(divisions.length,[10,29,32,42,44,63][y-1933]);
  const foot=divisions.filter(d=>["inf","mot"].includes(d.type)&&!d.border);
  const sum=values=>values.reduce((a,b)=>a+b,0);
  const line=sum(foot.flatMap(d=>d.battalions));
  assert.equal(line,[63,130,222,270,287,316][y-1933]);
  assert.equal(sum(foot.flatMap(d=>d.trainingBns||[])),[21,36,0,0,0,0][y-1933]);
  assert.equal(sum(divisions.flatMap(d=>d.tanks||[]).map(t=>t.bns)),[0,4,12,16,17,32][y-1933]);
  if(y===1938){
    assert.equal(line+sum(divisions.filter(d=>d.type==="mountain").flatMap(d=>d.battalions)),336);
    assert.equal(divisions.flatMap(d=>Object.values(d.regSupplementary||{})).join("").length,98);
    assert.ok(divisions.find(d=>d.id==="44id").atSupplementary.includes(7));
  }
  const totals={},before=charts;
  for(const d of divisions){
    try{
      records++;
      assert.ok(d.source,d.id);
      assert.ok(d.date.includes(year),d.date);
      if(d.patch)assert.ok(fs.existsSync(path.join(root,d.patch.split("#")[0])),d.patch);
      DEIndex.current=d;
      nodes.roster.innerHTML="";
      for(const script of scripts.slice(directory+1))script.runInThisContext();
      const page=[nodes.intro,nodes.roster,nodes.notes].map(n=>n.innerHTML).join("");
      const bad=page.match(/\b(undefined|null|NaN|Infinity)\b|file:\/\/|Barbarossa|year=194[01]/);
      if(bad)throw Error(page.slice(bad.index-90,bad.index+90));
      assert.ok(page.includes("third-reich.html?year="+year+"#"+d.id));
      assert.ok(page.includes(y<=1934?"../flags/german-empire.png":"../flags/germany-1935.jpg"));
      if(y<=1934)assert.ok(!d.patch);
      if(y===1934&&d.id==="12id"){
        assert.ok(page.includes("Battalion II · Rostock"));
        assert.ok(!page.includes("Battalion I · Rostock"));
      }
      if(y===1935&&d.id==="1id")assert.ok(page.includes("13th Trench Mortar Company"));
      if(y===1936&&d.id==="1id")assert.ok(page.includes("13th Infantry Gun Company"));
      if(y===1938&&d.id==="7flieger")assert.ok(page.includes("Army Parachute Infantry Battalion"));
      if(y===1938&&d.id==="2geb")assert.ok(page.includes("II/140"));
      targets.add(d.link);
      for(const [,key] of (html+page).matchAll(/ id="([^"]+)"/g))targets.add(d.link+"#"+key);
      for(const [,target] of page.matchAll(/<a href="(division-(?:prewar|1939).html[^"]+|#[^"]+)"/g))
        allLinks.add(target.startsWith("#")?d.link+target:target);
      const symbols=new Set(Array.from(page.matchAll(/<symbol id="([^"]+)"/g),m=>m[1]));
      for(const [,use] of page.matchAll(/<use href="#([^"]+)"/g))assert.ok(symbols.has(use),d.id+" "+use);
      let count=0;
      for(const [,model,card] of page.matchAll(/<article class="chart" data-model="([^"]+)">([\s\S]*?)<\/article>/g)){
        count++;charts++;
        totals[model]=(totals[model]||0)+1;
        for(const [weapon,n] of Object.entries(tests[model]||{}))
          assert.equal(card.split('href="#'+weapon+'"').length-1,n,d.id+" "+model+" "+weapon);
      }
      assert.ok(count>0,d.id);
    }catch(e){console.error(year,d.id,e.message.slice(0,155));throw e}
  }
  if(y===1933){
    assert.equal(totals.rwRifle,189);
    assert.equal(totals.rwNCO,21);
  }
  if(y===1934)assert.equal(totals.rwRifle,498);
  console.log(year,divisions.length,"records",charts-before,"diagrams",totals.rwRifle||0,"early rifle companies");
}
for(const part of ["infantry","mobile","special","home"])require(path.join(root,"1939-"+part+".js"));
for(const d of [...DEInfantry39,...DEMobile39,...DESpecial39,...DEHome39,...DETraining39])targets.add("division-1939.html?unit="+d.id);
for(const target of allLinks)assert.ok(targets.has(target),target);
console.log(records+" records, "+charts+" diagrams. All "+allLinks.size+" chart links and local anchors passed.");
