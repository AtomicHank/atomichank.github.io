"use strict";
(()=>{
  const {R,G}=window.Century;
  const nz=["NZ History · August 1914 expedition","https://nzhistory.govt.nz/media/interactive/nz-troops-arrive-annex-german-samoa-1914"];
  const wire=["NZ History · Post and Telegraph Detachment","https://nzhistory.govt.nz/media/photo/postal-service-samoa"];
  const force=["Samoa Expeditionary Force · formation","https://en.wikipedia.org/wiki/Samoa_Expeditionary_Force"];
  const ar=["New Zealand Parliament · mandate report, 1933","https://paperspast.natlib.govt.nz/parliamentary/AJHR1933-I.2.1.2.2/1"];
  const post=["New Zealand Parliament · mandate report, 1934","https://paperspast.natlib.govt.nz/parliamentary/AJHR1934-I.2.1.2.2"];
  const coast=["New Zealand Defence Force · coastwatching stations","https://www.nzdf.mil.nz/assets/Uploads/DocumentLibrary/National-Commemoration-of-the-Coastwatchers-final.pdf#page=11"];
  const us=["US Marine Corps · Western Samoa garrison","https://www.marines.mil/portals/1/Publications/History%20of%20U.S.%20Marine%20Corps%20Operations%20in%20WWII%20Vol%20I_Pearl%20Harbor%20to%20Guadalcanal%20%20PCN%201900026240.pdf#page=99"];
  const local=["Samoa Police · service timeline","https://www.samoapolice.ws/about/history-of-police/timeline/"];
  const ships=["Sea Power Centre Australia · project handovers, table 1","https://seapower.navy.gov.au/sites/default/files/2023-02/Working_Paper_7.pdf#page=52"];
  const crew=["Navy League of Australia · Pacific patrol boat crew, 1987","https://navyleague.org.au/wp-content/uploads/2019/12/The-Navy-Vol_49_Part2-1987-Jul-and-Oct-1987.pdf#page=6"];
  const roll=(kind,short,title,rows,note)=>({kind,level:"co",short,title,roll:rows,note});
  const boat=(short,title)=>roll("navy",short,title,[["Patrol boat",1,"ship"],["Officers",3,"officer"],["Senior crew",2,"crew"],["Junior crew",9,"crew"]],"Design complement of fourteen.");
  R("occupation",1914,"SE","Samoa Expeditionary Force","command","list","Apia",
    "About 1,400 New Zealand volunteers occupied Apia on 29 August. The British government wanted to interrupt German radio traffic. The company numbers illustrate the force assembled in August.",[nz,wire,force],[
      G("Infantry and engineers",["inf|co|1|Infantry company 1",
        "inf|co|2|Infantry company 2",
        "inf|co|3|Infantry company 3",
        "pioneer|co|FE|Field engineer company"]),
      G("Specialists",["signal|list|PT|Post and Telegraph Detachment",
        "pioneer|list|RC|Railways Corps personnel"],"signal")
    ],"29 August 1914","nz");
  R("mandate",1933,"P","Mandate police · European staff","police","list","Western Samoa",
    "The European component declined from 22 at the beginning of the reporting year to 16. Samoan police served alongside this group and are outside the count.",[ar],[
      G("European personnel",[roll("police","P","Mandate police · European staff",[["European personnel",16,"crew",1]],"16 personnel.")],"police")
    ],"31 March 1933");
  R("mandate",1934,"P","Police support staff and posts","police","list","Western Samoa",
    "The Inspector supervised support staff alongside the uniformed police. Four district posts reported directly to district officers. A fifth received visits as required.",[post],[
      G("Support personnel",[roll("police","P","Inspector’s staff",[["Clerks",2,"crew"],["Messengers",12,"crew"]],"Uniformed police counted separately.")],"police")
    ]);
  R("world-war-ii",1942,"CW","Samoa Local Defence Force","signal","list","Upolu",
    "Eight coastwatching stations operated in Western Samoa. The local force ran three on Upolu. Each diagram shows the likely crew of one station. Surviving records are incomplete.",[coast],[
      G("Upolu stations",[roll("signal","1","Lookout station 1",[["Radio operator",1,"crew"],["Lookouts",3,"crew"]],"Numbered for display."),
        roll("signal","2","Lookout station 2",[["Radio operator",1,"crew"],["Lookouts",3,"crew"]],"Numbered for display."),
        roll("signal","3","Lookout station 3",[["Radio operator",1,"crew"],["Lookouts",3,"crew"]],"Numbered for display.")],"signal")
    ],"January 1942");
  R("world-war-ii",1942,"3","3rd Marine Brigade · Western Samoa","marine","list","Apia, Upolu and Savaiʻi",
    "The 7th Defense Battalion arrived in March and detached personnel to Savaiʻi. Brigadier General Charles Barrett assumed military command in May. The 7th Marines detached its third battalion for Wallis.",[us],[
      G("3rd Marine Brigade",["marine|bn|1|1st Battalion, 7th Marines",
        "marine|bn|2|2nd Battalion, 7th Marines",
        "marine|list|3|3rd Battalion, 7th Marines · detached for Wallis"],"marine"),
      G("Island defence",["aa|list|7|7th Defense Battalion · Upolu",
        "aa|list|S|Savaiʻi detachment"],"aa")
    ],"8 May 1942","usww2");
  R("postwar",1978,"P","Western Samoa Police Force","police","list","Western Samoa",
    "Sonny Schuster took office as Commissioner in July 1978. The service timeline places him in command until 1989.",[local],[
      G("Police command",["hq|list|P|Commissioner · Sonny Schuster"],"police")
    ],"July 1978");
  R("postwar",1988,"PP","Maritime patrol · Nafanua","police","list","Fremantle to Western Samoa",
    "Western Samoa received its patrol boat in March. The vessel silhouette is illustrative. The original design provided for fourteen crew members. Actual crewing could vary.",[ships,crew,["Navy League of Australia · Nafanua","https://navyleague.org.au/wp-content/uploads/2019/12/The-Navy-Vol_53_Part2-1991-Jul-and-Oct-19911.pdf#page=41"]],[
      G("Western Samoa Police",[boat("N","Nafanua")],"police")
    ]);

  for(const [year,date,strength] of [[1915,"December 1915",223],[1916,"August 1916",234]]){
    R("occupation",year,"G","New Zealand occupation garrison","inf","list","Samoa",
      year===1915?"After much of the 1914 expedition returned home, New Zealand fixed a smaller establishment for the occupation.":"New Zealand authorised eleven more garrison posts than in the previous December. The figures cover the whole garrison.",
      [["NZ History · Samoan Expeditionary Force","https://nzhistory.govt.nz/war/first-world-war-military-formations"]],[G("Garrison establishment",[roll("inf","G","Occupation force",[["Authorised posts",strength,"rifle"]],strength+" posts.")])
      ],date,"nz");
  }

  R("world-war-ii",1943,"7","7th Defense Battalion · Apia embarkation","marine","list","Upolu and Savaiʻi",
    "The battalion had positions on both islands. Its three successive sailings from Apia to Nanumea began on 12 August. The positions identify the extent of the garrison before withdrawal.",
    [["Naval Cover Museum · 7th Defense Battalion history","https://www.navalcovermuseum.org/wiki/United_States_Marine_Corps_7th_Defense_Battalion"]],[
      G("7th Defense Battalion",["marine|list|U|Upolu · Apia embarkation point","marine|list|S|Savaiʻi position"],"marine","bn","7")
    ],"12 August 1943","usww2");
})();
