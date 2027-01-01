"use strict";
// Render every formation using the scripts included by the offline page.
const fs=require("node:fs"),path=require("node:path"),vm=require("node:vm"),assert=require("node:assert/strict");
const dir=path.resolve(__dirname,"../milhist/unit_indexes/germany");
const read=f=>fs.readFileSync(path.resolve(dir,f),"utf8");
const home=read("east-germany.html");
const files=Array.from(home.matchAll(/<script src="([^"]+)"/g),m=>m[1]);
const index=files.indexOf("ddr-index.js");
const scripts=files.map(f=>new vm.Script(read(f),{filename:f}));
const periods=Array.from(home.matchAll(/<a class="year featured" href="(\?year=\d+)"><img src="([^"]+)"[^>]*><strong>([^<]+)<\/strong><span>([^<]+)<\/span>/g),
  ([,href,src,text,title])=>({getAttribute:()=>href,querySelector:tag=>({textContent:tag==="strong"?text:title,getAttribute:()=>src})}));
assert.equal(periods.length,10);
assert.ok(read("../germany.html").includes('href="germany/east-germany.html"'));
for(const [,src] of home.matchAll(/(?:href|src)="([^"?]+)"/g)){
  if(!src.startsWith("http"))assert.ok(fs.existsSync(path.resolve(dir,src.split("#")[0])),src);
}
global.window=global;
global.DDR=[];
const els={intro:{},notes:{},roster:{addEventListener(){}}};
global.document={querySelectorAll:()=>periods,getElementById:id=>els[id],addEventListener(){}};
global.location={};
scripts.slice(0,index).forEach(s=>s.runInThisContext());
const key=(year,id)=>year+"/"+id;
const ids=new Set(DDR.map(d=>key(d.year,d.id)));
assert.equal(ids.size,DDR.length);
const checked=new Set();
let links=0,diagrams=0,units=0;
for(const node of periods){
  const year=Number(node.getAttribute().slice(6));
  const records=DDR.filter(d=>d.year===year);
  assert.ok(records.length);
  const markers=new Map();
  if(year>=1956)assert.equal(records.filter(d=>["msd","pd"].includes(d.kind)).length,year===1956?7:6);
  let before=diagrams;
  for(const d of records){
    const id=key(year,d.id);
    location.search="?year="+year+"&unit="+d.id;
    assert.match(d.id,/^[a-z0-9-]+$/,id);
    assert.ok(!d.parent||ids.has(key(year,d.parent)),id+" "+d.parent);
    assert.ok(!d.successor||ids.has(key(1956,d.successor)),id+" successor");
    assert.ok(d.date&&d.title&&d.sources.length&&d.groups.length,id);
    for(const [name,url] of d.sources)if(url)assert.ok(/^https?:/.test(url),id+" "+name);
    for(const el of Object.values(els))el.innerHTML="";
    for(let i=index;i<files.length;i++){
      if(files[i]==="cold-war-gallery.js")continue;
      try{scripts[i].runInThisContext()}catch(e){throw new Error(id+": "+e.stack)}
    }
    const mark=DDRIndex.symbol(d);
    assert.ok(!markers.has(mark),id+" duplicate marker "+markers.get(mark));
    markers.set(mark,id);
    for(const u of d.groups.flatMap(g=>g.units)){
      assert.ok(u.title&&u.code&&DDRIndex.roles[u.kind]&&DDRIndex.levels[u.level],id+" "+JSON.stringify(u));
      const model=DDRIndex.structure(u,d);
      assert.equal(!!(model.attached.length+model.battalions.length),u.level!=="hq",id+" "+u.title);
      units++;
    }
    const html=Object.values(els).map(el=>el.innerHTML).join("");
    assert.ok(html.includes(d.title.split(" ")[0]),id);
    assert.ok(!/undefined|\bnull\b|NaN|Infinity|SOVIET GROUND FORCES|file:\/\/|Ã¼|â€/.test(html),id+" invalid content");
    if(year>=1949)assert.ok(!html.includes("soviet-union.png"),id);
    const anchors=Array.from(html.matchAll(/ id="([^"]+)"/g),m=>m[1]);
    const found=new Set(anchors);
    assert.equal(found.size,anchors.length,id+" repeated anchor");
    for(const [,ref] of html.matchAll(/<use href="#([^"]+)"/g))assert.ok(found.has(ref),id+" missing "+ref);
    for(const [,src] of html.matchAll(/<image href="([^"]+)"/g))if(!checked.has(src)){
      assert.ok(fs.existsSync(path.resolve(dir,src)),id+" "+src);
      checked.add(src);
    }
    for(const [,href] of html.matchAll(/<a href="([^"]*)"/g)){
      if(/^https?:/.test(href))continue;
      if(href.startsWith("#"))assert.ok(["#notes","#division"].includes(href)||found.has(href.slice(1)),id+" "+href);
      else{
        const url=new URL(href.replaceAll("&amp;","&"),"file:///east-germany.html");
        const target=key(url.searchParams.get("year"),url.searchParams.get("unit")||url.hash.slice(1));
        assert.ok(ids.has(target),id+" "+target);
      }
      links++;
    }
    for(const [,model,plate] of html.matchAll(/<article class="chart"(?: id="[^"]+")? data-model="([^"]*)">([\s\S]*?)<\/article>/g)){
      assert.ok(model&&plate.includes('aria-expanded="false"')&&plate.includes('class="plate"')&&plate.includes('data-man="1"'),id+" "+model);
      const vehicles=(plate.match(/data-vehicle=/g)||[]).length;
      if(model==="tank")assert.ok([10,13].includes(vehicles),id);
      if(model==="bmp"&&plate.includes("MSR-9")&&year>=1988){
        assert.equal(vehicles,10,id);
        assert.equal(plate.split('data-man="1"').length-1,88,id);
      }
      if(model==="earlyRifles"){
        assert.equal(plate.split('data-man="1"').length-1,111);
        assert.equal(plate.split('data-vehicle="mg"').length-1,6);
      }
      if(model==="su76")assert.equal(vehicles,5,id);
      if(model==="police")assert.ok(model&&plate.includes('data-vehicle="bicycle"'));
      diagrams++;
    }
    const qty=v=>html.split('data-vehicle="'+v+'"').length-1;
    if(id==="1952/gotha"){assert.equal(qty("t34"),50);assert.equal(qty("su76"),15)}
    if(id==="1988/9pd")assert.equal(qty("bmp2"),20);
    if(id==="1988/1msd"){
      const pr=els.roster.innerHTML.split("<h2>1st Tank Regiment</h2>")[1].split("</section>")[0];
      assert.equal(pr.split('data-vehicle="t55"').length-1,94);
      assert.equal(qty("sa13"),0);assert.equal(qty("zsu"),16);
      assert.ok(html.includes("9th Motor Rifle Company")&&html.includes("PR-1"));
      assert.equal(qty("sa6"),16);
    }
    if(id==="1988/7pd"||id==="1989/7pd"){
      const msr=els.roster.innerHTML.split("<h2>7th Motor Rifle Regiment</h2>")[1].split("</section>")[0];
      assert.equal(msr.split(year===1988?'data-vehicle="t55"':'data-vehicle="t72"').length-1,year===1988?40:31);
    }
    if(id==="1988/mb3")assert.equal(qty("sa4"),18);
    if(id==="1989/1msd")assert.ok(html.includes("Abas-4")&&!html.includes("1st Tank Regiment"));
  }
  console.log(year,records.length,"records,",diagrams-before,"diagrams");
}
assert.equal(DDR.length,DDR.filter(d=>periods.some(p=>p.getAttribute()==="?year="+d.year)).length);
console.log({records:DDR.length,units,diagrams,links,images:checked.size});
