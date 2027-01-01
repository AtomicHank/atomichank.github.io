"use strict";
// 1945 returns use the documented regimental and battalion designations.
// Reuse the corresponding 1944 support tables where retained, never its
// dated narrative, commanders, attached troops or geographic assignments.
(() => {
  const list=window.DEMobile45=[];
  const old=new Map(DEMobile44.map(d=>[d.id,d]));
  const tess=(v,p)=>"https://www.bundesarchiv.de/assets/bundesarchiv/de/Downloads/Tessin/Bd_"+v+"_ocr.pdf#page="+p;
  const lex="https://www.lexikon-der-wehrmacht.de/Gliederungen/";
  const jan="January 1945",feb="February 1945",mar="March 1945",apr="April 1945";
  const type45="local:George Nafziger · Organization of German Divisions, 26 March 1945 (T-78, roll 413)";
  const fhhTable="local:George Nafziger · Feldherrnhalle Panzer Corps, 25 February 1945 (T-78, roll 398)";
  const panzerTable="local:George Nafziger · Armored Panzer Grenadier Company, 1 April 1945 (T-78, roll 393)";
  const add=d=>list.push({mobile45:true,mobile44:true,mobile43:true,late:true,extra:[],armored:[],field:false,
    ...(d.formation45==="grenadier"?{source7:"local:George Nafziger · Organization German Type 1945 Grenadier Division (T-78, roll 398)",
      source8:tess(1,133)}:{}),
    ...(d.tankRows?.length&&d.tankRows.some(row=>/[pm]/.test(row[2]))?{source9:"local:George Nafziger · Panzer and Panther companies of 14 and 17 tanks, 1 November 1944"}:{}),
    ...d});
  function retain(id){
    const prior=old.get(id),data={};
    for(const k of ["id","n","type","code","badge","short","title","german","mark","reg","battalions","tank","tankSolo","art","flak",
      "at","recon","pioneer","signal","svc","art44","at44","aa44","scout44","eng44","fieldCompanies","rifle43","ssArmor",
      "regNames","companiesPerBn","artStart","artNumbers","trainingBns","limited","signalCompanies","cossackNos"]){
      if(k in prior)data[k]=prior[k];
    }
    return data;
  }
  const pair=()=>[["I",1,"pppp"],["II",5,"mmmm"]];
  const second=()=>[["II",5,"mmmm"]];
  const assault=n=>({tank:n,tankSolo:true,tankRows:[["",1,"SSS"]]});
  const support=(n,art44="wwu LL hhh")=>({art:n,art44,at:n,at44:"jjt",pioneer:n,eng44:"mma",recon:n,
    scout44:"wcaah",signal:n,svc:n,flak:n,aa44:"HHL"});
  const fh={fhPlan:true,battalions:2,tankSolo:false,tankRows:[],art44:"wwu LLH",aa44:"",at44:"ggt",
    eng44:"mm",scout44:"wr",signalCompanies:1,fieldCompanies:0,source:fhhTable,source3:panzerTable};
  function pz(n,higher,note,opts={}){
    const id=n+"pz";
    add({...retain(id),date:jan,tankRows:pair(),armored:["0.1"],note,higher,scout44:"wcaah",at44:"jjt",aa44:"HHL",
      art44:"wwu LL hhh",source:lex+"Panzerdivisionen/"+n+"PD-R.htm",source2:tess(1,205),...opts});
  }
  pz(1,"6th Army · Hungary","The division fought in Hungary. The February change of field post numbers came after this return.",
    {armored:["1.1"],source2:tess(1,204)});
  pz(2,"LVIII Panzer Corps · Ardennes","Rebuilt in November, the division withdrew from the Ardennes to the Moselle. The detached radio-control battalion from its Normandy return is excluded.");
  pz(3,"LXXII Corps · Hungary","Panzer Regiment 6 served in Hungary. Tessin records an exchange of first battalions with Panzer Lehr in 1945.",
    {source3:tess(3,33),related:["lehr"]});
  pz(4,"VI SS Corps · Courland","The division left Courland for West Prussia. Its field post numbers changed in February.");
  pz(5,"East Prussia","The division fought around Königsberg and on the Samland Peninsula with Panzer Regiment 31.");
  pz(6,"LXXII Corps · Budapest","The tank component is shown under its own regiment, 11. The summer attachment from Großdeutschland had ended.");
  pz(7,"2nd Army · Narew","The January chart precedes the losses in West Prussia. In April, the Krampnitz training formation supplied replacement troops to the two infantry regiments.",
    {source3:tess(14,147)});
  pz(8,"Hungary","After fighting in Hungary, the division moved to Silesia. The two infantry regiments retained numbers 8 and 28.");
  pz(9,"Western Front","The division fought on the western approaches to the Rhine. The former training battalion II/33 appears as the Panther unit.",
    {tankRows:[["I",1,"mmmm"],["II",5,"pppp"]]});
  pz(11,"Western Front","The division fought in the Saar and later at the Remagen bridgehead. The chart shows the organization after incorporation of Panzer Brigade 112.",
    {source2:tess(1,204)});
  pz(12,"VI SS Corps · Courland","The division remained in Courland. The field regiment relied on II/29 while I/29 served separately.",
    {tankRows:second(),source3:tess(4,287)});
  pz(13,"Feldherrnhalle Panzer Corps · Reconstruction",
    "The February corps table gives the intended mixed regiment after Budapest. Regiment 66 was the sole motorized regiment. In March the formation became Panzer Division Feldherrnhalle 2. Its recorded battalion numbers differed from the February plan.",
    {...fh,date:"25 February 1945",reg:[66],source2:tess(14,93),related:["fhh-pz","fhh2"]});
  pz(14,"18th Army · Courland","I/36 and III/36 retained their separate numbering. Companies 7–9 illustrate the combination of tanks and assault guns in the third battalion.",
    {date:feb,tankRows:[["I",1,"ppp"],["III",7,"mmS"]],source3:tess(5,67)});
  pz(16,"XXIV Panzer Corps · Silesia","The paired corps organization assigned Regiment 64 to the division. Regiment 79 became the corps fusilier regiment. Panzer Division Jüterbog supplied replacements in February.",
    {date:mar,reg:[64],related:["17pz","jueterbog"],source3:tess(14,136)});
  pz(17,"XXIV Panzer Corps · Oder","Regiment 40 appears in the paired corps organization with the 16th Division. The newly arrived Panther battalion joined the existing tank regiment.",
    {date:mar,reg:[40],related:["16pz"],source3:tess(5,91),tankRows:[["I",1,"ppp"],["II",4,"mmmm"]]});
  pz(19,"Army Group A · Radom","The January field return identifies two battalions in each of Regiments 73 and 74 and three artillery battalions. Its file title says 44th, but the listed units are those of the 19th.",
    {date:"10 January 1945",source3:"local:George Nafziger · German Field Returns, 10 January 1945, Regiments 73 and 74"});
  pz(20,"Army Group Centre · East Prussia and Hungary","I/21 retained three companies. II/21 came from Panzer Battalion 2101 and used numbers 5–8.",
    {tankRows:[["I",1,"mmm"],["II",5,"pppJ"]],source3:tess(4,173)});
  pz(21,"1st Army · Saar-Palatinate","Panzer Regiment 22 replaced the earlier designation 100. After rebuilding around elements of Brigade 111, the division fought in the west and then transferred to the Oder.",
    {tank:22,source3:tess(1,204)});
  pz(23,"6th Army · Hungary","II/23 was the Panther battalion. The two infantry regiments served with the division in Hungary and Austria.",
    {tankRows:[["I",1,"mmmm"],["II",5,"pppp"]],source3:tess(4,208)});
  pz(24,"4th Army · East Prussia","The division transferred from Slovakia to East Prussia. I/24 served separately in Hungary. The third tank battalion retained Companies 9–12. The vehicle mix is illustrative.",
    {date:feb,tankRows:[["III",9,"mmSS"]],source3:tess(4,224)});
  pz(25,"Army Group A · Radom","The reconstructed regiment retained Companies 1–3 and 4–7, drawn from the former tank battalions of Brigades 104 and 111.",
    {tankRows:[["I",1,"ppp"],["II",4,"mmmm"]],source3:tess(3,150)});
  pz(26,"10th Army · Northern Italy","The division fought in northern Italy. Its first tank battalion served separately on the Eastern Front.",
    {tankRows:second(),source3:tess(4,252)});
  pz(116,"LVIII Panzer Corps · Ardennes","The division withdrew from the Ardennes to the Lower Rhine and ended the war in the Ruhr pocket.");
  add({...retain("lehr"),date:jan,higher:"Western Front · Ardennes",tankRows:pair(),armored:["0.1","1.1"],
    art44:"wwu LL hhh",source:tess(14,283),source2:tess(14,284),source3:tess(1,205),source4:tess(3,33),related:["3pz"],
    note:"The division reformed at Sennelager and returned to action in November. The chart follows the rebuilt organization. Tessin records an exchange of first battalions with Panzer Regiment 6 in 1945."});
  add({...retain("tatra"),date:jan,title:"Panzer Field Training Division Tatra",german:"Panzer-Feldausbildungs-Division Tatra",
    higher:"Slovakia",tankRows:[["",1,"m"]],fieldCompanies:4,related:["232pz"],source:tess(14,249),source2:tess(8,160),
    note:"The division entered the Field Army under its training designation in December. Regiments 82 and 85 supplied the numbered regiments of the 232nd Panzer Division."});
  add({id:"232pz",n:232,type:"panzer",date:mar,higher:"Army Group South · Slovakia and Hungary",reg:[101,102],battalions:2,
    tank:"Ta",tankSolo:true,tankRows:[["",1,"m"]],art:232,art44:"lll",at:232,at44:"t",pioneer:232,eng44:"mm",limited:true,
    related:["tatra"],source:tess(8,160),source2:tess(14,249),source3:lex+"Panzerdivisionen/232PD-R.htm",
    note:"Tatra’s training regiments became Regiments 101 and 102. The division broke up near the Raab in March. Support companies illustrate the inherited Tatra organization."});
  add({id:"233pz",n:233,type:"panzer",date:"7 May 1945",higher:"Denmark",reg:[42,50,83],battalions:[3,2,2],
    art:1233,art44:"lll",at:1033,at44:"tt",recon:233,scout44:"wrrh",pioneer:1233,eng44:"mmm",signal:1233,signalCompanies:1,
    svc:1233,related:["233rpz","holstein","clausewitz"],source:tess(8,165),source2:tess(8,166),
    note:"The April redesignation followed the rebuilding of the reserve division in Denmark. The 7 May list still includes Regiment 42 despite orders assigning it to Clausewitz. Several battalion field post entries were missing. The return lists no tank regiment."});
  function named(id,short,name,date,higher,reg,note,opts){
    add({id,n:0,type:"panzer",badge:id,short,title:"Panzer Division "+name,german:"Panzer-Division "+name,
      date,higher,reg,battalions:2,note,...opts});
  }
  named("fhh-pz","FH 1","Feldherrnhalle 1","25 February 1945","Feldherrnhalle Panzer Corps",["Panzergrenadier Regiment Feldherrnhalle 1"],
    "The February rebuilding plan combined a tank battalion and an armored infantry battalion in one regiment. The Panther battalion proved unattainable. Tessin records only II Battalion in the eventual regiment.",
    {...support("FH 1"),...fh,badge:"fhhpz",tank:"FH 1",svc:"Supply Troops Feldherrnhalle 1",source2:tess(14,94),related:["13pz","fhh2","clausewitz"]});
  named("fhh2","FH 2","Feldherrnhalle 2",mar,"Hungary",["Panzergrenadier Regiment Feldherrnhalle 3"],
    "The former 13th Panzer Division took its new designation in March. Regiment 66 absorbed Regiment 93. The field post records list II and III of the tank regiment, with Companies 5–8 and 9–12. The earlier corps plan is shown under the 13th.",
    {...support("FH 2"),badge:"fhhpz",tank:"FH 2",svc:"Supply Troops Feldherrnhalle 2",tankRows:[["II",5,"mmmm"],["III",9,"mmmm"]],battalions:3,
      aa44:"HHHLL",scout44:"wcah",source:tess(14,93),source2:tess(14,95),related:["13pz","fhh-pz"]});
  named("holstein","Ho","Holstein","10 February 1945","Denmark · Forming",[139,142],
    "The mobile units of the 233rd Reserve Panzer Division formed Holstein. Survivors reinforced the 18th Panzergrenadier Division on 26 March. The divisional staff later formed the staff of Clausewitz.",
    {...support(144,"lll"),tank:44,tankSolo:true,tankRows:[["",1,"mmm"]],recon:44,aa44:"",signalCompanies:1,
      source:tess(14,123),source2:tess(14,124),related:["233rpz","233pz","18pg","clausewitz"]});
  for(const [id,name,short,page,to] of [["jueterbog","Jüterbog","Jü",136,"16pz"],["schlesien","Schlesien","Sch",238,"18pg"]]){
    named(id,short,name,"20 February 1945",id==="jueterbog"?"Jüterbog":"Döberitz",["Panzergrenadier Regiment "+name],
      id==="jueterbog"?"The two-battalion regiment, tank battalion and first artillery battalion reinforced the 16th Panzer Division. A planned second regiment is absent from the field post list.":
        "Also called Döberitz, this formation used the former Tank Battalion 303. Its three companies joined the 18th Panzergrenadier Division on 26 March. The chart excludes the planned Flak battalion and full engineer battalion.",
      {tank:short,tankSolo:true,tankRows:[["",1,"mmm"]],art:short,art44:"lll",at:short,at44:"t",scout44:"r",recon:short,
        pioneer:short,eng44:"m",signal:short,signalCompanies:1,related:[to],source:tess(14,page),source2:tess(14,page+1)});
  }
  named("muencheberg","Mü","Müncheberg","8 March 1945","Oder · East of Berlin",[1,2],
    "Panzer Brigade 103 provided the staff. The two infantry regiments each numbered their battalion companies 1–3 and 4–6, with Companies 7 and 8 at regiment. Tank Battalion Kummersdorf and a single artillery battalion supported them.",
    {tank:"Kummersdorf",tankSolo:true,tankRows:[["",1,"pmT"]],art:"Mü",art44:"lll",at:"Mü",at44:"t",recon:"Mü",scout44:"r",
      pioneer:"Mü",eng44:"m",signal:"Mü",signalCompanies:1,svc:"Supply Troops Müncheberg",formation45:"muencheberg",
      source:tess(14,171),source2:tess(14,172),source3:type45,source4:tess(14,148)});
  named("clausewitz","Cl","Clausewitz","6 April 1945","Lauenburg · Lower Elbe",["Feldherrnhalle Replacement and Training Regiment","Panzergrenadier Regiment 42"],
    "The assembly order named Brigade 106, II Battalion of Panzer Regiment Feldherrnhalle 1 and two infantry regiments. Regiment 42 was still listed in Denmark in May. This is the intended grouping. The division broke up near Fallersleben on 21 April.",
    {battalions:[2,3],tank:106,tankSolo:true,tankRows:[["",1,"pppJ"]],at:"GD",at44:"jjt",limited:true,
      formation45:"clausewitz",source:tess(14,55),source2:tess(14,56),source3:tess(8,165),related:["233pz","holstein","fhh-pz"]});
  function pg(n,higher,note,opts={}){
    const id=n+"pg",d=retain(id);
    add({...d,date:jan,higher,note,...assault(d.tank),source:lex+"Panzergrenadierdivisionen/"+n+"PGD-R.htm",source2:tess(1,206),...opts});
  }
  pg(3,"Western Front · Ardennes","The two motorized grenadier regiments took their Panzergrenadier designations in December. Both retained three battalions. The division ended the war in the Ruhr pocket.",
    {source:tess(2,179),source2:tess(2,180)});
  pg(10,"XLVIII Panzer Corps · Radom","Regiments 20 and 41 served with the rebuilt division. The division withdrew from the Vistula to Silesia.");
  pg(15,"Western Front","The January chart follows the reconstitution of the division after the fighting in Lorraine. The division later fought around Wesel and withdrew into northern Germany.");
  pg(18,"Army Group Vistula · Berlin","The 26 March return specifies the Type 45 establishment. The division drew on Holstein and Schlesien. Mixed Regiment 118 paired a tank battalion with armored infantry. The motorized regiments show the intended five-company battalions.",
    {date:apr,battalions:2,formation45:"mixed",tank:118,tankSolo:false,tankRows:[["I",1,"mmm"]],aa44:"",related:["holstein","schlesien"],
      source3:type45,source4:tess(14,124),source5:tess(14,238),source6:panzerTable});
  pg(20,"Army Group A · Vistula","The division withdrew to the west after the Vistula breakthrough. Its two motorized regiments retained the numbers 76 and 90.");
  pg(25,"Western Front · Alsace","The rebuilt two-regiment division fought in Alsace before the transfer to the Oder. It retained Panzer Battalion 5.");
  pg(29,"LXXVI Panzer Corps · Bologna","The division defended the Bologna sector with Regiments 15 and 71. It later withdrew across the Po.");
  pg(90,"LXXVI Panzer Corps · Bologna","The division served in northern Italy and retained Regiments 200 and 361. Most support units used number 190.");
  add({...retain("gd"),date:feb,higher:"4th Army · East Prussia",battalions:2,armored:["0.1"],tankRows:pair(),
    art44:"wwu lll ghh",fieldCompanies:0,svc:0,related:["brandenburg","kurmark","fuehrer-begleit"],
    source:tess(14,104),source2:tess(14,105),source3:tess(1,206),
    note:"Both infantry regiments retained two battalions. The corps took the Tiger battalion, fourth artillery battalion, supply troops and field replacement battalion. The assault guns went to Brandenburg."});
  add({id:"brandenburg",type:"mot",n:0,badge:"brandenburg",short:"Br",code:"PzG",title:"Panzergrenadier Division Brandenburg",german:"Panzergrenadier-Division Brandenburg",
    date:"10 March 1945",higher:"4th Panzer Army · Lusatia",reg:["Panzer Jäger Regiment 1 Brandenburg","Panzer Jäger Regiment 2 Brandenburg"],battalions:2,
    tank:"Br",tankRows:[["II",5,"SSS"]],...support("Br","lll lll ghh"),aa44:"",scout44:"",svc:"Supply Troops Brandenburg",related:["gd"],
    source:tess(14,39),source2:tess(14,42),source3:tess(14,43),source4:tess(14,105),
    note:"II Battalion of the tank regiment came from the Großdeutschland assault gun battalion. The Jäger regiments provided the infantry. Reconnaissance troops were still forming away from the field division at the end of the war."});
  add({id:"kurmark",type:"mot",n:0,badge:"kurmark",short:"Km",code:"PzG",title:"Panzergrenadier Division Kurmark",german:"Panzergrenadier-Division Kurmark",
    date:mar,higher:"XI SS Corps · Oder",reg:["Panzergrenadier Regiment Kurmark"],battalions:2,formation45:"kurmark",
    tank:"Km",tankRows:[["I",1,"mmmm"]],...support(151,"hhl"),aa44:"L",signalCompanies:1,related:["gd"],
    source:tess(14,142),source2:tess(14,143),source3:tess(14,147),source4:tess(14,148),source5:tess(1,206),
    note:"The March regiment had rifle, machine gun and mortar companies numbered 1–5 and 6–10. A single tank battalion had four Panzer IV companies. The Fusilier Regiment came from Grenadier Regiment 1235 in April."});
  for(const [id,short,name,n,reg,tank,art,page] of [
    ["fuehrer-begleit","FB","Begleit",1,100,102,120,88],
    ["fuehrer-grenadier","FG","Grenadier",2,99,101,124,87]
  ]){
    const escort=n===1;
    add({id,type:"mot",n:0,short,badge:escort?"fbd":"fgd",code:"PzG",title:"Führer "+(escort?"Escort":"Grenadier")+" Division",
      german:"Führer-"+name+"-Division",date:"26 January 1945",higher:"Cottbus · Expansion from brigade",reg:[reg],battalions:3,
      ...support(art,"lll lll ghh"),tank,tankRows:escort?second():[["I",1,"pppp"]],recon:escort?120:101,scout44:"w",aa44:"",
      at:escort?673:911,at44:"ggg",source:tess(14,page),source2:tess(1,206),related:[escort?"fuehrer-grenadier":"fuehrer-begleit"],
      note:escort?"The brigade became a division with Regiment 100 and II/102, from II/Großdeutschland. In April the infantry, tank and artillery regiments adopted the number 1. The planned combined corps never assembled.":
        "Regiment 99 included the former Grenadier Battalion 929. Tank Regiment 101 initially had its staff and first battalion. In April the infantry reorganized as Führer Panzergrenadier Regiments 3 and 4."});
  }
  for(const n of [3,4]){
    const no=n+66,third=n===3;
    add({id:n+"cav",n,type:"cavalry",date:mar,higher:third?"I Cavalry Corps · Hungary":"VII Hungarian Corps · Hungary",
      reg:third?[31,32]:[41,5],battalions:2,rifle43:"mounted",horse45:true,
      art:800+no,art44:"LL LL",at:no,at44:"ggga",recon:no,scout44:"wca",pioneer:no,eng44:"m",fieldCompanies:4,signal:third?238:387,svc:no,
      source:tess(2,third?192:260),source2:tess(2,third?191:261),
      source3:"local:George Nafziger · Organization of German 3rd and 4th Cavalry Brigades, 9 January 1945 (T-78, roll 397)",
      source4:"local:George Nafziger · Cavalry Squadron, Cavalry Regiment, 1 January 1945 (T-78, roll 393)",
      note:"The brigade became a division in February. The January brigade table supplies the squadrons and batteries. "+
        (third?"Regiments 31 and 32 came from Cavalry Regiment Mitte. The third artillery battalion combined horse artillery and heavy mortars.":
        "Regiment 41 came from Cavalry Regiment Süd and Regiment 5 from Nord. The third artillery battalion used heavy mortars.")});
  }
  // The geographic suffix distinguishes numbers reassigned to different
  // formations. Normandy attachments and the temporary brigade titles end in 1944.
  const ssID=["","sslah","ssreich","sstotenkopf","sspolizei","sswiking","ssnord","ssprinz","sscav"];
  const ssPages=[0,87,157,225,288,334,57,95,131,168,200,235,269,295,325,32,58,88,119,138,161,184,200,216,231,245,259,270,281,291,302,21,32,43,52,61,72,79,87];
  const foot45={battalions:2,formation45:"grenadier",source6:type45};
  function ss(n,higher,note,opts={}){
    const id=ssID[n]||"ss"+n,vol=n<=5?2:n<=14?3:n<=30?4:5,page=ssPages[n];
    const d=old.has(id)&&![23,26,29,30].includes(n)?retain(id):{};
    const tanks=d.ssArmor?{tankRows:pair(),armored:["1.3"],at44:"jjt",aa44:"HHHLL"}:d.type==="ss"?assault(n):{};
    add({id,n,type:"ssinf",mark:"infantry",rifle43:"foot",date:jan,higher,note,battalions:2,
      ...d,...tanks,source:tess(vol,page),source2:tess(vol,page+1),...opts});
  }
  const laterSSArt={art44:"wwu ll ll hhh",artNumbers:[1,4,7,10]};
  ss(1,"Ardennes","The rebuilt artillery regiment had four battalions after the July exchange of battalion numbers. The first battalion had self-propelled guns. The division transferred to Hungary in February.",
    {...laterSSArt,source3:tess(2,93),fieldCompanies:4});
  ss(2,"Ardennes","Regiments Deutschland and Der Führer served with the rebuilt division. The later artillery organization reserved battery numbers 6 and 9.",
    {...laterSSArt,source3:tess(2,162)});
  ss(3,"IV SS Panzer Corps · Hungary","The division participated in the attempted relief of Budapest. Its established infantry regiments retained the names Thule and Theodor Eicke.",
    {tankTiger:9,source3:tess(2,228)});
  ss(4,"Eastern Front","Police Panzergrenadier Regiments 7 and 8 remained the divisional infantry. The assault gun companies illustrate the armored battalion.",
    {source3:tess(2,291)});
  ss(5,"IV SS Panzer Corps · Hungary","The division fought alongside Totenkopf in Hungary. The second battalion of Regiment 5 was the Panther unit.",
    {tankRows:[["I",1,"mmmm"],["II",5,"pppp"]],source3:tess(2,336)});
  ss(6,"Western Front · Northern Alsace","The two mountain regiments retained five-company battalions. The Norwegian ski battalion had stayed behind in Norway.",
    {source3:tess(3,236),source4:tess(3,270)});
  ss(7,"Army Group E · Croatia","The two mountain regiments retained the 1944 three-battalion structure. Regiment 13 had received the name Artur Phleps in November.",
    {regNames:["Artur Phleps",""],source3:tess(3,296),source4:tess(3,326)});
  ss(8,"Budapest","The division remained encircled in Budapest until February. Personnel outside the pocket helped form the 37th SS Cavalry Division.",
    {related:["ss22","ss37"],source3:tess(4,33)});
  ss(9,"Western Front · Ardennes","The division had rebuilt in Westphalia for the Ardennes operation. Regiment 19 again had its second battalion. The division later moved to Hungary.",
    {...laterSSArt,source3:tess(3,170)});
  ss(10,"Western Front · Alsace","The division fought in Alsace before transferring to Pomerania. Its two infantry regiments retained numbers 21 and 22.",
    {...laterSSArt,source3:tess(3,202)});
  ss(11,"III SS Panzer Corps · Pomerania","The division left Courland for Pomerania. Its tank battalion was known as Hermann von Salza. The division ended the war in Berlin.",
    {date:feb});
  ss(12,"Ardennes","Regiments 25 and 26 remained the infantry component. The artillery retained three battalions. The division transferred to Hungary in February.",
    {source3:tess(4,259)});
  ss(13,"2nd Panzer Army · Hungary","The chart follows the reduced organization ordered in September. Each regiment retained two battalions. The reduced grouping had engineer and signal companies. The former divisional artillery and reconnaissance units are excluded.",
    {battalions:2,at44:"",aa44:"",art:0,art44:"",scout44:"",eng44:"f",signalCompanies:1,related:[]});
  ss(14,"Slovakia · Rebuilding","The 15 January order changed the geographic designation from Galician to Ukrainian. Regiments 29–31 stayed with the division during its move to Styria.",
    {date:"15 January 1945",title:"14th SS Waffen Grenadier Division (1st Ukrainian)",german:"14. Waffen-Grenadier-Division der SS (ukrainische Nr. 1)",
      alias:"14th SS Waffen Grenadier Division (1st Galician)",source3:tess(4,303)});
  ss(15,"Neubrandenburg · Refitting","The division reformed after the fighting in Pomerania. The 26 March list places it on the Type 45 establishment. The chart shows the target companies.",
    {...foot45,date:"26 March 1945",related:["ss19","ss23"]});
  ss(16,"Italy","The division operated in Italy before its move to Hungary. Regiments 35 and 36 and the numbered division troops formed its core.");
  ss(17,"1st Army · Saar-Palatinate","The 1945 artillery list places two batteries in each of the first three battalions and four in the fourth. The antitank battalion incorporated the former assault gun unit.",
    {at44:"ggg",tankRows:[["",1,"SSSS"]],art44:"ll ll ll hhhg"});
  ss(18,"1st Panzer Army · Upper Silesia","An antitank battalion joined in February. It was absent from the division’s earlier organization.",
    {date:feb});
  ss(19,"Courland","The division remained in Courland with the second Latvian group of infantry regiments. Its former antiaircraft battalion had disappeared from the field post list.",
    {aa44:"",at44:"tgt",related:["ss15"]});
  ss(20,"Silesia","The division had reformed at Neuhammer after the retreat from Estonia. The earlier Flak battalion was not reconstituted.",
    {aa44:""});
  ss(22,"IX SS Corps · Budapest","The division had three cavalry regiments in Budapest. Surviving elements outside the pocket contributed to the 37th SS Cavalry Division.",
    {related:["sscav","ss37"],source3:tess(5,193)});
  ss(23,"Stettin · Pomerania","Brigade Nederland gained divisional status on 10 February. Its support units retained number 54 in field post records. Regiment 48 served with the 15th SS Division near Danzig and Regiment Klotz took its place.",
    {date:"10 February 1945",type:"ss",mark:"motor",rifle43:"motor",title:"23rd SS Volunteer Panzergrenadier Division Nederland",german:"23. SS-Freiwilligen-Panzergrenadier-Division Nederland",
      reg:[48,49],regNames:["General Seyffardt · Detached","De Ruiter"],art:54,art44:"lll ll",pioneer:54,eng44:"m",at:54,at44:"gt",svc:54,
      fieldCompanies:3,related:["ss15"],source3:tess(2,289),extra:["SS Panzergrenadier Regiment Klotz"]});
  ss(24,"Istria","The February restoration of the divisional title left Regiment 59 as the sole infantry regiment. The preceding brigade return supplies the two battalions, one mountain battery and a tank company.",
    {date:feb,battalions:2,art44:"g",eng44:"",signal:0,tank:24,tankSolo:true,tankRows:[["",1,"m"]],source3:tess(5,241)});
  const hungarian={...foot45,date:"26 March 1945",art44:"ppp ll ll hh",artNumbers:[1,4,7,10],at44:"tga",eng44:"ff",scout44:"bbbh"};
  ss(25,"Bavaria · Reassembling","The first Hungarian division regrouped near Roth. The March Type 45 listing supplies the target companies. I/61 was bicycle mobile. The divisional ski battalion entered the field post list in March.",
    {...hungarian,extra:["SS Ski Battalion 25"],related:["ss26"]});
  ss(26,"Upper Palatinate · Forming","The second Hungarian division formed at Neuhammer. Field post records list no divisional name. The March return specifies the Type 45 establishment. The formation deadline was 31 May.",
    {...hungarian,title:"26th SS Waffen Grenadier Division (2nd Hungarian)",german:"26. Waffen-Grenadier-Division der SS (ungarische Nr. 2)",
      alias:"Hungaria · Gömbös",reg:[64,65,85],art:26,pioneer:26,at:26,recon:26,signal:26,svc:26,related:["ss25"]});
  ss(27,"III SS Panzer Corps · Pomerania","An order of 18 January directed conversion to Type 45. Each grenadier company was to have two assault-rifle platoons. The divisional fusiliers used bicycles.",
    {...foot45,date:feb,source3:tess(5,282),source4:tess(5,287),source5:tess(5,294)});
  ss(28,"Pomerania","The January order prescribed Type 45. The field post register supports Regiments 69 and 70 and the second and third artillery battalions. The planned Regiment 71 is omitted.",
    {...foot45,date:feb,source3:tess(5,300),source4:tess(5,306)});
  ss(29,"Italy · Forming","The Italian brigade became a division on 9 March. Two infantry regiments and two artillery battalions appear in the records. The further expansion to three regiments is unconfirmed.",
    {date:apr,title:"29th SS Waffen Grenadier Division (1st Italian)",german:"29. Waffen-Grenadier-Division der SS (italienische Nr. 1)",
      reg:[81,82],art:29,art44:"lll lll",at:29,at44:"tt",pioneer:29,eng44:"f",signal:29,signalCompanies:1,svc:29,
      extra:["SS Fusilier Battalion 29 HQ","Italian Replacement Battalion 29"]});
  ss(30,"Grafenwöhr · Bavaria","The former second Russian division dissolved in January. A Belarusian brigade received the number 30 on 9 March. Only Regiment 75 formed. German cadres later went to Nibelungen.",
    {date:"9 March 1945",title:"30th SS Waffen Grenadier Division (1st Belarusian)",german:"30. Waffen-Grenadier-Division der SS (weißruthenische Nr. 1)",
      reg:[75],battalions:3,art:30,art44:"lll",at:30,at44:"tt",fieldCompanies:5,extra:["Mounted Reconnaissance Squadron 30"],related:["ss38"]});
  ss(31,"Southern Styria · Rebuilding","The January order directed the division to adopt the Type 45 establishment with two assault-rifle platoons per grenadier company.",
    {...foot45,date:feb});
  ss(32,"V SS Corps · Frankfurt an der Oder","Kampfgruppe Schill and the Kurmark recruit depot formed Regiments 86 and 87. A reported third regiment, 88, does not appear in the formation order or March regimental list.",
    {date:feb,title:"32nd SS Volunteer Grenadier Division 30. Januar",german:"32. SS-Freiwilligen-Grenadier-Division 30. Januar",
      reg:[86,87],art:32,art44:"lll lll",fieldCompanies:2,pioneer:32,eng44:"ff",at:32,at44:"tt",signal:32,svc:32});
  ss(33,"Pomerania · French contingent","The February designation retained the two regiments and support units of the former brigade. The 26 March list prescribed Type 45. The chart applies that company model to the identified regiments only.",
    {...foot45,date:"26 March 1945",title:"33rd SS Waffen Grenadier Division Charlemagne (1st French)",german:"33. Waffen-Grenadier-Division der SS Charlemagne (französische Nr. 1)",
      reg:[57,58],art:57,art44:"lll",at:57,at44:"tt",pioneer:57,eng44:"f",signal:57,signalCompanies:1,extra:["Field Replacement Company 57"]});
  ss(34,"Netherlands","The Landstorm brigade received a divisional title. Regiments 83 and 84 remained its infantry. The brigade’s field post records retained number 60 for the support troops.",
    {date:mar,title:"34th SS Volunteer Grenadier Division Landstorm Nederland",german:"34. SS-Freiwilligen-Grenadier-Division Landstorm Nederland",
      reg:[83,84],art:60,art44:"lll",at:60,at44:"tt",pioneer:60,eng44:"f",signal:60,signalCompanies:1,svc:60,fieldCompanies:3,related:["ss23"]});
  ss(35,"Oder Front","The two regiments of Police Brigade Wirth and Police Regiment 14 took their final Waffen-SS numbers on 6 April. Most divisional support came from the Order Police.",
    {date:"6 April 1945",title:"35th SS and Police Grenadier Division",german:"35. SS- und Polizei-Grenadier-Division",
      reg:[89,90,91],art:35,art44:"lll lll",at:35,at44:"tt",pioneer:35,eng44:"ff",signal:35,svc:35,source3:tess(5,311)});
  ss(36,"Oder Front","The Dirlewanger assault brigade supplied the two regiments. These received numbers 72 and 73, previously reserved for the unformed Russian division. Army reinforcements joined on 1 March.",
    {date:"1 March 1945",title:"36th SS Waffen Grenadier Division Dirlewanger",german:"36. Waffen-Grenadier-Division der SS",
      reg:[72,73,"Attached Army Grenadier Regiment 1244"],art:36,art44:"lll",at:681,at44:"",pioneer:36,eng44:"f",signal:36,signalCompanies:1,
      scout44:"b",recon:36,extra:["Army Engineer Brigade 687","Army Assault Gun Battalion"]});
  ss(37,"8th Army · Hungary","Personnel outside Budapest from the 8th and 22nd SS Cavalry Divisions formed two regiments. A third, 94, did not form. The name Lützow is absent from the records Tessin cites.",
    {date:apr,type:"sscavalry",mark:"recon",rifle43:"mounted",title:"37th SS Volunteer Cavalry Division",german:"37. SS-Freiwilligen-Kavallerie-Division",alias:"Lützow",
      reg:[92,93],horse45:true,art:37,art44:"ccc",fieldCompanies:4,related:["sscav","ss22"],source3:"local:George Nafziger · Cavalry Squadron, 1 January 1945 (T-78, roll 393)"});
  ss(38,"Bad Tölz · Forming","The officer school supplied the cadre. The 7 April return lists two brigade regiments of two battalions each. The divisional title appears on 12 April. A third regiment, 97, lacks a confirmed battalion return.",
    {date:"12 April 1945",title:"38th SS Grenadier Division Nibelungen",german:"38. SS-Grenadier-Division Nibelungen",
      reg:[95,96],limited:true,related:["ss30"]});
  for(const n of [1,2]){
    const d=retain("ss"+n+"kos");
    add({...d,date:apr,higher:"XV SS Cossack Cavalry Corps · Croatia",related:n===1?["ss2kos"]:["ss1kos"],
      source:tess(2,n===1?93:162),source2:tess(4,16),source3:"local:kos",source4:type45,
      note:"The new corps staff formed on 1 February. The March organization list gives this division a special establishment. The squadron diagrams illustrate the inherited Army table."});
  }
})();
