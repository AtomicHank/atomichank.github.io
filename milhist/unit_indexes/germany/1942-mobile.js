"use strict";
// Each record is a dated organization. The same battalion can appear on
// different dates, e.g. III/204 in June and its successor 127 in December.
// The first 25 Panzer and 10 motorized divisions, Großdeutschland and the
// 90th Light use Niehorster vol. 4/I, pp. 10–75, with the corresponding
// Nafziger tables 942GFGA–Z and 942GFHA–K where available.
(() => {
  const june="28 June 1942";
  const lex="https://www.lexikon-der-wehrmacht.de/Gliederungen/";
  const nie="http://niehorster.org/011_germany/";
  const book=page=>nie+"books_gwwii/vol_4-1__28-07-07.pdf#page="+page;
  const ssBook=page=>nie+"books_gwwii/vol_4-2__28-07-07.pdf#page="+page;
  const naf=(code,page=1)=>"https://www.generalstaff.org/NAF/Pt_I_1941-1942/942g"+code+".pdf#page="+page;
  const tessin=page=>"https://www.bundesarchiv.de/assets/bundesarchiv/de/Downloads/Tessin/Bd_14_ocr.pdf#page="+page;
  const north="Army Group North",centre="Army Group Centre",south="Army Group South";
  const africa="Afrika Korps · Panzer Army Africa";
  // The company numbers in these returns are frequently discontinuous.
  // Preserve battalion identifiers even when the regiment has lost its HQ.
  function armor(tank,tankIds,tankCompanies,tankMediumNos,tankType="pzIII",options={}){
    const tankSolo=tankIds===null;
    return {tank,tankBn:tankCompanies.length,tankIds:tankIds||[""],tankCompanies,tankMediumNos,
      tankMedium:tankCompanies[0].filter(no=>tankMediumNos.includes(no)).length,
      tankLight:tankCompanies[0].filter(no=>!tankMediumNos.includes(no)).length,
      tankSolo,tankHQ:!tankSolo,tankType,...options};
  }
  const two=["I","II"], three=["I","II","III"];
  const standard=[[1,2,3,4],[5,6,7,8]],blau=[[1,2,4],[5,7,8],[9,10,12]];
  const short=[[1,2,4],[3,9,12]], threeByThree=[[1,2,3],[4,5,6],[7,8,9]];
  const noHQ={tankHQ:false};
  const tanks={
    1:armor(1,["II"],[[2,7,8]],[8]),
    2:armor(3,["II"],[[5,7,8]],[8],"pzIII",noHQ),
    3:armor(6,three,blau,[4,8,12]),
    4:armor(35,["I"],[[1,2,3,4]],[4],"pzIII",noHQ),
    5:armor(31,two,standard,[4,8]),
    6:armor(11,two,standard,[4,8]),
    7:armor(25,two,standard,[4,8]),
    8:armor(10,two,short,[4,12],"pz38"),
    9:armor(33,three,threeByThree,[3,6,9]),
    10:armor(7,two,standard,[4,8]),
    11:armor(15,three,blau,[4,8,12]),
    12:armor(29,two,short,[4,12]),
    13:armor(4,three,threeByThree,[3,6,9]),
    // The 14th's divisional diagram and history give Regiment 36.
    // The volume's summary table on printed p. 36 instead prints 26.
    14:armor(36,three,[[1,2,4],[6,7,8],[9,10,12]],[4,8,12]),
    15:armor(8,two,standard,[4,8],"africa"),
    16:armor(2,three,[[1,2,4],[5,6,8],[9,10,11]],[4,8,11]),
    17:armor(39,["II"],[[5,7,8]],[8],"pzIII",noHQ),
    18:armor(18,null,[[1,2,3]],[3],"pzIII",{tankWorkshop:"company"}),
    19:armor(27,["I"],[[1,2,3,4,5]],[4],"pz38",noHQ),
    20:armor(21,["III"],[[1,2,9,10]],[10],"pz38",{...noHQ,tankWorkshop:"platoon"}),
    21:armor(5,two,standard,[4,8],"africa"),
    22:armor(204,three,blau,[4,8,12],"pz38"),
    23:armor(201,three,blau,[4,8,12]),
    24:armor(24,three,[[1,2,4],[5,6,8],[9,10,12]],[4,8,12]),
    25:armor(214,null,[[1,2,3,4]],[4],"french")
  };
  // Printed pp. 39 and 45. Mark only the companies reported as having
  // halftracks. The two company assignments within partial battalions
  // represent a placement convention, not individual vehicle returns.
  const carriers={
    1:{1:[1],113:[1,2,3]},2:{2:[1,2,3],304:[2]},3:{3:[1,2,3],394:[1]},
    4:{12:[1]},5:{14:[1]},6:{114:[5,6,7]},7:{6:[1,2,3]},8:{8:[1,2,3]},
    9:{10:[1,2,3]},10:{69:[5,6,7]},11:{110:[1,2]},12:{5:[1],25:[1]},
    13:{66:[1,2,3]},14:{103:[1,2,3]},16:{64:[1,2]},17:{40:[1,2]},
    18:{52:[1]},22:{129:[5,6,7],140:[1]},23:{126:[1,2,3]},24:{26:[1,2]}
  };
  // The two antitank companies of most 1942 armored divisions differed
  // in gun type. The last entry is the attached antiaircraft company.
  const atTable={
    1:[["sp76","atMix"],"4/55"],2:[["sp76","atMix"],"2/47"],3:[["at50","at50"],"6/59"],
    4:[["sp76","atMix","atMix"],"5/66"],5:[["sp76","atLt"],"2/55"],6:[["at76","at50"],"3/46"],
    7:[["at75","at50"],"3/59"],8:[["sp76","sp76"],"4/48"],9:[["at50","at50"],"3/47"],
    10:[["at50","at50"],"3/55"],11:[["at50","at50"],"1/608"],12:[["at50","at50"],"4/52"],
    13:[["at75","at50"],"4/66"],14:[["sp75","at50"],"2/608"],15:[["sp76","at50"]],
    16:[["sp75","at50"],"6/66"],17:[["atLt","atLt","sp76"],"1/66"],18:[["sp76","atLt","atLt"],"631"],
    19:[["at50","sp76","sp76"]],20:[["sp76","sp76","atMix"]],21:[["sp76","at50"]],
    22:[["at76six","at76six"],"632"],23:[["at50","at50"],"633"],24:[["at50","at50"],"634"]
  };
  const antitank=(atTypes,atFlakId)=>({atTypes,atCompanies:atTypes.length,atFlak:!!atFlakId,atFlakId});
  function panzer(n,reg,art,svc,rifle,at,pioneer,signal,commander,higher,note,detail={}){
    const armored=[3,6,7,9,10,11,13,14,16,22,23,24].includes(n);
    const desert=n===15||n===21;
    return {
      id:n+"pz",n,type:"panzer",date:june,reg,battalions:desert?3:2,...tanks[n],
      armoredRifles:carriers[n]||{},aaReg:[3,9,11,13,14,16,22,23,24].includes(n)?reg:[],
      heavyIG:({1:702,2:703,5:704,7:705,9:701,10:706})[n],
      art,batteries:2,heavy:"III/"+art,mixedHeavy:![4,17,18].includes(n),
      artFlak:({3:314,9:287,11:277,13:275,22:289,23:278,24:283})[n],
      svc,field:false,rifle,motoCars:[8,18,20].includes(n)?0:1,motoCycles:armored?2:3,motoArmored:armored?1:0,
      recon:desert?(n===15?33:3):false,at,...antitank(...atTable[n]),pioneer,signal,
      bridgeK:[15,17,18,20,21].includes(n)?false:({4:695,22:143,23:151})[n]||pioneer,
      africaRifle:desert?"africaRifle":false,commander,higher,note,
      source:book(13+n),source2:lex+"Panzerdivisionen/"+n+"PD-R.htm",
      source3:n===15?book(46):naf("fg"+String.fromCharCode(96+n)),...detail
    };
  }
  const pz=[
    panzer(1,[1,113],73,81,1,37,37,37,"Walter Krüger","9th Army · "+centre,
      "Panzer Regiment 1 retained its headquarters and II Battalion. The June chart gives the battalion Companies 2, 7 and 8. Some Czech-built tanks supplemented the Panzer IIIs."),
    panzer(2,[2,304],74,82,2,38,38,38,"Arno von Lenski",centre,
      "The only tank battalion present was II/3. The regiment’s headquarters was absent. Lenski held temporary command in June."),
    panzer(3,[3,394],75,83,3,543,39,39,"Hermann Breith","6th Army · "+south,
      "All three battalions of Panzer Regiment 6 remained together. The 314th Army Flak Battalion joined Artillery Regiment 75 as IV Battalion.",
      {source2:lex+"HeeresFlakArt/HFA314-R.htm"}),
    panzer(4,[12,33],103,84,34,49,79,79,"Heinrich Eberbach","2nd Panzer Army · "+centre,
      "I/35 retained three light tank companies and one medium company. The artillery regiment had three battalions, including a heavy battalion with three howitzer batteries."),
    panzer(5,[13,14],116,85,55,53,89,77,"Gustav Fehn","3rd Panzer Army · "+centre,
      "Panzer Regiment 31 had two four-company battalions. The 704th Heavy Infantry Gun Company served at brigade level."),
    panzer(6,[4,114],76,57,6,41,57,82,"Erhard Raus","Refitting in France",
      "The division was rebuilding in France. Its June establishment used Panzer IIIs in place of the Czech-built 35(t) tanks of 1941. II/114 was the armored rifle battalion."),
    panzer(7,[6,7],78,58,7,42,58,83,"Hans von Funck","7th Army · France",
      "The division refitted in France. In I/6 only the three rifle companies and the antitank platoon had halftracks."),
    panzer(8,[8,28],80,59,8,43,59,84,"Erich Brandenberger","16th Army · "+north,
      "Czech-built Panzer 38(t)s equipped the four light companies. The two medium companies retained their Panzer IVs."),
    panzer(9,[10,11],102,60,59,50,86,85,"Johannes Baeßler","4th Panzer Army · "+south,
      "Panzer Regiment 33 numbered its nine tank companies consecutively. The medium companies were 3, 6 and 9."),
    panzer(10,[69,86],90,90,10,90,49,90,"Wolfgang Fischer","15th Army · France",
      "The three rifle companies and antitank platoon of II/69 had halftracks. The division moved to Tunisia in November."),
    panzer(11,[110,111],119,61,61,61,209,341,"Hermann Balck",south,
      "Two rifle companies and the antitank platoon of I/110 had halftracks. The chart places the two companies first for illustration."),
    panzer(12,[5,25],2,2,22,2,32,2,"Walter Wessel","18th Army · "+north,
      "Regiments 5 and 25 each had a single armored rifle company. The 22nd Motorcycle Battalion carried out divisional reconnaissance."),
    panzer(13,[66,93],13,13,43,13,4,13,"Traugott Herr","1st Panzer Army · "+south,
      "The division had three tank battalions. The first battalion of Rifle Regiment 66 had halftracks."),
    panzer(14,[103,108],4,4,64,4,13,4,"Friedrich Kühn","6th Army · "+south,
      "The division diagram and unit history identify Panzer Regiment 36. The summary table in the same volume gives 26. The division chart follows the diagram."),
    panzer(15,[115],33,33,false,33,33,78,"Eduard Crasemann",africa,
      "One rifle regiment with three battalions replaced the two-regiment brigade of 1941. Its four identical companies per battalion followed the Africa establishment."),
    panzer(16,[64,79],16,16,16,16,16,16,"Hans-Valentin Hube","6th Army · "+south,
      "Two companies and the antitank platoon in I/64 had halftracks. The chart places the companies first. The artillery regiment received its fourth battalion in July."),
    panzer(17,[40,63],27,27,17,27,27,27,"Rudolf-Eduard Licht","2nd Panzer Army · "+centre,
      "II/39 remained with the division without a regimental headquarters. I/40 had two halftrack companies, shown first, and an armored antitank platoon."),
    panzer(18,[52,101],88,88,18,88,98,88,"Karl von Thüngen","2nd Panzer Army · "+centre,
      "The division’s tank force consisted of the independent 18th Panzer Battalion. The motorcycle battalion had no armored car company in the June return."),
    panzer(19,[73,74],19,19,19,19,19,19,"Gustav Schmidt","4th Army · "+centre,
      "I/27 had four light companies and one medium company. The light company diagrams use the Czech 38(t) allocation. Vehicles on hand could include other types."),
    panzer(20,[59],92,92,20,92,92,92,"Wilhelm Ritter von Thoma","3rd Panzer Army · "+centre,
      "I/112 joined I/59 and II/59 under Rifle Regiment 59. Only III/21 of the tank regiment remained. It had a workshop platoon.",
      {battalions:3,bnNames:[["I/59","II/59","I/112"]]}),
    panzer(21,[104],155,200,false,39,200,200,"Georg von Bismarck",africa,
      "Rifle Regiment 104 had three battalions under the Africa establishment. Extra Panzer II platoons appear in the tank headquarters. The artillery regiment lacked an observation battery."),
    panzer(22,[129,140],140,140,24,140,50,140,"Wilhelm von Apell","6th Army · "+south,
      "The rifle-brigade table and formation history give Regiments 129 and 140. The division diagram repeats two regiment labels from the 3rd Panzer Division. Regiment 140 and III/204 later formed the core of the 27th Panzer Division."),
    panzer(23,[126,128],128,128,23,128,51,128,"Hans von Boineburg-Lengsfeld","6th Army · "+south,
      "The third tank battalion and the new divisional support units had joined by June. I/126 was the armored rifle battalion."),
    panzer(24,[21,26],89,40,4,40,40,86,"Bruno Ritter von Hauenschild","4th Panzer Army · "+south,
      "The former 1st Cavalry Division completed its conversion to armor. Two rifle companies, shown first, and the heavy company of I/26 had halftracks."),
    {
      id:"25pz",n:25,type:"panzer",date:june,reg:[146],battalions:3,...tanks[25],
      art:false,heavy:false,svc:false,field:false,rifle:false,recon:false,at:false,pioneer:false,signal:false,
      extra:["91st Motorized Artillery Battery","1012th Supply Column"],
      commander:"Johann Haarde",higher:"Army Norway",
      note:"The 25th was still forming in Norway. Regiment 146 had two bicycle battalions and a motorcycle battalion with two companies. Panzer Battalion 214 had French light tanks and a Panzer IV company. The 91st Artillery Battery served independently until July.",
      source:book(38),source2:book(42),source3:naf("fgy")
    },
    {
      id:"26pz",n:26,type:"panzer",date:"22 December 1942",reg:["9th Panzergrenadier Regiment","67th Panzergrenadier Regiment"],battalions:2,
      ...armor(202,["II","III"],[[5,6,7,8],[9,10,11]],[],"tankExample"),
      art:93,batteries:2,heavy:"III/93",svc:93,field:false,rifle:26,recon:false,at:93,pioneer:93,signal:93,
      commander:"Smilo von Lüttwitz",higher:"15th Army · France",
      note:"The 23rd Infantry Division supplied the core of this new formation. II and III of Panzer Regiment 202 served under their old designations until 2 January 1943. The tank diagrams illustrate company functions during conversion.",
      source:lex+"DivisionseinheitenPanzer/PDEinheiten26-R.htm",source2:lex+"Panzerregimenter/PR202-R.htm",source3:lex+"Panzerregimenter/PR26-R.htm"
    },
    {
      id:"27pz",n:27,type:"panzer",date:"22 December 1942",reg:["140th Panzergrenadier Regiment"],battalions:2,related:["22pz"],
      ...armor(127,null,[[1,2,3]],[3]),
      art:127,batteries:1,heavy:"II/127",svc:127,field:false,rifle:false,recon:false,at:127,
      ...antitank(["at75","at75","at75"]),pioneer:127,signal:127,commander:"Hans Tröger",higher:"Army Group B · Don front",
      note:"This incomplete division grew from a detachment of the 22nd Panzer Division. Panzer Battalion 127 came from III/204. The December return includes two artillery battalions. The two light companies illustrate Panzer IIIs. The battalion also reported Czech 38(t) tanks.",
      source:lex+"Panzerdivisionen/27PD-R.htm",source2:lex+"PanzerAbt/PanzerAbt127-R.htm",source3:naf("lac")
    }
  ];

  function motor(n,reg,rifle,commander,higher,page,detail={}){
    const svc=n===60?160:n,art=n===16?146:svc;
    const tank=({3:103,16:116,29:129,60:160})[n];
    const artFlak=({3:312,16:281,29:313,60:282})[n];
    const types=tank?["sp75","sp75","at50"]:n===18?["sp76","atLt","at50"]:Array(3).fill(n===20?"atLt":"at50");
    return {
      id:n+"mot",n,type:"mot",date:june,reg,battalions:3,aaReg:tank?reg:[],
      ...(tank?armor(tank,null,[[1,2,3]],[3]):{}),
      art,batteries:2,heavy:"III/"+art,mixedHeavy:n!==16&&n!==29,artFlak,
      svc,field:false,rifle,motoCars:1,motoCycles:3,motoArmored:0,recon:false,
      at:svc,...antitank(types,n===20?"1/52":null),pioneer:svc,signal:svc,
      commander,higher,source:book(page),source2:lex+"Infanteriedivisionen/"+n+"ID-R.htm",
      source3:naf("fh"+String.fromCharCode(97+page-58)),...detail
    };
  }
  // These late units mobilized under the code name Kriemhilde. Neither
  // belonged to the June motorized order of battle.
  function november(n,gren,pzgren,companies,place,successor){
    return {
      id:n+"mot",n,type:"mot",date:"26 December 1942",higher:"Forming · "+place,
      reg:[gren+"th Motorized Grenadier Regiment",pzgren+(pzgren===152?"nd":"rd")+" Panzergrenadier Regiment"],battalions:3,
      ...armor(n,null,[companies],[],"tankExample"),art:n,batteries:2,heavy:false,
      svc:n,field:false,rifle:n,recon:false,at:false,pioneer:n===345?n:false,signal:n,
      related:[n===345?"29mot":"3mot"],
      note:"Mobilization began in November under the code name Kriemhilde. The "+companies.length+" tank companies show an illustrative equipment mix. The division supplied the new "+successor+" Motorized Infantry Division in March 1943.",
      source:lex+"Infanteriedivisionen/"+n+"ID-R.htm",source2:lex+"PanzerAbt/PanzerAbt"+n+"-R.htm",
      source3:lex+"Panzergrenadierregimenter/PGR"+pzgren+"-R.htm"
    };
  }
  const motors=[
    motor(3,[8,29],53,"Helmuth Schlömer",south,58,{
      note:"The 53rd Motorcycle Battalion absorbed the reconnaissance battalion in March. The 103rd Panzer Battalion joined before the summer offensive."
    }),
    motor(10,[20,41],40,"August Schmidt","4th Army · "+centre,59),
    motor(14,[11,53],54,"Heinrich Wosch","9th Army · "+centre,60),
    motor(16,[60,156],165,"Sigfrid Henrici",south,61,{
      svc:66,at:228,pioneer:675,signal:228,
      note:"The division’s support units used several number series. Its tank unit was Panzer Battalion 116 and its supply organization carried the number 66."
    }),
    motor(18,[30,51],38,"Werner von Erdmannsdorff","16th Army · "+north,62),
    motor(20,[76,90],30,"Erich Jaschke","18th Army · "+north,63,{
      note:"The division diagram identifies Infantry Regiments 76 and 90. The number 30 belonged to the motorcycle battalion."
    }),
    motor(25,[35,119],25,"Anton Grasser","2nd Panzer Army · "+centre,64,{
      note:"The light field artillery used Czech howitzers. The battery cards use the general field howitzer silhouette."
    }),
    motor(29,[15,71],29,"Max Fremerey",south,65,{
      note:"I Battalion of Panzer Regiment 39 became Panzer Battalion 129. The artillery regiment absorbed the 313th Army Flak Battalion in April."
    }),
    motor(36,[87,118],36,"Hans Gollnick","9th Army · "+centre,66),
    motor(60,[92,120],160,"Otto Kohlermann","6th Army · "+south,67,{
      note:"The motorized infantry regiments each had a light antiaircraft company. Panzer Battalion 160 served alongside the 160th Motorcycle Battalion."
    }),
    {
      id:"gd",n:0,short:"GD",type:"mot",date:june,title:"Motorized Infantry Division Großdeutschland",
      german:"Infanterie-Division (mot.) Großdeutschland",alias:"Grossdeutschland GD",
      commander:"Walter Hörnlein",higher:"4th Panzer Army · "+south,
      reg:["1st Motorized Infantry Regiment Großdeutschland","2nd Motorized Infantry Regiment Großdeutschland"],battalions:3,
      ...armor("Panzer Battalion Großdeutschland",null,[[1,2,3]],[1,2,3],"pzIII",{tankCode:"GD"}),
      art:"Artillery Regiment Großdeutschland",batteries:2,heavy:"III/GD",mixedHeavy:true,artFlak:285,
      svc:"Supply Troops Großdeutschland",field:false,rifle:"Motorcycle Battalion Großdeutschland",
      motoCars:1,motoCycles:2,motoArmored:1,recon:false,at:"Antitank Battalion Großdeutschland",
      ...antitank(["sp76","at50","at50"]),pioneer:"Pioneer Battalion Großdeutschland",bridgeK:"GD",signal:"Signal Battalion Großdeutschland",
      note:"The regiment expanded to divisional strength in spring. Each infantry regiment had three line battalions and a fourth battalion controlling its heavy weapons. The division had both a tank battalion with three medium companies and a separate assault gun battalion.",
      source:book(39),source2:book(48),source3:naf("fgz")
    },
    november(345,148,152,[1,2,3,4],"Wildflecken","29th"),
    november(386,149,153,[1,2,3],"Frankfurt an der Oder","3rd")
  ];
  const lightAfrica=[
    {
      id:"90lt",n:90,type:"africa",date:june,title:"90th Light Africa Division",german:"90. leichte Afrika-Division",
      commander:"Ulrich Kleemann",higher:"Panzer Army Africa",
      reg:["155th Rifle Regiment","200th Rifle Regiment","361st Rifle Regiment"],battalions:2,africaRifle:"africaRifle90",
      art:false,artBn:361,heavy:false,field:false,svc:190,rifle:false,recon:false,at:false,pioneer:900,pioneerNumbers:[1,2],signal:false,
      extra:["580th Mixed Reconnaissance Company","190th Signal Company","1st Independent Antitank Company","2nd Independent Antitank Company",
        "Light Antiaircraft Company 1/613","707th Self-Propelled Heavy Infantry Gun Company","708th Self-Propelled Heavy Infantry Gun Company"],
      note:"The 361st Artillery Battalion served independently. The 190th Artillery Regiment and headquarters of several support battalions were still forming in Germany. The two heavy infantry gun companies were attached to the rifle regiments.",
      source:book(68),source2:book(76),source3:naf("fhk")
    },
    {
      id:"164lt",n:164,type:"africa",date:"23 October 1942",title:"164th Light Africa Division",german:"164. leichte Afrika-Division",
      commander:"Carl-Hans Lungershausen",higher:africa,
      reg:["125th Panzergrenadier Regiment","382nd Panzergrenadier Regiment","433rd Panzergrenadier Regiment"],battalions:2,
      art:220,batteries:2,gunBatteries:[3,2],heavy:false,svc:220,field:false,rifle:false,recon:220,
      at:220,...antitank(["at50","at50"]),pioneer:220,pioneerCompany:true,signal:220,
      note:"The division grew from Fortress Division Crete. The chart follows the October Africa return for supporting units and Tessin’s September total of two battalions per regiment. The 220th Motorcycle Battalion had yet to arrive. The second artillery battalion had two mountain gun batteries.",
      source:nie+"42-oob/42-10-23/div_afr_164.html",source2:naf("xmb"),
      source3:"https://www.bundesarchiv.de/assets/bundesarchiv/de/Downloads/Tessin/Bd_7_ocr.pdf#page=152"
    }
  ];

  // The division numbers familiar from 1943 are search aliases only.
  // Use dated names and avoid counting successive redesignations twice.
  const archive=(volume,page)=>"https://www.bundesarchiv.de/assets/bundesarchiv/de/Downloads/Tessin/Bd_"+volume+"_ocr.pdf#page="+page;
  function ss(id,name,reg,date,commander,higher,detail) {
    const tag="“"+name+"”";
    return {
      id:"ss"+id,n:0,type:"ss",date,reg,battalions:3,commander,higher,
      title:"SS Division "+tag,german:"SS-Division "+tag,short:detail.short,
      art:"SS Artillery Regiment "+tag,batteries:3,heavy:"IV/"+detail.short,
      svc:"SS Supply Troops "+tag,field:false,rifle:false,
      recon:"SS Reconnaissance Battalion "+tag,at:"SS Antitank Battalion "+tag,
      pioneer:"SS Engineer Battalion "+tag,signal:"SS Signal Battalion "+tag,
      extra:["SS Antiaircraft Battalion "+tag],...detail
    };
  }
  const ssForces=[
    ss("lah","Leibstandarte SS Adolf Hitler",["1st SS Panzergrenadier Regiment LSSAH","2nd SS Panzergrenadier Regiment LSSAH"],
      "22 December 1942","Josef Dietrich","France · Army Group D",{
        short:"LAH",alias:"1st SS Panzer Division Leibstandarte LSSAH",
        title:"SS Panzergrenadier Division Leibstandarte",german:"SS-Panzergrenadier-Division Leibstandarte SS Adolf Hitler",
        ...armor("SS Panzer Regiment LSSAH",two,[[1,2,3],[5,6,7]],[],"tankExample",{tankCode:"LAH"}),
        extra:["SS Antiaircraft Battalion LSSAH","SS Assault Gun Battalion LSSAH"],
        note:"Expansion to division strength began in July. The infantry regiments became Panzergrenadier regiments in December. The tank companies illustrate the refit in France. Their grouping and vehicle types are representative.",
        source:archive(2,87),source2:tessin(162),source3:naf("laf")
      }),
    ss("reich","Das Reich",["SS Panzergrenadier Regiment Deutschland","SS Panzergrenadier Regiment Der Führer","SS Panzergrenadier Regiment Langemarck"],
      "22 December 1942","Georg Keppler","France · Army Group D",{
        short:"DR",alias:"2nd SS Panzer Division Reich Langemark",battalions:[3,3,2],
        title:"SS Panzergrenadier Division Das Reich",german:"SS-Panzergrenadier-Division Das Reich",
        ...armor("SS Panzer Regiment 2",two,[[1,2,3],[5,6,7]],[],"tankExample",{tankCode:2}),
        extra:["SS Antiaircraft Battalion Das Reich","SS Assault Gun Battalion Das Reich"],
        note:"Langemarck combined the motorcycle battalion with troops of SS Infantry Regiment 4. The tank regiment expanded from a single battalion. Company groupings are illustrative during the refit.",
        source:archive(2,157),source2:tessin(223),source3:lex+"SS-Divisionen/SSDivReich-R.htm"
      }),
    ss("totenkopf","Totenkopf",["1st SS Totenkopf Infantry Regiment","3rd SS Totenkopf Infantry Regiment"],
      june,"Theodor Eicke","II Corps · 16th Army · Demyansk",{
        short:"TK",german:"SS-Totenkopf-Division",alias:"3rd SS Panzer Division",
        rifle:"SS Motorcycle Battalion Totenkopf",motoCars:0,motoCycles:3,mixedHeavy:true,
        ...antitank(["sp76nine","at50","at50"]),bridgeK:"TK",
        extra:["SS Antiaircraft Battalion Totenkopf","SS Assault Gun Battery Totenkopf","Freikorps Danmark Infantry Battalion"],
        note:"The division dissolved its 2nd Infantry Regiment in March. Some of its personnel formed the motorcycle battalion. The Danish volunteer battalion served alongside Regiment 3.",
        source:tessin(251),source2:lex+"SS-Divisionen/SSDivTK-R.htm",source3:ssBook(64)
      }),
    ss("polizei","Polizei",["1st SS Police Infantry Regiment","2nd SS Police Infantry Regiment","3rd SS Police Infantry Regiment"],
      "15 November 1942","Alfred Wünnenberg","Army Group North · Leningrad",{
        short:"Pol.",type:"ssinf",title:"SS Police Division",german:"SS-Polizei-Division",alias:"4th SS Polizei",
        recon:"SS Police Bicycle Battalion",svc:"Supply Troops 300",
        note:"The Police Division entered the Waffen-SS in February. Its three rifle regiments took infantry titles in October. The division still used a predominantly horse-drawn establishment.",
        source:tessin(297),source2:naf("kad"),source3:lex+"SS-Divisionen/SSDivPolizei-R.htm"
      }),
    ss("wiking","Wiking",["SS Infantry Regiment Germania","SS Infantry Regiment Nordland","SS Infantry Regiment Westland"],
      june,"Felix Steiner","XIV Panzer Corps · Army Group South",{
        short:"Wik.",alias:"5th SS Panzer Division",field:"SS Field Replacement Battalion Wiking",battalions:[3,3,2],
        mixedHeavy:true,bridgeK:"W",
        ...armor("SS Panzer Battalion Wiking",null,[[1,2,3]],[3],"pzIII",{tankCode:"Wik."}),
        ...antitank(["sp76nine","at50","at50"]),
        extra:["SS Antiaircraft Battalion Wiking","SS Assault Gun Battery Wiking"],
        note:"The Finnish volunteer battalion served as III Battalion of Nordland. Westland had two motorcycle battalions. The tank battalion came from the unit originally raised for Reich.",
        source:ssBook(65),source2:ssBook(83),source3:tessin(269)
      }),
    ss("nord","Nord",["6th SS Mountain Infantry Regiment","7th SS Mountain Infantry Regiment"],
      "15 November 1942","Matthias Kleinheisterkamp","20th Mountain Army · Finland",{
        short:"Nord",type:"ssmountain",title:"SS Mountain Division Nord",german:"SS-Gebirgs-Division Nord",
        alias:"6th SS Mountain Division",mark:"mountain",art:"SS Mountain Artillery Regiment Nord",at:false,
        extra:["SS Motorized Rifle Battalion Nord","SS Antiaircraft Battalion Nord"],
        note:"The September conversion retained the two regimental headquarters. Four mountain battalions from Wildflecken supplemented two converted battalions in Finland. I/7 became the separate motorized rifle battalion.",
        source:archive(3,56),source2:tessin(194),source3:lex+"GebirgsdivisionenSS/6GebDSS-R.htm"
      }),
    ss("prinz","Prinz Eugen",["1st SS Volunteer Mountain Infantry Regiment","2nd SS Volunteer Mountain Infantry Regiment"],
      "15 November 1942","Artur Phleps","12th Army · Serbia",{
        short:"PE",type:"ssmountain",title:"SS Volunteer Mountain Division Prinz Eugen",german:"SS-Freiwilligen-Gebirgs-Division Prinz Eugen",
        alias:"7th SS Mountain Division",mark:"mountain",battalions:4,art:"SS Mountain Artillery Regiment Prinz Eugen",heavy:false,
        recon:"SS Bicycle Battalion Prinz Eugen",reconCompanies:3,at:false,pioneerNumbers:[1,2],
        field:"SS Mountain Replacement Battalion Prinz Eugen",fieldCompanies:4,
        extra:["1st SS Cavalry Squadron Prinz Eugen","2nd SS Cavalry Squadron Prinz Eugen","SS Tank Company Prinz Eugen"],
        note:"The two regiments had four mountain battalions each. The cavalry squadrons had no separate battalion headquarters. The fourth artillery battalion and several supporting units followed during the winter.",
        source:archive(3,95),source2:naf("kag",2),source3:lex+"GebirgsdivisionenSS/7GebDSS-R.htm"
      }),
    {
      id:"sscav",n:0,type:"sscavalry",date:"15 November 1942",short:"Kav.",mark:"recon",
      title:"SS Cavalry Division",german:"SS-Kavallerie-Division",alias:"8th SS Cavalry Division Florian Geyer",
      reg:["1st SS Cavalry Regiment","2nd SS Cavalry Regiment","3rd SS Cavalry Regiment"],battalions:0,squadrons:6,
      commander:"Wilhelm Bittrich",higher:"Army Group Centre",
      art:"SS Cavalry Artillery Regiment",batteries:2,heavy:false,svc:"SS Cavalry Supply Troops",
      field:"SS Cavalry Field Replacement Battalion",fieldCompanies:4,rifle:false,recon:"SS Bicycle Reconnaissance Battalion",reconCompanies:3,
      at:"SS Cavalry Antitank Battalion",atCompanies:2,pioneer:"SS Cavalry Pioneer Battalion",pioneerNumbers:[1,2],
      signal:"SS Cavalry Signal Battalion",extra:["SS Assault Gun Battery","SS Cavalry Antiaircraft Battalion"],
      note:"The SS Cavalry Brigade expanded in September. Its new third regiment joined the original two. Each regiment controlled six squadrons directly. The number 8 and the name Florian Geyer came later.",
      source:archive(3,131),source2:naf("kac"),
      source3:"https://www.feldgrau.com/ww2-german-8th-ss-kavallerie-division-florian-geyer/"
    }
  ];
  window.DEMobile42=[...pz,...motors,...lightAfrica,...ssForces];
})();
