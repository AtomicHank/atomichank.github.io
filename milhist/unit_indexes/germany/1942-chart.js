"use strict";
// Distinguish dated regimental returns from equipment illustrations. An
// explicit false suppresses a support arm, even when a service number exists.
DEEarlyChart(ctx=>{
  const {d,divisions,ord,type,id,n,number,wave,svc,pz,mot,ss,light,air,admin,home,training,
    column,row,diagramFor,icon,many,num,named,cols,add,numbered,headquarters,main,branch,
    relatedYears,addRef,base}=ctx;
  const y43=DEIndex.year>="1943",y44=DEIndex.year>="1944",y45=DEIndex.year==="1945",modern=y43&&d.newType;
  const field44=y45?DEEstablishment45(ctx):y44?DEEstablishment44(ctx):null;
  const type45=field44?.type45;
  const mountain=ctx.mountain||type==="ssmountain";
  const mobile=d.rifle43==="foot"?false:ctx.mobile||type==="africa";
  const security=type==="security",reserve=type==="reserve",cadre=type==="fieldTraining";
  const roman=i=>["","I","II","III","IV","V","VI","VII","VIII","IX","X"][i]||String(i);
  const support=(kind,co)=>co("staffGroup",kind+" HQ","HQ","hq","");
  const titleFor=(v,role)=>typeof v==="number"?role+" "+v:String(v);
  const designation=(v,fallback="")=>num(v)||fallback;
  const armorRef=base+"books_gwwii/vol_4-1__28-07-07.pdf#page=";
  if(y43&&!y44){
    if(modern||d.static43){
      const page=d.static43?105:107;
      addRef("https://www.bundesarchiv.de/assets/bundesarchiv/de/Downloads/Tessin/Bd_1_ocr.pdf#page="+page,
        "Georg Tessin · Volume 1, p. "+(page-38)+" · "+(d.static43?"Static infantry regiments":"Infantry reorganization of 2 October 1943"));
    }
    if(d.mobile43&&d.rifle43!=="mounted") addRef(base+"books_gwwii/vol_5-"+(type.startsWith("ss")?"3__28.07.07":"1__28-07-07")+".pdf#page=51",
      "Leo Niehorster · Mechanized formations, 4 July 1943");
  }
  if(d.mobile44&&["panzer","mot","ss"].includes(type)&&!d.planned)
    addRef("local:panzer44","George Nafziger · Armored Panzer Grenadier Company (freie Gliederung), 1 July 1944 (T-78, roll 393)");
  if(!y43&&mobile){
    addRef(armorRef+"44","Leo Niehorster · Motorized infantry and armored rifle companies, 28 June 1942");
    addRef(armorRef+"49","Leo Niehorster · Reconnaissance, artillery, antitank and engineer battalions");
    if(d.tank) addRef(armorRef+"42","Leo Niehorster · Tank battalions and companies");
    if(d.africaRifle) addRef(armorRef+"46","Leo Niehorster · Rifle companies in North Africa");
  }
  if(!y43&&type.startsWith("ss")) addRef(base+"books_gwwii/vol_4-2__28-07-07.pdf","Leo Niehorster · Mechanized GHQ units and Waffen-SS formations, 28 June 1942");
  if(!y43&&(type==="inf"||id==="schacky")&&!d.staffOnly){
    addRef("local:inf","George Nafziger · Organization of German Infantry Divisions, 16 May 1941 to 15 October 1942");
    if([79,113,305,376,377,385].includes(n))
      addRef("local:july","George Nafziger · German "+ord(n)+" Infantry Division, 1 July 1942");
  }
  if(home||training||reserve) addRef("https://www.lexikon-der-wehrmacht.de/Gliederungen/Ersatzheer/Truppenteile-R.html","Lexikon der Wehrmacht · Replacement Army reorganization");
  const connections=new Set(d.related);
  for(const u of divisions) if(u.related?.includes(id)) connections.add(u.id);
  for(const target of connections){
    const u=divisions.find(v=>v.id===target);
    if(u) relatedYears.push('<a href="'+u.link+'">'+u.title+'</a>');
  }

  function rifleRegiment(reg,index){
    const regNo=designation(reg,id==="182id"?["A","B"][index]:id==="schacky"?"Gr.":"");
    const alpine=mountain||/Mountain/.test(reg),jaeger=alpine||light;
    const cavalry=type==="sscavalry"||d.rifle43==="mounted",desert=!!d.africaRifle;
    const panzergrenadier=y43&&mobile&&(pz||ss||d.code==="PzG"||/Panzergrenadier/.test(d.title));
    const group=d.regGroups?.[index];
    const label=cavalry?"Cavalry":air?"Parachute":alpine?"Mountain Infantry":light?"Jäger":
      panzergrenadier?"Panzergrenadier":pz?"Rifle":mobile?"Motorized Infantry":d.grenadier?"Grenadier":"Infantry";
    const title=named(reg,label+" Regiment");
    const kind=cavalry?"recon":air?"airborne":jaeger?"mountain":mobile?"motor":"infantry";
    const staff=diagramFor(title,regNo);
    const short=group?"Group "+regNo:regNo?"Regt "+regNo:title;
    const count=(Array.isArray(d.battalions)?d.battalions[index]:d.battalions)??3;
    const ids=d.battalionIds?.[index]??Array.from({length:count},(_,i)=>i+1);
    const four=d.rifle43==="four"||!field44&&type==="inf"&&((n>=343&&n<=348)||(n>=702&&n<=719&&![704,714,717,718].includes(n)));
    const sparse=(four&&!d.fortress)||wave===15||id==="416id";
    const newer=d.modernRifles?.[reg]||d.modernRifles?.[regNo]||[];
    const armor=[...(d.armoredRifles?.[reg]||d.armoredRifles?.[regNo]||[]),...newer];
    const columns=cavalry?"":ids.map((i,idx)=>{
      const r=typeof i==="number"?roman(i):i;
      const ref=group?String(group[idx]):d.bnNames?.[index]?.[idx]||[r,regNo].filter(Boolean).join("/");
      const start=((!y43&&id==="20pz"&&idx===2?1:typeof i==="number"?i:idx+1)-1)*(jaeger?5:4);
      const armed=(pz||d.mobile43)&&[1,2,3].every(j=>armor.includes(start+j));
      const westland=!y43&&id==="sswiking"&&index===2;
      const motorbike=!y43&&id==="25pz"&&i===3||westland;
      const model=field44?field44.rifle:desert?d.africaRifle:motorbike?"cycle42":!y43&&id==="25pz"?"bicycle42":
        air?"parachute":alpine?"mountainRifle":light?"alpine":mobile?"motor42":
        modern?"grenadier43":id==="250id"?"rifle250":sparse?"rifleLight":"inf42";
      const name=field44?(field44.bicycle(index,idx)?"Bicycle Grenadier":"Grenadier"):motorbike?"Motorcycle":!y43&&id==="25pz"?"Bicycle":air?"Parachute":jaeger?"Jäger":"Rifle";
      const co=diagramFor((group?"Regimental Group ":"Battalion ")+ref+" · "+title,ref);
      let body=headquarters(co,armed?"armoredStaff":mobile||jaeger||air||sparse?"staffGroup":"battalionHQ");
      if(type45)body+=field44.supply(co);
      else if(field44?.volks) body+=co("supply","Supply Company","","supply");
      body+=many(motorbike&&!westland?2:four||desert&&!d.mobile43||air?4:3,j=>{
        const no=start+j;
        return armor.includes(no)?numbered(co,newer.includes(no)?"halftrack43":"halftrack",no,"Armored Rifle Company","mechanized"):
          numbered(co,model,no,name+" Company",motorbike?"motor":kind);
      });
      if(field44){
        body+=numbered(co,field44.heavy,start+4,"Heavy Company","support");
      }else if(jaeger){
        body+=numbered(co,alpine?"mountainMG":"jaegerWeapons",start+4,alpine?"Machine Gun Company":"Support Company",alpine?"mg":"support");
        body+=numbered(co,alpine?"mountainSupport":"jaegerMG",start+5,alpine?"Support Company":"Machine Gun Company",alpine?"support":"mg");
      }else if((!motorbike||westland)&&!four&&(!desert||d.mobile43)&&!air){
        const heavy=y43&&d.mobile43?d.rifle43==="1941":westland||pz||mobile&&id!=="gd"&&!ss;
        body+=numbered(co,modern?"mg43":heavy?(armed?"armoredSupport":"support42"):mobile?"mobileMG":"mg",start+4,
          heavy?"Heavy Company":"Machine Gun Company",heavy?"support":"mg");
      }
      const [mark,regiment]=ref.split("/");
      return column(group?"Regimental Group "+ref:(d.bnNames?.[index]?.[idx]?"Battalion "+ref:(typeof i==="number"?ord(i):r)+
        (armed?" Armored Rifle":motorbike?" Motorcycle":"")+" Battalion"),ref,armed?"mechanized":kind,mark,regiment||regNo,body);
    }).join("");
    if(y45&&!count){
      add("reg-"+index,short,title,d.german,row("Regimental staff",support("Regimental",staff)),icon(title,kind,regNo,number,3));
      return;
    }
    let body=staff(mobile||sparse||jaeger||air||cavalry?"staffGroup":"staff",mobile?"Staff Company":"Regimental HQ","HQ","hq",mobile?"company":"");
    if(field44){
      body+=field44.regimental(staff);
    }else if(cavalry){
      body+=many(d.squadrons,j=>numbered(staff,"mounted",j,"Mounted Squadron","recon"));
    }else if(d.mobile43&&!jaeger){
      const has=field=>d[field]?.some(r=>String(r)===regNo||r===reg);
      if(has("heavyIG")) body+=staff("pzGun","Infantry Gun Company",d.igNo||"","arty");
      if(has("atReg")) body+=staff("motorAT","Antitank Company",d.atNo||"","at");
      if(has("aaReg")) body+=staff("flakPz","Light Antiaircraft Company",d.aaNo||"","flak");
      if(has("engReg")) body+=staff("engineerMotor","Pioneer Company","","engineer");
    }else if(pz||desert){
      if(!desert) body+=staff("pzGun","Infantry Gun Company","","arty");
      if(d.aaReg?.includes(Number(regNo))) body+=staff("flakPz","Light Antiaircraft Company","","flak");
    }else if(jaeger){
      body+=staff("cyclePlatoon","Bicycle Platoon","","recon","platoon");
      if(alpine) body+=staff("regAT42","Antitank Company","","at")+staff("lightColumn","Mountain Supply Column","","transport","");
    }else if(d.assault){
      body+=staff("support42","9th Heavy Company",9,"support")+staff("engineer","10th Pioneer Company",10,"engineer");
    }else if(d.static43){
      body+=staff("lightIG","Light Infantry Gun Company","","arty")+
        many(2,j=>staff("regAT42","Antitank Company "+j,"","at"))+
        staff("regEngineer","Pioneer Platoon","","engineer","platoon");
    }else if(modern){
      body+=staff("guns43","13th Infantry Gun Company",13,"arty")+staff("at43","14th Antitank Company",14,"at")+
        staff("regEngineer","Pioneer Platoon","","engineer","platoon")+staff("cyclePlatoon","Bicycle Platoon","","recon","platoon");
    }else if(!sparse){
      const pending=!y43&&type==="inf"&&[302,304,306,320,321,337].includes(n);
      if(!y43&&id==="385id") body+=staff("support385","Heavy Support Company",13,"support");
      else if(d.regMG) body+=staff("regMG42","Machine Gun Company","","mg");
      else if(!pending&&(y43||wave!==20)&&id!=="319id") body+=staff(air?"lightIG":mobile?"motorGun":security?"horseGuns":"infGun","Infantry Gun Company",ids.length===3?13:"","arty");
      if(!pending) body+=staff(!y43&&id==="385id"?"regAT385":id==="gd"?"sp76":air?"lightAT":mobile||security?"motorAT":"regAT42","Antitank Company",ids.length===3?14:"","at");
      if(id==="gd"||d.aaReg?.includes(Number(regNo))) body+=staff("flakPz","Light Antiaircraft Company","","flak");
      if(!mobile&&!air&&!security){
        const bicycle=d.regRecon==="bicycle"||!y43&&[377,385].includes(n);
        body+=staff(bicycle?"cyclePlatoon":"cavalry",bicycle?"Bicycle Platoon":"Mounted Platoon","","recon","platoon");
        if(d.regBand||d.regMG||!y43&&wave<=2) body+=staff("band","Regimental Band","","band","");
      }
      body+=staff("regEngineer","Pioneer Platoon","","engineer","platoon");
    }
    if(!cavalry) body+=staff(mobile?"liaison":"signals","Signal Platoon","","signals","platoon");
    const german=air?"Fallschirmjäger":alpine?"Gebirgsjäger":light?"Jäger":panzergrenadier?"Panzergrenadier":pz?"Schützen":cavalry?"Kavallerie":d.grenadier?"Grenadier":"Infanterie";
    add("reg-"+index,short,title,typeof reg==="number"?german+"-Regiment "+reg+(mot&&!panzergrenadier?" (mot.)":""):d.german,
      cols(columns)+row(cavalry?"Regiment and squadrons":!y43&&id==="gd"?"Command and IV Battalion support companies":"Regimental headquarters and troops",body),
      icon(title,kind,regNo,number,3));
  }

  function artillery(){
    if(!d.art&&!d.artBn)return;
    const solo=d.artKind==="battalion"||!!d.artBn;
    const a=d.artBn||d.art,reg=String(a).includes("/")?String(a).split("/")[1]:num(a);
    const title=solo?"Artillery Battalion "+a:titleFor(a,mountain?"Mountain Artillery Regiment":"Artillery Regiment");
    if(field44?.artillery(title,reg,solo))return;
    const co=diagramFor(title,reg);
    const count=solo?1:(d.batteries??3),total=count+(!solo&&d.heavy?1:0);
    let battery=0;
    let columns=many(total,(i,r)=>{
      const heavy=i>count;
      const code=d.artCodes?.[i-1]??(solo?String(a):heavy&&String(d.heavy).includes("/")?d.heavy:[r,reg||d.short].filter(Boolean).join("/"));
      const [left,right]=code.split("/");
      const bn=diagramFor("Artillery Battalion "+code,code);
      const batteries=d.batteryRoster?.[i-1]?.length??d.batteryCounts?.[i-1]??d.gunBatteries?.[i-1]??d.batteriesPerBattalion??3;
      let body=headquarters(bn,mobile?"staffGroup":"staffBattery");
      const mixed=heavy&&d.mixedHeavy;
      const mountainBattery=!heavy&&((mountain||light)&&batteries===2||id==="164lt"&&i===2);
      body+=many(batteries,j=>{
        battery++;
        const no=d.batteryNumbers?.[i-1]?.[j-1]??(heavy&&left==="I"?j:battery);
        if(d.batteryRoster){
          const key="neptune_"+d.batteryRoster[i-1][j-1];
          return bn(key,ord(no)+" Battery · "+DE41Models.models[key].piece,no,"arty");
        }
        const heavyBattery=heavy||id==="gd"&&i<=2&&j===3;
        const lightGun=id==="319id"&&i===1;
        const gun=air||lightGun||mountainBattery?"75 mm":mixed&&j===1?"100 mm":heavyBattery?"150 mm":"105 mm";
        const three=!y43&&(id==="113id"||id==="79id");
        const key=field44&&heavy?"threeHeavy":lightGun?"field75":air?"parachuteGuns":mountainBattery?"mountainGuns":mobile?(mixed&&j===1?"motorLong":heavyBattery?"motorHeavy":"motorLight"):
          three?(heavy?"threeHeavy":"threeLight"):heavy?"heavyGuns":"fieldGuns";
        return bn(key,ord(no)+" Battery · "+gun,no,"arty");
      });
      if(d.rocketBattalion===i) body+=many(2,()=>{const j=++battery;return bn("nebel42",ord(j)+" Nebelwerfer Battery",j,"arty");});
      return column("Artillery Battalion "+code,mixed?"Mixed artillery":heavy?"Heavy artillery":mountainBattery?"Mountain artillery":"Light artillery",
        "arty",left,right||reg,body);
    });
    if(d.rocketBattalion>total){
      const left=roman(d.rocketBattalion),code=left+"/"+reg;
      const bn=diagramFor("Rocket Battalion "+code,code);
      columns+=column("Rocket Battalion "+code,"Nebelwerfer","arty",left,reg,
        headquarters(bn,"staffGroup")+many(2,j=>numbered(bn,"nebel42",++battery,"Nebelwerfer Battery","arty")));
    }
    if(d.artFlak){
      const name="Antiaircraft Battalion "+d.artFlak,unit=diagramFor(name,num(d.artFlak));
      const gd=id==="gd";
      columns+=column(name,"IV Battalion · "+title,"flak","IV",reg,headquarters(unit,"staffGroup")+
        many(gd?3:2,j=>numbered(unit,"flakHeavy",j,"Heavy Battery · 88 mm","flak"))+
        many(gd?2:1,j=>numbered(unit,"flakLight",j+(gd?3:2),"Light Battery · "+(gd?"37":"20")+" mm","flak")));
    }
    const troops=solo?"":row("Regimental troops",co("artyHQ","Regimental HQ","HQ","hq","")+(pz&&id!=="21pz"?co("observer","Observation Battery","","arty"):""));
    add("artillery","Artillery",title,d.german,cols(columns)+troops,solo?"":icon(title,"arty",reg,number,3));
  }

  function combatSupport(){
    const units=[],separate=[];
    const value=k=>d[k]===true||d[k]===undefined||d[k]==="bicycle"?svc:d[k];
    const battalion=(no,role,kind,fn)=>{
      if(!no)return;
      const name=titleFor(no,role),code=num(no),co=diagramFor(name,code);
      units.push(column(name,d.german,kind,code,number,headquarters(co,"staffGroup")+fn(co)));
    };
    if(d.heavyIG) separate.push(main("spInfGun","Heavy Infantry Gun Company "+d.heavyIG,d.heavyIG,"arty"));
    if(d.rifle) battalion(d.rifle,"Motorcycle Battalion","motor",co=>{
      let i=0;
      return many(d.motoCars??1,()=>numbered(co,"scout42",++i,"Armored Car Company","recon"))+
        many(d.motoCycles??2,()=>numbered(co,"cycle42",++i,"Motorcycle Company","motor"))+
        many(d.motoArmored??0,()=>numbered(co,"halftrack",++i,"Armored Reconnaissance Company","mechanized"))+
        numbered(co,"support42",++i,"Heavy Company","support");
    });
    if(d.atRoster){
      const self=d.atRoster==="marder"||d.atRoster==="cotentin";
      battalion(value("at"),"Antitank Battalion","at",co=>
        co(self?"spFourteen43":"cotentinSP",self?"1st Company · Marder":"1st Self-Propelled Company",1,"at")+
        (self?co("stugBattery43","2nd Battery · StuG III",2,"arty"):
          co(d.atRoster==="caen"?"caenAT":"atGun44","2nd Antitank Company",2,"at"))+
        co(d.atRoster==="cotentin"?"cotentinAA":d.atRoster==="caen"?"caenAA":"flak44","3rd Flak Company",3,"flak"));
    }
    if(field44){
      field44.support(battalion,separate,value);
    }else if(d.schnell){
      battalion(value("at")||svc,"Mobile Battalion","recon",co=>
        (!y43&&id==="385id"?co("liaison","Signal Detachment","","signals","")+co("reconHorse","Mounted Company","","recon"):"")+
        co("reconCycle","Bicycle Company","","recon")+
        many(d.atCompanies??2,i=>co(!y43&&id==="305id"&&i===2?"at305":!y43&&id==="377id"?"at377":"mixedAT50",
          "Antitank Company "+i,"","at")));
    }else{
      if(d.fusilierBn){
        battalion(d.fusilierBn===true?n:d.fusilierBn,"Füsilier Battalion","infantry",co=>
          many(3,j=>numbered(co,modern?"grenadier43":"inf42",j,"Füsilier Company","infantry"))+
          numbered(co,modern?"mg43":"mg",4,"Machine Gun Company","mg"));
      }else battalion(value("recon"),d.recon==="bicycle"||!y43&&[79,113].includes(n)?"Bicycle Battalion":"Reconnaissance Battalion","recon",co=>{
        if(id==="sscav"||id==="ssprinz") return many(d.reconCompanies,j=>numbered(co,"reconCycle",j,"Bicycle Squadron","recon"));
        if(mobile) return co("scout42","Armored Car Company","","recon")+
          co("cycle42","Motorcycle Company","","motor")+co("support42","Heavy Company","","support");
        const mounted=d.recon!=="bicycle"&&!mountain&&!light;
        return (mounted?co("reconHorse","Mounted Squadron","","recon"):"")+
          many(d.reconCompanies??(!y43&&id==="113id"?3:mounted?1:2),j=>numbered(co,"reconCycle",j,"Bicycle Company","recon"))+
          (light?co("lightAT","Antitank Platoon","","at","platoon"):co("reconHeavy","Heavy Company","","support"));
      });
      if(!d.atRoster&&d.atCompany)separate.push(main("mixedAT50","Antitank Company "+value("at"),num(value("at")),"at"));
      else if(!d.atRoster)battalion(value("at"),"Antitank Battalion","at",co=>{
        const count=d.atTypes?.length??d.atCompanies??3;
        const body=many(count,i=>{
          const key=d.atTypes?.[i-1]||(!y43&&id==="113id"?(i===3?"horse50":"horseMix42"):light?"jaegerAT":"mixedAT50");
          return numbered(co,key,i,key.startsWith("sp")?"Self-Propelled Antitank Company":"Antitank Company","at");
        });
        return body+(d.atFlak?co("flakLight","Light Antiaircraft Company"+(d.atFlakId?" "+d.atFlakId:""),d.atFlakId||"","flak"):"");
      });
    }
    if(d.pioneerCompany) separate.push(main(field44?"cyclePioneer44":"engineer","Pioneer Company "+value("pioneer"),num(value("pioneer")),"engineer"));
    else battalion(value("pioneer"),"Pioneer Battalion","engineer",co=>{
      const numbers=d.pioneerNumbers||(field44?.volks?[1,2]:!y43&&id==="79id"?[1,2,3,4]:[1,2,3]);
      const body=numbers.map(i=>{
        if(type45)return numbered(co,i===1?"pioneer45":"cyclePioneer45",i,i===1?"Pioneer Company":"Bicycle Pioneer Company","engineer");
        if(field44&&(i===1||field44.volks))return numbered(co,"cyclePioneer44",i,"Bicycle Pioneer Company","engineer");
        const armored=pz&&!d.africaRifle&&i===1;
        const motorized=mobile||type==="inf"&&i===(!y43&&id==="79id"?4:3);
        return numbered(co,armored?"carrierEng":motorized?"engineerMotor":"engineer",i,
          (armored?"Armored ":motorized?"Motorized ":"")+"Pioneer Company","engineer");
      }).join("");
      return body+(d.bridgeK?co("bridgeTrain","Bridge Column K "+d.bridgeK,d.bridgeK,"engineer",""):"")+
        (air?"":co("engineerTrain","Light Pioneer Column","","transport",""));
    });
    if(d.signalCompany) separate.push(main("liaison","Signal Company "+value("signal"),num(value("signal")),"signals"));
    else battalion(value("signal"),"Signals Battalion","signals",co=>
      co("wire","Telephone Company",1,"signals")+co("radio","Radio Company",2,"signals")+co("signalTrain",type45?"Signal Supply Platoon":"Signal Column","","transport",type45?"platoon":""));
    if(d.field) battalion(value("field"),"Field Replacement Battalion","infantry",co=>
      (type45?co("supply","Supply Company","","supply"):"")+
      many(d.fieldCompanies??(type45||field44?.volks?5:3),j=>numbered(co,type45?"replacement45":"replacement",j,"Replacement Company","infantry")));
    add("support","Combat support","Divisional battalions and companies",d.schnell?"Schnelle Abteilung · Combined bicycle and antitank elements":d.german,
      cols(units.join(""))+(separate.length?row("Independent companies and platoons",separate.join("")):""));
  }

  function services(){
    if(!svc||d.staffOnly||d.fortressBns&&!d.reg.length)return;
    if(type45)return field44.services();
    const name=titleFor(svc,"Divisional Supply Troops"),co=diagramFor(name,num(svc));
    if(security){
      add("services","Supply",name,d.german,row("Supply command",co("unitHQ","Supply Headquarters","HQ","hq","")));
      return;
    }
    const small=wave===15||id==="416id"||d.fortress;
    const foot=!mobile&&!small;
    const transport=co("unitHQ","Supply Headquarters","HQ","hq","")+
      co("transport","Motor Transport Column","","transport","")+
      (foot?co("horseTransport","Horse Transport Column","","transport","")+co("lightColumn","Light Supply Column","","transport",""):"")+
      (small?"":co("fuel","Fuel Column","","transport","")+co("maintenance","Workshop Company","","maintenance"))+
      co("supply","Supply Company","","supply");
    const medical=(foot?co("medical","Medical Company","","medical"):"")+
      co("medicalMotor","Motorized Medical Company","","medical")+
      co("ambulanceColumn","Ambulance Column","","medical","")+
      (mobile?"":co("vet","Veterinary Company","","vet"));
    const other=co("admin","Commissary Office","","support","")+
      (small?"":co("bakery","Bakery Company","","supply")+co("butcher","Butchery Platoon","","supply","platoon")+
       co("police","Military Police Platoon","","police","platoon"))+co("post","Field Post Office","","post","");
    add("services","Services",name,"Representative units by function · Repeated columns appear once",
      row("Transport and maintenance",transport)+row("Medical support",medical)+row("Administration and provisions",other));
  }

  function duties(name){
    if(y44){
      if(name==="Antitank Company 191")return ["at","atBattery44"];
      if(name==="Mountain Flak Company 191")return ["flak","lightFlak44"];
      if(/Eastern (Battalion|Regiment)|Fortress Cadre Company/.test(name))return ["infantry","rifleLight"];
      if(name==="Cossack Battalion 570")return ["recon","cossack43"];
    }
    if(y43){
      if(/Panzergrenadier|Motorized (?:Infantry|Grenadier)/.test(name))return ["motor","motor42"];
      if(/Mortar/.test(name))return ["mortar","mortar43"];
      if(/Machine Gun/.test(name))return ["mg","mg"];
      if(/Rocket Launcher/.test(name))return ["arty","nebel42"];
      if(/Observation/.test(name))return ["arty","observer"];
      if(/Mountain Infantry/.test(name))return ["mountain","mountainRifle"];
      if(/Battle Group/.test(name))return ["infantry","training"];
      if(/Armored Reconnaissance/.test(name))return ["recon","scout42"];
    }

    if(/antitank/i.test(name))return ["at",y44?"atGun44":"at"];
    if(/Flak|Antiaircraft|Searchlight/i.test(name))return ["flak",/Searchlight/.test(name)?"search42":"flakLight"];
    if(/Tank|Panzer/.test(name)&&!name.includes("Engineer"))return ["tank","tankExample42"];
    if(/Assault Gun/.test(name))return ["arty","assault"];
    if(/Heavy Infantry Gun/.test(name))return ["arty",/Self-Propelled/.test(name)?"spInfGun":"pzGun"];
    if(/Infantry Gun/.test(name))return ["arty","infGun"];
    if(/Artillery|Battery/.test(name))return ["arty",/Motorized/.test(name)?"motorLight":"fieldGuns"];
    if(/Mounted|Cavalry/.test(name))return ["recon","mounted"];
    if(/Bicycle|Reconnaissance/.test(name))return ["recon","reconCycle"];
    if(/Motorcycle/.test(name))return ["motor","cycle42"];
    if(/Engineer|Pioneer|Construction/.test(name))return ["engineer","engineer"];
    if(/Signal|Radio/.test(name))return ["signals","liaison"];
    if(/Ambulance|Medical|Convalescent/.test(name))return ["medical",name.includes("Ambulance")?"ambulance":"medical"];
    if(/Guard|Landesschützen/.test(name))return ["guard","guardCo"];
    if(/Police/.test(name))return ["police","police"];
    if(/Supply/.test(name))return ["supply","supply"];
    if(/Horse/.test(name))return ["transport","horseTransport"];
    if(/Transport|Column/.test(name))return ["transport","transport"];
    if(/Field Post/.test(name))return ["post","post"];
    if(/Workshop|Maintenance/.test(name))return ["maintenance","repairPlatoon"];
    if(/Commissary|Administration/.test(name))return ["support","admin"];
    if(/Infantry|Grenadier|Rifle|Training/.test(name))return [branch(name),training||reserve||cadre?"training":"inf42"];
    return [branch(name),"staffGroup"];
  }
  function attachments(){
    const body=(d.extra||[]).map(title=>{
      const [kind,key]=duties(title),no=num(title),co=diagramFor(title,no);
      const grade=/Platoon/.test(title)?"platoon":/Battery|Company|Squadron/.test(title)?"company":"";
      const unit=/Regiment/.test(title)?3:/Battalion/.test(title)?2:1;
      const example=key!=="staffGroup"&&!grade&&unit>1&&!(y43&&title.endsWith(" HQ"));
      const role=kind==="arty"||kind==="flak"?"Battery":kind==="recon"?"Squadron":"Company";
      const batteries=d.batteryExtras?.[title];
      const chart=batteries?support("Battalion",co)+many(batteries,j=>numbered(co,key,j,"Battery","arty")):
        unit>1?support(unit===2?"Battalion":"Regimental",co)+
        (example?co(key,role+" example","",kind):""):co(key,title,no,kind,grade);
      return column(title,d.german,kind,no,number,chart,unit);
    }).join("");
    add("assigned","Other units","Other assigned units",d.rosterDate?"Assignment list · "+d.rosterDate:d.german,cols(body));
  }

  function camps(){
    addRef("local:162","George Nafziger · Organization German 162nd Infantry Division, October 1942. German Army High Command records, T-78, roll 460.");
    add("camp-hq","Training staff","Training staff and supply",d.german,row("Headquarters elements",
      main("staffGroup","Turkish Staff Company","HQ","hq")+main("liaison","Motorized Signal Platoon","","signals","platoon")+
      main("staffGroup","Turkish Propaganda Company","","support")+main("supply","Supply Platoon","","supply","platoon")+
      main("transport","Motor Supply Column","","transport","")+main("repairPlatoon","Maintenance Platoon","","maintenance","platoon")));
    d.reg.forEach((title,index)=>{
      const co=diagramFor(title,number);
      const first=diagramFor("I · "+title,"I"),second=diagramFor("II · "+title,"II");
      const body=index<2?row("Camp personnel",many(2,j=>numbered(co,"cadre42",j,"Cadre Company","infantry"))+
        co("engineer","Construction Company","","engineer")):
        cols(column("1st Battalion",title,"infantry","I","",first("staffGroup","Staff Company","HQ","hq")+
          first("liaison","Signal Platoon","","signals","platoon")+first("lightAT","Antitank Platoon","","at","platoon")+
          first("regEngineer","Pioneer Platoon","","engineer","platoon")+
          many(3,j=>numbered(first,"legion42",j,"Rifle Company","infantry"))+numbered(first,"mg",4,"Heavy Company","mg"))+
        column("2nd Battalion",title,"engineer","II","",many(3,j=>numbered(second,"construction42",j,"Construction Company","engineer"))));
      add("reg-"+index,title,title,d.german,body,icon(title,"infantry","",number,3));
    });
  }
  function administrative(){
    if(!y43&&id==="162id") return camps();
    if(type==="lwfield") return (y45?DELuftwaffe45:y44?DELuftwaffe44:y43?DELuftwaffe43:DELuftwaffe42)(d,add);
    if(home){
      const date=d.rosterDate?"Earlier assignments · "+d.rosterDate:d.date;
      const regs=(d.guardGroups?[]:d.guardRegiments).map(i=>{
        const title="Landesschützen Regiment "+i;
        return column(title,date,"guard",i,number,support("Regimental",diagramFor(title,i)),3);
      });
      add("regiments","Regimental HQs","Guard regimental headquarters",date,cols(regs.join("")));
      function guardBattalion([i,count],parent){
        const title="Landesschützen Battalion "+i,co=diagramFor(title,i);
        return column(title,count?date:"Company count unreported","guard",i,parent,headquarters(co,"guardHQ")+
          (count?many(count,j=>numbered(co,"guardCo",j,"Guard Company","guard")):co("guardDetail","Guard company example","","guard")));
      }
      for(const [reg,units] of d.guardGroups||[]){
        const name="Landesschützen Regiment "+reg;
        add("guard-"+reg,"Regt "+reg,name,date,cols(units.map(b=>guardBattalion(b,reg)).join(""))+
          row("Regimental troops",support("Regimental",diagramFor(name,reg))),icon(name,"guard",reg,number,3));
      }
      if(d.sectors){
        const sectors=d.sectors.map(({id,name,place,count})=>{
          const co=diagramFor(name,id);
          return column(name,place,"guard",id,"XVIII",headquarters(co,"guardHQ")+
            many(count,j=>numbered(co,"guardCo",j,"Border Guard Company","guard"))+
            (id==="F"?[602,937].map(b=>co("guardCo","Guard Company 1/"+b,"1","guard")).join(""):""));
        });
        add("border","Border guard","Border guard subsectors",date,cols(sectors.join("")));
      }
      const bns=d.guard.map(b=>guardBattalion(b,number));
      add("guards","Battalions","Territorial guard battalions",date,cols(bns.join("")));
    }
    if(d.flak&&!d.mobile43){
      const regs=d.reg.map(title=>{
        const co=diagramFor(title,num(title));
        const batteries=title.startsWith("Searchlight")?co("search42","Searchlight battery example","","flak"):
          co("flakHeavy","Heavy battery example","","flak")+co("flakLight","Light battery example","","flak");
        return column(title,"Luftwaffe","flak",num(title),number,support("Regimental",co)+batteries,3);
      });
      add("flak","Regiments","Air defense regiments","Representative batteries · Local assignments varied",cols(regs.join("")));
    }
    if(!training&&!reserve&&!cadre)return;
    d.reg.forEach((reg,index)=>{
      const [kind,key]=d.emergency?["infantry","alarm45"]:duties(reg);
      const no=num(reg),staff=diagramFor(reg,no);
      const solo=reg.includes("Battalion");
      const children=d.children?.[index]||[];
      const battalions=children.map((b,i)=>{
        const name=d.emergency?(b.startsWith("V")?"Volkssturm Battalion ":"Alarm Battalion ")+b:
          (id==="nr487"&&b==="II/482"?"Jäger Replacement Battalion ":reg.replace(/(?:Regiment|Battle Group).*/,"Battalion "))+b;
        const co=diagramFor(name,num(b));
        const set=d.companySets?.[index]?.[i];
        const example=d.emergency?"Rifle company example":kind==="arty"?"Training battery example":"Training company example";
        return column(name,reg,kind,y43?b:num(b),no,headquarters(co,"staffGroup")+
          (set?set.map(j=>numbered(co,key,j,"Training Company",kind)).join(""):co(key,example,"",kind)));
      }).join("");
      let headquartersRow=support(solo?"Battalion":"Regimental",staff);
      if(!y43&&id==="nr160") headquartersRow+=staff("lightIG","Infantry Gun Replacement Company "+no,no,"arty")+
        staff("liaison","Signal Replacement Company "+no,no,"signals")+staff("at","Antitank Replacement Company "+no,no,"at");
      const batteries=d.batterySets?.[index];
      const example=batteries?many(batteries,j=>numbered(staff,key,j,"Training Battery","arty")):
        children.length||key==="staffGroup"?"":staff(key,kind==="arty"?"Training battery example":"Training company example","",kind);
      const name=solo?"Battalion":children.length?"Regimental staff":"Staff and training example";
      add("reg-"+index,(solo?"Bn ":"Regt ")+(no||index+1),reg,d.companySets?.[index]?d.date:d.rosterDate?"Earlier list · "+d.rosterDate+(y45&&d.childrenDate?" · Battalions from "+d.childrenDate:""):
        children.length?(d.childrenDate?"Battalion list · "+d.childrenDate:"Identified battalions"):solo?d.german:"Subordinate battalion numbers unconfirmed",
        cols(battalions)+row(name,headquartersRow+example),icon(reg,kind,no,number,solo?2:3));
    });
  }

  if(id==="18art") return DEArtillery43(ctx);
  if(d.coverOnly||y43&&d.planned&&(type==="inf"||type==="fieldTraining")){
    const units=d.reg.map(reg=>{
      const title=named(reg,"Grenadier Regiment");
      return column(title,d.coverOnly?"Cover designation":"Planned formation","infantry",num(reg),number,"",3);
    });
    add("plan",d.coverOnly?"Cover names":"Planned units",d.coverOnly?"Regimental cover names":"Projected regiments",d.german,cols(units.join("")));
    return;
  }
  if(admin) administrative();
  else if(d.special44||d.special45) (y45?DEField45:DEField44)(d,add);
  else if(!d.staffOnly){
    if(d.mobile44) DETanks44(d,add);
    else if(d.mobile43) DETanks43(d,add);
    else if(!y43) DETanks42(d,add);
    if(d.mobile44) DERifle44(d,add);
    else if(id==="1kos") DEHorse43(d,add);
    else (d.reg||[]).forEach(rifleRegiment);
    if(d.attachedParachute)DEParachuteRegiment44(d,add,d.attachedParachute,true);
    if(d.fortressBns){
      const bns=d.fortressBns.map(i=>{
        const title="Fortress Infantry Battalion "+i,co=diagramFor(title,i);
        return column(title,d.german,"infantry",i,number,headquarters(co,"staffGroup")+
          co("rifleLight","Fortress company example","","infantry"));
      });
      add("fortress","Fortress battalions","Independent fortress battalions","Coastal defense",cols(bns.join("")));
    }
    if(d.mobile44) DEMobileSupport44(d,add);
    else if(d.mobile43) DEMobileSupport43(d,add);
    else {
      artillery();
      combatSupport();
    }
    if(security) (y45?DESecurity45:y44?DESecurity44:y43?DESecurity43:DESecurity42)(d,add);
  }
  if(d.auxiliary) (y45?DEAuxiliary45:y44?DEAuxiliary44:y43?DEAuxiliary43:DEAuxiliary42)(d,add);
  attachments();
  if(!d.planned) add("command","Division HQ","Division headquarters",d.german,
    '<div class="tiles">'+main(home?"district":admin||d.staffOnly?"staffGroup":"hq","Division HQ","HQ","hq","")+
    (admin||d.staffOnly||d.fortressBns||security?"":main("mapping","Mapping Detachment","","support",""))+"</div>");
  if(!admin)services();
});
