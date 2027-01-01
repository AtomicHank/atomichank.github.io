"use strict";
// Peace establishments and dated assignments. Keep gaps in battalion numbering.
// A border or parachute battalion did not always have a parent regimental staff.
(() => {
  const tessin=page=>"https://www.bundesarchiv.de/assets/bundesarchiv/de/Publikationen/BArch/Publikation_Schriften_Formationsgeschichte_Wehrmacht.pdf#page="+page;
  const lex=page=>"https://www.lexikon-der-wehrmacht.de/Gliederungen/"+page+"-R.htm";
  const holm=page=>"https://www.ww2.dk/ground/"+page+".html";
  const refs=(...urls)=>Object.fromEntries(urls.map((url,i)=>[i?"source"+(i+1):"source",url]));
  const brigadeSource=lex("GebJBrigaden/GebBrig1");
  const mountainReg=n=>lex("Gebirgsjagerregimenter/GJR"+n);
  const pioneers=n=>lex("GebPionierBat/GebPiBat"+n);
  const artillery=n=>lex("ArtRgtGeb/GAR"+n);
  const support=n=>lex("DivisionseinheitenGeb/Divisionseinheiten"+n+"GD");
  const brigade=(date,station,details)=>({
    id:"gebbrig",n:0,short:"G",type:"mountain",title:"Mountain Brigade",german:"Gebirgs-Brigade",
    date,commander:"Ludwig Kübler",higher:"VII Corps · "+station,brigade:true,
    reg:[99,100],battalions:[3,3],regMG:true,regAT:true,
    at:false,recon:false,pioneer:false,signal:false,heavy:false,heavyCount:0,...details
  });
  const brigade35=brigade("15 November 1935","Munich",{
    art:69,artKind:"battalion",batteries:1,mountainBns:1,artBattalionNames:["I/69"],gunBatteries:[3],
    regMG:false,regAT:true,
    note:"The brigade headquarters formed in Munich on 1 June. Regiments 99 and 100 followed on 15 October, drawing on Bavarian infantry and police units. The November plan included a 14th antitank company in each regiment. Regiment 99 dates its 13th machine gun company to 1936. Artillery Regiment 69 began with one battalion of three batteries.",
    ...refs(brigadeSource,tessin(140),mountainReg(99),mountainReg(100),artillery(69),"https://de.wikipedia.org/wiki/1._Gebirgs-Division_(Wehrmacht)")
  });
  const brigade36=brigade("November 1936","Mittenwald",{
    art:79,artKind:"battalion",batteries:1,mountainBns:1,artBattalionNames:["I/79"],gunBatteries:[4],
    pioneer:54,pioneerCompanies:2,pioneerNumbers:[1,3],trainingCompanies:[15,16],
    note:"Regiment 99 moved its headquarters to Füssen. At Bad Reichenhall, I Battalion of Artillery Regiment 69 became I Battalion of Regiment 79. Mountain Pioneer Battalion 54 began with Companies 1 and 3. Company 2 followed in October 1937.",
    ...refs(brigadeSource,tessin(141),tessin(175),mountainReg(99),mountainReg(100),pioneers(54))
  });
  const brigade37=brigade("12 October 1937","Garmisch-Partenkirchen",{
    reg:[98,99,100],battalions:[2,2,2],battalionNames:[["I/98","II/98"],["II/99","III/99"],["I/100","III/100"]],
    art:79,batteries:2,mountainBns:2,artBattalionNames:["I/79","II/79"],gunBatteries:[0,0],
    signal:54,signalCompanies:3,pioneer:54,pioneerCompanies:3,
    note:"The brigade formed Regiment 98 from I Battalion of Regiment 99 and II Battalion of Regiment 100. Six maneuver battalions now served under three regimental staffs. The station table identifies two artillery battalions without a battery breakdown.",
    ...refs(brigadeSource,tessin(141),tessin(175),mountainReg(98),mountainReg(99),mountainReg(100),pioneers(54),support(1))
  });

  const mountain=(n,commander,higher,details)=>({
    id:n+"geb",type:"mountain",n,german:n+". Gebirgs-Division",date:"10 November 1938",
    commander,higher,regAT:true,regMG:false,recon:false,
    batteries:2,mountainBns:2,heavyCount:1,gunBatteries:[2,2,3],
    batteryNumbers:[[1,2],[4,5],[7,8,9]],pioneerCompanies:2,atCompanies:2,signalCompanies:2,
    ...details
  });
  const mountains=[
    mountain(1,"Ludwig Kübler","VII Corps · Garmisch-Partenkirchen",{
      reg:[98,99,100],battalions:[3,2,3],
      battalionNames:[["I/98","II/98","III/98"],["II/99","III/99"],["I/100","II/100","III/100"]],
      art:79,batteries:3,mountainBns:3,heavy:"IV/79",gunBatteries:[2,2,2,3],
      artBattalionNames:["I/79","II/79","III/79","IV/79"],batteryNumbers:[[1,2],[4,5],[7,8],[10,11,12]],
      pioneer:54,pioneerCompanies:3,signal:54,signalCompanies:3,at:44,atCompanies:3,
      supplementary:[1,0,1],
      note:"The Mountain Brigade became the 1st Mountain Division on 9 April. Regiment 98 added a third battalion at Mittenwald and Regiment 100 restored its second battalion. Regiment 99 still lacked I Battalion. Antitank Battalion 44 formed at Munich on 10 November.",
      ...refs(tessin(141),tessin(45),tessin(175),tessin(57),lex("Gebirgsdivisionen/GebDiv1"),mountainReg(99),pioneers(54),support(1))
    }),
    mountain(2,"Valentin Feurstein","XVIII Corps · Innsbruck",{
      reg:[136,137,140],battalions:[2,3,1],noRegHQ:[140],
      battalionNames:[["I/136","III/136"],["I/137","II/137","III/137"],["II/140"]],
      art:111,heavy:"III/111",artBattalionNames:["I/113","II/111","III/111"],
      pioneer:82,signal:67,at:47,supplementary:[0,1,0],regSupplementary:{137:"N"},
      note:"The German army reorganized the former Austrian 6th Division at Innsbruck in April. The November station list records II Battalion of Regiment 140 at Kufstein without a regimental staff. It served with Regiment 136. Artillery Battalion I/113 at Spittal had a similar relationship with Regiment 111.",
      ...refs(tessin(149),tessin(45),tessin(177),tessin(179),tessin(57),lex("Gebirgsdivisionen/2GebD"),mountainReg(140),artillery(113),pioneers(82),support(2))
    }),
    mountain(3,"Eduard Dietl","XVIII Corps · Graz",{
      reg:[138,139],battalions:[3,3],art:112,heavy:"III/112",artBattalionNames:["I/112","II/112","III/112"],
      pioneer:83,signal:68,at:48,regSupplementary:{138:"JP"},
      supplementary:[1,1],
      note:"The former Austrian 5th and 7th Divisions supplied this formation. The two mountain regiments had headquarters at Leoben and Klagenfurt. The November station list places three artillery battalions at Graz and Villach. The antitank and signal battalions each began with two companies.",
      ...refs(tessin(149),tessin(45),tessin(179),tessin(57),lex("Gebirgsdivisionen/3GebD"),mountainReg(138),mountainReg(139),pioneers(83),support(3))
    })
  ];

  const airborne={
    id:"7flieger",type:"airborne",n:7,title:"7th Airborne Division",german:"7. Flieger-Division",
    date:"7 October 1938",commander:"Kurt Student",higher:"Luftwaffe · Sudetenland",
    reg:[1],battalions:[3],noRegHQ:[1],
    battalionNames:[["I/1","Army Parachute Infantry Battalion","General Göring Air Landing Battalion"]],
    art:false,at:false,pioneer:false,signal:false,recon:false,
    extra:["Infantry Gun Company","Medical Company","Air Signal Company","Glider Command","Parachute School","Air Transport Group I","Air Transport Group II"],
    note:"The Berlin staff formed on 1 September. The October return lists one Luftwaffe parachute battalion, a separate army parachute battalion and a temporary air landing battalion. The regimental headquarters of Parachute Regiment 1 formed in June 1939.",
    ...refs(lex("Fliegerdivision/Fliegerdiv7"),tessin(106),holm("fallschirm/7fldiv"),holm("fallschirm/fjr1"))
  };

  const border=(date,title,reg,battalions,details)=>({
    id:"kuestrin",short:"K",n:0,type:"inf",title,date,reg,battalions,
    german:"Grenzkommandantur Küstrin",higher:"Military District III · Oder and Warta rivers",
    commander:"Konrad Sorsche",provisional:true,border:true,rifleCompanies:6,regAT:false,
    art:false,at:false,recon:false,signal:false,pioneer:false,...details
  });
  const sor="https://www.lexikon-der-wehrmacht.de/Personenregister/S/SorscheKonrad-R.htm";
  const ku37=border("October 1937","Küstrin Garrison Command",[122],[1],{
    german:"Kommandantur Küstrin",noRegHQ:[122],
    note:"The 3rd Infantry Division provided cadres for the first six-company border battalion. The October station table locates Battalion 122 at the Tibor training camp southwest of Schwiebus.",
    ...refs(tessin(145),lex("Infanteriedivisionen/Zusatz50ID"),lex("Infanterieregimenter/IR122"),sor)
  });
  const ku38=border("10 November 1938","Küstrin Border Command",[121,122,123],[1,1,1],{
    art:101,artKind:"battalion",heavyBattalion:true,artBattalionNames:["I/101"],batteries:1,gunBatteries:[3],
    pioneer:71,pioneerCompanies:2,signal:71,signalCompanies:1,supplementary:[1,0,0],
    note:"Each of the three regiments fielded a single battalion of six enlarged companies. Their stations were Crossen, Meseritz and Schwerin an der Warthe. Artillery Battalion 101 had two heavy howitzer batteries and one 10 cm gun battery. The headquarters became the 50th Infantry Division in August 1939.",
    ...refs(tessin(145),tessin(44),lex("Infanteriedivisionen/Zusatz50ID"),lex("Infanteriedivisionen/50ID"),sor)
  });
  const trier=border("10 November 1938","Trier Border Command",[124],[2],{
    id:"trier",short:"T",german:"Grenzkommandantur Trier",higher:"Military District XII · Trier",
    commander:"Franz Mattenklott",rifleCompanies:4,
    note:"The staff and first two battalions of Border Infantry Regiment 124 formed at Trier on 10 November. The third battalion joined at mobilization in 1939. The command provided the nucleus of the 72nd Infantry Division that September.",
    ...refs(tessin(147),tessin(44),lex("Infanterieregimenter/IR124"),lex("Infanteriedivisionen/72ID"),
      "https://www.lexikon-der-wehrmacht.de/Personenregister/M/MattenklottFranz-R.htm")
  });

  // The regimental groupings follow Holm's 15 November station returns.
  // Roman prefixes preserve cross-attachments after the November reorganization.
  const defense=(n,commander,location,groups,extra,note)=>({
    id:n?n+"lvk":"lvwest",n,type:"special",flak:true,commander,date:"15 November 1938",
    title:n?"Air Defense Command "+n:"Western Air Defense Zone",
    german:n?"Luftverteidigungskommando "+n:"Kommando der Luftverteidigungszone West",
    higher:"Luftwaffe · "+location,reg:groups.map(([title])=>title),children:groups.map(([,bns])=>bns),extra,note,
    ...(n?refs(holm("flak/"+n+"lvkdo"),tessin(87),tessin(104)):refs(tessin(87),tessin(103),tessin(105)))
  });
  const airDefense=[
    defense(1,"Gerhard Hoffmann","Air District III · Berlin",[
      ["Flak Regiment 12",["I/12 · Berlin-Lankwitz","III/12 · Berlin-Lankwitz","I/32 · Berlin-Heiligensee"]],
      ["Flak Regiment 22",["I/22 · Döberitz-Elsgrund","II/22 · Brandenburg","I/52 · Magdeburg"]],
      ["General Göring Flak Regiment",["I/GG · Berlin-Reinickendorf","II/GG · Velten","III/GG · Velten","IV/GG · Velten"]]
    ],["Supplementary Balloon Barrage Battery · Bad Saarow"],
      "Berlin directed three regimental groups. The staffs of Regiments 12 and 22 also commanded battalions from Regiments 32 and 52."),
    defense(2,"Alexander Kolb","Air District III · Stettin",[
      ["Flak Demonstration Regiment",["I/Lehr · Zingst","II/Lehr · Tutow","III/Lehr · Stettin"]]
    ],["Flak Battalion I/51 · Stettin","Flak Battalion I/61 · Wismar"],
      "The demonstration regiment had its headquarters at Stralsund. Two additional battalions reported directly to the command. The staff moved to Hannover as Command 6 in August 1939."),
    defense(3,"Walter Feyerabend","Air District IV · Leipzig",[
      ["Flak Regiment 3",["I/3 · Gotha","Heavy cadre battery · Jena-Rödigen","Light Flak Battalion 86 · Weimar-Ettersberg"]],
      ["Flak Regiment 13",["I/13 · Leipzig","II/13 · Merseburg","III/13 · Wurzen"]],
      ["Flak Regiment 33",["I/33 · Halle","Heavy cadre battery · Bitterfeld","III/33 · Halle"]],
      ["Flak Regiment 43",["I/43 · Wittenberg","II/43 · Dessau-Kochstedt","III/43 · Dessau-Kochstedt"]]
    ],["Flak Battalion I/23 · Dresden","Light Flak Battalion 73 · Leipzig"],
      "Four regimental staffs served at Weimar, Leipzig, Halle and Dessau. The November return lists two independent battalions at Dresden and Leipzig. This command became Command 2 in August 1939."),
    defense(4,"Kurt Steudemann","Air District VI · Rhine and Ruhr",[
      ["Flak Regiment 4",["I/4 · Dortmund","II/4 · Münster","III/4 · Dortmund"]],
      ["Flak Regiment 14",["I/14 · Lüdenscheid","II/14 · Cologne-Ossendorf","Light Flak Battalion 84 · Bonn"]],
      ["Flak Regiment 24",["I/24 · Iserlohn","Heavy cadre battery · Kassel","II/24 · Menden","III/44 · Lippstadt"]],
      ["Flak Regiment 44",["I/44 · Essen-Kray","I/64 · Düsseldorf","Heavy cadre battery · Duisburg","III/64 · Hilden","Light Flak Battalion 74 · Essen-Kupferdreh"]]
    ],[],"The regional command formed in Münster and moved to Essen in December. Regiment 24 controlled III Battalion of Regiment 44. Regiment 44 controlled two battalions of Regiment 64."),
    defense(6,"Ottfried Sattler","Air District XI · Hamburg",[
      ["Flak Regiment 6",["I/6 · Hamburg-Altona","III/6 · Hamburg","Light Flak Battalion 76 · Hamburg-Altona"]],
      ["Flak Regiment 26",["I/26 · Bremen-Nord","II/26 · Oldenburg","III/26 · Hannover"]],
      ["Flak Regiment 36",["I/36 · Wolfenbüttel","Heavy cadre battery · Aschersleben","Heavy cadre battery · Hannover","III/36 · Wolfenbüttel"]]
    ],[],"The three staffs at Hamburg, Bremen and Wolfenbüttel directed the northwestern groups. The Hamburg command took number 3 in August 1939."),
    {...defense(0,"","Western frontier · Wiesbaden",[
      ["Fortress Flak Command III",["Fortress Flak Battalion 31","Fortress Flak Battalion 32","Fortress Flak Battalion 33","Fortress Flak Battalion 34","Fortress Flak Battalion 35"]]
    ],["Flak Reconnaissance Staff Eifel","Flak Reconnaissance Staff Black Forest"],
      "The zone headquarters formed in June. Fortress Flak Command III began raising five battalions in July. They had yet to reach their planned battery strength when war began. The Eifel and Black Forest reconnaissance staffs formed on 15 November."),short:"W"}
  ];

  window.DEPrewarSpecial={
    1933:[],1934:[],1935:[brigade35],1936:[brigade36],1937:[brigade37,ku37],
    1938:[...mountains,airborne,ku38,trier,...airDefense]
  };
})();
