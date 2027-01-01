"use strict";
(() => {
  const groups = {
    inf:["Infantry","Infantry","Infanterie","infantry","ID"],
    panzer:["Panzer","Panzer","Panzer","tank","Pz"],
    mobileLight:["Light divisions","Light","leichte","motor","le."],
    mot:["Motorized infantry","Motorized Infantry","Infanterie","motor","mot."],
    africa:["Africa","Light","leichte","motor","Afr."],
    mountain:["Mountain","Mountain","Gebirgs","mountain","Geb."],
    light:["Light infantry","Light Infantry","leichte Infanterie","infantry","le."],
    cavalry:["Cavalry","Cavalry","Kavallerie","recon","Kav."],
    airborne:["Airborne","Airborne","Flieger","airborne","Fl."],
    ss:["SS and Police","SS","SS","motor","SS"],
    security:["Security","Security","Sicherungs","guard","Sich."],
    special:["Other field formations","Special","Sonder","hq","z.b.V."],
    flak:["Air defense","Flak","Flak","flak","Flak"],
    training:["Replacement Army","Replacement","Ersatz","infantry","Ers."],
    home:["Military district commands","Territorial","Landesschützen","hq","WK"]
  };
  const ordinal = n=> n+ (n%100>=11 && n%100<=13?"th":(["th","st","nd","rd"][n%10]||"th"));
  const params=new URLSearchParams(location.search);
  const requested=params.get("year");
  const fixed=globalThis.document?.body?.dataset?.year;
  const chosen=/^193[3-8]$/.test(requested)&&window.DEReichswehr?requested:null;
  const year=fixed==="prewar"?chosen||"1933":fixed||chosen||(["1939","1940","1942","1943","1944","1945"].includes(requested)?requested:"1941");
  const prewar=year<"1939";
  function peacetime(y){
    return [...(DEReichswehr[y]||DEPrewarInfantry[y]),...DEPrewarMobile[y],...DEPrewarSpecial[y]];
  }
  const chartLink=(y,id)=>(y<1939?"division-prewar.html?year="+y+"&unit=":"division-"+y+".html?unit=")+encodeURIComponent(id);
  if(fixed==="prewar"){
    const crumb=document.querySelector(".trail a:last-child");
    crumb.href="third-reich.html?year="+year;
    crumb.textContent=year;
  }
  if(prewar)groups.mobileLight[0]="Light and motorized formations";
  const early=year<"1941";
  const suffix=year==="1941"?"":year.slice(2);
  if(year>="1942") Object.assign(groups,{
    lwfield:["Luftwaffe field divisions","Luftwaffe Field","Luftwaffen-Feld","infantry","Lw."],
    reserve:["Reserve divisions","Reserve","Reserve","infantry","Res."],
    fieldTraining:["Field training","Field Training","Feldausbildungs","infantry","Ausb."],
    plans:["Canceled formations","Luftwaffe Field","Luftwaffen-Feld","infantry","Lw."]
  });
  const all=prewar?peacetime(year):["Infantry","Mobile","Special","Training","Home"].flatMap(part=>window["DE"+part+suffix]);
  if(year==="1940") groups.plans=["Canceled formations","Infantry","Infanterie","infantry","ID"];
  const category=d=>year==="1945"&&d.code==="Mar"?"marine":d.coverOnly?"cover":d.planned?"plans":d.volks?"volks":d.shadow?"shadow":d.flak&&!d.mobile43?"flak":d.type.startsWith("ss")?"ss":d.type;
  const badges = {inf:"in",mot:"in",light:"lt",panzer:"pz",mountain:"mt",security:"sec",cavalry:"cav",africa:"af",ss:"ss"};
  // Some original SVGs extend outside the default square viewport.
  // Frame the full vectors in the SVG viewer without modifying the source files.
  const views={pz2:"-5,-18,157,183",pz7:"-50,-5,242,157",pz8:"-6,-30,159,208",pz10:"-25,-5,197,157"};
  const emblems={...DEBadges};
  if(year>="1942") Object.assign(emblems,window.DEBadges42);
  if(year>="1943"){
    groups.light[0]="Jäger divisions";
    groups.lwfield[0]="Luftwaffe field and armored divisions";
    groups.mot[0]="Motorized infantry and Panzergrenadiers";
    groups.artillery=["Artillery","Artillery","Artillerie","arty","Art."];
    groups.korps=["Korps-Abteilungen","Corps Detachment","Korps-Abteilung","infantry","K.A."];
    groups.plans=["Canceled formations","Infantry","Infanterie","infantry","ID"];
    Object.assign(emblems,window.DEMobileBadges43,window.DESpecialBadges43,window.DEInfantryBadges43);
  }
  if(year>="1944"){
    groups.volks=["Volksgrenadier divisions","Volksgrenadier","Volksgrenadier","infantry","VGD"];
    groups.shadow=["Training formations · Schatten-Divisionen","Shadow","Schatten","infantry","Sch."];
    Object.assign(emblems,window.DEBadges44);
  }
  if(year==="1945"){
    Object.assign(emblems,window.DEBadges45);
    groups.cover=["Cover designations","Infantry","Infanterie","infantry","ID"];
    groups.marine=["Naval infantry","Naval Infantry","Marine-Infanterie","infantry","Mar."];
    groups.plans=["Plans and canceled formations","Parachute","Fallschirmjäger","airborne","Fl."];
  }
  if(early){
    // The same marking passed from the 3rd to the 20th Panzer Division.
    emblems.pz3=DEBadges.pz20;
    emblems.in5=["inf5-40.gif","https://commons.wikimedia.org/wiki/File:5._Infanterie-Division.GIF","Seichelprinz","Public domain"];
    for(const n of [2,4,19,33]) emblems["in"+n]=["in"+n+".png"];
    const panzer=(n,suffix="",author="Marco Kaiser")=>[
      "pz"+n+"-40.svg","https://commons.wikimedia.org/wiki/File:"+ordinal(n)+"_Panzer_Division_logo"+suffix+".svg",
      author,"Public domain"
    ];
    Object.assign(emblems,{
      pz6:panzer(6),pz8:panzer(8),pz9:panzer(9,"_2"),pz10:panzer(10,"_1"),
      pz11:panzer(11,"_1","Marco Kaiser, based on a photograph by Arnold.p"),pz15:panzer(15,"_2")
    });
    Object.assign(views,{pz6:"-34,-3,205,153",pz8:"-15,-3,167,153",pz9:"-44,-3,224,153",pz10:"-73,-3,282,153"});
  }
  const months=["January","February","March","April","May","June","July","August","September","October","November","December"];
  const month=d=>months.findIndex(name=>d.date?.includes(name));
  const divisions=all.map(d=>{
    const group=category(d), [,en,de,kind,code]=groups[group];
    const title=d.title||ordinal(d.n)+" "+en+" Division";
    const german=d.german||d.n+". "+de+(group==="mobileLight"?" ":"-")+"Division"+(d.type==="mot"?" (mot.)":"");
    const key = (d.volks&&emblems["vg"+d.n]?"vg"+d.n:d.badge)??(group==="ss"||d.mobile43&&d.type.startsWith("ss")||year>="1942"&&["hg","gd"].includes(d.id)?d.id:(badges[group]||"")+d.n);
    const emblem=year<"1935"||prewar&&d.brigade&&!d.badge?null:emblems[key];
    const patch=(d.id==="1id"||d.id==="1re")&&year>="1935"?"1id.png":emblem?"insignia/"+emblem[0]+(views[key]?"#svgView(viewBox("+views[key]+"))":""):"";
    const mark=d.mark||(d.mobile43&&d.planned?"motor":d.type==="ssinf"?"infantry":d.type==="ssmountain"?"mountain":kind);
    const number=d.short||d.n||"";
    const link=year==="1941"&&d.id==="1id"?"1id-1941.html":chartLink(year,d.id);
    return {...d,group,title,german,patch,emblem,mark,number,code:d.code||(d.mobile43&&d.planned?"SS":code),link};
  }).sort((a,b)=>(a.n||10000)-(b.n||10000)||
    (year>="1944"&&a.n?month(a)-month(b):0)||a.title.localeCompare(b.title));
  const id=params.get("unit");
  const current=divisions.find(d=>d.id===id);
  window.DEIndex={groups,divisions,current,ordinal,year,prewar,peacetime,chartLink};
})();
