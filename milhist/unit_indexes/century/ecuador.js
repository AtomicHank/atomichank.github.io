"use strict";
(()=>{
  const {R,G}=window.Century;
  const refs={
    engineers: ["Ecuadorian Army Corps of Engineers · Chimborazo Battalion","https://www.cuerpodeingenierosdelejercito.mil.ec/batallones/batallon-de-ingenieros-na-69-chimborazo/"],
    esmeraldas: ["Ecuadorian Navy · Esmeraldas campaign","https://biblioteca.armada.mil.ec/files/original/8ef8884016879e7f699d3ffe3a783bf02c6a5bc2.pdf#page=181"],
    yaguachi: ["Ser de Caballería · Yaguachi cavalry history","https://serdecaballeria.com/home/caballeria-ecuatoriana/historia-de-las-unidades-de-caballeria-blindada-del-ecuador-2/grupo-de-caballeria-mecanizado-n-36-yaguachi/"],
    four: ["Academia Nacional de Historia · Four Days’ War","https://academiahistoria.ec/index.php/boletinesANHE/article/download/192/378#page=14"],
    south: ["Universidad de Cuenca · Odio y Sangre, Southern Army","https://dspace-test.ucuenca.edu.ec/bitstream/123456789/20473/1/25469%20Odio%20y%20Sangre.pdf#page=169"],
    infantry: ["Herencia de Gloria · Ecuadorian infantry history","https://www.academia.edu/77273530/Herencia_de_Gloria_Historia_del_arma_de_infanter%C3%ADa_en_el_Ecuador"],
    brig: ["Batalla de Zarumilla · Ecuadorian brigade organization","https://es.wikipedia.org/wiki/Batalla_de_Zarumilla"],
    monte: ["El Telégrafo · Montecristi Battalion","https://www.eltelegrafo.com.ec/noticias/carton/1/estirpe-ledesma-existencias-cortas-con-legados-largos"],
    special: ["Ecuadorian Army · Special Forces Brigade","https://mail.ejercitoecuatoriano.mil.ec/index.php/pages/ejercito/ccasefe/fuerzas-especiales"],
    air: ["Centro de Estudios Históricos del Ejército · Army aviation","https://www.cehist.mil.ec/images/icagenda/files/memoria-historica-del-conflicto-de-belico-de-la-cordillera-del-condor-en-el-ano-de-1983.pdf#page=2"],
    fighters: ["Ecuadorian Air Force · 21st Combat Wing","https://www.fae.mil.ec/ala-de-combate-nro-21/"],
    taura: ["Ecuadorian Air Force · Sobrevuelo, Taura photographs","https://www.fae.mil.ec/wp-content/uploads/2020/07/Sobrevuelo-2011.pdf#page=41"],
    cenepa: ["Centro de Estudios Históricos del Ejército · Cenepa campaign","https://cehist.mil.ec/images/2019/libros1/4.pdf#page=14"],
    minister: ["Ecuadorian Ministry of Defense · Cenepa","https://defensa.gob.ec/wp-content/uploads/downloads/2020/08/25-a%C3%B1os-del-Cenepa.pdf#page=11"],
    jungle: ["Universidad de Chile · Upper Cenepa formations","https://repositorio.uchile.cl/bitstream/2250/138155/3/EL%20CONFLICTO%20POR%20EL%20RIO%20CENEPA.pdf#page=84"],
    combat: ["Ecuadorian Air Force · 10 February 1995 operations","https://www.fae.mil.ec/wp-content/uploads/AGA-revista-feb-2025.pdf#page=15"]
  };

  const inf=(name,n=name.slice(0,2))=>`inf|bn|${n}|${name} Battalion`;
  const reserve=(name,n=name.slice(0,2))=>`inf|bn|${n}|${name} Reserve Battalion`;
  const group=(n,former="")=>`airborne|bn|${n}|Special Forces Group No. ${n}|${former}`;
  R("early",1912,"CH","Chimborazo Sapper Battalion","pioneer","bn","Riobamba",
    "The executive decree of 27 December established the army’s first engineer battalion. After formation the unit moved to Riobamba and joined the Second Military Zone.",[refs.engineers],[
      G("Second Military Zone",["pioneer|bn|CH|Chimborazo Sapper Battalion"])
    ],"27 December 1912");
  R("early",1914,"ES","Esmeraldas expeditionary force","inf","list","Northern coast",
    "The naval history reports about 1,600 government troops in the force assembled against the Concha revolt. Most of its battalions came from the reserve.",[refs.esmeraldas],[
      G("Regulars",[inf("Vencedores","1"),"art|reg|S|Sucre Artillery Regiment"]),
      G("Reserve",["Milagro","9 de Octubre","Daule","Babahoyo","Manabí","Machala"].map((n,i)=>reserve(n,["MI","9","DA","BA","MN","MC"][i])).concat("inf|list|VA|Vengadores de Andrade Column"))
    ]);
  R("early",1914,"CO","Cotopaxi transport column","inf","list","Esmeraldas to La Tola",
    "Colonel Moisés Oliva embarked three battalions aboard the cruiser Cotopaxi. Colonel Samuel Franco led the troops south along the beach from La Tola.",[refs.esmeraldas],[
      G("Embarked troops",[inf("Vencedores","1"),reserve("Daule"),reserve("Babahoyo")]),
      G("Naval transport",["navy|list|CO|Cotopaxi|Cruiser"])
    ],"8 April 1914");
  R("interwar",1920,"CH","Chimborazo field companies","pioneer","bn","Quito, Esmeraldas and Ibarra",
    "Lieutenant Colonel Arístides Merizalde brought the battalion to Quito and detached sappers to public works in two cities. The company labels identify destinations.",[refs.engineers],[
      G("Chimborazo Sapper Battalion",["pioneer|co|ES|Esmeraldas sapper company","pioneer|co|IB|Ibarra sapper company"],"pioneer","bn","CH")
    ]);
  R("interwar",1929,"2","Second Engineer Battalion","pioneer","bn","Guayaquil",
    "The army assigned the number 2 to Chimborazo in July and listed it as an engineer battalion in the establishment.",[refs.engineers],[
      G("Guayaquil garrison",["pioneer|bn|2|2nd Engineer Battalion “Chimborazo”"])
    ],"July 1929");
  R("interwar",1932,"Q","Four Days’ War · Quito defenders","inf","list","Puengasí to Cima de la Libertad",
    "Colonel Carlos Salvador organized the defense south of Quito for the forces supporting Neptalí Bonifaz during the disputed presidential succession.",[refs.four],[
      G("Capital defense",["art|reg|B|Bolívar Artillery Regiment",inf("Constitución"),inf("Manabí"),"guards|list|P|Police contingent"])
    ],"28 August–1 September 1932");
  R("interwar",1932,"S","Four Days’ War · Southern Army","inf","army","Approaches to Quito",
    "The government’s southern force brought regular troops, volunteers and police to the approaches of the capital. Imbabura reached the area shortly before the fighting ended and remained in reserve.",[refs.south,refs.four],[
      G("Main body",["inf|bn|7|7th Infantry Battalion “Carchi”","pioneer|bn|M|Montúfar Engineer Battalion","pioneer|bn|CH|Chimborazo Engineer Battalion","art|reg|2|2nd Artillery Regiment “Sucre”","cav|bn|Y|Yaguachi Cavalry Regiment"]),
      G("Reinforcements and volunteers",[inf("Quito"),"guards|list|G|Guayaquil police|100 men","inf|bn|IM|Imbabura Battalion|Reserve","inf|list|VL|Vicente León Volunteer Column|Latacunga"])
    ],"28 August–1 September 1932");
  R("world-war-ii",1941,"I","First Military Zone","inf","list","Ecuador",
    "The Yaguachi unit history identifies three battalions and a cavalry regiment on the zone rolls at the beginning of the year.",[refs.yaguachi],[
      G("Peacetime garrison",[inf("Eloy Alfaro"),inf("Esmeraldas"),inf("Atahualpa"),"cav|bn|Y|Yaguachi Cavalry Regiment"])
    ],"Early 1941");
  R("world-war-ii",1941,"EO","El Oro border security command","inf","list","El Oro province",
    "The frontier command provided the local troops for the new Fifth Military Zone. The infantry history also records small engineer and artillery contingents. Their parent unit titles overstate the numbers present.",[refs.infantry,refs.monte,refs.brig],[
      G("Border battalions",[inf("Cayambe"),inf("Montecristi"),"guards|bn|EO|El Oro Carabineros Battalion"]),
      G("Supporting elements",["pioneer|list|C|Córdova Engineer Battalion detachment","art|co|S|Sucre Artillery Battery|Reduced strength"])
    ],"July 1941");
  R("world-war-ii",1941,"V","Fifth Infantry Brigade","inf","brigade","El Oro and Loja",
    "Colonel Luis Rodríguez received orders to form the brigade on 6 July. The plan counted on two infantry battalions marching from Quito. Their inclusion here describes the order, without assuming they had arrived.",[refs.brig,refs.infantry],[
      G("Local command",["inf|list|FS|Border security troops|Cayambe, Montecristi and El Oro Carabineros"]),
      G("Ordered reinforcements",["guards|bn|G|Carabineros Battalion from Guayaquil","inf|list|Q|Two infantry battalions from Quito","art|bn|S|Mariscal Sucre Artillery Group"])
    ],"6 July 1941");
  R("cold-war",1975,"1","1st Special Forces Brigade “Patria”","airborne","brigade","Ecuador",
    "The army created the brigade in 1975. The brigade history traces these three group numbers through the first organization to the 1986 renumbering. The group charts use a battalion model.",[refs.special],[
      G("Groups under the original numbering",[group(1),group(2),group(3)])
    ],"1975–85");
  R("cold-war",1981,"CO","Cóndor Jungle Tactical Group","inf","list","Cordillera del Cóndor",
    "The first paratrooper group took part in the Paquisha conflict with this tactical group. It still carried its original number in 1981.",[refs.special],[
      G("Attached special forces",[group(1,"Renumbered 27 in 1986")])
    ]);
  R("cold-war",1981,"ZA","Zamora and the Army Air Service","inf","bn","Paquisha sector",
    "Lieutenant Víctor Hugo Valencia flew from the Zamora Battalion on 22 January. The flight and the ground unit belonged to different services within the army.",[refs.air],[
      G("Ground unit",[inf("Zamora")]),
      G("Supporting aviation",["air|list|SA|Army Air Service flight"])
    ],"22 January 1981");
  R("cold-war",1981,"21","21st Combat Wing · Kfir conversion","airforce","list","Taura",
    "Major Hernán Quiroz took command of the squadron that received the Israeli-built Kfir C-2 fighters.",[refs.fighters],[
      G("Fighter unit",["airforce|list|2113|2113 Combat Squadron “Cachorros de León”|IAI Kfir C-2"])
    ]);
  R("cold-war",1986,"9","9th Special Forces Brigade “Patria”","airborne","brigade","Ecuador",
    "The army changed the brigade number from 1 to 9 and replaced the group numbers. Rayo also received a number. The charts use a battalion model for each group.",[refs.special],[
      G("New designations",[group(27,"Former Group 1"),group(26,"Former Group 2"),group(25,"Former Group 3"),group(24,"Former Rayo Group")])
    ]);
  R("modern",1993,"21","Taura strike aircraft","airforce","list","Taura Air Base",
    "A dated photograph in the Air Force historical collection places the Jaguar with Squadron 2111 at Taura.",[refs.taura],[
      G("Strike squadron",["airforce|list|2111|2111 Combat Squadron|Jaguar Mk.1"])
    ],"March 1993");
  R("modern",1995,"21","21st Jungle Brigade “Cóndor”","inf","brigade","Upper Cenepa",
    "Colonel José Grijalva commanded the brigade. The army reinforced the upper valley with a tactical group built around Special Forces Group 26.",[refs.cenepa,refs.minister,refs.jungle],[
      G("Upper Cenepa front",["inf|bn|63|63rd Jungle Battalion “Gualaquiza”","airborne|list|26|Jungle tactical reinforcement|Formed around Special Forces Group 26"])
    ]);
  R("modern",1995,"FE","Cenepa jungle tactical groups","airborne","list","Cordillera del Cóndor",
    "The Patria brigade history identifies the groups detached to each tactical command. Group 26 was the first of its units to reach the conflict zone.",[refs.special,refs.cenepa],[
      G("General Miguel Iturralde Tactical Group",[group(25),group(26)]),
      G("Carlo Magno Andrade Tactical Group",[group(27)])
    ]);
  R("modern",1995,"21","Cenepa air operations","airforce","list","Upper Cenepa",
    "The Air Force identifies the two flights and their parent squadrons in its account of the air combat on 10 February.",[refs.combat,refs.fighters],[
      G("2112 Combat Squadron",["airforce|list|CN|Conejos Flight|Mirage F1 · Raúl Banderas and Carlos Uzcátegui"]),
      G("2113 Combat Squadron",["airforce|list|BR|Broncos Flight|Kfir · Mauricio Mata and Wilfrido Moya"])
    ],"10 February 1995");
  R("modern",1996,"9","Special Commando Group","airborne","bn","Patria Special Forces Brigade",
    "The new group drew its personnel from qualified parachute commandos. The company chart illustrates a battalion-sized group.",[refs.special],[
      G("New unit",["airborne|bn|9|9th Special Commando Group"])
    ],"May 1996")

  R("world-war-ii",1939,"EE","Four-brigade army · establishment","army","army","Ecuador",
    "The League of Nations recorded national arm totals. The sequence numbers identify places in those totals. Each infantry battalion had three rifle companies and one heavy machine-gun company. Personnel and equipment on the cards are illustrative.",
    [["League of Nations · 1939 Armaments Year-Book · Ecuador · composition of the army","https://deriv.nls.uk/dcn23/1939/7130/193971305.23.pdf#page=120"]],[
      G("Line infantry",[
        "inf|bn|1|Line battalion · slot 1|||3",
        "inf|bn|2|Line battalion · slot 2|||3",
        "inf|bn|3|Line battalion · slot 3|||3",
        "inf|bn|4|Line battalion · slot 4|||3",
        "inf|bn|5|Line battalion · slot 5|||3",
        "inf|bn|6|Line battalion · slot 6|||3",
        "inf|bn|7|Line battalion · slot 7|||3",
        "inf|bn|8|Line battalion · slot 8|||3",
        "inf|bn|9|Line battalion · slot 9|||3",
        "inf|bn|10|Line battalion · slot 10|||3",
        "inf|bn|11|Line battalion · slot 11|||3"
      ]),
      G("Andes infantry",[
        "inf|bn|1|Andes battalion · slot 1|||3",
        "inf|bn|2|Andes battalion · slot 2|||3",
        "inf|bn|3|Andes battalion · slot 3|||3",
        "inf|bn|4|Andes battalion · slot 4|||3"
      ]),
      G("Cavalry",[
        "cav|reg|C|Cavalry regiment||0|3",
        "cav|list|3|Three independent cavalry groups"
      ],"cav"),
      G("Artillery",[
        "art|list|4|Four artillery groups",
        "art|list|M|Mountain artillery group"
      ],"art"),
      G("Engineers",[
        "pioneer|bn|1|Engineer battalion · slot 1",
        "pioneer|bn|2|Engineer battalion · slot 2",
        "pioneer|bn|3|Engineer battalion · slot 3",
        "pioneer|bn|4|Engineer battalion · slot 4",
        "pioneer|bn|I1|Independent engineer battalion · slot 1",
        "pioneer|bn|I2|Independent engineer battalion · slot 2",
        "pioneer|co|S|Independent sapper company"
      ],"pioneer"),
      G("Aviation",[
        "air|list|A|Army air group"
      ],"air")
    ]);
  R("world-war-ii",1944,"GYE","Guayaquil · La Gloriosa","command","command","Guayaquil",
    "Three formations identified in the account of the uprising in Guayaquil. Their appearance together indicates participation in the fighting, without implying a permanent command relationship.",
    [["El Telégrafo · La Gloriosa in Guayaquil","https://www.eltelegrafo.com.ec/noticias/guayaquil-bicentenario/80/la-gloriosa-24-de-mayo-de-1944"]],[
      G("Army units",[
        "inf|bn|C|Batallón de Infantería Carchi",
        "art|bn|V|Grupo de Artillería Villamil",
        "pioneer|bn|Ch|Batallón de Ingenieros Chimborazo"
      ])
    ],"28 May 1944");
})();
