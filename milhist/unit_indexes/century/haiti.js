"use strict";
(()=>{
  const {R,G}=window.Century;
  const src1=["Library of Congress · Dominican Republic and Haiti, p. 463","https://tile.loc.gov/storage-services/master/frd/frdcstdy/do/dominicanrepubli00metz/dominicanrepubli00metz.pdf?QJ1VuFO=pkzOiMg#page=495"];
  const src2=["League of Nations · Haitian budgetary effectives, 1931–32","https://deriv.nls.uk/dcn23/1952/8738/195287389.23.pdf#page=434"];
  const src3=["League of Nations · Haiti Constabulary and military departments","https://deriv.nls.uk/dcn23/1952/8738/195287389.23.pdf#page=433"];
  const src4=["League of Nations · Haiti, 1938–39 survey","https://deriv.nls.uk/dcn23/1939/7130/193971305.23.pdf#page=185"];
  const src5=["US State Department · SNIE 86.1-61, note 4","https://history.state.gov/historicaldocuments/frus1961-63v12/d369"];
  const src6=["US State Department · Haiti situation report, 24 April 1970","https://history.state.gov/historicaldocuments/frus1969-76ve10/d388"];
  const src7=["Library of Congress · Dominican Republic and Haiti, p. 469","https://tile.loc.gov/storage-services/master/frd/frdcstdy/do/dominicanrepubli00metz/dominicanrepubli00metz.pdf?QJ1VuFO=pkzOiMg#page=501"];
  const src8=["Library of Congress · Dominican Republic and Haiti, p. 470","https://tile.loc.gov/storage-services/master/frd/frdcstdy/do/dominicanrepubli00metz/dominicanrepubli00metz.pdf?QJ1VuFO=pkzOiMg#page=502"];
  const src9=["Library of Congress · Dominican Republic and Haiti, p. 468","https://tile.loc.gov/storage-services/master/frd/frdcstdy/do/dominicanrepubli00metz/dominicanrepubli00metz.pdf?QJ1VuFO=pkzOiMg#page=500"];
  const src10=["Library of Congress · Dominican Republic and Haiti, p. 485","https://tile.loc.gov/storage-services/master/frd/frdcstdy/do/dominicanrepubli00metz/dominicanrepubli00metz.pdf?QJ1VuFO=pkzOiMg#page=517"];
  const src11=["UN Security Council · S/1995/922, annex I","https://digitallibrary.un.org/record/190563/files/S_1995_922-EN.pdf#page=11"];
  const src12=["UN Security Council · S/1998/144, Haitian National Police","https://digitallibrary.un.org/record/250607/files/S_1998_144-EN.pdf#page=5"];

  R("republic",1915,"A","Haitian army · before disbandment","inf","list","Haiti",
    "The occupation authorities disbanded an army estimated at 9,000, including 308 generals. These figures describe the force on paper. The report gives no reliable battalion breakdown.",[src1],[
      G("National estimate",[
        {"kind":"inf","level":"co","short":"A","title":"Army · all ranks","roll":[["Estimated total",9000,"rifle",100]],"note":"One figure represents 100 personnel. The generals are included."}
      ])
    ]);
  R("occupation",1916,"G","Gendarmerie d’Haïti · foundation","police","list","Haiti",
    "American Marine and naval personnel commanded the new constabulary. Its responsibilities included public security, road construction and the training of replacements. It took the name Garde d’Haïti in 1928.",[src1],[
      G("Service",[
        "police|list|G|Gendarmerie d’Haïti",
        "medical|list|M|Health service"
      ])
    ],"February 1916");
  R("occupation",1932,"G","Garde d’Haïti · budgeted ranks","inf","list","Haiti",
    "The 1931–32 budget provided 2,494 posts in these categories. A further 20 officers and 21 other ranks of the medical service were excluded. The rank and file included 40 buglers.",[src2],[
      G("Officers",[
        {"kind":"hq","level":"co","short":"O","title":"Commissioned ranks","roll":[["Generals",2,"officer"],["Colonels",5,"officer"],["Majors",9,"officer"],["Captains",23,"officer"],["First lieutenants",58,"officer"],["Second lieutenants",49,"officer"]],"note":"Commissioned ranks total 146."}
      ],"hq"),
      G("Other personnel",[
        {"kind":"inf","level":"co","short":"G","title":"Cadets and sergeants","roll":[["Cadet officers",22,"officer"],["Sergeants",138,"rifle"]],"note":"Cadets and sergeants"},
        {"kind":"inf","level":"co","short":"R","title":"Corporals and other ranks","roll":[["Grouped personnel",2100,"rifle",20],["Balance",88,"rifle"]],"note":"2,188 including buglers."}
      ])
    ],"1931–32 budget");
  R("garde",1936,"G","Garde d’Haïti · national establishment","inf","list","Five military departments",
    "The headquarters supervised departments divided into districts and subdistricts. The authorised 2,715 personnel included the presidential staff. The provision for up to 467 supplementary enlistments is separate.",[src3],[
      G("Establishment",[
        {"kind":"hq","level":"co","short":"HQ","title":"Officers and senior ranks","roll":[["Officers",155,"officer"],["Presidential staff",23,"officer"],["NCOs above corporal",135,"rifle"]],"note":"This panel covers 313 posts."},
        {"kind":"inf","level":"co","short":"G","title":"Corporals and other ranks","roll":[["Grouped personnel",2400,"rifle",20],["Balance",2,"rifle"]],"note":"2,402 including 40 bandsmen."}
      ])
    ],"Mid-1930s");
  R("garde",1938,"C","Constabulary, rural police and Coast Guard","inf","list","Haiti",
    "The later League survey placed the constabulary establishment at about 2,970. It gave separate returns for the rural police and the Coast Guard.",[src4],[
      G("Security forces",[
        {"kind":"inf","level":"co","short":"G","title":"Constabulary","roll":[["Estimated strength",2970,"rifle",30]],"note":"Constabulary"},
        {"kind":"police","level":"co","short":"P","title":"Rural police","roll":[["Police",551,"crew",19]],"note":"Rural police"},
        {"kind":"support","level":"co","short":"C","title":"Coast Guard","roll":[["Officers",4,"officer"],["Sailors",38,"crew"]],"note":"Coast Guard"}
      ])
    ],"1938–39 survey");
  R("duvalier",1961,"P","Capital garrison and dispersed detachments","inf","list","Port-au-Prince",
    "A US estimate placed the combined forces at 5,200, including the air arm and Coast Guard. It distinguished the capital’s battalion and police from the smaller detachments dispersed around the country.",[src5],[
      G("Capital",[
        {"kind":"inf","level":"co","short":"B","title":"Port-au-Prince battalion","roll":[["Estimated strength",800,"rifle",5]],"note":"Port-au-Prince battalion"},
        {"kind":"police","level":"co","short":"P","title":"Port-au-Prince police","roll":[["Estimated strength",730,"crew",5]],"note":"Port-au-Prince police"}
      ]),
      G("Other elements",[
        "police|list|D|Provincial police and constabulary detachments",
        "air|list|A|Air arm · 160",
        "support|list|C|Coast Guard · 300"
      ])
    ],"7 June 1961");
  R("duvalier",1970,"D","Capital forces during the Coast Guard revolt","inf","list","Port-au-Prince",
    "The US assessment identified three government units in the capital under Duvalier’s direct control. Its estimate of 5,185 ground personnel applied nationwide. The report also listed irregulars and a part-time militia separately.",[src6],[
      G("Government forces",[
        {"kind":"inf","level":"co","short":"P","title":"Presidential Guard","roll":[["Personnel",400,"soldier",5]],"note":"Estimated personnel."},
        {"kind":"inf","level":"co","short":"P","title":"Dessalines Battalion","roll":[["Personnel",800,"soldier",5]],"note":"Estimated personnel."},
        {"kind":"police","level":"co","short":"P","title":"Port-au-Prince police","roll":[["Estimated strength",800,"crew",5]],"note":"Port-au-Prince police"}
      ]),
      G("Other forces",[
        "inf|list|M|Tonton Macoutes · about 1,500",
        "inf|list|V|National Security Volunteers · 5,000–7,000"
      ])
    ],"24 April 1970");
  R("military",1988,"FA","Forces armées d’Haïti · metropolitan region","inf","list","Port-au-Prince",
    "The metropolitan region concentrated the main combat units. The northern and southern regions oversaw nine departments with largely police duties. The Dessalines Battalion and Leopard Corps dissolved after the 1989 fighting.",[src7,src8],[
      G("Metropolitan region",[
        "hq|list|HQ|General Staff",
        "inf|list|PG|Presidential Guard · 1,300",
        "inf|bn|D|Dessalines Battalion · about 750",
        "inf|list|L|Leopard Corps · about 700",
        "police|list|P|Port-au-Prince police · about 1,000"
      ]),
      G("Territorial commands",[
        "hq|list|N|Northern military region",
        "hq|list|S|Southern military region"
      ],"hq")
    ],"Late 1980s");
  R("transition",1995,"IP","Interim Public Security Force","police","list","Haiti",
    "Approximately 3,300 former soldiers entered the interim force while the new civilian police trained. This estimate covers personnel transferred into the temporary service.",[src9,src7],[
      G("Interim force",[
        {"kind":"police","level":"co","short":"IP","title":"Former military personnel","roll":[["Personnel accepted",3300,"crew",30]],"note":"Former military personnel"}
      ],"police")
    ],"January 1995");
  R("transition",1995,"UN","United Nations Mission in Haiti · force structure","command","list","Port-au-Prince and six subordinate headquarters",
    "The mission had five infantry battalions including the United States quick-reaction element. It also fielded military police and support units. The battalion letters distinguish the four other infantry positions. Country contributions appear on the contributing nations’ pages.",[src10,src11],[
      G("Infantry",[
        "inf|bn|Q|US quick-reaction force",
        "inf|bn|A|Infantry battalion A",
        "inf|bn|B|Infantry battalion B",
        "inf|bn|C|Infantry battalion C",
        "inf|bn|D|Infantry battalion D"
      ]),
      G("Support",[
        "police|bn|MP|Military police battalion",
        "pioneer|list|E|Engineers",
        "air|list|A|Aviation",
        "train|list|L|Logistics",
        "support|list|I|Military intelligence",
        "support|list|C|Civil affairs"
      ],"support")
    ],"1995 mission","un");
  R("transition",1998,"PN","Haitian National Police · specialist units","police","list","Port-au-Prince",
    "The Secretary-General reported that a second public order company had formed in the capital. The departments also reinforced their own public order units. The company layouts illustrate their role.",[src12],[
      G("Public order",[
        "police|co|1|First intervention and public order company",
        "police|co|2|Second intervention and public order company",
        "police|list|D|Departmental public order units"
      ],"police")
    ]);

  R("republic",1914,"US","Port-au-Prince · consular guard","marine","command","Port-au-Prince",
    "The landing from USS South Carolina protected the American consulate. French and German naval parties also operated in the capital. The count shown here applies to the American detachment alone.",
    [["Tufts University · Military Intervention Project, 1914 Haiti","https://bpb-us-e1.wpmucdn.com/sites.tufts.edu/dist/0/7319/files/2023/04/Combined-Case-Narratives_MIP.pdf#page=343"]],[
      G("USS South Carolina",[
        {"kind":"marine","level":"co","short":"SC","title":"US Marine landing detachment","roll":[["All ranks",120,"soldier",1]],"note":"Personnel landed at Port-au-Prince.","companyRoll":false}
      ],"marine")
    ],"27 January 1914","us");

  R("military",1993,"FA","Forces armées d’Haïti · military and police command","army","command","Port-au-Prince",
    "During military rule, the police formed part of the armed forces. The UN account identifies the principal military commands. The personnel estimate covers the entire force during the period and does not apportion it by service.",
    [["United Nations · E/CN.4/1994/55, military authority in Haiti","https://documents.un.org/access.nsf/get?DS=E%2FCN.4%2F1994%2F55&Lang=E&Open=#page=22"],
     ["US immigration research · Haitian armed forces under military rule","https://www.justice.gov/file/274541/dl?inline=#page=1"]],[
      G("Armed forces",[
        {"kind":"inf","level":"co","short":"FA","title":"Forces armées d’Haïti","roll":[["All ranks",7000,"rifle",20]],"note":"Approximate combined headcount.","companyRoll":false}
      ]),
      G("Command",[
        "hq|list|HQ|Commander-in-chief · General Raoul Cédras",
        "command|list|PP|Port-au-Prince military command · Colonel Michel François",
        "police|list|PM|Police Militaire · military police branch"
      ],"hq")
    ]);
})();
