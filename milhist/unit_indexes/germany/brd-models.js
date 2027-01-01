"use strict";
(()=>{
  const index=window.BRDIndex;
  if(!index?.current)return;
  const {current:d,year,seq,roles,levels,num,marker,esc,nav}=index;
  const late=year>=1985;
  const names={
    leo1:"Leopard 1",leo2:"Leopard 2",m47:"M47",m48:"M48",m41:"M41",m39:"M39",hs30:"HS 30",
    marder:"Marder",m113:"M113",truck:"Truck",hotchkiss:"Hotchkiss",fuchs:"Fuchs",luchs:"Luchs",
    m109:"M109G",m101:"M101",m114:"M114",m110:"M110",m107:"M107",m44:"M44",m52:"M52",m7:"M7",m55:"M55",
    mortar:"120 mm mortar",mort113:"M113 mortar carrier",fk20:"20 mm field cannon",fh70:"FH70",
    mlrs:"M270 MLRS",lars:"LARS",lance:"Lance",honestjohn:"Honest John",sergeant:"Sergeant",
    kraka:"Kraka",milan:"MILAN",jaguar1:"Jaguar 1",jaguar2:"Jaguar 2",kanone:"Kanonenjagdpanzer",
    m42:"M42",bofors:"Bofors 40 mm",gepard:"Gepard",roland:"Roland",bo105:"Bo 105",uh1:"UH-1D",ch53:"CH-53G",alouette:"Alouette II"
  };
  // Each number refers to a brigade, except the divisional reconnaissance exceptions.
  function tankModel(g,recon=false){
    const b=Number(num(g.code||d.number));
    if(recon){
      if(year<=1965)return "m41";
      return year===1978&&["div4","div6","div8","div12"].includes(d.id)?"m48":"leo1";
    }
    if(year===1958)return "m47";
    if(year===1965)return b===9?"leo1":[10,11,12,16,17,18,22,24,28,29,30,35,36].includes(b)?"m47":"m48";
    if(year===1978)return [12,16,17,24,35,36].includes(b)?"m48":"leo1";
    return [2,3,6,8,9,12,14,15,20,21,24,33,34,36].includes(b)||year>=1989&&[28,29,30].includes(b)?"leo2":"leo1";
  }
  const ordinal=n=>n+([,"st","nd","rd"][n%100>10&&n%100<14?0:n%10]||"th");
  const row=(kit,n=4,role)=>({kit,n,role});
  const rows=(kit,count,n,role)=>seq(count,()=>row(kit,n,role));
  const panel=(left,group,role,level="platoon")=>({left,rows:group,role,level});
  const staff=(...r)=>panel("HQ",r,"hq","section");
  const platoons=(kit,sizes,n,role)=>sizes.map((size,i)=>panel(i+1,rows(kit,size,n),role));
  const split=(count,groups)=>{
    const n=Math.min(count,groups);
    return seq(n,i=>Math.floor(count/n)+(i<count%n?1:0));
  };
  const card=(kind,left,title,panels,note,armed=false)=>({kind,role:roles[kind],name:typeof left==="number"?ordinal(left)+" "+title:title,left,panels,note,armed});
  const team=()=>staff(row(null,4));
  const motor=()=>staff(row("jeep",3),row("truck",3));
  function early(u){
    const police=u.kind==="police";
    return seq(u.companies||1,i=>{
      const line=police&&u.level==="bn",construction=u.code==="Bau";
      const id=line?u.start+i:construction?1:num(u.code);
      const name=line?"Hundertschaft":construction?"Construction Company":u.title;
      const kit=u.equip==="truck"?"truck":null;
      const ids=({"8040":[1,2,3,6],"8041":[1,2,4,5],"8049":[4,5]})[u.code];
      const groups=ids||seq(u.platoons||3,j=>j+1);
      const panels=groups.map(n=>panel(n,rows(kit,line?3:2,kit?3:6)));
      const note=line?"One of four companies in the Abteilung. The three platoons illustrate the organization.":"The teams illustrate the personnel and equipment used in this service.";
      return card(u.kind,id,name,[team(),...panels],note,police||u.kind==="security");
    });
  }
  function headquarters(u,g){
    const bty=["arty","aa","sam","rocket","missile","observation"].includes(u.kind);
    const armored=["tank","mixedTank"].includes(u.kind);
    const gren=["mech","mixedMech"].includes(u.kind);
    const kit=armored?u.equip||tankModel(g):gren?u.equip||u.carrier:null;
    const recon=late&&u.kind==="recon";
    const lead=recon?[row("leo1",4,"armor"),...rows("luchs",2,4,"rec")]:kit?rows(kit,armored&&!late?3:2,4):[row("jeep",3),row("truck",4)];
    const tracked=(armored||gren)&&year>=1965;
    const list=[staff(...lead),panel(1,[row("jeep",3),row(tracked?"m113":"truck",4)],"signals"),
      panel(2,[row("truck",3),row("truck",3),row(tracked?"med":"truck",4,"med")],"supply"),
      panel(3,[row("truck",3),row(tracked?"m88":"truck",4)],"maint")];
    const guns=late&&["arty","rocket","missile"].includes(u.kind)?(u.equip==="fh70"&&!u.companies||u.code==="GebArtBtl 81"?8:4):0;
    if(guns)list.push(...seq(guns/4,i=>panel(i+4,rows("fk20",4,4),"ad")));
    return card("hq",1,"Headquarters and Supply "+(bty?"Battery":u.kind==="helicopter"?"Squadron":"Company"),list,
      (recon?"One Leopard 1 and two Luchs. ":kit?lead.length+" × "+names[kit]+" at headquarters. ":"")+(guns?guns+" × 20 mm guns. ":"")+"Signals, supply, medical and maintenance elements show representative vehicles and crews.");
  }
  function tank(no,kit){
    const h=late?1:2,p=late?4:5;
    return card("tank",no,"Tank Company",[
      staff(...rows(kit,h,4),row("jeep",3,"hq"),row("truck",2,"supply")),...platoons(kit,[p,p,p],4)
    ],`${names[kit]} · ${h+3*p} tanks. ${h===1?"One command tank":"Two command tanks"} and three platoons of ${p}.`);
  }
  function gren(no,kit,count){
    const h=late&&kit==="marder"?2:1,p=count?(count-h)/3:late?3:5;
    const missile=late&&kit==="marder"?" Six MILAN launchers.":late&&kit==="m113"?" Nine MILAN launchers.":"";
    return card("mech",no,"Panzergrenadier Company",[
      staff(...rows(kit,h,5),row("jeep",3)),...platoons(kit,[p,p,p],kit==="m113"?10:9)
    ],`${h+3*p} × ${names[kit]}. Three platoons of ${p} with ${h===1?"one vehicle":"two vehicles"} at company headquarters.${missile}`,true);
  }
  function rifle(no,kind,title,kit){
    const para=kind==="airborne"&&late;
    const weapon=para?"kraka":late&&kind!=="security"?"milan":null;
    const mountain=late&&kind==="mountain";
    const line=seq(3,i=>panel(i+1,[...rows(kit,3,9),...(para||mountain?[row(weapon,3,"at")]:[])]));
    return card(kind,no,title,[staff(row(kit==="m113"?"m113":null,4),...rows(weapon,mountain?2:1,3,weapon?"at":"hq")),...line],
      "Three platoons, each with three rifle squads."+(para?" A Kraka carrying MILAN supports each platoon and the headquarters.":mountain?" Five MILAN teams support the company.":kit?" "+names[kit]+" transport.":""),true);
  }
  function heavy(no,mountain){
    const panels=[staff(...rows(mountain?null:"m113",2,4)),panel(1,rows("milan",6,3),"at"),
      panel(2,rows(mountain?"mortar":"mort113",6,5),"mortar")];
    if(mountain)panels.push(panel(3,rows("fk20",6,4),"ad"));
    return card("infantry",no,"Heavy Weapons Company",panels,"Six MILAN teams and six 120 mm mortars."+(mountain?" The mountain company also fields six 20 mm guns.":" Two observation vehicles support the company."));
  }
  function mortars(no,mounted,para=false){
    const kit=mounted?"mort113":"mortar";
    const list=para?[team(),...platoons(kit,[5,5,5,5],5)]:
      mounted?[staff(...rows("m113",2,4)),panel("S",rows("m113",3,3),"supply","section"),...platoons(kit,[3,3],5)]:
        [motor(),...platoons(kit,[3,3],5)];
    return card("mortar",no,"Mortar Company",list,para?"Four platoons of five mortars. Two platoons were held in reserve.":mounted?"Six M113 mortar carriers and five other M113s.":"Two platoons of three mortars.");
  }
  function antitank(no,kit,count){
    const para=kit==="kraka";
    const n=count||(para?16:late?12:17);
    const h=para?0:n===17?2:0;
    const hq=h?staff(...rows(kit,h,4)):para?team():motor();
    return card("at",no,"Antitank Company",[hq,...platoons(kit,para?[5,5,6]:split(n-h,3),para?3:4)],
      para?"Two platoons of five Krakas with TOW and one platoon of six with 20 mm guns.":`${n} × ${names[kit]}.`);
  }
  function recon(g){
    const kit=tankModel(g,true),scout=year<=1965?"hotchkiss":"luchs";
    const armored=no=>{
      const c=tank(no,kit);
      c.name=ordinal(no)+" Heavy Reconnaissance Company";
      c.kind="recon";
      return c;
    };
    const light=(no,type)=>card("recon",no,"Light Reconnaissance Company",[motor(),...platoons(type,[3,3,3],5)],"Nine "+names[type]+" vehicles carry reconnaissance teams.");
    if(!late)return [armored(2),light(3,scout),light(4,scout)];
    return [armored(2),armored(3),card("recon",4,"Mixed Reconnaissance Company",[
      ...platoons(kit,[4,3],4,"armor"),panel(3,rows("luchs",4,4)),panel(4,rows("luchs",4,4))
    ],"Seven Leopard 1 tanks and eight Luchs reconnaissance vehicles."),
      card("recon",5,"Light Reconnaissance Company",[staff(row("fuchs",4)),...platoons("fuchs",[3,3,3],5)],"Ten Fuchs reconnaissance vehicles and three MILAN teams.")];
  }


  function battery(no,kind,kit,n){
    const firing=platoons(kit,split(n,n<=6?2:3),["m101","fh70","m114"].includes(kit)?7:kit==="gepard"?3:5);
    const title=({arty:"Artillery",aa:"Air Defense",sam:"Air Defense",missile:"Missile",rocket:"Rocket"})[kind];
    return card(kind,no,title+" Battery",[motor(),...firing],`${n} × ${names[kit]}. The headquarters includes representative command and support vehicles.`);
  }
  function fireSupport(u){
    const {kind,equip,companies,count,code}=u;
    if(kind==="arty"){
      const kit=equip||(/PzArt/.test(code)?year===1958?"m7":"m52":year===1958?"m101":"m114");
      const heavy=kit==="fh70"&&!companies;
      const pairs=late&&(kit==="m109"||heavy);
      return seq(companies||(heavy?4:pairs?2:3),i=>battery(i+2,kind,heavy&&i>=2?"m110":kit,count||(pairs?9:6)));
    }
    const kit=equip||(kind==="rocket"?(year===1978?"lars":"honestjohn"):year>=1985?"gepard":"m42");
    const rocket=kind==="rocket";
    const shots=seq(companies||(rocket?2:u.level==="reg"?6:3),i=>battery(i+2,kind,kit,count||(rocket?8:6)));
    if(late&&u.level==="reg")shots.push(support(8,u,null,"supply","Supply Battery"));
    if(late&&kind==="missile")shots.push(card("security",shots.length+2,"Escort Battery",[motor(),...platoons("fk20",[3,3,3],4,"ad")],"The escort battery had nine 20 mm guns.",true));
    return shots;
  }
  function squadron(no,u){
    const kit=u.equip||(year<1978?"alouette":u.code.includes("910")?"bo105":u.code.includes("900")?"alouette":"uh1");
    const n=u.count||(u.level==="reg"?(kit==="bo105"?21:12):u.code.includes("910")?10:u.code.includes("900")?12:6);
    const name=kit==="bo105"&&u.level!=="co"?"Antitank Squadron":"Flying Squadron";
    return card("helicopter",no,name,[motor(),...platoons(kit,split(n,n>18?5:3),kit==="ch53"?4:3)],
      `${n} × ${names[kit]}. The flights and ground crews illustrate a typical grouping.`);
  }
  const supports={
    signal:["Signal","Radio","Relay","Line"],engineer:["Engineer","Construction","Equipment","Bridging"],
    chemical:["NBC Defense","Reconnaissance","Decontamination","Support"],transport:["Transport","Cargo","Motor Transport","Dispatch"],
    med:["Medical","Treatment","Evacuation","Ambulance"],supply:["Supply","Stores","Transport","Supply"],
    repair:["Maintenance","Repair","Recovery","Workshop"],training:["Replacement","Instruction","Training","Training"],
    hq:["Headquarters","Command","Signals","Security"],recon:["Reconnaissance","Scout","Patrol","Support"]
  };
  function support(no,u,g,kind=u.kind,label=""){
    const [title,a,b,c]=supports[kind];
    const direct=u.level==="co";
    const designation=label||title+" Company";
    const standard=(panels,note)=>card(kind,no,designation,panels,note);
    if(late&&kind==="hq"&&g.level==="bde"&&["tank","mech"].includes(g.kind)){
      return standard([staff(...rows("m577",4,4)),panel("S",rows("m577",4,4),"signals"),...platoons("luchs",[4,4],4,"rec")],
        "Eight M577 command vehicles. The eight Luchs of the brigade reconnaissance element normally served with the divisional reconnaissance battalion in peacetime.");
    }
    if(late&&kind==="engineer"&&direct&&/PzPi/.test(u.code)){
      return standard([staff(row("fuchs",4),...rows("truck",5,3)),...seq(2,i=>panel(i+1,[...rows("fuchs",4,7),...rows("skorpion",2,3)])),
        panel(3,rows("truck",4,7)),panel(4,rows("truck",2,3)),panel(5,[...rows("avlb",4,3),...rows("truck",2,3)])],
        "Two armored engineer platoons with Fuchs and Skorpion vehicles, a truck platoon, heavy equipment and a bridge platoon. The diagram shows selected vehicles.");
    }
    if(late&&kind==="engineer"&&((direct&&u.code==="GebPiKp 230")||(!direct&&no<5&&/^div/.test(d.id)&&/^(Geb)?Pi(Lehr)?Btl/.test(u.code)))){
      return standard([motor(),...seq(3,i=>panel(i+1,[...rows("truck",2,6),...rows("skorpion",2,3)]))],
        "Three engineer platoons with two Skorpion minelayers each. The trucks represent the company’s transport.");
    }
    if(late&&kind==="chemical"&&/^ABCAbwBtl (610|900)$/.test(u.code)){
      if(no===2)return standard([motor(),panel(1,rows("fuchs",5,4)),panel(2,rows("fk20",4,4),"ad")],"Five Fuchs reconnaissance vehicles and four 20 mm guns.");
      return standard([motor(),...platoons("truck",[2,2,2],4)],"Representative NBC defense teams.");
    }
    if(late&&kind==="chemical"){
      if(no===2)return standard([motor(),...platoons("fuchs",[6,6,6],4)],"Eighteen Fuchs reconnaissance vehicles.");
      return standard([motor(),panel(1,rows(direct?"fuchs":"truck",direct?6:3,4)),...seq(2,i=>panel(i+2,rows("fk20",4,4),"ad"))],
        (direct?"Six Fuchs reconnaissance vehicles. ":"")+"Eight 20 mm field cannon for local defense.");
    }
    const choice={
      med:["truck",late?"med":"truck","truck"],signal:["jeep",late?"fuchs":"truck","truck"],
      hq:["jeep",late?"m577":"truck","truck"],training:[null,null,null],
      repair:["truck",year>=1965?"m88":"truck","truck"],recon:late?["luchs","fuchs","jeep"]:["jeep","jeep","truck"],
      engineer:label.includes("Bridge")||/Br(Btl|Kp)/.test(u.code)?["truck","truck",year>=1978?"avlb":"truck"]:["truck","truck","truck"]
    };
    const kits=choice[kind]||["truck","truck","truck"];
    const sub=kits.map((k,i)=>panel(i+1,rows(k,kind==="training"?2:3,k?kind==="med"?5:3:8)));
    return standard([kind==="training"?team():motor(),...sub],`${a}, ${b.toLowerCase()} and ${c.toLowerCase()} elements. Representative teams and equipment.`);
  }
  function directCompany(u,g){
    const id=u.code.match(/^(\d+)\.\//)?.[1]||(u.kind==="hq"?"HQ":num(u.code));
    let unit;
    switch(u.kind){
      case "at":unit=antitank(id,u.equip||(year<=1965?"m47":"kanone"),u.count);break;
      case "mortar":unit=mortars(id,false,late&&d.kind==="airborne");break;
      case "arty":unit=battery(id,u.kind,u.equip||"m101",u.count||6);break;
      case "helicopter":unit=squadron(id,u);break;
      case "mech":unit=gren(id,u.equip);break;
      case "security":
        if(late&&/^HFlgSichStff \d+3$/.test(u.code)){
          unit=battery(id,"aa","fk20",12);
          break;
        }
        unit=/BeglBttr/.test(u.code)&&late?
          card("security",id,u.title,[motor(),...platoons("fk20",[3,3,3],4,"ad")],"Nine 20 mm guns and security personnel.",true):
          rifle(id,"security","Security Company","truck");break;
      default:unit=support(id,u,g);
    }
    unit.name=u.title;
    return unit;
  }
  function companies(u,g){
    if(u.level==="hq")return [];
    if(year<1956)return early(u);
    if(u.level==="co")return [directCompany(u,g)];
    const {kind,code,equip,count}=u;
    const line=(make,n=u.companies||3)=>seq(n,i=>make(i+2));
    if(/^FlgAbt /.test(code))return seq(2,i=>squadron(i+1,u));
    if(/^LfzTAbt /.test(code))return ["Aircraft Maintenance Squadron","Aircraft Repair Squadron"].map((title,i)=>
      card("repair",i+1,title,[team(),...platoons("truck",[2,2,2],4)],"The aircraft maintenance battalion had a staff platoon and two technical squadrons. The teams and vehicles are illustrative."));
    const cards=[headquarters(u,g)];
    const pattern=index.supportPattern(u);
    if(pattern)return cards.concat(pattern.map(([role,title,remark],i)=>{
      const c=support(i+2,u,g,role,title);
      if(remark)c.note=remark+" "+c.note;
      return c;
    }));
    const tankKit=kind==="tank"&&equip||tankModel(g);
    switch(kind){
      case "tank":
        cards.push(...line(n=>tank(n,tankKit)));
        if(u.companies===4){
          cards[4].name+=" · Reserve";
          cards[4].note+=" The battalion raised this company on mobilization.";
        }
        break;
      case "observation":
        cards.push(card(kind,2,"Sound Ranging Battery",[motor(),...platoons("truck",[2,2,2],4,"signals")],"Sound ranging teams located hostile artillery. The vehicles illustrate the teams’ transport."),
          card(kind,3,"Radar Battery",[motor(),...platoons("radar",[1,1,1],4,"signals")],"Representative radar sections and crews."),
          card(kind,4,"Drone Battery",[motor(),...platoons("cl89",[4,4,4],3,"air")],"Twelve Canadair CL-89 reconnaissance drones. The teams illustrate ground support."));
        break;
      case "mixedTank":cards.push(gren(2,u.carrier),tank(3,tankKit),tank(4,tankKit));break;
      case "mixedMech":cards.push(gren(2,u.carrier),gren(3,u.carrier),tank(4,tankKit));break;
      case "mech":
        cards.push(...line(n=>gren(n,n===4&&u.third?u.third:equip,count)));
        if(/^JgBtl/.test(code))for(const c of cards.slice(1)){
          c.name=c.name.replace("Panzergrenadier","Jäger");
          c.note=c.note.replace(" Nine MILAN launchers."," Three MILAN launchers.");
        }
        if(late)cards.push(/^Jg/.test(code)?heavy(cards.length+1,false):mortars(cards.length+1,true));
        break;
      case "airborne":
        cards.push(...line(n=>rifle(n,kind,"Parachute Company",null),late&&!u.companies?2:3));
        if(late&&!u.companies)cards.push(antitank(4,"kraka"),antitank(5,"kraka"));
        break;
      case "security":case "infantry":case "mountain":{
        if(late&&/WachBtl/.test(code)){
          cards.push(...line(n=>rifle(n,kind,n===4?"Navy Guard Company":"Army Guard Company",null)),
            battery(5,"aa","fk20",12),support(6,u,g,"training"));
          break;
        }
        const mp=/FJgBtl/.test(code),mountain=kind==="mountain";
        const title=mp?"Military Police":mountain?"Mountain Infantry":kind==="security"?"Security":"Rifle";
        const ministry=late&&/^SichBtl 90[12]$/.test(code);
        cards.push(...line(n=>rifle(n,kind,title+" Company",mountain?null:equip||"truck"),mp&&late&&num(code)==="900"?6:ministry?4:3));
        if(ministry)for(const c of cards.slice(1)){
          c.panels[0].rows.push(...rows("fk20",2,4,"ad"));
          c.note+=" Two 20 mm guns support the company.";
        }
        if(kind!=="security"&&late&&/^div/.test(d.id))cards.push(heavy(5,mountain));
        break;
      }
      case "recon":cards.push(...recon(g));break;
      case "at":cards.push(...line(n=>antitank(n,equip||(year<1978?"m47":"kanone"),count)));break;
      case "aa":case "sam":case "arty":case "rocket":case "missile":cards.push(...fireSupport(u));break;
      case "helicopter":cards.push(...line(n=>squadron(n,u),equip==="bo105"?2:3));break;
      case "engineer":
        cards.push(...line(n=>support(n,u,g)));
        if(late&&/^(Geb)?Pi(Lehr)?Btl/.test(code))cards.push(support(5,u,g,kind,"Bridge and Equipment Company"));
        break;
      case "chemical":
        if(late)cards.push(support(2,u,g,kind,"NBC Reconnaissance Company"),...seq(3,i=>support(i+3,u,g)));
        else cards.push(...line(n=>support(n,u,g)));
        break;
      default:cards.push(...line(n=>support(n,u,g)));
    }
    if(late&&/^JgBtl 51[12]$/.test(code)){
      const mounted=equip==="m113";
      if(!mounted)for(const c of cards.slice(1)){
        c.panels[0].rows.push(...rows("milan",2,3,"at"));
        c.note+=" Three MILAN teams.";
      }
      const last=card("infantry",5,"Heavy Weapons Company",[staff(row("leo1",4)),...platoons("leo1",[3,3],4,"armor"),
        panel(3,rows(mounted?"mort113":"mortar",6,5),"mortar")],"Seven Leopard 1 tanks and six 120 mm mortars.");
      cards[4]=last;
    }
    return cards;
  }

  function group(g,i,{header,chart}){
    const links=[],listed=[],columns=[],independent=[];
    const id="g"+i;
    const label=u=>[u.code,u.station,u.note].filter(Boolean).join(" · ");
    const code=u=>/^KGr /.test(u.code)?u.code.slice(4):/^I+\//.test(u.code)?u.code.split("/")[0]:num(u.code);
    const above=g.code?{name:g.title,left:code(g)}:{name:d.title,left:d.number};
    const icon=(u,parent)=>marker(roles[u.kind],levels[u.level],code(u),parent,d.service||u.code?.split(" ")[0],false,d,g);
    g.units.forEach((u,j)=>{
      const uid=id+"-u"+j;
      if(u.level==="hq"){
        listed.push(`<article class="listed">${icon(u,above.left)}<div><h3>${esc(u.title)}</h3><p>${esc(label(u))}</p></div></article>`);
        return;
      }
      if(g.units.length>1)links.push(nav("#"+uid,u.code||u.title));
      const entries=companies(u,g);
      if(u.level==="co")independent.push(chart(entries[0],above,uid,label(u)));
      else{
        const parent={name:u.title,left:code(u)};
        columns.push(`<article class="column" id="${uid}">${header(icon(u,above.left),u.title,label(u),3,false)}${entries.map(c=>chart(c,parent)).join("")}</article>`);
      }
    });
    const title=`<div class="brigade" id="${id}">${g.code?icon(g,d.number):""}<div><h2>${esc(g.title)}</h2>
      ${label(g)?`<p>${esc(label(g))}</p>`:""}${links.length?`<nav class="links" aria-label="${esc(g.title)}">${links.join("")}</nav>`:""}</div>${nav("#division","↑")}</div>`;
    return title+(listed.length?`<div class="formation-grid listed-units">${listed.join("")}</div>`:"")+
      (columns.length?`<div class="columns">${columns.join("")}</div>`:"")+
      (independent.length?`<div class="tiles independent">${independent.join("")}</div>`:"");
  }
  Object.assign(index,{group,companies});
})();
