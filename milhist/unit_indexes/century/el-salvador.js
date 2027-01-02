"use strict";
(()=>{
  const {R,G}=window.Century;
  const jicaro=["Belligerents in Battle · Jícaro, section 5.4.3","https://www.ryangrauer.com/linked/belligerents_in_battle_codebook__v1.0.pdf#page=64"];
  const plan=["League of Nations · Salvadoran army plan, p. 728","https://deriv.nls.uk/dcn23/1952/8738/195287389.23.pdf#page=738"];
  const corps=["League of Nations · engineers and National Guard, p. 729","https://deriv.nls.uk/dcn23/1952/8738/195287389.23.pdf#page=739"];
  const guard=["League of Nations · National Guard commands, p. 730","https://deriv.nls.uk/dcn23/1952/8738/195287389.23.pdf#page=740"];
  const campaign=["ACIG · Salvadoran forces, 1969","https://acig.org/artman/publish/article_156.shtml"];
  const portillo=["Costa Rican Foreign Ministry · El Portillo, p. 66","https://www.rree.go.cr/files/includes/files.php?id=460&tipo=documentos#page=66"];
  const study=["Library of Congress · 1988 army organisation","https://tile.loc.gov/storage-services/master/frd/frdcstdy/el/elsalvadorcountr00hagg/elsalvadorcountr00hagg.pdf#page=247"];
  const first=["Library of Congress · the Atlacatl Battalion","https://tile.loc.gov/storage-services/master/frd/frdcstdy/el/elsalvadorcountr00hagg/elsalvadorcountr00hagg.pdf#page=258"];
  const mission=["UN Peacekeeping · ONUSAL strength and dates","https://peacekeeping.un.org/sites/default/files/past/onusalfacts.html"];
  const cuts=["UN Secretary-General · S/24833, army demobilisation","https://digitallibrary.un.org/record/154654/files/S_24833-ES.pdf#page=6"];
  const end=["UN Secretary-General · S/25812, paragraphs 16–18","https://digitallibrary.un.org/record/166986/files/S_25812-EN.pdf?ln=en#page=5"];
  const T=(short,title,n,scale=1,kind="inf",role="rifle",label="Personnel")=>({kind,level:"co",short,title,roll:[[label,n,role,scale]],note:label+" · "+n});
  const C=(k,s,t,n="")=>({kind:k,level:"co",short:s,title:t,note:n});

  R("border",1906,"J","Jícaro · Salvadoran and allied troops","inf","list","Jícaro, Guatemala",
    "The battle study estimates 8,500 in the combined force, including 510 Guatemalan rebels. Subtracting the allied contingent gives approximately 7,990 Salvadorans. General Tomás Regalado died in this action.",[jicaro],[
      G("Salvadoran troops",[T("S","Salvadoran force",7990,85,"inf","rifle","Derived estimate")]),
      G("Allies",[T("G","Guatemalan rebels",510,5,"inf","rifle","Estimated")])
    ],"10–11 July 1906");
  const battery=i=>({...C("art",String(i),"Mountain battery "+i,"Four guns per battery. The separate anti-aircraft machine-gun section is listed below."),pieces:4});
  for(let n=1;n<=5;n++){
    R("plan",1933,String(n),"Infantry division "+n+" · proposed establishment","inf","division","El Salvador",
      "The June decree envisaged five divisions as equipment became available. Numbers here distinguish the proposed formations. Each regiment had a headquarters company and three battalions. Each battalion had three rifle companies, a machine-gun company and an auxiliary artillery section.",[plan,corps],[
        G("Infantry",[1,2,3].map(i=>"inf|reg|"+((n-1)*3+i)+"|Infantry regiment "+((n-1)*3+i)+"|Each battalion also had an auxiliary artillery section.|3|3")),
        G("Mountain artillery group",[...[1,2,3].map(battery),"mg|list|AA|One anti-aircraft machine-gun section per battery"],"art"),
        G("Divisional troops",[C("cav","C","Cavalry squadron"),C("mg","AA","Anti-aircraft machine-gun company"),C("pioneer","E","Sapper company"),C("signal","S","Signal company"),"support|list|S|Divisional services"],"support")
      ],"27 June 1933 plan");
  }
  R("plan",1933,"A","Non-divisional troops · proposed establishment","command","list","El Salvador",
    "The decree also provided for two cavalry regiments, a mountain artillery regiment of three groups and a field artillery group. The sapper battalion would train divisional engineers in peacetime.",[plan,corps],[
      ...[1,2].map(n=>G("Cavalry regiment "+n,[C("cav","1","1st squadron"),C("cav","2","2nd squadron")],"cav")),
      ...[1,2,3].map(n=>G("Mountain artillery regiment · group "+n,[1,2,3].map(battery).concat(["mg|list|AA|One anti-aircraft machine-gun section per battery"]),"art")),
      G("Field artillery group",[1,2,3].map(n=>({...C("art",String(n),"Field battery "+n),pieces:4})),"art"),
      G("Sapper battalion",[C("pioneer","1","1st sapper company"),C("pioneer","2","2nd sapper company")],"pioneer")
    ],"27 June 1933 plan");
  R("plan",1933,"GN","National Guard · territorial commands","police","list","El Salvador",
    "The Guard comprised five infantry commands, a cavalry command and a motorcycle section. Each infantry command had one training company and two other companies. Its companies operated three lines of four posts each. The figures illustrate the companies, not the strength of the individual posts.",[corps,guard],[
      ...[1,2,3,4,5].map(n=>G("Infantry command "+n,[C("inf","T","Training company"),C("inf","1","1st company"),C("inf","2","2nd company")])),
      G("Cavalry command",[1,2,3].map(n=>C("cav",String(n),"Squadron "+n+" · three sections")),"cav"),
      G("Other troops",["recon|list|M|Motorcycle section"],"recon")
    ],"Interwar establishment");
  R("honduras",1969,"1","1st Infantry Battalion · El Portillo","inf","bn","Nueva Ocotepeque sector",
    "Major Alirio Huezo commanded the Salvadoran battalion. The campaign account identifies the 1st Company in the fighting on 16 July. Only that company is shown here.",[campaign,portillo],[
      G("1st Infantry Battalion",[C("inf","1","1st Company")])
    ],"16 July 1969");
  R("honduras",1969,"E","Regular army · prewar organisation","inf","list","El Salvador",
    "A campaign survey estimates about 4,500 men in the regular army. The diagram shows the peacetime units before wartime mobilisation.",[campaign],[
      G("Infantry",[1,2,3].map(n=>"inf|bn|"+n+"|Infantry battalion "+n)),
      G("Supporting arms",["cav|co|C|Cavalry squadron","art|bn|A|Artillery battalion"],"support")
    ]);
  R("war",1981,"A","Atlacatl Battalion · formation","inf","bn","El Salvador",
    "The country study identifies Atlacatl as the first of four planned 1,000-man rapid reaction battalions. The diagram illustrates the battalion hierarchy. The 1,000 figure is the planned unit strength.",[first],[
      G("Rapid reaction",["inf|bn|A|Atlacatl Battalion"])
    ]);
  R("war",1988,"FA","Army · principal combat formations","inf","list","El Salvador",
    "The 1988 study estimates 43,000 members. It gives six infantry brigades a combined 22 medium and 14 light battalions. The lists below preserve these totals without assigning units to particular brigades. Numbers distinguish units in each category.",[study],[
      ...[["Medium infantry",22],["Light infantry",14],["Immediate reaction",6]].map(([label,n])=>G(label,Array.from({length:n},(_,i)=>"inf|bn|"+(i+1)+"|"+label+" battalion "+(i+1)))),
      G("Other combat arms",["mech|reg|C|Mechanised Cavalry Regiment||2","art|bn|1|Artillery battalion 1","art|bn|2|Artillery battalion 2","art|bn|3|Artillery battalion 3","pioneer|bn|E|Engineer Battalion"],"support"),
      G("Under air force control",["inf|bn|P|Parachute Battalion","aa|bn|AA|Anti-aircraft artillery battalion"],"airborne"),
      G("Other formations",["inf|list|R|Nine cadre infantry regiments","inf|list|D|Seven military detachments"])
    ]);
  R("peace",1992,"B","Rapid reaction battalions · demobilisation","inf","list","El Salvador",
    "The UN identified Bracamonte and Belloso among the battalions demobilised by 1992. The last of the five rapid reaction battalions covered by the peace plan stood down on 6 February 1993. These diagrams illustrate the units before release.",[cuts,end],[
      G("Battalions standing down",["inf|bn|BR|Bracamonte Battalion","inf|bn|BE|Belloso Battalion"])
    ]);
  for(const [month,n,k,title] of [["February",368,"inf","Military observers"],["May",315,"police","Civilian police"]]){
    R("peace",1992,"UN","ONUSAL · "+title,"command","list","El Salvador",
      "The UN reports the maximum deployments of military observers and civilian police in different months. These are separate peaks and cannot be summed as a single return.",[mission],[
        G("Peak deployment",[T("UN",title,n,k==="inf"?4:3,k,"crew","Deployed")],k)
      ],month+" 1992","un");
  }

  R("border",1932,"ES","Army budget · command and branches","army","army","El Salvador",
    "The army budget allowed 2,919 posts. The National Guard and navy had separate returns. These charts show branch personnel, with 82 cadets excluded at the Military School.",
    [["League of Nations · 1937 Armaments Year-Book · El Salvador · 1931–32 budgetary effectives","https://deriv.nls.uk/dcn23/1952/8738/195287389.23.pdf#page=741"]],[
      G("Command and instruction",[
        {"kind":"hq","level":"co","short":"P","title":"Presidential staff","roll":[["Officers",10,"officer"],["Other ranks",9,"rifle",1]],"note":"19 posts.","companyRoll":false},
        {"kind":"hq","level":"co","short":"EM","title":"Military School","roll":[["Officers",4,"officer"],["Other ranks",3,"rifle",1]],"note":"Staff excluding cadets.","companyRoll":false},
        {"kind":"hq","level":"co","short":"IG","title":"Inspectorate-General","roll":[["Officers",13,"officer"],["Other ranks",1,"rifle",1]],"note":"14 posts.","companyRoll":false}
      ],"hq"),
      G("Army branches",[
        {"kind":"inf","level":"co","short":"I","title":"Infantry","roll":[["Officers",250,"officer"],["NCOs",170,"soldier"],["Men",1971,"rifle",9]],"note":"2,391 budgeted posts.","companyRoll":false},
        {"kind":"cav","level":"co","short":"C","title":"Cavalry","roll":[["Officers",11,"officer"],["NCOs",8,"soldier"],["Men",126,"rifle",1]],"note":"145 budgeted posts.","companyRoll":false},
        {"kind":"art","level":"co","short":"A","title":"Artillery","roll":[["Officers",22,"officer"],["NCOs",45,"soldier"],["Men",245,"rifle",1]],"note":"312 budgeted posts.","companyRoll":false},
        {"kind":"air","level":"co","short":"FA","title":"Air force","roll":[["Officers",8,"officer"],["Other ranks",23,"rifle",1]],"note":"31 posts.","companyRoll":false}
      ]),
      G("Separate returns",[
        {"kind":"police","level":"co","short":"GN","title":"National Guard","roll":[["Officers",68,"officer"],["NCOs",19,"soldier"],["Men",623,"rifle",7]],"note":"710 budgeted posts.","companyRoll":false},
        {"kind":"navy","level":"co","short":"N","title":"Navy","roll":[["Officers",8,"officer"],["NCOs",2,"soldier"],["Men",28,"rifle",1]],"note":"38 budgeted posts.","companyRoll":false}
      ])
    ],"1931–32");
  R("plan",1934,"GN","Guardia Nacional · five infantry commands and cavalry","police","command","El Salvador",
    "The 1934 return counted 1,855 personnel excluding 99 cadets. Five infantry commands provided one training company and fourteen line companies. Each line company had three lines of four posts each. Position numbers below illustrate the national totals.",
    [["League of Nations · 1937 Armaments Year-Book · El Salvador · National Guard strength and organisation","https://deriv.nls.uk/dcn23/1952/8738/195287389.23.pdf#page=740"]],[
      G("Service strength",[
        {"kind":"hq","level":"co","short":"DG","title":"Directorate-General","roll":[["Officers",10,"officer"],["NCOs",3,"soldier"],["Men",16,"rifle",1]],"note":"29 budgeted posts.","companyRoll":false},
        {"kind":"inf","level":"co","short":"I","title":"Infantry","roll":[["Officers",75,"officer"],["NCOs",67,"soldier"],["Men",1273,"rifle",19]],"note":"1,415 budgeted posts.","companyRoll":false},
        {"kind":"cav","level":"co","short":"C","title":"Cavalry","roll":[["Officers",15,"officer"],["NCOs",30,"soldier"],["Men",366,"rifle",1]],"note":"411 budgeted posts.","companyRoll":false}
      ],"police"),
      G("Infantry commands · companies",[
        "inf|co|T|Training company|Three sections.",
        "inf|co|1|Line company · slot 1|Twelve posts in three lines.",
        "inf|co|2|Line company · slot 2|Twelve posts in three lines.",
        "inf|co|3|Line company · slot 3|Twelve posts in three lines.",
        "inf|co|4|Line company · slot 4|Twelve posts in three lines.",
        "inf|co|5|Line company · slot 5|Twelve posts in three lines.",
        "inf|co|6|Line company · slot 6|Twelve posts in three lines.",
        "inf|co|7|Line company · slot 7|Twelve posts in three lines.",
        "inf|co|8|Line company · slot 8|Twelve posts in three lines.",
        "inf|co|9|Line company · slot 9|Twelve posts in three lines.",
        "inf|co|10|Line company · slot 10|Twelve posts in three lines.",
        "inf|co|11|Line company · slot 11|Twelve posts in three lines.",
        "inf|co|12|Line company · slot 12|Twelve posts in three lines.",
        "inf|co|13|Line company · slot 13|Twelve posts in three lines.",
        "inf|co|14|Line company · slot 14|Twelve posts in three lines."
      ]),
      G("Mounted command",[
        "hq|list|HQ|Command staff",
        "cav|co|1|Mounted squadron · slot 1|Three sections.",
        "cav|co|2|Mounted squadron · slot 2|Three sections.",
        "cav|co|3|Mounted squadron · slot 3|Three sections."
      ],"cav","command","C")
    ]);

  R("honduras",1972,"SS","San Salvador · March uprising","command","command","San Salvador",
    "The attempt to remove President Sánchez Hernández involved personnel from San Carlos and El Zapote. These cards distinguish the two garrisons and the artillery regiment mentioned in the account. Political loyalties were divided.",
    [["Intento de golpe de Estado en El Salvador de 1972 · units and garrisons","https://es.wikipedia.org/wiki/Intento_de_golpe_de_Estado_en_El_Salvador_de_1972"],
     ["Diario Co Latino · 25 March 1972","https://www.diariocolatino.com/golpe-de-estado-del-25-de-marzo-de-1972-por-caralva/"]],[
      G("Capital garrisons",[
        "command|list|SC|Cuartel San Carlos",
        "command|list|Z|Cuartel El Zapote · San Jacinto"
      ],"command"),
      G("Identified units",[
        "art|reg|A|Regimiento de Artillería|Internal batteries are illustrative.",
        "guards|list|GP|Guardia Presidencial"
      ])
    ],"25–26 March 1972");

  R("peace",1994,"PNC","Policía Nacional Civil · territorial expansion","police","command","El Salvador",
    "The UN recorded full deployments in seven departments, urban deployments in two more and partial coverage of San Salvador. The peace accords provided for 5,700 agents. Four divisions were operational and personnel for the Border Division were in training.",
    [["United Nations · S/1994/561, paragraphs 28–29","https://digitallibrary.un.org/record/187064/files/S_1994_561-EN.pdf#page=7"],
     ["United Nations · ONUSAL, police transition","https://peacekeeping.un.org/sites/default/files/past/onusalbackgr2.html"]],[
      G("Operating divisions",[
        "police|list|SP|Public security",
        "police|list|AN|Antinarcotics",
        "police|list|IC|Criminal investigations",
        "police|list|PP|Protection of eminent persons"
      ],"police"),
      G("In preparation",[
        "police|list|F|Border Division · personnel in training"
      ],"police")
    ]);
})();
