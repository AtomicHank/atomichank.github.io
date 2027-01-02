"use strict";
(()=>{
  const {R,G}=window.Century;
  const joint=["Malakula · local resistance and colonial expeditions, 1875–1918","https://www.researchgate.net/publication/316429167_A_Good_Moral_Effect_Local_opposition_and_colonial_persistence_in_Malakula_New_Hebrides_1875-1918"];
  const exp=["University of Vanuatu · 1916 Malakula expedition","https://www.univ.edu.vu/wp-content/uploads/2023/02/2022_04_Education-Identity-Cultures.pdf#page=179"];
  const anz=["Australian Department of Veterans’ Affairs · HMAS Una","https://anzacportal.dva.gov.au/wars-and-missions/ww1/military-organisation/royal-australian-navy"];
  const us=["US Marine Corps · July 1942 deployments","https://www.marines.mil/Portals/1/Publications/A%20Chronology%20Of%20The%20United%20States%20Marine%20Corps%201935-1946%20%20PCN%2019000317800.pdf#page=43"];
  const police=["Vanuatu Police Force · history and deployments","https://police.gov.vu/about-us/history"];
  const study=["Library of Congress · Oceania study, Vanuatu security forces","https://www.marines.mil/portals/1/Publications/Oceania%20Study_2.pdf?ver=2012-10-11-163252-860#page=119"];
  const ships=["Sea Power Centre Australia · project handovers, table 1","https://seapower.navy.gov.au/sites/default/files/2023-02/Working_Paper_7.pdf#page=52"];
  const crew=["Navy League of Australia · Pacific patrol boat crew, 1987","https://navyleague.org.au/wp-content/uploads/2019/12/The-Navy-Vol_49_Part2-1987-Jul-and-Oct-1987.pdf#page=6"];
  const roll=(kind,short,title,rows,note)=>({kind,level:"co",short,title,roll:rows,note});
  const boat=(short,title)=>roll("navy",short,title,[["Patrol boat",1,"ship"],["Officers",3,"officer"],["Senior crew",2,"crew"],["Junior crew",9,"crew"]],"Design complement of fourteen.");
  R("condominium",1914,"JN","Joint naval expedition","marine","list","Malakula",
    "The British HMS Torch and French Kersaint provided personnel for a punitive expedition. The account counts British and French servicemen together with local police. The British flag denotes one partner in the condominium.",[joint],[
      G("Combined landing force",[roll("marine","JN","Joint naval expedition",[["Combined landing force",96,"rifle",1]],"96 personnel.")],"marine")
    ],"July 1914");
  R("condominium",1916,"P","Papuan detachment","police","list","Northeast Malakula",
    "Ten Papuans joined the expedition alongside British, French and Australian personnel. HMAS Una supplied a landing party. This count covers the Papuan detachment alone.",[exp,anz],[
      G("Papuan personnel",[roll("police","P","Papuan detachment",[["Papuan personnel",10,"rifle",1]],"10 personnel.")],"police")
    ],"1916 expedition","usaustralia");
  R("world-war-ii",1942,"4","4th Marine Defense Battalion · detachment","aa","list","Espiritu Santo",
    "The detachment landed with two batteries in July. Aircraft of Marine Observation Squadron 251 began to arrive on 2 August. The battery diagrams illustrate the contrasting roles.",[us],[
      G("Airfield defence",["aa|co|H|Heavy antiaircraft battery",
        "aa|co|A|Automatic weapons battery"],"aa"),
      G("Subsequent air reinforcement",["air|list|251|VMO-251 · observation aircraft"],"air")
    ],"15 July 1942","usww2");
  R("world-war-ii",1943,"511","Construction Battalion Maintenance Unit 511","pioneer","list","Efate",
    "The unit arrived on 7 July and took up maintenance work at Vila and Havannah Harbor.",[["US Navy · Building the Navy’s Bases, volume II","https://www.history.navy.mil/content/history/nhhc/research/library/online-reading-room/title-list-alphabetically/b/building-the-navys-bases/building-the-navys-bases-vol-2.html"]],[
      G("Naval construction",[roll("pioneer","511","Maintenance unit",[["Officers",3,"officer"],["Enlisted personnel",196,"crew",2]],"199 personnel on arrival.")],"pioneer")
    ],"7 July 1943","usww2");
  R("transition",1980,"P","Unification of the police","police","list","New Hebrides",
    "On 20 May, local officers assumed command of the combined service. Equal numbers from the British and French forces filled posts in the unified force.",[police],[
      G("Predecessor services",["police|list|B|British police",
        "police|list|F|French police"],"police")
    ],"20 May 1980","british");
  R("transition",1980,"MF","Mobile Force · first intake","inf","list","Vanuatu to Papua New Guinea",
    "After independence on 30 July the new force sent its first intake to Papua New Guinea for military training.",[police],[
      G("Recruits",[roll("inf","MF","Mobile Force · first intake",[["Recruits",120,"soldier",1]],"120 personnel.")])
    ]);
  R("independence",1981,"P","Vanuatu Police Force","police","list","Vanuatu",
    "Regular police handled civil policing, immigration and prisons. The Mobile Force had responsibility for defence and patrols.",[study],[
      G("Security services",[roll("police","P","Regular police",[["Police",163,"crew"]],"163 police personnel."),
        roll("inf","MF","Vanuatu Mobile Force",[["Mobile Force",300,"soldier",3]],"Each figure represents three personnel.")],"police")
    ]);
  R("independence",1987,"PP","Maritime patrol · Tukoro","police","list","Vanuatu",
    "The police received Tukoro in June 1987. The vessel silhouette is illustrative. The original design provided for fourteen crew members. Actual crewing could vary.",[ships,crew],[
      G("Vanuatu Police",[boat("T","Tukoro")],"police")
    ]);
  R("independence",1994,"MF","Mobile Force · Bougainville contingent","inf","list","Bougainville, Papua New Guinea",
    "The Vanuatu Police history identifies this as the Mobile Force’s first overseas military peacekeeping deployment.",[police],[
      G("Deployed personnel",[roll("inf","MF","Mobile Force · Bougainville contingent",[["Deployed personnel",50,"soldier",1]],"50 personnel.")])
    ]);

  R("transition",1979,"MU","Joint mobile police · Santo standby","police","list","Port Vila",
    "The New Hebrides authorities put two platoons on standby at Vila for possible air movement to Santo. The parliamentary statement records their readiness and gives no individual platoon strengths.",
    [["UK House of Commons · New Hebrides, 22 November 1979","https://hansard.parliament.uk/%E2%80%8CCommons/1979-11-22/debates/b8aad903-f1ca-454e-a7b8-ac76b1a709c2/CommonsChamber"]],[
      G("Mobile unit",["police|list|P|Standby platoon · first of two","police|list|P|Standby platoon · second of two"],"police")
    ],"22 November 1979");
})();
