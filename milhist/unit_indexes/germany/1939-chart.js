"use strict";
DEEarlyChart(({
  d,divisions,ord,type,id,n,number,wave,svc,pz,mot,ss,mobile,horse,mountain,air,admin,home,
  row,column,diagramFor,icon,many,num,named,cols,add,numbered,headquarters,main,branch,notes,addRef,base
})=>{
  const september=d.date==="1 September 1939";
  const light=type==="mobileLight";
  const police=type==="ssinf";
  const motorReg=mot||ss||d.motorRegiments;
  const foot=type==="inf"||police;
  const mixed=d.mixedRifles||d.landwehr||wave===3;
  const east=d.eastPrussia;
  const hq=co=>headquarters(co,mobile?"motorHQ":"battalionHQ");
  const names=(value,label)=>typeof value==="number"?label+" "+value:String(value);
  const designation=(v,label)=>typeof v==="number"?ord(v)+" "+label:v;
  const source=(slug,title)=>addRef(base+slug,"Leo Niehorster · "+title);
  const book=(key,page,title)=>source(`books_gwwii/vol_1-${key}__${key==="3"?"30":"28"}-07-07.pdf#page=${page}`,title);
  // An attached battalion retains its original company numbers.
  function battalionIndex(ref,fallback){
    const index=["I","II","III","IV","V"].indexOf(ref.split("/")[0]);
    return index<0?fallback:index;
  }

  function armor(t){
    const {reg,bns,independent,variant,kit}=t;
    const title=named(reg,independent?"Panzer Battalion":"Panzer Regiment");
    const lightKey={standard:"standard40",special:"special39",czech:"specialpz35",truck:"truck39",truck38:"specialpz38"}[variant];
    const mediumKey=variant==="standard"?"standardMedium":"specialMedium";
    const staffKey=variant==="standard"||variant==="truck"?"standardStaff":"staff"+(kit||"pzIII");
    const battalions=many(bns,(i,r)=>{
      const ref=t.bnNames?.[i-1]||(independent?String(reg):r+"/"+reg);
      const name=independent?title:"Panzer Battalion "+ref;
      const co=diagramFor(name,ref);
      const start=independent?0:battalionIndex(ref,i-1)*4;
      let body=co(staffKey,"Staff Company","HQ","hq")+
        many(t.light??2,j=>numbered(co,lightKey,start+j,"Light Panzer Company","tank"));
      if(t.medium!==false) body+=numbered(co,mediumKey,start+4,"Medium Panzer Company","tank");
      body+=co("transport","Light Transport Column","","transport","");
      if(variant.startsWith("truck"))body+=co("rail39","Tank Transport Column","","transport","");
      const [left,right]=ref.split("/");
      return column(name,variant.startsWith("truck")?"Truck-borne tank battalion":"Panzer-Abteilung","tank",left,right||number,body);
    });
    const staff=diagramFor(title,reg);
    const own=independent?"":row("Regimental troops",staff("motorHQ","Regimental HQ","HQ","hq","")+
      staff("maintenance","Workshop Company","","maintenance"));
    add("tank-"+reg,"Panzer "+reg,title,d.tankBrigade?"Panzer Brigade "+d.tankBrigade:d.german,cols(battalions)+own,
      independent?"":icon(title,"tank",reg,number,3));
  }

  // Preserve the sequence of company types for each motorized battalion.
  function mobileCompanies(co,layout,offset,cycle=false){
    const heavy=layout.endsWith("H")&&!layout.includes("G");
    const earlyCycle=september&&pz&&n<=3;
    const attached=september?light&&[1,3].includes(n):[6,8].includes(n);
    const motorKey=heavy?"rifle18H":earlyCycle?"rifle9":"rifle18";
    const cycleKey=heavy?"cycle18H":earlyCycle?"cycle9":"cycle18";
    return [...layout].map((letter,j)=>{
      const i=offset+j+1;
      switch(letter){
        case "M":return numbered(co,motorKey,i,"Motorized Rifle Company","motor");
        case "A":return numbered(co,"halftrack39",i,"Armored Rifle Company","mechanized");
        case "C":return numbered(co,cycleKey,i,"Motorcycle Company","motor");
        case "G":return numbered(co,cycle&&earlyCycle?"motorcycleMG":"truckMG",i,"Machine Gun Company","mg")+
          (attached?co("motorATPlatoon","Attached Antitank Platoon","","at","platoon"):"");
        case "H":return numbered(co,heavy?(cycle?"cycleHeavy":"truckHeavy"):"mobileSupport",i,"Heavy Company","support");
        default:throw Error("Unrecognized company in "+id+" · "+letter);
      }
    }).join("");
  }
  function mountainCompanies(co,offset){
    return many(3,j=>numbered(co,"geb40",offset+j,"Mountain Rifle Company","mountain"))+
      numbered(co,"gebMG",offset+4,"Heavy Company","mg")+numbered(co,"gebGuns",offset+5,"Heavy Weapons Company","support");
  }
  function attachedBattalions(){
    const bns=d.attachments.map(([ref,unit])=>{
      const parent=divisions.find(u=>u.id===unit),alpine=parent.type==="mountain";
      const [left,right]=ref.split("/");
      const name="Battalion "+ref,co=diagramFor(name+" · "+parent.title,ref);
      const start=battalionIndex(ref,0)*(alpine?5:4);
      const companies=alpine?mountainCompanies(co,start):
        many(3,j=>numbered(co,"rifleB39",start+j,"Rifle Company","infantry"))+
        numbered(co,"mgB39",start+4,"Machine Gun Company","mg");
      return column(name,`<a href="${parent.link}">${parent.title}</a>`,alpine?"mountain":"infantry",left,right,hq(co)+companies);
    });
    add("attached","Attachments","Attached battalions","Select a division to see the parent regiment.",cols(bns.join("")));
  }
  function infantryCompanies(co,offset){
    const unusual=d.provisional||d.noMG;
    const rifle=mixed?"landwehr39":wave===1?(east?"rifleBO39":"rifleB39"):
      [2,4].includes(wave)?(east?"rifleAO39":"rifleA39"):id==="50id"?"frontier39":unusual||police?"foot9":"foot12";
    const count=d.rifleCompanies??(mixed||d.provisional?4:3);
    return many(count,j=>numbered(co,rifle,offset+j,mixed?"Mixed Rifle Company":"Rifle Company","infantry"))+
      (mixed||unusual?"":numbered(co,wave===1?"mgB39":"mgA39",offset+4,"Machine Gun Company","mg"));
  }
  function mountedCompanies(co,offset){
    const single=d.brigade&&!d.mountedBattalions;
    const count=single?4:3;
    const body=many(count,j=>numbered(co,"regMount39",offset+j,"Mounted Squadron","recon"));
    return body+(single?co("horseHeavy39","Heavy Squadron",5,"support")+co("riderSupport39","Motorized Heavy Squadron",6,"support"):
      numbered(co,"mountedHeavy",offset+4,"Machine Gun Squadron","mg"));
  }
  function regimentalTroops(reg,title){
    const co=diagramFor(title,num(reg));
    if(d.noRegHQ?.includes(reg)||air&&reg===2)return "";
    let body=co(mobile?"motorHQ":"staff","Regimental HQ","HQ","hq","");
    if(d.provisional||air) return body;
    if(horse) return body+(d.brigade&&!d.mountedBattalions?"":
      co("eightGuns","Infantry Gun Squadron",9,"arty")+co("riderSupport39","Motorized Heavy Squadron",10,"support"));
    body+=co(mobile?"liaison":"signals","Signal Platoon","","signals","platoon");
    if(mountain) return body+co("cyclePlatoon","Bicycle Platoon","","recon","platoon")+
      co("regAT39","Antitank Company","","at")+co("gebColumn","Supply Column","","transport","");
    if(mobile){
      if(motorReg||d.regIG||light&&[1,3].includes(n)){
        body+=co(d.regIG==="eightGuns"||motorReg?"motorIG39":"pzGun","Infantry Gun Company",motorReg?13:"","arty");
      }
      if(motorReg)body+=co("regAT39","Antitank Company",14,"at");
      if(id==="kempf"||d.regMotorcycle)body+=co("cycle9","Motorcycle Company",15,"motor");
      if(d.regArmoredCar)body+=co("armoredPatrol","Armored Car Platoon","","recon","platoon");
      if(motorReg||d.regRecon==="motorcycle")body+=co("cyclePatrol","Motorcycle Platoon","","recon","platoon");
      return body+co("transport","Motor Transport Column","","transport","");
    }
    const scout=d.regRecon===undefined?([1,2,4].includes(wave)?"mounted":null):d.regRecon;
    if(scout==="mounted")body+=co("cavalry","Mounted Platoon","","recon","platoon");
    if(scout==="bicycle")body+=co("cyclePlatoon","Bicycle Platoon","","recon","platoon");
    if(d.regBand||d.regBands?.includes(reg))body+=co("band","Regimental Band","","band","");
    if(!d.landwehr){
      const guns=d.igLight??(wave===1?6:wave===7?4:8);
      if([5,6].includes(wave)||police)body+=co("mortarCompany","Mortar Company",13,"mortar");
      else if(guns===2)body+=co("lightIG","Infantry Gun Platoon","","arty","platoon");
      else if(guns)body+=co(guns===8?"eightGuns":guns===4?"fourIG":d.igHeavy===0?"horseGuns":"infGun","Infantry Gun Company",13,"arty");
      if(d.regAT===3)body+=co("lightAT","Antitank Platoon","","at","platoon");
      else if(d.regAT!==false)body+=co([5,6].includes(wave)?"horseAT":"regAT39","Antitank Company",14,"at");
      if(wave===3)body+=co("engineer","Pioneer Company",15,"engineer");
    }else if(d.regAT){
      body+=co("regAT39","Antitank Company","","at");
    }
    return body+co("lightColumn","Light Infantry Column","","transport","");
  }
  function regiment(reg,index){
    const code=num(reg),layouts=d.rifleLayout?.[reg];
    const tag=horse?"Cavalry":mountain?"Mountain Infantry":air?"Parachute":light?"Motorized Cavalry":
      motorReg?"Motorized Infantry":pz?"Rifle":d.landwehr?"Landwehr Infantry":id==="eberhardt"?"Danzig Infantry":"Infantry";
    const title=designation(reg,tag+" Regiment");
    const kind=horse?"recon":mountain?"mountain":air?"airborne":mobile?"motor":"infantry";
    const count=layouts?.length??(Array.isArray(d.battalions)?d.battalions[index]:d.battalions)??3;
    const single=horse&&d.brigade&&!d.mountedBattalions;
    const battalions=single?row("Regimental squadrons",mountedCompanies(diagramFor(title,code),0)):cols(many(count,(i,r)=>{
      const ref=d.battalionNames?.[index]?.[i-1]||[r,code].filter(Boolean).join("/");
      const parent=(d.battalionNames?"Battalion "+ref:ord(i)+" Battalion")+" · "+title;
      const co=diagramFor(parent,ref);
      const offset=layouts&&!motorReg?layouts.slice(0,i-1).join("").length:
        battalionIndex(ref,i-1)*(mountain?5:d.noMG?d.rifleCompanies:4);
      let body=hq(co);
      if(layouts&&!motorReg)body+=mobileCompanies(co,layouts[i-1],offset);
      else if(horse)body+=mountedCompanies(co,offset);
      else if(mountain)body+=mountainCompanies(co,offset);
      else if(motorReg||air)body+=many(3,j=>numbered(co,air?"parachute":d.rifleModel||"rifle9",offset+j,air?"Parachute Company":"Motorized Rifle Company",kind))+
        numbered(co,air?"mgA39":d.mgModel||"truckMG",offset+4,"Machine Gun Company","mg");
      else body+=infantryCompanies(co,offset);
      const [left,right]=ref.split("/");
      return column(parent,ref,kind,left,right||code,body);
    }));
    const troops=regimentalTroops(reg,title);
    add("reg-"+index,code?"Regt "+code:title,title,d.rifleBrigade?"Rifle Brigade "+d.rifleBrigade:d.german,
      battalions+(troops?row("Regimental headquarters and troops",troops):""),icon(title,kind,code,number,3));
  }
  function artillery(){
    if(!d.art) return;
    const solo=d.artKind==="battalion";
    const title=solo?"Artillery Battalion "+d.art:named(d.art,horse?"Horse Artillery Regiment":mountain?"Mountain Artillery Regiment":"Artillery Regiment");
    const reg=num(d.art);
    const count=solo?1:d.batteries??3;
    const battalions=many(count+(d.heavy&&!solo?1:0),(i,r)=>{
      const heavy=i>count||d.heavyBattalion;
      const ref=String(d.artBattalionNames?.[i-1]||d.lightBattalions?.[i-1]||
        (solo?d.art:heavy&&typeof d.heavy==="string"?d.heavy:
          [d.artNumbers?.[i-1]||r,heavy?reg:d.lightArt||reg].filter(Boolean).join("/")));
      const [left,right]=ref.split("/");
      const name="Artillery Battalion "+ref;
      const co=diagramFor(name,ref);
      const motor=mobile||heavy&&(wave===4||mountain);
      const highland=mountain&&i<=(d.mountainBns??2);
      const start=battalionIndex(ref,0)*3;
      const size=d.gunBatteries?.[i-1]??d.batteriesPerBattalion??3;
      let body=headquarters(co,motor?"motorHQ":"staffBattery")+many(size,j=>{
        const no=d.batteryNumbers?.[i-1]?.[j-1]??(start+j);
        const long=heavy&&id==="2pz"&&j===3;
        const key=highland?"mountainGuns":long?"motorLong":heavy?motor?"motorHeavy":"heavyGuns":motor?"motorLight":"fieldGuns";
        const label=highland?"Mountain":long?"100 mm":heavy?"150 mm":horse?"Horse":d.landwehr?"Light":"105 mm";
        return co(key,ord(no)+" Battery · "+label,no,"arty");
      });
      if(foot&&([1,61,206,217,228].includes(n)||!heavy&&n===44)){
        body+=many(heavy?3:1,j=>co("lightColumn",ord(j)+" Transport Column",j,"transport",""));
      }
      return column(name,heavy?"Heavy artillery":highland?"Mountain artillery":"Light artillery","arty",left,right||"",body);
    });
    const co=diagramFor(title,reg);
    const troops=solo?"":row("Regimental troops",co(mobile?"motorHQ":"artyHQ","Regimental HQ","HQ","hq",""));
    add("artillery","Artillery",title,d.german,cols(battalions)+troops,solo?"":icon(title,"arty",reg,number,3));
  }
  function scouts(co,layout){
    const types={
      B:["scoutCar","Armored Car Squadron","recon"],C:["cycle9","Motorcycle Squadron","motor"],
      H:["truckHeavy","Heavy Squadron","support"],S:["mobileSupport","Heavy Squadron","support"],
      D:["recon37","Heavy Squadron","support"]
    };
    return [...layout].map((c,i)=>{
      const [key,title,kind]=types[c];
      return numbered(co,key,i+1,title,kind);
    }).join("");
  }
  function reconnaissanceRegiment(){
    const title=names(d.recon,"Reconnaissance Regiment");
    const bns=many(d.reconLayout.length,(i,r)=>{
      const left=d.reconNumbers?.[i-1]||r,ref=left+"/"+num(d.recon);
      const name="Reconnaissance Battalion "+ref,co=diagramFor(name,ref);
      return column(name,title,"recon",left,num(d.recon),hq(co)+scouts(co,d.reconLayout[i-1]));
    });
    add("recon","Reconnaissance",title,d.german,cols(bns)+row("Regimental staff",
      diagramFor(title,num(d.recon))("motorHQ","Regimental HQ","HQ","hq","")),icon(title,"recon",num(d.recon),number,3));
  }
  function support(){
    const units=[],independent=[];
    const value=k=>d[k]===undefined||d[k]===true||d[k]==="bicycle"?svc:d[k];
    const company=(v,label,key,kind)=>independent.push(main(key,names(v,label),num(v),kind));
    function battalion(v,label,kind,body,staff=true){
      if(!v)return;
      const title=names(v,label);
      const co=diagramFor(title,num(v));
      units.push(column(title,staff?d.german:"Independent companies",kind,num(v),number,(staff?hq(co):"")+body(co)));
    }
    const observer=d.observer||d.observation;
    if(observer)battalion(observer,"Observation Battalion","arty",co=>
      co("survey39","Survey Battery",1,"arty")+co("sound39","Sound Ranging Battery",2,"arty")+
      co("flash39","Flash Spotting Battery",3,"arty")+(d.balloon?co("balloon39","Balloon Battery",4,"arty"):""));
    if(d.rifle)battalion(d.rifle,"Motorcycle Battalion","motor",co=>mobileCompanies(co,d.cycleLayout||"CCCGH",0,true));
    const recon=value("recon"),at=value("at"),pioneer=value("pioneer"),signal=value("signal");
    if(d.reconRegiment)reconnaissanceRegiment();
    else if(recon&&d.reconCompany)company(recon,d.reconMounted?"Mounted Squadron":"Bicycle Company",d.reconMounted?"reconHorse":"bikeLight","recon");
    else if(!d.mixed)battalion(recon,"Reconnaissance Battalion","recon",co=>{
      if(d.reconLayout)return scouts(co,d.reconLayout[0]);
      if(mobile)return scouts(co,"BCS");
      const bicycle=wave===1||d.reconMortars||mountain?"reconCycle":"reconBike39";
      const mounted=d.recon!=="bicycle"||d.reconMounted;
      return (mounted?co("reconHorse","Mounted Squadron",1,"recon"):"")+
        many(mountain?1:d.reconCompanies??1,j=>numbered(co,bicycle,j+Number(mounted),"Bicycle Squadron","recon"))+
        (mountain?"":co([1,2].includes(wave)?"reconHeavy":"recon39","Heavy Squadron",3,"support"));
    });
    const aa=d.aa||d.flakCompany;
    const flak=co=>aa?co(d.aaGuns===16?"lightAA39":"flakLight",
      "Light Antiaircraft Company"+(aa===true?"":" "+aa),aa===true?"":aa,"flak"):"";
    if(d.atCompany&&at)company(at,"Antitank Company","at","at");
    else if(at)battalion(at,d.mixed?"Mixed Battalion":"Antitank Battalion",d.mixed?"recon":"at",co=>
      (d.mixed?co("bikeLight","Bicycle Squadron",1,"recon"):"")+
      many(d.atCompanies??(d.mixed?1:3),i=>numbered(co,"at",d.atNumbers?.[i-1]??(i+Number(!!d.mixed)),"Antitank Company","at"))+flak(co),!d.atNoHQ);
    if((!at||d.atCompany)&&aa)independent.push(flak(main));
    if(d.aaCompany)independent.push(main("flakLight","Light Antiaircraft Company "+d.aaCompany,d.aaCompany,"flak"));
    const bridges=(co)=>(d.bridges??(d.bridge?[d.bridge]:[])).map(b=>co("bridgeTrain","Bridge Column "+b,b,"engineer","")).join("");
    if(d.pioneerCompany&&pioneer){
      company(pioneer,"Pioneer Company",mobile?"engineerMotor":"engineer","engineer");
      independent.push(bridges(main));
    }else battalion(pioneer,"Pioneer Battalion","engineer",co=>{
      const companyNumbers=d.pioneerNumbers||Array.from({length:d.pioneerCompanies??3},(_,i)=>i+1);
      return companyNumbers.map(i=>{
        const motor=mobile||i===3&&[1,2,4].includes(wave)||mountain&&i===companyNumbers.length;
        return numbered(co,motor?"engineerMotor":"engineer",i,motor?"Motorized Pioneer Company":"Pioneer Company","engineer");
      }).join("")+bridges(co)+co(mobile?"engineerTrain":"bridgeSupply39","Light Pioneer Column","","transport","");
    });
    if(d.signalCompany&&signal)company(signal,"Signal Company","liaison","signals");
    else battalion(signal,"Signals Battalion","signals",co=>
      co(mobile?"motorWire39":"wire","Telephone Company",1,"signals")+
      co(mobile?"motorRadio39":"radio","Radio Company",2,"signals")+co("signalTrain","Light Signal Column","","transport",""));
    if(d.field||d.fieldCompanies)battalion(value("field")||svc,"Field Replacement Battalion","infantry",co=>
      many(d.fieldCompanies??3,i=>numbered(co,mountain?"geb40":"reserve39",i,"Replacement Company","infantry")));
    for(const title of d.extra||[]){
      if(/Antiaircraft Battalion/.test(title))battalion(title,"","flak",co=>many(3,j=>numbered(co,"flakLight",j,"Light Antiaircraft Company","flak")));
      else if(/Bicycle Battalion/.test(title))battalion(title,"","recon",co=>many(3,j=>numbered(co,"bike40",j,"Bicycle Squadron","recon"))+
        co(horse?"bikeHeavy":"bikeMortar","Heavy Squadron",4,"support"));
      else {
        const [key,kind,grade]=/Battalion|Regiment|headquarters/i.test(title)?["staffGroup",branch(title),""]:
          /Signal/.test(title)?["liaison","signals"]:/Antitank/.test(title)?["at","at"]:
          /Motorcycle/.test(title)?["cycle9","motor"]:/Bicycle/.test(title)?["bikeLight","recon"]:
          /Guard/.test(title)?["guardCo","guard"]:/Medical/.test(title)?["medicalMotor","medical"]:
          /Artillery|Battery/.test(title)?["fieldGuns","arty"]:/Pioneer|Engineer/.test(title)?["engineer","engineer"]:
          ["staffGroup",branch(title),""];
        independent.push(main(key,title,num(title),kind,grade));
      }
    }
    if(id==="eberhardt")independent.push(many(6,i=>numbered(main,"labor39",i,"Construction Company","engineer")));
    const attachments=independent.join("");
    add("support","Combat support","Supporting units",d.german,cols(units.join(""))+
      (attachments?row("Independent units",attachments):""));
  }
  function services(){
    if(!svc||air||d.provisional||d.landwehr||d.noServices)return;
    const supply=d.supply||svc;
    const title=names(supply,"Divisional Supply Troops");
    const co=diagramFor(title,num(supply));
    const eastTrains=east&&![11,21].includes(n);
    const horseSupply=eastTrains||[3,5,6,7].includes(wave);
    const motorCols=mobile?d.transportColumns??6:horse?3:mountain?n===1?7:5:
      eastTrains||[5,6,7].includes(wave)?1:[44,45].includes(n)?3:[3,4].includes(wave)?4:6;
    const horseCols=mobile||mountain?0:horse?1:eastTrains?wave===3?8:7:[44,45].includes(n)?5:
      wave===3?5:wave===4?2:wave===7?5:3;
    const workshops=d.workshops??1,shop=east||horse;
    const fuel=d.fuelColumns??(wave===7?0:1);
    let supplies=co("quartermaster","Supply Headquarters","HQ","hq","")+
      many(motorCols,i=>co("transport",ord(i)+" Motor Column",i,"transport",""))+
      many(horseCols,i=>co("horseTransport",ord(i+motorCols)+" Horse Column",i+motorCols,"transport",""))+
      many(fuel,i=>co("fuel",(fuel===1?"":ord(i)+" ")+"Fuel Column",fuel===1?"":i,"supply",""));
    if(mountain)supplies+=co("gebColumn","Mountain Supply Column","","transport","");
    supplies+=many(workshops,i=>co(shop?"repairPlatoon":"maintenance",
      (workshops===1?"":ord(i)+" ")+"Workshop "+(shop?"Platoon":"Company")+(d.workshopNumber?" "+d.workshopNumber:""),
      d.workshopNumber||(workshops===1?"":i),"maintenance",shop?"platoon":"company"))+
      co(horseSupply?"horseSupply":"supply","Supply Company","","supply");
    const sick=horse||mountain||wave===3||wave===7?1:2;
    const med=many(sick,i=>{
      const motor=horse||mobile||mountain||i===2&&wave!==5;
      return co(motor?"medicalMotor":"medical",ord(i)+(motor?" Motorized":"")+" Medical Company",i,"medical");
    })+(horse||pz||light||wave===7?"":co(east||wave===3?"horseHospital":"motorHospital","Field Hospital","","medical",""))+
      many(horse||east?1:mobile?3:2,i=>co("ambulance",ord(i)+" Ambulance Platoon",i,"medical","platoon"));
    const small=mobile||mountain;
    const adminTroops=(horse?"":co(horseSupply?"horseBakery":"bakery","Bakery Company","","supply")+
      co("butcher",small?"Butcher Platoon":"Butcher Company","","supply",small?"platoon":"company")+
      co("admin","Commissary Office","","supply",""))+
      (mobile?"":co("vet","Veterinary Company","","vet"))+
      (horse?"":co("police","Military Police Troop","","police","platoon"))+co("post","Field Post Office","","post","");
    add("services","Services",title,"Representative transport and service units",row("Supply and transport",supplies)+row("Medical units",med)+row("Administration and other services",adminTroops));
  }
  function sectors(){
    (d.sectors||[]).forEach(({name,companies,kind,first,subsector=1},index)=>{
      const guard=kind==="guard";
      const bns=companies.map((count,i)=>{
        const part=i+subsector;
        const title=(guard?"Guard Battalion ":kind==="borderRegiment"?"Border Guard Battalion ":"Subsector ")+part;
        const co=diagramFor(name+" · "+title,part);
        const start=first?first-1+companies.slice(0,i).reduce((sum,v)=>sum+v,0):0;
        const body=co("guardHQ","Headquarters","HQ","hq","")+
          many(count,j=>numbered(co,guard?"guardCo":"border39",j+start,guard?"Guard Company":"Border Guard Company","guard"));
        return column(title,name,"guard",part,num(name),body);
      }).join("");
      add("sector-"+index,name,name,companies.some(Boolean)?"Company sequence follows the sector diagram":"Company assignments unreported",cols(bns),icon(name,"guard",num(name),number,3));
    });
    if(d.sectors?.length)book("3",94,"Border guard and sector organizations · KStN 53(G)");
  }
  function command(){
    const label=d.brigade?"Brigade":admin||type==="special"?"Command":id==="eberhardt"?"Group":"Division";
    let body=main(home?"district":"lightHQ39",label+" HQ","HQ","hq","");
    if(!admin&&!air&&!d.provisional&&!d.landwehr&&!horse&&svc)body+=
      main("mapping","Mapping Detachment","","support","")+main("messengers","Messenger Platoon","","motor","platoon");
    if(d.tankBrigade)body+=main("motorHQ","Panzer Brigade "+d.tankBrigade+" HQ",d.tankBrigade,"hq","");
    if(d.rifleBrigade)body+=main("motorHQ","Rifle Brigade "+d.rifleBrigade+" HQ",d.rifleBrigade,"hq","");
    add("command","Headquarters",label+" headquarters",d.german,`<div class="tiles">${body}</div>`);
  }
  if(!admin){
    (d.tanks||[]).forEach(armor);
    (d.reg||[]).forEach(regiment);
    if(d.attachments)attachedBattalions();
    artillery();
    support();
  }
  sectors();
  command();
  if(!admin)services();

  if(d.authorizedMen)notes.push("Authorized strength · "+Number(d.authorizedMen).toLocaleString("en-US")+" personnel under the mobilization plan.");
  if(d.tanks&&september)notes.push("Tank company diagrams follow the authorized organization. The September strength return lists the vehicles issued.");
  const prior=u=>u.predecessor||(u.id==="1kav"?"1kavbrig":"");
  const related=divisions.filter(u=>prior(d)===u.id||prior(u)===id);
  for(const other of related)notes.push(`${prior(d)===other.id?"Earlier":"Later"} formation · <a href="${other.link}">${other.title}</a> · ${other.date}`);
  for(const other of divisions){
    for(const [ref,unit] of other.attachments||[]){
      if(unit===id)notes.push(`Battalion ${ref} was attached to <a href="${other.link}#attached">${other.title}</a> on ${other.date}.`);
    }
  }
  if(id==="1lt")addRef("https://www.panzernet.net/domains/panzernet.net/panzernet/en/tanky/pz35t.php","Panzernet · Panzer Regiment 11 and Panzer Battalion 65");
  if(id==="1id")addRef("https://www.ordersofbattle.com/Units/UnitAppointments?DirX=0&PageIndex=1&RolX=0&UniX=430","Orders of Battle · Division commanders");
  if(foot&&[1,2,3,4].includes(wave)){
    const key=wave===1?"b":wave===3?"Lw":"a";
    const suffix=key==="Lw"?"(Lw)":key+(east?"(O)":"(R)");
    const page=wave===1?18:wave===2?60:wave===3?18:50;
    book(wave<=2?"2-1":"2-2",page,"Infantry division establishments by wave · 1 September 1939");
    book(wave<=2?"2-1":"2-2",wave===1?east?28:24:wave===2?east?70:66:wave===3?24:56,"Rifle company and platoon diagrams");
    source("39_organ_army/kstn_0131"+suffix+".html","Rifle company · KStN 131"+suffix);
    if(!mixed)source("39_organ_army/kstn_0151"+key+".html","Machine gun company · KStN 151"+key);
    source("39_organ_army/kstn_0184.html","Regimental antitank company · KStN 184");
  }else if(mixed)source("39_organ_army/kstn_0131(Lw).html","Landwehr mixed company · KStN 131");
  if(mobile&&september){
    book("1",40,"Motorized infantry and motorcycle companies");
    if(d.tanks){
      book("1",34,"Tank battalions and company establishments, pp. 30–34");
      source("afv-strengths/_afv_39-09-01.html","Tank strength returns · 1 September 1939");
    }
    book("1",46,"Reconnaissance and divisional support");
  }
});
