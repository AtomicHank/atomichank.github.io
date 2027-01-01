"use strict";
// Niehorster vol. 5/I, printed pp. 47–71 and vol. 5/III, pp. 47–69.
// Symbols illustrate establishments. Equipment within mixed companies can
// differ even on the same return. Use the divisional notes for exceptions.
(() => {
  const kit=DE41Kit,m=DE41Models.models;
  const path=d=>'<path d="'+d+'"/>';
  const wheels=(x,y,n,dx,r)=>Array.from({length:n},(_,i)=>
    '<circle cx="'+(x+dx*i)+'" cy="'+y+'" r="'+r+'"/>').join("");
  const track=(length,count)=>'<path fill-rule="evenodd" d="M2 63H'+length+'L'+(length-4)+' 84 '+(length-24)+' 103H23L3 84ZM8 69V80L26 97H'+(length-27)+'L'+(length-10)+' 81V69Z"/>'+
    wheels(17,77,2,length-34,12)+wheels(38,85,count,(length-76)/(count-1),Math.min(14,(length-76)/(count-1)/2+1));
  kit.tiger43=[229,105,path("M3 54H19V46H46L41 40V16H64V9H68V5H94V10H100V15H127L141 19V23H158V25H210V22H227V36H210V33H158V36H141V43H131V47H163L182 61V68H3Z")+track(182,8)];
  kit.char43=[175,106,path("M6 53L15 34H72L76 17 91 14Q93 3 107 7L113 16 122 18V25H156V31H126V39L154 44 160 57H173V64H155V74H11Z")+track(161,9)];
  kit.wespe43=[200,105,path("M4 63L11 15H87V6H96L105 17 193 3 196 10 111 27 120 44H136L153 57V71H4Z")+track(154,5)];
  kit.hummel43=[242,105,path("M7 64L11 9H99L108 2 124 14 226 4 237 3 239 14 130 25 141 46H169L185 59V69H5Z")+track(185,8)];
  kit.stuig43=[197,105,path("M3 56H28L35 18H56V11H86V17H119L125 29H136V32H191V43H134V50H156L169 61V70H3Z")+track(170,6)];
  kit.carrierGun43=[200,99,path("M4 43L8 29H96L102 14H125L130 23H198V30H132L140 43 176 49 184 63 162 67H26L9 59Z")+
    '<path fill-rule="evenodd" d="M8 57H135L115 92H30L9 75ZM18 64V72L34 85H111L125 64Z"/>'+wheels(34,74,5,18,12)+wheels(162,78,1,0,18)];
  const group=(name,kit,men,examples=false)=>({name,kit,men,examples});
  const platoons=(n,label,kit,men,examples)=>Array.from({length:n},(_,i)=>group(label+" platoon "+(i+1),kit,men,examples));
  const model=(note,...groups)=>({note,groups});
  const tank=(name,key,count,size,crew,note)=>model(note+" Figures represent vehicle crews.",
    group("Company headquarters",{[key]:2},crew*2),...platoons(count,name,{[key]:size},crew*size));
  for(const [key,label] of [["pzIII","Panzer III"],["pzIV","Panzer IV"]]){
    m[key+"43"]=tank(label,key,4,5,5,"KStN 1175a of 25 January 1943 authorized 22 medium tanks. The "+label+" represents the company’s principal type. Field units commonly combined different models and operated below establishment.");
  }
  m.pzIVshort43=tank("Panzer IV","pzIV",3,4,5,"The July return of the 1st Panzer Division lists 14 Panzer IVs per company. The grouping of the 12 line tanks is illustrative.");
  m.tiger43=tank("Tiger I","tiger43",3,4,5,"KStN 1176e of 5 March 1943 authorized two Tiger I tanks in the headquarters and three four-tank platoons.");
  m.char43=tank("Char B","char43",3,5,4,"KStN 1171c (B) for captured equipment provided for 17 French Char B tanks in the medium company. The 21st Panzer Division was still forming.");
  m.flame43=model("KStN 1190, 25 January 1943. The platoon had seven flame-throwing Panzer IIIs. The profile depicts their common chassis.",group("Flammpanzer III",{pzIII:7},21));
  m.stug43=tank("StuG III","stug",3,4,4,"KStN 1159 (A) of 20 June 1943 provided 14 StuG IIIs. This organization entered use in motorized divisions after mid-July.");
  m.stugLarge43=tank("StuG III","stug",4,5,4,"KStN 1158 of 10 April 1943 authorized 22 StuG IIIs for a company in the third tank battalion of a Panzer division.");
  m.stuig43=tank("150 mm gun","stuig43",3,4,5,"The assault infantry gun company in the 23rd Panzer Division used KStN 1159 (A) with 150 mm Sturm-Infanteriegeschütze 33B.");
  for(const h of [1,2]){
    m[h===2?"stugEleven43":"stugBattery43"]=model("The battery has "+(9+h)+" StuG IIIs. Three platoons have three guns each and the remaining vehicles serve at headquarters.",
      group("Battery headquarters",{stug:h,radio:2},4*h),...platoons(3,"Assault gun",{stug:3},12));
  }
  m.frenchGun43=model("The 200th Assault Gun Battalion used a modified KStN 446. Each battery combined six self-propelled antitank guns with four light howitzers. Profiles illustrate weapon classes on converted French chassis.",
    group("Battery headquarters",{wespe43:1,car:2}),...platoons(2,"75 mm gun",{spPak42:3}),group("105 mm platoon",{wespe43:3}));
  m.halftrack43=model("KStN 1114c (gp), 1 April 1943. Each rifle platoon had a 37 mm command vehicle and three squad carriers. The heavy platoon included two 81 mm mortar carriers and two short 75 mm gun carriers. Figures illustrate ten men per rifle squad.",
    group("Company headquarters",{carrier:2,motorcycle:4}),...platoons(3,"Rifle",{carrierAT:1,carrier:3,mg:6,atRifle:1},30,true),
    group("Heavy platoon",{carrier:3,hmg:4,carrierMortar:2,carrierGun43:2}));
  for(const [key,name,caliber,crew] of [["wespe43","Wespe",105,5],["hummel43","Hummel",150,6]]){
    m[key]=model("A six-gun "+name+" battery. The two observation tanks directed the "+caliber+" mm howitzers. Figures beside the guns illustrate crews. Actual holdings varied.",
      group("Battery headquarters",{pzIII:2,car:1}),group("Signal detachment",{radio:1,car:2}),
      group("Gun platoon",{[key]:6},crew*6),group("Ammunition detail",{truck:4}));
  }
  for(const [key,caliber,n] of [["french105",105,6],["french105four",105,4],["french150",150,6]]){
    m[key]=model("The 21st Panzer Division planned batteries of "+n+" self-propelled "+caliber+" mm howitzers on captured chassis. The silhouettes represent the weapon class.",
      group("Battery headquarters",{car:1,radio:1}),group("Gun platoon",{[caliber===105?"wespe43":"hummel43"]:n}),group("Ammunition",{truck:4}));
  }
  for(const [key,n] of [["spTen43",10],["spFourteen43",14]]){
    m[key]=model("KStN 1148d, 1 June 1943. This configuration groups "+n+" self-propelled antitank guns in the headquarters and three platoons. The chassis and caliber varied.",
      group("Company headquarters",{spPak42:n===10?1:2,car:1}),...platoons(3,"Antitank",{spPak42:n===10?3:4}),group("Maintenance",{truck:2,tractor:1}));
  }
  m.atTwelve43=model("The motorized company has three platoons of four towed antitank guns. Different formations used 50, 75 or 76.2 mm weapons.",
    group("Company headquarters",{car:1,radio:1}),...platoons(3,"Antitank",{at:4,tractor:4}));
  m.aaMed43=model("A medium self-propelled Flak battery illustrated by three platoons. The gun and tractor represent the firing equipment. Attachments varied.",
    group("Battery headquarters",{radio:1}),...platoons(3,"37 mm",{aa:3,tractor:3}));
  m.scoutCarrier43=model("Armored reconnaissance on halftracks. The layout illustrates three patrols with a headquarters and a support element. The exact carrier variants and counts differed.",
    group("Company headquarters",{carrier:2,radio:1}),...platoons(3,"Scout",{carrier:3,mg:3},12,true),group("Support",{carrierGun43:2,carrierMortar:2}));
  m.scoutMotor43=model("Light motorized reconnaissance. Vehicles illustrate a headquarters and three car-mounted patrols.",
    group("Company headquarters",{radio:1,car:1}),...platoons(3,"Scout",{car:4,mg:3},12,true));
  m.rocket43=model("A 150 mm rocket battery. The silhouettes show three pairs of six-tube launchers with prime movers.",
    group("Battery headquarters",{radio:1,car:1}),...platoons(3,"Launcher",{nebel:2,tractor:2}));
  m.cossack43=model("Nafziger, Cossack Cavalry Squadron, 19 July 1943. The original table gives 186 men. Platoons have three light machine guns and 44 riders apiece. Horse symbols illustrate mounts.",
    group("Squadron headquarters",{horse:2},7),...platoons(3,"Mounted",{horse:4,mg:3},44),
    group("50 mm mortar troop",{mortar:2,horse:2},10),group("Medical and baggage",{wagon:2},37));
  m.cossackHeavy43=model("Nafziger, Cossack Heavy Squadron, 19 July 1943. The 195 posts include eight heavy machine gun teams and four mortar teams. Horse symbols illustrate mounts.",
    group("Squadron headquarters",{horse:2},7),...platoons(2,"Heavy MG",{horse:4,hmg:4},47),
    group("Mortar platoon",{heavyMortar:4,horse:4},55),group("Medical and baggage",{wagon:2},39));

  const tankTypes={
    E:["tankExample42","Panzer","tank"],
    L:["pzIII43","Panzer","tank"],M:["pzIV43","Panzer","tank"],m:["pzIVshort43","Panzer","tank"],
    T:["tiger43","Heavy Panzer","tank"],S:["stugLarge43","Assault Gun","tank"],G:["stug43","Assault Gun","tank"],
    U:["stuig43","Assault Infantry Gun","arty"],F:["french42","Light Panzer","tank"],B:["char43","Medium Panzer","tank"]
  };
  const cols=items=>'<div class="columns">'+items.join("")+'</div>';
  const prefix=d=>d.type.startsWith("ss")?"SS ":"";
  const staff=co=>co("staffGroup","Headquarters","HQ","hq","");
  window.DETanks43=(d,add)=>{
    const {diagramFor,column,ordinal,row}=DEUnits;
    const {icon}=DE41Art;
    if(d.tank){
      const code=d.tank,solo=d.tankSolo;
      const name=d.tankLabel||prefix(d)+(solo?"Panzer Battalion ":"Panzer Regiment ")+code;
      const co=diagramFor(name,code);
      const company=(unit,no,type)=>{
        const [model,title,kind]=tankTypes[type];
        return unit(model,ordinal(no)+" "+title+" Company",no,kind);
      };
      const battalions=d.tankRows.map(([roman,numbers,types])=>{
        const ref=solo?code:roman+"/"+code;
        const title=solo?name:prefix(d)+"Panzer Battalion "+ref;
        const unit=diagramFor(title,ref);
        const companies=numbers.map((no,i)=>company(unit,no,types[i])).join("");
        return column(title,solo?d.german:name,"tank",solo?code:roman,solo?d.number:code,
          staff(unit)+companies+(solo?unit("repairPlatoon","Workshop Platoon","","maintenance","platoon"):""));
      });
      let support=solo?"":(d.tankNoHQ?"":staff(co))+co("maintenance","Workshop Company","","maintenance");
      for(const [no,type] of d.tankExtra||[])support+=company(co,no,type);
      for(let i=1;i<=d.flame;i++)support+=co("flame43",ordinal(i)+" Flame Tank Platoon",i,"tank","platoon");
      add("panzer","Panzer "+code,name,"Company establishments · Actual tank types and holdings varied",
        cols(battalions)+(support?row(d.tankNoHQ?"Workshop":"Regimental troops",support):""),
        solo||d.tankNoHQ?"":icon(name,"tank",code,d.number,3));
    }
    if(d.gunBn){
      const one=d.gunCount===1;
      const title=prefix(d)+"Assault Gun "+(one?"Battery ":"Battalion ")+d.gunBn;
      const co=diagramFor(title,d.gunBn);
      let body=one?"":staff(co);
      for(let i=1;i<=d.gunCount;i++)body+=co(d.gunModel,one?title:ordinal(i)+" Assault Gun Battery",one?d.gunBn:i,"arty");
      add("assault","Assault guns",title,d.german,row(one?"Independent battery":"Headquarters and batteries",body),icon(title,"arty",d.gunBn,d.number,one?1:2));
    }
  };

  const artillery={
    s:["assault","Assault Gun"],f:["flakLight","Antiaircraft"],
    l:["motorLight","105 mm Howitzer"],h:["motorHeavy","150 mm Howitzer"],g:["motorLong","105 mm Gun"],
    w:["wespe43","Wespe"],u:["hummel43","Hummel"],n:["rocket43","150 mm Rocket"],
    x:["french105","105 mm Self-Propelled"],y:["french105four","105 mm Self-Propelled"],z:["french150","150 mm Self-Propelled"],
    k:["kanone17four","170 mm Gun"],q:["moerser21","210 mm Howitzer"],p:["kanone15","150 mm Gun"],
    b:["motorHeavy","155 mm Howitzer"],v:["motorLight","122 mm Howitzer"],r:["captured152","152 mm Howitzer"],
    c:["horseGuns","Horse Artillery"]
  };
  // Vol. 5/I, p. 38 (PDF 42). II/33 had four guns per battery, while
  // III/33 combined four howitzers with two three-piece heavy batteries.
  m.kanone17four=model("Each 170 mm battery in II/33 had four guns. The two sections illustrate their transport.",
    group("Battery headquarters",{radio:1,car:1}),group("1st gun section",{kanone17:2,tractor:2}),group("2nd gun section",{kanone17:2,tractor:2}));
  m.kanone15=model("The 150 mm gun battery of III/33 had three pieces. The profiles illustrate heavy field guns.",
    group("Battery headquarters",{radio:1,car:1}),group("Gun section",{heavyGun:3,tractor:3}));
  m.captured152=model("A captured heavy howitzer battery. The gun silhouettes represent the weapon class and the towing vehicles illustrate transport.",
    group("Battery headquarters",{car:1,radio:1}),group("Gun section",{heavyGun:3,tractor:3}),group("Ammunition",{truck:2}));
  const at={
    s:["spTen43","Self-Propelled"],S:["spFourteen43","Self-Propelled"],t:["atTwelve43","Towed"],
    d:["at76six","Towed"],u:["at75","Towed"],p:["sp76","Self-Propelled"],g:["stugBattery43","Assault Gun"],
    f:["flakLight","Light Flak","flak"]
  };
  const scout={
    t:["motorAT","Antitank","at"],
    w:["scoutCar","Armored Car"],c:["scoutCarrier43","Halftrack Scout"],a:["scoutCarrier43","Armored Reconnaissance"],
    m:["motorcycle","Motorcycle"],r:["scoutMotor43","Motorized Scout"],b:["bicycle42","Bicycle"],h:["reconHeavy","Heavy"]
  };
  const flak={H:["flakHeavy","Heavy Flak"],L:["flakLight","Light Flak"],D:["aaMed43","Medium Flak"]};
  const engineers={m:["engineerMotor","Motorized"],a:["carrierEng","Armored"],f:["engineer","Pioneer"]};
  window.DEMobileSupport43=(d,add)=>{
    const {ordinal,diagramFor,column,row}=DEUnits;
    const {icon}=DE41Art;
    const ss=prefix(d),mount=d.type==="ssmountain",foot=mount||d.type==="ssinf";
    const horse=d.id==="1kos";
    if(d.art43){
      const title=horse?"Cossack Horse Artillery":ss+(mount?"Mountain ":"")+"Artillery Regiment "+d.art;
      let number=0;
      const bns=d.art43.split(" ").map((codes,i)=>{
        const label=horse?["Don","Kuban"][i]:["I","II","III","IV"][i];
        const ref=horse?label:label+"/"+d.art;
        const name=horse?label+" Horse Artillery Battalion":ss+"Artillery Battalion "+ref;
        const co=diagramFor(name,ref);
        let body=co("staffBattery","Headquarters Battery","HQ","hq");
        for(const type of codes){
          let [key,caption]=artillery[type];
          if(mount&&type==="g"){key="mountainGuns";caption="Mountain Gun";}
          if(foot&&type==="l")key="lightBattery";
          if(foot&&type==="h")key="heavyBattery";
          body+=co(key,ordinal(++number)+" "+caption+" Battery",number,type==="f"?"flak":"arty");
        }
        return column(name,title,"arty",label,horse?"":d.art,body);
      });
      add("artillery","Artillery",title,"Batteries by battalion · Gun profiles illustrate weapon classes",
        cols(bns)+(horse?"":row("Regimental headquarters",staff(diagramFor(title,d.art)))),
        horse?"":icon(title,"arty",d.art,d.number,3));
    }
    const groups=[];
    function unit(name,no,kind,body,independent=false){
      const title=ss+name+(no?" "+no:"");
      const co=diagramFor(title,no||d.number);
      groups.push(column(title,d.german,kind,no||"",d.number,(independent?"":staff(co))+body(co),independent?1:2));
    }
    function companies(no,name,kind,types,table,role,extra=()=>"",independent=false){
      if(!types)return;
      unit(name,no,kind,co=>Array.from(types,(code,i)=>{
        const [key,label,symbol]=table[code];
        return co(key,ordinal(i+1)+" "+label+" "+role,i+1,symbol||kind);
      }).join("")+extra(co),independent);
    }
    companies(d.flak,"Antiaircraft "+(d.flak==="Div."?"Battery":"Battalion"),"flak",d.aa43,flak,"Battery",undefined,d.flak==="Div.");
    companies(d.at,d.at?"Antitank Battalion":"Independent antitank companies","at",d.at43,at,"Company",undefined,!d.at);
    companies(d.recon,d.motorcycleBn?"Motorcycle Battalion":d.id==="ss14"?"Fusilier Battalion":"Reconnaissance Battalion","recon",d.scout43,scout,"Company");
    if(d.eng43)companies(d.pioneer,"Engineer Battalion","engineer",d.eng43.replace(/[BK]/g,""),engineers,"Company",co=>
      Array.from(d.eng43.match(/[BK]/g)||[],type=>co("bridgeTrain","Bridge Column "+type,type,"engineer","")).join(""));
    if(d.signal)unit("Signal Battalion",d.signal,"signals",co=>
      co("wire","Telephone Company",1,"signals")+co("radio","Radio Company",2,"signals")+co("signalTrain","Signal Column","","transport",""));
    if(d.field&&d.fieldCompanies)unit("Field Replacement Battalion",d.n,"infantry",co=>
      Array.from({length:d.fieldCompanies},(_,i)=>co("replacement",ordinal(i+1)+" Replacement Company",i+1,"infantry")).join(""));
    if(groups.length)add("support","Support","Divisional support","Company diagrams illustrate the assigned arms and equipment",cols(groups));
  };

  window.DEHorse43=(d,add)=>{
    const {diagramFor,ordinal,column,row}=DEUnits;
    const {icon}=DE41Art;
    d.reg.forEach((title,index)=>{
      const no=index+1;
      const co=diagramFor(title,no);
      const brigade=index<3?"1st Cossack Cavalry Brigade · Don":"2nd Cossack Cavalry Brigade · Caucasus";
      const parts=["I","II"].map((roman,b)=>{
        const ref=roman+"/"+no;
        const label="Mounted Battalion "+ref;
        const squad=diagramFor(label,ref);
        let body=staff(squad);
        for(let i=b*4+1;i<=b*4+4;i++)body+=squad("cossack43",ordinal(i)+" Cavalry Squadron",i,"recon");
        return column(label,title,"recon",roman,no,body);
      });
      add("cossack-"+no,ordinal(no)+" Cavalry",title,brigade,
        cols(parts)+row("Regimental troops",staff(co)+co("cossackHeavy43","9th Heavy Squadron",9,"recon")),
        icon(title,"recon",no,d.number,3));
    });
  };
})();
