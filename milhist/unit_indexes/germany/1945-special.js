"use strict";
// Annual entries use fresh locations, returns and status. Keep earlier establishments
// only as diagram templates for units still listed with the same regiments.
(() => {
  const previous=new Map(DESpecial44.map(d=>[d.id,d]));
  const lex=path=>"https://www.lexikon-der-wehrmacht.de/Gliederungen/"+path+"-R.htm";
  const holm=path=>"https://www.ww2.dk/ground/"+path+".htm";
  const ts=(v,p)=>"https://www.bundesarchiv.de/assets/bundesarchiv/de/Downloads/Tessin/Bd_"+v+"_ocr.pdf#page="+p;
  const naf=title=>"local:George Nafziger · "+title;
  const norway=naf("German Army Command · 20th Mountain Army · January 1945 (945GAAC)");
  const italy=naf("German Army in Italy · 9 April 1945 (945GDMA)");
  const southeast=naf("German Army Group E · 30 April 1945 (945GDAA)");
  const courland=naf("German Army Group Courland · 12 April 1945 (945GDAD)");
  const ord=n=>n+([11,12,13].includes(n)?"th":({1:"st",2:"nd",3:"rd"}[n%10]||"th"));
  const base={reg:[],battalions:0,art:false,heavy:false,recon:false,at:false,pioneer:false,signal:false,svc:false};
  const stamp=date=>date+" 1945";
  const named=(id,type,title,german,date,higher,note,source,detail={})=>({
    ...base,id,type,title,german,date:stamp(date),higher,note,source,...detail
  });
  function refresh(id,date,commander,higher,note,detail={}){
    const d={...previous.get(id)};
    for(const k of ["source4","source5","source6","source7","planned","staffOnly","related","transport","flakBns","flakBrigade"])delete d[k];
    return {...d,date:stamp(date),commander,higher,note,...detail};
  }
  const mountains=[
    refresh("1geb","April","August Wittmann","III Panzer Corps · 6th Army · Alps",
      "The division received the Volks designation in March. Regiments 98 and 99 remained in place. The supporting arms use the earlier establishment as a guide after the fighting around Lake Balaton.",
      {title:"1st Volks Mountain Division",german:"1. Volks-Gebirgs-Division",extraMountain:false}),
    refresh("2geb","March","Willibald Utz","LXXXII Corps · 1st Army · Hunsrück",
      "After evacuation from Norway the division refitted and moved to the Saar front. The chart restores the divisional establishment after the temporary attachments in Finland.",
      {artCounts:[3,3,3],artLabels:null,recon:67}),
    refresh("3geb","February","Paul Klatt","XLIX Mountain Corps · 1st Panzer Army · Upper Silesia",
      "The division withdrew from Slovakia to Upper Silesia. Its final divisional roster gives Reconnaissance Battalion 83 and Antitank Battalion 95."),
    refresh("4geb","January","Friedrich Breith","XVII Corps · 1st Panzer Army · Tatra Mountains",
      "The two mountain regiments and independent Mountain Battalion 94 served on the Slovak front before the transfer to Upper Silesia."),
    refresh("5geb","9 April","Hans Steets","Army Group C · Italian Alps",
      "The April Italian return lists three battalions in each infantry regiment and three artillery battalions. The divisional history gives the antitank number as 95 where the April list prints 85.",
      {artCounts:[3,3,3],source4:italy}),
    refresh("6geb","January","Max-Josef Pemsel","Army Detachment Narvik · 20th Mountain Army · Norway",
      "The January return lists three cyclist companies, two antitank companies and five field replacement companies. Its four artillery battalions had 10, 8 and 11 mountain guns and eight heavy howitzers respectively.",
      {source4:norway,custom45:"arctic"}),
    refresh("7geb","January","August Krakau","Army Detachment Narvik · 20th Mountain Army · Norway",
      "Ski Battalion 82 and Bicycle Battalion 99 each had four companies. The January return adds a separate motorized hunting company and two replacement companies.",
      {source4:norway,custom45:"arctic"}),
    refresh("157geb","January","Paul Schricker","Army Group C · Western Alps",
      "The 157th remained on the Franco-Italian frontier. It took the number 8 in the closing months of the war. This entry preserves the preceding two-battalion organization of Regiment 297.",
      {related:["8geb"]}),
    refresh("157geb","9 April","Paul Schricker","XIV Panzer Corps · 14th Army · Northern Italy",
      "The former 157th Mountain Division fought in Italy under the new number. The April return gives three battalions for both regiments, including a third battalion in Regiment 297 absent from Tessin’s conversion list.",
      {id:"8geb",n:8,title:"8th Mountain Division",german:"8. Gebirgs-Division",badge:"mt8",source:lex("Gebirgsdivisionen/8GebD"),
        source2:ts(7,116),source4:italy,counts:[3,3],related:["157geb"]}),
    named("9geb-north","mountain","9th Mountain Division · North","9. Gebirgs-Division Nord","6 May","20th Mountain Army · Norway",
      "The April order of battle still calls this Group K. A message of 8 May assigned the new designation effective 6 May. The northern and Austrian groups had independent origins.",
      lex("Gebirgsdivisionen/9GebD"),{n:9,short:"9 N",badge:"mt9n",commander:"Mathias Kräutler",special44:true,custom45:"north",reg:[139,856],
        source2:ts(3,146),source3:norway,related:["140zbv","9geb-east"]}),
    named("9geb-east","mountain","9th Mountain Division · East","9. Gebirgs-Division Ost","25 April","III Panzer Corps · 6th Army · Semmering",
      "The formation order authorized a division from the Semmering battle group. The May army chart retained the name Kampfgruppe Raithel. The regimental staffs and company examples show the proposed organization.",
      lex("Gebirgsdivisionen/9GebD"),{n:9,short:"9 E",badge:"mt9e",special44:true,custom45:"east",reg:[154,155],source2:ts(3,146),related:["9geb-north"]}),
    named("188geb","mountain","188th Mountain Division","188. Gebirgs-Division","30 April","LXXXXVII Corps · Army Group E · Rijeka sector",
      "Four former reserve regiments became Mountain Regiments 901–904. The April army return lists Pioneer Battalion 1088 and a signal company. The chart shows company examples where battalion strengths are missing.",
      lex("Gebirgsdivisionen/188GebD"),{n:188,badge:"mt188",special44:true,custom45:"188",reg:[901,902,903,904],source2:ts(7,253),source3:southeast,related:["188res"]})
  ];
  const lights=[
    [5,"January","Friedrich Sixt","XXIII Corps · 2nd Army · Narew","The division withdrew to Pomerania in February. Artillery Regiment 5 and I/41 appear together in the division history."],
    [8,"February","Christian Philipp","LXXII Corps · 8th Army · Slovakia","After fighting in the Carpathians the division moved through Slovakia toward Moravia."],
    [28,"February","Ernst König","XXVI Corps · 4th Army · East Prussia","The division moved from XLI to XXVI Corps during the retreat in East Prussia."],
    [42,"9 April","Walter Jost","10th Army · Ravenna and Ferrara","The April return lists six Jäger and four artillery battalions. Supporting troops carry the divisional history’s 142 series.",{source4:italy}],
    [97,"February","Friedrich-Karl Rabe von Pappenheim","XI Corps · 1st Panzer Army · Upper Silesia","The division shifted from XLIX Mountain Corps to XI Corps in February. Its two regiments retained the numbers 204 and 207."],
    [100,"February","Otto Schury","VIII Corps · 17th Army · Silesia","The two Jäger regiments fought under 17th Army after the withdrawal to Silesia."],
    [101,"March","Walter Aßmann","XXIX Corps · 8th Army · Slovakia","The division had operated at battle group strength in February. The chart illustrates the parent organization."],
    [104,"30 April","Friedrich Stephan","Army Group E · Croatia","The final Southeast return lists three battalions in each Jäger regiment, three artillery battalions and Reconnaissance Battalion 104.",{source4:southeast,recon:104}],
    [114,"9 April","Hans-Joachim Ehlert","LI Mountain Corps · 14th Army · Northern Italy","The April return gives two regiments of three battalions each. The artillery number follows the division history where the return omits the final digit.",{source4:italy}],
    [117,"January","August Wittmann","XXXIV Corps · Army Group E · Syrmia","The unit moved from the Balkans to the lower Danube in spring. The January chart precedes its March attachment of fortress troops."],
    [118,"February","Hubert Lamey","XXII Mountain Corps · 2nd Panzer Army · Lake Balaton","The division had crossed from Syrmia to Hungary. The fourth artillery battalion belongs to its 1945 organization.",{artCounts:[3,3,3,3]}]
  ].map(([n,...args])=>refresh(n+"le",...args));
  lights.push(refresh("1ski","7 January","Gustav Hundt","XLIX Mountain Corps · 1st Panzer Army · Beskids",
    "The January establishment identifies two assault platoons per rifle company, a five-company Füsilier battalion and a captured T-34 company. Heavy Mortar Battalion 18 served as II/152.",
    {custom45:"ski",source3:naf("Organization German Ski-Jäger Division · 7 January 1945 (945GXAC)")}));

  // Most German Flak division reports stop in late 1944. Apply the documented
  // transfers and distinguish retained staffs from dated 1945 returns.
  const flak=[
    [1,"January","Otto Sydow","Berlin",null,"The December report includes the railway staff of Regiment 72. The command fought in Berlin in April."],
    [2,"January","Fritz Laicher","Eifel · 5th Panzer Army",["Assault 1","Assault 2","Assault 3","Assault 4"],"Assault Regiment 1 joined in November after the move to Trier. Regiments 8 and 182 left for separate brigades."],
    [3,"January","Alwin Wolz","Hamburg",[16,51,60,66,"Railway 122","Light 161"],"Regiment 61 transferred to Bremen in September. Railway Regiment 122 arrived in October."],
    [4,"January","Max Hecht","Duisburg · Ruhr",[24,44,46,64,103,"Light 74"],"Railway Regiment 112 left in October. The subsequent attachment of Regiment 117 ended in November."],
    [5,"February","Max Wachtel","Hamburg · Bad Segeberg",[],"The second headquarters directed the special weapons regiments after the destruction of the original division in Romania. The chart shows only identified staffs and signal units.",{title:"5th Flak Division (W)",german:"5. Flak-Division (W)",auxiliary:"specialFlak",specialReg:[155,255]}],
    [6,"January","Werner Anton","Courland",[41,43,151,164],"Regiment 164 joined in October. Regiment 136 moved on to the 18th Flak Division."],
    [7,"23 February","Alfred Erhard","III Flak Corps · Mönchengladbach",[14,144,"Light 113"],"The strength report gives 99 heavy, 56 light or medium and 34 searchlight batteries. Regiment names follow the earlier return after Heavy Battalion 514 left in September."],
    [8,"January","Max Schaller","Bremen",null,"The December grouping included the two Bremen sectors, Osnabrück and Regiment 61."],
    [9,"1 February","Adolf Pirmann","Wörsbach · 1st Army",[27,42,169,"MG 200",45,86],"Regiments 45 and 86 arrived from the 13th in October. The staff moved to Germersheim in March.",{related:["13flak"]}],
    [10,"January","Franz Engel","I Flak Corps · Eastern Front",[7,48,153],"Regiment 17 transferred to the 17th Division. The second tour of Regiment 99 ended in November. The headquarters moved toward Lauban in March."],
    [11,"1 March","Oskar Kraemer","I Flak Corps · Friedberg",null,"The chart traces the Upper Silesian groups assigned when the division re-formed in August. Their March battery distribution is uncertain."],
    [12,"January","Werner Prellberg","Modlin and Łomża · Vistula front",null,"The four regimental staffs follow the December return. The division reached Danzig in March and withdrew to Swinemünde in April."],
    [13,"February","Adolf Wolf","19th Army · Todtnau",["FAS I",85,89],"Regiments 45 and 86 transferred to the 9th in October and 18 left in November. The other units passed to the 28th in March.",{related:["9flak","28flak"]}],
    [14,"January","Adolf Gerlach","Leipzig",[90,120,140,"Light 73"],"Regiments 33 and 138 left for separate brigades in November."],
    [15,"February","Hans-Wilhelm Doering-Manteuffel","Hungary",[4,12,133],"Regiment 104 left in November. Earlier reports also associate Regiment 133 with the 17th in September. Its subsequent assignment is uncertain."],
    [16,"January","Friedrich-Wilhelm Deutsch","Netherlands",null,"The November Dutch organization precedes the conversion of the headquarters to VI Flak Corps on 9 February."],
    [17,"February","Wilhelm Köppen","Silesia · Leitersdorf",[35,99,134,17],"Regiment 17 replaced the two departing staffs in September. Regiment 99 subsequently returned."],
    [18,"21 January","Günther Sachs","Königsberg · East Prussia",[87,116,125],"The new East Prussian command took over the Königsberg and Heiligenbeil groups and the 16th Flak Brigade.",{flakBrigade:16}],
    [19,"February","Paul Pavel","Nagykanizsa · Drava sector",null,"Following the retreat through the Balkans the headquarters reached Hungary. The regimental staffs follow the December return."],
    [20,"February","Theodor Herbert","V Flak Corps · Szombathely",[37,38,40],"The listing follows the Balkan assignment including Regiment 37 from September. The headquarters moved to Hungary."],
    [21,"February","Erich Gröpler","Wiesbaden",null,"The command left Darmstadt for Wiesbaden. The December list supplies the gun and searchlight staffs."],
    [22,"January","Friedrich Römer","Dortmund · Ruhr",[47,67,124,183,"Railway 112","Light 146"],"Railway Regiment 112 joined in November. The headquarters surrendered at Iserlohn in April."],
    [23,"February","Kurt Andersen","Bad Saarow · Oder front",[],"The February report identifies the battalions under five regimental staffs. The April ground defense assignments were different.",{auxiliary:"flakGroups",flakGroups:{7:["II/14",307,495,540,"Müller"],35:["I/16",205],53:["I/13","II/36",216,336,402],140:[117,121,185,647],182:["I/19","I/54",301,707]}}],
    [24,"January","Fritz Grieshammer","Vienna",[28,102,98,63,"Light 6"],"Regiment 63 joined the three Vienna sector groups in November."],
    [25,"January","Walter von Hippel","Brescia · Northern Italy",null,"The Brescia headquarters covered the Brescia, Bergamo and Trento areas with the December grouping."],
    [26,"January","Rudolf Eibenstein","Munich",null,"The Bavarian regiments follow the December list. Dissolution was ordered on 28 April."],
    [27,"April","Walter von Hippel","Pasewalk · Stettin",[6,171],"By April the staff had moved from the Oder Corps sector to Pasewalk. The 6th Flak Brigade held Stettin.",{auxiliary:"pasewalk",signalCompany:true}],
    [28,"February","Kurt von Ludwig","Herrenalb · Upper Rhine",null,"The November groups supplied the original organization. Units transferred from the 13th Division in March.",{related:["13flak"]}],
    [29,"1 March","Alexander Nieper","Oslo · Norway",[],"The division formed on 27 February from the 14th Flak Brigade. The March return lists battalions in the Narvik, Stavanger, Trondheim and Oslo sectors.",
      {auxiliary:"flakGroups",flakGroups:{83:[111,203,341,427,467,678,679],92:[352,515,526,569,782],152:[265,425,502],162:[171,511,561,562,675,726,781,"I/15"]}}],
    [30,"February","Egon Baur","Berlin · Railway air defense",[50,71,97,112,122,159].map(n=>"Railway "+n),"The staff came from the 5th Flak Brigade. Holm identifies Regiments 50 and 159 and marks 71, 97, 112 and 122 as uncertain."],
    [31,"January","Herbert Giese","Northern Germany",[],"The headquarters probably formed from the 2nd Flak Brigade. The available record gives no fixed regimental list.",{staffOnly:true}]
  ].map(([n,date,commander,place,regs,note,details])=>{
    const old=previous.get(n+"flak");
    const reg=regs?regs.map(r=>{
      const [key,num]=String(r).split(" ");
      const prefix=({Light:"Searchlight Regiment ",Assault:"Flak Assault Regiment ",Railway:"Railway Flak Regiment ",MG:"Flak Machine Gun Regiment "})[key];
      return prefix?prefix+num:"Flak Regiment "+r;
    }):old.reg;
    return named(n+"flak","special",ord(n)+" Flak Division",n+". Flak-Division",date,"Luftwaffe · "+place,note,holm("flak/"+n+"fladiv"),
      {n,commander,flak:true,reg,signalCompany:old?.signalCompany,auxiliary:n<=28?"flakSignals":null,...details});
  });

  const para=n=>holm("fallschirm/"+n+"fjd");
  const fjReg=n=>holm("fallschirm/fjr"+n);
  const groupH=naf("German Army Group H · 7 April 1945 (945GDBM)");
  const fjTable=naf("Parachute division company tables · 1 February 1944");
  const parachute=[
    [1,"9 April","Karl-Lothar Schulz","10th Army · Northern Italy",[1,3,4],
      "The Italian order of battle lists I and III Artillery Battalions. Its II–IV sequence for Regiment 3 conflicts with the regimental history. The latter supplies the I–III numbering used here.",
      {artCounts:[3,3],artLabels:["I/1","III/1"],source5:italy,source6:fjReg(3)}],
    [2,"7 April","Walter Lackner","Army Group H · Wesel",[2,7,23],
      "The April return still accounts for nine infantry battalions, three severely depleted. The planned March transfer into the 9th Division was cancelled.",{source5:groupH}],
    [3,"February","Richard Schimpf","LXXIV Corps · 5th Panzer Army · Eifel",[5,8,9],
      "The division withdrew from the Ardennes to the Eifel. The February artillery reorganization incorporated battalions from Parachute Artillery Regiment 4.",{replacement:4,mortars:true}],
    [4,"9 April","Heinrich Trettner","10th Army reserve · Northern Italy",[10,11,12],
      "The April Italian return lists one supporting artillery battalion. Holm says the division lacked an organic regiment after June 1944. The battery panel illustrates the support recorded in Italy.",
      {artCounts:[3],source5:italy}],
    [5,"January","Ludwig Heilmann","LIII Corps · 7th Army · Ardennes",[13,14,15],
      "The rebuilt division held the Bitburg and Martelange sector. The December Ardennes order supplies the artillery and infantry establishment before losses in the Eifel.",
      {replacement:4,mortars:true,source5:naf("Battle of the Bulge · 15 December 1944")}],
    [6,"7 April","Hermann Plocher","Army Group H · Lower Rhine",[16,17,18],
      "The complete regimental establishment is shown for comparison. The April strength report accounts for seven infantry battalions. The artillery reorganization of February is only partly documented.",{mortars:true,source5:groupH}],
    [7,"7 April","Wolfgang Erdmann","Army Group H · Lower Rhine",[19,20,21],
      "The former Erdmann division absorbed two fortress battalions in February. The April return rated five of its seven remaining infantry battalions as wrecked. The chart gives their parent structure.",{mortars:true,replacement:4,source5:groupH}],
    [8,"March","Walter Wadehn","II Parachute Corps · Wesel",[22,24,32],
      "Re-formed after the cancelled September order, this division had Regiments 22, 24 and 32. Holm lists no permanent artillery, antitank or Flak battalion at formation. Eight light batteries supported the division by April.",
      {source5:groupH,custom45:"lateFJ"}],
    [9,"April","Bruno Bräuer","XI SS Corps · 9th Army · Küstrin",[25,26,27],
      "The second formation was completed near Stettin. II/25 and III/26 flew into Breslau in February and were replaced. Their detached battalions took the numbers 67 and 68.",
      {replacement:4,custom45:"lateFJ",related:["609zbv"]}],
    [10,"April","Gustav Wilke","Graz · Austria",[28,29,30],
      "Three regiments formed around Graz. The artillery regiment formed separately in Luftgau XI. The chart excludes its batteries from the divisional roster.",{custom45:"lateFJ"}],
    [11,"8 April","Walter Gericke","Formation cancelled · Linz",[37,38,39],
      "The formation order was cancelled on 8 April. Men continued to arrive in Linz, but the three projected regiments did not assemble as a field division.",{planned:true,staffOnly:true,custom45:"lateFJ"}],
    [20,"5 April","Walter Barenthin","Assen · Oldenburg",[58,59,60],
      "The planned field training division used training regiments 2–4. Each regimental table specifies three battalions of five companies. Most personnel went to Oldenburg and assembly remained incomplete.",
      {custom45:"lateFJ",related:["fjers"]}],
    [21,"5 April","Walter Gericke","Northern Netherlands · Formation order",[61,62,63],
      "The order grouped three two-battalion regiments. Regiment 61 served with the 8th Division and 62 and 63 with the 9th. The latter two may each have fielded only one battalion.",
      {custom45:"lateFJ",related:["8fj","9fj","fjers"]}]
  ].map(([n,date,commander,higher,reg,note,detail])=>named(n+"fj","airborne",ord(n)+" Parachute Division",n+". Fallschirmjäger-Division",
    date,higher,note,para(n),{n,commander,reg,battalions:n===21?2:3,special44:true,badge:"fj"+n,
      ...(n===11?{}:{source2:fjReg(reg[0]),source3:fjReg(reg[1]),source4:fjReg(reg[2]),source7:fjTable}),
      ...(n<=10&&n!==8?{source8:holm("fallschirm/far"+n)}:{}),...detail}));
  const air=[
    refresh("11lfd","30 April","","Army Group E · Balkans",
      "The final return retained two regiments of three battalions and three artillery battalions. The supporting company layout follows the prior divisional return. In March the division reported four assault guns.",
      {source3:southeast,source4:naf("German Army Group F · 17 March 1945 (945GCAB)"),source5:naf("German Army Group F · 15 August 1944")}),
    refresh("14lfd","January","","20th Mountain Army · Norway",
      "The Norwegian return shows a mixed Norwegian and German first artillery battalion, French howitzers in the second and four assault guns with Unit 1014. Captured tanks are shown as a detachment.",
      {source3:norway,custom45:"norway"}),
    named("21lfd","lwfield","21st Luftwaffe Field Division HQ","Gruppe Barth · Stab 21. Feld-Division (L)","12 April","XVI Corps · 16th Army · Courland",
      "The field division had been dissolved in November 1944. The April order identifies its surviving staff as Group Barth with the 218th Division.",ts(4,169),
      {n:21,staffOnly:true,commander:"Barth",source2:courland,custom45:"staff"}),
    ...[1,2].map(n=>refresh(n===1?"hg":"hg2","February",n===1?"Max Lemke":"Georg Seegers",n===1?"Panzer Corps Großdeutschland · Oder-Neisse":"4th Army · East Prussia",
      n===1?"Holm places the second tank battalion at Grafenwöhr. The field battalion operated Companies 1, 3, 6 and 7. Tank types illustrate the equipment classes.":
      "The 2nd Division remained in East Prussia while its sister division moved to the Oder. The third battalion of Regiment 3 was apparently retained in Luftgau III.",
      {custom45:"hg",source4:holm("goering/grenhg"+2*n),source5:holm("goering/artyhg"+n),related:[n===1?"hg2":"hg"]})),
    named("fjers","airborne","Parachute Training and Replacement Division","Fallschirmjäger-Ausbildungs- und Ersatz-Division","13 January","Berlin-Tempelhof",
      "The January return identifies four training regiments, four replacement battalions and specialist schools. The command dissolved on 5 April to provide cadres for field training divisions.",
      holm("fallschirm/ersdiv"),{commander:"Walter Barenthin",short:"Ers",special44:true,custom45:"training",reg:[1,2,3,4],related:["20fj","21fj"]}),
    named("flakers","special","Flak Replacement Division","Flak-Ersatz-Division","February","Luftwaffe · Berlin",
      "The October 1944 reorganization left six replacement regiments. The seventh had already left in 1942.",
      holm("flak/ersdiv"),{commander:"Erich Alt",short:"Ers",mark:"flak",auxiliary:"training",reg:[1,2,3,4,5,6]}),
    named("lwtrain","lwfield","1st Luftwaffe Training Division","1. Luftwaffen-Ausbildungs-Division","April","Bernau and Oranienburg",
      "The first 7,000 men arrived by 11 April. The division list gives five training regiments. Parts of four were still expected when the headquarters assembled.",
      holm("infanterie/lwausdiv"),{commander:"Kurt Kleinrath",n:1,custom45:"training",reg:[1,2,3,4,5]})
  ];
  const staff=(n,date,where,note,p,detail={})=>named(n+"zbv","special","Division z.b.V. "+n,"Divisionsstab z.b.V. "+n,date,where,note,ts(11,p),
    {n,staffOnly:!detail.units&&!detail.auxiliary,auxiliary:"staff",...detail});
  const commands=[
    staff(140,"January","20th Mountain Army · Norway","Group K combined a reinforced mountain regiment with Jäger Battalion 3 and two artillery battalions. The late designation as the northern 9th Mountain Division followed in May.",315,
      {source:lex("DivisionsnzbV/140zbV"),source2:norway,source3:ts(3,146),commander:"Mathias Kräutler",auxiliary:"north",reg:[139],related:["9geb-north"]}),
    staff(300,"12 April","XVI Corps · 16th Army · Courland","The April return lists the divisional staff. Its Estonian border regiments belonged to the earlier Baltic organization.",315,{source:lex("DivisionsnzbV/300zbV"),source2:courland}),
    staff(331,"March","25th Army · South of Rotterdam","The staff transferred south in February. Its mixed command included territorial guards and naval coastal troops.",315,
      {source:lex("DivisionsnzbV/331zbV"),commander:"Erich Diestel",units:["Territorial guard detachment","Naval coast defense detachment"]}),
    staff(391,"9 February","V SS Corps · 9th Army · Oder","The former security division directed emergency units at Fürstenberg. The return includes two heavy Flak batteries and the bridge demolition team.",315,
      {source:lex("SichDiv/391SichDiv"),source2:ts(10,73),units:["Pioneer Blocking Battalion 953","Five alarm battalions","Volkssturm Battalion"],auxiliary:"oder"}),
    staff(601,"3 January","Army Group A · Kraków","The dated return lists three companies of Security Battalion 1028, a detached territorial guard company and two signals companies.",275,
      {source2:lex("DivisionsnzbV/601zbV"),units:["Fortress Regiment Staff 11","Security Battalion 1017","Security Battalion 1028","Landesschützen Battalion 528","Transport Security Battalion 595"],auxiliary:"krakow"}),
    staff(602,"January","Army Group A · General Government","The former Kraków field command controlled police, territorial guard and Luftwaffe construction units.",279,
      {units:["Landesschützen Regiment Staff 65","II Battalion · Police Regiment 25","Luftwaffe Construction Battalion 207/XVII","Luftwaffe Construction Battalion 207/XI"]}),
    staff(603,"January","Army Group A · Kielce sector","The January roster names four subordinate formations. Their company strengths are uncertain.",283,
      {units:["Fortress Machine Gun Battalion 62","Motorized Gendarmerie Battalion 1","Customs Border Battalion Mehl","Luftwaffe Construction Battalion 115/XIII"]}),
    staff(604,"February","3rd Panzer Army · Pomerania","The former von Tettau headquarters moved from the Netherlands and became Corps Group von Tettau.",287,{units:["Signals Battalion 1604"]}),
    staff(605,"January","4th Army · Lötzen","The former fortress staff led Battle Group Hauser. It dissolved in March.",290),
    staff(606,"February","Küstrin · Oder","The command moved east while its old signal and supply troops remained on the Lower Rhine.",294,
      {units:["Panzer Training Battalion 3","Alarm Battalion Potsdam","Alarm Battalion Spandau","Alarm Battalion Brandenburg","Police Battalion Bremen"]}),
    staff(607,"February","Pillau · East Prussia","The former Maeder staff assumed the fortress command at Pillau.",297,{signalCo:1607}),
    staff(608,"7 February","Army Group A successor · Oder front","The dated list identifies the Hellbach and Peter staffs, two police regiments, a gendarmerie battalion and local emergency troops.",300,
      {signalCo:608,units:["Police Regiment 1","Police Regiment Krause","Motorized Gendarmerie Battalion 6","Three alarm battalions","Six Volkssturm battalions"]}),
    staff(609,"March","17th Army · Breslau","The 609th staff controlled fortress troops. The later partial listing identifies three regiments. Airlifted battalions from Regiments 25 and 26 became Parachute Battalions 67 and 68.",303,
      {title:"Breslau Fortress Division · Staff 609",german:"Festungs-Division Breslau · Stab z.b.V. 609",source2:ts(14,34),source3:fjReg(25),source4:fjReg(26),
        signalCo:1609,units:["Parachute Battalion 67","Parachute Battalion 68","Artillery Regiment Breslau"],regGroups45:[["Breslau A",[1,2,3]],["Breslau J",[25,27,28]],["Breslau R.V.",["Fischer",55]]],related:["9fj"]}),
    staff(610,"April","Oder Corps · 3rd Panzer Army · Stettin","District IX supplied the staff and Signal Company 1610 to direct emergency formations.",306,{signalCo:1610}),
    staff(611,"26 January","Military District III · Brandenburg","The staff formed with Signal Company 1611. Tessin describes conflicting transfers to Division Döberitz and Staff 615.",309,{signalCo:1611,related:["615zbv"]}),
    staff(612,"February","Army Group Vistula · Pomerania","The district staff controlled emergency formations before conversion into the headquarters of the Oder Corps.",312,{signalCo:1612}),
    staff(613,"April","LXX Corps · 20th Mountain Army · Norway","The former Petsamo command directed Grenadier Brigades 193 and 503. The brigade company sequences follow their component histories.",315,
      {auxiliary:"hoop",reg:[193,503],source2:ts(7,278),source3:ts(11,22),source4:naf("Organization of German Army Troops · January 1944")}),
    staff(614,"February","Military Commander Denmark · Jutland","Called the North Jutland staff until 14 February. A March order assigned the headquarters to form the Jutland infantry division.",318),
    staff(615,"April","4th Panzer Army · Görlitz","A February reorganization linked this emergency command to the former 611th staff. It served under Panzer Corps Großdeutschland.",321,{related:["611zbv"]}),
    staff(616,"April","XII SS Corps · 1st Army · Middle Rhine","The command succeeded Division Rässler, which had been at Landau since February.",324),
    staff(617,"April","25th Army · Dutch coast","The staff of the 172nd Reserve Division directed troops on the Friesland coast.",327,{source2:lex("DivisionsnzbV/617zbV")}),
    staff(618,"April","Ruhr pocket","The former Hamburg divisional staff formed the new command during the encirclement.",330),
    staff(619,"April","Samland · East Prussia","The staff formed from the dissolved 286th Infantry Division.",332,{related:["286id"]})
  ];
  const security=[
    [52,"18th Army · Libau Fortress","The April return identifies the security staff as Libau Fortress Command.","Albrecht Baron Digeon von Monteton"],
    [201,"Army Group Courland reserve","The remnants served as a divisional staff in the army group reserve.","Anton Eberth"],
    [207,"North Courland Command · Eastern sector","The staff directed the eastern sector under North Courland Command.","Martin Berg"]
  ].map(([n,higher,note,commander])=>named(n+"sich","security",ord(n)+" Security Division HQ",n+". Sicherungs-Division", "12 April",higher,
    note+" The field regiments of the preceding year are omitted.",lex("SichDiv/"+n+"SichDiv"),{n,commander,source2:courland,staffOnly:true,guardUnits:[]}));
  const fortress=(id,title,german,date,higher,note,page,detail)=>named(id,"special",title+" Fortress Division","Festungs-Division "+german,
    date,higher,note,ts(14,page),{mark:"guard",auxiliary:"staff",...detail});
  const garrisons=[
    fortress("41fest","41st","41","January","Slavonski Brod","The former Peloponnese command converted to the 41st Infantry Division in January. The August 1944 island and coastal attachments had dispersed.",105,
      {n:41,german:"41. Festungs-Division",source:ts(5,105),staffOnly:true,related:["41id"]}),
    fortress("kreta","Crete","Kreta","7 January","Crete Command","The island garrison combined the former 746th Regiment with survivors of other formations. The artillery included 17 batteries of several national origins. Gun outlines indicate their class.",146,
      {short:"Kr",source:naf("Organization German Fortress Division Crete · 7 January 1945 (945GXAD)"),source2:naf("OB Southeast · 12 April 1945 (945GDBK)"),
        auxiliary:"crete"}),
    fortress("danzig","Danzig","Danzig","January","Danzig · Gdańsk","The field post list gives four subsectors with four companies each. The city fell on 28 March.",64,
      {short:"Da",auxiliary:"danzig"}),
    fortress("gotenhafen","Gotenhafen","Gotenhafen","February","Gotenhafen · Gdynia","Tessin records two naval battalions and one Luftwaffe battalion under the Gotenhafen name at Marienburg on 10 February. The full harbor garrison remains uncertain.",107,
      {short:"Go",units:["I Marine Battalion Gotenhafen","II Marine Battalion Gotenhafen","Luftwaffe Field Battalion Gotenhafen"]}),
    fortress("frankfurt","Frankfurt an der Oder","Frankfurt/Oder","22 February","9th Army · Oder","The army returns of 17 and 22 February group training, artillery, straggler and Volkssturm battalions under fortress regiments.",89,
      {short:"Fr",regGroups45:[[1,["Training","Stragglers","Alarm artillery"]],[2,["I Alarm artillery","II Alarm artillery"]],[3,["Alarm","Volkssturm"]],[4,["I Volkssturm","II Volkssturm"]]],
       units:["Fortress Infantry Battalion 1449","Fortress Machine Gun Battalion 84","Fortress Flak Battalion 829","Artillery Training Battalion 59","Fortress Artillery Battalion 1325","Fortress Artillery Battalion 1326","Fortress Artillery Battalion 3157","Pioneer Blocking Battalion 952","Fortress Antitank Group XXVI"]}),
    fortress("stettin","Stettin","Stettin","April","Stettin · Szczecin","Five regiments combined fortress, naval, emergency and replacement troops. The mid-April return gives twelve fortress antitank companies.",235,
      {short:"St",regGroups45:[[1,[1453,1454]],[2,[1455,1457]],[3,["Over","Roy"]],[4,["Benner","Laase"]],[5,["I Marine","Field replacement"]]],
       units:["Fortress Machine Gun Battalion 85","Fortress Machine Gun Battalion Stettin A","Fortress Artillery Battalion 3156","Fortress Artillery Battalion 3158","Pioneer Construction Staff 555"]}),
    fortress("warsaw","Warsaw","Warschau","January","XXXXVI Panzer Corps · 9th Army","The three four-battalion regiments included two machine gun battalions and an air force battalion. The staff dissolved on 27 February following evacuation.",263,
      {short:"Wa",regGroups45:[8,88,183].map(r=>[r,["I","II","III","IV"]]),signalCo:669,units:["I Battalion · Artillery Regiment 1320","II Battalion · Artillery Regiment 1320","Mortar Battalion 22","Mortar Battalion 23","Fortress Pioneer Battalion 67"]})
  ];
  const marine=[
    [1,[1,2,4],71,"15 April","XXXXVI Panzer Corps · Stettin","Three two-battalion regiments came from Naval Rifle Brigade North. The April officers’ list adds engineers and signals to the field post organization."],
    [2,[5,6,7],142,"April","Corps Ems · Weser and Aller","The division formed around Glückstadt and Itzehoe in March and entered combat on 5 April. Equipment and battalion layouts are illustrative."],
    [3,[8,9,10],211,"1 April","3rd Panzer Army · Swinemünde","The proposed naval reorganization of the 163rd Infantry Division is absent from the field post rolls. Regiment numbers are tentative. Tessin’s errata identify a new Artillery Regiment 234."]
  ].map(([n,reg,p,date,higher,note])=>named(n+"mar","special",ord(n)+" Naval Infantry Division",n+". Marine-Infanterie-Division",date,higher,note,
    ts(2,p),{n,reg,auxiliary:"marine",mark:"infantry",code:"Mar",badge:"mar"+n,battalions:n===3?0:2,...n===3?{source2:ts(2,354)}:{}}));

  commands.push(
    named("fischer","special","Fischer Special Division","Division z.b.V. Fischer","12 April","LXIX Corps · Army Group E",
      "The Southeast command list places an SS police mountain regiment under this temporary command. Other subordinate units are uncertain.",
      naf("OB Southeast · 12 April 1945 (945GDBK)"),{short:"Fi",auxiliary:"staff",units:["SS Police Mountain Regiment"]}),
    named("gilbert","special","Gilbert Special Division","Division z.b.V. Gilbert","13 May","Ems Corps · Northwest Germany",
      "The post-surrender command list records this staff beside Division z.b.V. 617. No subordinate roster is given.",
      naf("OB Northwest · 13 May 1945 (945GEAB)"),{short:"Gi",staffOnly:true}));
  window.DESpecial45=[...mountains,...lights,...parachute,...air,...flak,...security,...commands,...garrisons,...marine];

  const roman=["I","II","III","IV","V"];
  const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i+1)).join("");
  const cols=s=>s?'<div class="columns">'+s+"</div>":"";
  // Short helpers keep numbering local to the parent unit and preserve attachment labels.
  function toolsFor(d,add){
    const {diagramFor,row,column}=DEUnits;
    const {number}=d;
    const co=diagramFor(d.title,number);
    const hq=(c,label)=>c("staffGroup",label+" HQ","HQ","hq","");
    const bn=(title,kind,no,body,parent=number)=>column(title,d.german,kind,no,parent,((c)=>hq(c,"Battalion")+body(c))(diagramFor(title,no+"/"+parent)));
    const many=(c,count,key,label,kind,offset=0)=>repeat(count,i=>c(key,ord(i+offset)+" "+label,i+offset,kind));
    const troops=(body,extra="")=>add("support","Support","Divisional troops",d.german,cols(body)+(extra?row("Separate units",extra):""));
    const reg=(no,title,kind,body,extra="",label="Regt "+no)=>add("reg-"+kind+"-"+no,label,title,d.german,cols(body)+row("Regimental troops",
      hq(diagramFor(title,no),"Regimental")+extra),DE41Art.icon(title,kind,no,number,3));
    const rifle=(c,i,key="grenadier44",heavy="heavy44",kind="infantry",name="Rifle Company")=>
      many(c,3,key,name,kind,4*i-4)+c(heavy,ord(4*i)+" Heavy Company",4*i,"support");
    const simple=(title,kind,no,key,label,count=1)=>bn(title,kind,no,c=>count===1?c(key,label+" example","",kind):many(c,count,key,label,kind));
    const signal=no=>bn("Signals Battalion "+no,"signals",no,c=>c("wire","Telephone Company",1,"signals")+c("radio","Radio Company",2,"signals"));
    const pioneer=no=>simple("Pioneer Battalion "+no,"engineer",no,"pioneer45","Pioneer Company",3);
    const supply=()=>row("Supply and medical services",co("transport","Transport Company","","transport")+co("supply","Supply Company","","supply")+
      co("maintenance","Maintenance Company","","maintenance")+co("medical","Medical Company","","medical"));
    const guns=(no,rows,title="Artillery Regiment "+no)=>reg(no,title,"arty",rows.map(([name,items],i)=>bn(name,"arty",roman[i],c=>
      items.map(([model,n,label])=>c(model,"Battery "+n+(label?" · "+label:""),n,"arty")).join(""),no)).join(""),"","Artillery");
    const art=(no,counts,heavy=-1)=>{
      let k=0;
      guns(no,counts.map((count,i)=>[roman[i]+" Battalion · Artillery Regiment "+no,
        Array.from({length:count},()=>[i===heavy?"howitzer150_45":"howitzer105_45",++k])]));
    };
    return {diagramFor,row,column,co,hq,bn,many,troops,reg,rifle,simple,signal,pioneer,supply,guns,art};
  }
  function specialField(d,add){
    if(d.custom45==="training")return training(d,add);
    if(d.custom45==="lateFJ")return lateFJ(d,add);
    if(!d.custom45)return DEField44(d,add);
    const {n}=d;
    const {co,diagramFor,bn,many,troops,reg,rifle,simple,signal,pioneer,guns}=toolsFor(d,add);
    if(d.custom45==="ski"){
      for(const r of d.reg){
        const title="Ski Jäger Regiment "+r,c=diagramFor(title,r);
        reg(r,title,"mountain",repeat(3,i=>bn(roman[i-1]+" Battalion · "+title,"mountain",roman[i-1],
          u=>rifle(u,i,"ski45","skiHeavy45","mountain","Ski Company"),r)),
          c("skiSupport45","13th Motorized Support Company",13,"support")+c("pioneer45","15th Ski Pioneer Company",15,"engineer")+
          c("liaison","Signal Detachment","","signals","platoon")+c("regEngineer","Engineer Platoon","","engineer","platoon"));
      }
      guns(152,[["I Battalion",[1,2,3].map(i=>["howitzer105_45",i])],["Heavy Mortar Battalion 18 · II/152",[4,5,6].map(i=>["skiMortar45",i])],
        ["III Battalion",[7,8,9].map(i=>["howitzer105_45",i])],["IV Battalion",[10,11].map(i=>["volks150",i])]]);
      troops(bn("Ski Füsilier Battalion 1","recon",1,c=>many(c,2,"ski45","Ski Füsilier Company","recon")+many(c,2,"fusilier45","Bicycle Company","recon",2)+
        c("skiHeavy45","5th Heavy Company",5,"support"))+simple("Antitank Battalion 152","at",152,"skiStuG45","Assault Gun Company",2)+
        bn("Heavy Ski Battalion 1","support",1,c=>c("tow45","Heavy Antitank Company",1,"at")+c("skiGun45","Self-propelled Gun Company",2,"arty")+
          c("flak45","Mobile Flak Company",3,"flak")+c("skiTank45","4th Armored Company",4,"tank"))+
        pioneer(85)+signal(152)+simple("Ski Field Replacement Battalion","infantry",152,"skiTraining45","Replacement Company",2));
      return;
    }
    if(d.custom45==="arctic"){
      DEField44({...d,id:"norway"+n,field:false,extraSki:false,recon:false,artCounts:n===6?[3,2,3,2]:[3,3,3,3]},(id,...args)=>{
        if(id!=="support")add(id,...args);
      });
      const six=n===6,no=six?91:99;
      troops(simple("Bicycle Battalion "+(six?112:99),"recon",six?112:99,"reconLight44","Bicycle Company",six?3:4)+
        (six?bn("Antitank Battalion 47","at",47,c=>c("arcticAT45","1st Antitank Company",1,"at")+c("atBattery44","2nd Antitank Company",2,"at")):
          bn("Ski Battalion 82","mountain",82,c=>rifle(c,1,"alpine44","alpineMG44","mountain","Ski Company")))+
        pioneer(no)+bn("Signals Battalion "+no,"signals",no,c=>many(c,six?1:2,"wire","Telephone Company","signals")+c("radio","Radio Company",six?2:3,"signals"))+
        simple("Field Replacement Battalion "+(six?118:82),"infantry",six?118:82,"replacement45","Replacement Company",six?5:2),
        six?"":co("motor44","Motorized Jagd Company 82",82,"motor"));
      return;
    }
    const north=d.custom45==="north"||d.auxiliary==="north";
    if(north){
      DEAuxiliary44({...d,id:"140zbv",auxiliary:"finland"},(id,...args)=>{if(id!=="support")add(id,...args)});
      guns(931,[["Mountain Artillery Battalion 124",[1,2,3].map(i=>["alpineGuns44",i])],["Motorized Artillery Battalion 424",[1,2,3].map(i=>["motorLight",i])]]);
      if(d.id==="9geb-north")reg(856,"Fortress Regiment Headquarters 856","guard","","");
      troops(bn("Jäger Battalion 3","mountain",3,c=>rifle(c,1,"jaeger44","jaegerMG44","mountain","Jäger Company")+c("infGun","Infantry Gun Company","","arty")),
        co("pioneer45","Pioneer Company","","engineer")+co("wire","Telephone Company 2/99",2,"signals")+co("radio","Radio Company 1/99",1,"signals"));
      return;
    }
    for(const r of d.reg)reg(r,"Mountain Infantry Regiment "+r,"mountain","",
      diagramFor("Mountain Infantry Regiment "+r,r)("alpine44","Mountain company example","","mountain"));
    const east=d.custom45==="east",no=east?56:1088;
    reg(no,"Mountain Artillery Regiment "+no,"arty","",co("alpineGuns44","Mountain battery example","","arty"),"Artillery");
    troops(east?simple("Mountain Reconnaissance Battalion 56","recon",56,"reconLight44","Reconnaissance company"):pioneer(1088),
      east?co("pakBattery44","Antitank Company 48",48,"at")+co("engineer","Mountain Pioneer Company","","engineer"):co("liaison","Signal Company 1088",1088,"signals"));
  }
  window.DEField45=specialField;
  window.DESecurity45=(d,add)=>DESecurity44(d,add);
  function lateFJ(d,add){
    const {n}=d;
    const {co,column,diagramFor,bn,many,reg,rifle,troops,simple,signal,pioneer,art}=toolsFor(d,add);
    if(d.planned){
      add("plan","Formation plan","Projected regiments",d.german,cols(d.reg.map(r=>column("Parachute Regiment "+r,"Projected staff","airborne",r,n,"",3)).join("")));
      return;
    }
    for(const r of d.reg){
      const title="Parachute Regiment "+r,c=diagramFor(title,r);
      reg(r,title,"airborne",repeat(d.battalions,i=>bn(roman[i-1]+" Battalion · "+title,"airborne",roman[i-1],unit=>
        n>=20?many(unit,n===20?5:4,"alarmFJ44","Training Company","airborne",(i-1)*(n===20?5:4)):
          rifle(unit,i,"fjRifle44","fjHeavy44","airborne","Parachute Company"),r)),
        n>=20?"":c("fjRocket44","13th Support Company",13,"arty")+c("pakBattery44","14th Antitank Company",14,"at")+
          (r===32?"":c("fjEngineer44","15th Pioneer Company",15,"engineer")));
    }
    if(n===9)art(9,[3,3,3],2);
    let body=n===20?"":pioneer(n),extra="";
    if(n===20)reg("pi20","Parachute Pioneer Regiment 20","engineer","",co("fjEngineer44","Pioneer company example","","engineer"),"Pioneers");
    if(n<20)body+=signal(n);
    if(n===8||n===9)body+=simple("Field Replacement Battalion "+n,"airborne",n,"replacement45","Replacement company");
    if([9,10,20].includes(n))body+=simple("Parachute Antitank Battalion "+n,"at",n,"pakBattery44","Antitank battery");
    if(n===9||n===20)body+=simple("Parachute Flak Battalion "+n,"flak",n,"flakLight","Light battery");
    if(n>=20)body+=simple("Parachute Artillery Battalion "+n,"arty",n,"motorLight","Artillery battery");
    if(n===21)extra+=co("liaison","Signal Company 21",21,"signals")+co("pakBattery44","Antitank Company 21",21,"at")+co("mortar43","Mortar Company 21",21,"arty");
    if(n===20)body+=simple("Parachute Mortar Battalion 20","arty",20,"mortar43","Mortar company")+simple("Motor Transport Battalion 20","transport",20,"transport","Transport company");
    if(n===20||n===10)body+=simple("Medical Battalion "+n,"medical",n,"medical","Medical company");
    troops(body,extra);
  }
  function training(d,add){
    const {diagramFor,reg,troops,simple}=toolsFor(d,add);
    const fj=d.id==="fjers",aa=d.id==="flakers";
    const type=fj?"airborne":aa?"flak":"infantry";
    const place=fj?["Halberstadt","Wittstock","Celle","Salzwedel"]:aa?["Bad Saarow","Frankfurt","Munich","Gotha","Hamburg","Vienna"]:[];
    for(const r of d.reg){
      const title=(fj?"Parachute Training":aa?"Flak Replacement":"Luftwaffe Training")+" Regiment "+r+(place.length?" · "+place[r-1]:"");
      reg(r,title,type,"",diagramFor(title,r)(fj?"alarmFJ44":aa?"flakLight":"replacement45",aa?"Training battery example":"Training company example","",type));
    }
    if(fj)troops(["Aschersleben","Stendal","Nuremberg","Brandenburg"].map((name,i)=>simple("Parachute Replacement Battalion "+(i+1)+" · "+name,
      "airborne",i+1,"alarmFJ44","Training company")).join("")+
      [["Pioneer 1 · Uetersen","engineer","engineer"],["Pioneer 2 · Güstrow","engineer","engineer"],["Tank Destroyer · Tangermünde","at","at44"],
        ["Antitank · Hildesheim","at","pakBattery44"],["Artillery · Iserlohn","arty","motorLight"],["Mortar · Weißenwarthe","arty","mortar43"],
        ["Signals · Nuremberg","signals","radio"]].map(([title,kind,key])=>simple("Training Battalion · "+title,kind,"",key,kind==="arty"?"Training battery":"Training company")).join(""));
  }
  window.DELuftwaffe45=(d,add)=>{
    if(d.staffOnly)return;
    if(d.custom45==="training")return training(d,add);
    if(!d.custom45)return DELuftwaffe44(d,add);
    const {co,diagramFor,bn,many,reg,rifle,troops,simple,signal,guns,supply}=toolsFor(d,add);
    if(d.hg){
      DELuftwaffe44(d,(id,...args)=>{if(id==="artillery"||id==="support")add(id,...args)});
      if(d.n===1)reg("HG","Parachute Panzer Regiment Hermann Göring","tank",
        bn("I Battalion · Field companies","tank","I",c=>[1,3,6,7].map(no=>c(no<4?"panther44Co14":"pzIVCo14",ord(no)+" Tank Company",no,"tank")).join(""))+
        bn("II Battalion · Grafenwöhr","tank","II",()=>""));
      for(const r of d.reg){
        const title="Parachute Panzergrenadier Regiment "+r,c=diagramFor(title,r);
        reg(r,title,"motor",repeat(2,i=>bn(roman[i-1]+" Battalion · "+title,"motor",roman[i-1],unit=>rifle(unit,i,"motor44","motorHeavy44","motor","Motorized Company"),r)),
          c("motorGun","Infantry Gun Company","","arty")+c("motorAT","Antitank Company","","at")+c("engineerMotor","Pioneer Company","","engineer"));
      }
      return;
    }
    DELuftwaffe44(d,(id,...args)=>{if(id.startsWith("rgt-")||id==="supply")add(id,...args)});
    guns(14,[["I Battalion · Mixed guns",[1,2,3].map(i=>["norwayGuns45",i])],["II Battalion · Heavy guns",
      [["motorHeavy",4,"French howitzers"],["motorHeavy",5,"French howitzers"],["flakHeavy",6,"88 mm"]]]]);
    troops(bn("Antitank Battalion 14 (L)","at",14,c=>c("norwayATlight45","1st Antitank Company",1,"at")+c("norwayAT45","2nd Antitank Company",2,"at")+
      c("captured45","Captured tank detachment","","tank","platoon"))+
      bn("Pioneer Battalion 14 (L)","engineer",14,c=>c("cyclePioneer45","Bicycle Pioneer Company",1,"engineer")+c("engineerMotor","Motorized Pioneer Company",2,"engineer")+c("engineer","Pioneer Company",3,"engineer"))+
      simple("Füsilier Battalion 14 (L)","recon",14,"fusilier45","Füsilier company")+signal(14)+simple("Field Replacement Battalion 14 (L)","infantry",14,"replacement45","Replacement Company",3),
      co("stug1011","Assault Gun Unit 1014",1014,"tank"));
  };

  function garrison(d,add){
    const {co,bn,many,reg,rifle,troops,simple,signal,pioneer,guns,art,supply}=toolsFor(d,add);
    const n=d.n;
    if(d.id==="kreta"){
      reg(746,"Crete Fortress Grenadier Regiment","infantry",repeat(3,i=>bn(roman[i-1]+" Battalion","infantry",roman[i-1],c=>rifle(c,i),"Kr")),
        co("infGun","13th Infantry Gun Company",13,"arty")+co("at44","14th Antitank Company",14,"at")+co("lightColumn","Light Supply Column","","transport",""));
      const types={f:["fr155Crete","French 155 mm"],c:["cz100Crete","100 mm"],i:["it75Crete","Italian 75 mm"],h:["heavy210Crete","210 mm"],
        l:["light105Crete","105 mm"],y:["yugo105Crete","Yugoslav 105 mm"],u:["fieldGuns","105 mm · strength uncertain"]};
      let no=0;
      guns("Kr",["ffcciihl","fffcy","fulf"].map((items,i)=>[roman[i]+" Battalion · Former Army Battalion "+[283,1021,834][i],
        [...items].map(t=>[types[t][0],++no,types[t][1]])]),"Crete Fortress Artillery Regiment");
      troops(bn("Crete Armored Battalion","tank","",c=>c("french42","1st Light Armored Company",1,"tank")+c("motor44","2nd Reconnaissance Company",2,"recon"))+
        pioneer("Kr")+signal("Kr"),co("police","Military Police Company","","police"));
      add("supply","Supply","Crete Supply Troops",d.german,DEUnits.row("Transport and supply",many(co,2,"transport","Motor Transport Company","transport")+
        many(co,2,"supply","Supply Company","supply")+co("maintenance","Vehicle Maintenance Troop","","maintenance"))+
        DEUnits.row("Medical and food services",many(co,2,"medical","Medical Company","medical")+co("bakery","Bakery Company · Half present","","supply")+
        co("butcher","Butchery Company · Half present","","supply")+co("medicalMotor","Field Hospital 684","","medical","")));
      return;
    }
    if(d.auxiliary==="marine"){
      for(const r of d.reg)reg(r,"Naval Infantry Regiment "+r,"infantry",repeat(d.battalions,i=>
        bn(roman[i-1]+" Battalion · Regiment "+r,"infantry",roman[i-1],c=>rifle(c,i),r)));
      if(n===3){
        reg(234,"Artillery Regiment 234","arty","","","Artillery");
        troops([126,128].map(b=>bn("Naval Rifle Battalion "+b,"infantry",b,()=>"")).join(""));
        return;
      }
      art(n,n===1?[4]:[3,3,3],n===1?-1:2);
      troops(bn("Naval Füsilier Battalion "+n,"recon",n,c=>rifle(c,1,"fusilier45","heavy45","recon","Füsilier Company"))+
        simple("Naval Antitank Battalion "+n,"at",n,"tow45","Antitank Company",n===1?5:3)+simple("Naval Pioneer Battalion "+n,"engineer",n,"pioneer45","Pioneer Company",n===1?4:3)+
        simple("Naval Signals Battalion "+n,"signals",n,"liaison","Signal Company",n===1?4:2)+simple("Naval Field Replacement Battalion "+n,"infantry",n,"replacement45","Replacement Company",n===1?6:3));
      add("supply","Supply",n===1?"Naval supply troops":"Naval Supply Regiment 200",d.german,supply());
    }
  }
  window.DEAuxiliary45=(d,add)=>{
    const {co,bn,many,reg,troops,column,simple,row}=toolsFor(d,add);
    const n=d.n;
    switch(d.auxiliary){
      case "flakSignals":
      case "hoop":return DEAuxiliary44(d,add);
      case "north":return specialField(d,add);
      case "training":return training(d,add);
      case "marine":
      case "crete":return garrison(d,add);
      case "specialFlak":
        d.specialReg.forEach(r=>reg(r,"Flak Regiment "+r+" (W)","flak",""));
        troops(bn("Signals Battalion 155 (W)","signals",155,()=>""),
          co("liaison","Signal Operations Company 125",125,"signals"));
        return;
      case "flakGroups":
        for(const [r,groups] of Object.entries(d.flakGroups)){
          reg(r,"Flak Regiment "+r,"flak",groups.map(no=>bn("Flak Battalion "+no,"flak",no,c=>
            ([726,781,782].includes(no)?"":c("flakHeavy","Heavy battery example","","flak"))+
            ([502,511,561].includes(no)?"":c("flakLight","Light battery example","","flak")),r)).join(""));
        }
        if(n===29)troops("",co("liaison","Signal Operations Platoon 149",149,"signals","platoon"));
        else DEAuxiliary44({...d,auxiliary:"flakSignals"},add);
        return;
      case "pasewalk":
        DEAuxiliary44({...d,auxiliary:"flakSignals"},add);
        add("brigade","Brigade","6th Flak Brigade","Stettin",row("Brigade staff",co("staffGroup","Brigade HQ","HQ","hq","")),
          DE41Art.icon("6th Flak Brigade","flak",6,27,"division",{...d,brigade:true}));
        return;
      case "danzig":
        troops(["West","Northwest","East","Coast"].map(name=>column(name+" Subsector","Danzig Fortress","guard","","Da",
          many(co,4,"localGuard","Fortress Company","guard"))).join(""));
        return;
    }
    for(const [r,list] of d.regGroups45||[]){
      const title="Fortress Regiment "+r;
      const named=typeof r==="string";
      const code=named?r.split(" ").pop():r;
      reg(code,title,"guard",list.map((name,i)=>{
        const mg=d.id==="warsaw"&&i===3&&r!==183;
        const label=mg?"Fortress Machine Gun Battalion "+(r===8?24:25):name+" Battalion · "+title;
        return bn(label,mg?"mg":"guard",roman[i],unit=>unit(mg?"mg":"localGuard",mg?"Machine gun company example":"Fortress company example","",mg?"mg":"guard"),code);
      }).join(""));
    }
    let body="",extra=d.signalCo?co("liaison","Signal Company "+d.signalCo,d.signalCo,"signals"):"";
    const roles=[[/Flak/,"flak","flakLight"],[/Pioneer|Construction/,"engineer","engineer"],[/Panzer/,"tank","pzIVCo14"],
      [/Machine Gun/,"mg","mg"],[/Artillery/,"arty","fieldGuns"],[/Mortar/,"arty","mortar43"],[/Antitank/,"at","tow45"],
      [/Parachute/,"airborne","alarmFJ44"],[/Police|Gendarmerie/,"police","police"],[/Signals/,"signals","liaison"]];
    for(const name of d.units||[]){
      const [,kind,key]=roles.find(([re])=>re.test(name))||[null,"guard","localGuard"];
      const no=name.match(/\d+/)?.[0]||"";
      if(/Staff|Regiment/.test(name)&&!/Battalion/.test(name)){
        body+=column(name,d.german,kind,no,d.number,co("staffGroup","Regimental HQ","HQ","hq",""),3);
        continue;
      }
      const count=({Three:3,Five:5,Six:6})[name.split(" ")[0]]||1;
      body+=repeat(count,i=>bn(count===1?name:"Local Battalion "+i+" · "+name,kind,count===1?no:i,
        c=>name==="Security Battalion 1028"?many(c,3,key,"Security Company",kind):c(key,kind==="arty"||kind==="flak"?"Battery example":"Company example","",kind)));
    }
    if(d.auxiliary==="krakow")extra+=co("localGuard","4th Company · Landesschützen Battalion 995",4,"guard")+
      many(co,2,"liaison","Signal Company 706","signals")+co("medical","Medical Company 1601",1601,"medical");
    if(d.auxiliary==="oder")extra+=co("flakHeavy","1st Battery · Heavy Flak Battalion 656",1,"flak")+
      co("flakHeavy","3rd Battery · Heavy Flak Battalion 656",3,"flak")+co("engineer","Bridge Demolition Team","","engineer","section")+
      co("replacement45","SS Replacement Battalion · Field Company","","motor")+co("replacement45","SS Replacement Battalion · Reserve Company","","motor");
    if(d.id==="stettin")extra+=many(co,4,"tow45","Fortress Antitank Company · XXIV","at")+many(co,8,"tow45","Fortress Antitank Company · XXVII","at");
    if(body||extra)troops(body,extra);
  };
})();
