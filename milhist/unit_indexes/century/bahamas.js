"use strict";
(()=>{
  const {R,G}=window.Century;
  const src1=["League of Nations · Armaments Year-Book, West Indian forces, p. 122","https://deriv.nls.uk/dcn23/1939/6472/193964723.23.pdf#page=126"];
  const src2=["Who’s Who in Jamaica 1919 · British West Indies Regiment recruiting return","https://www.jamaicanfamilysearch.com/Members/who19_02.htm"];
  const src3=["The Long, Long Trail · British West Indies Regiment","https://www.longlongtrail.co.uk/army/regiments-and-corps/the-british-infantry-regiments-of-1914-1918/british-west-indies-regiment/"];
  const src4=["C. P. Stacey · Six Years of War, chapter 5","https://www.canada.ca/content/dam/themes/defence/caf/militaryhistory/dhh/official/book-1955-army-ww2-1-en.pdf#page=207"];
  const src5=["History of the Bahamas · Canadian relief and rotation","https://www.allhistories.com/bahamas/timeline/1942-canadian-garrison-in-nassau"];
  const src6=["History of the Bahamas · Canadian garrison","https://www.allhistories.com/bahamas/timeline/1942-canadian-garrison-in-nassau"];
  const src7=["Royal Bahamas Police Force · 180 years of policing","https://www.royalbahamaspolice.org/~royalbah/history/index.php?history_id=11"];
  const src8=["Royal Bahamas Police Force · History of the Police Reserves","https://www.royalbahamaspolice.org/history/index.php?history_id=10"];
  const src9=["Library of Congress · Islands of the Commonwealth Caribbean, p. 559","https://tile.loc.gov/storage-services/master/frd/frdcstdy/is/islandsofcommonw00medi/islandsofcommonw00medi.pdf#page=593"];
  const src10=["UN Security Council · S/1995/922, annex I","https://digitallibrary.un.org/record/190563/files/S_1995_922-EN.pdf#page=11"];

  R("world-war-i",1909,"L","Bahamas Police Force · legal basis","police","list","Nassau",
    "The Police Act provided for a civil force. The police trained with rifles but the act gave no power to call them up for military service.",[src1],[
      G("Local service",[
        "police|list|P|Bahamas Police Force"
      ])
    ]);
  R("world-war-i",1918,"BW","British West Indies Regiment · wartime intake","inf","list","Bahamas",
    "The wartime return lists 2 officers and 439 other ranks. It covers the whole war and all battalions.",[src2,src3],[
      G("Cumulative recruitment",[
        {"kind":"inf","level":"co","short":"BW","title":"Bahamas · volunteers","roll":[["Officers",2,"officer",1],["Other ranks",439,"rifle",1]],"note":"The return counts service across the regiment."}
      ])
    ],"1914–18","british");
  R("interwar",1922,"P","Bahamas Police Force","police","list","Nassau",
    "The force had civil duties and no obligation to perform military service. It trained twice weekly and recruited many of its members in Barbados.",[src1],[
      G("Authorised establishment",[
        {"kind":"police","level":"co","short":"P","title":"Bahamas Police Force","roll":[["Officers",2,"officer"],["Other ranks",80,"crew"]],"note":"Police establishment under the 1909 act."}
      ],"police")
    ],"Early 1920s");
  R("world-war-ii",1942,"N","Nassau garrison · Canadian relief","inf","list","Nassau",
    "The British requested a Canadian company to relieve the infantry at Nassau. No. 33 Company arrived in June. The Union flag identifies the colony being defended.",[src4,src5],[
      G("Garrison",[
        "inf|co|33|No. 33 Company · Veterans Guard of Canada"
      ])
    ],"June 1942");
  R("world-war-ii",1943,"P","Pictou Highlanders · Nassau detachment","inf","list","Nassau",
    "A company of the Pictou Highlanders relieved the Veterans Guard in September. The Nova Scotia regiment continued to garrison Nassau until March 1946.",[src6],[
      G("Garrison",[
        "inf|co|P|Pictou Highlanders company"
      ])
    ],"September 1943");
  R("transition",1964,"P","Bahamas Police Force · first women recruits","police","list","New Providence",
    "The force recruited its first six women in November. The figure covers one intake.",[src7],[
      G("Recruits",[
        {"kind":"police","level":"co","short":"P","title":"First women recruits","roll":[["New officers",6,"crew"]],"note":"One figure per recruit."}
      ],"police")
    ],"November 1964");
  R("transition",1965,"R","Police Reserve · first intake","police","list","Police Headquarters",
    "The reserve history reports 59 volunteers. The general police history records 56. This diagram follows the account devoted to the reserve, which also records three months of training.",[src8,src7],[
      G("Recruits",[
        {"kind":"police","level":"co","short":"R","title":"First reserve intake","roll":[["Volunteers",59,"crew"]],"note":"The two accounts refer to the same intake."}
      ],"police")
    ],"August 1965");
  R("independence",1986,"RB","Royal Bahamas Defence Force","support","list","Coral Harbour",
    "The maritime force numbered 531. Three new 33-metre craft joined a patrol fleet that also included one 31-metre and five 18-metre vessels. Smaller boats worked in shallow water.",[src9],[
      G("Force strength",[
        {"kind":"support","level":"co","short":"RB","title":"Defence Force","roll":[["All ranks",531,"crew",3]],"note":"The total includes shore and afloat personnel."},
        "support|list|P|Patrol craft and shallow-water boats"
      ],"support")
    ]);
  R("regional",1995,"UN","United Nations Mission in Haiti","inf","list","Haiti",
    "The UN listed 37 personnel from Bahamas. The count covers military personnel on the reporting date.",[src10],[
      G("National contribution",[
        {"kind":"inf","level":"co","short":"UN","title":"Bahamas · UNMIH","roll":[["Infantry",37,"soldier"]],"note":"One figure per member of the contingent."}
      ])
    ],"5 November 1995","un");

  R("interwar",1934,"P","Bahamas Police Force · military liability","police","list","Bahamas",
    "The police formed the colony’s entire local defence establishment. Officers and other ranks trained with rifles. The six-year initial enlistment could be extended in five-year increments.",
    [["League of Nations · 1937 Armaments Year-Book · Bahamas · 1934 colonial returns","https://deriv.nls.uk/dcn23/1952/8738/195287389.23.pdf#page=183"]],[
      G("Police establishment",[
        {"kind":"police","level":"co","short":"P","title":"Bahamas Police","roll":[["All ranks",129,"crew",1]],"note":"All authorised ranks in the colony. No separate military force was maintained.","companyRoll":false}
      ],"police")
    ]);
  R("independence",1980,"F","HMBS Flamingo · patrol complement","navy","list","Southern Bahamas",
    "The patrol vessel carried 19 crew when it sank on 10 May. Four marines died in the attack.",
    [["Royal Bahamas Defence Force · Flamingo crew and memorial","https://rbdf.gov.bs/rbdf-holds-46th-annual-hmbs-flamingo-memorial-service-at-coral-harbour-base-and-wreath-laying-ceremony-at-the-cenotaph-in-the-garden-of-remembrance/"]],[
      G("Patrol crew",[
        {"kind":"navy","level":"co","short":"F","title":"HMBS Flamingo","roll":[["Survivors",15,"crew"],["Lost on patrol",4,"crew"]],"note":"The 19 crew members appear once each.","companyRoll":false}
      ],"navy")
    ],"10 May 1980");
  R("regional",1994,"HA","Royal Bahamas Defence Force · Haiti commitment","inf","list","Nassau",
    "The Bahamian government announced a 35-person contingent for non-combat work with the Caribbean force. This is the pledge announced in September.",
    [["Cayman Compass · 9 September 1994","https://www.caymancompass.com/1994/09/09/bahamas-join-caribbean-haiti-non-combat-force"],
     ["US Army · CARICOM planning conference","https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/kretchikw.pdf#page=76"]],[
      G("Planned contribution",[
        {"kind":"inf","level":"co","short":"B","title":"Bahamian contingent","roll":[["All ranks",35,"rifle",1]],"note":"Planned contribution to the multinational force.","companyRoll":false}
      ])
    ],"September 1994");
})();
