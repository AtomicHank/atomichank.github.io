"use strict";
DEEarlyChart(({d,divisions,ord,type,id,n,number,wave,svc,pz,mot,ss,mobile,horse,mountain,light,air,admin,home,row,column,diagramFor,icon,many,num,named,cols,add,numbered,headquarters,main,notes,addRef,base})=>{
  const may=d.date==="10 May 1940", reduced=wave===13||wave===14;
  function armor(t){
    const {reg,bns,independent,kit,variant}=t;
    const title=named(reg,independent?"Panzer Battalion":"Panzer Regiment");
    const bn=many(bns,(i,r)=>{
      const v=variant==="mixed"?(i===1?"special":"standard"):variant;
      const name=independent?title:`${ord(i)} Battalion · ${title}`;
      const lightModel=({standard:"standard40",modified:"modified40",czechMixed:"mixed38",forming:kit==="pz38"?"formingLight38":"formingLight"})[v]||"special"+kit;
      const medium=({standard:"standardMedium",special:"specialMedium",forming:"formingMedium"})[v]||"modifiedMedium";
      const co=diagramFor(name,independent?reg:r+"/"+reg);
      const offset=(i-1)*4;
      const staff=v==="forming"?"motorHQ":v==="standard"?"standardStaff":"staff"+kit;
      const body=co(staff,"Staff Company","HQ","hq")+
        many(t.light||2,j=>numbered(co,lightModel,offset+j,"Light Panzer Company","tank"))+
        numbered(co,medium,offset+4,"Medium Panzer Company","tank")+
        co("transport","Light Transport Column","","transport","");
      return column(name,"Panzer-Abteilung","tank",independent?reg:r,independent?number:reg,body);
    });
    const co=diagramFor(title,reg);
    const attached=independent?"":row("Regimental troops",co("motorHQ","Regimental HQ","HQ","hq","")+
      co("maintenance","Workshop Company","","maintenance"));
    const subtitle=may?(d.tankBrigade?"Panzer Brigade "+d.tankBrigade:"Divisional armor"):"Organization during formation";
    add("tank-"+reg,"Panzer "+reg,title,subtitle,cols(bn)+attached,independent?"":icon(title,"tank",reg,number,3));
  }

  // One string per battalion preserves mixed regiments, including those that kept
  // the antitank platoon in the machine gun company (6th and 8th Panzer).
  function panzerCompanies(co,layout,offset,cycle=false,third=false){
    const simple=may&&n<=3, integral=layout.includes("H")&&!layout.includes("G");
    const armored=n===1&&!cycle;
    return [...layout].map((letter,index)=>{
      const i=offset+index+1;
      switch(letter){
        case "M":return numbered(co,simple?"rifle9":integral?"rifle18H":"rifle18",i,"Motorized Rifle Company","motor");
        case "A":return numbered(co,"armor40",i,"Armored Rifle Company","mechanized");
        case "C":return numbered(co,simple||(!cycle&&!integral)?"cycle9":integral?"cycle18H":"cycle18",i,"Motorcycle Company","motor");
        case "G":return numbered(co,armored?"carrierMG":cycle&&simple?"motorcycleMG":"truckMG",i,
          armored?"Armored Machine Gun Company":"Machine Gun Company","mg")+
          (may&&[6,8].includes(n)?co("motorATPlatoon","Attached Antitank Platoon","","at","platoon"):"");
        case "H":return numbered(co,armored?(third?"carrierHeavy":"gunMixed"):integral?(cycle?"cycleHeavy":"truckHeavy"):"mobileSupport",i,"Heavy Company","support");
        default:throw Error("Unknown company type "+letter);
      }
    }).join("");
  }
  function regimentalTroops(reg,co){
    if(air&&reg===2) return "";
    let body=co(mobile?"motorHQ":"staff","Regimental HQ","HQ","hq","");
    if(horse) return body+co("eightGuns","Infantry Gun Squadron",9,"arty")+co("riderHeavy","Motorized Heavy Squadron",10,"support");
    if(air) return body;
    if(d.static) return body+co("lightColumn","Light Infantry Column","","transport","");
    body+=co(mobile?"liaison":"signals","Signal Platoon","","signals","platoon");
    if(mobile){
      const guns=!pz||[33,69,86,4,8].includes(reg)||!may;
      const at=!pz||[33,69,86].includes(reg);
      if(guns) body+=co(pz?"pzGun":"motorGun","Infantry Gun Company",pz?"":13,"arty");
      if(at) body+=co("twelveAT","Antitank Company",pz?"":14,"at");
      if(!pz||[4,5,9,10].includes(n)) body+=co("cyclePatrol","Motorcycle Platoon","","recon","platoon");
      if(id==="ssvt") body+=co("cycle9","Motorcycle Company",15,"motor");
      if(id==="ssvt") body+=co("armoredPatrol","Armored Car Platoon","","recon","platoon");
      if(!pz||[6,8].includes(n)) body+=co("mobilePioneers","Pioneer Platoon","","engineer","platoon");
      return body+co("transport","Motor Transport Column","","transport","");
    }
    if(mountain||light) return body+co("cyclePlatoon","Bicycle Platoon","","recon","platoon")+
      co(light?"jaegerAT":"twelveAT","Antitank Company","","at")+
      co(mountain?"gebColumn":"lightColumn","Supply Column","","transport","");
    const riders=d.regRecon===undefined?(wave<=2?"mounted":"bicycle"):d.regRecon;
    if(riders==="mounted"||riders==="both") body+=co("cavalry","Mounted Platoon","","recon","platoon");
    if(riders==="bicycle"||riders==="both") body+=co("cyclePlatoon","Bicycle Platoon","","recon","platoon");
    if(d.regBand||d.regBands?.includes(reg)) body+=co("band","Regimental Band","","band","");
    body+=wave===9?co("engineer","Pioneer Company","","engineer"):co("regEngineer","Pioneer Platoon","","engineer","platoon");
    if(!reduced){
      if([5,6].includes(wave)||id==="sspolizei") body+=co("mortarCompany","Mortar Company",13,"mortar");
      else if(wave===9) body+=co("fourIG","Infantry Gun Platoon","","arty","platoon");
      else {
        const lightGuns=d.igLight??(wave===9?4:[2,3,4].includes(wave)?8:6);
        const heavy=d.igHeavy??(lightGuns===6?2:0);
        if(lightGuns) body+=co(lightGuns===8?"eightGuns":lightGuns===4?"fourIG":heavy?"infGun":"horseGuns","Infantry Gun Company",13,"arty");
      }
    }
    body+=reduced||wave===9?co("lightAT","Antitank Platoon","","at","platoon"):
      co(wave===11?"elevenAT":[5,6].includes(wave)?"horseAT":"twelveAT","Antitank Company",14,"at");
    return body+co("lightColumn","Light Infantry Column","","transport","");
  }
  function rifleRegiment(reg,index){
    const label=horse?"Cavalry":mountain?"Mountain Infantry":light?"Jäger":air?"Parachute":pz?"Rifle":mobile?"Motorized Infantry":"Infantry";
    const german=horse?"Reiter":mountain?"Gebirgsjäger":light?"Jäger":air?"Fallschirmjäger":pz?"Schützen":"Infanterie";
    const title=named(reg,label+" Regiment"),code=num(reg);
    const kind=horse?"recon":mountain?"mountain":air?"airborne":mobile?"motor":"infantry";
    const layouts=d.rifleLayout?.[reg];
    const count=layouts?.length??(Array.isArray(d.battalions)?d.battalions[index]:d.battalions)??3;
    const bns=many(count,(i,r)=>{
      const name=ord(i)+" Battalion · "+title;
      const co=diagramFor(name,code?r+"/"+code:r);
      const offset=(i-1)*(mountain||light?5:4);
      let body=headquarters(co);
      if(pz){
        const start=layouts?layouts.slice(0,i-1).join("").length:offset;
        body+=panzerCompanies(co,layouts?.[i-1]||"MMMG",start,false,i===3);
      }else if(horse){
        body+=many(3,j=>numbered(co,"rider40",offset+j,"Mounted Squadron","recon"))+
          numbered(co,"mountedHeavy",offset+4,"Machine Gun Squadron","mg");
      }else if(mountain||light){
        body+=many(3,j=>numbered(co,mountain?"geb40":"alpine",offset+j,label+" Company",kind))+
          numbered(co,mountain?"gebMG":"jaegerMG",offset+4,mountain?"Heavy Company":"Machine Gun Company","mg")+
          numbered(co,mountain?"gebGuns":"jaegerWeapons",offset+5,"Heavy Weapons Company","support");
      }else{
        const full=d.fullRifles||[1,8,11,12].includes(wave);
        const foot=d.static?"foot6":full?"inf40":reduced?"rifleLight":[2,4].includes(wave)?"foot9":"foot12";
        const rifle=mobile?(id==="ssvt"?"rifle9":id==="sstotenkopf"?"rifleSS":"rifle18"):air?"parachute":foot;
        const mg=mobile?(id==="sstotenkopf"?"mobileMG":"truckMG"):wave===9?"eightMG":full||air?"mg":"mgReduced";
        body+=many(3,j=>numbered(co,rifle,offset+j,air?"Parachute Company":mobile?"Motorized Rifle Company":"Rifle Company",kind))+
          numbered(co,mg,offset+4,"Machine Gun Company","mg");
      }
      return column(name,r+". Battalion",kind,r,code,body);
    });
    const troops=regimentalTroops(reg,diagramFor(title,code));
    const subtitle=typeof reg==="number"?`${german}-Regiment ${reg}${mot?" (mot.)":""}`:d.german;
    add("reg-"+index,code?"Regt "+code:title,title,subtitle,cols(bns)+(troops?row("Regimental headquarters and troops",troops):""),icon(title,kind,code,number,3));
  }
  function artillery(){
    if(!d.art) return;
    if(d.artKind==="battery"){
      add("artillery","Artillery","Divisional artillery",d.german,
        row("Independent battery",main("polishBattery","Artillery Battery "+d.art,num(d.art),"arty")));
      return;
    }
    const solo=d.artKind==="battalion";
    const title=solo?"Artillery Battalion "+d.art:named(d.art,horse?"Horse Artillery Regiment":mountain?"Mountain Artillery Regiment":"Artillery Regiment");
    const reg=num(d.art),count=solo?1:d.batteries??3;
    const co=diagramFor(title,reg);
    const bns=many(count+(!solo&&d.heavy?1:0),(i,r)=>{
      const heavy=i>count;
      const a=d.artNumbers?.[i-1]||r;
      const code=d.artBattalionNames?.[i-1]||
        (solo?String(d.art):heavy&&typeof d.heavy==="string"?d.heavy:
          [a,heavy?reg:d.lightArt||reg].filter(Boolean).join("/"));
      const [lhs,rhs]=code.split("/");
      const unit="Artillery Battalion "+code;
      const bt=diagramFor(unit,code);
      const numBatteries=d.gunBatteries?.[i-1]??(d.batteriesPerBattalion||3);
      const highland=i<=(d.mountainBns??(light?2:0));
      const motor=mobile||heavy&&(mountain||[254,257,260,262].includes(n));
      const start=Math.max(0,["I","II","III","IV","V"].indexOf(lhs))*(d.batteriesPerBattalion||3);
      const body=headquarters(bt,motor?"motorHQ":"staffBattery")+many(numBatteries,j=>{
        const no=d.batteryNumbers?.[i-1]?.[j-1]??(start+j);
        const long=heavy&&may&&pz&&n!==1&&j===3;
        const polishHeavy=heavy&&(id!=="555id"||no===7);
        const key=d.static?(polishHeavy?"polishHeavy":"polishBattery"):highland?"mountainGuns":motor?
          (long?"motorLong":heavy?"motorHeavy":"motorLight"):heavy?"heavyGuns":"fieldGuns";
        const label=d.static?(polishHeavy?"100 mm":"75 mm"):highland?"Mountain":long?"100 mm":heavy?"150 mm":
          horse?"Horse":id==="sstotenkopf"&&i===1?"80 mm":reduced?"Light guns":"105 mm";
        return bt(key,ord(no)+" Battery · "+label,no,"arty");
      });
      return column(unit,heavy?"Heavy artillery":highland?"Mountain artillery":"Light artillery","arty",lhs,rhs||"",body);
    });
    const troops=solo?"":row("Regimental troops",co(mobile?"motorHQ":"artyHQ","Regimental HQ","HQ","hq","")+
      (["44id","45id"].includes(id)?co("lightColumn","Light Transport Column","","transport",""):""));
    add("artillery","Artillery",title,d.german,cols(bns)+troops,solo?"":icon(title,"arty",reg,number,3));
  }

  function support(){
    const units=[],independent=[];
    const value=k=>d[k]===undefined?svc:d[k]===true||d[k]==="bicycle"?svc:d[k];
    function battalion(v,label,kind,body){
      if(!v) return;
      const title=typeof v==="number"?label+" "+v:v;
      const co=diagramFor(title,num(v));
      units.push(column(title,d.german,kind,num(v),number,headquarters(co)+body(co)));
    }
    const company=(v,label,key,kind)=>{
      const title=typeof v==="number"?label+" "+v:v;
      independent.push(main(key,title,num(v),kind));
    };
    if(d.rifle) battalion(d.rifle,"Motorcycle Battalion","motor",co=>panzerCompanies(co,d.cycleLayout||"CCCGH",0,true));
    if(d.heavyIG) company(d.heavyIG,"Heavy Infantry Gun Company","spInfGun","arty");
    const recon=value("recon"), at=value("at"), pioneer=value("pioneer"),signal=value("signal");
    function scouts(co){
      if(mobile){
        const cars=id==="sstotenkopf"?0:pz&&may?2:1;
        const bikes=ss&&may?2:1;
        return many(cars,i=>numbered(co,"scoutCar",i,"Armored Car Company","recon"))+
          many(bikes,i=>numbered(co,"cycle9",i+cars,"Motorcycle Company","motor"))+
          (id==="ssvt"?"":co(id==="sstotenkopf"?"reconSS":id==="7pz"?"recon37":"mobileSupport","Heavy Company",cars+bikes+1,"support"));
      }
      if(light||mountain) return many(d.reconCompanies||2,i=>d.reconMounted&&i===1?
        numbered(co,"reconHorse",i,"Mounted Squadron","recon"):numbered(co,"reconCycle",i,"Bicycle Squadron","recon"));
      const ride=d.recon!=="bicycle";
      const cycles=d.reconCompanies??(ride?1:2);
      return (ride?co("reconHorse","Mounted Squadron",1,"recon"):"")+
        many(cycles,i=>numbered(co,"reconCycle",i+Number(ride),"Bicycle Squadron","recon"))+
        (d.reconPlatoons?co("motorIGPlatoon","Infantry Gun Platoon","","arty","platoon")+co("motorATPlatoon","Antitank Platoon","","at","platoon"):
          d.reconCar?co("armoredPatrol","Armored Car Platoon","","recon","platoon"):
          co(wave===11?"recon11":"reconHeavy","Heavy Squadron",cycles+Number(ride)+1,"support"));
    }
    if(d.mixed) {
      battalion(at,"Mixed Battalion","recon",co=>co("reconCycle","Bicycle Squadron",1,"recon")+
        many(d.atCompanies??1,i=>numbered(co,"at",i+1,"Antitank Company","at")));
    }else{
      if(d.reconRegiment){
        const title="Reconnaissance Regiment "+recon;
        const bn=many(2,(i,r)=>{
          const name=ord(i)+" Battalion · "+title, co=diagramFor(name,r+"/"+recon);
          return column(name,i===1?"Motorcycle troops":"Armored cars","recon",r,recon,headquarters(co)+
            (i===1?many(3,j=>numbered(co,"cycle9",j,"Motorcycle Company","motor"))+
              co("mobileSupport","Heavy Company",4,"support"):many(2,j=>numbered(co,"scoutCar",j,"Armored Car Company","recon"))));
        });
        add("recon","Reconnaissance",title,d.german,cols(bn)+row("Regimental troops",diagramFor(title,recon)("motorHQ","Regimental HQ","HQ","hq","")),icon(title,"recon",recon,number,3));
      }else if(d.reconCompany&&recon) company(recon,"Bicycle Company",d.reconPlatoons?"scouts40":"bikeLight","recon");
      else battalion(recon,"Reconnaissance Battalion","recon",scouts);
      if(d.atCompany&&at) company(at,"Antitank Company","at","at");
      else battalion(at,"Antitank Battalion","at",co=>many(d.atCompanies??3,i=>
        numbered(co,d.atReduced&&i===3?"nineAT":wave===11?"waveAT":"at",i,"Antitank Company","at")));
    }
    if(d.pioneerCompany&&pioneer) company(pioneer,"Pioneer Company","engineer","engineer");
    else battalion(pioneer,"Pioneer Battalion","engineer",co=>{
      const bridges=d.bridges??(d.bridge?[d.bridge]:mountain||horse||mobile||wave===11?["B"]:[]);
      const companies=d.pioneerNumbers||Array.from({length:d.pioneerCompanies??3},(_,i)=>i+1);
      const body=companies.map(i=>{
        if(pz&&may&&i===3) return numbered(co,"armoredEng"+([1,2,3,5,10].includes(n)?"IV":"II"),i,"Armored Pioneer Company","engineer");
        if(horse&&i===2) return numbered(co,"cycleEngineer",i,"Bicycle Pioneer Company","engineer");
        const motor=mobile||horse||(mountain||[1,2,4,11].includes(wave))&&i===companies.length;
        return numbered(co,motor?"engineerMotor":"engineer",i,motor?"Motorized Pioneer Company":"Pioneer Company","engineer");
      }).join("");
      return body+bridges.map(b=>co("bridgeTrain","Bridge Column "+b,b,"engineer","")).join("")+
        (d.bridgeEquipment?co("bridgeK","Type K Bridging Equipment","","engineer",""):"")+
        co(mobile?"engineerTrain":"lightColumn","Light Pioneer Column","","transport","");
    });
    if(d.signalCompany&&signal) company(signal,"Signal Company","liaison","signals");
    else battalion(signal,"Signals Battalion","signals",co=>{
      const wires=id==="1geb"?2:1;
      return many(wires,i=>numbered(co,"wire",i,pz?"Armored Signal Company":"Telephone Company","signals"))+
        many(mountain&&may?2:1,i=>numbered(co,"radio",i+wires,pz?"Armored Radio Company":"Radio Company","signals"))+
        co("signalTrain","Light Signal Column","","transport","");
    });
    if(d.field) battalion(value("field"),"Field Replacement Battalion","infantry",co=>
      many(3,i=>numbered(co,"replacement",i,"Replacement Company","infantry")));
    for(const title of d.extra||[]){
      if(title.startsWith("Bicycle Battalion")) battalion(title,"","recon",co=>
        many(3,i=>numbered(co,"bike40",i,"Bicycle Company","recon"))+co(horse?"bikeHeavy":"bikeMortar","Heavy Company",4,"support"));
      else if(title.includes("Antiaircraft Battalion")) battalion(title,"","flak",co=>
        many(3,i=>numbered(co,"flakLight",i,"Light Antiaircraft Company","flak")));
      else {
        const [key,kind,grade]=title.includes("Antitank")?["at","at"]:title.includes("Bicycle")?["bikeLight","recon"]:
          title.includes("Artillery")?["parachuteGuns","arty"]:title.includes("Antiaircraft")?["flakLight","flak"]:
          title.includes("Medical")?["medicalMotor","medical"]:title.includes("Transport Company")?["transport","transport"]:
          title.includes("Motorcycle")?title.includes("Platoon")?["cyclePatrol","motor","platoon"]:["cycle9","motor"]:
          title.includes("Flight")?["flight","airborne",""]:["motorHQ","hq",""];
        independent.push(main(key,title,num(title),kind,grade));
      }
    }
    add("support","Combat support","Divisional battalions and companies",d.german,
      cols(units.join(""))+(independent.length?row("Independent units",independent.join("")):""));
  }
  function command(){
    const hq=admin?"Command headquarters":"Division headquarters";
    let body=main(home?"district":"motorHQ",admin?"Command HQ":"Division HQ","HQ","hq","");
    if(!admin&&!d.planned&&!d.static&&wave!==9){
      body+=main("mapping","Mapping Detachment","","support","");
      if(!air&&!horse) body+=main("messengers","Messenger Platoon","","motor","platoon");
    }
    if(d.tankBrigade) body+=main("motorHQ","Panzer Brigade "+d.tankBrigade+" HQ",d.tankBrigade,"hq","");
    if(pz&&may) body+=main("motorHQ","Rifle Brigade "+n+" HQ",n,"hq","");
    add("command","Headquarters",hq,d.german,`<div class="tiles">${body}</div>`);
  }
  function services(){
    if(!svc||d.static||wave===9||air) return;
    const code=d.supply||svc;
    const title=typeof code==="number"?"Divisional Supply Troops "+code:code;
    const co=diagramFor(title,num(code));
    const limited=[7,8,13,14].includes(wave);
    const spare=id==="311id";
    const cart=wave===3||wave===5||limited||id==="1id";
    const transportCount=spare?0:pz?7:mountain?id==="1geb"?7:5:horse||n===197?5:[181,183].includes(n)?8:6;
    const motorCount=mobile||mountain||id==="22id"?transportCount:limited||wave===6?1:
      [3,5].includes(wave)?0:3;
    const workshopCount=pz?([6,7,8,9].includes(n)?3:2):mobile?2:1;
    const platoon=horse||mot||ss||["1id","61id"].includes(id);
    let trains=co("quartermaster","Supply Headquarters","HQ","hq","")+
      many(transportCount,i=>co(i<=motorCount?"transport":"horseTransport",
        ord(i)+(i<=motorCount?" Motor Column":" Horse Column"),i,"transport",""));
    if(mountain) trains+=co("gebColumn","Mountain Column","","transport","");
    if(id==="197id") trains+=many(2,i=>co("horseTransport",ord(i)+" Heavy Column",i,"transport",""));
    if(!limited) trains+=many(pz?3:mobile?2:1,i=>co("fuel",(mobile?ord(i)+" ":"")+"Fuel Column",mobile?i:"","supply",""));
    trains+=many(workshopCount,i=>co(platoon?"repairPlatoon":"maintenance",
      (workshopCount>1?ord(i)+" ":"")+"Workshop "+(platoon?"Platoon":"Company"),workshopCount>1?i:"","maintenance",platoon?"platoon":"company"));
    if(!spare) trains+=co(cart?"horseSupply":"supply","Supply Company","","supply");
    const medicalCount=mountain||horse||wave===3||limited||n===72?1:2;
    const hospital=wave===3||[1,11,21,61].includes(n)&&type==="inf"?"horseHospital":"motorHospital";
    const medical=many(medicalCount,i=>{
      const motor=mobile||horse||mountain||spare||n===72||(i===2&&wave!==5);
      return co(motor?"medicalMotor":"medical",ord(i)+(motor?" Motorized":"")+" Medical Company",i,"medical");
    })+(!pz&&!horse&&!limited?co(hospital,"Field Hospital","","medical",""):"")+
      many(spare?0:mobile?3:["1id","11id","61id"].includes(id)?1:2,i=>co("ambulance",ord(i)+" Ambulance Platoon",i,"medical","platoon"));
    const small=mobile||mountain||horse||spare;
    const offices=co(cart?"horseBakery":"bakery","Bakery Company","","supply")+
      co("butcher",small?"Butcher Platoon":"Butcher Company","","supply",small?"platoon":"company")+
      co("admin","Commissary Office","","supply","")+
      (mobile||spare?"":co("vet","Veterinary Company","","vet"))+
      (horse||spare?"":co("police","Military Police Troop","","police","platoon"))+
      (spare?"":co("post","Field Post Office","","post",""));
    add("services","Services",title,"Supply and medical organization",row("Supply and transport",trains)+
      row("Medical units",medical)+row("Administration and other services",offices));
  }

  function plan(){
    // Formation orders supply designations. Do not populate unraised units
    // with a field establishment or include their companies in the totals.
    const art=d.artKind==="battalion"?["Artillery Battalion "+d.art,"arty",2]:["Artillery Regiment "+d.art,"arty",3];
    const planned=[...d.reg.map(r=>["Infantry Regiment "+r,"infantry",3]),art,
      ...["Antitank","Pioneer","Signal"].map((name,i)=>[name+" Company "+d.svc,["at","engineer","signals"][i],1])];
    const units=planned.map(([name,kind,bars])=>column(name,"Planned",kind,num(name),number,"",bars)).join("");
    add("plan","Planned units","Planned units","10th wave · Formation canceled",cols(units));
  }
  if(d.planned) plan();
  else {
    if(!admin){
      (d.tanks||[]).forEach(armor);
      d.reg.forEach(rifleRegiment);
      artillery();
      support();
    }
    command();
    if(!admin) services();
  }
  if(pz&&may) notes.push("Tank diagrams illustrate company establishments. See the strength return below for the tanks on hand on 10 May.");
  const conversions={"2mot":"12pz","13mot":"13pz","4id":"14pz","33id":"15pz","16id":"16pz","27id":"17pz","19id":"19pz",
    "3id":"3mot","10id":"10mot","14id":"14mot","18id":"18mot","25id":"25mot","36id":"36mot","60id":"60mot"};
  const related=divisions.filter(u=>u.id===conversions[id]||conversions[u.id]===id||
    (id==="16id"&&u.id==="16mot")||(id==="16mot"&&u.id==="16id"));
  for(const other of related) notes.push(`${may?"Later formation":"Earlier formation"} · <a href="${other.link}">${other.title}</a> · ${other.date}`);
  const mobileBook=base+"books_gwwii/vol_2-1__28-07-07.pdf#page=";
  if(!admin&&!d.planned){
    if(!air&&may){
      const [file,label]=pz?["g","Panzer"]:mot?["f","motorized infantry"]:mountain?["d","mountain"]:
        horse?["e","cavalry"]:type.startsWith("ss")?["h","SS"]:["c","infantry"];
      addRef("https://www.generalstaff.org/NAF/Pt_I_1939-1940/940gea"+file+".pdf",
        `George Nafziger · German ${label} organization, May 1940 (940GEA${file.toUpperCase()})`);
    }
    if(mobile&&may) addRef(mobileBook+(pz?35:mot?57:id==="ssvt"?68:77),"Leo Niehorster · Motorized and armored companies, volume 2/I");
    if(pz&&may){
      addRef(mobileBook+25,"Leo Niehorster · Tank companies and battalions, pp. 21–30");
      addRef(mobileBook+49,"Leo Niehorster · Engineer battalions and bridging equipment, p. 45");
      addRef(base+"afv-strengths/_afv_40-05-10.html","Tank strength returns · 10 May 1940");
    }
    if(type==="inf"&&([1,8,11,12].includes(wave)||d.fullRifles))
      addRef("https://www.wwiidaybyday.com/kstn/kstn131c10okt39.html","Rifle company · KStN 131c, 10 October 1939");
  }
});
