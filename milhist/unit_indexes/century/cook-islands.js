"use strict";
(()=>{
  const {R,G}=window.Century;
  const nz=["NZ History · Niueans and Cook Islanders","https://nzhistory.govt.nz/war/pacific-islanders-nzef/niueans"];
  const nzco=["NZ History · Rarotongan Company","https://nzhistory.govt.nz/war/pacific-islanders-nzef/rarotongans"];
  const ar=["New Zealand Parliament · Cook Islands report for 1929","https://paperspast.natlib.govt.nz/parliamentary/AJHR1929-I.2.1.2.3?items_per_page=100&query=rough+on+rats&snippet=false&sort_by=bySE"];
  const ap=["New Zealand Parliament · Cook Islands report for 1931","https://paperspast.natlib.govt.nz/parliamentary/AJHR1931-I-II.2.1.2.1"];
  const ah=["NZ History · Aitutaki Home Guard","https://nzhistory.govt.nz/sites/default/files/documents/aitutaki-home-guard-ww2.pdf#page=1"];
  const hd=["Aitutaki WWII · Home Guard and its parades","https://www.aitutakiww2.com/aitutaki-home-guard"];
  const ships=["Sea Power Centre Australia · project handovers, table 1","https://seapower.navy.gov.au/sites/default/files/2023-02/Working_Paper_7.pdf#page=52"];
  const crew=["Navy League of Australia · Pacific patrol boat crew, 1987","https://navyleague.org.au/wp-content/uploads/2019/12/The-Navy-Vol_49_Part2-1987-Jul-and-Oct-1987.pdf#page=6"];
  const roll=(kind,short,title,rows,note)=>({kind,level:"co",short,title,roll:rows,note});
  const boat=(short,title)=>roll("navy",short,title,[["Patrol boat",1,"ship"],["Officers",3,"officer"],["Senior crew",2,"crew"],["Junior crew",9,"crew"]],"Design complement of fourteen.");
  R("service",1915,"1","First Cook Islands contingent","inf","list","Rarotonga to Wellington",
    "The first volunteers joined the Niuean contingent before training in New Zealand. Many of the men later served in France.",[nz,nzco],[
      G("Volunteers",[roll("inf","1","First Cook Islands contingent",[["Volunteers",45,"rifle",1]],"45 personnel.")])
    ],"October 1915","nz");
  R("service",1916,"2","Second Cook Islands contingent","inf","list","Rarotonga to Auckland",
    "Men from across the island group trained at Narrow Neck. In November they sailed for Suez with the 11th Māori Reinforcements.",[nzco],[
      G("Reinforcements",[roll("inf","2","Second Cook Islands contingent",[["Reinforcements",120,"rifle",1]],"120 personnel.")])
    ],"July 1916","nz");
  R("service",1918,"RC","Rarotongan Company","train","list","Sinai and Palestine",
    "The company landed supplies from surfboats and moved ammunition for British guns. In February, Cook Islanders serving with the Māori Pioneer Battalion in France received orders to join it.",[nzco],[
      G("New Zealand Expeditionary Force",["train|co|RC|Rarotongan Company",
        "train|list|RA|Royal Artillery · Eastern Force Ammunition Unit supported"],"train")
    ],"1918","nz");
  R("interwar",1929,"P","Rarotonga police","police","list","Rarotonga",
    "The inspector reported an establishment of eleven and recorded the long service of both sergeants.",[ar],[
      G("Island headquarters",[roll("police","P","Rarotonga establishment",[["Inspector",1,"officer"],["Senior sergeant and sergeant",2,"crew"],["Constables",8,"crew"]],"Eleven police personnel.")],"police")
    ]);
  R("interwar",1931,"OP","Outer island police posts","police","list","Southern and northern groups",
    "The annual report lists seven island detachments. The totals include one sergeant each on Mauke, Aitutaki and Mangaia. Rarotonga had a separate force.",[ap],[
      G("Island posts",[roll("police","S","Southern islands",[["Mauke",4,"crew"],["Atiu",4,"crew"],["Aitutaki",6,"crew"],["Mangaia",7,"crew"],["Mitiaro",3,"crew"]],"24 officers and constables."),
        roll("police","N","Northern islands",[["Penrhyn",4,"crew"],["Manihiki",5,"crew"]],"Nine constables.")],"police")
    ]);
  R("world-war-ii",1943,"HG","Aitutaki Home Guard","inf","list","Aitutaki",
    "New Zealand authorised a part-time company of 50 to 100 men under US operational control. Lieutenant R. S. Ridgley took command in June. The last parade took place in November.",[ah,hd],[
      G("Local defence",[roll("inf","HG","Home Guard company · lower establishment",[["Minimum authorised",50,"rifle"]],"The lower limit of the authorised range. Attendance varied.")])
    ],"5 February 1943");
  R("patrol",1989,"PP","Maritime patrol · Te Kukupa","police","list","Cook Islands",
    "Australia transferred Te Kukupa to the Cook Islands Police in March 1989. The vessel silhouette is illustrative. The original design provided for fourteen crew members. Actual crewing could vary.",[ships,crew],[
      G("Cook Islands Police",[boat("TK","Te Kukupa")],"police")
    ]);

  R("world-war-ii",1942,"8408","Force 8408 · Aitutaki base","command","list","Aitutaki",
    "An engineer advance party reached Aitutaki on 3 September. The main body arrived on 14 November. The chart illustrates the composite service company. The headquarters and aircraft personnel are separate.",
    [["US Army · Pacific theatre order of battle, Aitutaki","https://www.bataanlegacy.org/uploads/3/4/7/6/34760003/order_of_battle_of_the_united_states_army_ground_forces_in_world_war_ii_pacific_theater_of_operations.pdf#page=202"],["NARA holdings · Force 8408 composite service company","https://ndlsearch.ndl.go.jp/file/rnavi/occupation/WORmain/PacificTheater_2.pdf#page=669"]],[
      G("US Army Forces, Aitutaki",["hq|list|HQ|Headquarters detachment","train|co|S|Composite Service Company","pioneer|list|E|Engineer detachment","airforce|list|A|Air force elements"],"command")
    ],"November 1942","usww2");

  R("patrol",1949,"P","Cook Islands Police · island stations","police","list","Cook Islands",
    "The annual return counts 49 personnel across ten islands, including the chief officer, two senior sergeants, six sergeants and forty constables. The remaining members of New Zealand’s 1947 reinforcement are discussed separately in the report.",
    [["New Zealand parliamentary papers · Cook Islands report, 1949, p. 8","https://paperspast.natlib.govt.nz/imageserver/parliamentary/P29pZD1BSkhSMTk0OS1JLjIuMS4yLjQmZ2V0cGRmPXRydWU%3D#page=8"]],[
      G("Island stations",[
        ["R","Rarotonga",1,1,1,8],["A","Aitutaki",0,0,1,6],["M","Mangaia",0,0,1,5],
        ["AT","Atiu",0,0,1,5],["MK","Mauke",0,0,1,3],["MI","Mitiaro",0,0,1,2],
        ["MH","Manihiki",0,0,0,3],["RA","Rakahanga",0,1,0,2],["PE","Penrhyn",0,0,0,3],["PU","Pukapuka",0,0,0,3]
      ].map(([id,island,c,s,g,p])=>roll("police",id,island,[
        ["Chief officer",c,"officer"],["Senior sergeant",s,"officer"],["Sergeant",g,"officer"],["Constables",p,"rifle"]
      ].filter(row=>row[1]),(c+s+g+p)+" personnel.")),"police")
    ],"31 March 1949");
})();
