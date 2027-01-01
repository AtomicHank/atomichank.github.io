"use strict";
(()=>{
  const kit=DE41Kit, {models:m}=DE41Models;
  // Short Panzer I hull with five road wheels. The command vehicle has a fixed
  // raised superstructure in place of the small twin-machine-gun turret.
  const hull=`<path d="M3 49H13L23 38H127L155 47H161V52H4Z"/>
    <path fill-rule="evenodd" d="M7 54H156L152 71 135 83H27L9 69ZM14 60L18 68 30 78H133L146 68 149 60Z"/>`+
    [18,145].map(x=>`<circle cx="${x}" cy="61" r="9"/>`).join("")+
    [35,57,79,101,123].map(x=>`<circle cx="${x}" cy="70" r="10"/>`).join("");
  kit.pzI=[169,87,hull+`<path d="M35 40V29H59L65 13H78V10H96V13H108L114 21H130V24H151V27H130V30H118L126 41Z"/>`];
  kit.cmdI=[169,87,hull+`<path d="M37 42L44 18H71V9H89V17H117L122 25H134V27H151V30H125L129 42ZM46 19L30 0H33L50 19Z"/>`];
  kit.cmdIII=[212,94,kit.pzIII[2]+`<path d="M23 33V7H54V10H26V33ZM44 10H47V33H44Z"/>`];

  const group=(name,kit,men=0,examples=false)=>({name,kit,men,examples});
  const model=(key,note,...groups)=>{m[key]={note,groups}};
  const platoons=(count,kit,men=0)=>Array.from({length:count},(_,i)=>group(`Platoon ${i+1}`,kit,men,true));
  m.inf40={note:"KStN 131c of 10 October 1939, with motorized baggage. The company has 186 men. Each of the three 48-man platoons has four ten-man squads, a command group and a mortar team. The command group at company level has 18 men and the trains have 24. Some weapons depended on availability."};
  for(const n of [6,9,12]){
    model("foot"+n,`The wave table lists ${n} light machine guns and no light mortars. The three platoons show an illustrative distribution of weapons and riflemen.`,
      group("Headquarters",{horse:1,bike:2},5),...platoons(3,{mg:n/3},n===12?40:30));
  }
  model("eightMG","Eight heavy machine guns in two illustrative platoons.",...platoons(2,{hmg:4},12));
  model("mortarCompany","Eight medium mortars replace the regimental infantry guns in this establishment.",...platoons(4,{heavyMortar:2,cart:2},8));
  model("polishBattery","Six Polish 75 mm field guns. The gun teams and transport illustrate a section’s work.",...platoons(3,{gun:2},8));
  model("polishHeavy","Four Polish 100 mm howitzers. The profiles illustrate the weapon class.",...platoons(2,{gun:2},8));
  model("fourIG","Two sections with two light guns each.",group("1st gun section",{infGun:2},8),group("2nd gun section",{infGun:2},8));
  model("twelveAT","Regimental antitank company. Four platoons each have three 37 mm guns.",...platoons(4,{at:3,truck:3},12));
  model("nineAT","The reduced company has nine antitank guns.",...platoons(3,{at:3,truck:3},12));
  model("elevenAT","Nine 37 mm guns and two 50 mm guns. Gun silhouettes represent both calibers.",...platoons(3,{at:3,truck:3},12),group("50 mm platoon",{at:2,tractor:2},8));
  model("waveAT","Eight 37 mm guns and three Czech 47 mm guns. Gun silhouettes represent both calibers.",...platoons(2,{at:4,truck:4},16),group("47 mm platoon",{at:3,truck:3},12));
  model("scouts40","A bicycle company with an antitank platoon and light infantry guns.",...platoons(3,{bike:3,mg:3},9),group("Antitank platoon",{at:3}),group("Light gun section",{infGun:2}));
  model("rider40","The mounted squadron has nine light machine guns. Riders and mounts illustrate the three platoons.",...platoons(3,{horse:6,mg:3},6));
  model("bike40","The bicycle squadron has nine light machine guns, three light mortars and four heavy machine guns.",...platoons(3,{bike:3,mg:3,mortar:1},12),group("Machine guns",{hmg:4},8));
  model("riderHeavy","Motorized heavy squadron with armored cars, pioneers and antitank guns.",group("Armored cars",{armoredCar:2}),group("Pioneers",{truck:2},8),group("Antitank platoon",{at:3}));
  model("bikeHeavy","The heavy squadron combines mortars, infantry guns, antitank guns and armored cars.",group("Mortars",{heavyMortar:6}),group("Infantry guns",{infGun:4}),group("Antitank platoon",{at:3}),group("Armored cars",{armoredCar:2}));
  model("bikeMortar","Twelve medium mortars in the mountain division’s bicycle battalion.",...platoons(3,{heavyMortar:4,truck:2},12));
  model("geb40","Mountain rifle company with nine light and two heavy machine guns and three light mortars. Figures illustrate rifle squads and pack transport.",...platoons(3,{mg:3,mortar:1,pack:2},30),group("Heavy machine guns",{hmg:2},8));
  model("gebMG","The first heavy company combines a pioneer platoon and four heavy machine guns.",group("Pioneer platoon",{pack:2},16),group("Machine guns",{hmg:4},12));
  model("gebGuns","The second heavy company has six medium mortars and two light infantry guns.",group("Mortar platoon",{heavyMortar:6,pack:3},18),group("Light gun section",{infGun:2,pack:2},8));
  model("gebColumn","Pack transport for the mountain regiment.",group("Pack train",{pack:8},8),group("Stores",{wagon:2},4));

  // Niehorster volume 2/I, pp. 31–39, 53, 64 and 73. Preserve the distinction
  // between a heavy platoon in a rifle company and a separate MG company.
  for(const [key,transport,mg,hmg] of [
    ["armor40","carrier",6,4],["rifle9","truck",3,2],["rifle18","truck",6,2],["rifle18H","truck",6,4],
    ["rifleSS","truck",6,0],["cycle9","motorcycle",3,2],["cycle18","motorcycle",6,2],["cycle18H","motorcycle",6,4]
  ]){
    const ride=transport==="carrier"?"Sd.Kfz. 251":transport==="truck"?"Truck":"Motorcycle";
    model(key,`${ride} transport. Each of the three platoons has ${mg} light machine guns and a 50 mm mortar. ${hmg?"The company also has "+hmg+" heavy machine guns. ":""}Riflemen and transport are representative.`,
      group("Headquarters",{[transport==="carrier"?"radio":transport]:1},5),
      ...platoons(3,{mg,mortar:1,[transport]:transport==="carrier"?4:transport==="truck"?3:6},30),
      ...(hmg?[group("Machine guns",{hmg,[transport]:2},hmg*3)]:[]));
  }
  for(const ride of ["carrier","motorcycle","truck"]){
    model(ride+"MG","Two machine gun platoons with four heavy machine guns each and a mortar platoon with six 81 mm mortars. Transport is illustrative.",
      ...platoons(2,{hmg:4,[ride]:2},12),group("Mortar platoon",ride==="carrier"?{carrierMortar:6}:{heavyMortar:6,truck:3},18));
  }
  model("truckHeavy","Two light infantry gun platoons, an antitank platoon, a mortar platoon and pioneers.",
    ...platoons(2,{infGun:2,truck:2},8),group("Antitank platoon",{at:3,truck:3}),group("Mortar platoon",{heavyMortar:6}),group("Pioneers",{truck:2,mg:3},12));
  model("carrierHeavy","The heavy company’s towed weapons use halftrack transport.",group("Light gun section",{infGun:2,carrier:2},8),group("Antitank platoon",{at:3,carrier:3},12));
  model("mobilePioneers","The platoon has three motorized pioneer sections. Trucks illustrate transport.",...Array.from({length:3},(_,i)=>group(`Pioneer section ${i+1}`,{mg:1,truck:2},9)));
  model("motorHospital","A motorized field hospital with representative transport for patients and medical stores.",group("Medical transport",{ambulance:2},8),group("Stores",{truck:2},6));
  model("motorHQ","Command and liaison vehicles with a radio detachment.",group("Headquarters",{car:2,motorcycle:2},6),group("Radio section",{radio:2,truck:1},4));
  model("messengers","Motorcycle messengers carried orders between headquarters and subordinate units.",...platoons(1,{motorcycle:6},6));
  model("cyclePatrol","Motorcycle scouts at regimental headquarters.",group("Motorcycle platoon",{motorcycle:9,mg:3},12));
  model("cycleHeavy","Motorcycle battalion support with an infantry gun platoon, antitank guns and six mortars.",
    group("Infantry guns",{infGun:2}),group("Antitank platoon",{at:3}),group("Mortar platoon",{heavyMortar:6}));
  model("recon37","This company has a second infantry gun platoon in place of its antitank platoon.",
    ...platoons(2,{infGun:2,truck:2},8),group("Pioneers",{truck:2,mg:3},12));
  model("reconSS","The heavy company combines an antitank platoon and a platoon of six Czech tanks.",
    group("Antitank platoon",{at:3},12),group("Light tank platoon",{pz35:6},24));
  model("bridgeK","Unmanned bridging equipment. Each symbol represents one set.",group("Type K equipment",{bridge:2}));
  model("bikeLight","A bicycle company with nine light machine guns. Bicycles and riders illustrate the role.",...platoons(3,{bike:4,mg:3},12));
  model("horseBakery","Horse transport for the field bakery.",group("Bakery",{kitchen:2},8),group("Transport",{horse:4,wagon:2}));
  model("horseHospital","Horse-drawn field hospital. Wagons represent patient transport and supplies.",group("Medical transport",{horse:4,wagon:2},8),group("Stores",{wagon:2},4));
  model("recon11","The heavy squadron has a motorized pioneer platoon, two light infantry guns and three antitank guns.",
    group("Pioneers",{truck:2,mg:3}),group("Infantry guns",{infGun:2}),group("Antitank platoon",{at:3}));
  kit.aircraft=[234,70,'<path d="M2 40L14 36 23 31 22 29 10 27 8 24 23 22 45 23 39 3 45 2 60 23 128 20 151 14 181 14 195 24 219 28Q232 31 230 40L216 45H114L31 33 21 41ZM66 31L183 30 211 35 205 39 68 38ZM201 20H204V53H201ZM153 40L166 60H162L141 40ZM192 41L171 60H167L185 40Z"/><circle cx="166" cy="60" r="8"/><circle cx="32" cy="40" r="4"/>'];
  model("flight","A single aircraft identifies a flight. Aircraft type and strength varied.",group("Flight",{aircraft:1}));
  model("formingLight38","A light platoon and Czech tanks illustrate equipment during conversion.",group("Light tanks",{pzII:5}),group("Gun tanks",{pz38:5}));
  model("gunMixed","Heavy company with halftracks for the gun and pioneer platoons.",
    group("Light gun section",{infGun:2,carrier:2}),group("Antitank platoon",{at:3,carrier:3}),group("Pioneers",{carrier:6,mg:3},12));
  kit.demoI=[215,87,kit.pzI[2]+'<path d="M99 35L173 8H209V13H174L105 40ZM201 11H204V35H201ZM194 34H211V45H194Z"/>'];
  for(const chassis of ["II","IV"]){
    const gear=kit["pz"+chassis][2].split('<path d="M1 50')[0];
    kit["layer"+chassis]=[260,96,'<g transform="translate(40 0)">'+gear+
      '<path d="M2 54L16 42H144L168 54ZM37 49V31H44V49ZM117 49V31H125V49Z"/></g>'+
      '<path d="M1 25L32 11H225L259 25V34H1Z"/><path stroke="black" stroke-width="3" d="M5 38H255"/>'];
    model("armoredEng"+chassis,"The armored pioneer company had demolition tanks on Panzer I hulls and bridge layers on Panzer "+chassis+" chassis. The planned halftrack platoon lacked vehicles in May.",
      group("Headquarters",{pzI:1,pzII:1}),...platoons(2,{demoI:5}),group("Bridge platoon",{pzII:1,["layer"+chassis]:4}),group("Motorized platoon",{truck:7,mg:3}));
  }

  // Company variants use the summary on p. 21 for the corrected authorizations
  // and the platoon diagrams on pp. 22–30. On-hand returns are separate.
  const crews={pzI:2,cmdI:3,pzII:3,pzIII:5,cmdIII:5,pzIV:5,pz35:4,pz38:4};
  function tank(key,note,hq,...plts) {
    const groups=[hq,...plts].map((kit,i)=>group(i?`Platoon ${i}`:"Headquarters",kit,
      Object.entries(kit).reduce((sum,[unit,n])=>sum+crews[unit]*n,0)));
    model(key,note+" The figures show tank crews only. Actual issues varied.",...groups);
  }
  tank("standard40","The older light establishment uses Panzer I and II tanks with a small command tank.",
    {cmdI:1,pzII:2,pzI:1},...Array(3).fill({pzII:3,pzI:2}),{pzII:5});
  tank("standardMedium","The older support company is shown with six Panzer IVs. Panzer IIIs illustrate the accompanying gun tanks.",
    {cmdI:1,pzII:7},{pzIII:3},{pzIV:6});
  tank("modified40","The February revision mixed Panzer I and II tanks with two reduced platoons of Panzer IIIs. This example follows the platoon table on page 26.",
    {pzIII:2,cmdI:1},{pzII:2,pzI:3},{pzII:2,pzI:3},{pzIII:3},{pzIII:3});
  tank("modifiedMedium","The revised company has eight Panzer IVs, six Panzer IIs and a small command tank.",
    {pzII:1,pzIV:1,cmdI:1},{pzII:5},{pzIV:4},{pzIV:3});
  tank("specialMedium","The September special establishment authorizes fourteen Panzer IVs and five Panzer IIs.",
    {pzIV:2},{pzII:5},...Array(3).fill({pzIV:4}));
  tank("mixed38","A mixed light company illustrates the incomplete conversion of 7th Panzer Division to Czech tanks.",
    {pzI:1,pz38:2,cmdI:1},...Array(3).fill({pz38:3,pzI:2}),{pz38:5});
  for(const [key,label] of [["pzIII","III"],["pz35","35(t)"],["pz38","38(t)"]]){
    tank("special"+key,`The light company establishment includes seventeen Panzer ${label} tanks and five Panzer IIs.`,
      {[key]:2},{pzII:5},...Array(3).fill({[key]:5}));
    model("staff"+key,"Command and light tank elements. Radio sets identify command duties. The Czech profiles include command variants.",
      group("Command group",key==="pzIII"?{cmdIII:2,pzIII:1,radio:2}:{[key]:3,radio:2}),group("Light tanks",{pzII:5}));
  }
  model("standardStaff","Command tanks and a light tank platoon of the earlier establishment.",
    group("Signal platoon",{pzII:1,cmdIII:1,cmdI:1}),group("Light tank platoon",{pzI:2,pzII:2,cmdI:1}));
  model("formingMedium","A training example with Panzer II and Panzer IV tanks. The division was still taking shape.",group("Light tanks",{pzII:5}),group("Gun tanks",{pzIV:4}));
  model("formingLight","An example of a light company in training. Equipment varied as tanks arrived.",group("Light tanks",{pzII:5}),group("Gun tanks",{pzIII:5}));

  // Reuse the site's profiles for common weapons, trades and types of transport.
  const notes={
    mobileMG:"Three heavy machine gun platoons and six medium mortars. The diagram groups the twelve guns into two panels.",
    wire:"Signal parties illustrate telephone work. Transport depended on the establishment.",
    supply:"An example of a motorized supply company. The trucks represent its distribution role.",
    training:"An example of weapons instruction for replacements. The number of companies and trainees varied.",
    mg:"The machine gun company has twelve heavy machine guns and six medium mortars.",
    mgReduced:"Three platoons with four heavy machine guns each.",
    rifleLight:"The reduced company has twelve light machine guns and one light mortar. The riflemen show the platoon grouping.",
    signals:"A regimental signal platoon with teams for telephone and wireless communications.",
    engineer:"Three pioneer platoons. Light machine guns illustrate the company’s protective weapons.",
    engineerMotor:"A motorized pioneer company with three platoons. The vehicles illustrate transport and engineering duties.",
    reconHeavy:"The heavy squadron combines armored cars, infantry guns and antitank guns.",
    ambulance:"Example of an ambulance platoon with three sections.",
    replacement:"A company for training replacements. The platoons show a representative distribution of weapons.",
    radio:"A radio company with short-range and long-range wireless sections.",
    fuel:"Trucks represent the fuel column’s distribution role.",
    artyHQ:"Regimental command and communications elements. Vehicles illustrate their functions.",
    eightGuns:"Four platoons each have two light infantry guns.",
    mobileSupport:"The heavy company combines infantry guns, antitank guns and pioneers.",
    pzGun:"Motorized infantry gun company with light and heavy guns.",
    jaegerAT:"Light division antitank company. Towed guns and rifles illustrate the role.",
    mountainMG:"A mountain machine gun company with pack transport.",
    ssHeavy:"Reconnaissance support with antitank guns, infantry guns and pioneers.",
    spInfGun:"Six 150 mm infantry guns carried on Panzer I chassis in three platoons.",
    bridgeTrain:"A bridging column with representative transport for pontoons, decking and equipment.",
    at:"Three platoons each have four towed antitank guns. Vehicles illustrate motor transport.",
    cavalry:"A mounted reconnaissance platoon with horse holders and riders.",
    regEngineer:"Regimental pioneers with tools, light machine guns and transport.",
    staff:"Regimental command, communications and transport. The figures illustrate staff functions.",
    battalionHQ:"Battalion command, signals and trains. Figures and transport are illustrative.",
    infGun:"Three light platoons have two 75 mm guns each. A heavy platoon adds two 150 mm guns.",
    guardCo:"An illustrative guard company for local security and sentry duty.",
    guardHQ:"Staff and communications of a territorial guard battalion."
  };
  for(const [key,note] of Object.entries(notes)) m[key].note=note;
  for(const key of ["engineer","engineerMotor","cycleEngineer"])
    for(const g of m[key].groups) delete g.kit.atRifle;
})();
