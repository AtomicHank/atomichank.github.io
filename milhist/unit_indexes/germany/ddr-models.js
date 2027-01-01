"use strict";
(()=>{
  if(!window.DDRIndex)return;
  const {roles,year}=DDRIndex;
  const ordinal=n=>n+(["th","st","nd","rd"][n%100>=11&&n%100<=13?0:n%10]||"th");
  const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i+1));
  const roman=n=>["","I","II","III","IV","V","VI","VII","VIII","IX","X"][n]||String(n);
  const late=year>=1988;
  const equipment={
    t3476:["t34","T-34/76",4],t34:["t34","T-34/85",5],t54:["t55","T-54",4],t55:["t55","T-55",4],t72:["t72","T-72",3],
    btr:["earlyAPC","SPW-152"],btr50:["spw50","SPW-50PK"],btr60:["spw60","SPW-60PB"],btr70:["spw70","SPW-70"],
    bmp1:["bmp1","BMP-1"],bmp2:["bmp2","BMP-2"],truck:["truck","cargo truck"],
    d20:["d20","D-20"],d30:["d30","D-30"],m46:["m46","M-46"],m30:["m30","M-30"],mt12:["mt12","MT-12"],
    "2s1":["2s1","2S1"],"2s3":["2s3","2S3"],bm21:["bm21","BM-21"],rm70:["rm70","RM-70"],
    sa4:["sa4","2K11 Krug"],sa6:["sa6","2K12 Kub"],sa8:["sa8","9K33 Osa"],
    scud:["scud",year===1962?"R-11M":"R-17"],oka:["oka","9K714 Oka"],luna:["luna","2K6 Luna"],lunam:["frog","9K52 Luna-M"],tochka:["ss21","9K79 Tochka"],
    mi2:["mi2","Mi-2"],mi8:["mi8","Mi-8"],mi24:["mi24","Mi-24"],
    "37mm":["37mm","37 mm AA gun"],"85mm":["85mm","85 mm AA gun"],dshk:["dshk","12.7 mm DShK"],
    gun:["gun","field gun"],aa:["s60","antiaircraft gun"],mortar:["mortar","mortar"],atgm:["atgm","antitank missile carrier"]
  };
  const supports={
    signal:["Signal","radio","Radio truck"],engineer:["Engineer","dozer","Engineering equipment"],
    recon:["Reconnaissance",year<1972?"jeep":"brdm","Scout vehicle"],transport:["Transport","truck","Cargo truck"],
    supply:["Supply","truck","Supply transport"],repair:["Maintenance","truck","Mobile workshop"],
    chemical:["Chemical Defense","truck","Specialized transport"],med:["Medical",year<1972?"truck":"van","Medical transport"],
    hq:["Headquarters","jeep","Command vehicle"],training:["Training","truck","Training transport"]
  };
  const names={motor:"Motor Rifle",tank:"Tank",infantry:"Rifle",arty:"Artillery",aa:"Antiaircraft",sam:"Air Defense Missile",
    at:"Antitank",rocket:"Rocket Artillery",missile:"Missile",mortar:"Mortar",security:"Guard",airborne:"Parachute",helicopter:"Helicopter",
    ...Object.fromEntries(Object.entries(supports).map(([k,v])=>[k,v[0]]))};
  const det=(kind,name,left,kit="",caption="",level="company",personnel=6)=>{
    const [,vehicle,label]=supports[kind]||[];
    return {name,left,level,role:roles[kind],kind:"detail",personnel,
      vehicles:kit||vehicle?[[kit||vehicle,caption||label]]:[],
      note:`The silhouettes show a representative team${kit||vehicle?" and its equipment":""}. They illustrate the unit’s function. Its full strength varied.`};
  };
  const hq=name=>det("hq",name+" Headquarters","HQ","","","section");
  function footPlate(c,parent,{mini,plate,vehicle,crew,line}){
    const police=c.kind==="police",count=police?4:3;
    let body=line(42,529,1356)+mini("hq","section","HQ",c.left,police?75:340,270,225)+crew(5,police?353:647,315,112,73,true);
    if(police)body+=mini("rec","section","R",c.left,803,271,227)+vehicle("bicycle",1050,282,291,173);
    for(let i=0;i<count;i++){
      const x=1440/count*i,w=1440/count;
      if(i)body+=`<path d="M${x} 555V1322" stroke="#f79591" stroke-width="3"/>`;
      body+=mini(c.role,"platoon",i+1,c.left,x+w/2-97,562,194);
      const rows=police?3:2;
      for(let j=0;j<rows;j++){
        const y=728+j*(police?191:287);
        body+=mini(c.role,"squad",j+1,i+1,x+w/2-57,y,114);
        if(police)body+=crew(8,x+34,y+96,71,37,true);
        else body+=crew(10,x+24,y+110,87,43,true);
      }
    }
    return plate(c,parent,body,1350,c.name+(police?". Headquarters, bicycle detachment and four platoons of three squads.":". Headquarters and three platoons of two squads."));
  }
  function su76(c,parent,{mini,plate,crew,vehicle,line}){
    let body=mini("arty","section","HQ",c.left,155,253,197)+vehicle("su76",410,267,362,148)+crew(4,866,278,117,79)+line(48,456,1344);
    for(let i=0;i<2;i++){
      const x=i*720;
      body+=mini("arty","platoon",i+1,c.left,x+248,482,220);
      for(let j=0;j<2;j++){
        const y=683+201*j;
        body+=mini("arty","squad",j+1,i+1,x+32,y,133)+vehicle("su76",x+187,y,260,137)+crew(4,x+467,y+6,103,54);
      }
    }
    return plate(c,parent,body,1100,"SU-76 company with five self-propelled guns.");
  }
  // The 1955–56 training chart totals 111 personnel, with six heavy
  // machine guns in two groups alongside the three rifle platoons.
  function earlyRifles(c,parent,{mini,plate,vehicle,crew,line}){
    let body=`<path d="M720 260V1304" stroke="#f79591" stroke-width="3"/>`+line(36,780,1368);
    body+=mini("hq","section","HQ",c.left,42,255,171)+vehicle(c.kit,226,273,178,98)+crew(6,409,282,77,45,true);
    body+=line(42,399,637)+mini("rifle","platoon","MG",c.left,269,407,169);
    for(let i=0;i<2;i++){
      const y=548+i*108;
      body+=mini("rifle","squad",i+1,"MG",34,y,102);
      for(let j=0;j<3;j++){
        body+=vehicle("mg",135+j*179,y+13,83,56)+crew(3,218+j*179,y+7,59,28,true);
      }
    }
    for(let i=1;i<=3;i++){
      const x=i%2?720:0,y=i===1?258:798;
      body+=mini("mech","platoon",i,c.left,x+167,y,209)+crew(2,x+429,y+23,107,78,true);
      for(let j=0;j<3;j++){
        const top=y+185+104*j;
        body+=mini("mech","squad",j+1,i,x+37,top,110)+vehicle(c.kit,x+151,top+2,173,76)+crew(9,x+334,top+6,71,39,true);
      }
    }
    return plate(c,parent,body,1340,`${c.name}. 111 personnel including two groups of three machine guns and three rifle platoons.`);
  }
  function company(u,no,title,override={}){
    const {kind,equip,count}=u,role=roles[kind];
    const battery=["arty","aa","sam","at","rocket","missile","mortar"].includes(kind);
    const suffix=battery?" Battery":kind==="helicopter"?" Flight":" Company";
    const name=title||`${ordinal(no)} ${names[kind]}${suffix}`;
    const base={name,role,left:no,level:"company"};
    if(equip==="foot"&&year<1952)return {...base,kind:"rifle",note:"The three platoons represent the training structure. Squad sizes are illustrative. The symbol indicates the branch of instruction."};
    if(kind==="police"||kind==="airborne")return {...base,kind,draw:footPlate,note:kind==="police"?
      "The bicycle detachment and the four platoons follow the police organization. Each row stands for a squad. The figures illustrate a sample of the personnel.":
      "Three platoons each have two ten-man squads. The headquarters team is illustrative."};
    if(equip==="su76")return {...base,role:"arty",kind:"su76",draw:su76,note:"One SU-76 at headquarters and two platoons of two guns. The crew figures are illustrative."};
    if(kind==="tank"){
      const [kit,label,crew]=equipment[equip|| (year<1962?"t34":"t55")];
      const size=override.tanks||count||10;
      return {...base,kind:"tank",kit,count:size,crew,note:equip==="t3476"?"One command tank and three platoons of three tanks. The silhouettes show the authorized strength. The regiment reported only three T-34/76s on hand." : `${label} · One command tank and three platoons of ${(size-1)/3} tanks. Each tank has a crew of ${crew}.`};
    }
    if(["motor","infantry","security"].includes(kind)){
      if(kind!=="motor"||year<1956)return {...base,kind:"rifle",note:"Three platoons of three squads. The figures represent a typical rifle company. Transport is omitted."};
      const [kit,label]=equipment[equip||"truck"];
      if(year===1956)return {...base,kind:"earlyRifles",kit,draw:earlyRifles,
        note:"The 1955–56 training chart lists 111 men, three rifle platoons and two groups of three machine guns. The distribution of personnel and "+label+" transport is illustrative."};
      const bmp=kit.startsWith("bmp"),large=override.large;
      const exact=late&&bmp&&!large&&u.code==="MSR-9";
      const total=large?13:10;
      return {...base,kind:bmp?"bmp":"btr",kit,count:total,hqCount:exact?10:6,squad:exact?8:9,
        note:`${total} × ${label}. `+(exact?"The MSR-9 table shows 88 personnel. Headquarters has ten. Each platoon has two leaders and three eight-man squads, including crews.":
          large?"One vehicle at company headquarters and four in each of three platoons, including the platoon leader’s vehicle. Personnel are illustrative.":
          "One vehicle at headquarters and three in each of three platoons. Personnel and vehicle placement are illustrative.")};
    }
    if(battery||kind==="helicopter"){
      const standard={arty:year<1972?"m30":"d30",aa:year<1962?"37mm":"aa",at:year<1972?"gun":"mt12",sam:"sa6",rocket:"bm21",missile:"lunam",mortar:"mortar",helicopter:"mi8"};
      const [kit,label]=equipment[equip||standard[kind]];
      const qty=count||({sa4:3,sa6:4,sa8:4,dshk:12,luna:1,lunam:2,tochka:2,oka:2,scud:2,mi24:4,mi2:4,mi8:4}[equip||standard[kind]]||6);
      const paired=battery&&qty>=4&&qty%2===0&&!["sam","missile"].includes(kind);
      return {...base,kind:paired?"guns":"platforms",paired,kit,count:qty,crew:kind==="mortar"?6:kit==="sa4"?3:4,
        note:`${qty} × ${label}. `+(paired?"The chart groups the weapons in two firing platoons. ":"")+"Crew silhouettes are illustrative."};
    }
    return det(kind,name,no);
  }
  // The 1988 equipment return gives vehicle groups for selected companies.
  // Crew symbols here illustrate the type of vehicle, not the unit headcount.
  function vehicleGroups(c,parent,{label,vehicle,crew,plate,line}){
    const types={spw60:"SPW-60PB",spw70:"SPW-70",brdm:"SPW-40P2",brm:"BRM-1K",bmp1:"BMP-1",t55:"T-55",t72:"T-72"};
    let body="";
    const n=Math.max(...c.rows.map(r=>r[1]));
    for(let i=0;i<c.rows.length;i++){
      const [kit,qty,men]=c.rows[i];
      const x=i*1440/c.rows.length,cell=1440/c.rows.length;
      if(i)body+=`<path d="M${x} 258v${198+n*159}" stroke="#f79591" stroke-width="3"/>`;
      body+=label(types[kit],x+cell/2,364,52,"#101819","middle")+line(x+37,414,cell-74);
      for(let j=0;j<qty;j++){
        const y=462+(j+(n-qty)/2)*159;
        body+=vehicle(kit,x+cell*.05,y,cell*.51,124)+crew(men,x+cell*.59,y+8,95,Math.min(51,cell*.39/men));
      }
    }
    return plate(c,parent,body,482+n*159,c.name+". "+c.note);
  }
  function grouped(kind,name,left,rows,text){
    return {role:roles[kind],kind:"vehicles",name,left,level:"company",rows,draw:vehicleGroups,
      note:text+" Each column groups vehicles by type. Crew sizes are illustrative."};
  }
  function structure(u,d){
    const {level,kind}=u;
    const battalions=[],attached=[];
    const result={battalions,attached};
    if(level==="hq")return result;
    if(level==="co"){
      attached.push(company(u,u.code,u.title));
      return result;
    }
    const regiment=level==="reg"||level==="bde";
    const active=d.kind==="msd"||d.kind==="pd";
    function add(title,branch,left,children){
      battalions.push({name:title,left,role:roles[branch],children});
    }
    if(!regiment&&u.equip==="foot"){
      add(u.title,kind,u.code,repeat(3,i=>company(u,i,ordinal(i)+" Training Company")));
      return result;
    }
    if(regiment&&["aa","sam"].includes(kind)&&u.equip!=="sa4"&&!u.bnEquip){
      attached.push(...repeat(u.bn||u.companies||4,i=>company({...u,equip:u.bnEquip?.[i-1]||u.equip},i)));
      return result;
    }
    // The independent companies of a regiment sit below its battalions.
    const regSupport=()=>{
      if(late&&active){
        const [kit,label,crew]=equipment[u.equip];
        const armor=kind==="tank";
        attached.push(grouped("hq","Headquarters Company","HQ",[[kit,1,crew||3],["spw60",armor?5:1,3]],
          `One ${label} and ${armor?"five SPW-60PB carriers":"one SPW-60PB carrier"}.`));
        if(kit==="bmp1"||armor)attached.push(grouped("recon","Reconnaissance Company","R",[
          ["brdm",5,4],["brm",2,4],["bmp1",3,3]],"Five SPW-40P2 scouts, two BRM-1K vehicles and three BMP-1s."));
        else attached.push(grouped("recon","Reconnaissance Company","R",[[kit,3,3],["brdm",7,4]],
          "Three carriers and seven SPW-40P2 scout cars."));
        attached.push(grouped("signal","Signal Company","S",[["spw60",6,3],["brdm",2,3]],"Six SPW-60PB and two SPW-40P2 vehicles."));
      }else{
        attached.push(det("hq","Headquarters Company","HQ"),det("recon","Reconnaissance Company","R"),det("signal","Signal Company","S"));
      }
      attached.push(det("engineer","Engineer Company","E"));
      if(year===1956&&kind==="motor"){
        attached.push(company({kind:"mortar"},"M","120 mm Mortar Battery"),company({kind:"at"},"AT","Antitank Battery"),
          company({kind:"aa"},"AA","Antiaircraft Battery"),det("transport","Transport Company","T"));
      }else if(year>=1980){
        if(kind==="motor"){
          if(late&&d.id==="1msd"){
            attached.push(company({kind:"at",equip:"mt12",count:6},"AT","Antitank Gun Battery"),
              {name:"Chemical Defense Company",left:"Ch",level:"company",role:"chem",kind:"platforms",kit:"spw70",count:9,personnel:27,
                note:"Nine armored carriers. The SPW-70 profile represents the carrier class."});
          }else attached.push(company({kind:"at",equip:"atgm",count:9},"AT","Antitank Missile Battery"));
        }
        if(d.kind==="reserve")attached.push({...det("aa","Air Defense Battery","AD"),note:"The mobilization list names this battery without specifying its vehicles. The crew is illustrative."});
        else if(late&&(d.kind==="pd"||["PR-8","PR-11","MSR-16"].includes(u.code))){
          attached.push({name:"Air Defense Battery",role:"ad",kind:"mixedAD",level:"company",left:"AD",
            vehicles:[["zsu","ZSU-23-4"],["sa13","Strela"]],note:"Four missile vehicles and four antiaircraft guns in a mixed battery. The launcher model varied by regiment."});
        }else attached.push({name:"Air Defense Battery",role:"ad",kind:"platforms",level:"company",left:"AD",kit:"zsu",
          count:4,crew:4,note:"Four ZSU-23-4 self-propelled antiaircraft guns. Crew figures are illustrative."});
      }
      attached.push(det("supply","Supply Company","V"),det("repair","Maintenance Company","W"),det("med","Regimental Medical Post","M","","","section"));
    };
    function buildBn(branch,i,total,equip,secondary=false){
      const main=regiment&&!secondary;
      const code=main?roman(i):secondary?({arty:"AA",tank:"PB",motor:"MSB"}[branch]||"B"):u.code;
      const number=main&&total>1?ordinal(i)+" ":"";
      const type=branch==="helicopter"?" Squadron":" Battalion";
      const title=regiment?number+names[branch]+type:u.title;
      const details={...u,kind:branch,equip};
      if(d.kind==="reserve"&&equip==="d20")details.count=4;
      const cards=[];
      const start=(main?i-1:0)*3;
      if(year>=1956){
        if(branch==="tank"){
          const [kit,label,crew]=equipment[equip||"t55"];
          cards.push(det("tank","Battalion Headquarters","HQ",kit,label+" command tank","section",crew));
        }else cards.push(hq(branch==="helicopter"?"Squadron":"Battalion"));
      }
      const qty=secondary?3:u.companies??(branch==="missile"?2:3);
      if(branch==="motor"||branch==="infantry"){
        const large=secondary&&kind==="tank"&&late;
        for(let j=1;j<=qty;j++){
          const n=start+j;
          const bmp2=late&&u.code==="MSR-9"&&[1,4].includes(n);
          const card=company({...details,equip:bmp2?"bmp2":equip},n,undefined,{large});
          if(year===1952)card.name=ordinal(n)+" Rifle Company";
          cards.push(card);
        }
        if(year>=1956){
          cards.push(det("signal","Signal Platoon","S","","","platoon"));
          if(year===1956){
            cards.push({...company({kind:"mortar",count:3},"M","82 mm Mortar Platoon"),level:"platoon"});
            cards.push({...company({kind:"at",count:2},"AT","Antitank Platoon"),level:"platoon"});
          }else{
            if(!equip?.startsWith("bmp"))cards.push({...company({kind:"at",count:3,equip:year>=1972?"atgm":"gun"},"AT","Antitank Platoon"),level:"platoon"});
            const light=d.kind==="reserve"&&["6","10","17"].includes(d.number);
            cards.push(company({kind:"mortar"},"M",light?"82 mm Mortar Battery":"120 mm Mortar Battery"));
          }
        }
      }else if(branch==="tank"){
        // Tank regiments used ten-tank companies. Rifle regiments also used
        // a four-tank platoon table, changing as the T-72 came into service.
        const tanks=secondary&&kind==="motor"&&year>=1972&&year<1990&&!(year===1989&&equip==="t72")?13:10;
        cards.push(...repeat(qty,j=>company(details,start+j,undefined,{tanks})));
      }else{
        const special={
          signal:["Radio","Wire","Headquarters Signal"],engineer:["Sapper","Bridging","Engineer Equipment"],
          chemical:["Chemical Reconnaissance","Decontamination"],med:["Treatment","Evacuation"],
          recon:["Reconnaissance","Reconnaissance","Radio Reconnaissance"],
          supply:["Ammunition Transport","Fuel Transport","General Supply"],
          repair:["Vehicle Repair","Armament Repair","Recovery"]
        }[branch];
        if(special&&!u.companies){
          special.forEach((name,j)=>cards.push(company(details,j+1,ordinal(j+1)+" "+name+" Company")));
        }else{
          cards.push(...repeat(qty,j=>company(details,(main?(i-1)*qty:0)+j)));
        }
      }
      add(title,branch,code,cards);
    }
    if(regiment&&kind==="training"&&active&&year>=1989){
      add("Tank Training Battalion","tank","I",[hq("Battalion"),...repeat(3,i=>company({kind:"tank",equip:u.equip},i,ordinal(i)+" Tank Training Company"))]);
      add("Motor Rifle Battalion","motor","II",[hq("Battalion"),...repeat(3,i=>det("training",ordinal(i)+" Work Detail",i))]);
      return result;
    }
    const n=regiment?u.bn||u.bnEquip?.length||3:1;
    for(let i=1;i<=n;i++)buildBn(kind,i,n,u.bnEquip?.[i-1]||u.equip);
    if(year>=1956&&regiment&&["motor","tank"].includes(kind)){
      if(kind==="motor")buildBn("tank",1,1,u.tank||(year===1956?"t34":"t55"),true);
      if(kind==="tank"&&u.motorBn)buildBn("motor",1,1,"bmp1",true);
      if(u.arty)buildBn("arty",1,1,u.arty,true);
      regSupport();
    }
    return result;
  }
  DDRIndex.structure=structure;
})();
