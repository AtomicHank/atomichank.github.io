"use strict";
(()=>{
  const {R,G}=window.Century;
  const east=["316th Rifle Division · original formation","https://en.wikipedia.org/wiki/316th_Rifle_Division"];
  const battery=["857th Artillery Regiment · mobilisation","https://journals.rudn.ru/russian-history/article/view/45114/en_US"];
  const order=["Panfilov’s orders at Alma-Ata","https://kaznpu.kz/docs/_2018__1.pdf#page=238"];
  const handbook=["British War Office · Handbook of the Russian Army, 1914 · Turkistan district","https://djvu.online/file/JRHw6pduTwLNk"];
  const horse=["E. Drig · Red Army cavalry and national formations, 1924–35","https://unialm.com/pages/articles/drigef_019.html"];
  const history=["Michael Holm · 68th Motor Rifle Division · dated organisations and garrisons","https://ww2.dk/new/army/msd/68msd.htm"];
  const joint=["Stimson Center · the joint Central Asian battalion and the 1997 exercise","https://www.stimson.org/wp-content/files/CBMHandbook3-1998-kangas.pdf#page=2"];
  R("empire",1914,"6","6th Turkestan Rifle Brigade","inf","brigade","Semirechye",
    "The 20th kept detachments at Pishpek and Naryn, shown separately under Kyrgyzstan. Verny stood in present-day Almaty.",[handbook],[
      G("Rifle regiments",["inf|reg|20|20th Turkestan Rifles|Verny|2|4","inf|reg|21|21st Turkestan Rifles|Dzharkent|2|4","inf|reg|22|22nd Turkestan Rifles|Kopal|2|4"]),
      G("6th Rifle Artillery Group",["art|co|F|Field battery","art|co|M|Mountain battery"],"art")
    ]);
  R("red-army",1931,"K","Separate Kazakh Cavalry Regiment","cav","reg","Alma-Ata",
    "In January the Kazakh cavalry detachment expanded into a separate regiment under the military commissariat of the Kazakh autonomous republic.",[horse],[
      G("National cavalry",["cav|reg|K|Kazakh Cavalry Regiment"],"cav")
    ]);
  R("world-war-ii",1941,"316","316th Rifle Division · Panfilov","inf","division","Alma-Ata and Frunze",
    "Reservists came from the Kazakh and Kirghiz republics. These are the original regiments before the division became the 8th Guards at Moscow.",[east,battery,order],[
      G("Rifle regiments",["inf|reg|1073|1073rd Rifle Regiment","inf|reg|1075|1075th Rifle Regiment","inf|reg|1077|1077th Rifle Regiment"]),
      G("Divisional artillery",["art|reg|857|857th Artillery Regiment"],"art")
    ],"Summer 1941");
  R("cold-war",1970,"68","68th Motor Rifle Division","mech","division","Sary-Ozek",
    "The 186th still served with the 68th. The 517th had replaced the 187th during the division’s move east from the Volgograd area.",[history],[
      G("Regiments",["mech|reg|186|186th Motor Rifle Regiment|Burunday",
        "mech|reg|188|188th Motor Rifle Regiment|Panfilov",
        "mech|reg|517|517th Motor Rifle Regiment|Taldy Kurgan",
        "armor|reg|310|310th Tank Regiment|Sary Ozek",
        "art|reg|343|343rd Artillery Regiment|Sary Ozek",
        "aa|reg|1164|1164th Air Defence Artillery Regiment|Ili"],"mech"),
      G("Divisional troops",["support|list|28|28th Missile Battalion|Sary Ozek",
        "recon|bn|106|106th Reconnaissance Battalion|Burunday",
        "pioneer|bn|227|227th Engineer Battalion|Sary Ozek",
        "signal|bn|549|549th Signal Battalion|Sary Ozek",
        "support|list|–|Chemical Defence Company|Sary Ozek",
        "support|list|4|4th Maintenance and Recovery Battalion|Sary Ozek",
        "medical|bn|8|8th Medical Battalion|Sary Ozek",
        "train|bn|52|52nd Motor Transport Battalion|Sary Ozek"],"support")
    ]);
  R("late-cold-war",1980,"68","68th Motor Rifle Division","mech","division","Sary-Ozek",
    "The 186th crossed into Afghanistan in January. The new 385th replaced it in the parent division.",[history],[
      G("Regiments",["mech|reg|188|188th Motor Rifle Regiment|Panfilov",
        "mech|reg|385|385th Motor Rifle Regiment|Burunday",
        "mech|reg|517|517th Motor Rifle Regiment|Taldy Kurgan",
        "armor|reg|310|310th Tank Regiment|Sary Ozek",
        "art|reg|343|343rd Artillery Regiment|Sary Ozek",
        "aa|reg|1164|1164th Air Defence Missile Regiment|Sary Ozek"],"mech"),
      G("Divisional troops",["support|list|28|28th Missile Battalion|Sary Ozek",
        "at|bn|–|Anti-Tank Artillery Battalion|Sary Ozek",
        "recon|bn|106|106th Reconnaissance Battalion|Burunday",
        "pioneer|bn|227|227th Engineer Battalion|Sary Ozek",
        "signal|bn|549|549th Signal Battalion|Sary Ozek",
        "support|list|81|81st Chemical Defence Battalion|Sary Ozek",
        "support|list|4|4th Maintenance and Recovery Battalion|Sary Ozek",
        "medical|bn|8|8th Medical Battalion|Sary Ozek",
        "train|bn|395|395th Supply Battalion|Sary Ozek"],"support")
    ]);
  R("late-cold-war",1988,"68","68th Motor Rifle Division","mech","division","Sary-Ozek",
    "Panfilov and Sary-Ozek housed key elements. The air defence regiment had converted from guns to missiles.",[history],[
      G("Regiments",["mech|reg|188|188th Motor Rifle Regiment|Panfilov",
        "mech|reg|385|385th Motor Rifle Regiment|Burunday",
        "mech|reg|517|517th Motor Rifle Regiment|Taldy Kurgan",
        "armor|reg|310|310th Tank Regiment|Sary Ozek",
        "art|reg|343|343rd Artillery Regiment|Sary Ozek",
        "aa|reg|1164|1164th Air Defence Missile Regiment|Sary Ozek"],"mech"),
      G("Divisional troops",["support|list|28|28th Missile Battalion|Sary Ozek",
        "at|bn|–|Anti-Tank Artillery Battalion|Sary Ozek",
        "recon|bn|106|106th Reconnaissance Battalion|Panfilov",
        "pioneer|bn|227|227th Engineer Battalion|Sary Ozek",
        "signal|bn|549|549th Signal Battalion|Sary Ozek",
        "support|list|81|81st Chemical Defence Battalion|Sary Ozek",
        "support|list|4|4th Maintenance and Recovery Battalion|Sary Ozek",
        "medical|bn|8|8th Medical Battalion|Sary Ozek",
        "train|bn|395|395th Supply Battalion|Sary Ozek"],"support")
    ]);
  R("independence",1992,"68","68th Motor Rifle Division · handover","mech","division","Sary-Ozek",
    "The division passed to Kazakhstan on 7 May 1992. The three rifle regiments below trace the former Soviet formation. Company charts illustrate the inherited organisation. The transfer notice gives no new strength return.",[history],[
      G("Regimental lineages",["mech|reg|188|188th Motor Rifle Regiment","mech|reg|385|385th Motor Rifle Regiment","mech|reg|517|517th Motor Rifle Regiment"],"mech")
    ],"7 May 1992");
  R("independence",1997,"CB","CENTRASBAT · Kazakhstan","inf","bn","Southern Kazakhstan",
    "Kazakhstan, Kyrgyzstan and Uzbekistan supplied one combat company each. The battalion total of 530 included support personnel. Only the local contingent expands here.",[joint],[
      G("Joint battalion",["inf|co|KZ|Kazakhstan · combat company","inf|list|KG|Kyrgyzstan · combat company","inf|list|UZ|Uzbekistan · combat company","support|list|S|Shared support elements"])
    ],"CENTRASBAT 97");

  const source=(name,file)=>["Michael Holm · "+name,"https://www.ww2.dk/new/"+file+".htm"];
  const west=source("17th Army Corps","army/corps/17ak"),eastCorps=source("1st Army Corps and 32nd Army","army/armies/32oa");
  const district=source("Central Asian Military District","army/gkv/savo");
  const otar=source("80th Guards Training Division","army/msd/80gvmsd");
  const karaganda=source("203rd Motor Rifle Division","army/msd/203msd");
  const ayaguz=source("78th Tank Division","army/td/78td");
  const altai=source("155th Motor Rifle Division","army/msd/155msd");
  const semipalatinsk=source("71st Motor Rifle Division","army/msd/71msd");
  const fort=source("10th Fortified Area","army/other/10ur");
  const air=source("73rd Air Army","air%20force/army/73va");
  const reserve=source("269th Motor Rifle Division","army/msd/269msd");
  const guns=source("64th Artillery Division","army/arty/64ad");
  const period=y=>y<1980?"cold-war":"late-cold-war";
  // A dash stands for an unreported number. The station is independent of the parent HQ.
  const ordinal=n=>n+([11,12,13].includes(n%100)?"th":({1:"st",2:"nd",3:"rd"}[n%10]||"th"));
  function division(y,n,title,station,note,ref,build){
    const regiments=[],troops=[];
    const training=n===80||n===210;
    function unit(kind,number,name,base,guards=false,level="bn"){
      const row={kind,level,short:number||"–",note:base||station,
        title:(number?ordinal(number)+" ":"")+(guards?"Guards ":"")+(training?"Training ":"")+name};
      (level==="reg"?regiments:troops).push(row);
    }
    const regiment=(kind,num,base,guards=false,missiles=false)=>unit(kind,num,
      {mech:"Motor Rifle",armor:"Tank",art:"Artillery",aa:missiles?"Air Defence Missile":"Air Defence Artillery"}[kind]+" Regiment",
      base,guards,"reg");
    build(regiment,unit);
    R(period(y),y,n,title,n===78?"armor":"mech","division",station,note,[ref],[
      G(training?"Training regiments":"Regiments",regiments,n===78?"armor":"mech"),
      G(training?"Training and support units":"Divisional troops",troops,"support")
    ]);
  }
  for(const y of [1957,1970,1980,1988]){
    const first=y===1957,late=y>=1980;
    division(y,first?102:203,first?"102nd Motor Rifle Division":"203rd Motor Rifle Division",first?"Semipalatinsk":"Karaganda",
      first?"The 30th Rifle Division became the 102nd on 25 June. In 1958 its headquarters moved to Chardzhou in the Turkmen republic.":
      y===1970?"The 203rd returned to Kazakhstan in 1969. The 54th Guards had exchanged places with the 66th Motor Rifle Regiment in 1959.":
      y===1980?"The cadre division kept three regiments in Temirtau and the tank regiment in Saran. A supply battalion succeeded the motor transport battalion.":
      "This was a low-strength cadre formation. In November 1989 it became the 5204th Weapons and Equipment Storage Base.",karaganda,(reg,unit)=>{
        const tem=first?null:"Temirtau",saran=first?null:"Saran";
        reg("mech",31);reg("mech",53);reg("mech",first?66:54,tem,!first);
        reg("armor",333,saran);reg("art",449,tem);reg("aa",null,tem);
        if(!first)unit("support",970,"Missile Battalion",tem,false,"list");
        if(late)unit("at",null,"Anti-Tank Artillery Battalion");
        unit("recon",null,"Reconnaissance Battalion");
        unit("pioneer",337,first?"Sapper Battalion":"Engineer Battalion",saran);
        unit("signal",582,"Signal Battalion");
        unit("support",null,"Chemical Defence Company",null,false,"list");
        if(!first)unit("support",null,"Maintenance and Recovery Battalion",null,false,"list");
        unit("medical",null,"Medical Battalion");
        unit("train",null,late?"Supply Battalion":"Motor Transport Battalion");
      });
  }
  for(const y of [1970,1980,1988]){
    const late=y>=1980,end=y===1988;
    division(y,end?210:80,end?"210th Guards District Training Centre":"80th Guards Training Motor Rifle Division","Otar",
      end?"The district redesignated the 80th Guards on 14 September 1987. The training regiments retained their numbers.":
      late?"The 80th trained conscripts at Otar. Its anti-tank battalion had joined in November 1972. The charts illustrate the branches taught here.":
      "The 90th Guards took on training in 1962 and became the 80th Guards in 1965. The 66th trained alongside two Guards motor rifle regiments.",otar,(reg,unit)=>{
        reg("mech",55,null,true);reg("mech",66);reg("mech",372,null,true);
        reg("armor",127,null,true);reg("art",171,null,true);reg("aa",1289);
        unit("support",null,"Missile Battalion",null,false,"list");
        if(late)unit("at",null,"Anti-Tank Artillery Battalion");
        unit("recon",5,"Reconnaissance Battalion");
        unit("pioneer",90,"Engineer Battalion",null,true);unit("signal",112,"Signal Battalion",null,true);
        unit("support",null,late?"Chemical Defence Battalion":"Chemical Defence Company",null,false,"list");
        unit("support",480,"Maintenance and Recovery Battalion",null,false,"list");
        unit("medical",589,"Medical Battalion");unit("train",725,"Motor Transport Battalion");
      });
    division(y,78,"78th Tank Division","Ayaguz",
      end?"The 1988 equipment entry identifies T-62 tanks and BMP-1 infantry fighting vehicles. The 1144th had converted from guns to missiles.":
      late?"The 564th Chemical Defence Battalion had replaced the earlier company. The 1052nd Supply Battalion took over transport duties.":
      "After the April move from Ashkhabad, the 369th Guards replaced the 374th at Uch-Aral. This chart follows the dated transfer note. The annual list still shows the outgoing 374th, which also appears in the 155th.",ayaguz,(reg,unit)=>{
        reg("armor",143,"Aktogay");reg("armor",156);reg("armor",180);
        reg("mech",369,"Uch-Aral",true);reg("art",1062,"Uch-Aral");reg("aa",1144,"Aktogay",false,end);
        unit("support",345,"Missile Battalion",null,false,"list");
        unit("recon",85,"Reconnaissance Battalion");unit("pioneer",103,"Engineer Battalion");unit("signal",194,"Signal Battalion");
        unit("support",late?564:null,late?"Chemical Defence Battalion":"Chemical Defence Company",null,false,"list");
        unit("support",null,"Maintenance and Recovery Battalion",null,false,"list");
        unit("medical",null,"Medical Battalion","Aktogay");
        unit("train",late?1052:null,late?"Supply Battalion":"Motor Transport Battalion");
      });
    division(y,155,"155th Motor Rifle Division",end?"Ust-Kamenogorsk":"Semipalatinsk",
      end?"The division moved east in 1984 when it provided units for the 71st. The 481st operated SA-8 systems before moving to East Germany in June 1989.":
      late?"The 481st had converted to missiles. The division now included a separate anti-tank artillery battalion.":
      "The division formed in April. Its 374th Motor Rifle Regiment came from the 78th Tank Division.",altai,(reg,unit)=>{
        reg("mech",374);reg("mech",511);reg("mech",515);
        reg("armor",480);reg("art",931);reg("aa",481,null,false,late);
        unit("support",395,"Missile Battalion",null,false,"list");
        if(late)unit("at",null,"Anti-Tank Artillery Battalion");
        unit("recon",129,"Reconnaissance Battalion");unit("pioneer",1030,"Engineer Battalion");unit("signal",1069,"Signal Battalion");
        unit("support",636,"Chemical Defence Company",null,false,"list");
        unit("support",null,"Maintenance and Recovery Battalion",null,false,"list");
        unit("medical",148,"Medical Battalion");unit("train",null,late?"Supply Battalion":"Motor Transport Battalion");
      });
  }
  division(1988,71,"71st Motor Rifle Division","Semipalatinsk",
    "The 71st formed from elements of the 155th in 1984. The return identifies only one motor rifle regiment by number. The division became the 5202nd Weapons and Equipment Storage Base on 1 October 1989.",semipalatinsk,(reg,unit)=>{
      reg("mech",774);reg("mech",null);reg("mech",null);reg("armor",620);reg("art",null);reg("aa",null);
      unit("support",null,"Missile Battalion",null,false,"list");unit("at",null,"Anti-Tank Artillery Battalion");
      unit("recon",236,"Reconnaissance Battalion");unit("pioneer",null,"Engineer Battalion");unit("signal",null,"Signal Battalion");
      unit("support",null,"Chemical Defence Company",null,false,"list");
      unit("support",null,"Maintenance and Recovery Battalion",null,false,"list");
      unit("medical",148,"Medical Battalion");unit("train",null,"Supply Battalion");
    });
  const book=pages=>["V. I. Feskov et al. · Soviet Armed Forces after World War II, part 1, Ground Forces (Tomsk, 2013), "+pages,""];
  const districtBook=book("pp. 551–554, tables 28.1 and 28.1.1");
  R("cold-war",1947,"6","6th Independent Cavalry Division","cav","division","Alma-Ata",
    "The former 39th Cavalry Division arrived from Iran. Its three mounted regiments had previously carried the numbers 165, 167 and 169. Squadron strengths are illustrative.",[book("pp. 233 and 537, tables 5.7.1–2")],[
      G("Mounted regiments",["cav|reg|13|13th Cavalry Regiment|Former 165th|0","cav|reg|14|14th Cavalry Regiment|Former 167th|0","cav|reg|15|15th Cavalry Regiment|Former 169th|0"],"cav"),
      G("Divisional armour",["armor|list|121|121st Tank Regiment"],"armor")
    ]);
  R("cold-war",1947,"T","Turkestan Military District · new arrivals","command","list","Karaganda and Alma-Ata",
    "Two formations reached Kazakhstan in 1947. The rifle brigade came from Kansk and the cavalry division from Iran.",[book("p. 537")],[
      G("Garrisons",["inf|list|33|33rd Independent Rifle Brigade|Karaganda · former 203rd Rifle Division","cav|list|6|6th Independent Cavalry Division|Alma-Ata"],"command")
    ]);
  for(const y of [1962,1970,1980,1990]){
    const late=y>=1980;
    R(period(y),y,"73",y===1980?"Air Forces of the Central Asian Military District":"73rd Air Army","airforce","army","Alma-Ata",
      "Only units based in Kazakhstan appear here. The air army took the district name in May 1980 and recovered its number in May 1988.",[air],[
        ...(y===1962?[]:[G("Flying formations",[
          y===1990?"airforce|list|10|10th Aviation Training Centre|Ucharal":
          "airforce|list|10|10th "+(late?"Fighter":"Mixed")+" Aviation Division|Ucharal",
          "airforce|list|24|24th "+(late?"Fighter-Bomber":"Mixed")+" Aviation Division|Taldy-Kurgan",
          ...(y===1990?["airforce|list|905|905th Fighter Aviation Regiment|Taldy-Kurgan"]:[])
        ],"airforce")]),
        G("Independent units",[
          ...(y===1962?[]:["airforce|list|39|39th Reconnaissance Aviation Regiment|Balkhash"]),
          "airforce|list|381|381st Reconnaissance Aviation Regiment|Chimkent",
          "airforce|list|218|218th Mixed Aviation Squadron|Alma-Ata",
          "signal|list|87|87th Communications and Automated Control Regiment|Alma-Ata"
        ],"airforce")
      ]);
  }
  for(const y of [1970,1980,1988]){
    const end=y===1988;
    const districtUnits=[
      end?"mech|list|210|210th Guards District Training Centre|Otar":"mech|list|80|80th Guards Training Motor Rifle Division|Otar",
      ...(y===1980?["mech|list|269|269th Motor Rifle Division|Otar · mobilisation"]:[]),
      ...(end?["art|list|64|64th Artillery Division|Mobilisation","airborne|list|57|57th Air Assault Brigade|Aktogay",
        "support|list|126|126th Missile Brigade|Sary-Ozek","art|list|400|400th Gun Artillery Brigade|Aktyubinsk",
        "at|list|401|401st Anti-Tank Artillery Brigade|Dzhambul","pioneer|list|111|111th Engineer Brigade|Kapchagai",
        "pioneer|bn|2030|2030th Field Water Supply Battalion|Kapchagai","signal|list|5|5th Signal Brigade|Alma-Ata",
        "signal|list|107|107th Signal Brigade|Burunday","signal|list|108|108th Signal Brigade|Taldy-Kurgan",
        "support|list|12|12th Chemical Defence Brigade|Burunday"]:[]),
      "airforce|list|73|"+(y===1980?"Air Forces of the Central Asian Military District":"73rd Air Army")+"|Alma-Ata"
    ];
    R(period(y),y,"CA","Central Asian Military District","command","list","Alma-Ata",
      "The district controlled forces across three Soviet republics. Both corps had troops in Kazakhstan. "+
      (end?"This view follows the March return to corps status and the May air army redesignation. Selected district troops come from Feskov’s late-1980s table.":"Open either corps for its divisions and independent units."),
      [district,...(end?[districtBook]:[])],[
        G("Corps headquarters",["command|list|1|1st Army Corps|Semipalatinsk","command|list|17|17th Army Corps|Frunze"],"command"),
        G("District troops and aviation",districtUnits,"command")
      ]);
    R(period(y),y,"1","1st Army Corps","command","corps","Semipalatinsk",
      end?"The 32nd Combined Arms Army reverted to corps status on 1 March. Army support units follow the late-1980s return. The main formations link to their own charts.":
      "This corps moved to Semipalatinsk from Ashkhabad in 1970. It became the 32nd Combined Arms Army on 24 September 1981.",[eastCorps,...(end?[districtBook]:[])],[
        G("Divisions and fortified area",["armor|list|78|78th Tank Division|Ayaguz",
          ...(end?["mech|list|71|71st Motor Rifle Division|Semipalatinsk"]:[]),
          "mech|list|155|155th Motor Rifle Division|"+(end?"Ust-Kamenogorsk":"Semipalatinsk"),
          "mech|list|203|203rd Motor Rifle Division|Karaganda","mg|list|10|10th Fortified Area|Chundza"],"command"),
        ...(end?[G("Corps troops · Semipalatinsk",["air|list|27|27th Helicopter Squadron","support|list|44|44th Missile Brigade",
          "art|reg|645|645th Gun Artillery Regiment","pioneer|bn|750|750th Engineer Battalion","signal|reg|210|210th Signal Regiment",
          "aa|list|2101|2101st Air Defence Radar Battalion","train|list|77|77th Supply Brigade"],"support"),
          G("Other corps garrisons",["recon|list|165|165th Special Forces Company|Ayaguz","aa|list|272|272nd Air Defence Missile Brigade|Ayaguz",
            "art|list|962|962nd Rocket Artillery Regiment|Ayaguz","pioneer|bn|634|634th Road and Bridge Battalion|Talgar",
            "air|list|450|450th Helicopter Regiment|Uch-Aral"],"support")]:[])
      ]);
    R(period(y),y,"17","17th Army Corps","command","corps","Frunze · Kirghiz SSR",
      "The 68th Division and the 30th Regiment were based in Kazakhstan. The rest of the corps appears for context.",[west],[
        G("Kazakh SSR",["mech|list|68|68th Motor Rifle Division|Sary-Ozek","mech|reg|30|30th Independent Motor Rifle Regiment|Kurday"],"mech"),
        G("Other republics",["mech|list|8|8th Guards Motor Rifle Division|Frunze",
          y===1970?"mech|list|201|201st Motor Rifle Division|Dushanbe":"mech|list|134|134th Motor Rifle Division|Dushanbe",
          end?"mech|list|68|68th Independent Motor Rifle Brigade|Osh":y===1970?"mech|list|860|860th Independent Motor Rifle Regiment|Osh":"mech|list|32|32nd Independent Motor Rifle Regiment|Osh"],"mech")
      ]);
    R(period(y),y,"10","10th Fortified Area","mg","list","Chundza",
      "The area command spanned two republics. Its five independent machine-gun artillery battalions occupied separate garrisons. Company breakdowns are unknown.",[fort],[
        G("Kazakh SSR",["mg|list|1637|1637th Machine-Gun Artillery Battalion|Chundza","mg|list|1638|1638th Machine-Gun Artillery Battalion|Zaisan"],"mg"),
        G("Kirghiz SSR",["mg|list|86|86th Machine-Gun Artillery Battalion|Gulcha","mg|list|94|94th Machine-Gun Artillery Battalion|Naryn","mg|list|1526|1526th Machine-Gun Artillery Battalion|Przhevalsk"],"mg")
      ]);
  }
  R("cold-war",1976,"22","22nd Special Forces Brigade","recon","brigade","Kapchagai",
    "The brigade formed on 24 July. The early roster identifies two battalions without company returns. The units that later served in Afghanistan belong to a different roster.",[source("22nd Special Forces Brigade","army/gru/22obrsn")],[
      G("Original battalions",["recon|list|1|1st Battalion","recon|list|2|2nd Battalion"],"recon")
    ]);
  for(const [year,num] of [[1980,57],[1990,57],[1991,35]]){
    const original=year===1980,guards=num===35;
    R(period(year),year,num,guards?"35th Guards Airborne Brigade":original?"57th Air Assault Brigade":"57th Airborne Brigade",
      "airborne","brigade",guards?"Kapchagai":"Aktogay",
      guards?"The brigade moved from Cottbus in April 1991. The last published organisation before that move is the 1990 table. Kazakhstan took it over in January 1992.":
      original?"The brigade formed in October 1979. Its June 1980 return counted 55 BMDs, eight ZU-23s, six BM-21s, twenty D-30 howitzers and 23 heavy mortars. The totals cover the entire brigade. The 4th Battalion’s vehicle silhouette represents a tracked carrier.":
      "The brigade transferred to the airborne forces on 1 June. The 1990 table lists three foot battalions and a single air defence battery. The brigade disbanded in May 1991.",
      [guards?source("35th Guards Airborne Brigade","vdv/35gvodshbr"):source("57th Air Assault Brigade","vdv/57odshbr")],[
        G("Airborne battalions",["airborne|bn|1|1st Airborne Battalion|On foot","airborne|bn|2|2nd Airborne Battalion|On foot",
          "airborne|bn|3|3rd Airborne Battalion|On foot",...(original?["mech|bn|4|4th Air Assault Battalion|Vehicle mounted"]:[])],"airborne"),
        G("Fire support",["art|bn|A|Artillery Battalion",original?"aa|bn|AD|Air Defence Artillery Battalion":"aa|co|AD|Air Defence Artillery Battery"],"art")
      ]);
  }
  R("late-cold-war",1987,"269","269th Motor Rifle Division · mobilisation","mech","division","Otar",
    "The 80th Guards held the equipment for this mobilisation division from 1978 to 1987. A small number of officers had wartime assignments. These were planned units with no standing companies.",[reserve],[
      G("Planned regiments",["mech|list|–|Motor rifle regiments|Three planned","armor|list|–|Tank regiment","art|list|–|Artillery regiment","aa|list|–|Air defence artillery regiment"],"mech"),
      G("Planned divisional troops",["support|list|–|Missile battalion","at|list|–|Anti-tank battalion","recon|list|–|Reconnaissance battalion",
        "pioneer|list|–|Engineer battalion","signal|list|–|Signal battalion","support|list|–|Chemical defence company",
        "support|list|–|Maintenance and recovery battalion","medical|list|–|Medical battalion","train|list|–|Supply battalion"],"support")
    ]);
  R("late-cold-war",1988,"64","64th Artillery Division · mobilisation","art","division","Central Asian Military District",
    "The district list retains the division title. The unit history records a change to a territorial training centre in 1987 and a storage base in 1989. The sources differ on its station. No manned batteries are inferred.",[district,guns,districtBook],[
      G("Mobilisation brigades",["art|list|–|Howitzer brigade","heavy|list|–|Gun artillery brigade","art|list|–|Rocket artillery brigade"],"art")
    ]);
  for(const [num,station,system,vehicles,missiles,transports,training] of [[44,"Semipalatinsk","SS-23",12,22,12,4],[126,"Sary-Ozek","SS-12",15,36,3,16]]){
    R("late-cold-war",1987,num,ordinal(num)+" Missile Brigade","support","brigade",station,
      "The December inventory lists "+vehicles+" launchers, "+missiles+" "+system+" missiles, "+transports+" missile transporters and "+training+" training missiles. The source gives brigade totals only.",
      [source(ordinal(num)+" Missile Brigade · INF data exchange","army/rbr/"+num+"rbr")],[
        G("Brigade organisation",["support|list|–|Missile battalions|Three independent battalions","support|list|T|Technical Battalion"],"support")
      ],"December 1987");
  }

  // FM 100-2-3 distinguishes tank regiments in tank and motor rifle divisions.
  // The garrison lists alone do not identify carrier variants for every regiment.
  const manual=["US Army · FM 100-2-3 (June 1991), chapter 4 · motor rifle and tank regiments",
    "https://irp.fas.org/doddir/army/fm100-2-3.pdf#page=44"];
  function regimentTable(tankRegiment,tankDivision){
    const battalions=[],attached=[];
    const tank=tankDivision?"t55":"challenger",crew=tankDivision?4:3;
    const people=(kind,left,name,strength,note)=>({kind,left,name,
      roll:[[name,strength,"soldier"]],companyRoll:!["HQ","CP","CH"].includes(left),
      note:strength+" personnel. "+note});
    function tankUnit(i){
      const size=tankRegiment?3:4,count=1+3*size;
      const children=[{kind:"hq",left:"HQ",name:"Battalion command and service platoon",vehicle:tank,crew,
        commandTank:true,servicePersonnel:42,note:"One command tank. Battalion headquarters and the headquarters and service platoon total "+(42+crew)+" people, including the crew."}];
      for(let j=1;j<=3;j++)children.push({kind:"armor",left:3*(i-1)+j,name:"Tank Company "+(3*(i-1)+j),
        vehicle:tank,platoons:3,tanks:[size,size,size],crew,
        note:count+" tanks and "+count*crew+" crew. One command tank and three platoons of "+size+"."});
      return {kind:"armor",left:i,name:ordinal(i)+" Tank Battalion",children};
    }
    function rifleUnit(i){
      const children=[{kind:"hq",left:"HQ",name:"Battalion headquarters and supporting elements",
        roll:[["Battalion headquarters",12,"soldier"],["Air defence and grenade launchers",35,"soldier"],
          ["Signals and supply",34,"soldier"],["Workshop and aid station",11,"soldier"]],
        note:"Headquarters 12, air defence 13, grenade launchers 22, signals 14, supply 20, workshop 7 and medical aid 4."}];
      for(let j=1;j<=3;j++)children.push({kind:"mech",left:3*(i-1)+j,name:"Motor Rifle Company "+(3*(i-1)+j),
        hqVehicle:"bmp",crew:6,carrier:"ifv",platoons:3,groups:3,command:2,sizes:[9,9,9],machineGunPlatoon:true,
        note:"110 personnel and 12 BMPs. Six at headquarters, three rifle platoons of 29 and a machine-gun platoon of 17. All vehicle crews count toward these totals."});
      children.push({kind:"mortar",left:"M",name:"Mortar Battery",weapon:"sovietMortar",platoons:2,hq:25,crew:6,strength:4,platoonLeader:true,
        note:"75 personnel. The battery and headquarters platoon account for 25. Each firing platoon has a leader and four six-person mortar squads."});
      return {kind:"mech",left:i,name:ordinal(i)+" Motor Rifle Battalion",children};
    }
    for(let i=1;i<=(tankRegiment?3:1);i++)battalions.push(tankUnit(i));
    if(!tankRegiment||tankDivision){
      const rifles=Array.from({length:tankRegiment?1:3},(_,i)=>rifleUnit(i+1));
      if(tankRegiment)battalions.push(...rifles);
      else battalions.unshift(...rifles);
    }
    battalions.push({kind:"art",left:"A",name:"122 mm Howitzer Battalion",children:[
      {kind:"hq",left:"HQ",name:"Headquarters and support",roll:[["Battalion headquarters",10,"soldier"],
        ["Headquarters platoon",20,"soldier"],["Supply and maintenance",25,"soldier"]],
        note:"These three elements support the battalion’s 18 self-propelled howitzers."},
      ...[1,2,3].map(i=>({kind:"art",left:i,name:"Howitzer Battery "+i,platoons:2,hq:25,weapon:"sp122",strength:3,crew:5,
        note:"55 personnel and six 2S1 howitzers. Two platoons each have three guns. The division of personnel between headquarters and the guns is illustrative."}))
    ]});
    attached.push({kind:"hq",left:"HQ",name:"Regimental headquarters",commandTank:true,vehicle:tank,crew,servicePersonnel:62,
      note:"Headquarters includes one command tank. The remaining staff appear together."});
    const add=(...args)=>attached.push(people(...args));
    add("aa","AD","Air Defence Battery",60,"Combined missile and gun battery.");
    if(!tankRegiment)add("at","AT","Anti-Tank Missile Battery",40,"The motor rifle regiment has its own anti-tank battery.");
    add("recon","R","Reconnaissance Company",55,"Regimental reconnaissance.");
    add("pioneer","E","Engineer Company",tankRegiment?70:60,"Regimental engineers.");
    add("signal","S","Signal Company",50,"Regimental communications.");
    add("support","CH","Chemical Protection Platoon",24,"Regimental chemical defence.");
    add("train","T","Supply Company",90,"Regimental materiel supply.");
    add("support","M","Maintenance Company",70,"Regimental repair and recovery.");
    add("medical","CP","Regimental Medical Point",34,"Regimental medical personnel.");
    return {attached,battalions};
  }
  for(const d of window.Century.data){
    if(d.year!==1988||!["68","71","78","155","203"].includes(d.number))continue;
    const tankDivision=d.number==="78";
    d.sources.push(manual);
    d.notes.push("The 1988 roster identifies the regiments. Their company charts use the late Soviet BMP and tank tables in FM 100-2-3. These are full establishments. Actual manning and equipment varied, especially in cadre units.",
      tankDivision?"The 78th used T-62s. A T-55 profile stands in for the four-man T-62. Each tank regiment includes a motor rifle battalion.":
        "A BMP-equipped regiment and three-man tank crews illustrate the tables where the local vehicle mix is unknown. A motor rifle division’s tank regiment has no organic rifle battalion in this table.");
    for(const g of d.groups)for(const u of g.units){
      if(u.level==="reg"&&["armor","mech"].includes(u.kind))u.establishment=regimentTable(u.kind==="armor",tankDivision);
    }
  }

  R("empire",1907,"2","2nd West Siberian Rifle Battalion","inf","bn","Dzharkent · Turkestan Military District",
    "Stationed at Dzharkent from 1901, the battalion formed a machine-gun detachment in January 1907. The detachment is shown separately at its recorded echelon. The rifle company pattern is illustrative.",
    [["Regiment.ru · formation record of the 20th Turkestan Rifle Regiment","https://antologifo.narod.ru/pages/list2/histore/ist20TrStP.htm"]],[
      G("Garrison",[
        {kind:"inf",level:"bn",short:"2",title:"2nd West Siberian Rifle Battalion",subunits:[{kind:"inf",short:"1",title:"Rifle Company 1"},{kind:"inf",short:"2",title:"Rifle Company 2"},{kind:"inf",short:"3",title:"Rifle Company 3"},{kind:"inf",short:"4",title:"Rifle Company 4"}]},
        "mg|list|MG|Machine-gun detachment|Formed 20 January 1907"
      ],"inf")
    ],"January 1907");
  R("red-army",1933,"K","Separate Kazakh Cavalry Regiment","cav","reg","Alma-Ata · Kazakh ASSR",
    "The Red Army station table places the separate regiment in Alma-Ata under the republic’s military commissariat. The squadron diagrams are illustrative.",
    [["E. F. Drig · cavalry regimental stations on 1 February 1933","https://unialm.com/pages/articles/drigef_019.html"]],[
      G("Military commissariat",[
        "cav|reg|K|Separate Kazakh Cavalry Regiment"
      ],"cav")
    ],"1 February 1933");

  R("world-war-ii",1942,"88","88th Rifle Division · second formation","inf","division","Urals · cadre from the 39th Rifle Brigade",
    "The 39th Rifle Brigade raised at Alma-Ata fought at Toropets in January. In April the brigade supplied the cadre of the new division formed in the Urals. The chart follows that division’s field organisation.",
    [["88th Rifle Division · 39th Rifle Brigade and second formation","https://en.wikipedia.org/wiki/88th_Rifle_Division"]],[
      G("Rifle regiments",[
        "inf|reg|426|Rifle regiment 426",
        "inf|reg|611|Rifle regiment 611",
        "inf|reg|758|Rifle regiment 758"
      ],"inf"),
      G("Artillery and field units",[
        "art|reg|401|401st Artillery Regiment",
        "at|bn|269|269th Anti-Tank Battalion",
        "pioneer|bn|222|222nd Sapper Battalion",
        "recon|co|147|147th Reconnaissance Company",
        "signal|co|221|221st Signal Company"
      ],"art"),
      G("Divisional services",[
        "medical|bn|288|288th Medical Battalion",
        "pioneer|co|128|128th Chemical Defence Company",
        "train|bn|598|598th Motor Transport Battalion",
        "train|list|489|489th Field Bakery",
        "medical|list|1004|1004th Veterinary Hospital",
        "support|list|1596|1596th Field Postal Station",
        "support|list|1642|1642nd State Bank Field Office"
      ],"train")
    ],"Spring 1942");
})();
