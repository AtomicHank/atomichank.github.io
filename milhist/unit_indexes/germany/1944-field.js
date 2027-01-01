"use strict";
// The assembly and field returns determine which regiments were present.
// Select an establishment for those subunits only, preserving explicit absences.
window.DEEstablishment44=ctx=>{
  const {d,id,type,addRef,diagramFor,main,number,ord,cols,column,row,icon,add,many,numbered,headquarters}=ctx;
  const naf=(key,text)=>addRef("local:"+key,"George Nafziger · "+text);
  if(d.mobile44){
    if(["panzer","mot","ss"].includes(type)){
      naf("mot44","Organization of German Type 44 Panzer and Panzergrenadier Divisions, 1 August 1944 (T-78, roll 398)");
      if(d.tank||type==="panzer")naf("panther44","Panzer and Panther companies of 14 and 17 tanks, 1 November 1944");
    }
    if(["16pz","17pz"].includes(id))naf("xxiv","XXIV Panzer Corps, 22 April 1944");
    return null;
  }
  if(!["inf","korps"].includes(type)||d.planned||d.staffOnly)return null;
  const volks=!!d.volks,barrier=!volks&&!!d.barrier,formation=d.wave===24;
  const late=DEIndex.year==="1945"||/November|December/.test(d.date);
  const early=DEIndex.year==="1944"&&/January|February|March|April/.test(d.date);
  if(volks){
    naf("vg44","Organization of the German Volksgrenadier Division, 32nd wave, 15 September 1944 (944GXAJ)");
    if(late)addRef("https://www.wwiidaybyday.com/kstn/kstn131v1nov44.html","Grenadierkompanie · KStN 131 V, 1 November 1944");
    else naf("vgco","Grenadier Company, KStN 131 V, 1 September 1944 (944GQLA)");
    addRef("https://www.bundesarchiv.de/assets/bundesarchiv/de/Downloads/Tessin/Bd_1_ocr.pdf#page=128","Georg Tessin · Volume 1, pp. 90–91 · Volksgrenadier organization");
  }else if(barrier)naf("wave29","Organization of a German Grenadier Division, 29th wave, 18 August 1944 (T-78, roll 398)");
  else if(formation)naf("wave24","Organization of a German Grenadier Division, 24th wave, 23 February 1944");
  else if(!d.newType||early){
    if(d.newType||d.static43)addRef("https://www.bundesarchiv.de/assets/bundesarchiv/de/Downloads/Tessin/Bd_1_ocr.pdf#page="+(d.static43?105:107),
      "Georg Tessin · Volume 1 · "+(d.static43?"Static divisions":"Infantry organization of October 1943"));
    return null;
  }else naf("type44","German Grenadier Division, Type 44, 4 March 1944 · Company tables of 1 May");
  const rifle=volks?(late?"volks44":"volksSept44"):barrier?"barrier44":formation?"grenadier43":"grenadier44";
  const heavy=volks?"volksHeavy44":barrier?"barrierHeavy44":formation?"wave24Heavy":"heavy44";
  function regimental(co){
    const guns=volks?"volksGuns44":barrier?"barrierGuns44":"guns43";
    let body=co(guns,volks?"13th Heavy Support Company":"13th Infantry Gun Company",13,"arty");
    if(!barrier)body+=co(volks?"volksAT44":formation?"wave24AT":"at44","14th Antitank Company",14,"at");
    body+=co("regEngineer","Pioneer Platoon","","engineer","platoon");
    if(!barrier)body+=co("cyclePlatoon","Bicycle Platoon","","recon","platoon");
    return body;
  }
  function support(battalion,separate,value){
    const fus=d.fusilierBn===true?d.n:d.fusilierBn;
    if(fus)battalion(fus,"Füsilier Battalion","infantry",co=>
      many(3,j=>numbered(co,volks||barrier?rifle:j===1?"cycle44":"fusilier44",j,
        !volks&&!barrier&&j===1?"Bicycle Füsilier Company":"Füsilier Company","infantry"))+
      numbered(co,heavy,4,"Heavy Company","support"));
    else if(d.fusilierCompany)separate.push(main(volks?"volksFus44":barrier?rifle:"fusilier44","Divisional Füsilier Company","","infantry"));
    else if(d.recon&& !formation)battalion(value("recon"),"Reconnaissance Battalion","recon",co=>
      many(d.reconCompanies??2,j=>numbered(co,"reconCycle",j,"Bicycle Squadron","recon"))+
      co("reconHeavy","Heavy Company","","support"));
    const at=value("at");
    if(barrier){
      separate.push(main("stugBattery43","Assault Gun Company","","arty"),main("flak44","Medium Flak Company","","flak"));
    }else if(at&&!d.atRoster){
      if(d.atCompany||formation)separate.push(main("at43","Antitank Company "+at,at,"at"));
      else battalion(at,"Antitank Battalion","at",co=>co(volks?"atGun44":"at43","1st Antitank Company",1,"at")+
        co(volks?"stug43":"stugBattery43","2nd Assault Gun Company",2,"arty")+co("flak44","3rd Medium Flak Company",3,"flak"));
    }
    if(formation&&!value("pioneer")){
      separate.push(main("cyclePioneer44","Bicycle Pioneer Company","","engineer"),main("engineer","Pioneer Company","","engineer"));
    }
  }
  function artillery(title,reg,solo){
    if(!volks&&!barrier&&!formation)return false;
    const layout=volks?[["volks75",3,75],["volks105",2,105],["volks105",2,105],["volks150",2,150]]:
      barrier?[...Array(3).fill(["fieldGuns",2,105]),["heavyGuns",2,150]]:[["fieldGuns",2,105]];
    let no=0;
    const batteries=many(layout.length,(i,roman)=>{
      const code=d.artCodes?.[i-1]||(solo?String(d.artBn||d.art):roman+"/"+reg);
      const unit="Artillery Battalion "+code,co=diagramFor(unit,code);
      const [key,count,caliber]=layout[i-1];
      let body=headquarters(co,"staffBattery")+many(count,()=>co(key,ord(++no)+" Battery · "+caliber+" mm",no,"arty"));
      if(barrier&&i<4)body+=co("atBattery44",ord(++no)+" Antitank Battery",no,"at");
      if(formation)body+=co("heavyGuns",ord(++no)+" Battery · 150 mm",no,"arty");
      return column(unit,title,"arty",solo?code:roman,solo?number:reg,body);
    });
    const hq=solo?"":row("Regimental troops",diagramFor(title,reg)("artyHQ","Regimental HQ","HQ","hq",""));
    add("artillery","Artillery",title,d.german,cols(batteries)+hq,solo?"":icon(title,"arty",reg,number,3));
    return true;
  }
  return {volks,barrier,formation,rifle,heavy,regimental,support,artillery,
    bicycle:(r,b)=>volks&&r===(d.cycleRegIndex??2)&&b===0};
};
