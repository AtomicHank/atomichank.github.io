// Run with node scripts/check_soviet_index.cjs after rebuilding the local data.
"use strict";
const assert=require("node:assert/strict");
const path=require("node:path");
const fs=require("node:fs");
const dir=path.resolve(__dirname,"../milhist/unit_indexes/soviet");
global.window={};
for (const file of ["data","models","graphics"]) require(path.join(dir,file+".js"));
const SU=window.SU;
const directory=JSON.parse(fs.readFileSync(path.join(dir,"directory.json"),"utf8"));
const entries=directory.flatMap(group=>group.units.length?group.units:[group]);
const urls=new Set(entries.map(row=>row.url));
const records=Object.values(SU.records);
assert.equal(directory.length,SU.groups.length);
assert.equal(records.length,urls.size);
assert.equal(records.flatMap(r=>r.labels).length,entries.length);
const seen=new Set();
const symbolIds=new Set();
let rosters=0, reports=0, units=0, leaves=0;
function validateChart(c,parent,ctx) {
  if(c.children?.length){
    for(const sub of c.children)validateChart(sub,c,ctx);
    return;
  }
  leaves++;
  const key=[c.role,c.kind,c.kit,c.level,c.personnel,c.count,c.crew,ctx.special].join("|");
  if(seen.has(key))return;
  seen.add(key);
  const svg=SU.diagram(c,parent,ctx);
  assert.match(svg,/<svg/);
  assert.doesNotMatch(svg,/NaN|undefined|Infinity/);
  // Multiple company diagrams share the page. Each crew reference must
  // resolve to a symbol in its own diagram without collisions.
  const local=new Set();
  for(const [,id] of svg.matchAll(/<symbol id="([^"]+)"/g)){
    assert.ok(!symbolIds.has(id),"Duplicate inline symbol "+id);
    symbolIds.add(id);
    local.add(id);
  }
  for(const [,ref] of svg.matchAll(/<use href="#([^"]+)"/g))
    assert.ok(local.has(ref),"Missing crew silhouette "+ref);
  for(const [,ref] of svg.matchAll(/<image [^>]*href="([^"]+)"/g))
    assert.ok(fs.existsSync(path.resolve(dir,"..",ref)),ref);
  assert.ok(SU.diagramNote(c,parent,ctx));
}
function checkUnit(ctx){
  const children=SU.model(ctx);
  for(const c of children)validateChart(c,ctx,ctx);
  if(!children.length&&["company","platoon","section","squad"].includes(ctx.level)){
    const c=SU.illustration(ctx);
    if(c)validateChart(c,{name:ctx.parent,...SU.classify(ctx.parent)},ctx);
  }
}
function checkRows(rows,r,year,parent,kit){
  for(const [name,value,key,nested] of rows){
    if(!name&&kit)continue;
    assert.ok(name&&name.trim(),r.url);
    if(key&&!key.startsWith("https://www.ww2.dk/"))assert.ok(SU.records[key],key);
    units++;
    const ctx={name,...SU.classify(name,parent),parent,year,equipment:kit?value:""};
    if(nested)checkRows(nested,r,year,name,false);
    else checkUnit(ctx);
  }
}
for(const r of records){
  assert.ok(urls.delete(r.url),r.url);
  assert.ok(1945<=r.from&&r.from<=r.to&&r.to<=1991,r.url);
  for(const [start,end,,key] of [...r.parents||[],...r.hq||[]]){
    assert.ok(!end||start<=end,r.url);
    assert.ok(!key||SU.records[key],key);
  }
  const name=r.labels[0][1];
  for(const [year,,rows,end] of [...r.org||[],...r.kit||[]]){
    assert.ok(!year||year>=r.from&&year<=r.to,r.url);
    assert.ok(!end||end>=year,r.url);
    assert.ok(rows.length);
  }
  for(const [y,,rows] of r.org||[]){rosters++;checkRows(rows,r,y||r.from,name,false);}
  for(const [y,,rows] of r.kit||[]){reports++;checkRows(rows,r,y||r.from,name,true);}
  if(!r.org)checkUnit({name,...SU.classify(name),year:r.from,parent:""});
}
assert.equal(urls.size,0);
const division=SU.records["msd-39gvmsd"];
const itb=/^23rd independent Tank Battalion/i;
assert.deepEqual(division.org.filter(([,,rows])=>rows.some(row=>itb.test(row[0]))).map(a=>a[0]),[1970,1980,1988]);
const [name,equipment]=division.kit.find(([y])=>y===1990)[2].find(row=>itb.test(row[0]));
assert.match(equipment,/31 T-80/);
const ctx={name,role:"armor",level:"battalion",left:"23",parent:division.labels[0][1],year:1990,equipment,special:"23itb"};
const tree=SU.model(ctx);
assert.equal(tree.length,9);
assert.equal(tree.filter(c=>c.name.includes("Tank Company")).length,3);
checkUnit(ctx);
console.log({entries:entries.length,records:records.length,rosters,reports,units,leaves,diagramVariants:seen.size});

