"use strict";
// Apply the December order only to units identified for the 1945 establishment.
// Individual returns take precedence over the generic battery and service lists.
window.DEEstablishment45=ctx=>{
  const {d,type,ord,number,n,svc,addRef,add,cols,row,column,diagramFor,icon,main,many,numbered,headquarters}=ctx;
  if(type!=="inf"||d.planned||d.coverOnly||d.staffOnly||d.battalions===0)return null;
  if(!d.type45)return DEEstablishment44(ctx);
  addRef("https://www.bundesarchiv.de/assets/bundesarchiv/de/Downloads/Tessin/Bd_1_ocr.pdf#page=133",
    "Georg Tessin · Volume 1, pp. 95–96 · Infantry Division 45, order of 10 December 1944");
  addRef("local:grenadier45","George Nafziger · Organization German Type 1945 Grenadier Division · German Army High Command, T-78, roll 398");
  addRef("https://www.wwiidaybyday.com/kstn/kstn131v1nov44.html","Grenadier company · KStN 131 V, 1 November 1944");
  const supply=co=>co("supply","Supply Platoon","","supply","platoon");
  function regimental(co){
    return co("regSupport45","13th Heavy Support Company",13,"arty")+
      co("regAT45","14th Antitank Company",14,"at")+
      co("regEngineer","Pioneer Platoon","","engineer","platoon")+co("cyclePlatoon","Bicycle Patrol Platoon","","recon","platoon");
  }
  function support(battalion,separate,value){
    const fus=d.fusilierBn===true?n:d.fusilierBn;
    if(fus)battalion(fus,"Bicycle Füsilier Battalion","infantry",co=>
      co("supply","Supply Company","","supply")+many(3,j=>numbered(co,"fusilier45",j,"Bicycle Füsilier Company","infantry"))+
      numbered(co,"heavy45",4,"Heavy Company","support"));
    else if(d.fusilierCompany)separate.push(main("fusilier45","Bicycle Füsilier Company","","infantry"));
    else if(d.recon)battalion(value("recon"),"Reconnaissance Battalion","recon",co=>
      many(d.reconCompanies??2,j=>numbered(co,"reconCycle",j,"Bicycle Squadron","recon"))+co("reconHeavy","Heavy Company","","support"));
    if(value("at")&&!d.atRoster){
      if(d.atCompany)separate.push(main("tow45","Antitank Company "+value("at"),value("at"),"at"));
      else battalion(value("at"),"Antitank Battalion","at",co=>
        co("tow45","1st Antitank Company",1,"at")+co("stug43","2nd Assault Gun Company",2,"arty")+co("flak45","3rd Flak Company",3,"flak"));
    }
  }
  function artillery(title,reg,solo){
    if(solo||d.batteryRoster||d.batteriesPerBattalion||d.gunBatteries)return false;
    const light=d.batteries??3;
    const sections=d.artCodes||Array.from({length:light+(d.heavy?1:0)},(_,i)=>{
      const ix=i+(d.wave===35?1:0);
      return i===light&&typeof d.heavy==="string"&&d.heavy.includes("/")?d.heavy:["I","II","III","IV"][ix]+"/"+(reg||d.short);
    });
    const batteries=sections.map((code,i)=>{
      const [mark,parent]=String(code).split("/");
      const title="Artillery Battalion "+code,co=diagramFor(title,code);
      const heavy=mark==="IV"||!!d.heavy&&i===light;
      const start=heavy?9:3*Math.max(0,["I","II","III","IV","V"].indexOf(mark));
      const count=d.batteryCounts?.[i]??(heavy?2:3);
      const body=headquarters(co,"staffBattery")+many(count,j=>{
        const no=d.batteryNumbers?.[i]?.[j-1]??(start+j);
        const caliber=heavy?150:j===3?75:105;
        return co(heavy?"howitzer150_45":j===3?"field75_45":"howitzer105_45",ord(no)+" Battery · "+caliber+" mm",no,"arty");
      });
      return column(title,heavy?"Heavy howitzers":count<3?"Light howitzers":"Light howitzers and field guns","arty",mark,parent||reg,body);
    });
    add("artillery","Artillery",title,d.german,cols(batteries.join(""))+
      row("Regimental troops",diagramFor(title,reg)("artyHQ","Regimental Staff Battery","HQ","arty")),icon(title,"arty",reg,number,3));
    return true;
  }
  function services(){
    const name=typeof svc==="number"?"Supply Regiment "+svc:svc;
    const co=diagramFor(name,number);
    add("services","Services",name,"Type 45 · Representative support elements",
      row("Transport and supply",co("unitHQ","Supply Headquarters","HQ","hq","")+
        co("transport","Motor Transport Company","","transport")+
        many(2,j=>numbered(co,"horseTransport",j,"Horse Transport Company","transport"))+
        co("supply","Supply Company","","supply")+co("maintenance","Vehicle Maintenance Platoon","","maintenance","platoon"))+
      row("Medical and administrative units",co("medicalMotor","Motorized Medical Company","","medical")+
        co("ambulanceColumn","Medical Supply Platoon","","medical","platoon")+
        co("vet","Veterinary Company","","vet")+co("admin","Administrative Company","","support")+
        co("post","Field Post Office","","post","")),icon(name,"supply",typeof svc==="number"?svc:number,number,3));
  }
  if(d.wave===35)addRef("https://www.bundesarchiv.de/assets/bundesarchiv/de/Downloads/Tessin/Bd_1_ocr.pdf#page=140",
    "Georg Tessin · Volume 1, p. 102 · Formations of the 35th wave");
  return {type45:true,rifle:"volks44",heavy:"heavy45",bicycle:()=>false,supply,regimental,support,artillery,services};
};
