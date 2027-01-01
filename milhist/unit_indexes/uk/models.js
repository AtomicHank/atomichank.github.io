"use strict";
(()=>{
  const index=window.FormationIndex;
  if(!index?.current)return;
  const {art,mini,blue,esc,row}=index;
  const y=/Mobilisation reference · August 1914/.test(index.current.date)?1914:index.year;
  const infantry=["inf","motor","mech","airborne","airlanding","commando","marine","amphibious"];
  const guns=["art","horseArt","at","aa","heavy","mortar"];
  const mounted=k=>k==="cav"&&y<1942;
  const early=y<1914;
  const platoons=k=>early?2:k==="airlanding"||y<=1937?4:3;
  const tank=y<=1925?"markV":y<1943?"cruiserTank":y<1950?"sherman":y<1984?"centurion":"challenger";
  const recce=y<1960?"scout":y<2000?"apc":"wheeled";
  const truck=early?"wagon":y<1955?"truck":"cargo";
  const field=y<1939?"gun":y<1965?"pounder":"lightgun";
  const section=y<1965?10:8;
  function company(kind,left,name,i=0,title=""){
    const c={kind,left,name,i};
    const note="The crews and equipment illustrate the roles within the unit.";
    if(y===2026&&kind==="art"&&/Surveillance and Target Acquisition|^5th Regiment Royal Artillery/i.test(title)){
      c.weapon="radar";
      c.troops=2;
      c.strength=2;
      c.note="The radar and observation teams represent the regiment’s surveillance and target acquisition role. Battery equipment varies.";
    }else if(y===2026&&kind==="art"&&/Archer|MLRS|rocket system|OWE equipment/i.test(title)){
      const rocket=!/Archer/i.test(title);
      c.weapon=rocket?"mlrs":"archer";
      c.troops=2;
      c.strength=3;
      c.note=rocket?"The tracked launchers illustrate the regiment’s rocket artillery role. The troop sizes and equipment mix are illustrative.":"Two illustrative troops with wheeled Archer self-propelled guns.";
      if(/159 .*Battery/.test(name)){
        c.weapon="uncrewed";
        c.note="The uncrewed aircraft illustrate the battery’s one-way effector role. Numbers represent the equipment type only.";
      }
    }else if(infantry.includes(kind)){
      if(kind==="mech"||kind==="motor")c.carrier=kind==="motor"?truck:y<1988||/FV432/.test(title)?"apc":"ifv";
      c.note=kind==="airlanding"?"The glider infantry company uses four rifle platoons. Each platoon has three sections.":early?"Two half-companies, each with two sections. The figures illustrate the scale of each section.":y<=1937?
        "Four platoons, each with four sections. The diagram uses ten soldiers per section. Platoon strengths varied during the war.":
        `Three ${/Commando/.test(title)?"troops":"platoons"}, each with three ${section}-man sections. ${y>=1943&&y<1946?"The 1944 rifle establishment allowed six men at platoon headquarters and sixteen at company headquarters.":"Headquarters parties are illustrative."}`;
      if(c.carrier)c.note+=" Each section has a representative vehicle.";
    }else if(mounted(kind))c.note="Four troops of mounted cavalry. The figures represent groups of riders within each troop.";
    else if(["armor","recon","cav"].includes(kind)){
      const armour=kind==="armor";
      c.vehicle=armour?/Chieftain/.test(title)?"centurion":tank:recce;
      c.troops=armour&&y>=1942&&y<=1944?5:4;
      c.strength=armour&&(y===1945||y>=2020)?4:3;
      c.note=`The squadron model groups ${c.strength} ${armour?"tanks":"scout vehicles"} in each of ${c.troops} troops. ${note}`;
    }else if(guns.includes(kind)||kind==="mg"){
      c.weapon=kind==="mg"?"mg":kind==="at"?"at":kind==="aa"?y<1960?"flak":/Stormer/.test(title)?"stormer":"launcher":kind==="mortar"?y<1950?"tube":"m81":
        /self.propelled|armoured|AS90/i.test(title)&&y>=1943?"spgun":/heavy|siege/i.test(title)?"howitzer":field;
      c.troops=kind==="mg"?y<1919?4:3:kind==="at"||kind==="aa"?3:kind==="mortar"?2:y<1915||y>=1917&&y<1919?3:2;
      c.strength=kind==="mg"?4:kind==="mortar"?3:y<1939?2:y>=1970?3:4;
      c.note=`${c.troops} ${kind==="mg"?"platoons":y<1939?"sections":"troops"} of ${c.strength} ${kind==="mg"?"machine guns":kind==="mortar"?"mortars":c.weapon==="launcher"?"launchers":"guns"} in this model. ${note}`;
    }else if(kind==="support")c.note=y<1950?"The support company combines mortar, carrier, anti-tank and pioneer platoons.":"The support company brings together mortar, anti-tank, reconnaissance and machine gun elements.";
    else c.note=note+" The layout groups personnel by function.";
    return c;
  }
  function model(u){
    if(u.level==="co")return {battalions:[],attached:[company(u.kind,u.short,u.title,0,u.title)]};
    if(!["bn","reg"].includes(u.level))return {battalions:[],attached:[]};
    const k=u.kind;
    const rifle=infantry.includes(k);
    const artillery=guns.includes(k);
    const squadron=["recon","armor","cav","air"].includes(k)||y>=1950&&["pioneer","signal","train"].includes(k);
    const nominal=rifle?early?8:y<1946&&k==="inf"?4:3:
      k==="at"||k==="mg"&&y>=1943&&y<=1945?4:artillery&&y>=1939&&y<1941?2:3;
    const count=u.names?.length??u.companies??nominal;
    const base=artillery?"Battery":squadron?"Squadron":"Company";
    const label=({mg:"Machine Gun ",train:"Transport ",medical:"Medical ",signal:"Signal ",pioneer:"Field "}[k]||"")+base;
    const hqName=base==="Company"&&y<1939?"Battalion Headquarters":"Headquarters "+base;
    const attached=[];
    const explicit=u.names?.some(n=>/\bHQ\b|Headquarters/i.test(n));
    if(!explicit)attached.push(company("hq","HQ",hqName));
    let sequence=0;
    for(let i=0;i<count;i++){
      const prefix=u.names?.[i]||String.fromCharCode(65+i);
      const hq=/\bHQ\b|Headquarters/i.test(prefix),support=/^(?:[A-Z] )?(?:Fire |Combat )?Support (?:Company|Coy)/i.test(prefix);
      const mortar=k==="mg"&&i===3&&y>=1943&&y<=1945;
      const name=/\b(?:battery|company|squadron|coy|sqn|bty|troop|platoon|detachment|HQ|headquarters)\b/i.test(prefix)?prefix:
        prefix+" "+(mortar?"Heavy Mortar Company":label);
      const left=hq?"HQ":support?"S":(prefix.match(/\(([A-Z])\) Company/)?.[1]||prefix.split(" ")[0]).replace(/(\d)(st|nd|rd|th)$/,"$1");
      attached.push(company(hq?"hq":support?"support":mortar?"mortar":k,left,name,sequence,u.title+" "+(u.note||"")));
      if(!hq&&!support)sequence++;
    }
    if(rifle&&y>=1943&&!explicit&&!attached.some(c=>c.kind==="support"))attached.push(company("support","S","Support Company"));
    return {battalions:[],attached};
  }
  const g=(x,y,body,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${body}</g>`;
  const rule=d=>`<path d="${d}" fill="none" stroke="${index.red?"#f3a198":"#788acf"}" stroke-width="3"/>`;
  const team=(n,x,y,w,h)=>art("team"+n,x,y,w,h);
  const equipment=(id,n,people=4)=>row(n,i=>{
    const h=420/n;
    return art(id,22,10+h*i,287,h-16)+team(people,337,10+h*i,332,h-15);
  });
  function rifle(c,p){
    const count=early?2:y<=1937?4:3;
    const h=348/count;
    return team(y>=1939&&y<=1945?6:4,171,0,358,76)+row(count,i=>{
      const top=81+i*h;
      const line=mini(c.kind,"section",i+1,p,48,top+h*.28,78);
      if(early)return line+row(2,j=>team(12,191,top+81*j,440,77));
      const x=c.carrier?337:183;
      return line+(c.carrier?art(c.carrier,167,top+5,162,h-20):"")+team(section,x,top+3,680-x,h-9);
    });
  }
  function panels(c){
    if(index.establishment)return index.establishment.panels(c,{g,team,equipment});
    const k=c.kind;
    const main=infantry.includes(k)&&y>=1943&&y<=1945?8:6;
    const hq=c.vehicle?equipment(c.vehicle,2):mounted(k)?row(2,i=>art("mounted",32,26+195*i,630)):
      row(2,i=>team(main,50,14+210*i,600,186));
    const cells=[{kind:k,number:"HQ",body:hq}];
    function add(kind,body,number="",level=number?"platoon":"section"){cells.push({kind,number,body,level});}
    if(k==="hq"){
      add("signal",equipment(y<1939?"wire":"radio",2));
      add("medical",equipment(y<1946?"stretcher":"ambulance2",2));
      add("train",equipment(truck,2));
    }else if(k==="support"){
      add("mortar",equipment(y<1950?"tube":"m81",3));
      add("recon",equipment(y<1950?"bren":recce,3));
      add("at",equipment(y<1960?"at":"light",3));
      add(y<1950?"pioneer":"mg",equipment(y<1950?"truck":"mg",3));
    }else if(infantry.includes(k)){
      for(let j=0;j<platoons(k);j++){
        const p=early?j+1:c.i*platoons(k)+j+1;
        add(k,rifle(c,p),p);
      }
    }else if(mounted(k)){
      for(let j=1;j<=4;j++)add(k,row(4,i=>art("mounted",24,11+i*107,645)),j);
    }else if(c.vehicle||c.weapon){
      for(let j=1;j<=c.troops;j++)add(k,equipment(c.vehicle||c.weapon,c.strength,c.vehicle?y<1946?5:4:5),j,c.weapon&&y<1939&&k!=="mg"?"section":"platoon");
    }else{
      const supply={pioneer:[truck,y<1940?"cart":"dozer",truck],train:[truck,truck,truck],
        signal:Array(3).fill(y<1939?"wire":"radio"),medical:["stretcher",y<1950?truck:"ambulance2","stretcher"],
        air:["helicopter","helicopter",truck]};
      (supply[k]||[truck,truck,truck]).forEach((id,i)=>add(k,equipment(id,3),i+1));
    }
    return cells;
  }
  function diagram(c,parent){
    const cells=panels(c);
    const header=mini(c.kind,"co",c.left,parent.left,617,90,266);
    const body=cells.map(({kind,number,body,level},i)=>{
      const second=i>=Math.floor(cells.length/2);
      const n=second?Math.ceil(cells.length/2):Math.floor(cells.length/2);
      const col=second?i-Math.floor(cells.length/2):i;
      const w=1500/n,s=n===3 ? .665 : 1;
      const top=second?913:325;
      return (col?rule(`M${col*w} ${top}v555`):"")+g((col+.5)*w-350*s,top+281*(1-s),
        mini(kind,level||"section",number,c.left,281,32,138)+rule("M35 144H665")+g(35,144,body,.9),s);
    }).join("");
    return `<svg class="plate" role="img" aria-label="${esc(c.name+" · "+parent.name)}" viewBox="0 0 1500 1500">`+
      `<rect width="1500" height="1500" fill="${blue}"/>`+(c.badges||index.companyBadges)+header+
      rule("M40 302H1460M40 899H1460")+body+"</svg>";
  }
  // A station roll can contain over 1,500 cards. Keep the layout and anchors
  // in the document, drawing the silhouettes as each row approaches the viewport.
  const queue=[];
  const deferred=typeof IntersectionObserver==="function";
  function plate(c,parent){
    if(!deferred)return diagram(c,parent);
    const n=queue.push([c,parent])-1;
    return `<svg class="plate" role="img" aria-label="${esc(c.name+" · "+parent.name)}" data-plate="${n}" viewBox="0 0 1500 1500"><rect width="1500" height="1500" fill="${blue}"/></svg>`;
  }
  if(deferred)document.addEventListener("DOMContentLoaded",()=>{
    function draw(svg){
      if(svg?.dataset.plate===undefined)return;
      observer.unobserve(svg);
      svg.outerHTML=diagram(...queue[svg.dataset.plate]);
    }
    const observer=new IntersectionObserver(entries=>{
      for(const entry of entries)if(entry.isIntersecting)draw(entry.target);
    },{rootMargin:"900px 0px"});
    const pending=()=>document.querySelectorAll("svg[data-plate]");
    for(const svg of pending())observer.observe(svg);
    document.getElementById("roster").addEventListener("click",e=>draw(e.target.closest(".chart")?.querySelector("[data-plate]")));
    window.addEventListener("beforeprint",()=>pending().forEach(draw));
  },{once:true});
  Object.assign(index,{diagram:plate,model:index.establishment?.model||model});
})();
