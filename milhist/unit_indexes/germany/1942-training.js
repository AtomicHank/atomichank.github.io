"use strict";
// The autumn split transferred training personnel into reserve formations.
// Earlier station returns are identified explicitly, separately from the
// date of the command. No automatic transfer of battalions to a new parent.
(() => {
  const lex="https://www.lexikon-der-wehrmacht.de/Gliederungen/";
  const ord=n=>n+([11,12,13].includes(n%100)?"th":(["th","st","nd","rd"][n%10]||"th"));
  const regiment=(branch,...nn)=>nn.map(i=>branch+" Replacement Regiment "+i);
  const infantry=(...nn)=>regiment("Infantry",...nn);
  const guns=(...nn)=>regiment("Artillery",...nn);
  const bn=(branch,...nn)=>nn.map(i=>branch+" Replacement Battalion "+i);
  const split=(branch,...nn)=>[...bn(branch,...nn),...nn.map(i=>branch+" Training Battalion "+i)];
  const engineers=(...nn)=>bn("Engineer",...nn);
  const motor=(...nn)=>bn("Motor Transport",...nn);
  const nr=n=>lex+"DivisionNr/DivisionNr"+n+"-R.htm";
  const replacement=(n,date,higher,reg,extra=[],detail={})=>({
    id:"nr"+n,n,type:"training",date:date+" 1942",title:"Replacement Division No. "+n,
    german:"Division Nr. "+n,source:nr(n),higher,reg,extra,...detail
  });
  function earlier(n,higher,rosterDate,note,detail={}){
    const u=DETraining.find(r=>r.n===n);
    const roster=rosterDate?"The earlier assignment list dates to "+rosterDate+". Individual postings in 1942 remain uncertain.":
      "The command history lists these assignments without a specific roster date.";
    return replacement(n,"June",higher,u.reg,u.extra,{
      rosterDate,children:u.children,source2:u.children?u.source:undefined,
      note:[note,roster].filter(Boolean).join(" "),...detail
    });
  }
  function mobile(n,date,location,reg,extra,detail={}){
    return replacement(n,date,location,reg,extra,{title:"Motorized Replacement Division No. "+n,
      german:"Division Nr. "+n+" (mot.)",mark:"motor",...detail});
  }
  const commands=[
    earlier(141,"Insterburg · Wehrkreis I","22 June 1941","The staff returned from Prague to East Prussia in July 1941."),
    replacement(143,"June","Warthegau · Attached to Wehrkreis III",
      [...infantry(68,76,208),...guns(168)],[],{rosterDate:"August 1941",
      note:"The August 1941 list follows the move from Frankfurt an der Oder. The division continued to answer to Military District III."}),
    earlier(147,"Augsburg · Wehrkreis VII"),
    earlier(148,"Metz · Replacements for Wehrkreis VIII",null,"",{commander:"Hermann Böttcher"}),
    earlier(151,"Allenstein · Wehrkreis I","22 June 1941","The staff returned to East Prussia after service in the Protectorate."),
    earlier(152,"Kulm · Replacements for Wehrkreis II","22 June 1941","In September the training staff moved to Graudenz. Division No. 402 assumed responsibility for the replacement units.",{related:["nr402"]}),
    replacement(153,"September","Potsdam · Wehrkreis III",[...infantry(23,218,257),...guns(3)],engineers(3),{
      commander:"Diether von Böhm-Bezing",source2:lex+"ResDiv/153ResDiv-R.htm",
      note:"The chart identifies the training elements that became the 153rd Reserve Division. Division No. 463 took over the replacement units."}),
    earlier(154,"Dresden · Wehrkreis IV","June 1940","The earlier roster precedes the transfer of units between the two district commands.",{commander:"Friedrich Altrichter"}),
    mobile(155,"June","Ludwigsburg · Wehrkreis V",[...regiment("Rifle",5),...regiment("Motorized Infantry",25)],
      [...bn("Tank",7),...bn("Cavalry",18),...bn("Antitank",5),...bn("Motorized Artillery",260),...bn("Observation",5),...bn("Armored Engineer",5),...motor(5,25)],
      {commander:"Franz Landgraf",related:["nr405"],note:"The staff moved from Stuttgart to Ludwigsburg on 10 May and took charge of the mobile replacement troops."}),
    earlier(156,"Spa · Belgium","August 1941"),
    earlier(157,"Munich · Wehrkreis VII","April 1940","",{commander:"Karl Graf"}),
    earlier(158,"Alsace · Replacements for Wehrkreis VIII","January 1941","",{commander:"Ernst Häckel"}),
    earlier(159,"Frankfurt am Main · Wehrkreis IX",null,"The training elements went to two reserve divisions in France.",{commander:"Karl Sachs",related:["189res","nr409"]}),
    replacement(160,"28 June","Copenhagen · Denmark",infantry(58,225),
      [...bn("Army Flak",280),...bn("Artillery",58,290),"Convalescent Battalion 58","Convalescent Battalion 225","Convalescent Battalion 377","Copenhagen Guard Battalion","Landesschützen Company 1 Denmark","Military Police Detachment","Field Post Office 905"],
      {commander:"Horst Freiherr von Uckermann",children:[[26,209,220],[333,376,377,469]],
       source3:"https://lexikon-der-wehrmacht.de/Personenregister/U/UckermannHorstFrhrv-R.htm",
       source2:"http://niehorster.org/011_germany/42-oob/42-06-28_blau/BdE/div_160.html",
       note:"The June chart and Uckermann’s service record place him in command in 1942. The division history gives 1943. The chart places the two infantry regiments in Denmark. Some artillery and convalescent units remained in Germany."}),
    earlier(165,"Épinal · France","August 1941","Each regiment provided a battalion to Division Schacky in July.",{related:["schacky","nr465"]}),
    replacement(166,"November","Bielefeld · Wehrkreis VI",[...infantry(6,69,86),...guns(6,16),"Special Purpose Replacement Regiment"],
      [...bn("Artillery",36,"I/211"),...bn("Observation",6),...split("Engineer",6,26),...split("Bridge Engineer",2),...bn("Antitank",6),...split("Flak",48),...split("Horse Transport",6),...split("Motor Transport",6),...split("Construction",6)],
      {commander:"Helmuth Castorf",related:["nr526"],note:"The November roster shows separate training and replacement battalions after part of the command transferred to Division No. 526."}),
    earlier(171,"Hanover · Wehrkreis XI"),
    earlier(172,"Mainz · Wehrkreis XII","September 1940"),
    earlier(173,"Nuremberg · Wehrkreis XIII",null,"",{commander:"Heinrich von Behr"}),
    replacement(174,"August","Chemnitz · Wehrkreis IV",[...infantry(14,209),...guns(24)],
      [...bn("Antitank",4),...engineers(14),...bn("Construction",4),...bn("Horse Transport",4),...motor(24)],
      {commander:"Kurt Renner",note:"Regiments 24 and 223 left on 1 June. Regiment 209 joined on 3 August."}),
    replacement(177,"October","Vienna · Wehrkreis XVII",[...regiment("Grenadier",44,131,262),...guns(44)],
      [...split("Armored Engineer",80),...split("Railway Engineer",2),"Territorial Engineer Battalion 527",...bn("Horse Transport",17),...split("Motor Transport",45)]),
    mobile(178,"June","Liegnitz · Wehrkreis VIII",regiment("Rifle",85),
      [...bn("Tank",15),...bn("Motorized Infantry",30,51),...bn("Motorized Artillery",116)],
      {commander:"Curt Bernard",note:"The staff became motorized on 20 April. The history lists the component units without a precise date."}),
    mobile(179,"June","Weimar · Wehrkreis IX",[...regiment("Motorized Infantry",29),...regiment("Rifle",81)],
      [...bn("Tank",1),...bn("Cavalry",3),...bn("Motorized Reconnaissance",4),...engineers(29),...bn("Motorized Signals",81),...motor(15)],
      {note:"The staff took over the district’s mobile troops on 27 April. The chart shows the mobile elements identified in the earlier Weimar list. Their exact assignments after conversion remain uncertain.",rosterDate:"March 1940"}),
    earlier(180,"Bremen · Wehrkreis X","October 1940","",{commander:"Herbert Lemke"}),
    replacement(182,"June","Nancy · France",[...infantry(79,112,263,342),...guns(34)],bn("Artillery",70),
      {commander:"Franz Karl",related:["182id","nr462"],note:"The June changes brought in Infantry Regiment 79 and Artillery Regiment 34. Regiment 246 left the command."}),
    earlier(187,"Linz · Wehrkreis XVII","March 1940"),
    earlier(188,"Salzburg · Wehrkreis XVIII"),
    earlier(190,"Neumünster · Wehrkreis X","December 1941","The earlier list includes Regiment 225. The June 1942 chart places it with No. 160 in Denmark.",{related:["nr160"]}),
    earlier(191,"Braunschweig · Wehrkreis XI","March 1940","",{commander:"Karl von Dewitz"}),
    earlier(192,"Rostock · Wehrkreis II","22 June 1941","The training elements moved to Gnesen in September. Division No. 402 took over replacements in District II.",{related:["nr402"]}),
    earlier(193,"Pilsen · Protectorate","March 1940","The staff moved to Prague in October.",{commander:"Wilhelm Behrens"}),
    mobile(233,"June","Frankfurt an der Oder · Wehrkreis III",[...regiment("Rifle",83),...regiment("Motorized Infantry",3)],
      [...bn("Tank",5),...bn("Antitank",3,43),...bn("Motorcycle",3,4),...bn("Bicycle",9),...bn("Artillery","I/59","II/59"),...bn("Armored Engineer",208)],
      {alias:"233. Panzergrenadier-Division",note:"The staff formed on 15 May to control mobile replacements in District III. The division received the Panzergrenadier designation on 7 July."})
  ];

  // Regimental histories are especially important here. Several regiments
  // listed in the December 1943 returns did not form until June 1943.
  function autumn(n,date,station,commander,foot,art,detail={}){
    const {other=[],extra=[],...props}=detail;
    const parts=[...foot,...other,...art];
    const regSources=parts.map((v,i)=>typeof v==="string"?null:
      lex+(i<foot.length?"InfErsRgt/InfErsRgt":"ArtErsReg/ArtErsReg")+v+"-R.htm");
    return replacement(n,date,station,[...regiment("Grenadier",...foot),...other,...guns(...art)],extra,{
      commander,regSources,related:homeIds(n),note:"The regimental histories identify these elements after the autumn reorganization. The list covers confirmed assignments only.",...props
    });
  }
  function homeIds(n){return DEHome.some(u=>u.n===n)&&n!==526?[n+"zbv"]:[];}
  const autumnStaffs=[
    autumn(401,"November","Königsberg · Wehrkreis I","Siegfried Ruff",[228],[1],
      {related:["401zbv","nr141"],note:"With the two East Prussian training divisions moving east, this former guard headquarters took over replacement duties. Regiment 161 joined in 1943."}),
    autumn(402,"October","Stettin · Wehrkreis II","Richard Stenzel",[522],[2],
      {reg:infantry(522).concat(guns(2)),related:["402zbv","nr152","nr192"],note:"The staff took over the replacement units left by Nos. 152 and 192. Regiment 522 was based at Rostock."}),
    autumn(404,"November","Dresden · Wehrkreis IV","Fritz von Brodowski",[524,544,554],[4],{related:["404zbv","nr154"]}),
    replacement(405,"November","Stuttgart · Wehrkreis V",[...infantry(5,35,78),...guns(25)],
      [403,406,427,506].map(n=>"Landesschützen Battalion "+n).concat(engineers(35),bn("Horse Transport",5),bn("Construction",5),bn("Bridge Engineer",5),bn("Landesschützen",5)),
      {related:["405zbv","nr155"],note:"The November roster lists both replacement units and territorial guard battalions."}),
    autumn(407,"November","Augsburg · Wehrkreis VII",null,[527],[],{children:[[63,91,316,320,423]],related:["407zbv","nr147"],
      note:"The former guard headquarters assumed replacement duties on 1 October. The regiment’s history identifies five battalions at formation."}),
    autumn(408,"November","Lower Silesia · Wehrkreis VIII","Wolfgang von Otterstedt",[518],[],{related:["408zbv","nr148"],note:"The staff received replacements returning from Lorraine and Alsace. Regiment 332 formed in June 1943."}),
    autumn(409,"December","Kassel · Wehrkreis IX","Hans Ehrenberg",[519,529],[15],{related:["409zbv","nr159"]}),
    autumn(432,"November","Kattowitz · Wehrkreis VIII","Heinrich Thoma",[528],[],{
      source2:lex+"ArtErsReg/ArtErsReg116-R.htm",note:"The command took over replacement duties in October. Artillery Regiment 116 joined in March 1943 and Regiment 370 formed that June."}),
    autumn(461,"November","Białystok · Wehrkreis I","Richard Wenk",[11,491,521],[],{related:["nr151","bialystok"]}),
    autumn(462,"November","Nancy · Wehrkreis XII","Otto Schilling",[552],[35],{related:["nr182"],note:"Division Nanzig supplied the headquarters. The staff moved to Metz on 10 December."}),
    autumn(463,"November","Potsdam · Wehrkreis III","Eugen Demoll",[523],[23,168],{related:["nr153"],
      children:[[67,68,178,203,230,309,323,386,397,"Feldherrnhalle"]],note:"Regiment 523 formed in Berlin-Spandau to control the battalions remaining in the district."}),
    autumn(464,"November","Chemnitz · Wehrkreis IV","Wolfgang Hauser",[14,534],[24],{reg:["Motorized Grenadier Replacement Regiment 14","Grenadier Replacement Regiment 534","Artillery Replacement Regiment 24"],related:["nr174"]}),
    autumn(465,"November","Épinal · France","Gottfried von Erdmannsdorff",[515,525],[],{related:["nr165"],note:"The command took charge of units that remained after the 165th Reserve Division formed. It moved to Stuttgart in December."}),
    autumn(467,"December","Munich · Wehrkreis VII","Karl Graf",[517],[],{
      related:["nr157"],other:["Mountain Infantry Replacement Regiment 537"],children:[[19,61,62,179,199,217]],
      source2:lex+"InfErsRgt/GebErsRgt537-R.htm",source3:lex+"InfErsRgt/InfErsRgt387-R.htm",source4:lex+"ArtErsReg/ArtErsReg57-R.htm",
      extra:[...bn("Observation",7),...bn("Reconnaissance",7),...engineers(7),...bn("Mountain Engineer",54),"Engineer Demonstration Battalion 3",...motor(7),...bn("Horse Transport",7),...bn("Administration",2)],
      note:"The December list includes Grenadier Regiment 387 and Artillery Regiment 57. Their own histories date both formations to June 1943, so this chart omits them."}),
    autumn(471,"November","Hanover · Wehrkreis XI","Erich Denecke",[551,561],[13],{related:["nr171","nr191"]}),
    autumn(487,"November","Linz · Wehrkreis XVII","Rudolf-Eduard Licht",[557,587],[],{
      related:["nr187"],extra:bn("Artillery",96),children:[["II/133","I/135","I/486","II/482"],["I/130","II/130","I/133","II/135","II/462"]],
      note:"Regiments 557 and 587 formed at Wels in October. II/482 in Regiment 557 was a Jäger replacement battalion."}),
    replacement(526,"1 November","Aachen · Wehrkreis VI",[...infantry(211,536),...guns(26)],
      [...split("Motor Transport",6,26),...split("Engineer",16,253),...bn("Flak",103)],
      {commander:"Fritz Kühne",related:["nr166","nr156"],note:"The Aachen staff formed in September. The November list places Artillery Regiment 26 here before its replacement by Regiment 16 in 1943."})
  ];

  function reserve(n,date,higher,commander,reg,art,extra=[],detail={}){
    const infantry=n===153||n===189;
    const title=ord(n)+" Reserve Division";
    const baseReg=reg.map(i=>typeof i==="string"?i:"Reserve "+(infantry?"Infantry":"Grenadier")+" Regiment "+i);
    baseReg.push("Reserve Artillery "+(typeof art==="string"?"Battalion ":"Regiment ")+art);
    const from=commands.find(d=>d.n===(n===189?159:n));
    if(n!==189) from.related=[...new Set([...(from.related||[]),n+"res"])];
    return {id:n+"res",n,type:"reserve",title,german:n+". Reserve-Division",date:date+" 1942",higher,commander,
      reg:baseReg,extra,source:lex+"ResDiv/"+n+"ResDiv-R.htm",related:[from.id],
      note:"The date marks the reorganization. The division history lists these units without a precise return date. Regiments may appear under their later grenadier titles.",...detail};
  }
  const engr=n=>"Reserve Engineer Battalion "+n;
  const bike=n=>"Bicycle Squadron "+n;
  const at=n=>"Antitank Company "+n;
  const signals=n=>"Signal Company "+n;
  const supply=n=>"Divisional Supply Command "+n;
  const reserveBns=(...nums)=>nums.map(n=>"Reserve Infantry Battalion "+n);
  const reserves=[
    reserve(141,"24 September","Stolpce · Ostland","Heinz Hellmich",[1,61,206],"11",[engr(1)]),
    reserve(143,"18 September","Dubno · Ukraine","Paul Stöwer",[68,76,208],"257",
      [...reserveBns(122,169,188,323,337,397,512,230,479),engr(68),signals(68),signals(76),"Infantry Gun Company 68","Infantry Gun Company 76"],
      {note:"The division history lists the battalions separately. The designation of unit 386 is inconsistent and its placement remains uncertain."}),
    reserve(147,"1 October","Zviahel · Ukraine","Rudolf Sintzenich",[212,268],"27",
      [...reserveBns(68,91,316,320,423,468,488),engr(27),"Commissary Office 947"]),
    reserve(148,"1 October","Metz · Lorraine","Hermann Böttcher",[8,28,239],8,
      [...reserveBns(7,28,38,84,183,164,327,444,452,350,461),at(1048),bike(1048),engr(8),signals(1048),supply(1048)],
      {note:"The division moved to Silesia in December. Its history lists the battalions separately and gives no precise date for the full roster."}),
    reserve(151,"25 September","Vilnius · Lithuania","Wolf Schede",[21,217],"1"),
    reserve(153,"11 September","Ukraine","Diether von Böhm-Bezing",[23,218,257],3,[engr(3)],
      {alias:"153. Feldausbildungs-Division",related:["nr153","nr463"],source2:"https://www.bundesarchiv.de/assets/bundesarchiv/de/Downloads/PDFs_Milhist-Fachliteratur-Auszuege/Tessin_39-45_Bd_1_-_Infanterie_-_Feldersatz-_und_Feldausbildungstruppen.pdf#page=4",
       note:"The division history dates the change to field training duties to 10 December. Tessin places the new designation in January 1943."}),
    reserve(154,"15 September","General Government · Occupied Poland","Friedrich Altrichter",[56,223,255],"24",[engr(24)]),
    reserve(156,"5 October","Belgium","Richard Baltzer",[26,227,254],26,[bike(1056),supply(1056)]),
    reserve(157,"1 October","Besançon · France","Karl Pflaum",[7,157,"Reserve Mountain Infantry Regiment 1"],7,[engr(7),supply(1057)]),
    reserve(158,"1 October","Silesia","Ernst Häckel",[18,213,221],18,[bike(1058),engr(213),supply(1058)]),
    reserve(159,"1 October","Bourg · France","Hermann Meyer-Rabingen",[9,251],"9",[engr(15),supply(1059)]),
    reserve(165,"4 October","Dijon · France",null,[205,215,260],5,
      [bike(1065),at(1065),signals(1065),"Medical Company 1065","Ambulance Platoon 1065","Workshop Platoon 1065","1st Motor Column 1065","2nd Motor Column 1065","Light Horse Column 1065",supply(1065)]),
    reserve(171,"1 October","Arnhem · Netherlands","Friedrich Fürst",[19,71,216],252,[bike(1071),at(1071),engr(1071),signals(1071),supply(1071)]),
    reserve(174,"15 September","Lublin · Occupied Poland","Kurt Renner",[24,209,266],"14",[engr(14)]),
    reserve(182,"26 November","Eastern France",null,[79,112,342],"1082",["Engineer Company 1082",supply(1082)],
      {related:["nr182","182id"],note:"The reserve staff formed from the troops remaining in eastern France. The division history gives these assignments without a specific 1942 return."}),
    reserve(187,"1 October","Zagreb · Croatia","Josef Brauner von Haydringen",[45,130,462],"96",[engr(86),signals(1087),"Medical Services 1087",supply(887)]),
    reserve(189,"26 September","Friedberg · Later central France",null,[9,15],"273",[engr(9),bike(1089),at(1089),signals(1089)],
      {alias:"189. Infanterie-Division (B)",note:"The 1942 roster precedes the change to 189. Infanterie-Division (B) on 6 December. A new reserve division formed in 1943."}),
    reserve(191,"1 October","Mons · Belgium","Karl von Dewitz",[31,267],"I/211",["Kampfgruppe Mitte",bike(1091),at(1091),engr(1091),signals(1091),supply(1091)])
  ];

  const field=[
    [381,"8 September","A",[381,614,615,616]],
    [382,"9 September","B",[617,618,619,620]],
    [388,"9 September","North",[639,640]],
    [390,"4 September","Centre",[635,636,637]],
    [391,"31 August","Centre",[718,719,720]]
  ].map(([n,date,group,reg])=>({
    id:n+"fad",n,type:"fieldTraining",date:date+" 1942",higher:"Army Group "+group,
    reg:reg.map(i=>(i===381?"Motorized ":"")+"Field Training Regiment "+i),
    extra:n===388?["Commissary Office 388","Field Post Office 388"]:[],
    source:lex+"FeldAusbDiv/"+n+"FeldAusbDiv-R.htm",source2:"https://www.bundesarchiv.de/assets/bundesarchiv/de/Downloads/PDFs_Milhist-Fachliteratur-Auszuege/Tessin_39-45_Bd_1_-_Infanterie_-_Feldersatz-_und_Feldausbildungstruppen.pdf#page=4",
    note:"The date identifies the divisional staff. Regimental and battalion cadres assembled in September. The Reich Labour Service supplied recruits in the field."
  }));
  const detachments=[
    {id:"schacky",type:"special",fieldFormation:true,mark:"infantry",short:"Sch.",title:"Division Schacky",german:"Division Schacky",
      higher:"Demarcation line · France",date:"10 July 1942",reg:["Infantry Regiment Graeter"],battalions:3,source:nr(165),related:["nr165","165res"],
      note:"The three replacement regiments of Division No. 165 each supplied a battalion. The record also identifies the 13th and 14th companies. The troops returned to their parent formation on 30 September."},
    {id:"182id",type:"inf",n:182,alias:"Division Karl",date:"1 September 1942",higher:"Saint-Nazaire and Lorient · France",
      reg:["Infantry Regiment A (Sturt)","Infantry Regiment B (Plehn)"],battalions:2,
      extra:["Artillery Regiment Simon",bike(1082),at(1082),"Engineer Company 1082","Signal Company"],
      related:["nr182","182res"],source:lex+"Infanteriedivisionen/182ID-R.htm",
      note:"The August order renamed Division Karl effective 1 September. Grenadier Regiment 677 and two batteries of I/332 joined in November. The regiments began raising third battalions in December."},
    {id:"162id",n:162,type:"fieldTraining",date:"October 1942",title:"162nd Infantry Division · Training Staff",
      german:"Stab der 162. Infanterie-Division",higher:"Lubny and Khorol · Ukraine",
      reg:["Lubny Camp Regiment","Khorol Camp Regiment","Armenian Legion","Georgian Legion","Azerbaijani Legion","1st Turkestani Legion","2nd Turkestani Legion"],
      source:lex+"Infanteriedivisionen/162ID-R.htm",
      note:"The staff trained and organized eastern legions in occupied Ukraine. The October chart shows the camp regiments and the two different battalion establishments in each legion."}
  ];
  window.DETraining42=[...commands,...autumnStaffs,...reserves,...field,...detachments];
})();
