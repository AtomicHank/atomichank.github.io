"use strict";
(() => {
  const lex="https://www.lexikon-der-wehrmacht.de/Gliederungen/";
  const volume=(v,p)=>"https://www.bundesarchiv.de/assets/bundesarchiv/de/Downloads/Tessin/Bd_"+v+"_ocr.pdf#page="+p;
  const previous=id=>DETraining43.find(d=>d.id===id);
  const ordinal=n=>n+([11,12,13].includes(n%100)?"th":(["th","st","nd","rd"][n%10]||"th"));
  // A later district return identifies the regiments, but usually omits
  // their battalions. Only match the same arm and regiment. Date both lists.
  const roles={pi:"Engineer",re:"Reconnaissance",aa:"Flak",mo:"Motor Transport",ht:"Horse Transport",gu:"Guard",
    ar:"Artillery",ob:"Observation",bn:"Construction Engineer",br:"Bridging Engineer",ra:"Railway Engineer",
    pp:"Armored Engineer",st:"Assault Gun",at:"Antitank",si:"Signal",ca:"Cavalry",gr:"Grenadier",mt:"Mortar"};
  const units=list=>list.map(s=>typeof s==="string"&&roles[s.slice(0,2)]?
    roles[s.slice(0,2)]+" Replacement and Training Battalion "+s.slice(2):s);
  function nr(n,foot,art,extra=[],detail={}){
    const prior=previous("nr"+n);
    const reg=foot.map(i=>typeof i==="number"?"Grenadier Replacement Regiment "+i:i);
    if(art)reg.push("Artillery Replacement Regiment "+art);
    const key=s=>s.replace(/(?:Replacement and Training|Replacement|Training) /g,"");
    return {id:"nr"+n,type:"training",n,title:"Division No. "+n,german:"Division Nr. "+n,
      date:"10 August 1944",higher:prior?.higher,source:lex+"DivisionNr/DivisionNr"+n+"-R.htm",
      source2:prior?.source,reg,extra:units(extra),childrenDate:prior?.date,
      children:reg.map(r=>prior?.children?.[prior.reg.findIndex(old=>key(old)===key(r))]||[]),...detail};
  }
  const mountain=n=>"Mountain Infantry Replacement Regiment "+n;
  const districts=[
    nr(152,["Grenadier Training Regiment 75","Grenadier Training Regiment 207"],0,["Sniper Training Company XX","Artillery Training Battalion 32","st600","Engineer Training Battalion 12"]),
    nr(172,[34,36],33,["at12","si12","re6","gu12","aa278","aa66","pi33","pi34","bn12","br4","Technical Training Battalion 2","ht12","mo12"]),
    nr(176,[416,426],6,["re15","aa46","aa276","ob6","Engineer Signal Training Company 6","pi6","pi26","br2","bn6","ht6","mo6"],{related:["176id"]}),
    nr(177,[44,131,262],44,["re11","ob44","pp80","ra2","ht17","Administration Replacement Battalion 3"]),
    nr(180,[22,269],22,["ca100","aa52","pi30","Armored Train X/1 F","Armored Train X/2 F","Self-Propelled Flak Company 510"],{related:["180id"]}),
    nr(190,[30,520],225,["pi20","ht10","Motor Transport Replacement Battalion 10","Motor Transport Training Battalion 10","Armored Train X/3 F","Armored Train X/4 F"],{related:["190id"]}),
    nr(192,[12,32],0,["Mortar Training Company 32","Sniper Training Company XXI","Mounted Training Battalion 1","Artillery Training Battalion 12"]),
    nr(193,[10,46,296],10,["Ski Infantry Training Battalion 1","aa273","pi17","ht13"]),
    nr(401,[161,521],1,["re1","aa31","Motorized Artillery Training Battalion 37","ob1","pi1","ht1"]),
    nr(402,[258,522],2,["re5","aa272","ca100","pi2","pi12","bn2","ht2","mo2"]),
    nr(404,[524,544,554],4,["re10","gu14","Sniper Training Company IV","pi24","Technical Training Battalion","War Economy Replacement Battalion 4"]),
    nr(405,[5,35],0,["ar215","pi35","br1","ht5","mo5"]),
    nr(407,[307,527],27,["re7","guII/7","pi27"],{related:["nr467"],note:"Division No. 467 took over its duties in September."}),
    nr(408,[332,518],0,["re8","aa48","ar18","Light Artillery Training Battalion 28","st300","pi213","bn28","mo8"]),
    nr(409,[519,529],15,["Guard Replacement Battalion I/9","Guard Training Battalion I/9","re3","pi29","pi9","ra3","Engineer Demonstration Battalion z.b.V.","bn9","ht9","mo15"]),
    nr(413,[113],17,["Mounted Training Battalion 2","gu13","re17","aa47","pi46","bn13","mo13","Motor Transport Training Battalion 50","Field Post Training Battalion Karlsbad"]),
    nr(418,[mountain(137),mountain(139)],112,["gr499","guI/18","re2","Mountain Flak Training Battalion 700","Mountain Engineer Training Battalion 82","Mountain Engineer Replacement Battalion 83","ht18","mo18"]),
    nr(432,[370,528],116,["pi8","Horse Transport Training Battalion 8","Horse Transport Replacement Battalion 8"]),
    nr(433,[533,543],168,["re9","pi68","ra1","pi3","ht3","mo23"]),
    nr(461,[11,491],0,["pi311","bn1","mo1"]),
    nr(462,[246,572],0,["Infantry Gun Training Battalion 12","guII/12","br3"],{related:["462id"]}),
    nr(463,[293,523,"Guard Replacement Regiment 3"],23,["pi3","pi23","Armored Engineer Training Battalion 208","Armored Engineer Replacement Battalion 208","ra4","mo3"]),
    nr(464,[14,534],24,["Guard Replacement Battalion 4","Guard Training Battalion 4","Field Railway Training Battalion","pi14","ht4","mo4"]),
    nr(465,[515,525],25,["re18","pp5","bn5","mt5"]),
    nr(467,[387,517,mountain(537)],0,["guI/7","Light Artillery Training Battalion 7","Mountain Artillery Training Battalion 79","ob7","Engineer Demonstration Battalion 3","pi7","Mountain Engineer Training Battalion 54","mo7","ht7","Administration Training Battalion 2"]),
    nr(471,[551,561,571],13,["re14","pp19","ht11","mo11","Reconnaissance Replacement Battalion 3","Heavy Rocket Launcher Training Battalion 1"],
      {note:"Reconnaissance Battalion 3 and Heavy Rocket Launcher Battalion 1 reported to the command for territorial duties only."}),
    nr(487,[557,587],0,["ar96","aa77","pi86","Engineer Park Krems","mo17"]),
    nr(526,[211,253,536],16,["pi253","mo26","Motorized Flak Training Battalion 103"]),
    nr(469,[],0,[],{higher:"Eisenach · Wehrkreis IX",date:"24 September 1944",staffOnly:true,note:"The formation history identifies a special-purpose staff. It gives no assigned units."}),
    nr(476,[211,253,536],16,[],{higher:"Wuppertal · Wehrkreis VI",date:"October 1944",related:["nr526"]}),
    nr(480,[22,269],22,["ca20","aa52","pi30","pi34","Replacement and Training Battalion (M) 280"],{higher:"Verden · Wehrkreis X",date:"1 November 1944",related:["nr180"]}),
    nr(490,[30,520],225,["pi20","ht10","Motor Transport Training Battalion 10"],{higher:"Neumünster · Wehrkreis X",date:"1 November 1944",related:["nr190"]})
  ];
  // A preceding organizational list is useful during a conversion. Preserve
  // its own date and never inherit old conversion links, notes or commanders.
  function carry(id,month,place,note,related=[],detail={}){
    const {n,type,mark,code,title,german,higher,source,source2,source3,reg,children,extra,date}=previous(id);
    return {id,n,type,mark,code,title,german,higher:place||higher,source,source2,source3,reg,children,extra,
      date:month+" 1944",rosterDate:date,note,related,...detail};
  }
  const res=(n,...args)=>carry(n+"res",...args);
  const gren=n=>"Reserve Grenadier Regiment "+n;
  const reserves=[
    res(141,"January",null,"The division dissolved on 19 February. Its units reinforced the 68th Infantry Division.",["68id","demba"]),
    res(143,"January","Dubno · Ukraine","The headquarters disbanded on 18 February.",["394fad"]),
    res(147,"January","Zviahel · Ukraine","The command suffered heavy losses in the January encirclement.",["394fad"]),
    res(148,"January","Nice · Southern France","The division moved from Toulouse in November 1943. It entered the field army in July and became the 148th Infantry Division in the autumn.",["148id"]),
    res(151,"January","Vilnius · Ostland","The division dissolved on 9 February to form the Mielau training formation.",["mielau"]),
    res(154,"September","General Government · Occupied Poland","The August reorganization combined remnants of the 154th and 174th. The field training division took over on 1 October.",["154fad","174res","generalgouvernement"],{
      source3:volume(7,102),rosterDate:null,reg:[gren(56),gren(223),"Reserve Artillery Battalion 24"],
      children:[[171,455,514],[192,440,465],[]]}),
    res(156,"January",null,"The conversion to the 47th Infantry Division was due for completion on 1 February.",["47id"]),
    res(157,"27 July",null,"Regiment 7 transferred to the 276th Infantry Division in January. The remaining regiments entered the field army in July, before the September mountain reorganization.",["157geb","276id"],{
      source3:volume(7,116),rosterDate:null,childrenDate:"December 1943",
      reg:previous("157res").reg.slice(1),children:previous("157res").children.slice(1)}),
    res(158,"March",null,"Battalion 190 left in April for the 275th Infantry Division. In July the division became the 16th Infantry Division.",["16id","275id"]),
    res(159,"January","1st Army · Atlantic coast of France","The division moved southwest on 8 January. Indian Infantry Regiment 950 came under its command on the coast. The survivors formed the 159th Infantry Division in September.",["159id"],{source3:volume(7,126)}),
    res(160,"August",null,"Engineer Battalion 30 and Supply Command 1060 joined during 1944. Tessin dates the conversion to infantry to March 1945.",[],{
      rosterDate:null,childrenDate:"December 1943",extra:["Flak Replacement and Training Battalion 280","Reserve Engineer Battalion 30","Divisional Supply Command 1060"]}),
    res(165,"January","Walcheren · Netherlands","The division moved to Walcheren on 4 January for coastal defense. It became the 70th Infantry Division in August.",["70id"]),
    res(166,"December","Lemvig · Denmark","The December station list includes four attached fortress companies and a motorized signal company.",[],{
      rosterDate:null,reg:[gren(6),gren(69),gren(86),"Reserve Artillery Regiment 1066"],
      children:[[18,37,58],[159,193,236],[167,184,216],[6,1066]],
      extra:["Antitank Company 166","Reserve Engineer Battalion 26","Supply Command 1066","Motorized Signal Company Denmark 2",...[6,7,8,9].map(i=>"Fortress Cadre Company "+i+"/110")]}),
    res(171,"January",null,"The regiments supplied the new 48th Infantry Division by 1 February.",["48id"]),
    res(173,"January",null,"The staff and training units left Croatia in February for the Milowitz assembly area.",["milowitz"]),
    res(174,"July",null,"The division ceased to exist on 27 July. The postal register recorded this final organization in August.",["26id","generalgouvernement"],{
      rosterDate:null,source3:volume(7,195),reg:[gren(24),gren(209),"Reserve Artillery Battalion 14"],children:[[32,304,476],[31,102,185],[]]}),
    res(182,"1 March","Helfaut · Pas-de-Calais","The March return reflects the departure of Regiment 263. The division entered the field army in July and suffered heavy losses in Normandy.",[],{
      rosterDate:null,source3:volume(7,226),reg:[gren(79),gren(112),gren(342),"Reserve Artillery Regiment 34"],
      children:[[208,212],[110,437,438],[321,698],[70,105,179]],extra:["Cossack Battalion 570","Reserve Machine Gun Battalion 14","Divisional Supply Command 1082"]}),
    res(188,"February",null,"Tessin’s command assignments retain the reserve designation through February 1945. The formation heading gives an earlier conversion date.",[],{source3:volume(7,253)}),
    res(189,"February",null,"Battalion 350 left in January to join Regiment 982. The remnants became the 189th Infantry Division in October.",["189id"],{
      rosterDate:null,children:[[116,163],[38,461],[]]}),
    res(191,"January",null,"The regiments formed the 49th Infantry Division by 1 February.",["49id"]),
    carry("nr178","August",null,"The Liegnitz headquarters provided the staff for Panzer Division Tatra.",["tatra"]),
    carry("155rpz","March",null,"The division reinforced the 9th Panzer Division before disbanding on 30 April.",["9pz"]),
    carry("179rpz","March",null,"The division contributed to the 116th Panzer Division.",["116pz"],{source3:volume(7,212)}),
    carry("233rpz","June",null,"The division retained its organization after transfers in May. The order of 12 May added signal and supply elements.",[],{
      rosterDate:null,childrenDate:"December 1943",extra:[...previous("233rpz").extra,"Armored Signal Company 1233","Divisional Supply Command 1233"]}),
    carry("273rpz","March",null,"The reserve division provided replacements for the 11th Panzer Division.",["11pz"])
  ];
  function field(n,month,higher,reg,v,p,note,related,detail={}){
    return {id:n+"fad",n,type:"fieldTraining",title:ordinal(n)+" Field Training Division",german:n+". Feldausbildungs-Division",
      date:month+" 1944",higher,reg:reg.map(i=>"Field Training Regiment "+i),source:volume(v,p),source2:volume(1,n===155?163:162),
      children:reg.map(()=>["I","II"]),note,related,extra:[],...detail};
  }
  const center="Army Group Centre";
  const fieldTraining=[
    field(52,"February",center,[565,566,567],5,186,"The chart follows the 52nd’s entry in Tessin. The entries for the parent divisions assign Regiments 566 and 567 differently. The field regiments dispersed in the spring.",["390fad","391fad","52sich"]),
    field(153,"March","Crimea",[23,218,257],7,98,"The division retained the original numbers of its reserve regiments. Most of the units were lost in Crimea.",[],{
      children:[],extra:["Reserve Artillery Regiment 3","Reserve Engineer Battalion 3"]}),
    field(154,"1 October","Southern Poland",[562,563,564],7,102,"The North Ukraine training regiment joined former Reserve Regiments 56 and 223. Postal records initially retained the old numbers.",["154res"],{
      extra:["Field Training Artillery Battalion 1054","Heavy Battalion 1054","Field Training Engineer Battalion 1054"]}),
    field(155,"November","Northern Italy",[1227,1228,1229],7,104,"The division drew its cadres from the 20th Luftwaffe Field Division. The target date for field service was 31 January 1945.",["20lfd"],{
      source3:volume(7,105),extra:["Füsilier Battalion","Field Training Artillery Battalion 155","Signal Battalion 630","Supply Command 155"]}),
    field(388,"5 February","Army Group North",[639,640,"D"],10,61,"Regiment D formed on 10 January. Its four battalions became three on 5 February. In March these returned to Regiments 639 and 640.",[],{
      children:[["I","II"],["I","II"],["I","II","III"]],extra:["Commissary Office 388","Field Post Office 388"]}),
    field(390,"1 January",center,[635,636,637],10,69,"Regiment 635 went to the 52nd on 4 January. Regiment Schreiber took its place. The division staff later assumed security duties.",["390sich"]),
    field(391,"1 January",center,[718,719,720],10,72,"The staff of Regiment 719 and parts of all three regiments went to the 52nd on 15 January. On 23 March the divisional staff became a security headquarters.",["391sich"]),
    field(394,"January","Ukraine",[562,563,564],10,80,"The January plan lapsed. Only the North Ukraine training regiment formed. The numbers later appeared in the 154th Field Training Division.",["154fad"],{planned:true,children:[]})
  ];
  window.DETraining44=[...districts,...reserves,...fieldTraining];
})();
