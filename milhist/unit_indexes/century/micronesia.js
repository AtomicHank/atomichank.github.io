"use strict";
(()=>{
  const {R,G}=window.Century;
  const reb=["Bundesarchiv · the Sokehs uprising","https://www.bundesarchiv.de/themen-entdecken/online-entdecken/geschichtsgalerien/aufruhr-auf-ponape/"];
  const usn=["US Navy · Civil Affairs Handbook, 1944, South Seas district garrisons","https://www.govinfo.gov/content/pkg/GOVPUB-N27-a23c0035e1ef233819170f5e7910862d/html/GOVPUB-N27-a23c0035e1ef233819170f5e7910862d.htm"];
  const survey=["National Park Service · Japanese mandate, police stations","https://npshistory.com/series/archeology/scrc/36/report.pdf#page=199"];
  const order=["Nafziger · Japanese 31st Army, late May 1944","https://www.generalstaff.org/NAF/Pt_I_1943-1945/944peab.pdf#page=1"];
  const trust=["United Nations · T/1762, district constabularies, 30 June 1974","https://digitallibrary.un.org/nanna/record/3939685/files/T_1762-EN.pdf?registerDownload=1&version=1&withMetadata=0&withWatermark=0#page=188"];
  const ships=["Sea Power Centre Australia · project handovers, table 1","https://seapower.navy.gov.au/sites/default/files/2023-02/Working_Paper_7.pdf#page=52"];
  const crew=["Navy League of Australia · Pacific patrol boat crew, 1987","https://navyleague.org.au/wp-content/uploads/2019/12/The-Navy-Vol_49_Part2-1987-Jul-and-Oct-1987.pdf#page=6"];
  const roll=(kind,short,title,rows,note)=>({kind,level:"co",short,title,roll:rows,note});
  const boat=(short,title)=>roll("navy",short,title,[["Patrol boat",1,"ship"],["Officers",3,"officer"],["Senior crew",2,"crew"],["Junior crew",9,"crew"]],"Design complement of fourteen.");
  R("mandate",1911,"N","Sokehs uprising · German landing force","marine","list","Pohnpei",
    "Commander Vollerthun of Emden took command on 10 January. Three days later a landing party from Nürnberg advanced on the Sokehs ridge with Melanesian police under Kersting.",[reb],[
      G("Landing force",["marine|list|N|SMS Nürnberg · landing detachment",
        "police|list|P|Melanesian police"],"marine"),
      G("Naval reinforcement",["navy|list|E|SMS Emden",
        "navy|list|C|SMS Cormoran"],"navy")
    ],"13 January 1911","de");
  R("mandate",1914,"NG","South Seas Defense Corps · regional garrison","navy","list","Truk, Ponape and Yap",
    "The provisional naval administration directed the island garrisons from Truk. Ponape and Truk had district commands in December 1914. Yap became a separate district the next year.",[usn],[
      G("Naval administration",["hq|list|HQ|South Seas Defense Corps headquarters · Truk",
        "navy|list|T|Truk garrison",
        "navy|list|P|Ponape garrison"],"navy")
    ],"December 1914","jp");
  R("mandate",1933,"SS","South Seas Bureau · police posts","police","list","Truk, Ponape and Yap",
    "The bureau maintained police offices at the locations shown. The strength diagram counts all 159 members throughout the mandate, including Saipan. The three modern country pages share this total. The report gives no local breakdown.",[survey],[
      G("Local offices",["police|list|1|Yap police office",
        "police|list|2|Truk police office",
        "police|list|3|Ponape police office"],"police"),
      G("Mandate-wide return",[roll("police","SS","Entire South Seas Bureau",[["All districts combined",159,"crew"]],"One overall total across the mandate.")],"police")
    ]);
  R("world-war-ii",1944,"52","52nd Division · Truk group","inf","division","Truk Lagoon, now Chuuk",
    "Nafziger places the division under the 31st Army’s Truk group. The cavalry and mountain artillery regiments had detached in 1943. The listing describes command assignments across the group.",[order],[
      G("Infantry regiments",["inf|reg|69|69th Infantry Regiment",
        "inf|reg|107|107th Infantry Regiment",
        "inf|reg|150|150th Infantry Regiment"]),
      G("Divisional units",["armor|list|T|52nd Division tank unit",
        "pioneer|reg|52|52nd Engineer Regiment",
        "signal|list|S|52nd Signal Unit",
        "train|reg|52|52nd Transport Regiment"],"support")
    ],"Late May 1944","jp");
  R("world-war-ii",1944,"31","31st Army · independent formations","command","list","Truk group and outlying islands",
    "The army return groups eight independent battalions and a mixed regiment under Truk. It lists separate assignments for Yap, Ponape and Kusaie.",[order],[
      G("51st Independent Mixed Brigade",["inf|bn|92|92nd Independent Infantry Battalion",
        "inf|bn|93|93rd Independent Infantry Battalion",
        "inf|bn|94|94th Independent Infantry Battalion",
        "inf|bn|95|95th Independent Infantry Battalion",
        "inf|bn|96|96th Independent Infantry Battalion",
        "signal|list|S|Brigade signal unit"]),
      G("52nd Independent Mixed Brigade",["inf|bn|106|106th Independent Infantry Battalion",
        "inf|bn|107|107th Independent Infantry Battalion",
        "inf|bn|108|108th Independent Infantry Battalion",
        "signal|list|S|Brigade signal unit"]),
      G("Separate assignments",["inf|reg|11|11th Independent Mixed Regiment · Truk group",
        "inf|list|50|50th Independent Mixed Brigade · Yap",
        "inf|list|2|2nd South Sea Detachment · Ponape and Kusaie"])
    ],"Late May 1944","jp");
  R("trust",1974,"P","Ponape district constabulary","police","list","Ponape",
    "The district return records 73 personnel including firefighters. The command row combines chiefs, captains and lieutenants. The sergeant row includes detective sergeants.",[trust],[
      G("District personnel",[roll("police","P","Ponape establishment",[["Command",6,"officer"],["Sergeants",7,"crew"],["Patrolmen and detectives",50,"crew"],["Clerks and other staff",5,"crew"],["Firefighters",5,"crew"]],"43 patrolmen and 7 detectives.")],"police")
    ],"30 June 1974");
  R("trust",1974,"T","Truk district constabulary","police","list","Truk",
    "The district return records 62 personnel including firefighters. The command row combines chiefs, captains and lieutenants. The sergeant row includes detective sergeants.",[trust],[
      G("District personnel",[roll("police","T","Truk establishment",[["Command",6,"officer"],["Sergeants",5,"crew"],["Patrolmen and detectives",41,"crew"],["Clerks and other staff",3,"crew"],["Firefighters",7,"crew"]],"40 patrolmen and 1 detectives.")],"police")
    ],"30 June 1974");
  R("trust",1974,"Y","Yap district constabulary","police","list","Yap",
    "The district return records 25 personnel including firefighters. The command row combines chiefs, captains and lieutenants. The sergeant row includes detective sergeants.",[trust],[
      G("District personnel",[roll("police","Y","Yap establishment",[["Command",2,"officer"],["Sergeants",4,"crew"],["Patrolmen and detectives",17,"crew"],["Firefighters",2,"crew"]],"15 patrolmen and 2 detectives.")],"police")
    ],"30 June 1974");
  R("compact",1997,"PP","Police patrol boats","police","list","Federated States of Micronesia",
    "The first two handovers took place in 1990. Independence followed seven years later. The vessel silhouette is illustrative. The original design provided for fourteen crew members. Actual crewing could vary.",[ships,crew],[
      G("National Police",[boat("1","Palikir · March 1990"),
        boat("2","Micronesia · November 1990"),
        boat("3","Independence · May 1997")],"police")
    ]);

  R("trust",1970,"PT","Pacific Island Constabulary · Eastern and western districts","police","list","Ponape, Truk and Yap",
    "The US Army handbook dates its district table to 1970 and credits an earlier trusteeship report. These counts exclude the other districts of the Trust Territory.",
    [["US Army · Area Handbook for Oceania, p. 528, table 20","https://files.eric.ed.gov/fulltext/ED056946.pdf#page=541"]],[
      G("District personnel",[roll("police","P","Ponape district",[["Sheriff and deputies",2,"officer"],["Sergeants",7,"crew"],["Corporals",5,"crew"],["Constables",9,"crew"]],"23 personnel. The sheriff had one deputy."),
        roll("police","T","Truk district",[["Sheriff and deputies",2,"officer"],["Sergeants",4,"crew"],["Corporals",7,"crew"],["Constables",15,"crew"]],"28 personnel. The sheriff had one deputy."),
        roll("police","Y","Yap district",[["Sheriff and deputies",2,"officer"],["Sergeants",6,"crew"],["Corporals",5,"crew"],["Constables",21,"crew"]],"34 personnel. The sheriff had one deputy.")],"police")
    ],"1970 table");

  R("world-war-ii",1945,"51","51st Naval Construction Battalion · base maintenance","pioneer","list","Asor, Ulithi",
    "Company B and a headquarters section remained when the main body departed in December 1944. The February return places B Company at Asor awaiting relief by Maintenance Unit 517. The company chart is illustrative.",
    [["Naval History and Heritage Command · 51st Construction Battalion, February 1945 return","https://www.history.navy.mil/content/history/museums/seabee/explore/seabee-unit-histories/ncb/51st-Naval-Construction-Battalion.html#page=3"]],[
      G("Ulithi detachment",["pioneer|co|B|Company B","hq|list|HQ|Headquarters section"],"pioneer")
    ],"1 February 1945","usww2");
  R("compact",1998,"PS","National police and state public safety","police","list","Federated States of Micronesia",
    "The national police reported to the Secretary of Justice. State attorneys general directed public safety personnel in their own states. The report provides the command relationships without a headcount.",
    [["US Department of State · Federated States of Micronesia, 1998","https://1997-2001.state.gov/global/human_rights/1998_hrp_report/micrones.html"]],[
      G("Secretary of Justice",["police|list|N|National police"],"police"),
      G("State attorneys general",["Chuuk","Kosrae","Pohnpei","Yap"].map(state=>"police|list|"+state[0]+"|"+state+" public safety"),"police")
    ]);
})();
