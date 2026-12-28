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
let entries = 0, named = 0, diagrams = 0;
function inspect(html) {
  assert(!/undefined|NaN|â€/.test(html));
  for (const [, file] of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
    if (!/^(https?:|data:|#)/.test(file)) files.add(file.split(/[?#]/)[0]);
  }
}
inspect(page);
assert.equal(cw.periods.length, 7);
for (const row of cw.rows) {
  assert(row.name && row.station && row.from <= row.to && row.from >= 1946 && row.to <= 1976);
  assert(row.sources.length && row.sources.every(s=>s[0] && /^https?:/.test(s[1])), row.name);
  assert(!/\b(Korea|Vietnam)\b/.test(row.station), row.station);
}
for (const [, file] of cw.archives) files.add("US Divisions/" + file);
for (let y=1946; y<=1976; y++) {
  assert.equal(cw.periods.filter(p=>p.start<=y && p.end>=y).length, 1);
  const units = cw.rows.filter(r=>r.from<=y && r.to>=y);
  assert.deepEqual([...new Set(units.map(r=>r.component))].sort(), ["ng","ra","usar"]);
  const urls = new Set();
  for (const r of units) {
    entries++;
    const key = cw.slug(r);
    assert(!urls.has(key), y + " " + key);
    urls.add(key);
    used.add(key);
    const groups = cw.build(r,y);
    const mix = cw.mix(r,y);
    if (mix) assert(mix.parts.every(([n])=>n>0), key);
    assert(groups.length && groups.every(([,g])=>g.length), y+" "+key);
    if (groups.some(([,g])=>g.some(n=>!n.model))) named++;
    inspect(cw.symbol(r,y,r.name,cw.base(r)));
    function check(n) {
      assert(n.name && n.children.length, key);
      for (const child of n.children) {
        if (child.children) check(child);
        else {
          diagrams++;
          inspect(cw.diagram(r,y,child,n.name));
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
for (const file of files) assert(fs.existsSync(path.join(root, decodeURIComponent(file))),file);
console.log({entries, timelines:used.size, named, diagrams, localFiles:files.size});
