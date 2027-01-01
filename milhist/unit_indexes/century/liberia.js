"use strict";
(()=>{
  const {R,G}=window.Century;
  const mod=["Liberian Ministry of National Defense · Brief History of AFL","https://mod.gov.lr/the-forces/brief-history-of-afl/"];
  const afl=["Armed Forces of Liberia · unit locations and chronology","https://en.wikipedia.org/wiki/Armed_Forces_of_Liberia"];
  const early=["Liberian legislative acts, sessions of 1908–10 · frontier posts, sections 8–9","https://liblaw.org/wp-content/uploads/2025/12/Acts-Passed-by-the-Legislature-Republic-of-Liberia-During-the-Sessions-1908-09-1909-10.pdf#page=5"];
  const law=["Liberian legislative acts, session of 1939–40 · armed forces, section 2","https://liblaw.org/wp-content/uploads/2025/12/Acts-Passed-by-the-Legislature-Republic-of-Liberia-During-the-Sessions-1939-40.pdf#page=36"];
  const frontier=s=>({kind:"inf",level:"co",short:s,title:"Frontier company "+s,companyRoll:true,
    note:"The statute specifies 50 men, one lieutenant and four NCOs. The chart counts the leaders within the 50 and assigns the remainder to other ranks.",
    roll:[["Lieutenant",1,"officer"],["Noncommissioned officers",4,"rifle"],["Other ranks",45,"rifle"]]});
  R("frontier",1908,"LFF","Liberian Frontier Force · formation","inf","list","Liberia",
    "The Ministry of National Defense traces the permanent force to the administration of Arthur Barclay. Its founding figure of 500 covers the whole force. The frontier post legislation appears separately.",[mod,afl],[
      G("Standing force",[{kind:"inf",level:"co",short:"LFF",title:"Liberian Frontier Force",note:"One figure represents ten men in the ministry’s account.",roll:[["Founding strength",500,"rifle",10]]}])
    ]);
  R("frontier",1909,"FP","Frontier posts · statutory organisation","inf","list","French and British boundaries",
    "Section 8 specified six companies totalling 300 men. The act placed four on the French frontier and two on the British frontier under two majors. Letters identify the six positions. These are authorised postings across the legislative sessions of 1908–10.",[early],[
      G("Monrovia",["hq|list|HQ|Commandant and Inspector"],"hq"),
      G("Franco-Liberian frontier",[..."ABCD"].map(frontier)),
      G("Anglo-Liberian frontier",[..."EF"].map(frontier))
    ],"1908–10 sessions");
  R("frontier",1912,"LFF","Frontier Force · American training mission","inf","list","Liberia",
    "The United States sent African American officers to help reorganise the Frontier Force. The officers served as advisers to Liberia.",[afl],[
      G("Organisation",["inf|list|LFF|Liberian Frontier Force","hq|list|US|American military instructors"])
    ]);
  R("world-war-ii",1940,"LFF","Frontier Force · wartime establishment","inf","reg","Liberia",
    "The February law prescribed one infantry regiment of twelve lettered companies with supporting arms. The budget governed its detailed organisation. Letters A–L identify the twelve positions in this chart.",[law,afl],[
      G("Infantry regiment",[..."ABCDEFGHIJKL"].map(s=>`inf|co|${s}|Company ${s}`),"inf","reg","LFF"),
      G("Additional forces",["support|list|S|Auxiliary arms","inf|list|M|Militia · second line","inf|list|R|Militia Reserve · third line"])
    ],"20 February 1940");
  R("world-war-ii",1945,"LFF","Frontier Force · wartime expansion","inf","list","Liberia",
    "American funding helped the force reach about 1,500 personnel during the war. US Army instructors ran two officer courses in Liberia. The estimate covers the force as a whole.",[afl],[
      G("Regular force",[{kind:"inf",level:"co",short:"LFF",title:"Frontier Force",note:"Each figure represents 25 personnel.",roll:[["Wartime estimate",1500,"rifle",25]]},"hq|list|OCS|Officer candidate school"])
    ],"Late Second World War");
  R("guard",1956,"M","National militia · statutory organisation","inf","list","Liberia",
    "Section 70-A specifies two divisions and four brigades of four regiments each. The printed list gives the 6th Regiment to the first brigade, then repeats it below the third. This chart counts it once. Its assignment remains uncertain.",[afl,["DCAF · Liberia’s Security Sector Legislation, National Defense Law §§ 70-A and 72","https://www.scribd.com/document/831495575/DCAF-Liberia-Legislation"]],[
      G("Militia headquarters",["hq|list|D|Two divisional headquarters"],"hq"),
      ...[[1,5,6,10],[2,3,11,14],[4,8,9,15],[7,13,16,17]].map((ns,i)=>G("Militia Brigade "+(i+1),ns.map(n=>`inf|list|${n}|Militia Regiment ${n}`),"inf","brigade",i+1))
    ]);
  R("guard",1959,"CG","Liberian National Coast Guard","navy","list","Monrovia",
    "The new coast guard operated a small number of patrol craft. The account does not give an individual vessel return for the year of creation.",[afl],[
      G("Maritime service",["navy|list|CG|National Coast Guard"],"navy")
    ]);
  for(const [n,year,date,blurb] of [[1,1960,"1960","Colonel Henry Korboi Johnson commanded the first contingent."],[3,1961,"1 August 1961","Colonel James Dean led the third contingent."],[5,1962,"2 October 1962","The fifth contingent served into March 1963."]]){
    R("guard",year,n,"ONUC · Liberian contingent "+n,"inf","co","Congo · Nigerian Brigade",
      blurb+" The numbering follows the Liberian ministry’s account of five contingents. Other summaries count six rotations.",[mod,afl],[
        G("Liberian peacekeepers",["inf|co|RSC|Reinforced Security Company"])
      ],date);
  }
  const field=["inf|bn|1|1st Infantry Battalion · Camp Schieffelin","inf|bn|2|2nd Infantry Battalion · Todee"];
  const county=["inf|bn|3|3rd Infantry Battalion · Monrovia","inf|bn|4|4th Infantry Battalion · Zwedru","inf|bn|5|5th Infantry Battalion · Gbarnga"];
  const support=["pioneer|bn|E|Engineer Battalion · Naama","art|bn|1|1st Field Artillery Battalion · Naama"];
  R("guard",1964,"LNG","Liberian National Guard · garrisons","inf","list","Liberia",
    "The US Army area handbook put the guard at about 3,000 personnel. Only one company of the new engineer battalion had formed. The ministry dates the formal National Guard name to 1965.",[afl,mod],[
      G("Capital troops",["hq|co|HQ|Headquarters Company","guards|bn|EG|Executive Mansion Guard Battalion"]),
      G("Infantry",[field[0],"inf|bn|2|2nd Infantry Battalion · Barclay Training Center","inf|bn|3|3rd Infantry Battalion · Baworobo"]),
      G("Engineer Battalion · Camp Naama",["pioneer|co|E|Engineer company"],"pioneer","bn","E")
    ]);
  R("guard",1970,"AFL","Armed Forces of Liberia · service structure","command","list","Liberia",
    "The Ministry of National Defense identifies three principal branches in its account of the 1970 organisation.",[mod],[
      G("Service branches",["inf|list|I|Infantry","navy|list|N|Navy","air|list|AR|Air Reconnaissance Unit"])
    ]);
  R("guard",1978,"LNG","National Guard Brigade · field and county troops","inf","brigade","Barclay Training Center · Monrovia",
    "The brigade distinguished two field battalions from three battalions assigned mainly to public duties. The second battalion had moved to Todee.",[afl],[
      G("Headquarters and guard",["hq|co|HQ|Headquarters Company","guards|bn|EG|Executive Mansion Guard Battalion · Capitol Hill"]),
      G("Field infantry",field),G("County duties",county),G("Supporting arms",support),
      G("Other detachments",["armor|list|AR|Armoured Unit · Camp Ram Rod","inf|list|BY|Bella Yella Special Detachment"])
    ]);
  R("guard",1978,"SS","Service Support Battalion","support","bn","Barclay Training Center · Monrovia",
    "The brigade grouped medical, ceremonial and police functions in its support battalion.",[afl],[
      G("Brigade services",["medical|co|M|Medical Company","support|list|B|Brigade Band","guards|list|S|Brigade Special Unit · ceremonial","police|list|MP|Military Police Unit"],"support")
    ]);
  R("military-rule",1984,"AFL","National Guard Brigade · expanded establishment","inf","brigade","Monrovia",
    "The brigade and associated units had about 6,300 personnel. The sixth infantry battalion joined the first two in a field role. The coast guard counted another 450 personnel.",[afl],[
      G("Field infantry",[...field,"inf|bn|6|6th Infantry Battalion · Bomi Hills"]),
      G("County duties",county),G("Supporting units",[...support,"support|bn|SS|Service Support Battalion"]),
      G("Separate maritime service",["navy|list|CG|Liberian National Coast Guard"],"navy")
    ]);
  R("military-rule",1985,"M","Monrovia · attempted coup","guards","list","Monrovia",
    "The Executive Mansion Guard and troops from Camp Schieffelin rallied to Samuel Doe after Thomas Quiwonkpa’s seizure of the radio station.",[afl],[
      G("Government forces",["guards|bn|EG|Executive Mansion Guard",field[0]],"guards")
    ],"12 November 1985");
  R("civil-war",1990,"N","Government deployment · Nimba County","inf","list","Nimba County",
    "Colonel Hezekiah Bowen commanded two battalions sent against Charles Taylor’s incursion. The deployment began in December 1989. The letters distinguish the two battalions in the account. Government attacks on civilians accelerated recruitment by the NPFL.",[afl],[
      G("Army battalions",["inf|bn|A|Infantry battalion A","inf|bn|B|Infantry battalion B"])
    ],"December 1989–January 1990");
  R("civil-war",1998,"AFL","National forces · commission proposal","command","list","Monrovia",
    "Blamoh Nelson’s commission proposed a 6,000-person military. The government did not implement this proposal. The service figures reflect its recommendation.",[afl],[
      G("Proposed strengths",["inf|list|A|Army · 5,160","navy|list|N|Navy · 600","airforce|list|AF|Air force · 240"])
    ],"17 December 1998 · proposal");
  R("civil-war",1999,"HQ","Armed forces and parallel security units","command","list","Monrovia",
    "Kpenkpah Konah became chief of staff and John Tarnue took command of the army. Separate security organisations increasingly served the presidency.",[afl,["Anti-Terrorist Unit · history","https://en.wikipedia.org/wiki/Anti-Terrorist_Unit_(Liberia)"]],[
      G("Regular military",["hq|list|HQ|Armed Forces headquarters","inf|list|A|Army command"]),
      G("Parallel forces",["guards|list|ATU|Anti-Terrorist Unit","police|list|SO|Police Special Operations Division","guards|list|SSS|Special Security Service"])
    ],"November 1999");
})();
