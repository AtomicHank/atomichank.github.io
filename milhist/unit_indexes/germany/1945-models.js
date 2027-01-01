"use strict";
// Nafziger, Organization German Type 1945 Grenadier Division (T-78, roll 398).
// The return gives company totals. Crew and section allocations are illustrative.
(() => {
  const {models}=DE41Models;
  const group=(name,kit,men,examples=false)=>({name,kit,men,examples});
  const repeat=(n,name,...args)=>Array.from({length:n},(_,i)=>group(name+" "+(i+1),...args));
  const model=(key,note,...groups)=>models[key]={note,groups};
  DE41Kit.flame45=[181,101,'<path d="M9 14Q9 6 18 6H29Q37 6 37 15V78H9ZM41 28Q41 21 47 21H55Q61 21 61 28V74H41ZM4 22H10V66H4ZM9 33H61V40H9ZM9 57H61V63H9ZM16 2H28V9H16ZM77 27H97V23H136V28H170V25H179V37H170V34H130V50H124V35H100L96 53H87L90 36H77Z"/><path d="M23 73C23 119 85 103 85 34M53 72C57 91 72 84 78 64" fill="none" stroke="black" stroke-width="6"/>'];
  model("alarm45","The return names the battalions without giving their company strengths. This rifle company illustrates the role of the emergency troops.",
    group("Company headquarters",{},5),...repeat(3,"Rifle platoon",{mg:1},21,true));
  model("fusilier45","The bicycle company had 128 personnel and nine light machine guns. The first two platoons used assault rifles. Bicycles indicate mobility. The distribution of personnel is illustrative.",
    group("Company headquarters",{bike:6},29),...repeat(2,"Assault platoon",{mg:3,stg44:1,bike:3},33,true),
    group("Rifle platoon",{mg:3,bike:3},33,true));
  model("heavy45","The heavy company supported the three rifle companies with eight heavy machine guns, four light infantry guns and six medium mortars. The groups illustrate the distribution of the 196 men.",
    group("Staff and trains",{mg:1,horse:2,wagon:1},32),group("Machine guns",{hmg:8},48),
    group("75 mm infantry guns",{infGun:4},56),group("81 mm mortars",{heavyMortar:6},60));
  model("regSupport45","The regimental heavy company grouped two 150 mm infantry guns and eight 120 mm mortars in two platoons. The silhouettes show representative crews.",
    group("Heavy gun platoon",{heavyInfGun:2,mg:1},26),group("Mortar platoon",{mortar120:8,mg:4},48));
  model("regAT45","The regiment had 54 Panzerschreck launchers in use and another 18 in reserve. The three platoons illustrate one distribution.",
    group("Staff and reserve",{mg:1,panzerschreck44:18},17),...repeat(3,"Antitank platoon",{mg:1,panzerschreck44:18},50));
  model("tow45","Twelve heavy antitank guns and twelve light machine guns. Gun teams and towing vehicles illustrate a motorized company.",
    ...repeat(3,"Antitank platoon",{pak40_44:4,mg:4,tractor:4},32));
  model("flak45","Nine 37 mm guns and five light machine guns. The platoon assignments illustrate the company table.",
    group("Company headquarters",{mg:2,radio:1},12),...repeat(3,"Flak platoon",{aa:3,mg:1,truck:3},28));
  for(const cycle of [false,true]){
    model(cycle?"cyclePioneer45":"pioneer45","The pioneer company had six flamethrowers, nine light and two heavy machine guns, and two medium mortars. The platoon assignments illustrate the equipment table.",
      group("Support weapons",{hmg:2,heavyMortar:2},18),
      ...repeat(3,"Pioneer platoon",{mg:3,flame45:2,...(cycle?{bike:4}:{})},31,true));
  }
  model("field75_45","The light artillery battalion’s third battery used six 75 mm field guns. Tractors represent the tracked towing vehicles.",
    ...repeat(3,"Field gun section",{pak40_44:2,mg:1,tractor:2},16));
  for(const heavy of [false,true]){
    model(heavy?"howitzer150_45":"howitzer105_45","Four "+(heavy?"150":"105")+" mm howitzers and four light machine guns per battery in the Nafziger table. The teams illustrate horse transport.",
      group("Battery headquarters",{radio:1},10),...repeat(2,"Howitzer platoon",{[heavy?"heavyGun":"gun"]:2,mg:2,horse:4},22),
      group("Ammunition",{wagon:2,horse:4},12));
  }
  model("replacement45","A training company with a representative selection of the battalion’s weapons. The table lists the weapons for the battalion as a whole.",
    group("Company headquarters",{mg:1},8),...repeat(3,"Training platoon",{mg:3,stg44:2},30,true));
})();
