"use strict";
(()=>{
  const {R,G}=window.Century;
  const great=["Auckland Museum · David Tevita Loma and Tonga’s First World War volunteers","https://www.aucklandmuseum.com/war-memorial/online-cenotaph/features/david-tevita-loma"];
  const tdf=["Auckland Museum · Tongan Defence Force","https://www.aucklandmuseum.com/war-memorial/online-cenotaph/features/tongan-defence-force"];
  const tforce=["Auckland Museum · T Force","https://www.aucklandmuseum.com/war-memorial/online-cenotaph/popular-searches/t-force"];
  const med=["New Zealand official history · Medical Services, Tonga","https://www.22battalion.org.nz/publications/histories/medicalnz.pdf#page=184"];
  const pac=["O. A. Gillespie · The Pacific, Tonga garrison","https://www.22battalion.org.nz/publications/histories/pacific.pdf#page=486"];
  const profile=["USAID · Tonga country profile, defence service","https://pdf.usaid.gov/pdf_docs/PNAAW289.pdf#page=31"];
  const ships=["Sea Power Centre Australia · project handovers, table 1","https://seapower.navy.gov.au/sites/default/files/2023-02/Working_Paper_7.pdf#page=52"];
  const crew=["Navy League of Australia · Pacific patrol boat crew, 1987","https://navyleague.org.au/wp-content/uploads/2019/12/The-Navy-Vol_49_Part2-1987-Jul-and-Oct-1987.pdf#page=6"];
  const roll=(kind,short,title,rows,note)=>({kind,level:"co",short,title,roll:rows,note});
  const boat=(short,title)=>roll("navy",short,title,[["Patrol boat",1,"ship"],["Officers",3,"officer"],["Senior crew",2,"crew"],["Junior crew",9,"crew"]],"Design complement of fourteen.");
  R("service",1918,"V","Volunteers with Tongan connections","inf","list","Tonga and overseas",
    "Researcher Christine Liava’a identified 91 men born or resident in Tonga who served during the war. This cumulative roll covers separate enlistments across several forces.",[great,tdf],[
      G("Wartime volunteers",[roll("inf","V","Volunteers with Tongan connections",[["Wartime volunteers",91,"rifle",1]],"91 personnel.")])
    ],"1914–18");
  R("mobilisation",1939,"DF","First Defence Force intake","inf","list","Tongatapu",
    "The kingdom selected its first hundred volunteers within a week of the declaration of war. A further 150 followed.",[tdf],[
      G("First intake",[roll("inf","DF","First Defence Force intake",[["First intake",100,"rifle",1]],"100 personnel.")])
    ]);
  R("mobilisation",1941,"DF","Tongan Defence Force","inf","list","Tongatapu and outlying islands",
    "The force reached 800 in 1941. Its responsibilities included guarding Fuaʻamotu airfield and maintaining coastwatching stations.",[tdf],[
      G("Force strength",[roll("inf","DF","Tongan Defence Force",[["Force strength",800,"rifle",8]],"800 personnel, with each figure representing 8.")])
    ]);
  R("pacific",1942,"34","T Force · New Zealand reinforcement","inf","list","Tonga",
    "New Zealand sent the 34th Battalion from 8th Brigade in October. It reinforced the Tongan Defence Force and released US units for service elsewhere.",[tforce,med],[
      G("8th Brigade",["inf|bn|34|34th Battalion"])
    ],"October 1942","nz");
  R("pacific",1943,"T","Tongan party with Fiji guerrillas","recon","list","Solomon Islands",
    "A party under Masefield served with the Fiji guerrillas supporting US XIV Corps. This record covers the Tongan members of the party.",[pac],[
      G("Tongan personnel",[roll("recon","T","Tongan party with Fiji guerrillas",[["Tongan personnel",28,"rifle",1]],"28 personnel.")],"recon")
    ],"Solomons tour");
  R("pacific",1943,"BG","Tongan component · garrison reduction","inf","list","Tonga",
    "The brigade group contracted as the campaign moved north. The New Zealand account records 2,224 Tongans before the reduction and 1,554 afterwards. These are successive strengths.",[pac],[
      G("Tongan personnel",[roll("inf","A","Earlier establishment",[["Earlier strength",2224,"rifle",16]],"Each figure represents sixteen."),
        roll("inf","B","Reduced establishment",[["Reduced strength",1554,"rifle",14]],"Each figure represents fourteen.")])
    ],"Second half of 1943");
  R("postwar",1986,"DS","Tonga Defence Services","inf","list","Nukuʻalofa",
    "The 1986 disaster profile lists a headquarters platoon and a light infantry company within a 260-person service. A coastal element operated four patrol boats and a landing craft.",[profile],[
      G("Land component",["hq|list|HQ|Headquarters platoon",
        "inf|co|L|Light infantry company"]),
      G("Coastal unit",["navy|list|PB|Four patrol boats",
        "navy|list|LC|Landing craft"],"navy")
    ],"October 1986");
  R("patrol",1991,"PP","Patrol boat deliveries","navy","list","Tonga",
    "Three handovers between 1989 and 1991 equipped the kingdom’s patrol service. The vessel silhouette is illustrative. The original design provided for fourteen crew members. Actual crewing could vary.",[ships,crew],[
      G("Tonga Defence Services",[boat("1","Neiafu · October 1989"),
        boat("2","Pangai · June 1990"),
        boat("3","Savea · March 1991")],"navy")
    ]);

  R("service",1927,"RG","Tonga Royal Guards","guards","list","Tonga",
    "The government recruited an instructor for the guards who would also serve as chief police inspector. The newspaper’s count covers the standing guard only.",
    [["Wanganui Chronicle · Tonga’s Royal Guards, 14 September 1927","https://paperspast.natlib.govt.nz/newspapers/WC19270914.2.49"]],[
      G("Standing force",[roll("guards","RG","Royal Guards",[["Guards",30,"rifle"]],"Thirty guards.")],"guards")
    ],"September 1927");

  const oceania=["US Library of Congress · Oceania, Tonga’s defence services","https://www.marines.mil/Portals/1/Publications/Oceania%20Study_4.pdf#page=54"];
  R("postwar",1979,"DS","Tonga Defence Services · service strength","inf","list","Tonga",
    "The 225 members served across three branches. The published count combines those branches and excludes the civilian police.",[oceania],[
      G("All branches",[roll("inf","DS","Defence Services",[["Officers",17,"officer"],["Other ranks",208,"rifle",2]],"Combined strength of 225.")]),
      G("Branches",["inf|list|I|Infantry","guards|list|RG|Royal Guard","navy|list|M|Maritime force"])
    ]);
  R("postwar",1983,"M","Maritime force · vessel inventory","navy","list","Tonga",
    "The four vessels included transport and ceremonial craft alongside the patrol element. The silhouettes distinguish hull counts only.",[oceania],[
      G("Tonga Defence Services",[roll("navy","M","Maritime force",[["Small patrol craft",2,"ship"],["Transport craft",1,"ship"],["Yacht",1,"ship"]],"Four vessels.")],"navy")
    ]);
  R("patrol",1994,"RF","Regular Force · statutory establishment","inf","list","Tonga",
    "Regulation 48 set the maximum regular establishment at 30 officers and 470 other ranks. The branch cards show authorised places. Territorial and reserve personnel were separate.",
    [["Attorney General’s Office · Tonga Defence Services Regulations 1994, reg. 48","https://ago.gov.to/cms/images/LEGISLATION/SUBORDINATE/1994/1994-0300/TongaDefenceServicesRegulations1994_1.pdf#page=16"]],[
      G("Regular Force",[
        roll("guards","RG","Tonga Royal Guards",[["Officers",6,"officer"],["Other ranks",100,"rifle"]],"106 authorised."),
        roll("marine","RM","Royal Tonga Marines",[["Officers",9,"officer"],["Other ranks",150,"rifle",2]],"159 authorised."),
        roll("navy","N","Naval units",[["Officers",15,"officer"],["Other ranks",220,"crew",2]],"235 authorised.")
      ])
    ]);
})();
