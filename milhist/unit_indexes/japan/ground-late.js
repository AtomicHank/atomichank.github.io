"use strict";
(()=>{
  const ord=n=>n+((n%100>=11&&n%100<=13)?"th":({1:"st",2:"nd",3:"rd"}[n%10]||"th"));
  const mod=(title,path)=>["JGSDF · "+title,"https://www.mod.go.jp/gsdf/"+path];
  const history=(title,slug)=>[title+" · Japanese chronology","https://ja.wikipedia.org/wiki/"+slug];
  const organization=mod("Regional commands and garrisons","station/");
  const diagram=mod("Organization of the Ground Self-Defense Force","assets/pdf/fan/pamphlet/2025.pdf#page=4");
  const unit=(title,short,kind,level="list",extra={})=>({title,short:String(short),kind,level,...extra});
  const co=(title,code,kind,extra)=>unit(title,code,kind,"co",extra);
  const group=(title,units)=>({title,units:units.filter(Boolean)});
  const link=(r,note="")=>unit(r.title,r.number,r.kind,"list",{station:r.station,link:r.id,note});
  const root=(y,id,title,number,japanese,kind,level,station,notes,sources,groups)=>({
    id,title,number:String(number),japanese,kind,level,station,date:"December "+y,notes,sources,groups
  });
  // Regional command, HQ, numbered formations, engineer brigade, training / reserve brigade.
  const regions=[
    ["north","Northern","N","北部","Sapporo",[2,5,7,11],3,2011,"Higashi-Chitose"],
    ["northeast","North Eastern","NE","東北","Sendai",[6,9],2,2006,"Sendai"],
    ["east","Eastern","E","東部","Asaka",[1,12],1,2011,"Takeyama"],
    ["central","Middle","MA","中部","Itami",[3,10,13,14],4,2008,"Ōtsu"],
    ["west","Western","W","西部","Kengun, Kumamoto",[4,8,15],5,2013,"Kurume"]
  ];
  const regionOf=n=>regions.find(r=>r[5].includes(n));
  const regionalSource=r=>history(r[1]+" Army",r[3]+"方面隊"+(r[0]==="east"?"_(陸上自衛隊)":""));
  const commands=[null,
    ["Nerima, Tokyo","eae/1d/unit/butai_menu.html"],
    ["Asahikawa","nae/2d/unit/unit.html"],
    ["Senzō, Itami","mae/3d/3d/introduce.html"],
    ["Fukuoka","wae/4d/info/info.html"],
    ["Obihiro","nae/5d/01_unit/5d/01_unit.html"],
    ["Jinmachi","neae/6d/mission.htm"],
    ["Higashi-Chitose","nae/7d/hensei.html"],
    ["Kita-Kumamoto","wae/8d/8thdivision.html"],
    ["Aomori","neae/9d/butai.html"],
    ["Moriyama, Nagoya","mae/10d/10d/unit.htm"],
    ["Makomanai, Sapporo","nae/11d/introduction/introduction.html"],
    ["Sōmagahara","eae/12b/02.html"],
    ["Kaitaichi","mae/kaitaiti/110-butai.html"],
    ["Zentsūji","mae/14b/14bhp/ryodanshoukai/ryodanshoukai.html"],
    ["Naha","wae/15b/page-1irco.html"]
  ];
  // The new regimental number does not replace the division number in Compare.
  const brigadeYear={5:2004,11:2008,12:2001,13:1999,14:2006,15:2010};
  const rapidYear={3:2022,6:2023,10:2019,15:2018,22:2019,42:2018};
  const reconCombatYear={1:2022,3:2023,4:2019,9:2024,10:2024,12:2023,13:2024};
  const intelligenceYear={2:2022,4:2026,5:2023,6:2020,7:2026,8:2019,9:2026,11:2023,14:2022,15:2020};
  // First year in which the regional army controls the formation's former field artillery.
  const firesYear={1:2023,3:2024,4:2019,6:2020,8:2019,9:2020,10:2024,12:2023,13:2024,14:2018};
  const reserveYear={19:1998,24:2005,31:2002,38:1999,47:1999,48:2001,49:2004,52:2011};
  const reserveTransfers={north:[[52,2011]],northeast:[[38,2006]],east:[[31,2011],[48,2013]],central:[[47,2008],[49,2014]],west:[[19,2013],[24,2018]]};
  const lineRegiments=y=>[[],
    [1,y<2011&&31,32,34],[3,y<1995&&9,25,26],[7,36,37,y<1994&&45],
    [16,y<2013&&19,40,41],[4,6,27],[20,y<1999?21:y<2006&&38,22,44],
    [11],[12,y<2018&&24,42,43],[5,y<1999?38:21,39],[14,33,35,y>=2004&&y<2014&&49],
    [10,18,28,y<1996&&29],[2,13,30,y>=2001&&y<2013&&48],[8,17,46,y>=1999&&y<2008&&47],
    [15,y>=2006&&50],[51]
  ];
  const infantryStation=(r,y)=>({
    1:"Nerima",2:"Takada",3:"Nayoro",4:"Obihiro",5:"Aomori",6:"Bihoro",
    7:"Fukuchiyama",8:"Yonago",9:"Asahikawa",10:"Takikawa",11:"Higashi-Chitose",12:"Kokubu",
    13:"Matsumoto",14:"Kanazawa",15:"Zentsūji",16:"Ōmura",17:"Yamaguchi",18:"Makomanai",
    19:"Fukuoka",20:"Jinmachi",21:"Akita",22:"Tagajō",24:"Ebino",25:"Engaru",
    26:"Rumoi",27:"Kushiro",28:"Hakodate",29:"Kutchan",30:"Shibata",31:y<2002?"Asaka":"Takeyama",
    32:y<1999?"Ichigaya":"Ōmiya",33:"Hisai",34:"Itazuma",35:"Moriyama",36:"Itami",
    37:"Shinodayama",38:y<1999?"Hachinohe":y<2026?"Tagajō":"Kōriyama",39:"Hirosaki",40:"Kokura",41:"Beppu",
    42:"Kita-Kumamoto",43:"Miyakonojō",44:"Fukushima",45:"Ōkubo",46:"Kaitaichi",47:"Kaitaichi",48:"Sōmagahara",
    49:"Toyokawa",50:y<2010?"Zentsūji":"Kōchi",51:"Naha",52:"Makomanai"
  }[r]||"");
  function infantry(y,n,r){
    const rapid=y>=rapidYear[r],reserve=y>=reserveYear[r]||(r===4&&y>=2004&&y<2011);
    const mech=r===11||r===3&&y<2011||r===27&&y<2023||r===18&&y>=1992&&y<2008;
    const name=rapid?"Rapid Deployment":mech?"Mechanized Infantry":"Infantry";
    const companies=r===11?6:rapid?(r===3?4:3):r===52&&y<2014?3:
      (r===31&&y>=2002||r===49&&y>=2014)?5:reserve?4:
      (n===1&&y>=2002||n===3&&y>=2006)?5:n===5&&y<2011?4:y>=brigadeYear[n]?3:4;
    const extra={station:infantryStation(r,y),companies};
    if(reserve) extra.note="Core unit with ready reserve personnel.";
    if(y>=brigadeYear[n]&&!reserve&&([5,11,13].includes(n)||n===14&&y<2018)||r===4&&y>=2004)extra.mortar=false;
    if(rapid){extra.note="Converted in "+rapidYear[r]+". Its fire support and maneuver combat vehicle companies appear below.";extra.mortar=false;}
    if(r===11&&y>=1992)extra.note="Tracked infantry with Type 89 infantry fighting vehicles.";
    return unit(ord(r)+" "+name+" Regiment",r,rapid?"motor":mech?"mech":"inf","reg",extra);
  }
  function combined(y,n){
    const okinawa=n===15,v=okinawa?1:2,title=ord(v)+" Combined Brigade";
    const groups=okinawa?[
      group("1st Combined Group",[
        co("301st Infantry Company",301,"inf"),co("302nd Infantry Company",302,"inf"),
        y>=1994&&co("301st Heavy Mortar Company",301,"mortar"),co("301st Engineer Company",301,"pioneer")
      ]),
      airDefense(y,6),
      group("Brigade troops",[
        unit("101st Aviation Squadron",101,"air","co"),unit("101st Logistics Support Unit",101,"train"),
        unit(y<1993?"Provisional Bomb Disposal Unit":"101st Bomb Disposal Unit",y<1993?"EOD":101,"pioneer")
      ])
    ]:[
      group("Maneuver and artillery",[
        infantry(y,n,15),unit("Brigade Artillery Battalion","FA","art","bn")
      ]),
      group("Brigade troops",[
        unit("Antitank Unit","AT","at"),unit("Reconnaissance Platoon","REC","recon"),
        unit("Signal Platoon","SIG","signal"),unit("Engineer Unit","ENG","pioneer"),
        co("Logistics Support Company","LOG","train")
      ])
    ];
    return root(y,"div"+n,title,v,"第"+v+"混成団","mixed","brigade",commands[n][0],
      [okinawa?"Western Army. The infantry and mortar companies in the 1st Combined Group formed the nucleus of the 51st Infantry Regiment in 2010.":"Central Army. Shikoku’s 2nd Combined Brigade became the 14th Brigade in 2006. The 15th Infantry supplied personnel for the new 50th Infantry."],
      [history(title,"第"+v+"混成団"),regionalSource(regionOf(n)),...(okinawa?[history("1st Combined Group","第1混成群"),history("6th Antiaircraft Artillery Group","第6高射特科群")]:[])],groups);
  }
  function formation(y,n){
    if(n>=14&&y<brigadeYear[n])return combined(y,n);
    const [station,path]=commands[n],region=regionOf(n),brigade=y>=brigadeYear[n],armor=n===7;
    const title=ord(n)+(armor?" Armored":"")+(brigade?" Brigade":" Division");
    const japanese="第"+n+(brigade?"旅団":"師団");
    const notes=[],sources=[history(title,japanese+"_(陸上自衛隊)"),mod("Formation and garrison reference",path),regionalSource(region)];
    const line=lineRegiments(y)[n].filter(Boolean).map(r=>infantry(y,n,r));
    const combat=[],support=[co("Headquarters Company","HQ","hq",{station})];
    const numbered=(name,kind,level,extra)=>unit(ord(n)+" "+name,n,kind,level,extra);
    if(brigade){
      const earlier=n<14?ord(n)+" Division":ord(16-n)+" Combined Brigade";
      notes.push("The "+earlier+" became the "+title+" in "+brigadeYear[n]+".");
    }
    if(armor){
      for(const t of [71,72,73]){
        const companies=y<(t===73?2024:2023)?5:4;
        const note=t===71&&y>=2023?"Type 10 tanks.":t===71&&y>=2017?"Conversion from Type 90 to Type 10 under way.":y>={71:1992,72:1994,73:1999}[t]?"Type 90 tanks introduced.":"";
        line.push(unit(ord(t)+" Tank Regiment",t,"armor","reg",{station:["Kita-Chitose","Kita-Eniwa","Minami-Eniwa"][t-71],companies,note}));
        sources.push(history(ord(t)+" Tank Regiment","第"+t+"戦車連隊"));
      }
      notes.push("The division pairs three tank regiments with one tracked infantry regiment. Tank companies are numbered within each regiment.");
    }else if(n===2&&y>=1995){
      sources.push(history("2nd Tank Regiment","第2戦車連隊"));
      line.push(numbered("Tank Regiment","armor","reg",{station:"Kamifurano",companies:y<2014?6:y<2023?5:4}));
    }else if(n===13&&brigade&&y<2024||n===14&&y<2018){
      line.push(numbered("Tank Company","armor","co",{station:"Nihonbara"}));
    }else if(n===5&&brigade||n===11&&y>=2019){
      const tankBn=n===5&&y>=2011&&y<2023;
      line.push(numbered(tankBn?"Tank Battalion":"Tank Unit","armor","bn",{companies:n===11||y>=2023?2:3}));
    }else if(n<14&&y<({1:2022,3:2023,4:2018,6:2019,8:2018,9:2024,10:2024,12:2001,13:1999}[n]||Infinity)){
      const companies={
        1:y<2002?3:2,2:4,3:y<2006?3:2,4:y<2003?3:y<2013?4:2,5:3,
        6:y<1999?3:y<2006?4:2,8:y<2005?3:4,9:y<1999?3:y<2006?4:y<2010?3:2,
        10:y<2004||y>=2013?2:4,11:y<1996?4:y<2008?3:2,12:2,13:2
      }[n];
      line.push(numbered("Tank Battalion","armor","bn",companies?{companies}:{}));
    }
    if(n===11&&y<2005)line.push(co("317th Tank Company",317,"armor",{note:"Attached to the 11th Tank Battalion."}));
    if(n===11&&y<1999)line.push(co("318th Tank Company",318,"armor",{note:"Attached to the 11th Tank Battalion."}));
    if(n===5&&y<2003)line.push(co("319th Tank Company",319,"armor",{station:"Shikaoi",note:"Attached to the 5th Tank Battalion."}));
    if(n===2&&y<1995)line.push(co("316th Tank Company",316,"armor",{station:"Kamifurano",note:"Attached to the 2nd Tank Battalion."}));
    if(n===5)sources.push(history("5th Tank Unit","第5戦車隊"));
    else if(n===2&&y<1995)sources.push(history("2nd Tank Regiment","第2戦車連隊"));
    else if([1,3,4,6,8,9,10,11,12].includes(n))sources.push(history(ord(n)+" Tank Battalion","第"+n+"戦車大隊"));
    const rapid=line.find(r=>r.kind==="motor");
    if(rapid)sources.push(history(rapid.title,"第"+rapid.short+"即応機動連隊"));
    if(rapid){
      const note="Part of the "+rapid.title+".";
      combat.push(co("Fire Support Company",rapid.short,"mortar",{note}));
      if(["15","22","42"].includes(rapid.short)){
        for(const k of [1,2])combat.push(co(ord(k)+" Maneuver Combat Vehicle Company",k,"mcv",{note}));
      }else combat.push(co("Maneuver Combat Vehicle Company",rapid.short,"mcv",{note}));
    }
    if(n===4)line.push(unit("Tsushima Guard Force","TS","inf","bn",{station:"Tsushima",companies:1,mortar:false}));
    if(n===8&&y>=2019)line.push(unit("Amami Guard Force","AM","inf","list",{station:"Amami"}));
    if(n===4&&y===2018||n===8&&y>=2022)line.push(unit("Western Army Tank Unit","W","armor","bn",{station:"Kusu",companies:y===2018?4:2,note:"Attached to the "+ord(n)+" Division."}));
    if(n===15){
      if(y>=2019)line.push(unit("Miyako Guard Force","MI","inf","list",{station:"Miyakojima"}));
      if(y>=2023)line.push(unit("Yaeyama Guard Force","YA","inf","list",{station:"Ishigaki"}));
      if(y===2026){
        notes.push("The Ministry of Defense scheduled conversion to a division for March 2027, at the end of fiscal 2026.");
        sources.push(["Ministry of Defense · Okinawa reorganization, 6 November 2026","https://www.mod.go.jp/j/press/kisha/2026/1106a.html"]);
      }
    }
    if(y>=reconCombatYear[n])combat.push(numbered("Reconnaissance Combat Battalion","recon","bn"));
    else combat.push(numbered("Reconnaissance Squadron","recon","co"));
    if(y>=firesYear[n])notes.push("The "+region[1]+" Army took control of field artillery in "+firesYear[n]+". See the regional command for the artillery organization.");
    else if(n===8&&y===2018)combat.push(unit("Western Army Field Artillery Regiment","W","art","list",{note:"Under the 8th Division during its first year."}));
    else if(n!==15){
      const reduced=brigade||n===1&&y>=2002||n===3&&y>=2006;
      combat.push(numbered(reduced?"Field Artillery Unit":"Field Artillery Regiment","art",reduced?"bn":"list",n===11&&brigade?{companies:3}:{}));
    }
    if(n===15&&y<2014)sources.push(history("6th Antiaircraft Artillery Group","第6高射特科群"));
    else if(armor||n===15)combat.push(numbered("Antiaircraft Artillery Regiment","aa","reg",{companies:n===15?4:6}));
    else if(brigade){
      const expanded=y>=({5:2023,11:2019,12:2022,13:2026,14:2018})[n];
      combat.push(numbered("Antiaircraft Artillery "+(expanded?"Unit":"Company"),"aa",expanded?"list":"co"));
    }else if(y>=1992||![1,3].includes(n))combat.push(numbered("Antiaircraft Artillery Battalion","aa","bn"));
    if(y<({1:2002,2:1995,3:1994,4:2002,5:2004,6:1999,8:1996,9:2010,10:2004,11:2008,12:2023,13:2008})[n])
      combat.push(numbered(brigade?"Antitank Company":"Antitank Unit","at","co"));
    if(n===2&&y>=2011||n===4&&y>=2002&&y<2013||n===5&&y>=2004&&y<2011)
      combat.push(numbered("Anti-landing and Antitank Unit","at","co"));
    if(y>=intelligenceYear[n])support.push(numbered("Intelligence Unit","recon","list"));
    if(n===12&&brigade||n===15&&y>=2013)support.push(numbered("Helicopter Unit","air","bn",{companies:2}));
    else if(y>=1994&&(n!==14||y>=2010))support.push(numbered("Aviation Squadron","air","co"));
    const expanded=y>=({5:2011,11:2014,12:2013,13:2014,14:2012,15:2022})[n];
    support.push(numbered("Engineer "+(!brigade?"Battalion":expanded?"Unit":"Company"),"pioneer",!brigade||n===5&&y>=2023?"bn":expanded?"list":"co",n===5&&y>=2023?{companies:2}:{}));
    support.push(numbered("Signal "+(!brigade?"Battalion":expanded?"Unit":"Company"),"signal",!brigade?"bn":expanded?"list":"co"));
    if(y>=1992||![1,3].includes(n))support.push(numbered(brigade?"Logistics Support Unit":"Logistics Support Regiment","train","list"));
    if(n===15)support.push(unit("101st Bomb Disposal Unit",101,"pioneer"));
    if([6,9].includes(n)&&y>=1999)notes.push("The 21st Infantry moved from the 6th to the 9th Division in 1999. The 38th went in the opposite direction.");
    if(!notes.length)notes.push("The "+region[1]+" Army controls this formation from "+region[4]+".");
    return root(y,"div"+n,title,n,japanese,armor?"armor":"inf",brigade?"brigade":"division",station,notes,sources,[
      group(region[1]+" Army · Maneuver units",line),group("Reconnaissance and fire support",combat),
      ...(n===15&&y<2014?[airDefense(y,6)]:[]),group("Headquarters, aviation and support",support)
    ]);
  }
  // Individual antiaircraft batteries retained the 300-series numbering even
  // when the groups changed equipment. The 6th Group became a regiment in 2014.
  function airDefense(y,n){
    const ids={
      1:[301,302,303,304],
      2:[y<2009?305:337,y<2007?306:335,y<2008?307:336,y<2007?308:334],
      3:[y<2016?311:344,y<2017?312:345,y<2023?313:349,y<2024?314:350],
      4:[315,316,317,318],
      5:[y<2025?319:351,320,y<2018&&321,y<2018&&322],
      6:[323,y<2013?324:342,y<2012?325:341,326],
      7:[y<2022&&327,y<2021?328:y<2022?347:348,y<2018?329:346,y<2018&&330],
      8:[y<2010?331:338,y<2011?332:339,y<2012?333:340,y<2012?309:y>=2015&&343]
    }[n];
    const bases=["","Higashi-Chitose","Matsudo","Iizuka","Nayoro","Hachinohe","Yaese",y<2020?"Takematsu":"Miyakojima","Aonohara"];
    if(n===5&&y>=2018&&y<2024)return group("101st Antiaircraft Artillery Unit",[
      unit("Air defense unit",101,"aa","list",{station:bases[n],note:"The 5th Group served as the 101st Unit from March 2018 to March 2024."})
    ]);
    return group(ord(n)+" Antiaircraft Artillery Group",[
      unit("Group Headquarters","HQ","hq","list",{station:bases[n]}),
      ...ids.filter(Boolean).sort((a,b)=>a-b).map(k=>co(ord(k)+" Antiaircraft Battery",k,"aa"))
    ]);
  }
  function aviation(y,r){
    const [id,name,,, ,sub]=r;
    const stations=["","Tachikawa","Asahikawa","Yao","Metabaru","Obihiro","Yamagata","Okadama","Takayūbaru","Hachinohe","Akeno","Kita-Chitose","Kasumigaura","Hōfu"];
    const attack={north:1,northeast:2,east:4,central:5,west:3}[id];
    const station=["","Okadama","Kasuminome","Takayūbaru","Tachikawa","Yao"][attack];
    const helicopter=["","Obihiro","Hachinohe","Metabaru","Kisarazu","Akeno"][attack];
    const squadron={2:110,4:111,5:112}[attack];
    const units=[unit("Aviation Headquarters","HQ","hq","list",{station}),
      unit("Army Helicopter Unit","HEL","air","bn",{station})];
    if(y<1994)for(const k of sub.filter(k=>k<=13))units.push(co(ord(k)+" Aviation Squadron",k,"air",{station:stations[k]}));
    if(y>=2026&&squadron)units.push(co(ord(squadron)+" Flight Squadron",squadron,"air",{station:helicopter,note:"Former "+ord(attack)+" Antitank Helicopter Unit."}));
    else if(y>=[0,1986,1988,1990,1992,1994][attack]){
      const reduced=attack===1&&y>=2024||attack===2&&y>=2010||attack===4&&y>=2022;
      units.push(unit(ord(attack)+" Antitank Helicopter Unit",attack,"air",reduced?"co":"bn",{station:helicopter}));
    }
    return group(name+" Army Aviation Group",units);
  }
  function regional(y,r,find){
    const [id,name,code,ja,hq,sub,e,year,base]=r;
    const station=id==="east"&&y<1994?"Ichigaya":hq;
    const title=name+" Army",records=[],troops=[],admin=[],sources=[regionalSource(r),organization];
    const add=(key,title,number,jp,kind,base,notes,groups,more=[],level="brigade")=>{
      const record=root(y,key,title,number,jp,kind,level,base,notes,[history(title,jp),regionalSource(r),...more],groups);
      records.push(record);
      troops.push(link(record));
    };
    const engineers=[[],[y<2001&&3,4,5],[10,11],[y<2004&&1,12,13,y>=2017&&14],[6,7,y<1999&&8],[2,9]];
    const ebase=["",y<2001?"Asaka":"Koga","Funaoka","Minami-Eniwa","Ōkubo","Ogōri"][e];
    const equipment=[0,101,104,105,102,103][e];
    add("engineer"+e,ord(e)+" Engineer Brigade",e,"第"+e+"施設団","pioneer",ebase,
      [title+". The brigade controls engineer groups in addition to the engineer units assigned to divisions and brigades."],
      [group("Engineer groups",engineers[e].filter(Boolean).map(k=>unit(ord(k)+" Engineer "+(k===13&&y>=2008&&y<2017?"Unit":"Group"),k,"pioneer"))),
        group("Brigade support",[
          unit(ord(equipment)+" Engineer Equipment Unit",equipment,"pioneer"),
          e===3&&y<2024&&co("301st Tunneling Company",301,"pioneer"),
          e===5&&y>=2000&&y<2024&&co("304th Tunneling Company",304,"pioneer")
        ])]);
    if(y>=year){
      const reserves=reserveTransfers[id].filter(([,start])=>y>=start).map(([reg])=>infantry(y,0,reg));
      const school=[0,3,2,1,4,5][e];
      add("combined-"+id,title+" Combined Brigade",code,ja+"方面混成団","mixed",base,
        ["Organized in "+year+" for training and reserve mobilization. Its infantry regiments combine permanent cadres and ready reservists."],
        [group("Ready reserve",reserves),group("Training",[
          unit(ord(school)+" NCO Training Unit",school,"inf")
        ])]);
    }
    const airUnits=[];
    const aaRef=k=>history(ord(k)+" Antiaircraft Artillery Group","第"+k+"高射特科群");
    const missile=(k,station)=>unit(ord(k)+" Surface-to-Ship Missile Regiment",k,"art","list",{station});
    const fires=()=>unit(title+" Field Artillery Regiment",code,"art");
    const faGroup=k=>unit(ord(k)+" Artillery Group",k,"art");
    if(id==="north"){
      if(y<2014){
        const tanks=[301,302,303,y<2013&&304,y<2007&&305,y<2004&&320].filter(Boolean);
        add("tank1","1st Tank Group",1,"第1戦車群","armor","Kita-Eniwa",
          ["Northern Army’s independent tank group. The 320th, 305th and 304th Companies left the order of battle in 2004, 2007 and 2013 respectively."],
          [group("Tank companies",tanks.map(k=>co(ord(k)+" Tank Company",k,"armor"))) ],[],"brigade");
      }

      const groups=[group("Field artillery",[faGroup(1),y<2024&&faGroup(4),y<1992&&unit("125th Rocket Artillery Battalion",125,"art","bn"),y<1993&&unit("126th Rocket Artillery Battalion",126,"art","bn")])];
      if(y>=1992)groups.push(group("Coastal defense",[missile(1,"Kita-Chitose"),y>=1993&&missile(2,"Bibai"),y>=1994&&missile(3,"Kamifurano")]));
      add("artillery1","1st Artillery Brigade",1,"第1特科団","art","Kita-Chitose",
        [y<2024?"Northern Army’s heavy artillery formation.":"The 4th Artillery Group disbanded in 2024. The 131st Artillery Battalion transferred to the 1st Group."],
        groups,[history("4th Artillery Group","第4特科群")]);
      add("aa1","1st Antiaircraft Artillery Brigade",1,"第1高射特科団","aa","Higashi-Chitose",
        ["Northern Army. The batteries retain their individual three-digit designations."],
        [airDefense(y,1),airDefense(y,4)],[aaRef(1),aaRef(4)]);
    }
    if(id==="northeast"){
      airUnits.push(airDefense(y,5));
      sources.push(aaRef(5));
      if(y<2010)troops.push(faGroup(2));
      else if(y<2024)troops.push(unit("North Eastern Army Artillery Unit","NE","art","list",{station:"Sendai"}));
      if(y>=1996)troops.push({...missile(4,"Hachinohe"),note:y>=2010&&y<2024?"Under the North Eastern Army Artillery Unit.":""});
      if(y>=2020)troops.push(fires());
    }
    if(id==="east"){
      airUnits.push(airDefense(y,2));
      sources.push(aaRef(2));
      if(y<2007)troops.push(link(find("airborne1")));
      if(y>=2001&&y<2011)troops.push(missile(6,"Utsunomiya"));
      if(y>=2023)troops.push(fires());
    }
    if(id==="central"){
      airUnits.push(airDefense(y,8));
      sources.push(aaRef(8));
      if(y>=2018&&y<2024)troops.push(unit("Middle Army Artillery Unit","C","art","list",{station:"Matsuyama"}));
      if(y>=2024)troops.push(fires());
    }
    if(id==="west"){
      add("aa2","2nd Antiaircraft Artillery Brigade",2,"第2高射特科団","aa","Iizuka",
        ["Western Army air defense. Okinawa’s antiaircraft formation appears under its own island command."],
        [airDefense(y,3),airDefense(y,7),...(y>=2022?[group("Brigade troops",[co("102nd Antiaircraft Artillery Unit",102,"aa",{station:"Takematsu"})])]:[])],[aaRef(3),aaRef(7)]);
      if(y>=2002&&y<2018)troops.push(unit("Western Army Infantry Regiment","WA","inf","reg",{station:"Ainoura",companies:3,mortar:false,note:"Predecessor of the 1st Amphibious Rapid Deployment Regiment."}));
      if(y>=2019&&y<2022)troops.push(unit("Western Army Tank Unit","W","armor","bn",{station:"Kusu",companies:2}));
      if(y<2003){
        troops.push(faGroup(3));
        if(y>=1998)troops.push(missile(5,"Kengun"));
      }else if(y<2024){
        troops.push(unit("Western Army Artillery Unit","W","art","list",{station:"Yufuin"}));
        troops.push({...missile(5,"Kengun"),note:"Part of the Western Army Artillery Unit."});
        if(y>=2019)troops.push({...fires(),note:"Part of the Western Army Artillery Unit."});
      }else add("artillery2","2nd Artillery Brigade",2,"第2特科団","art","Yufuin",
        ["The Western Army Artillery Unit became the 2nd Artillery Brigade in March 2024."],
        [group("Field artillery",[fires()]),group("Coastal defense",[missile(5,"Kengun"),missile(7,"Katsuren"),y>=2025&&missile(8,"Yufuin")])]);
    }
    sources.push(history(title+" Aviation Group",ja+"方面航空隊"));
    admin.push(unit(title+" Signal Group",code,"signal"));
    if(y>={north:2000,northeast:2006,east:2002,central:2004,west:2003}[id])admin.push(unit(title+" Logistics Support Unit",code,"train"));
    const notes=["Regional headquarters at "+station+". The formation cards show organic units. Separate army troops appear here."];
    if(id==="west"&&y>=2018)notes.push("The former 4th and 8th Tank Battalions formed the Western Army Tank Unit in 2018."+(y>=2022?" Its peacetime assignment appears under the 8th Division.":""));
    const command=root(y,"army-"+id,title,code,ja+"方面隊","army","army",station,notes,sources,[
      group("Field formations",sub.map(n=>link(find("div"+n)))),group("Army troops and training",troops),...airUnits,aviation(y,r),group("Support",admin)
    ]);
    return [command,...records];
  }
  function airborne(y){
    const command=y<2007?"Eastern Army":y<2018?"Central Readiness Force":"Ground Component Command";
    return root(y,"airborne1","1st Airborne Brigade",1,"第1空挺団","airborne","brigade","Narashino",
      [command+". "+(y<2004?"Four rifle companies serve in one airborne infantry group.":"In March 2004 three airborne infantry battalions replaced the former infantry group and antitank unit.")],
      [mod("1st Airborne Brigade","1abnb/index.html"),history("Airborne brigade","第1空挺団_(陸上自衛隊)")],[
        group("Airborne infantry",y<2004?[unit("Airborne Infantry Group","AB","airborne","reg",{companies:4,mortar:false})]:
          [1,2,3].map(k=>unit(ord(k)+" Airborne Infantry Battalion",k,"airborne","bn",{companies:3,mortar:false}))),
        group("Artillery and brigade troops",[
          unit("Airborne Artillery Battalion","FA","mortar","bn",{companies:y<2015?2:3}),
          y<2004&&co("Antitank Unit","AT","at"),co(y<2004?"Engineer Unit":"Engineer Company","EN","pioneer"),
          y>=2004&&co("Signal Company","SIG","signal"),y<2002&&co("Medical Unit","MED","medical"),
          y<2002&&co("Administration Company","ADM","train"),y<2002&&co("Parachute Maintenance Company","RIG","train"),
          y>=2002&&unit("Logistics Support Unit","LOG","train"),unit("Airborne Training Unit","TRG","airborne")
        ])
      ]);
  }
  function helicopters(y){
    const groups=[group(y<2008?"Transport aviation":"1st Transport Helicopter Group",y<2008?
      [1,2].map(k=>unit(ord(k)+" Helicopter Unit",k,"air","bn")):
      [103,104,105,106].map(k=>co(ord(k)+" Flight Squadron",k,"air",{note:"CH-47 transport helicopters."})))];
    const sources=[history("1st Helicopter Brigade","第1ヘリコプター団"),diagram];
    if(y>=2020){
      const station=y>=2025?"Saga":"Kisarazu";
      groups.push(group("Transport Aviation Unit",[
        ...[107,108].map(k=>co(ord(k)+" Flight Squadron",k,"air",{station,note:"V-22 Osprey."})),
        co("109th Flight Squadron",109,"air",{station:"Takayūbaru",note:"CH-47 transport helicopters."})
      ]));
      sources.push(mod("Camp Saga","station/wa/saga/"));
    }
    groups.push(group("Brigade troops",[
      co(y<2008?"Special Transport Squadron":"Special Transport Helicopter Unit","VIP","air"),
      y>=2006&&co("Liaison and Reconnaissance Squadron","LR","air"),
      y>=2008&&co("102nd Flight Squadron",102,"air"),unit("1st Helicopter Field Maintenance Unit",1,"train")
    ]));
    return root(y,"helo1","1st Helicopter Brigade",1,"第1ヘリコプター団","air","brigade","Kisarazu",
      [y<2008?"The brigade’s two transport units operated from Kisarazu.":"The 1st Transport Helicopter Group replaced two helicopter units in 2008.",
        ...(y>=2025?["The V-22 squadrons moved from Kisarazu to the new Saga garrison in July 2025."]:[])],sources,groups);
  }
  function amphibious(y){
    const count=y>=2024?3:2;
    return root(y,"amphibious","Amphibious Rapid Deployment Brigade","AR","水陸機動団","amphibious","brigade","Ainoura, Sasebo",
      ["The former Western Army Infantry Regiment became the 1st Amphibious Rapid Deployment Regiment in March 2018.",
        ...(y>=2024?["The 3rd Regiment and 3rd Combat Landing Company formed at Takematsu in March 2024."]:[])],
      [mod("Amphibious brigade garrisons","gcc/ardb/230-station.html"),history("Amphibious brigade","水陸機動団"),history("1st Regiment","第1水陸機動連隊")],[
        group("Amphibious infantry",Array.from({length:count},(_,i)=>unit(ord(i+1)+" Amphibious Rapid Deployment Regiment",i+1,"amphibious","reg",{station:i===2?"Takematsu":"Ainoura",companies:3,mortar:false}))),
        group("Regimental antitank companies",Array.from({length:count},(_,i)=>co(ord(i+1)+" Regiment · Antitank Company",i+1,"at"))),
        group("Combat Landing Battalion",Array.from({length:count},(_,i)=>co(ord(i+1)+" Combat Landing Company",i+1,"mech",{station:[y<2019?"Ainoura":"Sakibe","Kusu","Takematsu"][i],note:"AAV7 amphibious vehicles."}))),
        group("Artillery and brigade troops",[
          unit("Artillery Battalion","FA","mortar","bn",{companies:y<2019?1:count,station:"Yufuin"}),
          co("Engineer Company","EN","pioneer"),co("Reconnaissance Company","REC","recon"),co("Signal Company","SIG","signal"),
          unit("Logistics Support Battalion","LOG","train","bn"),unit("Amphibious Training Unit","TRG","amphibious")
        ])
      ]);
  }
  function special(y){
    const title=y<2008?"Special Operations Group":"Special Forces Group";
    return root(y,"specialforces",title,y<2008?"SOG":"SF","特殊作戦群","command","reg","Narashino",
      ["The group formed at Narashino in March 2004. Public sources identify the parent command and garrison. The chart stops at group headquarters."],
      [mod("Camp Narashino","station/ea/narashino/"),["CSIS · The 2010 Asian Military Balance","https://csis-website-prod.s3.amazonaws.com/s3fs-public/legacy_files/files/publication/110506_KoreaMilitaryBalanceMainRpt.pdf#page=89"],["Special Forces Group · history","https://en.wikipedia.org/wiki/Special_Forces_Group_(Japan)"]],
      [group(y<2007?"Japan Ground Self-Defense Force":y<2018?"Central Readiness Force":"Ground Component Command",[unit("Group Headquarters","HQ","hq","list",{station:"Narashino"})])]);
  }
  function central(y,find){
    const gcc=y>=2018,id=gcc?"gcc":"crf",title=gcc?"Ground Component Command":"Central Readiness Force",jp=gcc?"陸上総隊":"中央即応集団";
    const groups=[group("Directly assigned formations",[
      link(find("airborne1")),link(find("helo1")),link(find("specialforces")),gcc&&link(find("amphibious")),
      y>=2008&&unit("Central Readiness Regiment","CR","inf","reg",{station:"Utsunomiya",companies:3,mortar:false})
    ]),group("Specialized support",[
      gcc&&unit("Central Intelligence Unit","INT","recon"),gcc&&unit("Signal Brigade","SIG","signal"),
      y>=2022&&unit("Electronic Warfare Unit","EW","signal"),y>=2026&&unit("Information Operations Unit","IO","signal"),
      y>=2026&&unit("Central Transportation Unit","TR","train"),
      unit(y===2007?"101st Chemical Protection Unit":"Central Nuclear, Biological and Chemical Defense Unit",y===2007?101:"NBC","pioneer","list",{station:"Ōmiya"}),
      y>=2008&&unit("NBC Medical Unit","MED","medical","list",{station:"Mishuku"}),
      unit("International Peace Cooperation Activities Training Unit","TRG","inf")
    ])];
    const notes=gcc?["Ground Component Command succeeded the Central Readiness Force in March 2018. The five regional armies retain their own peacetime headquarters."]:
      ["The Central Readiness Force brought the airborne brigade, helicopter brigade and special operations group under one headquarters in March 2007."];
    return root(y,id,title,gcc?"GCC":"CRF",jp,"command","army",gcc||y<2013?"Asaka":"Zama",notes,
      [history(title,jp),history("Central Readiness Regiment","中央即応連隊"),diagram],groups);
  }
  window.JPGroundLate=year=>{
    const y=Number(year);
    if(!Number.isInteger(y)||y<1991||y>2026)return [];
    const units=Array.from({length:15},(_,i)=>formation(y,i+1));
    units.push(airborne(y),helicopters(y));
    if(y>=2004)units.push(special(y));
    if(y>=2018)units.push(amphibious(y));
    const find=id=>units.find(r=>r.id===id);
    const commands=regions.flatMap(r=>regional(y,r,find));
    return [...(y>=2007?[central(y,find)]:[]),...commands.filter(r=>r.kind==="army"),...units,...commands.filter(r=>r.kind!=="army")];
  };
})();
