"use strict";
(()=>{
  const {R,G}=window.Century;
  const sen=["Éric Deroo · Comorian soldiers in French service, French Senate proceedings","https://www.senat.fr/rap/r13-149/r13-1491.html"];
  const war=["Académie de Mayotte · recruitment and occupation, 1939–45","https://histoire-geographie.ac-mayotte.fr/IMG/pdf/fiche_5_-_civils_et_militaires_a_mayotte_dans_la_seconde_guerre_mondiale.pdf#page=1"];
  const bim=["19e BIMa · history, origins and company stations","https://fr.wikipedia.org/wiki/19e_bataillon_d%27infanterie_de_marine"];
  const guard=["United Nations · A/HRC/27/50/Add.1, the Presidential Guard and the events of 1989","https://documents.un.org/api/symbol/access?l=en&s=A%2FHRC%2F27%2F50%2FAdd.1&t=pdf#page=6"];
  const dia=["US Defense Intelligence Agency · Comoros, army and guard organisation","https://www.dia.mil/FOIA/FOIA-Electronic-Reading-Room/FileId/238464/#page=91"];
  const table=["Library of Congress · Indian Ocean, security forces in 1994, table 8","https://tile.loc.gov/storage-services/master/frd/frdcstdy/in/indianoceanfivei00metz_0/indianoceanfivei00metz_0.pdf#page=382"];
  const landing=["Mail & Guardian · initial reports from Anjouan, 4 September 1997","https://mg.co.za/news/south-africa/1997-09-04-fighting-reported-in-comores/"];
  const report=["US State Department · Comoros country report for 1997","https://1997-2001.state.gov/global/human_rights/1997_hrp_report/comoros.html"];
  const w1="world-war-i",w2="world-war-ii",post="transition",ind="independence";
  const roll=(short,title,rows,note,kind="inf",companyRoll=false)=>({kind,level:"co",short,title,roll:rows,note,companyRoll});
  R("colonial",1905,"1","Comorian company · 1er régiment de tirailleurs malgaches","inf","co","Diégo-Suarez, Madagascar",
    "The 1st Malagasy Tirailleur Regiment included a company recruited entirely in the Comoros. Its regimental title reflected the command in Madagascar.",[sen],[
      G("1er RTM",["inf|co|C|Comorian rifle company"])
    ]);
  R(w1,1916,"1","1er bataillon de tirailleurs somalis · formation","inf","bn","Majunga, Madagascar",
    "The French Senate study identifies 75 Comorians among the first recruits. The chart follows that contingent within the multinational battalion.",[sen],[
      G("Comorian personnel",[roll("C","Initial contingent",[["Comorian recruits",75,"rifle"]],"The return gives the number of Comorians across the battalion.")])
    ]);
  R(w1,1917,"1","Reinforcements for the Somali battalion","inf","list","French service",
    "The battalion received another 64 Comorians. The account identifies ten of them by rank. The other 54 appear together.",[sen],[
      G("Draft to the 1er BTS",[roll("R","Reinforcement draft",[["Adjudants",2,"officer"],["Sergeants",6,"rifle"],["Corporals",2,"rifle"],["Other personnel",54,"rifle"]],"These figures count the arriving draft alone.")])
    ]);
  R(w1,1918,"3","3rd Company · 1er bataillon de tirailleurs somalis","inf","co","Western Front",
    "The 3rd Company had 209 Comorian soldiers in 1918. The unit retained the Somali battalion title. Comorians also served in the 12th Malagasy Battalion.",[sen],[
      G("Somali battalion",[roll("3","3e compagnie",[["Comorian personnel",209,"rifle"]],"One figure per Comorian soldier recorded in the company.","inf",true)]),
      G("Other service",["inf|list|12|12e bataillon de tirailleurs malgaches · Comorian personnel"])
    ]);
  R("interwar",1927,"M","Comorians in the Madagascar garrison","inf","list","Madagascar",
    "Comorian soldiers served across three Malagasy regiments during the interwar period. The 1927 count covers all three. No breakdown by regiment survives in the account.",[sen],[
      G("Combined return",[roll("C","Malagasy regiments · Comorian personnel",[["Comorian soldiers",280,"rifle",2]],"Each figure represents two personnel.")])
    ]);
  R(w2,1939,"2","Comorian postings at mobilisation","inf","list","Madagascar",
    "The main postings at the outbreak of war were the 2nd Mixed Regiment in Diégo-Suarez and the Garde indigène. The regiment chart illustrates the parent unit and includes personnel from elsewhere.",[sen],[
      G("Principal postings",["inf|reg|2|2e régiment mixte malgache · Diégo-Suarez","police|list|GI|Garde indigène de Madagascar"])
    ]);
  R(w2,1940,"R","Reinforcement battalion for Djibouti","inf","bn","Aboard L’Otrante",
    "A Malagasy reinforcement battalion sailed for Djibouti in May. Its Comorian contingent included 18 noncommissioned officers and 234 tirailleurs.",[sen],[
      G("Comorian ranks",[roll("C","Comorian contingent",[["NCOs",18,"rifle"],["Tirailleurs",234,"rifle"]],"The chart counts Comorians aboard the transport.")])
    ],"4 May 1940");
  R(w2,1942,"2","2e régiment mixte malgache · Diégo-Suarez","inf","reg","Northern Madagascar",
    "Comorians served in the mixed regiment that resisted the Allied landing in May. The account identifies the regiment without giving a local breakdown of the Comorian troops.",[sen,war],[
      G("Vichy garrison",["inf|reg|2|2nd Mixed Malagasy Regiment|Representative regimental structure"])
    ],"May 1942","vichy");
  for(const [year,island,n,scale] of [[1943,"Grande Comore",2000,20],[1944,"Mayotte",164,1]]){
    R(w2,year,"V",island+" · wartime recruitment","inf","list",island,
      "The recruitment return counts volunteers from the island. They served in several formations. Mayotte was then part of the colonial archipelago.",[war],[
        G("Island intake",[roll("V",island+" volunteers",[["Volunteers",n,"rifle",scale]],"The total covers recruitment during the year.")])
      ]);
  }
  R(post,1947,"GI","Comorians in the Madagascar guard","police","list","Madagascar",
    "Comorian personnel served with the police and the Garde indigène during the uprising. The guard detachment received an army citation in 1949.",[sen],[
      G("Recorded services",["police|list|P|Police","police|list|GI|Garde indigène de Madagascar et dépendances"],"police")
    ]);
  R(post,1950,"BCM","Bataillon comorien mixte","inf","bn","Madagascar",
    "The battalion formed at Fort Duchesne in Tananarive. Its company station list places three Comorian companies and one Malagasy company at three garrisons.",[sen,bim],[
      G("Manjakandriana",["hq|co|HQ|Comorian command company","inf|co|1|Comorian combat company"]),
      G("Majunga",["inf|co|2|Second Comorian combat company"]),
      G("Ramena-Orangea",["inf|co|M|Malagasy combat company"])
    ]);
  R(post,1958,"19","19e bataillon d’infanterie de marine","inf","bn","Madagascar",
    "The mixed battalion took the number 19 in December. Sources disagree on whether its dissolution came in October 1960 or October 1962.",[bim,sen],[
      G("Former Bataillon comorien mixte",["inf|bn|19|19e BIMa|Company model follows the mixed battalion’s three combat companies.||3"])
    ],"1 December 1958");
  R(ind,1978,"GP","Presidential Guard · formation","guards","list","Grande Comore",
    "Bob Denard commanded a new guard that drew on Comorian military personnel and foreign mercenaries. It answered to the presidency separately from the army.",[guard],[
      G("Guard personnel",["guards|list|C|Comorian guardsmen","guards|list|F|Foreign cadre"],"guards")
    ]);
  R(ind,1984,"FAC","Forces armées comoriennes · island garrisons","inf","army","Grande Comore, Anjouan and Mohéli",
    "The US survey estimates 450 regular army personnel. It locates headquarters on Grande Comore and identifies one combat company per island. Actual strengths by island are unknown.",[dia],[
      G("Island posts",["hq|list|HQ|Army headquarters · Grande Comore","inf|co|GC|Grande Comore company","inf|co|A|Anjouan company","inf|co|M|Mohéli company"])
    ],"1984–85 survey");
  R(ind,1984,"GP","Presidential Guard · proposed Anjouan company","guards","co","Anjouan",
    "The survey describes a planned extension of the guard to Anjouan. Its figures cover intended reinforcements. The survey does not confirm their arrival.",[dia],[
      G("Planned reinforcement",[roll("A","Guard company · Anjouan",[["Comorian guardsmen",50,"soldier"],["Foreign personnel",5,"soldier"]],"The diagram shows the planned 55 personnel.","guards",true)],"guards")
    ],"1984–85 survey");
  R("regional",1994,"FA","Armed forces and security services","army","list","Comoros",
    "The country study estimates 700–800 armed forces personnel. It lists the police separately and identifies the presidential guard as undergoing reorganisation.",[table],[
      G("Armed forces",["inf|list|FA|Forces armées comoriennes · 700–800 personnel"]),
      G("Separate services",[roll("GP","Presidential guard",[["Reported strength",600,"soldier",5]],"The guard was undergoing reorganisation.","guards"),roll("P","National police",[["Police",500,"crew",5]],"The police were a separate service.","police")],"guards")
    ]);
  R("regional",1997,"A","Government landing force · Anjouan","inf","list","Anjouan",
    "An early report put the landing force at 300 personnel. Accounts differ about the fighting that followed. The diagram shows the initial estimate alone.",[landing,report],[
      G("Government troops",[roll("A","Landing contingent",[["Initial estimate",300,"soldier",3]],"Each figure represents three personnel in the reported force.")])
    ],"3 September 1997");
  R("interwar",1936,"GI","Garde indigène · Mayotte training centre","train","list","Mayotte, Comoro Islands",
    "The gendarmerie supervised guard instruction in Mayotte, one of nine centres in the Madagascar command. The staff chart covers the headquarters at Tananarive. The return gives no count for Mayotte’s own instructors.",
    [["Patrimoine Gendarmerie · Madagascar, 1936 establishment","https://patrimoine-gend.forumactif.org/t17-nos-anciennes-colonies"]],[
      G("Comorian post",["train|list|M|Mayotte · centre d’instruction de la garde indigène"],"train"),
      G("Parent detachment in Madagascar",[{"kind":"hq","level":"co","short":"HQ","title":"Tananarive headquarters","roll":[["Squadron commander, captain and lieutenant",3,"officer"],["Secretary",1,"soldier"]],"note":"","companyRoll":false}],"hq")
    ]);
  R("colonial",1900,"GC","Grande Comore · protectorate police command","police","list","Moroni, Grande Comore",
    "The Comorian chronology names Salefranque as acting resident in 1900. Article 4 of the protectorate agreement placed the police under the French resident, who controlled recruitment and movement of the public force. The sources give no strength return.",
    [["Comoros census documentation · Grande Comore chronology","https://users.pop.umn.edu/~rmccaa/ipums-africa/comoros/km1991m_comoros_methodology.fr.pdf#page=1"],["Grande Comore protectorate agreements · article 4","https://www.culture-islam.fr/auteurs/anonyme/traites-de-protectorat-avec-ali-b-umar-thibe-sultan-de-grande-comorre-1886-1892"]],[
      G("Residency and police",["hq|list|R|French residency · Salefranque, acting resident","police|list|P|Grande Comore police personnel"],"police")
    ]);
})();
