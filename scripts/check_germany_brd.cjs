"use strict";
// Render every formation using the scripts included by the offline page.
const fs=require("node:fs"),path=require("node:path"),vm=require("node:vm"),assert=require("node:assert/strict");
const dir=path.resolve(__dirname,"../milhist/unit_indexes/germany");
const read=f=>fs.readFileSync(path.resolve(dir,f),"utf8");
const home=read("west-germany.html");
const files=Array.from(home.matchAll(/<script src="([^"]+)"/g),m=>m[1]);
const index=files.indexOf("brd-index.js");
const scripts=files.map(f=>new vm.Script(read(f),{filename:f}));
const periods=Array.from(home.matchAll(/<a class="year featured" href="(\?year=\d+)">.*?<img src="([^"]+)".*?<strong>([^<]+)<\/strong><span>([^<]+)<\/span>/g),
  ([,href,src,text,title])=>({getAttribute:()=>href,querySelector:tag=>({textContent:tag==="strong"?text:title,getAttribute:()=>src})}));
assert.equal(periods.length,8);
assert.ok(read("../germany.html").includes('href="germany/west-germany.html"'));
for(const [,src] of home.matchAll(/(?:href|src)="([^"?]+)"/g)){
  if(!src.startsWith("http"))assert.ok(fs.existsSync(path.resolve(dir,src.split("#")[0])),src);
}
global.window=global;
global.BRD=[];
const els={intro:{},notes:{},roster:{addEventListener(){}}};
global.document={querySelectorAll:()=>periods,getElementById:id=>els[id],addEventListener(){}};
global.location={};
scripts.slice(0,index).forEach(s=>s.runInThisContext());
const key=(year,id)=>year+"/"+id;
const ids=new Set(BRD.map(d=>key(d.year,d.id)));
assert.equal(ids.size,BRD.length);
const checked=new Set();
let police=0,links=0,diagrams=0,units=0;
for(const node of periods){
  const year=Number(node.getAttribute().slice(6));
  const records=BRD.filter(d=>d.year===year);
  assert.ok(records.length);
  const markers=new Map();
  if(year>=1958)assert.equal(records.filter(d=>/^div/.test(d.id)).length,year===1958?9:12);
  let before=diagrams;
  for(const d of records){
    const id=key(year,d.id);
    location.search="?year="+year+"&unit="+d.id;
    assert.match(d.id,/^[a-z0-9-]+$/,id);
    assert.ok(!d.parent||ids.has(key(year,d.parent)),id+" "+d.parent);
    assert.ok(d.date&&d.title&&d.sources.length&&d.groups.length,id);
    for(const [name,url] of d.sources)if(url)assert.ok(/^https?:/.test(url),id+" "+name);
    for(const el of Object.values(els))el.innerHTML="";
    for(let i=index;i<files.length;i++){
      if(files[i]==="cold-war-gallery.js")continue;
      try{scripts[i].runInThisContext()}catch(e){throw new Error(id+": "+e.stack)}
    }
    if(/^div/.test(d.id)&&year>=1978)assert.equal(d.groups.filter(g=>g.level==="bde").length,3,id);
    const mark=BRDIndex.symbol(d);
    assert.ok(!markers.has(mark),id+" duplicate marker "+markers.get(mark));
    markers.set(mark,id);
    for(const g of d.groups)for(const u of g.units){
      assert.ok(u.title&&u.code&&BRDIndex.roles[u.kind]&&BRDIndex.levels[u.level],id+" "+JSON.stringify(u));
      const model=BRDIndex.companies(u,g);
      assert.equal(!!model.length,u.level!=="hq",id+" "+u.title);
      if(u.level==="co")assert.equal(model.length,1);
      const kits=model.flatMap(c=>c.panels.flatMap(p=>p.rows.map(r=>r.kit)));
      const qty=k=>kits.filter(v=>v===k).length;
      if(u.kind==="tank")assert.equal(qty("leo1")+qty("leo2")+qty("m47")+qty("m48"),year>=1985&&u.companies!==4?41:54,id+" "+u.code);
      if(u.kind==="mixedTank")assert.equal(qty("marder"),11);
      if(u.kind==="mixedMech")assert.equal(qty("marder"),24);
      if(u.kind==="mech"&&u.level==="bn"&&year>=1985&&u.third)assert.equal(qty("mort113"),6);
      if(u.code==="PzBtl 23"&&year===1989)assert.equal(qty("leo2"),41);
      if(u.code==="RakArtBtl 122"&&year===1990)assert.equal(qty("mlrs"),16);
      if(u.code==="FArtBtl 11"&&year===1989)assert.equal(qty("m110")+qty("fh70"),36);
      if(year===1989){
        const sizes={"FmBtl 1":3,"SanBtl 1":8,"NschBtl 1":7,"InstBtl 1":5,"FErsBtl 11":5,
          "FlaRgt 1":8,"PzBtl 164":5,"PzBtl 174":5,"GebPzBtl 8":5,"PzArtBtl 15":3,"FArtBtl 11":5,
          "FschJgBtl 251":5,"FschJgBtl 254":4,"BeobBtl 13":4,"FlgAbt 161":2,"LfzTAbt 162":2};
        if(sizes[u.code])assert.equal(model.length,sizes[u.code],id+" "+u.code);
        if(u.code==="FlgAbt 161")assert.equal(qty("bo105"),56);
        if(u.code==="PzAufklBtl 1")assert.deepEqual([qty("leo1"),qty("luchs"),qty("fuchs")],[34,10,10]);
        if(u.code==="PzGrenBtl 12")assert.equal(qty("marder"),24);
        if(u.code==="PzGrenBtl 22")assert.equal(qty("marder"),35);
      }
      if(d.kind==="police"&&u.kind==="police"&&u.level==="bn")police+=model.length;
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
        const url=new URL(href.replaceAll("&amp;","&"),"file:///west-germany.html");
        const target=key(url.searchParams.get("year"),url.searchParams.get("unit")||url.hash.slice(1));
        assert.ok(ids.has(target),id+" "+target);
      }
      links++;
    }
    for(const [,model,plate] of html.matchAll(/<article class="chart"(?: id="[^"]+")? data-model="([^"]*)">([\s\S]*?)<\/article>/g)){
      assert.ok(model&&plate.includes('aria-expanded="false"')&&plate.includes('class="plate"')&&plate.includes('data-crew='),id+" "+model);
      if(model==="tank")assert.equal((plate.match(/data-kit="(?:leo1|leo2|m47|m48)"/g)||[]).length,year>=1985?13:17,id);
      diagrams++;
    }
  }
  console.log(year,records.length,"records,",diagrams-before,"diagrams");
}
assert.equal(BRD.length,BRD.filter(d=>periods.some(p=>p.getAttribute()==="?year="+d.year)).length);
assert.equal(police,84);
console.log({records:BRD.length,units,diagrams,links,images:checked.size});
