"use strict";
(()=>{
  const {R,G}=window.Century;
  const early="colonial",w1="world-war-i",inter="interwar",w2="world-war-ii",post="transition",army="independence",late="regional";
  const gab=["Bataillon de tirailleurs du Gabon · company stations and wartime service","https://fr.wikipedia.org/wiki/Bataillon_de_tirailleurs_du_Gabon"];
  const congo=["Bataillon de tirailleurs du Congo-Gabon · formation and detachments","https://fr.wikipedia.org/wiki/Bataillon_de_tirailleurs_du_Congo-Gabon"];
  const aef=["Tirailleurs de l’Afrique-Équatoriale française · establishment and stations","https://fr.wikipedia.org/wiki/Bataillon_de_tirailleurs_s%C3%A9n%C3%A9galais_de_l%27Afrique-%C3%89quatoriale_fran%C3%A7aise"];
  const dia=["US Defense Intelligence Agency · Gabon, army and Presidential Guard","https://www.dia.mil/FOIA/FOIA-Electronic-Reading-Room/FileId/238464/#page=158"];
  const unidir=["UNIDIR · Peacekeeping in Africa, Gabon, p. 428","https://unidir.org/files/publication/pdfs/peacekeeping-in-africa-capabilities-and-culpabilities-104.pdf#page=459"];
  const companies=entries=>entries.map(([n,post])=>"inf|co|"+n+"|"+n+(n===1?"re":"e")+" compagnie · "+post);
  const positions=n=>Array.from("ABCDEFGH".slice(0,n),s=>"inf|co|"+s+"|Infantry company "+s);
  R(early,1903,"GC","Bataillon du Gabon-Moyen-Congo","inf","bn","Libreville",
    "The dissolution of the Congo regiment left a three-company battalion. Its headquarters transferred from Libreville to Brazzaville early in 1904. Letters mark company positions.",[congo],[
      G("Combined battalion",positions(3))
    ],"26 May 1903");
  R(early,1908,"G","Bataillon du Gabon · first two companies","inf","bn","Libreville",
    "The 2nd Company of the Middle Congo battalion became the 1st. The 6th Company of the 4th Senegalese Tirailleurs became the 2nd. Two more companies joined later that year.",[gab,congo],[
      G("Founding companies",companies([[1,"Ndjolé and Booué"],[2,"Mouila, Moabi and Kembélé"]])),
      G("Further postings",companies([[3,"Ndjolé"],[4,"Okano"]]))
    ],"January–December 1908");
  R(early,1912,"G","Régiment indigène du Gabon","inf","reg","Libreville",
    "The battalion expanded to a regiment in January. The 4th Senegalese Tirailleurs supplied the eighth company in February. The sixth served as the reserve.",[gab],[
      G("Original companies",companies([[1,"Ivindo"],[2,"Ngounié"],[3,"Ndjolé"],[4,"Okano"]])),
      G("Expansion",companies([[5,"Ivindo"],[6,"reserve"],[7,"Como"],[8,"Libreville"]]))
    ],"February 1912");
  R(w1,1914,"G","Régiment du Gabon · garrison return","inf","reg","Libreville, Booué and Kango",
    "The headquarters and non-line section occupied Libreville. The two battalions divided their eight companies among district posts. The 6th trained recruits at the capital.",[gab],[
      G("Regimental staff",["hq|list|HQ|État-major and section hors rang · Libreville"],"hq"),
      G("I Battalion · Booué",companies([[1,"Kemboma"],[3,"Makokou"],[5,"Booué"],[8,"Koulamoutou"]]),"inf","bn","I"),
      G("II Battalion · Kango",companies([[2,"Mouila"],[4,"La Lara"],[6,"Libreville · training"],[7,"Kango"]]),"inf","bn","II")
    ]);
  R(w1,1914,"M","Mitzic column · Kamerun campaign","inf","list","Northern Gabon",
    "The Gabon regiment provided troops for the advance from Mitzic toward Oyem and Bitam. The entry identifies the parent formation. The available account does not assign all eight garrison companies to this column.",[["Le Cameroun et la Grande Guerre · Mitzic column","https://api.pageplace.de/preview/DT0400.9782296379459_A24220893/preview-9782296379459_A24220893.pdf#page=29"],gab],[
      G("Colonne de Mitzic",["inf|list|G|Elements of the Régiment du Gabon"])
    ],"1914–16 campaign");
  R(inter,1920,"1","Bataillon du Gabon · AEF n° 1","inf","bn","Gabon",
    "On New Year’s Day the Gabon regiment reverted to battalion status. It became the first of the numbered battalions of French Equatorial Africa.",[gab,aef],[
      G("Territorial battalion",["inf|bn|1|Bataillon n° 1 de l’AEF"])
    ],"1 January 1920");
  R(inter,1923,"AE","Bataillon de tirailleurs sénégalais de l’AEF","inf","bn","Gabon and Middle Congo",
    "The Gabon battalion took the regional title and absorbed the Middle Congo battalion’s 3rd Company. The new establishment called for four companies. Letters indicate positions.",[aef,congo],[
      G("Regional battalion",positions(4))
    ],"1 January 1923");
  R(inter,1930,"AE","Regional battalion · three company stations","inf","bn","Libreville",
    "Two companies served in Gabon. The third, across the border in Middle Congo, had a machine-gun group and an artillery section. Headquarters shared Libreville with the 3rd Company.",[aef],[
      G("Gabon",["hq|list|HQ|Battalion staff · Libreville",...companies([[2,"Makokou"],[3,"Libreville"]])]),
      G("Middle Congo",[...companies([[1,"Brazzaville"]]),"mg|list|M|Machine-gun group","art|list|A|Artillery section"])
    ]);
  R(w2,1939,"G","Bataillon de tirailleurs du Gabon · reconstitution","inf","bn","Libreville",
    "The regional battalion divided into separate Gabon and Middle Congo commands. The Gabon battalion again formed the garrison of Libreville.",[gab,aef],[
      G("Gabon garrison",["inf|bn|G|Bataillon de tirailleurs du Gabon"])
    ]);
  R(w2,1940,"2","2e compagnie · Colonne Dio","inf","co","Gabon campaign",
    "The 2nd Company joined Free France in October and served with the Dio column. Other elements of its parent battalion continued to defend Libreville for Vichy.",[gab],[
      G("Free French column",["inf|co|2|2e compagnie, Bataillon de tirailleurs du Gabon"])
    ],"October 1940","free-france");
  R(w2,1940,"G","Libreville · garrison at the surrender","inf","list","Libreville",
    "Part of the garrison opposed the Free French landing. Men dispersed when the colony surrendered. Free French officers reassembled the battalion in the days that followed.",[gab],[
      G("Vichy garrison",["inf|list|G|Remaining elements of the Gabon battalion"])
    ],"November 1940","vichy");
  R(w2,1943,"MC","Gabon and Pool battalions · amalgamation","inf","bn","Brazzaville and Pointe-Noire",
    "The rebuilt Gabon battalion and the Pool battalion merged to reconstitute the Middle Congo battalion. The two former commands appear as predecessors.",[congo,gab],[
      G("Predecessors",["inf|list|G|Bataillon du Gabon","inf|list|P|Bataillon du Pool"]),
      G("Combined unit",["inf|bn|MC|Bataillon de tirailleurs du Moyen-Congo"])
    ],"1 January 1943","free-france");
  R(post,1946,"CG","Congo-Gabon battalion · detached company","inf","co","Libreville",
    "The Middle Congo battalion became the Bataillon de tirailleurs du Congo-Gabon. It maintained a detached company at Libreville.",[congo],[
      G("Libreville garrison",["inf|co|D|Detached company · BTCG"])
    ],"1 April 1946");
  R(post,1958,"21","21e bataillon d’infanterie de marine","marine","bn","Congo-Gabon command",
    "The 21e BIMa succeeded the Congo-Gabon battalion. The chart covers its regional parent formation. Only a detachment had been based at Libreville.",[congo],[
      G("Regional command",["marine|bn|21|21e BIMa · former BTCG"],"marine")
    ],"1 December 1958");
  R(army,1964,"AG","Gabonese army · February crisis","inf","list","Libreville",
    "Le Monde estimated a ceiling of 400 personnel outside the gendarmerie. Its report identified two infantry sections and parachute troops without giving a breakdown of their strength.",[["Le Monde · L’armée gabonaise compte 400 hommes","https://www.lemonde.fr/archives/article/1964/02/20/l-armee-gabonaise-compte-400-hommes_2131121_1819218.html"]],[
      G("Reported ceiling",[{kind:"inf",level:"co",short:"GA",title:"Army · maximum estimate",roll:[["Upper estimate",400,"soldier",4]],note:"The estimate excludes the gendarmerie. The reported elements below form part of this total."}]),
      G("Reported elements",["inf|list|A|Infantry section A","inf|list|B|Infantry section B","airborne|list|P|Parachute element"])
    ],"20 February 1964");
  R(army,1984,"AT","Armée de terre · combat and service units","army","army","Gabon",
    "The army gained its own staff in 1983 after serving under a joint land and naval command. A contemporary return gives 1,700 army personnel. Letters distinguish the seven infantry companies.",[dia,["Gabon Ministry of Defence · army history","https://defense-nationale.gouv.ga/presentation-de-armee-de-terre-at/"]],[
      G("Infantry companies",positions(7)),
      G("Army battalions",["airborne|bn|P|Parachute battalion","pioneer|bn|G|Engineer battalion","support|bn|CS|Command and support battalion"]),
      G("Fire support",["mortar|co|M|81 mm mortar battery"],"mortar")
    ],"Mid-1980s");
  R(army,1984,"GP","Presidential Guard · infantry and armour","guards","list","Gabon",
    "The guard had a separate establishment of 1,400, including 70 French nationals. Its two armoured companies operated different fleets. The artillery battalion was still forming.",[dia],[
      G("Infantry battalion",positions(3),"inf","bn","I"),
      G("Armoured battalion",["armor|co|A|Mixed company|Six V-150 armoured cars and six VXB carriers","recon|co|B|Armoured car company|Eighteen AMLs"],"armor","bn","B"),
      G("Other arms",["art|bn|A|Artillery battalion · forming","air|list|E|Air squadron"])
    ],"Mid-1980s");
  R(late,1997,"GA","MISAB · Gabonese contingent","inf","list","Bangui, Central African Republic",
    "Gabon provided the force commander and 149 military personnel in the six-country deployment reported to the Security Council. The count covers the whole Gabonese contingent.",[["United Nations · S/1997/759, paragraph 46","https://digitallibrary.un.org/record/244098/files/S_1997_759-EN.pdf#page=13"],["United Nations · MISAB command","https://documents.un.org/doc/undoc/gen/n97/195/32/pdf/n9719532.pdf"]],[
      G("Inter-African monitoring mission",[{kind:"inf",level:"co",short:"GA",title:"Gabonese contingent",roll:[["Personnel",149,"soldier"]]}])
    ]);
  R(late,1998,"AT","Army · infantry and specialist companies","army","army","Gabon",
    "UNIDIR’s survey places eight infantry companies alongside parachute, engineer, signal and artillery units. Letters distinguish positions in the count. The logistics group was in Libreville.",[unidir],[
      G("Infantry companies",positions(8)),
      G("Specialists",["airborne|co|P|Paratroop company","pioneer|co|G|Engineer company","signal|co|T|Signals company","art|co|A|Artillery battery","air|list|E|Army aviation squadron","support|list|L|Logistics group · Libreville"]),
      G("Presidential Guard battalion",[...positions(3),"recon|co|R|Armoured reconnaissance company","art|co|A|Artillery company","aa|co|D|Air defence company"],"guards","bn","GP")
    ],"Late 1990s");
  R("regional",1998,"GA","MINURCA · Gabon contingent","inf","list","Central African Republic",
    "The United Nations listed 128 personnel from Gabon in the Central African Republic. The force commander was additional to this figure.",[["United Nations · S/1998/1203, annex, MINURCA strength by country","https://digitallibrary.un.org/record/266262/files/S_1998_1203-EN.pdf#page=14"]],[
      G("United Nations mission",[{kind:"inf",level:"co",short:"GA",title:"Gabon · 128 personnel",note:"This chart represents the entire reported contribution.",roll:[["Staff officers",8,"officer"],["Troops",120,"soldier"]]}])
    ],"17 December 1998");
  R("world-war-i",1915,"M","Groupe de Mitzic · Minvoul column","inf","list","Oyem–Minvoul, northern Gabon",
    "The French campaign archive identifies two companies in the movement on the German post at Minvoul. Captain Pigeaud reported on the approach and Captain Allègre on the evacuation.",
    [["Service historique de la Défense · Gabon operations, August–September 1915","https://www.servicehistorique.sga.defense.gouv.fr/ark/492941"]],[
      G("Companies at Minvoul",["inf|co|5|5e compagnie · Captain Pigeaud","inf|co|7|7e compagnie · Captain Allègre"])
    ],"August–September 1915");
})();
