"use strict";
(()=>{
  const {R,G}=window.Century;
  const src1=["Dominican Congress · Law 4793, articles 1–4, July 1907","https://consultoria.gov.do/api/document/3276055#page=1"];
  const src2=["US Marine Corps · Marines in the Dominican Republic, p. 46","https://www.marines.mil/portals/1/Publications/Marines%20in%20the%20Dominican%20Republic%20PCN%2019000412600_1.pdf#page=58"];
  const src3=["Library of Congress · Dominican Republic and Haiti, p. 216","https://tile.loc.gov/storage-services/master/frd/frdcstdy/do/dominicanrepubli00metz/dominicanrepubli00metz.pdf?QJ1VuFO=pkzOiMg#page=248"];
  const src4=["League of Nations · National Army, infantry company count","https://deriv.nls.uk/dcn23/1952/8738/195287389.23.pdf#page=306"];
  const src5=["League of Nations · General Staff and territorial division","https://deriv.nls.uk/dcn23/1952/8738/195287389.23.pdf#page=306"];
  const src6=["Library of Congress · Dominican Republic and Haiti, p. 217","https://tile.loc.gov/storage-services/master/frd/frdcstdy/do/dominicanrepubli00metz/dominicanrepubli00metz.pdf?QJ1VuFO=pkzOiMg#page=249"];
  const src7=["Library of Congress · Dominican Republic and Haiti, p. 218","https://tile.loc.gov/storage-services/master/frd/frdcstdy/do/dominicanrepubli00metz/dominicanrepubli00metz.pdf?QJ1VuFO=pkzOiMg#page=250"];
  const src8=["US Army · The Call for Help, outbreak of civil war","https://history.army.mil/portals/143/Images/Publications/catalog/93-5-1.pdf#page=29"];
  const src9=["Library of Congress · Dominican Republic and Haiti, p. 219","https://tile.loc.gov/storage-services/master/frd/frdcstdy/do/dominicanrepubli00metz/dominicanrepubli00metz.pdf?QJ1VuFO=pkzOiMg#page=251"];
  const src10=["Library of Congress · Dominican Republic and Haiti, p. 225","https://tile.loc.gov/storage-services/master/frd/frdcstdy/do/dominicanrepubli00metz/dominicanrepubli00metz.pdf?QJ1VuFO=pkzOiMg#page=257"];
  const src11=["Library of Congress · Dominican Republic and Haiti, p. 228","https://tile.loc.gov/storage-services/master/frd/frdcstdy/do/dominicanrepubli00metz/dominicanrepubli00metz.pdf?QJ1VuFO=pkzOiMg#page=260"];
  const src12=["Library of Congress · Dominican Republic and Haiti, p. 231","https://tile.loc.gov/storage-services/master/frd/frdcstdy/do/dominicanrepubli00metz/dominicanrepubli00metz.pdf?QJ1VuFO=pkzOiMg#page=263"];
  const src13=["Library of Congress · Dominican Republic and Haiti, p. 232","https://tile.loc.gov/storage-services/master/frd/frdcstdy/do/dominicanrepubli00metz/dominicanrepubli00metz.pdf?QJ1VuFO=pkzOiMg#page=264"];

  R("republic",1907,"GR","Guardia Republicana · battalion establishment","inf","bn","Dominican Republic",
    "Law 4793 merged the rural guard and government police. The annual budget set the number of battalions. Each had six staff and four companies of 125, giving 506 positions. Numbers distinguish the three foot companies.",[src1],[
      G("Battalion headquarters",[
        {"kind":"hq","level":"co","short":"HQ","title":"Battalion staff","roll":[["Command and administration",3,"officer"],["Instructor",1,"officer"],["Medical and veterinary",2,"officer"]],"note":"Command, administration, training and specialist staff."}
      ],"hq"),
      G("Guard companies",[
        {"kind":"inf","level":"co","short":"1","title":"Foot guard company 1","roll":[["Officers",5,"officer"],["Sergeants",5,"rifle"],["Corporals",16,"rifle"],["Armourer and buglers",3,"crew"],["Guards",96,"rifle"]],"note":"The officers include a captain, two lieutenants and two junior officers.","companyRoll":true},
        {"kind":"inf","level":"co","short":"2","title":"Foot guard company 2","roll":[["Officers",5,"officer"],["Sergeants",5,"rifle"],["Corporals",16,"rifle"],["Armourer and buglers",3,"crew"],["Guards",96,"rifle"]],"note":"The officers include a captain, two lieutenants and two junior officers.","companyRoll":true},
        {"kind":"inf","level":"co","short":"3","title":"Foot guard company 3","roll":[["Officers",5,"officer"],["Sergeants",5,"rifle"],["Corporals",16,"rifle"],["Armourer and buglers",3,"crew"],["Guards",96,"rifle"]],"note":"The officers include a captain, two lieutenants and two junior officers.","companyRoll":true},
        {"kind":"cav","level":"co","short":"M","title":"Mounted guard company","roll":[["Officers",5,"officer"],["Sergeants",5,"rifle"],["Corporals",16,"rifle"],["Armourer and buglers",3,"crew"],["Guards",96,"rifle"]],"note":"The officers include a captain, two lieutenants and two junior officers.","companyRoll":true}
      ])
    ],"July 1907");
  R("occupation",1917,"GN","Guardia Nacional Dominicana","inf","list","Santo Domingo and the provinces",
    "The military government authorised the new constabulary on 7 April. A Marine officer commanded it under the 2nd Marine Brigade. The authorised complement was 88 officers and 1,200 enlisted men. Provincial companies answered to territorial districts.",[src2,src3],[
      G("National establishment",[
        {"kind":"inf","level":"co","short":"GN","title":"National Guard","roll":[["Officers",88,"officer"],["Enlisted",1200,"rifle",10]],"note":"Authorised strength across all districts."}
      ]),
      G("Provincial organisation",[
        "hq|list|HQ|Central staff",
        "inf|co|P|Representative provincial company|The published account places a company in each province."
      ])
    ]);
  R("guard",1929,"EN","Ejército Nacional · infantry companies","inf","list","Dominican Republic",
    "The National Police became the National Army in 1928. The League of Nations recorded 18 infantry companies for the following year. The numbers distinguish the companies and imply no particular station or seniority.",[src4,src3],[
      G("Infantry establishment",[
        "inf|co|1|Infantry company 1",
        "inf|co|2|Infantry company 2",
        "inf|co|3|Infantry company 3",
        "inf|co|4|Infantry company 4",
        "inf|co|5|Infantry company 5",
        "inf|co|6|Infantry company 6",
        "inf|co|7|Infantry company 7",
        "inf|co|8|Infantry company 8",
        "inf|co|9|Infantry company 9",
        "inf|co|10|Infantry company 10",
        "inf|co|11|Infantry company 11",
        "inf|co|12|Infantry company 12",
        "inf|co|13|Infantry company 13",
        "inf|co|14|Infantry company 14",
        "inf|co|15|Infantry company 15",
        "inf|co|16|Infantry company 16",
        "inf|co|17|Infantry company 17",
        "inf|co|18|Infantry company 18"
      ])
    ]);
  R("guard",1933,"EM","National Army · headquarters and districts","inf","list","Santo Domingo",
    "The headquarters detachment included 26 staff members plus specialist personnel. The southern and northern departments divided territorial command between two lieutenant colonels.",[src5],[
      G("Staff and auxiliary corps",[
        "hq|list|HQ|Headquarters detachment",
        "cav|co|C|Cavalry squadron",
        "pioneer|co|S|Sapper company",
        "air|list|A|Air service",
        "signal|list|R|Wireless telegraphy service",
        "support|list|I|Supply and intelligence services"
      ]),
      G("Territorial commands",[
        "hq|list|S|Southern Department · three districts",
        "hq|list|N|Northern Department · two districts"
      ],"hq")
    ],"December 1933");
  R("trujillo",1959,"EN","Trujillo’s army · military zones and armour","inf","list","Dominican Republic",
    "Three zones each had a brigade with two battalions. The armoured battalion at San Isidro reported directly to the Ministry of Defense. The zone and battalion labels distinguish positions in this period model.",[src6,src7],[
      G("Military zone 1 · brigade",[
        "inf|bn|A|First infantry battalion",
        "inf|bn|B|Second infantry battalion"
      ]),
      G("Military zone 2 · brigade",[
        "inf|bn|A|First infantry battalion",
        "inf|bn|B|Second infantry battalion"
      ]),
      G("Military zone 3 · brigade",[
        "inf|bn|A|First infantry battalion",
        "inf|bn|B|Second infantry battalion"
      ]),
      G("Ministry reserve",[
        "armor|bn|A|Armoured battalion · San Isidro Air Base"
      ],"armor")
    ],"Late 1950s");
  R("crisis",1965,"C","Constitutionalist uprising","inf","list","Santo Domingo",
    "The revolt began at the 16th of August Camp. When the 27th of February Camp joined, the number of soldiers in revolt reached an estimated 1,500. Civilian supporters are outside this figure.",[src8,src9],[
      G("Army camps",[
        "inf|list|16|16th of August Camp",
        "inf|list|27|27th of February Camp"
      ]),
      G("Combined estimate",[
        {"kind":"inf","level":"co","short":"P","title":"Soldiers in revolt","roll":[["Personnel",1500,"soldier",20]],"note":"Combined figure for the two camps."}
      ])
    ],"24 April 1965");
  R("modern",1999,"1","1st Brigade · Santo Domingo","inf","brigade","Santo Domingo",
    "The army counted about 15,000 personnel across seven brigades and independent units. Administrative battalions performed constabulary duties. Letters and company layouts illustrate the listed elements.",[src10,src11],[
      G("Brigade elements",[
        "inf|bn|A|Combat battalion · capital",
        "inf|bn|B|Combat battalion · capital",
        "inf|bn|C|Combat battalion · San Cristóbal"
      ])
    ]);
  R("modern",1999,"2","2nd Brigade · Santiago","inf","brigade","Santiago",
    "The army counted about 15,000 personnel across seven brigades and independent units. Administrative battalions performed constabulary duties. Letters and company layouts illustrate the listed elements.",[src10,src11],[
      G("Brigade elements",[
        "inf|bn|A|Tactical battalion · Santiago",
        "inf|bn|B|Special Force · Constanza",
        "police|bn|1|Administrative battalion 1",
        "police|bn|2|Administrative battalion 2",
        "police|bn|3|Administrative battalion 3"
      ])
    ]);
  R("modern",1999,"3","3rd Brigade · San Juan","inf","brigade","San Juan",
    "The army counted about 15,000 personnel across seven brigades and independent units. Administrative battalions performed constabulary duties. Letters and company layouts illustrate the listed elements.",[src10,src11],[
      G("Brigade elements",[
        "police|bn|B|Frontier patrol battalion",
        "police|list|A|Other administrative elements · count unspecified"
      ])
    ]);
  R("modern",1999,"4","4th Brigade · Valverde","inf","brigade","Valverde",
    "The army counted about 15,000 personnel across seven brigades and independent units. Administrative battalions performed constabulary duties. Letters and company layouts illustrate the listed elements.",[src10,src11],[
      G("Brigade elements",[
        "police|bn|B|Northern border patrol battalion",
        "inf|bn|A|Other battalion"
      ])
    ]);
  R("modern",1999,"5","5th Brigade · Barahona","inf","brigade","Barahona",
    "The army counted about 15,000 personnel across seven brigades and independent units. Administrative battalions performed constabulary duties. Letters and company layouts illustrate the listed elements.",[src10,src11],[
      G("Brigade elements",[
        "inf|bn|T|Tactical battalion",
        "police|bn|A|Administrative battalion A",
        "police|bn|B|Administrative battalion B"
      ])
    ]);
  R("modern",1999,"6","6th Brigade · Combat support","support","brigade","Dominican Republic",
    "The army counted about 15,000 personnel across seven brigades and independent units. Administrative battalions performed constabulary duties. Letters and company layouts illustrate the listed elements. The army inventory included twelve AMX-13s, twelve M41A1 light tanks and 22 towed 105 mm howitzers.",[src10,src11],[
      G("Brigade elements",[
        "art|bn|A|Artillery battalion",
        "armor|bn|T|Armour battalion",
        "medical|bn|M|Medical battalion",
        "pioneer|bn|E|Engineer battalion",
        "train|bn|V|Transport battalion",
        "support|list|Q|Quartermaster services"
      ])
    ]);
  R("modern",1999,"I","Training and independent units","inf","list","San Pedro de Macorís and Santo Domingo",
    "Four companies of the independent battalion occupied provincial capitals in the east. A separate mixed battalion in Santo Domingo combined personnel from all three services under the armed forces secretary.",[src11],[
      G("Training",[
        "support|list|7|7th Brigade · training"
      ]),
      G("Independent battalion · San Pedro de Macorís",[
        "inf|co|A|Provincial company A",
        "inf|co|B|Provincial company B",
        "inf|co|C|Provincial company C",
        "inf|co|D|Provincial company D"
      ]),
      G("Ministry troops",[
        "inf|bn|T|Mixed tactical battalion",
        "inf|list|SF|Joint special forces element"
      ])
    ]);
  R("modern",1999,"AF","Air base defence and naval infantry","inf","list","Santo Domingo and San Isidro",
    "The air force had battalion-sized airborne and air police units and an antiaircraft battalion. The naval infantry belonged to the navy.",[src12,src13],[
      G("Air force",[
        "inf|bn|SF|Airborne special forces",
        "police|bn|P|Air police",
        "aa|list|AA|Antiaircraft battalion · four 20 mm guns"
      ]),
      G("Navy",[
        "inf|bn|N|Naval infantry battalion · Santo Domingo"
      ])
    ]);

  R("modern",1989,"EN","Ejército Nacional · tactical commands","army","army","Dominican Republic",
    "The country study lists four regimental-sized infantry brigades and about 13,000 army personnel. It counts 14 light tanks, 20 armoured cars and 10 armoured personnel carriers. The artillery battalion reported directly to the general staff.",
    [["Library of Congress country study · Dominican Army, 1989","https://allrefer.hksapientia.org/country-guide-study/dominican-republic/dominican-republic108.html"]],[
      G("Army strength",[
        {"kind":"inf","level":"co","short":"EN","title":"Ejército Nacional","roll":[["All ranks",13000,"rifle",50]],"note":"Approximate total.","companyRoll":false},
        "inf|list|17|17 infantry battalions in four brigades"
      ]),
      G("1st Brigade · Santo Domingo",[
        ...[1,2,3,4,5].map(i=>"inf|bn|"+i+"|Infantry battalion · slot "+i),
        "pioneer|bn|E|Engineer battalion"
      ],"inf","brigade","1"),
      G("Regional brigades · nine infantry battalions combined",[
        "inf|list|2|2nd Brigade · Santiago",
        "inf|list|3|3rd Brigade · Barahona"
      ]),
      G("4th Brigade · San Isidro",[
        ...[1,2,3].map(i=>"inf|bn|"+i+"|Infantry battalion · slot "+i),
        "armor|bn|A|Armoured battalion"
      ],"inf","brigade","4"),
      G("Direct command",[
        "art|bn|A|Artillery battalion · San Isidro|The national field artillery inventory was 22 howitzers of 105 mm."
      ],"art"),
      G("Combat Support Command",[
        "guards|bn|GP|Presidential Guard Battalion",
        "police|list|PM|Military police units"
      ],"support")
    ]);

  R("republic",1904,"US","Puerto Plata · naval landing force","navy","command","Puerto Plata",
    "US sailors landed on 17 January. Two companies came from Detroit and one from Hartford. The force also had three Colt automatic guns and British support from HMS Pallas. The consular guard stayed ashore until 23 January.",
    [["Tufts University · Military Intervention Project, Dominican Republic 1904","https://bpb-us-e1.wpmucdn.com/sites.tufts.edu/dist/0/7319/files/2023/04/Combined-Case-Narratives_MIP.pdf#page=298"],
     ["US Naval History and Heritage Command · Puerto Plata expedition","https://www.history.navy.mil/content/history/nhhc/research/library/online-reading-room/title-list-alphabetically/l/list-of-expeditions-1901-1929.html"]],[
      G("USS Detroit",[
        "inf|co|1|Naval infantry company · slot 1",
        "inf|co|2|Naval infantry company · slot 2"
      ],"navy"),
      G("USS Hartford",[
        "inf|co|H|Naval infantry company"
      ],"navy"),
      G("Shared fire support",[
        "mg|list|3|Three Colt automatic guns"
      ],"mg")
    ],"17 January 1904","us");
  R("occupation",1919,"2","2nd Marine Brigade · reinforcements","marine","brigade","San Pedro de Macorís and Santo Domingo",
    "The 15th Marine Regiment brought brigade strength to roughly 3,000. The personnel chart applies only to the incoming regiment. The 1st Marine Air Squadron also established itself at Santo Domingo that year.",
    [["US Marine Corps · Marines in the Dominican Republic, 1916–1924","https://www.marines.mil/Portals/1/Publications/Marines%20in%20the%20Dominican%20Republic%20PCN%2019000412600_1.pdf?ver=2012-10-11-164044-497#page=40"]],[
      G("San Pedro de Macorís · 26–28 February",[
        {"kind":"marine","level":"co","short":"15","title":"15th Regiment · Colonel James C. Breckinridge","roll":[["Officers",50,"officer"],["Other ranks",1041,"rifle",3]],"note":"1,091 officers and men at the landing.","companyRoll":false}
      ],"marine","reg","15"),
      G("Santo Domingo",[
        "air|list|1|1st Marine Air Squadron"
      ],"air")
    ],"1919","us");
  R("trujillo",1960,"FA","Armed forces · equipment and fleet return","army","command","Dominican Republic",
    "A US military assessment counted equipment by branch and reported the purchase of five stripped B-26 bombers in March 1960. The aircraft inventory and the additional purchase are listed separately.",
    [["US Department of Defense · Dominican Republic assessment, p. 149","https://documents2.theblackvault.com/documents-5/dod/readingroom/15/613.pdf#page=154"]],[
      G("Army equipment",[
        "mortar|list|111|111 mortars",
        "art|list|44|44 artillery pieces",
        "armor|list|29|29 tanks",
        "train|list|10|10 amphibious trucks"
      ]),
      G("Naval combatants",[
        {"kind":"navy","level":"co","short":"MD","title":"Marina de Guerra","roll":[["Destroyers",2,"ship"],["Frigates",8,"ship"],["Patrol vessels",6,"ship"]],"note":"Two US and six Canadian frigates, one converted for presidential use. Vessel shapes are illustrative.","companyRoll":false}
      ],"navy"),
      G("Air force",[
        "air|list|155|155 aircraft · baseline inventory",
        "air|list|32|32 jet fighters",
        "air|list|37|37 piston fighters",
        "air|list|48|48 fighter-bombers",
        "air|list|5|Five B-26s · March 1960 purchase"
      ],"air")
    ]);

  R("crisis",1963,"CEFA","Centro de Entrenamiento de las Fuerzas Armadas","inf","command","San Isidro",
    "Colonel Elías Wessin y Wessin commanded CEFA during the overthrow of Juan Bosch. Accounts put the force at about 2,000, with tanks, recoilless weapons and artillery. The air base shared the site.",
    [["Jonathan M. House · A Military History of the Cold War, 1962–1991","https://ru.djvu.online/file/V6z9v8aV8N72u"],
     ["US Army Combat Studies Institute · Power Pack, p. 22","https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/PowerPack.pdf#page=35"]],[
      G("CEFA",[
        {"kind":"inf","level":"co","short":"C","title":"Training centre troops","roll":[["All ranks",2000,"rifle",10]],"note":"Approximate strength under Wessin y Wessin.","companyRoll":false},
        "armor|list|T|Tank element",
        "at|list|R|Recoilless weapons",
        "art|list|A|Artillery element"
      ]),
      G("Co-located air force installation",[
        "air|list|19|Base Aérea 19 de Noviembre"
      ],"air")
    ],"September 1963");
})();
