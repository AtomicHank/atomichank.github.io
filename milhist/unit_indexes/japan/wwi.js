"use strict";
(()=>{
  const page=window.JapanPeriod;
  const params=new URLSearchParams(location.search);
  const periods=new Map(Array.from(document.querySelectorAll("#years .year"),a=>[
    Number(a.getAttribute("href").split("=")[1]),{
      label:a.querySelector("strong").textContent,title:a.querySelector("span").textContent,
      flag:a.querySelector("img").getAttribute("src")
    }
  ]));
  const year=Number(params.get("year"));
  if(!periods.has(year))return;
  // Annual directories only need the selected year. Open charts also
  // compare the same formation across the other years in the period.
  const years=page?.postwar&&!params.has("unit")?[year]:Array.from(periods.keys());
  const all=years.flatMap(y=>(page?page.records(y):[
    ...window.JPDivisions(y),...window.JPIndependent(y),...window.JPCampaigns(y),...window.JPNavy(y)
  ]).map(d=>({...d,year:y})));
  const period=periods.get(year),records=all.filter(d=>d.year===year);
  const get=id=>records.find(d=>d.id===id),current=get(params.get("unit"));
  const titles=Object.fromEntries(records.map(d=>[d.id,d.title]));
  const kinds=page?.kinds||{
    campaign:["Campaigns and occupation"],guards:["Imperial Guard"],inf:["Infantry divisions and brigades"],
    cav:["Cavalry brigades"],art:["Field artillery"],heavy:["Heavy artillery"],
    support:["Specialist troops"],command:["Garrisons and commands"],navy:["Naval forces"]
  };
  const esc=s=>String(s??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
  const nav=(url,label,selected=false)=>`<a href="${esc(url)}"${selected?' aria-current="page"':""}>${esc(label)}</a>`;
  const path=d=>"?year="+d.year+"&unit="+d.id;
  const context=page?.context||{
    1912:"The Imperial Guard and eighteen numbered divisions formed the core of the prewar Army. Search by garrison or regiment to find its parent formation.",
    1914:"Japan entered the war in August. Compare the Army’s home organization with the siege force at Qingdao and the three fleets at sea.",
    1915:"After Qingdao fell, Japan maintained troops in Shandong. The Army also secured funding for two new divisions in Korea.",
    1916:"Follow the units forming in Korea alongside the divisions in Japan and the garrison in Shandong.",
    1917:"Compare the Army’s overseas garrisons with the Navy’s first Mediterranean escort force, based at Malta.",
    1918:"Follow Japanese troops into Siberia or explore the expanded destroyer force escorting convoys in the Mediterranean."
  };
  if(page){
    context[year]??="Find a unit by name, regiment or station. Open its formation to compare annual rosters and company diagrams.";
  }
  const edge=page?.boundary[year];
  const counterpart=page?.postwar&&current&&year>1945?"&unit="+current.id:"";
  const nearby=edge?nav(edge[0]+".html?year="+edge[1]+counterpart,edge[2]):"";
  const postwar=page?.postwar;
  const overview=postwar?(nearby?nearby+" · ":"")+"The directory combines home formations with selected units active during the year. Consult each record for the dates covered.":page?(nearby?nearby+" · ":"")+"Each year includes formations active during the period shown. A campaign can include troops from several parent formations.":
    "Home stations identify a unit’s base. Expeditionary rosters show its field assignments. An attached regiment can appear in both places.";
  const hint=postwar?"The companies illustrate typical layouts. Equipment and crew counts could vary.":"Company layouts are reconstructions. The rosters identify documented units and detachments.";
  const diagrams=current?.groups.flatMap(g=>g.units).filter(u=>["reg","bn","co"].includes(u.level))||[];
  const hasRifles=diagrams.some(u=>u.kind==="inf");
  const note=postwar?page.note(current,diagrams):current?.kind==="navy"?
    "The profiles distinguish types of vessels. Several ships of the same type share a silhouette. A flotilla listed by number alone has no individual ships in this view.":
    diagrams.length?
      "The charts apply period establishments to named units. Company numbers show sequence within the regiment. Headquarters, support teams and the arrangement of figures within platoons are illustrative. Field strengths varied."+
      (hasRifles&&page&&!page.early?" The rifle company diagrams use wartime establishments. The year and the named battalion determine the company pattern shown.":hasRifles?" The rifle company follows an earlier Japanese wartime model recorded by U.S. observers in Manchuria. The drawing divides its 224 men into a headquarters of eight and three platoons of 72.":""):
      "The roster stops at the lowest level identified here. Open a linked formation for its own organization.";
  function references(d,cite){
    if(!diagrams.length)return;
    if(page&&year!==1918)return page.references(d,cite);
    cite("Hubert Foster · Organization, How Armies Are Formed for War, pp. 151–152, Japan","https://www.gutenberg.org/files/54859/54859-h/54859-h.htm");
    if(hasRifles||diagrams.some(u=>u.kind==="art"))cite("Japanese Army · field batteries and introduction of permanent machine gun companies","https://mltr.ganriki.net/unc0091k.html");
    if(hasRifles)cite("U.S. War Department · Reports of Military Observers in Manchuria, p. 58, Japanese infantry organization","https://upload.wikimedia.org/wikipedia/commons/0/09/Reports_of_military_observers_attached_to_the_armies_in_Manchuria_during_the_Russo-Japanese_War_.._%28IA_reportsmilitary00stafgoog%29.pdf#page=71");
    if(diagrams.some(u=>u.kind==="cav"))cite("The Story of the Great War · Japan’s cavalry and divisional artillery","https://www.gutenberg.org/cache/epub/29265/pg29265-images.html");
  }
  // Make an expedition reachable from the home records that contributed units.
  const connected=(a,b)=>a.groups.some(g=>g.units.some(u=>u.link===b.id))||
    (a.id==="qingdao"&&a.year===1914&&b.id==="fleet2");
  const related=nearby+(current?records.filter(d=>d!==current&&(connected(current,d)||connected(d,current))&&
      (!postwar||current.parent!==d.id&&d.parent!==current.id))
    .map(d=>nav(path(d),d.title)).join(""):"");
  window.FormationIndex={
    country:"Japan",postwar,home:page?page.era+".html":"wwi.html",ex:page?.ex||"World War I",params,periods,period,year,all,records,get,current,titles,
    kinds,esc,nav,path,context,overview,hint,references,note,related,
    credits:`<p>${nav("../japan.html#flag-credits","Flags and emblems")} · ${postwar?"The upper right shows Japan’s national flag. Service flags, the aircraft roundel and initials identify branches and predecessor organizations.":"The chrysanthemum identifies Japan. Unit symbols use the conventions of this index."}</p>`
  };
})();
