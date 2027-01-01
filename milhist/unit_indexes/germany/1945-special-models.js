"use strict";
// Dated company tables and battery returns. Profiles stand for weapon classes
// when a captured piece lacks a separate image in the equipment library.
(() => {
  const group=(name,kit,men,examples=false)=>({name,kit,men,examples});
  const repeat=(n,name,...args)=>Array.from({length:n},(_,i)=>group(name+" "+(i+1),...args));
  const model=(key,note,...groups)=>DE41Models.models[key]={note,groups};
  // Same carriage as the 1943 heavy artillery chart, without its division-specific hooks.
  DE41Kit.moerser21=[271,120,'<path d="M1 104H23L116 70 135 58 182 67 191 84H133L42 109 30 117H8ZM59 106H223V114H59ZM123 53L156 45 181 57V78H115Z"/>'+
    '<circle cx="159" cy="91" r="27"/><circle cx="124" cy="92" r="24"/><path d="M93 56L116 40 139 43 209 16 214 34 126 74H106ZM124 43L259 0 269 19 138 65Z"/>'];
  DE41Kit.t34ski=[240,98,'<path d="M4 60L23 32H32V28H75L89 11H97V4H113V7H123L136 18H147V22H239V29H145L139 34H153L182 53L194 57V63H7Z"/>'+
    '<path fill-rule="evenodd" d="M7 60H191L170 94H29ZM18 66L32 89H166L180 66Z"/>'+
    [0,1,2,3,4].map(i=>'<circle cx="'+(40+i*29)+'" cy="78" r="14"/>').join("")+'<circle cx="19" cy="67" r="10"/><circle cx="179" cy="67" r="10"/>'];
  model("ski45","The January ski table assigns nine light machine guns and two assault platoons. The individual riflemen illustrate a typical distribution.",
    group("Company headquarters",{radio:1},12),...repeat(2,"Assault platoon",{stg44:1,mg:3},33,true),group("Rifle platoon",{mg:3},33,true));
  model("skiHeavy45","The heavy company has eight heavy machine guns, one light machine gun, four 75 mm infantry guns and six medium mortars.",
    group("Machine guns",{hmg:8,mg:1},40),group("Infantry guns",{infGun:4},24),...repeat(2,"Mortar section",{heavyMortar:3},15));
  model("skiSupport45","The motorized support company brings together light Flak, machine guns and antitank weapons.",
    group("Mobile Flak",{aa:8},32),group("Machine guns",{hmg:6},30),group("Antitank guns",{pak40_44:6,mg:1},36),group("Antitank rifles",{atRifle:18},18));
  model("skiTank45","The 7 January establishment includes 22 captured T-34s in the armored company. Platoon groupings illustrate the allocation.",
    group("Headquarters",{t34ski:2},8),...repeat(4,"Tank platoon",{t34ski:5},20));
  model("skiStuG45","Each of the two assault gun companies has ten vehicles and twelve light machine guns.",
    group("Headquarters",{stug:1},4),...repeat(3,"Assault gun platoon",{stug:3,mg:4},12));
  model("skiGun45","Six self-propelled 150 mm infantry guns. The profile illustrates a tracked gun carriage.",
    group("Headquarters",{mg:1},6),...repeat(3,"Gun section",{hummel43:2,mg:2},12));
  model("skiMortar45","Each of three motorized batteries includes twelve 120 mm mortars and seven light machine guns.",
    group("Battery headquarters",{mg:1},6),...repeat(3,"Mortar platoon",{mortar120:4,mg:2},24));
  model("skiTraining45","Two replacement companies appear in the January return. The crews illustrate training groups.",
    group("Machine guns",{mg:10,hmg:4},28),group("Mortars",{heavyMortar:2,mortar120:1},16),group("Flamethrower",{flame45:1},3));
  model("norwayGuns45","The 14th Field Division combined four 105 mm howitzers with four Norwegian 75 mm guns in each light battery.",
    ...repeat(2,"Howitzer section",{gun:2},12),...repeat(2,"Light gun section",{infGun:2},12));
  model("norwayAT45","The company combined six 75 mm guns with three 50 mm guns. The silhouettes denote medium and heavy antitank weapons.",
    ...repeat(2,"75 mm platoon",{pak40_44:3},18),group("50 mm platoon",{at:3},15));
  model("arcticAT45","The first company lists three 75 mm and six 50 mm guns.",
    group("75 mm platoon",{pak40_44:3},18),...repeat(2,"50 mm platoon",{at:3},15));
  model("captured45","The detachment had six captured French tanks. One outline represents both gun variants.",
    group("37 mm gun tanks",{pzII:5},15),group("47 mm gun tank",{pzII:1},3));
  model("norwayATlight45","Nine 50 mm antitank guns in the January return.",...repeat(3,"Antitank platoon",{at:3},15));
  for(const [key,kit,count] of [["fr155","heavyGun",6],["cz100","gun",4],["it75","infGun",4],["heavy210","moerser21",4],["light105","gun",4],["yugo105","gun",5]]){
    model(key+"Crete","The 7 January return gives "+count+" guns and two light machine guns. The outline represents the class of gun.",
      group("Headquarters",{mg:2},8),group("Firing section 1",{[kit]:Math.ceil(count/2)},18),group("Firing section 2",{[kit]:Math.floor(count/2)},18));
  }
})();
