"use strict";
(()=>{
  const index=window.FormationIndex;
  if(!index?.current||index.year===1918)return;
  const {year,card,art,mini,row,group,personnel,teams,weapons,artillery}=index;
  const wartime=!window.JapanPeriod.early;
  const china=year<=1939;
  const labels={
    armor:"Medium Tank Company",light:"Light Tank Company",tankette:"Tankette Company",motor:"Motorized Company",
    truck:"Motor Transport Company",recon:"Reconnaissance Company",medical:"Medical Company",at:"Antitank Company",
    mg:"Machine Gun Company",gun:"Battalion Gun Platoon",signal:"Signal Company",pioneer:"Engineer Company",
    train:"Transport Company",inf:"Rifle Company",cav:"Cavalry Squadron",air:"Air Squadron",hq:"Headquarters"
  };
  const detail={
    armor:wartime?"Medium tank company model with ten medium tanks and two light tanks. The three platoons each show three medium tanks.":
      "Illustrative tank company. Numbers and vehicle profiles use a later organization as a guide. The early tank units operated a variety of imported and domestic vehicles.",
    light:"Ten light tanks. The command tank accompanies three platoons of three.",
    tankette:"Light armored vehicles organized for reconnaissance. The number of vehicles is illustrative.",
    motor:"Motorized infantry with transport and support weapons. The vehicles represent the lift for the platoons.",
    truck:"A representative transport column. Truck numbers and loading varied by assignment.",
    inf:china?"The 1939 infantry model has 194 men. The chart groups 20 in headquarters and 58 in each platoon. Each platoon has three rifle squads and a grenade discharger squad. The allocation within the company is illustrative.":
      "The standard Type B company has 181 men. Nineteen serve at headquarters. Each platoon has two leaders, three rifle squads and a grenade discharger squad. Each squad has thirteen men.",
    mg:"Eight heavy machine guns in four platoons of two. The ammunition and headquarters elements are omitted here.",
    at:"A representative antitank company. The strength of the gun crews and ammunition detail varied.",
    gun:"The two gun sections each serve one 70 mm battalion gun. The other panels represent command and ammunition personnel.",
    medical:"Illustrative medical teams and stretcher bearers.",
    cav:"The mounted patrols illustrate a cavalry company. Strengths differed between independent brigades and divisional regiments.",
    signal:"Field signal teams with cable reels and transport. Crew and equipment counts are illustrative.",
    recon:"Representative reconnaissance patrols. Equipment varied between regiments.",
    air:"Representative aircraft and ground support crews."
  };
  function make(k,n,name,guns){
    const c=card(k,n,name||labels[k],guns);
    c.specialized=true;
    if(k==="gun")c.level="platoon";
    if(detail[k])c.note=detail[k];
    if(artillery(k))c.note=`${c.guns} guns. Battery crews, ammunition supply and transport are illustrative.`;
    return c;
  }
  function model(u,companies,ord){
    const garrison=/Independent Garrison Battalion$/.test(u.title)&&year===1931;
    if(!wartime&&garrison){
      return {battalions:[],attached:[card("hq","HQ","Battalion Headquarters"),...companies(u),card("mg","MG","Machine Gun Detachment"),make("gun","G","Infantry Gun Platoon")]};
    }
    if(!wartime&&!["armor","recon","light","motor","tankette","truck","medical","mg","air","at"].includes(u.kind))return;
    const battalions=[],attached=[],k=u.kind;
    const mobile=k==="inf"&&u.title.includes("Mobile Infantry");
    const motorTransport=k==="train"&&u.title.includes("Motor Transport");
    const hq=name=>make("hq","HQ",name+" Headquarters");
    const add=(role,n,title,guns)=>attached.push(make(role,n,title,guns));
    const unit=(role,n,guns)=>make(role,n,ord(n)+" "+(artillery(role)?"Battery":labels[role]),guns);
    function platoons(n){
      const count=u.companies??(k==="inf"?4:3);
      const cards=Array.from({length:count},(_,i)=>unit(mobile?"motor":motorTransport?"truck":k,(n-1)*(u.stride??count)+i+1,u.guns));
      if(k==="inf"){
        if(u.mg!==false)cards.push(make("mg","MG"));
        cards.push(make("gun","G"));
      }
      return cards;
    }
    if(u.level==="co")add(k,u.short,u.title,u.guns);
    if(u.level==="bn")attached.push(hq("Battalion"),...platoons(u.part||1));
    if(u.level==="reg"){
      attached.push(hq("Regimental"));
      if(k==="armor"){
        add("light",1);
        for(let i=2;i<=(u.companies??3);i++)attached.push(unit("armor",i));
        add("truck","T","Regimental Train");
      }else if(k==="recon"){
        add("cav",1,"Mounted Company");
        add("motor",2,"2nd Company · Motorized");
        add("motor",3,"3rd Company · Motorized");
        add("tankette",4);
        add("truck",5);
      }else if(motorTransport){
        attached.push(...platoons(1));
      }else if(k==="train"&&u.companies==null){
        for(let i=1;i<=4;i++)attached.push(unit(k,i));
        for(let i=5;i<=6;i++)attached.push(unit("truck",i));
      }else if(["cav","pioneer","train","signal","medical"].includes(k)||u.bns===0){
        attached.push(...platoons(1));
        if(k==="cav"&&u.mg!==false)add("mg","MG");
      }else{
        const count=u.bns??3;
        for(let i=1;i<=count;i++){
          battalions.push({left:i,name:ord(i)+" Battalion",children:[hq("Battalion"),...platoons(i)]});
        }
        if(k==="inf"){
          add("signal","S","Regimental Signals");
          add("art","G","Regimental Gun Company",4);
          add("at","AT","Antitank Company",china?4:6);
        }
      }
    }
    return {attached,battalions};
  }
  const panel=(kind,number,body)=>({kind,number,body});
  function rifle(n){
    const hq=art("officer",282,0,37)+art("field",353,0,37);
    return hq+row(4,i=>group(0,81+i*95,
      mini("inf","squad",i+1,n,62,19,81)+art(china?"rank14":"rank13",185,7,423)+
      (i<3?art("lmg",590,33,86):row(3,j=>art("tube",605+j*27,29,24)))));
  }
  function tanks(k){
    const type=k==="armor"?"tank":k;
    const lead=art(type,134,5,414)+(k==="armor"?art("light",70,258,252)+art("light",373,258,252):art("crew-line",94,263,515));
    return [panel(k,"HQ",lead),...[1,2,3].map(n=>panel(k,n,row(3,i=>group(0,149*i,
      art(type,75,6,278)+row(k==="armor"?4:3,j=>art("crew",378+j*65,14,55))))))];
  }
  function cars(k){
    return row(3,i=>group(0,149*i,art("truck",36,5,253)+
      (k==="truck"?art("truck",361,5,253):art("rank10",294,30,398))));
  }
  function panels(c){
    if(!c.specialized)return;
    const k=c.kind;
    if(["light","armor","tankette"].includes(k))return tanks(k);
    if(k==="mg")return [1,2,3,4].map(n=>panel(k,n,weapons(k)));
    if(k==="gun")return [panel("art","HQ",personnel(k)),...[1,2].map(n=>panel("art",n,
      art("howitzer",155,0,390)+art("crew-line",72,268,550))),panel("train","",teams("train"))];
    if(k==="at"){
      const pair=row(2,i=>group(0,211*i,art("at",26,34,288)+art("crew-line",327,48,343)));
      return [panel(k,"HQ",personnel(k)),panel(k,1,pair),panel(k,2,pair),c.guns===6?panel(k,3,pair):panel("train","",teams(k))];
    }
    const body={
      inf:rifle,motor:()=>cars(k),truck:()=>cars(k),recon:()=>cars(k),
      medical:()=>row(3,i=>group(0,148*i,art("crew",97,5,62)+art("stretcher",166,29,311)+art("crew",498,5,62))),
      air:()=>row(3,i=>group(0,149*i,art(wartime?"fighter":"air",26,18,277)+art("crew-line",349,42,312)))
    }[k];
    if(!body)return;
    const hq=k==="inf"?art("officer",211,14,74)+art("officer",311,14,74)+art("officer",411,14,74)+
      art("crew-line",62,184,582)+art(china?"rank9":"crew-line",62,316,582):personnel(k);
    return [panel(k,"HQ",hq),...[1,2,3].map(n=>panel(k,n,body(n)))];
  }
  Object.assign(index,{model,panels});
})();
