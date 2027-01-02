"use strict";
(()=>{
  const {R,G}=window.Century;
  const src1=["League of Nations · Armaments Year-Book, West Indian forces, p. 140","https://deriv.nls.uk/dcn23/1939/6472/193964723.23.pdf#page=144"];
  const src2=["Imperial War Museums · Seaford memorial, WMR 98722","https://memorials.iwm.org.uk/memorial/98722"];
  const src3=["Who’s Who in Jamaica 1919 · British West Indies Regiment recruiting return","https://www.jamaicanfamilysearch.com/Members/who19_02.htm"];
  const src4=["The Long, Long Trail · British West Indies Regiment","https://www.longlongtrail.co.uk/army/regiments-and-corps/the-british-infantry-regiments-of-1914-1918/british-west-indies-regiment/"];
  const src5=["League of Nations · Armaments Year-Book, West Indian forces, p. 141","https://deriv.nls.uk/dcn23/1939/6472/193964723.23.pdf#page=145"];
  const src6=["League of Nations · Armaments Year-Book, West Indian forces, p. 142","https://deriv.nls.uk/dcn23/1939/6472/193964723.23.pdf#page=146"];
  const src7=["War Office · IX/344/1, infantry battalion, Windward Islands","https://vickersmg.blog/wp-content/uploads/2020/11/ix_344_1-1-october-1942-infantry-battalion-windward-islands.pdf#page=2"];
  const src8=["Vickers MG Collection · company machine gun sections","https://vickersmg.blog/world-service/windward-islands/"];
  const src9=["Official Gazette · re-formation and federal recruiting notice","https://ufdcimages.uflib.ufl.edu/UF/00/07/68/53/00138/UF00076853_00138.pdf#page=5"];
  const src10=["Soldier · A Regiment Is Reborn, February 1959","https://soldier.army.mod.uk/media/0thp4gm1/february-1959-vol-14-no12.pdf#page=16"];
  const src11=["US Army Center of Military History · The Rucksack War, chart 1","https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo3814/pdf/GOVPUB-D114-PURL-gpo3814.pdf#page=50"];
  const src12=["The Rucksack War · regular units","https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo3814/pdf/GOVPUB-D114-PURL-gpo3814.pdf#page=47"];
  const src13=["The Rucksack War · military regions and reserve strengths","https://www.govinfo.gov/content/pkg/GOVPUB-D114-PURL-gpo3814/pdf/GOVPUB-D114-PURL-gpo3814.pdf#page=49"];
  const src14=["Library of Congress · Islands of the Commonwealth Caribbean, p. 346","https://tile.loc.gov/storage-services/master/frd/frdcstdy/is/islandsofcommonw00medi/islandsofcommonw00medi.pdf#page=380"];
  const src15=["Library of Congress · Islands of the Commonwealth Caribbean, p. 381","https://tile.loc.gov/storage-services/master/frd/frdcstdy/is/islandsofcommonw00medi/islandsofcommonw00medi.pdf#page=415"];

  R("world-war-i",1911,"L","Grenada Volunteer Corps · legal basis","inf","list","St George’s",
    "The colony authorised the Volunteer Corps in 1911 under the 1900 ordinance. The reserve could reinforce the volunteers in an emergency.",[src1],[
      G("Local service",[
        "inf|list|V|Grenada Volunteer Corps",
        "inf|list|R|Volunteer Reserve"
      ])
    ]);
  R("world-war-i",1915,"1","1st Battalion · British West Indies Regiment","inf","bn","Seaford, Sussex",
    "The Seaford memorial identifies the recruiting territories for each company. The chart follows the companies linked to Grenada. Mixed companies also appear under their other recruiting territory.",[src2],[
      G("Companies at Seaford",[
        "inf|co|D|D Company · Grenada and Barbados"
      ])
    ],"1915","british");
  R("world-war-i",1918,"BW","British West Indies Regiment · wartime intake","inf","list","Grenada",
    "The wartime return lists 4 officers and 441 other ranks. It covers the whole war and all battalions.",[src3,src4],[
      G("Cumulative recruitment",[
        {"kind":"inf","level":"co","short":"BW","title":"Grenada · volunteers","roll":[["Officers",4,"officer",1],["Other ranks",441,"rifle",3]],"note":"The return counts service across the regiment."}
      ])
    ],"1914–18","british");
  R("interwar",1921,"G","Grenada Volunteer Corps","inf","list","St George’s",
    "The volunteers enrolled for three years of island service. St George’s Rifle Club had 80 members with no military liability and is separate from the company.",[src1,src5],[
      G("Volunteers",[
        {"kind":"inf","level":"co","short":"V","title":"Infantry company","roll":[["Officers",5,"officer"],["Other ranks",100,"rifle"]],"note":"The authorised strength was 105.","companyRoll":true},
        "inf|list|R|Volunteer Reserve"
      ])
    ],"Early 1920s");
  R("interwar",1922,"P","Grenada Police Force","police","list","St George’s",
    "The police could be called up for military service. The chart separates headquarters personnel from the balance posted elsewhere at nine outstations.",[src6],[
      G("Police establishment",[
        {"kind":"police","level":"co","short":"P","title":"Police stations","roll":[["Officers at headquarters",1,"officer"],["Other ranks at headquarters",66,"crew"],["Outstations",44,"crew"]],"note":"The outstation total is the balance of authorised strength."}
      ],"police")
    ],"Early 1920s");
  R("world-war-ii",1942,"WI","Windward Islands Infantry Battalion","inf","list","Windward Islands",
    "The regional establishment covered Grenada, St Lucia, St Vincent and Dominica. It authorised 644 personnel. Each rifle company had 34 at headquarters, including ten machine gunners, and three platoons of 39. This is one shared battalion across the islands.",[src7,src8],[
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
    "The federal recruiting plan included Grenada. The initial target was one infantry battalion recruited across the federation. This shared establishment appears on each participating island’s page. The recruiting notice gives no separate island allocation.",[src9,src10],[
      G("Federal recruiting target",[
        "inf|bn|1|West India Regiment · first battalion|Illustrative companies for the planned federal battalion"
      ])
    ],"January 1959 plan","federation");
  R("independence",1983,"PRA","People’s Revolutionary Army · actual strength","inf","list","Grenada",
    "The September return separates permanent members from the militia personnel then serving with the army. The mobile company moved by truck. The exploration company handled reconnaissance.",[src11,src12],[
      G("Field units",[
        {"kind":"mech","level":"co","short":"M","title":"Motorised company","roll":[["Permanent",91,"soldier"]],"note":"The company had 91 personnel present.","companyRoll":true},
        {"kind":"inf","level":"co","short":"L","title":"Mobile company","roll":[["Permanent",76,"soldier"],["Mobilised militia",70,"soldier"]],"note":"146 serving personnel.","companyRoll":true},
        {"kind":"recon","level":"co","short":"E","title":"Exploration company","roll":[["Permanent",12,"soldier"],["Mobilised militia",22,"soldier"]],"note":"34 serving personnel.","companyRoll":true},
        {"kind":"aa","level":"co","short":"AA","title":"Antiaircraft battery","roll":[["Permanent",45,"soldier"],["Mobilised militia",1,"soldier"]],"note":"46 serving personnel.","companyRoll":true}
      ]),
      G("Motorised company vehicles",[
        "mech|list|M|Eight BTR-60PB armoured personnel carriers",
        "recon|list|R|Two BRDM-2 scout cars"
      ],"mech"),
      G("General Staff elements",[
        "pioneer|list|S|Sappers platoon",
        "train|list|T|Transport platoon",
        "inf|list|G|Security platoon",
        "support|list|V|Service platoon",
        "aa|list|AA|Antiaircraft platoon",
        "signal|list|C|Communications platoon",
        "support|list|L|Logistics unit"
      ],"support")
    ],"21 September 1983");
  R("independence",1983,"PRM","People’s Revolutionary Militia · reserve battalions","inf","list","Grenada and Carriacou",
    "Regular cadres trained and mobilised the five light infantry battalions. St George’s had 448 authorised positions. Carriacou fielded roughly 150 of its 256 authorised personnel. The company breakdowns are illustrative.",[src11,src13],[
      G("Regional reserves",[
        "inf|bn|G|St George’s Battalion",
        "inf|bn|D|St David’s Battalion",
        "inf|bn|A|St Andrew’s Battalion",
        "inf|bn|P|St Patrick’s Battalion",
        {"kind":"inf","level":"co","short":"C","title":"Carriacou Battalion · reduced","roll":[["Approximate strength",150,"rifle"]],"note":"Carriacou Battalion · reduced"}
      ])
    ],"21 September 1983");
  R("reform",1987,"P","Royal Grenada Police Force","police","list","St George’s",
    "The rebuilt force trained recruits in stages. Selected recruits continued to specialist training for the Special Service Unit. Together the two elements numbered about 600.",[src14,src15],[
      G("Police and specialist personnel",[
        {"kind":"police","level":"co","short":"P","title":"Police","roll":[["Police",520,"crew",5]],"note":"Ordinary policing component."},
        {"kind":"police","level":"co","short":"S","title":"Special Service Unit","roll":[["SSU personnel",80,"soldier"]],"note":"One figure per member."}
      ],"police")
    ],"Late 1980s");

  R("interwar",1934,"V","Grenada Volunteer Corps · island defence","inf","list","Grenada",
    "The Windward Islands maintained local volunteers and police liable for military service. The police establishment of 203 covered all three islands.",
    [["League of Nations · 1937 Armaments Year-Book · Windward Islands · 1934 colonial returns","https://deriv.nls.uk/dcn23/1952/8738/195287389.23.pdf#page=189"]],[
      G("Volunteer establishment",[
        {"kind":"inf","level":"co","short":"V","title":"Grenada Volunteer Corps","roll":[["Officers",5,"officer"],["Other ranks",82,"rifle",1]],"note":"One infantry company armed with rifles and a Lewis gun.","companyRoll":true}
      ]),
      G("Local weapons",[
        "mg|list|L|Volunteer Corps|One Lewis gun",
        "police|list|P|Grenada Police Force|Rifles, one Lewis gun and one Maxim"
      ],"mg")
    ]);
  R("world-war-ii",1944,"CR","1st Caribbean Regiment · overseas battalion","inf","bn","Fort Eustis, Virginia → Italy → Egypt",
    "The Windward Islands draft joined volunteers from across the British Caribbean. The chart covers the shared overseas battalion. The sources give no separate Grenada company, and the rifle companies illustrate the period pattern.",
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
    "The 1st Battalion had a headquarters company and three other companies, with approximately 500 personnel. The federation proposed expanding to two battalions of 730 each. The federal recruiting scheme included Grenada. The sources give no island company or individual quota.",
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
  R("independence",1981,"PRAF","People’s Revolutionary Armed Forces","command","list","Grenada",
    "The new military command under Hudson Austin grouped the army and militia with police, coast guard and other services. The organisation chart records the January arrangement.",
    [["US Department of Defense · the military buildup, chapter IV","https://documents2.theblackvault.com/documents-5/dod/readingroom/10/153.pdf#page=23"]],[
      G("Land forces",[
        "inf|list|PRA|People’s Revolutionary Army",
        "inf|list|PRM|People’s Revolutionary Militia"
      ]),
      G("Other components",[
        "police|list|P|Grenada Police Service",
        "navy|list|CG|Coast Guard",
        "support|list|PS|Prison Service",
        "rescue|list|F|Fire Service",
        "inf|list|C|Cadet Corps"
      ],"support")
    ],"January 1981");
  R("reform",2000,"P","Royal Grenada Police Force · special services","police","list","Grenada",
    "The force had 650 members, including its paramilitary unit and coast guard. The balance of 540 covers all other duties.",
    [["US Department of State · Grenada, April 2000","https://1997-2001.state.gov/background_notes/grenada_0400_bgn.html"]],[
      G("Components",[
        {"kind":"police","level":"co","short":"P","title":"Other police personnel","roll":[["All ranks",540,"crew",5]],"note":"Force total less the two specialist units.","companyRoll":false},
        {"kind":"inf","level":"co","short":"S","title":"Special Services Unit","roll":[["All ranks",80,"rifle",1]],"note":"Paramilitary component.","companyRoll":false},
        {"kind":"navy","level":"co","short":"C","title":"Coast Guard","roll":[["All ranks",30,"soldier",1]],"note":"Police maritime component.","companyRoll":false}
      ],"police")
    ],"April 2000");
})();
