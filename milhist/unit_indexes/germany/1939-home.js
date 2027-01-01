"use strict";
// Territorial headquarters and replacement formations, autumn 1939.
// Keep the district designations used before the guard units were renumbered.
(() => {
  const lex=path=>"https://www.lexikon-der-wehrmacht.de/Gliederungen/"+path+"-R.htm";
  const tessin=(vol,page)=>"https://www.bundesarchiv.de/assets/bundesarchiv/de/Downloads/Tessin/Bd_"+vol+"_ocr.pdf#page="+page;
  function command(n,page,day,higher,note,details={}) {
    const guardParents={},guardRegiments=[],guard=[];
    const {groups=[],loose=[],...rest}=details;
    // The late 1939 returns often identify a battalion without its company count.
    for(const [regiment,...battalions] of groups) {
      guardRegiments.push(regiment);
      for(const b of battalions) {
        guardParents[b]=regiment;
        guard.push([b,0]);
      }
    }
    for(const b of loose) guard.push([b,0]);
    return {
      id:n+"zbv",n,type:"home",title:"Territorial Command "+n,german:"Divisionskommando z.b.V. "+n,
      date:typeof day==="number"?day+" October 1939":day+" 1939",higher,reg:[],guardRegiments,guardParents,guard,note,
      source:lex(n===521||n===526?"Infanteriedivisionen/"+n+"ID":"DivisionsnzbV/"+n+"zbV"),
      source2:tessin(n<500?10:11,page),...rest
    };
  }
  const district=(n,page,day,wk,station,note)=>command(n,page,day,"Military District "+wk+" · "+station,
    note||"The district established this staff to direct its Landesschützen guard units. The available unit list dates from 1940.");
  const borderRegiment=(n,count=0)=>({name:"Border Guard Regiment "+n,kind:"borderRegiment",companies:[count,count,count]});
  window.DEHome39=[
    district(402,98,25,"II","Stettin","This first staff disbanded on 30 November and supplied personnel to Replacement Division 152. A new staff received number 402 in January 1940."),
    district(403,101,25,"III","Berlin"),
    district(404,104,24,"IV","Dresden"),
    district(405,108,23,"V","Stuttgart"),
    command(406,112,25,"Military District VI · Münster",
      "Tessin dates the staff to 12 October. The district account records the transfer of twelve battalions on 25 October. Five battalion staffs and 23 companies guarded prisoners of war. Seven staffs and 24 companies guarded towns and camps. The account gives no company breakdown by battalion.",
      {loose:["X","XI","XII","XIV","XV","XVI","XVIII","XX","XXI","XXII","XXVII","XXVIII"]}),
    command(407,115,25,"Military District VII · Munich","The district formed this staff on 12 October to command its guard units. Otto Ritter von Saur took command on 25 October.",
      {commander:"Otto Ritter von Saur"}),
    district(408,118,24,"VIII","Breslau"),
    district(409,121,25,"IX","Kassel"),
    district(410,124,23,"X","Hamburg"),
    district(411,126,25,"XI","Hannover"),
    district(413,131,25,"XIII","Nuremberg"),
    district(417,142,25,"XVII","Vienna"),
    command(421,150,"8 November","Northern border sector · District I","Rear Area Command 501 organized the staff under orders dated 24 October. It became the headquarters of the 399th Infantry Division in March 1940."),
    command(422,152,24,"Northern border sector · District I","The staff received the designation Territorial Command 401 on 16 January 1940."),
    command(423,154,25,"Eastern occupation area","This staff became Senior Field Command 393 in August 1940."),
    command(424,156,24,"Eastern occupation area","The staff became the headquarters of the 379th Infantry Division on 1 February 1940."),
    command(425,159,24,"Eastern occupation area","The staff became Replacement Troops Command 100 at Kraśnik in June 1940."),
    command(426,161,23,"Eastern occupation area","The staff provided the headquarters of the 556th Infantry Division in February 1940."),
    command(427,163,24,"Eastern occupation area","The staff provided the headquarters of the 557th Infantry Division in February 1940."),
    command(428,165,"7 November","District XX · Graudenz",
      "The staff formed on 22 October. The assignments follow the 7 November return in Lexikon der Wehrmacht. Tessin’s November list groups some battalions differently.",
      {groups:[["1/III","VII/II","XV/II","XIII/IV","IV/IV"],["3/II","II/IV","XIII/XI"],["2/IX","XIV/XI","IX/II","XVII/XI"]],loose:["XVII/I"]}),
    command(429,167,26,"District XXI · Posen","District IX raised the staff on 21 October. It moved to Posen five days later to direct local guard units."),
    command(430,169,24,"District III · Assigned to District XXI","District III raised the staff for the deputy command of XXI Corps. Its subsequent battalion return dates from March 1940."),
    command(431,171,"20 November","District XXI · Kalisz",
      "District IV formed the staff on 20 October. It took command near Kalisz on 6 November. The 20 November return places Guard Battalion XXI/XIII with the first two battalions and 14th Company of Landwehr Infantry Regiment 183.",
      {commander:"Hermann Meyer-Rabingen",groups:[["3/V","XXV/VI","XXVI/VI","XIV/XIII"],["3/X","IV/II","XVI/II","VIII/III"]],loose:["XXI/XIII"],
       extra:["Landwehr Infantry Regiment 183","I Battalion · Regiment 183","II Battalion · Regiment 183","14th Company · Regiment 183"]}),
    command(432,173,25,"District VIII · Kattowitz","The staff formed in Oppeln on 24 October and moved to Kattowitz the following day to administer occupied Upper Silesia."),
    command(441,191,18,"Western front · District VI","The command became the headquarters of the 554th Infantry Division in February 1940."),
    command(442,193,"8 November","Rear Area Command 580 · Lower Rhine",
      "The staff formed at Cologne in October. On 8 November it took over these five guard battalions. The regimental staff left the command on 19 November.",
      {commander:"Graf von Rothkirch und Trach",groups:[["1/VI","II/VI","III/VI","IV/VI","V/VI","VIII/X"]]}),
    command(443,195,18,"Western front · District XI","The command became the headquarters of the 555th Infantry Division in February 1940."),
    command(444,197,"3 November","1st Army · Saar and Palatinate","Infantry Replacement Regiment 33 formed this staff at Darmstadt on 24 October. It joined the 1st Army on 3 November."),
    command(445,200,14,"District XII · Koblenz","The command served in the Saar and Palatinate. In October 1940 it received the designation Territorial Command 412."),
    command(521,73,"1 November","East Prussia · Allenstein","An October order redesignated Border Guard Command 15. Tessin dates the division to 1 November. Both regiments had three battalions. These formed part of the 395th Infantry Division in March 1940.",
      {title:"521st Infantry Division",german:"521. Infanterie-Division",mark:"infantry",code:"ID",predecessor:"bg15",sectors:[borderRegiment(51),borderRegiment(61)]}),
    command(526,87,15,"District VI · Cologne","The former Border Guard Command 9 became this division. Tessin records nine companies in each regiment. The chart distributes them evenly across each regiment’s three battalions for illustration.",
      {title:"526th Infantry Division",german:"526. Infanterie-Division",mark:"infantry",code:"ID",predecessor:"bg9",sectors:[borderRegiment(6,3),borderRegiment(16,3)]}),
    command(537,114,"December","Innsbruck · Italian frontier","The October order redesignated Border Guard Command 10. Tessin dates the change to 9 December.",
      {extra:["Border Guard Sector 191 · Landeck","Border Guard Sector 192 · Innsbruck"]}),
    command(538,116,"December","Klagenfurt · Italian and Yugoslav frontiers","The October order redesignated Border Guard Command 20. Tessin dates the change to 9 December.",
      {extra:["Border Guard Sector 193 · Spittal","Border Guard Sector 194 · Klagenfurt","Border Guard Sector 195 · Graz"]}),
    command(539,118,15,"Protectorate of Bohemia and Moravia · Prague","The Prague guard commander became the divisional staff for Bohemia. Its detailed guard return dates from March 1940."),
    command(540,119,15,"Protectorate of Bohemia and Moravia · Brno","The Brno guard commander became the divisional staff for Moravia. Its detailed guard return dates from March 1940.")
  ];

  // Record the first assignments described by each replacement regiment.
  // This is a mobilization history. The regiments supplied cadres to the field
  // army throughout the autumn, so their initial rosters are not a winter return.
  const regiment=(branch,n,children,file="InfErsRgt/InfErsRgt"+n)=>({
    name:branch+" Replacement Regiment "+n,children,source:lex(file)
  });
  const inf=(n,...b)=>regiment("Infantry",n,b);
  const motor=(n,...b)=>regiment("Motorized Infantry",n,b);
  const rifle=(n,...b)=>regiment("Rifle",n,b);
  const art=(n,...b)=>regiment(n===23?"Motorized Artillery":"Artillery",n,b,"ArtErsReg/ArtErsReg"+n);
  function training(n,page,wk,station,commander,roster,note,battalionRefs=[],extra=[]) {
    const data={
      id:"nr"+n,n,type:"training",title:"Replacement Division No. "+n,german:"Division Nr. "+n,
      date:"Autumn 1939",higher:"Military District "+wk+" · "+station,
      reg:roster.map(r=>r.name),children:roster.map(r=>r.children),regSources:roster.map(r=>r.source),extra,
      note:note+(roster.length?" The chart pairs the new staff with units raised during mobilization. Battalion assignments changed during the autumn.":""),
      source:lex("DivisionNr/DivisionNr"+n),source2:tessin(7,page)
    };
    if(commander)data.commander=commander;
    battalionRefs.forEach((b,i)=>{data["source"+(i+3)]=lex("InfErsBat/InfErsBat"+b);});
    return data;
  }
  window.DETraining39=[
    training(141,55,"I","Insterburg","Ulrich von Waldow",[
      inf(1,1,22,43),inf(21,3,24,45),inf(206,301,312,413),art(1)
    ],"The district’s first replacement command became Division 151 on 13 November and received number 141 on 8 December. Its original number also appears in the regimental histories. The grouping follows the split between Insterburg and Allenstein."),
    training(143,62,"III","Frankfurt an der Oder","",[
      inf(3,8,29,50),inf(68,169,188,196),inf(257,457,466,477),art(3)
    ],"A new staff replaced the headquarters that joined the field army as the 163rd Infantry Division on 28 November. Regiment 3 gave its staff to Infantry Regiment 307 on 1 December. Its replacement battalions remained with Division 143."),
    training(148,77,"VIII","Gleiwitz","Konrad Stephanus",[
      inf(28,7,49,83),inf(239,327,372,444),inf(252,452,461,472),art(8)
    ],"On 1 December this staff took over replacement duties after the creation of the 168th Infantry Division. The staff of Infantry Replacement Regiment 8 had already left to form Infantry Regiment 189."),
    training(151,88,"I","Allenstein","Leopold von Reibnitz",[
      inf(11,2,23,44),inf(61,"Erg. 3","Erg. 22","Erg. 23"),inf(217,311,346,389),inf(228,325,356,400),art(11)
    ],"The second East Prussian replacement staff formed at Allenstein on 6 December. Regiment 61 initially controlled supplementary battalions, marked Erg. The original Insterburg command became Division 141."),
    training(152,92,"II","Stettin","Hans Windeck",[
      motor(2,5,25,92),inf(12,27,48,89),inf(32,4,94,96),inf(75,172,202,222),
      inf(207,322,368,374),inf(258,458,478,479),art(2,2,32,38,207),art(12,12,48,258)
    ],"The district replacement staff received its division number on 9 November. Tessin lists some infantry battalions under different regiments after transfers. Hans Windeck took command on 1 December.",[],
      ["Artillery Observation Replacement Battalion 2","Cavalry Replacement Battalion 5","Antitank Replacement Battalion 2","Engineer Replacement Battalion 2","Engineer Replacement Battalion 12","Construction Replacement Battalion 2","Signal Replacement Battalion 2","Horse Transport Replacement Battalion 2","Motor Transport Replacement Battalion 2","Motor Transport Replacement Battalion 32"]),
    training(153,97,"III","Potsdam","Otto Schröder",[
      inf(23,9,67,68),inf(76,178,203,230),inf(208,309,337,338),inf(218,323,386,397),rifle(83,3,8),art(23)
    ],"The Potsdam staff became a division on 8 November. Otto Schröder took command on 1 December. Replacement Regiment 208 remained with this division until February 1940."),
    training(154,101,"IV","Dresden","Arthur Boltze",[
      inf(4,10,52,103),inf(14,11,53,101),inf(24,31,32,102),inf(209,304,394,414),
      inf(223,344,385,425),inf(255,455,465,475),inf(256,456,476),art(4),art(24)
    ],"District IV brought its replacement units under the Dresden division on 10 November. The district created a separate Chemnitz headquarters in 1940."),
    training(155,104,"V","Prague","Otto Tscherning",[
      inf(5,14,56,75),inf(25,13,35,119),inf(35,34,109,111),art(25,5,25,61,77)
    ],"The District V staff in Prague became a division on 9 November. Artillery Replacement Regiment 25 had moved to Pilsen two days earlier."),
    training(156,109,"VI","Thorn · District XX","Max Noack",[
      inf(211,306,317,365),inf(227,328,366,412),inf(253,453,464,473),inf(254,454,474,484),
      art(16,"II/169",227,"I/211","II/211"),art(26,"II/253",254)
    ],"The staff took its divisional designation at Thorn on 15 November. The artillery assignments follow the regimental accounts of their moves to West Prussia.",[],["Artillery Observation Replacement Battalion 6"]),
    training(157,115,"VII","Munich","Karl Graf",[
      inf(7,19,61,62),inf(27,40,63,91),inf(157,179,199,217),inf(212,316,320,423),
      regiment("Mountain Infantry",1,[98,99,100],"InfErsRgt/GebErsRgt1"),art(7),art(27)
    ],"The division formed on 9 November. The histories of Mountain Battalions 98, 99 and 100 place them with this division. Regiments 27 and 212 later passed to the Augsburg staff.",[98,99,100,179,199,217,316,320,423]),
    training(158,120,"VIII","Liegnitz and Breslau","Josef Rußwurm",[
      inf(8,28,38,84),inf(18,30,51,54),inf(62,164,183,190),inf(213,318,354,406),inf(221,350,360,375),art(18)
    ],"This staff took its division number on 10 November and moved from Liegnitz to Breslau before year’s end. Regiment 8 provided the staff of Infantry Regiment 189 in November."),
    training(159,125,"IX","Kassel","Albert Fett",[
      inf(9,36,57,116),inf(15,81,88,106),motor(29,15,71,86),inf(52,163,181,205,187),
      inf(214,355,367,388),inf(251,451,459,471),rifle(81,1,6,12),art(9),art(15)
    ],"The district staff became a division on 9 November. Rifle Replacement Regiment 81 served the 1st and 4th Panzer and 2nd Light Divisions before its January transfer."),
    training(160,130,"X","Hamburg","Otto Schünemann",[
      motor(20,69,76,90),inf(30,6,26,46),inf(58,154,209,220),inf(225,333,376,377),art(20)
    ],"The Hamburg command received its number on 8 November. The district’s second group of replacement regiments passed to the Bremen staff."),
    training(165,155,"V","Olmütz","",[
      inf(78,195,215,238),inf(215,380,390,435),inf(260,460,470,480),art(5,178,215,260)
    ],"The second District V command moved from Ulm to Olmütz on 3 November and became a division a week later. Infantry Replacement Regiment 205 acquired that number in February 1940."),
    training(166,159,"VI","Bromberg · District XX","Walter Behschnitt",[
      inf(6,18,37,58),inf(16,60,64,79),inf(26,39,77,78),inf(69,159,193,236),inf(86,167,184,216),art(6,6,26,42,62,"I/169")
    ],"The second District VI command formed at Bielefeld in October and became a division at Bromberg on 15 November. Artillery Replacement Regiment 6 moved to Elbing."),
    training(171,181,"XI","Hannover","Eugen Schlenther",[
      inf(19,59,73,74),inf(71,191,194,211),inf(216,348,396,398),art(19)
    ],"The Hannover command received its division number on 9 November. The district split its training responsibilities with Braunschweig in December. Battalions 211 and 398 contributed to the creation of field units that month.",[191,194,211,348,396,398]),
    training(172,185,"XII","Gnesen · District XXI","Kurt Fischer",[
      inf(33,104,110,115),inf(34,80,105,107),inf(36,70,87,118),inf(125,124,125,127,129),art(33)
    ],"The Wiesbaden headquarters moved east as Division Fischer on 3 November and took number 172 four days later."),
    training(173,190,"XIII","Nuremberg","Kurt Sieglin",[
      inf(17,21,55,95),inf(73,170,186,213),inf(231,302,319,342),art(17)
    ],"The district’s original replacement staff took its number on 9 November. A second group operated from Amberg."),
    training(177,203,"XVII","Vienna","Franz von Roques",[
      inf(44,131,132,134),inf(262,462,482,486),rifle(82,2,10,11),art(44)
    ],"The Vienna command became a division on 4 November. Rifle Replacement Regiment 82 trained replacements for the 2nd Panzer and 4th Light Divisions."),
    training(180,215,"X","Bremen","Kurt Woytasch",[
      inf(22,16,47,65),inf(269,469,489,490),art(22)
    ],"The new staff formed at Bremen on 25 November after the staff of Division 170 joined the field army. The regiments passed to Division 180 over the following days."),
    training(182,224,"XII","Łódź · District XXI","Friedrich Bayer",[
      inf(79,208,212,226),inf(246,313,352,404),inf(263,463,483,485),art(34)
    ],"The second District XII headquarters became a division at Łódź on 7 November. Artillery Replacement Regiment 34 moved to Ostrowo five days later."),
    training(187,248,"XVII","Linz","Walther Gräßner",[
      inf(45,130,133,135),art(45)
    ],"District XVII split its replacement command in October. The Linz staff took number 187 on 9 November and trained replacements for the 45th Infantry Division."),
    training(188,252,"XVIII","Salzburg","Hans von Hößlin",[],
      "The Salzburg command became a division on 5 November. The mountain battalions trained men for the 2nd and 3rd Mountain Divisions. Infantry Battalion 499 supported the 268th Infantry Division. The mountain regimental headquarters formed in February 1940.",[136,137,138,139,499],
      ["Mountain Infantry Replacement Battalion 136","Mountain Infantry Replacement Battalion 137","Mountain Infantry Replacement Battalion 138","Mountain Infantry Replacement Battalion 139","Infantry Replacement Battalion 499"]),
    training(191,269,"XI","Braunschweig","Friedrich-Wilhelm Neumann",[
      motor(13,33,66,93),inf(31,12,17,82),inf(267,467,487,497),art(13)
    ],"The new Braunschweig headquarters took over part of District XI on 1 December. Its artillery replacement staff had exchanged numbers with Regiment 19 in October."),
    training(193,277,"XIII","Amberg","Friedrich Gollwitzer",[
      inf(10,20,41,85),inf(46,42,72,97),art(10)
    ],"The previous Amberg headquarters became the 183rd Infantry Division on 28 November. The district established this replacement staff the next day.")
  ];
})();
