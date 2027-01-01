"use strict";
// Exercise the offline country directories and every formation chart without a browser.
const assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path"),vm=require("node:vm");
const dir=path.resolve(__dirname,"../milhist/unit_indexes/century");
const read=name=>fs.readFileSync(path.resolve(dir,name),"utf8");
const resources=new Set();
const landing=read("../index.html");
const cards=[...landing.matchAll(/<a class="topic-card country" id="([^"]+)" href="([^"]+)" aria-label="([^"]+)">/g)];
const countries=new Map(cards.map(([,id,link])=>[id,link]));
assert.equal(countries.size,cards.length,"Duplicate country card");
const labels=cards.map(m=>m[3]);
assert.deepEqual(labels,[...labels].sort((a,b)=>a.localeCompare(b,"en")),"Country cards out of order");
for(const link of countries.values())assert(fs.existsSync(path.join(dir,"..",link)),link);
const total={countries:0,periods:0,datedRosters:0,formations:0,listedUnits:0,companies:0};
function verify(html,key,targets){
  const anchors=new Set(["notes","division"]);
  for(const [,anchor] of html.matchAll(/ id="([^"]+)"/g)){
    assert(!anchors.has(anchor),key+" duplicate #"+anchor);
    anchors.add(anchor);
  }
  for(const [,url] of html.matchAll(/(?:href|src)="([^"]+)"/g)){
    if(/^https?:/.test(url))continue;
    if(url.startsWith("#"))assert(anchors.has(url.slice(1)),key+" missing "+url);
    else if(url.startsWith("?")){
      const dst=new URL(url.replaceAll("&amp;","&"),"https://example.org/");
      const unit=dst.searchParams.get("unit")||dst.hash.slice(1);
      const route=[dst.searchParams.get("period"),dst.searchParams.get("year"),unit].filter(Boolean).join("/");
      assert(targets.has(route),key+" broken route "+url);
    }else if(!resources.has(url)){
      const [file,anchor]=url.split("#");
      const resolved=path.resolve(dir,file.split("?")[0]);
      assert(fs.existsSync(resolved)&&fs.readdirSync(path.dirname(resolved)).includes(path.basename(resolved)),key+" missing "+url);
      if(anchor)assert(read(file).includes('id="'+anchor+'"'),key+" missing "+url);
      resources.add(url);
    }
  }
}
for(const file of fs.readdirSync(dir).filter(f=>f.endsWith(".html"))){
  const id=file.slice(0,-5),html=read(file),home=read("../"+file);
  const meta=html.match(/id="period-data">([\s\S]*?)<\/script>/)[1];
  const catalog=JSON.parse(meta);
  assert.equal(countries.get(id),file,id+" country card");
  for(const [,flag] of home.matchAll(/<img[^>]+src="(flags\/[^"]+)"/g))
    assert(fs.existsSync(path.join(dir,"..",flag)),id+" missing "+flag);
  const files=Array.from(html.matchAll(/<script src="([^"]+)"/g),m=>m[1]);
  const scripts=files.map(f=>new vm.Script(read(f),{filename:f}));
  const nodes={"period-data":{textContent:meta},profiles:{},intro:{},phase:{},banner:{},years:{querySelectorAll:()=>[]},
    lookup:{addEventListener(){}},overview:{},notes:{},roster:{addEventListener(){}}};
  const ctx=vm.createContext({URL,URLSearchParams,location:{search:""},document:{
    getElementById:key=>nodes[key],querySelector:()=>({dataset:{country:id},textContent:id}),addEventListener(){}
  }});
  ctx.window=ctx;
  const start=files.indexOf("directory.js");
  for(const script of scripts.slice(0,start))script.runInContext(ctx);
  const data=ctx.Century.data,targets=new Set(),dated=new Set(),rendered=new Set();
  for(const d of data){
    const year=d.period+"/"+d.year,key=year+"/"+d.id;
    assert(!targets.has(key),key);
    assert(catalog[d.period]&&catalog[d.period][0]<=d.year&&catalog[d.period][1]>=d.year,id+" "+key);
    assert(d.sources.length&&d.sources.every(([name,url])=>name&&(!url||/^https?:/.test(url))),key+" missing source");
    assert(d.groups.length&&d.groups.every(g=>g.units.length),key+" empty group");
    targets.add(key).add(year).add(d.period);
    dated.add(year);
  }
  // The history panel can also deep-link directly to a year or a formation.
  for(const [,link] of home.matchAll(/href="century\/([^"?]+\.html\?[^"]+)"/g)){
    if(!link.startsWith(file+"?"))continue;
    const url=new URL(link.replaceAll("&amp;","&"),"https://example.org/");
    const target=["period","year","unit"].map(key=>url.searchParams.get(key)).filter(Boolean).join("/");
    assert(targets.has(target),id+" invalid link "+link);
  }
  const clear=()=>{for(const node of Object.values(nodes))node.innerHTML=""};
  for(const period of Object.keys(catalog)){
    const key=id+"/"+period,link='href="century/'+file+'?period='+period+'"';
    assert(home.includes(link),key+" country link missing");
    assert(targets.has(period),key+" no records");
    clear();
    ctx.location.search="?period="+period;
    scripts[start].runInContext(ctx);
    const matches=nodes.years.innerHTML.match(/class="formation"/g)||[];
    assert.equal(matches.length,data.filter(d=>d.period===period).length,key);
    verify(nodes.years.innerHTML+nodes.overview.innerHTML+nodes.banner.innerHTML,key,targets);
    total.periods++;
  }
  for(const d of data){
    clear();
    const key=[id,d.period,d.year,d.id].join("/");
    ctx.location.search="?period="+d.period+"&year="+d.year+"&unit="+d.id;
    for(let i=start;i<files.length;i++)if(!files[i].endsWith("cold-war-gallery.js"))scripts[i].runInContext(ctx);
    const {current,kinds,structure}=ctx.FormationIndex;
    assert.equal(current.id,d.id);
    assert(kinds[d.kind],key);
    const [,,,periodFlag,changes]=catalog[d.period];
    if(!d.affiliation&&changes){
      const start=Object.keys(changes).map(Number).filter(year=>year<=d.year).sort((a,b)=>b-a)[0];
      const expected="../flags/"+(changes[start]||periodFlag);
      assert.equal(ctx.FormationIndex.flag,expected,key+" flag for year");
      assert(ctx.FormationIndex.companyBadges.includes(expected),key+" company flag for year");
    }
    if(d.affiliation){
      const banner={
        be:"belgium-national","free-france":"france-free",vichy:"france",
        pt:d.year<1910?"portugal-kingdom":"portugal-national",paigc:"guinea-bissau-paigc",
        mpla:"angola-mpla",fnla:"angola-fnla",unita:"angola-unita",
        frelimo:"mozambique-frelimo",renamo:"mozambique-renamo",
        british:id==="somalia"&&d.year>=1903&&d.year<1960?"somalia-"+(d.year<1950?1903:d.year<1952?1950:1952):
          id==="myanmar"&&d.year===1942?"myanmar-1941":"uk-union",bda:"japan-imperial",
              de:"tanzania-german",tanganyika:"tanzania-1961",sa:d.year<1928?"south-africa-1912":"south-africa-1928",
      swapo:"namibia-swapo",zanla:"zimbabwe-zanla",zipra:"zimbabwe-zipra",spla:"sudan-spla",
      ethiopia:d.year<1974?"ethiopia-1914":d.year<1975?"ethiopia-1974":d.year<1987?"ethiopia-1975":"ethiopia-1987",
      elf:"eritrea-1952",eplf:"eritrea-eplf",dervish:"somalia-dervish",
      somaliland:d.year<1996?"somalia-1991":"somalia-somaliland",
      biafra:"nigeria-biafra",northern:"nigeria-north",southern:"nigeria-south",
      us:"united-states-48",fr:"france",it:d.year<1946?"italy-savoy":"somalia-1946",tr:"turkey-ottoman",bna:"myanmar-1943",
        es:d.year<1931?"spain-royal":d.year<1936?"spain-2nd":d.year<1939?"spain-nationalist":"spain-franco",
        taliban:"afghanistan-1997"
      }[d.affiliation]||id+"-"+d.affiliation;
      const expected="../flags/"+banner+".svg";
      assert.equal(ctx.FormationIndex.flag,expected,key+" formation flag");
      assert(ctx.FormationIndex.symbol(d).includes(expected),key+" marker flag");
      assert(ctx.FormationIndex.companyBadges.includes(expected),key+" company flag");
    }
    const chart=Object.values(nodes).map(n=>n.innerHTML).join("");
    const bad=chart.search(/undefined|NaN|object Object|\uFFFD/);
    if(bad>=0)assert.fail(key+" invalid markup "+chart.slice(bad-50,bad+60));
    verify(chart,key,targets);
    if(id==="chad"&&d.year===1993&&d.number==="3"){
      const rolls=d.groups.flatMap(g=>g.units.flatMap(u=>u.roll));
      assert.equal(rolls.reduce((sum,[,n])=>sum+n,0),1100,key+" 3rd Infantry Regiment");
    }
    if(d.year===1998&&d.sources.some(([s])=>s.includes("S/1998/1203"))){
      const expected={"central-african-republic":150,"burkina-faso":125,chad:124,"cote-divoire":233,gabon:128,mali:130,togo:126}[id];
      if(expected)assert.equal(d.groups[0].units[0].roll.reduce((sum,[,n])=>sum+n,0),expected,key+" UN return");
    }
    let count=0;
    for(const g of d.groups)for(const u of g.units){
      assert(u.title&&u.kind&&kinds[u.kind]&&["reg","bn","co","list"].includes(u.level),key+" "+JSON.stringify(u));
      if(u.link)assert(ctx.FormationIndex.get(u.link),key+" missing "+u.link);
      if(id==="soviet-union"&&d.year===1945&&d.level==="corps")assert(u.link,key+" missing division link "+u.title);
      const s=structure(u),cards=[...s.attached,...s.battalions.flatMap(b=>b.children)];
      assert.equal(!!cards.length,u.level!=="list",key+" "+u.title);
      for(const c of cards)assert(c.note&&c.name,key+" "+u.title);
      if(u.roll)assert.deepEqual(cards[0]?.roll,u.roll,key+" missing personnel diagram");
      for(const [name,n,,scale=1] of u.roll||[]){
        assert(name&&n>0&&scale>0&&Number.isInteger(n/scale),key+" invalid figure count "+name);
      }
      if(u.fleet){
        const tankCompanies=cards.filter(c=>c.kind==="armor");
        assert(tankCompanies.every(c=>c.vehicle===u.fleet.model.toLowerCase()),key+" incorrect vehicle");
        const tanks=tankCompanies.flatMap(c=>[1,...c.tanks]);
        assert.equal(tanks.reduce((a,b)=>a+b,0),u.fleet.quantity,key+" vehicle count");
      }
      if(u.origin){
        const flag="../flags/"+u.origin+".svg";
        assert(chart.includes(flag),key+" missing territorial marker "+u.title);
        for(const c of cards)assert(c.badges?.includes(flag),key+" missing territorial company flag "+u.title);
      }
      if(u.platoons)assert.equal(cards[0].platoons,u.platoons,key+" platoons");
      if(u.tanks){
        assert.equal(cards[0].vehicle,"t55",key+" tank profile");
        assert.equal(1+cards[0].tanks.reduce((a,b)=>a+b,0),u.tanks,key+" command and platoon tanks");
      }
      if(u.pieces){
        const c=cards[0];
        assert.equal(c.pieces.length,c.platoons,key+" weapon sections");
        if(u.kind==="recon")assert(c.noVehicleHQ&&c.vehicle==="wheeled",key+" armoured car allocation");
        assert.equal(c.pieces.reduce((a,b)=>a+b,0),u.pieces,key+" battery strength");
      }
      if(u.casspir){
        const c=cards[0];
        assert(c.noVehicleHQ&&c.vehicle==="casspir"&&c.platoons*c.strength===12,key+" Casspir company");
      }
      if(id==="gambia"&&d.year===1923&&u.kind==="inf"&&!u.roll){
        const c=cards[0];
        assert.equal(c.hq+c.platoons*(c.command+c.sizes.reduce((a,b)=>a+b,0)),158,key+" company total");
      }
      if(id==="namibia"&&d.year===1988&&u.short==="911")assert.equal(cards.length,6,key+" HQ and five companies");
      if(id==="ghana"&&d.year===1914&&["pioneer","inf"].includes(u.kind))assert(cards[0].attachedGun,key+" machine gun");
      if(d.affiliation==="it"&&d.year===1940&&["eritrea","ethiopia","somalia"].includes(id)&&u.kind==="inf"&&u.level==="bn"){
        const rifles=cards.filter(c=>c.kind==="inf"),mg=cards.find(c=>c.kind==="mg");
        assert.equal(rifles.length,3,key+" rifle companies");
        for(const c of rifles){
          assert(c.lightGuns&&c.platoons===2&&c.groups===3,key+" platoons and squads");
          assert.equal(c.hq+c.platoons*(c.command+c.sizes.reduce((a,b)=>a+b,0)),121,key+" rifle personnel");
        }
        assert.equal(mg.platoons*mg.strength,6,key+" medium machine guns");
        assert.equal(mg.hq+mg.platoons*mg.crew*mg.strength,94,key+" machine gun personnel");
      }
      if(id==="north-korea"&&d.year===1950&&u.kind==="armor"&&u.level==="reg"){
        const tanks=c=>1+(c.tanks||[]).reduce((a,b)=>a+b,0);
        assert.equal(s.attached.length,1,key);
        assert(s.attached[0].commandTank,key);
        assert.equal(s.battalions.length,3,key);
        for(const bn of s.battalions){
          assert.deepEqual(Array.from(bn.children,tanks),[1,4,4,4],key+" battalion tanks");
        }
        assert.equal(cards.reduce((sum,c)=>sum+tanks(c),0),40,key+" regimental strength");
      }
      if(id==="suriname"&&d.year===1975&&u.kind==="inf"&&u.short!=="T"){
        for(const c of cards)assert.equal(c.platoons+Number(!!c.weapons),d.period==="tris"?4:3,key);
      }
      if(id==="malaysia"&&d.year===1933)assert.equal(cards[0].roll[0][1],25,key+" recruits");
      if(id==="sri-lanka"&&d.year===1995&&u.note?.startsWith("10 ")){
        assert.equal(cards[0].tanks.reduce((sum,n)=>sum+n,1),10,key+" vehicles");
      }
      if(id==="afghanistan"&&d.year===1937&&u.kind==="inf"&&u.level==="reg"){
        assert.equal(s.battalions.length,3,key+" battalions per regiment");
        for(const bn of s.battalions){
          assert.equal(bn.children.filter(c=>c.kind==="inf").length,3,key+" rifle companies");
          assert.equal(bn.children.filter(c=>c.kind==="mg").length,1,key+" machine gun company");
        }
      }
      if(id==="libya"&&d.year===1940&&d.number==="LY"){
        if(u.kind==="inf"){
          assert.equal(cards[0].platoons,3,key+" rifle platoons");
          assert.equal(cards[0].groups*cards[0].platoons,12,key+" light machine guns");
          assert(cards[0].gunPlatoon,key+" machine gun platoon");
        }
        if(u.kind==="hq")assert(cards[0].antiTankHQ,key+" anti-tank platoon");
      }
      if(id==="oman"&&d.year===1992&&u.companies){
        assert.equal(cards.filter(c=>c.kind===u.kind).length,u.companies,key+" subunits");
      }
      if(d.year>=1990&&u.kind==="armor"&&u.level!=="list"){
        const expected={qatar:"amx30",bahrain:"m60",oman:"m60",kuwait:d.year===2000?"m1a2":"chieftain","united-arab-emirates":"amx30",
          "saudi-arabia":d.number==="4"?"amx30":"m60"}[id];
        if(expected)for(const c of cards.filter(c=>c.kind==="armor"))assert.equal(c.vehicle,expected,key+" tank type");
      }
      const companyStrength=id==="latvia"&&d.year===1915?267:id==="bolivia"&&d.year===1932?100:
        id==="algeria"&&d.year===1956&&!d.affiliation&&u.level==="co"?110:id==="philippines"&&d.year===1898?110:0;
      if(companyStrength&&u.kind==="inf")for(const c of cards.filter(c=>c.kind==="inf")){
        const strength=c.hq+c.platoons*(c.command+c.sizes.reduce((sum,n)=>sum+n,0));
        assert.equal(strength,companyStrength,key+" company strength");
      }
      if(["latvia","estonia"].includes(id)&&u.level==="co"&&/^\d+ bayonets$/.test(u.note)){
        assert.equal(cards[0].rifles.reduce((sum,n)=>sum+n,0),parseInt(u.note),key+" rifle strength");
      }
      if(id==="ukraine"&&d.period==="galicia"&&u.kind==="inf"&&u.level==="bn"){
        assert.equal(cards.filter(c=>c.kind==="inf").length,4,key+" companies per kurin");
      }
      count+=cards.length;
      total.listedUnits++;
    }
    assert.equal((nodes.roster.innerHTML.match(/class="plate"/g)||[]).length,count,key);
    if(count)rendered.add(d.period);
    total.companies+=count;
  }
  assert.equal(rendered.size,Object.keys(catalog).length,id+" missing company charts");
  total.countries++;
  total.datedRosters+=dated.size;
  total.formations+=data.length;
}
console.log(total);
