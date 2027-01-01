"use strict";
// The dated May charts give the actual battalion designations. The autumn
// entries describe units forming in 1940, using their own regimental histories.
(() => {
  const may="10 May 1940";
  const org=file=>"http://niehorster.org/011_germany/40_organ_army/"+file+".html";
  const norway="http://niehorster.org/011_germany/40-05-10_army/norwegen.html";
  const naf=(file,page=1)=>"https://www.generalstaff.org/NAF/Pt_I_1939-1940/"+file+".pdf#page="+page;
  const lex=path=>"https://www.lexikon-der-wehrmacht.de/Gliederungen/"+path+"-R.htm";
  const holm=path=>"https://www.ww2.dk/ground/"+path+".html";
  const mountain=(n,reg,art,svc,commander,details)=>({
    id:n+"geb",n,type:"mountain",german:n+". Gebirgs-Division",date:may,
    reg,art,svc,commander,battalions:3,signal:svc,pioneer:svc,field:false,
    atCompanies:2,reconCompanies:2,heavy:false,mountainBns:2,
    ...(n<=3?{source:org("div-geb_"+n),source2:naf("940gead",2)}:{
      source:lex("Gebirgsdivisionen/"+n+(n===5?"GebDiv":"GebD")),
      source2:lex("ArtRgtGeb/GAR"+art),source3:lex("DivisionseinheitenGeb/Divisionseinheiten"+n+"GD")
    }),
    ...details
  });
  const mountains=[
    mountain(1,[98,99,100],79,54,"Ludwig Kübler",{
      higher:"XVIII Corps · 12th Army",recon:false,at:44,atCompanies:3,field:true,
      batteries:4,heavy:"IV/79",mountainBns:3,gunBatteries:[3,3,3,3,3],
      artBattalionNames:["I/79","II/79","III/79","745","IV/79"],
      extra:["Motorcycle Company 54"],source3:naf("940geaj",11),
      note:"The May organizational chart includes Regiment 100 and Artillery Battalion 745. The shorter campaign list omits both. Regiment 100 transferred to the 5th Mountain Division in the autumn."
    }),
    mountain(2,[136,137],111,67,"Valentin Feurstein",{
      higher:"Group XXI · Norway",recon:111,reconMounted:true,at:47,pioneer:82,pioneerNumbers:[1,2],
      batteries:4,gunBatteries:[2,2,3,3],artBattalionNames:["II/111","I/113","744","752"],
      batteryNumbers:[[4,5],[1,2],[1,2,3],[1,2,3]],
      extra:["Bicycle Battalion 402"],source3:norway,
      note:"The division had a separate bicycle battalion with three bicycle companies and a heavy company. Its artillery included two mountain battalions and two attached field artillery battalions. Antitank Battalion 47 transferred to the 6th Mountain Division in June."
    }),
    mountain(3,[138,139],112,68,"Eduard Dietl",{
      higher:"Group XXI · Norway",recon:112,reconMounted:true,at:48,pioneer:83,pioneerNumbers:[1,2],
      batteries:2,gunBatteries:[3,3],source3:norway,
      note:"This is the division’s organization across Norway. Only part of it fought at Narvik. The May division chart shows two artillery battalions and a reconnaissance battalion with one mounted and one bicycle squadron."
    }),
    mountain(4,[13,91],94,94,"Karl Eglseer",{
      date:"December 1940",higher:"Heuberg · Military District V",at:94,recon:94,
      batteries:3,heavy:"IV/94",gunBatteries:[2,2,3,2],batteryNumbers:[[1,2],[4,5],[7,8,9],[10,11]],
      note:"Territorial Command 412 supplied the headquarters on 23 October. The antitank, reconnaissance and signals battalions formed in November. Field Replacement Battalion 94 followed in March 1941."
    }),
    mountain(5,[85,100],95,95,"Julius Ringel",{
      date:"December 1940",higher:"Salzburg · Military District XVIII",at:95,recon:95,
      batteries:3,heavy:"IV/95",gunBatteries:[3,3,3,2],
      note:"The division began forming on 25 October. Infantry Regiment 85 converted to mountain infantry and joined Regiment 100 from the 1st Mountain Division. The artillery regiment formed near Graz on 30 November. The field replacement battalion dates to February 1941."
    }),
    mountain(6,[141,143],118,91,"Ferdinand Schörner",{
      date:"June 1940",higher:"7th Army · Upper Rhine",at:47,recon:112,reconMounted:true,
      batteries:2,gunBatteries:[3,2],batteryNumbers:[[1,2,3],[4,5]],
      note:"The division formed at Heuberg on 1 June and deployed west that month. Its artillery regiment initially had two battalions. The regimental history dates the additions of III and IV Battalions to 1941."
    })
  ];

  // All four twelfth-wave artillery histories date formation to 10 December.
  // Initial battery numbering left gaps for later expansion.
  const light=(n,reg,art,commander,higher,note)=>({
    id:n+"le",n,type:"light",german:n+". leichte Infanterie-Division",date:"December 1940",
    reg,art,commander,higher,note,battalions:3,svc:n,at:n,recon:n,pioneer:n,signal:n,
    reconCompanies:2,atCompanies:2,reconMounted:n===101,field:false,
    batteries:3,heavy:"IV/"+art,gunBatteries:[2,2,3,2],batteryNumbers:[[1,2],[4,5],[7,8,9],[10,11]],
    source:lex("leichteDivisionen/"+n+"leID"),source2:lex("ArtReg/AR"+art)
  });
  const lights=[
    light(97,[204,207],81,"Walter Weiss","Bad Tölz · Military District VII",
      "Formation began on 10 December with personnel from the 7th Infantry and 3rd Motorized Infantry Divisions. The roster shows the intended organization. Formation continued until May 1941."),
    light(99,[206,218],82,"Kurt von der Chevallerie","Bad Kissingen · Military District XIII",
      "The division began forming on 16 November with personnel from the 17th and 46th Infantry Divisions. The commander took over and the artillery regiment formed on 10 December."),
    light(100,[54,227],83,"Werner Sanne","Upper Austria · Military District XVII",
      "The division history dates formation to 10 October. Regiment 54 came from the 18th Infantry Division. Artillery Regiment 83 formed with four battalions on 10 December."),
    light(101,[228,229],85,"Erich Marcks","LI Corps · 2nd Army · Bohemia and Moravia",
      "Formation began on 10 December in the Prague command area. The 35th Infantry Division, frontier troops and fortress units provided personnel. The artillery regiment drew on District V replacements stationed in the Protectorate.")
  ];

  const other=[
    {
      id:"1kav",n:1,type:"cavalry",date:may,german:"1. Kavallerie-Division",
      commander:"Kurt Feldt",higher:"18th Army · Army Group B",
      reg:[1,2,22],battalions:2,art:1,batteries:2,gunBatteries:[3,3],heavy:false,
      svc:40,recon:false,at:false,pioneer:40,pioneerNumbers:[1,2],signal:86,
      extra:["2nd Cavalry Brigade headquarters","Bicycle Battalion 1","Motorized Antitank Company 40"],
      note:"Each mounted regiment had two battalions of three mounted squadrons and one machine gun squadron. Regiment 21 joined later in the campaign. Two horse artillery battalions provided six batteries.",
      source:org("div-kav_01"),source2:naf("940geae")
    },
    {
      id:"7flieger",n:7,type:"airborne",title:"7th Airborne Division",german:"7. Flieger-Division",date:may,
      commander:"Kurt Student",higher:"Luftwaffe · Low Countries",reg:[1,2],battalions:[3,2],
      art:false,heavy:false,at:false,recon:false,pioneer:false,signal:7,signalCompany:true,
      extra:["7th Artillery Battery","106th Light Antiaircraft Battery","Antitank Battery","Motorcycle Platoon",
        "Reconnaissance Flight","Transport Flight","7th Transport Company","7th Medical Company"],
      note:"Regiment 1 had three battalions. Regiment 2 operated with I and II Battalions. Its regimental staff and III Battalion formed on 21 May. The 22nd Infantry Division remained a separate Army formation.",
      source:naf("939gxla",13),source2:"https://www.ww2.dk/ground/fallschirm/fjr2.htm",source3:holm("fallschirm/7fldiv")
    }
  ];

  // The Luftverteidigungskommandos became Flak divisions in September 1941.
  // Selected group headquarters need independent evidence of 1940 service.
  const defense=(n,commander,station,regiments,note,date=may)=>({
    id:n+"lvk",n,type:"special",flak:true,german:"Luftverteidigungskommando "+n,
    title:"Air Defense Command "+n,commander,date,higher:"Luftwaffe · "+station,
    reg:regiments.map(r=>"Flak Regiment "+r),battalions:0,art:false,heavy:false,
    at:false,recon:false,pioneer:false,signal:false,note,source:holm("flak/"+n+"lvkdo"),
    ...Object.fromEntries(regiments.map((r,i)=>["source"+(i+2),holm("flak/flargt"+r)]))
  });
  const airDefense=[
    defense(1,"Werner Prellberg","Berlin",[53],
      "Regiment 53 directed the northern Berlin group from Heiligensee. Regiment 22 moved from Magdeburg to southern Berlin during 1940, but the date is uncertain."),
    defense(2,"Oskar Bertram","Leipzig",[33],
      "The Leipzig headquarters formed in August 1939. Regiment 33 covered the Halle and Leuna area. The unit histories leave the complete May roster uncertain."),
    defense(3,"Theodor Spieß","Hamburg",[60],
      "Regiment 60 formed in Hamburg during May. The later divisional roster includes several other headquarters whose 1940 assignments remain uncertain.","June 1940"),
    defense(4,"Otto-Wilhelm von Renz","Rhine and Ruhr",[24,44],
      "Regiment 24 covered Düsseldorf. Regiment 44 served under this command through the reorganization of September 1941. The chart shows selected headquarters."),
    defense(5,"Job Odebrecht","Frankfurt am Main",[29,49],
      "Regiments 29 and 49 covered Frankfurt and Mannheim respectively. Both regimental histories record service in these areas from 1939."),
    defense(6,"Wolfgang Rüter","Hanover",[],
      "The headquarters moved to Waterloo near Brussels in July. The available list of regiments in the occupied Low Countries and France dates to August 1941."),
    defense(7,"Kurt Menzel","Cologne",[14],
      "The command formed in Cologne on 29 February. Regiment 14 directed the local gun group. The complete 1940 roster remains uncertain."),
    defense(8,"Hans Jürgen Witzendorff","Schleswig-Holstein",[],
      "The headquarters moved north for the campaign in Denmark and Norway. It transferred to Bremen in June. Its later Bremen roster does not establish the May assignments."),
    defense(9,"Gerhard Hoffmann","Caen, France",[],
      "The headquarters formed in July in occupied France. The surviving roster used here for its successor dates to 1941, so the chart shows the command alone.","July 1940")
  ];
  window.DESpecial40=[...mountains,...lights,...other,...airDefense];
})();
