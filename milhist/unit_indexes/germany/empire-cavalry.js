"use strict";
// The AEF tables usually supply a cavalry division's closing roster only.
// Use the German returns and brigade transfer dates for the intervening years.
window.EmpireCavalry = (() => {
  const book="https://denstorekrig1914-1918.dk/wp-content/uploads/2021/05/Ruhmeshalle_unsere_alten_Armee_5_Aufl_Bd-1_s_342-497s.pdf";
  const sources=[
    ["Ruhmeshalle unserer alten Armee · Cavalry orders of battle, pp. 363–365",book+"#page=24"],
    ["German cavalry in World War I · Brigade transfers and division histories after Hermann Cron","https://en.wikipedia.org/wiki/German_cavalry_in_World_War_I#Brigades"],
    ["George Nafziger · Organization of German Divisions, 1914","https://generalstaff.org/NAF/Pt_I_1901-08-1939/914gxia.pdf"]
  ];
  const ord=n=>n+([11,12,13].includes(n%100)?"th":({1:"st",2:"nd",3:"rd"}[n%10]||"th"));
  const regiments={
    G1:["Gardes du Corps","Guard Cuirassier"],G2:["1st Guard Uhlan","3rd Guard Uhlan"],G3:["1st Guard Dragoon","2nd Guard Dragoon"],
    B1:["1st Bavarian Heavy Cavalry","2nd Bavarian Heavy Cavalry"],B4:["1st Bavarian Uhlan","2nd Bavarian Uhlan"],B5:["1st Bavarian Chevauleger","6th Bavarian Chevauleger"],
    1:["3rd Cuirassier","1st Dragoon"],2:["12th Uhlan","9th Jäger zu Pferde"],3:["2nd Cuirassier","9th Uhlan"],
    5:["2nd Dragoon","3rd Uhlan"],8:["7th Cuirassier","12th Hussar"],9:["4th Dragoon","10th Uhlan"],
    11:["1st Leib Cuirassier","8th Dragoon"],12:["4th Hussar","6th Hussar"],13:["4th Cuirassier","8th Hussar"],
    14:["11th Hussar","5th Uhlan"],16:["7th Jäger zu Pferde","8th Jäger zu Pferde"],17:["17th Dragoon","18th Dragoon"],
    18:["15th Hussar","16th Hussar"],19:["19th Dragoon","13th Uhlan"],22:["5th Dragoon","14th Hussar"],
    23:["Saxon Garde-Reiter","17th Uhlan"],25:["23rd Guard Dragoon","24th Leib Dragoon"],26:["25th Dragoon","26th Dragoon"],
    28:["20th Leib Dragoon","21st Dragoon"],30:["15th Dragoon","9th Hussar"],33:["9th Dragoon","13th Dragoon"],
    38:["2nd Jäger zu Pferde","6th Jäger zu Pferde"],40:["Saxon Carabinier","21st Uhlan"],41:["5th Cuirassier","4th Uhlan"],
    42:["11th Uhlan","15th Uhlan"],45:["13th Hussar","13th Jäger zu Pferde"],LH:["1st Leib Hussar","2nd Leib Hussar"]
  };
  window.EmpireCavalryBrigades=regiments;
  const list=[];
  function add(year,n,brigades,gun,mg,opts={}){
    const name=n==="g"?"Guard":n==="b"?"Bavarian":ord(n);
    const groups=brigades.map(k=>{
      const title=k==="LH"?"Leib Hussar Brigade":
        ord(parseInt(String(k).replace(/[BG]/,"")))+(/^B/.test(k)?" Bavarian":/^G/.test(k)?" Guard":"")+" Cavalry Brigade";
      return {title,short:String(k),kind:"cav",units:(opts.replace?.[k]||regiments[k]).map(r=>({
        title:r+" Regiment",foot:!!opts.foot||r.includes("Schützen")
      }))};
    });
    const support=[];
    if(opts.artReg)support.push({kind:"art",title:opts.artReg+" Field Artillery Regiment"});
    if(gun)support.push({title:(opts.field?"IV Battalion, ":"Horse Battalion, ")+gun+" Field Artillery Regiment",kind:opts.field?"art":"horseArt",level:"bn"});
    for(const id of mg) support.push({title:id+" Machine-Gun Detachment",kind:"mg",level:"co",guns:year===1915?6:8});
    for(const id of opts.cyclists||[]) support.push({title:ord(id)+" Cyclist Company",kind:"cyclist",level:"co"});
    for(const id of opts.jaeger||[]) support.push({title:id+" Jäger Battalion",kind:"jaeger",level:"bn"});
    if(opts.pioneer) support.push({title:opts.pioneer+" Cavalry Pioneer Detachment",kind:"pioneer",level:"co"});
    if(support.length) groups.push({title:"Divisional troops",kind:"support",units:support});
    list.push({id:n+"cd",year,date:(opts.month||"June")+" "+year,kind:"cavalry",
      title:name+" Cavalry Division",german:(n==="g"?"Garde-":n==="b"?"Bayerische ":n+". ")+"Kavallerie-Division",
      state:n==="b"?"Bavaria":"",short:n==="g"?"G":n==="b"?"B":String(n),groups,
      note:[opts.note,opts.foot?"The division fought dismounted. Squadron cards show its role on foot.":"",
        "The brigade assignments follow dated transfers. Regiments and support units follow the last available roster where the sources give no new list."].filter(Boolean).join(" "),sources});
  }
  for(const year of [1915,1916]){
    add(year,"g",["G1","G2","G3"],"1st Guard",["1st Guard"],{month:"May"});
    add(year,1,[1,2,41],"1st",["5th"]);
    add(year,2,[5,8,"LH"],"35th",["4th"]);
    add(year,3,[16,22,25],"11th",["2nd"],year===1916?{note:"The original division broke up in September. Its staff briefly commanded a different force in Transylvania."}:{});
    add(year,4,[17,18],"3rd",["6th Guard"],{note:"The 39th Cavalry Brigade also served here. Its reconstituted regimental roster is uncertain."});
    add(year,5,[9,11,12],"5th",["1st"]);
    add(year,6,[28,33,45],"8th",["6th"]);
    add(year,7,[26,30,42],"15th",["3rd"]);
    add(year,8,[23,38,40],"12th",["8th"]);
    add(year,9,[13,14,19],"10th",["7th"],{month:"January"});
    add(year,"b",["B1","B4","B5"],"5th Bavarian",["1st Bavarian"]);
  }
  add(1917,"g",[19],null,["1st Guard","2nd Reserve","3rd Reserve"],{month:"April",artReg:"286th",
    replace:{19:["Guard Cuirassier","12th Reserve Dragoon Schützen"]},note:"The 19th Brigade joined in April. The return of 8 April lists Field Artillery Regiment 286."});
  add(1917,1,[2,18],"1st",["1st Reserve"],{month:"January",replace:{18:["3rd Hussar","15th Hussar","1st Dragoon","3rd Cuirassier"]},
    cyclists:[152,153,159],jaeger:["2nd"],pioneer:"1st",note:"The December 1916 roster precedes the arrival of the 23rd Brigade in February."});
  add(1917,2,[25,22],"15th",["2nd","3rd"],{month:"January",jaeger:["3rd"],pioneer:"2nd",
    note:"The January return also lists the Bavarian brigade from Transylvania, with the 4th and 5th Chevaulegers. It later took the number 7."});
  add(1917,4,[28,45],"8th",["6th"],{month:"February",foot:true,field:true,pioneer:"4th",jaeger:["5th"],
    replace:{28:["11th Uhlan","15th Uhlan"],45:[...regiments[45],"94th Cavalry Schützen"]}});
  add(1917,5,[11,12],"5th",["1st"],{month:"January",foot:true,replace:{12:["10th Landwehr Cavalry Schützen"]},jaeger:["22nd Reserve"],pioneer:"1st"});
  add(1917,6,[3,5,8],"11th",["4th","9th"],{pioneer:"6th"});
  add(1917,7,[26,30,41],"1st Guard",["4th"],{pioneer:"3rd"});
  add(1917,8,[38,39,40],"12th",["8th"],{replace:{39:["89th Cavalry Schützen","87th Cavalry Schützen","9th Reserve Uhlan Schützen"]},
    field:true,pioneer:"8th",jaeger:["3rd Reserve","7th"],note:"The 39th Brigade received two more dismounted regiments in April and May."});
  add(1917,9,[13,14,19],"10th",["5th","7th"],{month:"January",field:true,foot:true,pioneer:"9th",
    note:"The German return groups the 4th Cuirassiers and 8th Hussars under their old 13th Brigade heading after its staff left."});
  add(1917,"b",["B1","B4","B5"],"5th Bavarian",["1st Bavarian"],{note:"The 4th Bavarian Cavalry Brigade left the division in July."});
  return list;
})();
