"use strict";
// Heer infantry, 1944. Each row represents one dated organization.
// Keep the earlier regiment numbers and the later re-formations on separate cards.
(() => {
  const rows=[],line=new Map();
  const lex=n=>"https://www.lexikon-der-wehrmacht.de/Gliederungen/Infanteriedivisionen/"+n+"ID-R.htm";
  const tessin=(v,p)=>"https://www.bundesarchiv.de/assets/bundesarchiv/de/Downloads/Tessin/Bd_"+v+"_ocr.pdf#page="+p;
  const overview=p=>tessin(1,p);
  const neptune=n=>"http://niehorster.org/011_germany/44-oob/44-06-01_neptune/divisons/div_"+String(n).padStart(3,"0")+".html";
  const ordinal=n=>n+([11,12,13].includes(n%100)?"th":({1:"st",2:"nd",3:"rd"}[n%10]||"th"));
  const seq=(n,count=3)=>Array.from({length:count},(_,i)=>n+i);
  const fus=n=>ordinal(n)+" Füsilier Regiment";
  const waveByNumber={};
  for (const [wave,numbers] of Object.entries({
    1:[1,6,7,9,11,12,15,17,21,22,24,26,30,31,32,34,35,44,45,46,50,72],
    2:[56,57,58,61,62,68,69,71,73,75,76,78,79],3:[205,206,208,211,212,214,215,218,225,227,246],
    4:[251,252,253,254,256,257,258,260,263,267,269],5:[93,94,95,96,98],6:[81,82,83,87,88],
    7:[161,163,167,168,169,170,181,183,196,197,198,199],8:[290,291,292,294,295,296,297,299],
    11:[121,122,123,125,126,129,131,132,134],12:[102,106,110,111],13:[302,304,305,306,319,320],
    14:[335,336,337,340,342],15:[702,707,708,709,710,711,712,715,716,719],17:[329,331],
    18:[383,384,387,389],19:[370,371,376],20:[65],21:[349,352,353,357,359,361,362,363,367],
    22:[271,272,275,276,277,278]
  })) for (const n of numbers) waveByNumber[n]=Number(wave);

  let context={};
  function set(date,higher,source2,opts={}) {
    context={date:date+" 1944",higher,source2,...opts};
  }
  function infantry(n,reg,art=n,svc=art,opts={}) {
    const d={id:n+"id",n,type:"inf",grenadier:true,reg,art,svc,heavy:art?"IV/"+art:false,
      battalions:2,newType:true,fusilierBn:true,field:svc,source:lex(n),...context,...opts};
    if(!d.wave&&waveByNumber[n]) d.wave=waveByNumber[n];
    if(d.fusilierCompany||d.recon===false) d.fusilierBn=false;
    if(!d.art) d.heavy=false;
    if(d.id===n+"id") line.set(n,d);
    rows.push(d);
    return d;
  }
  const group=n=>"Division Group "+n;
  const groupNote=(n,r)=>"Division Group "+n+" served as the third regiment. The army subsequently redesignated it Grenadier Regiment "+r+".";
  const withGroup=(n,r)=>({source3:overview(122),note:groupNote(n,r)});
  const centre=(army,page=118)=>set("20 June",army+" · Army Group Centre",overview(page));
  centre("3rd Panzer Army");
  infantry(246,[352,404,689]);
  infantry(206,[301,312,413]);
  infantry(197,[332,347,group(52)],229,229,{regGroups:[null,null,[163,181]]});
  infantry(95,[278,279,280],195,195,{related:["korpsh"],source3:overview(121),
    note:"The June organization preceded the loss of the division at Vitebsk. Korps-Abteilung H took its number in September."});
  infantry(299,seq(528),299,299,{related:["korpsg"],source3:overview(121),
    note:"Korps-Abteilung G restored the number and the three regimental designations in September."});
  infantry(256,[456,476,481]);
  infantry(252,[7,461,472]);
  infantry(14,[11,53,101],14,14,{note:"The division was in army reserve at the start of the Soviet summer offensive."});

  centre("4th Army");
  infantry(78,[14,195,215].map(n=>ordinal(n)+" Assault Regiment"),178,178,{
    title:"78th Assault Division",german:"78. Sturm-Division",assault:true,
    extra:["Mortar Battalion 5","Assault Gun Battalion 189","Army Flak Battalion 293"],
    note:"The assault division at Orsha preceded the new formation raised in Germany in July."});
  infantry(260,[460,470,480]);
  infantry(110,[254,255,group(321)],120,110);
  infantry(337,[313,688,group(113)]);
  infantry(12,[fus(27),48,89]);
  infantry(31,[12,17,82]);
  infantry(267,[467,487,497]);
  infantry(57,[164,199,217],157);
  centre("9th Army");
  infantry(134,[439,445,446]);
  infantry(707,[727,747],657,707,{newType:false,battalions:3,recon:false,at:false,field:false,
    artKind:"battalion",heavy:false,pioneerCompany:true,signalCompany:true});
  infantry(296,seq(519));
  infantry(6,[18,37,58],6,6,{heavy:"I/42",source3:tessin(3,25)});
  infantry(383,seq(531));
  infantry(45,[130,133,135],98,45,{pioneer:81,field:98,source3:tessin(5,135)});
  infantry(36,[87,118,group(268)],268,36,{regGroups:[null,null,[488,499]]});
  infantry(35,[fus(34),109,111]);
  infantry(129,[427,428,430],129,129,{source3:tessin(6,338),
    note:"The divisional history identifies the third regiment as 430. In April it received two battalions from Regiment 566."});
  infantry(292,seq(507));
  infantry(102,[84,232,group(216)],104,102,withGroup(216,216));
  centre("2nd Army",119);
  infantry(7,[19,61,62]);
  infantry(211,[306,317,365],211,211,{heavy:"IV/220"});

  set("20 June","4th Panzer Army · Army Group North Ukraine",overview(119));
  infantry(26,[fus(39),77,78]);
  infantry(340,[694,695,769]);
  infantry(342,[697,698,group(330)],342,342,withGroup(330,554));
  infantry(131,[431,432,434]);
  infantry(253,[453,464],253,253,{battalions:3,note:"The army restored a third regiment, Grenadier Regiment 473, later in the year."});
  infantry(214,[355,367,568]);
  infantry(72,[105,124,266],172,72);
  infantry(88,[245,248,group(112)],188,188,{...withGroup(112,110),related:["korpsb"]});
  infantry(291,seq(504));
  set("20 June","1st Panzer Army · Army Group North Ukraine",overview(119));
  infantry(349,seq(911));
  infantry(357,seq(944));
  infantry(96,[283,284,287],196);
  infantry(359,seq(947));
  infantry(75,[172,fus(202),222],175);
  infantry(371,seq(669));
  infantry(254,[454,484,group(82)],254,254,{...withGroup(82,474),related:["82id"]});
  infantry(208,[309,337,338]);
  infantry(1,[1,fus(22),43],1,1,{source3:tessin(2,33),heavy:"I/37",battalionIds:[[1,2],[1,2],[1,3]],
    note:"The June roster had six infantry battalions. Regiment 43 retained I and III. The army restored third battalions in September."});
  infantry(1,[1,fus(22),43],1,1,{id:"1re",title:"1st Infantry Division (nine battalions)",german:"1. Infanterie-Division",
    source2:tessin(2,33),source3:tessin(2,34),date:"November 1944",higher:"XXVI Corps · 3rd Panzer Army · East Prussia",
    heavy:"I/37",battalions:3,related:["1id"],note:"The division rebuilt in East Prussia with three battalions in each regiment. Artillery Regiment 1 retained the heavy battalion I/37."});
  infantry(168,[417,442,group(223)],248,248,withGroup(223,385));
  infantry(367,seq(974));
  set("20 June","Hungarian 1st Army · Army Group North Ukraine",overview(120));
  infantry(68,[169,188,196],168);
  set("20 June","8th Army · Army Group South Ukraine",overview(120));
  infantry(46,[42,72,97],114,46);
  infantry(76,[178,203,fus(230)],176);
  infantry(79,[208,212,226],179);
  infantry(376,[315,672,673],376,376,{related:["167id"]});
  set("20 June","6th Army · Army Group South Ukraine",overview(120));
  infantry(370,seq(666));
  infantry(106,[239,240,group(39)],107,106,withGroup(39,113));
  infantry(258,[478,479,group(387)],258,258,{...withGroup(387,542),related:["387id"]});
  infantry(282,seq(848));
  infantry(335,seq(682));
  infantry(294,[513,514,group(336)],294,294,{...withGroup(336,685),related:["336id"]});
  infantry(17,[21,55,95]);
  infantry(320,seq(585));
  infantry(384,seq(534));
  infantry(302,[570,572,group(125)],302,302,{...withGroup(125,420),related:["125id"]});
  infantry(257,[457,466,477]);
  infantry(15,[81,88,106]);
  infantry(306,[549,579,580]);
  infantry(9,[36,57,116]);
  infantry(304,seq(573));

  // Breakups and re-formations on the eastern front.
  set("January","8th Army · Army Group South",tessin(7,163));
  infantry(167,[315,331,339],238,238,{note:"The division disbanded on 1 February. Its surviving troops formed Division Group 167."});
  set("January","6th Army · Army Group A",tessin(6,310));
  infantry(123,[415,416,418],123,123,{related:["korpsf"],note:"The division disbanded on 1 March. Division Group 123 joined Korps-Abteilung F."});
  infantry(125,[419,420,421],125,125,{source2:tessin(6,319),note:"After the fighting at Nikopol, the survivors formed Division Group 125."});
  infantry(387,[525,537,542],387,387,{source2:tessin(10,57),higher:"Southern sector · Eastern Front",
    note:"On 13 March the division disbanded. Its surviving infantry became Division Group 387."});
  infantry(62,[179,354,group(38)],162,162,{id:"62early",title:"62nd Infantry Division (before merger)",german:"62. Infanterie-Division",
    source2:tessin(5,257),related:["korpsf","62id"],higher:"LVII Panzer Corps · 6th Army · Kryvyi Rih",regGroups:[null,null,[108,112]],
    fusilierBn:162,artCodes:["I/162","II/138","III/162","IV/162"],note:"Division Group 38 occupied the third regimental position before the 13 March merger with the 123rd."});
  infantry(82,[158,166,168],182,182,{source2:tessin(6,74),higher:"Army Group South",
    note:"This chart precedes the spring losses. The army dissolved the formation in May after portions had joined the 254th."});
  set("April","17th Army · Crimea",tessin(6,243));
  infantry(73,[170,186,213],173,173,{id:"73crimea",title:"73rd Infantry Division (Crimea)",german:"73. Infanterie-Division",
    source2:overview(116),source3:tessin(6,26),related:["73id"],note:"The Crimean organization included Regiment 213. Regiment 70 replaced it when the division re-formed."});
  infantry(98,[282,289,290],198,198,{id:"98crimea",title:"98th Infantry Division (Crimea)",german:"98. Infanterie-Division",
    source2:overview(117),source3:tessin(6,164),related:["98id"],note:"Field Training Regiment 615 joined in March and took the number 289. The division lost Regiment 282 in the Crimea."});
  infantry(111,[50,70,117],117,111,{related:["226id","161id"],note:"After the loss of Sevastopol in May, the army reused the division staff to form the 226th."});
  infantry(336,[685,686,687],336,336,{source2:tessin(9,211),note:"The chart shows the parent regiments. The Crimean contingent fell at Sevastopol. The mainland contingent went to the 294th."});
  set("June","Reconstruction after the evacuation of Crimea",overview(117));
  infantry(50,seq(121),150);
  infantry(73,[70,170,186],173,173,{related:["111id"],source3:tessin(6,27),higher:"Košice–Miskolc · reconstruction"});
  infantry(98,[117,289,290],198,198,{related:["111id"],source3:tessin(6,164),higher:"Zagreb · reconstruction"});
  set("July","6th Army · Army Group South Ukraine",overview(121));
  infantry(62,[112,179,415],162,162,{related:["korpsf","123id"],source3:tessin(5,257),
    note:"On 20 July Korps-Abteilung F became the 62nd. Its three division groups supplied the regiments shown here."});
  infantry(161,[371,866,50],241,241,{related:["korpsa"],source3:tessin(7,136),
    note:"The divisional account of the 27 July order lists Regiments 371, 866 and 50. Regiment 50 incorporated survivors from the 111th."});
  infantry(183,[311,330,691],219,219,{related:["korpsc"],higher:"4th Panzer Army · Army Group North Ukraine",
    source3:tessin(7,230),note:"Planned reorganization of Korps-Abteilung C. The fighting around Brody overtook the July order."});
  set("September","Army Group Centre",overview(121));
  infantry(56,[171,192,234],156,156,{related:["korpsd"],note:"Division groups and the 761st Grenadier Brigade provided the infantry of the reconstituted division."});
  infantry(251,[184,448,451],251,251,{related:["korpse"],source3:tessin(8,224),note:"The regiment numbers reflect the former Division Groups 86, 137 and 251."});

  const naf=code=>"https://www.generalstaff.org/NAF/Pt_I_1943-1945/944g"+code+".pdf";
  set("June","Army Group North Ukraine · Brody",tessin(9,302));
  infantry(361,seq(951),361,361,{note:"The division lost its original organization in the Brody pocket in July."});
  set("16 September","4th Army · Army Group Centre",naf("iac"));
  infantry(170,[391,399,401],240);
  set("16 September","3rd Panzer Army · Army Group Centre",naf("iac"));
  infantry(69,[157,159,236],169,169,{source3:tessin(5,296)});
  infantry(212,[316,320,423],212,212,{heavy:"IV/216",source3:tessin(8,64)});
  set("16 September","16th Army · Army Group North",naf("iac"));
  infantry(93,[270,272,273],193);
  infantry(81,[161,174,189],181);
  infantry(263,[463,483,485],263,263,{source3:tessin(8,281),note:"Regiment 483 re-formed on 15 May with staff from Regiment 718."});
  infantry(290,seq(501));
  infantry(215,[380,390,435],215,215,{heavy:"IV/225"});
  infantry(205,[335,353,358],205,205,{source3:tessin(8,30),note:"On 30 April the division restored a third regiment, Grenadier Regiment 358."});
  infantry(58,[154,209,220],158);
  infantry(225,[333,376,377],225,225,{source3:tessin(8,129)});
  infantry(389,seq(544),389,389,{source3:tessin(10,64),note:"This chart shows the division after its reconstruction following the Cherkassy fighting."});
  set("16 September","18th Army · Army Group North",naf("iac"));
  infantry(23,[9,67,fus(68)]);
  infantry(24,[31,32,102]);
  infantry(132,seq(436));
  infantry(121,[405,407,408]);
  infantry(329,seq(551));
  infantry(126,[422,424,426],126,126,{source3:tessin(6,325)});
  infantry(122,seq(409));
  infantry(32,[4,94,96]);
  infantry(218,[323,386,397]);
  infantry(83,[251,257,547],183);
  infantry(227,[328,366,412]);
  infantry(21,[3,24,45]);
  infantry(30,[6,fus(26),46]);
  infantry(61,[151,162,176],161);
  infantry(87,[173,185,187],187,187,{higher:"II Corps · Army Detachment Narwa"});
  set("13 October","I Corps · 18th Army · Army Group North",naf("jaa"));
  infantry(11,[2,23,44],11,11,{source3:tessin(3,210)});

  // Coastal commands and field divisions in Finland, Norway and Denmark.
  const staticUnit={newType:false,static43:true,battalions:3,fusilierBn:false,recon:false,field:false,heavy:false};
  const fortress={...staticUnit,at:false,pioneer:false,signalCompany:true};
  const lightArt={artKind:"battalion",batteries:1,batteriesPerBattalion:3,heavy:false};
  const lightCoast={...staticUnit,...lightArt,at:false,pioneerCompany:true,signalCompany:true};
  set("June","XXXVI Mountain Corps · 20th Mountain Army · Finland",tessin(7,148));
  infantry(163,[307,310,324],234,234,{newType:false,battalions:3,fusilierBn:false});
  infantry(169,[378,379,392],230,230,{newType:false,battalions:3,fusilierBn:false,source2:tessin(7,173)});
  infantry(210,[],false,210,{...fortress,higher:"XIX Mountain Corps · 20th Mountain Army · Petsamo",source2:tessin(8,55),
    fortressBns:[661,662,663,664,665],note:"The coastal command employed separate fortress battalions. Their assignments changed as the army withdrew west."});
  set("11 June","XXXIII Corps · Army Norway",naf("fwb"));
  infantry(196,[340,362],233,233,{...staticUnit,source3:overview(121),
    note:"Regiment 345 remained with the 199th. The army transferred the rest of the division from Norway to the eastern front in summer."});
  infantry(295,seq(516));
  infantry(702,[722,742],662,702,lightCoast);
  set("11 June","LXX Corps · Army Norway",naf("fwb"));
  infantry(269,[469,489,490],269,269,{heavy:false,source3:tessin(8,306)});
  infantry(274,[862,865],274,274,{...fortress,signal:false,source3:tessin(8,327)});
  infantry(280,[],false,280,{...fortress,source3:tessin(8,350),fortressBns:[655,657,666],
    note:"The staff at Stavanger controlled army troops by sector. The chart follows the last documented fortress battalion grouping before the move to Bergen in September."});
  set("11 June","LXXI Corps · Army Norway",naf("fwb"));
  infantry(199,[345,357],199,199,{...staticUnit,source3:tessin(7,301)});
  infantry(230,[349,"859th Fortress Grenadier Regiment"],930,930,{...lightCoast,battalions:[3,4],
    bnNames:[null,["651","652","653","659"]],source3:tessin(8,150)});
  infantry(270,[341,"856th Fortress Grenadier Regiment"],270,270,{...lightCoast,at:270,atCompany:true,
    bnNames:[null,["643","648","660"]],source3:tessin(8,311)});
  set("11 June","Denmark · Armed Forces Commander Denmark",naf("fwb"));
  infantry(416,[712,713,"714th Grenadier Regiment (Ost)"],416,416,{...staticUnit,source3:tessin(10,138),
    note:"Regiment 714 grouped Eastern Battalions 603, 653 and 667. The army subsequently designated the regiment Russian."});
  infantry(710,[730,740],650,710,{...lightCoast,higher:"LXX Corps · Army Norway",source3:tessin(12,176)});

  set("4 June","14th Army · Italy",naf("fma"));
  infantry(65,[145,146,147],165);
  infantry(334,[754,755,756],334,334,{battalions:[2,3,3]});
  infantry(362,[954,955,956],362,362,{battalions:[2,3,2],source3:tessin(9,307),related:["92id","362re"],
    note:"Eastern Battalion 556 joined Regiment 955 in March. The June merger with the 92nd replaced the first two regiments."});
  set("4 June","10th Army · Italy",naf("fma"));
  infantry(44,[131,132,"134th Reichsgrenadier Regiment Hoch- und Deutschmeister"],96,44,{battalions:3,
    title:"44th Reichsgrenadier Division Hoch- und Deutschmeister",german:"44. Reichsgrenadier-Division Hoch- und Deutschmeister"});
  infantry(71,[191,194,211],171,171,{battalions:[2,2,3]});
  infantry(94,[267,274,276],194);
  infantry(278,seq(992));
  infantry(305,seq(576));
  set("20 June","Italy · Army Group C",tessin(9,307));
  infantry(362,[956,1059,1060],362,362,{id:"362re",title:"362nd Infantry Division (reorganized)",german:"362. Infanterie-Division",
    at:192,related:["92id","362id"],note:"Regiments 1059 and 1060 and Antitank Battalion 192 came from the disbanded 92nd."});
  set("September","Army Group C · Italy",naf("hma"));
  infantry(34,[80,107,253]);
  infantry(356,seq(869));
  infantry(715,[725,735,1028],671,715,{source3:tessin(12,189),
    note:"The September Army Group C return lists Regiment 1028 separately. Tessin describes the distribution of its troops within the division."});
  infantry(162,[303,314,329],236,936,{title:"162nd Infantry Division (Turkestan)",german:"162. (Turk.) Infanterie-Division",
    source2:tessin(7,142),grenadier:false,battalions:[3,3,2],note:"On 15 August the division added Infantry Regiment 329 with two battalions."});

  set("15 August","Crete · Army Group E",naf("hab"));
  infantry(22,[16,47,65],22,22,{title:"22nd Infantry Division (Air Landing)",german:"22. Infanterie-Division (Luftlande)",
    newType:false,battalions:[3,2,3],recon:122,fusilierBn:false,source3:tessin(4,187),
    note:"Regiment 47 was rebuilding. The August return records two battalions with the second still forming."});
  infantry(41,["938th Fortress Infantry Regiment","965th Fortress Infantry Regiment"],"Army Coastal Artillery Regiment 919",141,{
    ...fortress,battalions:[2,3],bnNames:[["III/999","1008"],["II/999","IV/999","VIII/999"]],fortressBns:[1009,1012],
    batteries:2,artCodes:["819","820"],extra:["Army Flak Battalion 309"],title:"41st Fortress Division",
    german:"41. Festungs-Division",higher:"LXVIII Corps · Greece",source:tessin(5,105),
    note:"The chart follows the fortress regiments and coastal artillery in the divisional history. The August return also records temporary sector attachments."});
  infantry(133,[733,746],619,133,{...fortress,title:"133rd Fortress Division",german:"133. Festungs-Division",
    batteries:2,batteryCounts:[4,3],extra:["Tank Detachment 212","Security Battalion 832","Security Battalion 833","Pioneer Battalion Crete"],
    source:tessin(7,24)});
  set("15 August","XV Mountain Corps · 2nd Panzer Army",naf("hab"));
  infantry(264,seq(891),264,264,staticUnit);
  for (const [n,first] of [[369,369],[373,383],[392,846]]) {
    infantry(n,seq(first,2),n,n,{title:ordinal(n)+" Infantry Division (Croatian)",german:n+". Infanterie-Division (kroat.)",
      higher:(n===369?"V SS":"XV")+" Mountain Corps · 2nd Panzer Army",battalions:3,newType:false,heavy:false,fusilierBn:false});
  }
  set("15 August","XXI Mountain Corps · 2nd Panzer Army",naf("hab"));
  infantry(297,seq(522),297,297,{battalions:[2,3,2],note:"The August return identifies the third battalion of Regiment 523 as Armenian."});
  infantry(181,[fus(334),359,363],222,222,{source3:tessin(7,219),note:"The division re-formed Regiment 363 in January with battalions from the other two regiments."});

  // 6 June western order of battle. Retain the fourth battalions assigned in April.
  function west(n,reg,opts={}) {
    const {art=n,svc=n,...rest}=opts;
    return infantry(n,reg,art,svc,{source3:neptune(n),...rest});
  }
  function coast(n,reg,opts={}) {
    return west(n,reg,{...staticUnit,title:ordinal(n)+" Infantry Division (Static)",
      german:n+". Infanterie-Division (bodengebunden)",...opts});
  }
  set("6 June","Netherlands · OB West",overview(123));
  coast(347,[860,861],{battalions:4,batteries:2,source4:tessin(9,254),
    note:"North Caucasian Battalion 803 and Turkestan Battalion 787 supplied the two fourth battalions."});
  coast(719,[723,743],{art:1719,battalions:4,source4:tessin(12,200),
    note:"The fourth battalions came from Volga Tatar Battalion 826 and Armenian Battalion 812."});
  set("6 June","15th Army · OB West",overview(123));
  coast(712,[732,745],{art:1712,recon:true,fusilierBn:true,source4:tessin(12,182)});
  for(const [n,reg,origin,p] of [[47,[103,104,115],156,152],[48,seq(126),171,159],[49,seq(148),191,166]]) {
    coast(n,reg,{art:100+n,svc:100+n,battalions:2,recon:true,fusilierBn:true,atCompany:true,
      source4:tessin(5,p),related:[origin+"res"],note:"The army converted the "+ordinal(origin)+" Reserve Division to a static infantry division in February."+
      (n===48?" The December Volksgrenadier conversion order was cancelled.":"")});
  }
  infantry(363,seq(957),363,363,{higher:"Denmark · earmarked for OB West",source3:tessin(9,310),source4:tessin(9,311),heavy:false});
  west(331,seq(557));
  west(326,seq(751));
  coast(344,[854,855],{recon:true,fusilierBn:true,source4:tessin(9,243),note:"Cossack Battalions 624 and 625 provided the new third battalions in April."});
  coast(348,[863,864],{source4:tessin(9,258),note:"Armenian Battalion 813 replaced a detached battalion in April."});
  coast(245,seq(935),{at:false,source4:tessin(8,205)});
  coast(711,[731,744],{art:1711,source4:tessin(12,179)});
  west(346,[857,858],{...staticUnit,source4:tessin(9,250)});
  infantry(346,[857,858,1018],346,346,{id:"346re",title:"346th Infantry Division (reorganized)",german:"346. Infanterie-Division",
    higher:"Netherlands · OB West",date:"December 1944",source2:tessin(9,250),source3:overview(125),related:["346id","70id","344id","331id"],
    note:"The army rebuilt Regiment 857 from personnel of the 344th and 331st, retained Regiment 858 and transferred Regiment 1018 from the 70th."});
  set("6 June","7th Army · OB West",overview(124),{source4:naf("faf")});
  coast(716,[726,736],{art:1716,battalions:4,source4:tessin(12,192),
    note:"The army assigned Eastern Battalions 439 and 642 to the two regiments in April as their fourth battalions."});
  west(352,seq(914));
  west(353,seq(941));
  coast(243,seq(920),{source4:tessin(8,198)});
  coast(709,[729,739,919],{art:1709,battalions:[4,4,3],source4:tessin(12,173),
    note:"Regiment 919 transferred from the 242nd. Eastern battalions supplemented the other two regiments."});
  coast(266,[897,899],{at:false,source4:tessin(8,293),related:["343id"]});
  coast(343,[851,852,898],{battalions:[2,3,3],battalionIds:[[1,2],[1,2,4],[1,2,4]],source4:tessin(9,240),
    note:"Regiment 898 came from the 266th. The two additional Eastern battalions retained the designation IV."});
  west(275,seq(983));
  coast(319,seq(582),{higher:"Channel Islands · 7th Army",source4:tessin(9,144)});
  coast(265,seq(894));
  set("6 June","1st Army · OB West",overview(124));
  coast(708,[728,748,"360th Cossack Fortress Grenadier Regiment"],{art:1708,battalions:2,recon:true,fusilierBn:true,source4:tessin(12,169),
    note:"Regiment 360 comprised Cossack Battalions 622 and 623. The June divisional history includes it alongside the two numbered grenadier regiments."});
  west(276,seq(986));
  set("6 June","19th Army · OB West",overview(124));
  west(271,seq(977));
  west(272,seq(980));
  west(277,seq(989));
  coast(244,seq(932),{battalions:[4,3,4],source4:tessin(8,202),
    note:"Eastern Battalions 666 and 681 became the fourth battalions in Regiments 932 and 934."});
  coast(242,[765,917,918],{battalions:4,source2:overview(125),source4:tessin(8,194),
    note:"The three attached Eastern battalions appear as fourth battalions in the divisional roster."});
  coast(338,seq(757),{source4:tessin(9,220)});
  infantry(198,[305,308,326],235,235,{source2:overview(116),date:"July 1944",higher:"Southern France · 19th Army"});

  // The 25th wave retained two three-battalion regiments.
  const wave25=[
    [77,1049,48,"7th Army · Normandy"],[84,1051,87,"15th Army · France"],[85,1053,92,"15th Army · France"],
    [89,1055,117,"LXX Corps · Army Norway"],[91,1057,129,"7th Army · Cotentin"],[92,1059,134,"14th Army · Italy"]
  ];
  for(const [n,first,p,higher] of wave25) {
    set(n===89?"11 June":n===92?"4 June":"6 June",higher,overview(115));
    infantry(n,seq(first,2),100+n,100+n,{wave:25,newType:false,battalions:3,atCompany:true,
      batteries:2,heavy:"III/"+(100+n),batteryCounts:[2,2,3],recon:n===91||n===92,field:false,
      source3:tessin(6,p),source4:n===89?naf("fwb"):n===92?naf("fma"):neptune(n),
      ...(n===91?{title:"91st Infantry Division (Air Landing)",german:"91. (Luftlande-)Infanterie-Division",
        note:"The two grenadier regiments were organized for air transport. The first two artillery battalions used mountain guns."}:{}),
      ...(n===92?{fusilierBn:192,note:"The army merged the 92nd into the 362nd on 20 June."}:{})});
  }
  set("August","15th Army · Scheldt estuary",tessin(5,302));
  infantry(70,seq(1018),170,170,{heavy:false,related:["165res"],source3:overview(115),
    note:"The 165th Reserve Division headquarters took charge of six security battalions whose men required a special diet."});
  for (const [n,first,art,v,p,higher] of [
    [59,1034,159,5,236,"Groß Born"],[64,1037,164,5,268,"Wahn"],[226,1040,226,8,134,"Neuhammer"],
    [232,1043,232,8,159,"Wildflecken"],[237,1046,237,8,177,"Milowitz"]
  ]) {
    set("July",higher+" · formation for "+(n<232?"the western front":"Italy"),overview(116));
    infantry(n,seq(first),art,art,{wave:27,atCompany:true,heavy:false,source3:tessin(v,p),recon:n!==226,field:false,
      ...(n===226?{note:"The division split between Calais and Dunkirk. Regiment 1041 fought at Calais."}:{})});
  }
  set("November","Lower Rhine · OB West",overview(131));
  infantry(176,seq(1218),1176,1176,{source3:tessin(7,198),related:["nr176","49id"]});
  infantry(180,seq(1221),880,1180,{source3:tessin(7,216),related:["nr180"],signalCompany:true,heavy:false,field:false});
  infantry(190,seq(1224),890,1190,{source3:tessin(7,264),related:["nr190"]});
  infantry(148,[281,285,286],1048,1048,{higher:"Liguria · Italy",source3:tessin(7,78),related:["148res"]});
  set("October","Army Group G · OB West",overview(131));
  infantry(159,seq(1209),1059,1059,{source3:tessin(7,126),related:["159res"],fusilierCompany:true});
  infantry(189,seq(1212),1089,1089,{source3:tessin(7,258),related:["189res"],fusilierBn:1089});
  infantry(462,seq(1215),1462,1462,{source3:tessin(10,237),higher:"Metz · 1st Army",date:"19 October 1944",fusilierCompany:true,
    note:"Regiments Stössel and Wagner became 1215 and 1216. The field post register does not confirm Regiment 1217 or the artillery regiment."});
  set("November","XXVI Corps · 4th Army · Army Group Centre",tessin(8,21));
  infantry(203,[608,613,930],false,203,{source3:overview(131),related:["203sich"],
    note:"The former security regiments supplied the three grenadier regiments. The divisional listing gives no organic artillery regiment."});
  set("17 December","Memel · 3rd Panzer Army",tessin(9,26));
  infantry(286,[926,927,931],286,286,{at:false,pioneer:false,recon:false,batteries:2,batteryCounts:[3,3,2],
    related:["286sich"],note:"The army never completed this conversion from the 286th Security Division. The order lists Regiment 926, which the field post register does not confirm. Artillery battalions I, II and IV appear in the divisional history."});

  // Record both titles where the field organization changed from a Sperr-
  // or Grenadier-Division to a Volksgrenadier-Division. The temporary numbers
  // of the 32nd wave describe assembly cadres, never extra deployed divisions.
  function grenadier(n,reg,art,svc,wave,opts={}) {
    return infantry(n,reg,art,svc,{id:n+"gd",wave,barrier:wave===29,fusilierCompany:true,
      title:ordinal(n)+" Grenadier Division",german:n+". Grenadier-Division",...opts});
  }
  function volks(n,reg,art,svc,wave,opts={}) {
    return infantry(n,reg,art,svc,{id:n+"vg",wave,volks:true,fusilierCompany:true,
      title:ordinal(n)+" Volksgrenadier Division",german:n+". Volksgrenadier-Division",...opts});
  }
  const barrierData=[
    // number, first regiment, Tessin volume 11 page, formation district or location
    [541,1073,121,"Military District XI"],[542,1076,125,"East Prussia"],[543,1079,129,"Münsingen"],
    [544,1082,132,"Grafenwöhr"],[545,1085,135,"Military District XII"],[546,1088,138,"Döllersheim"],
    [547,1091,140,"Military District V"],[548,1094,143,"Military District IV"],[549,1097,146,"Military District II"],
    [550,1110,149,"Hildesheim"],[551,1113,152,"Military District II"],[552,1116,156,"Sennelager"],
    [553,1119,159,"Military District V"],[558,1122,175,"Military District VII"],[559,1125,178,"Military District IX"],
    [561,1141,184,"Preußisch Eylau"],[562,1144,188,"Stablack"]
  ];
  const replacements={543:78,546:45,550:31,552:6};
  const expanded={fusilierCompany:false,fusilierBn:true};
  for(const [number,first,p,location] of barrierData) {
    const n=replacements[number]||number;
    const source=tessin(11,p);
    const reg=seq(first),a=1000+number;
    const east=number===561||number===562;
    set(east?"August":"July",location+" · formation",overview(126));
    grenadier(number,east?reg.slice(0,2):reg,a,a,29,{source,battalions:east?3:2,
      ...(east?{source3:tessin(14,199),note:"Raised as Grenadier Division Ostpreußen "+(n-560)+
        ". Two regiments of three battalions supplied a third regiment in September."}:{}),
      ...(n!==number?{assembly:true,related:[n+"gd"],note:"Temporary assembly designation. The army reassigned this formation to rebuild the "+ordinal(n)+" Division in July."}:{})});
    if(n!==number) {
      const former=line.get(n);
      const source3=({6:tessin(3,25),31:tessin(5,12),45:tessin(5,135),78:tessin(6,53)})[n];
      grenadier(n,former.reg,former.art,former.svc,29,{source,source3,related:[former.id,number+"gd"],date:"August 1944",
        higher:location+" · reorganization",note:"The "+ordinal(number)+" Grenadier Division supplied the replacement regiments."+
        (n===78?" The field post register retained the designation Sturm-Division.":""),
        ...(n===45?{pioneer:81,field:98}:{}),...(n===78?{assault:true}:{})});
    }
    if(n===542) infantry(542,reg,a,a,{source,date:"16 August 1944",related:["542gd"],wave:29,
      note:"The army briefly used the infantry designation after reinforcement by Sperrverband Ostpreußen."});
    const base=line.get(n);
    set(n===45?"21 October":"October","29th wave · Volksgrenadier reorganization",overview(126));
    volks(n,n!==number?base.reg:reg,n!==number?base.art:a,n!==number?base.svc:a,29,{
      source,related:[n+"gd",...(n===542?["542id"]:[])],
      ...([6,31,542,544,545].includes(n)?expanded:{}),
      ...(n===45?{pioneer:81,field:98,source3:tessin(5,135)}:{}),
      ...(n===78?{assault:true,source3:tessin(6,53),note:"The October order used the Volksgrenadier title. The Volks-Sturm designation followed in January 1945."}:{}),
      ...(n===553?{note:"The division suffered heavy losses near Nancy during the October redesignation. The chart shows the authorized organization."}:{})});
  }

  // The 30th wave included reconstituted Army units and Luftwaffe transfers.
  set("September","30th wave · reconstruction",overview(127));
  infantry(12,[fus(27),48,89],12,12,{id:"12re",title:"12th Infantry Division (re-formed)",german:"12. Infanterie-Division",
    wave:30,higher:"East Prussia · transfer to the western front",related:["12id"],note:"Surviving cadres retained the former division’s field post numbers."});
  infantry(16,[221,223,225],1316,1316,{wave:30,source3:tessin(4,43),higher:"1st Army · France",fusilierBn:1316,
    note:"Personnel of the 16th Field Division (L) and the 158th Reserve Division formed the new headquarters and three regiments."});
  grenadier(19,[59,73,74],719,119,30,{id:"19id",source3:tessin(4,126),higher:"Denmark · transfer to the western front",
    note:"The army combined the Jütland formation with cadres of the former 19th Luftwaffe field division."});
  grenadier(36,[87,118,165],268,36,30,{source3:tessin(5,64),higher:"Baumholder · replacement army",related:["36id"],
    signalCompany:true,pioneerCompany:true,at:false,extra:["Assault Gun Battalion 1036","Flak Company 36"]});
  infantry(560,seq(1128),1560,1560,{wave:30,source:tessin(11,181),higher:"Norway · assembly"});
  grenadier(563,seq(1147),1563,1563,30,{source:tessin(11,192),higher:"Döberitz · transfer to Estonia",
    note:"The Grenadier Demonstration Division became the 563rd in August. The army sent it to Tallinn in September."});
  set("October","30th wave · Volksgrenadier reorganization",overview(127));
  volks(12,[fus(27),48,89],12,12,30,{related:["12re"],...expanded});
  volks(16,[221,223,225],1316,1316,30,{related:["16id"],source3:tessin(4,44),higher:"Vosges · Army Group G",
    note:"The division rebuilt its three regiments around the Sander, Oelsner and Roever battle groups."});
  volks(19,[59,73,74],719,119,30,{related:["19id"],source3:tessin(4,126)});
  volks(36,[87,118,165],268,36,30,{related:["36gd"],source3:tessin(5,64),...expanded});
  volks(560,seq(1128),1560,1560,30,{source:tessin(11,181),related:["560id"],...expanded,date:"December 1944",
    higher:"6th Panzer Army · Ardennes",source3:naf("laa")});
  volks(563,seq(1147),1563,1563,30,{source:tessin(11,192),related:["563gd"]});

  // First installment. Use the divisional histories for the number swaps,
  // particularly 574/576, the 708th’s Regiment 760 and Artillery Regiment 1352.
  const wave32=[
    [183,195,"Döllersheim",[330,343,351],219],[246,197,"Leitmeritz",[352,404,689]],
    [363,199,"Wildflecken",seq(957)],[349,201,"East Prussia",seq(911)],
    [256,203,"Königsbrück",[456,476,481]],[361,205,"Wahn",seq(951)],
    [337,207,"Neustettin",[313,688,690]],[18,210,"Esbjerg",seq(293),1818],
    [340,213,"Thorn",seq(694)],[708,215,"Pistyan",[728,748,760],658,708],
    [277,217,"Hungary",seq(989)],[272,219,"Döberitz",seq(980)],
    [271,221,"Tyrnau",seq(977)],[47,223,"Aarhus",[103,104,115],147],
    [212,225,"Schieratz",[316,320,423]],[326,227,"Kaposvár",seq(751)],
    [276,229,"West Prussia",seq(986)],[352,232,"Flensburg",seq(914),1352,352],
    [26,235,"Posen",[fus(39),77,78]]
  ];
  wave32.forEach(([n,p,location,reg,art=n,svc=art],i)=>{
    const old=564+i,first=1150+i*3+(i>=17?2:0),source=tessin(11,p);
    set("August",location+" · assembly",overview(129));
    volks(old,seq(first),old+1000,old+1000,32,{source,assembly:true,related:[n+"vg"],
      note:"Assembly designation only. The division and its regiments took new numbers as the "+ordinal(n)+" Volksgrenadier Division before field service. The company diagrams illustrate the September establishment."});
    set("September",location+" · 32nd wave",overview(130));
    volks(n,reg,art,svc,32,{source,related:[old+"vg",...(line.has(n)?[n+"id"]:[])],
      note:"Formed from the "+ordinal(old)+" Volksgrenadier Division."+
        (n===708?" The divisional entry specifies Regiment 760 as the third regiment.":n===352?" The artillery regiment took the number 1352.":""),
      ...(n===708?{source3:tessin(12,170)}:n===352?{source3:tessin(9,270)}:{})});
  });
  // Second installment. These assembly numbers or names were superseded
  // before numbered field regiments existed, so that transition uses one chart.
  for (const [n,old,p,location,reg,a,name] of [
    [62,583,238,"Neuhammer",[164,183,190],162,""],
    [9,584,240,"Esbjerg",[36,57,116],9,"Dennewitz"],
    [167,585,242,"Döllersheim",[331,339,387],167,"Niedergörsdorf"],
    [79,586,244,"Thorn",[208,212,226],179,"Katzbach"],
    [257,587,246,"Wandern",[457,466,477],257,"Groß-Görschen"],
    [320,588,248,"Groß Born",seq(585),320,"Möckern"]
  ]) {
    set(n===62?"22 September":"October",location+" · 32nd wave",overview(131));
    volks(n,reg,a,a,32,{source:tessin(11,p),related:[n+"id"],note:"The assembly formation was the "+ordinal(old)+
      " Volksgrenadier Division"+(name?" ("+name+")":"")+". Its new regiments appear here under their field designations."});
  }
  set("November","XXVI Corps · 3rd Panzer Army · East Prussia",tessin(5,250));
  volks(61,[151,162,176],161,161,0,{related:["61id"],...expanded,
    note:"Army situation returns call the rebuilt formation a Volksgrenadier division. The field post register retained the infantry title."});
  set("25 November","Gruppe training area · Graudenz",tessin(8,58));
  volks(211,[306,317,365],211,211,0,{related:["211id"],...expanded,
    note:"The army restored the division with its surviving personnel after the fighting at Różan."});
  set("November","Metz · 1st Army",tessin(10,237));
  volks(462,seq(1215),1462,1462,0,{related:["462id"],
    note:"The garrison received its new designation shortly before the loss of Metz. The chart follows the October formation order."});

  // Named formations for rebuilding other divisions. The names indicate
  // assembly areas, not separate units available to an army in the field.
  function shadow(id,name,wave,p,related,note,opts={}) {
    const date={24:"February",26:"17 April",28:"4 July",31:"3 August"}[wave];
    set(date,"Replacement Army · "+name,overview({24:114,26:116,28:117,31:127}[wave]));
    const reg=[1,2].map(n=>name+" Grenadier Regiment "+n);
    infantry(0,reg,name,name,{id,short:id.slice(0,3).toUpperCase(),shadow:true,wave,source:tessin(14,p),related,note,
      title:"Infantry Division "+name+" (Shadow)",german:"Infanterie-Division "+name+" (Schatten-Division)",
      field:false,battalions:3,recon:false,at:wave>=28?name:false,atCompany:wave>=28,signal:false,pioneer:"Pioneer Battalion "+name,
      pioneerNumbers:wave===24?[1,2,3,4]:wave===31?[1,2]:[1,2,3],...lightArt,...opts});
  }
  shadow("mielau","Mielau",24,169,["214id","59id"],
    "Regiment Mielau 1 provided the nucleus of Regiment 568 in the 214th. The headquarters went to the new 59th in June.");
  shadow("milowitz","Milowitz",24,169,["389id","237id"],
    "This formation rebuilt the 389th in March after the Cherkassy fighting. Its headquarters later formed the 237th.");
  shadow("wahn","Wahn",24,262,["331id","70id"],
    "The two regiments reinforced the 331st in March. The staff later helped form the 70th.");
  shadow("demba","Demba",24,62,["68id","64id"],
    "The army halted assembly on 4 February. Personnel of the 141st Reserve Division went to the 68th and the headquarters later formed the 64th.",
    {date:"27 January 1944",source3:tessin(14,63),staffOnly:true,reg:[],art:false,svc:false,pioneer:false});
  shadow("boehmen","Böhmen",26,39,["198id"],"The formation reinforced the 198th in southern France in June.");
  shadow("neuhammer","Neuhammer",26,184,["34id","226id"],"The troops rebuilt the 34th before its transfer to Italy. The staff helped form the 226th.");
  shadow("ostpreussen","Ostpreußen",26,199,["65id"],"In July this formation reinforced the 65th in Italy after the fighting at Nettuno.");
  shadow("wildflecken","Wildflecken",26,262,["715id"],"The army sent the formation to Italy to reinforce the 715th near Genoa.");
  shadow("grafenwoehr","Grafenwöhr",28,106,["544gd"],"The army ended assembly on 12 July and used the available personnel for the 544th Grenadier Division.");
  shadow("muensingen","Münsingen",28,169,["543gd","78gd"],"The two regiments were intended for the 28th wave. Their cadres went to the new 543rd Grenadier Division.");
  shadow("schlesien","Schlesien",28,234,["94id","148id"],"This division reinforced the 94th in Italy in August. Part of the staff also went to the 148th.");
  shadow("juetland","Jütland",28,135,["19id"],"The formation at Esbjerg provided cadres to the new 19th Grenadier Division.");
  shadow("breslau","Breslau",31,39,["357id"],"The army disbanded this formation on 28 August to reinforce the 357th.");
  for(const [id,name,number,successor] of [
    ["doellersheim","Döllersheim",564,183],["maehren","Mähren",565,246],
    ["rhoen","Rhön",566,363],["grossborn","Groß Born",570,337]
  ]) shadow(id,name,31,128,[number+"vg",successor+"vg"],
    "The "+ordinal(number)+" Volksgrenadier Division absorbed the cadres during assembly and later became the "+ordinal(successor)+".",
    {source:overview(128)});
  set("13 February","General Government · emergency mobilization",tessin(14,106));
  infantry(0,["Lemberg Regiment","Lublin Regiment"],false,"Generalgouvernement",{
    id:"generalgouvernement",title:"Infantry Division Generalgouvernement",german:"Infanterie-Division Generalgouvernement",
    short:"GG",source:tessin(14,106),newType:false,grenadier:false,battalions:3,recon:false,field:false,signalCompany:true,
    at:false,related:["72id"],note:"The return gives two regimental staffs and six battalions from Zamość, Łuków, Brzesko, Biała Podlaska, Kielce and Chełm. The chart uses three battalions per staff to show the scale. The 72nd absorbed them on 23 March."});
  // Niehorster’s Neptune diagrams give the actual battery mix and identify
  // detachments. Keep the organic regiments on their parent charts.
  const repeat=(count,key)=>Array(count).fill(key);
  Object.assign(line.get(91),{
    commander:"Wilhelm Falley",higher:"7th Army · Château de Bernaville, Cotentin",related:["2fj"],
    batteryRoster:[repeat(3,"mountain105"),repeat(3,"mountain105"),repeat(3,"pak88")],
    recon:false,fusilierBn:false,at:false,field:191,attachedParachute:6,
    extra:["Bicycle Company 191","Antitank Company 191","Mountain Flak Company 191","Heavy Artillery Battalion 456","Heavy Artillery Battalion 457"],
    source5:"local:George Nafziger · Organization of the German 2nd Fallschirmjäger Division · 1 February 1944",
    note:"The 6th Parachute Regiment of the 2nd Parachute Division was attached in the Cotentin. The bicycle, antitank and flak companies served independently. Artillery Regiment 191 had six mountain howitzer batteries and three 88 mm antitank batteries."
  });
  Object.assign(line.get(352),{
    commander:"Dietrich Kraiss",higher:"7th Army · Le Molay-Littry",related:["716id"],atRoster:"marder",
    batteryRoster:[repeat(3,"lefh"),repeat(3,"lefh"),repeat(3,"lefh"),repeat(3,"sfh")],
    note:"The division also controlled the staff and three battalions of Grenadier Regiment 726, III/1716 and the 2nd Company of Pioneer Battalion 716. See the 716th for their parent formations. The 352nd’s own antitank battalion included fourteen Marders and ten assault guns."
  });
  Object.assign(line.get(716),{
    commander:"Wilhelm Richter",higher:"7th Army · Caen",atRoster:"caen",
    batteryRoster:[["czech100","czech100","czech100","czech150"],["czech100","czech100","czech100"],["czech100","czech100","czech150"]],
    extra:["Eastern Battalion 441","Army Artillery Battalion 989","Army Coastal Artillery Regiment 1260"],
    note:"Eastern Battalions 439 and 642 served as IV/726 and IV/736. Regiment 726, less II Battalion, served with the 352nd alongside III/1716 and 2/Pioneer Battalion 716. The chart retains the parent organization."
  });
  Object.assign(line.get(243),{
    commander:"Heinz Hellmich",higher:"7th Army · West Cotentin",related:["709id"],battalions:[2,3,3],atRoster:"cotentin",field:243,
    batteryRoster:[repeat(3,"soviet76"),repeat(3,"soviet76"),[...repeat(3,"soviet122"),"soviet152"]],
    extra:["Bicycle Company 243","Eastern Regiment 752","Tank Battalion 206","Machine Gun Battalion 17","Pioneer Company 1/319","Army Coastal Artillery Regiment 1262"],
    note:"II/921, I/922 and I/243 Artillery were detached to the 709th. I/739 served in the 243rd’s sector. The chart retains each battalion with its parent regiment."
  });
  Object.assign(line.get(709),{
    commander:"Karl-Wilhelm von Schlieben",higher:"7th Army · East Cotentin",atRoster:"cherbourg",
    batteryRoster:[["czech100","czech100","french105","french105"],["french105",...repeat(3,"french155")],repeat(3,"soviet76b")],
    extra:["7th Army Assault Battalion","Army Coastal Artillery Regiment 1261"],
    note:"Eastern Battalions 649 and 795 served as IV/729 and IV/739. II/921, I/922 and I/243 Artillery came from the 243rd. I/739 served in the 243rd’s sector. The chart retains the parent organization."
  });
  for (const d of rows) {
    if(!d.wave) delete d.wave;
    if(d.n&&(d.volks||d.barrier||d.id.endsWith("re"))) d.badge="in"+d.n;
  }
  window.DEInfantry44=rows;
})();
