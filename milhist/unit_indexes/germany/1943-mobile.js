"use strict";
// Niehorster, German WWII Organizational Series, vol. 5/I, charts 12–45
// and branch tables 46–74. Chart dates take precedence over later designations.
// The numbered tank companies follow the diagrams where summaries disagree.
(() => {
  const july="4 July 1943",april="9 April 1943",jan="January 1943";
  const base="http://niehorster.org/011_germany/books_gwwii/";
  const book=p=>base+"vol_5-1__28-07-07.pdf#page="+p;
  const ssBook=p=>base+"vol_5-3__28.07.07.pdf#page="+p;
  const tess=(v,p)=>"https://www.bundesarchiv.de/assets/bundesarchiv/de/Downloads/Tessin/Bd_"+v+"_ocr.pdf#page="+p;
  const lex="https://www.lexikon-der-wehrmacht.de/Gliederungen/";
  const panzer=n=>lex+"Panzerdivisionen/"+n+"PD-R.htm";
  const gren=n=>lex+"Panzergrenadierdivisionen/"+n+"PGD-R.htm";
  const inf=n=>lex+"Infanteriedivisionen/"+n+"ID-R.htm";
  const ord=n=>n+([11,12,13].includes(n%100)?"th":({1:"st",2:"nd",3:"rd"}[n%10]||"th"));
  const centre="Army Group Centre",south="Army Group South",west="France · Army Group D";
  const kursk="9th Army · "+centre,belgorod="Army Detachment Kempf · "+south,oboyan="4th Panzer Army · "+south;
  const rebuilding="Rebuilding in France",africa="Tunisia · Army Group Africa";
  // Tank battalions: [echelon, company numbers, equipment examples].
  // L/M = Pz III / IV, T = Tiger, S/G = 22/14 StuG, F/B = French
  // Hotchkiss-SOMUA / Char B, U = Sturm-Infanteriegeschütz 33B.
  const bn=(label,start,types)=>[label,Array.from(types,(_,i)=>start+i),types];
  const reg=(tank,...tankRows)=>({tank,tankRows});
  const solo=(tank,types)=>({...reg(tank,bn("",1,types)),tankSolo:true});
  const noHQ=(tank,...tankRows)=>({...reg(tank,...tankRows),tankNoHQ:true});
  const assault=(gunBn,gunCount,gunModel="stugBattery43")=>({gunBn,gunCount,gunModel});
  // Artillery battalions are recorded battery by battery. Antitank,
  // Flak, reconnaissance and engineer companies use the same convention.
  const arms=(art,art43,flak,aa43,at,at43,recon,scout43,pioneer,eng43,signal,svc)=>
    ({art,art43,flak,aa43,at,at43,recon,scout43,pioneer,eng43,signal,svc});
  const towed="lll lll hhg",mixed="wwu lll hhg",hummel="llu lll hhg";
  const all=[1,2,3],second=[5,6,7],third=[9,10,11];
  function pz(n,page,regiments,commander,higher,note,armor,support,detail={}){
    return {id:n+"pz",n,type:"panzer",date:july,reg:regiments,battalions:2,rifle43:"1941",
      commander,higher,note,...armor,...support,heavyIG:regiments,igNo:9,aaNo:10,
      aaReg:[1,3,9,11,13,14,16,23,24,25].includes(n)?regiments:[],
      source:book(page),source2:panzer(n),source3:book(78),...detail};
  }
  const panzers=[
    pz(1,16,[1,113],"Walter Krüger","Greece",
      "I/1 was at Grafenwöhr for conversion to Panthers. Each of the four companies in II/1 reported 14 long-barreled Panzer IVs. I/113 had the armored infantry carriers.",
      reg(1,bn("II",5,"mmmm")),arms(73,"lll lll lll hhg",299,"HHL",37,"sss",1,"wcaah",37,"mmaBK",37,81),
      {armoredRifles:{113:all},flame:2,igNo:10,aaNo:9}),
    pz(2,17,[2,304],"Vollrath Lübbe",kursk,
      "I/3 was training in France. The four companies in II/3 mixed Panzer IIIs with 15 or 16 long-barreled Panzer IVs apiece. The 703rd Infantry Gun Company had four towed guns.",
      reg(3,bn("II",5,"MMMM")),arms(74,mixed,273,"HHLL",38,"SSS",2,"wcaah",38,"mmaK",38,82),
      {armoredRifles:{304:all},extra:["703rd Heavy Infantry Gun Company"]}),
    pz(3,18,[3,394],"Franz Westhoven",oboyan,
      "The divisional diagram shows I/6 and II/6 with Companies 1, 2, 4 and 5, 7, 8 respectively. It takes precedence here over the tank summary. I/3 had two armored rifle companies.",
      reg(6,["I",[1,2,4],"LLM"],["II",[5,7,8],"LLM"]),arms(75,"llg llh llh",314,"HHLL",543,"St",3,"wammh",39,"mmmK",39,83),
      {armoredRifles:{3:[1,2]}}),
    pz(4,19,[12,33],"Dietrich von Saucken",kursk,
      "Only I/35 served with the division. The two regiments collected their battalion engineer platoons into provisional companies. The tank companies had a mixture of medium tank models.",
      noHQ(35,bn("I",1,"MMMM")),arms(103,"lll wwu hhg",290,"HHLL",49,"ssst",4,"warmh",79,"mmmaK",79,84),
      {modernRifles:{12:all},engReg:[12,33]}),
    pz(5,20,[13,14],"Ernst-Felix Fäckenstedt",centre,
      "I/31 left for Panther training in May. II/31 reported 16 long-barreled Panzer IVs in each company alongside short-barreled Panzer IVs. The heavy artillery had two gun batteries.",
      reg(31,bn("II",5,"MMMM")),arms(116,"llu lll hgg",288,"HHLL",53,"tSS",5,"wrrmh",89,"mmmK",77,85),
      {armoredRifles:{14:[1]},extra:["704th Heavy Infantry Gun Company"]}),
    pz(6,21,[4,114],"Walther von Hünersdorff",belgorod,
      "II/11 mixed Panzer III and IV tanks. I/11 was converting to Panthers in Germany. The second battalion of Regiment 114 rode in halftracks.",
      reg(11,bn("II",5,"LLLM")),arms(76,hummel,298,"HHLL",41,"tS",6,"wammh",57,"mmaK",82,57),
      {armoredRifles:{114:second},flame:2}),
    pz(7,22,[6,7],"Hans von Funck",belgorod,
      "Each tank battalion fielded two predominantly Panzer III companies and one Panzer IV company. The regiment numbered its companies consecutively from 1 to 6.",
      reg(25,bn("I",1,"LLM"),bn("II",4,"LLM")),arms(78,"lwu lll hhg",296,"HHL",42,"tSf",7,"wammh",58,"maaK",83,58),
      {armoredRifles:{6:second}}),
    pz(8,23,[8,28],"Sebastian Fichtner",centre,
      "I/10 operated without the regimental headquarters. The 286th Army Flak Battalion was away. The antitank battalion included a light antiaircraft company.",
      noHQ(10,bn("I",1,"LLLM")),arms(80,towed,0,"",43,"SSf",8,"wcmmmh",59,"mmaK",84,59),
      {armoredRifles:{8:[5]}}),
    pz(9,24,[10,11],"Walter Scheller",kursk,
      "The former II/33 was serving separately as Panther Battalion 51. I/33 remained with the division. All three rifle companies of I/10 had halftracks.",
      reg(33,bn("I",1,"LLLM")),arms(102,"lll llu hhg",287,"HHLL",50,"SS",9,"wcaah",86,"mmaK",85,60),
      {armoredRifles:{10:all},extra:["701st Heavy Infantry Gun Company"]}),
    pz(11,25,[110,111],"Johann Mickl",oboyan,
      "I/15 was detached as Panther Battalion 52. II/15 and III/15 had three companies each. Assault Gun Battalion 711 reinforced the division.",
      reg(15,bn("II",4,"LLM"),bn("III",7,"LLM")),arms(119,hummel,277,"HHLL",61,"sss",11,"wammh",209,"mmaK",89,61),
      {armoredRifles:{110:[1,2]},flame:2,...assault(711,3,"gdAssault42")}),
    pz(12,26,[5,25],"Erpo von Bodenhausen",centre,
      "I/29 was away converting to Panthers. II/29 retained two light and two medium companies. I/25 had one armored rifle company.",
      reg(29,bn("II",5,"LLMM")),arms(2,towed,303,"HHLL",2,"St",12,"wmmmh",2,"mmaK",2,2),
      {armoredRifles:{25:[1]}}),
    pz(13,27,[66,93],"Hellmut von der Chevallerie","17th Army · Kuban",
      "Company 6 of II/4 had 14 Panzer IIIs and two Panzer IVs. The other companies had long-barreled Panzer IVs. The third engineer company drew transport from supply units.",
      reg(4,bn("II",5,"MLMM")),arms(13,"lll llu hhg",271,"HHLL",13,"sss",13,"wammh",4,"mmaK",13,13),
      {armoredRifles:{66:all}}),
    pz(14,28,[103,108],"Friedrich Sieberg",rebuilding,
      "The 30 June reconstruction plan followed the loss at Stalingrad. II/36 never formed. Its two medium companies joined III/36 as 9 and 11. The first battalion still used a mix of French and German tanks.",
      reg(36,bn("I",1,"MMMM"),bn("III",9,"MSMS")),arms(4,"lwu lll hhg",276,"HHL",0,"",14,"wcaah",13,"mmaK",4,4),
      {modernRifles:{103:all},flame:1}),
    pz(16,29,[64,79],"Rudolf Sieckenius","Italy",
      "I/2 was converting to Panthers at Bamberg. II/2 had four Panzer IV companies and III/2 had four assault gun companies under the new armored division establishment.",
      reg(2,bn("II",5,"MMMM"),bn("III",9,"SSSS")),arms(16,"lll lwu hhg",274,"HHL",0,"",16,"wcaah",16,"mmaK",16,16),
      {modernRifles:{64:second},flame:1}),
    pz(17,30,[40,63],"Walter Schilling","1st Panzer Army · "+south,
      "II/39 served without the regiment’s headquarters. Both infantry regiments operated on motor transport. The heavy artillery battalion had three 150 mm howitzer batteries.",
      noHQ(39,bn("II",5,"LLMM")),arms(27,"lll lll hhh",297,"HHLL",27,"SSt",17,"wmmmh",27,"mmm",27,27)),
    pz(18,31,[52],"Karl-Wilhelm von Schlieben",kursk,
      "Regiment 101 had no vehicles. It fought on foot under the 292nd Infantry Division. Regiment 52 retained only 63 percent of its motor vehicles. The division was dissolved in the autumn.",
      solo(18,"LLLM"),arms(88,towed,0,"",88,"SStf",18,"wmmmh",98,"mmm",88,88),
      {armoredRifles:{52:[1]},related:["18art"],alias:"101st Panzergrenadier Regiment detached"}),
    pz(19,32,[73,74],"Gustav Schmidt",belgorod,
      "Panzer Regiment 27 had four companies in I Battalion and three in II. The tank return lists Panzer IVs in Companies 3, 4, 6 and 7. One company of I/74 had the new armored establishment.",
      reg(27,bn("I",1,"LLMM"),bn("II",5,"LMM")),arms(19,towed,272,"HHL",19,"StS",19,"wmmmh",19,"mmaK",19,19),
      {modernRifles:{74:[1]}}),
    pz(20,33,[59,112],"Mortimer von Kessel",kursk,
      "The independent 21st Panzer Battalion supplied the armor. Both infantry regiments retained the old number 11 for their heavy infantry gun companies.",
      solo(21,"LLLM"),arms(92,towed,"Div.","L",92,"sssf",20,"wmmmh",92,"mma",92,92),
      {armoredRifles:{59:[5]},igNo:11}),
    pz(21,34,[125,192],"Edgar Feuchtinger",west,
      "This new division grew from Schnelle Brigade West. The 30 June plan depended on captured French equipment. Tank Companies 3 and 7 had yet to form. The self-propelled guns and carriers were still under conversion.",
      reg(100,["I",[1,2,4],"FFB"],["II",[5,6,8],"FFB"]),arms(155,"xxx yyy zzz",0,"",200,"tt",21,"mmh",220,"mmK",200,200),
      {related:["21pz-africa"],...assault(200,4,"frenchGun43"),flame:4}),
    pz(23,35,[126,128],"Nikolaus von Vormann","1st Panzer Army · "+south,
      "II/201 was at Erlangen converting to Panthers. The 9th Company fielded the armored 150 mm Sturm-Infanteriegeschütz 33B. The 278th Army Flak Battalion was absent.",
      reg(201,bn("I",1,"LLMM")),arms(128,towed,0,"",128,"SSf",23,"wammh",51,"mmmK",128,128),
      {tankExtra:[[9,"U"]]}),
    pz(24,36,[21,26],"Maximilian von Edelsheim",rebuilding,
      "The division was rebuilding after Stalingrad. I/24 trained separately in Normandy. II Battalion’s two tank companies passed to III Battalion. The mixed grouping shown uses their later numbers, 9 and 11.",
      reg(24,bn("III",9,"MSMS")),arms(89,"lwu lll hhg",0,"",0,"",24,"wcaah",40,"mmaK",86,40),
      {modernRifles:{26:all},flame:2}),
    pz(25,37,[146,147],"Adolf von Schell","Norway",
      "The first two battalions of Panzer Regiment 9 had three companies each. The antitank battalion’s third company was equipped with assault guns.",
      reg(9,bn("I",1,"LLM"),bn("II",4,"LLM")),arms(91,hummel,284,"HHL",87,"ttg",25,"wmmmh",87,"mmmK",87,87)),
    pz(26,38,[9,67],"Smilo von Lüttwitz",west,
      "I/26 had left for Panther conversion in Normandy. The division had one tank battalion, one armored infantry battalion and three armored scout companies.",
      reg(26,bn("II",5,"LLLM")),arms(23,mixed,0,"",0,"",26,"waaah",93,"mmaK",93,93),
      {armoredRifles:{9:all},flame:2})
  ];
  const gdReg=["Panzergrenadier Regiment Großdeutschland","Panzerfüsilier Regiment Großdeutschland"];
  const fhhReg=["Panzergrenadier Regiment Feldherrnhalle","Panzerfüsilier Regiment Feldherrnhalle"];
  function pg(n,page,reg,commander,higher,note,armor,support,detail={}){
    return {id:n+"pg",n,type:"mot",date:[40,47,48].includes(page)?"5 July 1943":july,reg,battalions:3,commander,higher,note,igNo:13,aaNo:14,
      title:ord(n)+" Panzergrenadier Division",german:n+". Panzergrenadier-Division",code:"PzG",
      rifle43:"infantry",heavyIG:reg,...armor,...support,source:book(page),source2:book(61),source3:book(64),...detail};
  }
  const grenadiers=[
    pg(0,39,gdReg,"Walter Hörnlein",oboyan,
      "The two infantry regiments each had three infantry battalions and a fourth heavy group. Only the 9th Tiger Company was present. The staff and two other heavy companies of III Battalion were forming at Paderborn.",
      reg("GD",bn("I",1,"MMM"),bn("II",5,"MMM")),arms("GD","llh wwu hhg lln","GD","HHHLLL","GD","Suu","GD","warrh","GD","mmmaK","GD","GD"),
      {id:"gd",short:"GD",badge:"gd",title:"Panzergrenadier Division Großdeutschland",german:"Panzergrenadier-Division Großdeutschland",
       alias:"Grossdeutschland",flame:2,tankExtra:[[9,"T"]],armoredRifles:{[gdReg[0]]:all},aaReg:gdReg,engReg:gdReg,
       atReg:gdReg,...assault("GD",3,"stugEleven43"),source2:book(63)}),
    pg(3,40,[8,29],"Fritz-Hubert Gräser","France · Rebuilding after Stalingrad",
      "The reconstruction plan gave each battalion four rifle companies. Panzer Battalion 103 was ordered to convert to assault guns on 15 July.",
      solo(103,"MMMG"),arms(3,"www lll hhg",312,"HHL",0,"ds",113,"wcaah",3,"mmmK",3,3),
      {rifle43:"four",atReg:[8,29]}),
    pg(10,41,[20,41],"August Schmidt",centre,
      "The motorized division became a Panzergrenadier division in June. It had no organic tank battalion in the July table. Its antitank battalion had three self-propelled gun companies.",
      {},arms(10,towed,0,"",10,"SSSf",110,"wmmmh",10,"mmm",10,10)),
    pg(15,42,[104,115,129],"Eberhard Rodt","Sicily",
      "Division Sizilien became the new 15th Panzer Division on 1 July and the 15th Panzergrenadier Division on 15 July. Its three Sicily regiments then took the numbers shown. The chart follows the July plan. Battalion 215 was renumbered 115 in September.",
      solo(215,"MMM"),arms(33,"lh kkk hqp lll",315,"HLL",0,"",0,"",33,"mmm",999,33),
      {date:"15 July 1943",alias:"Division Sizilien Sicily",related:["15pz"],atReg:[104,115,129],
       extra:["Reggio Infantry Battalion","Mobile Battalion Neapel"],source2:gren(15)}),
    pg(16,43,[60,156],"Gerhard Graf von Schwerin",south,
      "The division retained the 116th Panzer Battalion through the June change of title. The order to convert it to assault guns came on 15 July. Each infantry regiment had a light antiaircraft company.",
      solo(116,"LLM"),arms(146,towed,281,"HHL",228,"Stt",116,"wmmmh",675,"mmm",228,66),
      {aaReg:[60,156],badge:"pg16"}),
    pg(18,44,[30,51],"Werner von Erdmannsdorff",centre,
      "There was no organic tank battalion. The first artillery battalion operated an additional 155 mm howitzer battery. Each antitank company had a twelve-gun establishment.",
      {},arms(18,"lllb lll hhg",0,"",18,"ttt",118,"wmmmh",18,"mmm",18,18)),
    pg(20,45,[76,90],"Georg Jauer",centre,
      "The division had no organic tank battalion in July. Its heavy artillery included an additional battery of 152 mm howitzers. Antitank Battalion 20 also controlled a light Flak company.",
      {},arms(20,"lll lll hhgr",0,"",20,"ttSf",120,"wmmmh",20,"mmm",20,20)),
    pg(25,46,[35,119],"Anton Grasser",centre,
      "The field artillery included two provisional batteries with captured Soviet weapons. One had four 122 mm howitzers and the other had three 152 mm howitzers. Each regiment also had an antitank company.",
      {},arms(25,"lllv lll hhhr",0,"",25,"ttSf",125,"wmmmh",25,"mmm",25,25),
      {atReg:[35,119],...assault(247,1,"gdAssault42")}),
    pg(29,47,[15,71],"Walter Fries","Southern Italy",
      "The post-Stalingrad reconstruction plan gave each of its six infantry battalions four rifle companies. The first artillery battalion had three self-propelled batteries.",
      solo(129,"MMM"),arms(29,"www lll hhg",313,"HHL",0,"d",129,"wcaah",29,"mmmK",29,29),
      {rifle43:"four",atReg:[15,71]}),
    pg(0,48,fhhReg,"Otto Kohlermann",west,
      "The 60th Motorized Infantry Division was reconstituted after Stalingrad. It took the name Feldherrnhalle in June. The plan shows a Panzergrenadier regiment and a Panzerfüsilier regiment.",
      solo("FHH","MMM"),arms("FHH","www lll hhg",282,"HHL",0,"","FHH","wcaah","FHH","mmmK","FHH","FHH"),
      {id:"fhh",title:"Panzergrenadier Division Feldherrnhalle",german:"Panzergrenadier-Division Feldherrnhalle",short:"FHH",
       alias:"60th Motorized Infantry",badge:"in60",related:["60mot"],rifle43:"four",atReg:fhhReg,source2:inf(60)}),
    pg(90,49,[155,200,361],"Carl-Hans Lungershausen","Sardinia",
      "Division Sardinien became the 90th Panzergrenadier Division on 6 July. The Sardinien battalion became 190 on 12 July. The third tank company and third infantry battalions were still planned. II/5 was an attached Luftwaffe Flak battalion.",
      solo(190,"MM"),arms(190,"lll hhg wwu","II/5","HHHLL",190,"t",0,"",190,"mmm",190,190),
      {date:"12 July 1943",badge:"af90",alias:"Division Sardinien Sardinia",battalions:2,related:["90lt"],atReg:[155,200,361],
       source2:gren(90),source3:tess(6,123)})
  ];

  // The divisions lost in Tunisia, dissolved on the Eastern Front, or
  // converted to foot infantry have separate entries at their earlier dates.
  const early=[
    pz(10,0,[69,86],"Friedrich von Broich",africa,
      "The April return shows one battalion in each infantry regiment and one in Panzer Regiment 7. The division history identifies the second regiment as 86. The last units surrendered in May.",
      solo("7","LLLM"),arms(90,"lll",302,"HHL",90,"uu",10,"wmmh",49,"mmm",90,90),
      {date:april,battalions:1,source:panzer(10),source2:"local:africa",tankLabel:"Panzer Regiment 7 · surviving battalion"}),
    pz(15,0,[115],"Willibald Borowietz",africa,
      "Nafziger’s April return places three battalions under Regiment 115 and two under Panzer Regiment 8. The antitank battalion had self-propelled 76.2 mm guns. The division surrendered in Tunisia in May.",
      reg(8,bn("I",1,"LLLM"),bn("II",5,"LLLM")),arms(33,"lll lll lhh",0,"",33,"pp",33,"wmmh",33,"mmm",78,33),
      {date:april,battalions:3,rifle43:"four",heavyIG:[],africaRifle:"africaRifle",related:["15pg"],source:panzer(15),source2:"local:africa"}),
    pz(21,0,[47,104],"Heinrich-Hermann von Hülsen",africa,
      "The Tunisian organization retained Panzer Regiment 5. The divisional history includes Regiment 47 alongside 104. The division surrendered in May. The formation in France used a different tank regiment.",
      reg(5,bn("I",1,"LLLM"),bn("II",5,"LLLM")),arms(155,towed,305,"HHL",200,"uu",580,"wmmh",200,"mmm",200,200),
      {id:"21pz-africa",title:"21st Panzer Division · Tunisia",date:april,battalions:[2,3],rifle43:"four",heavyIG:[],africaRifle:"africaRifle",
       related:["21pz"],source:panzer(21),source2:"local:africa"}),
    pz(22,0,[129,140],"Eberhard Rodt","Army Detachment Hollidt · Don",
      "The chart preserves the paper organization during the retreat. A detachment of Regiment 140 had already helped form the 27th Panzer Division. The dissolution order came in February.",
      reg(204,bn("I",1,"LLM"),bn("II",4,"LLM")),arms(140,towed,289,"HHL",140,"uu",140,"wmmh",50,"mmm",140,140),
      {date:jan,source:panzer(22),source2:base+"vol_4-1__28-07-07.pdf#page=35",related:["27pz"]}),
    pz(27,0,[140],"Hans Tröger","2nd Hungarian Army · Don",
      "Panzer Battalion 127 came from III/204. The division had only one infantry regiment. It was broken up in February and the headquarters was disbanded in April.",
      solo(127,"LLM"),arms(127,"ll hh",0,"",127,"uuu",27,"wmmh",127,"mmm",127,127),
      {date:jan,source:panzer(27),source2:panzer(22),related:["22pz"]}),
    ...[[14,[11,53],54,"Hermann Flörke"],[36,[87,118],36,"Hans Gollnick"],[60,[92,120],160,"Hans-Adolf von Arenstorff"]].map(([n,reg,s,commander])=>({
      id:n+"mot",n,type:"mot",date:jan,reg,battalions:3,rifle43:"infantry",heavyIG:reg,commander,
      higher:n===60?"6th Army · Stalingrad":centre,related:[n===60?"fhh":n+"id"],
      ...arms(s,towed,0,"",s,"uu",s,"wmmmh",s,"mmm",s,s),
      ...(n===60?solo(160,"LLM"):{}),source:inf(n),source2:base+"vol_4-1__28-07-07.pdf#page="+({14:60,36:66,60:67})[n],
      note:n===60?"The division was destroyed at Stalingrad. This chart traces its pre-encirclement units. A new formation in France took the name Feldherrnhalle.":
        "The two motorized regiments appear under their winter organization. Later in the year the division reorganized as a three-regiment infantry division."
    })),
    {id:"90lt",n:90,type:"africa",date:april,reg:[155,200,361],battalions:2,rifle43:"four",africaRifle:"africaRifle90",
      title:"90th Light Africa Division",german:"90. leichte Afrika-Division",commander:"Theodor von Sponeck",higher:africa,related:["90pg"],
      ...arms(190,"lll hhh",0,"",190,"uu",90,"wmmh",900,"mm",190,190),
      note:"The three infantry regiments each had two battalions. Tessin assigns Reconnaissance Battalion 580 to the 21st Panzer Division. The new 90th Panzergrenadier Division formed on Sardinia after the surrender.",
      source:tess(6,123),source2:"local:africa"},
    {id:"164lt",n:164,type:"africa",date:april,reg:["Panzergrenadier Regiment Afrika",382,433],battalions:2,rifle43:"infantry",
      title:"164th Light Africa Division",german:"164. leichte Afrika-Division",commander:"Kurt von Liebenstein",higher:africa,
      ...arms(220,"lll hhh",609,"HHL",0,"",220,"wmmh",200,"mm",220,220),
      note:"The 26 February reorganization placed Regiment Afrika in the slot formerly held by 125. Battalion I/125 became II/382. The April full-strength list still uses the earlier regiment number.",
      source:tess(7,153),source2:"local:africa",extra:["707th Heavy Infantry Gun Company","708th Heavy Infantry Gun Company"]},
    {id:"999af",n:999,type:"africa",date:april,reg:["961st Africa Rifle Regiment","962nd Africa Rifle Regiment","963rd Africa Rifle Regiment"],battalions:3,
      title:"999th Africa Division",german:"Afrika-Division 999",rifle43:"infantry",commander:"Ernst-Günther Baade",higher:africa,
      ...arms(999,"lll lll lll hhh",0,"",0,"",0,"",999,"mmm",0,999),extra:["999th Signal Company"],
      note:"The penal brigade became a division in February. Regiments 961 and 962 each received a third battalion. The rebuilt Regiment 963 and several support units never reached Tunisia. The chart includes the assigned regiments.",
      source:tess(13,210),source2:"local:africa"}
  ].map(d=>({...d,source3:d.source3===book(78)?undefined:d.source3}));
  early.push({
    id:"manteuffel",n:0,short:"Mtf.",type:"africa",date:"18 March 1943",
    title:"Division von Manteuffel",german:"Division von Manteuffel",alias:"Division von Broich",
    reg:["Parachute Regiment Barenthin","Panzergrenadier Regiment 160"],battalions:2,rifle43:"infantry",
    commander:"Hasso von Manteuffel",higher:africa,...arms(2,"lll",0,"",0,"",0,"",11,"mm",190,0),
    extra:["10th Bersaglieri Regiment · Italian attachment","Flak battle group"],
    note:"Division von Broich was renamed on 11 February. The March group included elements of Artillery Regiment 2 and the 11th Parachute Engineer Battalion. Battalion layouts illustrate the German components.",
    source:tess(14,170),source2:"https://www.okh.it/units/4division/Divisionen/DivManteuffel.htm",source3:tess(14,41)
  });
  const horse={
    id:"1kos",n:1,type:"cavalry",date:"October 1943",short:"1 K",badge:"kos1",
    title:"1st Cossack Cavalry Division",german:"1. Kosaken-Kavallerie-Division",
    commander:"Helmuth von Pannwitz",higher:"LXIX Corps · Croatia",
    reg:["1st Don","2nd Siberian","3rd Composite","4th Kuban","5th Don","6th Terek"].map(x=>x+" Cossack Cavalry Regiment"),
    battalions:2,rifle43:"mounted",...arms("Don / Kuban","cc cc",0,"",0,"",55,"bbb",55,"mm",55,55),
    note:"The Don Brigade controlled Regiments 1–3 and the Caucasus Brigade controlled Regiments 4–6. Each brigade had a horse artillery battalion. The squadron layout follows the 1st Don Regiment. The division belonged to the Army in 1943.",
    source:tess(2,50),source2:"local:kos",source3:tess(2,51)
  };

  // Vol. 5/III separates plans for formations being raised from formations
  // already in action. The October Waffen-SS numbers appear as search aliases.
  function ss(id,n,name,page,reg,commander,higher,note,armor,support,detail={}){
    return {id,n,short:String(n),type:"ss",date:july,title:"SS Panzergrenadier Division "+name,
      german:"SS-Panzergrenadier-Division "+name,alias:ord(n)+" SS Panzer Division "+name,
      commander,higher,note,reg,battalions:3,rifle43:"1941",heavyIG:reg,aaReg:reg,engReg:reg,
      ...armor,...support,source:ssBook(page),source2:ssBook(51),source3:ssBook(62),...detail};
  }
  const kharkov="II SS Panzer Corps · 4th Panzer Army";
  const lah=["1st SS Panzergrenadier Regiment LSSAH","2nd SS Panzergrenadier Regiment LSSAH"];
  const dr=["SS Panzergrenadier Regiment Deutschland","SS Panzergrenadier Regiment Der Führer"];
  const tk=["SS Panzergrenadier Regiment Totenkopf","SS Panzergrenadier Regiment Theodor Eicke"];
  const troops=[
    ss("sslah",1,"Leibstandarte SS Adolf Hitler",35,lah,"Theodor Wisch",kharkov,
      "I Battalion was at Erlangen converting to Panthers. II Battalion and the separate 13th Tiger Company served with the division. The third battalion of Regiment 2 had the armored infantry carriers.",
      reg(1,bn("II",5,"MMMM")),arms(1,"lll wwu hhh gnn",1,"HHHDDL",1,"sss",1,"wcaah",1,"mmaK",1,1),
      {short:"LAH",tankExtra:[[13,"T"]],...assault(1,3,"stugEleven43"),armoredRifles:{[lah[1]]:third}}),
    ss("ssreich",2,"Das Reich",36,dr,"Walter Krüger",kharkov,
      "The tank regiment’s first battalion trained in France. Its second battalion had four companies. The 9th Heavy Company had Tigers. III/Der Führer had halftracks.",
      reg(2,bn("II",5,"LMLM")),arms(2,"lll lll wwu hhg",2,"HHHD",2,"suu",2,"wcaah",2,"mmaB",2,2),
      {short:"DR",tankExtra:[[9,"T"]],...assault(2,3,"stugEleven43"),armoredRifles:{[dr[1]]:third}}),
    ss("sstotenkopf",3,"Totenkopf",37,tk,"Hermann Priess",kharkov,
      "Both tank battalions were present with three line companies each. The separate 9th Company had Tigers. I/Totenkopf was the armored infantry battalion.",
      reg(3,bn("I",1,"LMM"),bn("II",5,"LMM")),arms(3,"wwu lll lll hhg",3,"HHHD",3,"suu",3,"wcaah",3,"mmaB",3,3),
      {short:"TK",tankExtra:[[9,"T"]],...assault(3,3,"stugEleven43"),armoredRifles:{[tk[0]]:all}}),
    ss("sswiking",5,"Wiking",39,["SS Panzergrenadier Regiment Westland","SS Panzergrenadier Regiment Germania"],"Herbert Gille",south,
      "Only I/5 served with the division. Regimental headquarters and II/5 were still training. Germania and Westland had two battalions each. The Estonian Narwa Battalion served independently.",
      noHQ(5,bn("I",1,"LLM")),arms(5,"lll lll lll hhg",5,"HHL",5,"uus",5,"wmmmh",5,"mmm",5,5),
      {battalions:2,short:"Wik.",aaReg:[],engReg:[],extra:["SS Battalion Narwa"],...assault(5,1)}),
    {id:"sspolizei",n:4,short:"Pol.",type:"ssinf",title:"SS Police Division",german:"SS-Polizei-Division",
      reg:[1,2,3].map(n=>ord(n)+" SS Police Grenadier Regiment"),battalions:3,date:"March 1943",
      commander:"Alfred Wünnenberg",higher:"18th Army · Leningrad",rifle43:"foot",
      ...arms(300,"lll lll lll hhh",0,"",300,"uuu",300,"bbh",300,"fff",300,300),related:["sspolizei-pg"],
      note:"The older foot division remained in the north while its motorized successor formed in the rear. The chart preserves the three-regiment organization before the transfer of personnel.",
      source:tess(14,297),source2:ssBook(38),source3:tess(2,288)}
  ];
  function projected(id,n,name,p,labels,cmd,area,carrier,note){
    const regiments=labels.map(label=>"SS Panzergrenadier Regiment "+label);
    const armor=n===12?"MMMM":"LMLM";
    const figure=n===9?"uus":n===0||n===4?"":"sss";
    const extra=n===4?{short:"Pol.",badge:"sspolizei",related:["sspolizei"]}:n===0?{short:"NL",planned:true,alias:"4th SS Volunteer Panzergrenadier Brigade Nederland"}:{};
    const num=n||"NL";
    troops.push(ss(id,n,name,p,regiments,cmd,"Formation plan · "+area,note,
      reg(num,bn("I",1,armor),bn("II",5,armor)),arms(num,n===4?towed:"wwu lll lll hhg",num,"HHHD",num,figure,num,"wcaah",num,"mmaK",num,num),
      {date:({0:"26 July",10:"28 May",11:"28 June"})[n]?({0:"26 July",10:"28 May",11:"28 June"})[n]+" 1943":"30 June 1943",
       armoredRifles:{[regiments[carrier]]:carrier?third:all},...assault(num,3,"stugEleven43"),
       alias:ord(n)+" SS "+name+(n===10?" Frundsberg":""),...extra}));
  }
  projected("sspolizei-pg",4,"Polizei",38,["Polizei 1","Polizei 2"],"Alfred Wünnenberg","Poland",1,
    "The proposed motorized division coexisted with the older Police Division. The two-battalion tank regiment and supporting units show the June plan. The organization changed before combat.");
  projected("ss9",9,"Hohenstaufen",40,[19,20],"Wilhelm Bittrich","France",1,
    "The June plan called for two tank battalions and an armored third battalion in Regiment 20. The division became the 9th SS Panzer Division in October before seeing combat in 1944.");
  projected("ss10",10,"Karl der Große",41,[21,22],"Lothar Debes","France",0,
    "This May plan preceded the October change of name to Frundsberg. Regiment 21 was to receive the armored battalion. The organization changed during training.");
  projected("ss11",11,"Nordland",42,["Norge","Danmark"],"Fritz von Scholz","Germany",1,
    "The June plan included a two-battalion tank regiment. The division later adopted a motorized infantry organization. Norge and Danmark became Regiments 23 and 24.");
  projected("ss12",12,"Hitlerjugend",43,["Hitlerjugend 1","Hitlerjugend 2"],"Fritz Witt","Western Europe",0,
    "This chart follows the June plan. The infantry regiments later received the numbers 25 and 26. It does not depict the 1944 Normandy organization.");
  projected("ssnl",0,"Nederland",44,["Nederland 1","Nederland 2"],"Jürgen Wagner","Germany",1,
    "The July divisional plan was never completed. The formation became the 4th SS Volunteer Panzergrenadier Brigade Nederland in October.");
  function other(id,n,type,title,german,reg,battalions,commander,higher,note,support,v,p,detail={}){
    troops.push({id,n,type,title,german,reg,battalions,commander,higher,note,date:"November 1943",
      rifle43:({ssmountain:"mountain",ssinf:"foot",sscavalry:"mounted"})[type]||"infantry",
      ...support,source:tess(v,p),source2:tess(v,p+1),...detail});
  }
  const mountain=ns=>ns.map(n=>ord(n)+" SS Mountain Infantry Regiment");
  other("ssnord",6,"ssmountain","SS Mountain Division Nord","SS-Gebirgs-Division Nord",mountain([6,7]),3,
    "Matthias Kleinheisterkamp","20th Mountain Army · Finland",
    "The two mountain regiments appear under their summer numbers. The October renumbering made them Regiments 11 and 12 in the 6th SS Mountain Division.",
    arms(6,"ggg ggg ggg hhh",6,"HHL",6,"uu",6,"bbh",6,"fff",6,6),3,56,
    {date:july,alias:"6th SS Mountain Division",extra:["SS Motorized Rifle Battalion Nord"]});
  other("ssprinz",7,"ssmountain","SS Volunteer Mountain Division Prinz Eugen","SS-Freiwilligen-Gebirgs-Division Prinz Eugen",mountain([1,2]),4,
    "Karl von Oberkamp","Balkans",
    "The summer organization retained four battalions in each mountain regiment. The motorcycle battalion was dissolved during the summer. The regiments became 13 and 14 in October.",
    arms(7,"gg gg gg hhh",7,"HHL",7,"uuu",7,"bbbh",7,"fff",7,7),3,95,
    {date:july,alias:"7th SS Mountain Division",extra:["SS Tank Company Prinz Eugen"]});
  other("sscav",8,"sscavalry","SS Cavalry Division","SS-Kavallerie-Division",[1,2,3].map(n=>ord(n)+" SS Cavalry Regiment"),0,
    "Hermann Fegelein","Eastern Front",
    "Each of the three cavalry regiments controlled six squadrons directly. The October change gave the regiments the numbers 15, 16 and 17. A fourth regiment followed in November.",
    arms(8,"ll ll hh",8,"HHL",8,"uu",8,"bbb",8,"mm",8,8),3,131,
    {date:july,alias:"8th SS Cavalry Division Florian Geyer",squadrons:6,mark:"recon",...assault(8,1,"gdAssault42")});
  other("ss13",13,"ssmountain","13th SS Volunteer Mountain Division · Bosnian-Herzegovinian","13. SS-Freiwilligen-Gebirgs-Division (kroat.)",mountain([27,28]),4,
    "Karl-Gustav Sauberzweig","Training · Germany",
    "Each mountain regiment had four battalions in the initial organization. The two cavalry squadrons had no common headquarters. The division received the name Handschar in 1944.",
    arms(13,"gg gg gg hhh",13,"HHLL",13,"uuu",13,"bbbh",13,"fff",13,13),3,295,
    {alias:"Handschar Croatian",extra:["1st Cavalry Squadron","2nd Cavalry Squadron"]});
  other("ss14",14,"ssinf","14th SS Volunteer Infantry Division · Galicia","14. Galizische SS-Freiwilligen-Infanterie-Division",
    [29,30,31].map(n=>ord(n)+" SS Volunteer Grenadier Regiment"),2,"Fritz Freitag","Heidelager · Occupied Poland",
    "The revised organization dropped the three proposed third battalions. A four-company fusilier battalion and a five-company field replacement battalion took their place.",
    arms(14,"lll lll lll hhh",14,"HHL",14,"uuu",14,"bbbh",14,"fff",14,14),3,325,
    {field:"SS Field Replacement Battalion 14",fieldCompanies:5,alias:"Galizien Ukrainian"});
  other("ss15",15,"ssinf","15th SS Volunteer Division · Latvia","15. Lettische SS-Freiwilligen-Division",
    [32,33,34].map(n=>ord(n)+" SS Volunteer Grenadier Regiment"),3,"Carl Graf von Pückler-Burghauss","Latvia",
    "The former first three regiments of the Latvian Legion became Regiments 32–34 in October. The two bicycle squadrons appear in the reconnaissance section.",
    arms(15,"lll lll lll hhh",0,"",15,"uuu",15,"bb",15,"fff",15,15),4,32,{alias:"Latvian Legion"});
  for(const [n,first,name,commander,higher,p] of [
    [16,35,"Reichsführer-SS","Max Simon","Formation · Slovenia",58],
    [17,37,"Götz von Berlichingen","Werner Ostendorff","Formation · France",88]
  ]){
    const line=[first,first+1].map(v=>ord(v)+" SS Panzergrenadier Regiment");
    other("ss"+n,n,"ss",ord(n)+" SS Panzergrenadier Division "+name,n+". SS-Panzergrenadier-Division "+name,
      line,n===16?2:3,commander,higher,
      "The November reorganization assigned the regimental numbers shown. The diagrams illustrate planned companies while the division was forming. Tank silhouettes illustrate the organization before equipment deliveries.",
      arms(n,"lll lll hhg",n,"HHLL",0,"",n,"wcaah",n,"mmm",n,n),4,p,
      {date:"December 1943",heavyIG:line,...solo(n,"GGGG"),...(n===16?assault(n,3):{})});
  }
  // The November 1942 Kriemhilde divisions remained with Army Group D
  // through February. Their own regimental histories identify the battalions.
  const kriemhilde=[345,386].map(n=>{
    const first=n===345, successor=first?29:3;
    const reg=first?["148th Motorized Grenadier Regiment","152nd Panzergrenadier Regiment"]:
      ["149th Motorized Grenadier Regiment","153rd Panzergrenadier Regiment"];
    return {n,id:n+"mot",type:"mot",date:"February 1943",higher:west,alias:"Kriemhilde",reg,
      rifle43:"infantry",battalions:3,heavyIG:reg,atReg:reg,igNo:13,atNo:14,
      tank:n,tankSolo:true,tankRows:[["",first?[1,2,3,4]:[1,2,3],first?"EEEE":"EEE"]],
      art:n,art43:"llns fff",recon:n,scout43:"mmwt",motorcycleBn:true,pioneer:n,eng43:"mm",signal:n,svc:n,
      source:inf(n),source2:tess(first?9:10,first?247:54),source3:tess(first?9:10,first?248:55),
      source4:tess(7,first?79:82),source5:first?lex+"Panzergrenadierregimenter/PGR152-R.htm":tess(7,99),
      related:[successor+"pg"],note:"The division moved west in January. On 1 March its units helped rebuild the "+ord(successor)+
        " Motorized Infantry Division after Stalingrad. The chart shows the recorded companies and batteries with illustrative equipment."+
        (first?"":" The regimental histories describe three battalions each, although the company list for Regiment 153 omits the third battalion.")};
  });
  window.DEMobile43=[...panzers,...grenadiers,...early,...kriemhilde,horse,...troops].map(d=>({
    mobile43:true,field:false,extra:[],armoredRifles:{},modernRifles:{},heavyIG:[],aaReg:[],engReg:[],atReg:[],...d
  }));
})();
