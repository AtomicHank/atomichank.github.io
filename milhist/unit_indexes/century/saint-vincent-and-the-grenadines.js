"use strict";
(()=>{
  const {R,G}=window.Century;
  const src1=["League of Nations · Armaments Year-Book, West Indian forces, p. 140","https://deriv.nls.uk/dcn23/1939/6472/193964723.23.pdf#page=144"];
  const src2=["Imperial War Museums · Seaford memorial, WMR 98722","https://memorials.iwm.org.uk/memorial/98722"];
  const src3=["Who’s Who in Jamaica 1919 · British West Indies Regiment recruiting return","https://www.jamaicanfamilysearch.com/Members/who19_02.htm"];
  const src4=["The Long, Long Trail · British West Indies Regiment","https://www.longlongtrail.co.uk/army/regiments-and-corps/the-british-infantry-regiments-of-1914-1918/british-west-indies-regiment/"];
  const src5=["League of Nations · Armaments Year-Book, West Indian forces, p. 142","https://deriv.nls.uk/dcn23/1939/6472/193964723.23.pdf#page=146"];
  const src6=["War Office · IX/344/1, infantry battalion, Windward Islands","https://vickersmg.blog/wp-content/uploads/2020/11/ix_344_1-1-october-1942-infantry-battalion-windward-islands.pdf#page=2"];
  const src7=["Vickers MG Collection · company machine gun sections","https://vickersmg.blog/world-service/windward-islands/"];
  const src8=["Official Gazette · re-formation and federal recruiting notice","https://ufdcimages.uflib.ufl.edu/UF/00/07/68/53/00138/UF00076853_00138.pdf#page=5"];
  const src9=["Soldier · A Regiment Is Reborn, February 1959","https://soldier.army.mod.uk/media/0thp4gm1/february-1959-vol-14-no12.pdf#page=16"];
  const src10=["Library of Congress · Islands of the Commonwealth Caribbean, p. 341","https://tile.loc.gov/storage-services/master/frd/frdcstdy/is/islandsofcommonw00medi/islandsofcommonw00medi.pdf#page=375"];
  const src11=["Library of Congress · Islands of the Commonwealth Caribbean, p. 342","https://tile.loc.gov/storage-services/master/frd/frdcstdy/is/islandsofcommonw00medi/islandsofcommonw00medi.pdf#page=376"];
  const src12=["Library of Congress · Islands of the Commonwealth Caribbean, p. 320","https://tile.loc.gov/storage-services/master/frd/frdcstdy/is/islandsofcommonw00medi/islandsofcommonw00medi.pdf#page=354"];

  R("world-war-i",1902,"L","St Vincent Volunteer Corps · legal basis","inf","list","Kingstown",
    "A 1902 ordinance provided for the Volunteer Corps. A reserve followed in 1903.",[src1],[
      G("Local service",[
        "inf|list|V|St Vincent Volunteer Corps"
      ])
    ]);
  R("world-war-i",1915,"1","1st Battalion · British West Indies Regiment","inf","bn","Seaford, Sussex",
    "The Seaford memorial identifies the recruiting territories for each company. The chart follows the companies linked to Saint Vincent and the Grenadines. Mixed companies also appear under their other recruiting territory.",[src2],[
      G("Companies at Seaford",[
        "inf|co|C|C Company · Trinidad and St Vincent"
      ])
    ],"1915","british");
  R("world-war-i",1918,"BW","British West Indies Regiment · wartime intake","inf","list","Saint Vincent and the Grenadines",
    "The wartime return lists 0 officers and 305 other ranks. It covers the whole war and all battalions.",[src3,src4],[
      G("Cumulative recruitment",[
        {"kind":"inf","level":"co","short":"BW","title":"Saint Vincent and the Grenadines · volunteers","roll":[["Other ranks",305,"rifle",5]],"note":"The return counts service across the regiment."}
      ])
    ],"1914–18","british");
  R("interwar",1922,"V","St Vincent Volunteer Corps","inf","list","Kingstown",
    "One company had three officers and 60 other ranks on establishment. Enlistment ran for three years with service restricted to the colony.",[src1],[
      G("Volunteer company",[
        {"kind":"inf","level":"co","short":"V","title":"St Vincent infantry company","roll":[["Officers",3,"officer"],["Other ranks",60,"rifle"]],"note":"Authorised company strength.","companyRoll":true},
        "inf|list|R|Volunteer Reserve"
      ])
    ],"Early 1920s");
  R("interwar",1922,"P","St Vincent Police Force","police","list","Kingstown",
    "The police could be called up for military service. The chart separates headquarters personnel from the balance posted elsewhere at nine outstations.",[src5],[
      G("Police establishment",[
        {"kind":"police","level":"co","short":"P","title":"Police stations","roll":[["Officers at headquarters",2,"officer"],["Other ranks at headquarters",29,"crew"],["Outstations",18,"crew"]],"note":"The outstation total is the balance of authorised strength."}
      ],"police")
    ],"Early 1920s");
  R("world-war-ii",1942,"WI","Windward Islands Infantry Battalion","inf","list","Windward Islands",
    "The regional establishment covered Grenada, St Lucia, St Vincent and Dominica. It authorised 644 personnel. Each rifle company had 34 at headquarters, including ten machine gunners, and three platoons of 39. This is one shared battalion across the islands.",[src6,src7],[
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
    "The federal recruiting plan included Saint Vincent and the Grenadines. The initial target was one infantry battalion recruited across the federation. This shared establishment appears on each participating island’s page. The recruiting notice gives no separate island allocation.",[src8,src9],[
      G("Federal recruiting target",[
        "inf|bn|1|West India Regiment · first battalion|Illustrative companies for the planned federal battalion"
      ])
    ],"January 1959 plan","federation");
  R("independence",1979,"U","Union Island emergency","police","list","Union Island and St Vincent",
    "Police deployed to Union Island after the airport, police station and revenue office were seized. Barbadian personnel maintained order on the main island during the deployment.",[src10,src11],[
      G("Domestic response",[
        "police|list|P|Police detachment · Union Island",
        "inf|list|B|Barbadian reinforcement · St Vincent"
      ])
    ],"December 1979");
  R("independence",1987,"P","Royal Saint Vincent and the Grenadines Police Force","police","list","Kingstown",
    "The police created the Special Service Unit in early 1984. The study tabulates police and paramilitary personnel separately, although both reported to the commissioner.",[src12,src10,src11],[
      G("Police and specialist personnel",[
        {"kind":"police","level":"co","short":"P","title":"Police","roll":[["Police",490,"crew",5]],"note":"Ordinary policing component."},
        {"kind":"police","level":"co","short":"S","title":"Special Service Unit","roll":[["SSU personnel",80,"soldier"]],"note":"One figure per member."}
      ],"police")
    ],"Late 1980s");

  R("interwar",1934,"V","St Vincent Volunteer Corps · island defence","inf","list","St Vincent",
    "The Windward Islands maintained local volunteers and police liable for military service. The police establishment of 203 covered all three islands.",
    [["League of Nations · 1937 Armaments Year-Book · Windward Islands · 1934 colonial returns","https://deriv.nls.uk/dcn23/1952/8738/195287389.23.pdf#page=189"]],[
      G("Volunteer establishment",[
        {"kind":"inf","level":"co","short":"V","title":"St Vincent Volunteer Corps","roll":[["Officers",3,"officer"],["Other ranks",53,"rifle",1]],"note":"One infantry company armed with rifles and a Lewis gun.","companyRoll":true}
      ]),
      G("Local weapons",[
        "mg|list|L|Volunteer Corps|One Lewis gun",
        "police|list|P|St Vincent Police Force|Rifles"
      ],"mg")
    ]);
  R("world-war-ii",1944,"CR","1st Caribbean Regiment · overseas battalion","inf","bn","Fort Eustis, Virginia → Italy → Egypt",
    "The Windward Islands draft joined volunteers from across the British Caribbean. The chart covers the shared overseas battalion. The sources give no separate St Vincent company, and the rifle companies illustrate the period pattern.",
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
    "The 1st Battalion had a headquarters company and three other companies, with approximately 500 personnel. The federation proposed expanding to two battalions of 730 each. The federal recruiting scheme included St Vincent. The sources give no island company or individual quota.",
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
})();
