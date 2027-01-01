"use strict";
(()=>{
  const params=new URLSearchParams(location.search);
  const year=Number(params.get("year"));
  const periods=new Map(Array.from(document.querySelectorAll("#years .year"),a=>[
    Number(a.getAttribute("href").split("=")[1]),{
      label:a.querySelector("strong").textContent,title:a.querySelector("span").textContent,
      flag:a.querySelector("img").getAttribute("src")
    }
  ]));
  if(!periods.has(year))return;
  const era=document.querySelector("main").dataset.era;
  const ex=document.querySelector("#banner h1").textContent;
  const esc=s=>String(s??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
  const nav=(href,name,on=false)=>`<a href="${esc(href)}"${on?' aria-current="page"':""}>${esc(name)}</a>`;
  const path=d=>"?year="+d.year+"&unit="+d.id;
  const kinds={
    campaign:["Campaigns and operations"],army:["Armies and army groups"],command:["Commands and corps"],
    guards:["Guards"],inf:["Infantry divisions and brigades"],cav:["Cavalry"],armor:["Armoured formations"],
    mech:["Mechanised infantry"],motor:["Motorised infantry"],recon:["Reconnaissance"],airborne:["Airborne and air assault"],mixed:["Mixed formations"],art:["Artillery"],aa:["Anti-aircraft formations"],
    pioneer:["Royal Engineers"],support:["Supporting arms and services"],navy:["Royal Navy"],
    airforce:["Flying services and air commands"],squadrons:["Air groups and squadrons"]
  };
  function brigade(g){
    if(g.level||!/^\d.* Brigade$/.test(g.title))return g;
    const kind=[[/Recce/,"recon"],[/Mechanised/,"mech"],[/Armoured/,"armor"],[/Air Assault|Airmobile|Parachute|Airborne/,"airborne"],
      [/Artillery/,"art"],[/Engineer/,"pioneer"],[/Signal|Intelligence/,"signal"],[/Medical/,"medical"],
      [/Logistic|Sustainment/,"train"],[/Aviation/,"air"],[/Military Police/,"command"]].find(([r])=>r.test(g.title))?.[1]||"inf";
    return {...g,kind,level:"brigade",short:g.title.match(/^\d+/)[0]};
  }
  function annual(y){
    const army=y<1939?window.UKArmyEarly:y<=1945?window.UKArmyWW2:window.UKArmyLate;
    return [...army(y),...window.UKNavy(y),...(window.UKAir?.(y)||[]),...(window.UKExpeditions?.(y)||[]),...(window.UKHerrick?.(y)||[])].map(d=>({...d,year:y,groups:d.groups.map(brigade)}));
  }
  const records=annual(year);
  const byId=new Map(records.map(d=>[d.id,d]));
  const get=id=>byId.get(id),current=get(params.get("unit"));
  const all=[...records];
  if(current)for(const y of periods.keys()){
    if(y!==year)all.push(...annual(y).filter(d=>d.id===current.id||d.successor===current.id||d.id===current.successor));
  }
  const titles=Object.fromEntries(records.map(d=>[d.id,d.title]));
  const context={[year]:document.querySelector("#banner p").textContent};
  const connected=(a,b)=>a.groups.some(g=>g.units.some(u=>u.link===b.id));
  const regiments=current&&year>=1946&&current.groups.some(g=>g.units.some(u=>!u.link&&u.level==="list"&&/ Brigade$/.test(u.title)))?
    ["guards","line","rac","ta"].map(get).filter(v=>v&&v!==current&&!connected(current,v)).map(v=>nav(path(v),v.title)).join(""):"";
  const related=current?records.filter(d=>d!==current&&d.parent!==current.id&&current.parent!==d.id&&
    (connected(d,current)||connected(current,d))).map(d=>nav(path(d),d.title)).join("")+regiments:"";
  const overview="The directories combine dated field returns, home establishments and service registers. A unit can appear both at home and with its deployed force.";
  const diagrams=current?.groups.flatMap(g=>g.units).filter(u=>!["list","ship"].includes(u.level))||[];
  const hint="Company, squadron and battery diagrams illustrate typical establishments. A field unit could have fewer people or different equipment.";
  const note=diagrams.length?
    "The rosters identify named formations. Where company returns are incomplete, the diagrams use period establishments. Letters indicate positions within a battalion unless the roster supplies actual designations. Crew figures and vehicle profiles illustrate the roles of the elements shown.":
    current?.kind==="navy"?"Ship profiles identify types. Registers cover selected classes and can include a ship under refit or in reserve. A deployment lists only the vessels identified for that operation.":
    "The roster stops at the last documented level. Select a linked formation to see its own organisation.";
  function references(d,cite){
    if(!diagrams.length)return;
    if(year<1914)cite("AngloBoerWar.com · organisation of the British Army","https://www.angloboerwar.com/unit-information/imperial-units/british-army");
    else if(year<1939)cite("The Long, Long Trail · British infantry battalion","https://www.longlongtrail.co.uk/army/definitions-of-units/what-was-a-battalion-of-infantry/");
    else if(year<1946){
      cite("George Nafziger · 1944 British rifle, parachute, motor, machine gun, field artillery and armoured establishments · local collection","");
      if(diagrams.some(u=>u.kind==="airlanding"))cite("Vickers MG Collection · airlanding battalion, 1944–45","https://vickersmg.blog/in-use/british-service/the-british-army/an-airlanding-battalion-of-1944-45/");
      cite("Battle Order · British rifle company, 1943–45","https://www.battleorder.org/uk-rifle-co-1944");
    }else if(year<1980)cite("War Office · Infantry Training, Volume IV, 1950","https://vickersmg.blog/wp-content/uploads/2018/04/1950-uk-inftrgvoliv.pdf#page=13");
    else if(year<1992)cite("NATO Order of Battle, Mod 8 · United Kingdom · local collection","");
    else cite("Battle Order · British rifle platoon, 2019","https://www.battleorder.org/british-rifle-platoon-2019");
  }
  window.FormationIndex={country:"United Kingdom",home:era+".html",ex,params,periods,period:periods.get(year),year,
    annual,all,records,get,current,titles,kinds,esc,nav,path,context,overview,hint,references,note,related,serviceProfiles:true,
    compact:current?.compact,
    credits:`<p>${nav("../united-kingdom.html#flag-credits","Flags and emblems")} · The Union Flag identifies British forces. The White Ensign and roundel identify the sea and air services. Formation signs appear where available.</p>`};
})();
