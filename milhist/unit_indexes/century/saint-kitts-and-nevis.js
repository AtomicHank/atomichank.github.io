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
  const src9=["St Kitts Nevis Defence Force · unit history","https://skndf.com/about/history-2/"];
  const src10=["Library of Congress · Islands of the Commonwealth Caribbean, p. 455","https://tile.loc.gov/storage-services/master/frd/frdcstdy/is/islandsofcommonw00medi/islandsofcommonw00medi.pdf#page=489"];
  const src11=["Library of Congress · Islands of the Commonwealth Caribbean, p. 484","https://tile.loc.gov/storage-services/master/frd/frdcstdy/is/islandsofcommonw00medi/islandsofcommonw00medi.pdf#page=518"];

  R("world-war-i",1903,"L","St Kitts-Nevis Defence Force · legal basis","inf","list","Basseterre",
    "The 1903 ordinance provided for the Defence Force. The following year an ordinance authorised a reserve.",[src1],[
      G("Local service",[
        "inf|list|D|St Kitts-Nevis Defence Force"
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
  R("interwar",1921,"D","St Kitts-Nevis Defence Force","inf","list","Basseterre",
    "The Defence Force reported one company with two officers and 27 other ranks. The separate reserve could join on call.",[src1],[
      G("Defence company",[
        {"kind":"inf","level":"co","short":"D","title":"Basseterre company","roll":[["Officers",2,"officer"],["Other ranks",27,"rifle"]],"note":"One figure per volunteer.","companyRoll":true},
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
    "The federal recruiting plan included Saint Kitts and Nevis. The initial target was one infantry battalion recruited across the federation. This shared establishment appears on each participating island’s page. The recruiting notice gives no separate island allocation.",[src7,src8],[
      G("Federal recruiting target",[
        "inf|bn|1|West India Regiment · first battalion|Illustrative companies for the planned federal battalion"
      ])
    ],"January 1959 plan","federation");
  R("transition",1967,"D","Defence Force · formation of the regular company","inf","list","Saint Kitts",
    "The authorities responded to the May crisis by establishing a full-time company alongside the volunteers. The company remained in service until September 1981.",[src9],[
      G("Local defence",[
        "inf|co|R|Regular company",
        "inf|list|V|Volunteer force"
      ])
    ],"31 May 1967");
  R("independence",1987,"P","Royal St Christopher and Nevis Police Force","police","list","Basseterre",
    "The police absorbed some former Defence Force members. The 80-member Special Service Unit participated in regional exercises. Together the two elements numbered about 300.",[src10,src11],[
      G("Police and specialist personnel",[
        {"kind":"police","level":"co","short":"P","title":"Police","roll":[["Police",220,"crew",5]],"note":"Ordinary policing component."},
        {"kind":"police","level":"co","short":"S","title":"Special Service Unit","roll":[["SSU personnel",80,"soldier"]],"note":"One figure per member."}
      ],"police")
    ],"Late 1980s");
  R("independence",1997,"D","Defence Force · re-establishment","inf","list","Saint Kitts and Nevis",
    "Act No. 10 restored the Defence Force to assist the police and defend the federation. The history supplies no company return for the year.",[src9],[
      G("Re-established force",[
        "inf|list|D|St Kitts Nevis Defence Force"
      ])
    ]);

  R("interwar",1934,"DF","St Kitts-Nevis Defence Force · local establishment","inf","co","St Kitts-Nevis",
    "The Leeward Islands establishment assigned one infantry company to each of Antigua, St Kitts-Nevis and Dominica. The combined return lists two Vickers guns, without identifying their individual stations.",
    [["League of Nations · 1937 Armaments Year-Book · Leeward Islands · 1934 colonial returns","https://deriv.nls.uk/dcn23/1952/8738/195287389.23.pdf#page=188"]],[
      G("Island establishment",[
        {"kind":"inf","level":"co","short":"I","title":"Infantry Company","roll":[["All ranks",40,"rifle",1]],"note":"All authorised posts in the island company.","companyRoll":true},
        "inf|list|R|Defence Reserve|Members liable for emergency service"
      ]),
      G("Shared Leeward Islands services",[
        "police|list|P|Leeward Islands Police Force|155 all ranks across the colony",
        "mg|list|V|Vickers machine guns|Two in the combined defence forces"
      ],"support")
    ]);
  R("world-war-ii",1944,"CR","1st Caribbean Regiment · overseas battalion","inf","bn","Fort Eustis, Virginia → Italy → Egypt",
    "The Leeward Islands draft joined volunteers from across the British Caribbean. The chart covers the shared overseas battalion. The sources give no separate St Kitts-Nevis company, and the rifle companies illustrate the period pattern.",
    [["West India Committee Circular · June 1944 parade","https://westindiacommittee.org/historyheritageculture/wp-content/uploads/2024/05/Circular-1944.pdf#page=118"],
     ["Caribbean Regiment · recruiting areas, cadre and overseas service","https://en.wikipedia.org/wiki/Caribbean_Regiment"]],[
      G("Overseas service",[
        "inf|bn|1|1st Battalion, Caribbean Regiment|Lt Col Hugh Wilkin"
      ]),
      G("Formation and training",[
        "inf|list|N|Northern contingent|Assembly in Jamaica",
        "inf|list|S|Southern contingent|Assembly in Trinidad",
        {"kind":"inf","level":"co","short":"B","title":"Bermuda training cadre","roll":[["Officers",4,"officer"],["Warrant officer and NCOs",20,"rifle"],["Privates",80,"rifle"]],"note":"This 104-man group trained the other drafts in Virginia. Its members subsequently served within the battalion.","companyRoll":false}
      ])
    ],"June–October 1944","british");
})();
