"use strict";
// The reference dates vary. Territorial staffs changed assignments during
// 1940, and some served only briefly before providing a field headquarters.
(() => {
  const lex=path=>"https://www.lexikon-der-wehrmacht.de/Gliederungen/"+path+"-R.htm";
  const district=wk=>"https://www.lexikon-der-wehrmacht.de/Gliederungen/Ersatzheer/WK"+wk+"-R.html";
  const tessin=(vol,page)=>"https://www.bundesarchiv.de/assets/bundesarchiv/de/Downloads/Tessin/Bd_"+vol+"_ocr.pdf#page="+page;
  const may="10 May 1940", march="March 1940", october="1 October 1940";

  // A zero company count means unreported. Only an explicit regimental
  // assignment creates a parent link. Other battalions stay at division level.
  function command(n,page,date,higher,staffs,loose,note,details={}) {
    const guardParents={},guardRegiments=[],guard=[];
    for(const [regiment,...battalions] of staffs) {
      guardRegiments.push(regiment);
      for(const b of battalions) {
        guardParents[b]=regiment;
        guard.push([b,0]);
      }
    }
    for(const b of loose) guard.push([b,0]);
    const data={
      id:n+"zbv",n,type:"home",title:"Territorial Command "+n,german:"Divisionskommando z.b.V. "+n,
      date,higher,reg:[],guardRegiments,guardParents,guard,note,
      source:lex(n===526?"Infanteriedivisionen/526ID":"DivisionsnzbV/"+n+"zbV"),...details
    };
    if(page) data.source2=tessin(n<500?10:11,page);
    return data;
  }
  const replacement=n=>"Landesschützen Replacement Battalion "+n;
  window.DEHome40=[
    command(401,95,"1940","Königsberg · Military District I",[],
      [201,203,206,208,211,213,215,216,218,223,224],
      "The headquarters took over from Command 422 on 16 January. Tessin lists these battalions in 1940 and identifies Battalion 537 as a later addition.",
      {extra:[replacement(1)]}),
    command(402,98,march,"Stettin · Military District II",[[21]],
      [251,252,253,255,256,260,261,262,263,267,268,269],
      "The headquarters re-formed on 24 January. The March roster precedes the addition of Battalions 265, 276, 280, 281 and 975–982 later in the year.",
      {extra:[replacement(2)],source3:district("II")}),
    command(403,101,march,"Military District III",[],[303,305,307,311,313,314,316,318,320],
      "The headquarters moved to Brittany with the 6th Army in August. The March roster covers its earlier district duties.",
      {extra:[replacement(3)]}),
    command(404,104,march,"Dresden · Military District IV",[],
      [351,353,357,359,360,362,364,365,366,367,368,369,371,372,375,377],
      "This March roster lists battalions directly under the Dresden staff. The October division and military district lists cover different groups of guards.",
      {extra:[replacement(4)],source3:district("IV")}),
    command(405,108,march,"Stuttgart · Military District V",[[51,403,405,406,411],[55,408,410,418]],[],
      "Regiment 51 operated from Ludwigsburg and Regiment 55 from Ulm. The replacement battalion was in Esslingen.",
      {extra:[replacement(5)]}),
    command(406,112,october,"Münster · Military District VI",[[172],[183]],[357,460,470,471,472,477,478,857,"C"],
      "In June, Division 526 took over the western part of the district. The October list retains the Essen and Bielefeld regimental staffs here. Battalion C had a letter designation."),
    command(407,115,"November 1940","Munich · Military District VII",[[71,501,507,513],[74,510,512]],[],
      "Regiment 71 served in Munich and Regiment 74 in Traunstein. The replacement battalion also reported to Regiment 74.",
      {extra:[replacement(7)]}),
    command(408,118,"October 1940","Breslau · Military District VIII",
      [[86,553,554,555,556,557,584,585,586],[87,398,515,559,560,561,590,752]],[],
      "Two new headquarters grouped the battalions in October. Regiment 86 operated from Liegnitz and Regiment 87 from Neisse."),
    command(409,121,march,"Kassel · Military District IX",[[93]],[602,603,604,606,608,609,612,613,614,615,616],
      "Regiment 93 had its headquarters in Erfurt. Its March roster and Battalion 602’s history identify 602 as a battalion, although the October division list calls it a regiment.",
      {extra:[replacement(9)],source3:lex("LandschtzBat/LandschtzBat602")}),
    command(410,124,"October 1940","Hamburg · Military District X",[[105],[106]],[653,655,659,665,666,675,676],
      "Regiment 105 handled patrol duties in Hamburg. Regiment 106 covered the Flensburg frontier sector. Tessin identifies 653 and 655 as battalions.",
      {extra:[replacement(10)],source3:lex("LandschtzBat/LandschtzBat653")}),
    command(411,126,october,"Hanover · Military District XI",[[111]],[701,702,704,706,708,711,712,721,739,740,741],
      "The October division return includes Battalions 739–741. Several battalions on the March list had left by then.",
      {extra:[replacement(11)]}),
    command(412,128,march,"Wiesbaden · Military District XII",[],[765],
      "The staff controlled Battalion 765 and part of Battalion 759. It became the headquarters of the 4th Mountain Division on 23 October.",
      {extra:["Detachment of Landesschützen Battalion 759",replacement(12)]}),
    command(413,131,march,"Nuremberg · Military District XIII",[[131,801,804,807,809,810,818,819]],[],
      "Regiment 131 operated from Bamberg. Battalions 805, 806 and 820 served under the prisoner-of-war command at Langwasser.",
      {extra:[replacement(13)]}),
    command(417,142,march,"Vienna · Military District XVII",
      [[172,851,854,857,861,864,866,871,872,873,875,877],[174,853,860,862]],[],
      "Both regimental headquarters were in Vienna. Regiment 174 also directed bridge guards in Vienna and Krems.",
      {extra:["Vienna Guard Battalion","Vienna Bridge Guard Companies I and II","Krems Bridge Guard Company"]}),

    command(421,150,"January 1940","Northern Frontier Sector",[],[],
      "The headquarters supplied the staff of the 399th Infantry Division on 15 March. Tessin confirms the transfer under both formations.",
      {source3:tessin(10,90)}),
    command(422,152,"January 1940","Northern Frontier Sector",[],[],
      "This headquarters became Territorial Command 401 in Königsberg on 16 January. The two designations refer to the same staff at different dates."),
    command(423,154,may,"Eastern territories",[],[],
      "The staff served in the east until its conversion to Senior Field Command 393 on 1 August."),
    command(424,156,"January 1940","Eastern territories",[],[],
      "The staff became the headquarters of the 379th Infantry Division on 1 February."),
    command(425,159,may,"Occupied Poland",[],[],
      "On 1 June the headquarters became the staff of the Commander of Replacement Troops 100 at Kraśnik."),
    command(426,161,"January 1940","Eastern territories",[],[],
      "This headquarters became the staff of the 556th Infantry Division on 11 February."),
    command(427,163,"January 1940","Eastern territories",[],[],
      "The headquarters became the staff of the 557th Infantry Division in February. The two histories give different days for the transfer."),
    command(428,165,"Autumn 1940","Graudenz · Military District XX",[[23,265,363,717]],[259,354,713,714,397,985],
      "Tessin lists 363 under Regiment 23 at Bromberg. The October division history lists 263 instead. Battalion 263’s own history places it in Military District II.",
      {source3:lex("LandschtzBat/LandschtzBat263")}),
    command(429,167,october,"Posen · Military District XXI",[],[312,356,475],
      "By October the command retained three battalions without an intervening regimental staff. Other guards had transferred to the district prisoner-of-war command.",
      {extra:["Provisional Supply Column Posen"]}),
    command(430,169,march,"Military District XXI",[],[301,310,319,723],
      "The headquarters transferred to the Netherlands in May. Its battalions passed to Commands 429 and 431. The staff disbanded on 25 July."),
    command(431,171,"June 1940","Łódź · Military District XXI",[[53,662,814,821]],[310,475,476],
      "Regiment 53 remained at Kalisz. By October the Łódź headquarters retained only Battalions 317 and 723."),
    command(432,173,march,"Kattowitz · Military District VIII",[[41,560,563,707,752],[84,370,413,514,515]],[],
      "Regiment 41 operated from Myslowitz and Regiment 84 from Bielitz. This list predates the October regrouping of Silesian guards."),
    command(441,191,"January 1940","Western front",[],[],
      "The staff became the headquarters of the 554th Infantry Division on 15 February."),
    command(442,193,"25 May 1940","Rear Area Command 580 · 4th Army",[],[452,453,454,455],
      "The staff organized prisoner transfers from Avesnes toward Givet through 2 June. The listed battalions served on that assignment alongside temporary detachments.",
      {extra:["Two companies from Guard Battalion 522","Three companies from the 211th Infantry Division combat school"]}),
    command(443,195,"January 1940","Western front",[],[],
      "The staff became the headquarters of the 555th Infantry Division on 10 February."),
    command(444,197,"1 August 1940","9th Army · Western front",[],[],
      "The headquarters served with the 1st Army in the Saar region before joining the 9th Army. It became the staff of Security Division 444 in March 1941."),
    command(445,200,"January 1940","Saar–Palatinate",[],[],
      "This staff became Command 412. The histories disagree on whether the transfer occurred in January or October, so the two designations should not be counted simultaneously."),
    command(454,218,"30 July 1940","18th Army · Channel coast",[],[],
      "The Army formed this staff on 1 June for Army Group A. In October it supported preparations for Operation Sea Lion in the Netherlands."),
    command(460,232,"June 1940","German forces in Denmark",[[105,325,326,675],[106,702,319]],[],
      "Both histories place these five battalions with Regiments 105 and 106. They disagree on a third regimental staff and additional battalions. The division left Denmark in August.",
      {german:"Landesschützen-Division 460",commander:"Günther von Hammerstein-Equord",
       extra:["2nd Battery, Landesschützen Artillery Regiment 460","3rd Battery, Landesschützen Artillery Regiment 460"],source3:tessin(10,233)}),
    command(526,87,october,"Belgian and Dutch borders · Military District VI",[[33],[76]],["B",254,308,854,871,902,909],
      "The division took over the western district’s guards in June. In October Regiment 33 operated from Cologne and Regiment 76 from Aachen. Battalion B had a letter designation.",
      {german:"526. Division",commander:"Hans von Sommerfeld"}),
    command(537,114,may,"Innsbruck · Italian frontier",[],[],
      "The headquarters controlled two frontier guard sectors. It disbanded on 9 December.",
      {extra:["Frontier Guard Sector 191 · Landeck","Frontier Guard Sector 192 · Innsbruck"]}),
    command(538,116,"1940","Klagenfurt · Italian and Yugoslav frontiers",[],[],
      "This was a mobilization assignment for three frontier sectors. The headquarters mobilized briefly during the Balkan campaign in 1941.",
      {extra:["Frontier Guard Sector 193 · Spittal","Frontier Guard Sector 194 · Klagenfurt","Frontier Guard Sector 195 · Graz"]}),
    command(539,118,march,"Prague · Bohemia and Moravia",[[72,504,618,822,373,374]],[],
      "The histories agree on the five battalions. This chart follows Tessin’s Prague staff number, 72. The division history gives 71."),
    command(540,119,march,"Brno · Bohemia and Moravia",[[182]],[655,905,911,912],
      "The regimental staff operated from Přerov. The division also had a signal company and an artillery battery.",
      {extra:["Signal Company 540","Divisional Battery 540"]})
  ];

  // A replacement regiment's own history supplies its subordinate numbers.
  // Empty lists retain the identified staff without guessing its battalions.
  function staff(branch,n,children=[],file="InfErsRgt/InfErsRgt"+n) {
    return {name:branch+" Replacement Regiment "+n,children,source:lex(file)};
  }
  const inf=(n,...b)=>staff("Infantry",n,b);
  const motor=(n,...b)=>staff("Motorized Infantry",n,b);
  const rifle=(n,...b)=>staff("Rifle",n,b);
  const mountain=(n,...b)=>staff("Mountain Infantry",n,b,"InfErsRgt/GebErsRgt"+n);
  const art=(n,...b)=>staff(n===23?"Motorized Artillery":"Artillery",n,b,"ArtErsReg/ArtErsReg"+n);
  const units=(branch,...numbers)=>numbers.map(n=>branch+" Replacement Battalion "+n);
  const engineers=(...n)=>units("Engineer",...n);
  const signals=(...n)=>units("Signals",...n);
  const transport=(...n)=>units("Motor Transport",...n);
  const horse=(...n)=>units("Horse Transport",...n);
  const at=(...n)=>units("Antitank",...n);
  const cavalry=(...n)=>units("Cavalry",...n);
  const construction=(...n)=>units("Construction",...n);
  const observer=(...n)=>units("Artillery Observation",...n);
  const september="September 1940", summer="Summer 1940";
  const battalionSources={141:34,147:40,173:215,177:134,178:51};
  function training(n,date,wk,station,commander,roster,extra,note) {
    const data={
      id:"nr"+n,n,type:"training",title:"Replacement Division No. "+n,german:"Division Nr. "+n,
      date,higher:"Military District "+wk+" · "+station,note,
      reg:roster.map(r=>r.name),children:roster.map(r=>r.children),regSources:roster.map(r=>r.source),
      extra,source:lex("DivisionNr/DivisionNr"+n)
    };
    if(commander) data.commander=commander;
    if(![173,178,193].includes(n)) data.source2=district(wk);
    if(battalionSources[n]) data[data.source2?"source3":"source2"]=lex("InfErsBat/InfErsBat"+battalionSources[n]);
    return data;
  }

  window.DETraining40=[
    training(141,"Autumn 1940","I","Prague","Ulrich von Waldow",
      [inf(1,1,43,301,413),inf(21),inf(206,22,312),inf(491,492,493,494),art(1,1,37,161,"I/206","II/206"),
       staff("Cavalry",1,[],"InfErsRgt/ReiterErsRgt1")],
      [...engineers(1),...signals(1),...horse(1),"Supplementary Battalion of Infantry Regiment 3","Supplementary Battalion of Infantry Regiment 22"],
      "The staff moved from Insterburg to Prague in September. Regiment 21 lists Battalion 34, but the battalion’s history places it with No. 155. The chart keeps Battalion 34 there."),
    training(143,"1940","III","Frankfurt an der Oder",null,
      [inf(3,8,50,169,338),inf(68,29,122,188),inf(208,196,309,337),inf(257,457,466,477,479),art(3,3,39,"I/168",257)],
      [...cavalry(9),...at(43),...engineers(68),...units("Railway Engineer",1),...horse(3),...transport(23),...units("Construction Engineer",3)],
      "The March division roster identifies the regiments. Their histories give battalions at different points in 1940. Paul Stoewer took command on 14 May."),
    training(147,may,"VII","Augsburg","Karl Held",
      [inf(27,40,63),inf(212,316,320,423),art(27,27,63,212,268)],engineers(27),
      "The Army established the second replacement command in the district on 1 April. Battalions 40 and 63 transferred with Regiment 27 from the Munich command."),
    training(148,may,"VIII","Gleiwitz","Hermann Böttcher",
      [inf(8,28,84,164),inf(28,7,350,461),inf(239,327,372,452),inf(252,38,183,444),art(8,8,28,44,116,252)],
      [...units("Rifle",13),...engineers(8)],
      "The division served in Silesia before its November move to Metz. The regimental histories describe the battalions before that move."),
    training(151,"October 1940","I","Budweis","Leopold von Reibnitz",
      [inf(11,23,311,389),inf(61,44,325,356),inf(217,2,3,346),inf(228,45,400),art(11,11,21,47,217,228)],
      [...engineers(206,311),...at(1),...horse(1),...transport(1),"Supplementary Battalion 23"],
      "The staff moved from Allenstein to Budweis on 14 September. Artillery Replacement Regiment 11 followed on 1 October. Regiment 228 also controlled Supplementary Battalion 23."),
    training(152,summer,"II","Stettin","Hans Windeck",
      [motor(2),inf(32),inf(207),art(2,2,32,38,207)],
      [...observer(2),...cavalry(5),...at(2),...engineers(2),...transport(2)],
      "The June split transferred Regiments 12, 75 and 258 to No. 192. Motorized Regiment 2 remained until its staff became Rifle Replacement Regiment 85 in December."),
    training(153,"1940","III","Potsdam","Otto Schröder",
      [inf(23,9,178,323),inf(76,68,230,386),inf(218,67,203,397),rifle(83,3,8),art(168,23,176,218),art(23,59,75)],
      [...units("Infantry",99),...units("Motorized Reconnaissance",3),...units("Tank",5,10),...at(5),
       ...engineers(3,23,208),...units("Railway Engineer",4),...signals(3,23),...transport(3)],
      "The March roster includes tank and motorized replacement troops. Rifle Regiment 83 also directed Infantry Replacement Battalion 99. Railway Engineer Replacement Battalion 5 joined in November."),
    training(154,"June 1940","IV","Dresden","Arthur Boltze",
      [inf(4),inf(223,171,344,385),inf(255,103,425,455),inf(256,32,52,234,414),art(4,4,44,223,256)],
      [...observer(4),...units("Reconnaissance",10),...units("Bridge Engineer",1),...engineers(24),...transport(4),...horse(24)],
      "No. 174 took over part of the district in June. Regiment 223 stayed with No. 154 during 1940. The staff of Regiment 4 became Regiment 56 in December."),
    training(155,may,"V","Prague","Otto Tscherning",
      [inf(5),inf(25,13,35,119),inf(35,34,109,111),art(25,5,25,61,77)],
      [...units("Machine Gun",4),...cavalry(18),...at(5),...signals(5),...engineers(5),...horse(5)],
      "The command trained District V replacements in the Protectorate. The regiments returned west at different dates. Regiment 5 transferred to No. 165 in September."),
    training(156,september,"VI","Cologne","Max Noack",
      [inf(26,39,77,78),inf(211,306,317,365),inf(227,328,366,412),inf(253,453,464,473),inf(254,454,474,484),
       art(16,76,"II/169","I/211",227),art(26,"I/169","II/211","II/253",254)],
      [...engineers(16,253),...transport(26)],
      "The headquarters returned to Cologne from Thorn on 26 August. Regiment 26 joined from No. 166 in September. The artillery lists reflect the return to District VI."),
    training(157,may,"VII","Munich","Karl Graf",
      [inf(7),inf(157,179,199,217),mountain(1),art(7,7,43,79,157)],
      [...observer(7),...units("Motorized Reconnaissance",7),...at(7),...engineers(7),...signals(7),...transport(7,27),...horse(7,27),...construction(7)],
      "The April roster follows the creation of No. 147 in Augsburg. The Munich command retained the district’s mountain infantry replacement regiment."),
    training(158,"Mid-1940","VIII","Breslau","Josef Rußwurm",
      [inf(18),inf(62),inf(213,54,354,472),inf(221,49,360,375),art(18,18,54,"I/213","II/213",221)],
      [...units("Infantry",30,190,406),...cavalry(8),...units("Tank",15,8),...engineers(8,28,213),...signals(8,28),...transport(8,28),...horse(8,28),...construction(8,28),...units("Bridge Engineer",3)],
      "The histories of Regiments 18 and 62 each list Battalions 30, 190 and 406 at different points in 1940. Their exact assignment at midyear remains uncertain. The staff moved to Alsace in November."),
    training(159,march,"IX","Frankfurt am Main","Albert Fett",
      [inf(9,57,116,181),inf(15,81,88,367),inf(214,106,388),inf(251,36,355,471),art(9,15,152,214,251)],
      [...at(9),...engineers(9,19),...units("Railway Engineer",3),...signals(9),...transport(9,29),...horse(9)],
      "The staff moved from Kassel to Frankfurt on 11 January. Artillery Regiment 9 changed its battalion assignments in June. The chart uses its March list."),
    training(160,"October 1940","X","Viborg, Denmark","Otto Schünemann",
      [inf(58,26,209,220)],["Convalescent Battalion 160 · Flensburg","Landesschützen Company of Replacement Regiment 58"],
      "The division served under the German commander in Denmark from June. By October only Regiment 58 remained there. Its battalion numbers come from the early 1940 list."),
    training(165,september,"V","Ulm",null,
      [inf(5,14,335,353),inf(78,195,215,238),inf(205,56,75,358),art(5,5,178,205)],
      [...engineers(5),...transport(5,25),...observer(5)],
      "The command moved to Ulm on 18 August. Regiment 5 joined in September. Artillery Regiment 5 also controlled Observation Replacement Battalion 5."),
    training(166,september,"VI","Bielefeld","Otto Schellert",
      [inf(6,18,37,58,243),inf(16,60,64,79),inf(69,159,193,236),inf(86,167,184,216),art(6,6,26,42,62),
       {name:"Special Purpose Replacement Regiment",children:[],source:lex("InfErsRgt/InfErsRgtzbVMuenster")}],
      [...observer(6),...engineers(6,26),...units("Bridge Engineer",2),...at(6),...horse(6),...transport(6),...construction(6)],
      "The headquarters returned to Bielefeld on 25 August. Regimental histories identify battalions during 1940. The special purpose staff joined on 27 August."),
    training(171,may,"XI","Hanover","Eugen Schlenther",
      [inf(19,59,73,74),inf(71,191,194,211),inf(216,348,396,398),art(19)],
      [...signals(13),...engineers(4),...transport(11,31),...horse(11)],
      "The division history gives an undated unit list. The regimental histories identify infantry battalions in 1940, including a midyear list for Regiment 216."),
    training(172,september,"XII","Mainz","Kurt Fischer",
      [inf(33,104,110,115),inf(34,80,105,107),inf(36,70,87,118),staff("Frontier Infantry",125,[124,125,127,129]),art(33,33,34,69,70,105)],
      [...cavalry(6),...at(33),...engineers(33),...transport(12),...horse(12)],
      "The staff returned from the Warthegau on 13 August. The artillery list dates to April. Frontier Regiment 125 became Regiment 342 under No. 182 in December."),
    training(173,may,"XIII","Nuremberg","Kurt Pflugradt",
      [inf(17,21,480),inf(73,55,170,186),inf(231,95,319),art(17,17,53,231)],
      [...cavalry(17),...signals(10),...units("Tank",35),...engineers(17,46),...horse(13),...transport(13)],
      "Regiment 17’s history also lists Battalion 215. Its battalion history and the record of Regiment 78 both place it with No. 165, where it appears here."),
    training(174,"June 1940","IV","Chemnitz","Konrad Guhl",
      [inf(14,11,53,101,173),inf(24,102,394,456,475),inf(209,31,185,304,476),art(24,14,24,50,187)],
      [...at(4),...engineers(14),...construction(4),...horse(4),...transport(24)],
      "Regiment 209’s own history records its transfer on 10 June, when the headquarters formed. The division history gives a later date. Regiment 223 remained with No. 154 in 1940."),
    training(177,march,"XVII","Vienna","Franz von Roques",
      [inf(44,"I/131","I/132"),inf(131,"II/131","I/482"),inf(262,"II/132","I/462","II/486"),
       rifle(82),art(44,102,109),art(262,"I/262","II/262")],
      [...units("Infantry","I/134","II/134"),...observer(44),...cavalry(11),...units("Tank",4),...engineers(80),...units("Railway Engineer",3),...signals(17),...horse(17),...construction(17)],
      "The histories of Regiments 44 and 131 both claim I/134. The battalion history confirms I/134 and II/134 under No. 177 by March. They appear separately pending confirmation of their regimental assignments."),
    training(178,"15 December 1940","VIII","Liegnitz","Curt Bernard",
      [rifle(85,13,110)],[...units("Motorcycle",55),...units("Tank",15),...units("Motorized Infantry",30,51),...units("Motorized Artillery",116)],
      "The headquarters took charge of replacements remaining in Silesia. Regiment 85 also controlled Motorcycle Replacement Battalion 55. The division adopted its motorized designation in 1942."),
    training(179,march,"IX","Weimar","Herbert Stimmel",
      [motor(29,71,86,187,451),inf(52,15,163,459),rifle(81),art(15,29,65,73)],
      [...units("Infantry",205),...units("Tank",1),...cavalry(3),...units("Motorized Reconnaissance",4),...engineers(29),...units("Motorized Signals",81),...transport(15),...construction(9)],
      "The staff formed on 5 January. The March roster predates the 11 April change of command to Max von Hartlieb."),
    training(180,october,"X","Bremen","Martin Gilbert",
      [inf(22,16,154,489),inf(269,47,65,377),art(22,22,56,269)],
      [...at(20),...cavalry(13),...units("Smoke Troops",2),...transport(20)],
      "The summer reorganization exchanged the roles of the two infantry replacement staffs. The chart uses the summer battalion assignments and October division roster."),
    training(182,september,"XII","Koblenz","Hans von Baße",
      [inf(79,208,212,226),inf(246,313,352,404),inf(263,463,483,485),art(34,179,246,263)],
      [...engineers(34),...units("Machine Gun",14)],
      "The staff moved to Koblenz on 10 August. Machine Gun Replacement Battalion 14 appears on the September return. Regiment 342 formed in December."),
    training(187,march,"XVII","Linz","Konrad Stephanus",
      [inf(45,"I/130","II/135","II/462"),inf(130,"II/130","I/133","II/133"),inf(462,"I/135","II/482","I/486"),art(45,96,97)],
      [...at(17),...engineers(86),...transport(17,45)],
      "The March division roster and spring regiment lists distinguish the separate battalions sharing the same base number."),
    training(188,may,"XVIII","Salzburg","Hans von Hößlin",
      [mountain(136,"I/136","II/136","III/136","I/137"),mountain(138,"I/138","II/138"),mountain(139,"I/139","II/139"),art(112,"I/111","III/112")],
      [...units("Infantry",499),...at(48),...units("Mountain Engineer",82,83),...signals(18),...horse(18),...transport(18),...construction(18)],
      "Regiment 136 also controlled Infantry Replacement Battalion 499. The artillery regiment formed at Villach on 24 February with two battalions."),
    training(190,october,"X","Hamburg","Kurt Wolff",
      [motor(20),inf(30,6,46,469),inf(225,333,376,490),art(20,20,30,58,225)],
      [...engineers(20,30),...horse(10),...transport(10),...construction(10)],
      "The Hamburg replacement staff became No. 190 on 10 June and moved to Neumünster on 15 October. The division list carries an earlier March heading. Regiment 225’s battalions reflect its early 1940 roster."),
    training(191,march,"XI","Braunschweig","Friedrich-Wilhelm Neumann",
      [motor(13),inf(31,12,17,82),inf(267,467,487,497),art(13,13,49,267)],
      [...cavalry(14),...at(13),...construction(11),...observer(31)],
      "Artillery Regiment 13 also controlled Observation Replacement Battalion 31. Richard Veith succeeded Neumann on 15 November."),
    training(192,summer,"II","Rostock","Sigfried Macholz",
      [inf(12,89,202,222),inf(75,48,92,172),inf(258,27,458,478),art(12,12,48,258)],
      [...engineers(12),...signals(2),...horse(2),...transport(32),"Railway Artillery Replacement Battalion 100 (territorial duties)"],
      "The headquarters formed in June when No. 152 split. Its three infantry regiments record transfers on 20 June. The March heading in the division history predates the split."),
    training(193,may,"XIII","Amberg","Paul Löhning",
      [inf(10,20,41,85,302),inf(46,42,72,97,342,481),art(10,10,114,173)],
      [...at(10),...construction(13),...transport(46)],
      "The March roster lists two infantry regiments. Paul Löhning took command on 1 May. Regiment 296 formed at Eger in October.")
  ];
})();
