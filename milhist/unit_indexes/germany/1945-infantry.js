"use strict";
// German field infantry in 1945. The returns are from different days.
// Pull only the established regimental and service numbers from the preceding
// roster. Command, date, evidence and exceptions belong to the 1945 entry.
(() => {
  const rows=[],prior=new Map(DEInfantry44.map(d=>[d.id,d]));
  const tessin=(v,p)=>"https://www.bundesarchiv.de/assets/bundesarchiv/de/Downloads/Tessin/Bd_"+v+"_ocr.pdf#page="+p;
  const survey=p=>tessin(1,p);
  const naf=k=>"https://www.generalstaff.org/NAF/Pt_I_1943-1945/945g"+k+".pdf";
  const seq=(first,count=3)=>Array.from({length:count},(_,i)=>first+i);
  const ordinal=n=>n+([11,12,13].includes(n%100)?"th":({1:"st",2:"nd",3:"rd"}[n%10]||"th"));
  let when,where,record;
  function set(date,higher,source) {
    when=date+" 1945";
    where=higher;
    record=source.length===3?naf(source):source;
  }
  // The 13 March order renumbered these antitank battalions separately
  // from the artillery regiments and the remainder of the divisional services.
  const tankHunters={18:818,48:48,59:59,76:76,89:89,176:176,180:180,190:190,
    541:541,542:542,544:544,545:545,547:547,548:548,549:549,551:551,553:553,558:558,
    562:562,600:600,650:650,16:116,189:189,560:760,561:761,563:763,148:148,159:159,559:759};
  const singleArt={heavy:false,artKind:"battalion",batteries:1};
  const noSupport={field:false,recon:false,at:false,pioneer:false,signal:false};
  const noRecon={recon:false,fusilierBn:false};
  const company={fusilierBn:false,fusilierCompany:true};
  function add(n,reg,art=n,svc=art,opts={}) {
    const d={id:n+"id",n,type:"inf",reg,art,svc,heavy:art?"IV/"+art:false,field:svc,
      date:when,higher:where,source:record,source2:survey(133),battalions:2,newType:true,type45:true,
      grenadier:true,fusilierBn:true,fieldCompanies:5,...opts};
    if(d.volks) {
      if(d.id===n+"id")d.id=n+"vg";
      d.title??=ordinal(n)+" Volksgrenadier Division";
      d.german??=n+". Volksgrenadier-Division";
      d.badge="in"+n;
    }
    if(d.recon===false||d.fusilierCompany)d.fusilierBn=false;
    if(!d.art)d.heavy=false;
    if(tankHunters[n]&&d.at!==false&&/April|May|(?:1[3-9]|2[0-9]|3[01]) March/.test(d.date)) {
      d.at=tankHunters[n];
      d.source5=naf("xak");
    }
    rows.push(d);
    return d;
  }
  function unit(n,opts={}) {
    const {from,...changes}=opts;
    const base=prior.get(from||(prior.has(n+"vg")?n+"vg":n+"id"));
    const {reg,art,svc}=base;
    const info={};
    if(base.volks) info.volks=true;
    if(base.wave) info.wave=base.wave;
    if(base.source.includes("lexikon"))info.source2=base.source;
    else if(base.source.includes("Tessin"))info.source2=base.source;
    if(!info.source2&&base.source3?.includes("Tessin"))info.source2=base.source3;
    return add(n,reg.slice(),art,svc,{...info,...changes});
  }
  const list=nums=>nums.forEach(n=>unit(n));
  // The January offensive destroyed several regiments. Preserve those
  // formations separately from the replacement arrangements of March and April.
  set("January","9th Army · Vistula front",survey(136));
  unit(73,{source3:survey(135)});
  list([337,251,6,45,17,214]);
  set("January","4th Panzer Army · Vistula front",survey(136));
  unit(342,{reg:[554,697,698],source3:tessin(9,235),
    note:"Regiment 554 carried on the former Division Group 330. After the January losses, the army restored the division in March using officer-candidate Regiment 1250 to rebuild Regiment 697."});
  unit(72);
  unit(88,{reg:[110,245,248],note:"Regiment 110 replaced Division Group 112. The division was lost during the January retreat."});
  unit(291,{note:"After the division broke up, survivors helped rebuild Regiment 37 of the 6th Division."});
  unit(168,{reg:[385,417,442]});
  list([68,304]);
  set("January","17th Army · southern Poland",survey(136));
  list([545,320]);
  set("12 April","4th Panzer Army · Army Group Centre","dbb");
  unit(6,{id:"6re",title:"6th Infantry Division (re-formed)",german:"6. Infanterie-Division",volks:false,
    source2:tessin(3,25),source3:survey(136),related:["6vg","291id","dresden"],
    note:"The March reconstruction used Dresden personnel, survivors of the 291st and battle groups of IV Corps. The April return uses the infantry designation."});
  unit(545,{id:"545re",title:"545th Volksgrenadier Division (re-formed)",source2:survey(136),related:["545vg","78vg"],
    note:"The army re-created all three regiments in Lusatia after their predecessors went to the 78th."});
  unit(275,{wave:33,source2:survey(135),note:"Rebuilt at Flensburg after transferring its surviving infantry to the 344th."});
  set("12 April","17th Army · Army Group Centre","dbb");
  unit(45,{id:"45re",title:"45th Division (re-formed)",reg:[130,135],pioneer:81,field:98,source2:survey(136),related:["45vg"],
    note:"The rebuilt division had Regiments 130 and 135. The March–April list omits Regiment 133."});
  unit(17,{id:"17re",title:"17th Infantry Division (re-formed)",reg:[95,1246,"Regiment z.b.V."],source2:survey(136),related:["17id"],
    note:"Tessin marks this reconstruction as uncertain. The return identifies Regiment 95, officer-candidate Regiment 1246 and an unnumbered special-duty regiment."});
  list([269,359,208]);
  set("12 April","1st Panzer Army · Army Group Centre","dbb");
  unit(304,{id:"304re",title:"304th Infantry Division (re-formed)",reg:[573,574,575],battalions:[2,0,2],
    related:["304id"],source2:survey(136),source3:naf("cae"),
    note:"Regiment 573 came from Böhmen-Mähren and 575 from Regiment 1247. Regiment 574 remained unfinished, so only its staff is shown."});
  unit(320,{id:"320re",title:"320th Volksgrenadier Division (re-formed)",source2:survey(137),related:["320vg"],
    note:"Survivors of the January fighting joined newly organized regiments bearing their former numbers."});
  unit(78,{title:"78th Volks-Sturm Division",german:"78. Volks-Sturm-Division",source2:tessin(6,53),assault:true,
    note:"From 1 January the division bore the title Volks-Sturm. It retained its three assault regiments."});
  unit(254,{reg:[454,474,484],source3:survey(122)});
  unit(344,{reg:[857,1057,1058],source2:tessin(9,243),related:["346id"],
    note:"The former 91st supplied Regiments 1057 and 1058. Regiment 857 replaced the Trier staff when the division moved east."});
  unit(715,{reg:[725,735,774],source2:tessin(12,189),source3:survey(138),artCodes:["I/671","III/671","IV/671"],batteries:2,
    note:"Officer-candidate Regiment 1256 became Grenadier Regiment 774. The artillery listing gives battalions I, III and IV."});
  list([75,253,544,371]);
  set("12 April","Independent corps · Army Group Centre","dbb");
  list([15,76]);

  // East Prussia and the Baltic coast. Use March returns where only
  // remnants or a headquarters survived in the April order of battle.
  set("1 March","4th Army · Army Group North","cba");
  list([14,349,541,61,558,21,102,292,56,170,50,69]);
  unit(299,{source3:tessin(14,234),note:"The March return lists remnants. The former staff later provided the framework for Division Schlageter."});
  set("1 March","Army Detachment Samland · East Prussia","cba");
  unit(1,{from:"1re",type45:false,recon:1,fusilierBn:false,battalions:3,heavy:"I/37",source2:tessin(2,33),source3:survey(133),
    note:"The 1st retained three infantry battalions per regiment, a reconnaissance battalion and the attached heavy battalion I/37. The Type 45 reorganization order specifically exempted it."});
  list([58,95,551]);
  unit(286,{reg:[927,931],artCodes:["I/286","II/286","IV/286"],batteries:2,recon:false,pioneer:false,at:false,
    source2:survey(137),source3:tessin(9,26),related:["551vg"],note:"The security division’s conversion remained incomplete. Regiments 927 and 931 served with the 551st. The field post register does not confirm Regiment 926."});
  set("1 March","2nd Army · Army Group Vistula","cba");
  unit(203,{art:false,source2:tessin(8,21),note:"The army return lists remnants of the former security division. The divisional history does not specify an organic artillery regiment."});
  list([32,215,389,227,31,542,83,23,7]);
  set("12 April","Army Group East Prussia","dbd");
  list([131,562,367,548,252,35,561,93,129]);

  set("12 April","18th Army · Army Group Courland","dad");
  unit(121,{heavy:"I/48"});
  unit(30,{battalionIds:[[1,3],[1,2],[1,3]],heavy:"I/66"});
  list([132,225,87,263,126,563,290]);
  unit(11,{heavy:"I/47"});
  set("12 April","16th Army · Army Group Courland","dad");
  unit(329,{reg:[551,552,"42nd Jäger Regiment (L)"],artCodes:["I/329","II/329","IV/329"],batteries:2,
    note:"The detailed April return lists the 42nd Luftwaffe Jäger Regiment in the third regimental position and artillery battalions I, II and IV."});
  unit(24,{heavy:"I/60"});
  unit(218,{battalionIds:[[2,3],[2,3],[1,3]]});
  unit(205,{battalionIds:[[1,2],[1,2],[2,3]]});
  list([122,81]);
  for(const d of rows) if(d.source===naf("dad")) d.source4="local:George Nafziger · German Army Group Kurland, 12 April 1945 · detailed divisional returns";
  set("1 March","Army Group Courland","cba");
  add(0,[639,640],false,false,{id:"kurland",short:"KUR",title:"Infantry Division Kurland",german:"Infanterie-Division Kurland",
    ...noSupport,battalions:3,type45:false,newType:false,related:["388fad"],source2:tessin(14,143),
    note:"The army changed the title on 15 February without reorganizing the former field training division. Each regiment retained three battalions. The division had no artillery or divisional support troops."});

  set("1 March","2nd Army · Army Group Vistula","cba");
  unit(547,{source3:tessin(14,122),note:"The March return lists remnants. On 10 March the two Hannover regiments went to Schwedt to rebuild Regiments 1091 and 1092."});
  unit(549);
  set("12 April","3rd Panzer Army · Army Group Vistula","dbc");
  add(281,[322,368,418],281,281,{atCompany:true,source2:tessin(9,11),
    note:"The former 281st Security Division added Regiment 418. Its füsilier company expanded to a battalion in April."});
  set("1 March","3rd Panzer Army · Army Group Vistula","cba");
  unit(163);
  set("12 April","9th Army · Army Group Vistula","dbc");
  unit(169,{source3:naf("cae")});
  unit(712,{reg:[732,745,764],art:1712,svc:712,field:false,source2:tessin(12,182),source3:survey(137),related:["68id","hannover"],
    artCodes:["IV/1712"],batteries:0,heavy:"IV/1712",note:"The army rebuilt the division at Küstrin on 26 March. Cadet regiments 1239 and 1241 supplied 732 and 745. Only the heavy artillery battalion is listed in formation."});
  add(303,[300,301,302],303,303,{title:"303rd Infantry Division Döberitz",german:"303. Infanterie-Division Döberitz",
    signal:1303,source2:survey(139),source3:tessin(9,89),
    note:"The Döberitz infantry school and Staff 611 supplied the emergency formation. The chart follows the regimental sequence in Tessin’s formation table."});
  add(309,["Guard Regiment Großdeutschland",652,653],309,309,{title:"309th Infantry Division Groß-Berlin",german:"309. Infanterie-Division Groß-Berlin",
    source2:tessin(9,115),source3:survey(139),batteries:1,heavy:false,at:200,
    note:"Originally Division Berlin, this formation added a füsilier battalion in March. The return confirms only the first artillery battalion."});
  add(600,seq(1601),1600,1600,{title:"600th Infantry Division (Russian)",german:"600. Infanterie-Division (russ.)",
    source2:tessin(11,272),battalions:1,batteries:1,heavy:"IV/1600",field:false,recon:false,
    note:"The first Russian Liberation Army division had two battalions planned for each regiment. The field post register confirms only the first and gives artillery battalions I and IV."});
  set("April","Heuberg · formation",tessin(12,49));
  add(650,seq(1651),1650,1650,{title:"650th Infantry Division (Russian)",german:"650. Infanterie-Division (russ.)",
    source2:naf("xag"),note:"The January table gives the intended organization of the second Russian Liberation Army division. Formation began in March and the unit saw no combat."});

  // Southern front, Italy and the Balkans.
  set("1 March","Army Group South · Hungary","cba");
  list([356,96,357]);
  unit(711,{reg:[731,744,763],art:1711,source2:tessin(12,179),source3:survey(134),
    note:"Regiment 763 completed the move from two regiments to three before the transfer to Hungary."});
  set("1 April","2nd Panzer Army · Hungary and Austria","dac");
  unit(71);
  unit(44,{title:"44th Reichsgrenadier Division Hoch- und Deutschmeister",german:"44. Reichsgrenadier-Division Hoch- und Deutschmeister"});
  unit(297,{source3:naf("cab"),note:"The 17 March strength return rated all six infantry battalions below full strength."});
  set("1 April","8th Army · Army Group South","dac");
  unit(211);
  unit(46,{volks:true,heavy:"I/115",at:52,signal:76,pioneer:88,source2:tessin(5,143),
    note:"The division began using the Volksgrenadier title in March. Its artillery still included the heavy battalion I/115."});
  unit(271,{date:"7 May 1945",higher:"1st Panzer Army · Army Group Centre",source:naf("eaa")});

  set("12 April","Ligurian Army · Army Group C","dbj");
  unit(34,{source3:naf("cad"),battalions:3});
  set("12 April","14th Army · Army Group C","dbj");
  list([148,334,94,65]);
  unit(232,{source:naf("dbo"),date:"7 April 1945",source3:naf("cad")});
  set("12 April","10th Army · Army Group C","dbj");
  unit(305);
  unit(278);
  unit(98,{reg:["117th Grenadier Demonstration Regiment",289,290],source3:tessin(6,164),
    note:"The former Grenadier Demonstration Brigade took over the number 117 after joining the division in Italy."});
  unit(362,{from:"362re",at:192,source3:tessin(9,307),note:"Regiments 1059 and 1060 came from the 92nd in June 1944."});
  unit(162,{title:"162nd Infantry Division (Turkestan)",german:"162. (Turk.) Infanterie-Division",grenadier:false,source3:tessin(7,142)});
  unit(710,{date:"March 1945",source:naf("cad"),higher:"LXXXXVII Corps · Italy",source2:tessin(12,176),battalions:3,
    note:"The division added an antitank battalion in March. Tessin finds no evidence that a third infantry regiment formed."});

  set("12 April","Army Group E · Yugoslavia","dbk");
  for (const n of [369,373,392]) unit(n,{title:ordinal(n)+" Infantry Division (Croatian)",german:n+". Infanterie-Division (kroat.)",
    battalions:3,type45:false,newType:false,heavy:false,fusilierBn:false,
    note:"The April return describes remnants. The regiments identify the parent units and their original structure."});
  set("30 April","Army Group E · Yugoslavia","daa");
  unit(22,{volks:true,battalions:3,fusilierBn:false,recon:122,source2:tessin(4,187),
    note:"The Volksgrenadier designation dates to March. The April return still lists three battalions in each regiment."});
  add(41,seq(1230),141,141,{source2:tessin(5,105),source3:survey(137),
    note:"After withdrawal from Greece the former fortress division reorganized near Slavonski Brod with Regiments 1230–1232 and a füsilier battalion from Rhodes."});
  unit(181,{reg:[334,359,363],battalions:[2,3,2],note:"The army return identifies III/359 as a Turkestan battalion."});
  unit(237);

  // The December directive explicitly exempted the Norwegian coastal units.
  const coast={newType:false,type45:false,static43:true,recon:false,field:false,heavy:false,battalions:3,source3:survey(133)};
  set("January","20th Mountain Army · Norway","aac");
  unit(210,{...coast,...noSupport,signalCompany:true,signal:210,source2:tessin(8,55),
    reg:["Lofoten Fortress Brigade","859th Fortress Infantry Regiment"],battalions:4,
    bnNames:[["III/501 (L)","646","650","662"],["661","663","664","665"]]});
  unit(230,{...coast,...singleArt,reg:[349,"859th Fortress Infantry Regiment"],battalions:[3,1],bnNames:[null,["653"]],
    at:false,pioneerCompany:true,signalCompany:true,source2:tessin(8,150),
    note:"In the January return the 859th staff has two companies and Fortress Battalion 653. A separate grouping also appears under the number 859 with the 210th."});
  unit(270,{...coast,...singleArt,reg:[341,"501st Luftwaffe Fortress Infantry Regiment"],battalions:[3,2],atCompany:true,pioneerCompany:true,signalCompany:true});
  unit(274,{...coast,fortressBns:[647,656],at:false,pioneer:false,signal:false});
  unit(280,{...coast,...noSupport,signal:280,signalCompany:true,fortressBns:[666,655,645,"A",1013,658],
    note:"A coastal headquarters directing detached battalions in the Bergen sector."});
  unit(295,{...coast,atCompany:true,battalions:[3,3,2],fortressBns:[641],
    note:"First Battalion 518 was with Regiment 516 and Second Battalion 518 with Regiment 517."});
  unit(702,{...coast,...singleArt,at:false,pioneerCompany:true,signalCompany:true,fortressBns:[654],source2:tessin(12,306),
    note:"The army later designated Regiment 772 as a third regiment. The April entry records only its staff and two support companies."});
  unit(199,{...coast,reg:[345,357,"856th Fortress Infantry Regiment"],battalions:[3,3,4],bnNames:[null,null,["649","1014","651","652"]],
    source2:tessin(7,301)});
  set("April","Brandenburg · Havel sector",tessin(7,301));
  unit(199,{id:"199re",title:"199th Infantry Division (reorganized)",reg:[345,357,373],batteries:2,heavy:false,
    related:["199id"],source2:naf("cae"),note:"For the move from Norway to Brandenburg, Regiment 373 joined the rebuilt field division."});

  // Western armies. Prefer a return made before a division was reduced
  // to a few detachments. The late reconstructions have separate records.
  set("1 February","OB West · western front","bwa");
  list([9,79,257,26,560,18,62,212,276,352,59,176,183,340,353,47,246,363,198,36,559,189,16,180,190]);
  unit(85,{reg:[1053,1054],battalions:3,source3:tessin(6,93),note:"The proposed third regiment, 1064, appears in the field post register only in the later Potsdam reorganization."});
  unit(89,{reg:[1055,1056,1063],source2:tessin(6,118),source3:naf("cae")});
  unit(84,{reg:[1051,1052,1062],source2:tessin(6,88),note:"The third regiment received the number 1062 in December."});
  unit(346,{from:"346re",source3:tessin(9,250),note:"The division rebuilt in the Netherlands with Regiment 1018 from the 70th. The army later transferred Regiment 857 to the 344th."});
  set("1 March","Army Group B · OB West","cba");
  list([12,338,272,277,167,326]);
  set("4 March","Army Group G · OB West","caa");
  list([159,19,256]);
  unit(347,{reg:[860,861,880],source2:tessin(9,254),note:"The March return lists three regiments. A May chart uses Volksgrenadier, but Tessin could not confirm a separate conversion."});
  unit(416,{reg:[712,713,774],...company,source2:tessin(10,138),source3:tessin(10,139),
    note:"The original Eastern regiment remained in Denmark. The divisional account numbers its German replacement 774 after 29 December, while the March return retains 714."});
  unit(719,{reg:[723,743,766],art:1719,heavy:false,source2:tessin(12,200),note:"The three-regiment division in the Saar preceded the new formation on the Upper Rhine."});
  set("12 April","Northern Germany · OB Northwest","dbg");
  unit(245,{wave:33,source2:survey(135),note:"The staff and support units remained at the front while infantry replacements assembled. The April return identifies only remnants."});
  unit(361,{wave:33,source2:tessin(9,303),source3:survey(135),source4:naf("cae"),related:["476id"],
    note:"Field listings retained 951, 952 and 953. Tessin identifies the replacement formations as 416 and 536 and notes that the field post register does not record their renumbering."});
  set("12 April","Western garrisons · Naval High Command West","dbi");
  unit(319,{...coast,higher:"Channel Islands · Naval High Command West",source2:tessin(9,144)});
  unit(226,{reg:[1040,1042],higher:"Dunkirk · Naval High Command West",source2:tessin(8,134),
    note:"Regiment 1041 was lost at Calais in 1944. The remaining force held Dunkirk as a battle group."});
  unit(265,{...coast,higher:"Lorient · XXV Corps",source2:tessin(8,290),
    note:"The April return identifies remnants at Lorient. The diagram gives their parent regiments and does not imply that all battalions were still present."});
  set("7 April","19th Army · Upper Rhine","dbn");
  add(106,[113,239,240],107,106,{wave:33,source2:survey(135),source3:naf("cae"),
    note:"The army had planned a 706th Division here. The order of 24 March used the number 106 instead."});
  set("12 April","Army Group G · southern Germany","dbi");
  unit(553,{wave:33,source2:survey(135),source3:naf("cae"),note:"The division rebuilt at Pforzheim after fighting in northern Alsace."});
  set("14 April","19th Army · Upper Rhine",survey(141));
  unit(716,{wave:33,reg:[706,726,736],art:1716,batteries:2,heavy:false,...company,source2:tessin(12,193),
    note:"The army combined the surviving staff with training troops. The return lists a füsilier company and only two artillery battalions."});
  unit(719,{id:"719re",title:"719th Infantry Division (re-formed)",reg:[723,743,766],battalions:[2,2,1],
    art:1719,heavy:false,source2:tessin(12,200),source3:tessin(14,200),related:["719id","nr405"],
    note:"Staff 405 supplied the new headquarters. The formation table retains Regiment 743, which the divisional entry prints as 734. II/766 did not form."});

  // Re-formation programme, conversions of training formations and reserve
  // divisions. A transfer to the field army did not guarantee a full complement.
  set("January","Colmar pocket · 19th Army",tessin(12,170));
  unit(708,{...company,source2:tessin(12,169),related:["106id","352re","719re"],
    note:"The division broke up on 3 February. Its surviving staffs and artillery helped rebuild three divisions on the Upper Rhine."});
  set("14 April","Upper Rhine · reorganization",survey(141));
  unit(352,{id:"352re",title:"352nd Volksgrenadier Division (re-formed)",related:["352vg","708vg"],source2:tessin(12,170),
    note:"The 805th headquarters and Upper Rhine regiments supplied the framework. Former battalions II and III of Artillery Regiment 658 became I and II of the new artillery regiment."});
  set("26 March","Döllersheim · Military District XVII","cae");
  unit(48,{wave:33,source2:tessin(5,159),source3:survey(134),
    note:"The army rescinded its Volksgrenadier order on 19 January. Only a battle group of the rebuilding infantry division reached combat north of Vienna."});
  set("26 March","Denmark · reconstruction","cae");
  unit(264,{wave:33,source2:tessin(8,286),source3:survey(135),
    note:"The chart shows the ordered field organization after the loss at Knin. Only part of the old division had assembled by 7 May."});
  set("12 April","Army Group Centre","dbb");
  add(153,seq(715),453,153,{title:"153rd Grenadier Division",german:"153. Grenadier-Division",related:["153fad"],source2:tessin(7,98),
    source3:survey(137),battalions:3,batteries:1,heavy:false,field:false,
    note:"The army converted the field training division in February. The field post register identifies only I/453 of the artillery."});
  add(154,seq(562),1054,1054,{...singleArt,batteriesPerBattalion:4,recon:false,field:false,related:["154fad"],source2:tessin(7,102),
    extra:["Heavy Battalion 1054"],note:"The conversion retained the former training battalions. The divisional history gives 562, 563 and 564 for the regiments, with Antitank Battalion 1054 added in March."});
  add(158,["1316th Jäger Regiment",1317,1318],1458,1458,{source2:tessin(7,122),related:["158fad"],
    note:"The 158th dropped the field training title in April. The first regiment retained its Jäger designation."});
  set("12 April","Army Group C · northern Italy","dbj");
  add(155,seq(1227),155,155,{...singleArt,signal:630,field:false,related:["155fad"],source2:tessin(7,104),
    source3:tessin(7,105),source4:naf("cad"),note:"The division retained its organization on 11 February. The army group still described it as forming in April."});
  set("15 April","Eberswalde · Army Group Vistula",tessin(7,111));
  add(156,seq(1313),1456,1456,{battalions:3,related:["156fad"],source2:naf("dbc"),
    note:"Raised for field training in March and listed as the 156th Infantry Division by 15 April."});
  set("9 March","Armed Forces Commander Denmark",survey(137));
  add(160,seq(657),1060,1060,{source2:tessin(7,131),related:["160res"],...company,battalions:3,batteries:2,heavy:false,field:false,
    note:"Reserve Regiments 58, 225 and 290 became Regiments 657–659. The division remained in Denmark."});
  add(166,seq(660),1066,1066,{source2:tessin(7,160),related:["166res"],battalions:[3,2,3],heavy:false,field:false,recon:false,
    note:"The three regiments came from Reserve Regiments 6, 69 and 86. The field post register recorded the change in April."});
  set("1 April","Slovakia · Army Group South",tessin(7,226));
  add(182,seq(663),1082,1082,{source2:survey(137),related:["182res"],...singleArt,...noSupport,
    note:"Reserve Regiments 79, 112 and 342 became Regiments 663–665. The division history lists only the first artillery battalion."});
  set("March","Military District VI · Lower Rhine",survey(137));
  add(476,[416,536],false,false,{...noSupport,battalions:0,related:["nr476","361vg"],source2:tessin(10,270),source3:tessin(9,303),
    title:"476th Infantry Division (provisional)",german:"476. Infanterie-Division",
    note:"The overview assigns these two regiments to the 476th. The detailed entries describe a training division and the use of both regiments to rebuild the 361st. Only the provisional regimental designations appear here."});

  // Dutch coast deception designations. No evidence of full battalions
  // under the assumed regimental titles, so suppress the generic establishment.
  for(const [n,reg,v,p,sector,note] of [
    [63,[160,492,625],5,263,"Dutch coast","Staff von Alvensleben directed Naval Training Detachments 14, 16 and 24."],
    [219,[177,493,604],8,105,"Den Helder","The labels covered Georgian Battalion 822, North Caucasian Battalion 803 and naval personnel."],
    [249,[197,623,709],8,219,"Hoek van Holland","The sector headquarters and elements of Parachute Regiment 31 used these titles."],
    [703,[219,495,579],12,157,"IJmuiden","The designations concealed Naval Training Detachments 10 and 24 and Turkestan Battalion 787."]
  ]) {
    set("22 March",sector+" · Netherlands",tessin(v,p));
    add(n,reg,false,false,{...noSupport,type45:false,newType:false,battalions:0,coverOnly:true,source2:survey(n===63?138:139),
      title:ordinal(n)+" Infantry Division (cover designation)",german:n+". Infanterie-Division (Tarnbezeichnung)",
      note:note+" These were cover names for coastal forces. There is no record of a corresponding divisional reorganization."});
  }
  // Emergency and named formations. Dates identify orders or assembly
  // returns where no fully deployed roster existed.
  set("8 March","Military District X · Wesel",tessin(9,164));
  add(324,[588,589],324,324,{source2:survey(139),title:"324th Infantry Division Hamburg",german:"Infanterie-Division Hamburg",
    batteries:2,heavy:false,field:false,note:"The division formed in four days. Front-line formations absorbed the units as they arrived at Wesel on 10 March."});
  set("9 March","Denmark · formation",survey(139));
  add(325,seq(590),325,325,{title:"325th Infantry Division Jütland",german:"325. Infanterie-Division Jütland",
    source2:tessin(9,166),battalions:3,batteries:2,heavy:false,field:false,recon:false,atCompany:true,pioneerCompany:true,signalCompany:true,
    note:"The formation drew on convalescent units at Aalborg. Tessin questions whether the division listed on the Weser in April was this same formation."});
  add(328,seq(593),328,328,{title:"328th Infantry Division Seeland",german:"328. Infanterie-Division Seeland",
    source:survey(140),source2:tessin(9,178),battalions:3,batteries:2,heavy:false,...noSupport,
    note:"The orders specified three battalions per regiment. Assembly on Zealand remained incomplete at the end of the war."});
  for (const [id,name,short,date,p,related,note] of [
    ["dresden","Dresden","DRE","7 March",63,["6re"],"The army used this formation to rebuild the 6th in Silesia on 10 March."],
    ["hannover","Hannover","HAN","7 March",122,["547vg","712id"],"The two regiments provided the framework for Regiments 1091 and 1092 of the 547th."],
    ["donau","Donau","DON","March",63,["26vg"],"The two regiments formed in Austria and Bavaria. The 26th Volksgrenadier and 413th divisions absorbed their personnel."]
  ]) {
    set(date,"Replacement Army · 34th wave",tessin(14,p));
    add(0,[1,2].map(i=>name+" Grenadier Regiment "+i),name,false,{
      id,short,shadow:true,wave:34,title:"Infantry Division "+name+" (Shadow)",german:"Infanterie-Division "+name+" (Schatten-Division)",
      source2:survey(139),related,note,...singleArt,...noSupport,pioneer:name,pioneerCompany:true});
  }

  function named(id,name,short,date,area,p,related,note,opts={}) {
    set(date,area,tessin(14,p));
    const regs=seq(1).map(i=>name+" Grenadier Regiment "+i);
    add(0,regs,"Artillery Regiment "+name,"Supply Regiment "+name,{
      id,short,title:"Infantry Division "+name,german:"Infanterie-Division "+name,wave:35,
      field:false,fusilierBn:"Füsilier Battalion "+name,pioneer:"Pioneer Battalion "+name,
      signal:"Signals Battalion "+name,at:"Antitank Battalion "+name,
      batteries:2,heavy:"IV/"+short,artCodes:["II/"+short,"III/"+short,"IV/"+short],
      source2:survey(140),related,note,...opts});
  }
  named("potsdam","Potsdam","POT","4 April","Döberitz · 35th wave",209,["85id"],
    "The 85th headquarters and the cadres of Regiments 1053, 1054 and 1064 supplied the three new regiments. The army renamed the division on 4 April.",
    {source3:tessin(14,210)});
  named("scharnhorst","Scharnhorst","SCH","April","Dessau · 35th wave",234,["167vg","340vg","potsdam"],
    "Cadres from the 340th and possibly the 167th joined personnel from schools and replacement units. Artillery Corps 412 provided battalions II and IV.",
    {batteries:1,artCodes:["II/SCH","IV/SCH"],source3:"https://www.lexikon-der-wehrmacht.de/Gliederungen/Infanteriedivisionen/IDScharnhosrt-R.htm"});
  named("hutten","Ulrich von Hutten","UVH","April","Wittenberg · 35th wave",254,["18vg","56id","190id"],
    "The three field regiments drew on army schools and replacement units. The artillery received battalions from Volks Artillery Corps 411 and 412.",
    {source2:survey(141)});
  named("schlageter","Schlageter","SLG","April","Munsterlager · 1st RAD Division",234,["299id"],
    "The former 299th staff and Reich Labour Service personnel formed the division. Each of its three artillery battalions had two batteries.",
    {source3:tessin(14,235),batteryCounts:[2,2,2]});
  named("jahn","Friedrich Ludwig Jahn","FLJ","April","Jüterbog · 2nd RAD Division",88,["251id"],
    "The 251st provided the cadre. The new division had three regiments of two battalions and artillery battalions II, III and IV.",
    {batteryCounts:[3,3,3]});
  named("koerner","Theodor Körner","TK","4 April","Döberitz · 3rd RAD Division",247,["215id"],
    "The division drew on the 215th staff and Reich Labour Service personnel. Tessin identifies only the artillery headquarters and Battalion V of Corps 411.",
    {source3:tessin(14,248),heavy:false,batteries:1,artCodes:["V/411"],signal:"Theodor Körner",signalCompany:true});
  named("guestrow","Güstrow","GÜS","29 April","Mecklenburg · 4th RAD Division",107,["340vg"],
    "This formation never became operational. The detailed entry lists three projected regiments but only the staff and first company of several support units.",
    {wave:0,source2:survey(141),artCodes:["I/GÜS","II/GÜS","III/GÜS","IV/GÜS"],batteries:3,
      field:"Field Replacement Battalion Güstrow",fusilierBn:false,fusilierCompany:true,atCompany:true,at:"Güstrow",signalCompany:true,signal:"Güstrow"});
  set("24 April","Burg · 12th Army",tessin(14,89));
  add(0,["First regiment","Second regiment"],false,false,{id:"schill",short:"FVS",title:"Infantry Division Ferdinand von Schill",
    german:"Infanterie-Division Ferdinand von Schill",source2:survey(141),...noSupport,battalions:0,
    note:"The assault gun school at Burg formed two regiments. The army also called the formation Brigade Burg. The divisional entry supplies no battalion numbers."});
  window.DEInfantry45=rows;
})();
