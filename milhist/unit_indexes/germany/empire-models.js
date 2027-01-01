"use strict";
// Additional silhouettes for the shared German marker and diagram renderer.
// The profiles have spoked wheels, an MG 08 sled, a jacketed MG 08/15 and a
// wheeled Minenwerfer. The unshielded gun is for the earlier batteries.
(() => {
  const {current,year}=DEIndex;
  const path=d=>'<path d="'+d+'"/>';
  const line=(d,w)=>'<path d="'+d+'" stroke="black" fill="none" stroke-width="'+w+'"/>';
  function wheel(x,y,r){
    return '<g transform="translate('+x+' '+y+')"><circle r="'+r+'" stroke="black" stroke-width="5" fill="none"/><circle r="6"/>'+
      Array.from({length:6},(_,i)=>'<path transform="rotate('+30*i+')" stroke="black" stroke-width="2" d="M0 -'+r+'V'+r+'"/>').join("")+'</g>';
  }
  const shield=path("M125 3H132L146 47 144 70H135L134 57 132 36Z");
  const trail=path("M2 105H12L73 64 95 45H137L142 65 133 70H104L54 91 24 108 17 115H3ZM84 46V31H122V42H153L159 47H111Z");
  const field=path("M74 36V24H87V17H102V20L157 18 158 21H235V30H155L152 33H107V38Z");
  const shape=(w,h,...paths)=>[w,h,paths.join("")];
  window.DE41Kit={
    // Side profile of a two-seat reconnaissance biplane with skids and fixed gear.
    biplane:shape(277,112,path("M14 56 113 46 128 49 138 49 144 40 154 40 157 49 170 47 182 37 189 37 195 45 223 42 233 36 253 43 253 64 234 71 153 72 112 67 14 60ZM20 53Q20 1 50 25L67 54ZM3 51H71V57H3ZM124 9H228L245 13V17H116ZM135 69H232L244 74H128ZM251 52H269V59H251Z"),
      line("M137 14 147 70M176 14 161 64M203 14 191 64M225 14 216 69M163 71 207 97 232 66M29 59 41 78H46",4),
      line("M140 14 195 65M145 64 223 15M185 14 219 66",1.8),'<ellipse cx="263" cy="55" rx="3.7" ry="53"/><circle cx="137" cy="38" r="6"/><circle cx="173" cy="38" r="6"/>',wheel(205,97,12)),
    dirigible:shape(316,89,path("M3 37Q20 8 76 6H229Q280 6 312 35 293 62 233 63H70Q24 60 3 37ZM13 38 21 1H43L53 33 47 69H25ZM65 71H114L107 80H72ZM209 71H259L252 80H216Z"),line("M72 62V73H106V60M216 61V74H252V56M43 67H273",3)),
    lamp:shape(126,123,path("M29 28 74 4 102 55 55 80ZM70 5 76 1 108 55 100 58ZM17 80H109V94H17Z"),line("M32 32 38 75 75 87 88 56M4 99H119",6),wheel(63,99,20)),
    krupp:shape(240,118,trail,field,wheel(113,76,38)),
    fk96:shape(240,118,trail,field,shield,wheel(113,76,38)),
    haubitze:shape(211,118,trail,shield,path("M73 48 67 25 86 19 88 22 156 12 158 14 205 6 208 21 152 29 145 34 87 46Z"),wheel(113,76,38)),
    maxim:shape(184,91,path("M3 7H8V15H23V9H29V15H51V10H58V18H149V14H153V18H162V23H181V30H162V33H95V38H82V34H59V38H25V42H9V29H3ZM35 37H47V50H35Z"),
      line("M28 47H95L143 85H163M39 47 12 85H1M18 76H131M87 47 39 76M41 47 98 76",6)),
    light08:shape(184,74,path("M1 30 18 26 34 18 39 14V7H44V13H70V6H76V16H148V12H153V16H159V21H180V27H158V31H74V36H60L49 48H42L45 34H29L3 45ZM72 25H94V43H72Z"),
      line("M114 25 88 70H80M114 25 144 70H151",4)),
    minen:shape(129,100,path("M12 82 68 20 67 15 82 2 91 12 90 18 56 66 66 81H99L119 87V94H5V87ZM39 39 55 26 75 47 67 54Z"),
      line("M62 44 94 85M100 54H72V70",5),wheel(43,70,25)),
    wire:shape(132,86,path("M17 9H106V24H118V75H12V22H17ZM2 50H12V61H2ZM118 49H129V56H118Z"),
      line("M17 10 31 3H87L106 10M26 70V82M104 70V82",6)),
    spade:shape(70,136,path("M27 26H36V84L54 90V113L34 135 12 113V90L27 84Z"),line("M32 31 17 17V5H47V17Z",7)),
    stretcher:shape(172,55,path("M2 28H20V23H148V28H171V33H152L144 48H138V33H31V48H23L17 33H2ZM46 18Q56 5 78 7L124 13Q142 10 146 21H44Z"),'<circle cx="31" cy="12" r="10"/>')
  };
  const helmet=year<1916?path("M13 17 17 13C16 7 19 5 24 5L26 0H28L30 5C35 5 38 9 37 13L43 15 42 17 34 16 30 19 13 19Z"):"";
  const models={};
  window.DE41Models={models,helmet,rifleLeader:true};
  if(!current)return;
  const panel=(name,men,kit={},examples=false)=>({name,men,kit,examples});
  const series=(n,name,men,kit={},armed=false)=>Array.from({length:n},(_,i)=>panel(name+" "+(i+1),men,kit,armed));
  const model=(id,note,...groups)=>{models[id]={note,groups}};
  const peace=year<1914;
  model("linePeace","A peacetime example with 144 men. The four companies together leave a small battalion staff within the Prussian establishment described by von Köppen. Local strengths varied.",
    panel("Company headquarters",6),...series(3,"Rifle platoon",46,{},true));
  model("line14","The 1914 war table allows five officers and 270 men. The three 80-man platoons and the division of the remaining men between headquarters and trains are illustrative.",
    panel("Company headquarters",12),...series(3,"Rifle platoon",80,{},true),panel("Combat train",12,{horse:6,kitchen:1,wagon:1}),panel("Field train",11,{horse:4,wagon:2}));
  model("jaeger14","The 1914 Jäger company table lists four officers and 270 men. The three rifle platoons illustrate the division of duties.",
    panel("Company headquarters",11),...series(3,"Rifle platoon",80,{},true),panel("Combat train",12,{horse:6,kitchen:1,wagon:1}),panel("Field train",11,{horse:4,wagon:2}));
  model("line17","A late-war example with three MG 08/15 light machine guns, one in each platoon. The 1917 issue varied by front. The soldier figures illustrate a reduced company.",
    panel("Company headquarters",10),...series(3,"Rifle platoon",58,{light08:1},true),panel("Combat train",9,{horse:4,kitchen:1,wagon:1}),panel("Field train",7,{horse:4,wagon:2}));
  model("line18","This 1918 example shows a company with six light machine guns. Actual strength and the number of guns available varied between units.",
    panel("Company headquarters",9),...series(3,"Rifle platoon",52,{light08:2},true),panel("Combat train",8,{horse:4,kitchen:1,wagon:1}),panel("Field train",6,{horse:2,wagon:1}));
  model("staff","A representative staff with messengers and a baggage wagon. Staff sizes depended on the command.",
    panel("Headquarters",9),panel("Messengers",5,year>=1899?{bike:2,horse:2}:{horse:4}),panel("Baggage train",4,{horse:2,wagon:1}));
  for(const guns of [2,3,4,6,8,10,12]){
    const n=guns%3===0?3:guns>=8?4:2;
    const per=Math.floor(guns/n);
    model("maxim"+guns,"MG 08 heavy machine guns on sled mounts. The diagram shows "+guns+" guns. Crew and transport arrangements are representative.",
      panel("Company headquarters",8),...series(n,"Machine-gun platoon",per*10,{maxim:per}),panel("Ammunition train",14,{horse:6,wagon:3}),panel("Baggage train",12,{horse:4,wagon:2}));
  }
  model("squadron",peace?"A five-squadron peacetime regiment provides the model. The four mounted platoons and their horses illustrate a squadron on garrison strength.":
    "The mobilization table gives a squadron four platoons, five officers, 180 men and 180 horses. The diagram divides these among the platoons, headquarters and train.",
    panel("Squadron headquarters",peace?8:10,{horse:8}),...series(4,"Mounted platoon",peace?31:41,{horse:peace?30:41},true),
    panel("Squadron train",peace?8:11,{horse:peace?5:8,wagon:peace?1:3}));
  model("foot","A dismounted squadron operated as a small rifle company. The example shows four officers and 109 other ranks.",
    panel("Squadron headquarters",8),...series(3,"Rifle platoon",35,{},true));
  model("cycle","A cyclist company used bicycles to move its riflemen. Figures illustrate the distribution of 124 personnel in the mobilization table.",
    panel("Headquarters",10,{bike:4}),...series(3,"Cyclist platoon",38,{bike:9},true));
  for(const [type,name] of [["krupp","unshielded field guns"],["fk96","field guns"],["haubitze","howitzers"]]){
    for(const count of [2,3,4,6,8]){
      const sections=count===3?3:count/2;
      model(type+count,"This example has "+count+" "+name+". The gun crews, horse teams and wagons illustrate the battery’s work. Ammunition columns are separate.",
        panel("Battery headquarters",9,{horse:4}),...series(sections,"Gun section",count===3?8:16,{[type]:count===3?1:2}),
        panel("Gun teams",count*3,{horse:count*6}),panel("Ammunition train",12,{horse:8,wagon:4}));
    }
  }
  model("ersatzCav","A mounted replacement detachment. The return identifies the parent unit or depot, without a squadron strength.",
    panel("Detachment headquarters",5,{horse:5}),...series(2,"Mounted patrol",12,{horse:12},true));
  for(const [key,count] of [["fieldAir",6],["fortressAir",4]]){
    model(key,"The mobilization establishment called for "+count+" aircraft. Two-seat reconnaissance biplanes illustrate the type of aircraft in service. The ground crews and wagons are examples.",
      panel("Detachment headquarters",7),...series(count/2,"Aircraft section",4,{biplane:2}),panel("Ground crew",18),panel("Transport",8,{wagon:3,horse:6}));
  }
  model("airship","An army airship detachment. The airship, flight crew and ground party illustrate the role of the unit.",
    panel("Flight crew",14,{dirigible:1}),panel("Ground party",26,{wagon:2}));
  model("searchlight","A pioneer searchlight platoon with illustrative lamp teams and transport.",
    panel("Platoon headquarters",5),...series(2,"Searchlight team",8,{lamp:1}),panel("Transport",5,{horse:4,wagon:2}));
  model("engineers","Pioneer companies built crossings, trenches and obstacles. The crews and wagon loads are examples.",
    panel("Company headquarters",10),...series(3,"Pioneer platoon",53,{spade:8},true),panel("Tool train",10,{horse:6,wagon:3}));
  model("cavEngineer","A cavalry pioneer detachment with an officer and 33 men, following the wartime table.",
    panel("Detachment headquarters",4,{horse:4}),...series(2,"Pioneer section",15,{spade:4,horse:10}));
  model("trench","Illustrative trench mortar crews and their supply wagons. The mix of light, medium and heavy weapons varied.",
    panel("Company headquarters",10),...series(3,"Mortar platoon",24,{minen:2}),panel("Ammunition train",16,{horse:8,wagon:4}));
  model("signals","A representative field communications detachment with cable drums, line crews and horse-drawn transport.",
    panel("Headquarters",7),...series(2,"Line section",15,{wire:3}),panel("Transport",6,{horse:4,wagon:2}));
  model("column","Illustrative teamsters and wagons. The number of teams depended on the load and type of column.",
    panel("Column headquarters",8,{horse:3}),...series(3,"Transport section",12,{horse:12,wagon:6}));
  model("medical","A field medical unit with bearer teams and evacuation wagons. Personnel and transport illustrate the role.",
    panel("Medical headquarters",10),...series(2,"Bearer section",26,{stretcher:6}),panel("Ambulance train",12,{horse:8,wagon:4}));
})();
