"use strict";
(() => {
  // The dates follow the columns of Tessin’s peacetime station tables.
  // A command assigned to a division appears there. Independent brigades
  // have their own cards. District cavalry regiments are outside this list.
  const dates={1933:"1 October 1933",1934:"1 October 1934",1935:"15 October 1935",
    1936:"6 October 1936",1937:"12 October 1937",1938:"24 November 1938"};
  const tessin=page=>"https://www.bundesarchiv.de/assets/bundesarchiv/de/Publikationen/BArch/Publikation_Schriften_Formationsgeschichte_Wehrmacht.pdf#page="+page;
  const lex=path=>"https://www.lexikon-der-wehrmacht.de/Gliederungen/"+path+"-R.htm";
  const cavalry=n=>lex("Kavalleriedivisionen/"+n+"KavDiv2");
  const garrisons=["","Tilsit","Osterode","Rathenow","Potsdam","Stolp","Pasewalk","Breslau","Brieg",
    "Fürstenwalde","Züllichau","Neustadt","Dresden","Hannover","Ludwigslust","Paderborn","Erfurt","Bamberg","Stuttgart-Cannstatt"];
  const covers={1:"Insterburg",2:"Osterode",6:"Schwedt",10:"Torgau",18:"Cannstatt"};
  const numbered=(reg,fn)=>Object.fromEntries(reg.map(i=>[i,fn(i)]));
  function base(year,id,n,type,more){
    return {id,n,type,date:dates[year],reg:[],recon:false,at:false,pioneer:false,signal:false,heavy:false,
      field:false,noServices:true,...more};
  }
  const mounted=(year,id,n,reg,layout,details)=>base(year,id,n,"cavalry",{
    german:n+". Kavallerie-Division",reg,battalions:1,squadronLayout:numbered(reg,layout),
    source:tessin(154),source2:tessin(156),source3:tessin(49),...details
  });
  function reichswehr(n){
    const reg=Array.from({length:6},(_,i)=>6*(n-1)+1+i);
    const sixth=reg.filter(i=>[2,6,7,12,15,16,17].includes(i));
    const artillery=["IV/3","V/3","IV/6"][n-1];
    return mounted(1933,n+"kav",n,reg,i=>sixth.includes(i)?"RRRRTR":"RRRRT",{
      commander:["Hans Feige","Ewald von Kleist","Wilhelm Knochenhauer"][n-1],
      higher:["Group Command 1 · Frankfurt an der Oder","Group Command 1 · Breslau","Group Command 2 · Weimar"][n-1],
      regLabels:numbered(reg,i=>"Mounted Regiment "+i+" · "+garrisons[i]),
      motorCompany:"4/"+(n+2),art:artillery,artKind:"battalion",batteries:1,gunBatteries:[3],
      source:cavalry(n),source2:tessin(48),source3:tessin(51),source4:tessin(65),
      source5:"https://www.lexikon-der-wehrmacht.de/Wehrmachtbis39/Reichwehr1932-R.htm",
      note:"Each regiment had four riding squadrons and a training squadron. Regiments "+sixth.join(", ")+" also trained a sixth squadron for service with an infantry division. The chart includes the attached horse artillery and motor transport company."
    });
  }
  function reorganization(year,n){
    const early=year===1934,first=n===1;
    const reg=first?(early?[4,5,6,13,14,15]:[5,6,13,14]):(early?[7,8,3,9,10]:[8,10,3,9]);
    const brigade=i=>first?(i<13?"1st Mounted Brigade · Stettin":"2nd Mounted Brigade · Hannover"):
      [7,8].includes(i)||(!early&&i===10)?"3rd Mounted Brigade · Breslau":"4th Mounted Brigade · "+(early?"Dresden":"Potsdam");
    return mounted(year,n+"kav",n,reg,()=>"RRRRR",{
      commander:first?(early?"Hans Feige":"Friedrich von Wilmowsky"):(early?"Günther von Pogrell":"Diether von Boehm-Bezing"),
      higher:"Cavalry Corps · "+(first?"Potsdam":"Breslau"),
      regLabels:early?numbered(reg,i=>"Mounted Regiment "+(covers[i]||garrisons[i])):{},
      regBrigades:numbered(reg,brigade),recon:first?8:9,reconLayout:["BBCS"],
      signal:early?(first?"Signal Battalion Potsdam B":"Signal Battalion Breslau"):(first?23:28),
      ...(early?{art:first?1:3,artKind:"battalion",batteries:1,gunBatteries:[4]}:
        first?{at:23,atCompanies:3}:{art:"I/76",artKind:"battalion",batteries:1,gunBatteries:[4],motorArt:true}),
      source4:tessin(34),source5:tessin(178),source6:tessin(206),source7:tessin(210),source8:cavalry(n),
      ...(early?{}:first?{source9:tessin(202)}:{source9:tessin(174)}),
      note:early?(first?
        "The Stettin and Hannover commands controlled the two brigades. Tessin tentatively assigns the Paderborn regiment to Hannover. The former training squadrons became fifth riding squadrons.":
        "Mounted regiments used garrison names. The Breslau and Dresden commands controlled the two brigades. The former 11th and 12th regiments moved into the motorized force."):
        first?"Regiment 4 supplied personnel for Panzer Regiment 6. Regiment 15 passed to the district command. Tessin lists the 23rd signal and antitank battalions here in October 1935 and under the 23rd Infantry Division in 1936.":
        "Regiment 7 supplied personnel for Panzer Regiment 2. The 4th Mounted Brigade moved to Potsdam. Former Horse Artillery Battalion 3 became the motorized I/76. The two remaining cavalry divisions disbanded on 1 April 1936."
    });
  }
  function insterburg(year){
    const early=year<=1935,reg=year===1934?[1,2]:[1,2,4];
    const layout=i=>i!==4?(year>=1937?"RRRRHM":"RRRRR"):
      year===1937?["RRRRR","BBHA"]:year===1938?["RRRRR","BBBPHA"]:"RRRRR";
    return mounted(year,"1kavbrig",early?5:1,reg,layout,{
      title:early?"5th Mounted Brigade":"1st Cavalry Brigade",brigade:true,
      german:year===1934||year===1936?"Kavallerie-Kommando Insterburg":early?"5. Reiter-Brigade":"1. Kavallerie-Brigade",
      commander:({1936:"Erich Volk",1937:"Eberhard von Mackensen",1938:"Kurt Feldt"})[year],
      higher:(year===1934?"Cavalry Corps":"I Corps")+" · Insterburg, East Prussia",
      regLabels:year===1934?numbered(reg,i=>"Mounted Regiment "+covers[i]):year>=1937?{4:"4th Cavalry Regiment"}:{},
      art:year===1934?5:1,artKind:"battalion",batteries:1,gunBatteries:[year===1934?2:3],
      ...(year>=1935?{bicycleLayout:year<1937?"BBBG":"BBBH",bicycle:1}:{}),
      ...(year>=1937?{recon:1,reconLayout:["BBCS"],signal:"Signal Company 3/1",signalCompany:true}:{}),
      source2:tessin(155),source4:tessin(35),source5:tessin(50),source6:tessin(178),source7:tessin(207),source8:lex("KavallerieBrig/KavBrig1"),
      source9:early?lex("Reiterregiment/RR2"):"https://www.ordersofbattle.com/Units/GetBranchs?UniX=440",source10:tessin(74),
      note:year===1934?"Two mounted regiments and two horse artillery batteries formed the East Prussian brigade under the Insterburg cover name.":
        year===1935?"A new 4th Mounted Regiment formed at Allenstein and Osterode. Bicycle Battalion 1 at Tilsit still belonged to the infantry branch.":
        year===1936?"The former 5th Mounted Brigade survived the dissolution of the cavalry divisions. It operated as Cavalry Command Insterburg. The Tilsit bicycle battalion joined the cavalry branch that autumn.":
        "Regiments 1 and 2 remained mounted. Regiment 4 combined mounted and bicycle troops. The peacetime brigade also controlled Reconnaissance Battalion 1. Both Regiment 4 and the reconnaissance battalion had other assignments at mobilization."
    });
  }
  function independent(id,n,type,year,title,german,higher,details){
    return base(year,id,n,type,{title,german,higher,brigade:true,badge:"",...details});
  }
  function motorCombat(n){
    const eastern=n===1;
    return independent(n+"kraft",n,"mobileLight",1934,(eastern?"1st":"2nd")+" Motor Combat Brigade",
      "Kraftfahrkommando "+(eastern?"Berlin":"Kassel"),"Motorized Cavalry Corps · "+(eastern?"Berlin":"Kassel"),{
        atBns:eastern?[2,3,4,8,12,13]:[9,10,15,16,17,19],atCompanies:2,
        reconBns:eastern?[2,3,4]:[5,6,7],reconLayout:["BBCS","BBCS","BBCS"],
        source:tessin(35),source2:tessin(65),source3:tessin(200),source4:tessin(202),source5:tessin(206),
        note:"The motor command cover name concealed six antitank and three reconnaissance battalions. The numbers show the identities behind the garrison names. Both brigade headquarters disappeared when the Army reorganized in October 1935."
      });
  }
  function reconnaissance(year){
    const bns=year===1935?[2,6,7]:[2,6,7,8,9];
    return independent("aufbrig",0,"mobileLight",year,"Motorized Reconnaissance Brigade","Aufklärungs-Brigade",
      "Commander of Panzer Troops · Berlin",{
        reconBns:bns,reconLayout:bns.map(()=>"BBCS"),source:tessin(206),source2:tessin(207),source3:tessin(72),
        note:year===1935?"Battalions 2, 6 and 7 came from the former motor combat brigades. The other three reconnaissance battalions went to the new Panzer divisions.":
          "Battalions 8 and 9 joined from the former cavalry divisions. The brigade dissolved in 1937. Its battalions went to the Panzer divisions and the 1st Light Brigade."
      });
  }
  // Counts are peacetime organizations. Tank issues, particularly in
  // 1934–36, could fall well short of the company training establishment.
  function tank(year,reg,options={}){
    return {reg,bns:2,independent:false,light:4,medium:false,kit:year<1938?"pzI":"pzII",...options};
  }
  function panzer(year,n){
    const first=n<=3;
    const tankNumbers=[null,[1,2],[3,4],[5,6],[35,36],[15,31]][n].slice();
    if(year===1936&&n!==2)tankNumbers.push(n===1?7:8);
    const reg=first?[n]:n===4?[12]:[13,14];
    const commander=[null,year<1937?"Maximilian von Weichs":"Rudolf Schmidt",
      year<1938?"Heinz Guderian":"Rudolf Veiel",year<1937?"Ernst Feßmann":"Leo Geyr von Schweppenburg",
      "Georg-Hans Reinhardt","Heinrich von Vietinghoff"][n];
    const hq=[null,"Weimar",year===1938?"Vienna":"Würzburg","Berlin","Würzburg","Oppeln"][n];
    const command=year!==1938?"Commander of Panzer Troops":n===2?"Austria":"XVI Motorized Corps";
    const early=year===1935;
    const recon=[null,4,5,3,7,8][n],art=[null,73,74,75,103,116][n];
    const partial=early||n===2&&year===1938;
    const details=[];
    if(early)details.push([
      null,"The light division at Weimar became the 1st Panzer Division. The Ohrdruf training command and personnel from Mounted Regiment 7 supplied the tank regiments.",
      "The staff formed at Würzburg. Motorized Mounted Regiment 12 became Panzer Regiment 3 and the Meiningen regiment became Rifle Regiment 2.",
      "The Zossen training command supplied Panzer Regiment 5. Mounted Regiment 4 and Zossen cadres helped form Panzer Regiment 6."
    ][n],"Only the first artillery battalion had formed. Tank shortages limited company training.");
    if(year===1936&&n!==2)details.push("Newly raised Panzer Regiment "+tankNumbers[2]+" initially served with the division. It later passed to the independent 4th Panzer Brigade.");
    if(year===1937)details.push("In October the division controlled two reconnaissance battalions. Companies still relied heavily on the Panzer I while crews began testing the Panzer II.");
    if(year===1937&&n===3)details.push("Antitank Battalion 39 served as the demonstration battalion at Wünsdorf. It returned to the division in 1938.");
    if(year===1938)details.push([null,
      "Reconnaissance Battalion 9 left to form the second battalion of Reconnaissance Regiment 8. The division retained Battalion 4.",
      "The division moved to Austria in March. Heavy Battalion I/110 took the place of II/74. Reconnaissance Battalion 7 passed to the 4th Panzer Division.",
      "Reconnaissance Battalion 2 left to help form Reconnaissance Regiment 8. The division retained Battalion 3.",
      "The new division combined Panzer Brigade 5 and Rifle Regiment 12. Its antitank battalion still carried the number 49. Only the third pioneer company and the first signal company were present.",
      "The division formed on 24 November with two rifle regiments. The pioneer and antitank battalions each had two companies. Signal Company 4/8 preceded the formation of Signal Battalion 77."
    ][n]);
    const pioneer=first?(early||year===1936&&n!==3?false:36+n):n===4?"Pioneer Company 3/79":89;
    return base(year,n+"pz",n,"panzer",{
      commander,higher:command+" · "+hq,tankBrigade:first?n:n===4?5:8,
      tanks:tankNumbers.map(r=>tank(year,r)),reg,battalions:2,
        ...(n===4&&year===1938?{supplementary:[1]}:{}),
      rifleLayout:numbered(reg,()=>first?["CMMGH","CMMGH"]:["MMMH","MMMH"]),
      rifleBrigade:first?n:false,rifle:first?n:false,cycleLayout:"CCCGH",
      art:early?"I/"+art:art,artKind:early?"battalion":"regiment",batteries:partial?1:2,
      heavy:n===2&&year===1938?"I/110":false,reconLayout:["BBCS","BBCS"],
      ...(year===1937?{reconBns:[recon,[0,9,7,2][n]]}:{recon}),
      at:year===1937&&n===3?false:first?n+36:n===4?49:53,atCompanies:n===5?2:3,
      pioneer,pioneerCompany:n===4,pioneerCompanies:n===5?2:3,
      signal:first?n+36:n===4?"Signal Company 1/79":"Signal Company 4/8",signalCompany:!first,
      source:lex("Panzerdivisionen/"+n+"PD"),source2:tessin(67),source3:tessin(199),source4:tessin(207),
      source5:tessin(early?172:n===5?179:n===4?177:173),source6:tessin(early?68:year===1938?74:70),
      source7:lex("Panzerregimenter/PR"+(year<1937?6:8)),source8:tessin(n===5?193:n===4?191:n===1?187:189),
      ...(early?{source9:lex("Panzerregimenter/PR2")}:year>=1937?{source9:tessin(205)}:{}),
      ...(n===5?{source10:"https://www.ordersofbattle.com/Units/GetBranchs?UniX=99"}:{}),
      note:details.join(" ")
    });
  }
  function light(year,n){
    const brigade=year===1937;
    const reg=[null,[4],[6,7],[8,9],[10,11]][n];
    const reconRegiment=brigade||n!==1;
    const layout=i=>i===4?["MMMH","MMMH","MMMH","CCCH"]:
      i===9?["MMMG","CCCG"]:i===8?["MMMG","MMMG"]:["MMMH","MMMH"];
    const reconLayout=brigade||n===3?["BBCS","BBCS"]:n===1?["BBCS"]:["CCCH",n===2?"BBBB":"BBB"];
    const title=brigade?"1st Light Brigade":undefined;
    return base(year,brigade?"1ltbrig":n+"lt",n,"mobileLight",{
      title,brigade,german:brigade?"1. leichte Brigade":n+". leichte Division",
      higher:brigade?"VI Corps · Wuppertal":n===4?"St. Pölten · Austria":"XV Motorized Corps · "+[null,"Wuppertal","Gera","Cottbus"][n],
      commander:[null,"Friedrich Wilhelm von Loeper","Georg Stumme","Adolf Kuntzen","Alfred Ritter von Hubicki"][n],
      reg,battalions:n===1?4:2,rifleLayout:numbered(reg,layout),regLabels:brigade?{4:"4th Rifle Regiment"}:{},
      ...(n===3?{noRegHQ:[8]}:{}),...(n===1?{regIG:"eightGuns"}:{}),
      tanks:[tank(year,[null,65,66,67,33][n],{independent:true,bns:1,light:3})],
      art:[null,76,78,80,102][n],batteries:2,recon:n+5,reconRegiment,reconLayout,
      at:[null,41,42,43,50][n],atCompanies:3,pioneer:[null,57,58,59,86][n],pioneerCompanies:n===4?3:2,
      signal:brigade?false:"Signal Company "+[null,"4/26","2/29","4/3","3/38"][n],signalCompany:!brigade,
      source:tessin(brigade?35:33),source2:tessin(66),source3:tessin(67),source4:tessin(199),source5:tessin(207),
      source6:tessin(74),source7:tessin(n===1?189:n===4?193:191),source8:tessin(n===4?177:175),
      source9:brigade?lex("leichteBrigaden/1leBrigade"):n===3?lex("KavSchutzenregimenter/KavSR9"):lex("leichte%20Panzerdivisionen/"+n+"leDiv"),
      note:brigade?"The Wuppertal brigade began forming on 12 October. Rifle Regiment 4 included a motorcycle battalion. Reconnaissance Regiment 6 brought together Battalions 6 and 8. Some support units took until spring 1938 to assemble.":
        [null,"The former light brigade expanded into a division. Its fourth rifle battalion remained part of Regiment 4 until April 1939. Reconnaissance Regiment 6 split, leaving Battalion 6 here and Battalion 8 with the 5th Panzer Division.",
          "The Gera division combined two motorized cavalry regiments with Tank Battalion 66. Reconnaissance Regiment 7 paired a motorcycle battalion with four armored car squadrons.",
          "Regiment 9 commanded both motorized cavalry regiments because Regiment 8 lacked a headquarters. Battalion II/9 rode motorcycles. Reconnaissance Regiment 8 had two battalions. The Czech tanks issued in 1939 do not appear here.",
          "The former Austrian Fast Division supplied the core of this division. Tank Battalion 33 came from the Austrian armored battalion at St. Pölten. Reconnaissance Regiment 9 completed its second battalion in October."][n]
    });
  }
  const weimar=base(1934,"weimar",3,"mobileLight",{
    title:"Weimar Light Division",german:"3. Kavallerie-Division (mot.) · leichte Division",
    higher:"Motorized Cavalry Corps · Weimar",commander:"Maximilian von Weichs",
    reg:[11,16,"Meiningen"],regLabels:{11:"Mounted Regiment Gera (motorized)",16:"Mounted Regiment Erfurt (motorized)",Meiningen:"Infantry Regiment Meiningen (motorized)"},
    battalions:2,rifleLayout:{11:["MMMG","MMMG"],16:["CCCG","CCCG"],Meiningen:["MMMG","MMMG"]},
    art:"Ohrdruf",artKind:"battalion",batteries:1,signal:"Signal Battalion Weimar",
    source:cavalry(3),source2:tessin(32),source3:tessin(66),source4:tessin(178),source5:tessin(210),
    note:"The 3rd Cavalry Division became a motorized experimental formation. The Army concealed its regiments under garrison names. Their personnel formed rifle and motorcycle units of the first three Panzer divisions in 1935. Company layouts illustrate those roles during conversion."
  });
  const firstTank=independent("1pzbrig",1,"panzer",1934,"1st Tank Brigade","Kraftfahrlehrstab 1","Motorized Cavalry Corps · Berlin",{
    tanks:[tank(1934,1,{title:"Motor Training Command Zossen"}),tank(1934,2,{title:"Motor Training Command Ohrdruf"})],
    source:tessin(35),source2:tessin(68),source3:tessin(196),source4:lex("Reiterregiment/RR12"),
    note:"The October strength table names the two training commands that concealed Tank Regiments 1 and 2. The Dresden mounted regiment later supplied the third. The companies illustrate training organization while the first Panzer I vehicles entered service."
  });
  const fourthTank=year=>independent("4pzbrig",4,"panzer",year,
    year===1937?"4th Panzer Brigade (forming)":"4th Panzer Brigade","4. Panzer-Brigade",
    year===1937?"V Corps · Ohrdruf and Zossen":"V Corps · Stuttgart",{
      commander:year===1938?"Werner Kempf":undefined,
      tanks:[tank(year,7),tank(year,8)],source:tessin(199),source2:lex("PanzerBrig/PzBrig4"),
      source3:lex("Panzerregimenter/PR7"),source4:lex("Panzerregimenter/PR8"),
      note:year===1937?"Tessin groups Regiments 7 and 8 under the future 4th Panzer Brigade in the October station table. The brigade staff itself formed in November 1938. The regiments still trained at Ohrdruf and Zossen.":
        "The independent brigade staff formed at Stuttgart on 10 November for Panzer Regiments 7 and 8. They had moved to Vaihingen and Böblingen."
    });
  const sixthTank=independent("6pzbrig",6,"panzer",1938,"6th Panzer Brigade","6. Panzer-Brigade","VI Corps · Paderborn",{
    tanks:[tank(1938,11,{light:3}),tank(1938,25,{bns:1,light:2}),tank(1938,23,{bns:1,independent:true,title:"Panzer Battalion I/23",bnNames:["I/23"]})],
    source:tessin(36),source2:tessin(199),source3:lex("PanzerBrig/PzBrig6"),
    source4:lex("Panzerregimenter/PR11"),source5:lex("Panzerregimenter/PR25"),
    note:"This independent brigade formed on 10 November. Regiment 11 started with six companies. Regiment 25 had only its first battalion. Tessin also lists I/23 alongside Regiment 25. The company diagrams reflect the initial establishments."
  });
  window.DEPrewarMobile={
    1933:[1,2,3].map(reichswehr),
    1934:[reorganization(1934,1),reorganization(1934,2),insterburg(1934),
      mounted(1934,"6reiter",6,[17,18],()=>"RRRRR",{
        title:"6th Mounted Brigade",german:"Kavallerie-Kommando Bamberg",brigade:true,
        higher:"Cavalry Corps · Bamberg",regLabels:{17:"Mounted Regiment Bamberg",18:"Mounted Regiment Cannstatt"},
        source:tessin(34),source2:tessin(156),source3:tessin(35),
        note:"The two southern regiments came from the 3rd Cavalry Division. The brigade disappeared in 1935 and the regiments passed to their district commands."
      }),weimar,firstTank,motorCombat(1),motorCombat(2)],
    1935:[reorganization(1935,1),reorganization(1935,2),insterburg(1935),
      ...[1,2,3].map(i=>panzer(1935,i)),reconnaissance(1935)],
    1936:[insterburg(1936),...[1,2,3].map(i=>panzer(1936,i)),reconnaissance(1936)],
    1937:[insterburg(1937),...[1,2,3].map(i=>panzer(1937,i)),fourthTank(1937),light(1937,1)],
    1938:[insterburg(1938),...[1,2,3,4,5].map(i=>panzer(1938,i)),fourthTank(1938),sixthTank,
      ...[1,2,3,4].map(i=>light(1938,i))]
  };
})();
