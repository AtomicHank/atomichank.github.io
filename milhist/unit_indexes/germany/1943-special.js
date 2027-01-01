"use strict";
// The 1943 register uses dated snapshots. The Ground Units citations also match the local Michael Holm archive.

(() => {
  const lex = path => "https://www.lexikon-der-wehrmacht.de/Gliederungen/"+path+"-R.htm";
  const holm = path => "https://www.ww2.dk/ground/"+path;
  const fieldSource = path => holm("infanterie/"+path+".htm");
  const paraSource = path => holm("fallschirm/"+path+".htm");
  const separate = {art:false,heavy:false,recon:false,at:false,pioneer:false,signal:false};
  const ordinal=n=>n+((n%100>=11&&n%100<=13)?"th":({1:"st",2:"nd",3:"rd"}[n%10]||"th"));
  const mountain = (n,date,commander,higher,reg,art,svc,note,details={}) => ({
    id:n+"geb",n,type:"mountain",date:date+" 1943",german:n+". Gebirgs-Division",
    commander,higher,reg,art,svc,note,battalions:3,recon:svc,at:svc,pioneer:svc,signal:svc,field:true,
    atCompanies:2,reconCompanies:2,batteries:3,heavy:"IV/"+art,gunBatteries:[3,3,3,2],
    source:lex("Gebirgsdivisionen/"+(n===1?"GebDiv1":n===5?"5GebDiv":n+"GebD")),
    source2:lex("ArtRgtGeb/GAR"+art),...details
  });
  const mountains = [
    mountain(1,"June","Walter Stettner Ritter von Grabenhofen","Army Group E · Montenegro",[98,99],79,54,
      "The division left the Kuban for Serbia in April. Its 1943 roster still includes Mountain Battalion 54 and the prisoner-of-war porter battalion. The two independent high mountain battalions from the Caucasus roster are absent.",
      {field:79,at:44,atCompanies:3,gunBatteries:[3,3,3,3],auxiliary:"mountain54"}),
    mountain(2,"June","Georg Ritter von Hengl","XIX Mountain Corps · 20th Mountain Army · Lapland",[136,137],111,67,
      "Only the first two artillery battalions served with the division in June. The former III Battalion joined Regiment 112 in May. A new III Battalion came from Heavy Artillery Battalion 852 on 29 July.",
      {at:55,pioneer:82,reconCompanies:3,batteries:2,heavy:false,gunBatteries:[2,2],batteryNumbers:[[1,2],[4,5]],related:["3geb"]}),
    mountain(3,"October","August Wittmann","IV Corps · 6th Army · Melitopol and Zaporizhzhia",[138,144],112,68,
      "The former III Battalion of Mountain Artillery Regiment 111 became IV Battalion of Regiment 112 in May. The October battery sequence follows the field post entries after the September changes.",
      {at:95,recon:95,pioneer:83,gunBatteries:[3,3,2,2],batteryNumbers:[[1,2,3],[4,5,6],[8,9],[10,11]],related:["2geb"]}),
    mountain(4,"July","Hermann Kreß","V Corps · 17th Army · Kuban bridgehead",[13,91],94,94,
      "Regiment 94 added Batteries 3, 6 and 12 in May. The divisional roster also lists Mountain Battalion 94 and a single antitank company.",
      {atCompany:true,gunBatteries:[3,3,3,3],auxiliary:"mountain94"}),
    mountain(5,"April","Julius Ringel","XXVI Corps · 18th Army · Leningrad and Volkhov",[85,100],95,95,
      "Mobile Battalion 95 joined in March. The chart represents it with bicycle and antitank elements. The division transferred to northern Italy in December.",
      {recon:false,at:false,schnell:true,gunBatteries:[2,2,3,2],batteryNumbers:[[1,2],[4,5],[7,8,9],[10,11]]}),
    mountain(6,"July","Christian Philipp","XIX Mountain Corps · 20th Mountain Army · Arctic coast",[141,143],118,91,
      "The division held the Arctic front with Mountain Regiments 141 and 143. Its reconnaissance and antitank battalions retained their separate numbers, 112 and 47.",
      {recon:112,at:47}),
    mountain(7,"October","August Krakau","XVIII Mountain Corps · 20th Mountain Army · Lapland",[206,218],82,99,
      "Field Replacement Battalion 99 became Ski Battalion 82 in September. The artillery regiment completed its first battalion with Battery 3 that month.",
      {field:false,auxiliary:"ski82",source3:lex("SkiBataillone/SkiB82")})
  ];

  const jaeger = (n,date,reg,art,commander,higher,note,details={}) => ({
    id:n+"le",n,type:"light",title:ordinal(n)+" Jäger Division",german:n+". Jäger-Division",
    date:date+" 1943",commander,higher,note,reg,art,svc:n,battalions:3,at:n,recon:n,pioneer:n,signal:n,
    field:n<104,atCompanies:2,reconCompanies:2,batteries:3,heavy:n<104&&"IV/"+art,
    gunBatteries:n<104?[2,2,3,2]:[3,3,3],
    source:lex("Jagerdivision/"+n+(n===100||n>=104?"JagDiv":"JD")),
    source2:n>=104?lex("ArtReg/AR"+art):lex("leichteDivisionen/"+n+(n<=28?"leDiv":"leID")),
    ...details
  });
  const lights = [
    jaeger(5,"June",[56,75],5,"Hellmuth Thumm","X Corps · 16th Army · Staraya Russa",
      "After the withdrawal from Demyansk the division held the Staraya Russa sector. I Battalion of Regiment 41 provided the heavy artillery alongside Regiment 5.",{heavy:"I/41"}),
    jaeger(8,"18 March",[28,38],8,"Friedrich-Jobst Volckamer von Kirchensittenbach","X Corps · 16th Army · Lake Ilmen",
      "The two Jäger regiments served under Group Höhne at Demyansk in January. On 18 March the division appears under X Corps on the Lake Ilmen front."),
    jaeger(28,"September",[49,83],28,"Friedrich Schulz","LIV Corps · 18th Army · Leningrad",
      "Regiments 49 and 83 fought on the Volkhov and Leningrad fronts. The September assignment falls between service under XXVI Corps and a move to army reserve."),
    jaeger(42,"22 December",[25,40],false,"","Formation in Croatia",
      "The 187th Reserve Division began converting to the 42nd Jäger Division on 22 December. The chart shows the six reserve battalions that supplied Jäger Regiments 25 and 40 on 1 February 1944. Artillery Regiment 142 also followed in February.",
      {...separate,reg:[],staffOnly:true,battalions:0,svc:false,field:false,auxiliary:"jaeger42",source3:lex("JagerReg/JReg25"),source4:lex("JagerReg/JReg40"),related:["187res"],badge:"lt42",source2:lex("ArtReg/AR142")}),
    jaeger(97,"July",[204,207],81,"Ludwig Müller","XLIV Corps · 17th Army · Kuban bridgehead",
      "The two Jäger regiments held the Kuban bridgehead with Artillery Regiment 81. The division moved to the Crimea in October."),
    jaeger(100,"September",[54,227],83,"Willibald Utz","XXI Mountain Corps · 2nd Panzer Army · Albania",
      "The first formation was lost at Stalingrad. The division re-formed in Croatia from April and reached Albania in late August. Its new establishment retained the two German Jäger regiments."),
    jaeger(101,"August",[228,229],85,"Emil Vogel","XLIX Mountain Corps · 17th Army · Taman Peninsula",
      "The division withdrew from the Caucasus to the Kuban bridgehead. After the evacuation through Kerch, it joined the 6th Army on the lower Dnieper in October."),
    jaeger(104,"July",[724,734],654,"Hartwig von Ludwiger","Army Group E · Southern Greece",
      "The 704th Infantry Division converted in Serbia on 1 April. Its former artillery battalion became II Battalion of Regiment 654. Bicycle Company 704 retained the earlier number.",
      {badge:"in704",related:["704id"],recon:false,auxiliary:"cycle704"}),
    jaeger(114,"September",[721,741],661,"Karl Eglseer","XV Mountain Corps · 2nd Panzer Army · Croatia",
      "The 714th Infantry Division converted in Croatia in April. In September the artillery battalions were at Šibenik, Zadar and Knin, with the motorized elements of III Battalion at Šibenik.",
      {badge:"in714",related:["714id"]}),
    jaeger(117,"July",[737,749],670,"Karl von Le Suire","LXVIII Corps · Army Group E · Peloponnese",
      "The former 717th Infantry Division moved from Croatia to Greece in June. The original artillery battalion became II Battalion of Regiment 670. The divisional list identifies Bicycle Battalion 116.",
      {badge:"in717",related:["717id"],recon:116}),
    jaeger(118,"September",[738,750],668,"Josef Kübler","XXI Mountain Corps · 2nd Panzer Army · Kotor",
      "The 718th Infantry Division converted in Bosnia in April. Regiment 668 had three artillery battalions in Dalmatia. A fourth followed in 1945.",
      {badge:"in718",related:["718id"]})
  ];

  // A security regiment often consisted of a staff and temporary attachments. Unknown company layouts
  // use one example, and identified headquarters stay separate from regular infantry regiments.
  const guardSource=n=>lex("SichReg/SichReg"+n);
  const security = (n,date,commander,higher,guardUnits,svc,note,details={}) => ({
    id:n+"sich",n,type:"security",german:n+". Sicherungs-Division",date:date+" 1943",
    ...separate,commander,higher,guardUnits,reg:[],battalions:3,svc,gunBatteries:[3],note,
    source:lex("SichDiv/"+n+"SichDiv"),...details
  });
  const securityDivisions = [
    security(201,"17 November","Alfred Jacobi","3rd Panzer Army reserve · Vitebsk",[601],466,
      "The return lists two attached regimental staffs and eight separate battalions. Battalion 795 lacked two companies. Armored trains 61 and 67 and three rail protection trains also served here.",
      {artBn:"III/213",batteryNumbers:[[7,8,9]],signal:201,signalCompany:true,horseUnits:["Eastern Cavalry Squadron 201"],
        guardHQ:[64,609],securityBns:[579,989,795,797],localBns:[860,231,330,750],policeCompanies:[7,27],source2:guardSource(601)}),
    security(203,"November","Rudolf Pilz","9th Army reserve · Rogachev",[608,613],203,
      "Artillery Battalion 507 supported the two security regiments. The separate eastern infantry company and mounted squadron appear in the divisional list. The eastern battery and pioneer company followed in 1944.",
      {signal:203,signalCompany:true,artBn:507,horseUnits:["Eastern Cavalry Squadron"],source2:guardSource(608),source3:guardSource(613)}),
    security(207,"January","Erich Hofmann","Army Group North rear area · Staraya Russa and Nevel",[94],374,
      "The early-year reconstruction uses the October 1942 organization and the continuing assignment of Grenadier Regiment 374. The precise composition of the police and armored detachments remains uncertain.",
      {reg:["Grenadier Regiment 374"],artBn:"I/207",signal:821,police:"II Battalion · Police Regiment 9",
        horseUnits:["Eastern Cavalry Battalion 207"],armorCompany:207,source2:lex("Grenadieregimenter/GR374")}),
    security(213,"May","Alex Göschen","Army Group South rear area · Ukraine",[318,177],318,
      "Regiment 318 formed on 25 April from parts of Grenadier Regiment 318 and Security Regiments 612 and 57. Regiment 180 and Eastern Pioneer Battalion 318 joined in 1944.",
      {police:"III Battalion · Police Regiment 6",horseUnits:["Cossack Battalion 213"],source2:guardSource(318)}),
    security(221,"February","Hubert Lendle","Army Group Centre rear area · Gomel",[36,183],350,
      "The February account names Grenadier Regiment 930, two security regiments and Eastern Battalion 604 among the attached units at Gomel. The list is partial. Regiment 930 became a security regiment in summer.",
      {reg:["Grenadier Regiment 930"],easternBn:604,source2:lex("Grenadieregimenter/GR930")}),
    security(281,"March","Bruno Scultetus","Army Group North rear area · Staraya Russa",[107],368,
      "Grenadier Regiment 368 fought south of Staraya Russa after leaving Demyansk. The supporting artillery and signals follow the earlier divisional list. The security regiment’s strength varied.",
      {reg:["Grenadier Regiment 368"],artBn:"II/207",batteryNumbers:[[4,5,6]],signal:822,source2:lex("Grenadieregimenter/GR368")}),
    security(285,"July","Gustav Adolph-Auffenberg-Komarow","Army Group North rear area · Luga",[113],322,
      "The 1943 list includes Grenadier Regiment 322, Security Regiment 113 and a captured-tank company. The chart also shows the police battalion and the mounted detachment.",
      {reg:["Grenadier Regiment 322"],signal:823,artBn:285,police:"I Battalion · Police Regiment 9",
        horseUnits:["Eastern Cavalry Battalion 285"],armorCompany:285}),
    security(286,"February","Johann-Georg Richert","Army Group Centre rear area · Orsha",[61,122],354,
      "Grenadier Regiment 931 and the headquarters of Commander of Eastern Troops 700 joined the division in February. The security regiments and police battalion follow the November 1942 list.",
      {reg:["Grenadier Regiment 931"],police:"III Battalion · Police Regiment 8",source2:lex("Grenadieregimenter/GR931")}),
    security(325,"November","Hans Freiherr von Boineburg-Lengsfeld","Army Group D · Greater Paris",[1,5,6,190],false,
      "Security Regiment 190 acquired its number in February. The Paris regiments had three battalions each. The regimental histories identify additional antitank and pioneer companies.",
      {source2:guardSource(1),source3:guardSource(5),source4:guardSource(6),source5:guardSource(190)}),
    security(403,"27 January","Wilhelm Rußwurm","Army Group Don rear area · Southern Russia",[177,610],493,
      "Regiment 610 took Security Battalions 286 and 798 as its first and second battalions on 27 January. The division lost most of its subordinate forces in spring.",
      {horseUnits:["Eastern Cavalry Battalion 403"],police:"II Battalion · Police Regiment 8",source2:guardSource(610)}),
    security(444,"June","Adalbert Mikulicz","Army Group South reserve · Southern Russia",[],360,
      "The assignment table lists only the divisional staff. The June roster names Regiments 46 and 602, whose battalions had already supplied Regiment 375 in April. The chart therefore shows their headquarters only.",
      {guardHQ:[46,602],signal:828,related:["454sich"],source2:guardSource(602),source3:guardSource(375)}),
    security(454,"October","Hellmuth Koch","XLII Corps · 4th Panzer Army · Kyiv",[360,375],375,
      "Regiments 360 and 375 formed in April. The autumn roster includes the eastern cavalry regiment and pioneer battalion. The artillery battalion retained the designation III/221 until 1944.",
      {signal:829,artBn:"III/221",batteryNumbers:[[7,8,9]],pioneer:"Eastern Pioneer Battalion 454",related:["444sich"],
        source2:guardSource(360),source3:guardSource(375)})
  ];


  // Most Flak returns have a common reporting date. Two formations are known from their first
  // January returns, so their December charts explicitly flag the provisional assignments.
  const brigade=n=>holm("flak/"+n+"flabrg.htm");
  const flak=(n,commander,station,guns,lights,note,details={})=>({
    id:n+"flak",n,type:"special",flak:true,german:n+". Flak-Division",title:ordinal(n)+" Flak Division",
    commander,date:"1 November 1943",higher:"Luftwaffe · "+station,note,
    reg:[...guns.map(r=>"Flak Regiment "+r),...lights.map(r=>"Searchlight Regiment "+r)],
    ...separate,battalions:0,auxiliary:"flakSignals",source:holm("flak/"+n+"fladiv.htm"),
    source2:holm("flak/flargt"+guns[0]+".html"),...details
  });
  const airDefense=[
    flak(1,"Max Schaller","Berlin",[22,53,126,172],[82],
      "Regiment 172 joined in February as the eastern group. The other regiments covered south, north and west Berlin. Searchlight Regiment 82 operated across the city."),
    flak(2,"Alfons Luczny","Army Group North rear area",[182,164,41],[],
      "The November return lists three mobile regimental headquarters. Searchlight Battalion 618 and Light Alarm Battery 8/I also reported to the division."),
    flak(3,"Walter von Hippel","Hamburg",[16,51,60],[161],
      "The gun groups covered Hamburg from three sectors. Regiment 161 controlled the searchlights."),
    flak(4,"Johannes Hintz","Duisburg",[24,44,46,64],[74],
      "The four gun groups defended Düsseldorf, Essen, Dorsten and Duisburg. The searchlight group worked from Duisburg."),
    flak(5,"Julius Kuderna","Romania",[180,202],[],
      "The headquarters returned from Milan to Ploiești in November. Regiment 180 covered Ploiești and Regiment 202 covered Constanța."),
    flak(6,"Werner Anton","Army Group North",[43,151],[],
      "The June list paired Regiments 151 and 164. In November Regiment 43 had replaced 164, which appears under the 2nd Flak Division.",{related:["2flak"]}),
    flak(7,"Heinrich Burchard","Cologne",[14,47,120,144],[84],
      "The gun regiments served Cologne, Leverkusen, Wuppertal and Brühl. The staff of Heavy Battalion 514 also controlled the Aachen group."),
    flak(8,"Kurt Wagner","Bremen",[13,26,89],[160],
      "Regiments 13, 26 and 89 covered the southern, northern and central sectors. Regiment 160 controlled the Bremen searchlight group."),
    flak(9,"Wolfgang Pickert","Crimea",[27,42],[],
      "After Stalingrad the headquarters re-formed in the Crimea on 7 February. The November chart follows the two regiments of the rebuilt division."),
    flak(10,"Franz Engel","Eastern Front",[77,99,133],[],
      "The staff supported operations around Kursk and the Don. The November return pairs Regiment 77 with two mobile regiments, 99 and 133."),
    flak(11,"Erich Kressmann","Southern France",[45,86,85,69,653],[],
      "Brigade 12 controlled Regiments 45 and 86. Brigade 18 controlled 85, 69 and 653. The latter brigade left the division in December.",
      {source2:brigade(12),source3:brigade(18)}),
    flak(12,"Ernst Buffa","Bobruisk",[21,101],[],
      "The headquarters moved from Bryansk through the Orel and Kursk sectors to Bobruisk. The November return precedes the exchange of regiments with the 18th.",{related:["18flak"]}),
    flak(13,"Theodor Spieß","Western France",[15,30,59,100,79,18],[],
      "The division’s November return names Brigade 5 at Rennes. Its own roster lists groups at Rennes, Cherbourg, Paris, Le Havre and Lille. The location of Regiment 18 is uncertain.",
      {source2:brigade(5)}),
    flak(14,"Rudolf Schulze","Leipzig",[33,140,300],[73],
      "The numbered regiments covered Halle-Leuna, Thuringia and Leipzig. The Lower Silesia group in Breslau received a regimental number in 1944."),
    flak(15,"Eduard Muhr","Southern Eastern Front",[4,153,7],[],
      "Regiment 104 joined the three November regiments in December. Regiment 153 left the following January."),
    flak(16,"Rudolf Eibenstein","Lille · Channel coast",[37,95,129,132,431,656],[],
      "Regimental staffs served at Watten, Antwerp, Dunkirk, Boulogne, Lille and Beauvais. The earlier Rotterdam group had left the command."),
    flak(17,"Karl Veith","Southern Eastern Front",[12,17,104],[],
      "Regiment 104 passed to the 15th Flak Division in December. Regiment 48 then joined Regiments 12 and 17.",{related:["15flak"]}),
    flak(18,"Heinrich Prinz Reuß","Vitebsk",[6,10,35],[],
      "The headquarters reached Vitebsk in September. The three mobile regiments belonged to Brigade 10, which reported to the 18th Division in November.",
      {source2:brigade(10)}),
    flak(19,"Paul Pavel","Athens",[58,201,91],[],
      "The previous formation surrendered in Tunisia in May. The new division took command of the Crete, Athens and Thessaloniki groups on 1 November."),
    flak(20,"Georg Neuffer","Tunisia · 5th Panzer Army",[78],[],
      "The March return names Tunis, Bizerte and Sousse. Regiment 78 probably controlled the Tunis group. After the May surrender a new staff formed in Belgrade in October.",
      {date:"1 March 1943",reg:["Flak Regiment 78","Flak Group Bizerte","Flak Group Sousse"]}),
    flak(21,"Kurt Steudemann","Darmstadt",[29,49,169,189],[70,109,119,139],
      "The staff of Brigade VI formed the division on 1 March for the Rhine-Main region. The November list includes four gun groups and four searchlight groups."),
    flak(22,"Friedrich Römer","Dortmund",[54,67,103,124,183,112],[146],
      "The division formed in May. The November return adds Railway Flak Regiment 112 to the regional groups at Münster, Bochum, Kurhessen, Dortmund and Hagen."),
    flak(23,"Hans-Wilhelm Fichter","9th Army · Baranovichi and Minsk",[31,125],[],
      "The headquarters formed at Bobruisk on 10 October. The first complete list dates from 1 January 1944. It supplies the provisional December assignments shown here.",
      {date:"December 1943"}),
    flak(24,"Fritz Grieshammer","Vienna and the lower Danube",[28,76,88,98,184],[1,6],
      "Brigade 16 became a division in December. The chart uses the first return on 1 January 1944 as a guide to the closing days of December.",
      {date:"December 1943",source3:brigade(16)})
  ];

  // Negative entries denote Flak battalions. The short-lived V (antitank) battalions reverted
  // to separate units before these summer rosters and are counted only in divisional support.
  const field=(n,commander,station,note,artillery=[4,4,3,-4],details={})=>({
    id:n+"lfd",n,type:"lwfield",german:n+". Luftwaffen-Feld-Division",date:"September 1943",
    commander,higher:"Luftwaffe · "+station,note,...separate,
    reg:n===5?[9,10]:n<=8?[]:n===21?[41,42,43]:[2*n-1,2*n],battalions:n===8?2:n<7&&n!==5?4:3,artillery,
    source:fieldSource("lfd"+n),source2:fieldSource((artillery.length?"lwar":"aalfd")+n),
    source3:fieldSource(n===21?"ljr43":n<=8&&n!==5||n===15?"pjalfd"+n:"ljr"+(2*n-1)),
    source4:fieldSource("kdn"+n),...details
  });
  const luftwaffe=[
    field(1,"Gustav Wilke","XXXVIII Corps · 16th Army · Novgorod",
      "The four infantry battalions reported to the division. The new artillery regiment incorporated the artillery and Flak battalions. Its V Battalion soon resumed its separate antitank role."),
    field(2,"Carl Becker","II Luftwaffe Field Corps · 3rd Panzer Army · Nevel",
      "The artillery diagram uses the reduced battery sequence from the regimental history. Heavy losses at Nevel led to disbandment in November. Survivors went to the 6th Field Division.",[3,3,2,-4],{related:["6lfd"]}),
    field(3,"Robert Pistorius","II Luftwaffe Field Corps · 3rd Panzer Army · Nevel",
      "The November Army transfer followed a year of fighting at Nevel. In September the infantry still reported as four independent battalions."),
    field(4,"Hans Sauerbrey","II Luftwaffe Field Corps · 3rd Panzer Army · Velizh",
      "The division held the Velizh sector through September. The artillery regiment’s first two battalions were new. The existing artillery and Flak units formed III and IV Battalions."),
    field(5,"Hans-Bruno Schulze-Heyn","Kerch command · Army Group A · Crimea",
      "The spring and summer reorganization created Regiments 9 and 10. The artillery had III and IV Battalions without a regimental staff. The division suffered heavy losses at Melitopol in October.",[2,-4],{source5:fieldSource("ljr10")}),
    field(6,"Rüdiger von Heyking","II Luftwaffe Field Corps · 3rd Panzer Army · Nevel",
      "The division moved from Velikiye Luki to Nevel in February. Its four separate infantry battalions served alongside the new artillery regiment until the Army transfer."),
    field(7,"Willibald Spang","Corps Mieth · Army Detachment Hollidt · Don",
      "The January establishment shows three infantry battalions. The survivors transferred to the 15th in March. The formal disbandment followed in May.",[],{date:"January 1943",related:["15lfd"]}),
    field(8,"Hans Heidemeyer","XVII Corps · Army Detachment Hollidt · Don",
      "Only two infantry battalions appear in the original organization. The survivors went to the 15th in March and the division formally disbanded in May.",[],{date:"January 1943",related:["15lfd"]}),
    field(9,"Hans Erdmann","III Luftwaffe Field Corps · 18th Army · Oranienbaum",
      "Regiments 17 and 18 held the Oranienbaum sector. In November IV Battalion of the artillery regiment became I Battalion of Flak Regiment 2.",undefined,{date:"July 1943"}),
    field(10,"Walther Wadehn","III Luftwaffe Field Corps · 18th Army · Oranienbaum",
      "The division moved from Leningrad to Oranienbaum in February. Its artillery regiment lost IV Battalion to Flak Regiment 32 in the November transfer."),
    field(11,"Karl Drum","Army Group E · Athens and Euboea",
      "The move to Greece ended in February. Detachments served on Crete. The November reorganization transferred the artillery regiment’s Flak batteries to Regiment 28.",[3,3,2,-4],{date:"October 1943"}),
    field(12,"Herbert Kettner","XXVIII Corps · 18th Army · Volkhov",
      "Regiments 23 and 24 served on the Volkhov. The regimental table assigns Battery 12 to both III and IV Battalions. The chart counts it once with IV Battalion."),
    field(13,"Hans Korte","I Corps · 18th Army · Volkhov",
      "The division served with I Corps from March until September. XXXVIII Corps took command in October, shortly before the November Army transfer."),
    field(14,"Günther Lohmann","XXXIII Corps · Army Norway · Bergen",
      "The division moved from army reserve to XXXIII Corps in July. Its artillery had two gun battalions and a five-battery Flak battalion.",[3,3,-5]),
    field(15,"Willibald Spang","XXIX Corps · 6th Army · Mius",
      "The division absorbed survivors of the 7th and 8th in March. The rebuilt artillery regiment arrived in May. The chart uses its reorganized battery list before the losses at Taganrog.",[3,3,2,-4],
      {date:"July 1943",related:["7lfd","8lfd"]}),
    field(16,"Otto von Lachemair","LXXXVIII Corps · Army Group D · Netherlands",
      "Regiments 31 and 32 covered the Dutch coast from IJmuiden toward Scheveningen. The reconnaissance element was a platoon.",[3,2,-4],{date:"July 1943"}),
    field(17,"Herbert Olbrich","LXXXI Corps · 15th Army · Le Havre",
      "The division reached the French Channel coast in January. It served with LXXXI Corps around Le Havre from March until the Army transfer.",[3,2,-4]),
    field(18,"Fritz Reinshagen","LXXXII Corps · 15th Army · Dunkirk and Calais",
      "After the move from Rochefort in April the division held the Channel coast between Dunkirk and Calais. III Battalion contained four Flak batteries.",[3,2,-4]),
    field(19,"Erich Baeßler","LXXXIX Corps · 15th Army · Middelburg",
      "Formed at Bergen near Celle on 1 March, the division moved through Chartres to Walcheren and Zuid-Beveland in July.",[3,3,2,-4]),
    field(20,"Erich Fronhöfer","German forces in Denmark · Aalborg",
      "The division formed at Munsterlager on 8 March. In August it absorbed remnants of Flieger Regiment 23. The chart follows the later four-battalion artillery table.",[3,3,2,-4]),
    field(21,"Richard Schimpf","VIII Corps · 16th Army · Staraya Russa",
      "Regiment 43 transferred from the canceled 22nd. Its history confirms the three battalions and the November transfer as Jäger Regiment 43 (L). The artillery regiment formed in summer.",
      undefined,{related:["22lfd"]}),
    {
      id:"22lfd",n:22,type:"lwfield",title:"22nd Luftwaffe Field Division HQ",german:"Stab der 22. Luftwaffen-Feld-Division",
      date:"January 1943",commander:"",higher:"Army Group North · Staraya Russa",...separate,reg:[],battalions:0,
      note:"The planned division never took the field. Regiment 43 and the men of Regiment 44 went to the 21st. The headquarters survived into 1943 and supplied the staff of the 23rd Flak Division. The two histories disagree on the transfer month.",
      related:["21lfd","23flak"],source:fieldSource("lfd22"),source2:fieldSource("ljr43"),source3:holm("flak/23fladiv.htm")
    }
  ];

  const history="https://www.generalstaff.org/NAF/Pt_I_1939-1940/939gxik.pdf";
  const goeringSource=unit=>holm("goering/"+unit+".htm");
  const parachute=(n,date,commander,higher,reg,note,details)=>({
    id:n+"fj",n,type:"airborne",title:ordinal(n)+" Parachute Division",german:n+". Fallschirmjäger-Division",
    date:date+" 1943",commander,higher,reg,note,...separate,badge:n<4?"fj"+n:undefined,
    battalions:3,svc:false,auxiliary:"airborne",at:n,atCompanies:6,atTypes:Array(6).fill("lightAT"),
    pioneer:n,pioneerNumbers:[1,2,3,4],signal:n,source:paraSource(n+"fjd"),source2:paraSource("far"+n),
    source3:paraSource("fspzj"+n),source4:paraSource("fspibtl"+n),...details
  });
  const other=[
    parachute(1,"July","Richard Heidrich","XIV Corps · Sicily",[1,3,4],
      "The 7th Air Division became the 1st Parachute Division in France on 1 May. Its first elements reached Sicily on 12 July. The artillery regiment kept I and III Battalions after II Battalion transferred to the 2nd Parachute Division.",
      {art:"Parachute Artillery Regiment 1",batteries:2,artCodes:["I/1","III/1"],gunBatteries:[4,4],
        batteryNumbers:[[1,2,3,4],[9,10,11,12]],related:["2fj"],source5:paraSource("fsflakabt1"),source6:paraSource("fsmgbtl1")}),
    parachute(2,"June","Hermann-Bernhard Ramcke","XI Air Corps · Army Group D · Alès and Nîmes",[2,6,7],
      "The division formed around Regiment 2 in western France in February. I Battalion of Parachute Artillery Regiment 2 was the former II Battalion of Regiment 1. The other artillery battalions followed in 1944.",
      {artBn:"I/2",gunBatteries:[4],related:["1fj","4fj"]}),
    parachute(3,"November","Walter Barenthin","Formation at Reims",[],
      "The formation order of 1 November set a target date of 1 February 1944. Regiments 5, 8 and 9 and the artillery began forming in January. The November entry shows the headquarters only.",
      {...separate,staffOnly:true,battalions:0,auxiliary:null,source3:paraSource("fjr5"),source4:paraSource("fjr8"),source5:paraSource("fjr9")}),
    parachute(4,"November","Heinrich Trettner","Formation at Venice",[],
      "The division began forming on 5 November around three battalions from the 2nd Parachute Division. The chart shows them under their original designations. They supplied the nuclei of Regiments 10, 11 and 12 in January 1944.",
      {...separate,staffOnly:true,battalions:0,related:["2fj"],source3:paraSource("fjr10"),source4:paraSource("fjr11"),source5:paraSource("fjr12")}),
    {
      id:"hg",type:"lwfield",title:"Hermann Göring Panzer Division",german:"Panzer-Division Hermann Göring",
      date:"July 1943",commander:"Paul Conrath",higher:"Luftwaffe · Sicily",short:"HG",badge:"hg",mark:"tank",code:"Pz",...separate,
      reg:["Panzer Regiment Hermann Göring","Panzergrenadier Regiment 1","Panzergrenadier Regiment 2"],battalions:[3,2,2],
      note:"The former General Göring Division rebuilt in Italy after the loss of its Tunisian elements. The chart combines the July division list with the 1943 regimental tables. Company roles and vehicle mixes are illustrative. The artillery table repeats Battery 9, counted once here.",
      source:goeringSource("divhg1"),source2:goeringSource("panzerhg"),source3:goeringSource("grenhg1"),
      source4:goeringSource("grenhg2"),source5:goeringSource("flakhg"),source6:goeringSource("artyhg1"),source7:goeringSource("aufklhg1")
    },
    {
      id:"brandenburg",type:"special",title:"Brandenburg Division",german:"Division Brandenburg",short:"Br",
      date:"April 1943",commander:"Alexander von Pfuhlstein",higher:"Wehrmacht Operations Staff",...separate,
      reg:[1,2,3,4],battalions:3,auxiliary:"brandenburg",mark:"infantry",
      note:"Special Formation Brandenburg became a division on 1 April. The four field regiments each had three battalions. Company assignments varied. The training regiment remained with the Abwehr as Lehr-Regiment Kurfürst.",
      source:lex("Divisionen/DivisionBrandenburg"),source2:history+"#page=1"
    },
    {
      id:"rhodos",type:"special",title:"Rhodes Assault Division",german:"Sturm-Division Rhodos",short:"Rh",
      date:"September 1943",commander:"",higher:"Army Group E · Rhodes",...separate,
      reg:["Rhodes Assault Regiment"],battalions:3,auxiliary:"rhodos",mark:"infantry",related:["22id","999af"],
      note:"The command formed on 31 May from troops in the Aegean, elements of the 22nd Infantry Division and men of the 999th who had missed the transports to Tunisia. The September return gives three infantry battalions, a tank group and mixed artillery. The chart uses representative equipment.",
      source:lex("SturmDivisionen/SDRhodos"),source2:lex("Sturmregimenter/SturmRgtRhodos"),
      source3:lex("ArtReg/AR999"),source4:history,source5:"http://niehorster.org/011_germany/43_organ/43-05-19_rhodos.html"
    }
  ];

  window.DESpecial43=[...mountains,...lights,...securityDivisions,...other,...airDefense,...luftwaffe];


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
      if(mode==="airborne")return j===4?company(co,no,"mg","Machine Gun Company","mg"):company(co,no,"parachute","Parachute Company","airborne");
      const motor=mode==="motor";
      return j===4?company(co,no,motor?"mobileMG":"mg","Machine Gun Company","mg"):
        company(co,no,motor?"motor42":"inf42","Rifle Company",motor?"motor":"infantry");
    });
  }
  function fourCompanyRegiment(d,add,prefix,num,count,mode="infantry",attached=null){
    const {diagramFor,row,ordinal}=DEUnits;
    const title=[prefix,num].filter(Boolean).join(" "),kind=mode==="guard"?"guard":"infantry";
    const co=diagramFor(title,num);
    const units=repeat(count,i=>battalion(d,ordinal(i)+" Battalion · "+title,kind,roman[i-1],num,
      unit=>fourCompanies(unit,i,mode),roman[i-1]+"/"+num));
    const hq=co("staffGroup","Regimental HQ","HQ","hq","")+(attached?attached(co):"");
    add("rgt-"+(num||"rhodos"),num?"Regt "+num:"Assault regiment",title,d.german,columns(units)+row("Regimental troops",hq),DE41Art.icon(title,kind,num,d.number,3));
  }

  window.DESecurity43=(d,add)=>{
    const {diagramFor,column,row}=DEUnits;
    let body="",separateUnits="";
    const co=diagramFor(d.title,d.number);
    for(const r of d.guardUnits){
      const extra=unit=>{
        if(r===1)return company(unit,14,"at","Antitank Company","at");
        if(r===5||r===6)return company(unit,13,"engineer","Pioneer Company","engineer");
        if(r===360)return company(unit,14,"infGun","Infantry Gun Company","arty");
        return "";
      };
      if([1,5,6,190,318,360,375,601,608,610,613].includes(r))
        fourCompanyRegiment(d,add,"Security Regiment",r,r===610?2:3,"guard",extra);
      else {
        const name="Security Regiment "+r,unit=diagramFor(name,r);
        body+=column(name,"Battalion assignments uncertain","guard",r,d.number,
          unit("staffGroup","Regimental HQ","HQ","hq","")+unit("localGuard","Security company example","","guard"),3);
      }
    }
    for(const r of d.guardHQ||[]){
      const name="Security Regiment "+r;
      body+=column(name,"Regimental staff","guard",r,d.number,
        diagramFor(name,r)("staffGroup","Regimental HQ","HQ","hq",""),3);
    }
    for(const n of [...d.securityBns||[],...d.localBns||[]]){
      const title=(d.securityBns?.includes(n)?"Security":"Landesschützen")+" Battalion "+n;
      body+=battalion(d,title,"guard",n,d.number,guard=>guard("guardDetail","Guard company example","","guard"));
    }
    if(d.easternBn)body+=battalion(d,"Eastern Battalion "+d.easternBn,"infantry",d.easternBn,d.number,
      unit=>unit("inf42","Rifle company example","","infantry"));
    for(const n of d.policeCompanies||[])separateUnits+=co("police","Field Police Company "+n,n,"police");
    if(d.n===454)body+=column("Eastern Cavalry Regiment 454","Regimental troops","recon",454,d.number,
      co("staffGroup","Regimental HQ","HQ","hq","")+co("mounted","Mounted squadron example","","recon"),3);
    if(d.police)body+=battalion(d,d.police,"police",d.police.split(" ")[0],d.police.split(" ").pop(),
      police=>police("localGuard","Guard company example","","police"),d.number);
    if(d.n===203)separateUnits+=co("localGuard","Eastern Infantry Company 1/203",1,"guard");
    for(const title of d.horseUnits||[]){
      if(title.includes("Battalion"))body+=battalion(d,title,"recon",d.number,d.number,
        unit=>unit("mounted","Mounted squadron example","","recon"));
      else separateUnits+=co("mounted",title,"","recon");
    }
    if(d.armorCompany){
      DE41Models.models.securityTank={
        note:"The light tanks illustrate a patrol. The available list does not specify vehicle types or strengths.",
        groups:[{name:"Company command",kit:{radio:1,car:1}},{name:"Tank patrol",kit:{pzII:2}},{name:"Support",kit:{truck:1}}]
      };
      separateUnits+=co("securityTank","Tank Company "+d.armorCompany,d.armorCompany,"tank");
    }
    if(body||separateUnits)add("security","Security troops","Other security units",d.german,
      (body?columns(body):"")+(separateUnits?row("Separate units",separateUnits):""));
  };

  window.DEAuxiliary43=(d,add)=>{
    const {row,diagramFor}=DEUnits;
    const co=diagramFor(d.title,d.number);
    const block=(id,label,title,body)=>add(id,label,title,d.german,columns(body));
    switch(d.auxiliary){
      case "jaeger42":{
        const transfers=[
          ["II/133","II/135","II/482"],
          ["I/130","I/135","I/486"]
        ];
        transfers.forEach((codes,i)=>{
          const reg=[25,40][i];
          add("nucleus-"+reg,"To Regt "+reg,"Reserve battalions for Jäger Regiment "+reg,"Predecessors · Conversion on 1 February 1944",
            columns(codes.map(code=>battalion(d,"Reserve Grenadier Battalion "+code,"infantry",...code.split("/"),
              unit=>unit("training","Reserve company example","","infantry"),code)).join("")));
        });
        break;
      }
      case "mountain54":
      case "mountain94":
        block("mountain","Mountain troops","Additional mountain battalions",
          battalion(d,"Mountain Infantry Battalion "+d.svc,"mountain",d.svc,d.n,unit=>
            unit("mountainRifle","Mountain company example","","mountain"))+
          (d.n===1?battalion(d,"Prisoner-of-War Mountain Porter Battalion 54","transport",54,1,()=>""):""));
        break;
      case "ski82":
        block("ski","Ski troops","Ski troops",battalion(d,"Ski Battalion 82","mountain",82,7,unit=>
          unit("mountainRifle","Rifle company example","","mountain")));
        break;
      case "cycle704":
        add("bicycle","Bicycles","Bicycle troops",d.german,row("Independent company",co("reconCycle","Bicycle Company 704",704,"recon")));
        break;
      case "brandenburg":
        for(const r of d.reg)fourCompanyRegiment(d,add,"Brandenburg Regiment",r,3);
        block("special","Other units","Other battalions",
          battalion(d,"Coastal Jäger Battalion","infantry","","Br",unit=>unit("inf42","Rifle company example","","infantry"))+
          battalion(d,"Legionnaire Battalion","infantry","","Br",unit=>unit("inf42","Rifle company example","","infantry"))+
          battalion(d,"Signals Battalion","signals","","Br",unit=>unit("liaison","Signal company example","","signals")));
        break;
      case "rhodos":
        fourCompanyRegiment(d,add,"Rhodes Assault Regiment","",3,"infantry",unit=>
          company(unit,13,"infGun","Infantry Gun Company","arty")+company(unit,14,"motorAT","Antitank Company","at")+
          unit("regEngineer","Motorized Pioneer Platoon","","engineer","platoon")+unit("liaison","Signal Platoon","","signals","platoon"));
        block("combat","Other arms","Armor, reconnaissance and artillery",
          battalion(d,"Rhodes Tank Group","tank","","Rh",unit=>
            unit("motorAT","Motorized Antitank Company","","at")+unit("pzIII43","Medium Tank Company","","tank")+
            unit("stug43","Assault Gun Company","","arty"))+
          battalion(d,"Armored Reconnaissance Battalion 999","recon",999,"Rh",unit=>
            company(unit,1,"scout42","Armored Car Company","recon")+company(unit,2,"motor42","Motorized Company","motor")+
            company(unit,3,"support42","Motorized Company","support")+company(unit,4,"motorAT","Antitank Company","at"))+
          battalion(d,"IV Battalion · Artillery Regiment 999","arty","IV",999,unit=>
            unit("motorHeavy","Heavy Battery","","arty")+repeat(2,i=>unit("motorLight","Light Battery "+i,"","arty")),"IV/999"));
        add("support","Support","Independent companies and services",d.german,
          row("Combat support",co("flakPz","Self-propelled Flak Company","","flak")+co("engineerMotor","Pioneer Company 999",999,"engineer")+
            co("liaison","Panzer Signal Company","","signals"))+
          row("Supply and maintenance",co("supply","Supply Company 999",999,"supply")+co("maintenance","Workshop Company 999",999,"maintenance")+
            co("bakery","Bakery Company 999",999,"supply")+co("butcher","Butchery Company 999",999,"supply"))+
          row("Other services",co("medicalMotor","Medical Company 1/999",1,"medical")+co("ambulanceColumn","Ambulance Platoon 999",999,"medical","platoon")+
            co("police","Field Police Detachment 999",999,"police","")+co("post","Field Post Office","","post","")));
        break;
      case "airborne":
        if(d.n===4){
          const units=[["I",2],["II",6],["I",1]];
          block("nucleus","Battalions","Battalions transferred to Venice",
            units.map(([bn,r],i)=>battalion(d,bn+" Battalion · "+(i===2?"Air Landing Assault":"Parachute")+" Regiment "+r,"airborne",bn,r,
              unit=>fourCompanies(unit,bn==="I"?1:2,"airborne"),bn+"/"+r)).join(""));
        }
        if(d.n===1)block("parachute","Airborne support","Other parachute battalions",
          battalion(d,"Parachute Machine Gun Battalion 1","mg",1,1,unit=>repeat(3,i=>company(unit,i,"mg","Machine Gun Company","mg")))+
          battalion(d,"Parachute Flak Battalion 1","flak",1,1,unit=>
            company(unit,1,"flakLight","Antiaircraft Battery","flak")+company(unit,4,"flakLight","Antiaircraft Battery","flak"))+
          battalion(d,"Parachute Medical Battalion 1","medical",1,1,unit=>unit("medicalMotor","Medical company example","","medical")));
        break;
      case "flakSignals":{
        const n=d.n,num=n+120;
        if([2,5,6,9,11,12,15,17,18,19,23].includes(n))
          add("signals","Signals","Signal operations",d.german,
            row("Separate company",co("liaison","Luftwaffe Signal Operations Company "+num,num,"signals")));
        else block("signals","Signals","Signal troops",
          battalion(d,"Luftwaffe Signals Battalion "+num,"signals",num,n,unit=>unit("liaison","Signal company example","","signals")));
        break;
      }
    }
  };

  function goering(d,add){
    const {diagramFor,row}=DEUnits;
    const co=diagramFor(d.title,"HG");
    const regiment=(id,label,title,kind,body,staff="")=>add(id,label,title,d.german,
      columns(body)+row("Regimental troops",co("staffGroup","Regimental HQ","HQ","hq","")+staff),
      DE41Art.icon(title,kind,"","HG",3));
    regiment("panzer","Panzer",d.reg[0],"tank",
      [[1,2,3,4],[6,7,8],[9,10,11,12]].map((numbers,i)=>{
        const assault=i===2;
        return battalion(d,roman[i]+" Battalion · "+(assault?"Assault guns":"Tanks"),assault?"arty":"tank",roman[i],"HG",
          unit=>numbers.map(no=>company(unit,no,assault?"stug43":i?"pzIV43":"pzIII43",assault?"Assault Gun Battery":"Tank Company",
            assault?"arty":"tank")).join(""),roman[i]+"/HG");
      }).join(""));
    for(const r of [1,2]){
      const title=d.reg[r],unit=diagramFor(title,r);
      regiment("grenadier-"+r,"Regt "+r,title,"motor",
        repeat(2,i=>battalion(d,ordinal(i)+" Battalion · "+title,"motor",roman[i-1],r,
          part=>fourCompanies(part,i,"motor"),roman[i-1]+"/"+r)),
        company(unit,9,"motorGun","Infantry Gun Company","arty")+company(unit,10,"motorAT","Antitank Company","at")+
        company(unit,11,"engineerMotor","Pioneer Company","engineer"));
    }
    regiment("artillery","Artillery","Panzer Artillery Regiment Hermann Göring","arty",
      repeat(4,i=>battalion(d,roman[i-1]+" Artillery Battalion","arty",roman[i-1],"HG",unit=>
        repeat(3,j=>company(unit,3*(i-1)+j,i===4?"motorHeavy":"motorLight","Gun Battery","arty")),roman[i-1]+"/HG")),
      company(co,13,"nebel42","Nebelwerfer Battery","arty"));
    regiment("flak","Flak","Flak Regiment Hermann Göring","flak",
      repeat(2,i=>battalion(d,roman[i-1]+" Mixed Flak Battalion","flak",roman[i-1],"HG",unit=>
        repeat(i===1?5:7,j=>company(unit,(i===1?0:5)+j,j<=3?"flakHeavy":"flakLight",
          j<=3?"Heavy Battery":"Light Battery","flak")),roman[i-1]+"/HG")));
    add("support","Support","Divisional support","Representative company equipment",
      columns(battalion(d,"Panzer Reconnaissance Battalion","recon","","HG",unit=>
        company(unit,1,"scout42","Armored Car Company","recon")+repeat(3,i=>company(unit,i+1,"motor42","Motorized Company","motor"))+
        company(unit,5,"support42","Heavy Company","support")+company(unit,6,"flakPz","Light Flak Company","flak"))+
      battalion(d,"Panzer Pioneer Battalion","engineer","","HG",unit=>repeat(3,i=>company(unit,i,"engineerMotor","Pioneer Company","engineer")))+
      battalion(d,"Panzer Signals Battalion","signals","","HG",unit=>company(unit,1,"wire","Telephone Company","signals")+
        company(unit,2,"radio","Radio Company","signals")))+
      row("Supply and services",co("supply","Supply Company","","supply")+co("maintenance","Workshop Company","","maintenance")+
        co("medicalMotor","Medical Company","","medical")+co("transport","Transport Column","","transport","")));
  }
  window.DELuftwaffe43=(d,add)=>{
    if(d.id==="hg")return goering(d,add);
    const {diagramFor,ordinal,row}=DEUnits;
    const {n,reg,battalions,artillery}=d;
    if(n===22)return;
    const co=diagramFor(d.title,d.number);
    if(reg.length)for(const r of reg)
      fourCompanyRegiment(d,add,"Luftwaffe Jäger Regiment",r,battalions);
    else add("infantry","Infantry","Independent infantry battalions","Four companies per battalion · Directly under division headquarters",
      columns(repeat(battalions,i=>battalion(d,ordinal(i)+" Infantry Battalion","infantry",roman[i-1],n,
        unit=>fourCompanies(unit,1,"infantry"),roman[i-1]+"/"+n))));
    if(artillery.length){
      const title="Luftwaffe Artillery Regiment "+n;
      let seq=n===5?6:0;
      // A negative count denotes the regiment's Flak battalion. Battery numbers run across the regiment.
      const units=artillery.map((count,i)=>{
        const flak=count<0;
        if(n===5)i+=2;
        return battalion(d,roman[i]+" Battalion · "+(flak?"Flak":"Artillery"),flak?"flak":"arty",roman[i],n,unit=>
          repeat(Math.abs(count),j=>company(unit,++seq,flak?(j===1?"flakHeavy":"flakLight"):"fieldGuns",
            flak?"Antiaircraft Battery":"Gun Battery",flak?"flak":"arty")),roman[i]+"/"+n);
      }).join("");
      add("artillery","Artillery",title,"Battery numbers follow the regimental history. Gun types are illustrative.",
        columns(units)+row("Regimental troops",(n===5?"":co("artyHQ","Regimental HQ","HQ","hq",""))+
        repeat(artillery.length,i=>co("lightColumn",ordinal(i)+" Light Transport Column",i,"transport",""))),
        n===5?"":DE41Art.icon(title,"arty",n,d.number,3));
    }
    let support=battalion(d,"Antitank Battalion "+n,"at",n,n,unit=>
      repeat(3,i=>company(unit,i,"at","Antitank Company","at")));
    if(n===7||n===8)support+=battalion(d,"Artillery Battalion "+n,"arty",n,n,unit=>
      repeat(2,i=>company(unit,i,"fieldGuns","Gun Battery","arty"))+company(unit,3,"stug43","Assault Gun Battery","arty"))+
      battalion(d,"Flak Battalion "+n,"flak",n,n,unit=>
        repeat(3,i=>company(unit,i,i===1?"flakHeavy":"flakLight","Antiaircraft Battery","flak")));
    if(n>=11)support+=battalion(d,"Pioneer Battalion "+n,"engineer",n,n,unit=>
      repeat(3,i=>company(unit,i,"engineer","Pioneer Company","engineer"))+unit("engineerTrain","Pioneer Column","","transport",""));
    let separateUnits="";
    if(n<=10)separateUnits+=co("engineer","Pioneer Company","","engineer");
    if(n===16||n===18)separateUnits+=co("cyclePlatoon","Reconnaissance Platoon","","recon","platoon");
    else if(![5,9,10].includes(n))separateUnits+=co("reconCycle",n<16||n===19||n===20?"Bicycle Company":"Reconnaissance Company","","recon");
    separateUnits+=co("liaison","Signal Company","","signals");
    add("support","Support","Divisional support","Company and battery equipment is illustrative.",
      columns(support)+(separateUnits?row("Independent units",separateUnits):""));
    const service=diagramFor("Luftwaffe Field Division "+n+" · Supply Command",n);
    add("supply","Supply","Divisional supply command",d.german,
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
