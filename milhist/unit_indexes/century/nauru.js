"use strict";
(()=>{
  const {R,G}=window.Century;
  const before=["Australian Catholic University · Nauru policing, 1927 report","https://acuresearchbank.acu.edu.au/server/api/core/bitstreams/a82e46ae-cc57-4c4e-8964-714907b79c5a/content#page=127"];
  const surr=["Australian War Memorial · occupation report, Nauru","https://s3-ap-southeast-2.amazonaws.com/awm-media/collection/RCDIG1023312/bundled/RCDIG1023312.pdf#page=68"];
  const trust=["United Nations · T/233, Nauru report for 1947–48","https://digitallibrary.un.org/record/3849119/files/T_233-EN.pdf#page=16"];
  const report=["United Nations · T/1312, 1956 police establishment","https://digitallibrary.un.org/record/3934643/files/T_1312-EN.pdf#page=12"];
  const meeting=["UN Trusteeship Council · reorganisation discussed on 26 June 1956","https://digitallibrary.un.org/record/4052850/files/T_PV.714-EN.pdf#page=47"];
  const ind=["US State Department · Nauru, security forces in 1999","https://www.refworld.org/reference/annualreport/usdos/2000/en/25171"];
  const roll=(kind,short,title,rows,note)=>({kind,level:"co",short,title,roll:rows,note});
  R("mandate",1927,"P","Police under the mandate","police","list","Nauru",
    "The annual report distinguished one European director from the constables. The police provided internal security under Australian administration.",[before],[
      G("Island police",[roll("police","P","Nauru Police Force",[["Director",1,"officer"],["Constables",34,"crew"]],"35 personnel.")],"police")
    ]);
  R("world-war-ii",1945,"67","Japanese garrison at surrender","marine","list","Nauru",
    "Captain Soeda Hisayuki commanded the two naval units under the Fourth Fleet at Truk. The Australian occupation report counted 2,681 combatants. The separate construction group comprised 1,054 people, including 541 Koreans.",[surr],[
      G("Japanese naval command",["navy|list|67|67th Naval Guard Unit",
        "marine|list|2|Yokosuka 2nd Naval Landing Party"],"marine"),
      G("Construction workforce",[roll("train","C","Five labour units combined",[["Construction personnel",1054,"crew",17]],"The report gives a single total for five groups of different sizes.")],"train")
    ],"September 1945","jp");
  R("recovery",1948,"P","Nauru constabulary · authorised posts","police","list","Nauru",
    "The administering authority recorded one director and 44 Nauruan members of the constabulary. The rank return includes six lance corporals.",[trust],[
      G("Police establishment",[roll("police","P","Constabulary by rank",[["Director",1,"officer"],["Sergeant major and sergeant",2,"crew"],["Corporals",2,"crew"],["Lance corporals",6,"crew"],["Constables",34,"crew"]],"45 authorised posts.")],"police")
    ],"June 1948");
  R("postwar",1956,"P","Reorganised police","police","list","Nauru",
    "The published annual report itemises 56 posts. The Trusteeship Council heard a figure of 55 during its June discussion. This chart follows the rank table in the annual report.",[report,meeting],[
      G("Police establishment",[roll("police","P","Constabulary by rank",[["Director and two inspectors",3,"officer"],["First-class sergeants",3,"crew"],["Second-class sergeants",5,"crew"],["Constables",45,"crew"]],"The senior staff included an inspector and a sub-inspector.")],"police")
    ],"June 1956");
  R("postwar",1999,"P","Police of the independent republic","police","list","Nauru",
    "The contemporary report records a civilian-controlled police force of fewer than 100 people. Nauru maintained no armed forces.",[ind],[
      G("Internal security",["police|list|P|Nauru Police Force · fewer than 100 personnel"],"police")
    ]);

  const navalHistory=["Naval Historical Society of Australia · wartime landings and garrisons","https://navyhistory.au/nauru-the-pleasant-isle/"];
  R("mandate",1914,"M","HMAS Melbourne · wireless station landing party","navy","list","Nauru",
    "The Australian cruiser sent an armed party ashore to take the wireless station. The sailors withdrew after disabling it. The permanent occupation followed in November.",[navalHistory],[
      G("Landing party",[roll("navy","M","HMAS Melbourne",[["Officers",4,"officer"],["Sailors",21,"rifle"]],"The landing party numbered 25.")],"navy")
    ],"September 1914","australia");
  R("world-war-ii",1941,"W","Wren Force · field artillery detachment","art","list","Nauru",
    "The 2/13th Field Regiment sent Wren Force after the German surface raids. A new Nauru Force relieved it in August. Heron Force served separately on Ocean Island.",[navalHistory],[
      G("2/13th Australian Field Regiment",[{kind:"art",level:"co",short:"W",title:"Wren Force · 18-pounders",pieces:2,note:"The account describes a detachment of about fifty. The gun crews are illustrative."}],"art")
    ],"February 1941","australia");
  R("recovery",1951,"P","Nauru Police · rank return","police","list","Nauru",
    "The regular establishment comprised a director and 45 Nauruan members. The chiefs also appointed seven special constables.",
    [["United Nations · Nauru administration report to June 1951, T/956, p. 11","https://digitallibrary.un.org/nanna/record/3853664/files/T_956-EN.pdf?registerDownload=1&version=1&withMetadata=0&withWatermark=0#page=13"]],[
      G("Police personnel",[roll("police","P","Regular police",[["Director",1,"officer"],["Sergeant-major and sergeants",3,"crew"],["Corporals and lance corporals",8,"crew"],["Constables",34,"crew"]],"46 regular posts."),
        roll("police","S","Special constables",[["Appointed by chiefs",7,"crew"]],"Seven additional constables.")],"police")
    ],"Year to 30 June 1951");
})();
