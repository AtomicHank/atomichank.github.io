"use strict";
(()=>{
  const {R,G}=window.Century;
  const frontier=["Belligerents in Battle · Guatemala, engagements 5.4.3–4","https://www.ryangrauer.com/linked/belligerents_in_battle_codebook__v1.0.pdf#page=64"];
  const league=["League of Nations · Guatemala army composition, p. 177","https://deriv.nls.uk/dcn23/1939/7130/193971305.23.pdf#page=183"];
  const embassy=["US Embassy · military staff assessment, 1945","https://history.state.gov/historicaldocuments/frus1945v09/d891"];
  const estimate=["US National Intelligence Estimate 84 · Guatemala, 19 May 1953","https://history.state.gov//historicaldocuments/frus1952-54v04/d422"];
  const dispatch=["US State Department · situation report from the 1954 campaign","https://history.state.gov/historicaldocuments/frus1952-54Guat/d274"];
  const move=["Guatemalan Army · Operation Sofía, July movement report","https://nsarchive2.gwu.edu/NSAEBB/NSAEBB297/Operation_Sofia_hi.pdf#page=119"];
  const sofia=["Guatemalan Army · final report of the 1st Parachute Battalion","https://nsarchive2.gwu.edu/NSAEBB/NSAEBB297/Operation_Sofia_hi.pdf#page=112"];
  const un=["United Nations · MINUGUA strength and mission dates","https://peacekeeping.un.org/sites/default/files/past/minuguafacts.html"];
  const cease=["United Nations · verification centres and demobilisation figures","https://peacekeeping.un.org/sites/default/files/past/minuguabackgr.html"];
  const T=(short,title,n,scale=1,kind="inf",role="rifle",label="Personnel")=>({kind,level:"co",short,title,roll:[[label,n,role,scale]],note:label+" · "+n});
  const C=(k,s,t,n="")=>({kind:k,level:"co",short:s,title:t,note:n});

  const units=(kind,n,name)=>Array.from({length:n},(_,i)=>C(kind,String(i+1),name+" "+(i+1)));
  R("frontier",1906,"J","Jícaro · Guatemalan government force","inf","list","Jícaro",
    "The battle study estimates 8,500 soldiers on the government side. It places Guatemalan rebels in the opposing force with the Salvadoran army.",[frontier],[
      G("Government troops",[T("G","Government force",8500,85,"inf","rifle","Estimated strength")])
    ],"10–11 July 1906");
  R("frontier",1906,"D","El Platanar and Las Escobas","inf","list","Guatemalan right flank",
    "The study estimates 1,875 soldiers across the five battalions on this flank. Numbers distinguish battalions that the study leaves unnamed. The diagrams illustrate company organisation only.",[frontier],[
      G("Right flank",[1,2,3,4,5].map(n=>"inf|bn|"+n+"|Infantry battalion "+n))
    ],"14–17 July 1906");
  R("interwar",1939,"R","Regular army · infantry, cavalry and artillery","inf","list","Guatemala",
    "The yearbook counts four machine-gun companies within thirteen infantry companies, leaving nine rifle companies. The chart numbers the units for reference.",[league],[
      G("Infantry",[...units("inf",9,"Rifle company"),...units("mg",4,"Machine-gun company")]),
      G("Cavalry",[C("cav","C","Cavalry squadron")],"cav"),
      G("Artillery",[...units("art",7,"Mountain battery"),...units("art",2,"Field battery")],"art")
    ],"1939 survey");
  R("interwar",1938,"M","Militia and volunteers","inf","list","Capital and departments",
    "The yearbook records 41,228 names on the militia register in 1938. This was the registered pool rather than the strength of the seven battalions. Numbers distinguish the units.",[league],[
      G("Militia",Array.from({length:7},(_,i)=>"inf|bn|"+(i+1)+"|Militia battalion "+(i+1))),
      G("Capital",["inf|bn|1|Volunteer battalion 1","inf|bn|2|Volunteer battalion 2"]),
      G("Departments",units("inf",7,"Volunteer company"))
    ]);
  R("revolution",1945,"E","Fighting units · military staff estimate","inf","list","Guatemala",
    "The embassy counted about 2,400 of 11,725 infantry personnel in fighting units. Including specialist units brought the effective total to 3,986. The chart shows the infantry subset.",[embassy],[
      G("Combat infantry",[T("I","Infantry in fighting units",2400,20,"inf","rifle","Estimated")])
    ]);
  R("revolution",1953,"C","Capital garrison","inf","list","Guatemala City",
    "The US estimate put 1,600 soldiers in the two capital regiments out of about 6,000 in the army. The two regimental charts illustrate their hierarchy. Neither regiment has an individual strength in the estimate.",[estimate],[
      G("Capital regiments",["inf|reg|1|Capital regiment 1","inf|reg|2|Capital regiment 2"])
    ],"19 May 1953");
  R("revolution",1954,"Z","Zacapa garrison","inf","list","Zacapa",
    "A campaign report placed 700 government soldiers at Zacapa. This is the reporting party’s estimate during the fighting.",[dispatch],[
      G("Government troops",[T("Z","Zacapa garrison",700,7,"inf","rifle","Reported strength")])
    ]);
  R("war",1982,"1","1st Parachute Battalion · Operation Sofía","airborne","bn","Puerto San José to the Nebaj area",
    "The battalion moved from General Felipe Cruz base through Huehuetenango in July. Its final report names three rifle companies and a reduced service company. The Honor Guard Brigade attached part of its mortar platoon.",[move,sofia],[
      G("1st Parachute Battalion",[...units("inf",3,"Parachute rifle company"),C("support","S","Service support company · reduced")],"airborne"),
      G("Honor Guard Brigade",["mortar|list|M|120 mm mortar platoon · reduced, heavy weapons company"],"mortar")
    ],"16 July–19 August 1982");
  R("peace",1997,"UN","MINUGUA · military observer group","command","list","Guatemala City and six verification centres",
    "The UN authorised 155 military observers plus medical support. At maximum deployment 132 observers and 13 medical personnel monitored the ceasefire and disarmament process. The six centres covered eight URNG assembly points.",[un,cease],[
      G("Deployed strength",[T("MO","Military observers",132),T("M","Medical personnel",13,1,"medical","crew")])
    ],"January–May 1997","un");

  R("frontier",1918,"F","Honduran frontier · withdrawal order","command","command","Sinchado and Los Amates",
    "The Guatemalan government announced a withdrawal on 7 January. The chargé’s telegram identifies two posts designated for small residual garrisons and gives no strengths for them. Place names follow the diplomatic dispatch.",
    [["US diplomatic dispatch · Guatemala, 10 January 1918","https://history.state.gov/historicaldocuments/frus1919v01/d99"]],[
      G("Garrisons retained in the order",[
        "inf|list|S|Sinchado · garrison",
        "inf|list|LA|Los Amates · garrison"
      ])
    ],"7 January 1918");
  R("war",1960,"M","13 November uprising · Matamoros","inf","command","Guatemala City and Zacapa",
    "Rebel officers seized the Matamoros barracks and approximately 200 soldiers joined them. The Zacapa entry identifies a separate objective, with no numerical estimate.",
    [["Prensa Libre · the 1960 uprising","https://www.prensalibre.com/hemeroteca/historia-del-conflicto-armado-interno-en-guatemala/"],
     ["Prensa Libre · MR-13 and the barracks at Zacapa","https://www.prensalibre.com/hemeroteca/mr13-la-guerrilla-de-noviembre-de-1960/"]],[
      G("Garrisons in the uprising",[
        {"kind":"inf","level":"co","short":"M","title":"Cuartel Matamoros · soldiers joining the revolt","roll":[["All ranks",200,"rifle",1]],"note":"Approximate headcount at the barracks.","companyRoll":false},
        "inf|list|Z|Zacapa garrison|Second Lieutenant Luis Trejo Esquivel prepared the operation here."
      ])
    ],"13 November 1960");
  R("peace",1998,"EG","Postwar armed forces · verified manning table","army","army","Guatemala",
    "MINUGUA verified completion of the 33 percent force reduction on 23 September. The headcount met the agreed manning and equipment table. The report treats the further restructuring of military commands as a separate task.",
    [["United Nations · A/54/526, paragraphs 73–74","https://digitallibrary.un.org/record/388704/files/A_54_526-EN.pdf#page=15"]],[
      G("National return",[
        {"kind":"inf","level":"co","short":"FA","title":"Armed forces","roll":[["All ranks",31423,"rifle",67]],"note":"Verified combined strength after reductions.","companyRoll":false}
      ])
    ],"23 September 1998");
})();
