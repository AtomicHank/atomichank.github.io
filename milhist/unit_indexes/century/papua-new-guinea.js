"use strict";
(()=>{
  const {R,G}=window.Century;
  const photo=["Australian War Memorial · A Company at Namanula","https://www.awm.gov.au/collection/C358375"];
  const bio=["Australian War Memorial · Guy Owen Manning, E Company","https://www.awm.gov.au/collection/C2647844"];
  const kok=["US Army · Victory in Papua, Maroubra Force","https://history.army.mil/portals/143/Images/Publications/catalog/5-4.pdf#page=61"];
  const pir=["Australian War Memorial · Pacific Islands Regiment","https://www.awm.gov.au/collection/U56156"];
  const visit=["Australian War Memorial · 2nd Battalion visit","https://collection.awm.gov.au/C190746"];
  const reg=["Library of Congress · Papua New Guinea Defence Force","https://www.marines.mil/portals/1/Publications/Oceania%20Study_2.pdf?ver=2012-10-11-163252-860#page=68"];
  const ships=["Royal Australian Navy · Soundings 27, patrol boat handovers, table 1.1","https://seapower.navy.gov.au/sites/default/files/2023-02/Soundings_No_27.pdf#page=10"];
  const crew=["Navy League of Australia · Pacific patrol boat crew, 1987","https://navyleague.org.au/wp-content/uploads/2019/12/The-Navy-Vol_49_Part2-1987-Jul-and-Oct-1987.pdf#page=6"];
  const roll=(kind,short,title,rows,note)=>({kind,level:"co",short,title,roll:rows,note});
  const boat=(short,title)=>roll("navy",short,title,[["Patrol boat",1,"ship"],["Officers",3,"officer"],["Senior crew",2,"crew"],["Junior crew",9,"crew"]],"Design complement of fourteen.");
  R("service",1914,"1","Australian Naval and Military Expeditionary Force","inf","list","New Britain",
    "The expedition occupied German New Guinea. Australian War Memorial records identify A Company at the Namanula barracks and Lieutenant Guy Manning in E Company. These are selected elements of the expedition.",[photo,bio],[
      G("1st Battalion",["inf|co|A|A Company · Namanula",
        "inf|co|E|E Company · Guy Manning"])
    ],"1914 expedition","usaustralia");
  R("world-war-ii",1942,"MF","Maroubra Force","inf","list","Kokoda and the approaches to Buna",
    "The Australian 39th Battalion contributed its main body less one company. The Papuan Infantry Battalion provided local reconnaissance and fought near Awala on 23 July.",[kok,pir],[
      G("Maroubra Force",["inf|bn|39|39th Australian Infantry Battalion|One company detached||3",
        roll("inf","P","Papuan Infantry Battalion",[["Papuans",280,"rifle",2],["Other personnel",20,"rifle"]],"The official history counts 300 men.")])
    ],"July 1942");
  R("world-war-ii",1944,"PIR","Pacific Islands Regiment · formation","inf","reg","Papua and New Guinea",
    "The regiment combined three battalions in November. The Papuan battalion then numbered 700. Personnel transferred between the Papuan and New Guinea units as the latter formed.",[pir],[
      G("Pacific Islands Regiment",["inf|bn|P|Papuan Infantry Battalion",
        "inf|bn|1|1st New Guinea Infantry Battalion",
        "inf|bn|2|2nd New Guinea Infantry Battalion"])
    ],"November 1944");
  R("world-war-ii",1945,"PIR","Pacific Islands Regiment · deployments","inf","list","Bougainville, New Britain and Aitape–Wewak",
    "The two New Guinea battalions served on separate fronts. The third was forming when fighting ended and a fourth remained in planning.",[pir],[
      G("Deployed New Guinea battalions",["inf|bn|1|1st Battalion · Bougainville and New Britain",
        "inf|bn|2|2nd Battalion · Aitape–Wewak"]),
      G("Formation status",["inf|list|3|3rd Battalion · forming",
        "inf|list|4|4th Battalion · proposed"])
    ]);
  R("postwar",1951,"PIR","Pacific Islands Regiment · reactivation","inf","list","Papua and New Guinea",
    "Australia reformed the wartime regiment in 1951. The 1965 card records its later expansion.",[pir],[
      G("Regimental lineage",["inf|list|PIR|Pacific Islands Regiment"])
    ]);
  R("postwar",1965,"2","2nd Battalion · Pacific Islands Regiment","inf","list","Wewak and Vanimo",
    "The administrator inspected the battalion in Wewak, then visited one company at Vanimo. The diagram identifies this detachment separately from the rest of the battalion.",[visit],[
      G("2nd Battalion",["hq|list|HQ|Wewak",
        "inf|co|V|Vanimo company · letter for location"])
    ],"November 1965");
  R("independence",1984,"DF","Papua New Guinea Defence Force","command","list","Port Moresby, Wewak and Manus",
    "The total force numbered 3,775 in mid-1984. The land component included two light infantry battalions, signals, engineers and logistics. The maritime element had separate patrol and landing squadrons.",[reg],[
      G("Land component",["inf|bn|P|Infantry battalion · Port Moresby",
        "inf|bn|W|Infantry battalion · Wewak",
        "pioneer|bn|E|Engineer battalion",
        "signal|bn|S|Signals battalion",
        "train|list|L|Logistics units"]),
      G("Maritime component",["navy|list|P|Patrol squadron · Manus",
        "navy|list|L|Landing squadron · Port Moresby"],"navy")
    ],"Mid-1984");
  R("independence",1989,"PP","Pacific patrol boats","navy","list","Papua New Guinea",
    "Papua New Guinea received four vessels in the Australian programme’s first three years. The vessel silhouette is illustrative. The original design provided for fourteen crew members. Actual crewing could vary.",[ships,crew],[
      G("Defence Force · maritime component",[boat("1","Tarangau · May 1987"),
        boat("2","Dreger · October 1987"),
        boat("3","Seeadler · October 1988"),
        boat("4","Basilisk · July 1989")],"navy")
    ]);

  R("service",1911,"E","German New Guinea · Expedition Troop","police","list","German New Guinea",
    "District officers retained their own police detachments. The new Expedition Troop provided a mobile force they could call upon. Only the mobile contingent contributes to this strength.",
    [["Australian Institute of Criminology · history of the constabulary","https://www.aic.gov.au/sites/default/files/2020-07/crime-in-png-seminar.pdf#page=33"]],[
      G("German police",[roll("police","E","Expedition Troop",[["Personnel",125,"rifle"]],"125 men.")],"police"),
      G("Local forces",["police|list|D|District police detachments"],"police")
    ],"1911","de");
})();
