"use strict";
(()=>{
  const {R,G}=window.Century;
  const early=["United Nations · The question of Oman, A/5562, annex on the Sultan’s forces","https://digitallibrary.un.org/record/768891/files/A_5562-EN.pdf#page=23"];
  const smiley=["Scientia Militaria · Smiley’s command in April 1958","https://scientiamilitaria.journals.ac.za/pub/article/download/608/613/#page=10"];
  const expansion=["Arabian command · post-1970 expansion of the Sultan’s Armed Forces","https://www.tandfonline.com/doi/full/10.1080/09592318.2025.2558929"];
  const study=["Federal Research Division · Oman, national security","https://countrystudies.us/persian-gulf-states/102.htm"];
  const engineers=["Royal Engineers Journal · Military engineering in Oman","https://www.instre.org/wp-content/uploads/2018-August.pdf#page=39"];
  const gulf=["CSIS · The Forces Engaged, table 3.12","https://csis-website-prod.s3.amazonaws.com/s3fs-public/160628_GW-3_Forces_Engaged_10-1-94.pdf#page=73"];
  const detail=(short,title,n)=>({kind:"inf",level:"co",short,title,roll:[["Approximate strength",n,"rifle",5]],
    note:"Each figure represents five men. The source gives only the overall strength."});
  R("muscat",1921,"MI","Muscat Infantry","inf","list","Muscat",
    "The account submitted to the UN puts the early garrison at about 230 men. Its guards and escorts served in the capital. The recruits included men from Gwadar.",[early],[
      G("Garrison",[detail("MI","Muscat Infantry",230)])
    ],"c. 1921");
  R("muscat",1952,"BF","Batinah Force","inf","list","Sohar",
    "About 100 Arab recruits, most from the Batinah coast, formed the force at Sohar. British practice guided its training and organisation.",[early],[
      G("Coastal garrison",[detail("BF","Batinah Force",100)])
    ],"c. 1952");
  R("muscat",1953,"OFF","Oman Field Force","inf","list","Interior of Oman",
    "Contract officers led a force of about 300 men in support of oil exploration. Its duties took it into the interior while the Muscat Infantry guarded the capital.",[early],[
      G("Field troops",[detail("OFF","Oman Field Force",300)])
    ]);
  R("muscat",1955,"BF","Batinah Force · expansion","inf","list","Sohar",
    "By 1954–55 the force had doubled to about 200 men. It provided the nucleus of the Northern Frontier Regiment.",[early],[
      G("Coastal garrison",[detail("BF","Batinah Force",200)])
    ],"1954–55");
  R("muscat",1958,"SAF","Sultan’s Armed Forces · northern garrisons","inf","list","Beit al Falaj, Nizwa and Kamah",
    "When David Smiley took command, some 250 men of the Muscat Regiment covered guard duties. The Northern Frontier Regiment had about 450 men. The Izki company soon passed to the latter regiment.",[smiley],[
      G("Beit al Falaj",["hq|list|HQ|Force headquarters","inf|list|MR|Muscat Regiment","air|list|RAF|Two Pioneer aircraft|Liaison and casualty evacuation"],"hq"),
      G("Detachments",["inf|co|IZ|Izki company|Survivors of the Oman Regiment","inf|list|NFR|Northern Frontier Regiment|Headquarters at Nizwa","inf|co|KA|Kamah company|Northern Frontier Regiment",
        {kind:"heavy",level:"co",short:"AT",title:"Artillery Troop · Kamah",note:"The troop operated two 5.5-inch guns. The silhouettes show the gun positions.",roll:[["5.5-inch guns",2,"howitzer"]]}])
    ],"April 1958");
  R("dhofar",1963,"SAF","Sultan’s Armed Forces · regular units","inf","list","Muscat and Oman",
    "A contemporary report submitted to the UN names two infantry regiments and the gendarmerie. The regular regiments operated as single battalions.",[early,expansion],[
      G("Regular units",["inf|bn|MR|Muscat Regiment","inf|bn|NFR|Northern Frontier Regiment","inf|list|OG|Oman Gendarmerie"])
    ]);
  R("dhofar",1970,"JR","Jebel Regiment","inf","bn","Oman",
    "The Sultan expanded the regular army after the change of ruler. The Jebel Regiment was one of the new infantry battalions.",[expansion,["Jebel Regiment · formation and service","https://en.wikipedia.org/wiki/Jebel_Regiment"]],[
      G("New battalion",["inf|bn|JR|Jebel Regiment"])
    ],"October 1970");
  R("dhofar",1971,"F","First firqat units","inf","list","Dhofar",
    "The first six local units had a combined strength of about 450 by midyear. Their size and membership varied. The figure key covers all six together.",[expansion],[
      G("Local forces",[{kind:"inf",level:"co",short:"F",title:"Six firqat units",roll:[["Approximate combined strength",450,"soldier",10]],note:"Each figure represents ten men across the six units."}])
    ],"Mid-1971");
  R("dhofar",1975,"DB","Dhofar Brigade · Operation Dhrab","inf","brigade","Sherishitti caves",
    "The brigade plan called for a regular battalion and 40 men from two firqat. British Army Training Teams accompanied the local units. The strength shown for the two firqat applies only to this operation.",
    [["US Army Command and General Staff College · Firqat forces and Operation Dhrab","https://www.govinfo.gov/content/pkg/GOVPUB-D110-PURL-gpo85097/pdf/GOVPUB-D110-PURL-gpo85097.pdf#page=72"]],[
      G("Brigade plan",["inf|bn|SAF|Regular infantry battalion",
        {kind:"inf",level:"co",short:"F",title:"Tariq Bin Zeead and Southern Mahra detachments",note:"The plan gives only the combined strength of the two detachments.",roll:[["Firqat personnel assigned",40,"soldier"]]},
        "support|list|BT|British Army Training Teams"])
    ],"January 1975 · plan");
  R("dhofar",1975,"MR","Muscat Regiment · Sarfait","inf","bn","Sarfait and Capstan",
    "Engineers helped C Company reach its objective below Sarfait during the October operation. This roster follows the company and its engineering support.",[engineers],[
      G("Assault force",["inf|co|C|C Company, Muscat Regiment","pioneer|list|SFE|Sultan’s Forces Engineers"])
    ],"October 1975");
  R("modern",1991,"OM","Omani contingent · Desert Storm","motor","list","Joint Forces Command East",
    "The coalition order of battle identifies a motorised battalion on the coastal axis. The country study describes a larger reinforced brigade. Only the battalion appears here, without assuming a full brigade organisation.",[gulf,study],[
      G("Ground offensive",["motor|bn|OM|Omani motorised infantry battalion"],"motor")
    ],"February 1991");
  const units=(k,n,label)=>Array.from({length:n},(_,i)=>`${k}|bn|${i+1}|${label} ${i+1}`);
  const groupNote="The numbers distinguish units in the published totals. They do not represent official designations.";
  R("modern",1992,"ROLF","Royal Oman Land Forces · infantry","inf","list","Oman",
    ["The army had about 20,000 personnel. One divisional and two brigade headquarters could group the independent regiments for field service. Each regiment was battalion-sized. Baluchis staffed three of the eight infantry regiments.",groupNote],[study],[
      G("Field headquarters",["hq|list|D|Divisional headquarters","hq|list|B|Two brigade headquarters"],"hq"),
      G("Line infantry",units("inf",8,"Infantry regiment")),
      G("Specialised units",["airborne|bn|AB|Airborne regiment","inf|bn|IR|Infantry reconnaissance regiment|Three reconnaissance companies||3","recon|co|A|Independent reconnaissance company A","recon|co|B|Independent reconnaissance company B"]),
      G("Musandam Peninsula",["inf|co|MSF|Musandam Security Force|Local militia of rifle company strength"])
    ]);
  R("modern",1992,"AR","Royal Oman Land Forces · armour and reconnaissance","armor","list","Oman",
    ["The country study lists two armoured regiments and mentions both two and three tank squadrons. The tank diagram illustrates one squadron from the mixed fleet of M60A1s, M60A3s and Chieftains. The reconnaissance regiment had three squadrons with Scorpions and VBC-90s.",groupNote],[study],[
      G("Armoured regiments",["armor|list|1|Armoured regiment 1","armor|list|2|Armoured regiment 2","armor|co|T|M60 tank squadron · example"],"armor"),
      G("Armoured reconnaissance",["recon|bn|AR|Armoured reconnaissance regiment|Three armoured car squadrons||3"],"recon")
    ]);
  R("modern",1992,"CS","Royal Oman Land Forces · combat support","art","list","Oman",
    ["The air defence regiment had two batteries. The field engineers had three squadrons. Most field guns were towed.",groupNote],[study],[
      G("Field artillery",units("art",4,"Artillery regiment"),"art"),
      G("Air defence",["aa|bn|AD|Air defence regiment|Two batteries||2"],"aa"),
      G("Field engineers",["pioneer|bn|FE|Field engineer regiment|Three squadrons||3"],"pioneer")
    ]);
  R("modern",1992,"RGO","Royal household troops","guards","list","Oman",
    "About 4,500 men served in the Royal Guard brigade and 700 in two special forces regiments. Another 800 served in other household roles. The Guard trained alongside field forces.",[study],[
      G("Royal Guard",["guards|list|RGO|Royal Guard of Oman brigade","guards|bn|G|Guard battalion · illustrative organisation"],"guards"),
      G("Other household forces",["inf|list|SF|Two special forces regiments","support|list|S|Yacht and aircraft personnel"])
    ]);
  R("modern",1993,"TR","Armed forces training centre","inf","list","Near Muscat",
    "The training battalion received recruits for all services. Officer candidates continued their education at the Sultan Qabus Military College and Officers’ Training School.",[study],[
      G("Recruit training",["inf|bn|TR|Training battalion"]),
      G("Officer education",["hq|list|MC|Sultan Qabus Military College","hq|list|OT|Officers’ Training School"],"hq")
    ],"Early 1993");
})();
