"use strict";
(()=>{
  const {R,G}=window.Century;
  const army=["Soldier · volunteers and the Gloucestershire Regiment","https://soldier.army.mod.uk/media/sxrhdeht/february-1976-vol-32-no2.pdf#page=17"];
  const west=["West India Committee · British Honduras in World War I","https://westindiacommittee.org/historyheritageculture/topics/caribbeansgreatwar/british-honduras/"];
  const press=["Amandala · embarkation of the two contingents","https://amandala.com.bz/news/growth-black-consciousness-belize-1914-1919/"];
  const home=["Jabiru Books · extracts from the history of the Volunteer Guard","https://jabirubooksbelize.com/campaigns/965725"];
  const woods=["British Honduran Forestry Unit · the first contingent","https://en.wikipedia.org/wiki/British_Honduran_Forestry_Unit"];
  const force=["Belize Defence Force · milestones","https://www.bdf.mil.bz/index.php/about"];
  const study=["Library of Congress · establishment in 1978","https://tile.loc.gov/storage-services/master/frd/frdcstdy/gu/guyanabelizecoun00merr_0/guyanabelizecoun00merr_0.pdf#page=334"];
  const regular=["Library of Congress · regular battalion and weapons","https://tile.loc.gov/storage-services/master/frd/frdcstdy/gu/guyanabelizecoun00merr_0/guyanabelizecoun00merr_0.pdf#page=336"];
  const reserves=["Library of Congress · reserve stations and air wing","https://tile.loc.gov/storage-services/master/frd/frdcstdy/gu/guyanabelizecoun00merr_0/guyanabelizecoun00merr_0.pdf#page=337"];
  const T=(short,title,n,scale=1,kind="inf",role="rifle",label="Personnel")=>({kind,level:"co",short,title,roll:[[label,n,role,scale]],note:label+" · "+n});
  const C=(k,s,t,n="")=>({kind:k,level:"co",short:s,title:t,note:n});

  R("volunteers",1915,"I","British West Indies Regiment · first contingent","inf","list","Belize City",
    "Lieutenant Furness led the first party of overseas volunteers. The count covers the party that sailed, before assignment to the regiment.",[west,press],[
      G("Embarkation",[{kind:"inf",level:"co",short:"I",title:"First contingent",roll:[["Officer",1,"officer"],["Other ranks",128,"rifle"]],note:"129 sailed from Belize City."}])
    ],"4 November 1915");
  R("volunteers",1916,"II","British West Indies Regiment · second contingent","inf","list","Belize City",
    "The second contingent sailed aboard Magdalena. At home the British Honduras Volunteers took the name Territorial Force that year.",[press,army],[
      G("Overseas service",[T("II","Second contingent",408,4,"inf","rifle","Embarked")]),
      G("At home",["inf|list|TF|British Honduras Territorial Force"])
    ],"15 July 1916");
  R("home",1942,"BH","British Honduras Battalion","inf","bn","British Honduras",
    "The Defence Force supplied the core of the battalion in the North Caribbean Force. Volunteers unable to transfer to regular service formed the Home Guard. The battalion’s company layout is illustrative.",[army,home],[
      G("North Caribbean Force",["inf|bn|BH|British Honduras Battalion"]),
      G("Local service",["inf|list|HG|British Honduras Home Guard"])
    ],"1942–43");
  R("home",1941,"F","British Honduran Forestry Unit","support","list","Scotland",
    "This civilian contingent worked in Scottish forests. The count covers the first arrivals across the camps at Traprain Law, Duns and Kirkpatrick Fleming.",[woods],[
      G("Forestry workers",[T("F","First contingent",500,5,"support","crew","Workers")],"support")
    ],"September 1941");
  R("guard",1976,"1","Gloucestershire Regiment · Belize tour","inf","bn","Belize City",
    "The visiting British battalion helped the Belize Volunteer Guard with training. The British regimental sergeant major and three senior NCOs attended drill sessions at the militia hall.",[army],[
      G("British garrison",["inf|bn|1|1st Battalion, Gloucestershire Regiment"]),
      G("Training party",[{kind:"support",level:"co",short:"T",title:"Militia hall instructors",roll:[["Regimental sergeant major",1,"officer"],["Senior NCOs",3,"rifle"]],note:"Instruction at the twice-weekly drill sessions."}],"support")
    ],"February 1976","british");
  const rifle=n=>Array.from({length:n},(_,i)=>C("inf",String(i+1),"Rifle company "+(i+1)));
  R("formation",1978,"BDF","Belize Defence Force · first establishment","inf","list","Belize",
    "The Volunteer Guard and the Police Special Defence Force supplied personnel to the new force. The company numbers here distinguish the rifle companies within each component.",[study,force],[
      G("Regular force",[C("hq","HQ","Headquarters Company"),...rifle(1),C("support","T","Training Company")]),
      G("Volunteer force",[...rifle(3),"support|list|B|Volunteer band"])
    ],"1 January 1978");
  R("independence",1982,"BDF","Belize Defence Force · expansion","inf","list","Belize",
    "The force added a second regular rifle company in 1982. The two small air and maritime wings followed in 1984.",[study],[
      G("Regular rifle companies",rifle(2))
    ]);
  R("independence",1991,"BDF","Belize Defence Force · regulars and reserves","inf","list","Ladyville and district stations",
    "About 700 personnel served full time across the force. The support company handled administration, supply and training. Station names identify the three reserve companies.",[study,regular,reserves],[
      G("Light infantry battalion",[...rifle(3),C("support","S","Support Company")]),
      G("Volunteer reserve",[C("inf","C","Corozal company"),C("inf","B","Belize City company"),C("inf","D","Dangriga company")]),
      G("Other arms",[T("A","Air Wing",15,1,"air","crew"),"support|list|M|Maritime arm"],"support")
    ]);

  R("formation",1980,"GR","British garrison · Gurkha tour","inf","bn","Belize",
    "Two British battalions served tours of about six months. The Sirmoor account identifies 1/2 GR from Church Crookham and records a plan to keep one rifle company in the south on extended duty during the reduction. Battalion charts illustrate normal organisation.",
    [["The Sirmooree · the 1980 Belize deployment","https://pub.2ndgoorkhas.com/digitalPubs/Sirmooree78/files/assets/common/downloads/publication.pdf?uni=fa6d690c5a6dd8927065bbfdf2765f72#page=46"]],[
      G("Garrison battalion identified",[
        "inf|bn|1/2|1st Battalion, 2nd King Edward VII’s Own Gurkha Rifles"
      ]),
      G("Southern commitment during reduction",[
        "inf|co|S|Rifle company · extended tour|A detached duty within the garrison."
      ])
    ],"1980","british");

  R("guard",1975,"33","Belize border crisis · British air reinforcement","air","command","Belize",
    "Britain reinforced the army garrison in November as Guatemalan troops gathered on the border. RAF transport aircraft delivered a helicopter detachment from No. 33 Squadron.",
    [["Royal Air Force Museum · Belize, 1975","https://www.rafmuseum.org.uk/research/research-enquiries/history-of-aviation-timeline/british-military-aviation/1975-2/"],
     ["United Nations special committee · Belize garrison, 1975","https://digitallibrary.un.org/nanna/record/704595/files/A_31_23_Rev-1%5EVol-I%5E-EN.pdf?registerDownload=1&version=1&withMetadata=0&withWatermark=0#page=163"]],[
      G("Reinforcement package",[
        "inf|list|G|British Army · reinforced garrison",
        {"kind":"air","level":"co","short":"33","title":"No. 33 Squadron RAF · detachment","roll":[["Puma HC1 helicopters",3,"helicopter"]],"note":"Three Pumas arrived by Short Belfast transport.","companyRoll":false},
        "air|list|AT|Short Belfast · transport lift"
      ],"air")
    ],"November 1975","british");
})();
