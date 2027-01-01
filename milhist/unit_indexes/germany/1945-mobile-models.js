"use strict";
// The 1944 builders still handle formations retaining that organization.
// These overrides are loaded on 1945 charts only. Mixed tank regiments and
// cavalry divisions used different component battalions from their predecessors.
(() => {
  const previous={tanks:DETanks44,rifle:DERifle44,support:DEMobileSupport44};
  const group=(name,kit,men,examples=false)=>({name,kit,men,examples});
  const repeat=(n,label,...args)=>Array.from({length:n},(_,i)=>group(label+" "+(i+1),...args));
  const model=(key,note,...groups)=>DE41Models.models[key]={note,groups};
  const cols=items=>'<div class="columns">'+items.join("")+'</div>';
  const staff=co=>co("staffGroup","Headquarters","HQ","hq","");
  const supply=co=>co("supply","Supply Company","","supply");
  const romans=["I","II","III"];
  const units=(count,render)=>Array.from({length:count},(_,i)=>render(i+1)).join("");
  const numbered=(co,key,n,label,kind)=>co(key,DEUnits.ordinal(n)+" "+label,n,kind);
  // 1 January cavalry squadron return. The horse silhouettes indicate
  // mobility. People are counted individually, including the train.
  model("horse45","The 1 January 1945 squadron table gives 222 men including the train. Each 61-man platoon includes three 12-man groups. Horse silhouettes indicate mounts and draft teams.",
    group("Squadron headquarters",{horse:6,car:1},17),...repeat(3,"Mounted platoon",{horse:6,stg44:5},61,true),
    group("Train",{horse:4,wagon:4,kitchen:1,truck:2},22));
  model("horseMG45","The January brigade table assigns twelve heavy machine guns and one light machine gun to this squadron. Figures illustrate crews.",
    group("Headquarters",{horse:3,mg:1},7),...repeat(3,"Heavy MG platoon",{horse:4,hmg:4},24));
  model("horseMortar45","The mounted battalion has twelve 81 mm mortars in its mortar squadron. The table also lists four light machine guns.",
    group("Headquarters",{horse:3,mg:4},7),...repeat(3,"Mortar platoon",{horse:4,heavyMortar:4},24));
  model("horseHeavy45","The artillery support unit groups eight 120 mm mortars and two light machine guns. Transport and crews illustrate its mixed mobility.",
    group("Headquarters",{horse:3,mg:2},7),...repeat(2,"Mortar platoon",{truck:2,mortar120:4},24));
  model("horseAT45","The January brigade table gives each cavalry regiment an antitank platoon with three 75 mm guns and one light machine gun.",
    group("Command group",{mg:1,car:1},4),group("Gun crews",{pak40_44:3,tractor:3},18));
  model("pgLine45","The March Type 45 regiment had twelve light machine guns and three antitank launchers per rifle company. Personnel and weapon distribution are illustrative.",
    group("Company headquarters",{radio:1},9),...repeat(3,"Rifle platoon",{mg:4,panzerschreck44:1},30,true));
  model("pgFlak45","The March establishment gives the motorized machine gun company eight heavy and one light machine gun, plus six 20 mm guns.",
    group("Company headquarters",{mg:1,car:1},8),...repeat(2,"Machine gun platoon",{hmg:4,truck:2},24),group("20 mm Flak platoon",{aa:6,truck:6},30));
  model("pgMortar45","The heavy company combined eight medium and four heavy mortars with eight light machine guns. Trucks and personnel illustrate movement and crews.",
    ...repeat(2,"81 mm mortar platoon",{heavyMortar:4,mg:3,truck:3},24),group("120 mm mortar platoon",{mortar120:4,mg:2,truck:4},24));
  model("pgPioneer45","The March regimental pioneer company had nine machine guns and nine antitank launchers. Platoon assignments illustrate one distribution.",
    group("Company headquarters",{car:1},8),...repeat(3,"Pioneer platoon",{mg:3,panzerschreck44:3},30,true));
  model("armoredRifle45","The 1 April 1945 armored company table gives 89 men. Two rifle platoons have 33 men each. Three Sd.Kfz. 251/21 carriers mount triple 20 mm guns. Carrier profiles represent variants of the 251.",
    group("Company headquarters",{carrier:1,car:1,radio:1},12),...repeat(2,"Armored rifle platoon",{carrier:4,mg:10},33,true),
    group("Antiaircraft group",{carrierAA44:3},11));
  model("fhMachine45","The 25 February corps plan gives this company twelve heavy and one light machine gun and eight 20 mm guns.",
    group("Headquarters",{mg:1,car:1},8),...repeat(3,"Machine gun platoon",{hmg:4,truck:2},24),group("20 mm Flak platoon",{aa:8,truck:4},40));
  model("fhHeavy45","The Feldherrnhalle plan combines six triple 20 mm mounts, six 75 mm antitank guns and an engineer platoon. Profiles illustrate the weapon classes.",
    group("Flak carriers",{carrierAA44:6},24),group("Antitank platoon",{pak40_44:6,carrier:6},36),group("Pioneers",{carrier:3},24,true));
  model("fhFlak45","The proposed mixed tank battalion has an armored Flak company. Gun profiles represent its 37 mm and 20 mm mounts. The number of light guns varied between the two divisions.",
    group("Company headquarters",{radio:1,car:1}),group("37 mm section",{aa:3,tractor:3}),group("20 mm section",{aa:6,tractor:3}));
  model("fhPak45","The February corps table provides nine towed 75 mm guns. The three platoons are illustrative.",
    ...repeat(3,"Gun platoon",{pak40_44:3,tractor:3},18));
  model("heavyPak45","Tessin lists two companies from Heavy Antitank Battalion 681, each with eight 88 mm guns. Gun profiles indicate the class.",
    ...repeat(2,"Gun platoon",{heavyGun:4,tractor:4},28));
  for(const [key,vehicle] of [["panther","panther44"],["pzIV","pzIV"]]){
    model(key+"Ten45","The February rebuilding plan gives ten tanks per company. The chart illustrates a headquarters vehicle and three platoons with five men per vehicle.",
      group("Company headquarters",{[vehicle]:1},5),...repeat(3,"Tank platoon",{[vehicle]:3},15));
  }
  function halftrack(d,no,label,fh){
    const {diagramFor,column}=DEUnits;
    const name="Armored Infantry Battalion "+label+"/"+no;
    const unit=diagramFor(name,label+"/"+no);
    let body=staff(unit)+units(fh?2:3,i=>numbered(unit,"armoredRifle45",4+i,"Armored Rifle Company","mechanized"));
    if(fh)body+=unit("carrierEng","7th Flamethrower Company",7,"engineer")+unit("fhHeavy45","8th Heavy Company",8,"support");
    return column(name,"Panzer Regiment "+no,"mechanized",label,no,body+supply(unit));
  }
  window.DETanks44=(d,add)=>{
    if(!d.fhPlan&&d.formation45!=="mixed"){
      previous.tanks(d,add);
      if(d.formation45==="clausewitz")add("armored-infantry","II/FH 1","Attached armored infantry","Assembly order · Bergen",
        cols([halftrack(d,"FH 1","II",false)]));
      return;
    }
    const {diagramFor,column,row}=DEUnits;
    const name="Mixed Panzer Regiment "+d.tank;
    const unit=diagramFor("Tank Battalion I/"+d.tank,"I/"+d.tank);
    let body=staff(unit);
    if(d.fhPlan){
      body+=units(4,i=>numbered(unit,i<=2?"pzIVTen45":"pantherTen45",i,i<=2?"Panzer IV Company":"Panther Company","tank"));
      body+=unit("fhFlak45","Armored Flak Company","","flak");
    }else body+=units(3,i=>numbered(unit,"pzIVCo14",i,"Panzer Company","tank"));
    body+=supply(unit)+unit("maintenance","Workshop Company","","maintenance");
    const bns=[column("Tank Battalion I/"+d.tank,name,"tank","I",d.tank,body),halftrack(d,d.tank,"II",d.fhPlan)];
    add("panzer","Panzer "+d.tank,name,d.fhPlan?"25 February corps plan · Intended establishment":"Type 45 · Tank and armored infantry battalions",
      cols(bns)+row("Regimental troops",staff(diagramFor(name,d.tank))),DE41Art.icon(name,"tank",d.tank,d.number,3));
  };
  function cavalry(d,add){
    const {diagramFor,column,row}=DEUnits;
    d.reg.forEach((reg,index)=>{
      const title=(d.type==="sscavalry"?"SS ":"")+"Cavalry Regiment "+reg;
      const bns=["I","II"].map((label,i)=>{
        const ref=label+"/"+reg,unit=diagramFor("Mounted Battalion "+ref,ref);
        const body=staff(unit)+units(3,n=>numbered(unit,"horse45",i*5+n,"Cavalry Squadron","recon"))+
          numbered(unit,"horseMG45",i*5+4,"Machine Gun Squadron","support")+
          numbered(unit,"horseMortar45",i*5+5,"Mortar Squadron","support");
        return column("Mounted Battalion "+ref,title,"recon",label,reg,body);
      });
      const co=diagramFor(title,reg);
      add("reg-"+index,"Cavalry "+reg,title,"Mounted squadron examples · January establishment",
        cols(bns)+row("Regimental troops",staff(co)+co("liaison","Signal Detachment","","signals","")+co("horseAT45","Antitank Platoon","","at","platoon")),
        DE41Art.icon(title,"recon",reg,d.number,3));
    });
  }
  window.DERifle44=(d,add)=>{
    if(d.horse45)return cavalry(d,add);
    const {diagramFor,column,row}=DEUnits;
    // In January 1945, Regiment 22 and its new infantry partners no longer
    // used the 21st Division's Normandy rocket-company arrangement.
    if(d.id==="21pz")return previous.rifle({...d,id:"21pz-45"},add);
    const regCodes={brandenburg:[1,2],clausewitz:["FH",42],fhh2:["FH 3"]}[d.id];
    if(regCodes){
      d.reg.forEach((reg,index)=>previous.rifle({...d,short:regCodes[index],reg:[reg],
          battalions:Array.isArray(d.battalions)?d.battalions[index]:d.battalions},
        (_,shortcut,title,sub,body,mark)=>add("reg-"+index,shortcut,title,sub,body,mark)));
      return;
    }
    if(d.id==="ss36"){
      previous.rifle({...d,reg:d.reg.slice(0,2)},add);
      const title=d.reg[2];
      const bns=["I","II"].map((label,i)=>{
        const ref=label+"/1244",name="Army Grenadier Battalion "+ref,unit=diagramFor(name,ref);
        const body=staff(unit)+units(3,j=>numbered(unit,"grenadier44",i*4+j,"Grenadier Company","infantry"))+
          numbered(unit,"heavy44",i*4+4,"Heavy Company","support");
        return column(name,title,"infantry",label,1244,body);
      });
      add("reg-2","Regiment 1244",title,"Attached Army regiment · Representative companies",cols(bns),
        DE41Art.icon(title,"infantry",1244,d.number,3));
      const co=diagramFor("Heavy Antitank Battalion 681",681);
      add("pak-681","Antitank 681","Attached antitank companies","Heavy Antitank Battalion 681",
        row("Attached companies",units(2,j=>numbered(co,"heavyPak45",j,"Heavy Antitank Company","at"))));
      return;
    }
    const type=d.formation45,fh=d.fhPlan,ss=type==="grenadier",compact=type==="muencheberg";
    if(!fh&&!ss&&!compact&&type!=="mixed"&&type!=="kurmark")return previous.rifle(d,add);
    const kind=ss?"infantry":"motor";
    d.reg.forEach((reg,index)=>{
      const code=typeof reg==="string"?d.short:reg;
      const title=typeof reg==="string"?reg:(ss?"SS Grenadier Regiment ":"Panzergrenadier Regiment ")+reg+(compact?" Müncheberg":"");
      const bns=["I","II"].map((label,j)=>{
        const start=j*(ss?4:compact?3:5),ref=label+"/"+code;
        const name=(ss?"SS Grenadier":"Panzergrenadier")+" Battalion "+ref;
        const unit=diagramFor(name,ref);
        const cycle=ss&&!j&&(reg===61||reg===66);
        const rifle=ss?cycle?"fusilier45":"volks44":compact?"motor44":"pgLine45";
        const role=ss?cycle?"Bicycle Grenadier":"Grenadier":compact||fh?"Motorized Rifle":"Rifle";
        let body=staff(unit)+units(3,n=>numbered(unit,rifle,start+n,role+" Company",kind));
        if(ss)body+=numbered(unit,"heavy45",start+4,"Heavy Company","support");
        else if(!compact)body+=numbered(unit,fh?"fhMachine45":"pgFlak45",start+4,"Machine Gun Company","support")+
          numbered(unit,"pgMortar45",start+5,"Heavy Mortar Company","support");
        if(fh)body+=supply(unit);
        return column(name,title,kind,label,code,body);
      });
      const co=diagramFor(title,code);
      let body=staff(co);
      if(ss)body+=co("regSupport45","13th Heavy Support Company",13,"arty")+co("regAT45","14th Antitank Company",14,"at");
      else{
        const no=compact?7:fh?16:11;
        body+=numbered(co,"heavyIG44",no,"Infantry Gun Company","arty")+
          numbered(co,fh?"engineerMotor":"pgPioneer45",no+1,"Pioneer Company","engineer");
        if(!fh&&!compact)body+=supply(co);
      }
      add("reg-"+index,"Regiment "+code,title,ss?"Type 45 · Intended organization":d.german,
        cols(bns)+row("Regimental troops",body),DE41Art.icon(title,kind,code,d.number,3));
    });
  };
  window.DEMobileSupport44=(d,add)=>{
    const mounted=d.horse45&&d.type==="cavalry";
    if(!mounted&&!d.fhPlan)return previous.support(d,add);
    const {diagramFor,column}=DEUnits;
    const support=[];
    const unit=(title,no,kind,render,bars=2)=>{
      const co=diagramFor(title,no);
      support.push(column(title,d.german,kind,no,d.number,(bars===2?staff(co):"")+render(co),bars));
    };
    if(mounted){
      const third=d.n===3,name="Artillery Regiment "+d.art;
      const bns=romans.map((label,i)=>{
        const ref=label+"/"+d.art,title="Artillery Battalion "+ref;
        const co=diagramFor(title,ref);
        let body=co("staffBattery","Headquarters Battery","HQ","hq");
        if(i<2)body+=units(2,j=>numbered(co,"gunSix44",i*2+j,"105 mm Battery","arty"));
        else if(third)body+=units(3,j=>numbered(co,"horseGuns",4+j,"Horse Artillery Battery","arty"))+
          co("horseHeavy45","Heavy Mortar Support Company","","support");
        else body+=units(3,j=>numbered(co,"horseHeavy45",4+j,"Heavy Mortar Company","support"));
        return column(title,name,"arty",label,d.art,body);
      });
      add("artillery","Artillery",name,"January brigade establishment",cols(bns),DE41Art.icon(name,"arty",d.art,d.number,3));
    }
    previous.support({...d,art44:mounted?"":d.art44,at44:"",scout44:"",eng44:"",signal:0,fieldCompanies:0},add);
    unit("Antitank Battalion "+d.at,d.at,"at",co=>units(mounted?3:2,j=>numbered(co,"stugBattery43",j,"Assault Gun Company","tank"))+
      (mounted?co("flakLight","4th Light Flak Company",4,"flak"):co("fhPak45","3rd Towed Antitank Company",3,"at"))+supply(co));
    unit("Reconnaissance Battalion "+d.recon,d.recon,"recon",co=>co("scoutCar","Armored Car Platoon","","recon","platoon")+
      (mounted?units(2,j=>co("scoutCarrier43","Carrier Platoon "+j,j,"recon","platoon")):
        co("scoutMotor43","Motorized Reconnaissance Company",1,"recon"))+supply(co));
    if(mounted){
      unit("Pioneer Squadron "+d.pioneer,d.pioneer,"engineer",co=>co("engineerMotor","Motorized Pioneer Squadron","","engineer"),1);
      unit("Signal Troops "+d.signal,d.signal,"signals",co=>co("wire","Telephone Company",1,"signals")+
        co("radio","Radio Company",2,"signals")+co("supply","Supply Platoon","","supply","platoon"));
      unit("Field Replacement Battalion "+d.svc,d.svc,"recon",co=>units(4,j=>numbered(co,"replacement",j,"Replacement Squadron","recon")));
    }else{
      unit("Pioneer Battalion "+d.pioneer,d.pioneer,"engineer",co=>units(2,j=>numbered(co,"engineerMotor",j,"Pioneer Company","engineer")));
      unit("Signal Company "+d.signal,d.signal,"signals",co=>co("signals","Armored Signal Company","","signals"),1);
    }
    add("support","Support","Divisional support",mounted?"January brigade establishment":"February corps plan",cols(support));
  };
})();
