"use strict";
// Replacement Army. Each tuple contains one regiment followed by the
// battalions actually identified for it. Unplaced units stay at division level.
(() => {
  const vol=(v,p)=>"https://www.bundesarchiv.de/assets/bundesarchiv/de/Downloads/Tessin/Bd_"+v+"_ocr.pdf#page="+p;
  const lex=n=>"https://www.lexikon-der-wehrmacht.de/Gliederungen/DivisionNr/DivisionNr"+n+"-R.htm";
  const prior=id=>DETraining44.find(d=>d.id===id);
  const rank=n=>n+([11,12,13].includes(n%100)?"th":(["th","st","nd","rd"][n%10]||"th"));
  const units=rows=>({reg:rows.map(r=>r[0]),children:rows.map(r=>r.slice(1))});
  const foot=(n,...b)=>["Grenadier Training Regiment "+n,...b];
  const guns=(n,...b)=>["Artillery Training Regiment "+n,...b];
  function district(n,date,higher,page,rows,extra,note,detail={}){
    const v=n<200?7:n<500?10:n<800?11:13;
    return {n,id:"nr"+n,type:"training",title:"Division No. "+n,german:"Division Nr. "+n,date:date+" 1945",higher,
      source:page?vol(v,page):lex(n),source2:page&&n<800?lex(n):undefined,...units(rows),extra,note,...detail};
  }
  // For commands with no new subordinate return, label the last known
  // regiments explicitly. Do not project their 1943 battalions into 1945.
  function earlier(n,date,place,page,note,detail={}){
    const old=prior("nr"+n);
    return district(n,date,place,page,old.reg.map(r=>[r]),old.extra,note,{rosterDate:old.date,...detail});
  }
  const list=[
    district(152,"March","West Prussia · Wehrkreis XX",92,[foot(75,478)],
      ["Artillery Training Battalion 32","Engineer Training Battalion 12"],
      "The March field post register identifies these remaining units. The 83rd Infantry Division absorbed them in April.",{related:["83id"]}),
    district(177,"30 January","Brno and Znojmo · Wehrkreis XVII",204,[
      foot(131,"Hoch- und Deutschmeister","I/134","II/486","131 (heavy)"),foot(262,"287 (M)","I/462","I/482","262 (heavy)")],
      ["Armored Engineer Training Battalion 80","Railway Engineer Training Battalion 2","Construction Engineer Training Battalion 17",
       "Bridge Engineer Training Battalion 3","Territorial Engineer Battalion 527","Reconnaissance Training Battalion 11",
       "Horse Transport Training Battalion 17","Administration Training Battalion 3"],
      "The January list places Regiment 131 in Brno and Regiment 262 in Znojmo."),
    district(192,"January","Gniezno · Wehrkreis XXI",273,[foot(32),foot(121)],
      ["Mounted Infantry Training Battalion 1","Artillery Training Battalion 121"],
      "The January mobilization sent the staff and emergency units to the defenses of Łódź."),
    district(193,"April","Corps Moser · 4th Panzer Army · Saxony",277,[foot(46),foot(296)],
      ["Artillery Training Battalion 173","Grenadier Training Battalion 285"],
      "The division sent its training elements into Silesia in March. The April list identifies two regiments."),
    earlier(401,"January","Königsberg · Wehrkreis I",95,"Units of Wehrkreis X took over replacement duties. The August roster describes the command before the transfer."),
    district(402,"February","X SS Corps · 11th Army · Pomerania",98,[["Grenadier Regiment Kohlmann"],["Grenadier Regiment Mensing"]],
      ["Becker","von Eichel","Stahlmann","Sparver","Bannemann","Bamel","Greifenberg","Winter"].map(s=>"Grenadier Battalion "+s),
      "The 20 January call-up created a field headquarters. The field post register names two regimental staffs and eight battalions without assigning each battalion to a regiment.",
      {title:"Division No. 402 (field command)",related:["402ausb"],source3:vol(10,99)}),
    district(402,"26 March","Schwerin to Usedom · Wehrkreis II",98,[
      foot(522,"27/172 (Füsilier)",94,"4/222","48/374","89/368"),guns(2,257,"12/32","38/2")],
      ["Hungarian Infantry Regiment 85 HQ","Hungarian Infantry School Várpalota","Flak Training Battalion 22","Cavalry Training Battalion 100"],
      "A separate training division received its own field post number in March and moved to Usedom on 26 March.",
      {id:"402ausb",title:"402nd Training Division",german:"Ausbildungs-Division 402",source3:vol(10,99)}),
    district(404,"24 March","Dorfhain · Saxony",104,[foot(524,514,192),foot(544,385,440),foot(554,32,234,476)],[],
      "The division moved toward Lübben, Görlitz and Bautzen during Operation Leuthen. The training troops faced east and the replacement troops west."),
    district(405,"Early April","19th Army · Upper Rhine",108,[["Regiment 10 Oberrhein"],["Regiment 14 Oberrhein"],
      ["Fortress Artillery Regiment 1515"],["Fortress Artillery Regiment 1133"]],
      ["Security Regiment 99 HQ","Security Regiment 200 HQ","Füsilier Battalion 405","Pioneer Battalion 405","Pioneer Battalion 708",
        "Signal Company 405","Field Replacement Battalion 405","Antitank Company 405","Supply Regiment 405"],
      "The army used this mobile staff and its Upper Rhine units to rebuild the 719th Infantry Division on 14 April.",
      {source3:vol(1,141),related:["719re"]}),
    earlier(408,"February","LVII Corps · 17th Army · Silesia",118,
      "The replacement division mobilized in February. A separate field staff raised in November became Division L. Tessin suggests the name referred to Liegnitz.",
      {alias:"Einsatz-Division 408 Division L Liegnitz"}),
    earlier(409,"25 March","Kassel · Wehrkreis IX",121,"The staff fought as Kampfgruppe Zehler in April. The training elements mobilized in March fought separately.",{alias:"Kampfgruppe Zehler"}),
    district(413,"24 March","Aschaffenburg · Main River",131,[foot(113,42,"283 (M)"),guns(17,10,53)],
      ["Mortar Training Battalion 21","Flak Training Battalion 47","Cavalry Training Battalion 20","Mounted Infantry Training Battalion 2",
        "Pioneer Training Battalion 46","Construction Engineer Training Battalion 13","Signal Training Battalion 10","Signal Training Command 13",
        "Infantry School Döberitz cadets","Artillery School Amberg","Engineer School 22"],
      "The March call-up moved the training units from Nuremberg to both banks of the Main.",{related:["donau"]}),
    earlier(418,"January","Salzburg · Wehrkreis XVIII",144,"The last district list identifies the two mountain replacement regiments. Later battalion assignments remain uncertain."),
    earlier(432,"January","Gliwice · Upper Silesia",173,"The field army absorbed the division and its units when the fighting reached Upper Silesia."),
    earlier(433,"January","Oder defenses · Wehrkreis III",175,"The field command broke up on 31 January. Survivors joined Division Raegener.",{related:["raegener"]}),
    district(461,"March","Osterode · Wehrkreis I",234,[],[],"Only the headquarters received a field post number in March. No subordinate units appear in that entry.",{staffOnly:true}),
    earlier(463,"January","Oder defenses · Wehrkreis III",239,"The division mobilized for the C position in January. The surviving elements joined Division Raegener after 31 January.",{related:["raegener"]}),
    district(464,"26 March","Zittau and Bautzen · 4th Panzer Army",242,[foot(14,11),foot(534,31,414,185,102),guns(4,40,"4 (motorized)",24,50),
      ["Rocket Launcher Training Regiment 1","I",2,3,4]],["Reconnaissance Training Battalion 10","Pioneer Training Battalion 14","Pioneer Training Battalion 253","Construction Engineer Training Battalion 4"],
      "The division mobilized its remaining training troops in Saxony. Tessin also lists Regiment 561 as a possible attachment."),
    district(465,"April","Rastatt, Freiburg and Ettlingen · Wehrkreis V",244,[foot(35),foot(515),foot(525)],
      ["Artillery Training Battalion 5","Artillery Training Battalion 260","Pioneer Training Battalion 35","Construction Engineer Training Battalion 5"],
      "The three regimental staffs and supporting elements mobilized separately on 28 March."),
    earlier(467,"March","Munich · Wehrkreis VII",250,"The division provided the staff and training units for Training Division Bayern.",{related:["bayern"]}),
    district(469,"May","LXXXX Corps · 4th Panzer Army · Saxony",0,[],[],
      "The May command assignment identifies the staff. The divisional history gives no subordinate roster.",{staffOnly:true}),
    district(471,"March","Hanover · Wehrkreis XI",259,[foot(551),foot(571),foot(561),guns(13)],
      ["Artillery Training Battalion 19","Signal Training Battalion 13","Armored Pioneer Training Battalion 19","Guard Training Battalion 11",
       "Artillery Officer Training Battalion 31","Infantry School 11","Pioneer Training Battalion 4","Construction Pioneer Training Battalion 11"],
      "Regiments 551 and 571 went west. Regiment 561 and Artillery Regiment 13 went east. The January call-up had already supplied Division Deneke.",{related:["deneke"]}),
    district(476,"23 March","Dülmen · Lower Rhine",270,[foot(211),foot(253),foot(536),guns(16)],[],
      "The district list records the replacement command before the field units dispersed in April. The separate infantry chart follows the two-regiment listing.",{related:["476id"]}),
    district(480,"10 March","Verden · Wehrkreis X",279,[foot(22,16,154,376,489),foot(269,47,65,"I/10 (guard)"),guns(22,11,22)],
      ["Cavalry Replacement Battalion 20","Flak Training Battalion 52","Pioneer Training Battalion 30","Pioneer Training Battalion 34","Training Battalion 280 (M)"],
      "The March station list precedes the transfer to the Weser. Open the mobilized command for the units that moved.",{related:["480west"]}),
    district(480,"27 March","Weser · Corps Ems",279,[foot(269,47,65,"280 (M)"),foot(22),["Rocket Launcher Training Regiment 2"]],
      ["Artillery Training Battalion 22","Army Flak Training Battalion 32","Pioneer Training Battalion 34","Guard Training Battalion I/10"],
      "The mobilization return gives a strength of 7,491. Battalion 280 joined Regiment 269.",
      {id:"480west",title:"Division No. 480 (mobilized)",german:"Division Nr. 480 · Westgoten"}),
    district(487,"30 January","Linz · Wehrkreis XVII",294,[foot(557,"II/130","II/482","I/486","557 (heavy)"),foot(587,"I/130","I/133","II/462","587 (heavy)")],
      ["Army Flak Training Battalion 277","Pioneer Training Battalion 86","Motor Transport Training Battalion 86"],
      "Regiment 557 was at Gmunden and 587 at Linz. The division mobilized on 25 March."),
    district(490,"10 March","Neumünster · Wehrkreis X",300,[foot(30,6,46,469,490,"666 (guard)"),foot(520,26,333,"II/10 (guard)",655),guns(225,20,30,58)],
      ["Pioneer Training Battalion 20","Horse Transport Training Battalion 10","Motor Transport Training Battalion 10","Motor Transport Replacement Battalion 10"],
      "The 10 March roster includes Regiment 520 in Denmark. It stayed there during the transfer to the Weser.",{related:["490west"]}),
    district(490,"27 March","Weser · LXXXVI Corps",300,[foot(30),foot(480)],["Artillery Replacement Battalion 20","Artillery Replacement Battalion 30"],
      "The field post list names Regiment 480 in place of Regiment 520. Tessin could not confirm how the new regiment formed.",
      {id:"490west",title:"Division No. 490 (mobilized)",german:"Division Nr. 490 · Westgoten"}),
    district(526,"January","1st Army · Palatinate",88,[["Regiment Franz"]],["Fortress Regiment 21 HQ"],
      "The headquarters commanded attached troops. The assignment list refers to the preceding December.",{rosterDate:"15 December 1944"})
  ];
  const reserve=(n,date,place,note,related,detail={})=>{
    const d=prior(n+"res");
    return {...d,date:date+" 1945",higher:place,rosterDate:d.date,childrenDate:null,note,related,...detail};
  };
  const armored=prior("233rpz");
  const reserves=[
    reserve(160,"January","Holsted · Southern Jutland","The infantry conversion order of 9 March assigned the new numbers 657, 658 and 659 to the three regiments.",["160id"],
      {childrenDate:"December 1943"}),
    reserve(166,"January","Lemvig · Denmark","The January field post entry added a two-battalion reserve regiment for special duties. Its companies were numbered 1–4 and 5–8. The other assignments follow the December station list.",["166id"],
      {reg:[...prior("166res").reg,"Reserve Grenadier Regiment z.b.V. 166"],children:[...prior("166res").children,["I","II"]],
       rosterDate:null,childrenDate:"December 1944",companySets:{4:[[1,2,3,4],[5,6,7,8]]}}),
    {n:172,id:"172res",type:"reserve",date:"January 1945",higher:"Netherlands · Friesland",staffOnly:true,reg:[],
      source:vol(7,187),source2:vol(7,186),note:"The front divisions had taken over the reserve troops individually. The surviving staff became the Friesland coastal defense command on 25 January."},
    reserve(182,"January","Nitra · Slovakia","The reserve division reassembled in Slovakia after the losses in Normandy. On 1 April its three regiments became Grenadier Regiments 663, 664 and 665.",["182id"],{
      source:vol(7,226),source3:null,rosterDate:"November 1944",...units([
        ["Reserve Grenadier Regiment 79",208,212],["Reserve Grenadier Regiment 112",110,438],
        ["Reserve Grenadier Regiment 342",321,698],["Reserve Artillery Battalion 1082"]]),
      extra:["Reserve Pioneer Company 1082","Supply Command 1082"],batterySets:{3:3}}),
    reserve(188,"January","LXXXXVI Corps · 10th Army · Adriatic coast","The command assignment table lists the reserve division through February. The March mountain division chart shows the renumbered regiments.",["188geb"],
      {rosterDate:"October 1943",source3:vol(7,253)}),
    {...armored,date:"January 1945",rosterDate:"December 1944",childrenDate:null,source3:vol(8,165),
      related:["holstein","233refit"],children:[[8,9,"3 (field replacement)"],[8,50,"29 (field replacement)"],[]],
      note:"The January chart follows the December garrisons. The order of 5 February called for the division to form Panzer Division Holstein by 10 February."},
    {...armored,id:"233refit",title:"233rd Reserve Panzer Division (rebuilding)",date:"15 February 1945",
      source:vol(8,165),source3:null,higher:"Denmark · reorganization",rosterDate:null,childrenDate:null,
      ...units([["Reserve Panzergrenadier Regiment 3"],["Reserve Panzergrenadier Regiment 83"],["Panzergrenadier Replacement and Training Regiment 42"]]),
      extra:[8,9,50,93].map(n=>"Reserve Panzergrenadier Battalion "+n),related:["233pz","holstein"],
      note:"The second February order rebuilt the formation with personnel from several military districts. The list keeps battalions without a confirmed parent separate. The division received its field designation in April."}
  ];
  function field(n,date,higher,p,rows,extra,note,detail={}){
    return {id:n+"fad",n,type:"fieldTraining",title:rank(n)+" Field Training Division",
      german:n+". Feldausbildungs-Division",date:date+" 1945",higher,source:vol(7,p),source2:vol(1,162),
      ...units(rows),extra,note,...detail};
  }
  const f=(n,count=2)=>["Field Training Regiment "+n,...["I","II","III"].slice(0,count)];
  const training=[
    field(149,"21 March","Netherlands · 25th Army",82,[["Field Training Regiment HQ","I","II","III"]],
      ["Artillery Regiment HQ","Artillery Battery"],
      "The return lists one regimental staff, three battalions, one artillery regiment and a battery. The projected numbers 1301–1303 are uncertain. Roman numerals distinguish the three battalions.",{alias:"1301 1302 1303"}),
    field(150,"21 March","Lower Rhine · OB West",85,[],["Grenadier Battalion A","Grenadier Battalion B","Grenadier Battalion C","Pioneer Battalion"],
      "Three grenadier battalions and a pioneer battalion had assembled. Letters distinguish the battalions here. Tessin gives 1304–1306 as possible regimental numbers.",{alias:"1304 1305 1306"}),
    field(151,"April","Middle Rhine · OB West",89,[],[],
      "The division was still forming. The proposed regiments 1307–1309 have no confirmed field post entries.",{staffOnly:true,alias:"1307 1308 1309"}),
    field(152,"21 March","Upper Rhine · Wehrkreis V",93,[],["Jäger Training Battalion A","Jäger Training Battalion B"],
      "Jäger Replacement and Training Battalion 56 at Villingen raised two battalions. Letters distinguish them here. The army stopped assembly on 23 March. Numbers 1310–1312 were tentative.",{alias:"1310 1311 1312"}),
    field(153,"January","Army Group South · Hungary",98,[f(715,3),f(716,3),f(717,3),["Field Training Artillery Regiment 453","I"]],["Field Training Pioneer Battalion 153"],
      "The headquarters rebuilt in Hungary under the existing field post numbers. The battalion list follows the preceding organization. The formation became a field division in February.",
      {related:["153id"],source3:vol(7,99),childrenDate:"1944"}),
    field(154,"February","Army Group Centre · Silesia",102,[f(562),f(563),f(564),["Field Training Artillery Battalion 1054"]],
      ["Heavy Battalion 1054","Field Training Pioneer Battalion 1054"],
      "The field post register briefly retained the numbers 56 and 223 for the last two regiments. The chart uses their new designations.",{related:["154id"],batterySets:{3:4}}),
    field(155,"January","Army Group C · Northern Italy",104,[f(1227),f(1228),f(1229)],
      ["Füsilier Battalion","Field Training Artillery Battalion 155","Signal Battalion 630","Supply Command 155"],
      "The cadres came from the 20th Luftwaffe Field Division. The division entered the field army in February.",{related:["155id"],source3:vol(7,105)}),
    field(156,"12 March","Army Group Vistula · Oder",111,[f(1313),f(1314),f(1315),["Artillery Regiment 1456"]],[],
      "The division formed in Wehrkreis III. The infantry designation appears by 15 April.",{related:["156id"],source3:vol(1,163)}),
    field(158,"March","Army Group Centre · Silesia",122,[["Jäger Training Regiment 1316","I","II"],f(1317),f(1318),["Artillery Regiment 1458"]],[],
      "The personnel included training elements of Regiment 528. The April returns call this an infantry division.",{related:["158id"],source3:vol(7,121)}),
    field(388,"2 February","Army Group Courland · Latvia",0,[f(639,3),f(640,3)],[],
      "Formerly the 388th Field Training Division and then Field Training Division North. It became Infantry Division Kurland on 15 February. The division had no organic artillery.",
      {related:["kurland"],short:"K",alias:"388th Field Training Division Nord",title:"Field Training Division Kurland",german:"Feldausbildungs-Division Kurland",source:vol(14,143),source2:vol(1,163),source3:vol(10,61)})
  ];
  window.DETraining45=[...list,...reserves,...training];
})();
