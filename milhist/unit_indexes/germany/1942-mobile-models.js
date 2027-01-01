"use strict";
// Niehorster, Mechanized Army Divisions, 28 June 1942, pp. 36–38, 42–43,
// 48–50 and 65–72. These are establishments, not vehicle strength returns.
(() => {
  const kit=DE41Kit, models=DE41Models.models;
  const path=d=>'<path d="'+d+'"/>';
  const wheels=(x,y,n,dx,r)=>Array.from({length:n},(_,i)=>
    '<circle cx="'+(x+i*dx)+'" cy="'+y+'" r="'+r+'"/>').join("");
  // The 214th used French light tanks and SOMUAs, not Czech 38(t)s.
  kit.hotchkiss=[171,102,
    path("M5 54L15 40 57 35 62 26 67 15 75 12Q77 0 96 4L102 11 115 14 125 29 136 29V33H169V38H132V43H118L135 45 151 58 138 71H29Z")+
    '<path fill-rule="evenodd" d="M3 53H154L150 74 129 98H26L3 76ZM9 60V72L29 92H126L145 72V60Z"/>'+
    wheels(30,80,6,19,10)+wheels(17,66,2,120,11)];
  kit.somua=[200,100,
    path("M5 47L19 35H72L80 23 87 12 100 10Q104 1 118 3L125 10 136 12 146 23 164 25V28H198V33H164V36H147L149 42 169 44 184 56V71H9Z")+
    '<path fill-rule="evenodd" d="M2 51H186L177 78 157 97H24L3 73ZM10 57V70L28 91H154L173 73V57Z"/>'+
    wheels(29,81,9,16,9)+wheels(16,65,2,152,12)];
  // An open fighting compartment and high gun shield distinguish the
  // self-propelled antitank gun from the low assault gun profile.
  kit.spPak42=[228,106,
    path("M4 58L12 51H30L35 13H76L78 8H106L116 2 128 27H163V30H214V26H226V39H214V36H163V40H130L134 51 168 56 175 68H5Z")+
    '<path fill-rule="evenodd" d="M3 63H174L163 90 145 103H27L4 82ZM12 70V79L30 97H143L161 83V70Z"/>'+
    wheels(40,83,4,30,14)+wheels(18,75,2,137,11)];
  const group=(name,kit,men)=>({name,kit,men});
  const platoons=(n,label,kit,men)=>Array.from({length:n},(_,i)=>group(label+" platoon "+(i+1),kit,men));
  const model=(note,...groups)=>({note,groups});

  for(const [key,caliber] of [["sp75","75"],["sp76","76.2"]]){
    models[key]=model("Two platoons each have three self-propelled "+caliber+" mm antitank guns. The profile represents an open-topped tank destroyer. The chassis varied.",
      group("Company headquarters",{car:1,radio:1}),...platoons(2,caliber+" mm antitank",{spPak42:3}),group("Ammunition",{truck:2}));
  }
  models.sp76nine=model("The June SS antitank table lists nine self-propelled 76.2 mm guns on Czech 38(t) chassis. Each platoon has three guns.",
    group("Company headquarters",{car:1,radio:1}),...platoons(3,"76.2 mm antitank",{spPak42:3}));
  for(const [key,caliber,count] of [["at50","50",3],["at75","75",3],["at76","76.2",3],["at76six","76.2",2]]){
    models[key]=model("The company has "+(count*3)+" towed "+caliber+" mm antitank guns. The silhouettes illustrate the gun and tow vehicle in each section.",
      group("Company headquarters",{car:1}),...platoons(count,caliber+" mm antitank",{at:3,tractor:3}));
  }
  models.atMix=models.mixedAT50;
  models.atLt=model("Two light platoons each have four 37 mm guns. The medium platoon has three 50 mm guns.",
    group("Company headquarters",{car:1}),...platoons(2,"37 mm antitank",{at:4,truck:4}),group("50 mm antitank platoon",{at:3,tractor:3}));
  for(const [key,caliber] of [["africaRifle","50"],["africaRifle90","76.2"]]){
    models[key]=model("KStN 1114 (Afr), 23 April 1942. Each platoon has two rifle squads, a 28 mm antitank weapon, a "+caliber+" mm gun and an 81 mm mortar. The figures illustrate ten men per squad. The antitank section accounts for two of the six light machine guns in each platoon.",
      group("Company headquarters",{motorcycle:4,car:2,hmg:2,truck:2}),
      ...platoons(3,"Rifle",{mg:6,atRifle:1,at:1,heavyMortar:1,truck:4,tractor:1},20).map(p=>({...p,examples:true})));
  }
  models.bicycle42=model("KStN 356, 1 November 1941. Each of the three platoons has four bicycle squads with one light machine gun apiece and a motorcycle mortar section. Figures illustrate ten riders per squad.",
    group("Squadron headquarters",{motorcycle:2,car:1}),
    ...platoons(3,"Bicycle infantry",{mg:4,mortar:1,motorcycle:2,bike:40},40).map(p=>({...p,examples:true})));
  for(const [key,name,crew] of [["pzIII","Panzer III",5],["pz38","Panzer 38(t)",4]]){
    models[key+"42"]=model("KStN 1171, 1 November 1941. Company headquarters has five Panzer IIs and two "+name+" tanks. Three platoons each have five "+name+" tanks. Figures represent crews. Actual stocks, especially Panzer IIs, were often lower.",
      group("Company headquarters",{pzII:5,[key]:2},15+crew*2),...platoons(3,name,{[key]:5},crew*5));
  }
  models.pzMedium42=model("The 1942 allocation restricted the KStN 1175 medium company to two Panzer IV platoons. The headquarters has two Panzer IVs and five Panzer IIs. Figures represent tank crews.",
    group("Company headquarters",{pzII:5,pzIV:2},25),...platoons(2,"Panzer IV",{pzIV:4},20),group("Maintenance",{truck:1,tractor:2}));
  models.ssMedium42=model("The SS table illustrates the full KStN 1175 establishment. Three platoons of four Panzer IVs accompany two Panzer IVs and five Panzer IIs at headquarters. Actual holdings varied.",
    group("Company headquarters",{pzII:5,pzIV:2},25),...platoons(3,"Panzer IV",{pzIV:4},20));
  models.africa42=model("The 15th and 21st Panzer Divisions grouped their Panzer IIIs in four platoons of five with two at headquarters. The figures represent crews. Panzer II tanks served elsewhere in the battalion.",
    group("Company headquarters",{pzIII:2},10),...platoons(4,"Panzer III",{pzIII:5},25),group("Maintenance",{truck:1,tractor:2}));
  models.french42=model("KStN 1171c, 1 April 1941. Each platoon pairs a SOMUA S35 with four Hotchkiss tanks. Two more SOMUAs serve at company headquarters. The silhouettes illustrate the crews.",
    group("Company headquarters",{somua:2},6),...platoons(3,"Light tank",{somua:1,hotchkiss:4},11));
  models.frenchStaff42=model("The headquarters company of Panzer Battalion 214 used three SOMUAs and five Hotchkiss tanks, including command vehicles.",
    group("Signal platoon",{somua:2,hotchkiss:1}),group("Light tank platoon",{somua:1,hotchkiss:4}));
  models.tankExample42=model("Illustrative tank company. The formation history lists the company without a reliable breakdown of tank types. The vehicles illustrate the headquarters and three platoons.",
    group("Company headquarters",{pzIII:2},10),...platoons(3,"Tank",{pzIII:5},25));
  models.gdAssault42=model("KStN 446, 1 November 1941. Each of the three batteries had one assault gun at headquarters and two in each of three platoons. Figures represent gun crews.",
    group("Battery headquarters",{stug:1,radio:1},4),...platoons(3,"Assault gun",{stug:2,trailer:1},8));
  window.DETanks42=(d,add)=>{
    if(!d.tank) return;
    const {ordinal,diagramFor,column,row}=DEUnits;
    const {icon}=DE41Art;
    const solo=d.tankSolo, code=d.tankCode||d.tank, name=typeof d.tank==="number"?
      (solo?"Panzer Battalion ":"Panzer Regiment ")+d.tank:d.tank;
    const main=d.tankType==="pz38"?"pz38":"pzIII";
    const light=d.tankType+"42";
    const extra=d.id==="21pz"?2:1;
    const staff=diagramFor(name,code);
    const base=group("Signal platoon",{[main]:3,radio:2});
    models.regTankStaff42=model("The regimental headquarters groups two command tanks and one standard vehicle in the signal platoon. Each light platoon has five Panzer IIs. The 21st Panzer Division had an extra light platoon.",
      base,...platoons(extra,"Light tank",{pzII:5}));
    models.bnTankStaff42=model("KStN 1150, 1 November 1941. The signal platoon includes two command tanks and one ordinary tank. Three Panzer IIs accompany the engineers. The 21st Panzer Division had an extra light platoon.",
      base,...platoons(extra,"Light tank",{pzII:5}),group("Engineer platoon",{pzII:3,truck:2}));
    const columns=d.tankCompanies.map((numbers,i)=>{
      const roman=d.tankIds[i], ref=solo?code:roman+"/"+code;
      const title=solo?name:"Panzer Battalion "+ref;
      const co=diagramFor(title,ref);
      let body=co(d.tankType==="french"?"frenchStaff42":d.tankType==="tankExample"?"staffGroup":"bnTankStaff42","Headquarters Company","HQ","hq");
      for(const no of numbers){
        const medium=d.tankMediumNos.includes(no);
        const role=d.tankType==="tankExample"?"":medium?"Medium ":"Light ";
        body+=co(medium?(d.type==="ss"?"ssMedium42":"pzMedium42"):light,ordinal(no)+" "+role+"Panzer Company",no,"tank");
      }
      if(solo&&d.tankWorkshop!=="company")body+=co("repairPlatoon","Workshop Platoon","","maintenance","platoon");
      if(d.id==="25pz")body+=co("at50","514th Antitank Company",514,"at");
      return column(title,solo?d.german:name,"tank",solo?code:roman,solo?d.number:code,body);
    }).join("");
    let troops=d.tankHQ?staff("regTankStaff42","Regimental HQ","HQ","hq",""):"";
    if(!solo||d.tankWorkshop==="company")troops+=d.tankWorkshop==="platoon"?
      staff("repairPlatoon","Workshop Platoon","","maintenance","platoon"):staff("maintenance","Workshop Company","","maintenance");
    add("panzer","Panzer "+code,name,d.tankType==="tankExample"?"Illustrative company equipment":"Authorized organization · Actual holdings varied",
      '<div class="columns">'+columns+'</div>'+(troops?row(d.tankHQ?"Regimental troops":"Workshop",troops):""),
      solo||!d.tankHQ?"":icon(name,"tank",code,d.number,3));
    if(d.id==="gd"){
      const title="Assault Gun Battalion Großdeutschland",co=diagramFor(title,"GD");
      add("assault","Assault guns",title,"Sturmgeschütz-Abteilung Großdeutschland",
        row("Headquarters and batteries",co("staffGroup","Headquarters Battery","HQ","hq")+
          [1,2,3].map(i=>co("gdAssault42",ordinal(i)+" Assault Gun Battery",i,"arty")).join("")),
        icon(title,"arty","GD",d.number,2));
    }
  };
})();
