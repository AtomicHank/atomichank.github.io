"use strict";
(()=>{
  const {R,G}=window.Century;
  const src1=["League of Nations · Armaments Year-Book, West Indian forces, p. 135","https://deriv.nls.uk/dcn23/1939/6472/193964723.23.pdf#page=139"];
  const src2=["West India Committee · Leeward Islands in the Great War","https://westindiacommittee.org/historyheritageculture/topics/caribbeansgreatwar/the-leeward-islands/"];
  const src3=["Who’s Who in Jamaica 1919 · British West Indies Regiment recruiting return","https://www.jamaicanfamilysearch.com/Members/who19_02.htm"];
  const src4=["The Long, Long Trail · British West Indies Regiment","https://www.longlongtrail.co.uk/army/regiments-and-corps/the-british-infantry-regiments-of-1914-1918/british-west-indies-regiment/"];
  const src5=["War Office · IX/345/1, infantry battalion, Leeward Islands","https://vickersmg.blog/wp-content/uploads/2020/11/ix_345_1-1-october-1942-infantry-battalion-leeward-islands.pdf#page=2"];
  const src6=["Vickers MG Collection · company machine gun sections","https://vickersmg.blog/world-service/leeward-islands/"];
  const src7=["Official Gazette · re-formation and federal recruiting notice","https://ufdcimages.uflib.ufl.edu/UF/00/07/68/53/00138/UF00076853_00138.pdf#page=5"];
  const src8=["Soldier · A Regiment Is Reborn, February 1959","https://soldier.army.mod.uk/media/0thp4gm1/february-1959-vol-14-no12.pdf#page=16"];
  const src9=["Library of Congress · Islands of the Commonwealth Caribbean, p. 452","https://tile.loc.gov/storage-services/master/frd/frdcstdy/is/islandsofcommonw00medi/islandsofcommonw00medi.pdf#page=486"];
  const src10=["Antigua and Barbuda Defence Force · history","https://abdf.gov.ag/about-us/"];
  const src11=["UN Security Council · S/1995/922, annex I","https://digitallibrary.un.org/record/190563/files/S_1995_922-EN.pdf#page=11"];

  R("world-war-i",1912,"L","Antigua Defence Force · legal basis","inf","list","St John’s",
    "The 1912 ordinance provided for the Antigua Defence Force. A second ordinance established the reserve.",[src1],[
      G("Local service",[
        "inf|list|D|Antigua Defence Force",
        "inf|list|R|Defence Reserve"
      ])
    ]);
  R("world-war-i",1915,"BW","Leeward Islands · first contingent","inf","list","Leeward Islands to England",
    "The 110 men sailed together in October. Most entered the first two battalions of the British West Indies Regiment. This regional contingent also appears on the other Leeward Islands pages.",[src2],[
      G("First contingent",[
        {"kind":"inf","level":"co","short":"1","title":"Leeward Islands volunteers","roll":[["NCOs and men",110,"rifle"]],"note":"Combined departure from the Leeward Islands."}
      ]),
      G("Battalions receiving most of the contingent",[
        "inf|list|1|1st Battalion",
        "inf|list|2|2nd Battalion"
      ])
    ],"October 1915");
  R("world-war-i",1918,"BW","British West Indies Regiment · wartime intake","inf","list","Leeward Islands",
    "The published return combines the Leeward Islands and includes the earlier contingent. Count the regional total only once. The wartime return lists 4 officers and 225 other ranks. It covers the whole war and all battalions.",[src3,src4],[
      G("Cumulative recruitment",[
        {"kind":"inf","level":"co","short":"BW","title":"Combined Leeward Islands return","roll":[["Officers",4,"officer",1],["Other ranks",225,"rifle",3]],"note":"The return counts service across the regiment."}
      ])
    ],"1914–18","british");
  R("interwar",1921,"AD","Antigua Defence Force","inf","list","St John’s",
    "Four officers and 72 other ranks served across the two companies. Their individual strengths are unknown. The reserve operated as a rifle club.",[src1],[
      G("Defence Force",[
        "cav|co|M|Mounted infantry company",
        "inf|co|I|Infantry company",
        "inf|list|R|Defence Reserve"
      ])
    ],"31 December 1921");
  R("world-war-ii",1942,"LI","Leeward Islands Infantry Battalion","inf","list","Leeward Islands",
    "The regional establishment covered Antigua and Barbuda, St Kitts and Nevis and the other Leeward Islands. It authorised 490 personnel. Each rifle company had 34 at headquarters, including ten machine gunners, and three platoons of 39. This is one shared battalion across the islands.",[src5,src6],[
      G("Regional war establishment",[
        {"kind":"inf","level":"bn","short":"LI","title":"Leeward Islands Infantry Battalion","note":"37 at headquarters and 3 companies of 151.","companies":3,"companyMG":2,"hqPersonnel":37}
      ]),
      G("Weapons included in the battalion",[
        "inf|list|R|450 rifles and 10 machine carbines",
        "inf|list|P|30 pistols",
        "mg|list|L|9 light machine guns",
        "mg|list|V|6 Vickers medium machine guns",
        "mortar|list|M|9 two-inch mortars"
      ],"support"),
      G("Transport included in the battalion",[
        "train|list|C|4 two-seat cars and one four-seat car",
        "train|list|T|4 30-cwt lorries and 3 three-ton troop lorries",
        "train|list|B|14 bicycles"
      ],"train")
    ],"1 October 1942");
  R("transition",1959,"WI","West India Regiment · federal recruiting","inf","list","West Indies Federation",
    "The federal recruiting plan included Antigua and Barbuda. The initial target was one infantry battalion recruited across the federation. This shared establishment appears on each participating island’s page. The recruiting notice gives no separate island allocation.",[src7,src8],[
      G("Federal recruiting target",[
        "inf|bn|1|West India Regiment · first battalion|Illustrative companies for the planned federal battalion"
      ])
    ],"January 1959 plan","federation");
  R("independence",1987,"AB","Antigua and Barbuda Defence Force","inf","list","St John’s",
    "The army and police reported separately to the deputy prime minister. Elements of both deployed to Grenada in 1983 and served there into 1985. The Coast Guard belonged to the police at this date.",[src9,src10],[
      G("Ground force",[
        {"kind":"inf","level":"co","short":"AB","title":"Defence Force","roll":[["All ranks",115,"soldier"]],"note":"Defence Force"}
      ]),
      G("Civil security",[
        {"kind":"police","level":"co","short":"P","title":"Royal Antigua and Barbuda Police Force","roll":[["Police",350,"crew",5]],"note":"Royal Antigua and Barbuda Police Force"},
        "support|list|C|Coast Guard · under police command"
      ],"police")
    ]);
  R("regional",1995,"UN","United Nations Mission in Haiti","inf","list","Haiti",
    "The UN listed 1 headquarters member from Antigua and Barbuda. The count covers military personnel on the reporting date.",[src11],[
      G("National contribution",[
        {"kind":"hq","level":"co","short":"UN","title":"Antigua and Barbuda · UNMIH","roll":[["Force headquarters",1,"officer"]],"note":"One figure per member of the contingent."}
      ])
    ],"5 November 1995","un");
  R("regional",1996,"C","Coast Guard transfer","inf","list","Antigua and Barbuda",
    "The Defence Force assumed responsibility for the Coast Guard in early 1996. It had been a police responsibility.",[src10],[
      G("Defence Force",[
        "inf|list|G|Ground force",
        "support|list|C|Coast Guard"
      ])
    ]);

  R("interwar",1934,"DF","Antigua Defence Force · local establishment","inf","co","Antigua",
    "The Leeward Islands establishment assigned one infantry company to each of Antigua, St Kitts-Nevis and Dominica. The combined return lists two Vickers guns, without identifying their individual stations.",
    [["League of Nations · 1937 Armaments Year-Book · Leeward Islands · 1934 colonial returns","https://deriv.nls.uk/dcn23/1952/8738/195287389.23.pdf#page=188"]],[
      G("Island establishment",[
        {"kind":"inf","level":"co","short":"I","title":"Infantry Company","roll":[["All ranks",43,"rifle",1]],"note":"All authorised posts in the island company.","companyRoll":true}
      ]),
      G("Shared Leeward Islands services",[
        "police|list|P|Leeward Islands Police Force|155 all ranks across the colony",
        "mg|list|V|Vickers machine guns|Two in the combined defence forces"
      ],"support")
    ]);
  R("world-war-ii",1944,"CR","1st Caribbean Regiment · overseas battalion","inf","bn","Fort Eustis, Virginia → Italy → Egypt",
    "The Leeward Islands draft joined volunteers from across the British Caribbean. The chart covers the shared overseas battalion. The sources give no separate Antigua company, and the rifle companies illustrate the period pattern.",
    [["West India Committee Circular · June 1944 parade","https://westindiacommittee.org/historyheritageculture/wp-content/uploads/2024/05/Circular-1944.pdf#page=118"],
     ["Caribbean Regiment · recruiting areas, cadre and overseas service","https://en.wikipedia.org/wiki/Caribbean_Regiment"],
     ["Antigua Defence Force · overseas volunteers","https://pointville.ag/wp-content/uploads/2020/08/31-August-2020-Xpress-Issue-125.pdf#page=11"]],[
      G("Overseas service",[
        "inf|bn|1|1st Battalion, Caribbean Regiment|Lt Col Hugh Wilkin"
      ]),
      G("Formation and training",[
        "inf|list|N|Northern contingent|Assembly in Jamaica",
        "inf|list|S|Southern contingent|Assembly in Trinidad",
        {"kind":"inf","level":"co","short":"B","title":"Bermuda training cadre","roll":[["Officers",4,"officer"],["Warrant officer and NCOs",20,"rifle"],["Privates",80,"rifle"]],"note":"This 104-man group trained the other drafts in Virginia. Its members subsequently served within the battalion.","companyRoll":false}
      ])
    ],"June–October 1944","british");
  R("transition",1960,"WI","West India Regiment · federal battalion and depot","inf","bn","Harman Barracks, Kingston",
    "The 1st Battalion had a headquarters company and three other companies, with approximately 500 personnel. The federation proposed expanding to two battalions of 730 each. The regimental account counts 14 Antiguans over the life of the unit.",
    [["West India Regiments · federal force, 1960–61","https://nationalwarmemorial.org/Bharat/West_India_Regiments"],
     ["Library of Congress · Islands of the Commonwealth Caribbean · West Indies Federation","https://tile.loc.gov/storage-services/master/frd/frdcstdy/is/islandsofcommonw00medi/islandsofcommonw00medi.pdf#page=652"]],[
      G("1st Battalion · Jamaica",[
        "hq|co|HQ|Headquarters Company",
        "inf|co|A|Rifle Company A",
        "inf|co|B|Rifle Company B",
        "inf|co|C|Rifle Company C"
      ],"inf","bn","1"),
      G("Federal expansion",[
        "support|list|D|Federal Defence Force Training Depot|Newcastle, Jamaica",
        "inf|list|2|2nd Battalion|Trinidad and Tobago · planned station"
      ],"support")
    ],"1960","federation");
  R("independence",1983,"CPF","Caribbean Peace Force · Antiguan contingent","inf","list","Grenada",
    "Both the police and the Defence Force supplied personnel to the intervention. Antiguan personnel served in the subsequent peacekeeping operation until spring 1985. The national share of the regional force is unknown.",
    [["Library of Congress · Islands of the Commonwealth Caribbean · Antiguan contingents","https://tile.loc.gov/storage-services/master/frd/frdcstdy/is/islandsofcommonw00medi/islandsofcommonw00medi.pdf#page=486"],
     ["Library of Congress · Islands of the Commonwealth Caribbean · Regional peacekeeping force","https://tile.loc.gov/storage-services/master/frd/frdcstdy/is/islandsofcommonw00medi/islandsofcommonw00medi.pdf#page=662"]],[
      G("National elements",[
        "inf|list|DF|Antigua and Barbuda Defence Force",
        "police|list|P|Royal Antigua and Barbuda Police Force"
      ]),
      G("Regional total",[
        {"kind":"inf","level":"co","short":"CPF","title":"Caribbean Peace Force · all contributors","roll":[["All ranks",350,"rifle",2]],"note":"Combined strength across participating countries.","companyRoll":false}
      ],"command")
    ]);
})();
