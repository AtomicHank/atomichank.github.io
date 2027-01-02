"use strict";
(()=>{
  const {R,G}=window.Century;
  const r10=["Swaziland annual report · police strength and equipment, 1909–10","https://libsysdigi.library.illinois.edu/ilharvest/Africana/Books2011-05/469190/469190_1909_1910/469190_1909_1910_opt.pdf#page=18"];
  const r15=["Swaziland annual report · force distribution, 1914–15","https://libsysdigi.library.illinois.edu/ilharvest/Africana/Books2011-05/469190/469190_1914_1915/469190_1914_1915_opt.pdf#page=14"];
  const r16=["Swaziland annual report · force distribution, 1915–16","https://libsysdigi.library.illinois.edu/ilharvest/Africana/Books2011-05/469190/469190_1915_1916/469190_1915_1916_opt.pdf#page=12"];
  const r18=["Swaziland annual report · wartime strength, 1917–18","https://libsysdigi.library.illinois.edu/ilharvest/Africana/Books2011-05/469190/469190_1917_1918/469190_1917_1918_opt.pdf#page=8"];
  const r30=["Swaziland annual report · 1930","https://libsysdigi.library.illinois.edu/ilharvest/Africana/Books2011-05/469190/469190_1930/469190_1930_opt.pdf#page=15"];
  const r31=["Swaziland annual report · 1931","https://libsysdigi.library.illinois.edu/ilharvest/Africana/Books2011-05/469190/469190_1931/469190_1931_opt.pdf#page=39"];
  const r33=["Swaziland annual report · 1933","https://libsysdigi.library.illinois.edu/ilharvest/Africana/Books2011-05/469190/469190_1933/469190_1933_opt.pdf#page=32"];
  const pioneers=["University of Pretoria · High Commission Territories pioneer companies","https://repository.up.ac.za/bitstreams/99e771ba-2e29-47d4-a6cd-3938b2d95f8f/download#page=157"];
  const mail=["The Runner Post · wartime correspondence, 1993 Swazi Company","https://postalhistory.ca/wp-content/uploads/simple-file-list/Runner-Post/Runner-Post-87-Winter-2013.pdf#page=34"];
  const r58=["Commonwealth Relations Office · Swaziland report, 1958","https://wellcomecollection.org/works/phgk5xfs/items?canvas=50&shouldScrollToCanvas=true"];
  const mp=["Hansard · Swaziland Police, 16 June 1964","https://api.parliament.uk/historic-hansard/commons/1964/jun/16/police-force"];
  const found=["African Union · the Royal Swaziland Defence Force","https://au.int/sites/default/files/documents/39027-doc-24._lamb_2013_ddr_20_years_later.pdf#page=29"];
  const dia=["US Defense Intelligence Agency · Umbutfo Swaziland Defence Force, 1984","https://www.dia.mil/FOIA/FOIA-Electronic-Reading-Room/FileId/238464/#page=535"];
  const later=["US Defense Intelligence Agency · Swaziland, later force structure","https://www.dia.mil/FOIA/FOIA-Electronic-Reading-Room/FileId/238419/#page=130"];
  const army=["GlobalSecurity · Swaziland army strength and equipment, 1990","https://www.globalsecurity.org/military/world/africa/sw-army.htm"];
  const roll=(short,title,rows,kind="police",note="The figures follow the categories of the contemporary return.")=>({kind,level:"co",short,title,roll:rows,note});
  const strength=(short,title,n,scale,kind="inf",role="soldier",caption="Personnel")=>roll(short,title,[[caption,n,role,scale]],kind);
  const police=(period,year,date,note,ref,mounted,foot)=>R(period,year,"SP","Swaziland Police · strength return","police","list","Swaziland",note,[ref],[
    G("Territorial police",[roll("E","European personnel",mounted),roll("S","Swazi personnel",foot)],"police")
  ],date);
  police("colonial",1910,"31 March 1910","The colonial administration reported 25 Europeans and 170 Swazi personnel. The returns identify an assistant commissioner, four sub-inspectors and a superintendent among the six senior posts.",r10,
    [["Senior posts",6,"officer"],["Sergeants",4,"rifle"],["Corporals",4,"rifle"],["Troopers",11,"rifle"]],
    [["Sergeant major",1,"rifle"],["Sergeants",5,"rifle"],["Corporals",13,"rifle"],["Constables",151,"rifle"]]);
  for(const [year,n,m,ref] of [[1915,13,135,r15],[1916,14,126,r16]]){
    police("world-war-i",year,`${year-1}–${String(year).slice(-2)}`,`The report lists ${12+n} mounted European and ${20+m} dismounted Swazi personnel. The four senior posts included an acting sub-inspector.`,ref,
      [["Senior posts",4,"officer"],["Sergeants",4,"rifle"],["Corporals",4,"rifle"],["Troopers",n,"rifle"]],
      [["Sergeant major",1,"rifle"],["Sergeants",6,"rifle"],["Corporals",13,"rifle"],["Constables",m,"rifle"]]);
  }
  police("world-war-i",1918,"1917–18","The force return lists 190 personnel. Ten of the European members were away on active service, so the 30 positions shown in that component exceeded the number available for local duty.",r18,
    [["Officers",4,"officer"],["Warrant officer",1,"officer"],["NCOs and men",25,"rifle"]],
    [["NCOs and men",160,"rifle",2]]);
  police("interwar",1930,"1930","The 1930 return lists a staff officer and sub-inspector in the European contingent and one Swazi officer in addition to the constabulary.",r30,
    [["Staff officer",1,"officer"],["Sub-inspector",1,"officer"],["NCOs and men",23,"rifle"]],
    [["Officer",1,"officer"],["NCOs and men",141,"rifle",3]]);
  for(const [year,n,ref] of [[1931,141,r31],[1933,135,r33]]){
    police("interwar",year,String(year),`The force total was ${n+24}. The annual report lists an inspector and 23 other European personnel alongside ${n} Swazi NCOs and men.`,ref,
      [["Inspector",1,"officer"],["NCOs and men",23,"rifle"]],[["NCOs and men",n,"rifle",3]]);
  }
  R("world-war-ii",1942,"1993","African Pioneer Corps · 1993 Swazi Company","pioneer","co","Swaziland",
    "The first six companies raised in 1942 included No. 1993. King Sobhuza II asked that the Swazi companies retain their identities while serving with British forces.",[mail,pioneers],[
      G("Initial contingent",[{...strength("1993","1993 Swazi Company",350,5,"pioneer","crew","Typical company · estimate"),companyRoll:true,note:"The study gives an approximate company size. The number 1993 identifies this unit."}],"pioneer")
    ]);
  R("world-war-ii",1945,"SW","African Pioneer Corps · ten Swazi companies","pioneer","list","British service overseas",
    "About 3,500 men served across companies 1991 to 2000. Service numbers began with SW. The charts use the approximate company size in the study to show the full wartime contingent. Individual strengths varied.",[pioneers,mail],[
      G("Pioneer companies",Array.from({length:10},(_,i)=>({...strength(String(1991+i),`${1991+i} Swazi Company`,350,5,"pioneer","crew","Approximate strength"),companyRoll:true,note:"The study gives about 350 men per company. Each figure represents five men."})),"pioneer")
    ],"Wartime total to 1945");
  R("transition",1958,"SP","Swaziland Police · district and specialist duties","police","list","Swaziland and the Mozambique frontier",
    "The territory relied on police for ceremonial military duties and border control. The annual report records six districts and a customs and immigration post at Mhlumeni.",[r58],[
      G("Selected commands",["police|list|S|Southern District","police|list|M|Mhlumeni border post","police|list|CID|Criminal Investigation Department","police|list|SB|Special Branch","police|list|T|Police Training School"],"police")
    ]);
  R("transition",1964,"SP","Swaziland Police · pre-independence return","police","list","Swaziland",
    "The Commonwealth Relations Office reported 438 officers and men to the House of Commons. This figure covers the whole force.",[mp],[
      G("Territorial police",[strength("SP","Swaziland Police",438,3,"police","soldier")],"police")
    ],"16 June 1964");
  R("independence",1973,"RS","Royal Swaziland Defence Force · formation","army","list","Kingdom of Swaziland",
    "An African Union study estimates an initial mobilisation of about 10,000 people. It included Second World War veterans, former colonial militia and new recruits. This estimate covers the founding body before the later regular establishment.",[found,army],[
      G("Founding force",[strength("RS","Royal Swaziland Defence Force",10000,100,"inf","soldier","Estimated initial intake")])
    ]);
  R("independence",1984,"US","Umbutfo Swaziland Defence Force · infantry","inf","list","Four outlying garrisons",
    "The US survey describes four infantry battalions. Each had 325 authorised posts in six platoons. Typically three platoons patrolled the border while three formed the reserve. Letters indicate positions in the survey.",[dia],
    [..."ABCD"].map(s=>G(`Infantry battalion ${s}`,[
      {...strength(s,`Battalion ${s} · authorised personnel`,325,5),note:"This chart covers all six platoons. The platoons below make up the battalion."},
      ...[1,2,3,4,5,6].map(n=>`inf|list|${n}|Platoon ${n} · ${n<4?"border duty":"reserve"}`)
    ],"inf","bn",s)));
  R("independence",1984,"US","Guard, training and specialist units","army","list","Swaziland and Matsapha",
    "The Royal Guard and Border Guard were distinct from the regular battalions. A training battalion, mortar platoon and the Air Wing also appear in the survey. The artillery card shows the ceremonial inventory.",[dia],[
      G("Guard units",[strength("RG","Royal Guard",535,5,"guards"),strength("BG","Border Guard",350,5,"guards")],"guards"),
      G("Training and support",["inf|bn|T|Training battalion|Internal structure illustrative","mortar|list|M|Mortar platoon","air|list|AW|Air Wing · two IAI Arava transports"],"support"),
      G("Ceremonial guns",[{kind:"art",level:"co",short:"G",title:"Four 105 mm pack howitzers",pieces:4,note:"Grouped here to show the total inventory."}],"art")
    ]);
  R("regional",1990,"US","Umbutfo Swaziland Defence Force · service units","army","list","Kingdom of Swaziland",
    "The later survey gives a regular strength of 2,600. Platoons varied from 20 to 50 personnel. The four infantry battalions remained on border duty. The survey does not give a standard company establishment.",[army,later],[
      G("Infantry",[..."ABCD"].map(s=>`inf|list|${s}|Infantry battalion ${s}`)),
      G("Royal Guard",[strength("RG","Royal Guard",438,3,"guards")],"guards"),
      G("Training and specialist units",["inf|list|T|Training battalion","mortar|list|M|Mortar platoon","airborne|list|P|Parachute platoon","air|list|AW|Air Wing"],"support")
    ]);
  R("regional",1990,"M","Mortar platoon · weapons inventory","mortar","list","Swaziland",
    "The equipment return lists three mortar calibres. The rows group weapons by calibre to show the national inventory. The source does not assign individual tubes to sections.",[army,later],[
      G("Mortars by calibre",[[60,15],[81,6],[120,6]].map(([mm,pieces])=>({kind:"mortar",level:"co",short:String(mm),title:`${mm} mm mortars · ${pieces} tubes`,pieces,note:"Inventory by calibre. Crews and grouping are illustrative."})),"mortar")
    ]);
  R("colonial",1912,"SP","Swaziland Police · authorised establishment","police","list","Swaziland",
    "The local police established in 1907 had an authorised strength of 195 in the 1911–12 financial year. The colonial return distinguishes the two recruiting groups.",
    [["The Statesman’s Year-Book 1913 · Swaziland","https://en.wikisource.org/wiki/Page%3AStatesman%27s_Year-Book_1913.djvu/321"]],[
      G("Establishment",[{"kind":"police","level":"co","short":"P","title":"Local police force","roll":[["European personnel",24,"rifle"],["Local personnel",171,"rifle",3]],"note":"","companyRoll":false}],"police")
    ],"1911–12");
  R("regional",1999,"US","Umbutfo Swaziland Defence Force · strength return","army","list","Swaziland",
    "The military strength series records 3,000 personnel. The national police shared security duties under civilian authority. The service list identifies the police separately and gives no police headcount.",
    [["IISS · military personnel series for Swaziland, via IndexMundi","https://www.indexmundi.com/facts/eswatini/indicator/MS.MIL.TOTL.P1"],["US State Department · 1999 country report","https://1997-2001.state.gov/global/human_rights/1999_hrp_report/swazilan.html"],["World Factbook 1999 · Swaziland","https://www.worldfactbook.co/edition.php?country=eswatini&year=1999"]],[
      G("Military force",[{"kind":"army","level":"co","short":"DF","title":"Umbutfo Swaziland Defence Force","roll":[["Armed forces personnel",3000,"soldier",25]],"note":"","companyRoll":false}],"army"),
      G("Internal security",["police|list|RP|Royal Swaziland Police"],"police")
    ]);
})();
