"use strict";
(()=>{
  const {R,G}=window.Century;
  const src1=["League of Nations · Armaments Year-Book, West Indian forces, p. 137","https://deriv.nls.uk/dcn23/1939/6472/193964723.23.pdf#page=141"];
  const src2=["Imperial War Museums · Seaford memorial, WMR 98722","https://memorials.iwm.org.uk/memorial/98722"];
  const src3=["Who’s Who in Jamaica 1919 · British West Indies Regiment recruiting return","https://www.jamaicanfamilysearch.com/Members/who19_02.htm"];
  const src4=["The Long, Long Trail · British West Indies Regiment","https://www.longlongtrail.co.uk/army/regiments-and-corps/the-british-infantry-regiments-of-1914-1918/british-west-indies-regiment/"];
  const src5=["League of Nations · Armaments Year-Book, West Indian forces, p. 138","https://deriv.nls.uk/dcn23/1939/6472/193964723.23.pdf#page=142"];
  const src6=["US Army · Guarding the United States and Its Outposts, chapter XIV","https://webdoc.sub.gwdg.de/ebook/p/2005/CMH_2/www.army.mil/cmh-pg/books/wwii/guard-us/ch14.htm"];
  const src7=["War Office · IX/343/1 and IX/342/1, Trinidad","https://vickersmg.blog/world-service/trinidad-and-tobago/"];
  const src8=["Official Gazette · re-formation and federal recruiting notice","https://ufdcimages.uflib.ufl.edu/UF/00/07/68/53/00138/UF00076853_00138.pdf#page=5"];
  const src9=["Soldier · A Regiment Is Reborn, February 1959","https://soldier.army.mod.uk/media/0thp4gm1/february-1959-vol-14-no12.pdf#page=16"];
  const src10=["National Archives of Trinidad and Tobago · press release 116, 21 April 1962","https://www.natt.gov.tt/sites/default/files/images/Establishment%20of%20the%20Defence%20Force_Consolidated%20Govt%20Press%20Releases%20_April%20to%20September%201962Reduced.pdf#page=1"];
  const src11=["Library of Congress · Islands of the Commonwealth Caribbean, p. 250","https://tile.loc.gov/storage-services/master/frd/frdcstdy/is/islandsofcommonw00medi/islandsofcommonw00medi.pdf#page=284"];
  const src12=["Library of Congress · Islands of the Commonwealth Caribbean, p. 251","https://tile.loc.gov/storage-services/master/frd/frdcstdy/is/islandsofcommonw00medi/islandsofcommonw00medi.pdf#page=285"];
  const src13=["UN Security Council · S/1995/922, annex I","https://digitallibrary.un.org/record/190563/files/S_1995_922-EN.pdf#page=11"];

  R("world-war-i",1913,"L","Trinidad Light Horse · legal basis","inf","list","Trinidad",
    "The 1913 amendment continued the local volunteer system under the 1899 ordinance. The Commandant of Local Forces also served as Inspector-General of Constabulary.",[src1],[
      G("Local service",[
        "cav|list|H|Trinidad Light Horse",
        "inf|list|I|Trinidad Light Infantry"
      ])
    ]);
  R("world-war-i",1915,"1","1st Battalion · British West Indies Regiment","inf","bn","Seaford, Sussex",
    "The Seaford memorial identifies the recruiting territories for each company. The chart follows the companies linked to Trinidad and Tobago. Mixed companies also appear under their other recruiting territory.",[src2],[
      G("Companies at Seaford",[
        "inf|co|B|B Company · Trinidad and Tobago",
        "inf|co|C|C Company · Trinidad and St Vincent"
      ])
    ],"1915","british");
  R("world-war-i",1918,"BW","British West Indies Regiment · wartime intake","inf","list","Trinidad and Tobago",
    "The wartime return lists 40 officers and 1,438 other ranks. It covers the whole war and all battalions.",[src3,src4],[
      G("Cumulative recruitment",[
        {"kind":"inf","level":"co","short":"BW","title":"Trinidad and Tobago · volunteers","roll":[["Officers",40,"officer",1],["Other ranks · grouped",1430,"rifle",10],["Other ranks · remainder",8,"rifle"]],"note":"The return counts service across the regiment."}
      ])
    ],"1914–18","british");
  R("interwar",1921,"T","Trinidad volunteer forces","inf","list","Port of Spain and San Fernando",
    "Two light infantry battalions shared headquarters in Port of Spain. Two troops formed the Light Horse. The return groups personnel by arm, including the 16 men at St Joseph within the mounted total.",[src5,src1],[
      G("Volunteers",[
        {"kind":"cav","level":"co","short":"H","title":"Trinidad Light Horse","roll":[["Officers",7,"officer"],["Other ranks",61,"rifle"]],"note":"Two troops under headquarters at San Fernando."},
        {"kind":"inf","level":"co","short":"I","title":"Trinidad Light Infantry","roll":[["Officers",5,"officer"],["Other ranks",92,"rifle"]],"note":"Combined return of the two battalions."},
        {"kind":"inf","level":"co","short":"R","title":"Volunteer Reserve","roll":[["Officers",38,"officer"],["Other ranks",176,"rifle"]],"note":"Reserve detachments throughout Trinidad."}
      ])
    ],"31 December 1921");
  R("world-war-ii",1940,"O","Oilfield guards","inf","list","Trinidad",
    "The US Army estimated that about 200 local volunteers guarded the island’s oilfields in August.",[src6],[
      G("Volunteer guards",[
        {"kind":"inf","level":"co","short":"O","title":"Oilfield guards","roll":[["Estimated strength",200,"rifle",2]],"note":"This estimate covers the oilfield guard duty."}
      ])
    ],"August 1940");
  R("world-war-ii",1942,"T","Trinidad infantry battalion","inf","list","Trinidad",
    "The battalion had six rifle companies and a headquarters company with six Vickers guns. The independent company had a separate pair of guns. The weapon panels detail guns already included in those organisations.",[src7],[
      G("Battalion",[
        "hq|co|HQ|Headquarters company",
        {"kind":"mg","level":"co","short":"MG","title":"Vickers platoon · headquarters company","pieces":6},
        "inf|co|A|Rifle company A",
        "inf|co|B|Rifle company B",
        "inf|co|C|Rifle company C",
        "inf|co|D|Rifle company D",
        "inf|co|E|Rifle company E",
        "inf|co|F|Rifle company F"
      ]),
      G("Independent infantry",[
        "inf|co|I|Independent infantry company",
        {"kind":"mg","level":"co","short":"MG","title":"Company headquarters · Vickers section","pieces":2}
      ])
    ],"1 October 1942");
  R("transition",1959,"WI","West India Regiment · federal recruiting","inf","list","West Indies Federation",
    "The federal recruiting plan included Trinidad and Tobago. The initial target was one infantry battalion recruited across the federation. This shared establishment appears on each participating island’s page. The recruiting notice gives no separate island allocation.",[src8,src9],[
      G("Federal recruiting target",[
        "inf|bn|1|West India Regiment · first battalion|Illustrative companies for the planned federal battalion"
      ])
    ],"January 1959 plan","federation");
  R("independence",1962,"T","Trinidad and Tobago Regiment · founding plan","inf","list","Port of Spain",
    "The April plan for independence provided for a single battalion. Personnel transferring from the West India Regiment formed its intended nucleus. The coastguard was a separate arm.",[src10],[
      G("Regimental battalion",[
        "hq|co|HQ|Headquarters company",
        "inf|co|1|Regular company 1",
        "inf|co|2|Regular company 2",
        "inf|co|V1|Volunteer company 1",
        "inf|co|V2|Volunteer company 2",
        "support|list|B|Band"
      ]),
      G("Maritime element",[
        "support|list|C|Coastguard"
      ],"support")
    ],"1962 independence plan");
  R("independence",1986,"TT","Defence Force · three arms","inf","list","Trinidad and Tobago",
    "The study records about 1,500 personnel in the army, 580 in the Coast Guard and approximately 2,130 across the force. The three army battalions are shown with illustrative companies.",[src11,src12],[
      G("Army",[
        "inf|bn|1|Infantry battalion",
        "inf|bn|R|Reserve battalion",
        "support|bn|S|Support battalion"
      ]),
      G("Other arms",[
        "support|list|C|Coast Guard",
        "air|list|A|Air Force"
      ],"support")
    ]);
  R("regional",1995,"UN","United Nations Mission in Haiti","inf","list","Haiti",
    "The UN listed 57 personnel from Trinidad and Tobago. The count covers military personnel on the reporting date.",[src13],[
      G("National contribution",[
        {"kind":"inf","level":"co","short":"UN","title":"Trinidad and Tobago · UNMIH","roll":[["Infantry",55,"soldier"],["Force headquarters",2,"officer"]],"note":"One figure per member of the contingent."}
      ])
    ],"5 November 1995","un");

  R("interwar",1934,"V","Trinidad Volunteers · mounted and foot units","inf","list","Trinidad",
    "The commandant of the local forces also headed the constabulary. The table distinguishes the light infantry reserve from the separate Volunteer Reserve.",
    [["League of Nations · 1937 Armaments Year-Book · Trinidad and Tobago · 1934 colonial returns","https://deriv.nls.uk/dcn23/1952/8738/195287389.23.pdf#page=188"]],[
      G("Active elements",[
        {"kind":"cav","level":"co","short":"LH","title":"Trinidad Light Horse","roll":[["Officers",4,"officer"],["Other ranks",58,"rifle",1]],"note":"One mounted troop.","companyRoll":false},
        {"kind":"inf","level":"co","short":"LI","title":"Trinidad Light Infantry","roll":[["Officers",7,"officer"],["Other ranks",136,"rifle",1]],"note":"One infantry company.","companyRoll":true}
      ]),
      G("Reserve and police",[
        "inf|list|R|Reserve|48 officers",
        "inf|list|VR|Volunteer Reserve|203 all ranks",
        "police|list|P|Trinidad Constabulary|914 officers and constables"
      ],"support")
    ]);
  R("transition",1960,"WI","West India Regiment · federal battalion and depot","inf","bn","Harman Barracks, Kingston",
    "The 1st Battalion had a headquarters company and three other companies, with approximately 500 personnel. The federation proposed expanding to two battalions of 730 each. About 200 Trinidadians served in the regiment by September 1961.",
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
  R("regional",1994,"CAR","CARICOM Battalion · multinational force","inf","bn","Port-au-Prince, Haiti",
    "The United Nations account identifies 266 troops from four countries, including Trinidad and Tobago. The battalion guarded the port in October before the subsequent UN peacekeeping mission.",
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
