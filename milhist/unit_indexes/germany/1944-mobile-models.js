"use strict";
// Mobile establishments for 1944. Vehicle profiles are drawn in side view.
// The company diagrams illustrate a table. A division's return takes priority.
(() => {
  const kit=DE41Kit,m=DE41Models.models;
  const path=d=>'<path d="'+d+'"/>';
  const wheels=(x,y,n,dx,r)=>Array.from({length:n},(_,i)=>
    '<circle cx="'+(x+dx*i)+'" cy="'+y+'" r="'+r+'"/>').join("");
  const tracks=(length,count,diameter)=>'<path fill-rule="evenodd" d="M2 61H'+length+'V80L'+(length-21)+' 105H26L2 83ZM8 67V80L28 99H'+(length-24)+'L'+(length-6)+' 78V67Z"/>'+
    wheels(16,75,2,length-31,12)+wheels(37,85,count,(length-74)/(count-1),diameter/2);
  kit.panther44=[258,106,path("M3 59L13 43H54L65 12H84V5H111V11H139L149 19H156V22H172V25H243V22H256V35H243V32H172V35H156V39H147V43H167L193 64H3Z")+tracks(193,8,31)];
  kit.jagd44=[247,106,path("M2 63L10 44H63L78 20H92V15H114V20H134L149 38H158L168 42H246V49H168L159 53H153L184 64Z")+tracks(184,8,24)];
  kit.kingTiger44=[269,106,path("M2 63L12 43H58L49 13H85V6H114V13H151L157 22H177V25H249V22H266V36H249V33H177V36H157V43H177L206 64Z")+tracks(206,9,30)];
  kit.carrierAA44=[183,98,path("M6 49L9 32H69L72 12H97L107 23 164 5 166 11 108 31V39L135 50 169 53 179 69H6Z")+
    '<path fill-rule="evenodd" d="M6 64H133L116 94H27L6 78ZM13 70V76L29 88H113L124 70Z"/>'+wheels(36,79,5,18,11)+wheels(161,79,1,0,17)];
  const group=(name,kit,men,examples=false)=>({name,kit,men,examples});
  const repeat=(n,title,...args)=>Array.from({length:n},(_,i)=>group(title+" "+(i+1),...args));
  const model=(key,note,...groups)=>m[key]={note,groups};
  for(const [name,key] of [["Panther","panther44"],["Panzer IV","pzIV"]]){
    for(const size of [5,4]){
      const n=2+size*3;
      model(key+"Co"+n,"The "+n+"-tank establishment has two headquarters tanks, three platoons of "+size+" and two spare crews. The 1 November 1944 table lists "+(n===17?102:87)+" personnel. The chart uses this arrangement as a comparison for earlier returns.",
        group("Company headquarters",{[key]:2,car:2},17),...repeat(3,name+" platoon",{[key]:size},size*5),group("Spare crews",{},10));
    }
  }
  model("jagd44","An illustrative ten-vehicle tank destroyer company with one headquarters vehicle and three platoons of three. The Jagdpanzer IV represents the class.",
    group("Company headquarters",{jagd44:1,radio:1},4),...repeat(3,"Tank destroyer platoon",{jagd44:3},12));
  model("remote44","Radio-control companies used control tanks or assault guns with unmanned demolition carriers. This diagram illustrates the manned control vehicles.",
    group("Company headquarters",{radio:2,car:2}),...repeat(3,"Control platoon",{stug:3},12));
  model("remote316","Company 316 had five Tiger IIs as well as assault guns. The vehicles here illustrate the manned component. The demolition carriers are omitted.",
    group("Company headquarters",{radio:2,car:2}),group("Heavy tanks",{kingTiger44:5},25),group("Control vehicles",{stug:3},12));
  model("armor44","The 1 July 1944 armored company table lists 190 men. A 21-man headquarters directs three rifle platoons of 38 and a 55-man heavy platoon. The 20 mm carriers serve in headquarters, the rifle platoons and the heavy platoon.",
    group("Company headquarters",{carrierAA44:1,carrier:2,car:2},21),...repeat(3,"Rifle platoon",{carrierAA44:1,carrier:3,mg:9},38,true),
    group("Heavy platoon",{carrier:1,carrierAA44:3,hmg:3,carrierMortar:2},55));
  model("motor44","The April motorized company table has eighteen light and four heavy machine guns and two 81 mm mortars. Personnel and trucks are illustrative.",
    group("Company headquarters",{car:1,radio:1},12),...repeat(3,"Rifle platoon",{mg:6,truck:3},30,true),
    group("Heavy weapons",{hmg:4,heavyMortar:2,truck:2},30));
  model("motorHeavy44","The Type 44 motorized battalion's heavy company groups six light antiaircraft guns with four heavy mortars. Figures illustrate crews.",
    group("Company headquarters",{car:1,radio:1},6),group("20 mm Flak platoon",{aa:6,truck:6},30),group("120 mm mortar platoon",{mortar120:4,mg:2,truck:4},24));
  model("earlierHeavy44","The preceding heavy company establishment assigned three 75 mm antitank guns and four 120 mm mortars. Figures illustrate crews.",
    group("Company headquarters",{car:1,radio:1},6),group("Antitank platoon",{pak40_44:3,tractor:3},18),group("Mortar platoon",{mortar120:4,truck:4},24));
  model("carrierHeavy44","The armored heavy company illustrates the 75 mm antitank, infantry gun and field gun groups. The field guns appear on halftrack mounts. Vehicles and crews illustrate roles.",
    group("Company headquarters",{carrier:1,radio:1}),group("Antitank platoon",{pak40_44:3,carrier:3},18),
    group("Infantry gun platoon",{infGun:2,carrier:2},12),group("Field gun battery",{carrierGun43:6},24));
  model("heavyIG44","The Type 44 motorized regiment had four towed 150 mm infantry guns. Transport and crews are illustrative.",
    group("Company headquarters",{car:1,radio:1}),...repeat(2,"Gun platoon",{heavyInfGun:2,mg:2,tractor:2},14));
  model("selfIG44","The Type 44 Panzer division allocated six self-propelled 150 mm infantry guns to each regiment. The profiles illustrate the weapon class.",
    group("Company headquarters",{carrier:1,radio:1}),...repeat(3,"Gun platoon",{sig33:2},8));
  model("at75_44","Three four-gun platoons illustrate a motorized antitank company armed with the 75 mm Pak 40.",
    group("Company headquarters",{car:1,radio:1}),...repeat(3,"Antitank platoon",{pak40_44:4,tractor:4},24));
  model("launchers44","An example of a close antitank company equipped with Panzerschreck launchers. The platoon groupings illustrate their distribution.",
    group("Company headquarters",{radio:1},6),...repeat(3,"Launcher platoon",{panzerschreck44:12},24));
  model("ski44","The Norwegian ski troops appear with illustrative rifle squads and light machine guns. The chart does not establish actual company strength.",
    group("Company headquarters",{radio:1},9),...repeat(3,"Ski platoon",{mg:3},30,true));
  model("at88_44","The two towed companies of Battalion 200 in Normandy had twelve 88 mm antitank guns each. Heavy gun profiles illustrate the class.",
    group("Company headquarters",{car:1,radio:1}),...repeat(3,"Antitank platoon",{heavyGun:4,tractor:4},28));
  model("frenchAssault44","The 21st Division used mixed batteries with captured chassis. These silhouettes represent weapon classes in a ten-vehicle battery.",
    group("Battery headquarters",{radio:1,car:1}),group("75 mm antitank guns",{spPak42:4}),group("105 mm howitzers",{wespe43:6}));
  for(const [key,label] of [["gun","105 mm howitzer"],["heavyGun","150 mm howitzer"],["long","105 mm gun"]]){
    model(key+"Six44","The motorized six-gun "+label+" battery illustrates the August division tables. Transport and crew sizes are representative.",
      group("Battery headquarters",{radio:1,car:1}),...repeat(3,"Gun section",{[key==="long"?"heavyGun":key]:2,tractor:2},14));
  }
  const cols=items=>'<div class="columns">'+items.join("")+'</div>';
  const prefix=d=>d.type.startsWith("ss")?"SS ":"";
  const staff=co=>co("staffGroup","Headquarters","HQ","hq","");
  const supply=co=>co("supply","Supply Company","","supply");
  const roman=["I","II","III","IV","V"];
  const tankTypes={
    P:["panther44Co17","Panther"],p:["panther44Co14","Panther"],M:["pzIVCo17","Panzer IV"],m:["pzIVCo14","Panzer IV"],
    T:["tiger43","Tiger"],S:["stug43","Assault Gun"],J:["jagd44","Tank Destroyer","at"],F:["french42","French Tank"]
  };
  window.DETanks44=(d,add)=>{
    if(!d.tank)return;
    const {diagramFor,column,ordinal,row}=DEUnits;
    const code=d.tank,solo=d.tankSolo,single=d.id==="tatra",ss=prefix(d);
    const name=single?"Tank company from Training Battalion 4":ss+(solo?"Panzer Battalion ":"Panzer Regiment ")+code;
    const co=diagramFor(name,code);
    function company(unit,no,type){
      const [key,title,kind]=tankTypes[type];
      return unit(key,ordinal(no)+" "+title+" Company",no,kind||"tank");
    }
    const bns=d.tankRows.map(([label,first,types,reg=code,status=""])=>{
      const ref=solo?code:label+"/"+reg;
      const title=solo?name:ss+"Panzer Battalion "+ref;
      const unit=diagramFor(title,ref);
      const companies=Array.from(types,(type,i)=>company(unit,first+i,type)).join("");
      const services=d.limited?"":supply(unit)+unit("maintenance","Workshop Company","","maintenance");
      return column(title,[status,solo?d.german:reg===code?name:"Panzer Regiment "+reg].filter(Boolean).join(" · "),
        "tank",solo?code:label,solo?d.number:reg,(single?"":staff(unit))+companies+services,single?1:2);
    });
    let body=solo?"":staff(co);
    if(d.tankIG)body+=co("stuig43","9th Assault Infantry Gun Company",d.tankIG,"arty");
    if(d.tankTiger)body+=company(co,d.tankTiger,"T");
    if(d.remote===316)body+=co("remote316","Radio-Control Tank Company 316",316,"tank");
    add("panzer","Panzer "+code,name,"Company establishments · See the divisional note for equipment on hand",
      cols(bns)+(body?row("Regimental troops",body):""),solo?"":DE41Art.icon(name,"tank",code,d.number,3));
  };
  window.DERifle44=(d,add)=>{
    if(d.id==="1kos")return DEHorse43(d,add);
    const {diagramFor,column,ordinal,row}=DEUnits;
    const ss=prefix(d),mount=d.type==="ssmountain",foot=d.type==="ssinf",horse=d.type==="sscavalry";
    const arm=horse?"Cavalry":mount?"Mountain Infantry":foot?"Grenadier":d.trainingBns?"Panzergrenadier Training":"Panzergrenadier";
    const kind=horse?"recon":mount?"mountain":foot?"infantry":"motor";
    if(d.proposal){
      const items=d.reg.map(no=>column(ss+arm+" Regiment "+no,"Proposed only",kind,no,d.number,"",3));
      return add("plan","Proposed regiments","Proposed regiments","No battalions or companies formed under this plan.",cols(items));
    }
    d.reg.forEach((reg,index)=>{
      const code=d.cossackNos?.[index]||(typeof reg==="number"?reg:d.id==="gd"?["PG","PF"][index]:d.id==="fhh"?["G","F"][index]:d.short);
      const label=d.regNames?.[index];
      const name=typeof reg==="string"?reg:ss+arm+(d.brigade?" Brigade ":" Regiment ")+reg+(label?" · "+label:"");
      const co=diagramFor(name,code);
      if(d.cossackNos){
        const bns=["I","II"].map((roman,i)=>{
          const ref=roman+"/"+code,title="Mounted Battalion "+ref;
          const unit=diagramFor(title,ref);
          let body=staff(unit);
          for(let no=i*4+1;no<=i*4+4;no++)body+=unit("cossack43",ordinal(no)+" Cavalry Squadron",no,"recon");
          return column(title,name,"recon",roman,code,body);
        });
        add("reg-"+index,"Cavalry "+code,name,"Transferred from the Army",
          cols(bns)+row("Regimental troops",staff(co)+co("cossackHeavy43","9th Heavy Squadron",9,"recon")),
          DE41Art.icon(name,kind,code,d.number,3));
        return;
      }
      if(horse){
        const body=staff(co)+Array.from({length:4},(_,j)=>co("mounted",ordinal(j+1)+" Cavalry Squadron",j+1,"recon")).join("")+
          co("mountedHeavy","5th Heavy Squadron",5,"recon")+co("cavalryAT","6th Antitank Squadron",6,"at");
        add("reg-"+index,"Cavalry "+code,name,"Illustrative mounted establishment",row("Regimental squadrons",body),DE41Art.icon(name,kind,code,d.number,3));
        return;
      }
      const count=Array.isArray(d.battalions)?d.battalions[index]:d.battalions;
      let start=0;
      const bns=Array.from({length:count},(_,j)=>{
        const train=d.trainingBns?.[index][j];
        const armored=d.armored.includes(index+"."+(j+1));
        const ref=roman[j]+"/"+code,title=ss+arm+" Battalion "+ref;
        const unit=diagramFor(title,ref);
        const length=Array.isArray(d.companiesPerBn)?d.companiesPerBn[j]:d.companiesPerBn||4;
        const symbol=armored?"mechanized":kind;
        const bicycle=d.id==="ss27"&&reg===66&&!j;
        const light=armored?"armor44":mount?"mountainRifle":bicycle?"cycle44":foot?"grenadier44":"motor44";
        const heavy=armored?"carrierHeavy44":mount?"mountainMG":foot?"heavy44":
          d.late||d.type==="mot"||d.type==="ss"&&!d.ssArmor?"motorHeavy44":"earlierHeavy44";
        let body=staff(unit);
        const rifles=length===6?4:3;
        for(let k=1;k<=rifles;k++){
          const no=start+k;
          body+=unit(light,ordinal(no)+(armored?" Armored Rifle":mount?" Jäger":bicycle?" Bicycle":foot?" Grenadier":" Motorized Rifle")+" Company",no,symbol);
        }
        body+=unit(heavy,ordinal(start+rifles+1)+" Heavy Company",start+rifles+1,"support");
        if(length>4)body+=unit("mountainSupport",ordinal(start+length)+" Support Company",start+length,"support");
        if(!train)start+=length;
        if(!mount&&!foot&&!d.limited)body+=supply(unit);
        return column(title,train?"Training Battalion "+train:name,symbol,roman[j],code,body);
      });
      let body=staff(co);
      if(d.brigade){
        body+=co("engineerMotor","Engineer Company","","engineer")+co("flakPz","Antiaircraft Company","","flak")+
          co("transport","Motor Transport Company","","transport");
      }else if(d.id==="ssnord"){
        if(reg===11)body+=co("mountainRifle","16th Rifle Company",16,"mountain");
        body+=co("infGun","17th Infantry Gun Company",17,"arty")+co("jaegerAT","18th Antitank Company",18,"at")+
          co("mountainSupport","19th Support Company",19,"support");
      }else if(d.id==="ss24"){
        body+=co("infGun","Infantry Gun Company","","arty");
      }else if(d.id==="ss27"||d.id==="ss28"){
        if(reg===66)body+=co("infGun","Infantry Gun Company","","arty");
        if(reg!==68)body+=co("launchers44","Close Antitank Company","","at");
        if(d.id==="ss28")body+=co("at75_44","Heavy Antitank Company","","at");
      }else if(!d.limited&&!d.companiesPerBn){
        const pz=d.type==="panzer"||d.ssArmor||d.id==="gd";
        const num=pz&&count===2?9:13;
        body+=co(foot||mount?"infGun":pz?"selfIG44":"heavyIG44",ordinal(num)+" Infantry Gun Company",num,"arty");
        if(foot||mount){
          body+=co(foot?"at44":"jaegerAT","14th Antitank Company",14,"at");
          if(mount)body+=co("mountainSupport","15th Headquarters Jäger Company",15,"mountain");
        }
        else if(d.id==="21pz")body+=co("rocket43","10th Rocket Company",10,"arty");
        else {
          if(ss)body+=co("flakPz","14th Light Flak Company",14,"flak");
          const engineer=ss?15:num+1;
          body+=co("engineerMotor",ordinal(engineer)+" Engineer Company",engineer,"engineer");
          if([4,9,10,12].includes(d.n)&&ss)body+=co("transport","16th Transport Company",16,"transport");
        }
      }
      add("reg-"+index,(d.brigade?"Brigade ":"Regiment ")+code,name,d.german,
        cols(bns)+row(d.brigade?"Brigade headquarters":"Regimental troops",body),DE41Art.icon(name,kind,code,d.number,d.brigade?4:3));
    });
  };

  const artillery={
    l:["motorLight","105 mm Howitzer"],h:["motorHeavy","150 mm Howitzer"],g:["motorLong","105 mm Gun"],
    L:["gunSix44","105 mm Howitzer"],H:["heavyGunSix44","150 mm Howitzer"],G:["longSix44","105 mm Gun"],
    w:["wespe43","Wespe"],u:["hummel43","Hummel"],n:["rocket43","150 mm Rocket"],
    x:["french105","105 mm Self-Propelled"],z:["french150","150 mm Self-Propelled"],p:["at75_44","75 mm Antitank"],
    v:["motorLight","122 mm Howitzer"],r:["captured152","152 mm Howitzer"],c:["horseGuns","Horse Artillery"]
  };
  const anti={
    j:["jagd44","Tank Destroyer"],t:["at75_44","Towed Antitank"],e:["at88_44","88 mm Antitank"],
    s:["spTen43","Self-Propelled"],S:["stug43","Assault Gun"],g:["stugBattery43","Assault Gun"],a:["flakLight","Light Flak","flak"]
  };
  const scout={
    w:["scoutCar","Armored Car"],c:["scoutCarrier43","Halftrack Scout"],a:["scoutCarrier43","Armored Reconnaissance"],
    r:["scoutMotor43","Motorized Scout"],b:["cycle44","Bicycle"],h:["reconHeavy","Heavy"]
  };
  const flak={H:["flakHeavy","Heavy Flak"],L:["flakLight","Light Flak"],D:["aaMed43","Medium Flak"]};
  const engineers={m:["engineerMotor","Motorized"],a:["carrierEng","Armored"],f:["engineer","Pioneer"]};
  window.DEMobileSupport44=(d,add)=>{
    if(d.id==="1kos")return DEMobileSupport43(d,add);
    const {ordinal,diagramFor,column,row}=DEUnits,ss=prefix(d);
    const mount=d.type==="ssmountain",foot=mount||d.type==="ssinf";
    if(d.art44){
      const solo=!d.art44.includes(" ");
      const title=ss+(mount?"Mountain ":"")+"Artillery "+(solo?"Battalion ":"Regiment ")+d.art;
      let number=d.artStart?3*(d.artStart-1):0;
      const bns=d.art44.split(" ").map((codes,i)=>{
        if(d.artNumbers)number=d.artNumbers[i]-1;
        const label=roman[i+(d.artStart||1)-1],ref=label+"/"+d.art;
        const name=solo?title:ss+"Artillery Battalion "+ref;
        const co=diagramFor(name,ref);
        let body=co("staffBattery","Headquarters Battery","HQ","hq");
        for(const type of codes){
          let [key,caption]=artillery[type];
          if(mount&&type==="g"){key="mountainGuns";caption="Mountain Gun";}
          if(foot&&type==="l")key="lightBattery";
          if(foot&&type==="h")key="heavyBattery";
          body+=co(key,ordinal(++number)+" "+caption+" Battery",number,type==="p"?"at":"arty");
        }
        return column(name,solo?d.german:title,"arty",label,d.art,body);
      });
      add("artillery","Artillery",title,"Batteries by battalion · Gun profiles illustrate weapon classes",
        cols(bns)+(solo?"":row("Regimental headquarters",staff(diagramFor(title,d.art)))),
        solo?"":DE41Art.icon(title,"arty",d.art,d.number,3));
    }
    const groups=[];
    function unit(name,no,kind,body,independent=false){
      const title=ss+name+(no?" "+no:"");
      const co=diagramFor(title,no||d.number);
      groups.push(column(title,d.german,kind,no||"",d.number,(independent?"":staff(co))+body(co),independent?1:2));
    }
    function companies(no,name,kind,types,table,role,extra=()=>{}){
      if(!types)return;
      const solo=types.length===1;
      unit(name+(solo?" "+role:" Battalion"),no,kind,co=>Array.from(types,(code,i)=>{
        const [key,label,symbol]=table[code];
        return co(key,(solo?"":ordinal(i+1)+" ")+label+" "+role,solo?"":i+1,symbol||kind);
      }).join("")+(extra(co)||""),solo);
    }
    companies(d.flak,"Antiaircraft","flak",d.aa44,flak,"Battery");
    companies(d.at,"Antitank","at",d.at44,anti,"Company");
    companies(d.recon,d.type==="ssinf"?"Fusilier":"Reconnaissance","recon",d.scout44,scout,"Company");
    if(d.eng44)companies(d.pioneer,"Engineer","engineer",d.eng44.replace("B",""),engineers,"Company",
      co=>d.eng44.includes("B")?co("bridgeTrain","Bridge Column","B","engineer",""):"");
    if(d.signal)unit(d.signalCompanies===1?"Signal Company":"Signal Battalion",d.signal,"signals",co=>
      d.signalCompanies===1?co("signals","Mixed Signal Company","","signals"):
      co("wire","Telephone Company",1,"signals")+co("radio","Radio Company",2,"signals")+
      (d.signalCompanies===3?co("signals","3rd Signal Company",3,"signals"):"")+co("signalTrain","Signal Column","","transport",""),d.signalCompanies===1);
    if(d.fieldCompanies)unit("Field Replacement Battalion",d.n||d.short,"infantry",co=>
      Array.from({length:d.fieldCompanies},(_,i)=>co("replacement",ordinal(i+1)+" Replacement Company",i+1,"infantry")).join(""));
    if(d.remote===301)unit("Radio-Control Tank Battalion",301,"tank",co=>
      Array.from({length:4},(_,i)=>co("remote44",ordinal(i+1)+" Radio-Control Company",i+1,"tank")).join(""));
    if(d.frenchAssault)unit("Assault Gun Battalion",d.frenchAssault,"arty",co=>
      Array.from({length:4},(_,i)=>co("frenchAssault44",ordinal(i+1)+" Mixed Battery",i+1,"arty")).join("")+
      co("french105","5th Howitzer Battery",5,"arty"));
    if(d.assault)unit("Assault Gun Battalion",d.assault,"tank",co=>
      Array.from({length:3},(_,i)=>co("stugBattery43",ordinal(i+1)+" Assault Gun Battery",i+1,"tank")).join(""));
    if(d.ski){
      unit("Norwegian Ski Battalion","N","mountain",co=>
        Array.from({length:3},(_,i)=>co("ski44",ordinal(i+1)+" Ski Company",i+1,"mountain")).join(""));
      unit("Norwegian Police Ski Company","","mountain",co=>co("ski44","Police Ski Company","","mountain"),true);
      unit("Motorized Rifle Battalion",6,"motor",co=>
        Array.from({length:3},(_,i)=>co("motor44",ordinal(i+1)+" Rifle Company",i+1,"motor")).join("")+
        co("earlierHeavy44","4th Heavy Company",4,"support"));
    }
    if(groups.length)add("support","Support","Divisional support","Company diagrams illustrate the assigned arms and equipment",cols(groups));
  };
})();
