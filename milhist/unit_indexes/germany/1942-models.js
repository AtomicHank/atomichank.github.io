"use strict";
// The 1942 charts share the earlier SVG layout. Quantities below are
// establishment examples except where a division’s dated list gives a total.
(() => {
  const {models:m}=DE41Models;
  const group=(name,kit,men,examples=false)=>({name,kit,men,examples});
  const repeat=(n,name,...rest)=>Array.from({length:n},(_,i)=>group(name+" "+(i+1),...rest));
  const make=(key,note,...groups)=>m[key]={note,groups};
  m.inf42={note:"The infantry tables show twelve light machine guns, three antitank rifles and two light mortars. Four ten-man squads form each platoon. The distribution of the mortars and the headquarters and train personnel are illustrative."};
  m.hq.note="Liaison, local defense and command vehicles illustrate the headquarters role.";
  m.ambulance.note="KStN 1365 illustrates three ambulance sections with five vehicles each.";
  m.mixedAT50.note="This mixed company has four 37 mm and six 50 mm guns. Transport is illustrative.";
  m.reconHeavy.note="Selected weapons and transport illustrate the heavy reconnaissance company.";
  m.signals.note="A regimental signal detachment with field telephone and radio equipment.";
  m.engineerMotor.note="Motorized pioneer platoons with representative transport and antitank rifles.";
  m.pzGun.note="Two platoons with two light infantry guns apiece and one platoon with two heavy infantry guns.";
  m.replacement.note="This replacement company illustrates the distribution of light machine guns and mortars among the platoons.";
  m.supply.note="Supply platoons and representative transport. The number of vehicles varied with the formation.";
  m.parachuteGuns.note="Six light guns illustrate a parachute artillery battery.";
  make("regMG42","The regimental machine gun company has eight heavy machine guns. The two platoons illustrate their distribution.",
    ...repeat(2,"Machine gun platoon",{hmg:4,wagon:3},24));
  make("regAT42","Six 37 mm and four 50 mm guns with mixed transport. The platoon breakdown illustrates the company allowance.",
    ...repeat(2,"37 mm platoon",{at:3,horse:6},18),group("50 mm platoon",{at:4,tractor:4},24));
  make("regAT385","The 385th’s regiment has three Czech 37 mm and four 50 mm guns.",
    group("37 mm platoon",{at:3,horse:6},18),group("50 mm platoon",{at:4,tractor:4},24));
  make("at377","Each of the two antitank companies in the 377th’s mobile battalion has six guns of each caliber.",
    ...repeat(2,"37 mm platoon",{at:3,truck:3},18),...repeat(2,"50 mm platoon",{at:3,tractor:3},18));
  make("at305","Eight French 75 mm guns in one of the 305th’s two antitank companies. The sections illustrate the distribution.",
    ...repeat(4,"75 mm section",{gun:2,truck:2},12));
  make("horseMix42","The 113th’s first two antitank companies each had four 37 mm and six 50 mm guns. Horse teams illustrate the transport.",
    group("37 mm platoon",{at:4,horse:8},24),...repeat(2,"50 mm platoon",{at:3,horse:6},18));
  make("horse50","The 113th’s third company had nine horse-drawn 50 mm guns.",...repeat(3,"50 mm platoon",{at:3,horse:6},18));
  for(const [key,gun,caliber] of [["threeLight","gun",105],["threeHeavy","heavyGun",150]])
    make(key,"Three "+caliber+" mm howitzers per battery. The crews and draft teams illustrate the firing sections.",
      group("Fire direction",{radio:1,mg:2},8),...repeat(3,"Gun section",{[gun]:1,horse:6},9));
  // Six-barrel 15 cm Nebelwerfer 41 on its two-wheel carriage.
  DE41Kit.nebel=[184,115,'<g transform="rotate(-24 102 48)"><path d="M42 24H181V34H42ZM34 36H175V46H34ZM42 48H181V58H42ZM54 22H60V61H54ZM138 22H144V61H138ZM90 55H112V75H90Z"/></g><path d="M99 53L130 71 124 82H76L8 109H1V102L83 65Z"/><circle cx="109" cy="88" r="26"/>'];
  make("support385","The 385th’s regimental support company had eight 81 mm mortars and three 150 mm rocket launchers.",
    ...repeat(2,"Mortar platoon",{heavyMortar:4},24),group("Rocket platoon",{nebel:3,truck:3},18));
  make("field75","A 75 mm field battery example. The silhouettes illustrate the gun crews and transport.",
    ...repeat(2,"Firing platoon",{infGun:2,horse:6},14));
  make("nebel42","Six 150 mm Nebelwerfer launchers and two light machine guns per battery. Three pairs of launchers illustrate the firing sections.",
    group("Battery headquarters",{radio:1,mg:2},8),...repeat(3,"Rocket section",{nebel:2,truck:2},12));
  make("motor42","KStN 1114, 1 November 1941. Three squads with two light machine guns each form a rifle platoon. The heavy platoon has four heavy machine guns and two 81 mm mortars. The figures illustrate the squads.",
    group("Company headquarters",{motorcycle:3,car:1}),...repeat(3,"Motorized platoon",{mg:6,atRifle:1,truck:6},30,true),
    group("Heavy platoon",{hmg:4,heavyMortar:2,truck:7}));
  make("support42","The motorized heavy company combines antitank, infantry gun and engineer platoons. The antitank weapons varied by battalion.",
    group("50 mm platoon",{at:3,tractor:3}),group("Infantry gun platoon",{infGun:2,truck:2}),
    group("Pioneer platoon",{mg:4,truck:4},32),group("Light antitank section",{atRifle:3,truck:3}));
  make("cycle42","KStN 1112. The three reconnaissance platoons each include three motorcycle squads. The heavy platoon has four heavy machine guns and two mortars.",
    group("Company headquarters",{motorcycle:3,car:1}),...repeat(3,"Motorcycle platoon",{motorcycle:12,mg:6,atRifle:1,car:2},30,true),
    group("Heavy platoon",{motorcycle:16,hmg:4,heavyMortar:2,truck:3}));
  make("scout42","KStN 1162. Six heavy armored cars and three light platoons of six vehicles include the radio variants.",
    group("Heavy armored cars",{armoredCar:6}),...repeat(3,"Light platoon",{armoredCar:6}));
  make("search42","Mobile searchlight sections and their supporting transport. The number of sections is illustrative.",
    ...repeat(3,"Searchlight section",{searchlight:2,truck:2},10));
  make("cadre42","Three light machine guns per cadre company. The groups illustrate the work of the instructors.",...repeat(3,"Cadre group",{mg:1},10,true));
  make("legion42","The October training table lists thirteen light machine guns and three light mortars per rifle company. The grouping and personnel are illustrative.",
    group("Company headquarters",{mg:1},8,true),...repeat(3,"Rifle platoon",{mg:4,mortar:1},40,true));
  make("construction42","The 162nd’s construction companies in the second battalions had three light machine guns apiece. The platoons, transport and personnel are illustrative.",
    ...repeat(3,"Construction platoon",{mg:1,truck:1},25,true));
})();
