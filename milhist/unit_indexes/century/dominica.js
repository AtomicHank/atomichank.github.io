"use strict";
(()=>{
  const {R,G}=window.Century;
  const src1=["League of Nations · Armaments Year-Book, West Indian forces, p. 135","https://deriv.nls.uk/dcn23/1939/6472/193964723.23.pdf#page=139"];
  const src2=["West India Committee · Leeward Islands in the Great War","https://westindiacommittee.org/historyheritageculture/topics/caribbeansgreatwar/the-leeward-islands/"];
  const src3=["Who’s Who in Jamaica 1919 · British West Indies Regiment recruiting return","https://www.jamaicanfamilysearch.com/Members/who19_02.htm"];
  const src4=["The Long, Long Trail · British West Indies Regiment","https://www.longlongtrail.co.uk/army/regiments-and-corps/the-british-infantry-regiments-of-1914-1918/british-west-indies-regiment/"];
  const src5=["War Office · IX/344/1, infantry battalion, Windward Islands","https://vickersmg.blog/wp-content/uploads/2020/11/ix_344_1-1-october-1942-infantry-battalion-windward-islands.pdf#page=2"];
  const src6=["Vickers MG Collection · company machine gun sections","https://vickersmg.blog/world-service/windward-islands/"];
  const src7=["Official Gazette · re-formation and federal recruiting notice","https://ufdcimages.uflib.ufl.edu/UF/00/07/68/53/00138/UF00076853_00138.pdf#page=5"];
  const src8=["Soldier · A Regiment Is Reborn, February 1959","https://soldier.army.mod.uk/media/0thp4gm1/february-1959-vol-14-no12.pdf#page=16"];
  const src9=["Library of Congress · Islands of the Commonwealth Caribbean, p. 261","https://tile.loc.gov/storage-services/master/frd/frdcstdy/is/islandsofcommonw00medi/islandsofcommonw00medi.pdf#page=295"];
  const src10=["Library of Congress · Islands of the Commonwealth Caribbean, p. 289","https://tile.loc.gov/storage-services/master/frd/frdcstdy/is/islandsofcommonw00medi/islandsofcommonw00medi.pdf#page=323"];

  R("world-war-i",1913,"L","Dominica Defence Force · legal basis","inf","list","Roseau",
    "The 1913 ordinance established a local volunteer force at Roseau. Its reserve could supplement the volunteers in an emergency.",[src1],[
      G("Local service",[
        "inf|list|D|Dominica Defence Force",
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
  R("interwar",1921,"D","Dominica Defence Force","inf","list","Roseau",
    "One volunteer company formed the force at Roseau. Its reserve functioned as a rifle club whose members could be called up.",[src1],[
      G("Defence company",[
        {"kind":"inf","level":"co","short":"D","title":"Roseau company","roll":[["Officer",1,"officer"],["Other ranks",45,"rifle"]],"note":"The return counts 46 personnel.","companyRoll":true},
        "inf|list|R|Defence Reserve"
      ])
    ],"Early 1920s");
  R("world-war-ii",1942,"WI","Windward Islands Infantry Battalion","inf","list","Windward Islands",
    "The regional establishment covered Grenada, St Lucia, St Vincent and Dominica. It authorised 644 personnel. Each rifle company had 34 at headquarters, including ten machine gunners, and three platoons of 39. This is one shared battalion across the islands.",[src5,src6],[
      G("Regional war establishment",[
        {"kind":"inf","level":"bn","short":"WI","title":"Windward Islands Infantry Battalion","note":"40 at headquarters and 4 companies of 151.","companies":4,"companyMG":2,"hqPersonnel":40}
      ]),
      G("Weapons included in the battalion",[
        "inf|list|R|593 rifles and 13 machine carbines",
        "inf|list|P|38 pistols",
        "mg|list|L|12 light machine guns",
        "mg|list|V|8 Vickers medium machine guns",
        "mortar|list|M|12 two-inch mortars"
      ],"support"),
      G("Transport included in the battalion",[
        "train|list|C|5 two-seat cars and one four-seat car",
        "train|list|T|5 30-cwt lorries and 4 three-ton troop lorries",
        "train|list|B|18 bicycles"
      ],"train")
    ],"1 October 1942");
  R("transition",1959,"WI","West India Regiment · federal recruiting","inf","list","West Indies Federation",
    "The federal recruiting plan included Dominica. The initial target was one infantry battalion recruited across the federation. This shared establishment appears on each participating island’s page. The recruiting notice gives no separate island allocation.",[src7,src8],[
      G("Federal recruiting target",[
        "inf|bn|1|West India Regiment · first battalion|Illustrative companies for the planned federal battalion"
      ])
    ],"January 1959 plan","federation");
  R("independence",1987,"P","Commonwealth of Dominica Police Force","police","list","Roseau",
    "Parliament disbanded the Defence Force in 1981. A Special Service Unit within the police assumed the paramilitary role. Together the two elements numbered about 390.",[src9,src10],[
      G("Police and specialist personnel",[
        {"kind":"police","level":"co","short":"P","title":"Police","roll":[["Police",310,"crew",5]],"note":"Ordinary policing component."},
        {"kind":"police","level":"co","short":"S","title":"Special Service Unit","roll":[["SSU personnel",80,"soldier"]],"note":"One figure per member."}
      ],"police")
    ],"Late 1980s");

  R("interwar",1934,"DF","Dominica Defence Force · local establishment","inf","co","Dominica",
    "The Leeward Islands establishment assigned one infantry company to each of Antigua, St Kitts-Nevis and Dominica. The combined return lists two Vickers guns, without identifying their individual stations.",
    [["League of Nations · 1937 Armaments Year-Book · Leeward Islands · 1934 colonial returns","https://deriv.nls.uk/dcn23/1952/8738/195287389.23.pdf#page=188"]],[
      G("Island establishment",[
        {"kind":"inf","level":"co","short":"I","title":"Infantry Company","roll":[["All ranks",40,"rifle",1]],"note":"All authorised posts in the island company.","companyRoll":true},
        "inf|list|C|Grammar School Cadets|About 30 cadets outside the company"
      ]),
      G("Shared Leeward Islands services",[
        "police|list|P|Leeward Islands Police Force|155 all ranks across the colony",
        "mg|list|V|Vickers machine guns|Two in the combined defence forces"
      ],"support")
    ]);
  R("world-war-ii",1944,"CR","1st Caribbean Regiment · overseas battalion","inf","bn","Fort Eustis, Virginia → Italy → Egypt",
    "The Windward Islands draft joined volunteers from across the British Caribbean. The chart covers the shared overseas battalion. The sources give no separate Dominica company, and the rifle companies illustrate the period pattern.",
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
  R("transition",1960,"WI","West India Regiment · federal battalion and depot","inf","bn","Harman Barracks, Kingston",
    "The 1st Battalion had a headquarters company and three other companies, with approximately 500 personnel. The federation proposed expanding to two battalions of 730 each. The federal recruiting scheme included Dominica. The sources give no island company or individual quota.",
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
  R("independence",1981,"DDF","Dominica Defence Force · final strength","inf","list","Dominica",
    "The Defence Force disbanded in 1981. The contemporary account gives its former strength separately from the small group involved in the December attack in Roseau.",
    [["United Press International · 19 December 1981","https://www.upi.com/Archives/1981/12/19/Coup-repeat-crushed-in-tiny-Caribbean-island/7382377586000/"]],[
      G("Before disbandment",[
        {"kind":"inf","level":"co","short":"D","title":"Dominica Defence Force","roll":[["All ranks",99,"rifle",1]],"note":"Reported membership before the force disbanded.","companyRoll":false}
      ])
    ]);
})();
