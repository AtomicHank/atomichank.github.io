"use strict";
// Tessin, vols. 10, 11 and 14. A dated earlier garrison list is separated
// from the service dates of the district command.
(() => {
  const volume=(v,p)=>"https://www.bundesarchiv.de/assets/bundesarchiv/de/Downloads/Tessin/Bd_"+v+"_ocr.pdf#page="+p;
  function district(n,p,higher,guardRegiments,guard,details={}){
    return {id:n+"zbv",n,type:"home",title:"Territorial Command "+n,german:"Division z.b.V. "+n,
      higher,date:"1943",guardRegiments,guard:guard.map(b=>[b,0]),reg:[],
      source:volume(n<500?10:11,p),source2:"https://www.lexikon-der-wehrmacht.de/Gliederungen/DivisionsnzbV/"+n+"zbV-R.htm",...details};
  }
  const guards=[
    district(406,112,"Münster · Wehrkreis VI",[33,172],["B","C",254,460,478,308,357,471,472,477],{
      rosterDate:"15 October 1942",note:"The earlier return identifies the two guard regiments. It also records prisoner escorts and railway protection duties.",
      extra:["Guard Replacement and Training Battalion 6","Railway Guard Company 1/VI","Railway Guard Company 2/VI","Railway Guard Company 3/VI","Railway Guard Company 4/VI"]}),
    district(410,124,"Hamburg · Wehrkreis X",[],[496,655,659,665,666],{date:"October 1943",
      extra:["Territorial Pioneer Battalion 520","Guard Replacement and Training Battalion X"]}),
    district(411,126,"Hildesheim · Wehrkreis XI",[],[701,704,708,711,721],{date:"December 1943"}),
    district(417,142,"Vienna · Wehrkreis XVII",[],[851,858,866,872,883,897],{rosterDate:"1 December 1942",
      extra:["Vienna Transport Escort Regiment","Vienna Garrison Battalions I–V"]}),
    district(429,167,"Posen · Wehrkreis XXI",[],[312,356,475],{date:"March 1943",rosterDate:"October 1940",
      note:"The headquarters disbanded on 26 March. The battalions below come from an earlier district list."}),
    district(431,171,"Łódź · Wehrkreis XXI",[],[723],{date:"March 1943",rosterDate:"22 June 1941",
      source3:"http://niehorster.org/011_germany/books_gwwii/vol_3-5__20-01-10-.pdf#page=60",
      note:"The command disbanded in March. The earlier roster identifies one guard battalion."}),
    district(539,118,"Prague · Protectorate of Bohemia and Moravia",[72,49],[],{date:"10 September 1943",
      extra:["Signal Company 539","Artillery Battalion 539"],note:"The September additions included the staff of Regiment 49, a signal company and an artillery battalion."}),
    district(540,119,"Brno · Protectorate of Bohemia and Moravia",[182],[655,905,911,912],{rosterDate:"March 1940",
      extra:["Signal Company 540","Artillery Battery 540"],note:"The earlier assignment list illustrates the Moravian command. The battalion assignments for 1943 remain uncertain."})
  ];
  // Divisionsgruppen were regimental in size, Regimentsgruppen battalion-sized.
  function korps(letter,page,parents,regGroups,svc,fusilierBn,art,artCodes,detail={}){
    const reg=parents.map(n=>"Division Group "+n);
    return {id:"korps"+letter.toLowerCase(),type:"korps",n:0,short:letter,date:"November 1943",
      title:"Corps Detachment "+letter,german:"Korps-Abteilung "+letter,reg,regGroups,svc,art,artCodes,
      battalions:2,batteries:artCodes.length-1,heavy:true,field:svc,newType:true,fusilierBn,
      higher:"Army Group "+(letter<"D"?"South":"Centre"),source:volume(14,page),
      related:parents.map(n=>n+"id"),note:"This division-sized formation combined remnants of Infantry Divisions "+parents.slice(0,-1).join(", ")+" and "+parents.at(-1)+". Each division group served as a regiment and each regimental group as a battalion.",...detail};
  }
  const artillery=[
    {id:"18art",n:18,type:"artillery",date:"26 October 1943",commander:"Karl Thoholte",
      higher:"Army Group Centre",source:volume(4,108),source2:"https://www.lexikon-der-wehrmacht.de/Gliederungen/ArtDiv/18ArtDiv-R.htm",
      reg:[88,288,388].map(n=>"Artillery Regiment "+n),related:["18pz"],
      alias:"Assault Gun Battery 741 Army Flak Battalion 280 Observation Battalion 4 Fire Direction Battery 18",
      note:"The 18th Panzer Division provided the headquarters. The chart follows the revised October order. Battery diagrams show the authorized guns with illustrative crews and transport."},
    ...[310,311,312].map((n,i)=>({id:n+"art",n,type:"artillery",reg:[],date:(n===312?"20":"23")+" November 1943",
      title:"Artillery Division Staff "+n,german:"Artillerie-Divisionsstab z.b.V. "+n,higher:"Army Group South",
      source:volume(9,[119,123,126][i]),source2:volume(9,[120,124,127][i]),signal:n,at:false,pioneer:false,recon:false,
      note:"This headquarters directed artillery assigned for particular operations. The signals battalion supported the staff."}))
  ];
  window.DEHome43=[...guards,...artillery,
    korps("A",24,[161,293,355],[[336,371],[511,512],[510,866]],241,161,241,["I/355","II/241","III/293","IV/241"]),
    korps("B",37,[112,255,332],[[110,258],[465,475],[677,678]],112,112,86,["I/86","II/86","III/86","IV/86"],{source2:volume(14,36)}),
    korps("C",53,[183,217,339],[[330,351],[311,389],[693,692]],219,217,219,["I/217","II/219","IV/219"],{field:217,source2:volume(14,54)}),
    korps("D",61,[56,262],[null,null,[462,482]],156,156,156,["I/156","II/262","III/156","IV/156"],{
      reg:["Grenadier Regiment 171","Grenadier Regiment 234","Division Group 262"],bnNames:[["I/171","II/192"],["II/234","III/234"]],
      battalionIds:[[1,2],[2,3]],source2:volume(14,62),
      note:"Only two divisions contributed. The 56th supplied the headquarters and two grenadier regiments. Division Group 262 served as the third regiment."}),
    korps("E",75,[86,137,251],[[167,184],[447,448],[451,459]],251,86,186,["I/186","II/251","III/251","IV/186"],{pioneer:186,at:186,field:186})
  ];
})();
