"use strict";
(()=>{
  const {R,G}=window.Century;
  const league=["League of Nations · Armaments Year-Book 1937, p. 202","https://deriv.nls.uk/dcn23/1952/8738/195287389.23.pdf#page=212"];
  const watch=["NZ History · Nukufetau coastwatching station","https://nzhistory.govt.nz/media/photo/coastwatching-headquarters-nukufetau-ellice-islands-1941"];
  const navy=["US Navy · first construction party at Funafuti","https://www.history.navy.mil/content/history/nhhc/research/library/online-reading-room/title-list-alphabetically/b/building-the-navys-bases/building-the-navys-bases-vol-2.html"];
  const usmc=["US Marine Corps · Marine Defense Force, Funafuti","https://www.usmcu.edu/Portals/218/Condition%20Red%20Marine%20Defense%20Battalions%20in%20World%20War%20II%20%20PCN%2019000313300.pdf?ver=2018-10-30-100326-670#page=33"];
  const cb=["US Navy · 16th Naval Construction Battalion chronology","https://www.history.navy.mil/content/history/museums/seabee/explore/seabee-unit-histories/ncb/16th-Naval-Construction-Battalion.html#page=10"];
  const ships=["Sea Power Centre Australia · project handovers, table 1","https://seapower.navy.gov.au/sites/default/files/2023-02/Working_Paper_7.pdf#page=52"];
  const crew=["Navy League of Australia · Pacific patrol boat crew, 1987","https://navyleague.org.au/wp-content/uploads/2019/12/The-Navy-Vol_49_Part2-1987-Jul-and-Oct-1987.pdf#page=6"];
  const roll=(kind,short,title,rows,note)=>({kind,level:"co",short,title,roll:rows,note});
  const boat=(short,title)=>roll("navy",short,title,[["Patrol boat",1,"ship"],["Officers",3,"officer"],["Senior crew",2,"crew"],["Junior crew",9,"crew"]],"Design complement of fourteen.");
  R("colonial",1937,"AC","Armed Constabulary · joint colony","police","list","Gilbert and Ellice Islands Colony",
    "The colonial police answered to the Resident Commissioner. The 71 posts covered both island groups. Kiribati reproduces this same establishment. The League gave no separate Ellice Islands total.",[league],[
      G("Colony-wide force",[roll("police","AC","Armed Constabulary · joint colony",[["Colony-wide force",71,"rifle",1]],"71 personnel.")],"police")
    ]);
  R("defence",1941,"CW","Coastwatching headquarters","signal","list","Nukufetau",
    "The New Zealand naval authorities directed a network that included civilian and military personnel. A contemporary photograph locates the headquarters on Nukufetau.",[watch],[
      G("Coastwatching",["signal|list|CW|Nukufetau station"],"signal")
    ],"1941","nz");
  R("defence",1942,"2","Funafuti · first naval construction party","pioneer","list","Funafuti",
    "A detachment from the 2nd Naval Construction Battalion arrived from Samoa with the 5th Marine Defense Battalion. The count covers the construction party alone.",[navy],[
      G("Airfield construction",[roll("pioneer","2","2nd Naval Construction Battalion",[["Officers",2,"officer"],["Enlisted personnel",120,"crew"]],"122 personnel came ashore.")],"pioneer"),
      G("Island defence",["aa|list|5|5th Marine Defense Battalion · elements"],"aa")
    ],"2 October 1942","usww2");
  R("bases",1943,"DF","Marine Defense Force · Funafuti","aa","list","Funafuti",
    "On 16 January the Ellice Islands element of the 5th Defense Battalion became the Marine Defense Force, Funafuti. Its former colleagues on Tulagi formed the 14th Defense Battalion.",[usmc],[
      G("Island defence",["aa|list|DF|Marine Defense Force, Funafuti"],"aa")
    ],"16 January 1943","usww2");
  R("bases",1943,"NF","16th Naval Construction Battalion · Nukufetau","pioneer","list","Funafuti to Nukufetau",
    "The naval chronology identifies each party by its arrival date. These movements trace successive transfers from Funafuti. They do not give a single day’s garrison strength.",[cb],[
      G("Construction echelons",[roll("pioneer","1","Echelon 1 · 25 August",[["Officers",5,"officer"],["Enlisted personnel",150,"crew",1]],"155 personnel on arrival."),
        roll("pioneer","2","Echelon 2 · 30 August",[["Officers",6,"officer"],["Enlisted personnel",150,"crew",1]],"156 personnel on arrival."),
        roll("pioneer","6","Echelon 6 · 8 September",[["Officers",4,"officer"],["Enlisted personnel",120,"crew",1]],"124 personnel on arrival."),
        roll("pioneer","7","Echelon 7 · 7 October",[["Officers",2,"officer"],["Enlisted personnel",100,"crew",1]],"102 personnel on arrival.")],"pioneer")
    ],"August–October 1943","usww2");
  R("bases",1943,"NM","16th Naval Construction Battalion · Nanumea","pioneer","list","Funafuti to Nanumea",
    "The naval chronology identifies each party by its arrival date. These movements trace successive transfers from Funafuti. They do not give a single day’s garrison strength.",[cb],[
      G("Construction echelons",[roll("pioneer","3","Echelon 3 · 31 August",[["Officers",1,"officer"],["Enlisted personnel",10,"crew",1]],"11 personnel on arrival."),
        roll("pioneer","4","Echelon 4 · 5 September",[["Officers",2,"officer"],["Enlisted personnel",100,"crew",1]],"102 personnel on arrival."),
        roll("pioneer","5","Echelon 5 · 7 September",[["Officers",10,"officer"],["Enlisted personnel",395,"crew",5]],"405 personnel on arrival.")],"pioneer")
    ],"August–October 1943","usww2");
  R("postwar",1994,"PP","Maritime patrol · Te Mataili","police","list","Tuvalu",
    "The police took delivery of Te Mataili in October 1994. The vessel silhouette is illustrative. The original design provided for fourteen crew members. Actual crewing could vary.",[ships,crew],[
      G("Tuvalu Police",[boat("T","Te Mataili")],"police")
    ]);

  R("colonial",1921,"AC","Armed Constabulary · station return","police","list","Gilbert and Ellice Islands Colony",
    "One officer and 72 other ranks served across the colony. The published station counts locate only 54 of the 73. The Kiribati page shows the same force. The return gives no separate Ellice Islands total.",
    [["League of Nations · Armaments Year-Book 1924, pp. 197–198","https://deriv.nls.uk/dcn23/1939/6472/193964723.23.pdf#page=202"]],[
      G("Colony-wide establishment",[roll("police","AC","Armed Constabulary",[["Officer at Ocean Island",1,"officer"],["Other ranks at Ocean Island",25,"rifle"],
        ["Gilbert Islands",20,"rifle"],["Fanning Island and outstations",8,"rifle"],["Station unspecified",19,"rifle"]],"The final row is the difference between the reported strength and the named posts.")],"police")
    ],"31 December 1921");

  R("bases",1944,"16","16th Naval Construction Battalion · assembly","pioneer","bn","Funafuti",
    "The dispersed construction parties reunited at Funafuti before sailing for Pearl Harbor on 6 February. The chart illustrates the battalion organisation. The separate 1943 returns give the earlier island strengths.",
    [["Naval History and Heritage Command · 16th Battalion withdrawal","https://www.history.navy.mil/content/history/museums/seabee/explore/seabee-unit-histories/ncb/16th-Naval-Construction-Battalion.html#page=8"]],[
      G("Departure from the Ellice Islands",["pioneer|bn|16|16th Naval Construction Battalion|Reassembled command"],"pioneer")
    ],"6 February 1944","usww2");
  R("postwar",1997,"P","Police constabulary · full strength","police","list","Tuvalu",
    "The country report identifies a single constabulary responsible to the civilian government. The count covers all of its personnel.",
    [["US Department of State · Tuvalu, 1997","https://1997-2001.state.gov/global/human_rights/1997_hrp_report/tuvalu.html"]],[
      G("National constabulary",[roll("police","P","Police personnel",[["Constabulary",32,"crew"]],"32 personnel.")],"police")
    ]);
})();
