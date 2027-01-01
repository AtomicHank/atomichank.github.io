"use strict";
// Supplement the 1st Division drawings with profiles for other establishments.
// The vehicles are schematic side views, drawn at different display scales.
(() => {
  const kit=DE41Kit;
  kit.searchlight=[140,132,'<path d="M11 24L57 1L84 53L38 76ZM3 25L60 0L63 6L7 32ZM69 7Q115 49 83 54ZM21 79H103V95H21ZM10 96H122L139 110L131 114L112 108H10ZM55 54H68V90H55Z"/><circle cx="64" cy="108" r="22"/>'];
  const path=d=>`<path d="${d}"/>`;
  const wheels=(x,y,count,step,r)=>Array.from({length:count},(_,i)=>
    `<circle cx="${x+i*step}" cy="${y}" r="${r}"/>`).join("");
  function tank(upper,gear) {
    const tracks=`<path fill-rule="evenodd" d="M6 56H161L154 77 139 88H26L8 72ZM14 62L20 73 29 81H137L149 73 154 62Z"/>`;
    return [212,94,tracks+gear+path("M1 50H12L18 38H137L148 47H161L169 54H3Z"+upper)+wheels(17,65,2,134,9)+wheels(39,61,4,29,4)];
  }
  kit.pzII=tank("M54 39V29H66L70 12H86V7H104V12H115L128 26H155V29H208V32H153V35H125V40Z",wheels(37,73,5,23,11));
  kit.pzIII=tank("M35 38L41 30H57L62 14H69V5H86V14H102L120 23H134V26H160V28H211V33H160V35H133V40Z",wheels(34,74,6,20,9));
  kit.pzIV=tank("M28 38V32H44V16H63V12H69V4H87V14H110L120 19H135V23H147V25H186V33H147V36H131L127 40Z",wheels(34,75,8,14,7));
  kit.pz35=tank("M51 39L56 28V17H66V9H73V4H86V14H107L117 20H130V25H152V27H202V32H148V35H129V41Z",wheels(34,75,8,14,7));
  kit.pz38=tank("M51 39V31H61V13H72V5H91V13H113L124 21H131V24H155V26H210V31H155V34H130V40Z",wheels(39,72,4,29,14));
  const halftrackHull=path("M2 40L10 20H96L104 8H128L140 29 171 36 181 49 178 60H167Q155 38 139 60H118V53H12ZM125 16H111V26H132Z")+
    `<path fill-rule="evenodd" d="M4 52H126L119 69 104 80H20L6 67ZM12 58L22 75H104L116 58Z"/>`+
    wheels(24,66,6,16,9)+wheels(154,67,1,1,15);
  kit.carrier=[185,85,halftrackHull+path("M17 22V10H25V5H51V11H87V14H46V22Z")];
  // Sd.Kfz. 251/10 and 251/2. Each mounted weapon and carrier is a single profile.
  kit.carrierAT=[185,109,'<g transform="translate(0 24)">'+halftrackHull+'</g>'+
    path("M72 45L80 26H65V13H77V8H94L91 3H103L115 33H96L95 45ZM100 13H126V15H176V21H126V23H100Z")];
  kit.carrierMortar=[185,109,'<g transform="translate(0 24)">'+halftrackHull+'</g>'+
    path("M48 45L72 6 70 4 73 0 83 6 80 11 78 10 59 45ZM61 20L66 19 88 43H81Z")];
  kit.stug=[223,88,path("M1 43L14 35H43L58 17H75V10H95V17H120L130 28H147V30H218V37H146L155 44H170V50H2Z")+
    `<path fill-rule="evenodd" d="M4 52H169L143 82H29ZM14 57L32 76H141L158 57Z"/>`+wheels(34,67,6,21,10)];
  // A high, open shield on the Panzer I chassis distinguishes the 15 cm gun from a StuG.
  kit.sig33=[187,122,path("M4 79V64H21V43L31 36H67V14H80V8H128L134 23H151V26H184V40H152V45H138L147 69H162V81Z")+
    '<path fill-rule="evenodd" d="M7 83H163L138 116H30ZM18 89L35 110H135L151 89Z"/>'+
    wheels(40,100,5,23,11)+wheels(21,90,2,127,8)];
  kit.panhard=[198,90,path("M3 49L19 31H63L69 12H77V6H99V12H122L128 21H141V24H195V28H130V34H150L159 44H178L187 55V62H166Q145 33 124 62H66Q44 33 21 62H3Z")+
    wheels(43,67,2,102,21)];
  kit.pack=[155,118,`<use href="#horse" width="155" height="118"/>`+path("M53 48V24H101L105 39H119L113 59H58ZM64 22V17H94V22Z")];
  kit.flak88=[194,108,path("M8 18L11 11 111 53 122 51 146 64 142 72 115 65 103 81H134V89H155V95H191V99H102L80 106H67L79 98H4V94H43V90H73L87 77 83 62 59 50 63 43 32 30 35 27ZM95 35L104 39 87 77H78Z")];
  const models=DE41Models.models;
  const group=(name,kit={},men)=>({name,kit,men});
  const repeat=(n,label,kit,men)=>Array.from({length:n},(_,i)=>group(label+" "+(i+1),kit,men));
  const company=(note,...groups)=>({note,groups});
  const selected="The grouped silhouettes show selected equipment. Personnel and vehicle totals are not recorded for this individual unit.";
  const platoons=(note,name,equipment,transport={truck:1})=>company(note,
    group("Company headquarters",transport),...repeat(3,name,equipment));
  const staff=company("The staff, communications and trains illustrate the main functions of this headquarters.",
    group("Command group",{car:1}),group("Communications",{radio:1}),group("Supply train",{truck:1}));
  Object.assign(models,{
    staffGroup:staff,
    service:company(selected,group("Unit transport",{truck:1}),group("Equipment",{trailer:1})),
    repairPlatoon:company("A maintenance platoon with a mobile workshop and recovery equipment. Vehicle counts illustrate these functions.",
      group("Mobile workshop",{truck:3,trailer:2}),group("Recovery",{tractor:1})),
    ambulanceColumn:company("The August roster identifies an ambulance column. The vehicles illustrate its role. The roster gives no vehicle count.",
      group("Column headquarters",{car:1}),group("Ambulance transport",{ambulance:3})),
    quartermaster:company("The August roster lists the divisional quartermaster company. The vehicles illustrate supply and distribution duties.",
      group("Company headquarters",{car:1,radio:1}),group("Distribution",{truck:3})),
    medical250:company("The August roster assigns two light machine guns to each of the two medical companies. The other symbols illustrate supply and treatment.",
      group("Company headquarters",{mg:2}),group("Dressing station",{wagon:1}),group("Medical transport",{ambulance:1})),
    liaison:company(selected,group("Line section",{truck:1}),group("Radio section",{radio:1})),
    training:company("Illustrative training functions. The regiment trained and dispatched replacements. Its training companies varied over time.",
      group("Individual training",{mg:1}),group("Weapons instruction",{mortar:1})),
    district:company("KStN 4005 gives a staff of 28 for a separate territorial headquarters. The military district supplied logistics.",
      group("Command staff",{bike:1,car:2},9),group("Staff personnel",{},19)),
    motorMGPlatoon:company(selected,group("Machine gun section",{hmg:2}),group("Transport",{motorcycle:2})),
    mortarDetail:company(selected,group("Mortar section",{heavyMortar:2}),group("Transport",{cart:2})),
    armoredPatrol:company(selected,group("Armored car section",{armoredCar:2}),group("Communications",{radio:1})),
    reconFoot:company("The armored car platoon was absent. The remaining panels illustrate the infantry gun and antitank sections.",
      group("Infantry guns",{infGun:2}),group("Antitank guns",{at:3})),
    guardHQ:company("KStN 4021 separates the staff from its administrative section.",group("Battalion staff",{bike:8,car:1},10),group("Administration",{bike:2,truck:1},10)),
    guardCo:company("KStN 4031 authorized three platoons, each with a six-man command group and four squads of 13. Armament varied. The carts and machine guns show one example.",
      group("Company HQ and train",{wagon:1,bike:7},14),...repeat(3,"Guard platoon",{bike:3,cart:1,mg:1},58)),
    localGuard:company("KStN 4033 illustrates an occupation guard company. Each platoon had four squads. Equipment varied by duty.",
      group("Headquarters and trains",{wagon:2,kitchen:1,horse:1},21),...repeat(3,"Guard platoon",{bike:3,mg:1},58)),
    guardDetail:company("The roster identifies this guard battalion without specifying its number of companies. One company establishment is shown as a reference.",
      group("Company HQ and train",{wagon:1,bike:7},14),...repeat(3,"Guard platoon",{cart:1,mg:1},58)),
    mgReduced:company("The later occupation establishment dispensed with the mortar platoon. The chart shows the machine gun platoons.",
      group("Headquarters",{wagon:1}),...repeat(3,"Machine gun platoon",{hmg:4})),
    rifleLight:company("The fifteenth wave table lists twelve light machine guns and one mortar. Three platoons illustrate the distribution of machine guns.",
      group("Headquarters and mortar",{mortar:1}),...repeat(3,"Rifle platoon",{mg:4})),
    rifle704:company("The 704th’s June roster gives each company nine light and four heavy machine guns and a single light mortar. The panels illustrate one distribution of those weapons.",
      group("Headquarters and mortar",{mortar:1}),...repeat(3,"Rifle platoon",{mg:3}),group("Heavy machine guns",{hmg:4})),
    rifle250:company("The August roster gives each rifle company twelve light machine guns, three antitank rifles and two 50 mm mortars. The mortar grouping is illustrative.",
      group("Headquarters and mortars",{mortar:2,atRifle:3}),...repeat(3,"Rifle platoon",{mg:4})),
    mountainRifle:company("The June mountain table assigns twelve light machine guns, three light mortars and two medium mortars. The pack animals illustrate mountain transport.",
      group("Company headquarters",{heavyMortar:2,pack:2}),...repeat(3,"Mountain platoon",{mg:4,mortar:1,pack:2})),
    mountainSupport:company("The support company groups mountain signals, infantry guns and engineers.",
      group("Company headquarters",{radio:1,pack:2}),group("Pioneer platoon",{mg:3}),group("Signal platoon",{radio:2}),group("Infantry guns",{infGun:2})),
    mountainMG:company("The June mountain table lists twelve heavy machine guns. Pack transport illustrates their movement.",
      group("Company headquarters",{radio:1,pack:2}),...repeat(3,"Heavy MG platoon",{hmg:4,pack:2})),
    jaegerWeapons:company("The light infantry battalion groups its six mortars and pair of infantry guns in the support company.",
      group("Infantry guns",{infGun:2}),group("Mortar platoon",{heavyMortar:6})),
    jaegerMG:company("The light infantry battalion combines eight heavy machine guns with a pioneer platoon.",
      group("Pioneer platoon",{mg:3}),...repeat(2,"Heavy MG platoon",{hmg:4})),
    jaegerAT:company("The June light division table shows ten 37 mm guns and two heavy antitank rifles.",
      ...repeat(2,"Gun group",{at:5}),group("Antitank rifle section",{atRifle:2})),
    cyclePlatoon:company("Illustrative bicycle patrol and communications equipment. The symbols represent transport type.",
      group("Patrols",{bike:6}),group("Communications",{radio:1,bike:2})),
    cycleEngineer:platoons("One of the 250th’s pioneer companies traveled by bicycle. Its placement third in the chart is illustrative. Each company had nine light machine guns and three antitank rifles.",
      "Pioneer platoon",{bike:3,mg:3,atRifle:1},{bike:2,radio:1}),
    horseGuns:company("The close support company fielded six 75 mm guns.",...repeat(3,"Gun platoon",{infGun:2,horse:4})),
    cavalryAT:company("The cavalry regiment’s horse-drawn antitank platoon had two 37 mm guns.",group("Antitank section",{at:2}),group("Horse teams",{horse:4})),
    parachuteGuns:company("The October roster identifies two artillery batteries. This card illustrates one battery with six 75 mm mountain guns.",...repeat(3,"Gun section",{infGun:2})),
    africaMG:company("The 5th Light Division’s March table shows twelve heavy machine guns, three light mortars and three antitank rifles.",
      group("Company headquarters",{truck:2}),...repeat(3,"Machine gun platoon",{hmg:4,mortar:1,atRifle:1})),
    africaHeavy:company("The March table combines six 37 mm guns, six medium mortars and two light machine guns.",
      group("Antitank elements",{at:6}),group("Mortars and machine guns",{heavyMortar:6,mg:2})),
    africaCycle:company("The March table assigns eight light machine guns to the motorcycle company. Transport is illustrative.",...repeat(2,"Motorcycle group",{motorcycle:4,mg:4})),
    alpine:platoons("The pack animals illustrate mountain transport. The platoon panels show selected weapons and transport by role.","Jäger platoon",{mg:4,mortar:1,pack:2},{pack:2,radio:1}),
    parachute:platoons("An illustrative parachute infantry company. The weapons show the role of each group. Actual strength varied after detachments.","Parachute platoon",{mg:3,mortar:1},{radio:1}),
    mounted:platoons("A mounted squadron example. Horse profiles indicate mounted elements, without representing the full remount strength.","Mounted platoon",{horse:4,mg:4},{horse:2}),
    mountedHeavy:company("The heavy squadron fielded eight heavy machine guns and four 80 mm mortars.",group("Heavy machine guns",{hmg:8,horse:2}),group("Support weapons",{heavyMortar:4,wagon:1})),
    mobileRifle:platoons("The June motorized infantry table gives twelve light machine guns and three light mortars per company. Trucks indicate transport mode.","Motorized platoon",{mg:4,mortar:1,truck:3}),
    mobileMG:company("KStN 161c gives two heavy machine gun platoons with six guns apiece, including the platoon reserve guns where applicable. The mortar platoon has six medium mortars.",
      group("Company HQ",{truck:1}),...repeat(2,"Heavy MG platoon",{hmg:6,truck:3}),group("Mortar platoon",{heavyMortar:6,truck:3})),
    mobileSupport:company("The June Schützen battalion had a combined support company with infantry guns, antitank guns and pioneers.",
      group("Company HQ",{car:1,motorcycle:1}),group("Infantry gun section",{infGun:2}),group("Antitank platoon",{at:3}),group("Pioneer platoon",{truck:2,mg:3})),
    motorGun:company("Selected motorized infantry gun company equipment.",...repeat(3,"Light gun platoon",{infGun:2,truck:2}),group("Heavy gun platoon",{heavyInfGun:2,truck:2})),
    pzGun:company("June Schützen regiment support company with four light and two heavy infantry guns.",...repeat(2,"Light gun platoon",{infGun:2,truck:2}),group("Heavy gun platoon",{heavyInfGun:2,truck:2})),
    pzHeavy:company("The mobile battalion heavy company had eight heavy machine guns and six medium mortars in the standard June organization.",
      group("Company HQ",{motorcycle:2,car:1}),...repeat(2,"Heavy MG platoon",{hmg:4}),group("Mortar platoon",{heavyMortar:6})),
    halftrack:company("KStN 1114 (gp) allocates 19 armored halftracks. Each rifle platoon has a 37 mm command vehicle and three squad carriers. Two carriers in the heavy platoon mount 81 mm mortars. The figures illustrate three ten-man squads per rifle platoon.",
      group("Company headquarters",{carrier:2}),
      ...repeat(3,"Armored rifle platoon",{carrierAT:1,carrier:3,mg:6},30).map(p=>({...p,examples:true})),
      group("Heavy platoon",{carrier:3,carrierMortar:2,hmg:4})),
    armoredMG:company("KStN 1116 (gp) provides 18 armored vehicles including command, telephone and mortar carriers. The six mortars are mounted on halftracks.",
      group("Headquarters and signals",{carrier:3}),...repeat(2,"Heavy MG platoon",{carrier:4,hmg:4}),group("Mortar platoon",{carrier:1,carrierMortar:6})),
    armoredSupport:company("KStN 1121–1124 (gp) lists the company command, antitank, infantry gun and pioneer platoons. Halftrack profiles include the command and supply variants.",
      group("Company headquarters",{carrier:2}),group("Antitank platoon",{carrier:5,at:3}),
      group("Infantry gun platoon",{carrier:4,infGun:2}),group("Pioneer platoon",{carrier:7,truck:4})),
    armoredStaff:company("Selected command and radio vehicles of the armored rifle battalion under KStN 1108 (gp).",
      group("Battalion headquarters",{carrier:2,car:2}),group("Signals",{carrier:1,radio:2})),
    spInfGun:company("The attached heavy infantry gun company used six self-propelled 15 cm guns on Panzer I chassis.",
      ...repeat(3,"Gun platoon",{sig33:2})),
    panhard:platoons("The 7th and 20th Panzer Divisions each had two armored car companies with French Panhard 178(f) vehicles. The patrol sizes illustrate their role.","Scout platoon",{panhard:3},{panhard:1,radio:1}),
    scoutCar:platoons("Armored car patrols are illustrative. Car type, radio equipment and numbers varied by battalion.","Scout platoon",{armoredCar:3},{armoredCar:1,radio:1}),
    lightAT:company(selected,group("Antitank section",{at:3}),group("Transport",{wagon:2})),
    lightIG:company(selected,group("Infantry gun section",{infGun:2}),group("Ammunition",{wagon:2})),
    horseAT:platoons("Horse-drawn antitank company. The animals and gun groups are illustrative.","Antitank platoon",{at:3,horse:4},{wagon:1}),
    mixedAT:company("The mixed antitank establishment includes eight 37 mm guns and three 50 mm guns. The trucks illustrate towing duties.",
      group("Headquarters",{car:1}),...repeat(2,"37 mm platoon",{at:4,truck:4}),group("50 mm platoon",{at:3,tractor:3})),
    mixedAT50:company("The June division table assigns four 37 mm and six 50 mm guns. The silhouettes show the number of guns in each platoon.",
      group("Company headquarters",{car:1}),group("37 mm platoon",{at:4,truck:4}),...repeat(2,"50 mm platoon",{at:3,tractor:3})),
    atNineTwo:company("The company has nine 37 mm and two 50 mm guns. The distribution of transport is illustrative.",
      ...repeat(3,"37 mm platoon",{at:3,truck:3}),group("50 mm platoon",{at:2,tractor:2})),
    atAirlanding:company("The airlanding division’s antitank companies each had nine 37 mm guns and three heavy antitank rifles.",
      ...repeat(3,"37 mm platoon",{at:3,truck:3}),group("Heavy antitank rifles",{atRifle:3})),
    heavyRifles:company("Additional 28 mm antitank rifle platoon. The equipment illustrates the role and the tow vehicle.",
      group("28 mm antitank rifle",{atRifle:1}),group("Transport",{truck:1})),
    motorATPlatoon:company("Motorized antitank platoon with three 37 mm guns. Vehicles illustrate the towing role.",
      group("Antitank guns",{at:3,mg:1}),group("Transport",{truck:3})),
    motorIGPlatoon:company("The motorized infantry gun platoon has two light guns. Transport is illustrative.",
      group("Infantry guns",{infGun:2}),group("Transport",{truck:2})),
    eightGuns:company("The 69th Infantry Division’s regimental gun companies used eight light infantry guns.",...repeat(4,"Light gun section",{infGun:2})),
    motorAT:platoons("A motorized infantry regimental company with twelve 37 mm antitank guns.","Antitank platoon",{at:4,truck:4}),
    motorcycleStaff:company(selected,group("Dispatch riders",{motorcycle:4}),group("Communications",{radio:1})),
    scoutPlatoon:company("KStN 147 gives the platoon a headquarters and three scout sections. Each section includes one motorcycle with a sidecar.",
      group("Platoon headquarters",{motorcycle:3,car:2}),...repeat(3,"Scout section",{motorcycle:9,mg:1})),
    fieldGuns:company("Example of a light battery. The division roster identifies the battery group. Weapon issues varied with equipment availability.",
      group("Battery HQ",{radio:1}),...repeat(2,"Gun platoon",{gun:2}),group("Ammunition",{wagon:2})),
    mountainGuns:company("Representative mountain artillery battery with pack transport. The gun silhouette denotes a light piece.",
      group("Battery HQ",{radio:1,pack:1}),...repeat(2,"Gun platoon",{infGun:2,pack:3}),group("Supply",{pack:3})),
    heavyGuns:company("Four 150 mm howitzers illustrate a standard heavy battery. Some units operated below establishment.",
      group("Battery HQ",{radio:1}),...repeat(2,"Howitzer platoon",{heavyGun:2}),group("Supply",{wagon:2})),
    flakLight:platoons("A representative light air defense battery. The silhouette represents a light automatic gun.","Light gun platoon",{aa:4}),
    flakHeavy:company("A four-gun 8.8 cm battery illustrates the heavy air defense role. Individual city defenses varied by site and date.",
      group("Fire control",{radio:1}),...repeat(2,"Gun platoon",{flak88:2}),group("Ammunition",{truck:2})),
    flakPz:company("The company groups eight single mounts and two quadruple 20 mm mounts. One silhouette represents a mount.",
      ...repeat(2,"20 mm platoon",{aa:4}),group("Quad mounts",{aa:2})),
    assault:platoons("KStN 446 of 18 April 1941 assigns one assault gun to battery headquarters and two to each of three platoons.","Assault gun platoon",{stug:2},{stug:1,radio:1}),
    observer:company(selected,group("Observation posts",{radio:2}),group("Survey party",{car:1})),
    bridgeTrain:company(selected,group("Bridge equipment",{bridge:1,truck:2}),group("Transport",{trailer:2,tractor:1})),
    pzMedium:company("This card uses the two-platoon version of KStN 1175 (Sd) in Niehorster, volume 3/1, pages 35 and 37. Five Panzer IIs and ten Panzer IVs include the headquarters tanks. His separate online table lists a third platoon. Personnel silhouettes show tank crews only.",
      group("Company headquarters",{pzIV:2,pzII:5,car:1},25),...repeat(2,"Panzer IV platoon",{pzIV:4},20),group("Maintenance",{truck:1,tractor:2})),
    carrierEng:platoons("A representative armored engineer company. Vehicles and tools illustrate roles.","Pioneer platoon",{carrier:3,mg:3}),
    horseSupply:company(selected,group("Wagon transport",{wagon:3,horse:6}),group("Field kitchen",{kitchen:1,horse:2}))
  });
  models.provisionalHalftrack={...models.halftrack,
    note:"The division diagram suggests this position. The armored infantry table confirms one halftrack company but leaves its number open. "+models.halftrack.note};
  for(const key of ["ssHeavy","ssHeavyMortar","ssHeavyCars"]){
    models[key]=company("Niehorster’s June reconnaissance table identifies the platoons. Equipment numbers illustrate their functions.",
      group("Antitank platoon",{at:3}),group("Infantry gun platoon",{infGun:2}),group("Pioneer platoon",{mg:3,truck:2}));
    if(key!=="ssHeavy") models[key].groups.push(group("Mortar platoon",{heavyMortar:2}));
    if(key==="ssHeavyCars") models[key].groups.push(group("Armored car platoon",{armoredCar:3}));
  }
  for(const [origin,key] of [["Czech","czechAT"],["French","frenchAT"]]){
    models[key]=company("Each company has eight 37 mm guns and three "+origin+" 47 mm guns. The silhouettes indicate gun counts.",
      group("Company headquarters",{car:1}),...repeat(2,"37 mm platoon",{at:4,truck:4}),group(origin+" 47 mm platoon",{at:3,truck:3}));
  }
  models.ssCycle=company("The regimental motorcycle company illustrates KStN 1111. Three platoons each had three squads with one light machine gun per squad. The heavy machine gun detachment had two guns.",
    group("Headquarters and heavy guns",{motorcycle:2,hmg:2}),...repeat(3,"Motorcycle platoon",{motorcycle:3,mg:3,mortar:1}));
  models.ssCycleAdHoc=company("Each of the two provisional companies combined a regimental headquarters motorcycle platoon, a rifle platoon detached from the 11th Regiment and an armored car section. Vehicle counts are illustrative.",
    group("Company headquarters",{motorcycle:2}),group("Dispatch riders",{motorcycle:4}),group("Motorcycle rifle platoon",{motorcycle:3,mg:6,mortar:1}),group("Armored car section",{armoredCar:2}));
  models.ssCycleReduced=company("The 11th Regiment detached two motorcycle platoons to Deutschland and Der Führer. Its 15th Company retained one rifle platoon and four heavy machine guns.",
    group("Company headquarters",{motorcycle:2}),group("Motorcycle rifle platoon",{motorcycle:3,mg:6,mortar:1}),group("Heavy machine guns",{hmg:4}));
  for (const [key,vehicle] of [["schutzen","truck"],["motorcycle","motorcycle"]]) {
    models[key]=company("The June mobile rifle table assigns 18 light and two heavy machine guns and three light mortars. Transport profiles show the mode of movement.",
      group("Company HQ and heavy guns",{[vehicle]:2,hmg:2}),...repeat(3,"Rifle platoon",{[vehicle]:3,mg:6,mortar:1}));
  }
  // Repeated figures illustrate the rifle squads when the tables specify
  // weapons only. Keep this distinct from an actual company personnel return.
  for(const [key,squads] of Object.entries({rifleLight:4,rifle704:3,rifle250:4,alpine:4,mountainRifle:4,mobileRifle:4,
    parachute:3,schutzen:3,motorcycle:3,ssCycle:3,ssCycleAdHoc:3,ssCycleReduced:3,mounted:4})) {
    const model=models[key];
    for(const platoon of model.groups.filter(g=>g.name.includes("platoon"))) {
      platoon.men=10*squads;
      platoon.examples=true;
    }
    model.note+=" Each platoon illustrates "+(squads===3?"three":"four")+" ten-man squads. These sample figures exclude headquarters and train personnel.";
  }
  for (const [key,tank] of [["pzIII","Panzer III"],["pz35","Panzer 35(t)"],["pz38","Panzer 38(t)"]]) {
    const crew=key==="pzIII"?5:4;
    models[key]=company("KStN 1171 of February 1941 illustrates five Panzer IIs and two "+tank+" tanks at headquarters, plus three platoons of five. Personnel silhouettes show tank crews only. Actual holdings depended on the date and regiment.",
      group("Company headquarters",{pzII:5,[key]:2},15+2*crew),...repeat(3,tank+" platoon",{[key]:5},5*crew));
  }
  for (const [key,gun] of [["motorLight","gun"],["motorHeavy","heavyGun"],["motorLong","gun"]]) {
    models[key]=company("The chart illustrates four motor-towed pieces and selected support vehicles. The unit title gives the battery type.",
      group("Headquarters",{car:1,radio:1}),...repeat(2,"Gun platoon",{[gun]:2,tractor:2}),group("Ammunition",{truck:2}));
  }
})();
