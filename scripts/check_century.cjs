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
// Keep current country coverage independent of the number of historical cards.
// Member list from https://www.un.org/en/about-us/member-states using the site's slugs.
const members=`
afghanistan albania algeria andorra angola antigua-and-barbuda argentina armenia australia austria
azerbaijan bahamas bahrain bangladesh barbados belarus belgium belize benin bhutan bolivia
bosnia-and-herzegovina botswana brazil brunei bulgaria burkina-faso burundi cape-verde cambodia
cameroon canada central-african-republic chad chile china colombia comoros republic-of-the-congo
costa-rica cote-divoire croatia cuba cyprus czech-republic north-korea dr-congo denmark djibouti
dominica dominican-republic ecuador egypt el-salvador equatorial-guinea eritrea estonia eswatini
ethiopia fiji finland france gabon gambia georgia germany ghana greece grenada guatemala guinea
guinea-bissau guyana haiti honduras hungary iceland india indonesia iran iraq ireland israel italy
jamaica japan jordan kazakhstan kenya kiribati kuwait kyrgyzstan laos latvia lebanon lesotho
liberia libya liechtenstein lithuania luxembourg madagascar malawi malaysia maldives mali malta
marshall-islands mauritania mauritius mexico micronesia monaco mongolia montenegro morocco
mozambique myanmar namibia nauru nepal netherlands new-zealand nicaragua niger nigeria
north-macedonia norway oman pakistan palau panama papua-new-guinea paraguay peru philippines poland
portugal qatar south-korea moldova romania russia rwanda saint-kitts-and-nevis saint-lucia
saint-vincent-and-the-grenadines samoa san-marino sao-tome-and-principe saudi-arabia senegal serbia
seychelles sierra-leone singapore slovakia slovenia solomon-islands somalia south-africa
south-sudan spain sri-lanka sudan suriname sweden switzerland syria tajikistan thailand timor-leste
togo tonga trinidad-and-tobago tunisia turkey turkmenistan tuvalu uganda ukraine
united-arab-emirates united-kingdom tanzania united-states uruguay uzbekistan vanuatu venezuela
vietnam yemen zambia zimbabwe`.trim().split(/\s+/);
assert.equal(new Set(members).size,193);
const observers=["vatican-city","palestine"];
const geographical=["kosovo","western-sahara","taiwan","cook-islands","niue"];
for(const slug of [...members,...observers,...geographical]){
  assert(countries.has(slug),slug+" missing country card");
  // The US and UK use separate directories.
  if(!["united-kingdom","united-states"].includes(slug)){
    assert(fs.existsSync(path.join(dir,slug+".html")),slug+" century directory");
  }
}
const total={countries:0,periods:0,multiYearPeriods:0,withOneRosterYear:0,datedRosters:0,formations:0,listedUnits:0,companies:0};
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
  if(id==="australia"){
    const units=data.filter(d=>d.period==="interwar"&&d.year===1921).flatMap(d=>d.groups.flatMap(g=>g.units));
    for(const [kind,count] of [["inf",60],["cav",23]]){
      const numbers=units.filter(u=>u.kind===kind&&u.level==="bn").map(u=>Number(u.short));
      assert.deepEqual(Array.from(numbers).sort((a,b)=>a-b),Array.from({length:count},(_,i)=>i+1),"1921 "+kind+" roll");
    }
  }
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
    if(catalog[period][0]<catalog[period][1]){
      total.multiYearPeriods++;
      if(new Set(data.filter(d=>d.period===period).map(d=>d.year)).size===1)total.withOneRosterYear++;
    }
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
      egyptian:"egypt-union",federation:"west-indies-1958",usww2:"united-states-48",nz:"new-zealand-national",
      usaustralia:"australia-national",australia:"australia-national",india:"india-national",
      jp:"japan-imperial",japan:"japan-imperial",indonesia:"indonesia-national",un:"western-sahara-un",
      aden:d.year>=1937&&d.year<1963?"yemen-aden":"uk-union",pdry:"yemen-south",yar:"yemen-north",
      rus:"russia",roc:"china-roc",
        ma:"morocco-national",mr:"mauritania-1959",polisario:"western-sahara-national",
        minurso:"western-sahara-un",anyany:"south-sudan-anyanya",
        splm:d.year<1995?"south-sudan-spla-1983":d.year===1995?"south-sudan-spla-1995":"sudan-spla",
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
      const expected=d.affiliation==="us"&&["haiti","cuba","dominican-republic","panama","nicaragua","grenada"].includes(id)
        ?"../flags/united-states"+(d.year<1908?"-45.svg":d.year<1912?"-46.svg":d.year<1959?"-48.svg":d.year===1959?"-49.svg":".png")
        :"../flags/"+banner+".svg";
      assert.equal(ctx.FormationIndex.flag,expected,key+" formation flag");
      assert(ctx.FormationIndex.symbol(d).includes(expected),key+" marker flag");
      assert(ctx.FormationIndex.companyBadges.includes(expected),key+" company flag");
    }
    const chart=Object.values(nodes).map(n=>n.innerHTML).join("");
    const bad=chart.search(/undefined|NaN|object Object|\uFFFD/);
    if(bad>=0)assert.fail(key+" invalid markup "+chart.slice(bad-50,bad+60));
    verify(chart,key,targets);
    if(id==="canada"&&d.period==="interwar"){
      const units=d.groups.flatMap(g=>g.units);
      if(d.year===1939&&d.number==="MD")assert.equal(new Set(units.map(u=>u.link).filter(Boolean)).size,11,key+" district links");
      if(d.number==="PF"&&[1921,1923].includes(d.year)){
        const total=units.flatMap(u=>u.roll||[]).reduce((n,r)=>n+r[1],0);
        assert.equal(total,d.year===1921?4125:3475,key+" Permanent Force");
      }
    }
    if(id==="new-zealand"&&d.year===1939&&d.number==="SC"){
      const companies=d.groups.flatMap(g=>g.units);
      assert.equal(companies.length,4,key);
      assert(companies.every(c=>c.roll[0][1]===135),key+" Scottish Regiment");
    }
    if(id==="kazakhstan"&&d.year===1988&&d.title==="1st Army Corps"){
      assert.equal(d.groups[0].units.filter(u=>u.link).length,5,key+" formations");
    }
    if(id==="western-sahara"&&d.affiliation==="minurso"){
      const planned=d.year===1991||d.year===1997;
      const units=d.groups.flatMap(g=>g.units);
      assert(units.every(u=>u.status===(planned?"Planned":"Deployed")),key+" MINURSO personnel status");
      const total=units.reduce((sum,u)=>sum+(u.personnel??u.roll.reduce((v,r)=>v+r[1],0)),0);
      assert.equal(total,({1991:1695,1995:288,1997:1850,1998:230,1999:230})[d.year],key+" MINURSO military strength");
      if(d.year===1997){
        const bn=units.find(u=>u.level==="bn");
        assert.equal(bn.personnel,800,key+" planned battalion strength");
        assert.equal(structure(bn).attached.length,4,key+" deployable companies");
      }
    }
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
      // A regiment repeats its authorised company table once for each battalion.
      const groups=u.subunits?(s.battalions.length?s.battalions.map(b=>b.children):[s.attached]):[];
      for(const children of groups){
        const companies=children.slice(1);
        assert.equal(companies.length,u.subunits.length,key+" explicit company table");
        for(const [i,sub] of u.subunits.entries()){
          const c=companies[i];
          assert.equal(c.kind,sub.kind,key+" company branch");
          if(c.branches)assert.equal(c.branches.length,c.groups,key+" branch per group");
          if(sub.layout?.sizes)assert.equal(c.sizes.length,c.groups,key+" strength per group");
        }
        if(id==="denmark"&&d.year===1945){
          const heavy=u.short==="5";
          assert.equal(children[0].roll[0][1],heavy?34:54,key+" brigade battalion headquarters");
          const strengths=Array.from(companies,c=>c.hq+c.platoons*(heavy?c.strength*c.crew:
            c.command+c.sizes.reduce((sum,n)=>sum+n,0)));
          assert.deepEqual(strengths,heavy?[182,134,168,97]:[165,165,165],key+" Danish company strengths");
        }
        if(id==="finland"&&d.year===1918){
          assert.equal(companies.length,3,key+" Jäger rifle companies");
          for(const c of companies){
            assert.equal(c.platoons*c.groups,18,key+" Jäger rifle squads");
            assert.equal(c.hq+c.platoons*(c.command+c.sizes.reduce((sum,n)=>sum+n,0)),178,key+" Jäger company");
          }
        }
        if(id==="switzerland"&&d.year===1936){
          const guns=companies.find(c=>c.kind==="mg");
          assert.equal(guns.platoons*guns.strength,9,key+" machine guns per field battalion");
        }
      }
      if(u.detailLabel)assert(u.link&&chart.includes(u.detailLabel),key+" missing detail link");
      if(u.companyStations)assert(u.companyStations.every(([code,place])=>cards.some(c=>c.left===code&&c.name.includes(place))),key+" company stations");
      if(id==="canada"&&u.establishment){
        const rifles=cards.filter(c=>c.kind==="inf");
        const expected={1939:662,1940:786,1941:799,1942:819,1943:d.date.includes("January")?772:848,
          1944:d.number==="WE"?850:848,1945:850}[d.year];
        assert.equal(rifles.length,expected===772?3:4,key+" rifle companies");
        const personnel=cards.reduce((sum,c)=>sum+(c.roll?c.roll.reduce((v,r)=>v+r[1],0):
          c.hq+c.platoonHQ.reduce((a,b)=>a+b,0)+c.platoons*c.sizes.reduce((a,b)=>a+b,0)),0);
        assert.equal(personnel,expected,key+" "+u.title+" all ranks");
      }
      if(id==="kazakhstan"&&d.year===1988&&u.establishment){
        const tanks=s.battalions.filter(b=>b.kind==="armor"),rifles=s.battalions.filter(b=>b.kind==="mech");
        assert.equal(tanks.length,u.kind==="armor"?3:1,key+" tank battalions");
        assert.equal(rifles.length,u.kind==="mech"?3:d.number==="78"?1:0,key+" rifle battalions");
        for(const b of tanks){
          const count=b.children.reduce((sum,c)=>sum+1+(c.tanks||[]).reduce((a,v)=>a+v,0),0);
          assert.equal(count,u.kind==="armor"?31:40,key+" tanks per battalion");
        }
        for(const b of rifles){
          assert.equal(b.children.filter(c=>c.machineGunPlatoon).length,3,key+" BMP companies");
          for(const c of b.children.filter(c=>c.kind==="mech")){
            assert.equal(c.crew+c.platoons*(c.command+c.sizes.reduce((a,v)=>a+v,0))+17,110,key+" BMP company strength");
          }
        }
      }
      assert.equal(!!cards.length,u.level!=="list",key+" "+u.title);
      for(const c of cards)assert(c.note&&c.name,key+" "+u.title);
      if(/Anti-Tank Artillery Battalion/.test(u.title)&&["kazakhstan","kyrgyzstan","tajikistan","turkmenistan","uzbekistan"].includes(id)){
        assert.equal(u.kind,"at",key+" anti-tank branch");
        assert(cards.some(c=>c.kind==="at")&&cards.every(c=>c.kind!=="armor"),key+" anti-tank battery diagrams");
      }
      if(id==="taiwan"&&d.year===1958){
        const [label,quantity,profile]=u.roll[0];
        assert.equal(quantity,({longtom:36,how203:12,how240:12,m41:66})[profile],key+" "+label);
        assert.equal(chart.split('href="#uk-'+profile+'"').length-1,quantity,key+" "+profile+" silhouettes");
      }
      if(id==="taiwan"&&d.year===1949&&u.short==="1"){
        assert.equal(u.roll[0][1],3,key+" tanks near Lungkou");
        assert.equal(u.roll[1][1],12,key+" Stuart crews");
        assert.equal((chart.match(/href="#uk-stuart"/g)||[]).length,3,key+" Stuart silhouettes");
      }
      if(id==="taiwan"&&d.year===1945&&u.kind==="art"){
        const batteries=cards.filter(c=>c.kind==="art");
        assert.equal(batteries.reduce((sum,c)=>sum+c.strength*c.platoons,0),36,key+" mountain guns");
      }
      if(u.companyMG===2){
        assert.equal(cards[0].roll[0][1],u.hqPersonnel,key+" battalion headquarters");
        assert.equal(cards.length,1+u.companies,key+" island battalion companies");
        for(const c of cards.slice(1)){
          assert.equal(c.hq+5*c.attachedGun+c.platoons*(c.command+c.sizes.reduce((a,b)=>a+b,0)),151,key+" 1942 company establishment");
        }
      }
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
        assert.equal(cards[0].vehicle,u.vehicle||"t55",key+" tank profile");
        if(u.vehicle==="ft")assert.equal(cards[0].crew,2,key+" Renault FT crew");
        assert.equal(1+cards[0].tanks.reduce((a,b)=>a+b,0),u.tanks,key+" command and platoon tanks");
      }
      if(u.carriers)assert(cards[0].noVehicleHQ&&cards[0].strength*cards[0].platoons===u.carriers,key+" carrier count");
      if(u.pieces){
        const c=cards[0];
        assert.equal(c.pieces.length,c.platoons,key+" weapon sections");
        if(u.sections)assert.deepEqual(c.pieces,u.sections.map(s=>s.count),key+" mixed battery");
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
