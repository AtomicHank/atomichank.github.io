"use strict";
(()=>{
  const all=window.BRD;
  const params=new URLSearchParams(location.search);
  const periods=new Map(Array.from(document.querySelectorAll("#years .year"),a=>[Number(a.getAttribute("href").split("=")[1]),{
    label:a.querySelector("strong").textContent,title:a.querySelector("span").textContent,flag:a.querySelector("img").getAttribute("src")
  }]));
  const year=Number(params.get("year"));
  if(!periods.has(year))return;
  const period=periods.get(year);
  const records=all.filter(d=>d.year===year);
  const get=id=>records.find(d=>d.id===id);
  const current=get(params.get("unit"));
  const kinds={
    command:["Higher commands","hq","army","Heer"],corps:["Corps","hq","corps","Korps"],
    armor:["Panzer divisions","armor","division","Pz"],mech:["Panzergrenadier divisions","mech","division","PzGren"],
    infantry:["Infantry divisions","rifle","division","Inf"],mountain:["Mountain troops","mountain","division","Geb"],
    airborne:["Airborne troops","airborne","division","LL"],independent:["Independent formations","rifle","brigade","Brig"],
    territorial:["Territorial commands","hq","area","Terr"],reserve:["Mobilization formations","rifle","brigade","Res"],
    service:["Allied service units","supply","area","Svc"],police:["Border police","rifle","area","BGS"]
  };
  const context={
    1945:"German personnel served in labor, transport and guard units under the Western Allies. Their markers show the supervising authority. The Federal Republic formed in May 1949.",
    1950:"The Blank Office planned the new armed forces. The Federal Border Guard trained separately and later provided personnel for the Bundeswehr, founded in November 1955.",
    1958:"Heeresstruktur I organized divisions around battle groups. The first battalions drew heavily on American equipment, including M47 tanks.",
    1965:"Heeresstruktur II replaced the battle groups with permanent brigades. Follow the divisions as the field army expanded and the first Leopard tanks entered service.",
    1978:"Heeresstruktur III brought the territorial army under the Army inspector. Light infantry brigades served alongside armored forces, and the Marder replaced older infantry carriers.",
    1985:"Heeresstruktur IV added mixed battalions to the brigades. Compare the allocation of Leopard tanks, Marder fighting vehicles and M113 carriers.",
    1989:"The last full year before reunification. The July order of battle and later changes are dated separately. The field army and territorial forces appear under their respective commands.",
    1990:"The last West German rosters precede reunification. On 3 October the Bundeswehr assumed responsibility for the remaining East German forces."
  };
  const roles={
    hq:"hq",infantry:"rifle",mech:"mech",mixedMech:"mech",tank:"armor",mixedTank:"armor",arty:"arty",
    rocket:"rocket",missile:"missile",aa:"ad",sam:"ad",at:"at",recon:"rec",observation:"arty",engineer:"engineer",signal:"signals",
    supply:"supply",transport:"transport",repair:"maint",med:"med",chemical:"chem",helicopter:"air",
    airborne:"airborne",mountain:"mountain",police:"rifle",security:"rifle",training:"training",mortar:"mortar"
  };
  const levels={bde:"brigade",reg:"regiment",bn:"battalion",co:"company",hq:"area",div:"division",corps:"corps",army:"army"};
  const esc=s=>String(s??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
  const nav=(url,label,selected=false)=>`<a href="${esc(url)}"${selected?' aria-current="page"':""}>${esc(label)}</a>`;
  const path=d=>`?year=${d.year}&unit=${d.id}`;
  const titles=Object.fromEntries(records.map(d=>[d.id,d.title]));
  const flag=d=>`../flags/${({FR:"france",US:"united-states-48",UK:"uk-union",DE:"germany"})[d.authority]||"germany"}.svg`;
  const ex=year===1945?"Western Allies":year===1950?"Federal Republic":"Bundeswehr · Heer";
  const bannerFlag=year===1945?'<div class="allies">'+["US","UK","FR"].map(authority=>`<img src="${flag({authority})}" alt="${authority}">`).join("")+'</div>':"";
  const overview=year<1956?"The occupation services and police had different chains of command. The date on each card identifies its roster.":
    "Each directory shows a snapshot within the period. Some units existed only as cadres or were intended for mobilization.";
  const basis=year===1985||year===1990?" The 1989 company tables provide a baseline for units that appear in this roster. Equipment and assignments reflect documented changes for "+year+".":"";
  const note=year<1956?"A named unit without a diagram marks the limit of the available record. The silhouettes illustrate representative teams and police platoons.":
    "The named formations and garrisons come from the dated rosters. Where the record stops at battalion, the companies illustrate the usual organization for that period. Crews and support teams are illustrative. Related vehicle variants share silhouettes."+basis;
  function references(d,cite){
    if(year>=1950)cite("Bundeswehr · History of the German Army","https://www.bundeswehr.de/de/selbstverstaendnis/geschichte-bundeswehr/geschichte-heer");
    if(year>=1958){
      const hs=year===1958?1:year===1965?2:year===1978?3:4;
      if(hs<3)cite("Panzerbär · Heeresstruktur "+hs,"https://www.panzerbaer.de/units/bw_hstr_"+hs+".htm");
      const units=d.groups.flatMap(g=>g.units);
      if(units.some(u=>["tank","mixedMech","mixedTank","recon"].includes(u.kind))){
        cite("Tank companies and battalion organization","https://de.wikipedia.org/wiki/Panzerbataillon");
        if(year>=1965)cite("Bundeswehr Tank Equipment by Year · brigade and reconnaissance equipment tables, 1964–1990");
      }
      if(hs===4){
        cite("O. W. Dragoner · Die Bundeswehr 1989, field army and company tables","https://www.panzerbataillone-augustdorf.de/app/download/5784505335/Die%2BBundeswehr%2B1989.pdf");
        if(["reserve","territorial"].includes(d.kind))cite("O. W. Dragoner · Die Bundeswehr 1989, territorial army","https://www.microarmormayhem.com/BW_territorials.pdf");
        if(!d.sources.some(([n])=>/mod(?:ification)?[. _-]*8/i.test(n)))cite("Pat Callahan and Andy Johnson · NATO Order of Battle, Mod 8 (v8.6), Federal Republic of Germany, Heer · July 1989");
        cite("R. Mark Davies · West German TO&Es 1980–1989, version 3.1 · comparison of brigade and support organizations");
      }
      if(year===1990)cite("Bundeswehr · Reunification and Army of Unity","https://www.bundeswehr.de/en/about-bundeswehr/history/army-of-unity-german-reunification");
    }
  }
  window.BRDIndex={country:"West Germany",home:"west-germany.html",all,records,periods,period,year,current,get,params,
    kinds,context,roles,levels,flag,esc,nav,path,titles,ex,bannerFlag,overview,note,references,
    hint:year<1956?"Teams and equipment are illustrative.":"Company strengths and crews are illustrative where records are incomplete."};
})();
