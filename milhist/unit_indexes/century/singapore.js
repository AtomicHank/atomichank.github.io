"use strict";
(()=>{
  const {R,G}=window.Century;
  const lib=["National Library Board · Beach Road Camp and the Singapore Volunteer Corps","https://biblioasia.nlb.gov.sg/all-sections/vol-12-issue-2-jul-sep-2016-beach-road-camp/"];
  const defence=["Singapore Ministry of Defence · historical timeline","https://www.mindef.gov.sg/about-us/history/"];
  const ssvf=["Straits Settlements Volunteer Force · battalions and recruiting areas","https://en.wikipedia.org/wiki/Straits_Settlements_Volunteer_Force"];
  const army=["Singapore Army · history of the regular force","https://www.army.gov.sg/about-the-army/history/"];
  const infantry=["Singapore Infantry Regiment · units and changes of title","https://en.wikipedia.org/wiki/Infantry_(Singapore_Army)"];
  const armour=["Singapore Ministry of Defence · forty years of Armour, notes 2–3","https://www.mindef.gov.sg/news-and-events/latest-releases/2009jun26-speeches-00077/"];
  const guards=["Singapore Army · Guards formation","https://www.army.gov.sg/our-forces/formations/guards/"];
  const lineage=["Singapore Guards · battalion lineages","https://en.wikipedia.org/wiki/Guards_(Singapore_Army)"];
  const volunteers=()=>G("Singapore battalions of the volunteer force",["inf|bn|1|1st Battalion, SSVF|Singapore Volunteer Corps","inf|bn|2|2nd Battalion, SSVF|Singapore Volunteer Corps"]);
  const regular=()=>G("Singapore Infantry Regiment",["inf|bn|1|1st Battalion · 1 SIR","inf|bn|2|2nd Battalion · 2 SIR"],"inf","reg","SIR");
  const brigade=()=>G("7 Singapore Infantry Brigade",["guards|bn|1|1st Battalion, Singapore Guards|Former SAF Guards Unit","guards|bn|2|2nd Battalion, Singapore Guards|Former 8 SIR","guards|bn|3|3rd Battalion, Singapore Guards|Former 7 SIR"],"guards","brigade",7);

  R("volunteers",1901,"SVC","Singapore Volunteer Corps · amalgamation","inf","list","Singapore · Straits Settlements",
    "The new corps brought together local volunteer artillery, infantry, rifles and engineers under British colonial authority. The infantry’s second company followed a petition by members of the Straits Chinese community.",[lib,defence],[
    G("Singapore Volunteer Infantry",["inf|co|1|No. 1 Company|Eurasian volunteers · formed in 1894","inf|co|2|No. 2 Company|Chinese volunteers · formed in 1901"]),
    G("Other volunteer units",["art|list|VA|Singapore Volunteer Artillery","inf|list|VR|Singapore Volunteer Rifles","pioneer|list|VE|Singapore Volunteer Engineers"])
  ],"1901");

  R("volunteers",1921,"SVC","Volunteer battalions before consolidation","inf","list","Beach Road",
    "The local volunteer corps had two battalions of four companies each. The library history identifies five infantry companies and three specialist companies without assigning each to a battalion. The list therefore groups them by function.",[lib],[
    G("Infantry companies",["inf|co|I|British volunteer company I","inf|co|II|British volunteer company II","inf|co|E|Eurasian volunteer company","inf|co|C|Chinese volunteer company","inf|co|M|Malay volunteer company"]),
    G("Specialist companies",["art|co|A|Volunteer artillery","pioneer|co|E|Volunteer engineers","medical|co|FA|Field ambulance"])
  ],"1921");

  R("volunteers",1928,"SS","Straits Settlements Volunteer Force · Singapore units","inf","list","Beach Road",
    "Singapore supplied the first two infantry battalions of the four-battalion force, about 1,250 men between them. Penang and Malacca furnished the other two.",[ssvf,defence],[
    volunteers(),G("Supporting units",["art|list|RA|Singapore Royal Artillery","pioneer|list|RE|Singapore Royal Engineers","recon|co|AC|Singapore Armoured Car Company"])
  ],"1928 reorganization");

  R("wartime",1942,"SS","Defence of Singapore · volunteer battalions","inf","list","Singapore Island",
    "The volunteer force entered the battle with four infantry battalions. These two came from Singapore. The garrison surrendered on 15 February, and many volunteers went into captivity.",[ssvf,lib],[
    volunteers()
  ],"February 1942");

  R("wartime",1942,"DF","Dalforce · Chinese volunteer companies","inf","list","Singapore Island · coastal sectors",
    "The Singapore Overseas Chinese Anti-Japanese Volunteer Army deployed to the coast from 5 February. The company labels identify their assigned sectors. The Overseas Chinese Guard platoon at Kranji was a smaller detachment.",
    [["Dalforce · deployment and combat history","https://en.wikipedia.org/wiki/Dalforce"]],[
    G("Coastal companies",["inf|co|1|No. 1 Company|Jurong Road · 18th milestone","inf|co|2|No. 2 Company|Sarimbun Beach · attached to 2/20th Australian Battalion","inf|co|3|Causeway sector company","inf|co|4|Hougang company|Serangoon River to Pasir Ris"]),
    G("Kranji",["guards|list|OC|Overseas Chinese Guard Platoon"])
  ],"5–15 February 1942");

  R("self-government",1949,"SVC","Reconstitution of the volunteers","inf","list","Singapore · Crown Colony",
    "The British administration revived the Singapore Volunteer Corps during the Malayan Emergency. Its immediate task was domestic security. The restored corps was separate from the regular infantry raised in 1957.",[lib,defence],[
    G("Local volunteer force",["inf|list|SV|Singapore Volunteer Corps|Reconstituted in 1949"])
  ],"1949");

  R("self-government",1957,1,"First regular infantry battalion","inf","list","Singapore · Crown Colony",
    "The first intake accepted 237 of 1,420 applicants. The battalion formed in March, before full internal self-government in 1959.",[army,defence,infantry],[
    G("Singapore Infantry Regiment",["inf|bn|1|1st Battalion · 1 SIR|First locally raised regular battalion"])
  ],"March 1957");

  R("self-government",1962,"SIR","Singapore Infantry Regiment · second battalion","inf","reg","State of Singapore",
    "The second battalion joined the regular force in 1962. The first had already assumed guard duties at the Istana and received its colours.",[army,infantry],[
    regular()
  ],"1962");

  R("self-government",1963,"MIR","Merger and Confrontation","inf","reg","Singapore · Federation of Malaysia",
    "Malaysia took federal control of the local armed forces when Singapore joined in September. The regular battalions adopted the Malaysian Infantry Regiment title. Volunteers also helped guard strategic sites.",[defence,infantry],[
    G("Malaysian Infantry Regiment",["inf|bn|1|1st Battalion|Former 1 SIR","inf|bn|2|2nd Battalion|Former 2 SIR"]),
    G("Local security",["inf|list|SV|Singapore Volunteer Corps","guards|list|VC|Vigilante Corps"])
  ],"September 1963");

  R("independence",1965,"SG","Defence at independence","command","list","Singapore",
    "Singapore inherited two infantry battalions totaling around 50 officers and 1,000 men, plus two ships. The volunteer corps became the People’s Defence Force during the year.",[defence,army,infantry],[
    regular(),G("Volunteer component",["inf|list|PDF|People’s Defence Force|Successor to the Singapore Volunteer Corps"])
  ],"9 August 1965 · independence");

  R("independence",1967,"NS","First full-time national service intake","inf","list","Taman Jurong Camp",
    "The first recruits reported from 17 August. Each new battalion took in 450 men. Formal training began on 11 September.",[defence],[
    G("National service battalions",["inf|bn|3|3rd Battalion, Singapore Infantry Regiment|450 recruits","inf|bn|4|4th Battalion, Singapore Infantry Regiment|450 recruits"])
  ],"August–September 1967");

  R("independence",1969,"AR","First armoured battalions","armor","list","Singapore",
    "AMX-13 light tanks appeared in the National Day parade in 1969. The first armoured battalion formed that year, followed by the 41st in October.",[armour],[
    G("Armour",["armor|bn|40|40th Singapore Armoured Battalion","armor|bn|41|41st Singapore Armoured Battalion"],"armor")
  ],"October 1969");

  R("independence",1971,4,"4 Singapore Armoured Brigade","armor","brigade","Singapore",
    "Brigade headquarters took command in July 1970. The 40th and 41st received Singapore Armoured Regiment titles. In 1971 two companies of 41 SAR formed the nucleus of the 42nd.",[armour],[
    G("Brigade battalions",["armor|bn|40|40th Battalion, Singapore Armoured Regiment","armor|bn|41|41st Battalion, Singapore Armoured Regiment","armor|bn|42|42nd Battalion, Singapore Armoured Regiment|First two companies transferred from 41 SAR||2"],"armor")
  ],"1971");

  R("independence",1975,1,"1st Commando Battalion","airborne","bn","3rd Division",
    "The battalion grew from one company in 1971 to five by January 1975. Company labels follow the sequence in which the units formed. The battalion joined 3rd Division in April.",
    [["Singapore Commandos · formation and early companies","https://en.wikipedia.org/wiki/Commandos_(Singapore_Army)"]],[
    G("Commando companies",["airborne|co|1|First company|Original regular cadre","airborne|co|2|Second company|First national service intake · January 1973",...["3","4","5"].map(n=>"airborne|co|"+n+"|Commando company "+n+"|Raised between July 1973 and January 1975")],"airborne")
  ],"April 1975");

  R("independence",1976,7,"7 Singapore Infantry Brigade","inf","brigade","Singapore",
    "The Infantry Training Depot left when the brigade became operational. The SAF Guards Unit joined 7 SIR and 8 SIR. These units provided the basis of the later Guards brigade.",[guards],[
    G("Operational units",["inf|bn|7|7th Battalion, Singapore Infantry Regiment","inf|bn|8|8th Battalion, Singapore Infantry Regiment","guards|bn|GU|SAF Guards Unit"])
  ],"1 July 1976");

  R("independence",1983,7,"Singapore Guards · presentation of colours","guards","brigade","Singapore",
    "After successive conversions of the SAF Guards Unit, 8 SIR and 7 SIR, all three Guards battalions received their colours together.",[guards,lineage],[brigade()],"11 June 1983");

  R("modern",1990,"SG","Luzon earthquake relief","medical","list","Baguio and Cabanatuan, Philippines",
    "After the July earthquake the Army sent signals personnel to support Singapore’s medical relief team. The signallers also helped distribute medicine in affected villages.",
    [defence,["Singapore Army · Signals operations","https://www.army.gov.sg/our-forces/formations/signals/"]],[
    G("Relief mission",["medical|list|MR|Singapore Medical Relief Team","signal|list|S|Army Signals detachment"],"medical")
  ],"July 1990");

  R("modern",1994,"G","Headquarters Guards · heliborne operations","guards","list","Singapore",
    "Headquarters Guards assumed responsibility for the formation on 11 October, including 7 Singapore Infantry Brigade. Its mandate included oversight of heliborne operations.",[guards,lineage],[brigade()],"11 October 1994");

  R("modern",1999,"MR","Medical relief and peacekeeping","medical","list","Taiwan and East Timor",
    "The SAF sent medical personnel to central Taiwan after the earthquake and began a separate commitment in East Timor. The two deployments served different missions.",
    [defence,["SAF Medical Corps · 50th anniversary history","https://www.mindef.gov.sg/staticfile/safmc/images/SAF-Medical-50th-Anniversary-Book.pdf#page=22"]],[
    G("Medical deployments",["medical|list|TW|Taiwan earthquake medical team","medical|list|ET|Operation Blue Heron · medical contingent|East Timor"],"medical")
  ],"1999");

  R("wartime",1943,"136","Force 136 · Operation Gustavus","recon","command","Singapore network · Perak, Malaya",
    "The parties entered Malaya to build an intelligence network covering Malaya and Singapore. Singaporean Lim Bo Seng led Gustavus V. The mission numbers distinguish successive parties. The submarines were transport vessels.",
    [["National Heritage Board · World War II heritage trail, Force 136","https://www.roots.gov.sg/-/media/Roots/Files/world-war-2/world-war-2-trail-booklet.ashx#page=10"],
     ["Lim Bo Seng · Operation Gustavus parties","https://en.wikipedia.org/wiki/Lim_Bo_Seng"]],[
      G("Dutch submarine O 24",[
        "recon|list|I|Gustavus I · Captain John Davis",
        "recon|list|IV|Gustavus IV · reinforcement",
        "recon|list|V|Gustavus V · Lim Bo Seng"
      ],"recon"),
      G("Dutch submarine O 23",[
        "recon|list|II|Gustavus II",
        "recon|list|III|Gustavus III"
      ],"recon"),
      G("Local link",[
        "recon|list|FC|Major Freddie Chapman · British stay-behind party"
      ],"recon")
    ],"May–November 1943","british");
  R("wartime",1943,"Z","Z Special Unit · Operation Jaywick","marine","command","Singapore Harbour",
    "Fourteen men formed the Allied party aboard MV Krait. Six went forward in three two-man canoes. The eight remaining crew supported the raid from the vessel. Names and pairings follow the Australian National Maritime Museum’s roster.",
    [["Australian National Maritime Museum · Dark victory, Operation Jaywick","https://www.sea.museum/en/australias-role-in-the-indo-pacific-region/operation-jaywick"],
     ["Australian War Memorial · the Singapore Harbour raid","https://www.awm.gov.au/articles/encyclopedia/operation_jaywick"]],[
      G("Canoe teams",[
        {"kind":"marine","level":"co","short":"1","title":"Ivan Lyon and Andrew Huston","roll":[["Officers",1,"officer"],["Other ranks",1,"rifle",1]],"note":"Two-man canoe crew.","companyRoll":false},
        {"kind":"marine","level":"co","short":"2","title":"Donald Davidson and Walter Falls","roll":[["Officers",1,"officer"],["Other ranks",1,"rifle",1]],"note":"Two-man canoe crew.","companyRoll":false},
        {"kind":"marine","level":"co","short":"3","title":"Robert Page and Arthur Jones","roll":[["Officers",1,"officer"],["Other ranks",1,"rifle",1]],"note":"Two-man canoe crew.","companyRoll":false}
      ],"marine"),
      G("MV Krait",[
        {"kind":"navy","level":"co","short":"K","title":"Krait · remaining ship’s company","roll":[["Officers",1,"officer"],["Other ranks",7,"rifle",1]],"note":"Lieutenant Hubert Carse, Andrew Crilly, Ronald Morris, Kevin Cain, James McDowell, Horace Young, Mostyn Berryman and Frederick Marsh.","companyRoll":false}
      ],"navy")
    ],"September 1943","australia");
})();
