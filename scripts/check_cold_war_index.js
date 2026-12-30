// Run node scripts/check_cold_war_index.js from any directory. No network required.
"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const root = path.join(__dirname, "../milhist/unit_indexes");
global.window = global;
const page = fs.readFileSync(path.join(root, "cold-war.html"), "utf8");
for (const [, file] of page.matchAll(/<script defer src="([^"]+)"/g)) {
  if (file !== "cold-war/army.js") require(path.join(root, file));
}
const cw = window.coldWar;
const files = new Set();
const used = new Set();
let entries = 0, named = 0, diagrams = 0, datedPictures = 0;
function inspect(html) {
  assert(!/undefined|NaN|â€/.test(html));
  for (const [, file] of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
    if (!/^(https?:|data:|#)/.test(file)) files.add(file.split(/[?#]/)[0]);
  }
}
inspect(page);
const {early,late,drawdown,gwot} = cw.eras;
assert.deepEqual([early.start,early.end,late.start,late.end,drawdown.start,drawdown.end,gwot.start,gwot.end],
  [1946,1976,1977,1990,1990,2001,2001,2021]);
const catalog = fs.readFileSync(path.join(root,"united-states.html"),"utf8");
for (const era of Object.values(cw.eras)) {
  const periods = cw.periodsFor(era);
  const scoped = cw.recordsIn(era);
  assert(catalog.includes('href="'+era.home+'"'),era.title);
  assert.equal(periods.length,era === early ? 7 : 5);
  for (let y=era.start; y<=era.end; y++) {
    assert.equal(periods.filter(p=>p.start<=y && p.end>=y).length,1,era.title+" "+y);
  }
  for (const [year] of era.comparisons || []) {
    assert(scoped.some(r=>r.id===era.example && cw.division(r) && r.from<=year && r.to>=year));
  }
  for (const p of periods) {
    assert(scoped.some(r=>r.id===p.icon && cw.division(r) && r.from<=p.end && r.to>=p.end),p.title);
    assert(cw.patches[p.icon],p.icon);
  }
}
for (const [post,before,after] of drawdown.reflagging) {
  for (const [y,id] of [[1995,before],[1996,after]]) {
    const row = cw.rows.find(r=>r.id===id && cw.division(r) && r.from<=y && r.to>=y);
    assert.equal(row?.station,post,id+" headquarters in "+y);
  }
}
assert.equal(new Set(cw.periods.map(p=>p.key)).size, cw.periods.length);
for (const row of cw.rows) {
  assert(row.name && row.station && row.from <= row.to && row.from >= early.start && row.to <= gwot.end);
  assert(row.collection.startsWith("gwot-") ? row.from>=gwot.start : row.to<=drawdown.end);
  assert(row.to<=early.end || row.from>=late.start);
  assert(row.sources.length && row.sources.every(s=>s[0] && /^https?:/.test(s[1])), row.name);
  if (row.to<=early.end) assert(!/\b(Korea|Vietnam)\b/.test(row.station), row.station);
  if (row.from>=late.start && cw.division(row)) assert(cw.patches[row.id], row.name);
}
for (const [, file] of cw.archives) files.add("US Divisions/" + file);
const snapshots = [];
for (const era of Object.values(cw.eras)) {
  const rows = cw.recordsIn(era);
  for(let y=era.start;y<=era.end;y++) {
    if (era===drawdown && y===1990) continue; // the same chart is tested under Late Cold War
    snapshots.push([y,era,rows.filter(r=>r.from<=y && r.to>=y)]);
  }
}
const [sep,dec]=snapshots.filter(([y])=>y===2001).map(([, ,units])=>units);
assert.equal(sep.length,71);
assert(sep.every(r=>!dec.includes(r)));
assert(sep.every(r=>dec.some(d=>cw.slug(d)===cw.slug(r))));
assert.deepEqual(dec.filter(d=>!sep.some(r=>cw.slug(d)===cw.slug(r))).map(r=>r.name),["32nd Infantry Brigade"]);
const rainbow = dec.find(r=>r.id==="42ID");
assert.equal(cw.roster(rainbow,2001).find(([name])=>name===rainbow.response.title)[1].length,4);
assert(!cw.roster(rainbow,2002).some(([name])=>name===rainbow.response.title));
assert(cw.septemberAssignments["3ID"].length);
for (const [y,era,units] of snapshots) {
  assert.deepEqual([...new Set(units.map(r=>r.component))].sort(), ["ng","ra","usar"]);
  if (era===gwot) {
    const counts = ["ra","ng"].map(k=>units.filter(r=>r.component===k && cw.division(r)).length);
    assert.deepEqual(counts,[10,8],String(y));
    if (y>=2006) assert(units.filter(r=>r.component==="ra" && cw.division(r)).some(r=>r.modular));
    if (y===2021) {
      const teams = cw.build(units.find(r=>r.id==="4ID"),y).flatMap(([,nodes])=>nodes).filter(n=>n.team);
      const stryker=teams.find(n=>n.role==="stryker");
      assert.equal(stryker.children.filter(n=>n.name.startsWith("Stryker Infantry Battalion")).length,3);
      const armor=teams.find(n=>n.role==="armor");
      assert.equal(armor.children.filter(n=>n.name.startsWith("Combined Arms Battalion")).length,3);
    }
  } else if (y>=drawdown.start) {
    const operational = units.filter(r=>cw.division(r) && !r.cadre);
    const counts = ["ra","ng","usar"].map(k=>operational.filter(r=>r.component===k).length);
    assert.deepEqual(counts,y>=1996 ? [10,8,12] : [[18,10,12],[16,10,12],[14,10,12],[14,8,14],[12,8,14],[12,8,14]][y-1990],String(y));
    if (y>1990) for (const unit of operational) {
      assert(!cw.mix(unit,y) && !cw.snapshot(unit,y),unit.name);
      assert(cw.roster(unit,y).length, y+" "+unit.name+" needs a named roster");
    }
  }
  if (y>=late.start && y<=late.end) {
    const divs = units.filter(cw.division);
    for (const [component,count] of [["ra",y<1985?16:y<1986?17:18],["ng",y<1984?8:y<1985?9:10],["usar",12]]) {
      assert.equal(divs.filter(r=>r.component===component).length,count,component+" divisions in "+y);
    }
    const snapshots = divs.map(r=>cw.snapshot(r,y)).filter(Boolean);
    assert.equal(snapshots.length,y===1989?40:y===1979?34:y===1978?1:0, "dated charts in "+y);
    for (const d of divs) assert(cw.roster(d,y).length, y+" "+d.name+" needs a named roster");
    const ninth = divs.find(d=>d.id==="9ID");
    assert.equal(cw.structure(ninth,y),y<1980?"road":y<1986?"testbed":"motorized");
    if (y===1989) {
      const troops = units.find(r=>r.name==="45th Field Artillery Brigade");
      assert(!cw.roster(troops,y).flatMap(g=>g[1]).some(n=>n.includes("180th Infantry")));
      const first = cw.build(divs.find(d=>d.id==="1ID"),y);
      const battalion = first.flatMap(g=>g[1]).find(n=>n.name==="1st Battalion, 16th Infantry");
      assert(battalion.children.some(c=>c.name==="Company A" && c.picture.endsWith("/1-16-a.png")));
    }
  }
  const urls = new Set();
  for (const r of units) {
    entries++;
    const key = cw.slug(r);
    assert(!urls.has(key), y + " " + key);
    urls.add(key);
    used.add(key);
    const groups = cw.build(r,y);
    if (r.cadre) assert(groups.every(([,nodes])=>nodes.every(n=>!n.model)),key);
    if (r.exercise) assert(!groups.flatMap(([,nodes])=>nodes).some(n=>n.children.some(child=>child.children)),key);
    const mix = cw.mix(r,y);
    if (mix) assert(mix.parts.every(([n])=>n>0), key);
    assert(groups.length && groups.every(([,g])=>g.length), y+" "+key);
    if (groups.some(([,g])=>g.some(n=>!n.model))) named++;
    const symbol = cw.symbol(r,y,r.name,cw.base(r));
    if (y>=1997) assert(symbol.includes('class="patch"'),y+" missing insignia for "+r.name);
    inspect(symbol);
    function check(n) {
      assert(n.name && n.children.length, key);
      for (const child of n.children) {
        if (child.children) check(child);
        else {
          diagrams++;
          const html = cw.diagram(r,y,child,n.name);
          if (child.picture) {
            datedPictures++;
            assert.equal(y,1989);
            assert(html.includes(child.picture));
          } else assert(html.includes("cw-diagram"));
          inspect(html);
        }
      }
    }
    for (const [,nodes] of groups) nodes.forEach(check);
  }
  const marne = units.find(r=>r.id==="3ID");
  if (y===1955 || y===1960 || y===1964) {
    const names = cw.roster(marne,y).flatMap(([,names])=>names);
    if (y===1955) assert.equal(names.filter(s=>s.includes("Infantry Regiment")).length,3);
    if (y===1960) assert.equal(names.filter(s=>s.includes("Battle Group")).length,5);
    if (y===1964) assert.equal(names.filter(s=>s.includes("Brigade")).length,3);
  }
}
assert.equal(datedPictures,3325);
for (const file of files) assert(fs.existsSync(path.join(root, decodeURIComponent(file))),file);
console.log({entries, timelines:used.size, named, diagrams, datedPictures, localFiles:files.size});
