"use strict";
(()=>{
  const {R,G}=window.Century;
  const tir=["Congo-Gabon tirailleurs · regimental history and company stations","https://fr.wikipedia.org/wiki/Bataillon_de_tirailleurs_du_Congo-Gabon"];
  const garrison=["Brazzaville tirailleurs · units brought together in 1953","https://fr.wikipedia.org/wiki/Bataillon_de_tirailleurs_de_Brazzaville"];
  const bm=["1re DFL · formation and campaigns of BM 1","https://www.1dfl-le-blog.fr/bm1-2/"];
  const ffl=["Fondation de la France Libre · first campaigns","https://www.france-libre.net/les-premieres-campagnes-militaires/"];
  const order=(y,id,page)=>["Journal officiel du Congo · "+y,"https://sgg.cg/JO/"+y+"/congo-jo-"+y+"-"+id+".pdf#page="+page];
  const dia=["Defense Intelligence Agency · Congo, army deployment","https://www.dia.mil/FOIA/FOIA-Electronic-Reading-Room/FileId/238464/#page=101"];
  const mpila=["Congo Liberty · accounts from Brazzaville, 1997–98","https://congo-liberty.org/executions-recencees-depuis-le-15-octobre-1997-a-avril-1998-par-les-troupes-de-sassou-nguesso/"];
  R("colonial",1904,"GM","Bataillon du Gabon-Moyen-Congo","inf","bn","Brazzaville",
    "The headquarters moved from Libreville early in 1904. The 1903 decree set the battalion at three companies. Letters distinguish the three places on its establishment.",[tir],[
      G("Tirailleurs",[..."ABC"].map(s=>`inf|co|${s}|Rifle company ${s}`))
    ]);
  R("colonial",1908,"MC","Bataillon du Moyen-Congo","inf","army","French Congo",
    "The old battalion split into separate commands for the two territories. The company diagram models the new Moyen-Congo battalion.",[tir],[
      G("Moyen-Congo",["inf|bn|MC|Bataillon du Moyen-Congo"])
    ],"1 January 1908");
  R("world-war-i",1914,"2","Bataillon no 2 de l’AEF","inf","bn","Brazzaville",
    "The Moyen-Congo battalion maintained five outlying posts and trained recruits in the capital. All six companies subsequently served in the Cameroon campaign.",[tir],[
      G("Company headquarters",["Mossendjo","Osselé","Etoumbi","Dongou","Sibitti"].map((s,i)=>`inf|co|${i+1}|${i+1}${i?"e":"re"} compagnie|${s}`)),
      G("Instruction",["inf|co|6|6e compagnie d’instruction|Brazzaville"])
    ]);
  R("interwar",1922,"2","Bataillon no 2 · transfer to Bangui","inf","army","Brazzaville to Bangui",
    "The battalion took over the units of the dissolved Oubangui-Chari battalion. Its central staff left Brazzaville. The roster follows the unit through this transfer.",[tir],[
      G("Expanded command",["inf|bn|2|Bataillon no 2 de l’AEF|Company breakdown illustrative"])
    ]);
  R("interwar",1923,"AEF","Tirailleurs sénégalais de l’AEF","inf","bn","Moyen-Congo",
    "The 3rd Company transferred into the federal battalion when No. 2 disbanded. Its captain became military commander of Moyen-Congo.",[tir],[
      G("Company transferred",["inf|co|3|3e compagnie du Moyen-Congo"])
    ],"1 January 1923");
  R("world-war-ii",1939,"MC","Tirailleurs du Moyen-Congo","inf","army","Brazzaville",
    "French Equatorial Africa separated its federal battalion into Gabon and Moyen-Congo units.",[tir],[
      G("Local battalion",["inf|bn|MC|Bataillon de tirailleurs du Moyen-Congo"])
    ]);
  R("world-war-ii",1940,"BM1","Bataillon de marche no 1","inf","bn","Brazzaville",
    "Raymond Delange formed BM 1 around reinforcements from Chad. This company later detached for Eritrea while the main body headed for Palestine.",[bm,ffl],[
      G("Documented detachment",["inf|co|1|1re compagnie|Captain de Boissoudy"])
    ],"29 August 1940","free-france");
  R("world-war-ii",1940,"MC","Division of the garrison battalion","inf","army","Moyen-Congo",
    "The original battalion split into these two home units. They served separately from Delange’s expeditionary battalion.",[tir],[
      G("Successor formations",["inf|bn|P|Bataillon du Pool","inf|bn|PA|Bataillon du point d’appui"])
    ],"16 October 1940","free-france");
  R("world-war-ii",1943,"MC","Moyen-Congo battalion re-formed","inf","army","Brazzaville and Pointe-Noire",
    "The Pool and Gabon battalions merged under the old Moyen-Congo designation.",[tir],[
      G("Combined garrison",["inf|bn|MC|Bataillon de tirailleurs du Moyen-Congo"])
    ],"1 January 1943","free-france");
  R("transition",1946,"CG","Bataillon de tirailleurs du Congo-Gabon","inf","bn","Brazzaville",
    "The enlarged title reflected responsibility across the colonial boundary. One detached company remained in Gabon.",[tir],[
      G("Detached company",["inf|co|L|Compagnie détachée|Libreville"])
    ],"1 April 1946");
  R("transition",1953,"BTB","Bataillon de tirailleurs de Brazzaville","inf","bn","Brazzaville",
    "Five companies and a military school formed the new battalion. The motorized company came from the Congo-Gabon battalion.",[garrison],[
      G("Command and garrison",["hq|co|QG|Compagnie de quartier général de l’AEF","inf|co|G|Compagnie de garnison","motor|co|P|Compagnie portée"]),
      G("Technical services and training",["signal|co|T|Compagnie mixte de transmissions","support|co|OA|Compagnie mixte d’ouvriers d’artillerie coloniale","inf|list|EL|École d’enfants de troupe Général Leclerc"],"support")
    ],"1 July 1953");
  R("transition",1958,"21","Marine infantry redesignation","inf","army","Congo-Gabon",
    "The Congo-Gabon tirailleurs adopted the marine infantry title under French command.",[tir],[
      G("Successor battalion",["inf|bn|21|21e bataillon d’infanterie de marine"])
    ],"1 December 1958");
  R("independence",1962,"1","Premier bataillon congolais","inf","bn","Republic of the Congo",
    "The decree published in 1963 gave the command company separate administrative status effective from the beginning of 1962.",[order(1963,"05",3)],[
      G("Command",["hq|co|CC|Compagnie de commandement"],"hq")
    ],"1 January 1962");
  R("independence",1966,"APN","Armée populaire nationale","inf","army","Republic of the Congo",
    "The February decrees record the creation of a para-commando battalion and the command and services organization. They took effect retrospectively.",[order(1966,"05",3)],[
      G("Field and support units",["airborne|bn|1|1er bataillon para-commandos","support|bn|BCS|Bataillon de commandement et des services"])
    ],"15 February 1966");
  R("independence",1969,"T","Army signals","signal","army","Republic of the Congo",
    "A dedicated operating company entered the army establishment at the start of the year.",[order(1969,"06",8)],[
      G("Communications",["signal|co|T|Compagnie d’exploitation des transmissions"],"signal")
    ]);
  R("republic",1978,"BASP","Presidential security","guards","army","People’s Republic of the Congo",
    "The founding decree made this battalion an autonomous command within the Armée populaire nationale.",[order(1978,"02",8)],[
      G("Independent battalion",["guards|bn|BASP|Bataillon autonome de la sécurité présidentielle"],"guards")
    ]);
  R("republic",1980,"15","Military Zone 1","mech","army","Makola",
    "The April decree places the mechanized battalion at Makola and assigns it independent administrative status.",[["Journal officiel · April 1980, p. 326","https://www.unicongo.cg/wp-content/uploads/2023/03/congo-jo-1980-08-1.pdf#page=4"]],[
      G("Mechanized infantry",["mech|bn|15|15e bataillon d’infanterie mécanisée"],"mech")
    ]);
  R("republic",1984,"3","3e régiment d’infanterie motorisée","motor","reg","Brazzaville",
    "The 1983 decree names the regiment. The US assessment describes its two field battalions as mechanized, with three companies each. A and B distinguish the battalions.",[["Decree establishing the 3e RIM","https://www.sgg.cg/textes-officiels/decrets/1983/congo-decret-1983-05.pdf"],dia],[
      G("Field battalions",["mech|bn|A|Mechanized infantry battalion A|||3","mech|bn|B|Mechanized infantry battalion B|||3"],"mech"),
      G("Regimental services",["support|bn|S|Support battalion|Barracks, workshops, finance and supply","inf|bn|G|Security battalion","signal|co|T|Signals company"],"support")
    ]);
  R("republic",1984,"BZ","Brazzaville garrison","inf","army","Brazzaville",
    "These elements served in the capital alongside the 3rd Regiment. The assessment confirms at least one company of the airborne regiment.",[dia],[
      G("Artillery regiment",["art|bn|A|Field artillery battalion","aa|bn|AA|Air defence battalion"],"art","reg","A"),
      G("Airborne regiment",["airborne|co|P|Parachute company"],"airborne","reg","P"),
      G("Other commands",["armor|reg|B|Armoured regiment","pioneer|bn|G|Engineer battalion"])
    ]);
  R("republic",1984,"PN","Pointe-Noire garrison","mech","army","Pointe-Noire",
    "The smaller mechanized battalion had two companies. The armoured and artillery regiments also had a presence in the port.",[dia],[
      G("Mechanized battalion",["mech|co|A|Mechanized company A","mech|co|B|Mechanized company B"],"mech","bn","M"),
      G("Other formations",["armor|reg|B|Armoured regiment","art|reg|A|Artillery regiment","airborne|co|P|Airborne infantry company","signal|list|T|Signal group","support|list|S|Support group"])
    ]);
  R("civil-war",1997,"BZ","Brazzaville · civil war garrisons","armor","army","Mpila and Maya-Maya",
    "An account of the aftermath of the fighting identifies these two commands. The armoured regiment’s internal organization is illustrative. The report provides no surviving strength figures.",[mpila],[
      G("Units identified by station",["armor|reg|B|Régiment blindé|Mpila barracks","inf|list|1|Groupement opérationnel no 1|Maya-Maya"],"armor")
    ],"Late 1997");
  R("civil-war",1998,"BZ","Brazzaville and Pool · December fighting","campaign","list","Brazzaville and Pool",
    "Ntoumi’s Ntsiloulous attacked the capital in late December. Government troops forced a withdrawal after three days. Ninja factions remained active in Pool, where the Ntsiloulous had overtaken them in strength.",
    [["Uppsala Conflict Data Program · Congo, 1997–99","https://ucdp.uu.se/statebased/861"]],[
      G("Government side",["inf|list|F|Government forces · Brazzaville","guards|list|C|Cobra militia · southern districts"]),
      G("Armed opposition",["inf|list|N|Ntsiloulous · Frédéric Bitsangou","inf|list|P|Ninja factions · Pool"])
    ],"December 1998");
  R("world-war-i",1915,"L","Moyen-Congo · Lobaye column","inf","list","Eastern Kamerun",
    "Lieutenant Colonel Morrison’s Lobaye column paired the Moyen-Congo battalion with troops from Oubangui-Chari. The column joined Hutin’s force at Nola before the fighting east of Bertoua resumed in June.",
    [["Chakoten · French colonial columns, p. 5","https://www.chakoten.dk/wp-content/uploads/2018/01/Franske-og-belgiske-enheder-under-felttoget-i-Kamerun-1914-1916.pdf#page=5"],["Kamerun campaign · Nola and the Moopa fighting","https://denstorekrig1914-1918.dk/wp-content/uploads/2018/08/Felttoget-i-Kamerun-1914-1916.pdf#page=8"]],[
      G("Lobaye column · Morrison",["inf|bn|2|Bataillon de tirailleurs sénégalais n° 2 · Moyen-Congo|Six companies from the Moyen-Congo garrison|0|6","inf|bn|3|Bataillon de tirailleurs sénégalais n° 3 · Oubangui-Chari"]),
      G("Adjacent column at Nola",["inf|list|S|Sangha column · Lieutenant Colonel Hutin"])
    ],"June 1915");
})();
