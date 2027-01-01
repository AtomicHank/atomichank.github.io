"use strict";
(() => {
  const {current:d,groups,divisions}=DEIndex;
  const intro=document.getElementById("intro");
  if (!d) {
    intro.innerHTML='<h1>German divisions</h1><p><a href="third-reich.html?year=1941">Select a formation from the 1941 directory</a></p>';
    return;
  }
  const {ordinal:ord,section,row,column,diagramFor}=DEUnits;
  const {icon,definitions}=DE41Art;
  const {models}=DE41Models;
  const {type,wave,number,svc,id}=d;
  const is=(...types)=>types.includes(type);
  const pz=is("panzer"), armor=pz||id==="5lt", mounted=is("cavalry");
  const mobile=is("panzer","mot","africa","ss"), alpine=is("mountain","light");
  const home=is("home"), training=is("training"), security=is("security");
  const admin=home||training||is("special");
  const june=d.date==="22 June 1941", junePz=pz&&june;
  const primaryTank=id==="6pz"?"pz35":[7,8,12,19,20,22].includes(d.n)?"pz38":"pzIII";
  const roman=["I","II","III","IV","V","VI","VII","VIII","IX"];
  const many=(n,cb)=>Array.from({length:n},(_,i)=>cb(i+1,roman[i])).join("");
  const cols=content=>content?`<div class="columns">${content}</div>`:"";
  const blocks=[],jump=[];
  function add(anchor,short,title,subtitle,content,mark="") {
    if (!content) return;
    blocks.push(section(anchor,title,subtitle,content,mark));
    jump.push(`<a href="#${anchor}">${short}</a>`);
  }
  const ref=value=>String(value??"").match(/\d+/)?.[0]||"";
  const num=value=>typeof value==="number"?value:ref(value);
  const nameOf=(value,unit)=>typeof value==="string" && !/^\d+$/.test(value)?value:unit+" "+value;
  const bnHQ=(co,key="staffGroup")=>co(key,"Battalion HQ","HQ","hq","");
  const numbered=(co,key,n,unit,mark)=>co(key,ord(n)+" "+unit,n,mark);
  const branch=title=>/signal|telephone|radio/i.test(title)?"signals":/pioneer|engineer/i.test(title)?"engineer":
    /antitank|anti-tank/i.test(title)?"at":/flak|antiaircraft|searchlight/i.test(title)?"flak":
    /artillery|gun battery/i.test(title)?"arty":/medical|ambulance|hospital/i.test(title)?"medical":
    /panzer|tank/i.test(title)?"tank":/cavalry|reconnaissance|bicycle/i.test(title)?"recon":
    /police/i.test(title)?"police":/supply|transport/i.test(title)?"transport":/headquarters/i.test(title)?"hq":"infantry";
  // The pilot uses a division-specific battery, supply and antitank establishment.
  // Other units retain their own dated roster and use a formation-type model.
  models.regAT.note="The June first-wave table lists nine 37 mm and two 50 mm guns. Headquarters and trains illustrate a representative establishment.";
  models.ambulance.note="KStN 1365 shows three ambulance sections, each with five motor ambulances.";
  models.hospital.note="The transport groups illustrate a field hospital’s supply requirements.";
  models.supply.note="Representative supply platoons use the KStN 1259 motorized model. Vehicles illustrate transport duties.";
  models.hq.note="The headquarters silhouettes illustrate liaison and local defense.";
  models.at.note="A representative light antitank company under KStN 1141, with four 37 mm guns and two machine guns per platoon.";
  models.reconHeavy.note="Illustrative heavy reconnaissance elements. Equipment and transport varied by division.";
  models.replacement.note="The first-wave replacement company model assigns twelve machine guns and three light mortars. The platoon grouping illustrates that allowance.";
  models.engineer.note="A foot pioneer company example. Three platoons share the machine guns and antitank rifles.";
  models.medical.note="Example of the headquarters, stretcher bearers, dressing station and support platoon of a horse-drawn medical company.";
  models.inf.note="KStN 131c of February 1941. This 191-man example uses the horse-drawn baggage train. The motorized baggage version had 190 men. The three 49-man platoons each have four ten-man squads.";
  models.hospitalMotor={note:"Motorized transport represents the medical and supply functions of a field hospital.",groups:[{name:"Medical transport",kit:{ambulance:1}},{name:"Stores",kit:{truck:2}}]};
  function panzerBattalion(title,left,parent,code) {
    const co=diagramFor(title,code);
    const lt=primaryTank;
    const n=Math.max(0,roman.indexOf(left))*4;
    const count=["4pz","7pz","10pz"].includes(id)?3:2;
    models.tankStaff={
      note:"KStN 1150 shows five Panzer IIs and three vehicles of the regiment’s principal type, including command variants. The drawing uses the same profile for command and standard tanks.",
      groups:[{name:"Command group",kit:{[lt]:3,radio:2}},{name:"Light tanks",kit:{pzII:5}}]
    };
    return column(title,"Panzer-Abteilung","tank",left,parent,bnHQ(co,"tankStaff")+
      many(count,j=>numbered(co,lt,n+j,"Light Panzer Company","tank"))+
      numbered(co,"pzMedium",n+4,"Medium Panzer Company","tank")+
      co("repairPlatoon","Repair Platoon","","maintenance","platoon"));
  }
  if(d.tank) {
    models.pzHQ={
      note:"The regimental signal platoon includes two command tanks and one standard tank. The light platoon has five Panzer IIs. KStN 1194 and 1168 supply the June model. The same profile represents both command and standard vehicles.",
      groups:[{name:"Signal platoon",kit:{[primaryTank]:3,radio:2}},{name:"Light tank platoon",kit:{pzII:5}}]
    };
    const title=nameOf(d.tank,"Panzer Regiment"),t=num(d.tank),staff=diagramFor(title,t);
    const bn=many(d.tankBn,(i,r)=>panzerBattalion(ord(i)+" Battalion · "+title,r,t,r+"/"+t));
    const attached=id==="6pz"?panzerBattalion("65th Panzer Battalion",65,number,65):"";
    add("panzer","Panzer "+t,title,"Panzer-Regiment "+t+" · Standard company establishments",
      cols(bn+attached)+row("Regimental troops",
        staff("pzHQ","Staff Company","HQ","hq")+staff("maintenance","Workshop Company","","maintenance")),
      icon(title,"tank",t,number,3));
  }
  function rifleRegiment(reg,index) {
    const brigade=pz&&id!=="13pz", foot=is("inf","security","ssinf"), air=is("airborne");
    const label=mounted?"Cavalry":air?"Parachute":is("mountain")?"Mountain Infantry":is("light")?"Jäger":
      brigade?"Rifle":mobile?"Motorized Infantry":"Infantry";
    const title=typeof reg==="number"?ord(reg)+" "+label+" Regiment":reg;
    const rnum=num(reg),short=rnum||reg.split("“").pop().replace("”","");
    const count=Array.isArray(d.battalions)?d.battalions[index]:d.battalions??3;
    const regCo=diagramFor(title,rnum);
    const kind=mounted?"recon":air?"airborne":alpine?"mountain":mobile?"motor":"infantry";
    const regMark=icon(title,kind,rnum,number,3);
    const minimal=wave===15||id==="416id";
    const armoredCompanies=d.armoredRifles?.[rnum]||[];
    const rifleModel=id==="704id"?"rifle704":id==="250id"?"rifle250":
      [13,14].includes(wave)?"infE":minimal?"rifleLight":"inf";
    const battalions=many(count,(i,romanNo)=>{
      const co=diagramFor(ord(i)+" Bn · "+title,[romanNo,rnum].filter(Boolean).join("/"));
      const base=(i-1)*(brigade||alpine?5:4);
      const bname=mounted?"Mounted Battalion":"Battalion";
      const key=mounted?"mounted":air?"parachute":is("mountain")?"mountainRifle":alpine?"alpine":brigade?"schutzen":mobile?"mobileRifle":rifleModel;
      const armoredBn=brigade&&[1,2,3].every(j=>armoredCompanies.includes(base+j));
      const role=mounted?"Mounted Squadron":air?"Parachute Company":alpine?"Jäger Company":"Rifle Company";
      let body=bnHQ(co,armoredBn?"armoredStaff":foot&&!minimal?"battalionHQ":"staffGroup");
      body+=many(minimal||air?4:3,j=>{
        const no=base+j;
        const provisional=d.provisionalRifle?.regiment===rnum&&d.provisionalRifle.company===no;
        if(provisional) return numbered(co,"provisionalHalftrack",no,"Armored Rifle Company (provisional)","mechanized");
        return armoredCompanies.includes(no)?numbered(co,"halftrack",no,"Armored Rifle Company","mechanized"):numbered(co,key,no,role,kind);
      });
      if(alpine) {
        const high=is("mountain");
        body+=numbered(co,high?"mountainMG":"jaegerWeapons",base+4,high?"Machine Gun Company":"Support Company",high?"mg":"support");
        body+=numbered(co,high?"mountainSupport":"jaegerMG",base+5,high?"Support Company":"Machine Gun Company",high?"support":"mg");
      } else if(!minimal&&!air) {
        const heavy=mounted?"mountedHeavy":armoredBn?"armoredMG":brigade?"pzHeavy":mobile?"mobileMG":[13,14].includes(wave)?"mgReduced":"mg";
        body+=numbered(co,heavy,base+4,mounted?"Heavy Squadron":"Machine Gun Company",mounted?"recon":"mg");
      }
      if(air) body+=co("liaison","Signal Platoon","","signals","platoon");
      if(brigade) body+=numbered(co,armoredBn?"armoredSupport":"mobileSupport",base+5,"Support Company","support");
      return column(ord(i)+" "+(armoredBn?"Armored Rifle Battalion":bname),[romanNo,short].join("/"),armoredBn?"mechanized":kind,romanNo,rnum,body);
    });
    let own=regCo(foot&&!minimal?"staff":"staffGroup",mobile?"Staff Company":"Regimental HQ","HQ","hq",mobile?"company":"");
    if (brigade) own+=regCo("pzGun","Infantry Gun Company","","arty");
    else if(id==="13pz") own+=regCo("motorGun","Infantry Gun Company","","arty")+regCo("motorAT","Antitank Company","","at");
    else if(mounted) own+=regCo("liaison","Signal Platoon","","signals","platoon")+
      regCo("cavalryAT","Antitank Platoon","","at","platoon")+regCo("horseGuns","Horse Gun Company","","arty")+
      regCo("mobileSupport","Motorized Support Company","","support")+regCo("lightColumn","Light Horse Column","","transport","");
    else if(air) own+=regCo("liaison","Signal Platoon","","signals","platoon")+
      regCo("regEngineer","Pioneer Platoon","","engineer","platoon")+regCo("lightIG","13th Infantry Gun Company",13,"arty")+
      regCo("lightAT","14th Antitank Company",14,"at");
    else if(security) own+=regCo("horseGuns","Infantry Gun Company","","arty")+regCo("motorAT","Antitank Company","","at")+
      regCo("cyclePlatoon","Bicycle Platoon","","recon","platoon")+regCo("lightColumn","Light Supply Column","","transport","");
    else if(alpine) {
      own+=regCo("cyclePlatoon","Bicycle Platoon","","recon","platoon");
      if(is("mountain")) own+=regCo("regAT","Antitank Company","","at")+regCo("band","Regimental Band","","band","")+
        regCo("lightColumn","Mountain Supply Column","","transport","");
    }
    else if(minimal) own+=regCo("liaison","Signal Platoon","","signals","platoon");
    else if(!minimal&&!air&&!security) {
      const lightGuns=wave===3&&[211,212,215,223,246].includes(d.n);
      if(![6,13,14,17].includes(wave)&&!is("mountain")) own+=lightGuns?
        regCo("lightIG","Infantry Gun Platoon","","arty","platoon"):
        regCo(id==="69id"?"eightGuns":mobile?"motorGun":"infGun","Infantry Gun Company",count===3?13:"","arty");
      if([13,14].includes(wave)) own+=regCo("lightAT","Antitank Platoon","","at","platoon");
      else {
        const at=id==="22id"?"atAirlanding":["50id","72id"].includes(id)?"motorAT":
          wave===1||["206id","217id"].includes(id)?"regAT":[5,6].includes(wave)?"horseAT":"motorAT";
        own+=regCo(at,"Antitank Company",count===3?14:"","at");
      }
    }
    if(!minimal&&!mounted&&!air) {
      own+=regCo(mobile?"liaison":"signals","Signal Platoon","","signals","platoon");
      const adHoc=id==="ssreich"&&index<2;
      const noRiders=id==="16mot"||id==="60mot"||adHoc;
      if(mobile&&!noRiders) own+=regCo("motorcycleStaff","Motorcycle Messenger Platoon","","motor","platoon");
      if(is("mot")&&!noRiders) own+=regCo("scoutPlatoon","Motorcycle Scout Platoon","","recon","platoon");
      if(d.regRecon==="bicycle"||[13,14].includes(wave)) own+=regCo("cyclePlatoon","Bicycle Platoon","","recon","platoon");
      else if(d.regRecon==="mounted"||[1,2].includes(wave)) own+=regCo("cavalry","Mounted Platoon","","recon","platoon");
      if(d.regBand||[1,2].includes(wave)) own+=regCo("band","Regimental Band","","band","");
      if(is("ss")){
        const riders=adHoc?"ssCycleAdHoc":id==="ssreich"?"ssCycleReduced":id==="sstotenkopf"?"motorcycle":"ssCycle";
        own+=regCo(riders,"15th Motorcycle Company",15,"motor");
      }
      if(wave===17) own+=regCo("engineer","Pioneer Company","","engineer")+regCo("reconCycle","Reconnaissance Squadron","","recon");
      else if(is("ss")&&!(id==="sstotenkopf"&&index===1)) own+=regCo("engineerMotor","16th Pioneer Company",16,"engineer");
      else if(!alpine) own+=regCo("regEngineer","Pioneer Platoon","","engineer","platoon");
    }
    const gname=mounted?"Reiter-Regiment":air?"Fallschirmjäger-Regiment":brigade?"Schützen-Regiment":
      alpine?(is("mountain")?"Gebirgsjäger-Regiment":"Jäger-Regiment"):"Infanterie-Regiment";
    add("reg-"+index,short.length>7?short:"Regt "+short,title,typeof reg==="number"?gname+" "+reg+(is("mot")?" (mot.)":""):d.german,
      cols(battalions)+row("Regimental headquarters and troops",own),regMark);
  }
  if(!admin) d.reg.forEach(rifleRegiment);

  function artillery() {
    if (!d.art&&!d.artBn) return;
    const solo=d.artKind==="battalion"||!!d.artBn;
    const a=d.artBn||d.art;
    const reg=String(a).includes("/")?String(a).split("/")[1]:num(a);
    const title=solo?"Artillery Battalion "+a:nameOf(d.art,mounted?"Horse Artillery Regiment":is("mountain")?"Mountain Artillery Regiment":"Artillery Regiment");
    const staff=diagramFor(title,reg);
    const count=solo?1:d.batteries??3;
    const twoHeavy=id==="227id";
    const total=count+(twoHeavy?2:d.heavy?1:0);
    let current=0;
    const battalions=many(total,(i,r)=>{
      const heavy=i>count, desc=String(d.heavy||"");
      const code=solo?String(a):heavy&&!twoHeavy&&desc.includes("/")?desc:[r,reg].filter(Boolean).join("/");
      const [lhs,rhs]=code.split("/");
      const parent=solo?title:"Artillery Battalion "+code;
      const co=diagramFor(parent,code.length>7?r:code);
      const n=d.gunBatteries?.[i-1]??(heavy&&twoHeavy?2:d.batteriesPerBattalion||3);
      let body=bnHQ(co,mobile?"staffGroup":"staffBattery");
      body+=many(n,j=>{
        current++;
        const no=d.batteryNumbers?.[i-1]?.[j-1]??(heavy&&lhs==="I"?j:current);
        const mixed=heavy&&pz&&j===1;
        const gun=id==="181id"?"Norwegian pieces":id==="196id"?"Mountain":wave===13||wave===14?"Light guns":is("airborne")?"75 mm":mixed?"100 mm":heavy?"150 mm":alpine&&n===2?"Mountain":mounted?"Horse":"105 mm";
        const key=id==="196id"?"mountainGuns":is("airborne")?"parachuteGuns":mobile?(mixed?"motorLong":heavy?"motorHeavy":"motorLight"):heavy?"heavyGuns":
          alpine&&n===2?"mountainGuns":(is("inf")&&wave===1)?"lightBattery":"fieldGuns";
        return co(key,ord(no)+" Battery · "+gun,no,"arty");
      });
      return column(parent,heavy?(pz?"Mixed artillery":"Heavy artillery"):"Light artillery","arty",lhs,num(rhs)||reg,body);
    });
    let hq=solo?"":staff("artyHQ","Regimental HQ","HQ","hq","");
    if(pz) hq+=staff("observer","Observation Battery","","arty");
    if(wave===17) hq+=staff("heavyGuns","7th Heavy Battery",7,"arty");
    add("artillery","Artillery",title,d.german,cols(battalions)+(hq?row("Regimental troops",hq):""),
      solo?"":icon(title,"arty",reg,number,3));
  }
  if(!admin) artillery();

  function divisionalAT(i) {
    if(id==="22id") return "atAirlanding";
    if(["50id","72id","250id"].includes(id)) return "atNineTwo";
    if(["56id","62id"].includes(id)&&i<=2) return "frenchAT";
    if(junePz&&[6,7,8,19,20].includes(d.n)) return "mixedAT50";
    if(id==="12pz") return "czechAT";
    return mobile&&id!=="3pz"?"mixedAT":is("light")?"jaegerAT":"at";
  }
  function mobileRecon(co) {
    const french=id==="7pz"||id==="20pz";
    const cars=id==="sstotenkopf"?0:french?2:1;
    const cycles=id==="sstotenkopf"||id==="sswiking"?2:1;
    const companies=(n,key,title,kind)=>n===1?co(key,title,"",kind):many(n,i=>numbered(co,key,i,title,kind));
    return companies(cars,french?"panhard":"scoutCar","Armored Car Company","recon")+
      companies(cycles,"motorcycle","Motorcycle Company","motor")+
      co(is("ss")?id==="sstotenkopf"?"ssHeavyCars":id==="sswiking"?"ssHeavyMortar":"ssHeavy":"mobileSupport","Heavy Company","","support")+
      (id==="3pz"?co("repairPlatoon","Armored Car Maintenance Platoon","","maintenance","platoon"):"");
  }
  function pioneers(co) {
    // The June table gives totals by transport type. Later divisions keep their own pattern.
    const reduced=(junePz&&(d.n===15||d.n>=17))||id==="215id";
    const count=reduced?2:3;
    const armored=pz&&(!junePz||d.n<=10||d.n===15);
    const motorized=[1,2].includes(wave)||["81id","111id","164id","181id","196id","199id","214id"].includes(id);
    let body=(d.pioneerNumbers||Array.from({length:count},(_,i)=>i+1)).map(i=>{
      if(armored&&i===1) return numbered(co,"carrierEng",i,"Armored Pioneer Company","engineer");
      if(mobile||motorized&&i===3) return numbered(co,"engineerMotor",i,"Motorized Pioneer Company","engineer");
      if(id==="250id"&&i===3) return numbered(co,"cycleEngineer",i,"Bicycle Pioneer Company","engineer");
      return numbered(co,"engineer",i,"Pioneer Company","engineer");
    }).join("");
    if(!is("airborne")) body+=co("engineerTrain","Light Pioneer Column","","transport","");
    if(wave===2) body+=co("bridgeTrain","Bridge Column T","","engineer","");
    const bridgeB=pz&&(junePz?![2,15].includes(d.n):d.n!==21);
    const bridgeK=pz&&(junePz?![15,17,18,20].includes(d.n):d.n!==21);
    if(is("mot")||["206id","217id","239id"].includes(id)||bridgeB)
      body+=co("bridgeTrain","Bridge Column B","","engineer","");
    if(bridgeK)
      body+=id==="11pz"?many(2,i=>co("bridgeTrain","Bridge Column K "+i,i,"engineer","")):co("bridgeTrain","Bridge Column K","","engineer","");
    return body;
  }
  function combatSupport() {
    const units=[],separate=[];
    const value=k=>d[k]===undefined||d[k]===true||d[k]==="bicycle"?svc:d[k];
    const simple=diagramFor(d.title,number);
    function battalion(identifier,title,kind,subunits) {
      const bn=nameOf(identifier,title), code=num(identifier);
      const co=diagramFor(bn,code);
      const caption=id==="15pz"&&kind==="signals"?"At sea · Arrived 19 July 1941":d.german;
      units.push(column(bn,caption,kind,code,number,bnHQ(co)+subunits(co)));
    }
    if(d.rifle) battalion(d.rifle,"Motorcycle Battalion","motor",co=>
      many(3,j=>numbered(co,"motorcycle",j,"Motorcycle Company","motor"))+
      numbered(co,"pzHeavy",4,"Machine Gun Company","mg")+
      numbered(co,"mobileSupport",5,"Support Company","support"));
    for (const mg of d.mg||[]) battalion(mg,"Machine Gun Battalion","mg",co=>
      many(3,j=>numbered(co,"africaMG",j,"Machine Gun Company","mg"))+co("africaCycle","Motorcycle Company","","motor")+co("africaHeavy","Heavy Company","","support"));

    const hasFlak=pz?![15,19,20,21].includes(d.n):is("mot")&&![3,10,14,18,25,36].includes(d.n);
    const quadAA=pz&&![17,18].includes(d.n)||is("mot")&&[16,29,60].includes(d.n);
    if(d.heavyIG) separate.push(simple("spInfGun","Heavy Infantry Gun Company "+d.heavyIG,d.heavyIG,"arty"));
    if(d.mixed) battalion(value("at"),"Mixed Battalion","recon",co=>
      co("reconCycle","Bicycle Squadron","","recon")+
      many(d.atCompanies||1,i=>co("at","Antitank Company "+i,"","at"))+
      (["211id","216id","225id"].includes(id)?co("lightIG","Light Infantry Gun Platoon","","arty","platoon"):"")+
      (id==="227id"?co("reconHeavy","Heavy Company","","support"):"")+
      (id==="163id"?co("motorMGPlatoon","Motorized MG Platoon","","mg","platoon")+many(2,i=>co("lightIG",ord(i)+" Light Gun Platoon",i,"arty","platoon")):"")+
      (id==="164id"?co("motorMGPlatoon","Motorcycle MG Platoon","","mg","platoon"):""));
    else {
      if(id==="72id"||id==="181id") separate.push(simple("reconCycle",id==="72id"?"Bicycle Squadron 172":"Bicycle Company",id==="72id"?172:"","recon"));
      else if(value("recon")) battalion(value("recon"),id==="30id"?"Bicycle Battalion":"Reconnaissance Battalion","recon",co=>{
        if(id==="30id") return many(3,i=>numbered(co,"reconCycle",i,"Bicycle Company","recon"))+
          co("liaison","Signal Platoon","","signals","platoon")+co("motorcycleStaff","Motorcycle Platoon","","motor","platoon")+
          co("mortarDetail","Mortar Platoon","","support","platoon");
        if(id==="196id"||id==="293id") return many(3,i=>numbered(co,"reconCycle",i,"Bicycle Company","recon"))+
          (id==="196id"?co("reconHeavy","Motorized Heavy Company","","support"):"");
        if(["7id","8id","17id","21id","22id","50id","56id","69id","250id","297id","298id","299id"].includes(id)){
          const count=id==="297id"||id==="299id"?1:2;
          return (wave===8||id==="69id"?co("liaison","Signal Platoon","","signals","platoon"):"")+
            many(count,i=>numbered(co,"reconCycle",i,"Bicycle Squadron","recon"))+
            (id==="250id"?"":co("motorIGPlatoon","Infantry Gun Platoon","","arty","platoon"))+
            co("motorATPlatoon","Antitank Platoon","","at","platoon")+
            (id==="69id"?co("motorcycleStaff","Motorcycle Platoon","","motor","platoon")+co("at","Antitank Company","","at"):"");
        }
        if(id==="62id") return co("reconCycle","Bicycle Squadron","","recon")+co("reconHeavy","Heavy Company","","support");
        if(mobile) return mobileRecon(co);
        if(alpine) return many(d.reconCompanies||2,i=>{
          const horse=i===1&&["6geb","101le"].includes(id);
          return numbered(co,horse?"reconHorse":"reconCycle",i,horse?"Mounted Squadron":"Bicycle Company","recon");
        })+(is("light")?co("lightAT","Antitank Platoon","","at","platoon"):co("reconHeavy","Heavy Company","","support"));
        const bike=d.recon==="bicycle"||id==="111id";
        return co(bike?"reconCycle":"reconHorse",bike?"1st Bicycle Squadron":"1st Mounted Squadron",1,"recon")+
          co("reconCycle","2nd Bicycle Squadron",2,"recon")+
          (id==="46id"?co("armoredPatrol","Armored Car Platoon","","recon","platoon"):co(["44id","45id"].includes(id)?"reconFoot":"reconHeavy","Heavy Company",3,"support"));
      });
      if(value("at")) battalion(value("at"),"Antitank Battalion","at",co=>
        many(d.atCompanies||3,i=>numbered(co,divisionalAT(i),i,"Antitank Company","at"))+
        (id==="3pz"||id==="15pz"?co("heavyRifles","28 mm Antitank Rifle Platoon","","at","platoon"):"")+
        (hasFlak?co(quadAA?"flakPz":"flakLight","Light Antiaircraft Company",4,"flak"):""));
    }
    if(value("pioneer")) {
      if(d.pioneerCompany) separate.push(simple("engineer","Pioneer Company "+value("pioneer"),num(value("pioneer")),"engineer"));
      else battalion(value("pioneer"),"Pioneer Battalion","engineer",pioneers);
    }
    if(value("signal")) {
      if(d.signalCompany||security) separate.push(simple("liaison","Signal "+(security?"Platoon ":"Company ")+value("signal"),num(value("signal")),"signals",security?"platoon":"company"));
      else battalion(value("signal"),"Signals Battalion","signals",co=>
        (pz?many(2,j=>numbered(co,"liaison",j,"Signal Company","signals")):
          co("wire","Telephone Company",1,"signals")+co("radio","Radio Company",2,"signals"))+
          co("signalTrain","Light Signal Column","","transport",""));
    }
    if(d.field) battalion(value("field"),"Field Replacement Battalion","infantry",co=>
      many(3,j=>numbered(co,"replacement",j,"Replacement Company","infantry")));
    add("support","Combat support","Divisional battalions and companies",d.german,
      cols(units.join(""))+(separate.length?row("Independent companies and platoons",separate.join("")):""));
  }
  if(!admin) combatSupport();

  function overhead() {
    const main=diagramFor(d.title,number);
    const supply=typeof svc==="string"?svc:svc?"Divisional Supply Troops "+svc:"Divisional headquarters";
    const staff=main(home?"district":admin?"staffGroup":"hq","Division HQ","HQ","hq","");
    let elements="";
    if(wave===15) {
      if(![702,704].includes(d.n)) elements+=main("motorcycleStaff","Messenger Platoon","","motor","platoon");
      if(![702,704,707,710,714,717].includes(d.n)) elements+=main("band","Division Band","","band","");
    } else if(!admin) elements=main("mapping","Mapping Detachment","","support","");
    add("command","Division HQ","Division headquarters",d.german,`<div class="tiles">${staff}${elements}</div>`);
    if(admin||!svc) return;
    if(security) {
      add("services","Supply",supply,"Divisional support",row("Supply command",main("unitHQ","Supply Headquarters","HQ","hq","")));
      return;
    }
    const co=diagramFor(supply,num(svc));
    if(wave===15) {
      const unit=diagramFor(supply,num(svc));
      add("services","Services",supply,"Fifteenth wave support establishment",row("Divisional services",
        unit("transport","Motor Quartermaster Column","","transport","")+unit("admin","Commissary Office","","support","")+
        unit("hospitalMotor","Motorized Field Hospital","","medical","")+unit("vet","Veterinary Company","","vet")+
        unit("post","Field Post Office","","post","")));
      return;
    }
    const small=id==="416id";
    const examples=small||alpine||mounted||is("airborne","ss","ssinf")||wave===17;
    let trains="";
    const multiple=[1,2].includes(wave)||is("mot")||id==="250id";
    if(multiple) {
      const motor=id==="22id"?6:id==="69id"?9:is("mot")?8:3;
      trains=co("unitHQ","Supply Headquarters","HQ","hq","")+
        many(motor,j=>co("transport",ord(j)+" Motor Column",j,"transport",""))+
        (is("mot")||id==="69id"?"":many(3,j=>co("horseTransport",ord(j+motor)+" Horse Column",j+motor,"transport","")))+
        (motor===3?many(3,j=>co("lightColumn",ord(j+6)+" Light Horse Column",j+6,"transport","")):"")+
        many(is("mot")||id==="22id"?2:1,j=>co("fuel",is("mot")||id==="22id"?"Fuel Column "+j:"Fuel Column","","transport",""))+
        (id==="250id"?co("repairPlatoon","Motorized Maintenance Platoon","","maintenance","platoon"):
          many(is("mot")?2:1,j=>co("maintenance",is("mot")?"Workshop Company "+j:"Workshop Company","","maintenance")));
    } else if(id==="214id") trains=co("transport","Motor Column","","transport","")+co("fuel","Fuel Column","","transport","");
    else if(mobile) trains=co("transport","Motor Transport Column","","transport","")+
      co("fuel","Fuel Column","","transport","")+many(pz?3:1,i=>co("maintenance",pz?ord(i)+" Workshop Company":"Workshop Company",pz?i:"","maintenance"));
    else trains=co("horseTransport","Horse Transport Column","","transport","")+
      co("lightColumn","Light Supply Column","","supply","")+
      (small?"":co("transport","Motor Transport Column","","transport","")+co("fuel","Fuel Column","","transport","")+
      co("maintenance","Workshop Company","","maintenance"));
    trains+=co("supply","Supply Company","","supply");
    const singleMedical=small||["181id","196id","199id"].includes(id);
    const companies=id==="250id"?many(2,j=>numbered(co,"medical250",j,"Medical Company","medical")):
      mobile||id==="69id"?many(is("mot")||id==="69id"?1:2,j=>numbered(co,"medicalMotor",j,"Medical Company","medical")):
      co("medical","Medical Company",1,"medical")+(singleMedical?"":co("medicalMotor","Motorized Medical Company",2,"medical"));
    const medical=companies+
      (id==="250id"?co("ambulanceColumn","Ambulance Column","","medical",""):
        many(mobile?3:[1,2].includes(wave)&&id!=="11id"?2:1,j=>co("ambulance",ord(j)+" Ambulance Platoon",j,"medical","platoon")))+
      (small||pz?"":co(id==="11id"?"hospital":"hospitalMotor","Field Hospital","","medical",""))+
      (mobile&&!is("mot")?"":co("vet","Veterinary Company","","vet"));
    add("services","Services",supply,examples?"Illustrative examples of divisional services":multiple?"Supply columns and services · Standard establishment":"Representative units by function · Repeated transport columns shown once",
      row("Transport and maintenance",trains)+row("Medical support",medical)+
      row("Administration and provisions",(id==="250id"?co("quartermaster","Divisional Quartermaster Company","","support"):co("admin","Commissary Office","","support",""))+
        co("bakery","Bakery Company","","supply")+(id==="250id"?co("butcher","Motorized Butcher Company","","supply"):co("butcher","Butchery Platoon","","supply","platoon"))+
        co("police","Military Police Platoon","","police","platoon")+co("post","Field Post Office","","post","")));
  }

  function territorial() {
    const regiments=d.guardRegiments.map(n=>{
      const title="Landesschützen Regiment "+n;
      const co=diagramFor(title,n);
      return column(title,"Separate headquarters","guard",n,number,co("staffGroup","Regimental HQ","HQ","hq",""),3);
    });
    add("guard-regiments","Regimental HQs","Territorial regimental headquarters",
      "The district table lists these staffs separately. Battalion assignments below are to the division.",cols(regiments.join("")));
    const columns=d.guard.map(([n,count])=>{
      const title="Landesschützen Battalion "+n;
      const co=diagramFor(title,n);
      return column(title,count?count+" companies":"Company count unreported","guard",n,number,
        bnHQ(co,"guardHQ")+(count?many(count,i=>numbered(co,"guardCo",i,"Guard Company","guard")):
          co("guardDetail","Company example","","guard")));
    });
    add("guards","Guard battalions","Territorial guard battalions","Administrative assignments · Field duties could fall under separate commands",cols(columns.join("")));
  }
  if(home) territorial();
  if(training) {
    d.reg.forEach((reg,index)=>{
      const children=d.children?.[index]||[];
      const kind=branch(reg),regNo=num(reg),co=diagramFor(reg,regNo);
      const body=children.length?cols(children.map(n=>{
        const title=reg.replace("Regiment","Battalion").replace(/\d+$/,String(n));
        const unit=diagramFor(title,ref(n));
        return column(title,"Replacement Army",kind,ref(n),regNo,
          unit("staffGroup","Battalion staff","HQ","hq","")+
          (kind==="infantry"?unit("training","Training company example","","infantry"):""));
      }).join("")):row("Regimental staff",co("staffGroup","Replacement Headquarters","HQ","hq",""));
      add("reg-"+index,"Regt "+regNo,reg,children.length?"Identified replacement battalions":"Subordinate battalions unconfirmed",body,icon(reg,kind,regNo,number,3));
    });
  }
  if(d.flak&&d.reg.length) {
    add("flak","Regiments","Air defense regiments","Illustrative batteries · Local strengths and assignments varied",cols(d.reg.map(reg=>{
      const co=diagramFor(reg,num(reg));
      const search=/Searchlight/i.test(reg);
      return column(reg,"Luftwaffe","flak",num(reg),number,
        co("staffGroup","Regimental HQ","HQ","hq","")+
        (search?co("observer","Observation and control","","signals",""):
          co("flakHeavy","Heavy battery example","","flak")+co("flakLight","Light battery example","","flak")),3);
    }).join("")));
  }

  function extraUnit(title) {
    const kind=branch(title),no=ref(title),co=diagramFor(title,no);
    if(is("ss")&&title.includes("Antiaircraft Battalion")){
      const reich=id==="ssreich";
      return column(title,d.german,"flak",no,number,bnHQ(co)+
        co("flakLight",reich?"1st Battery · 20 mm SP":"1st Battery · 20 mm motorized",1,"flak")+
        co("flakLight",reich?"2nd Battery · 20 mm SP":"2nd Battery · 37 mm SP",2,"flak")+
        co("flakHeavy","3rd Battery · 88 mm",3,"flak"));
    }
    if (/^Luftwaffe Signals Battalion/.test(title))
      return column(title,"Luftwaffe",kind,no,number,bnHQ(co)+many(2,j=>numbered(co,"liaison",j,"Signal Company","signals")));
    const grade=/Platoon/.test(title)?"platoon":/Company|Battery/.test(title)?"company":"";
    const key=/Ambulance/.test(title)?"ambulance":/Medical/.test(title)?"medicalMotor":/Assault Gun/.test(title)?"assault":
      /Antitank/.test(title)?"at":/Antiaircraft/.test(title)?"flakLight":/Battery/.test(title)?"mountainGuns":
      /Motorcycle/.test(title)?"motorcycle":/Bicycle/.test(title)?"reconCycle":/Signals? Company/.test(title)?"liaison":"";
    const unit=/Regiment/.test(title)&&!grade?3:!grade&&/Battalion/.test(title)?2:1;
    const example=!training&&/^Landesschützen Battalion/.test(title)?co("localGuard","Guard company example","","guard"):
      !training&&/Infantry Battalion/.test(title)?co("inf","Rifle company example","","infantry"):"";
    const body=grade?co(key||"staffGroup",title,no,key==="assault"?"arty":kind,grade):
      co("staffGroup",unit===2?"Battalion HQ":unit===3?"Regimental HQ":"Staff element","HQ","hq","")+
      (key&&!training?co(key,kind==="flak"?"Battery example":"Company example","",kind):"")+example;
    return column(title,d.german,kind,no,number,body,unit);
  }
  const extra=(d.extra||[]).filter(s=>s!=="65th Panzer Battalion");
  if(extra.length) add("assigned","Other units","Other assigned units",d.german,cols(extra.map(extraUnit).join("")));
  overhead();
  document.title=d.title+" · Germany · "+d.date;
  const mark=icon(d.title,d.mark,"",number,"division",d).replace('class="unit-mark"','class="unit-mark division-mark"');
  const line=[d.commander,d.higher].filter(Boolean).join(" · ");
  const notes=[d.note];
  if(["2pz","5pz"].includes(id)) notes.push("The tank cards illustrate the authorized organization during the refit.");
  if(home) notes.push("A district staff administered guard battalions and could release units for other duties. Company numbers indicate the size of a battalion where the June table records it.");
  if(training) notes.push("Replacement commands trained personnel for the field army. The charts identify subordinate formations where rosters are available.");
  const navLink=`third-reich.html?year=1941#${d.id}`;
  document.querySelector(".trail a:last-child").href=navLink;
  intro.innerHTML=`<header>${mark}<div>
    <span class="kicker">${groups[d.group][0]} · ${d.date}</span><h1>${d.title}</h1>
    <p lang="de">${d.german}${wave?" · "+ord(wave)+" wave":""}</p>${line?`<p>${line}</p>`:""}
  </div></header>
  ${notes.filter(Boolean).map(n=>`<p class="division-note">${n}</p>`).join("")}
  <nav class="links" aria-label="Division sections">${jump.join("")}<a href="#notes">Sources</a></nav>
  <p class="hint">Select a diagram to enlarge it in place. Company layouts illustrate authorized or typical organizations. Actual equipment and personnel varied.</p>`;
  document.getElementById("roster").innerHTML=definitions+blocks.join("");
  const refs=[d.source,d.source2,d.source3].filter(Boolean);
  const specific=refs.map(url=>{
    if(url.includes("feldgrau.com")) return `<li><a href="${url}">Feldgrau · Division history</a></li>`;
    if(url.includes("panzerworld.com")) return `<li><a href="${url}">Panzer World · Barbarossa tank returns</a></li>`;
    const site=url.includes("lexikon")?"Lexikon der Wehrmacht":url.includes("niehorster")?"Leo Niehorster":url.includes("ww2.dk")?"Michael Holm":url.includes("generalstaff")?"George Nafziger":new URL(url).hostname;
    return `<li><a href="${url}">${site} · ${decodeURIComponent(url.split("/").pop())}</a></li>`;
  }).join("");
  const others=divisions.filter(entry=>entry.group===d.group);
  const index=others.indexOf(d);
  const reading=admin?
    "The roster lists administrative units and reported assignments. The examples describe functions where the detailed returns are incomplete.":
    "The chart follows the dated formation roster. Battalion and company panels apply the organization of the relevant formation type where no unit-specific return is available. Numbered companies follow the standard sequence unless a roster specifies another. Illustrative transport, personnel and weapons cannot be added to obtain actual division strength.";
  const references=[];
  const archive="http://niehorster.org/011_germany/";
  const mobileBook=archive+"books_gwwii/vol_3-1__28-07-07.pdf#page=";
  const ssBook=archive+"books_gwwii/vol_3-3__20-06-08.pdf#page=";
  if([13,14].includes(wave)) references.push(
    ["Rifle company · KStN 131e, 1 February 1941",archive+"41_organ_army/kstn_0131e.html"],
    ["Machine gun company · KStN 151f",archive+"41_organ_army/kstn_0151f.html"]);
  else if(!admin&&!mobile&&!alpine&&!mounted&&!is("airborne")&&wave!==15&&id!=="416id"&&id!=="250id")
    references.push(["Rifle company · KStN 131c, 1 February 1941","https://www.wwiidaybyday.com/kstn/kstn131c1feb41.html"]);
  if(junePz) references.push(
    ["Leo Niehorster · Armored rifle companies by division, p. 45",mobileBook+49],
    ["Leo Niehorster · Reconnaissance, antitank and engineer battalions, pp. 48–52",mobileBook+52]);
  if(is("mot")) references.push(["Leo Niehorster · Motorized regiments and scouts, pp. 66–69",mobileBook+70]);
  if(is("ss")) references.push(
    ["Leo Niehorster · Regimental companies, pp. 20–21",ssBook+24],
    ["Leo Niehorster · Assault guns, air defense and reconnaissance, pp. 25–31",ssBook+29]);
  if(armor) references.push(["Leo Niehorster · Tank companies and battalions, pp. 35–37","http://niehorster.org/011_germany/books_gwwii/vol_3-1__28-07-07.pdf#page=39"],["Tank holdings on 22 June 1941","http://niehorster.org/011_germany/afv-strengths/_afv_41-06-22.htm"]);
  if(home||security) references.push(["Leo Niehorster · Territorial commands, battalions and guard companies, pp. 56–63","http://niehorster.org/011_germany/books_gwwii/vol_3-5__20-01-10-.pdf#page=60"]);
  if(home&&d.guardRegiments.length) references.push(["Leo Niehorster · Territorial regimental headquarters, p. 57",archive+"books_gwwii/vol_3-5__20-01-10-.pdf#page=61"]);
  if(!admin) references.push(...DE41Models.sources.filter(([s])=>s.startsWith("Leo Niehorster")&&!s.includes("mapping")));
  if(armor) {
    for(const [label,slug] of [["II","ii"],["III","iii"],["IV","iv"],["35(t)","35-t"],["38(t)","38-t"]]) {
      references.push(["Panzer "+label+" · Crew positions","https://panzerworld.com/pz-kpfw-"+slug]);
    }
  }
  if(d.patch) references.push(["Division insignia and attribution","insignia-1941.html#"+id]);
  document.getElementById("notes").innerHTML=`<h2>Organization and sources</h2><p>${reading}</p>
    ${!d.patch?"<p>The upper-left abbreviation identifies the branch. A verified divisional emblem is unavailable for this entry.</p>":""}
    <ul>${specific}
    ${is("airborne")?"<li>George Nafziger · Organization German 7th Flieger Division, October 1941.</li>":""}
    ${mounted?"<li>George Nafziger · Organization of the German 1st Cavalry Division, February–summer 1941.</li>":""}
    ${id==="5lt"?"<li>George Nafziger · Organization German 5th Light Panzer Division, March 1941.</li>":""}
    ${admin?"":`<li>George Nafziger · ${armor?"Organization of German Panzer Divisions (941GFAF)":mobile?"Organization of German Motorized Infantry Forces (941GFAD)":"Organization of German Infantry Divisions (941GFAB)"}, June 1941. Used for standard organization.</li>`}
    ${references.filter(([,url])=>!refs.includes(url)).map(([s,url])=>`<li><a href="${url}">${s}</a></li>`).join("")}</ul>
    <nav class="links" aria-label="Nearby formations">
      ${index?`<a href="${others[index-1].link}">‹ ${others[index-1].title}</a>`:""}
      <a href="${navLink}">1941 directory</a><a href="#division">Back to top</a>
      ${index+1<others.length?`<a href="${others[index+1].link}">${others[index+1].title} ›</a>`:""}
    </nav>`;
})();
