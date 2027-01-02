"use strict";
(()=>{
  const {R,G}=window.Century;
  const src1=["League of Nations · Armaments Year-Book, West Indian forces, p. 140","https://deriv.nls.uk/dcn23/1939/6472/193964723.23.pdf#page=144"];
  const src2=["Who’s Who in Jamaica 1919 · British West Indies Regiment recruiting return","https://www.jamaicanfamilysearch.com/Members/who19_02.htm"];
  const src3=["The Long, Long Trail · British West Indies Regiment","https://www.longlongtrail.co.uk/army/regiments-and-corps/the-british-infantry-regiments-of-1914-1918/british-west-indies-regiment/"];
  const src4=["League of Nations · Armaments Year-Book, West Indian forces, p. 141","https://deriv.nls.uk/dcn23/1939/6472/193964723.23.pdf#page=145"];
  const src5=["War Office · IX/344/1, infantry battalion, Windward Islands","https://vickersmg.blog/wp-content/uploads/2020/11/ix_344_1-1-october-1942-infantry-battalion-windward-islands.pdf#page=2"];
  const src6=["Vickers MG Collection · company machine gun sections","https://vickersmg.blog/world-service/windward-islands/"];
  const src7=["Official Gazette · re-formation and federal recruiting notice","https://ufdcimages.uflib.ufl.edu/UF/00/07/68/53/00138/UF00076853_00138.pdf#page=5"];
  const src8=["Soldier · A Regiment Is Reborn, February 1959","https://soldier.army.mod.uk/media/0thp4gm1/february-1959-vol-14-no12.pdf#page=16"];
  const src9=["Library of Congress · Islands of the Commonwealth Caribbean, p. 292","https://tile.loc.gov/storage-services/master/frd/frdcstdy/is/islandsofcommonw00medi/islandsofcommonw00medi.pdf#page=326"];
  const src10=["Library of Congress · Islands of the Commonwealth Caribbean, p. 317","https://tile.loc.gov/storage-services/master/frd/frdcstdy/is/islandsofcommonw00medi/islandsofcommonw00medi.pdf#page=351"];

  R("world-war-i",1907,"L","St Lucia Volunteer Corps · legal basis","inf","list","Castries",
    "Separate ordinances provided for the Volunteer Corps and its reserve. Service obligations were local.",[src1],[
      G("Local service",[
        "inf|list|V|St Lucia Volunteer Corps",
        "inf|list|R|Volunteer Reserve"
      ])
    ]);
  R("world-war-i",1918,"BW","British West Indies Regiment · wartime intake","inf","list","Saint Lucia",
    "The wartime return lists 5 officers and 354 other ranks. It covers the whole war and all battalions.",[src2,src3],[
      G("Cumulative recruitment",[
        {"kind":"inf","level":"co","short":"BW","title":"Saint Lucia · volunteers","roll":[["Officers",5,"officer",1],["Other ranks",354,"rifle",2]],"note":"The return counts service across the regiment."}
      ])
    ],"1914–18","british");
  R("interwar",1922,"V","St Lucia Volunteer Corps","inf","list","Castries",
    "The corps had five officers and 98 other ranks on its establishment. All three units trained at Castries. The infantry diagram illustrates the company structure within this larger corps.",[src1],[
      G("Volunteer Corps",[
        "cav|list|M|Mounted infantry section",
        "inf|co|I|Infantry company",
        "mg|list|MG|Maxim machine gun section",
        "inf|list|R|Volunteer Reserve"
      ])
    ],"Early 1920s");
  R("interwar",1922,"P","St Lucia Police Force","police","list","Castries",
    "The police could be called up for military service. The chart separates headquarters personnel from the balance posted elsewhere on the island.",[src4],[
      G("Police establishment",[
        {"kind":"police","level":"co","short":"P","title":"Police stations","roll":[["Officers at headquarters",3,"officer"],["Other ranks at headquarters",39,"crew"],["Outstations",35,"crew"]],"note":"The outstation total is the balance of authorised strength."}
      ],"police")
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
    "The federal recruiting plan included Saint Lucia. The initial target was one infantry battalion recruited across the federation. This shared establishment appears on each participating island’s page. The recruiting notice gives no separate island allocation.",[src7,src8],[
      G("Federal recruiting target",[
        "inf|bn|1|West India Regiment · first battalion|Illustrative companies for the planned federal battalion"
      ])
    ],"January 1959 plan","federation");
  R("independence",1987,"P","Royal Saint Lucia Police Force","police","list","Castries",
    "Saint Lucia sent a contingent to Grenada in 1983. Further members joined the Caribbean Peace Force after training in 1984. Together the two elements numbered about 350.",[src9,src10],[
      G("Police and specialist personnel",[
        {"kind":"police","level":"co","short":"P","title":"Police","roll":[["Police",270,"crew",5]],"note":"Ordinary policing component."},
        {"kind":"police","level":"co","short":"S","title":"Special Service Unit","roll":[["SSU personnel",80,"soldier"]],"note":"One figure per member."}
      ],"police")
    ],"Late 1980s");

  R("interwar",1934,"V","St Lucia Volunteer Corps · island defence","inf","list","St Lucia",
    "The Windward Islands maintained local volunteers and police liable for military service. The police establishment of 203 covered all three islands.",
    [["League of Nations · 1937 Armaments Year-Book · Windward Islands · 1934 colonial returns","https://deriv.nls.uk/dcn23/1952/8738/195287389.23.pdf#page=189"]],[
      G("Volunteer establishment",[
        {"kind":"inf","level":"co","short":"V","title":"St Lucia Volunteer Corps","roll":[["Officers",5,"officer"],["Other ranks",98,"rifle",1]],"note":"The total includes the infantry company and its Lewis gun section.","companyRoll":false}
      ]),
      G("Local weapons",[
        "mg|list|L|Volunteer Corps|One Lewis gun",
        "police|list|P|St Lucia Police Force|Rifles and two Lewis guns"
      ],"mg")
    ]);
  R("world-war-ii",1944,"CR","1st Caribbean Regiment · overseas battalion","inf","bn","Fort Eustis, Virginia → Italy → Egypt",
    "The Windward Islands draft joined volunteers from across the British Caribbean. The chart covers the shared overseas battalion. The sources give no separate St Lucia company, and the rifle companies illustrate the period pattern.",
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
    "The 1st Battalion had a headquarters company and three other companies, with approximately 500 personnel. The federation proposed expanding to two battalions of 730 each. The federal recruiting scheme included St Lucia. The sources give no island company or individual quota.",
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
  R("independence",1997,"P","Police expansion · supplementary budget","police","list","Saint Lucia",
    "The government proposed a strength of 725 by December 1998, adding 125 to the existing complement. The Special Service Unit served within the police.",
    [["Saint Lucia government · 1997 supplementary budget","https://archive.stlucia.gov.lc/primeminister/budgetaddresses/budgetaddresssuplementary1997.htm"],
     ["US Department of State · Saint Lucia, March 1998","https://1997-2001.state.gov/background_notes/stlucia_398_bgn.html"]],[
      G("Staffing proposal",[
        {"kind":"police","level":"co","short":"P","title":"National police establishment","roll":[["Existing base",600,"crew",5],["Proposed additions",125,"crew",5]],"note":"The starting figure follows from the budget target less the stated increase. The second row shows planned recruitment.","companyRoll":false}
      ],"police")
    ]);
})();
