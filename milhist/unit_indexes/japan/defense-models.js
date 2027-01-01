"use strict";
(()=>{
  const index=window.FormationIndex;
  if(!index?.current)return;
  const {year:y,current,mini,art,row}=index;
  const labels={
    inf:"Rifle Company",airborne:"Airborne Infantry Company",mech:"Mechanized Infantry Company",motor:"Infantry Company",
    amphibious:"Amphibious Infantry Company",armor:"Tank Company",mcv:"Maneuver Combat Vehicle Company",
    pioneer:"Engineer Company",mortar:"Mortar Battery",art:"Firing Battery",aa:"Air Defense Battery",
    recon:"Reconnaissance Company",signal:"Signal Company",train:"Support Company",medical:"Medical Company",
    air:"Flight",at:"Antitank Company"
  };
  const rifle=k=>["inf","mech","airborne","motor","amphibious"].includes(k);
  function equipment(kind,title){
    switch(kind){
      case "armor":
        if(y<1956)return "m24";
        if(y<1964)return "sherman";
        if(y<1980)return "type61";
        if(y>=1993&&["div7","div2"].includes(current.id))return "type90";
        return y>=2014?"type10":"type74";
      case "art":
        if(/Rocket/.test(title))return "launcher";
        if(y>=1982&&current.id==="artillery1")return "m110";
        return y>=1981&&current.id==="div7"||y>=2002?"spgun":y>=1970?"m114":"m101";
      case "mcv":return "mcv";
      case "at":return y<1980?"jeep":"tow";
      case "aa":return y>=1990||y>=1972&&(/Antiaircraft (Artillery Group|Battery)/.test(title)||/^aa/.test(current.id))||
        y>=1967&&/2nd Antiaircraft Artillery Group/.test(title)?"launcher":"flak";
      case "recon":return y<1990?"jeep":"light";
      case "pioneer":return "dozer";
      case "medical":return y<1975?"ambulance":"ambulance2";
      case "train":return "cargo";
      case "air":
        if(/Drone|Unmanned/.test(title))return "drone";
        if(/10[78]th Flight Squadron/.test(title)&&current.id==="helo1")return "osprey";
        if(/Antitank|11[012](th|st|nd) Flight Squadron/.test(title))return "cobra";
        if(/Liaison|Special Transport/.test(title)&&y>=1990)return "hawk";
        if(y>=1987&&current.id==="helo1")return "chinook";
        return y<1964?"bell":y<2001?"huey":"hawk";
      case "mortar":return y>=1994?"m120":"mortar";
      case "signal":return "radio";
      case "mech":return /Landing/.test(title)?"aav":y>=1992?"ifv":"apc";
      case "motor":return "wheeled";
      case "amphibious":return "aav";
    }
  }
  const descriptions={
    armor:"Tank platoons",mcv:"Wheeled gun platoons",art:"Firing sections and gun crews",aa:"Air defense sections",
    pioneer:"Engineer teams and earthmoving equipment",train:"Transport and supply sections",mortar:"Mortar sections",
    recon:"Scout teams",signal:"Radio sections",medical:"Medical teams and evacuation vehicles",at:"Antitank sections",
    hq:"Command, signals, transport and medical elements",air:"Aircraft and ground crews"
  };
  function company(kind,left,name,u){
    const profile=equipment(kind,u.title);
    const note=rifle(kind)?"Company headquarters and supporting weapons appear together. Each of three rifle platoons shows three representative squads.":
      descriptions[kind]+". The diagram illustrates the organization and equipment type.";
    return {kind,left,name,note:note+" Figures and equipment counts are illustrative.",profile};
  }
  function model(u,_,ordinal){
    const battalions=[],attached=[];
    if(u.level==="co")attached.push(company(u.kind,u.short,u.title,u));
    if(u.level!=="reg"&&u.level!=="bn")return {battalions,attached};
    const reg=u.level==="reg";
    const kind=u.kind==="inf"&&/Motorized/.test(u.title)?"motor":u.kind;
    const head=reg?"Regimental":"Battalion";
    attached.push(company("hq","HQ",head+" Headquarters Company",u));
    const count=u.companies??u.cos??(rifle(kind)&&reg?4:3);
    const sub=(n,k=kind)=>company(k,n,ordinal(n)+" "+labels[k],u);
    const bns=u.bns??0;
    for(let n=1;n<=bns;n++){
      const children=[company("hq","HQ","Battalion Headquarters",u)];
      for(let j=1;j<=count;j++)children.push(sub((n-1)*count+j));
      battalions.push({left:n,name:ordinal(n)+" Battalion",children});
    }
    if(bns===0){
      const detachment=u.short==="3/5"&&y===1951;
      for(let i=1;i<=count;i++)attached.push(sub(i+(detachment?8:0)));
      if(reg&&rifle(kind)&&u.mortar!==false)attached.push(company("mortar","HM","Heavy Mortar Company",u));
    }else if(kind==="inf"){
      const full=bns===3&&count===4;
      attached.push(company("mortar",full?13:"HM",(full?"13th ":"")+"Heavy Mortar Company",u));
      if(y>=1953)attached.push(company("armor",full?14:"TK",(full?"14th ":"")+"Tank Company",u));
      attached.push(company("train","S","Service Company",u),company("medical","M","Medical Company",u));
    }
    return {battalions,attached};
  }
  const team=(n,x,y,w,h)=>art("team"+n,x,y,w,h);
  const vehicle=(profile,n,top,h=155)=>art(profile,18,top,300,h)+team(n,338,top,330,h);
  function command(k){
    if(rifle(k)){
      const support="m81";
      return team(6,166,4,365,131)+mini("mortar","platoon","",null,42,190,90)+
        art(support,160,158,169,127)+team(4,346,158,305,126)+
        mini("at","platoon","",null,42,340,90)+art(y<1980?"jeep":y<2000?"tow":"light",148,308,195,125)+team(4,346,308,305,125);
    }
    return vehicle(k==="air"?"radio":y<1995?"jeep":"light",4,30)+vehicle(k==="signal"?"cargo":"radio",5,234);
  }
  function platoon(k,n,profile){
    if(rifle(k)){
      return row(3,i=>{
        const top=146*i;
        return mini("inf","squad",i+1,n,45,top+49,82)+(profile?
          art(profile,169,top+21,178,106)+team(6,361,top+13,325,116):
          team(10,179,top+7,505,128));
      });
    }
    if(["armor","mcv"].includes(k))return row(4,i=>art(profile,18+341*(i%2),8+211*Math.floor(i/2),310,154)+team(["type61","type74","sherman","m24","mcv"].includes(profile)?4:3,89+341*(i%2),144+211*Math.floor(i/2),154,64));
    if(k==="air")return row(2,i=>art(profile,8,22+212*i,471,163)+team(3,489,41+212*i,200,128));
    if(k==="mortar")return row(2,i=>art(profile,37,15+216*i,222,191)+team(5,282,36+216*i,382,149));
    if(["train","recon","signal"].includes(k))return row(3,i=>vehicle(profile,4,i*146+5,129));
    return row(2,i=>vehicle(profile,k==="art"?6:4,27+i*213,169));
  }
  function panels(c){
    const k=c.kind;
    const result=[{number:"HQ",kind:k,body:command(k)}];
    for(let n=1;n<=3;n++){
      const role=k==="hq"?["signal","train","medical"][n-1]:k;
      result.push({kind:role,number:k==="hq"?"":n,body:platoon(role,n,c.profile||equipment(role,c.name))});
    }
    return result;
  }
  Object.assign(index,{model,panels});
})();
