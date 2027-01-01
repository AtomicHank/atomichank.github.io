"use strict";
(()=>{
  // Read the station tables across in their printed sequence (right to left).
  // [division HQ, [brigade, HQ, regiment, station, regiment, station], ...]
  // Index zero is the Guards. Numbered Guards units have their own sequence.
  const districts=[
    ["Tokyo",       [1,"Tokyo",1,"Tokyo",2,"Tokyo"],                  [2,"Tokyo",3,"Tokyo",4,"Tokyo"]],
    ["Tokyo",       [1,"Tokyo",1,"Tokyo",49,"Kōfu"],                 [2,"Tokyo",3,"Tokyo",57,"Sakura"]],
    ["Sendai",      [3,"Sendai",29,"Sendai",65,"Aizuwakamatsu"],     [25,"Yamagata",4,"Sendai",32,"Yamagata"]],
    ["Nagoya",      [5,"Nagoya",6,"Nagoya",68,"Gifu"],               [30,"Tsu",33,"Nagoya",51,"Tsu"]],
    ["Osaka",       [7,"Osaka",8,"Osaka",70,"Sasayama"],             [32,"Wakayama",37,"Osaka",61,"Wakayama"]],
    ["Hiroshima",   [9,"Hiroshima",11,"Hiroshima",22,"Matsuyama"],   [21,"Yamaguchi",42,"Yamaguchi",71,"Hiroshima"]],
    ["Kumamoto",    [11,"Kumamoto",13,"Kumamoto",23,"Kumamoto"],     [36,"Kagoshima",45,"Kagoshima",64,"Miyakonojō"]],
    ["Asahikawa",   [13,"Asahikawa",25,"Sapporo",26,"Asahikawa"],    [14,"Asahikawa",27,"Asahikawa",28,"Asahikawa"]],
    ["Hirosaki",    [4,"Hirosaki",5,"Aomori",31,"Hirosaki"],         [16,"Akita",17,"Akita",52,"Hirosaki"]],
    ["Kanazawa",    [6,"Kanazawa",7,"Kanazawa",36,"Sabae"],          [31,"Toyama",35,"Kanazawa",69,"Toyama"]],
    ["Himeji",      [8,"Himeji",10,"Himeji",40,"Tottori"],           [20,"Fukuchiyama",20,"Fukuchiyama",39,"Himeji"]],
    ["Zentsūji",    [10,"Tokushima",12,"Marugame",62,"Tokushima"],   [22,"Zentsūji",43,"Zentsūji",44,"Kōchi"]],
    ["Kokura",      [12,"Kokura",47,"Kokura",72,"Ōita"],             [35,"Fukuoka",14,"Kokura",24,"Fukuoka"]],
    ["Takada",      [15,"Shibata",16,"Shibata",30,"Muramatsu"],      [26,"Takada",50,"Matsumoto",58,"Takada"]],
    ["Utsunomiya",  [27,"Mito",2,"Mito",59,"Utsunomiya"],            [28,"Utsunomiya",15,"Takasaki",66,"Utsunomiya"]],
    ["Toyohashi",   [17,"Toyohashi",18,"Toyohashi",60,"Takashi"],    [29,"Shizuoka",34,"Shizuoka",67,"Hamamatsu"]],
    ["Kyoto",       [18,"Tsuruga",9,"Ōtsu",19,"Tsuruga"],             [19,"Kyoto",38,"Kyoto",53,"Nara"]],
    ["Okayama",     [33,"Okayama",41,"Fukuyama",54,"Okayama"],        [34,"Matsue",21,"Hamada",63,"Matsue"]],
    ["Kurume",      [23,"Ōmura",46,"Ōmura",55,"Saga"],                [24,"Kurume",48,"Kurume",56,"Kurume"]]
  ];
  const atlas=["Japanese Army station tables · infantry, cavalry and divisional troops, pp. 16–21 (National Diet Library)","https://upload.wikimedia.org/wikipedia/commons/1/16/NDL767659_%E6%9C%9D%E9%AE%AE%E4%BD%B5%E5%90%88%E5%B8%9D%E5%9B%BD%E5%88%86%E7%9C%8C%E6%96%B0%E5%9B%B3_%E9%99%84%E9%8C%B2.pdf#page=12"];
  const order=(label,id)=>[label,"https://jahis.law.nagoya-u.ac.jp/lawdb/l/"+id];
  const districtOrder=order("Standing Army distribution · Army Order No. 4, 1907","140imb004");
  const koreaOrder=order("Korean divisional districts · Army Order No. 17, December 1915","204imb017");
  const decemberOrder=order("Mountain artillery and motor transport · Army Order No. 23, December 1918","207imb023");
  const artilleryHistory=["Army artillery establishments · changes in 1915, 1917 and 1918","https://mltr.ganriki.net/unc0091k.html"];
  const jacar=n=>["Japan Center for Asian Historical Records · "+name(n),"https://www.jacar.go.jp/english/exhibition/glossary_en/term4/0010-0080-"+String(10*(n+1)).padStart(4,"0")+".html"];
  const ord=n=>n+((n%100>=11&&n%100<=13)?"th":({1:"st",2:"nd",3:"rd"}[n%10]||"th"));
  const name=n=>n===0?"Imperial Guards Division":ord(n)+" Division";
  const date=year=>year===1912?"1912–13":String(year);

  function unit(n,type,kind,level,station,guards=false){
    const title=(n?ord(n)+" ":"")+(guards?"Guards ":"")+type;
    return {title,short:n?String(n):"G",kind,level,station};
  }
  function brigade([n,hq,a,townA,b,townB],guards=false){
    return {...unit(n,"Infantry Brigade","inf","brigade",hq,guards),units:[
      unit(a,"Infantry Regiment","inf","reg",townA,guards),
      unit(b,"Infantry Regiment","inf","reg",townB,guards)
    ]};
  }

  // Cavalry Nos. 13–16 and field artillery Nos. 13–18 belonged to the
  // separate brigades. Their home districts are not their tactical parents.
  const mountain={2:1,17:2,18:3};
  const engineerStation={4:"Takatsuki",8:"Morioka",10:"Fukuchiyama",13:"Ojiya",14:"Mito"};
  function fieldArtillery(n,hq,year){
    return {...unit(n,"Field Artillery Regiment","art","reg",hq,n===0),
      bns:year===1918&&n!==21?3:2,companies:3,guns:year<1915?6:4};
  }
  function troops(n,hq,year){
    const groups=[
      unit(n>12?n+4:n,"Cavalry Regiment","cav","reg",hq,n===0),
      fieldArtillery(n>12?n+6:n,hq,year)
    ];
    if(n===15&&year===1918){
      groups.push({title:"Horse Artillery Battalion · 21st Field Artillery",short:"21",station:hq,kind:"horseArt",level:"bn",companies:2,guns:4});
    }
    if(mountain[n]){
      const upgraded=year>=1917;
      groups.push({...unit(mountain[n],"Mountain Artillery "+(upgraded?"Regiment":"Battalion"),"mountain",upgraded?"reg":"bn",hq),
        bns:upgraded?2:1,companies:upgraded?2:3});
    }
    groups.push(
      unit(n,"Engineer Battalion","pioneer","bn",engineerStation[n]||hq,n===0),
      unit(n,"Train Battalion","train","bn",hq,n===0)
    );
    if(year===1918&&n===1){
      groups.push({title:"Motor Transport Detachment",short:"MT",kind:"train",level:"list",station:hq,note:"Added to the Tokyo establishment in December."});
    }
    return {title:"Divisional troops",units:groups};
  }

  // Dated operations explain why a field order of battle may differ from
  // the home roster. A deployment does not change the regiment's parent.
  function history(n,year,sources){
    const notes=[];
    if(n===8) sources.push(["Hirosaki City · garrison history and relocation of the engineers","https://www.city.hirosaki.aomori.jp/jouhou/keikaku/files/hr-1.pdf#page=13"]);
    if(n===12) sources.push(["Fukuoka Prefecture · Kokura brigade and regiment assignments","https://kyureki.jp/wp-content/uploads/2021/03/report_274_sensoiseki.pdf#page=230"]);
    if(year===1912){
      if(n===2) notes.push("The division completed two years of garrison service in Korea in 1912.");
      if(n===5) notes.push("The division had relieved the 11th Division in southern Manchuria in April 1911.");
      if(n===13) notes.push("In 1913 the division left Takada for a tour in Manchuria.");
    }
    if(year===1914){
      if([4,10,11,17].includes(n)){
        notes.push("In the November maneuvers, the 4th and 17th Divisions formed the Northern Army. The 10th and 11th formed the Southern Army.");
        if(n!==4) sources.push(jacar(4));
      }
      if(n===10) notes.push("The 39th Infantry sent a battalion to the Independent 18th Division for the siege of Qingdao.");
      if(n===13) notes.push("The division served in Manchuria during 1914.");
      if(n===18) notes.push("This division provided the core of the Independent 18th Division. The reinforced force landed in Shandong and took Qingdao in November.");
    }
    if(year===1915){
      if(n===8) notes.push("Emperor Taishō attended the Army’s special maneuvers on the Tsugaru Plain.");
      if(n===13) notes.push("The division returned from Manchuria in June after a tour that began in 1913.");
    }
    if(n===17&&year>=1915&&year<=1917) notes.push(year===1917?"The division returned from Manchuria in May.":"The division began garrison duty in Manchuria in March 1915.");
    if(n===7&&year===1917) notes.push("The main body of the division moved to southern Manchuria in April.");
    if(mountain[n]&&year>=1917){
      notes.push("The Army reorganized the mountain artillery in 1917. Each new regiment had two battalions of two batteries each. The December 1918 station table recorded the change.");
      sources.push(decemberOrder);
    }
    if(year===1918){
      const deployment={
        0:"Railway, aviation and telegraph units associated with the Guards district began leaving for Siberia in October.",
        3:"During the Siberian intervention, the division operated in the Transbaikal region.",
        5:"The Army sent troops from the division to suppress the August rice riots.",
        7:"In August, the main body of the division moved from Manchuria to join the Siberian intervention.",
        12:"The division landed at Vladivostok and occupied Khabarovsk in September. At home, the 14th and 47th Infantry also provided troops during the rice riots."
      };
      if(deployment[n]) notes.push(deployment[n]);
      if(n===1){
        sources.push(decemberOrder);
        notes.push("The December army order added a motor transport detachment. The order gives no company breakdown.");
      }
      if(n===15) notes.push("The 21st Field Artillery kept two field battalions. The 1918 plan assigned it a horse artillery battalion of two batteries, shown separately.");
      if([1,2,3,14,16,18].includes(n)) notes.push("Plans called for 15 cm howitzers in one artillery battalion. Budget cuts prevented delivery, so all three battalions show field guns.");
    }
    return notes;
  }

  function home([station,first,second],n,year){
    const sources=[atlas,districtOrder,jacar(n),artilleryHistory];
    const notes=history(n,year,sources);
    notes.push("Stations follow the Army’s home roster. The table lists four infantry regiments in sequence, shown here in pairs under the two brigade headquarters.");
    return {id:n?"div"+n:"guards",kind:n?"inf":"guards",number:n?String(n):"G",title:name(n),japanese:n?"第"+n+"師団":"近衛師団",station,date:date(year),notes,sources,
      groups:[brigade(first,!n),brigade(second,!n),troops(n,station,year)]};
  }

  // Before April 1919 the 39th served under the 19th Division, and the
  // 40th reported directly to the garrison command. The postwar pairing
  // in the divisional histories would duplicate the 77th and 78th here.
  const koreanRoster=["National Institute of Korean History · garrisons, formation dates and transfers","https://hgis.history.go.kr/samil/home/document/select_suppress_army_list.do"];
  const koreanMap=["Hosei University · Japanese garrison in Korea, p. 42 and note 61","https://oisr-org.ws.hosei.ac.jp/images/oz/contents/728_02.pdf#page=27"];
  const engineerAccount=["Hoeryŏng guide · 19th Engineer Battalion, p. 26","https://upload.wikimedia.org/wikipedia/commons/6/6d/CNTS-00048002783_%E6%9C%83%E5%AF%A7%E5%AE%89%E5%85%A7.pdf#page=40"];

  function korea(n,year){
    const north=n===19,station=north?"Ranam":"Yongsan";
    const sources=[koreaOrder,jacar(n),koreanRoster];
    const record={id:"div"+n,kind:"inf",number:String(n),title:name(n),japanese:"第"+n+"師団",station,date:date(year),sources};
    if(year===1915){
      const activation=north?"The 19th Division opened its headquarters in Ranam in spring 1916.":"The 40th Brigade began to form in 1916. The 20th Division opened its headquarters at Yongsan in April 1919.";
      return {...record,title:name(n)+" · authorized",
        notes:["Japan approved two permanent divisions for colonial Korea in May 1915. The December order established their districts and allowed units to serve temporarily at other stations.",activation],
        groups:[{title:"December authorization",units:[
          {title:"Planned division headquarters",short:String(n),kind:"hq",level:"list",station,note:"No active division headquarters in 1915."}
        ]}]};
    }
    sources.push(koreanMap);
    if(north){
      sources.push(engineerAccount,artilleryHistory);
      return {...record,notes:[
        "The 19th Division established its headquarters at Ranam in spring 1916. Its brigades covered northern Korea and the routes toward the Chinese and Russian borders.",
        "The 39th Brigade and its 77th and 78th Regiments remained here until April 1919. The 38th Brigade appears in the later establishment.",
        "The Hoeryŏng garrison history identifies the engineer battalion formed there on 1 April 1916 as the 19th. The Hosei study lists the 15th at Hamhŭng instead. The chart follows the local history."
      ],groups:[
        brigade([37,"Ranam",73,"Ranam",74,"Hamhŭng"]),
        brigade([39,"Pyongyang",77,"Pyongyang",78,"Yongsan"]),
        {title:"Divisional troops",units:[
          unit(27,"Cavalry Regiment","cav","reg",station),
          fieldArtillery(25,station,year),
          unit(19,"Engineer Battalion","pioneer","bn","Hoeryŏng")
        ]}
      ]};
    }
    return {...record,title:"40th Infantry Brigade",japanese:"歩兵第40旅団",number:"40",level:"brigade",
      notes:[
        "The 40th Infantry Brigade reported directly to the Japanese garrison command in Korea from April 1916. Its two infantry regiments served at Yongsan and Daegu.",
        "The 20th Division headquarters opened in April 1919. The 39th Brigade joined it from the 19th Division, alongside the 40th Brigade."
      ],
      groups:[{title:"Infantry regiments",units:[
        unit(79,"Infantry Regiment","inf","reg",station),
        unit(80,"Infantry Regiment","inf","reg","Daegu")
      ]}]};
  }

  window.JPDivisions=year=>{
    year=Number(year);
    const records=districts.map((row,n)=>home(row,n,year));
    if(year>=1915) records.push(korea(19,year),korea(20,year));
    return records;
  };
})();
