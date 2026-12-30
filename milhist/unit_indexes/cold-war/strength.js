"use strict";
(function(cw) {
  // Battalion totals, not assignments. Do not use these figures to invent
  // numbered units or to carry a dated roster into the surrounding years.
  const tables = new Map();
  function add(date, codes, infantry, mechanized, tanks, airborne=0, airAssault=0) {
    for (const code of codes.split(" ")) {
      tables.set(date + code, [infantry,mechanized,tanks,airborne,airAssault]);
    }
  }
  // Wilson, Maneuver and Firepower, tables 24–25, 29 and 32–33.
  // Skip rows with conflicting column totals in the digitized tables.
  add(1965,"3AD 4AD",0,5,6);
  add(1965,"3ID 24ID",0,7,3);
  add(1965,"4ID",5,2,2);
  add(1965,"5ID",8,0,2);
  add(1965,"25ID",6,1,1);
  add(1965,"26ID 28ID 29ID 30ID 31ID 32ID 33ID 36ID 37ID 38ID 39ID 41ID 42ID 45ID 46ID 47ID 49ID 63ID 77ID 81ID 83ID 90ID 102ID",6,0,2);
  add(1965,"2AD 27AD 48AD 49AD 50AD",0,4,5);
  add(1965,"29B",3,0,0);
  add(1965,"69B",2,0,0);
  add(1965,"92B",4,0,1);
  add(1965,"157B 191B",1,1,2);
  add(1965,"187B",3,0,1);
  add(1965,"193B",1,1,0,1);
  add(1965,"197B",2,1,1);
  add(1965,"205B",3,1,1);
  add(1969,"1AD 2AD",0,4,4);
  add(1969,"3AD 4AD",0,5,6);
  add(1969,"3ID 8ID",0,6,4);
  add(1969,"5ID",0,8,2);
  add(1969,"24ID",0,6,3);
  add(1969,"82ID",0,0,0,9);
  add(1969,"29B 193B",3,0,0);
  add(1969,"171B 172B",0,2,0);
  add(1969,"194B",1,0,2);
  add(1974,"1AD 3AD 49AD",0,5,6);
  add(1974,"1CD",0,2,4);
  add(1974,"1ID",0,5,5);
  add(1974,"2AD",0,4,4);
  add(1974,"3ID 8ID",0,6,5);
  add(1974,"4ID 40ID",0,6,4);
  add(1974,"9ID",7,1,1);
  add(1974,"25ID",6,0,0);
  add(1974,"26ID 28ID 38ID 42ID 47ID",8,1,1);
  add(1974,"82ID",0,0,1,9);
  add(1974,"101ID",0,0,0,0,9);
  add(1974,"30A 155A",0,1,2);
  add(1974,"30B 31A 32B 48B 67B 81B 157B 218B",0,2,1);
  add(1974,"33B 39B 41B 45B 53B 69B 92B 172B 187B 205B 256B",3,0,0);
  add(1974,"193B",2,1,0);
  add(1974,"197B",1,1,1);

  cw.mix = (r,y) => {
    if (y >= 1977) return cw.lateStrength(r,y);
    if (r.type === "training" || r.type === "headquarters") return;
    const formation = cw.structure(r,y);
    if (cw.division(r) && (formation === "triangular" || formation === "pentomic")) {
      const pent = formation === "pentomic";
      return {
        title:"Standard organization", level:pent ? "battalion" : "regiment",
        parts:[[pent ? 5 : 3, pent ? "battle groups" : "regiments", cw.base(r)]]
      };
    }
    if (formation !== "road") return;
    const code = cw.division(r) ? r.id : !r.id && /Brigade/.test(r.name) ?
      parseInt(r.name) + (r.type === "armorBrigade" ? "A" : "B") : "";
    const date = y < 1968 ? 1965 : y < 1973 ? 1969 : 1974;
    const counts = tables.get(date + code);
    if (!counts || !cw.rows.some(v=>v.component===r.component && v.from<=date && v.to>=date &&
        (cw.division(r) ? v.id===code && cw.division(v) : v.name===r.name))) return;
    const chapter = {1965:11,1969:12,1974:13}[date];
    const number = {1965: cw.division(r) ? 24 : 25,1969:29,1974:cw.division(r) ? 32 : 33}[date];
    const kinds = ["infantry","mechanized","armor","airborne","air assault"];
    const parts = counts.map((count,i)=>[count,kinds[i],i<3 ? kinds[i] : "infantry"]).filter(v=>v[0]);
    const src = "https://webdoc.sub.gwdg.de/ebook/p/2005/CMH_2/www.army.mil/cmh-pg/books/lineage/m-f/chapter";
    return {
      title:`${date === y ? "" : "Comparison · "}Maneuver battalions · June ${date}`,
      level:"battalion",parts,source:["Maneuver and Firepower · Table " + number,src + chapter + ".htm"]
    };
  };
})(window.coldWar);
