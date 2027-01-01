"use strict";
// Dated organizational snapshots. The autumn conversions follow their June predecessors.
(() => {
  const june = "22 June 1941";
  const naf = (file,page=1) => "https://www.generalstaff.org/NAF/Pt_I_1941-1942/"+file+".pdf#page="+page;
  const org = page => "http://niehorster.org/011_germany/41_organ_army/41_"+page+".html";
  const lex = page => "https://www.lexikon-der-wehrmacht.de/Gliederungen/"+page+"-R.htm";

  // Prefer Niehorster's dated chart for battery counts and detached formations.
  // gunBatteries lists the number in each battalion, including the heavy battalion.
  const mountain = (n,reg,art,svc,commander,details) => ({
    id:n+"geb",n,type:"mountain",date:june,german:n+". Gebirgs-Division",
    reg,art,svc,commander,battalions:3,pioneer:svc,signal:svc,field:true,
    atCompanies:2,source:org("geb-div_0"+n),source2:naf("941gxaf",n<=2?2:n<=5?3:4),
    ...details
  });
  const mountains = [
    mountain(1,[98,99],79,54,"Hubert Lanz",{
      higher:"XLIX Mountain Corps · 17th Army",at:44,atCompanies:3,recon:false,
      batteries:3,heavy:"IV/79",gunBatteries:[3,3,3,3],
      extra:["2nd Company, Motorcycle Battalion 54"],
      note:"The division had one motorcycle company for reconnaissance. Each mountain regiment had three battalions and its own antitank company."
    }),
    mountain(2,[136,137],111,67,"Ernst Schlemmer",{
      higher:"Mountain Corps Norway",recon:67,reconCompanies:3,at:55,pioneer:82,field:false,
      batteries:2,heavy:false,gunBatteries:[3,3],
      note:"Bicycle Battalion 67 had three bicycle companies and a heavy company. The June chart groups the mountain artillery into two battalions, each with three batteries."
    }),
    mountain(3,[138,139],112,68,"Hans Kreysing",{
      higher:"Mountain Corps Norway",recon:68,reconCompanies:3,at:48,pioneer:83,
      batteries:2,heavy:false,gunBatteries:[4,4],batteryNumbers:[[1,2,3,8],[4,5,6,9]],
      extra:["7th Battery, Mountain Artillery Regiment 112"],
      note:"Batteries 1, 2, 3 and 8 formed I Battalion. II Battalion had 4, 5, 6 and 9. The regiment controlled Battery 7 directly. Niehorster shows Field Replacement Battalion 68, which Nafziger omits."
    }),
    mountain(4,[13,91],94,94,"Karl Eglseer",{
      higher:"XLIX Mountain Corps · 17th Army",recon:94,reconCompanies:2,at:94,
      batteries:3,heavy:"IV/94",gunBatteries:[2,2,3,2],
      note:"Two bicycle companies and a heavy company formed the reconnaissance battalion. The first three artillery battalions had seven light batteries between them. IV Battalion had two motorized heavy batteries."
    }),
    mountain(5,[85,100],95,95,"Julius Ringel",{
      recon:95,reconCompanies:2,at:95,batteries:3,heavy:"IV/95",gunBatteries:[2,2,3,2],
      note:"The division remained on Crete after the fighting in May. The June chart shows four artillery battalions. Bicycle Battalion 95 and Mountain Antitank Battalion 95 were still assigned in June."
    }),
    mountain(6,[141,143],118,91,"Ferdinand Schörner",{
      recon:112,reconCompanies:2,at:47,batteries:4,heavy:"V/118",gunBatteries:[2,2,3,3,2],
      note:"Reconnaissance Battalion 112 combined mounted and bicycle troops. The 22 June chart shows four light artillery battalions and a motorized heavy battalion. Nafziger lists two of the formations separately."
    }),
    {
      id:"7geb",n:7,type:"mountain",german:"7. Gebirgs-Division",date:"15 November 1941",
      reg:[206,218],art:82,svc:99,at:99,pioneer:99,recon:99,signal:99,field:true,
      commander:"Rudolf Konrad",higher:"Military District XIII · Grafenwöhr",
      note:"The 99th Light Infantry Division began converting in October. The mountain division retained both regiment numbers, Mountain Artillery Regiment 82 and support units numbered 99. The chart represents the formation period in Germany.",
      source:lex("Gebirgsdivisionen/7GebD"),source2:lex("leichteDivisionen/99leID")
    }
  ];

  const light = (n,reg,art,commander,higher,note) => ({
    id:n+"le",n,type:"light",german:n+". leichte Infanterie-Division",date:june,commander,higher,
    reg,art,svc:n,battalions:3,at:n,recon:n,pioneer:n,signal:n,field:true,atCompanies:2,reconCompanies:2,
    batteries:3,heavy:"IV/"+art,gunBatteries:[2,2,3,2],
    source:org("id_12x-welle"),source2:naf("941gxac",30),note
  });
  const converted = (n,reg,commander,date,note,details) => ({
    id:n+"le",n,type:"light",german:n+". leichte Infanterie-Division",date,commander,
    reg:reg.map(r=>"Jäger Regiment "+r),art:n,svc:n,at:n,recon:n,pioneer:n,signal:n,field:true,
    source:lex("leichteInfDivisionen/"+n+"leDiv"),source2:lex("Infanteriedivisionen/"+n+"ID"),
    note,...details
  });
  const lights = [
    converted(5,[56,75],"Karl Allmendinger","November 1941",
      "The 5th Infantry Division reorganized in France. Regiment 14 transferred to the 78th Infantry Division. The two remaining regiments converted to Jäger units.",{heavy:"I/41"}),
    converted(8,[28,38],"Gustav Höhne","December 1941",
      "After withdrawal from the Eastern Front, the 8th Infantry Division reorganized in France around Regiments 28 and 38. Its light infantry designation dates to December."),
    converted(28,[49,83],"Johann Sinnhuber","1 December 1941",
      "The 28th Infantry Division reorganized in France. Regiments 49 and 83 formed the six infantry battalions of the light division."),
    light(97,[204,207],81,"Maximilian Fretter-Pico","17th Army",
      "The two infantry regiments each fielded three battalions. Artillery Regiment 81 provided seven light batteries and two heavy batteries."),
    light(99,[206,218],82,"Kurt von der Chevallerie","6th Army",
      "This June organization preceded the autumn conversion to the 7th Mountain Division. Both regiment numbers and Artillery Regiment 82 continued in the new division."),
    light(100,[54,227],83,"Werner Sanne","17th Army",
      "The June formation had two infantry regiments. Croatian Infantry Regiment 369 joined later in the campaign."),
    light(101,[228,229],85,"Erich Marcks","17th Army",
      "Reconnaissance Battalion 101 paired a mounted company with a bicycle company. The other three light divisions of this wave used two bicycle companies.")
  ];

  // The mobile infantry regiment and attached artillery battalion were the reaction group.
  // Guard and Landesschützen battalions were separate, with variable company strengths.
  const security = (n,commander,higher,inf,artBn,signal,land,units,guard,police,medical,ambulance,page,note) => ({
    id:n+"sich",n,type:"security",german:n+". Sicherungs-Division",date:june,commander,higher,
    reg:[inf],battalions:3,svc:n===403?466:inf,art:false,artBn,heavy:false,gunBatteries:[3],
    signal,recon:false,at:false,pioneer:false,
    extra:[
      "Landesschützen Regiment "+land,
      ...units.map(b=>"Landesschützen Battalion "+b),
      ...(guard?["Guard Battalion "+guard]:[]),
      ...(police?[police]:[]),
      "Medical Company "+medical,"Motor Ambulance Platoon "+ambulance
    ],
    source:org("div_sicher"),source2:naf("941gxae",page),note
  });
  const securityDivisions = [
    security(207,"Karl von Tiedemann","Army Group North",374,"I/207",42,75,[306,636,859,860],706,"Reserve Police Battalion 105","2/207","2/207",1,
      "Regiment 374 and I Battalion of Artillery Regiment 207 formed the mobile group. The infantry gun company had eight light guns. Landesschützen Battalion 636 also appears under the 286th in some accounts."),
    security(213,"René de l’Homme de Courbière","Army Group South",318,"I/213",39,57,[380,552,562,637],703,null,"213","1/213",1,
      "Regiment 318 and the artillery battalion formed the mobile group. Landesschützen Regiment 57 controlled four local defense battalions. The police battalion number is uncertain."),
    security(221,"Johann Pflugbeil","Army Group Centre",350,"I/221",38,45,[230,257,302,352],701,"Police Battalion 309","221","1/221",2,
      "Regiment 350 operated with I Battalion of Artillery Regiment 221. The division also controlled territorial troops, an attached police battalion and occupation commands."),
    security(281,"Friedrich Bayer","Army Group North",368,"II/207",40,107,[865,868,869,960],707,"Reserve Police Battalion 2","1/207","1/207",3,
      "The mobile group combined Regiment 368 and II Battalion of Artillery Regiment 207. Supply headquarters 368 controlled motorized columns 756 and 767 and horse-drawn columns 6 and 7 of 207."),
    security(285,"Wolfgang von Plotho","Army Group North",322,"III/207",45,113,[564,638,853,972],null,"Reserve Police Battalion 65","1/182","709",4,
      "Regiment 322 formed the mobile group with III Battalion of Artillery Regiment 207. Supply headquarters 322 controlled motorized columns 815 and 820."),
    security(286,"Kurt Müller","Army Group Centre",354,"II/213",41,61,[285,578],704,"Police Battalion 317","2/222","2/213",5,
      "The June table also lists Landesschützen Battalion 636 with Regiment 61, but places it with the 207th in the accompanying source note. The chart lists it only with the 207th."),
    security(403,"Wolfgang von Ditfurth","Army Group Centre",406,"III/213",47,85,[591,663,989],705,"Police Battalion 131","1/181","711",5,
      "The division relied on Motorized Supply Battalion 466, with columns 848 and 860. Regiment 406 had a mounted reconnaissance platoon."),
    security(444,"Wilhelm Rußwurm","Army Group South",360,"II/221",44,46,[231,258,264,901],708,"Police Battalion 311","1/163","2/221",6,
      "Regiment 360 and II Battalion of Artillery Regiment 221 formed the mobile group. The June chart identifies the medical company as 1/163. Nafziger gives 1/183."),
    security(454,"Rudolf Krantz","Army Group South",375,"III/221",46,102,[416,566,987,988],null,"Police Battalion 82","1/188","710",7,
      "Regiment 375 operated with III Battalion of Artillery Regiment 221. Landesschützen Regiment 102 controlled four local defense battalions.")
  ];

  const other = [
    {
      id:"1kav",n:1,type:"cavalry",date:june,german:"1. Kavallerie-Division",
      commander:"Kurt Feldt",higher:"XXIV Motorized Corps · Panzer Group 2",
      reg:[1,2,21,22],battalions:[2,2,1,2],art:1,batteries:3,gunBatteries:[3,3,3],heavy:false,
      svc:40,recon:false,at:40,atCompanies:3,pioneer:40,signal:86,
      extra:["1st Cavalry Brigade headquarters","2nd Cavalry Brigade headquarters","Bicycle Battalion 1","10th Motorized Battery, Horse Artillery Regiment 1"],
      note:"Brigade 1 controlled Regiments 1 and 2. Brigade 2 controlled Regiments 21 and 22. Regiment 21 had one battalion. Each battalion had three mounted squadrons and one heavy squadron. The division converted to the 24th Panzer Division in November.",
      source:org("div_kav-01"),source2:naf("941gxag")
    },
    {
      id:"7flieger",n:7,type:"airborne",title:"7th Airborne Division",german:"7. Flieger-Division",date:"October 1941",
      commander:"Erich Petersen",higher:"Leningrad sector",reg:[1,3],battalions:3,art:false,artBn:"7",gunBatteries:[2],
      heavy:false,at:false,recon:false,pioneer:7,pioneerNumbers:[1,3,4],signal:false,
      extra:["Divisional Signal Company","2nd Company, Parachute Antitank Battalion","2nd Company, Parachute Antiaircraft Battalion","2nd Company, Parachute Medical Battalion"],
      note:"Regiments 1 and 3 deployed near Leningrad. II Battalion of the Air Landing Assault Regiment filled the second battalion position in Regiment 1. The engineer battalion sent Companies 1, 3 and 4. Company 2 went to the corps.",
      source:naf("941gjau"),source2:lex("Fliegerdivision/Fliegerdiv7"),source3:lex("FallschirmPiBtl/FschPiBtl")
    },
    {
      id:"bialystok",type:"special",title:"Białystok Division Command",german:"Divisionskommando z.b.V. Bialystok",
      date:"1 August 1941",reg:[],battalions:0,art:false,heavy:false,at:false,recon:false,pioneer:false,signal:false,
      note:"The Army formed this special-purpose divisional headquarters in Białystok. The cited sources identify the headquarters without a fixed regimental roster. It became Division No. 461 in September 1942.",
      source:lex("Divisionen/DivisionBialystok"),source2:"https://www.generalstaff.org/NAF/Pt_I_1939-1940/939gxik.pdf"
    }
  ];

  // Luftwaffe records list regimental headquarters controlling changing battery assignments.
  const flakRegiment = n => "https://www.ww2.dk/ground/flak/flargt"+n+".html";
  const flak = (n,commander,station,guns,lights,note,date="1 September 1941",references=[]) => ({
    id:n+"flak",n,type:"special",flak:true,german:n+". Flak-Division",
    title:n+(n===1?"st":n===2?"nd":n===3?"rd":"th")+" Flak Division",
    commander,date,higher:"Luftwaffe · "+station,
    reg:[...guns.map(r=>"Flak Regiment "+r),...lights.map(r=>"Searchlight Regiment "+r)],
    battalions:0,art:false,heavy:false,at:false,recon:false,pioneer:false,signal:false,
    extra:["Luftwaffe Signals Battalion "+(120+n)],note,
    source:"https://www.ww2.dk/ground/flak/"+n+"fladiv.htm",
    source2:references[0]||"https://www.ww2.dk/ground/ln/lna"+(120+n)+".html",
    source3:references[1]
  });
  const airDefense = [
    flak(1,"Ludwig Schilffarth","Berlin",[22,53],[82],"Regiments 22 and 53 commanded the southeastern and northwestern Berlin groups. Regiment 82 directed the city’s searchlights."),
    flak(2,"Oskar Bertram","Leipzig",[3,33,300],[73],"The headquarters was in Leipzig. Regiment 300 served at Elster in the Elster-Halle group before moving to Leipzig in 1942.","1 September 1941",[flakRegiment(300)]),
    flak(3,"Theodor Spieß","Hamburg",[16,60],[161],"Regiments 16 and 60 covered southern and eastern Hamburg. The identification of the northern headquarters as Regiment 123 is uncertain."),
    flak(4,"Gerhard Hoffmann","Düsseldorf",[24,44,46,64],[74],"The gun groups covered Düsseldorf, Essen, Dorsten and Duisburg. Searchlight Regiment 74 served the Duisburg sector."),
    flak(5,"Kurt Menzel","Darmstadt",[29,49],[109,119],"The headquarters formed in September. Two searchlight regiments joined in October to cover Darmstadt and Frankfurt alongside the Frankfurt and Mannheim gun groups.","October 1941"),
    flak(6,"Job Odebrecht","Brussels",[8,111,129,132,431],[],"The division history marks this roster as provisional. Regiment 431 served at Beauvais in 1941–42. Its history places it in Lille from 1943.","1 September 1941",[flakRegiment(431)]),
    flak(7,"Heinrich Burchard","Cologne",[14,47,144],[84],"Regiment 47 served in Cologne in 1941–42. Regimental histories place 144 in Brühl by October 1942 and 47 in Leverkusen by November 1943.","1 September 1941",[flakRegiment(47),flakRegiment(144)]),
    flak(8,"Kurt Wagner","Bremen",[26,56,89],[160],"The headquarters formed in September. Regiment 56 dates to late 1941. Its exact arrival in the Bremen group is uncertain.","Late 1941",[flakRegiment(56)]),
    flak(9,"Otto Wilhelm von Renz","Caen",[59,100,15,30],[],"The division directed air defense in northern France. Regiment 15 appears in the initial roster, but its own history first places it at Rennes in April 1943.","1 September 1941",[flakRegiment(15)]),
    flak(10,"Johann Seifert","Ploiești",[180,202],[],"The division formed in September. By December Regiment 180 defended the Ploiești oilfields and Regiment 202 served at Constanța. Signals Battalion 130 formed in December.","December 1941",[null,flakRegiment(180)]),
    flak(11,"Helmut Richter","Bordeaux",[45,69],[],"The headquarters covered western France. The later four-regiment roster includes Regiments 85 and 653. Both formed in June 1942.","1 September 1941",[flakRegiment(85),flakRegiment(653)]),
    flak(12,"Rudolf Eibenstein","Voisin",[],[],"The staff of Flak Brigade IX formed the division before it moved east. Signals Battalion 132 had a headquarters and two companies. The first complete regimental list in these sources dates from May 1942.","22 September 1941")
  ];

  window.DESpecial = [...mountains,...lights,...securityDivisions,...other,...airDefense];
})();
