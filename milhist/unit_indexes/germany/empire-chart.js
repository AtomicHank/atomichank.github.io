"use strict";
(() => {
  const {year,periods,all,divisions,current:d,kinds,href,nav,branch,esc}=DEIndex;
  if(!d)return;
  const {section,row,column,diagramFor,ordinal:ord}=DEUnits;
  const {icon,definitions}=DE41Art;
  const label=periods[year][0];
  const peace=year<1914;
  const roman=["I","II","III","IV","V","VI","VII","VIII","IX","X","XI","XII"];
  const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i+1)).join("");
  const cols=html=>'<div class="columns">'+html+'</div>';
  const mark=icon(esc(d.title),d.mark,"",d.number,"division",d).replace('class="unit-mark"','class="unit-mark division-mark"');
  const back="?year="+year+"#"+d.id;
  const sections=[],jump=[];
  const modelFor=(unit,no=1)=>{
    switch(unit.kind){
      case "inf":case "jaeger":
        if(peace)return "linePeace";
        if(year>=1917)return year===1917?"line17":"line18";
        return unit.kind==="jaeger"?"jaeger14":"line14";
      case "air":return /Fortress/.test(unit.title)?"fortressAir":"fieldAir";
      case "airship":return "airship";
      case "searchlight":return "searchlight";
      case "cav":return /Ersatz Cavalry Detachment/.test(unit.title)?"ersatzCav":unit.foot?"foot":"squadron";
      case "art":case "howitzer":case "horseArt":case "heavy":{
        const howitzer=unit.howitzerBn===no||["heavy","howitzer"].includes(unit.kind)||/howitzer/i.test(unit.title)||
          (year>=1917&&unit.kind==="art"&&no===3);
        const guns=unit.guns||(howitzer||unit.kind==="horseArt"||year>=1915?4:6);
        return (howitzer?"haubitze":year<1899?"krupp":"fk96")+guns;
      }
      case "mg":return "maxim"+(unit.guns||(year>=1917?12:6));
      case "pioneer":return /Cavalry Pioneer/.test(unit.title)?"cavEngineer":"engineers";
      case "signal":return "signals";
      case "train":return "column";
      case "cyclist":return "cycle";
      case "medical":return "medical";
      case "mortar":return "trench";
    }
  };
  function battalions(unit){
    const {title,kind,short}=unit;
    const infantry=kind==="inf"||kind==="jaeger";
    const art=["art","horseArt","heavy","howitzer"].includes(kind);
    const detached=unit.level==="bn"||kind==="jaeger";
    const count=detached?1:unit.bns??(art?(year>=1917?3:2):infantry?3:1);
    const mg=unit.mg??(!peace&&infantry);
    const byBattalion=year>=1916&&mg===true;
    const tit=esc(title);
    const company=kind==="jaeger"?"Jäger Company":infantry?"Rifle Company":art?"Battery":kind==="pioneer"?"Pioneer Company":
      kind==="train"?"Transport Column":kind==="cyclist"?"Cyclist Company":kind==="mg"?"Machine-Gun Company":"Company";
    const columns=repeat(count,i=>{
      const bn=unit.bnNames?.[i-1]||roman[i-1];
      const name=detached?tit:unit.halfBn&&i===4?"4th Half-Battalion":ord(i)+(art?" Artillery":"")+" Battalion";
      const code=unit.part?roman[unit.part-1]+"/"+short:detached?short:[bn,short].filter(Boolean).join("/");
      const co=diagramFor(detached?tit:name+" · "+tit,code);
      const size=(unit.halfBn&&i===4?2:unit.companies)??(art?kind==="heavy"?4:3:kind==="pioneer"&&year>=1917?2:4);
      let content=co("staff","Battalion HQ","HQ","hq","");
      content+=repeat(size,j=>{
        const seriesNo=((unit.part||i)-1)*(unit.halfBn?4:size)+j;
        return co(modelFor(unit,i),ord(seriesNo)+" "+company,seriesNo,branch[kind]);
      });
      if(byBattalion)content+=co(modelFor({kind:"mg"}),ord(i)+" Machine-Gun Company",i,"mg");
      return detached?content:column(name,esc(code),branch[kind],bn,short,content);
    });
    const co=diagramFor(tit,short);
    let elements=detached?"":co("staff","Regimental HQ","HQ","hq","");
    if(infantry&&!byBattalion&&mg){
      const qty=Number(mg);
      elements+=repeat(qty,i=>co(modelFor({kind:"mg"}),(qty>1?ord(i)+" ":"")+"Machine-Gun Company",qty>1?i:"MG","mg"));
    }
    return (detached?'<div class="tiles">'+columns+'</div>':cols(columns))+(elements?row(detached?"Attached units":"Regimental troops",elements):"");
  }
  function regiment(unit,parent,id){
    const {kind,short,title}=unit;
    const isBn=unit.level==="bn"||kind==="jaeger";
    const tit=esc(title);
    const marker=icon(tit,branch[kind],unit.part?roman[unit.part-1]:short,unit.part?short:parent.short||d.number,isBn?2:3);
    let content;
    if(kind==="cav"){
      const co=diagramFor(tit,short);
      const squadrons=repeat(unit.companies??(peace?5:4),i=>co(modelFor(unit),ord(i)+(unit.foot?" Dismounted":"")+" Squadron",i,"recon"));
      content=row(unit.foot?"Dismounted squadrons":"Mounted squadrons",co("staff",isBn?"Detachment HQ":"Regimental HQ","HQ","hq","")+squadrons);
    }else content=battalions(unit);
    return section(id,tit,esc([parent.title,unit.station,unit.note].filter(Boolean).join(" · ")),content,marker);
  }
  function groupBlock(g,i){
    const id="group-"+i;
    const brigade=/Brigade/.test(g.title);
    const sig=brigade?icon(esc(g.title),branch[g.kind||"inf"],g.short||"",d.number,"division",{...d,level:"brigade"}):"";
    const units=[],single=[],misc=[],links=[];
    const main=diagramFor(esc(g.title),g.short||d.number);
    for(const [index,u] of g.units.entries()){
      const uid=id+"-unit-"+index;
      if(u.kind==="other"||u.kind==="support"){
        misc.push(esc(u.title));
      }else if(u.level==="co"||!u.bns&&!u.level&&["medical","train","signal","mg","cyclist","mortar","pioneer"].includes(u.kind)){
        single.push(main(modelFor(u),esc(u.title),u.short,branch[u.kind],u.grade||(u.kind==="train"?"":"company")));
      }else{
        links.push(nav("#"+uid,u.title));
        units.push(regiment(u,g,uid));
      }
    }
    const heading='<div id="'+id+'" class="brigade">'+sig+'<div><h2>'+esc(g.title)+'</h2>'+
      (links.length?'<nav class="links" aria-label="'+esc(g.title)+'">'+links.join("")+'</nav>':"")+'</div></div>';
    jump.push(nav("#"+id,g.title));
    sections.push(heading+units.join("")+(single.length?row("Attached units",single.join("")):"")+
      (misc.length?'<section class="attached"><h3>Other assigned units</h3><p>'+misc.join(" · ")+'</p></section>':""));
  }
  d.groups.forEach(groupBlock);
  if(d.details?.length){
    jump.push(nav("#details","Additional units"));
    sections.push(section("details","Additional units",esc(d.date),d.details.map(([name,text])=>
      '<section class="attached"><h3>'+esc(name)+'</h3><p>'+esc(text)+'</p></section>').join("")));
  }
  const siblings=divisions.filter(v=>v.kind===d.kind),index=siblings.indexOf(d);
  const years=all.filter(v=>v.id===d.id).sort((a,b)=>a.year-b.year);
  const peers=d.corps?divisions.filter(v=>v.id!==d.id&&v.corps===d.corps&&(v.level==="corps"||d.level==="corps")):[];
  const cross=(title,links)=>links?'<nav class="links" aria-label="'+title+'"><span>'+title+'</span>'+links+'</nav>':"";
  const commandLink=text=>nav("?year="+year+"&command="+encodeURIComponent(text),text);
  const parent=[d.army&&commandLink(d.army),d.level!=="corps"&&d.corps&&commandLink(d.corps),
    d.station&&esc(d.station),d.state&&esc(d.state)].filter(Boolean).join(" · ");
  const campaign=d.command?cross(d.command.battle+" · "+d.command.date,
    [d.command.army,d.command.corps].filter(Boolean).map(commandLink).join("")):"";
  document.getElementById("intro").innerHTML=`<header>${mark}<div><span class="kicker">${kinds[d.kind][0]} · ${esc(d.date)}</span>
    <h1>${esc(d.title)}</h1>${d.german?'<p lang="de">'+esc(d.german)+'</p>':""}${parent?'<p>'+parent+'</p>':""}</div></header>
    ${d.note?'<p class="division-note">'+esc(d.note)+'</p>':""}
    ${campaign}
    ${years.length>1?cross("Compare periods",years.map(v=>nav(href(v),periods[v.year][0],v.year===year)).join("")):""}
    ${cross(d.level==="corps"?"Subordinate formations":"Corps troops",peers.map(v=>nav(href(v),v.title)).join(""))}
    <nav class="links" aria-label="Formation sections">${jump.join("")}${nav("#notes","Sources")}</nav>
    <p class="hint">Select a diagram to enlarge it in place. Company diagrams illustrate typical organization. Actual strengths varied.</p>`;
  document.getElementById("roster").innerHTML=definitions+sections.join("");
  const refs=[...d.sources];
  if(d.groups.some(g=>g.units.some(u=>u.kind==="air")))refs.push(["Bundesarchiv · Army aviation detachments at mobilization, Mitteilungen 2/2008","https://www.bundesarchiv.de/assets/bundesarchiv/de/Publikationen/BArch/Publikation_Mitteilungen_2008-2.pdf#page=102"]);
  if(d.command)refs.push(d.command.source);
  if(d.command?.corps==="XVII Corps · Group Webern")refs.push(["XVII Corps · Group Webern on 21 March 1918","https://de.wikipedia.org/wiki/XVII._Armee-Korps_(Deutsches_Kaiserreich)"]);
  if(peace)refs.push(["Fedor von Köppen · The Armies of Europe, German Empire, pp. 32–34","https://www.gutenberg.org/files/61365/old/61365-h/61365-h.htm"]);
  else refs.push(["George Nafziger · Theoretical Strength of Typical German Corps, Divisions, and Other Formations, 1914 · pp. 3–7","https://www.314th.org/Nafziger-Collection-of-Orders-of-Battle/914GQAA.pdf#page=3"],
    ["George Nafziger · Organization of the Units of the German Army, 1918 · Changes during the war","https://www.314th.org/Nafziger-Collection-of-Orders-of-Battle/918GXAA.pdf"],
    ["The Field Artillery Journal · German field artillery organization, July–September 1918","https://tradocfcoeccafcoepfwprod.blob.core.usgovcloudapi.net/fires-bulletin-archive/1918/JUL_SEP_1918/JUL_SEP_1918_FULL_EDITION.pdf#page=141"]);
  if(year>=1914&&year<=1916)refs.push(["The Prussian Machine · Infantry regiment, August 1914","https://www.prussianmachine.com/army/org_regiment.htm"]);
  const comparison=peace?"The cards illustrate garrison strength. The peacetime cavalry model includes the fifth squadron that normally stayed behind on mobilization.":
    year===1914?"Company and battery diagrams follow the 1914 mobilization tables. The usual infantry model has three battalions and a regimental machine-gun company.":
    year===1915?"Machine-gun sections reinforced some regiments during 1915. The illustrations retain the initial regimental company where details are missing.":
    year===1916?"The diagrams use the September 1916 establishment for machine guns. Earlier in the year the number of guns and companies varied.":
    "The diagrams illustrate the late-war establishment. Some formations received fewer guns. The annual lists include changes in assignment during the year.";
  document.getElementById("notes").innerHTML=`<h2>Organization and sources</h2>
    <p>${comparison}</p>
    ${d.kind==="reserve"||d.kind==="landwehr"||d.level==="corps"?"<p>On the markers, B. denotes Bavaria, G. the Guard, R. the reserve and L. the Landwehr. AK denotes an army corps, R.K. a reserve corps and HKK a higher cavalry command.</p>":""}
    ${d.command?"<p>The campaign link dates the higher command assignment. The chart draws its subordinate units from the division’s annual record.</p>":""}
    ${d.command?.battle==="Cambrai"?"<p>The heading of the Cambrai return gives 1918. Its opening deployment and the Reichsarchiv history it cites both date the battle to 1917.</p>":""}
    ${d.command?.corps==="XVII Corps · Group Webern"?"<p>Nafziger repeats XVIII Corps under the Eighteenth Army. The corps history identifies Webern’s command as XVII Corps.</p>":""}
    <p>Where a roster ends at regiment or battalion, the charts use the usual organization and numbering for that arm. Figures show the roles of soldiers and equipment. They cannot be added to estimate the formation’s field strength.</p>
    <p>The upper-left abbreviation identifies the contingent or formation type. The upper-right tricolor represents the German Empire.</p>
    <ul>${refs.map(([name,url])=>'<li>'+(/^https?:/.test(url)?nav(url,name):esc(name))+'</li>').join("")}</ul>
    <nav class="links" aria-label="Nearby formations">
    ${index?nav(siblings[index-1].link,"‹ "+siblings[index-1].title):""}
    ${nav(back,label+" directory")}${nav("#division","Back to top")}
    ${siblings[index+1]?nav(siblings[index+1].link,siblings[index+1].title+" ›"):""}</nav>`;
})();
