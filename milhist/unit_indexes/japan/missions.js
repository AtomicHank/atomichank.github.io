"use strict";
(()=>{
  const archive="https://www.jacar.go.jp/english/exhibition/glossary_en/";
  const mod="https://www.mod.go.jp/";
  const peace=mod+"en/d_act/kokusai_heiwa/";
  const entry=(short,title,station,kind="command",link)=>({short,title,station,kind,level:"list",link});
  const group=(title,...units)=>({title,units:units.filter(Boolean)});
  function demob(y){
    const relief=y>=1948;
    const agencies=y===1945?"Demobilization Ministries":y===1946?"Demobilization Agency":
      y===1947?"Demobilization Bureaus":"Repatriation Relief Agency";
    const bodies=relief?[
      entry("DEM","Demobilization Bureau","Former military personnel"),
      entry("REL","Repatriation Relief Bureau","Reception and relief of returnees")
    ]:[
      entry(1,"First Demobilization "+(y===1945?"Ministry":"Bureau"),"Former Army"+(y===1947?" · Ministry of Health and Welfare":"")),
      entry(2,"Second Demobilization "+(y===1945?"Ministry":"Bureau"),"Former Navy"+(y===1947?" · Prime Minister’s Office":""))
    ];
    const note={
      1945:"After Japan surrendered, the Army and Navy ministries directed demobilization. On 1 December the First and Second Demobilization Ministries took over.",
      1946:"On 15 June a single agency took over both ministries’ work. The two bureaus retained separate responsibilities for former Army and Navy personnel.",
      1947:"On 15 October the government dissolved the Demobilization Agency. The First and Second Bureaus went to separate civilian authorities.",
      1948:"The government combined most demobilization work in January. On 31 May it brought repatriation relief and demobilization together under one agency.",
      1949:"Repatriation and the processing of former military personnel continued under the Ministry of Health and Welfare."
    };
    const groups=[group(relief?"Ministry of Health and Welfare":"Former service responsibilities",...bodies)];
    if(y===1945)groups.push(group("Local demobilization bureaus · former Navy",
      entry("S","Sasebo","Kyushu and Shikoku"),entry("M","Maizuru","Kyoto and neighboring prefectures")));
    groups.push(group("Related maritime work",entry("MS","Minesweeping forces","Japanese waters","navy","sea-mines")));
    return {id:"demob",title:agencies,japanese:y===1945?"第一復員省・第二復員省":relief?"引揚援護庁":y===1946?"復員庁":"第一復員局・第二復員局",
      station:"Tokyo",number:"DEM",kind:"civil",level:"list",date:String(y),groups,notes:[note[y]],
      sources:[["Japan Center for Asian Historical Records · demobilization timeline",archive+"fukuin-hikiage/table/history.html"],
        ["JACAR · Second Demobilization Ministry",archive+"term/0100-0020-0010-0080.html"],
        ["JACAR · Demobilization Bureau","https://www.jacar.go.jp/exhibition/glossary/term/0100-0020-0010-0120-0010.html"],
        ...y===1945?[["JACAR · Sasebo",archive+"term/0100-0020-0010-0080-0010-0090.html"],["JACAR · Maizuru",archive+"term/0100-0020-0010-0080-0010-0100.html"]]:[]]};
  }
  const staff=["HQ","Headquarters staff","Headquarters planning and coordination"];
  const engineer=["ENG","Engineer unit","Construction and repair","pioneer"];
  const liaison=["LNO","Military liaison officers","Mission liaison"];
  // Inclusive deployment years. A short tour can therefore appear in two directories.
  const tours=[
    [1992,1993,"UNTAC","Cambodia",[
      ["OBS","Ceasefire monitors","Observation teams"],["ENG","Engineer unit","Two successive rotations of 600 personnel · road and bridge repairs","pioneer"]]],
    [1993,1995,"ONUMOZ","Mozambique",[staff,["TPT","Movement control unit","Transport coordination","train"]]],
    [1996,2013,"UNDOF","Golan Heights",[staff,["TPT","Transport unit","Supply and transport","train"]]],
    [2002,2004,"UNTAET / UNMISET","East Timor",[staff,engineer]],
    [2007,2011,"UNMIN","Nepal",[liaison]],
    [2010,2012,"UNMIT","Timor-Leste",[liaison]],
    [2010,2013,"MINUSTAH","Haiti",[staff,engineer]],
    [2011,null,"UNMISS","South Sudan",[staff,[...engineer,2012,2017]]],
    [2019,null,"MFO","Sinai Peninsula",[["HQ","Multinational Force and Observers staff","Sharm el-Sheikh · liaison and engineering"]]]
  ];
  function cooperation(y){
    const groups=[];
    for(const [start,end,name,place,units] of tours){
      if(y<start||end&&y>end)continue;
      const roster=units.filter(u=>!u[4]||y>=u[4]&&y<=u[5]).map(u=>entry(...u.slice(0,4)));
      groups.push(group(place+" · "+(place==="East Timor"&&y>2002?"UNMISET":name),...roster));
    }
    if(!groups.length)return;
    const sources=[["Ministry of Defense · deployments, rotations and tasks",peace+"list_pko.html"],
      ["Defense of Japan · peace cooperation assignments",mod+"en/publ/w_paper/wp2023/DOJ2023_EN_Reference.pdf#page=229"]];
    if(y<=1993)sources.push(["Ministry of Foreign Affairs · Cambodia","https://www.mofa.go.jp/policy/un/pko/pamph96/02_2.html"]);
    if(y>=2011)sources.push(["Joint Staff · South Sudan",mod+"js/activity/overseas/pko/unmiss.html"]);
    if(y>=2019)sources.push(["Joint Staff · Sinai",mod+"js/activity/overseas/pko/MFO.html"]);
    return {id:"peace",kind:"mission",level:"list",number:"PK",date:String(y),title:"International peace cooperation",
      station:groups.map(g=>g.title.split(" · ")[0]).join(" · "),japanese:"国際平和協力業務",groups,sources,
      notes:["These Japanese contingents served during part or all of the year. The roster groups successive rotations by mission.",
        ...y>=2019?["The Sinai mission is a multinational observer force separate from United Nations peacekeeping operations."]:[]]};
  }
  window.JPMissions=y=>{
    const records=[];
    if(y<=1949)records.push(demob(y));
    const pko=cooperation(y);
    if(pko)records.push(pko);
    if(y>=2004&&y<=2008)records.push({
      id:"iraq",kind:"mission",level:"list",title:"Iraq reconstruction and airlift",number:"IRQ",station:"Iraq and Kuwait",date:String(y),
      notes:["The ground contingent completed its work at Samawah in 2006. Air transport continued until 2008."],
      groups:[group("Japanese contingents",y<=2006&&entry("GS","Ground reconstruction group","Samawah · water supply, medical aid and repairs","pioneer"),
        {...entry("AS","Air transport unit","Kuwait · C-130H","airforce"),profile:"hercules"})],
      sources:[["Ministry of Defense · operations under special measures laws",peace+"list_sonota.html"],
        ["Ministry of Defense · Iraq reconstruction and transport",peace+"pko/iraq_pko/pdf/iraq.pdf"]]});
    if(y===2011)records.push({
      id:"tohoku",kind:"joint",level:"list",title:"Joint Task Force Tohoku",japanese:"災統合任務部隊",
      number:"TH",date:"March 2011",station:"Northeastern Japan",
      notes:["After the Great East Japan Earthquake and tsunami, the commanding general of the North Eastern Army led a joint relief force. The links lead to the parent commands’ home rosters."],
      groups:[group("Relief force commanders",
        entry("NE","North Eastern Army","Ground relief force and joint headquarters","army","army-northeast"),
        entry("Y","Yokosuka District","Maritime relief force","navy","sea-districts"),
        entry("ADC","Air Defense Command","Air relief force","airforce","air-defense"))],
      sources:[["Defense of Japan 2011 · relief force organization","https://www.clearing.mod.go.jp/hakusho_data/2011/2011/pdf/23t00000.pdf#page=3"],
        ["National Institute for Defense Studies · joint disaster relief","https://www.nids.mod.go.jp/english/event/symposium/pdf/2011/e_06.pdf#page=10"]]});
    if(y===2024)records.push({
      id:"noto",kind:"joint",level:"list",title:"Noto Peninsula earthquake response",japanese:"令和6年能登半島地震に係る災害派遣",
      number:"NT",date:"January–August 2024",station:"Ishikawa and Toyama",
      notes:["The Middle Army commander led a joint task force from 2 January to 2 February. The ground force continued relief work after the task force stood down."],
      groups:[group("Coordinating formations",
        entry("C","Middle Army","Joint task force leadership","army","army-central"),
        entry(10,"10th Division","Received the prefectures’ requests for disaster relief","inf","div10"))],
      sources:[["Defense of Japan 2024 · Noto response","https://www.clearing.mod.go.jp/hakusho_data/2024/html/n310702000.html"],
        ["Joint Staff · completion of the deployment",mod+"js/pdf/2024/p20240902_01.pdf"]]});
    if(y>=2025)records.push({
      id:"joint",kind:"joint",level:"list",title:"Joint Operations Command",japanese:"統合作戦司令部",
      number:"JJOC",date:String(y),station:"Ichigaya, Tokyo",
      notes:["Japan established its permanent Joint Operations Command on 24 March 2025. The links show the three services’ principal operational commands. Their administrative chains remain separate."],
      groups:[group("Service commands",entry("GCC","Ground Component Command","Ground Self-Defense Force","command","gcc"),
        entry("SF","Self Defense Fleet","Maritime Self-Defense Force","navy","sea-fleet"),
        entry("ADC","Air Defense Command","Air Self-Defense Force","airforce","air-defense"))],
      sources:[["Japan Joint Operations Command · establishment and mission",mod+"jjoc/about/message-en.html"],
        ["Ministry of Defense · organization",mod+"en/about/"]]});
    return records;
  };
})();
