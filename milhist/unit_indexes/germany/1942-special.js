"use strict";
// The year includes dated establishments, temporary attachments and formations still raising units.
// Local reference copies: Michael Holm, Luftwaffe, Ground Units. Unit-history links point to the web editions.
(() => {
  const lex = path => "https://www.lexikon-der-wehrmacht.de/Gliederungen/"+path+"-R.htm";
  const holm = path => "https://www.ww2.dk/ground/"+path;
  const fieldSource = path => holm("infanterie/"+path+".htm");
  const tessin = (vol,page) => "https://www.bundesarchiv.de/assets/bundesarchiv/de/Downloads/Tessin/Bd_"+vol+"_ocr.pdf#page="+page;
  const separate = {art:false,heavy:false,recon:false,at:false,pioneer:false,signal:false};
  const splitBatteries = [[1,2],[4,5],[7,8,9],[10,11]];
  const mountain = (n,date,commander,higher,reg,art,svc,note,details={}) => ({
    id:n+"geb",n,type:"mountain",date:date+" 1942",german:n+". Gebirgs-Division",
    commander,higher,reg,art,svc,note,battalions:3,recon:svc,at:svc,pioneer:svc,signal:svc,field:true,
    atCompanies:2,reconCompanies:2,batteries:3,heavy:"IV/"+art,gunBatteries:[2,2,3,2],
    source:lex("Gebirgsdivisionen/"+(n===1?"GebDiv1":n===5?"5GebDiv":n+"GebD")),
    source2:lex("ArtRgtGeb/GAR"+art),...details
  });
  const mountains = [
    mountain(1,"September","Hubert Lanz","XLIX Mountain Corps · 17th Army · Caucasus",[98,99],79,54,
      "The autumn roster includes two high mountain battalions raised in July, Mountain Infantry Battalion 54 and a prisoner-of-war porter battalion. The two high mountain units had their own pioneer, signal and mortar elements.",
      {at:44,atCompanies:3,gunBatteries:[3,3,3,3],auxiliary:"highAlpine",
        source3:lex("Hochgebirgsjagerbtl/Hochgebirgsjbtl")}),
    mountain(2,"July","Georg Ritter von Hengl","Mountain Corps Norway · 20th Mountain Army · Lapland",[136,137],111,67,
      "The division retained Regiments 136 and 137 in Lapland. Only I and II Battalions of Mountain Artillery Regiment 111 served here. III Battalion served separately in the south.",
      {at:55,pioneer:82,reconCompanies:3,batteries:2,heavy:false,gunBatteries:[2,2],batteryNumbers:[[1,2],[4,5]]}),
    mountain(3,"May","Hans Kreysing","Army Norway · Lillehammer",[138,144],112,68,
      "Regiment 139 and I Battalion of Mountain Artillery Regiment 112 stayed in Finland. At Grafenwöhr the division formed Regiment 144, rebuilt its artillery and received Bicycle and Antitank Battalions 95 from the 5th Mountain Division.",
      {at:95,recon:95,pioneer:83,heavy:false,gunBatteries:[2,2,2],batteryNumbers:[[1,2],[4,5],[8,9]],
        source3:lex("Gebirgsdivisionen/5GebDiv")}),
    mountain(4,"August","Karl Eglseer","XLIX Mountain Corps · 17th Army · Caucasus",[13,91],94,94,
      "The two mountain regiments operated in the western Caucasus. Artillery batteries 3, 6 and 12 date from May 1943. The roster leaves their numbers open and lists one divisional antitank company.",
      {atCompany:true,batteryNumbers:splitBatteries}),
    mountain(5,"September","Julius Ringel","XXVI Corps · 18th Army · Leningrad and Volkhov",[85,100],95,95,
      "The division had given its bicycle and antitank battalions to the 3rd Mountain Division. Their replacements, Bicycle Battalion 68 and Antitank Battalion 48, remained in Finland under the 6th Mountain Division. The new Mobile Battalion 95 formed in March 1943.",
      {at:false,recon:false,batteryNumbers:splitBatteries,source3:lex("Gebirgsdivisionen/3GebD"),related:["3geb","6geb"]}),
    mountain(6,"July","Christian Philipp","Mountain Corps Norway · 20th Mountain Army · Arctic coast",[141,143],118,91,
      "Reconnaissance Battalion 112 and Antitank Battalion 47 were organic. The division also exercised tactical control over Bicycle Battalion 68 and Antitank Battalion 48 in Finland.",
      {recon:112,at:47,gunBatteries:[2,3,3,2],batteryNumbers:[[1,2],[4,5,6],[7,8,9],[10,11]],
        auxiliary:"finland",source3:lex("Gebirgsdivisionen/5GebDiv")}),
    mountain(7,"August","Robert Martinek","XVIII Mountain Corps · 20th Mountain Army · Kiestinki",[206,218],82,99,
      "The division reunited in the Kiestinki sector in August. Mountain Artillery Regiment 82 still used the sequence 1–9. Field Replacement Battalion 99 became Ski Battalion 82 in September 1943.",
      {source3:lex("SkiBataillone/SkiB82")})
  ];

  // The six light infantry divisions continued as Jäger divisions. Each appears once under its new name.
  const jaeger = (n,reg,art,commander,higher,note,details={}) => ({
    id:n+"le",n,type:"light",title:({5:"5th",8:"8th",28:"28th",97:"97th",100:"100th",101:"101st"})[n]+" Jäger Division",
    german:n+". Jäger-Division",date:"July 1942",commander,higher,note,
    reg,art,svc:n,battalions:3,at:n,recon:n,pioneer:n,signal:n,field:true,atCompanies:2,reconCompanies:2,
    batteries:3,heavy:"IV/"+art,gunBatteries:[2,2,3,2],
    source:lex("Jagerdivision/"+(n===100?"100JagDiv":n+"JD")),
    source2:lex("leichteDivisionen/"+n+(n<=28?"leDiv":"leID")),...details
  });
  const lights = [
    jaeger(5,[56,75],5,"Karl Allmendinger","X Corps · 16th Army · Demyansk",
      "The 5th Light Infantry Division took the Jäger designation in July. I Battalion of Artillery Regiment 41 supplied the heavy batteries alongside Artillery Regiment 5.",
      {date:"August 1942",heavy:"I/41",source3:"https://www.lexikon-der-wehrmacht.de/Personenregister/A/Allmendinger-R.htm"}),
    jaeger(8,[28,38],8,"Gustav Höhne","X Corps · 16th Army · Demyansk",
      "The 8th Light Infantry Division kept its two Jäger regiments. The assignment precedes the move to Group von Knobelsdorff on 10 July.",
      {date:"1 July 1942"}),
    jaeger(28,[49,83],28,"Johann Sinnhuber","XXX Corps · 11th Army · Crimea",
      "The former 28th Light Infantry Division received its new designation on 1 July. The division moved from the Crimea to the Volkhov sector later that summer."),
    jaeger(97,[204,207],81,"Ernst Rupp","XLIV Corps · 1st Panzer Army · Rostov",
      "The 97th Light Infantry Division became a Jäger division on 6 July. Artillery Regiment 81 supported the two Jäger regiments during the advance toward Rostov."),
    jaeger(100,[54,227],83,"Werner Sanne","6th Army · Don bend",
      "The division became the 100th Jäger Division on 6 July. The attached Croatian 369th Infantry Regiment had its own artillery battalion. Its chart shows the establishment before the losses at Stalingrad.",
      {auxiliary:"croatian",source2:lex("Infanterieregimenter/IR369"),
        source3:"https://www.generalstaff.org/NAF/Pt_I_1941-1942/942gfba.pdf#page=19"}),
    jaeger(101,[228,229],85,"Erich Diestel","XLIV Corps · 1st Panzer Army · Izium",
      "Jäger Regiments 228 and 229 and Artillery Regiment 85 continued from the 101st Light Infantry Division on 6 July. The division reached the Maikop oilfields in August.")
  ];

  // Security regiments have their own guard companies. Only the reinforced field regiment uses the infantry model.
  const security = (n,date,commander,higher,reg,artBn,signal,svc,note,details={}) => ({
    id:n+"sich",n,type:"security",german:n+". Sicherungs-Division",date:date+" 1942",
    ...separate,commander,higher,reg:reg?[reg]:[],battalions:reg?3:0,svc,artBn,gunBatteries:[3],signal,note,
    source:lex("SichDiv/"+n+"SichDiv"),
    source2:typeof reg==="number"?lex("Infanterieregimenter/IR"+reg):undefined,...details
  });
  const securityDivisions = [
    security(201,"November","Alfred Jacobi","Army Group Centre rear area · Polotsk","Grenadier Regiment 406","III/213",201,466,
      "Security Brigade 201 became a division in June. Regiment 406, the artillery battalion and Supply Troops 466 had transferred from the 403rd. Security Battalions 824, 909 and 790 became I–III Battalions of Regiment 601 in October.",
      {signalCompany:true,guardUnits:[601],horseUnits:["Eastern Cavalry Squadron 201"],batteryNumbers:[[7,8,9]],related:["403sich"],
        source2:lex("SichReg/SichReg601"),source3:tessin(10,102)}),
    security(203,"15 October","","Army Group Centre rear area · Bobruisk and Rogachev",null,false,203,203,
      "The former 203rd Security Brigade became a division on 1 June. Its two regimental staffs acquired permanent battalions in October. Regiment 613 took Battalions 473, 608 and 916 in that order. Artillery Battalion 507 dates to 1943.",
      {signalCompany:true,guardUnits:[608,613],horseUnits:["Eastern Cavalry Squadron 2/203"],
        source2:lex("SichReg/SichReg608"),source3:tessin(8,24),source4:lex("SichReg/SichReg613")}),
    security(207,"19 October","Karl von Tiedemann","Army Group North rear area","Grenadier Regiment 374","I/207",821,374,
      "The October roster pairs Grenadier Regiment 374 with Security Regiment 94. The police battalion, eastern cavalry and tank company were separate attachments. The exact tank mix is uncertain.",
      {guardUnits:[94],police:"II Battalion · Police Regiment 9",horseUnits:["Eastern Cavalry Battalion 207"],
        armorCompany:207,source2:lex("Infanterieregimenter/IR374")}),
    security(213,"June","René de l’Homme de Courbière","Army Group South rear area · Ukraine",318,"I/213",false,318,
      "The midyear roster shows reinforced Infantry Regiment 318, Guard Battalion 703 and the headquarters of Landesschützen Regiment 57. The latter left in October.",
      {guardStaff:57,guardBn:703,horseUnits:["Cossack Battalion 213"],
        extra:["Administrative Troops 318","Field Post Detachment 318","Medical Troops 318"]}),
    security(221,"February","Johann Pflugbeil","Army Group Centre · Orel sector",350,"I/221",824,350,
      "The reinforced regiment frequently fought away from the divisional staff. The division received Security Regiments 27 and 44 in August. The mounted detachment later split into two squadrons.",
      {guardStaff:45,guardBn:701,horseUnits:["Mounted Detachment 221"],source3:tessin(8,115)}),
    security(281,"January","Theodor Scherer","Army Group North rear area · Demyansk sector",368,"II/207",822,368,
      "Infantry Regiment 368 and II Battalion of Artillery Regiment 207 provided the field troops. The Landesschützen headquarters became the staff of Security Regiment 107 in June.",
      {guardStaff:107,guardBn:707,batteryNumbers:[[4,5,6]],source3:tessin(9,11)}),
    security(285,"March","Wolfgang von Plotho","Army Group North rear area · Luga",322,"III/207",823,322,
      "The field group served near Leningrad and Mga in March. Signals Battalion 823 had joined in December 1941. The division gained a mounted unit in the spring and formed Security Regiment 113 in October.",
      {guardStaff:113,batteryNumbers:[[7,8,9]],source3:tessin(9,24)}),
    security(286,"November","Johann-Georg Richert","Army Group Centre rear area · Borisov and Orsha",null,false,825,354,
      "Infantry Regiment 354 had left in February. By November the division controlled Security Regiments 61 and 122 and III Battalion of Police Regiment 8.",
      {guardUnits:[61,122],police:"III Battalion · Police Regiment 8",horseUnits:["Eastern Cavalry Squadron 286"],source2:tessin(9,28)}),
    security(325,"September","","Military Commander France · Greater Paris",null,false,false,false,
      "The Greater Paris command doubled as divisional headquarters. Its three Paris guard regiments became Security Regiments 1, 5 and 6 on 1 September. Regiment 190 formed in February 1943.",
      {guardUnits:[1,5,6],source2:lex("SichReg/SichReg1"),source3:lex("SichReg/SichReg6")}),
    security(403,"January","Wolfgang von Ditfurth","Army Group South rear area",406,"III/213",826,466,
      "Regiment 406, the artillery battalion and the supply units transferred to Security Brigade 201 in March. This January organization predates the transfer.",
      {guardStaff:177,guardBn:705,batteryNumbers:[[7,8,9]],source3:tessin(10,102)}),
    security(444,"15 February","Helge Auleb","Army Group South rear area",360,"II/221",828,360,
      "The February roster includes Guard Battalion 708 and the staff of Landesschützen Regiment 46. The divisional list identifies the tank company as 445. Its vehicle types are uncertain.",
      {guardStaff:46,guardBn:708,horseUnits:["Cossack Detachment 444"],armorCompany:445,batteryNumbers:[[4,5,6]],source3:tessin(10,198)}),
    security(454,"June","Hellmuth Koch","Rear Area Command 103 · Kharkiv sector",375,"III/221",829,375,
      "Parts of the division fought near Kharkiv. The summer list also attributes the staff of Landesschützen Regiment 57 to this division. Its concurrent listing under the 213th leaves the assignment uncertain.",
      {batteryNumbers:[[7,8,9]],source3:lex("SichDiv/213SichDiv"),source4:tessin(10,220)})
  ];

  const other = [
    {
      id:"7flieger",n:7,type:"airborne",title:"7th Airborne Division",german:"7. Flieger-Division",date:"October 1942",
      commander:"Richard Heidrich",higher:"Army Group Centre · Rudnya and Yartsevo",reg:[1,3,4],battalions:3,
      art:"Parachute Artillery Regiment 1",batteries:2,gunBatteries:[4,4],heavy:false,
      at:"Parachute Antitank Battalion",recon:false,pioneer:"Parachute Pioneer Battalion",signal:7,
      auxiliary:"airborne",
      note:"The division returned east after refitting in France. The chart shows the regiments in the central sector. Regiment 2 stayed behind after its III Battalion became III Battalion of Regiment 4. The original I Battalion of Regiment 3 had gone to Africa. The infantry diagrams show the standard three battalion structure.",
      source:lex("Fliegerdivision/Fliegerdiv7"),source2:holm("fallschirm/fjr4.htm"),source3:holm("fallschirm/far1.htm")
    },
    {
      id:"bialystok",type:"special",title:"Białystok Division Command",german:"Divisionskommando z.b.V. Bialystok",
      date:"September 1942",...separate,reg:[],battalions:0,related:["nr461"],
      note:"The special-purpose headquarters in Białystok became Division No. 461 on 24 September. The division history identifies no permanent regiments under this headquarters.",
      source:lex("Divisionen/DivisionBialystok")
    }
  ];

  // The Flak division controlled regimental staffs. Gun battalions rotated between sectors.
  const flakReg = n => holm("flak/flargt"+n+".html");
  const flak = (n,date,commander,station,guns,lights,note,ref) => ({
    id:n+"flak",n,type:"special",flak:true,german:n+". Flak-Division",
    title:n+(n===1?"st":n===2?"nd":n===3?"rd":"th")+" Flak Division",
    commander,date:date+" 1942",higher:"Luftwaffe · "+station,note,
    reg:[...guns.map(r=>"Flak Regiment "+r),...lights.map(r=>"Searchlight Regiment "+r)],
    ...separate,battalions:0,auxiliary:[10,19].includes(n)?null:"flakSignals",
    source:holm("flak/"+n+"fladiv.htm"),source2:n!==19?holm("ln/lna"+(120+n)+".html"):flakReg(102),
    source3:ref?flakReg(ref):undefined
  });
  const airDefense = [
    flak(1,"November","Ludwig Schilffarth","Berlin",[22,53,126],[82],
      "Regiment 126 took the western sector in the autumn reorganization. The exact date is uncertain. A fourth gun group for eastern Berlin followed in February 1943."),
    flak(2,"31 March","Heino von Rantzau","Luga · Army Group North",[41,151,164],[],
      "Regiment 41 covered the rear area. Regiments 151 and 164 supported the 16th and 18th Armies. The signals battalion remained at Leipzig and a new operating company served with the field headquarters."),
    flak(3,"July","Walter von Hippel","Hamburg",[16,51,60],[161],
      "Regiment 51 assumed control of the northern sector in June. The other gun groups covered the south and east."),
    flak(4,"July","Johannes Hintz","Duisburg",[24,44,46,64],[74],
      "The division moved its staff from Ratingen to Duisburg in June. The four gun groups covered Düsseldorf, Essen, Dorsten and Duisburg."),
    flak(5,"June","Georg Neuffer","Darmstadt",[29,49],[109,119,139],
      "Regiment 139 joined the searchlight groups in April. The headquarters moved to Romania in December, leaving Signals Battalion 125 at Darmstadt."),
    flak(6,"1 September","Werner Anton","Medved · Army Group North",[18,151,164],[],
      "The division moved east in April. The three mobile regimental headquarters supported the 11th, 16th and 18th Armies respectively."),
    flak(7,"October","Rudolf Eibenstein","Cologne",[14,47,144],[84],
      "Regiment 144 served at Brühl in October. Searchlight Regiment 84 covered the Cologne area.",144),
    flak(8,"July","Kurt Wagner","Bremen",[13,26,89],[160],
      "Regiment 13 took over the southern group from Regiment 56 in June. The other two regiments covered northern and central Bremen."),
    flak(9,"December","Wolfgang Pickert","6th Army · Stalingrad",[37,91,104],[],
      "The division shifted from France to the southern Eastern Front in January. The December return places three regimental headquarters in the Stalingrad pocket.",104),
    flak(10,"May","Johann Seifert","2nd Army · Kursk",[124,153],[],
      "The division moved from Romania via the Crimea to Kursk. Its signals battalion stayed behind as Battalion 135. The replacement Battalion 130 formed in October."),
    flak(11,"June","Helmut Richter","Western France",[69],[],
      "Regiment 69 served in the western sector. The 1942 entry for Regiment 45 lists it with the 13th Division at Bordeaux. The complete four-regiment roster for the 11th dates from January 1943.",69),
    flak(12,"May","Gotthard Frantz","Army Group Centre · Southern sector",[21,34,101],[],
      "The division took over the southern half of the army group area in May, supporting the 2nd and 4th Armies. The signals battalion reduced to company strength in September."),
    flak(13,"1 April","Gaston von Chaulin-Egersberg","Vernon · France",[18,59,100],[],
      "Formed at Caen to replace the 9th Flak Division, this headquarters controlled the groups at Le Creusot, Paris and Le Havre in April."),
    flak(14,"February","Walter Feyerabend","Leipzig",[3,33,300],[73],
      "The new headquarters took over the Leipzig, Halle-Leuna and Thuringian groups from the 2nd Flak Division. Regiment 3 later moved to Stettin."),
    flak(15,"October","Gerhard Hoffmann","1st Panzer Army · Maikop",[4,7],[],
      "The formation moved from Romania to Mariupol and then into the Caucasus. The division history also names Regiment 104. Its own record places it with the 9th Division before and after this date, so its October attachment remains uncertain.",104),
    flak(16,"December","Kurt Steudemann","Lille · Channel coast and Low Countries",[8,95,129,132,431],[],
      "The 16th replaced the 6th in the west. This partial reconstruction uses regimental station histories and the February 1943 list. The dates of individual transfers remain uncertain.",95),
    flak(17,"May","Karl Veith","1st Panzer Army · Stalino",[4,12,42],[],
      "The staff formed in Leipzig in April and reached Stalino in May. It later transferred to the 17th Army."),
    flak(18,"May","Richard Reimann","Lipitzy · Army Group Centre",[6,10,125,133],[],
      "The former II Flak Corps staff formed the division at Smolensk in April. In May it retained the northern sector covering the 9th Army and 3rd Panzer Army."),
    flak(19,"August","Heinrich Burchard","North Africa",[102,135],[],
      "The staff of Flak Brigade VII formed the division in Sicily on 15 August. The initial African roster lists Regiments 102 and 135. Regiment 66 joined later."),
    flak(20,"December","Georg Neuffer","Tunisia · 5th Panzer Army",[78],[],
      "The staff formed in Leipzig on 13 November and transferred to Tunisia. Regiment 78 served in Africa and its history places it under this division by the surrender. Its December attachment is provisional.",78)
  ];

  // Divisions 1–8 had no regimental staffs. From division 9 the regiments and their artillery
  // followed distinct numbered tables. An empty battery list suppresses a later establishment.
  const field = (n,commander,station,note,artillery=[]) => ({
    id:n+"lfd",n,type:"lwfield",german:n+". Luftwaffen-Feld-Division",
    date:"December 1942",commander,higher:"Luftwaffe · "+station,note,...separate,
    reg:n<=8?[]:[2*n-1,2*n],battalions:n<7?4:n===8?2:3,artillery,
    source:fieldSource("lfd"+n),source2:fieldSource((n<=8?"aalfd":"lwar")+n),
    source3:fieldSource(n<=8||n===15?"pjalfd"+n:"ljr"+(2*n-1)),source4:fieldSource("kdn"+n)
  });
  const luftwaffe = [
    {
      id:"meindl",type:"lwfield",title:"Luftwaffe Division Meindl",german:"Luftwaffen-Division Meindl",
      date:"June 1942",commander:"Eugen Meindl",higher:"16th Army · Lake Ilmen",short:"M",...separate,
      reg:[1,2,3,4,5],battalions:4,related:["21lfd","22lfd"],
      note:"The regiments operated separately. I Battalion of Regiment 4 served with XXXVIII Corps on the Volkhov. Regiment 14 supplied a headquarters only. Parts of this command formed the 21st and 22nd Luftwaffe Field Divisions in December.",
      source:fieldSource("meindl"),source2:fieldSource("lfr4"),source3:fieldSource("lfr5")
    },
    {
      id:"hg",type:"lwfield",title:"General Göring Division",german:"Division General Göring",
      date:"November 1942",commander:"Paul Conrath",higher:"Army Group D reserve · Cognac",short:"HG",...separate,
      reg:["Hermann Göring Rifle Regiment","General Göring Flak Regiment"],battalions:[3,2],
      note:"The July brigade began expanding into a division in November. The chart follows the existing rifle and Flak regiments. The second grenadier regiment was forming. The first regiment’s history dates its change from Schützen to Grenadiere to February 1943, when the Panzer regiment also formed.",
      source:holm("goering/divg.htm"),source2:holm("goering/grenhg1.htm"),source3:holm("goering/flakgg.htm")
    },
    field(1,"Gustav Wilke","XXXVIII Corps · 18th Army · Novgorod",
      "The division formed at Maubeuge on 30 September from Flieger Regiment 10. Four infantry battalions reported directly to the division. Its artillery, Flak and antitank battalions remained separate until 1943."),
    field(2,"Hellmuth Petzold","9th Army · Smolensk sector",
      "The division formed at Groß-Born in September. Four battalions, each with four companies, made up its infantry."),
    field(3,"Robert Pistorius","9th Army · Nevel sector",
      "Flieger Regiment 11 supplied the nucleus at Groß-Born in September. Its four infantry battalions had no intervening regimental command."),
    field(4,"Wilhelm Voelk","II Luftwaffe Field Corps · Velizh",
      "The division formed at Groß-Born from Flieger Regiment 14. Wilhelm Voelk took command on 28 November."),
    field(5,"Hans-Bruno Schulze-Heyn","XLII Corps · Army Group A · Crimea",
      "The division formed from Flieger Regiment 16 in October. The four separate battalions deployed to the Crimea in December."),
    field(6,"Rüdiger von Heyking","Formation at Groß-Born",
      "The division formed from Flieger Regiment 21 in September. Rüdiger von Heyking took command in late November. The artillery regiment came later."),
    field(7,"August Kleßmann","Don sector",
      "The division entered action on 12 December with three separate infantry battalions. Survivors joined the 15th Luftwaffe Field Division in March 1943."),
    field(8,"Hans Heidemeyer","Southern Eastern Front",
      "Flieger Regiment 42 supplied the division at Mielau on 29 October. Its two infantry battalions entered action in December. The survivors later joined the 15th."),
    field(9,"Hans Erdmann","L Corps · 18th Army · Oranienbaum",
      "The division formed at Arys in October from Flieger Regiment 62. It had two full Jäger regiments and a single pioneer company.",[4,4,3,-4]),
    field(10,"Walther Wadehn","18th Army reserve · Leningrad",
      "The headquarters formed at Mielau in November around Flieger Regiment 72. Its two Jäger regiments had begun forming the previous month.",[4,4,3,-4]),
    field(11,"Karl Drum","Munsterlager · Transfer to Greece",
      "The division began moving to Athens on 28 December. It had a pioneer battalion and bicycle company. The transfer continued into February 1943.",[3,3,2,-4]),
    field(12,"Herbert Kettner","Bergen near Celle",
      "The October formation drew on Flieger Regiment 12. Only the first two artillery battalions existed in the initial organization.",[3,3]),
    field(13,"Herbert Olbrich","Fallingbostel · Transfer east",
      "The division formed on 15 November and reached the front on 27 December. Its first artillery establishment comprised six batteries.",[3,3]),
    field(14,"Günther Lohmann","Transfer to Norway",
      "The division formed in November. Günther Lohmann assumed command on 24 December. Its initial Norwegian station was Moss near Oslo.",[3,3,-5]),
    field(15,"Heinrich Conrady","Salsk · Southern Eastern Front",
      "The division formed in October. Its antitank battalion included an assault gun battery as its fourth unit. The artillery regiment began with two battalions.",[3,3]),
    field(16,"Otto von Lachemair","Groß-Born · Transfer to the Netherlands",
      "The division formed on 1 December. Advance elements reached the Netherlands on 30 December, ahead of the main body.",[3,2,-4]),
    field(17,"Hans Korte","Luftgau VII · Transfer to France",
      "The first elements reached Coëtquidan on 28 December. The main troop trains followed in January.",[3,2,-4]),
    field(18,"Ferdinand-Wilhelm Freiherr von Stein-Liebenstein zu Barchfeld","Soissons · Southwest France",
      "The division formed from Flieger Regiment 52. Advance elements reached Salies-de-Béarn on 29 December. The initial artillery regiment had only I and II Battalions.",[3,2]),
    field(21,"Richard Schimpf","Minzevo · Army Group North",
      "This successor to Division Meindl reached the front on 12 December. Regiment 43 joined in January 1943. The history of Artillery Regiment 21 dates its formation to summer 1943, so it is absent here."),
    {...field(22,"","Staraya Russa · Formation canceled",
      "The division began forming from Division Meindl in December. The order was canceled before the division became operational. Regiment 43 transferred to the 21st and the personnel of Regiment 44 followed. The chart shows only units that began forming."),
      planned:true,title:"22nd Luftwaffe Field Division (canceled)",source2:fieldSource("ljr44"),related:["21lfd"]}
  ];

  window.DESpecial42=[...mountains,...lights,...securityDivisions,...other,...airDefense,...luftwaffe];

  // The uncommon battalion structures below reuse the site's company cards. A four-company
  // infantry battalion is drawn with three rifle companies and one heavy company as an illustration.
  const roman=["I","II","III","IV"];
  const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i+1)).join("");
  const columns=body=>'<div class="columns">'+body+"</div>";
  function battalion(d,title,kind,lhs,rhs,body,ref=lhs,caption=d.german){
    const {column,diagramFor}=DEUnits;
    const co=diagramFor(title,ref);
    return column(title,caption,kind,lhs,rhs,co("staffGroup","Battalion HQ","HQ","hq","")+body(co));
  }
  function company(co,number,model,name,kind){
    return co(model,DEUnits.ordinal(number)+" "+name,number,kind);
  }
  function fourCompanies(co,i,mode){
    const first=4*(i-1);
    return repeat(4,j=>{
      const no=first+j;
      if(mode==="guard")return company(co,no,"localGuard","Security Company","guard");
      const motor=mode==="motor";
      return j===4?company(co,no,motor?"mobileMG":"mg","Machine Gun Company","mg"):
        company(co,no,motor?"motor42":"inf42","Rifle Company",motor?"motor":"infantry");
    });
  }
  function fourCompanyRegiment(d,add,prefix,num,count,mode="infantry",attached=null){
    const {diagramFor,row,ordinal}=DEUnits;
    const title=prefix+" "+num,kind=mode==="guard"?"guard":"infantry";
    const co=diagramFor(title,num);
    const units=repeat(count,i=>battalion(d,ordinal(i)+" Battalion · "+title,kind,roman[i-1],num,
      unit=>fourCompanies(unit,i,mode),roman[i-1]+"/"+num));
    const hq=co("staffGroup","Regimental HQ","HQ","hq","")+(attached?attached(co):"");
    add("rgt-"+num,"Regt "+num,title,d.german,columns(units)+row("Regimental troops",hq),DE41Art.icon(title,kind,num,d.number,3));
  }

  window.DESecurity42=(d,add)=>{
    const {diagramFor,column,row}=DEUnits;
    for(const r of d.guardUnits||[])fourCompanyRegiment(d,add,"Security Regiment",r,3,"guard",
      d.n===325&&r===1?co=>company(co,14,"at","Antitank Company","at"):null);
    const co=diagramFor(d.title,d.number);
    let body="";
    if(d.guardStaff){
      const name="Landesschützen Regiment "+d.guardStaff;
      body+=column(name,"Regimental staff","guard",d.guardStaff,d.number,
        diagramFor(name,d.guardStaff)("staffGroup","Regimental HQ","HQ","hq",""),3);
    }
    if(d.guardBn)body+=battalion(d,"Guard Battalion "+d.guardBn,"guard",d.guardBn,d.number,
      guard=>guard("guardDetail","Guard company example","","guard"));
    if(d.police)body+=battalion(d,d.police,"police",d.police.split(" ")[0],d.police.split(" ").pop(),
      police=>police("localGuard","Guard company example","","police"),d.number);
    let separateUnits="";
    if(d.n===203)separateUnits+=co("localGuard","Eastern Infantry Company 1/203",1,"guard");
    if(d.n===444)separateUnits+=co("localGuard","Turkestan Infantry Company 444","","guard");
    for(const title of d.horseUnits||[]){
      if(title.includes("Battalion"))body+=battalion(d,title,"recon",d.number,d.number,
        unit=>unit("mounted","Mounted squadron example","","recon"));
      else separateUnits+=co("mounted",title,"","recon");
    }
    if(d.armorCompany){
      DE41Models.models.securityTank={
        note:"The company used captured tanks. The light tank silhouettes are placeholders for vehicles whose exact types and numbers are uncertain.",
        groups:[{name:"Company command",kit:{radio:1,car:1}},{name:"Tank patrol",kit:{pzII:2}},{name:"Support",kit:{truck:1}}]
      };
      separateUnits+=co("securityTank","Tank Company "+d.armorCompany,d.armorCompany,"tank");
    }
    if(body||separateUnits)add("security","Security troops","Other security units",d.german,
      (body?columns(body):"")+(separateUnits?row("Separate units",separateUnits):""));
  };

  window.DEAuxiliary42=(d,add)=>{
    const {row,diagramFor}=DEUnits;
    const co=diagramFor(d.title,d.number);
    const block=(id,label,title,body)=>add(id,label,title,d.german,columns(body));
    switch(d.auxiliary){
      case "highAlpine":{
        DE41Models.models.alpineSupport={
          note:"The support company had a pioneer platoon, a signal platoon and four medium mortars. The pack animals illustrate transport.",
          groups:[{name:"Pioneer platoon",kit:{pack:2}},{name:"Signal platoon",kit:{radio:1}},{name:"Mortars",kit:{heavyMortar:4,pack:2}}]
        };
        block("high-mountain","High mountain","Mountain battalions",
          repeat(2,i=>battalion(d,"High Mountain Battalion "+i,"mountain",i,1,unit=>
            repeat(3,j=>company(unit,j,"alpine","Jäger Company","mountain"))+
            company(unit,4,"mountainMG","Machine Gun Company","mg")+
            company(unit,5,"alpineSupport","Support Company","support")))+
          battalion(d,"Mountain Infantry Battalion 54","mountain",54,1,unit=>
            unit("mountainRifle","Mountain company example","","mountain"))+
          battalion(d,"Prisoner-of-War Mountain Porter Battalion 54","transport",54,1,()=>""));
        break;
      }
      case "finland":
        block("finland","Attachments","Battalions under tactical command",
          battalion(d,"Bicycle Battalion 68","recon",68,6,unit=>
            repeat(3,i=>company(unit,i,"reconCycle","Bicycle Company","recon"))+unit("reconHeavy","Heavy Company","","support"))+
          battalion(d,"Antitank Battalion 48","at",48,6,unit=>repeat(2,i=>company(unit,i,"at","Antitank Company","at"))));
        break;
      case "croatian":
        fourCompanyRegiment(d,add,"Reinforced Croatian Infantry Regiment",369,3,"infantry",unit=>
          unit("liaison","Signal Platoon","","signals","platoon")+unit("cavalry","Mounted Platoon","","recon","platoon")+
          unit("regEngineer","Pioneer Platoon","","engineer","platoon"));
        block("croatian-artillery","Croatian artillery","Regimental artillery",
          battalion(d,"Croatian Artillery Battalion","arty","","369",unit=>
            repeat(3,i=>company(unit,i,"fieldGuns","Battery","arty")),369));
        break;
      case "airborne":
        block("parachute","Airborne support","Additional parachute units",
          battalion(d,"Parachute Flak Battalion","flak","",7,unit=>
            repeat(4,i=>company(unit,i,"flakLight","Antiaircraft Battery","flak")),7)+
          battalion(d,"Parachute Medical Battalion","medical","",7,unit=>
            unit("medicalMotor","Medical company example","","medical"),7));
        break;
      case "flakSignals":{
        const n=d.n,num=n+120;
        const count=[1,4,5].includes(n)?3:[6,13].includes(n)?1:2;
        const equipment=[9,11,17,18].includes(n);
        if(n===2)add("signals","Signals","Signal operations",d.german,
          row("Separate company",co("liaison","Luftwaffe Signal Operations Company 122",122,"signals")));
        else block("signals","Signals","Signal troops",
          battalion(d,"Luftwaffe Signals Battalion "+num,"signals",num,n,unit=>
            repeat(count,i=>company(unit,i,"liaison","Signal Company","signals"))+
            (equipment?unit("signalTrain","Equipment Column","","transport",""):"")));
        break;
      }
    }
  };

  function goering(d,add){
    const {diagramFor,row}=DEUnits;
    const [rifle,flak]=d.reg,co=diagramFor(d.title,"HG");
    add("rifles","Rifles",rifle,"Schützen-Regiment Hermann Göring",
      columns(repeat(2,i=>battalion(d,roman[i-1]+" Battalion · "+rifle,"motor",roman[i-1],"HG",
        unit=>fourCompanies(unit,i,"motor"),roman[i-1]+"/HG"))+
        battalion(d,"III Battalion · Support troops","support","III","HG",unit=>
          company(unit,10,"cycle42","Motorcycle Company","motor")+company(unit,11,"engineerMotor","Pioneer Company","engineer")+
          company(unit,12,"motorAT","Antitank Company","at")+company(unit,13,"motorGun","Infantry Gun Company","arty"),"III/HG"))+
        row("Regimental staff",co("staffGroup","Regimental HQ","HQ","hq","")),DE41Art.icon(rifle,"motor","",d.number,3));
    add("flak","Flak",flak,"Illustrative batteries of the original two battalions",
      columns(battalion(d,"I Battalion · Mixed Flak","flak","I","HG",unit=>
        unit("flakHeavy","Heavy battery example","","flak")+unit("flakLight","Light battery example","","flak"),"I/HG")+
        battalion(d,"II Battalion · Light Flak","flak","II","HG",unit=>unit("flakLight","Light battery example","","flak"),"II/HG")),
      DE41Art.icon(flak,"flak","",d.number,3));
    add("rear","Other troops","Guard and replacement troops","Brigade elements at the start of expansion",
      columns(battalion(d,"Guard Battalion","guard","","HG",unit=>unit("localGuard","Guard company example","","guard"),"HG","Berlin-Reinickendorf")+
      battalion(d,"Replacement Battalion","infantry","","HG",unit=>unit("training","Training company example","","infantry"),"HG","Utrecht")));
  }

  window.DELuftwaffe42=(d,add)=>{
    if(d.id==="hg")return goering(d,add);
    const {diagramFor,ordinal,row,column}=DEUnits;
    const {n,reg,battalions,artillery}=d;
    const meindl=d.id==="meindl";
    const co=diagramFor(d.title,d.number);
    if(reg.length)for(const r of reg)
      fourCompanyRegiment(d,add,meindl?"Luftwaffe Field Regiment":"Luftwaffe Jäger Regiment",r,battalions);
    else add("infantry","Infantry","Independent infantry battalions","Four companies per battalion · Directly under division headquarters",
      columns(repeat(battalions,i=>battalion(d,ordinal(i)+" Infantry Battalion","infantry",roman[i-1],n,
        unit=>fourCompanies(unit,1,"infantry"),roman[i-1]+"/"+n))));
    if(meindl){
      add("support","Other troops","Other units","The ski battalion was only loosely attached.",
        columns(column("Luftwaffe Field Regiment 14","Headquarters only","infantry",14,d.number,co("staffGroup","Regimental HQ","HQ","hq",""),3)+
          battalion(d,"Luftwaffe Signals Battalion Meindl","signals","",d.number,unit=>unit("liaison","Signal company example","","signals"),"M")+
          battalion(d,"Ski Battalion · Air Fleet 1","infantry","",1,unit=>unit("inf42","Rifle company example","","infantry"),1)));
      return;
    }
    if(artillery.length){
      const title="Luftwaffe Artillery Regiment "+n;
      let seq=0;
      // A negative count denotes the regiment's Flak battalion. Battery numbers run across the regiment.
      const units=artillery.map((count,i)=>{
        const flak=count<0;
        return battalion(d,roman[i]+" Battalion · "+(flak?"Flak":"Artillery"),flak?"flak":"arty",roman[i],n,unit=>
          repeat(Math.abs(count),j=>company(unit,++seq,flak?(j===1?"flakHeavy":"flakLight"):"fieldGuns",
            flak?"Antiaircraft Battery":"Gun Battery",flak?"flak":"arty")),roman[i]+"/"+n);
      }).join("");
      add("artillery","Artillery",title,"Battery numbers follow the regimental history. Gun types are illustrative.",
        columns(units)+row("Regimental troops",co("artyHQ","Regimental HQ","HQ","hq","")+
        repeat(artillery.length,i=>co("lightColumn",ordinal(i)+" Light Transport Column",i,"transport",""))),
        DE41Art.icon(title,"arty",n,d.number,3));
    }
    let support=battalion(d,"Antitank Battalion "+n,"at",n,n,unit=>
      repeat(3,i=>company(unit,i,"at","Antitank Company","at"))+(n===15?company(unit,4,"assault","Assault Gun Battery","arty"):""));
    if(n<=8)support+=battalion(d,"Artillery Battalion "+n,"arty",n,n,unit=>
      repeat(2,i=>company(unit,i,"fieldGuns","Gun Battery","arty"))+company(unit,3,"assault","Assault Gun Battery","arty"))+
      battalion(d,"Flak Battalion "+n,"flak",n,n,unit=>
        repeat(3,i=>company(unit,i,i===1?"flakHeavy":"flakLight","Antiaircraft Battery","flak")));
    if(n>=11)support+=battalion(d,"Pioneer Battalion "+n,"engineer",n,n,unit=>
      repeat(3,i=>company(unit,i,"engineer","Pioneer Company","engineer"))+unit("engineerTrain","Pioneer Column","","transport",""));
    let separateUnits="";
    if(n!==22){
      if(n<=10)separateUnits+=co("engineer","Pioneer Company","","engineer");
      if(n===16||n===18)separateUnits+=co("cyclePlatoon","Reconnaissance Platoon","","recon","platoon");
      else if(n!==9&&n!==10)separateUnits+=co("reconCycle",n<16?"Bicycle Company":"Reconnaissance Company","","recon");
      separateUnits+=co("liaison","Signal Company","","signals");
    }
    add("support","Support","Divisional support","Company and battery equipment is illustrative.",
      columns(support)+(separateUnits?row("Independent units",separateUnits):""));
    const service=diagramFor("Luftwaffe Field Division "+n+" · Supply Command",n);
    add("supply","Supply","Divisional supply command",d.planned?"Units forming when the division was canceled":d.german,
      row("Transport and workshops",service("unitHQ","Supply Command","HQ","supply","")+
        repeat(3,i=>service("lightColumn",ordinal(i)+" Light Transport Column",i,"transport",""))+
        service("maintenance","Workshop Company","","maintenance")+service("supply","Supply Company","","supply")+
        service("transport","Motorized Supply Column","","transport",""))+
      row("Provisions and medical services",service("bakery","Bakery Company","","supply")+
        service("butcher","Butchery Company","","supply")+service("admin","Commissary Office","","support","")+
        service("medical","Medical Company","","medical")+service("medicalMotor","Motorized Medical Platoon","","medical","platoon")+
        service("vet","Veterinary Company","","vet")));
  };
})();
