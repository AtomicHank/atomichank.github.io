"use strict";
(()=>{
  const all=window.DDR;
  const params=new URLSearchParams(location.search);
  const periodNodes=Array.from(document.querySelectorAll("#years .year"));
  const periods=new Map(periodNodes.map(a=>[Number(a.getAttribute("href").split("=")[1]),{
    label:a.querySelector("strong").textContent, title:a.querySelector("span").textContent,
    flag:a.querySelector("img").getAttribute("src")
  }]));
  const year=Number(params.get("year"));
  if(!periods.has(year))return;
  const period=periods.get(year);
  const records=all.filter(d=>d.year===year);
  const get=id=>records.find(d=>d.id===id);
  const current=get(params.get("unit"));
  const kinds={
    command:["Higher commands","hq","army","HQ"],district:["Military districts","hq","corps","MB"],
    msd:["Motor rifle divisions","mech","division","MSD"],pd:["Tank divisions","armor","division","PD"],
    independent:["Independent formations","hq","regiment","NVA"],reserve:["Mobilization divisions","mech","division","Mob."],
    police:["Police formations","rifle","battalion","VP"],kvp:["Barracked People’s Police","rifle","division","KVP"]
  };
  const roles={
    hq:"hq",infantry:"rifle",motor:"mech",tank:"armor",arty:"arty",rocket:"rocket",missile:"missile",
    aa:"ad",sam:"ad",at:"at",recon:"rec",engineer:"engineer",signal:"signals",supply:"supply",repair:"maint",
    transport:"transport",med:"med",chemical:"chem",helicopter:"air",airborne:"airborne",police:"rifle",
    security:"rifle",training:"hq",mortar:"mortar"
  };
  const levels={bde:"brigade",reg:"regiment",bn:"battalion",co:"company",hq:"area",div:"division",corps:"corps",army:"army"};
  const esc=s=>String(s??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
  const nav=(url,label,selected=false)=>`<a href="${esc(url)}"${selected?' aria-current="page"':""}>${esc(label)}</a>`;
  const path=d=>`?year=${d.year}&unit=${d.id}`;
  const service=year<1949?"VP":year<1952?"HVA":year<1956?"KVP":"NVA";
  const serviceName=year<1952?"VOLKSPOLIZEI":year<1956?"KASERNIERTE VOLKSPOLIZEI":"NATIONALE VOLKSARMEE";
  const ex=year<1949?"Soviet occupation zone":year<1952?"People’s Police":year<1956?"Barracked People’s Police":"National People’s Army";
  const titles=Object.fromEntries(records.map(d=>[d.id,d.title]));
  const theme=window.SU={theme:{
    flag:period.flag,art:"../soviet/art/",marker:"#898f8c",banner:"#616e70",field:"#969e9b",service:serviceName
  }};
  // Keep the formation or service abbreviation clear of the echelon bars.
  function marker(role,level,no,parent="",stamp=service,big=false){
    const letters=String(stamp);
    const badge=`<text x="340" y="264" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="${Math.min(235,Math.floor(965/Math.max(1,letters.length)))}" fill="#111819">${esc(letters)}</text>`;
    return theme.mark(role,level,no,parent).replace('class="mark"',`class="unit-mark${big?" division-mark":""}"`).replace("</svg>",badge+"</svg>");
  }
  function symbol(d,big=false){
    const [,role,level,code]=kinds[d.kind];
    const stamp=d.service||({police:service,kvp:"KVP",independent:d.number?"NVA":"",command:service}[d.kind])||code;
    return marker(roles[d.branch]||role,levels[d.level]||level,d.number,get(d.parent)?.number,stamp,big);
  }
  const context={
    1945:"After the war, the Soviet occupation authorities organized German police forces in their zone. The first card shows how the mobile police units developed before the GDR existed.",
    1949:"The new GDR trained police formations by branch. The Main Administration for Training (HVA) oversaw the units and schools shown here.",
    1952:"The Barracked People’s Police (KVP) organized its ground forces under northern and southern commands. Follow a formation forward to its successor in the new army.",
    1956:"In 1956 the National People’s Army (NVA) formed from the KVP. The initial structure included the short-lived 6th Motor Rifle Division.",
    1962:"Conscription began in 1962. Two military districts directed the six active divisions. District III covered the south and District V the north.",
    1972:"The new Land Forces Command at Geltow took charge of both military districts in December 1972.",
    1980:"Track the mix of wheeled and tracked carriers, tank types and artillery as regiments received new equipment at different times.",
    1988:"Explore the two military districts and their six active divisions before the 1989 reductions. The mobilization plans are listed separately.",
    1989:"The NVA disbanded six tank regiments. Compare the divisions with 1988 to see which regiments disappeared and where training bases took their place.",
    1990:"The summer roster shows the army during its drawdown. On 3 October 1990 the Bundeswehr assumed responsibility for the remaining units."
  };
  function references(d,cite){
    if(year>=1956&&d.groups.some(g=>g.units.some(u=>u.level==="reg"&&u.kind==="motor"))){
      cite("MSR-7 · Motor rifle regiment, 1955–56 and 1989","https://msr-7.de/struktur.htm");
      if(year>=1980){
        cite("MSR-7 · Tank battalion organization and equipment changes","https://www.msr-7.de/struktur/PB_MSR-7.pdf");
        cite("MSR-7 · Motor rifle battalion and mortar battery","https://www.msr-7.de/struktur/Gliederung_MSB.pdf");
        cite("MSR-9 · Staff and equipment table, 1986 with 1988 amendments, pp. 6–7 and 26–27","https://www.msr-7.de/struktur/MSR-9_STAN_1986.pdf#page=6");
      }
    }
    if(year>=1988&&d.groups.some(g=>g.units.some(u=>["arty","rocket","missile"].includes(u.kind))))cite("Military District III · NVA artillery inventories, 1988","https://rwd-mb3.de/bestand/best_stan.htm");
    if(year===1990)cite("Bundeswehr · Reunification and the transfer of the NVA","https://www.bundeswehr.de/en/about-bundeswehr/history/army-of-unity-german-reunification");
  }
  window.DDRIndex={country:"East Germany",home:"east-germany.html",context,references,
    diagram:(...args)=>SU.diagram(...args),all,records,params,year,get,current,period,periods,titles,roles,kinds,levels,
    esc,nav,path,symbol,marker,service,ex};
})();
