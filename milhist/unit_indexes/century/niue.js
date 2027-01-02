"use strict";
(()=>{
  const {R,G}=window.Century;
  const law=["New Zealand Parliament · Niue police rules, 1905 report","https://paperspast.natlib.govt.nz/imageserver/parliamentary/P29pZD1BSkhSMTkwNS1JLjIuMS4yLjYmZ2V0cGRmPXRydWU%3D#page=16"];
  const war=["NZ History · Niueans and Cook Islanders","https://nzhistory.govt.nz/war/pacific-islanders-nzef/niueans"];
  const look=["New Zealand Defence Force · local coastwatchers","https://www.nzdf.mil.nz/assets/Uploads/DocumentLibrary/National-Commemoration-of-the-Coastwatchers-final.pdf#page=11"];
  const rep=["New Zealand Parliament · Niue, 1946 report","https://paperspast.natlib.govt.nz/parliamentary/AJHR1946-I.2.1.2.4"];
  const later=["New Zealand Parliament · Niue, 1949 report","https://paperspast.natlib.govt.nz/parliamentary/AJHR1949-I.2.1.2.4"];
  const security=["CIA World Factbook · Niue, 1991","https://www.thefactbook.org/niue/1991"];
  const gov=["NZ History · Niue achieves self-government","https://nzhistory.govt.nz/niue-achieves-self-government"];
  const roll=(kind,short,title,rows,note)=>({kind,level:"co",short,title,roll:rows,note});
  R("village",1905,"P","Village constables · authorised posts","police","list","Alofi and ten villages",
    "The council appointed constables with the Resident Commissioner’s approval. They reported offences to magistrates and summoned witnesses.",[law],[
      G("Police establishment",[roll("police","P","Village police",[["Alofi",2,"crew"],["Other villages",10,"crew"]],"One post in each of the ten other villages.")],"police")
    ]);
  R("service",1915,"N","Niuean contingent","inf","list","Niue to Auckland",
    "Māui Pōmare returned to Auckland with 150 men. The contingent trained with volunteers from the Cook Islands. Illness later forced the Niueans’ withdrawal from France.",[war],[
      G("Volunteers",[roll("inf","N","Niuean contingent",[["Volunteers",150,"rifle",1]],"150 personnel.")])
    ],"October 1915","nz");
  R("world-war-ii",1941,"CW","Local coastwatching plan","signal","list","Three island lookout posts",
    "The Resident Commissioner employed local observers. The early 1941 plan allowed nine people across the three posts. The surviving account does not give the allocation at each site.",[look],[
      G("Local observation network",[roll("signal","CW","Three lookout posts combined",[["Planned staff",9,"crew"]],"The figures represent the staffing plan.")],"signal")
    ]);
  R("postwar",1946,"P","Police and village liaison","police","list","Niue",
    "Each village had a constable who also kept residents in contact with the administration.",[rep],[
      G("Police establishment",[roll("police","P","Island police",[["Officer in charge",1,"officer"],["Sergeant",1,"crew"],["Village constables",12,"crew"]],"Fourteen posts across the island.")],"police")
    ],"31 March 1946");
  R("postwar",1949,"P","Niuean command of the police","police","list","Alofi and village posts",
    "The previous officer left in December 1948. A Niuean sergeant commanded the force from Alofi while the post remained vacant.",[later],[
      G("Local command",[roll("police","P","Island police",[["Alofi sergeant",1,"officer"],["Alofi constable",1,"crew"],["Other village constables",11,"crew"]],"Thirteen personnel served in the island force.")],"police")
    ],"31 March 1949");
  R("postwar",1991,"P","Security under free association","police","list","Niue",
    "In 1974 Niue became self-governing in free association with New Zealand. The 1991 directory identifies the police as the local force and assigns external defence to New Zealand.",[security,gov],[
      G("Responsibilities",["police|list|P|Niue Police Force",
        "command|list|NZ|External defence · New Zealand"],"police")
    ]);

  R("world-war-ii",1943,"R","Niuean coastwatchers · Raoul Island","signal","list","Kermadec Islands",
    "Seven Niueans travelled to Raoul Island for coastwatching duties. This party served overseas, separate from the local observation plan on Niue.",
    [["Niue · recognition of the Raoul Island party","https://pmn.co.nz/read/pacific-region/honouring-niue-s-forgotten-heroes"]],[G("Overseas party",[
      roll("signal","R","Niuean coastwatchers",[["Niuean personnel",7,"crew"]],"Seven personnel.")
    ],"signal")],"August 1943","nz");

  R("service",1916,"P","Niuean contingent · Pioneer Battalion","pioneer","list","Northern France",
    "After training at Ismailia, the Niueans went to France in April alongside men from the Cook Islands. They dug trenches when the battalion reached the front in May. By late May illness had put 82 percent of the Niueans in hospital, prompting their withdrawal.",
    [["NZ History · Pacific Islanders on the Western Front","https://nzhistory.govt.nz/war/pacific-islanders-nzef/niueans"]],[
      G("New Zealand Pioneer Battalion",["pioneer|list|N|Niuean personnel · field works"],"pioneer","bn","P")
    ],"May 1916","nz");

  R("village",1902,"P","Village police · first council establishment","police","list","Eleven villages",
    "The council provided one policeman for each village, subject to approval by the government resident agent. The later rules added a second post at Alofi.",
    [["New Zealand parliamentary papers · Pacific Islands, Niue council rules in the 1902 return","https://paperspast.natlib.govt.nz/parliamentary/AJHR1902-I.2.1.2.6/2"]],[
      G("Council police",[roll("police","P","Village establishment",[["Village posts",11,"crew"]],"One per village.")],"police")
    ],"1902 report");
})();
