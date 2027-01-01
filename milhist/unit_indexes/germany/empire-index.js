"use strict";
window.DEIndex = (() => {
  const periods={
    1871:["1871–1889","The new Empire brought the Prussian, Bavarian, Saxon and Württemberg contingents into a common army. Explore their corps, garrisons and regiments."],
    1890:["1890–1898","Two new corps expanded the Army to 20 in April 1890. Find a formation by its garrison or by the name of a regiment."],
    1899:["1899–1911","The Army grew to 23 corps. Field artillery brigades now joined the infantry and cavalry brigades within each division."],
    1912:["1912–1913","The last peacetime expansion brought the Army to 25 corps. Compare the garrison rosters with the field formations mobilized in 1914."],
    1914:["1914","Follow the field armies at mobilization and the formations raised that autumn. Open a corps to see its own troops and the divisions under its command."],
    1915:["1915","As new divisions formed, some older divisions gave up a regiment. Compare the first three-regiment formations with those still organized in two infantry brigades."],
    1916:["1916","Trace the regiments that served during the year of Verdun and the Somme. The company diagrams show the autumn change to one machine-gun company per infantry battalion."],
    1917:["1917","Explore the three-regiment infantry division, the expanding machine-gun companies and the cavalry formations that fought on foot."],
    1918:["1918","Follow the final campaigns through the Army’s infantry, reserve, Landwehr and cavalry formations. A roster can include units that transferred during the year."]
  };
  const kinds={active:["Infantry","Inf."],guard:["Guard","Gd."],bavarian:["Bavarian divisions","Bay."],
    reserve:["Reserve","Res."],landwehr:["Landwehr","Ldw."],ersatz:["Ersatz","Ers."],cavalry:["Cavalry","Kav."],
    marine:["Naval infantry","Mar."],other:["Other formations","Div."],corps:["Corps troops","AK"]};
  const params=new URLSearchParams(location.search);
  const year=Number(params.get("year"));
  const all=[...EmpirePeace,...Empire1914,...EmpireCavalry,...EmpireWar];
  const href=d=>"?year="+d.year+"&unit="+encodeURIComponent(d.id);
  const number=s=>String(s??"").match(/\d+/)?.[0]||"";
  const stateMarks={"Bavaria":"Bay.","Saxony":"Sächs.","Württemberg":"Württ.","Prussia":"Pr.","Baden":"Bad.","Hesse":"Hess."};
  function markerCode(d){
    const bavarian=d.state==="Bavaria"||/Bavarian/.test(d.title);
    if(d.level==="corps"){
      if(d.id.startsWith("hkk"))return "HKK";
      if(d.id==="ak-landwehr")return "L.K.";
      if(d.id.includes("reserve"))return bavarian?"B.R.K.":"R.K.";
      return bavarian?"B.A.K.":"AK";
    }
    if(d.kind==="reserve")return /Guard/.test(d.title)?"G.R.":bavarian?"B.R.":"Res.";
    if(d.kind==="landwehr"||d.id==="6blw")return bavarian?"B.L.":"Ldw.";
    if(d.kind==="guard"||d.kind==="ersatz"||d.kind==="marine")return kinds[d.kind][1];
    return stateMarks[d.state]||kinds[d.kind][1];
  }
  const divisions=all.filter(d=>d.year===year);
  const rank=d=>Number(number(d.short)||number(d.title))||0;
  divisions.sort((a,b)=>rank(a)-rank(b)||a.title.localeCompare(b.title,"en"));
  for(const d of divisions){
    d.number=String(d.short||number(d.title));
    d.mark=d.kind==="cavalry"?"recon":d.level==="corps"?"hq":/Alpenkorps|Alpine Corps/.test(d.title)?"mountain":"infantry";
    d.code=markerCode(d);
    d.link=href(d);
    for(const group of d.groups)group.units=group.units.map(raw=>{
      const unit=typeof raw==="string"?{title:raw}:raw;
      const kind=unit.kind||group.kind||"inf";
      // A detached battalion keeps the parent regiment's company numbers.
      const part=unit.level==="bn"&&unit.title.match(/^([IVX]+|\d+(?:st|nd|rd|th)) Battalion, (\d+)(?:st|nd|rd|th) .*Regiment/);
      const ordinal=part&&(parseInt(part[1],10)||["","I","II","III","IV","V","VI","VII","VIII","IX","X"].indexOf(part[1]));
      if(ordinal>0)return {...unit,kind,part:ordinal,short:part[2]};
      return {...unit,kind,short:String(unit.short||number(unit.title))};
    });
  }
  const current=divisions.find(d=>d.id===params.get("unit"));
  const branch={air:"recon",airship:"recon",searchlight:"engineer",inf:"infantry",jaeger:"infantry",cav:"recon",cyclist:"recon",art:"arty",horseArt:"arty",
    heavy:"arty",howitzer:"arty",pioneer:"engineer",signal:"signals",train:"transport",medical:"medical",mortar:"mortar",mg:"mg",other:"support",support:"support"};
  const esc=s=>String(s).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
  const nav=(url,title,selected=false)=>'<a href="'+esc(url)+'"'+(selected?' aria-current="page"':'')+'>'+esc(title)+'</a>';
  return {periods,kinds,year,all,divisions,current,href,branch,esc,nav};
})();
