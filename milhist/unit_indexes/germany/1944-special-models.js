"use strict";
// The 1944 Nafziger tables distinguish three company establishments for light troops.
// Model panels share the base renderer and equipment silhouette inventory.
(() => {
  const group=(name,kit,men,examples=false)=>({name,kit,men,examples});
  const repeat=(n,name,...args)=>Array.from({length:n},(_,i)=>group(name+" "+(i+1),...args));
  const model=(key,note,...groups)=>DE41Models.models[key]={note,groups};

  model("alpine44","The mountain company has eleven light machine guns and two medium mortars. Pack animals and personnel illustrate one allocation.",
    group("Company headquarters",{mg:2,heavyMortar:2,pack:2},15),...repeat(3,"Mountain platoon",{mg:3,pack:2},33,true));
  model("jaeger44","The May Jäger table gives ten light machine guns per company. This illustration groups nine of them in the rifle platoons.",
    group("Company headquarters",{mg:1,radio:1},9),...repeat(3,"Jäger platoon",{mg:3},33,true));
  for(const mountain of [true,false]){
    model(mountain?"alpineMG44":"jaegerMG44","Twelve heavy machine guns provide sustained fire. The platoon groups illustrate one distribution.",
      group("Company headquarters",{mg:mountain?2:1},9),...repeat(3,"Machine gun platoon",mountain?{hmg:4,pack:4}:{hmg:4},24));
    model(mountain?"alpineAT44":"jaegerAT44","The regimental company combines three 75 mm guns and 36 Panzerschreck launchers. The two groups of launchers belong to the same platoon.",
      group("Antitank gun platoon",mountain?{pak40_44:3,mg:3}:{pak40_44:3},18),
      group("Launcher platoon · Group 1",{panzerschreck44:18,mg:2},21),group("Launcher platoon · Group 2",{panzerschreck44:18,mg:1},21));
  }
  model("alpineHeavy44","The battalion heavy company has four 120 mm mortars and one light machine gun.",
    group("Company headquarters",{mg:1,radio:1},8),...repeat(2,"Heavy mortar section",{mortar120:2,pack:2},12));
  model("jaegerHeavy44","A Jäger heavy company combines light infantry guns with two calibers of mortar and four light machine guns.",
    group("Infantry guns",{infGun:2,mg:1},12),group("Light mortars",{mortar:4,mg:1},12),...repeat(2,"Medium mortar section",{heavyMortar:3,mg:1},15));
  model("reconLight44","Ten light and four heavy machine guns per reconnaissance squadron. A few bicycles illustrate mobility.",
    group("Heavy machine guns",{hmg:4,mg:1},22),...repeat(3,"Cyclist platoon",{bike:3,mg:3},30,true));
  model("reconMixed44","The motorized heavy squadron has a mortar platoon, antitank platoon and infantry gun section.",
    group("Mortar platoon",{heavyMortar:6},30),group("Antitank platoon",{pak40_44:3},18),group("Infantry guns",{infGun:4},24));
  model("pakBattery44","The panel illustrates the twelve-gun version of the towed 75 mm antitank unit. Some establishments called for nine.",
    ...repeat(3,"Antitank platoon",{pak40_44:4,truck:4},24));
  model("lightFlak44","One version of the divisional light antiaircraft company with twelve 20 mm guns.",
    ...repeat(3,"Light gun platoon",{aa:4,truck:4},20));
  model("alpineGuns44","The mountain battery has four 75 mm guns. The outline denotes a light mountain piece and the animals illustrate pack transport.",
    group("Battery headquarters",{radio:1,mg:1},8),...repeat(2,"Gun section",{infGun:2,mg:2,pack:4},14));
  model("fjRifle44","The February parachute table assigns twenty light machine guns and two 120 mm mortars. The panels illustrate one possible distribution.",
    group("Headquarters and mortars",{mg:2,mortar120:2},18),...repeat(3,"Parachute platoon",{mg:6},36,true));
  model("fjHeavy44","The heavy parachute company has eight heavy and three light machine guns, four 120 mm mortars and two light infantry guns.",
    ...repeat(2,"Machine gun platoon",{hmg:4,mg:1},24),group("120 mm mortars",{mortar120:4},24),group("75 mm guns",{infGun:2,mg:1},12));
  model("fjRocket44","The February establishment gives nine 150 mm Nebelwerfer launchers to the regimental rocket company.",
    ...repeat(3,"Rocket platoon",{nebel:3,truck:3},18));
  model("fjEngineer44","The parachute pioneer company combines nine light machine guns with two heavy machine guns and two 120 mm mortars.",
    group("Support",{mortar120:2,hmg:2},22),...repeat(3,"Pioneer platoon",{mg:3},27,true));
  model("alarmFJ44","An illustrative emergency company. Personnel were drawn from several training units and had few supporting weapons.",
    group("Headquarters",{radio:1},6),...repeat(3,"Rifle platoon",{mg:2},24,true));
  model("stug1011","The August return gives four assault guns to Company 1011. The platoon grouping is illustrative.",
    ...repeat(2,"Assault gun section",{stug:2},8));
  model("rhTank44","The Rhodes organization shows fifteen Panzer IV tanks. The three equal groups illustrate their distribution.",
    ...repeat(3,"Panzer IV group",{pzIV:5},25));
  model("rhRifle44","The September chart gives each infantry company eighteen light and four heavy machine guns, two antitank weapons and three medium mortars. Personnel and platoon allocations are illustrative.",
    group("Heavy weapons",{hmg:4,panzerschreck44:2,heavyMortar:3},30),...repeat(3,"Rifle platoon",{mg:6},36,true));
})();
