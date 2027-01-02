"use strict";
(()=>{
  const {R,G}=window.Century;
  const army=["Adrian J. English · An outline history of the Paraguayan Army","https://www.histarmar.com.ar/archivo/ArmadasExtranjeras/Paraguay/EjercitoParaguayo-breveHistoria.htm"];
  const early="early",chaco="chaco",post="postwar",late="modern";
  const infantry={1:"Dos de Mayo",2:"Ytororó",3:"Corrales",4:"Curupayty",5:"General Díaz",6:"Boquerón",7:"24 de Mayo",8:"Piribebuy",9:"Itá Ybaté",10:"Sauce",12:"Rubio Ñu",13:"Tuyutí",14:"Cerro Corá",15:"Lomas Valentinas",16:"Mariscal López",17:"Yataity Corá",18:"Pitiantuta",19:"General Escobar",20:"Acá Yuasa",21:"Humaitá",26:"Cerro León",27:"General Garay"};
  const cavalry={1:"Valois Rivarola",2:"Coronel Toledo",3:"Coronel Mongelós",4:"Acá Carayá",5:"Acá Verá",6:"General Caballero",7:"General San Martín",8:"General Duarte",9:"Capitán Bado",10:"Coronel Oviedo"};
  const ri=(n,note="",bns="",name=infantry[n])=>`inf|reg|${n}|RI ${n} · ${name}|${note}|${bns}`;
  const rc=(n,note="",arms="cav")=>`${arms}|reg|${n}|RC ${n} · ${cavalry[n]}|${note}|0|3`;
  const group=(n,units,place="")=>G(`Infantry Division ${n}${place?" · "+place:""}`,units,"inf","division",n);
  const horse=(n,units,place="")=>G(`Cavalry Division ${n}${place?" · "+place:""}`,units,"cav","division",n);
  const serial=(n,kind,name)=>Array.from({length:n},(_,i)=>`${kind}|bn|${i+1}|${name} ${i+1}`);
  R(early,1905,"EP","Regular army after the 1904 revolution","army","army","Paraguay",
    "The army numbered roughly 2,000 men after the Liberal victory. The government also established a military school in 1905. Numbers within each arm indicate positions.",[army],[
      G("Regular troops",[...serial(2,"inf","Infantry battalion"),"cav|reg|C|Cavalry regiment","art|co|1|Field battery 1","art|co|2|Field battery 2"]),
      G("Military education",["command|list|EM|Military School"])
    ]);
  R(early,1922,"EP","Civil war · government detachments","command","army","Asunción and Paraguarí",
    "The government formed two combined detachments of about 1,000 men each after the provincial uprising. Their opponents included the garrisons of Military Zones II and IV.",[army],[
      G("Government forces",["inf|list|I|Destacamento I","inf|list|II|Destacamento II"]),
      G("Initial rebel garrisons",["command|list|II|Military Zone II","command|list|IV|Military Zone IV"])
    ]);
  R(early,1927,"CH","Peacetime Chaco garrison","inf","command","Chaco",
    "One battalion and three independent companies covered the Chaco with smaller cavalry and machine gun elements. A third composite regiment was still forming at Encarnación.",
    [army,["Gustavo Riart · El Partido Liberal y el Ejército","https://www.portalguarani.com/2740_gustavo_riart__/20677_el_partido_liberal_y_el_ejercito__por_gustavo_riart.html"]],[
      G("Infantry",["inf|bn|B|Garrison infantry battalion",...[1,2,3].map(n=>`inf|co|${n}|Independent company ${n}`)]),
      G("Attached elements",["cav|list|C|Cavalry troop","mg|list|MG|Machine gun section"])
    ]);
  const before="July 1932";
  const first=(n,hq,groups)=>R(chaco,1932,n,"Infantry Division "+n,"inf","division",hq,
    "The unit strengths are figures for the opening of hostilities. Mobilisation changed both the divisional assignments and the strengths.",[army],groups,before);
  R(chaco,1932,"EP","Army at the outbreak of the Chaco War","army","army","Paraguay",
    "The army had 3,759 personnel against an establishment of 4,311. The third division was forming and the planned cavalry division remained incomplete.",[army],[
      G("Divisions",[1,2,3].map(n=>`inf|list|${n}|Infantry Division ${n}`)),
      G("Cavalry awaiting divisional organisation",[rc(1,"Puerto Pinasco · 252 personnel"),rc(3,"Villa Hayes · 272 personnel")])
    ],before);
  first(1,"Isla Poí",[G("Infantry",[ri(2,"Isla Poí · 631 personnel"),ri(4,"Puerto Casado · 631 personnel")]),
    G("Other arms",[rc(2,"Puerto Pinasco · 254 personnel"),"art|bn|2|GA 2 · Coronel Hermosa|Puerto Casado · 170 personnel","pioneer|bn|1|BZ 1 · General Aquino|Punta Rieles · 100 personnel"])]);
  first(2,"Concepción",[G("Infantry",[ri(1,"514 personnel"),ri(3,"444 personnel")]),G("Divisional artillery",["art|bn|1|GA 1 · General Bruguez|Paraguarí · 300 personnel"])]);
  first(3,"Bahía Negra",[G("Forming division",[ri(5,"Bahía Negra · 753 personnel"),"marine|list|O|Olimpo Detachment|Marines and coastal artillery · roughly 250 personnel"])]);
  R(chaco,1933,"5","5th Infantry Division · Nanawa","inf","division","Fortín Nanawa",
    "The four regiments in the fort’s defence included two infantry and two cavalry units. The squadron diagrams show the cavalry organisation before dismounting.",
    [["Chamber of Deputies of Paraguay · Commemoration of the defence of Nanawa","https://silpy.congreso.gov.py/web/descarga/sesion-123634?preview=#page=3"],army],[
      G("Infantry",[ri(7),ri(13)]),G("Cavalry",[rc(4),rc(5)])
    ],"1933 · defence of Nanawa");
  const battle=(corps,groups,ga,rz)=>R(chaco,1934,corps,"Army Corps "+corps,"command","corps","Chaco front",
    "Following the truce after Campo Vía, the army deployed its divisions in three corps. The regimental assignments reflect the reorganisation before later transfers.",[army],[
      ...groups,G("Corps troops",[`art|bn|${ga}|Artillery Group ${ga}`,`pioneer|reg|${rz}|Engineer Regiment ${rz}`])
    ],"Early 1934");
  battle("I",[group(2,[ri(1),ri(3),ri(10)]),group(7,[ri(9),ri(12),ri(17)]),group(8,[ri(16),ri(18),"inf|reg|40|Batallón Cuarenta Regiment",rc(9)])],1,1);
  battle("II",[group(1,[ri(2),ri(4),ri(19),rc(2)]),group(6,[ri(5),ri(8),ri(14)]),horse(1,[rc(1),rc(7)])],3,4);
  battle("III",[group(4,[ri(6),ri(20),rc(3)]),group(3,[ri(21),ri(26),rc(8)]),group(5,[ri(7),ri(13),rc(6)]),horse(2,[rc(4),rc(5),rc(10)])],2,3);
  R(post,1947,"EP","Civil war · infantry divisions","inf","army","Camacho and Concepción",
    "Both infantry divisions rebelled. Each regiment had two battalions. The 1947 roster assigns different numbers to Dos de Mayo and Ytororó from those in the 1932 roster.",[army],[
      group(1,[ri(2,"",2,"Dos de Mayo"),ri(4,"",2),"cav|co|C|Cavalry squadron"],"Camacho"),
      group(2,[ri(1,"",2,"Ytororó"),ri(3,"",2),"cav|co|C|Cavalry squadron"],"Concepción")
    ],"March 1947");
  R(post,1947,"G","Civil war · government troops","command","army","Asunción and Campo Grande",
    "The government retained the cavalry division with three squadrons per regiment, the independent infantry regiment and elements of the supporting arms.",[army],[
      horse(1,[rc(1),rc(2),rc(3)],"Campo Grande"),
      G("Independent units",[ri(14,"Asunción",2),"art|reg|1|RA 1 · General Bruguez|Paraguarí · one active group|1","pioneer|list|1|RZ 1 · General Aquino|Villa Hayes · elements only","signal|reg|S|Signals Regiment|Asunción|1"])
    ],"March 1947");
  const army80=(n,place,groups)=>R(late,1980,n,"Army Corps "+n,"command","corps",place,
    "The November reorganisation grouped the divisions into three corps. This chart shows the main permanent regiments. Most infantry regiments maintained one battalion.",[army],groups,"November 1980");
  const cadre=(n,reg,place)=>group(n,[ri(reg,"Permanent element",1)],place);
  army80("I","Asunción",[cadre(1,14,"Asunción"),cadre(3,8,"San Juan Bautista"),horse(1,[1,2,3,4].map(n=>rc(n,"","recon")),"Campo Grande")]);
  army80("II","Villarrica",[cadre(2,27,"Villarrica"),cadre(4,5,"Concepción"),cadre(5,15,"Puerto Stroessner")]);
  army80("III","Mariscal Estigarribia",[cadre(6,6,"Mariscal Estigarribia"),cadre(7,10,"Campo Jurado"),cadre(8,4,"Mayor Lagerenza")]);
  R(late,1980,"REP","Presidential Escort Regiment","guards","reg","Asunción",
    "Army headquarters retained direct control of the escort regiment, which combined infantry, police, armour and artillery.",[army],[
      G("Regimental elements",["inf|bn|I|Infantry battalion","guards|bn|PM|Military police battalion","armor|list|A|Armoured detachment","art|co|B|Field battery"])
    ],"November 1980");
  R(late,1988,"CS","Combat Support Command","command","command","Paraguay",
    "The country study lists three artillery and six engineer battalions. Engineers also supported civil construction. The number labels indicate positions in the list.",
    [["Library of Congress · Paraguay, national security and army organisation","https://tile.loc.gov/storage-services/master/frd/frdcstdy/pa/paraguaycountrys00hanr_0/paraguaycountrys00hanr_0.pdf#page=261"],army],[
      G("Artillery",serial(3,"art","Artillery battalion")),G("Engineer command",serial(6,"pioneer","Engineer battalion")),
      G("Communications command",["signal|bn|S|Signals and transport battalion"])
    ]);
  R(late,1991,"I","Army Corps I · cavalry reorganisation","command","corps","Campo Grande",
    "The first corps became a cavalry command. Two new cavalry divisions took over missions from former infantry formations.",[army],[
      horse(1,[1,2,3,4].map(n=>rc(n,"","recon")),"Campo Grande"),
      horse(2,[rc(5,"","recon"),"inf|bn|F|Frontier battalion"],"Concepción"),
      horse(3,[rc(8,"","recon"),"inf|bn|F|Frontier battalion"],"Curuguaty")
    ],"November 1991");

  R("postwar",1937,"ZM","Territorial establishment · five military areas","army","army","Paraguay",
    "The 1937 yearbook printed this territorial establishment, which includes dispositions dating from before the Chaco War. Companies show the published plan. Actual garrisons after demobilisation could differ.",
    [["League of Nations · 1937 Armaments Year-Book · Paraguay · military areas","https://deriv.nls.uk/dcn23/1952/8738/195287389.23.pdf#page=653"]],[
      G("I · Concepción · infantry regiment",[
        "hq|list|HQ|Regimental staff",
        "art|co|A|Mountain battery",
        "signal|list|S|Signals section",
        "medical|list|M|Army Medical Corps detachment",
        "train|list|I|Intendance detachment"
      ],"inf","reg","I"),
      G("I · Concepción · infantry battalion",[
        "inf|co|1|Rifle company · slot 1",
        "inf|co|2|Rifle company · slot 2",
        "inf|co|3|Rifle company · slot 3",
        "mg|co|MG|Heavy machine-gun company"
      ],"inf","bn","I"),
      G("II · Asunción · infantry regiment",[
        "hq|list|HQ|Regimental headquarters",
        "art|co|A|Mountain battery",
        "signal|list|S|Signals section",
        "medical|list|M|Army Medical Corps detachment",
        "train|list|I|Intendance detachment"
      ],"inf","reg","II"),
      G("II · Asunción · infantry battalion 1",[
        "inf|co|1|Rifle company · slot 1",
        "inf|co|2|Rifle company · slot 2",
        "mg|co|MG|Heavy machine-gun company"
      ],"inf","bn","1"),
      G("II · Asunción · infantry battalion 2",[
        "inf|co|1|Rifle company · slot 1",
        "inf|co|2|Rifle company · slot 2",
        "mg|co|MG|Heavy machine-gun company"
      ],"inf","bn","2"),
      G("II · Asunción · cavalry regiment",[
        "hq|list|HQ|Regimental headquarters",
        "cav|co|1|Mounted squadron · slot 1",
        "cav|co|2|Mounted squadron · slot 2",
        "cav|co|3|Mounted squadron · slot 3",
        "mg|list|MG|Mounted machine-gun section",
        "medical|list|M|Army Medical Corps detachment",
        "train|list|I|Intendance detachment"
      ],"cav","reg","C"),
      G("III · Pilar",[
        "command|list|III|Area headquarters · no standing troops"
      ],"command"),
      G("IV · Encarnación · infantry regiment",[
        "hq|list|HQ|Regimental headquarters",
        "inf|co|1|Sole rifle company of the incomplete battalion",
        "medical|list|M|Army Medical Corps detachment",
        "train|list|I|Intendance detachment"
      ],"inf","reg","IV"),
      G("V · Chaco · infantry battalion",[
        "inf|co|1|Rifle company · slot 1",
        "inf|co|2|Rifle company · slot 2",
        "inf|co|3|Rifle company · slot 3",
        "mg|co|MG|Heavy machine-gun company"
      ],"inf","bn","V"),
      G("V · Chaco · detached companies and sections",[
        "inf|co|1|Separate rifle company · slot 1",
        "inf|co|2|Separate rifle company · slot 2",
        "inf|co|3|Separate rifle company · slot 3",
        "cav|list|C|Cavalry troop",
        "signal|list|S|Signals section",
        "mg|list|MG|Heavy machine-gun section"
      ])
    ]);
  R("postwar",1939,"EP","Postwar force · 1938–39 budget","army","army","Paraguay",
    "The yearbook lists 8,212 budgeted posts across the armed forces. The army had four infantry regiments including one reserve regiment. Company positions below are national totals because the return gives no regimental allocation.",
    [["League of Nations · 1939 Armaments Year-Book · Paraguay · army composition and budget","https://deriv.nls.uk/dcn23/1939/7130/193971305.23.pdf#page=279"]],[
      G("Infantry · 18 companies",[
        "inf|co|1|Rifle company · slot 1",
        "inf|co|2|Rifle company · slot 2",
        "inf|co|3|Rifle company · slot 3",
        "inf|co|4|Rifle company · slot 4",
        "inf|co|5|Rifle company · slot 5",
        "inf|co|6|Rifle company · slot 6",
        "inf|co|7|Rifle company · slot 7",
        "inf|co|8|Rifle company · slot 8",
        "inf|co|9|Rifle company · slot 9",
        "inf|co|10|Rifle company · slot 10",
        "inf|co|11|Rifle company · slot 11",
        "inf|co|12|Rifle company · slot 12",
        "inf|co|13|Rifle company · slot 13",
        "inf|co|14|Rifle company · slot 14",
        "mg|co|1|Heavy machine-gun company · slot 1",
        "mg|co|2|Heavy machine-gun company · slot 2",
        "mg|co|3|Heavy machine-gun company · slot 3",
        "mg|co|4|Heavy machine-gun company · slot 4"
      ]),
      G("Other arms",[
        "cav|reg|C|Cavalry regiment||0|3",
        "mg|list|M|Mounted machine-gun section",
        "art|co|1|Mountain battery · slot 1",
        "art|co|2|Mountain battery · slot 2",
        "pioneer|list|Z|Sapper regiment"
      ]),
      G("Budgeted ranks",[
        {"kind":"hq","level":"co","short":"O","title":"Commissioned ranks","roll":[["Permanent officers",411,"officer"],["Reserve officers",348,"officer"]],"note":"759 officers altogether.","companyRoll":false},
        "inf|list|660|660 noncommissioned officers",
        "inf|list|CM|6,793 corporals and men"
      ],"hq")
    ],"1938–39");
})();
