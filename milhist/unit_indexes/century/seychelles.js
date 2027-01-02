"use strict";
(()=>{
  const {R,G}=window.Century;
  const police=["Il-Pulizija · history of the Seychelles Police Force","https://www.um.edu.mt/library/oar/bitstream/123456789/111091/1/Il-Pulizija%205%288%29_Marzu-April%201985.pdf#page=14"];
  const war=["Tony Mathiot · Seychelles in 1916, Seychelles Nation","https://www.nation.sc/archive/252228/it-was-a-hundred-years-ago-"];
  const league=["League of Nations · Armaments Year-Book, Seychelles","https://deriv.nls.uk/dcn23/1939/6472/193964723.23.pdf#page=198"];
  const islands=["Seychelles Nation · the islands from 1811 to 1976","https://www.nation.sc/articles/9541/let-us-revisit-seychelles-from-1811-to-1976"];
  const pioneers=["Today in Seychelles · wartime defence and pioneers","https://www.todayinseychelles.com/free/Ozordi_Dimans_Week_6_14_November_2021.pdf#page=25"];
  const navy=["Eastern Fleet war diary · provision of coast artillery in Seychelles","https://naval-history.net/xDKWD-EF1942a.htm"];
  const survey=["Area Handbook · Seychelles, public order and security","https://files.eric.ed.gov/fulltext/ED063213.pdf#page=88"];
  const force=["Tony Mathiot · Seychelles in 1967","https://www.nation.sc/archive/257069/seychelles-fifty-years-ago"];
  const dia=["US Defense Intelligence Agency · Seychelles, army and guards","https://www.dia.mil/FOIA/FOIA-Electronic-Reading-Room/FileId/238464/#page=400"];
  const study=["Library of Congress · Seychelles, national security and Coast Guard","https://tile.loc.gov/storage-services/master/frd/frdcstdy/in/indianoceanfivei00metz_0/indianoceanfivei00metz_0.pdf#page=358"];
  const army=["Library of Congress · Seychelles, 1994 army organisation","https://tile.loc.gov/storage-services/master/frd/frdcstdy/in/indianoceanfivei00metz_0/indianoceanfivei00metz_0.pdf#page=361"];
  const table=["Library of Congress · Indian Ocean, security forces in 1994, table 8","https://tile.loc.gov/storage-services/master/frd/frdcstdy/in/indianoceanfivei00metz_0/indianoceanfivei00metz_0.pdf#page=382"];
  const w1="world-war-i",w2="world-war-ii",post="transition",ind="independence",late="regional";
  const roll=(kind,short,title,rows,note)=>({kind,level:"co",short,title,roll:rows,note});
  R("colonial",1903,"P","Seychelles Police Force · colonial establishment","police","list","Seychelles",
    "The islands became a separate British colony in 1903. The police history records 79 officers and men at the change of administration.",[police],[
      G("Civil police",[roll("police","P","Police force",[["Officers and men",79,"crew"]],"One figure per member of the force.")],"police")
    ]);
  R(w1,1916,"SC","Seychelles Carrier Corps · recruitment","train","list","Mahé",
    "Of 1,007 volunteers, 791 passed the medical examinations for transport service in East Africa. The recruiting total includes men who travelled in later drafts.",[war,islands],[
      G("Supply and transport",[roll("train","SC","Seychelles Carrier Corps",[["Accepted volunteers",791,"crew",7]],"One figure represents seven accepted volunteers.")],"train")
    ],"November 1916");
  R(w1,1916,"1","Carrier Corps · first sailing","train","list","SS Berwick Castle to Kilwa",
    "The first contingent sailed in December and reached Kilwa on Christmas Eve. The account separates the labourers from their officers and overseers. The sailing and recruitment records overlap.",[war],[
      G("Embarkation return",[roll("train","1","First contingent",[["Officers and supervisory ranks",9,"officer"],["Overseers",27,"crew"],["Labourers",670,"crew",5]],"The two officer entries in the account are combined here.")],"train")
    ],"19 December 1916");
  R("interwar",1923,"P","Police under the governor","police","list","Seychelles",
    "The League of Nations recorded no standing military force. The inspector reported to the governor, and police had no statutory obligation to undertake military service.",[league],[
      G("Internal order",[roll("police","P","Police establishment",[["Authorised personnel",89,"crew"]],"The 89 positions represent authorised strength.")],"police")
    ]);
  R(w2,1940,"D","Island defence and observation posts","support","list","Victoria and Mahé",
    "Local volunteers maintained lookouts and held air raid drills in Victoria. Indian troops arrived during the war, followed by a detachment of the King’s African Rifles.",[pioneers,islands],[
      G("Local service",["support|list|D|Defence unit · Victoria","support|list|O|Volunteer lookouts · Mahé"],"support"),
      G("Wartime garrison sequence",["inf|list|I|Indian garrison troops","inf|list|K|King’s African Rifles detachment"])
    ]);
  R(w2,1941,"P","Seychelles Pioneer Companies","pioneer","list","Mahé to North Africa",
    "Nearly a thousand volunteers joined the two pioneer companies. The first formed in January under Captain W. E. Grant. The two companies departed separately in April and December.",[pioneers,islands],[
      G("Overseas service",["pioneer|co|1|First pioneer company · April sailing","pioneer|co|2|Second pioneer company · December sailing"],"pioneer")
    ]);
  R(w2,1942,"CA","Eastern Fleet · coastal batteries","art","list","Seychelles",
    "The fleet war diary describes the relocation of a six-inch battery and installation of additional guns. The Royal Marines supplied temporary crews for the added defences.",[navy],[
      G("Coastal defences",["heavy|co|6|Six-inch coast battery|Gun and crew totals are illustrative.","art|list|RM|Coast Artillery Regiment · Royal Marines detachment"],"art")
    ],"1942","british");
  R(post,1966,"P","Police and mobile security","police","list","Seychelles",
    "The colony reported 381 serving police against 405 authorised posts. The mobile Special Force and the intelligence branch belonged to the police establishment.",[survey],[
      G("Police return",[roll("police","P","Serving police",[["Actual strength",381,"crew",3]],"Each figure represents three serving personnel."),"police|list|SF|Special Force · mobile security","police|list|SB|Special Branch"],"police")
    ],"December 1966");
  R(post,1967,"P","Police establishment · fourteen stations","police","list","Seychelles",
    "The 1967 account places 196 constables within a police establishment of 409. It identifies fourteen stations without giving their individual strengths.",[force],[
      G("Police personnel",[roll("police","P","Authorised posts",[["Constables",196,"crew"],["Remaining posts",213,"crew"]],"The remaining posts are the balance after subtracting constables.")],"police")
    ]);
  R(ind,1984,"SPLA","Seychelles People’s Liberation Army","inf","army","Seychelles",
    "The US survey estimates 800 army personnel. Infantry companies ranged from 50 to 200 soldiers. The letters distinguish the eight companies in the return and the diagrams give illustrative layouts.",[dia],[
      G("Army headquarters",["hq|list|HQ|Army headquarters","signal|list|R|Two radar units"],"hq"),
      G("Infantry",[..."ABCDEFGH"].map(s=>`inf|co|${s}|Infantry company ${s}`))
    ],"1984–85 survey");
  R(ind,1984,"G","Presidential Guard and commandos","guards","list","Seychelles",
    "The same survey separates the two 150-person units. The guard held responsibility for artillery and air defence. The commandos provided a mobile reserve and military police.",[dia],[
      G("Special units",[roll("guards","G","Presidential Guard",[["Guards",150,"soldier"]],"One figure per reported guardsman."),roll("inf","C","Commando unit",[["Commandos",150,"soldier"]],"One figure per reported commando.")],"guards")
    ],"1984–85 survey");
  R(late,1992,"CG","Seychelles Coast Guard · formation","navy","list","Seychelles",
    "The government combined the navy and air force in December to form a coast guard of 250 personnel. The first return covers both services together.",[study],[
      G("New command",[roll("navy","CG","Coast Guard",[["Founding strength",250,"crew",2]],"One figure represents two personnel."),"navy|list|N|Former People’s Navy","airforce|list|A|Former People’s Air Force"],"navy")
    ],"December 1992");
  R(late,1994,"SPDF","Ground forces · army and guard","army","list","Seychelles",
    "The country study identifies an infantry battalion and two artillery elements. The equipment inventory gives totals for three 122 mm guns and six 82 mm mortars. The chart groups each weapon type together for comparison.",[army,study,table],[
      G("Army",["inf|bn|I|Infantry battalion","guards|list|G|Presidential Guard"]),
      G("Weapons in the inventory",[{kind:"art",level:"co",short:"A",title:"122 mm towed guns",pieces:3},{kind:"mortar",level:"co",short:"M",title:"82 mm mortars",pieces:6}],"art")
    ]);
  R(late,1994,"CG","Coast Guard · air wing and marines","navy","list","Seychelles",
    "The 300-member Coast Guard included 100 air personnel and 80 marines. The remaining 120 cover all other duties.",[table,study],[
      G("Personnel",[roll("navy","CG","Coast Guard, all branches",[["Air wing",100,"crew"],["Marines",80,"soldier"],["Other personnel",120,"crew"]],"The final row is the difference between the total and the two named elements.")],"navy")
    ]);
  R("world-war-i",1917,"CC","Seychelles Carrier Corps · second contingent","train","list","Mahé to Zanzibar and Dar es Salaam",
    "Corporal Charles Cosgrow led the second party aboard SS Tabora on 28 February. The contingent transferred at Zanzibar. The medical return below covers the Seychellois examined before evacuation, including men of the earlier draft.",
    [["Julien Durup · The First World War and its aftermaths in the Seychelles, pp. 16–18","https://www.blacfoundation.org/pdf/ww1-aftermaths.pdf#page=16"]],[
      G("Transport service",["train|list|2|Second draft · Cpl Charles Cosgrow","train|list|K|Kilwa dock workers · earlier draft","train|list|F|Front-line carriers · earlier draft"],"train"),
      G("Medical inspection",[{"kind":"medical","level":"co","short":"M","title":"Personnel examined","roll":[["Fit for travel",295,"soldier",5],["Hospital ship recommended",28,"soldier"],["Too ill to move",11,"soldier"]],"note":"","companyRoll":false}],"medical")
    ],"February–May 1917");
  R("interwar",1937,"P","Seychelles Police · establishment","police","list","Seychelles",
    "The inspector reported to the governor. The colony had no military units, and the rifle-armed police had no statutory obligation to perform military service. This is the authorised police establishment.",
    [["League of Nations · Armaments Year-Book, 1937, p. 200","https://deriv.nls.uk/dcn23/1952/8738/195287389.23.pdf#page=210"]],[
      G("Police force",[{"kind":"police","level":"co","short":"P","title":"Inspector and force","roll":[["Officers and other ranks",88,"soldier"]],"note":"","companyRoll":false}],"police")
    ]);
  R("colonial",1913,"P","Seychelles Police · all ranks","police","list","Seychelles",
    "The 1913 yearbook records a colony-wide police force of 72. Its figure includes all ranks and gives no station breakdown.",
    [["The Statesman’s Year-Book 1913 · Seychelles","https://en.wikisource.org/wiki/Page%3AStatesman%27s_Year-Book_1913.djvu/312"]],[
      G("Colony establishment",[{"kind":"police","level":"co","short":"P","title":"Seychelles Police","roll":[["All ranks",72,"rifle"]],"note":"","companyRoll":false}],"police")
    ],"1913 yearbook");
  R("independence",1982,"UV","Union Vale mutiny · forces in Victoria","inf","list","Mahé",
    "About 88 NCOs and enlisted soldiers seized the camp, radio station, port and police posts. Loyal Seychelles troops regained control with Tanzanian assistance. The country study estimates the supporting force at about 400.",
    [["Library of Congress · Indian Ocean, Seychelles military forces","https://tile.loc.gov/storage-services/master/frd/frdcstdy/in/indianoceanfivei00metz_0/indianoceanfivei00metz_0.pdf#page=357"]],[
      G("Government forces",["inf|list|SL|Seychelles People’s Liberation Army · loyal units",
        {"kind":"inf","level":"co","short":"TZ","title":"Tanzania People’s Defence Force","roll":[["Supporting personnel · about",400,"soldier",5]],"note":"","companyRoll":false}]),
      G("Mutineers",[{"kind":"inf","level":"co","short":"UV","title":"Union Vale camp","roll":[["NCOs and enlisted personnel · about",88,"soldier"]],"note":"","companyRoll":false}])
    ],"17–18 August 1982");
})();
