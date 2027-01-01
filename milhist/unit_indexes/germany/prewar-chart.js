"use strict";
DEEarlyChart(({
  d,ord,type,id,n,number,pz,mot,mobile,horse,mountain,air,row,column,diagramFor,icon,many,
  num,cols,add,numbered,headquarters,main,notes,relatedYears,addRef,base
})=>{
  const {year,chartLink,peacetime}=DEIndex;
  const y=Number(year), foot=type==="inf"||mot, light=type==="mobileLight";
  const romans=["I","II","III","IV","V","VI"];
  const index=(ref,fallback=0)=>{
    const i=romans.indexOf(String(ref).split("/")[0]);
    return i<0?fallback:i;
  };
  const label=(v,title)=>typeof v==="number"?title+" "+v:v;
  const titleFor=(u)=>u.title||ord(u.n)+(u.type==="mot"?" Motorized Infantry":u.type==="panzer"?" Panzer":
    u.type==="mountain"?" Mountain":u.type==="cavalry"?" Cavalry":u.type==="mobileLight"?" Light":" Infantry")+" Division";
  const hq=co=>headquarters(co,mobile?"motorHQ":"battalionHQ");
  const link=(year,unit,title,hash="")=>`<a href="${chartLink(year,unit)}${hash}">${title}</a>`;
  const refPage=(page,name)=>addRef("https://www.bundesarchiv.de/assets/bundesarchiv/de/Publikationen/BArch/Publikation_Schriften_Formationsgeschichte_Wehrmacht.pdf#page="+page,
    "Georg Tessin · "+name+" · PDF page "+page);
  const infantryCamp=y===1933&&foot;
  const cover=y===1934&&foot;
  const later=y>=1937;
  const east=foot&&n===1;
  const station=(site)=>site?" · "+site:"";
  const short=(v)=>typeof v==="number"?v:String(v||"").split(" ").at(-1).slice(0,4);
  function continuity(){
    const changes=[[1933,"3kav","weimar"],[1934,"weimar","1pz"],[1937,"1ltbrig","1lt"],[1937,"gebbrig","1geb"]];
    for(const target of [y-1,y+1]){
      if(target<1933)continue;
      if(target===1939){
        const follow={kuestrin:"50id",trier:"trier"};
        const next=follow[id]||(!d.flak&&(!d.brigade||id==="1kavbrig")?id:null);
        if(next)relatedYears.push(link(1939,next,"September 1939 · "+(id==="kuestrin"?"50th Infantry Division":d.title)));
        continue;
      }
      const list=peacetime(target);
      const peers=list.filter(u=>{
        if(foot&&y===1933)return u.origins?.some(r=>d.reg.includes(r));
        if(cover&&target===1933)return u.type==="inf"&&u.reg.some(r=>d.origins.includes(r));
        if(foot&&n>0)return ["inf","mot"].includes(u.type)&&u.n===n;
        return u.id===id||changes.some(([when,from,to])=>target>y?
          when===y&&from===id&&to===u.id:when===target&&from===u.id&&to===id);
      });
      for(const peer of peers)relatedYears.push(link(target,peer.id,target+" · "+titleFor(peer)));
    }
  }
  function lineage(i,reg){
    if(infantryCamp){
      const links=[];
      for(const u of DEReichswehr[1934]){
        u.origins.forEach((origin,j)=>{
          if(origin===reg)links.push(link(1934,u.id,u.reg[j],"#reg-"+j));
        });
      }
      if(reg===14||reg===21)links.push(link(1934,"weimar","Motorized Infantry Regiment Meiningen","#reg-2"));
      return "Headquarters · "+d.regStations[i][0]+(links.length?" · 1934 → "+links.join(" · "):"");
    }
    if(cover){
      const source=d.origins[i];
      const prev=source?link(1933,Math.ceil(source/3)+"id","1933 · Infantry Regiment "+source,"#reg-"+((source-1)%3)):"New regiment";
      return prev+" · Internal number "+d.regNumbers[i];
    }
    return d.regBrigades?.[reg]|| (d.rifleBrigade?"Rifle Brigade "+d.rifleBrigade:d.german);
  }

  function tanks(t){
    const {reg,bns,independent}=t;
    const title=t.title||label(reg,independent?"Panzer Battalion":"Panzer Regiment");
    const body=many(bns,(i,r)=>{
      const ref=t.bnNames?.[i-1]||(independent?String(reg):r+"/"+reg);
      const name=independent?title:"Panzer Battalion "+ref;
      const co=diagramFor(name,ref);
      const model=y<1937?"rwLightTank":t.kit==="pzII"?"rwTank38":"rwTank37";
      const start=independent?0:index(ref,i-1)*4;
      const units=many(t.light,j=>numbered(co,model,start+j,"Light Panzer Company","tank"));
      return column(name,title,"tank",ref.split("/")[0],ref.split("/")[1]||number,hq(co)+units);
    });
    const staff=independent?"":row("Regimental staff",diagramFor(title,reg)("motorHQ","Regimental HQ","HQ","hq",""));
    add("armor-"+reg,"Panzer "+reg,title,d.tankBrigade?"Panzer Brigade "+d.tankBrigade:d.german,
      cols(body)+staff,independent?"":icon(title,"tank",reg,number,3));
  }
  function mobileCompanies(co,layout,start){
    const heavy=layout.includes("H")&&!layout.includes("G");
    const kinds={
      M:[!later?"rwTruckRifle":heavy?"rifle18H":pz&&n<=3?"rifle9":"rifle18","Motorized Rifle","motor"],
      C:[!later?"rwCycle":heavy?"cycle18H":pz&&n<=3?"cycle9":"cycle18","Motorcycle","motor"],
      G:[later?"truckMG":"rwMotorMG","Machine Gun","mg"],
      H:[heavy?"truckHeavy":"mobileSupport","Heavy","support"]
    };
    return [...layout].map((k,i)=>{
      const [model,name,kind]=kinds[k];
      return numbered(co,model,start+i+1,name+" Company",kind);
    }).join("");
  }
  function squadrons(co,layout,start=0){
    const kinds={
      R:[y<=1935?"rwHorse":"regMount39","Mounted","recon"],T:["rwTraining","Training","recon"],
      B:["rwBike","Bicycle","recon"],G:["mountedHeavy","Machine Gun","mg"],
      H:["horseHeavy39","Heavy","support"],M:["riderSupport39","Motorized Heavy","support"],
      A:["liaison","Signal","signals"],P:["at","Antitank","at"]
    };
    return [...layout].map((k,i)=>{
      const [model,title,kind]=kinds[k];
      return numbered(co,model,start+i+1,y===1933&&i===5?"Divisional Cavalry Squadron":title+" Squadron",kind);
    }).join("");
  }
  function rifleCompanies(co,bn,ref){
    const alpine=mountain||infantryCamp&&ref==="III/19";
    const start=bn*(alpine&&y===1938?5:4);
    if(d.border)return many(d.rifleCompanies,i=>numbered(co,"rwBorder",i,"Border Company","infantry"));
    const kind=alpine?"mountain":air?"airborne":mot?"motor":"infantry";
    const name=alpine?"Mountain Rifle":air?"Parachute":mot?"Motorized Rifle":"Rifle";
    const model=air?"parachute":!later?"rwRifle":mot?"rifle9":alpine?"geb40":east?"rifleBO39":"rifleB39";
    const body=many(3,i=>numbered(co,model,start+i,name+" Company",kind));
    if(alpine&&y===1938)return body+numbered(co,"gebGuns",start+4,"Heavy Company","support")+
      numbered(co,"gebMG",start+5,"Staff Company","mg");
    if(air)return body+numbered(co,"mgA39",4,"Machine Gun Company","mg");
    // A fourth battalion used the numbers following the regimental companies.
    if(bn===3&&!alpine)return many(3,i=>numbered(co,model,i+14,name+" Company",kind))+
      numbered(co,!later?"rwMG":"mgB39",18,"Machine Gun Company","mg");
    return body+numbered(co,!later?"rwMG":mot?"truckMG":"mgB39",start+4,"Machine Gun Company","mg");
  }
  function regimentalStaff(reg,title,code){
    if(d.noRegHQ?.includes(reg)||air)return "";
    const co=diagramFor(title,code);
    let units=co(mobile?"motorHQ":"staff","Regimental HQ","HQ","hq","");
    if(d.border)return units;
    if(horse){
      if(y===1933)units+=co("signals","Signals Platoon","","signals","platoon")+
        co("rwHorseMG","Machine Gun Platoon","","mg","platoon")+co("rwHorseMortar","Mortar Platoon","","mortar","platoon")+
        co("cavalryAT","Antitank Platoon","","at","platoon");
      return units;
    }
    if(pz||light)return units+(d.regIG?co("motorIG39","Infantry Gun Company","","arty"):"");
    units+=co("signals",y<=1934?"Signals Detachment":"Signals Platoon","","signals",y<=1934?"":"platoon");
    if(mountain){
      if(d.regMG)units+=numbered(co,"rwMG",13,"Machine Gun Company","mg");
      if(d.regAT)units+=numbered(co,"regAT39",y===1938?16:14,"Antitank Company","at");
      for(const i of d.trainingCompanies||[])units+=numbered(co,"rwTraining",i,"Supplementary Company","mountain");
      return units;
    }
    if(later&&!mot)units+=co("cavalry","Mounted Platoon","","recon","platoon");
    units+=y<=1935?numbered(co,"rwMortars",13,"Trench Mortar Company","mortar"):
      numbered(co,mot?"motorIG39":"infGun",13,"Infantry Gun Company","arty");
    if(y>=1935)units+=numbered(co,"regAT39",14,"Antitank Company","at");
    return units;
  }
  function trainingBattalion(title,code,j,count,stationName){
    const full=(count>1?romans[j-1]+" ":"")+(y<=1934?"Training":"Supplementary")+" Battalion";
    const name=full+" · "+title,co=diagramFor(name,(y<=1934?"A":"E")+"/"+code);
    let body=headquarters(co,"staffGroup");
    if(infantryCamp)body+=many(2,i=>numbered(co,"rwTraining",13+i,"Recruit Company","infantry"))+
      numbered(co,"rwNCO",16,"NCO Candidate Company","infantry");
    else if(cover)body+=many(3,i=>numbered(co,"rwRifle",i,"Rifle Company","infantry"))+
      numbered(co,"rwMG",4,"Machine Gun Company","mg");
    else if(y===1936)body+=many(2,i=>numbered(co,"rwTraining",14+i,"Training Company","infantry"))+
      numbered(co,"infGun",17,"Infantry Gun Training Company","arty");
    else body+=co("rwTraining","Training Company · Example","","infantry");
    return column(full,title+station(stationName),"infantry",y<=1934?"A":"E",code,body);
  }
  function regiment(reg,i){
    const layout=d.rifleLayout?.[reg],horseLayout=d.squadronLayout?.[reg];
    const tag=horse?"Mounted":mountain?"Mountain Infantry":air?"Parachute":mot?"Motorized Infantry":pz||light&&n===1?"Rifle":
      light?"Motorized Cavalry":d.border?"Border Infantry":"Infantry";
    const title=air?"Parachute and air landing battalions":d.regLabels?.[reg]||label(reg,tag+" Regiment");
    const kind=horse?"recon":mountain?"mountain":air?"airborne":mobile?"motor":"infantry";
    const code=d.regNumbers?.[i]||short(reg);
    const alone=d.noRegHQ?.includes(reg);
    let body="";
    if(typeof horseLayout==="string")body=row("Regimental squadrons",squadrons(diagramFor(title,code),horseLayout));
    else{
      const count=layout?.length??horseLayout?.length??(Array.isArray(d.battalions)?d.battalions[i]:d.battalions);
      let bns=many(count,(j,r)=>{
        const ref=d.battalionNames?.[i]?.[j-1]||(cover?r:r+"/"+code);
        const [left,right]=ref.split("/");
        const detached=air&&ref.includes(" ");
        const numIndex=index(ref,air?0:j-1);
        const alpine=infantryCamp&&ref==="III/19";
        const parent=detached?ref:air?"Parachute Battalion "+ref:
          (alpine?"Mountain ":"")+"Battalion "+ref+(cover?" · "+title.replace("Infantry Regiment ",""):"");
        const desc=detached?"Attached battalion":air?"Parachute Regiment 1":title+station(d.regStations?.[i]?.[j]);
        const co=diagramFor(parent,detached?"":ref);
        const offset=(layout||horseLayout)?.slice(0,j-1).join("").length||0;
        const companies=layout?mobileCompanies(co,layout[j-1],offset):horseLayout?squadrons(co,horseLayout[j-1],offset):
          rifleCompanies(co,numIndex,ref);
        return column(parent,desc,alpine?"mountain":kind,detached?"":left,detached?number:right||code,hq(co)+companies);
      });
      const train=d.trainingBns?.[i]||d.supplementary?.[i]||0;
      bns+=many(train,j=>trainingBattalion(title,code,j,train,d.regStations?.[i]?.[4]));
      body=cols(bns);
    }
    let other=regimentalStaff(reg,title,code);
    const specialists=d.regSupplementary?.[reg]||"";
    const roles={J:["infGun","Infantry Gun","arty"],P:["regAT39","Antitank","at"],N:["liaison","Signal","signals"]};
    for(const [k,letter] of [...specialists].entries()){
      const [model,name,branch]=roles[letter];
      other+=numbered(diagramFor(title,code),model,15+k,"Supplementary "+name+" Company",branch);
    }
    if(other)body+=row("Regimental headquarters and troops",other);
    add("reg-"+i,air?"Battalions":cover?reg.replace("Infantry Regiment ",""):"Regt "+code,title,lineage(i,reg),
      body,alone?"":icon(title,kind,code,number,3));
  }

  function artillery(){
    if(!d.art)return;
    const solo=d.artKind==="battalion",mounted=horse&&!d.motorArt;
    const name=mounted?"Horse Artillery":mountain?"Mountain Artillery":"Artillery";
    const title=solo?name+" Battalion "+d.art:label(d.art,name+" Regiment");
    const refs=d.artBattalionNames||Array.from({length:d.batteries||1},(_,i)=>solo?String(d.art):romans[i]+"/"+d.art);
    if(!d.artBattalionNames&&d.heavy)refs.push(d.heavy);
    const bns=refs.map((ref,i)=>{
      const [left,right]=String(ref).split("/");
      const heavy=d.heavyBattalion||i>=d.batteries||d.heavy===ref;
      const motor=mobile||d.motorArt||heavy&&(cover?left==="V":left==="II"&&!mountain);
      const alpine=mountain&&i<d.mountainBns;
      const group=solo?title:name+" Battalion "+ref;
      const co=diagramFor(group,ref);
      const count=d.gunBatteries?.[i]??(y<=1936?(y===1936&&d.batteries===2&&!heavy?3:2):3);
      const body=headquarters(co,motor?"motorHQ":"staffBattery")+many(count,j=>{
        const no=d.batteryNumbers?.[i]?.[j-1]??(index(ref)*3+j);
        const highland=alpine||infantryCamp&&n===7&&[4,6].includes(no);
        const long=d.border&&heavy&&j===3;
        const model=highland?"mountainGuns":long?"motorLong":mounted?"rwField":
          infantryCamp?j===3?"rwHowitzer":"rwField":cover?heavy?motor?"rwMotor34":"rwHeavy34":"rwLight34":
          heavy?motor?"motorHeavy":"heavyGuns":motor?"motorLight":"fieldGuns";
        const role=highland?"Mountain":long?"10 cm gun":mounted?"Horse artillery":
          infantryCamp?j===3?"Light howitzer":"Field gun":heavy?"Heavy":"Light";
        return co(model,ord(no)+" Battery · "+role,no,"arty");
      });
      const line=(count?(motor?"Motorized":mounted?"Horse artillery":heavy?"Heavy artillery":highlandLabel(alpine)):"Staff only")+
        station(d.artStations?.[i+1]);
      return column(group,line,"arty",left,right||short(d.art),body);
    }).join("");
    const staffs=solo||d.noArtHQ?"":row("Regimental troops",diagramFor(title,short(d.art))("artyHQ","Regimental HQ","HQ","hq","")+
      (infantryCamp?main("rwField","Training Battery","","arty"):""));
    add("artillery","Artillery",title,infantryCamp?"Headquarters · "+d.artStations[0]:d.german,cols(bns)+staffs,
      solo||d.noArtHQ?"":icon(title,"arty",short(d.art),number,3));
  }
  function highlandLabel(alpine){return alpine?"Mountain artillery":"Light artillery"}
  function flakGroup(title,reg){
    const [name,place]=title.split(" · ");
    const ref=name.replace("Flak Battalion ","").replace("Light ","");
    const light=name.includes("Light Flak"),search=name.startsWith("III/");
    const co=diagramFor(name,ref);
    let body=headquarters(co,"staffGroup");
    if(light){
      body+=many(4,j=>numbered(co,"flakLight",j,j===1?"Battery · 3.7 cm":j===4?"Supplementary Light Battery":"Battery · 2 cm","flak"));
    }else if(search)body+=many(3,j=>numbered(co,"rwSearch",10+j,"Searchlight Battery","flak"));
    else if(/^II?\//.test(ref)){
      body+=many(5,j=>numbered(co,j<=3?"flakHeavy":"flakLight",index(ref)*5+j,j<=3?"Battery · 8.8 cm":"Battery · 2 cm","flak"));
    }
    return column((name.includes("Battalion")?"":"Flak Battalion ")+name,place||reg,"flak",
      ref.includes("/")?ref.split("/")[0]:num(ref),ref.split("/")[1]||num(reg),body);
  }
  function flakRegiment(title,i){
    let body="";
    const staff=diagramFor(title,num(title));
    let attached=staff("staffGroup","Regimental HQ","HQ","hq","");
    for(const name of d.children[i]){
      if(name.startsWith("Heavy cadre"))attached+=staff("flakHeavy",name,"","flak");
      else body+=flakGroup(name,title);
    }
    add("reg-"+i,"Flak "+(num(title)||i+1),title,d.german,cols(body)+row("Regimental troops",attached),
      icon(title,"flak",num(title),number,3));
  }
  function reconnaissance(){
    const parts=d.reconBns||(!d.recon?[]:d.reconRegiment?d.reconLayout.map((_,i)=>romans[i]+"/"+d.recon):[d.recon]);
    const title=d.reconRegiment?"Reconnaissance Regiment "+d.recon:"Reconnaissance";
    const bns=parts.map((part,i)=>{
      const name=label(part,"Reconnaissance Battalion");
      const text=d.reconRegiment?"Reconnaissance Battalion "+part:name;
      const co=diagramFor(text,part);
      let body=hq(co);
      if(foot&&!mobile){
        body+=co("reconHorse","Mounted Squadron",1,"recon")+co("reconBike39","Bicycle Squadron",2,"recon");
      }else{
        const layout=d.reconLayout?.[i]||d.reconLayout?.[0]||(mot?"BC":"BBCS");
        const offset=d.reconRegiment?d.reconLayout.slice(0,i).join("").length:0;
        const map={B:["scoutCar","Armored Car"],C:[later?"cycle9":"rwCycle","Motorcycle"],H:["truckHeavy","Heavy"],S:["mobileSupport","Heavy"]};
        body+=[...layout].map((letter,j)=>{
          const [key,role]=map[letter];
          return numbered(co,key,offset+j+1,role+(y<1938?" Company":" Squadron"),"recon");
        }).join("");
      }
      const [l,r]=String(part).split("/");
      return column(text,title,"recon",l,r||number,body);
    });
    if(d.bicycle)bns.push(column("Bicycle Battalion "+d.bicycle,d.german,"recon",d.bicycle,number,
      hq(diagramFor("Bicycle Battalion "+d.bicycle,d.bicycle))+squadrons(diagramFor("Bicycle Battalion "+d.bicycle,d.bicycle),d.bicycleLayout)));
    const staff=d.reconRegiment?row("Regimental troops",diagramFor(title,d.recon)("motorHQ","Regimental HQ","HQ","hq","")):"";
    add("recon","Reconnaissance",title,d.german,cols(bns.join(""))+staff,d.reconRegiment?icon(title,"recon",d.recon,number,3):"");
  }
  function support(){
    const bns=[],units=[];
    function bn(id,labelText,kind,make,place=""){
      if(!id)return;
      const text=label(id,labelText),ref=num(id);
      const co=diagramFor(text,ref);
      bns.push(column(text,place||d.german,kind,ref,number,hq(co)+make(co)));
    }
    const solo=(v,labelText,key,kind)=>units.push(main(key,label(v,labelText),num(v),kind));
    if(d.rifle)bn(d.rifle,"Motorcycle Battalion","motor",co=>mobileCompanies(co,d.cycleLayout||"CCCG",0));
    if(d.motorCompany)solo("Motor Company "+d.motorCompany,"","rwMotor","motor");
    const atList=[...(d.atBns||[]),...(d.at?[d.at]:[]),...(d.additionalAT||[])];
    for(const at of atList){
      bn(at,"Antitank Battalion","at",co=>many(d.atCompanies??(y<1936?2:3),i=>numbered(co,"at",i,"Antitank Company","at"))+
        (at===d.at?d.atSupplementary||[]:[]).map(i=>numbered(co,"at",i,"Supplementary Antitank Company","at")).join(""));
    }
    for(const no of d.mgBattalions||[]){
      const aa=no>=30;
      bn(no,"Machine Gun Battalion","mg",co=>many(3,i=>numbered(co,aa?"rwFlak":"rwMG16",i,aa?"Antiaircraft Company":"Machine Gun Company",aa?"flak":"mg"))+
        (later&&!aa?numbered(co,"at",4,"Antitank Company","at"):""));
    }
    if(d.pioneerCompany)solo(d.pioneer,"Pioneer Company","engineerMotor","engineer");
    else bn(d.pioneer,"Pioneer Battalion","engineer",co=>{
      const list=d.pioneerNumbers||Array.from({length:d.pioneerCompanies??3},(_,i)=>i+1);
      return list.map(i=>{
        const motor=mobile||d.pioneerMotor?.includes(i);
        return numbered(co,motor?"engineerMotor":"engineer",i,
          (d.pioneerSupplementary?.includes(i)?"Supplementary ":motor?"Motorized ":"")+"Pioneer Company","engineer");
      }).join("");
    },d.places?.pioneer);
    if(d.signalCompany)solo(d.signal,"Signal Company","liaison","signals");
    else bn(d.signal,"Signals Battalion","signals",co=>many(d.signalCompanies??2,i=>{
      const role=i===1?"Telephone":i===2?"Radio":"Signal";
      return numbered(co,i===1?mobile?"motorWire39":"wire":i===2?mobile?"motorRadio39":"radio":"liaison",i,role+" Company","signals");
    }),d.places?.signal);
    bn(d.observer,"Observation Battalion","arty",co=>co("survey39","Survey Battery",1,"arty")+
      co("sound39","Sound Ranging Battery",2,"arty")+co("flash39","Flash Spotting Battery",3,"arty"));
    for(const other of d.otherArtHQ||[])units.push(main("artyHQ","Artillery Regiment "+other+" HQ",other,"hq",""));
    for(const no of d.transport||[])bn(no,"Motor Transport Battalion","transport",co=>
      infantryCamp?many(3,i=>numbered(co,"rwMotor",i,"Motor Company","transport")):co("rwMotor","Transport Company · Example","","transport"),d.places?.motor);
    for(const no of d.horseTransport||[])bn(no,"Transport Battalion","transport",co=>
      co("rwTrain","Horse Transport Company · Example","","transport"),d.places?.horse);
    if(d.medical)bn(d.medical,"Medical Battalion","medical",co=>co("rwAid","Medical Detachment · Example","","medical",""),d.places?.medical);
    if(infantryCamp&&n===7)units.push(main("rwTrain","Mountain Transport Company 4/4","4","transport"));
    if(infantryCamp&&n===3){
      const co=diagramFor("Berlin Guard Regiment","B");
      add("guard","Berlin guard","Berlin Guard Regiment","Companies rotated in from the infantry regiments.",row("Guard companies",
        many(6,i=>numbered(co,"rwGuard",i,"Guard Company","infantry"))+co("rwMG","Machine Gun Company","","mg")+co("rwMortars","Mortar Company","","mortar")));
    }
    if(d.field)bn(d.field,"Field Replacement Battalion","infantry",co=>co("rwTraining","Training Company · Example","","infantry"));
    for(const extra of d.extra||[]){
      if(extra.includes("Flak Battalion")){bns.push(flakGroup(extra,d.title));continue}
      const [key,kind]=extra.includes("Balloon")?["rwBalloon","flak"]:extra.includes("Infantry Gun")?["infGun","arty"]:
        extra.includes("Medical")?["rwAid","medical"]:extra.includes("Signal")?["liaison","signals"]:
        extra.includes("Air Transport")?["flight","airborne"]:["staffGroup","hq"];
      units.push(main(key,extra,"",kind,/Company|Battery/.test(extra)?"company":""));
    }
    add("support","Support","Supporting units",d.german,cols(bns.join(""))+(units.length?row("Assigned units",units.join("")):""));
  }

  function sources(){
    if(infantryCamp){
      notes.push("The garrisons follow the last pre-expansion station list from the end of 1932. A regiment has three field battalions, a mortar company and a training battalion.");
    }
    if(cover){
      notes.push("The regiment names follow the public garrison designations. The numbers on their markers come from the internal list. The units called training battalions served as field battalions and provided cadres for the next expansion.");
      if(d.artBattalionNames.includes("V"))notes.push("V Battalion was a separate motorized artillery unit carried under the regiment’s designation.");
    }
    if(foot||mountain){
      refPage(y<=1934?38:y===1935?40:y===1936?41:44,"Infantry organization");
      if(y===1938||mountain)refPage(45,"Mountain and supplementary units");
      if(d.regSupplementary)refPage(46,"Supplementary specialist companies");
      if(d.mgBattalions)refPage(47,"Machine gun battalions");
      if(!later){
        addRef("https://www.lexikon-der-wehrmacht.de/Wehrmachtbis39/Reichwehr1932-R.htm","Lexikon der Wehrmacht · Infantry, artillery and garrisons before expansion");
        addRef("https://usiofindia.org/pdf/USI_Journal_Jul.pdf#page=131","United Service Institution of India · Military Notes, p. 412");
      }else if(foot&&!d.border&&!mot){
        const key="131b("+(east?"O":"R")+")";
        addRef(base+"39_organ_army/kstn_0"+key+".html","Leo Niehorster · Rifle company, KStN "+key+" of 1 October 1937");
        addRef(base+"39_organ_army/kstn_0151b.html","Leo Niehorster · Machine gun company, KStN 151b");
        notes.push("The rifle and machine gun companies use the October 1937 wartime tables to illustrate the structure of these peacetime battalions.");
      }
    }
    if(d.tanks){
      refPage(68,"Tank regiments and battalions");
      addRef("https://www.lexikon-der-wehrmacht.de/Gliederungen/Panzerregimenter/PR8-R.htm","Lexikon der Wehrmacht · Panzer Regiment 8 and vehicle issues");
      notes.push("Tank silhouettes illustrate training and equipment patterns. Tank issues differed from the establishment and changed during the year.");
    }
    if(horse)refPage(49,"Cavalry");
    if(d.flak){
      refPage(104,"Mixed, light and searchlight batteries");
      notes.push("Battery diagrams follow the November reorganization. For cadre batteries and fortress units, the chart stops at the last documented assignment.");
    }
    if(d.art)refPage([51,51,53,54,55,57][y-1933],"Artillery organization");
    if(d.at||d.atBns)refPage(70,"Antitank troops");
    if(d.recon||d.reconBns)refPage(72,"Reconnaissance units");
  }
  (d.tanks||[]).forEach(tanks);
  (d.reg||[]).forEach(d.flak?flakRegiment:regiment);
  artillery();
  reconnaissance();
  support();
  const echelon=d.brigade?"Brigade":d.flak||d.border?"Command":"Division";
  let command=main(mobile?"motorHQ":y<=1934?"staffGroup":"lightHQ39",echelon+" HQ","HQ","hq","");
  for(const [v,branch] of [[d.tankBrigade,"Panzer"],[d.rifleBrigade,"Rifle"]]){
    if(v)command+=main("motorHQ",branch+" Brigade "+v+" HQ",v,"hq","");
  }
  for(const title of new Set(Object.values(d.regBrigades||{})))command+=main("staffGroup",title+" HQ",num(title),"hq","");
  if(!(id==="4pzbrig"&&y===1937))add("command","Headquarters",echelon+" headquarters",d.german,`<div class="tiles">${command}</div>`);
  sources();
  continuity();
});
