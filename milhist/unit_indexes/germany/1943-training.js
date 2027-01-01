"use strict";
// Each regimental tuple stores the parent designation and its own battalions.
// Page numbers refer to the Bundesarchiv scans, including front matter.
(() => {
  const lex="https://www.lexikon-der-wehrmacht.de/Gliederungen/";
  const volume=(v,p)=>"https://www.bundesarchiv.de/assets/bundesarchiv/de/Downloads/Tessin/Bd_"+v+"_ocr.pdf#page="+p;
  const ord=n=>n+([11,12,13].includes(n%100)?"th":(["th","st","nd","rd"][n%10]||"th"));
  const art=(n,...ids)=>["Artillery Replacement Regiment "+n,...ids];
  const branch=(role,...numbers)=>numbers.map(n=>role+" Battalion "+n);
  const engineer=(...nn)=>branch("Engineer Replacement",...nn);
  const aa=n=>"Flak Replacement and Training Battalion "+n;
  const recon=n=>"Reconnaissance Replacement Battalion "+n;
  const motor=n=>"Motor Transport Replacement and Training Battalion "+n;
  const transport=n=>"Horse Transport Replacement and Training Battalion "+n;
  const build=n=>"Construction Engineer Replacement and Training Battalion "+n;
  const arty=n=>"Artillery Training Battalion "+n;
  const division=(data,role,units,extra)=>({...data,extra,
    reg:units.map(([n])=>typeof n==="number"?role+" Regiment "+n:n),
    children:units.map(([, ...bns])=>bns)});
  function nr(n,p,higher,units,extra=[],detail={}){
    return division({id:"nr"+n,type:"training",n,title:"Division No. "+n,german:"Division Nr. "+n,higher,
      date:"December 1943",source:volume(n<200?7:n<500?10:11,p),source2:lex+"DivisionNr/DivisionNr"+n+"-R.htm",...detail},
      detail.role||"Grenadier Replacement",units,extra);
  }
  const mountain=(n,...b)=>["Mountain Infantry Replacement Regiment "+n,...b];
  const district=[
    nr(152,92,"Graudenz · Wehrkreis XX",[[75,172,478],[207,322,368,374]],[arty(32),"Assault Gun Replacement and Training Battalion 600","Engineer Training Battalion 12"],{role:"Grenadier Training"}),
    nr(160,131,"Denmark",[[58,26,209,220],[225,333,376,377,469],art(20,58,290)],[aa(280)],{
      date:"Early 1943",related:["160res","nr190"],note:"The training detachments moved to Denmark. Division No. 190 took over the replacement elements in Germany."}),
    nr(166,160,"Denmark",[[6],[69],[86]],[arty(6),"Engineer Training Battalion 26"],{
      date:"January 1943",related:["166res","nr176"],note:"The chart shows the units ordered to Denmark on 18 January. The staff became the 166th Reserve Division in October."}),
    nr(172,186,"Darmstadt · Wehrkreis XII",[[34,80,105,124],[36,87,107,118],art(33,33,34,69)],
      [aa(66),aa(278),recon(6),"Antitank Replacement Battalion 33",...engineer(33,34),"Bridge Construction Battalion 4",build(12),motor(12),motor(36),transport(12),"Guard Replacement Battalion 12","Technical Training Battalion 2"]),
    nr(173,190,"Nuremberg · Wehrkreis XIII",[[17,21,213,480],[73,55,170,186],[231,95,319],art(17,17,53,231)],
      [recon(17),"Signal Replacement Battalion 10","Tank Replacement Battalion 35",...engineer(17,46),transport(13),motor(13)],{
        date:"July 1943",rosterDate:"March 1940",related:["173res","nr413"],note:"The earlier district return gives the parent regiments. In July the training staff moved to Croatia."}),
    nr(176,198,"Bielefeld · Wehrkreis VI",[[416,18,37,58,159],[426,167,184,193,216,236],art(6,6,26,"II/169","II/211")],
      ["Bicycle Replacement Battalion 15",aa(46),aa(276),"Observation Training Battalion 6",...engineer(6,26),"Bridge Engineer Replacement Battalion 2",build(6),motor(6),transport(6)]),
    nr(177,203,"Vienna · Wehrkreis XVII",[[44,"I/131","I/132","II/134"],[131,"II/131","I/134","II/486"],[262,"II/132","I/462","I/482"],art(44,102,109,"II/262")],
      ["Observation Battalion 44",aa(277),"Panzer Engineer Training Battalion 80","Railway Engineer Training Battalion 2",build(17),motor(45),transport(17),recon(11)]),
    nr(180,215,"Bremen · Wehrkreis X",[[22,16,154,489],[269,47,65],art(22,22)],["Rocket Launcher Replacement Battalion 11","Cavalry Replacement Battalion 100",aa(52)]),
    nr(188,252,"Innsbruck · Wehrkreis XVIII",[mountain(136,"I/136","II/136","III/136","I/137",499),mountain(138,"I/138","III/138"),mountain(139,"I/139","II/139"),art(112,"I/111","III/112")],
      ["Antitank Replacement Battalion 48",...engineer(82,83),"Signal Replacement Battalion 18",motor(18),transport(18)],{
        date:"16 April 1943",rosterDate:"March 1940",mark:"mountain",related:["188res","nr418"],
        note:"The staff moved to Innsbruck in April. The district return identifies the earlier parent units. In October the reserve mountain division moved to Italy."}),
    nr(190,263,"Neumünster · Wehrkreis X",[[30,6,46,490],[520,26,209,220,333,376,377,469],art(225,30,58,290)],
      [...engineer(20,30),transport(10),motor(10)]),
    nr(192,273,"Gnesen · Wehrkreis XXI",[[12,27,48,89,222],[32,4,94,96,458]],[arty(12),"Artillery Replacement and Training Battalion 600"],{
      role:"Grenadier Training",note:"Tessin’s December return identifies Regiment 32 at Ostrowo. Regiment 75 appears with Division No. 152 at Marienburg."}),
    nr(193,277,"Prague · Protectorate",[[10,302,319,342],[46,213,260,480],[296,72,97,481],art(10,17,103,173)],
      [...engineer(17),transport(13)],{role:"Grenadier Replacement and Training"}),
    nr(401,95,"Königsberg · Wehrkreis I",[[161,3,24,44,176,301],[228,1,22,43,45,312],art(1,1,11,21,47,228,37)],
      ["Observation Battalion 1",recon(1),aa(31),...engineer(1)],{source3:lex+"InfErsRgt/InfErsRgt161-R.htm"}),
    nr(402,98,"Stettin · Wehrkreis II",[[258,4,94,96,322,368,374,478],[522,27,48,89,172,202,222,458],art(2,2,12,32,38)],
      [recon(5),aa(272),...engineer(2,12),build(2),transport(2),motor(2)]),
    nr(404,104,"Dresden · Wehrkreis IV",[[524,171,192,475,514],[544,385,425,440,455],[554,32,234,414,476,513],art(4,4,40)],
      ["Observation Battalion 4","Bicycle Replacement Battalion 10",...engineer(24),"Technical Training Battalion"]),
    nr(405,108,"Strasbourg · Wehrkreis V",[[5,14,335,358],[35,34,109,390],[78,56,353]],["Artillery Replacement and Training Battalion 215",...engineer(35),transport(5),motor(5),build(5),"Bridge Construction Battalion 5","Guard Replacement Battalion 5"]),
    nr(407,115,"Augsburg · Wehrkreis VII",[[307,91,468,488],[527,63,316,320,423],art(27,27,63)],engineer(27)),
    nr(408,118,"Breslau · Wehrkreis VIII",[[332,54,190,354,360,375],[518,7,49,83,318,406,472]],
      [recon(8),aa(48),...branch("Artillery Replacement",18,28),aa(273),"Assault Gun Replacement Battalion 300",...engineer(28,213),"Territorial Pioneer Battalion 518",build(28),motor(8)],{source3:lex+"InfErsRgt/InfErsRgt332-R.htm"}),
    nr(409,121,"Kassel · Wehrkreis IX",[[519,57,88,116,163,181,355,451,459],[529,36,81,106,205,367,388,471],art(15,9,29,65)],
      [recon(3),...engineer(29,9),"Railway Engineer Battalion 3","Engineer Demonstration Battalion",build(9),transport(9),motor(9),motor(15)]),
    nr(413,131,"Nuremberg · Wehrkreis XIII",[[113,21,42,55,95,170,186],art(17,10,53,231)],
      [recon(17),aa(47),...engineer(46),build(13),motor(13),"Motor Transport Training Battalion 50","Field Post Training Battalion Karlsbad"]),
    nr(418,144,"Salzburg · Wehrkreis XVIII",[mountain(137,"I/136","II/136","I/137","II/137"),mountain(138,"I/138","II/138","I/139","II/139"),art(112,"I/112","II/112","III/112")],
      ["Grenadier Replacement Battalion 499",recon(2),aa(700),...engineer(82,83),transport(18),motor(18)],{mark:"mountain",related:["nr438","188res"]}),
    nr(432,173,"Kattowitz · Wehrkreis VIII",[[370,84,164,183,350,444,452],[528,28,38,327,372,461],["Artillery Training Regiment 116",8,44,54,"I/116"]],
      [...engineer(8),transport(8)],{source3:lex+"InfErsRgt/InfErsRgt528-R.htm"}),
    nr(433,175,"Frankfurt an der Oder · Wehrkreis III",[[533,122,337,338,397,512],[543,169,188,457,466,477,479],art(168,3,23,39,257)],
      [recon(9),...engineer(68),"Railway Engineer Battalion 1",build(3),transport(3),motor(23)]),
    nr(438,185,"Marburg an der Drau · Wehrkreis XVIII",[["Landesschützen Regiment 18",611,649,922],["Landesschützen Regiment 184",517,921,928]],
      ["Border Guard Sector XVIII","Guard Battalion 721","Border Guard Subsector XVIII/E"],{mark:"guard"}),
    nr(461,234,"Bialystok · Wehrkreis I",[[11,161,348,400],[491,356,492,493,494],[521,2,23,162,311,389]],
      [...engineer(311),build(1),transport(1),motor(1)],{source3:lex+"InfErsRgt/InfErsRgt11-R.htm"}),
    nr(462,236,"Metz · Wehrkreis XII",[[246,125,313,352],[552,208,212,226,321,697,698],[572,110,256,437,438,463,483,485],art(35,70,105,179)],
      ["Machine Gun Replacement Battalion 14","Bridge Construction Battalion 3"]),
    nr(463,239,"Potsdam · Wehrkreis III",[[293,9,68,230,323],[523,67,203,309,386],art(23,59,75)],
      [...engineer(3,23),"Panzer Engineer Replacement Battalion 208","Railway Engineer Battalion 4",motor(3)]),
    nr(464,242,"Chemnitz · Wehrkreis IV",[[14,11,53,465],[534,31,102,185,304,456],art(24,14,24,50)],
      [...engineer(14),build(4),transport(4),motor(4)],{source3:lex+"InfErsRgt/InfErsRgt14-R.htm"}),
    nr(465,244,"Ludwigsburg · Wehrkreis V",[[515,75,195,238,480],[525,111,380,435,470],art(25,5,61,260)],
      [recon(18),aa(55),"Panzer Engineer Training Battalion 5",build(5),"Mortar Training Battalion 5"],{source3:lex+"InfErsRgt/InfErsRgt515-R.htm"}),
    nr(467,250,"Munich · Wehrkreis VII",[[517,19,61,62],[387,179,199,217],mountain(537,"I/98","II/98",99,100),art(57,7,79)],
      ["Observation Battalion 7",recon(7),...engineer(7),"Mountain Engineer Training Battalion 54","Engineer Demonstration Battalion 3",motor(7),transport(7),"Administration Battalion 2"]),
    nr(471,259,"Hanover · Wehrkreis XI",[[551,211,348,588,590],[561,12,17,191,467,487,497],[571,82,194,396,398],art(13,13,19,31)],
      [recon(14),"Panzer Engineer Replacement Battalion 19",...engineer(4),build(11),transport(11),motor(11)],{source3:lex+"InfErsRgt/InfErsRgt561-R.htm"}),
    nr(487,294,"Linz · Wehrkreis XVII",[[557,"II/133","I/135","II/482","I/486"],[587,"I/130","II/130","I/133","II/135","II/462"]],
      ["Artillery Replacement Battalion 96",...engineer(86),motor(17)]),
    nr(526,87,"Aachen · Wehrkreis VI",[[211,39,306,317,365],[536,77,78,366,412,454,474,484],art(16)],
      [motor(6),motor(26),...engineer(16,253),aa(103)],{date:"1943",source3:lex+"InfErsRgt/InfErsRgt211-R.htm",source4:lex+"InfErsRgt/InfErsRgt536-R.htm",
        note:"Artillery Replacement Regiment 16 succeeded Regiment 26 during the year."})
  ];
  const gun=(n,...ids)=>["Reserve Artillery Regiment "+n,...ids];
  const battery=n=>["Reserve Artillery Battalion "+n];
  const supply=n=>"Divisional Supply Command "+n;
  const engineerBn=n=>"Reserve Engineer Battalion "+n;
  const coast=n=>["Bicycle Squadron "+n,"Antitank Company "+n,"Signal Company "+n,supply(n)];
  function reserve(n,p,higher,units,extra=[],detail={}){
    return division({n,id:n+"res",type:"reserve",date:"December 1943",higher,
      source:volume(7,p),source2:lex+"ResDiv/"+n+"ResDiv-R.htm",...detail},"Reserve Grenadier",units,extra);
  }
  const reserves=[
    reserve(141,55,"Ostland · Stolpce",[[1,1,43,45],[61,23,44,389],[206,22,162,312],battery(11)],[engineerBn(1)],{date:"1943"}),
    reserve(143,62,"Ukraine · LXII Reserve Corps",[[68,169,188,512],[76,230,323,386,479],[208,122,337,397],battery(257)],[engineerBn(68)]),
    reserve(147,73,"Ukraine · LXII Reserve Corps",[[212,63,316,320,423,468],[268,91,488],battery(27)],[engineerBn(27),"Commissary Office 947"]),
    reserve(148,78,"Toulouse · France",[[8,7,28,164],[239,327,372,444],gun(8,8,44)],
      [engineerBn(8),"Antitank Company 1048","Bicycle Squadron 1048",supply(1048)],{
        date:"Summer 1943",related:["189res","356id"],source3:volume(7,77),note:"Regiment 28 and an artillery battalion passed to the new 189th Reserve Division."}),
    reserve(151,88,"Ostland · LXI Reserve Corps",[[21,24,176,301],[217,2,3,311],battery(1)]),
    reserve(154,101,"General Government · Occupied Poland",[[56,171,475,514],[223,192,234,465],[255,385,440,455],battery(24)],[engineerBn(24)]),
    reserve(156,110,"Ardres · France",[[26,77,78],[227,366,412],[254,454,474,484],gun(26,26,"II/169")],
      [...coast(1056),"1st Reserve Engineer Company 1056","2nd Reserve Engineer Company 1056"]),
    reserve(157,115,"Grenoble · France",[[7,19,61,62],[157,179,199,217],["Reserve Mountain Infantry Regiment 1","I/98","II/98",99,100],gun(7,7,79)],
      [engineerBn(7),supply(1057)]),
    reserve(158,121,"La Rochelle · France",[[18,83,190,318,406],[213,54,354,472],[221,49,360,375],gun(18,18,"II/213")],
      [...coast(1058),engineerBn(213),"Reserve Bicycle Battalion 602","Reserve Bicycle Battalion 608"],{
        date:"Autumn 1943",alias:"158. Infanterie-Division (B)",note:"The mobilized detachment near Paris returned to its parent formation on 1 January."}),
    reserve(159,125,"Bourg · France",[[9,36,57,355],[251,181,205],battery(9)],[engineerBn(15),supply(1059)],{related:["189b","356id"]}),
    reserve(160,131,"Holsted · Denmark",[[58,26,209],[225,202,220,376,377],[290,333,469],gun(20,58,290)],[aa(280)],{
      note:"The Danish training command became a reserve division on 7 November. The December list precedes the addition of Engineer Battalion 30."}),
    reserve(165,156,"Besançon · France",[[205,75,195,238],[215,111,380,435],[260,460,470],gun(5,5,61)],
      ["Medical Company 1065","Field Hospital 1065"]),
    reserve(166,160,"Holstebro · Denmark",[[6,18,37,58],[69,159,193,236],[86,167,184,216],battery(6)],[engineerBn(26)],{
      note:"The Danish headquarters adopted the reserve designation on 26 October. The artillery battalion follows Tessin’s December station list."}),
    reserve(171,181,"Diksmuide · Belgium",[[19,194,211,588],[71,191,398],[216,348,396,590],gun(252,19,276)],
      [...coast(1071),engineerBn(1071)],{date:"1943",source3:volume(7,182),note:"An order on 23 November directed conversion to the 48th Infantry Division by February 1944."}),
    reserve(173,190,"Croatia · LXIX Reserve Corps",[[17,21,42,186],[231,55,95,170],battery(10)],
      [engineerBn(46),"Medical Services 1073",supply(873)]),
    reserve(174,194,"Lublin · Occupied Poland",[[24,304,425,456,476],[209,31,102,185],[266,32,173,414,513],battery(14)],[engineerBn(14)]),
    reserve(182,225,"Paris region · France",[[79,208,212,226],[112,110,437,438],[263,463,483,485],[342,321,697,698],gun(34,70,105,179)],
      ["Reserve Machine Gun Battalion 14",supply(1082)],{note:"The December return still includes Regiment 263. Its battalions transferred in January 1944."}),
    reserve(187,248,"Zagreb · Croatia",[[45,"I/130","II/135","II/462"],[130,"II/130","II/133"],[462,"I/135","I/486","II/482"],battery(96)],
      [engineerBn(86),"Signal Company 1087","Medical Services 1087",supply(887)],{date:"1943",related:["42le"],note:"The 42nd Jäger Division succeeded this formation in December."}),
    reserve(188,252,"Belluno · Northern Italy",[...[136,137,138,139].map(n=>["Reserve Mountain Infantry Regiment "+n,"I/"+n,"II/"+n]),gun(112,"I/112","II/112")],
      ["Reserve Grenadier Battalion 499","Reserve Mountain Engineer Battalion 83",supply(1088)],{
        date:"October 1943",mark:"mountain",title:"188th Reserve Mountain Division",german:"188. Reserve-Gebirgs-Division"}),
    reserve(189,258,"Clermont-Ferrand · France",[[15,116,163],[28,38,350,461],battery(28)],
      [engineerBn(9),supply(1089)],{date:"20 May 1943",related:["189b"],note:"A new headquarters took charge of the remaining troops and detachments from the 148th Reserve Division."}),
    reserve(191,269,"Boulogne · France",[[31,12,82],["Reserve Battle Group Mitte",17,497],[267,467,487],battery("I/211")],
      [...coast(1091),engineerBn(1091)],{source3:volume(7,270),note:"The November conversion order called for the formation of the 49th Infantry Division by February 1944."})
  ];
  const panzer=(n,...ids)=>["Reserve Panzergrenadier Regiment "+n,...ids];
  const motorReg=(n,...ids)=>["Reserve Motorized Grenadier Regiment "+n,...ids];
  const reserveTank=n=>"Reserve Tank Battalion "+n;
  const scouts=n=>"Reserve Armored Reconnaissance Battalion "+n;
  const anti=n=>"Reserve Antitank Battalion "+n;
  function armor(n,v,p,higher,units,extra,detail={}){
    return division({id:n+"rpz",n,type:"reserve",mark:"tank",code:"Res.Pz.",higher,date:"December 1943",
      title:ord(n)+" Reserve Panzer Division",german:n+". Reserve-Panzer-Division",source:volume(v,p),
      source2:lex+"ResPzDiv/"+n+"ResPzDiv-R.htm",...detail},"Reserve Panzergrenadier",units,extra);
  }
  const armored=[
    nr(155,105,"Wehrkreis V",[["Panzergrenadier Replacement Regiment 5",86,215],["Motorized Infantry Replacement Regiment 25",35,119]],
      ["Tank Replacement Battalion 7","Tank Replacement Battalion 18","Antitank Replacement Battalion 5","Motorized Artillery Replacement Battalion 260"],{
        date:"5 April 1943",rosterDate:"1942",related:["155rpz"],note:"The mobile replacement staff became a Panzer division in April. Its training units went to France in August."}),
    nr(178,207,"Liegnitz · Wehrkreis VIII",[["Panzergrenadier Training Regiment 85",13,110],["Motorized Grenadier Training Regiment 128",30,51]],
      ["Tank Replacement and Training Battalion 15","Armored Reconnaissance Training Battalion 55","Antitank Training Battalion 8"]),
    nr(179,211,"Weimar · Wehrkreis IX",[["Panzergrenadier Training Regiment 81",1,6,59],["Motorized Grenadier Training Regiment 29",15,71]],
      ["Tank Training Battalion 1","Artillery Training Battalion 29","Armored Reconnaissance Training Battalion 1","Antitank Training Battalion 9"],{
        date:"July 1943",related:["179rpz"],note:"The chart identifies the training elements by their numbers on transfer to France at the end of July."}),
    nr(233,164,"Frankfurt an der Oder · Wehrkreis III",[["Panzergrenadier Replacement Regiment 83"],["Motorized Infantry Replacement Regiment 3"]],
      ["Tank Replacement Battalion 5","Antitank Replacement Battalion 3","Antitank Replacement Battalion 43","Artillery Replacement Battalion I/59","Artillery Replacement Battalion II/59","Panzer Engineer Replacement Battalion 208"],{
        date:"5 April 1943",related:["233rpz"],note:"The staff adopted its Panzer designation in April. The training contingent transferred to Denmark later in the year."}),
    armor(155,7,105,"France · Rennes and Nîmes",[panzer(5,86,215),motorReg(25,35,119),battery(260)],
      [reserveTank(7),scouts(9),anti(5),"Panzer Signal Company 1055"],{source3:volume(7,106)}),
    armor(179,7,211,"France",[panzer(81,1,6,59),motorReg(29,15,71),battery(29)],
      [reserveTank(1),scouts(1),anti(9)],{date:"30 July 1943"}),
    armor(233,8,164,"Horsens · Denmark",[panzer(83,3,8,9),motorReg(3,8,29,50),battery(59)],
      [reserveTank(5),scouts(3),anti(3),"Reserve Panzer Engineer Battalion 208"]),
    armor(273,8,325,"Southwest France",[motorReg(73,20,41),battery(167)],
      [reserveTank(25),reserveTank(35),"Reserve Panzergrenadier Battalion 12","Reserve Panzergrenadier Battalion 40",scouts(7),anti(7),anti(10),"Reserve Panzer Engineer Battalion 19"],{
        date:"November 1943",source3:volume(8,324),note:"The tank and Panzergrenadier battalions reported directly to the division. The staffs of Regiments 25/35 and 92 formed in 1944."})
  ];
  for(const d of armored) if(d.type==="training"){
    d.mark="tank"; d.code="Pz."; d.title="Panzer Division No. "+d.n; d.german="Panzer-Division Nr. "+d.n;
    d.alias="Division Nr. "+d.n+" (mot.)";
  }
  function field(n,date,higher,reg,extra,note,details={}){
    return division({n,id:n+"fad",type:"fieldTraining",date:date+" 1943",higher,note,
      source:lex+"FeldAusbDiv/"+n+"FeldAusbDiv-R.htm",source2:volume(1,162),...details},
      "Grenadier Field Training",reg.map(i=>[i]),extra);
  }
  const training=[
    field(52,"3 December","Army Group Centre",[],[],
      "The staff came from the 52nd Infantry Division. Regiments 565, 566 and 567 joined in January 1944.",
      {source:volume(5,186),staffOnly:true,related:["52id"]}),
    field(153,"Summer","Crimea",[23,218,257],["Reserve Artillery Regiment 3",engineerBn(3)],
      "The original numbers of the reserve regiments remained in use during 1943."),
    field(381,"Early","Army Group A",[381,614,615,616],[],
      "The early roster precedes the breakup of the division in the south. The formation histories differ on its dissolution date."),
    field(382,"January","Army Group B · Don front",[617,618,619,620],[],
      "The regiments suffered heavy losses. Regiment 618 guarded the railways. The staff disbanded at Kyiv on 25 February."),
    field(388,"December","Army Group North",[639,640],["Commissary Office 388","Field Post Office 388"],
      "The order of 3 December called for a third regiment. Work on that regiment began in January 1944."),
    field(390,"Summer","Army Group Centre",[635,636,637],[],
      "The original field training regiments preceded the change to security duties in 1944."),
    field(391,"Summer","Army Group Centre",[718,719,720],[],
      "These are the original field training regiments. The later security division used a different organization.")
  ];
  const mobilized={id:"189b",n:189,type:"inf",code:"ID (B)",title:"189th Infantry Division (B)",german:"189. Infanterie-Division (B)",
    date:"January 1943",higher:"Clermont-Ferrand · France",source:volume(7,257),related:["189res","148res","356id"],
    reg:["Infantry Regiment 15 (B)","Infantry Regiment 214 (B)","Infantry Regiment 252 (B)"],battalions:[2,3,3],
    recon:false,pioneer:false,signal:false,at:false,
    extra:["Light Battery of Artillery Regiment 9 (B)","Light Battery 189 (B)","Pioneer Company 1/9 (B)",
      "Bicycle Squadron 1059","Bicycle Squadron 1089","Antitank Company 1059","Antitank Company 1089","Signal Company 1059","Signal Company 1089"],
    note:"This mobilized grouping drew on the 189th, 159th and 148th Reserve Divisions. Its regiments became 871, 870 and 869 in February. The staff became the headquarters of the 356th Infantry Division on 1 May."};
  window.DETraining43=[...district,...reserves,...armored,...training,mobilized];
})();
