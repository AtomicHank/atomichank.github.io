"use strict";
(()=>{
  const {R,G}=window.Century;
  const src1=["League of Nations · Armaments Year-Book, West Indian forces, p. 123","https://deriv.nls.uk/dcn23/1939/6472/193964723.23.pdf#page=127"];
  const src2=["Barbados Defence Force · lineage of the Barbados Regiment","https://bdfbarbados.com/archive/barbados-regiment-celebrates-70/"];
  const src3=["Imperial War Museums · Seaford memorial, WMR 98722","https://memorials.iwm.org.uk/memorial/98722"];
  const src4=["Who’s Who in Jamaica 1919 · British West Indies Regiment recruiting return","https://www.jamaicanfamilysearch.com/Members/who19_02.htm"];
  const src5=["The Long, Long Trail · British West Indies Regiment","https://www.longlongtrail.co.uk/army/regiments-and-corps/the-british-infantry-regiments-of-1914-1918/british-west-indies-regiment/"];
  const src6=["War Office · IX/332/1, Infantry Battalion, Barbados","https://vickersmg.blog/world-service/barbados/"];
  const src7=["Barbados Defence Force · Barbados Regiment celebrates 70","https://bdfbarbados.com/archive/barbados-regiment-celebrates-70/"];
  const src8=["Official Gazette · re-formation and federal recruiting notice","https://ufdcimages.uflib.ufl.edu/UF/00/07/68/53/00138/UF00076853_00138.pdf#page=5"];
  const src9=["Soldier · A Regiment Is Reborn, February 1959","https://soldier.army.mod.uk/media/0thp4gm1/february-1959-vol-14-no12.pdf#page=16"];
  const src10=["Barbados Defence Force · statutory components","https://bdfbarbados.com/about-us"];
  const src11=["Barbados Defence Force · regimental history","https://bdfbarbados.com/archive/barbados-regiment-celebrates-70/"];
  const src12=["Library of Congress · Islands of the Commonwealth Caribbean, p. 423","https://tile.loc.gov/storage-services/master/frd/frdcstdy/is/islandsofcommonw00medi/islandsofcommonw00medi.pdf#page=457"];
  const src13=["Library of Congress · Islands of the Commonwealth Caribbean, p. 424","https://tile.loc.gov/storage-services/master/frd/frdcstdy/is/islandsofcommonw00medi/islandsofcommonw00medi.pdf#page=458"];
  const src14=["UN Security Council · S/1995/922, annex I","https://digitallibrary.un.org/record/190563/files/S_1995_922-EN.pdf#page=11"];

  R("world-war-i",1901,"L","Barbados Volunteer Force · legal basis","inf","list","Bridgetown",
    "The Volunteer Act laid the legal foundation for the Barbados Volunteer Force. The Defence Force dates the unit’s origins to 1902.",[src1,src2],[
      G("Local service",[
        "inf|list|V|Barbados Volunteer Force"
      ])
    ]);
  R("world-war-i",1915,"1","1st Battalion · British West Indies Regiment","inf","bn","Seaford, Sussex",
    "The Seaford memorial identifies the recruiting territories for each company. The chart follows the companies linked to Barbados. Mixed companies also appear under their other recruiting territory.",[src3],[
      G("Companies at Seaford",[
        "inf|co|D|D Company · Grenada and Barbados"
      ])
    ],"1915","british");
  R("world-war-i",1918,"BW","British West Indies Regiment · wartime intake","inf","list","Barbados",
    "The wartime return lists 20 officers and 811 other ranks. It covers the whole war and all battalions.",[src4,src5],[
      G("Cumulative recruitment",[
        {"kind":"inf","level":"co","short":"BW","title":"Barbados · volunteers","roll":[["Officers",20,"officer",1],["Other ranks · grouped",810,"rifle",10],["Other ranks · remainder",1,"rifle"]],"note":"The return counts service across the regiment."}
      ])
    ],"1914–18","british");
  R("interwar",1922,"BV","Barbados Volunteer Force","inf","list","Barbados",
    "The establishment provided for 24 officers and 301 other ranks. The mounted company faced disbandment in 1923 because of recruiting difficulties. The three infantry company letters distinguish the diagrams.",[src1],[
      G("Volunteers",[
        "inf|co|A|Infantry company A",
        "inf|co|B|Infantry company B",
        "inf|co|C|Infantry company C",
        "cav|co|M|Mounted infantry company",
        "mg|list|MG|Machine gun section",
        "support|list|B|Band"
      ])
    ],"Early 1920s");
  R("world-war-ii",1942,"B","Barbados infantry battalion","inf","bn","Barbados",
    "The October establishment called for a headquarters company with a four-gun Vickers platoon and three rifle companies. The separate weapons card details the guns included at headquarters.",[src6],[
      G("Battalion establishment",[
        "hq|co|HQ|Headquarters company",
        {"kind":"mg","level":"co","short":"MG","title":"Medium machine gun platoon · headquarters company","pieces":4},
        "inf|co|A|Rifle company A",
        "inf|co|B|Rifle company B",
        "inf|co|C|Rifle company C"
      ])
    ],"5 October 1942");
  R("transition",1948,"BR","Barbados Regiment · new designation","inf","list","Barbados",
    "The volunteer infantry took the name Barbados Regiment and received its first colours in 1953. No company breakdown accompanies the regimental history.",[src7],[
      G("Regimental lineage",[
        "inf|list|BV|Barbados Volunteer Force",
        "inf|list|BR|Barbados Regiment"
      ])
    ]);
  R("transition",1959,"WI","West India Regiment · federal recruiting","inf","list","West Indies Federation",
    "The federal recruiting plan included Barbados. The initial target was one infantry battalion recruited across the federation. This shared establishment appears on each participating island’s page. The recruiting notice gives no separate island allocation.",[src8,src9],[
      G("Federal recruiting target",[
        "inf|bn|1|West India Regiment · first battalion|Illustrative companies for the planned federal battalion"
      ])
    ],"January 1959 plan","federation");
  R("independence",1979,"B","Barbados Defence Force · formation","inf","list","Barbados",
    "The Act provided for regular, reserve and cadet elements. The Barbados Regiment supplied the ground component.",[src10,src11],[
      G("Land component",[
        "inf|list|B|Barbados Regiment · active and reserve personnel",
        "inf|list|C|Barbados Cadet Corps"
      ])
    ]);
  R("independence",1987,"B","Barbados Defence Force · regional role","inf","list","Barbados",
    "Published strength estimates ranged from 300 to 1,800. The regional study most often found an estimate of 500 across the three branches. The ground force also provided disaster assistance to neighbouring islands.",[src12,src13],[
      G("Force estimate",[
        {"kind":"inf","level":"co","short":"B","title":"Defence Force · estimate","roll":[["Estimated personnel",500,"soldier",5]],"note":"All branches combined."}
      ]),
      G("Arms",[
        "inf|list|R|Barbados Regiment",
        "support|list|C|Coast Guard",
        "air|list|A|Air branch"
      ])
    ]);
  R("regional",1995,"UN","United Nations Mission in Haiti","inf","list","Haiti",
    "The UN listed 27 personnel from Barbados. The count covers military personnel on the reporting date.",[src14],[
      G("National contribution",[
        {"kind":"inf","level":"co","short":"UN","title":"Barbados · UNMIH","roll":[["Infantry",27,"soldier"]],"note":"One figure per member of the contingent."}
      ])
    ],"5 November 1995","un");

  R("interwar",1934,"VF","Barbados Volunteer Force · local defence","inf","list","Barbados",
    "The three infantry companies carried rifles and Lewis guns. The Volunteer Reserve took men with at least three years of service. Totals are shown separately because the return gives no company strengths.",
    [["League of Nations · 1937 Armaments Year-Book · Barbados · 1934 colonial returns","https://deriv.nls.uk/dcn23/1952/8738/195287389.23.pdf#page=184"]],[
      G("Volunteer Force",[
        "inf|co|1|Infantry Company 1",
        "inf|co|2|Infantry Company 2",
        "inf|co|3|Infantry Company 3",
        "inf|list|R|Volunteer Reserve"
      ]),
      G("Authorised strengths",[
        {"kind":"inf","level":"co","short":"V","title":"Volunteer Force · all three companies","roll":[["Officers",20,"officer"],["Other ranks",236,"rifle",1]],"note":"Combined establishment. The three company charts illustrate the internal organisation.","companyRoll":false},
        {"kind":"police","level":"co","short":"P","title":"Barbados Police","roll":[["All ranks",412,"crew",2]],"note":"Mounted, foot and harbour police together.","companyRoll":false}
      ],"support")
    ]);
  R("world-war-ii",1944,"CR","1st Caribbean Regiment · overseas battalion","inf","bn","Fort Eustis, Virginia → Italy → Egypt",
    "The Barbados draft joined volunteers from across the British Caribbean. The chart covers the shared overseas battalion. The sources give no separate Barbados company, and the rifle companies illustrate the period pattern.",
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
  R("regional",1994,"CAR","CARICOM Battalion · multinational force","inf","bn","Port-au-Prince, Haiti",
    "The United Nations account identifies 266 troops from four countries, including Barbados. The battalion guarded the port in October before the subsequent UN peacekeeping mission.",
    [["United Nations · The United Nations and Haiti, 1990–1996","https://digitallibrary.un.org/nanna/record/230055/files/405970-EN.pdf?registerDownload=1&version=1&withMetadata=0&withWatermark=0#page=41"],
     ["UN Security Council · October 1994, S/1994/1208","https://digitallibrary.un.org/record/163830/files/S_1994_1208-EN.pdf#page=2"]],[
      G("Contributing countries",[
        "inf|list|JA|Jamaica",
        "inf|list|BB|Barbados",
        "inf|list|BZ|Belize",
        "inf|list|TT|Trinidad and Tobago"
      ]),
      G("Combined strength",[
        {"kind":"inf","level":"co","short":"C","title":"CARICOM Battalion","roll":[["All ranks",266,"rifle",2]],"note":"Combined strength. The source does not apportion personnel by country.","companyRoll":false}
      ])
    ],"October 1994");
})();
