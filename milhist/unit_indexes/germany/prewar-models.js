"use strict";
(() => {
  const {models}=DE41Models;
  const kit=DE41Kit;
  const group=(name,equipment,men=0,examples=false)=>({name,kit:equipment,men,examples});
  const platoons=(count,equipment,men,rifles=false)=>Array.from({length:count},(_,i)=>group("Platoon "+(i+1),equipment,men,rifles));
  const model=(key,note,...groups)=>{models[key]={note,groups}};
  models.gebGuns.note="The heavy company combines a light infantry gun platoon and a mortar platoon.";
  models.gebMG.note="The staff company has a pioneer platoon and a machine gun platoon with four heavy machine guns.";
  // Heavy water-cooled gun on the sled mount, short and medium trench mortars,
  // split-trail field piece and mobile searchlight, all in side elevation.
  kit.sledMG=[160,87,'<path d="M4 16H13V12H87V9H119V13H128V30H116V38H109V31H79V25H13V21H4Z M36 78Q29 83 16 74L14 79Q25 87 39 84H151V78Z"/><path d="M57 79L97 29L133 79H57L109 41M52 80L37 38L75 64M101 27L114 18M78 52H121" fill="none" stroke="black" stroke-width="5"/>'];
  kit.trench=[115,95,'<path d="M8 18L24 6L77 59L59 73ZM5 16L22 2L28 8L10 23ZM14 80H111V89H14ZM31 77L57 47L86 53L97 82H75L57 62L46 81Z"/><circle cx="63" cy="66" r="24" fill="none" stroke="black" stroke-width="6"/>'];
  kit.mediumTrench=[130,113,'<path d="M21 16L48 3L77 68L49 82ZM16 19L49 1L55 11L19 26ZM11 100H127V109H11ZM56 64L95 34L100 39L77 79L111 93V102H38Z"/><circle cx="72" cy="79" r="29" fill="none" stroke="black" stroke-width="7"/>'];
  kit.field77=[209,102,'<path d="M5 17L107 31L140 42L137 53L119 51L98 58L91 48L58 41L59 33L4 23ZM97 12L102 14L91 64L83 62ZM97 50L202 92L207 99L178 97L88 59Z"/><circle cx="88" cy="64" r="34" fill="none" stroke="black" stroke-width="6"/><path d="M54 64H122M88 30V98M64 40L112 88M64 88L112 40M58 48L118 80M72 94L104 34" stroke="black" stroke-width="3"/>'];
  model("rwMG","Twelve MG 08 heavy machine guns. Crew figures and horse transport illustrate the gun teams.",
    ...platoons(3,{sledMG:4,cart:4,horse:4},24));
  model("rwMortars","The regimental trench mortar company had six 7.5 cm and two 17 cm mortars. The diagrams show illustrative gun crews.",
    group("Light platoon 1",{trench:3,cart:3},18),group("Light platoon 2",{trench:3,cart:3},18),group("Medium platoon",{mediumTrench:2,wagon:2},16));
  model("rwHorse","Four riding squadrons and a training squadron formed the core of a Reichswehr mounted regiment. The riding squadron carried six light machine guns. The riders are representative.",
    ...platoons(3,{horse:8,mg:2},8,true));
  model("rwHorseMG","Regimental heavy machine gun platoon with eight MG 08s.",group("Gun teams",{sledMG:8,horse:8},24));
  model("rwHorseMortar","Two light trench mortars for the mounted regiment.",group("Mortar teams",{trench:2,horse:6},8));
  model("rwTraining","A sample instruction group. The recruits, instructors and weapons illustrate training roles.",
    group("Instructors",{mg:1},4),...platoons(2,{mg:1},13,true));
  model("rwNCO","Representative section leaders and trainees at the regimental school.",group("Instructors",{},4),group("Candidate section",{mg:2},16,true));
  model("rwField","Four 7.7 cm field guns. The figures and horse teams illustrate the battery.",...platoons(2,{field77:2,horse:8,wagon:2},12));
  model("rwHowitzer","A battery of four 10.5 cm light field howitzers. Horses and gun crews are illustrative.",...platoons(2,{gun:2,horse:8,wagon:2},12));
  model("rwLight34","Light battery under the 1934 expansion plan. Each battery had three guns.",...platoons(3,{gun:1,horse:4},7));
  model("rwHeavy34","Heavy horse-drawn battery. Three guns illustrate the 1934 battery establishment.",...platoons(3,{heavyGun:1,horse:6},8));
  model("rwMotor34","Representative motorized artillery battery with three guns and towing vehicles.",...platoons(3,{heavyGun:1,tractor:1},8));
  model("rwMotor","Illustrative motor transport detachment. The motor battalions also provided cadres for reconnaissance and antitank units.",...platoons(2,{truck:4,motorcycle:1},10));
  model("rwTrain","Representative horse transport detachment. Some transport staffs also trained specialist troops.",...platoons(2,{horse:8,wagon:4},8));
  model("rwAid","An illustrative medical detachment with stretcher bearers and transport.",group("Medical staff",{wagon:1,horse:2},6),group("Bearer section",{},12));
  model("rwFlak","Illustrative light automatic guns and crews of a motorized Army antiaircraft company.",...platoons(3,{aa:4,truck:4},16));
  model("rwMG16","The independent machine gun battalions used motor transport. Each company had sixteen heavy machine guns.",...platoons(4,{hmg:4,truck:3},20));
  model("rwLightTank","Panzer I training example. Early crews trained with the vehicles available to them. The two platoons illustrate a partial issue.",
    group("Command",{pzI:1},2),...platoons(2,{pzI:5},10));
  model("rwTank37","A 22-tank company based on the issue of Panzer I Ausf. A vehicles to Panzer Regiment 8 in 1937. The platoon grouping is illustrative.",
    group("Command",{pzI:2},4),...platoons(4,{pzI:5},10));
  model("rwTank38","A representative light company during the introduction of the Panzer II. Vehicle types and quantities varied by regiment.",
    group("Command",{pzII:2},6),...platoons(2,{pzII:5},15),group("Platoon 3",{pzI:5},10),group("Platoon 4",{pzI:5},10));
  model("rwSearch","A mobile searchlight battery. The light sections, crews and trucks are illustrative.",...platoons(3,{searchlight:2,truck:2},10));
  model("rwBalloon","A barrage balloon detachment. The balloon and ground crew illustrate the role.",group("Balloon section",{balloon:1,truck:1},9));
  model("rwBorder","A representative border infantry company. The roster identifies the number of companies, but individual armament is uncertain.",...platoons(3,{mg:3},30,true));
  model("rwBike","Illustrative bicycle troops in a mounted formation.",...platoons(3,{cycle:8,mg:2},8,true));
  model("rwTruckRifle","A truck-borne rifle company before the introduction of the 1937 tables. The transport and crews are illustrative.",...platoons(3,{truck:3,mg:3},30,true));
  model("rwCycle","Illustrative early motorcycle platoons and their light machine guns.",...platoons(3,{motorcycle:8,mg:3},16,true));
  model("rwMotorMG","Heavy machine guns on motor transport. Vehicles and personnel illustrate the company’s role.",...platoons(3,{hmg:4,truck:3},20));
  model("rwGuard","Guard duty in Berlin rotated among the infantry regiments. The figures illustrate a rifle detachment.",...platoons(3,{mg:3},20,true));
  models.rwRifle={
    note:"Each of three platoons has three squads with a light machine gun per squad. The illustration uses 13 men per squad, including the gun team. Headquarters and transport are examples.",
    draw(no,{marker,men,art,g,rule,line,team,seq,uniform}){
      const head=g(20,265,marker("hq",154,96,61,"HQ",no,"section")+
        men(["officer",...uniform(6)],301,147,109,55)+rule(22,198,668)+
        men(uniform(10,"crew"),96,347,103,58)+art("horse",105,398,167)+team(303,390,290,"wagon",2));
      const platoon=i=>g(i===1?20:770,i===0?265:875,
        marker("infantry",209,82,53,i+1,no,"platoon")+
        men(["officer",...uniform(3)],358,132,102,63)+rule(22,164,668)+
        seq(3,j=>g(0,182+132*j,marker("infantry",68,58,31,j+1,i+1,"squad")+
          men(["leader",...uniform(8),...uniform(4,"crew")],143,106,86,34)+art("mg",568,38,119))));
      return line("M750 265V1476",2.5,"#b9bdc1")+rule(24,870,1452)+head+seq(3,platoon);
    }
  };
})();
