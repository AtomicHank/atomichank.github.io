"use strict";
(()=>{
  const {R,G}=window.Century;
  const nz=["NZ History · Gilbert Island contingent","https://nzhistory.govt.nz/war/pacific-islanders-nzef/fijians"];
  const league=["League of Nations · Armaments Year-Book 1937, p. 202","https://deriv.nls.uk/dcn23/1952/8738/195287389.23.pdf#page=212"];
  const watch=["NZ History · coastwatching in the Gilberts","https://nzhistory.govt.nz/new-zealand-coastwatchers-executed-japanese"];
  const garrison=["US Marine Corps · Across the Reef, Betio garrison","https://www.usmcu.edu/Portals/218/Across%20the%20Reef%20-%20The%20Marine%20Assault%20of%20Tarawa%20%20PCN%2019000312000.pdf#page=9"];
  const tar=["US Marine Corps · Across the Reef, assault division","https://www.usmcu.edu/Portals/218/Across%20the%20Reef%20-%20The%20Marine%20Assault%20of%20Tarawa%20%20PCN%2019000312000.pdf#page=5"];
  const makin=["US Army · The Capture of Makin","https://history.army.mil/portals/143/Images/Publications/catalog/100-2.pdf#page=90"];
  const navy=["US Navy · 16th Naval Construction Battalion chronology","https://www.history.navy.mil/content/history/museums/seabee/explore/seabee-unit-histories/ncb/16th-Naval-Construction-Battalion.html#page=10"];
  const ban=["Australian War Memorial · Ocean Island","https://collection.awm.gov.au/C21839"];
  const ships=["Sea Power Centre Australia · project handovers, table 1","https://seapower.navy.gov.au/sites/default/files/2023-02/Working_Paper_7.pdf#page=52"];
  const crew=["Navy League of Australia · Pacific patrol boat crew, 1987","https://navyleague.org.au/wp-content/uploads/2019/12/The-Navy-Vol_49_Part2-1987-Jul-and-Oct-1987.pdf#page=6"];
  const roll=(kind,short,title,rows,note)=>({kind,level:"co",short,title,roll:rows,note});
  const boat=(short,title)=>roll("navy",short,title,[["Patrol boat",1,"ship"],["Officers",3,"officer"],["Senior crew",2,"crew"],["Junior crew",9,"crew"]],"Design complement of fourteen.");
  R("service",1918,"G","Gilbert Islands contingent","police","list","Gilbert Islands to Auckland",
    "Twenty-five police volunteers reached Auckland in July. Influenza prevented their October embarkation for overseas service. They returned after the Armistice.",[nz],[
      G("Police volunteers",[roll("police","G","Gilbert Islands contingent",[["Police volunteers",25,"rifle",1]],"25 personnel.")],"police")
    ],"July 1918","nz");
  R("interwar",1937,"DF","Ocean Island Defence Force","inf","list","Ocean Island · Banaba",
    "The rifle-equipped force served only on Ocean Island. The League yearbook also records the disbandment of the Fanning Island Defence Force in 1927.",[league],[
      G("Island defence",[roll("inf","D","Ocean Island establishment",[["Officer",1,"officer"],["Other ranks",20,"rifle"]],"The 21 posts exclude colonial police.")])
    ]);
  R("interwar",1937,"AC","Armed Constabulary","police","list","Gilbert and Ellice Islands Colony",
    "The Resident Commissioner controlled a force trained at squad and section level. The total covers the whole colony, including the Ellice Islands. The Tuvalu entry repeats the same return.",[league],[
      G("Colony-wide force",[roll("police","AC","Armed Constabulary",[["Colony-wide force",71,"rifle",1]],"71 personnel.")],"police")
    ]);
  R("world-war-ii",1942,"CW","New Zealand coastwatchers","signal","list","Gilbert Islands",
    "Japanese forces captured seventeen military coastwatchers in August and September. This record excludes five civilians who were also captured and killed.",[watch],[
      G("Coastwatching network",[roll("signal","CW","Military personnel captured",[["Radio operators",7,"crew"],["Soldiers",10,"rifle"]],"The seven radio operators came from the Post and Telegraph Department.")],"signal")
    ],"August–September 1942","nz");
  R("world-war-ii",1943,"3","Betio garrison","marine","list","Tarawa Atoll",
    "The Marine Corps account estimates 4,856 people across the garrison and labour units. Its description of three rifle companies in a typical naval landing force informs the illustration.",[garrison],[
      G("Japanese naval troops",["navy|list|3|3rd Special Base Force · former Yokosuka 6th",
        "marine|bn|7|Sasebo 7th Special Naval Landing Force|Three rifle companies illustrated||3"],"marine"),
      G("Construction and labour",["pioneer|list|111|111th Pioneers",
        "pioneer|list|4|4th Construction Unit"],"pioneer")
    ],"20 November 1943","jp");
  R("world-war-ii",1943,"2","2nd Marine Division · Tarawa","marine","division","Tarawa Atoll",
    "The division deployed three infantry regiments, artillery and a composite engineer regiment. The diagram covers the division across the operation. Units entered the fight at different times.",[tar],[
      G("Infantry regiments",["marine|reg|2|2nd Marines",
        "marine|reg|6|6th Marines",
        "marine|reg|8|8th Marines"],"marine"),
      G("Divisional support",["art|reg|10|10th Marines · artillery",
        "pioneer|list|18|18th Marines · engineers, pioneers and naval construction"],"pioneer")
    ],"November 1943","usww2");
  R("world-war-ii",1943,"165","Yellow Beach · elements of 165th Infantry","inf","list","Butaritari, Makin Atoll",
    "Company E advanced alongside F Company. Part of Detachment Z supported the advance. Elements of Heavy Weapons Company H remained in reserve on the beach.",[makin],[
      G("2nd Battalion · selected units",["inf|co|E|Company E",
        "inf|co|F|Company F",
        "support|list|H|Heavy Weapons Company H · elements"]),
      G("Attachments",["inf|list|Z|Half of Detachment Z · 105th Infantry",
        "armor|list|T|Light tank platoon"],"armor")
    ],"20 November 1943","usww2");
  R("world-war-ii",1943,"16","16th Naval Construction Battalion · detachments","pioneer","list","From the Ellice Islands to the Gilberts",
    "The battalion sent three separate parties forward on the same day. The naval history lists officers and men by destination.",[navy],[
      G("Detachments",[roll("pioneer","T","Tarawa",[["Enlisted personnel",19,"crew"]],"19 men."),
        roll("pioneer","A","Abemama",[["Officer",1,"officer"],["Enlisted personnel",25,"crew"]],"26 personnel."),
        roll("pioneer","M","Makin",[["Officers",2,"officer"],["Enlisted personnel",135,"crew"]],"137 personnel.")],"pioneer")
    ],"14 December 1943","usww2");
  R("world-war-ii",1945,"31","Australian occupation · Ocean Island","inf","list","Banaba",
    "Troops of the 31st/51st Australian Infantry Battalion occupied the island after the Japanese surrender. The record identifies the parent battalion and leaves the landing party strength open.",[ban],[
      G("Occupation force",["inf|list|31|31st/51st Infantry Battalion · elements"])
    ],"1 October 1945","usaustralia");
  R("postwar",1994,"PP","Maritime patrol · Teanoai","police","list","Kiribati",
    "Kiribati received Teanoai in January 1994 for police duties at sea. The vessel silhouette is illustrative. The original design provided for fourteen crew members. Actual crewing could vary.",[ships,crew],[
      G("Kiribati Police",[boat("T","Teanoai")],"police")
    ]);

  R("interwar",1921,"AC","Armed Constabulary · station return","police","list","Gilbert and Ellice Islands Colony",
    "One officer and 72 other ranks served across the colony. The published station counts locate only 54 of the 73. The Tuvalu page shows the same force. The return gives no separate Ellice Islands total.",
    [["League of Nations · Armaments Year-Book 1924, pp. 197–198","https://deriv.nls.uk/dcn23/1939/6472/193964723.23.pdf#page=202"]],[
      G("Colony-wide establishment",[roll("police","AC","Armed Constabulary",[["Officer at Ocean Island",1,"officer"],["Other ranks at Ocean Island",25,"rifle"],
        ["Gilbert Islands",20,"rifle"],["Fanning Island and outstations",8,"rifle"],["Station unspecified",19,"rifle"]],"The final row is the difference between the reported strength and the named posts.")],"police")
    ],"31 December 1921");
  R("service",1906,"FR","Fanning Island Volunteer Reserve","inf","list","Fanning Island · Tabuaeran",
    "The 1906 regulation established a local volunteer reserve. The 1918 ordinance replaced the regulation, but the League’s account says the proposed successor force had yet to form. The source gives no strength.",
    [["League of Nations · Armaments Year-Book 1924, p. 197","https://deriv.nls.uk/dcn23/1939/6472/193964723.23.pdf#page=201"]],[
      G("Island defence",["inf|list|FR|Fanning Island Volunteer Reserve"])
    ]);
  R("interwar",1924,"OI","Ocean Island Defence Force · rifle establishment","inf","list","Ocean Island · Banaba",
    "The force held monthly range parades. Service away from Ocean Island required the volunteers’ consent. The table keeps the military force separate from the armed constabulary.",
    [["League of Nations · Armaments Year-Book 1924, p. 197","https://deriv.nls.uk/dcn23/1939/6472/193964723.23.pdf#page=201"]],[
      G("Island force",[roll("inf","D","Rifle establishment",[["Officer",1,"officer"],["Other ranks",21,"rifle"]],"22 posts with short magazine Lee-Enfield rifles.")])
    ],"1924 yearbook");
  R("postwar",1995,"P","Kiribati Police · national strength","police","list","Kiribati",
    "The Department of State estimated the entire police force at about 250. It gave no separate strength for sea patrols.",
    [["US Department of State · Kiribati, 1995 country report","https://www.refworld.org/reference/annualreport/usdos/1996/en/24818"]],[
      G("Civil security",[roll("police","P","Police force",[["Approximate strength",250,"crew",5]],"About 250 across all duties.")],"police")
    ]);

  R("world-war-ii",1941,"H","Heron Force · field artillery detachment","art","list","Ocean Island · Banaba",
    "Heron Force and Wren Force left the 2/13th Field Regiment to guard two phosphate islands. Heron went to Banaba and Wren to Nauru. The Ocean Island Force relieved Heron in August.",
    [["Naval Historical Society of Australia · wartime island garrisons","https://navyhistory.au/nauru-the-pleasant-isle/"]],[
      G("2/13th Australian Field Regiment",[{kind:"art",level:"co",short:"H",title:"Heron Force · 18-pounders",pieces:2,note:"The account describes a detachment of about fifty. The gun crews are illustrative."}],"art")
    ],"February 1941","australia");
})();
