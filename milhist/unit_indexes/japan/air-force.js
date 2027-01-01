"use strict";
(()=>{
  const mod="https://www.mod.go.jp/asdf/";
  const sources=[
    ["Air Self-Defense Force · organization and stations",mod+"about/organization/about/"],
    ["Fuchu Air Base · command history",mod+"fuchu/base/history/"],
    ["J-HangarSpace · air wings, fighter and reconnaissance squadrons","https://www.j-hangarspace.jp/jasdf-squadron-histories"],
    ["J-HangarSpace · flying schools, training and transport squadrons","https://www.j-hangarspace.jp/jasdf-squadron-histories-2"]
  ];
  const ordinal=n=>n+(n%100>=11&&n%100<=13?"th":({1:"st",2:"nd",3:"rd"}[n%10]||"th"));
  const unit=(short,title,station,note,profile,link)=>({kind:"airforce",level:"list",short,title,station,note,equip:note,profile,link});
  const group=(title,...units)=>({title,units:units.flat()});
  // Wing assignments and principal aircraft change independently. Each pair
  // starts in the named year and continues until the next entry.
  const assignments=[
    [1,1956,1979,[1956,1],[1956,"F-86F"]],
    [2,1956,1965,[1956,1],[1956,"F-86F"]],
    [3,1956,null,[1956,2,1963,4,1964,81,1978,3,2020,7],[1956,"F-86F",1978,"F-1",2001,"F-2"]],
    [4,1957,1975,[1957,2,1961,6],[1957,"F-86F"]],
    [5,1957,1971,[1957,1,1958,4],[1957,"F-86F"]],
    [6,1959,null,[1959,2,1960,5,1964,8],[1959,"F-86F",1980,"F-1",2006,"F-2"]],
    [7,1960,1977,[1960,4],[1960,"F-86F"]],
    [8,1960,null,[1960,4,1961,6,1964,82,1967,3,2016,8],[1960,"F-86F",1980,"F-1",1997,"F-4EJ Kai",2009,"F-2"]],
    [9,1961,1965,[1961,7],[1961,"F-86F"]],
    [10,1962,1977,[1962,5,1964,8],[1962,"F-86F"]],
    [101,1958,1968,[1958,3],[1958,"F-86D"]],
    [102,1959,1967,[1959,3],[1959,"F-86D"]],
    [103,1960,1968,[1960,2],[1960,"F-86D"]],
    [105,1962,1967,[1962,3],[1962,"F-86D"]],
    [201,1963,1974,[1963,2],[1963,"F-104J"]],
    [201,1986,null,[1986,2],[1986,"F-15J"]],
    [202,1964,2000,[1964,5],[1964,"F-104J",1982,"F-15J"]],
    [203,1964,null,[1964,2],[1964,"F-104J",1984,"F-15J"]],
    [204,1964,null,[1964,5,1985,7,2009,83,2016,9],[1964,"F-104J",1985,"F-15J"]],
    [205,1965,1981,[1965,6],[1965,"F-104J"]],
    [206,1965,1978,[1965,7],[1965,"F-104J"]],
    [207,1966,1986,[1966,7,1972,83],[1966,"F-104J"]],
    [301,1973,null,[1973,7,1985,5,2016,7,2020,3],[1973,"F-4EJ",2020,"F-35A"]],
    [302,1974,null,[1974,2,1985,83,2009,7,2019,3],[1974,"F-4EJ",2019,"F-35A"]],
    [303,1976,null,[1976,6],[1976,"F-4EJ",1987,"F-15J",2025,"F-35A / F-15J"]],
    [304,1977,null,[1977,8,2016,9],[1977,"F-4EJ",1990,"F-15J"]],
    [305,1978,null,[1978,7,2016,5],[1978,"F-4EJ",1993,"F-15J"]],
    [306,1981,null,[1981,6],[1981,"F-4EJ",1997,"F-15J"]],
    [21,1976,null,[1976,4],[1976,"T-2",2004,"F-2B"],"Fighter Training"],
    [22,1978,2001,[1978,4],[1978,"T-2"],"Fighter Training"],
    [31,1989,null,[1989,1],[1989,"T-4"],"Training"],
    [32,1990,null,[1990,1],[1990,"T-4"],"Training"],
    [33,1964,1989,[1964,1],[1964,"T-33A"],"Training"],
    [35,1973,1991,[1973,4,1979,1],[1973,"T-33A"],"Training"]
  ];
  const profile=type=>({
    "F-86F":"sabre","F-86D":"sabre","F-1":"f1","F-2":"f2","F-2B":"f2","F-104J":"starfighter",
    "F-15J":"eagle","F-4EJ":"phantom","F-4EJ Kai":"phantom","F-35A":"lightning","F-35A / F-15J":"lightning",
    "T-4":"trainer","T-2":"f1","T-33A":"trainer"
  })[type];

  window.JPAir=y=>{
    if(y<1954)return [];
    const list=[],wings=new Map();
    const at=(...a)=>{for(let i=a.length-2;i>=0;i-=2)if(y>=a[i])return a[i+1]};
    const add=(id,title,japanese,number,station,notes,groups,parent,level="list")=>{
      const record={id,title,japanese,number,station,notes:[notes],groups,parent,level,kind:"airforce",date:String(y),sources:[...sources]};
      list.push(record);
      return record;
    };
    const link=d=>unit(d.number,d.title,d.station,"",null,d.id);
    const ops=[],schools=[],airlift=[];
    const defense=add("air-defense",y<1957?"Air Self-Defense Force":y===1957?"Air Group Headquarters":"Air Defense Command",
      y<1957?"航空自衛隊":y===1957?"航空集団司令部":"航空総隊",y<1957?"ASDF":"ADC",at(1954,"Japan",1957,"Fuchu",2012,"Yokota"),
      y<1957?"The new service began with schools and provisional flying units. Japan established its first air wing in December 1955.":
      "The directory groups operational wings by their normal bases. Squadron transfers and aircraft conversions appear once in the year of change.",[]);
    const training=add("air-training",y>=1989?"Air Training Command":"Flying schools and training wings",y>=1989?"航空教育集団":"飛行教育",
      "TR",y>=1989?"Hamamatsu":"Japan","Training units supplied pilots for the operational wings. The training command dates from 1989.",[]);
    for(const [n,start,end,base] of [
      [1,1955,null,at(1955,"Tsuiki",1956,"Hamamatsu")],[2,1956,null,at(1956,"Hamamatsu",1957,"Chitose")],
      [3,1957,null,at(1957,"Matsushima",1958,"Komaki",1978,"Misawa")],[4,1958,null,"Matsushima"],
      [5,1959,null,at(1959,"Matsushima",1961,"Nyutabaru")],[6,1961,null,"Komatsu"],
      [7,1961,null,at(1961,"Matsushima",1962,"Iruma",1965,"Hyakuri")],[8,1964,null,"Tsuiki"],
      [9,2016,null,"Naha"],[81,1964,1978,at(1964,"Hachinohe",1971,"Misawa")],[82,1964,1967,"Iwakuni"],[83,1972,2016,"Naha"]
    ]){
      if(y<start||end&&y>=end)continue;
      const school=n===1||n===4&&y>=1964;
      const title=y===1955?"Air Wing":(n===83&&y===1972?"Provisional ":"")+ordinal(n)+(n>=81&&n!==83?" Air Group":" Air Wing");
      const flying=[];
      const wing=add("air-"+n,title,y===1955?"航空団":`第${n}航空${n===81||n===82?"隊":"団"}`,y===1955?"AW":n,base,
        "The roster lists selected flying units and their principal aircraft. The station identifies the wing’s home base. Detachments could operate elsewhere.",
        [{title:"Flying units",units:flying}],school?training.id:defense.id);
      wings.set(n,flying);
      (school?schools:ops).push(link(wing));
      if(n===83)wing.successor="air-9";
      if(n===4&&y>=1994)flying.push(unit(11,(y===1994?"Provisional ":"")+"11th Squadron · Blue Impulse",base,"T-4","trainer"));
      if(n===7&&y===1972||n===3&&y===2018||n===5&&y>=2025){
        const t=n===7?"F-4EJ":n===3?"F-35A":"F-35B";
        flying.push(unit("P","Provisional "+t+" Squadron",base,t,t==="F-4EJ"?"phantom":"lightning"));
        if(n===5&&y===2026)wing.notes.push("The service plans to convert the provisional F-35B unit to an operational squadron, provisionally numbered 202. This record retains the provisional unit pending a dated activation.");
        if(n===5)wing.sources.push(["JASDF · provisional squadron at Nyutabaru and planned conversion",mod+"en/20261120gaiyoue.pdf#page=62"]);
      }
      if(n===6&&y>=2025)wing.sources.push(["JASDF · F-35A arrival at Komatsu",mod+"report/uploads/docs/20250428j.pdf"],
        ["The Aviationist · 303rd Squadron conversion","https://theaviationist.com/2025/12/12/chitose-set-to-be-japans-next-f-35a-base/"]);
    }
    for(const [n,start,end,bases,types,role] of assignments){
      if(y<start||end&&y>=end)continue;
      const t=at(...types);
      wings.get(at(...bases)).push(unit(n,ordinal(n)+(role?" "+role:"")+" Squadron","",t,profile(t)));
    }
    for(const flying of wings.values())if(!flying.length){
      const note=y===1955?"F-86F training · 1st Squadron formed in January 1956":y===1957?"The 101st Squadron followed in 1958.":"The first squadrons joined in 1960.";
      flying.push(unit("HQ","Wing headquarters","",note,y===1955?"sabre":null));
    }
    if(ops.length)defense.groups.push(group("Operational wings and groups",ops));
    if(y>=1961&&y<2020)defense.groups.push(group("Reconnaissance",[
      unit(501,"501st Reconnaissance Squadron",at(1961,"Matsushima",1962,"Iruma",1975,"Hyakuri"),y<1974?"RF-86F":"RF-4E",y<1974?"sabre":"phantom")
    ]));
    if(y>=1958){
      const home=y<1960?"Hamamatsu":"Iruma";
      const locations=[
        ["Chitose",1959],["Komaki",1959,1971],["Nyutabaru",1960],["Matsushima",1960],
        ["Komatsu",1961],["Ashiya",1961],["Iruma",1963,1968],["Hyakuri",1965],["Niigata",1967],
        ["Hamamatsu",1971],["Naha",1972],["Akita",1987]
      ];
      const detachments=locations.filter(([,start,end])=>y>=start&&(!end||y<end)).map(([place])=>
        unit("SAR",(place==="Naha"&&y===1972?"Provisional ":"")+place+" Rescue "+(y<1964?"Detachment":"Squadron"),place));
      const rescueGroups=[group("Headquarters and flight equipment",unit("HQ","Air rescue headquarters",home),
        unit("SAR","Rescue helicopters","Service examples",at(1958,"H-19C",1967,"KV-107II",1991,"KV-107II and UH-60J",2010,"UH-60J"),at(1958,"h19",1967,"chinook",2010,"hawk")),
        unit("SAR","Search aircraft","Service examples",at(1958,"T-6G",1967,"MU-2S",1995,"U-125A"),at(1958,"texan",1967,"mu2",1995,"u125")))];
      if(detachments.length)rescueGroups.push(group("Rescue stations",detachments));
      if(y>=1987)rescueGroups.push(group("Helicopter airlift",
        [["Iruma",1987],["Misawa",1989],["Naha",1992],["Kasuga",1992]].filter(([,start])=>y>=start)
          .map(([place])=>unit("CH",(y===1987?"Provisional ":"")+place+" Helicopter Airlift Squadron",place,"CH-47J","chinook"))));
      const rescue=add("air-rescue",at(1958,"Air Rescue Squadron",1961,"Air Rescue Group",1971,"Air Rescue Wing"),
        at(1958,"救難航空隊",1961,"航空救難群",1971,"航空救難団"),"SAR",home,
        "The first rescue unit formed at Hamamatsu in 1958. The equipment examples cover the rescue service as a whole. Each station had its own conversion schedule.",
        rescueGroups,y>=2013?defense.id:y>=1989?"air-support":undefined);
      rescue.sources=[["Air Rescue Wing · stations and transfers",mod+"arw/syoukai/ennkaku/ennkaku.html"],
        ["J-HangarSpace · rescue operations, aircraft and airlift squadrons","https://www.j-hangarspace.jp/jasdf-squadron-histories-3"]];
    }
    if(y>=1983){
      const radar=add("air-warning",at(1983,"Provisional Airborne Warning Squadron",1986,"Airborne Warning and Control Group",2020,"Airborne Warning and Control Wing"),
        at(1983,"臨時警戒航空隊",1986,"警戒航空隊",2020,"警戒航空団"),"AEW",at(1983,"Misawa",2005,"Hamamatsu"),
        "The first airborne early warning unit flew E-2Cs from Misawa. Later additions included the E-767 at Hamamatsu and a second E-2 squadron at Naha.",
        [group("Warning and control squadrons",
          unit(y>=1986?601:"P",y>=1986?"601st Squadron":"Provisional Squadron","Misawa",y>=2020?"E-2 series":"E-2C","hawkeye"),
          ...y>=2005?[unit(y>=2014?602:"AW",y>=2014?"602nd Squadron":"Airborne Warning and Control Squadron","Hamamatsu","E-767","awacs")]:[],
          ...y>=2014?[unit(603,"603rd Squadron","Naha","E-2C","hawkeye")]:[])],defense.id);
      radar.sources.push(["Airborne Warning and Control Wing · organization",mod+"awcw/second/third/index6.html"]);
    }
    if(y>=1958){
      const regions=["Northern","Central","Western","Southwestern"];
      defense.groups.push(group("Regional air defense",regions.slice(0,y<1961?2:y<1973?3:4).map((name,i)=>
        unit(["N","C","W","SW"][i],name+" Air Defense "+(i===3&&y<2017?"Composite Wing":"Force"),["Misawa","Iruma","Kasuga","Naha"][i]))));
      defense.sources.push(["Air Self-Defense Force · development of regional commands",mod+"special/uploads/docs/gaiyou2024_2.pdf#page=3"]);
    }
    if(y>=1955&&y<1958){
      const early=add("air-support","Provisional Miho Air Transport Group","臨時美保派遣隊","AT","Miho",
        "The transport unit started at Tachikawa in February 1955 and moved to Miho in June.",
        [group("Transport",unit("TR","Air transport detachment","Miho","C-46","dakota"))]);
      early.sources=[["J-HangarSpace · Tachikawa and Miho transport units","https://www.j-hangarspace.jp/jasdf-squadron-histories-3"]];
    }
    if(schools.length)training.groups.push(group("Training wings",schools));
    const flyingSchools=[
      unit(11,at(1954,"Flying Training School",1955,"1st Flying Training School",1959,"11th Flying Training Wing"),at(1954,"Hamamatsu",1959,"Ozuki",1964,"Shizuhama")),
      unit(13,at(1954,"Provisional Matsushima Air Group",1955,"2nd Flying Training School",1959,"13th Flying Training Wing"),at(1954,"Matsushima",1962,"Ashiya"))
    ];
    if(y>=1955)flyingSchools.push(unit(12,at(1955,"Hofu branch school",1959,"12th Flying Training Wing"),"Hofu"));
    if(y<1964)flyingSchools.push(unit(16,at(1954,"Provisional Ashiya Air Group",1955,"Provisional Tsuiki Air Group",1957,"3rd Flying Training School",1959,"16th Flying Training Wing"),y===1954?"Ashiya":"Tsuiki","T-33A","trainer"));
    if(y>=1957&&y<1963)flyingSchools.push(unit(17,y<1959?"Nyutabaru branch school":"17th Flying Training Wing","Nyutabaru","T-33A","trainer"));
    if(y>=2000)flyingSchools.push(unit(23,"23rd Fighter Training Squadron","Nyutabaru","F-15J/DJ","eagle"));
    training.groups.push(group("Flying schools and specialist training",flyingSchools));
    if(y>=1958){
      const lift=(n,title,station,type,profile)=>unit(n,ordinal(n)+" "+title+" Squadron",station,type,profile);
      const base=y<1978?"":" Tactical Airlift Group";
      const region=(n,station,units)=>airlift.push(group(base?ordinal(n)+base+" · "+station:station,units));
      const komaki=at(1958,"Miho",1978,"Komaki"),iruma=y<1968?"Kisarazu":"Iruma";
      region(1,komaki,[lift(401,"Airlift",komaki,at(1958,"C-46",1978,"C-1",1985,"C-130H"),at(1958,"dakota",1978,"transport",1985,"hercules")),
        ...y>=2009?[lift(404,"Tanker",komaki,"KC-767","tanker")]:[]]);
      region(2,iruma,[lift(402,"Airlift",iruma,at(1958,"C-46",1974,"C-1",2025,"C-2"),y<1974?"dakota":"transport")]);
      if(y>=1978)region(3,"Miho",[lift(403,"Airlift","Miho",at(1978,"YS-11",2017,"C-2"),y<2017?"turboprop":"transport"),
        ...y>=2020?[lift(405,"Air Refueling","Miho","KC-46A","tanker")]:[]]);
      add("air-support",y<1989?"Air Transport Wing":"Air Support Command",y<1989?"輸送航空団":"航空支援集団","AT",y<1989?"Japan":"Fuchu",
        "The airlift squadrons appear under three numbered groups from 1978. The new support command took over air transport in 1989.",airlift);
    }
    if(y<1957)defense.groups.push(group("Flying training",[link(training)]));
    if(y>=2020){
      const space=add("space",at(2020,"Space Operations Squadron",2022,"Space Operations Group",2026,"Space Operations Wing"),
        at(2020,"宇宙作戦隊",2022,"宇宙作戦群",2026,"宇宙作戦団"),"SP","Fuchu",
        "The first squadron formed in 2020. The service organized a group in 2022 and established the wing on 23 March 2026.",
        [group(y>=2026?"1st Space Operations Group":"Fuchu",
          unit(y<2023?"SP":1,y<2023?"Space Operations Squadron":"1st Space Operations Squadron","Fuchu"),
          ...y>=2026?[unit(3,"3rd Space Operations Squadron","Fuchu")]:[],
          ...y>=2023?[unit("S1",(y>=2024?"1st ":"")+"Space Systems Management Squadron","Fuchu")]:[]),
          ...y>=2023?[group(y>=2026?"2nd Space Operations Group":"Hofu North",
            unit(2,"2nd Space Operations Squadron","Hofu North"),
            ...y>=2026?[unit(4,"4th Space Operations Squadron","Hofu North")]:[],
            ...y>=2024?[unit("S2","2nd Space Systems Management Squadron","Hofu North")]:[])]:[]]);
      space.kind="space";
      if(y>=2026)space.groups.push(group("Base services",unit("HQ","Base Support Group","Fuchu")));
      space.sources=[["Space Operations Wing · organization",mod+"ssa/about/org/"],["Space Operations Wing · history",mod+"ssa/about/history/"]];
    }
    return list;
  };
})();
