"use strict";
(() => {
  const volume=(v,p)=>"https://www.bundesarchiv.de/assets/bundesarchiv/de/Downloads/Tessin/Bd_"+v+"_ocr.pdf#page="+p;
  const lex="https://www.lexikon-der-wehrmacht.de/Gliederungen/";
  function district(n,p,higher,regs,guard,extra,detail={}){
    return {id:n+"zbv",n,type:"home",title:"Territorial Command "+n,german:"Division z.b.V. "+n,
      higher,date:"10 August 1944",guardRegiments:regs,guard:guard.map(b=>[b,0]),reg:[],extra,
      source:lex+"DivisionsnzbV/"+n+"zbV-R.htm",source2:volume(n<500?10:11,p),...detail};
  }
  const districts=[
    district(406,112,"Münster · Wehrkreis VI",[],["B",254,308,460,471,472,477,"D","G","H",310,319,464,479,486,487,488,489,491,492,778,874,895,1010],
      ["Guard Replacement and Training Battalion I/6","Guard Training Battalion II/6","Guard Training Battalion III/6"],
      {note:"The August district return precedes the commitment of the headquarters to the Western Front in September."}),
    district(410,124,"Hamburg · Wehrkreis X",[],[496,655,659,665,666],["Territorial Pioneer Battalion 520","Guard Replacement and Training Battalion X"],
      {date:"20 January 1944",rosterDate:"October 1943",note:"The staff disbanded in January. The last identified guard assignments date from October 1943."}),
    district(411,126,"Hildesheim · Wehrkreis XI",[],[701,704,708,710,711,715,719,720,739,740,741,461,462,521],
      ["Guard Replacement and Training Battalion 11"],{note:"Landesschützen Regiment 31 took over when the division disbanded in September."}),
    district(417,142,"Vienna · Wehrkreis XVII",[],[851,858,866,872,883,897],
      ["Guard Training Battalion I/17","Guard Training Battalion II/17","Guard Replacement Battalion I/17","Guard Replacement Battalion II/17","Guard Company z.b.V. XVII"]),
    district(438,185,"Klagenfurt · Wehrkreis XVIII",[184,18],[],
      ["Field Artillery Battery Weh","Mortar Platoon XVIII"],{
        source:lex+"DivisionNr/DivisionNr438-R.htm",alias:"Division Nr. 438",
        guardGroups:[[184,[[517,4],[921,4],[927,4],[928,4]]],[18,[[611,4],[877,4],[891,4]]]],
        sectors:[["F","Steinbrück",3],["C","Rosegg",4],["D","Unterdrauburg",4],["E","Marburg",4],["G","Mallnitz",3]].map(([id,place,count])=>({id,place,count,name:"Border Guard Subsector XVIII/"+id})),
        note:"The August return specifies company counts for seven guard battalions and five border posts. Two additional guard companies reinforced Subsector F."}),
    district(539,118,"Prague · Protectorate of Bohemia and Moravia",[49,72],[746],
      ["Guard Replacement and Training Battalion 50","Light Artillery Battalion 539"],{guardGroups:[[49,[[618,0],[822,0],[983,0]]],[72,[[373,0],[374,0],[504,0]]]]}),
    district(540,119,"Brno · Protectorate of Bohemia and Moravia",[182],[855],[],{guardGroups:[[182,[[905,0],[911,0],[912,0]]]]})
  ];
  const artillery=[
    {id:"18art",n:18,type:"artillery",date:"January 1944",commander:"Karl Thoholte",
      higher:"XXIV Panzer Corps · 1st Panzer Army · Vinnytsia",source:volume(4,108),
      source2:lex+"ArtDiv/18ArtDiv-R.htm",reg:[88,288,388].map(n=>"Artillery Regiment "+n),
      alias:"Assault Gun Battery 741 Army Flak Battalion 280 Observation Battalion 4 Fire Direction Battery 18",
      note:"The chart follows the October 1943 establishment for the winter campaign. The staff dissolved in July. Its artillery regiments continued as independent brigades."},
    ...[310,311,312].map((n,i)=>({id:n+"art",n,type:"artillery",reg:[],date:"Spring 1944",
      title:"Artillery Division Staff "+n,german:"Artillerie-Divisionsstab z.b.V. "+n,
      higher:n===310?"6th Army · Southern Ukraine":"Northern Ukraine",
      source:volume(9,[119,123,126][i]),source2:volume(9,[120,124,127][i]),signal:n,at:false,pioneer:false,recon:false,
      note:"The signals battalion supported the artillery headquarters. Gun units came under its control as operations required."}))
  ];
  // Division groups occupied regimental positions. Regimental groups
  // occupied battalion positions and often retained their former numbers.
  function corps(letter,page,date,higher,groups,regGroups,svc,fus,art,note,detail={}){
    return {id:"korps"+letter.toLowerCase(),type:"korps",short:letter,n:0,date:date+" 1944",higher,
      title:"Corps Detachment "+letter,german:"Korps-Abteilung "+letter,source:volume(14,page),
      reg:groups.map(n=>typeof n==="number"?"Division Group "+n:n),regGroups,battalions:2,svc,art,
      heavy:true,field:svc,newType:true,fusilierBn:fus,note,...detail};
  }
  const composite=[
    corps("A",24,"February","LII Corps · 8th Army · Iași",[161,293,355],[[336,371],[511,512],[510,866]],241,161,241,
      "The staff and division groups formed the new 161st Infantry Division on 27 July.",{artCodes:["I/355","II/241","III/293","IV/241"],source2:volume(14,25)}),
    corps("B",37,"February","8th Army · Cherkasy",[112,255,332],[[110,258],[465,475],[677,678]],112,112,86,
      "The chart shows the formation before the breakout at Cherkasy. Only remnants appear with the 8th Army in March.",{source2:volume(14,36)}),
    corps("C",53,"January","LIX Corps · 4th Panzer Army · Zhytomyr",[183,217,339],[[330,351],[311,389],[693,692]],219,217,219,
      "Three artillery battalions served under Regiment 219. The order of 27 July renamed the formation the 183rd Infantry Division.",{
        field:217,artCodes:["I/217","II/219","IV/219"],batteries:2,batteryNumbers:[null,null,[10,11,12]],source2:volume(14,54)}),
    corps("D",62,"22 July","Army Group Centre",[56,262,"Grenadier Brigade 761"],[[171,192],[462,482],null],156,156,156,
      "After the losses west of Vitebsk, Brigade 761 occupied the third regimental position. The formation became the 56th Infantry Division on 10 September.",
      {artCodes:["I/156","II/262","III/156","IV/156"],source2:volume(14,61)}),
    corps("E",75,"April","2nd Army · Army Group Centre",[86,137,251],[[167,184],[447,448],[451,459]],251,86,186,
      "The headquarters came from the 251st Infantry Division. The return preserves the original numbers of its mixed artillery and divisional troops.",
      {artCodes:["I/186","II/251","III/251","IV/186"],pioneer:186,at:186,field:186}),
    corps("F",84,"13 March","Army Group A",[38,62,123],[[108,112],[179,354],[415,416]],162,62,162,
      "Division Group 38 had already joined the 62nd. The 123rd contributed the third group. On 20 July the formation reverted to the 62nd Infantry Division.",
      {at:123,artCodes:["I/162","II/138","III/123","IV/162"],source2:volume(14,85)}),
    corps("G",103,"7 August","4th Army · East Prussia",[57,299,337],[],299,299,299,
      "The 260th, 299th and 337th supplied the remnants. The first division group carried the number 57. Each group had two numbered battalions. The command became the 299th Infantry Division on 1 September.",{source2:volume(14,104)}),
    corps("H",122,"22 July","3rd Panzer Army · Army Group Centre",[95,197,256],[[278,279],[332,347],[456,481]],195,95,195,
      "The 197th provided the staff. The formation became the 95th Infantry Division on 10 September.",{source2:volume(14,121)})
  ];
  const successors={A:161,C:183,D:56,E:251,F:62,G:299,H:95};
  for(const d of composite)if(successors[d.short])d.related=[successors[d.short]+"id"];
  window.DEHome44=[...districts,...artillery,...composite];
})();
