"use strict";
(()=>{
  // Group the ships by their wartime commands. A flotilla entry without
  // individual ships stops at the level listed in the naval table.
  function ships(title,type,description,names){
    const units=names.split(" ").map(name=>({title:name,kind:type,level:"ship",note:description}));
    return {title,units};
  }
  const listed=(title,note)=>({title,note,kind:"navy",level:"list"});
  const fleets=[
    ["Japanese operational history of the 1914 war with Germany · fleet table, reproduced in Japanese","https://koki.o.oo7.jp/Kriegsgefangene_seto.htm"],
    ["Gordon Smith · Imperial Japanese Navy in World War I","https://www.naval-history.net/WW1NavyJapanese.htm"]
  ];
  function fleet(n,commander,station,notes,groups){
    return {id:"fleet"+n,kind:"navy",level:"fleet",number:String(n),title:["","First","Second","Third"][n]+" Fleet",
      japanese:"第"+["","一","二","三"][n]+"艦隊",station,date:"1914 · War with Germany",notes:["Commander · "+commander+". "+notes],groups,sources:fleets};
  }
  function flotilla(no,leader,divisions){
    return {title:no+" Torpedo Squadron",units:[
      {title:leader,kind:"cruiser",level:"ship",note:"Squadron leader"},
      ...divisions.map(n=>listed(n+" Destroyer Division","Destroyers"))
    ]};
  }
  const pacific=()=>[
    fleet(1,"Katō Tomosaburō","Western Pacific","First Fleet ships took part in the occupation of Germany’s Pacific islands. The chart shows the fleet organization, including ships that remained in other waters.",[
      ships("1st Squadron","battleship","Battleship","Settsu Kawachi Aki Satsuma"),
      ships("3rd Squadron","cruiser","Battlecruiser","Kongō Hiei Kurama Tsukuba"),
      ships("5th Squadron","cruiser","Cruiser","Yahagi Hirado Niitaka Kasagi"),
      flotilla("1st","Otowa",["1st","2nd","17th"])
    ]),
    fleet(2,"Katō Sadakichi","Yellow Sea and Qingdao","The fleet blockaded the German base and supported the siege from the sea. The list includes ships lost during the operation, including Takachiho.",[
      {title:"2nd Squadron",units:[...ships("","battleship","Battleship","Suō Iwami Tango").units,
        ...ships("","battleship","Coast defense ship","Okinoshima Mishima").units]},
      ships("4th Squadron","cruiser","Armored cruiser","Iwate Tokiwa Yakumo"),
      ships("6th Squadron","cruiser","Cruiser","Chitose Chiyoda Akitsushima"),
      flotilla("2nd","Tone",["9th","12th","13th"]),
      {title:"Support and minesweeping",units:[
        ...ships("","auxiliary","Special service","Kumano-maru Takachiho Matsue").units,
        listed("Minesweeping Group A","6 vessels"),listed("Minesweeping Group B","7 vessels")]},
      {title:"Naval aviation",units:[{title:"Wakamiya-maru",kind:"auxiliary",level:"ship",note:"Seaplane carrier · 4 aircraft"}]}
    ]),
    fleet(3,"Tsuchiya Mitsukane","East Asian waters","Cruisers and river gunboats served on the China station. Third Fleet ships also helped protect transports crossing the Indian Ocean.",[
      ships("Cruisers","cruiser","Cruiser","Tsushima Yodo Mogami"),
      ships("Gunboats","gunboat","Gunboat","Saga Uji Sumida Toba Fushimi")
    ])
  ];
  function malta(year){
    const start=year===1917;
    const groups=[
      ships("Flagship","cruiser",start?"Protected cruiser":"Armored cruiser",start?"Akashi":"Izumo"),
      ships("10th Destroyer Flotilla","destroyer","Kaba-class destroyer","Ume Kusunoki Kaede Katsura"),
      ships("11th Destroyer Flotilla","destroyer","Kaba-class destroyer","Kashiwa Matsu Sugi Sakaki")
    ];
    if(!start)groups.push(
      ships("15th Destroyer Flotilla","destroyer","Momo-class destroyer","Hinoki Kashi Momo Yanagi"),
      ships("Loaned destroyers","destroyer","British-built destroyer with a Japanese crew","Sendan Kanran")
    );
    return {id:"malta",kind:"navy",level:"squadron",number:"2",title:"Second Special Squadron",japanese:"第二特務艦隊",date:start?"April 1917":"1918 · Convoy duty",
      station:"Malta",notes:[start?"Rear Admiral Satō Kōzō arrived at Malta with Akashi and eight destroyers. The squadron escorted troop transports and merchant ships across the Mediterranean.":
        "Izumo relieved Akashi as flagship. Four more Japanese destroyers joined the force, and Japanese crews took over two destroyers on loan from Britain.",
        "The 1917 view shows the initial deployment. The 1918 view shows the main escort force before the postwar detachments to northern Europe."],
      groups,sources:[
        ["Japan Center for Asian Historical Records · Second Special Squadron operational reports","https://www.jacar.archives.go.jp/das/meta-en/C10080080100?page=2"],
        ["1914–1918 Online · Japan’s squadron in the Mediterranean","https://encyclopedia.1914-1918-online.net/article/navy-squadron-in-the-mediterranean-japan-1-1/?format=pdf#page=2"],
        ["Japan’s National Institute for Defense Studies · Mediterranean escort duties","https://www.nids.mod.go.jp/english/publication/joint_research/series19/pdf/series19.pdf#page=79"],
        ["Combined Fleet · Izumo’s service history","https://www.combinedfleet.com/Izumo_t.htm"],
        ["Second Special Squadron · destroyer assignments","https://en.wikipedia.org/wiki/2nd_Special_Squadron_(Japanese_Navy)"]
      ]};
  }
  window.JPNavy=year=>year===1914?pacific():year>=1917?[malta(year)]:[];
})();
