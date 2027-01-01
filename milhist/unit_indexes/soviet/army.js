"use strict";
(function (SU) {
const changes={
 1957:"On 17 May the 39th Guards Rifle Division became the 39th Guards Motor Rifle Division at Ohrdruf. It served under the 8th Guards Combined Arms Army.",
 1960:"The division had three motor rifle regiments and one tank regiment. The 23rd Independent Tank Battalion had yet to form.",
 1961:"The division activated the 1563rd Independent Missile Battalion.",
 1962:"The 49th Maintenance and Recovery Battalion formed on 19 February. In May the division activated the 23rd Independent Tank Battalion.",
 1965:"In May the 172nd Guards Motor Rifle Regiment replaced the 29th Guards Motor Rifle Regiment.",
 1968:"The 45th Guards Sapper Battalion became the 272nd Guards Engineer-Sapper Battalion. The division also formed the 489th Antitank Artillery Battalion.",
 1969:"An independent helicopter detachment formed at Weimar-Nohra. The division listed it among its own units in 1970.",
 1970:"The organization list places the 23rd Independent Tank Battalion at Meiningen, directly under division headquarters.",
 1972:"The division expanded its chemical defense company into the 514th Chemical Defense Battalion.",
 1974:"The division’s equipment record lists 255 T-54 and T-55 tanks across the division. It gives no separate total for the 23rd.",
 1977:"The chemical defense unit moved from Meiningen to Gotha.",
 1979:"The 15th Guards Tank Regiment had T-64s and the motor rifle regiments had T-62s. The source does not specify the 23rd’s tank type.",
 1980:"The 1128th Material Supply Battalion succeeded the 569th Motor Transport Battalion. The 87th Guards Artillery Regiment absorbed the separate rocket battery.",
 1981:"The 272nd Guards Engineer-Sapper Battalion moved to Gotha.",
 1982:"The helicopter detachment became the 241st Helicopter Squadron and moved to Haßleben.",
 1985:"The December return lists 177 T-62s and 94 T-80s across the division. It does not separate the 23rd’s tanks.",
 1986:"The 1563rd Missile Battalion left the division for the 449th Missile Brigade.",
 1987:"The 514th Chemical Defense Battalion became the 228th Chemical Defense Company.",
 1988:"The 23rd served at Meiningen alongside the 11th Guards Reconnaissance Battalion and the 489th Antitank Artillery Battalion.",
 1989:"In February the 241st Helicopter Squadron helped form the 486th Helicopter Regiment. In June the 15th Guards Tank Regiment became the 585th Guards Motor Rifle Regiment. The group became the Western Group of Forces on 1 June.",
 1990:"On 19 November the 23rd reported 31 T-80s at Meiningen, Germany. The equipment return below lists the other five armored vehicles.",
 1991:"Division headquarters left Ohrdruf for Belaya Tserkov in October and passed to the Kiev Military District. In November it merged with a storage base. The source does not give a separate closing date for the 23rd."
};
const first=1945, last=1991, allYears=Array.from({length:last-first+1},(_,i)=>first+i);
const periods=[
 [1945,1956,"Postwar commands","Follow the armies, corps and tank divisions after the war.","armor","army",1],
 [1957,1960,"Motor rifle reorganization","Trace the new motor rifle divisions and their regiments.","mech","division",39],
 [1961,1970,"Independent battalions","Explore tank, missile and engineer battalions within the divisions.","armor","battalion",23,39],
 [1971,1980,"Artillery and supply","Follow artillery, support units and new assault formations.","arty","regiment",87,39],
 [1981,1988,"Late Cold War","Compare districts and forward groups as their forces change.","airborne","brigade",11],
 [1989,1991,"Withdrawals and reorganization","Compare late rosters with reported equipment and changes of command.","hq","group","WGF"]
];
const $=s=>document.querySelector(s);
const esc=s=>String(s??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
const clean=s=>String(s||"").replace(/\b[Mm]otori[sz]ed [Rr]ifle/g,"Motor Rifle")
 .replace(/\bindependent\b/g,"Independent").replace(/\b00+(?:st|nd|rd|th)?\s+/g,"")
 .replace(/^- /,"").trim();
const href=(year,unit,child,extra={})=>{
 const params=new URLSearchParams();
 for(const [key,value] of Object.entries({year,unit,child,...extra})){
   if(value!==undefined&&value!==null&&value!=="")params.set(key,value);
 }
 return "soviet-army.html"+(params.size?"?"+esc(params):"");
};
function yearsBar(years,selected,unit) {
 return `<nav class="years" aria-label="Years">${years.map(y=>`<a href="${href(y,unit)}"${y===selected?' aria-current="page"':""}>${y}</a>`).join("")}</nav>`;
}
if($("#periods")){
 for(const flag of $("#periods").querySelectorAll("[data-rifle]")){
   flag.outerHTML=SU.mark("rifle","division",flag.dataset.rifle);
 }
 $("#periods").insertAdjacentHTML("beforeend",periods.map(([a,b,title,text,...mark])=>`<article>
   <a class="card period-card" href="${href(b===1991?1990:b)}">${SU.mark(...mark)}
     <p class="period">${a}–${b}</p>
     <h3>${title}</h3>
     <p>${text}</p>
   </a>${yearsBar(allYears.filter(y=>y>=a&&y<=b))}
 </article>`).join(""));
 return;
}

const {records,groups}=SU;
const params=new URLSearchParams(location.search);
const id=params.get("unit"), child=params.get("child");
const selected=Number(params.get("year"));
const year=allYears.includes(selected)?selected:0;
const source="https://www.ww2.dk/new/army/Army.htm";
const specialId="msd-39gvmsd";
const link=(url,title)=>`<a href="${esc(url)}">${esc(title)}</a>`;
const flag='<img class="flag" src="flags/soviet-union.png" alt="Flag of the Soviet Union">';
const normalized=s=>clean(s).normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase()
 .replace(/(\d+)(?:st|nd|rd|th)\b/g,"$1").replace(/[^a-z0-9]+/g," ").trim();
const ordinal=s=>(s||"").match(/^\d+/)?.[0]||"";
const span=(r,y)=>!y||r.from&&r.from<=y&&r.to>=y;
const during=(rows,y)=>rows.filter(([a,b])=>a<=y&&(!b||b>=y));
const placeAt=(place,y)=>y>=1990?(place||"").replace("East Germany","Germany"):place;
const station=(r,y)=>placeAt(during(r.hq,y).at(-1)?.[2]||"",y);
const boss=(r,y)=>during(r.parents,y).at(-1);
const fileName=r=>clean(r.labels[0][1]);
const date=(y,stamp)=>{
 if(!y)return "Undated";
 if(stamp==="1970s")return stamp;
 const bits=stamp.split(".");
 const month=["","Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][+bits.at(-2)];
 return month?[bits.length===3?+bits[0]:"",month,y].filter(Boolean).join(" "):String(y);
};
const findYear=(list,y)=>list.filter(([t,,,end])=>t<=y&&y<=(end||t));
const aliases=r=>[...new Set([...r.labels,...r.names].map(a=>clean(a[1])))];
function displayName(r,y){
 if(!y||r.labels[0][0]===17)return fileName(r);
 return clean(r.names.filter(([t])=>t<=y).at(-1)?.[1]||r.initial||fileName(r));
}
function categoryAt(r,y){
 const name=normalized(displayName(r,y));
 const match=r.labels.find(([,alias])=>normalized(alias).replace(/ (i+|iv|v)$/,"")===name);
 if(match)return match[0];
 if(/army corps/.test(name))return 4;
 if(/tank division/.test(name))return 5;
 if(/motor rifle division/.test(name))return 6;
 return r.labels[0][0];
}
function yearList(r){
 const dates=[...r.org,...r.kit,...r.names].map(a=>a[0]);
 if(r.id===specialId)dates.push(...Object.keys(changes).map(Number));
 dates.push(...r.parents.map(row=>row[0]),...r.hq.map(row=>row[0]),r.from,...r.events);
 if(r.to<last)dates.push(r.to);
 return [...new Set(dates)].filter(y=>y>=first&&y<=last&&span(r,y)).sort((a,b)=>a-b);
}
function defaultYear(r){
 const recent=[...r.org,...r.kit].map(o=>o[0]).filter(y=>y&&span(r,y));
 return Math.max(...(recent.length?recent:[r.from||last]));
}
function classify(name,parent,category){
 const u={name:clean(name),...SU.classify(clean(name),parent)};
 if(category<=2)Object.assign(u,{level:"group",role:"hq"});
 if(category===9)Object.assign(u,{level:"area",role:"blank"});
 if(category===17)Object.assign(u,{level:"area",role:"blank"});
 if(category===14)u.role="sf";
 if(category===15||category===16)u.role="airborne";
 if(/Group of Soviet Forces in Germany/.test(name))u.left="GSFG";
 else if(name==="Western Group of Forces")u.left="WGF";
 else if(category<=2)u.left=name.match(/\(([A-Za-z]{2,6})\)$/)?.[1]||u.left;
 return u;
}
const sig=(item,right="")=>SU.mark(item.role,item.level,item.left||"",right);
const card=(url,mark,title,subtitle="",label="")=>`<a class="card" href="${url}">${mark}<span>
  ${label?`<span class="label">${esc(label)}</span>`:""}<b>${esc(title)}</b>
  ${subtitle?`<small>${esc(subtitle)}</small>`:""}</span></a>`;
function header(title,kicker,subtitle="",icon=flag){
 document.title=title+" · Soviet Ground Forces";
 return `<header><div><span class="kicker">${esc(kicker)}</span><h1>${esc(title)}</h1>${subtitle?`<p>${esc(subtitle)}</p>`:""}</div>${icon}</header>`;
}
function sources(r){
 return `<details class="sources"><summary>Sources and chart conventions</summary>
 <p>${r?link(r.url,"Formation record at WW2.dk")+" · ":""}${link(source,"Soviet Ground Forces directory")} by Michael Holm. The directory is a work in progress. Each year includes records covering part or all of that year. A change within a year can place a formation under two commands. Cards show the later posting where available.</p>
 <p>Where the source gives no roster for the chosen year, a comparison opens at the date printed on the roster. A dated roster identifies recorded units. Equipment reports cover only the units and items listed. A missing unit number stays blank. Names in the directory include successive designations of the same formation.</p>
 <p>Company charts illustrate organization. Numbers on modeled elements indicate positions in the chart. Support elements and crews are illustrative, especially in earlier periods. Silhouettes represent equipment types.</p>
 <ul>${SU.modelSources.map(([title,url])=>`<li>${link(url,title)}</li>`).join("")}</ul></details>`;
}
const items=Object.entries(records).map(([key,r])=>Object.assign(r,{
 id:key,hq:r.hq||[],parents:r.parents||[],org:r.org||[],kit:r.kit||[],names:r.names||[],events:r.events||[]
}));
function recordCard(r,y,label="",title=""){
 const heading=title||displayName(r,y);
 const chief=boss(r,y);
 const u=classify(heading,chief?.[2],categoryAt(r,y));
 const orig=y&&heading!==fileName(r)&&!title?fileName(r):"";
 const detail=y?[station(r,y),orig].filter(Boolean).join(" · "):[r.from?((r.from===r.to?"":r.from+"–")+r.to):"Dates unspecified",r.hq.at(-1)?.[2]].filter(Boolean).join(" · ");
 const badge=label||(y?(findYear(r.org,y).length?"Roster · "+y:findYear(r.kit,y).length?"Equipment · "+y:""):"");
 return card(href(y||defaultYear(r),r.id),sig(u,ordinal(chief?.[2])),heading,detail,badge);
}


function directory(){
 const [a,b,phase]=periods.find(([a,b])=>a<=year&&year<=b)||[];
 const rows=items.filter(r=>span(r,year));
 const state=new URLSearchParams(location.hash.slice(1));
 const options=groups.map(([name],i)=>`<option value="${i}">${esc(clean(name))}</option>`).join("");
 $("#main").innerHTML=header(year?phase:"Formation directory",
    year?"Soviet Ground Forces · "+year:"Soviet Union · 1945–1991",
    year?`${rows.length} formation histories cover ${year}. Select a headquarters to follow its subordinate units.`:
    `${items.reduce((n,r)=>n+r.labels.length,0)} directory entries · ${items.length} formation histories across ${groups.length} categories`)
   +(year?yearsBar(allYears.filter(y=>y>=a&&y<=b),year):"")
   +`<div class="tools">
     <input type="search" id="query" aria-label="Search formations and subordinate units" placeholder="Unit, garrison or number">
     <select id="group" aria-label="Category"><option value="">All categories</option>${options}</select>
     <select id="year" aria-label="Browse by year"><option value="">All years</option>${allYears.map(y=>`<option ${year===y?"selected":""}>${y}</option>`).join("")}</select>
     </div>
     <div class="band"><output id="total" aria-live="polite"></output>${year?'<label><input type="checkbox" id="rosters"> Dated rosters only</label>':""}</div>
     <section id="list" aria-label="Formation results"></section>${sources()}`;
 const q=$("#query"),group=$("#group"),only=$("#rosters");
 q.value=state.get("q")||"";
 group.value=state.get("group")||"";
 if(only)only.checked=state.has("roster");
 $("#year").onchange=e=>{location.href=href(e.target.value)+location.hash;};
 const indexed=rows.map(r=>[r,normalized([...aliases(r),r.id,...r.hq.map(h=>h[2])].join(" ")),
   [...r.org.map((o,i)=>["o"+i,o]),...r.kit.map((o,i)=>["e"+i,o])].filter(([,o])=>!year||(o[0]<=year&&year<=(o[3]||o[0])))
    .flatMap(([snap,[y,,data]])=>data.map(([name,place],i)=>name?[normalized(name+" "+(snap[0]==="o"?place||"":"" )),name,y,snap,i]:null).filter(Boolean))]);
 function update(){
   const tokens=normalized(q.value).split(" ").filter(Boolean);
   const matches=s=>tokens.every(t=>/^\d+$/.test(t)?(" "+s+" ").includes(" "+t+" "):s.includes(t));
   const results=groups.map(()=>[]),subs=new Map();
   let n=0;
   for(const [r,keys,sub] of indexed){
     if(only?.checked&&!findYear(r.org,year).length)continue;
     const cats=year?[[categoryAt(r,year),displayName(r,year)]]:r.labels;
     if(group.value&&!cats.some(([g])=>g===+group.value))continue;
     if(!cats.length)continue;
     if(matches(keys)){
       const title=tokens.length&&!year?clean(cats.find(([,name])=>matches(normalized(name)))?.[1]):"";
       results[group.value||cats[0][0]].push(()=>recordCard(r,year,"",title));
       n++;
     }else if(tokens.length){
       for(const [words,name,y,snap,i] of sub)if(matches(words)){
         const key=r.id+" "+name;
         if(!subs.has(key)||subs.get(key).y<y)subs.set(key,{r,name,y,snap,i});
       }
     }
   }
   $("#total").textContent=`${n} formation${n===1?"":"s"}${subs.size?" · "+subs.size+" subordinate matches":""}`;
   const list=$("#list");
   list.replaceChildren();
   const append=(name,cards,expand=false)=>{
     if(!cards.length)return;
     const block=document.createElement("details");
     block.innerHTML=`<summary>${esc(name)} <span class="minor">${cards.length}</span></summary><div class="grid"></div>`;
     const draw=()=>{if(block.open&&!block.lastChild.childElementCount)block.lastChild.innerHTML=cards.map(fn=>fn()).join("");};
     block.open=expand;
     block.ontoggle=draw;
     draw(); list.append(block);
   };
   results.forEach((cards,i)=>append(clean(groups[i][0]),cards,n<=60||!!group.value||i<=2));
   append("Subordinate units",[...subs.values()].map(({r,name,y,snap,i})=>()=>card(
    href(y||year||defaultYear(r),r.id,i,{snap}),sig(classify(name,fileName(r)),ordinal(fileName(r))),
    clean(name),displayName(r,y),y||"Undated")),subs.size<=60);
   if(!n&&!subs.size)list.innerHTML='<p class="fact">No matches here. Try another year or clear the search.</p>';
 };
 let timer;
 function change(){
   const filters=new URLSearchParams();
   if(q.value)filters.set("q",q.value);
   if(group.value)filters.set("group",group.value);
   if(only?.checked)filters.set("roster",1);
   window.history.replaceState(null,"","#"+filters);
   clearTimeout(timer);
   timer=setTimeout(update,120);
 }
 group.onchange=q.oninput=change;
 if(only)only.onchange=change;
 update();
}
function markerButton(u,right){
 return `<button class="symbol" type="button" aria-label="Enlarge unit marker">${sig(u,right)}</button>`;
}
function enlarge(title,svg,caption=""){
 $("#modal-title").textContent=title;
 $("#graphic").innerHTML=svg;
 $("#caption").textContent=caption;
 const d=$("dialog");
 d.showModal(); d.scrollTop=0;
}
function chain(r,y,includeSelf){
 const seen=new Set([r.id]), links=[];
 let current=r;
 if(includeSelf)links.push(recordCard(r,y));
 while(current&&links.length<3){
   const parent=boss(current,y);
   if(!parent)break;
   const [, ,name,key]=parent;
   if(seen.has(key))break;
   seen.add(key);
   current=Object.hasOwn(records,key)&&span(records[key],y)?records[key]:null;
   if(current)links.unshift(recordCard(current,y,"",clean(name)));
   else links.unshift(`<div class="box">${sig(classify(name))}<b>${esc(clean(name))}</b></div>`);
 }
 return links.length?`<nav class="chain n${links.length}" aria-label="Higher headquarters">${links.join('<span class="arrow" aria-hidden="true">→</span>')}</nav>`:"";
}
function history(r,y){
 const rows=(list,links)=>list.map(([a,b,label,key,start,end])=>{
   const target=Math.min(Math.max(a,y),b||last);
   const title=links&&records[key]&&span(records[key],target)?`<a href="${href(target,key)}">${esc(clean(label))}</a>`:esc(clean(label));
   return `<li>${title} <span class="minor">${date(a,start)}${end?" – "+date(b,end):" onward"}</span></li>`;
 }).join("");
 const names=r.names.filter(([t])=>t>=first);
 const note=r.id===specialId?`<h3>39th Guards and the 23rd Independent Tank Battalion</h3><ul>${Object.entries(changes).map(([t,text])=>`<li><a href="${href(t,r.id)}">${t}</a> · ${esc(text)}</li>`).join("")}</ul>`:"";
 return `<details id="history"><summary>Unit history and assignments</summary>
   <p>${esc(aliases(r).join(" · "))}</p>
   ${names.length?`<h3>Recorded designations</h3><ul>${names.map(([t,n])=>`<li>${t} · ${esc(clean(n))}</li>`).join("")}</ul>`:""}
   ${r.hq.length?`<h3>Headquarters</h3><ul>${rows(r.hq,false)}</ul>`:""}
   ${r.parents.length?`<h3>Higher headquarters</h3><ul>${rows(r.parents,true)}</ul>`:""}${note}</details>`;
}


const modelNote="The historical record gives only part of this organization. Company numbers show positions in the chart.";
function snapshots(r){
 return [r.org,r.kit].flatMap((list,k)=>list.map(([t,stamp,data,end],i)=>({
   code:(k?"e":"o")+i, y:t, end:end||t, rows:data, type:k?"Equipment":"Roster",
   when:end?date(t,stamp)+"–"+end:date(t,stamp), kit:!!k
 }))).sort((a,b)=>a.y-b.y);
}
const covers=(s,y)=>s.y<=y&&s.end>=y;
function pick(r,y,snaps){
 const explicit=snaps.find(s=>s.code===params.get("snap")&&(!s.y||covers(s,y)||child!==null));
 if(explicit)return explicit;
 const exact=snaps.filter(s=>covers(s,y));
 const useful=s=>s.kit&&s.rows.some(row=>row[0]);
 return exact.find(s=>!s.kit)||exact.find(useful)||snaps.filter(s=>!s.kit&&s.y<=y).at(-1)
   ||snaps.find(s=>!s.kit)||exact[0]||snaps.filter(s=>s.y<=y).at(-1)||snaps[0];
}
function subordinate(r,s,i,y){
 const [name,value,key]=s.rows[i], t=covers(s,y)||!s.y?y:s.y;
 const parent=displayName(r,t);
 const found=findYear(r.kit,t).flatMap(row=>row[2])
   .find(([sub])=>normalized(sub)===normalized(name));
 const previous=r.org.filter(row=>row[0]<=t).flatMap(row=>row[2])
   .findLast(([sub])=>normalized(sub)===normalized(name));
 const special=r.id===specialId&&t===1990&&/^23rd .*Tank Battalion/i.test(name)?"23itb":"";
 const place=s.kit?(special?"Haupt Kaserne · Meiningen, Germany":""):placeAt(value,t);
 return {...classify(name,parent),parent,year:t,equipment:s.kit?value:found?.[1]||"",
  special,place,key:key||previous?.[2]||"",index:i};
}
function otherRosters(r,ctx,snaps,current){
 if(!ordinal(ctx.name)||!current)return "";
 const links=[];
 for(const s of snaps){
   const i=s.rows.findIndex(([name])=>normalized(name)===normalized(ctx.name));
   if(i<0||!s.y)continue;
   const label=`${s.type} · ${s.when}`;
   links.push(`<a href="${href(s.y,r.id,i,{snap:s.code})}" ${current===s?'aria-current="page"':""}>${label}</a>`);
 }
 return links.length<2?"":`<nav class="years snapshots" aria-label="Other records of this unit">${links.join("")}</nav>`;
}
function battalionCards(heading,c,stacks){
 const children=SU.model(c);
 if(!children.length)return heading;
 stacks.push(`<div class="unit-stack">${heading}${companyList(children,c,c)}</div>`);
 return "";
}
function rosterGrid(cards,stacks){
 // Separate the rows of compact records from the much taller battalion trees.
 return [cards,stacks.join("")].filter(Boolean).map(html=>`<div class="grid roster-grid">${html}</div>`).join("");
}
function formation(r,y,context,snaps,s){
 const dates=yearList(r);
 if(!dates.includes(y))dates.push(y);
 const chips=snaps.map(sn=>`<a href="${href(sn.y||y,r.id,null,{snap:sn.code})}" ${sn===s?'aria-current="page"':""}>${sn.type} · ${sn.when}</a>`).join("");
 let html=yearsBar(dates.sort((a,b)=>a-b),y,r.id);
 if(r.id===specialId&&changes[y])html+=`<p class="fact">${esc(changes[y])}</p>`;
 else {
   const events=(r.actions||[]).filter(([when])=>when===y);
   if(events.length)html+=`<ul class="fact">${events.map(([when,stamp,name,verb,target])=>
     `<li><b>${date(when,stamp)}</b> · ${esc(clean(name))} ${verb} ${esc(clean(target))}</li>`).join("")}</ul>`;
 }
 if(snaps.length)html+=`<nav class="years snapshots" aria-label="Source records">${chips}</nav>`;
 const keys=new Set([r.id]);
 const posted=items.filter(j=>j.id!==r.id&&span(j,y)&&during(j.parents,y).some(row=>row[3]===r.id));
 const compare=s&&s.y&&!covers(s,y);
 const extra=findYear(r.kit,y).flatMap(a=>a[2]).filter(a=>!a[0]);
 let controlShown=false;
 const assigned=()=>{
   const stacks=[];
   const cards=posted.filter(j=>!keys.has(j.id)).map(j=>{
     const heading=recordCard(j,y);
     const name=displayName(j,y), parent=displayName(r,y);
     const unit=classify(name,parent,categoryAt(j,y));
     if(unit.level!=="battalion"||j.org.length||j.storage)return heading;
     const equipment=findYear(j.kit,y)[0]?.[2].find(row=>!row[0])?.[1]||"";
     return battalionCards(heading,{...unit,parent,year:y,equipment},stacks);
   }).join("");
   const control=stacks.length&&!controlShown?sizeControl:"";
   if(control)controlShown=true;
   return `<section><div class="band"><h2>${keys.size>1?"Additional assignments":"Reported assignments"} · ${y}</h2>${control}</div>
     <p class="muted">These units list this headquarters in their own assignment histories.${stacks.length?" Company diagrams are illustrative.":""}</p>
     ${rosterGrid(cards,stacks)}</section>`;
 };
 if(extra.length&&(!s?.kit||compare))html+=`<p class="fact"><b>Equipment · ${y}</b><br>${extra.map(row=>esc(row[1])).join("<br>")}</p>`;
 if(s&&s.rows.some(row=>row[0])){
   const stacks=[];
   let hasCharts=false;
   const cards=s.rows.map((row,i)=>{
     if(!row[0])return "";
     const c=subordinate(r,s,i,y);
     const known=Object.hasOwn(records,c.key)&&span(records[c.key],c.year)&&!row[3]&&c.key!==r.id&&!c.equipment;
     if(known&&!compare)keys.add(c.key);
     const url=known?href(c.year,c.key):href(c.year,r.id,i,{snap:s.code});
     const info=[c.place,c.equipment?"Equipment return":"",/^0+\b/.test(row[0])?"Number unrecorded":""].filter(Boolean).join(" · ");
     const heading=card(url,sig(c,ordinal(c.parent)),c.name,info);
     if(c.level==="battalion"&&!row[3])return battalionCards(heading,c,stacks);
     if(smallUnit(c)){
       const example=SU.illustration(c);
       if(example){
         hasCharts=true;
         return `<div class="unit-stack direct-company">${companyCard(example,classify(c.parent),c)}
           <a href="${url}">${esc(info||"Unit record")} →</a></div>`;
       }
     }
     return heading;
   }).join("");
   hasCharts=hasCharts||stacks.length>0;
   if(compare&&posted.length)html+=assigned();
   html+=`<section><div class="band"><h2>${s.kit?"Units in the equipment report":"Order of battle"} · ${s.when}</h2>
    ${link(r.url,"View source ↗")}${hasCharts&&!controlShown?sizeControl:""}</div>`;
   if(hasCharts)controlShown=true;
   if(hasCharts)html+='<p class="muted">Company diagrams illustrate the organization below the recorded units.</p>';
   if(compare)html+=`<p class="fact">The record has no unit list for ${y}. These cards open the ${s.when} record for comparison.</p>`;
   else if(!s.y)html+='<p class="fact">The source gives no year for this list. The selected year sets the period for illustrative diagrams.</p>';
   else if(s.kit)html+='<p class="muted">This list covers the units named in the equipment return. Open a card to see its reported holdings.</p>';
   html+=rosterGrid(cards,stacks)+"</section>";
 }
 if(s?.kit&&(!compare||!extra.length)&&s.rows.some(row=>!row[0]))
   html+=`<p class="fact"><b>Equipment · ${s.when}</b><br>${s.rows.filter(a=>!a[0]).map(a=>esc(a[1])).join("<br>")}</p>`;
 if((!compare||!s.rows.some(row=>row[0]))&&posted.some(j=>!keys.has(j.id)))html+=assigned();
 if(!posted.length&&!s?.rows.some(row=>row[0])){
   const tree=r.labels[0][0]===17||r.storage?[]:SU.model(context);
   if(tree.length)html+=model(context,tree,r);
   else html+='<p class="fact">This record has no subordinate roster for the selected period. See the unit history and original record for available details.</p>';
 }
 return html;
}
const smallUnit=c=>["company","squadron","battery","platoon","section","squad"].includes(c.level);
const sizeControl='<label class="diagram-size"><input type="checkbox"> Large diagrams</label>';
function companyCard(c,parent,ctx){
 const note=SU.diagramNote(c,parent,ctx);
 return `<figure class="company-card">
   ${SU.diagram(c,parent,ctx)}
   <figcaption><b>${esc(c.name)}</b><span class="company-note">${esc(note)}</span></figcaption>
 </figure>`;
}
function companyList(children,parent,ctx){
 return `<div class="branch">${children.map(c=>c.children?.length?battalionStack(c,parent,ctx):companyCard(c,parent,ctx)).join("")}</div>`;
}
function battalionStack(c,parent,ctx){
 const header=`<h3 class="unit-heading">${sig(c,parent.left)}${esc(c.name)}</h3>`;
 if(c.children.some(item=>item.children?.length)){
   return `<section class="formation-stack">${header}${organization(c,c.children,ctx)}</section>`;
 }
 return `<section class="unit-stack">${header}${companyList(c.children,c,ctx)}</section>`;
}
function organization(parent,tree,ctx){
 const groups=tree.filter(c=>c.children?.length);
 const leaves=tree.filter(c=>!c.children?.length);
 if(groups.length){
   const staff=leaves.length?`<section class="unit-stack"><h3>Headquarters and support</h3>${companyList(leaves,parent,ctx)}</section>`:"";
   return `<div class="organization">${groups.map(c=>battalionStack(c,parent,ctx)).join("")}${staff}</div>`;
 }
 const main=[],support=[];
 for(const c of leaves){
   const major=c.role==="hq"||c.role===ctx.role||
     /^(Headquarters|[0-9]+(?:st|nd|rd|th) (?:Motor Rifle|Tank|Rifle|Landing|Air Assault))/.test(c.name);
   (major?main:support).push(c);
 }
 const section=(title,list)=>list.length?`<section><h3>${title}</h3>${companyList(list,parent,ctx)}</section>`:"";
 return `<div class="branch-grid">
    ${section(ctx.level==="battalion"?"Headquarters and companies":"Headquarters and line units",main)}
    ${section("Supporting elements",support)}</div>`;
}
function model(ctx,tree,r){
 const special=ctx.special==="23itb";
 const title=ctx.level==="battalion"?"Company organization":"Subordinate organization";
 const note=special?'The equipment return lists <b>31 T-80 tanks</b>. The model places one at battalion headquarters and ten in each company.':modelNote;
 const historyLink=special?`<a href="${href(1990,r.id)}#history">Follow the battalion over time →</a>`:'<span class="label">Illustrative model</span>';
 return `<div class="band"><h2>${title}</h2>${historyLink}${sizeControl}</div>
   <p class="muted">${note}</p>${organization(ctx,tree,ctx)}`;
}
function unitPage(r,y){
 const snaps=snapshots(r);
 let s=pick(r,y,snaps), index=child===null?-1:Number(child);
 if(r.id===specialId&&child==="23itb"){
   s=snaps.find(sn=>sn.y===1990&&sn.kit);
   index=s.rows.findIndex(([name])=>/^23rd .*Tank Battalion/i.test(name));
 }
 const [slot,below]=String(child).split(".");
 if(below!==undefined)index=+slot;
 const nested=s?.rows[index]?.[3];
 let sub=s?.rows[index]?.[0]?subordinate(r,s,index,y):null;
 if(sub&&nested?.[below]){
   const [name,place]=nested[below];
   sub={...classify(name,sub.name),parent:sub.name,year:sub.year,place};
 }
 const t=sub?.year||y;
 const parent=boss(r,t)?.[2]||"";
 const ctx=sub||{...classify(displayName(r,t),parent,categoryAt(r,t)),parent,year:t,place:station(r,t),
   equipment:findYear(r.kit,t)[0]?.[2].find(row=>!row[0])?.[1]||""};
 const right=ordinal(ctx.parent);
 const caption=sub?`${s.when} · ${s.kit?"Equipment report":"Unit roster"}`:`${r.from?t+" · ":""}${clean(groups[categoryAt(r,t)][0])}`;
 const special=ctx.special==="23itb";
 const message=special?"19 November 1990 · Soviet Ground Forces":caption;
 const trail=$("#trail");
 trail.insertAdjacentHTML("beforeend",`<a href="${href(t)}">${t} index</a>`);
 if(sub)trail.insertAdjacentHTML("beforeend",`<a href="${href(y,r.id,null,{snap:s.code})}">${esc(displayName(r,t))}</a>`);
 let out=header(ctx.name,message,ctx.place,smallUnit(ctx)?"":markerButton(ctx,right))+chain(r,t,!!sub);
 if(!sub)out+=formation(r,y,ctx,snaps,s);
 else{
   if(below===undefined)out+=otherRosters(r,ctx,snaps,s);
   if(!s.y)out+=`<p class="fact">Undated unit list · ${t} illustration</p>`;
   if(ctx.equipment&&!special)out+=`<p class="fact"><b>Reported equipment · ${s.when}</b><br>${esc(ctx.equipment)}</p>`;
   const tree=SU.model(ctx);
   if(nested&&below===undefined){
     out+=`<h2>Subordinate units</h2><div class="grid">${nested.map(([name,place,key],i)=>{
       const target=records[key]&&span(records[key],t)?href(t,key):href(t,r.id,index+"."+i,{snap:s.code});
       return card(target,sig(classify(name,ctx.name),ctx.left),clean(name),place);
     }).join("")}</div>`;
   }else if(tree.length)out+=model(ctx,tree,r);
   else if(smallUnit(ctx)){
     const example=SU.illustration(ctx);
     if(example)out+=`<div class="band"><h2>Illustrative organization</h2></div>
       <div class="standalone">${companyCard(example,classify(ctx.parent),ctx)}</div>`;
   }else out+=`<p class="fact">The roster identifies this unit without a breakdown of its subordinate elements.</p>`;
   if(special)out+=`<details><summary>Equipment return · 19 November 1990</summary><div class="inventory">${
    [["31 × T-80","Main battle tank"],["1 × BMP-1","Infantry vehicle"],["1 × BMP-2","Infantry vehicle"],["1 × BMP-1KSh","Command vehicle"],["1 × BREM-2","Recovery vehicle"],["1 × MT-55A","Bridge layer"]]
    .map(([v,what])=>`<span><b>${v}</b>${what}</span>`).join("")}</div></details>`;
   if(records[ctx.key]&&span(records[ctx.key],t)&&r.id!==ctx.key)
     out+=`<p><a href="${href(t,ctx.key)}">Open ${esc(displayName(records[ctx.key],t))} →</a></p>`;
   if(ctx.key?.startsWith("https://www.ww2.dk/"))out+=`<p>${link(ctx.key,"Related unit record ↗")}</p>`;
   out+=`<nav class="nav"><a href="${href(y,r.id,null,{snap:s.code})}">← ${esc(displayName(r,t))}</a>${link(r.url,"View source ↗")}</nav>`;
 }
 $("#main").innerHTML=out+history(r,t)+sources(r);
 const symbol=$(".symbol");
 if(symbol)symbol.onclick=()=>enlarge(ctx.name,`<div class="big-mark">${sig(ctx,right)}</div>`,ctx.place);
 $("dialog").onclick=e=>{if(e.target===$("dialog"))$("dialog").close();};
 if(location.hash==="#history"){$("#history").open=true;$("#history").scrollIntoView();}
}
if(id&&Object.hasOwn(records,id)){
 const r=records[id], valid=year&&span(r,year);
 const chosen=valid?year:defaultYear(r);
 unitPage(r,chosen);
 if(year&&!valid){
   $("header").insertAdjacentHTML("afterend",`<p class="fact">This history does not cover ${year}. Showing the ${chosen} record.</p>`);
 }
}else directory();
})(window.SU);

