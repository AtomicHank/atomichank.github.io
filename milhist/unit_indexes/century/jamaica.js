"use strict";
(()=>{
  const {R,G}=window.Century;
  const src1=["League of Nations · Armaments Year-Book, West Indian forces, p. 132","https://deriv.nls.uk/dcn23/1939/6472/193964723.23.pdf#page=136"];
  const src2=["Who’s Who in Jamaica 1919 · British West Indies Regiment recruiting return","https://www.jamaicanfamilysearch.com/Members/who19_02.htm"];
  const src3=["The Long, Long Trail · British West Indies Regiment","https://www.longlongtrail.co.uk/army/regiments-and-corps/the-british-infantry-regiments-of-1914-1918/british-west-indies-regiment/"];
  const src4=["League of Nations · Armaments Year-Book, West Indian forces, p. 133","https://deriv.nls.uk/dcn23/1939/6472/193964723.23.pdf#page=137"];
  const src5=["US Army · Guarding the United States and Its Outposts, chapter XIV","https://webdoc.sub.gwdg.de/ebook/p/2005/CMH_2/www.army.mil/cmh-pg/books/wwii/guard-us/ch14.htm"];
  const src6=["Jamaica Defence Force · Origins","https://www.jdfweb.com/origins/"];
  const src7=["Official Gazette · re-formation and federal recruiting notice","https://ufdcimages.uflib.ufl.edu/UF/00/07/68/53/00138/UF00076853_00138.pdf#page=5"];
  const src8=["Soldier · A Regiment Is Reborn, February 1959","https://soldier.army.mod.uk/media/0thp4gm1/february-1959-vol-14-no12.pdf#page=16"];
  const src9=["Library of Congress · Islands of the Commonwealth Caribbean, p. 144","https://tile.loc.gov/storage-services/master/frd/frdcstdy/is/islandsofcommonw00medi/islandsofcommonw00medi.pdf#page=178"];
  const src10=["UN Security Council · S/1995/922, annex I","https://digitallibrary.un.org/record/190563/files/S_1995_922-EN.pdf#page=11"];

  R("world-war-i",1906,"L","Jamaica Militia Infantry · disbandment","inf","list","Kingston",
    "The infantry disbanded in 1906. Some former members organised the St Andrew Rifle Corps while the militia artillery retained the coast defence role.",[src1,src2],[
      G("Local service",[
        "inf|list|I|Jamaica Militia Infantry · disbanded",
        "art|list|A|Jamaica Militia Artillery",
        "inf|list|R|St Andrew Rifle Corps · unofficial successor"
      ])
    ]);
  R("world-war-i",1918,"BW","British West Indies Regiment · wartime intake","inf","list","Jamaica",
    "The wartime return lists 303 officers and 9,977 other ranks. It covers the whole war and all battalions.",[src2,src3],[
      G("Cumulative recruitment",[
        {"kind":"inf","level":"co","short":"BW","title":"Jamaica · volunteers","roll":[["Officers",303,"officer",3],["Other ranks · grouped",9900,"rifle",100],["Other ranks · remainder",77,"rifle"]],"note":"The return counts service across the regiment."}
      ])
    ],"1914–18","british");
  R("interwar",1922,"J","Jamaica Local Forces","inf","list","Kingston and St Ann",
    "The artillery company reinforced the regular coastal garrison on mobilisation. The scouts retained one mounted troop. The first two panels show authorised posts and the third records the troop’s strength.",[src1,src4],[
      G("Kingston",[
        {"kind":"art","level":"co","short":"A","title":"Jamaica Militia Artillery","roll":[["Permanent officers",2,"officer"],["Permanent other ranks",3,"crew"],["Militia officers",4,"officer"],["Militia other ranks",100,"crew"]],"note":"Coast defence company.","companyRoll":true},
        {"kind":"inf","level":"co","short":"K","title":"Kingston Infantry Volunteers","roll":[["Officers",6,"officer"],["Other ranks",200,"rifle",2]],"note":"One volunteer company.","companyRoll":true}
      ]),
      G("St Ann",[
        {"kind":"cav","level":"co","short":"S","title":"Jamaica Corps of Scouts","roll":[["Officers",4,"officer"],["Other ranks",27,"rifle"]],"note":"Mounted troop strength."}
      ],"cav")
    ],"Early 1920s");
  R("world-war-ii",1940,"K","Kingston harbour defences","inf","list","Kingston",
    "A Canadian infantry battalion of about 680 men held Kingston in August. Local troops manned four coastal guns. These were separate elements of the garrison.",[src5],[
      G("Harbour defence",[
        "inf|bn|C|Canadian infantry battalion|Approximately 680 men",
        {"kind":"art","level":"co","short":"K","title":"Kingston harbour · four coastal guns","pieces":4}
      ])
    ],"August 1940");
  R("world-war-ii",1944,"J","The Jamaica Battalion","inf","list","Jamaica",
    "The Kingston Infantry Volunteers took the title Jamaica Infantry Volunteers in 1939. In 1944 the unit became the Jamaica Battalion. The company breakdown illustrates a wartime battalion.",[src6],[
      G("Volunteer infantry",[
        "inf|bn|J|Jamaica Battalion"
      ])
    ]);
  R("transition",1959,"WI","West India Regiment · federal recruiting","inf","list","West Indies Federation",
    "Qualifying Jamaica Regiment personnel could join directly. The initial target was one infantry battalion recruited across the federation. This shared establishment appears on each participating island’s page. The recruiting notice gives no separate island allocation.",[src7,src8],[
      G("Federal recruiting target",[
        "inf|bn|1|West India Regiment · first battalion|Illustrative companies for the planned federal battalion"
      ])
    ],"January 1959 plan","federation");
  R("independence",1962,"JDF","Jamaica Defence Force · initial organisation","inf","list","Up Park Camp, Kingston",
    "The force combined two regular units and the Jamaica National Reserve. The Jamaica Military Band joined at independence. The engineer unit, air wing and sea squadron followed in 1963.",[src6],[
      G("Regular infantry",[
        "inf|bn|1|1st Battalion · Jamaica Regiment"
      ]),
      G("Jamaica National Reserve",[
        "inf|bn|3|3rd Battalion · Jamaica Regiment"
      ]),
      G("Staff and Services",[
        "hq|list|HQ|Force Headquarters",
        "support|list|GA|Garrison Administrative Unit",
        "train|list|S|Jamaica Military Stores Depot",
        "support|list|W|Jamaica Military Workshop",
        "support|list|E|Military Estates Office",
        "support|list|P|Military Pay and Records Office",
        "support|list|B|Jamaica Military Band"
      ],"support")
    ],"August 1962");
  R("independence",1986,"JDF","Jamaica Regiment and support troops","inf","list","Kingston and Newcastle",
    "The regular ground element included the 1st Battalion and a support and service battalion. The National Reserve counted 1,030 members with air and coastal support. The company diagrams are illustrative.",[src9],[
      G("Ground forces",[
        "inf|bn|1|1st Battalion · Jamaica Regiment",
        "support|bn|S|Support and service battalion",
        "inf|bn|3|3rd Battalion · Jamaica Regiment, National Reserve"
      ]),
      G("Supporting elements",[
        "pioneer|list|E|Engineer unit",
        "air|list|A|Air Wing",
        "support|list|C|Coast Guard"
      ],"support")
    ]);
  R("regional",1995,"UN","United Nations Mission in Haiti","inf","list","Haiti",
    "The UN listed 55 personnel from Jamaica. The count covers military personnel on the reporting date.",[src10],[
      G("National contribution",[
        {"kind":"inf","level":"co","short":"UN","title":"Jamaica · UNMIH","roll":[["Infantry",54,"soldier"],["Force headquarters",1,"officer"]],"note":"One figure per member of the contingent."}
      ])
    ],"5 November 1995","un");

  R("interwar",1934,"J","Jamaica · militia and volunteers","inf","list","Jamaica",
    "One heavy battery, a small engineer corps and the Kingston volunteers made up the local military forces. The constabulary could mobilise in the event of invasion.",
    [["League of Nations · 1937 Armaments Year-Book · Jamaica · 1934 colonial returns","https://deriv.nls.uk/dcn23/1952/8738/195287389.23.pdf#page=187"]],[
      G("Local forces",[
        {"kind":"heavy","level":"co","short":"A","title":"Jamaica Militia Artillery","roll":[["All ranks",113,"soldier",1]],"note":"One heavy battery for service in Jamaica.","companyRoll":true},
        {"kind":"pioneer","level":"co","short":"E","title":"Jamaica Engineer Corps","roll":[["All ranks",35,"soldier",1]],"note":"Authorised strength of the volunteer corps.","companyRoll":false},
        {"kind":"inf","level":"co","short":"K","title":"Kingston Infantry Volunteers","roll":[["Officers",7,"officer"],["Other ranks",200,"rifle",1]],"note":"One infantry company and one machine-gun platoon.","companyRoll":false}
      ]),
      G("Constabulary",[
        "police|list|P|Jamaica Constabulary|1,106 authorised posts"
      ],"police")
    ]);
  R("transition",1960,"WI","West India Regiment · federal battalion and depot","inf","bn","Harman Barracks, Kingston",
    "The 1st Battalion had a headquarters company and three other companies, with approximately 500 personnel. The federation proposed expanding to two battalions of 730 each. About half of the 1st Battalion’s initial complement came from Jamaica.",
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
    "The United Nations account identifies 266 troops from four countries, including Jamaica. The battalion guarded the port in October before the subsequent UN peacekeeping mission.",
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
