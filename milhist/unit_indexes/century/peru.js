"use strict";
(()=>{
  const {R,G}=window.Century;
  const refs={
    pedrera: ["Escuela Superior Conjunta · La Pedrera, 1911","https://www.esffaa.edu.pe/combate-la-pedrera/"],
    flotilla: ["Escuela Superior Conjunta · La Pedrera expedition","https://www.esffaa.edu.pe/combate-de-la-pedrera/"],
    establishment: ["Compendio de la historia general del Ejército · 1918 establishment","https://www.anlivepa.org/resol_pdf/compendio-de-la-historia-general-del-ejercito.pdf#page=26"],
    palace: ["Government of Peru · Palace guard history","https://www.gob.pe/institucion/minsa/noticias/32686-ministra-de-salud-participo-de-cambio-de-guardia-en-palacio-de-gobierno"],
    divisions: ["Compendio de la historia general del Ejército · Military regions","https://www.anlivepa.org/resol_pdf/compendio-de-la-historia-general-del-ejercito.pdf#page=28"],
    trujillo: ["Peruvian military justice archives · Trujillo, July 1932","https://caejm.fmp.gob.pe/wp-content/uploads/2025/12/jurista-24-febeb9a7-3937-4b39-a358-cafb7d849a17.pdf#page=108"],
    putumayo: ["Escuela Militar de Cadetes · Colombia–Peru war dispositions","https://www.esmic.edu.co/aym_images/files/Academia/2/EVOLUCI%C3%93N_DEL_USO_DE_LA_FUERZA_DEL_EJ%C3%89RCITO_NACIONAL_EN_EL_DESARROLLO_DE_OPERACIONES_MILITARES_TERRESTRES_PAG_171-234_compressed.pdf#page=106"],
    gueppi: ["Centro de Estudios Histórico Militares del Perú · Güeppí","https://cehmp.wordpress.com/2022/03/26/efemerides-26-de-marzo-de-1933-combate-de-gueppi-conflicto-con-colombia/"],
    north: ["Compendio de la historia general del Ejército · Northern Group","https://www.anlivepa.org/resol_pdf/compendio-de-la-historia-general-del-ejercito.pdf#page=80"],
    light: ["Compendio de la historia general del Ejército · Light divisions","https://www.anlivepa.org/resol_pdf/compendio-de-la-historia-general-del-ejercito.pdf#page=80"],
    amazon: ["Peruvian Navy · Naval operations during the 1941 conflict","https://archivohistoricodemarina.mil.pe/repo/data/DOCUMENTOS/BIBLIOTECA/LIBROS%20Y%20MISCELANEOS/LIBROS/pdf/Las%20Operaciones%20Navales%20durante%20el%20Conflicto%20con%20el%20Ecuador%20de%201941%20-%20Apuntes%20para%20su%20historia.pdf#page=62"],
    special: ["Triarius · Special Forces Detachment and Airborne Division","https://www.fuerzasmilitares.org/triarius/Boletin-Triarius-0080.pdf#page=24"],
    sinai: ["El Peruano · First UN contingent, 1973","https://www.elperuano.pe/noticia/227610-50-anos-de-la-primera-mision-del-batallon-peru-en-los-cuerpos-de-paz-de-la-onu"],
    east: ["El Peruano · Comaina post, 1981","https://elperuano.pe/noticia/114424-jornadas-de-victoria"],
    cenepa: ["Congress of Peru · BIS 25 and the Roosevelt patrol","https://www.congreso.gob.pe/Docs/comisiones2022/DefensaNacional/files/agendas_documentadas/agenda_ordinaria_08/pl_predictamen_3579_heroe_w.guzman_%283%29_06.12.22.pdf#page=4"],
    reserves: ["Universidad de Chile · Battle on the Cenepa River","https://repositorio.uchile.cl/bitstream/2250/138155/3/EL%20CONFLICTO%20POR%20EL%20RIO%20CENEPA.pdf#page=82"],
    lima: ["Municipalidad de Miraflores · Chavín de Huántar","https://www.gob.pe/institucion/munimiraflores-lima/noticias/605556-a-25-anos-de-la-operacion-chavin-de-huantar-que-libero-al-peru-de-las-garras-del-terrorismo"]
  };

  R("early",1911,"9","La Pedrera expedition","inf","bn","Caquetá River",
    "Óscar Benavides took about 300 infantrymen upriver. The Peruvian Navy gunboat América led the expedition from Iquitos.",[refs.pedrera,refs.flotilla],[
      G("Expeditionary force",["inf|bn|9|9th Infantry Battalion"]),
      G("River flotilla",["navy|list|A|América|Gunboat","navy|list|L|Loreto|Civilian launch","navy|list|T|Tarapoto|Civilian launch","navy|list|E|Estefita|Civilian launch"])
    ],"10–12 July 1911");
  const slots=(kind,level,count,title)=>Array.from({length:count},(_,i)=>`${kind}|${level}|${"ABCDEFG"[i]}|${title} ${"ABCDEFG"[i]}`);
  R("early",1918,"EP","Army establishment","inf","army","Peru",
    "The army history gives totals by arm for the start of 1918. Letters distinguish units within those totals where the return gives no official numbers.",[refs.establishment],[
      G("Infantry",[...slots("inf","reg",7,"Infantry Regiment"),...slots("mg","co",3,"Machine Gun Company")]),
      G("Mounted troops",slots("cav","bn",5,"Cavalry Regiment")),
      G("Artillery",[...slots("art","reg",3,"Mountain Artillery Regiment"),"heavy|reg|C|Coast Artillery Regiment","art|bn|M|Mountain Artillery Group"]),
      G("Engineers",["pioneer|bn|Z|Sapper Battalion",...slots("pioneer","co",2,"Sapper Company")])
    ]);
  R("interwar",1919,"GR","Republican Guard","guards","bn","Government Palace, Lima",
    "In 1919 infantry gendarmes of the Guardia Republicana took responsibility for the ceremonial guard at the palace.",[refs.palace],[
      G("Palace duty",["guards|bn|GR|Guardia Republicana Infantry Gendarmerie Battalion"])
    ]);
  R("interwar",1924,"AP","Palace Machine Gun Battalion","mg","bn","Lima",
    "The new battalion took over the watch from the Guardia Republicana. Infantry gendarmes initially filled its ranks. The Security Corps began replacing them in 1934.",[refs.palace],[
      G("Palace guard",["mg|bn|AP|Batallón de Ametralladoras de Palacio"])
    ]);
  R("interwar",1929,"V","Fifth Division","inf","division","Eastern Peru",
    "The Circunscripción de Montaña became the Fifth Division in 1929. Its mixed detachment changed designation at the same time.",[refs.divisions],[
      G("Redesignated formation",["inf|list|M|Mixed Brigade|Former Destacamento Mixto"])
    ]);
  R("interwar",1932,"I","First Division headquarters","inf","division","Lambayeque",
    "The division staff and 1st Infantry returned to Lambayeque while the army built their barracks in Piura.",[refs.divisions],[
      G("Returning elements",["hq|list|I|First Division headquarters","inf|reg|1|1st Infantry Regiment"])
    ],"February 1932");
  R("interwar",1932,"OD","O’Donovan barracks","inf","list","Trujillo",
    "The military inquiry identifies the garrison at the outbreak of the Trujillo uprising. Only part of the infantry regiment occupied the barracks.",[refs.trujillo],[
      G("Garrison",["art|reg|1|1st Artillery Regiment","inf|list|1|1st Infantry Regiment detachment"])
    ],"6–7 July 1932");
  R("interwar",1933,"IQ","Iquitos military region","inf","list","Loreto",
    "A Colombian staff study identifies the garrison by arm in the conflict over Leticia. It reports a 400-man Civil Guard contingent and ten aircraft.",[refs.putumayo],[
      G("Military region headquarters",["inf|reg|RI|Infantry Regiment","art|bn|GA|Artillery Group","cav|co|EC|Cavalry Squadron","pioneer|bn|BI|Engineer Battalion","guards|list|GC|Civil Guard contingent"]),
      G("Air flotilla",["airforce|list|R|Six reconnaissance and bombing seaplanes","airforce|list|C|Four fighter-bombers"])
    ]);
  R("interwar",1933,"G","Güeppí and the frontier posts","inf","list","Putumayo and Napo rivers",
    "Captain Víctor Tenorio commanded 194 officers and men at Güeppí. The garrisons at Pantoja and Puerto Arturo appear separately in the Colombian account.",[refs.putumayo,refs.gueppi],[
      G("Güeppí",["inf|co|G|Reinforced infantry company","art|list|A|Gun crews","mg|list|M|Machine gun teams"]),
      G("Other posts",["inf|bn|P|Pantoja infantry battalion","inf|list|PA|Puerto Arturo detachment|One officer and 30 men"])
    ],"26 March 1933");
  R("world-war-ii",1941,"AN","Agrupamiento Norte","inf","corps","Northern frontier",
    "General Eloy Ureta led the grouping formed on 11 January for the frontier with Ecuador. Its two light divisions covered separate sectors. The army history lists the following additional units and reinforcements.",[refs.north,refs.light],[
      G("Light divisions",["inf|list|I|I Light Division|Zarumilla","inf|list|VIII|VIII Light Division|Chira–Macará"]),
      G("Group troops",["inf|bn|31|31st Infantry Battalion","cav|bn|5|5th Cavalry Regiment","cav|bn|7|7th Cavalry Regiment","armor|list|T|Twelve tanks","art|bn|6|6th Artillery Group","aa|list|1|1st Antiaircraft Section"]),
      G("Communications and transport",["signal|co|1|1st Signal Company","train|co|AT|Motor Transport Company"])
    ]);
  R("world-war-ii",1941,"I","I Light Division","inf","division","Zarumilla sector",
    "Colonel Luis Vinatea commanded the western sector. Lieutenant Colonel Manuel Odría served as chief of staff. The 19th Battalion supplied a support company to the other division.",[refs.light],[
      G("Infantry",["inf|bn|1|1st Infantry Battalion","inf|bn|5|5th Infantry Battalion","inf|bn|19|19th Infantry Battalion"]),
      G("Support and services",["art|bn|1|1st Artillery Group","pioneer|bn|1|1st Sapper Battalion","train|list|T|Divisional train and services"])
    ]);
  R("world-war-ii",1941,"VIII","VIII Light Division","inf","division","Chira–Macará sector",
    "Colonel César Salazar commanded this sector. The division had two infantry battalions and a separate support company drawn from the 19th Battalion.",[refs.light],[
      G("Divisional troops",["inf|bn|3|3rd Infantry Battalion","inf|bn|20|20th Infantry Battalion","inf|co|8|8th Support Company|Detached from the 19th Infantry Battalion","art|bn|8|8th Artillery Group"])
    ]);
  R("world-war-ii",1941,"V","Northeastern theater","inf","list","Iquitos and the Amazon basin",
    "Garrisons of the Fifth Region relied on river transport from Iquitos. The naval history lists the army, river force and air corps separately.",[refs.amazon],[
      G("Army and navy",["inf|list|V|Jungle Division · Fifth Region","navy|list|FA|Amazon River Force"]),
      G("51st Air Squadron",["airforce|list|81|81st Combat Flight","airforce|list|101|101st Transport Flight"])
    ]);
  R("cold-war",1965,"FE","Special Forces Detachment","airborne","list","Mesa Pelada, La Convención",
    "The army assigned the detachment to operations against the Movimiento de Izquierda Revolucionaria in the mountains of Cusco.",[refs.special],[
      G("Field element",["airborne|list|FE|Destacamento de Fuerzas Especiales"])
    ],"1965–66");
  R("cold-war",1970,"DAT","Airborne Division · Operation Socorro","airborne","division","Callejón de Huaylas",
    "After the earthquake, the division established an airlift to carry food, tents and blankets. Engineers worked to restore roads near Yungay and Ranrahirca.",[refs.special],[
      G("Disaster relief",["airborne|list|DAT|Airborne Division battalion contingents","pioneer|list|I|Engineer personnel"])
    ]);
  R("cold-war",1973,"PE","First UN peacekeeping contingent","inf","bn","Lima to the Middle East",
    "The government assembled Batallón Perú at the request of the United Nations to help supervise the Middle East ceasefire.",[refs.sinai],[
      G("Expeditionary unit",["inf|bn|PE|Batallón Perú"])
    ]);
  R("cold-war",1981,"25","Callao Jungle Infantry Battalion","inf","bn","Comaina, Cordillera del Cóndor",
    "The post commander, NCO Homero Bocanegra, reported helicopter movements north of Comaina on 11 January. The post was one element of the battalion.",[refs.east],[
      G("Parent formation and outpost",["inf|bn|25|25th Jungle Infantry Battalion “Callao”","recon|list|PV|Comaina observation post"])
    ],"11 January 1981");
  R("modern",1995,"25","Roosevelt patrol","inf","bn","Upper Cenepa",
    "The congressional account identifies 20 regulars from the 25th Jungle Infantry Battalion in the patrol. The battalion chart shows the parent unit.",[refs.cenepa],[
      G("Patrol and parent unit",["inf|bn|25|25th Jungle Infantry Battalion","recon|list|R|Roosevelt patrol|20 regulars"])
    ],"26 January 1995");
  R("modern",1995,"7","Cenepa reinforcements","inf","list","Northern Peru",
    "A Chilean study identifies three sources of reinforcements. The special forces staged through Piura before moving forward.",[refs.reserves],[
      G("Reinforcing formations",["inf|list|7|7th Infantry Division|Chiclayo","motor|bn|CA|Motorized Infantry Battalion|Cajamarca","airborne|list|FE|Special Forces Detachment|Lima"])
    ]);
  R("modern",1997,"CH","Operation Chavín de Huántar","command","list","San Isidro, Lima",
    "Army commandos and naval infantry jointly carried out the hostage rescue at the Japanese ambassador’s residence.",[refs.lima],[
      G("Joint rescue force",["inf|list|CE|Army commandos","marine|list|IM|Naval infantry contingent"])
    ],"22 April 1997");

  R("world-war-ii",1939,"EP","Six-division army · establishment","army","army","Peru",
    "Five ordinary divisions and one special division formed the higher commands. These slots show national branch totals. Each infantry battalion had five companies including one machine-gun company. Each artillery group had three batteries of four guns.",
    [["League of Nations · 1939 Armaments Year-Book · Peru · composition of the army","https://deriv.nls.uk/dcn23/1939/7130/193971305.23.pdf#page=281"]],[
      G("Infantry",[
        "inf|bn|1|Infantry battalion · slot 1|||4",
        "inf|bn|2|Infantry battalion · slot 2|||4",
        "inf|bn|3|Infantry battalion · slot 3|||4",
        "inf|bn|4|Infantry battalion · slot 4|||4",
        "inf|bn|5|Infantry battalion · slot 5|||4",
        "inf|bn|6|Infantry battalion · slot 6|||4",
        "inf|bn|7|Infantry battalion · slot 7|||4",
        "inf|bn|8|Infantry battalion · slot 8|||4",
        "inf|bn|9|Infantry battalion · slot 9|||4"
      ]),
      G("Cavalry",[
        "cav|reg|1|Cavalry regiment · slot 1||0|3",
        "cav|reg|2|Cavalry regiment · slot 2||0|3",
        "cav|reg|3|Cavalry regiment · slot 3||0|3",
        "cav|reg|4|Cavalry regiment · slot 4||0|3"
      ],"cav"),
      G("Artillery group · slot 1",[
        {"kind":"art","level":"co","title":"Battery 1","short":"1","pieces":4,"note":"Four guns."},
        {"kind":"art","level":"co","title":"Battery 2","short":"2","pieces":4,"note":"Four guns."},
        {"kind":"art","level":"co","title":"Battery 3","short":"3","pieces":4,"note":"Four guns."}
      ],"art","bn","1"),
      G("Artillery group · slot 2",[
        {"kind":"art","level":"co","title":"Battery 1","short":"1","pieces":4,"note":"Four guns."},
        {"kind":"art","level":"co","title":"Battery 2","short":"2","pieces":4,"note":"Four guns."},
        {"kind":"art","level":"co","title":"Battery 3","short":"3","pieces":4,"note":"Four guns."}
      ],"art","bn","2"),
      G("Artillery group · slot 3",[
        {"kind":"art","level":"co","title":"Battery 1","short":"1","pieces":4,"note":"Four guns."},
        {"kind":"art","level":"co","title":"Battery 2","short":"2","pieces":4,"note":"Four guns."},
        {"kind":"art","level":"co","title":"Battery 3","short":"3","pieces":4,"note":"Four guns."}
      ],"art","bn","3"),
      G("Artillery group · slot 4",[
        {"kind":"art","level":"co","title":"Battery 1","short":"1","pieces":4,"note":"Four guns."},
        {"kind":"art","level":"co","title":"Battery 2","short":"2","pieces":4,"note":"Four guns."},
        {"kind":"art","level":"co","title":"Battery 3","short":"3","pieces":4,"note":"Four guns."}
      ],"art","bn","4"),
      G("Artillery group · slot 5",[
        {"kind":"art","level":"co","title":"Battery 1","short":"1","pieces":4,"note":"Four guns."},
        {"kind":"art","level":"co","title":"Battery 2","short":"2","pieces":4,"note":"Four guns."},
        {"kind":"art","level":"co","title":"Battery 3","short":"3","pieces":4,"note":"Four guns."}
      ],"art","bn","5"),
      G("Air defence and engineers",[
        "aa|co|AA|Anti-aircraft company",
        "pioneer|bn|1|Engineer battalion · slot 1",
        "pioneer|bn|2|Engineer battalion · slot 2",
        "pioneer|bn|3|Engineer battalion · slot 3",
        "pioneer|bn|4|Engineer battalion · slot 4"
      ],"pioneer"),
      G("Aviation · 80 aircraft",[
        "air|list|2|Two military training squadrons",
        "air|list|2|Two naval training squadrons",
        "air|list|M|Mountain training squadron",
        "recon|list|M|Mountain reconnaissance squadron"
      ],"air")
    ]);
  R("world-war-ii",1943,"AM","Agrupamiento Mecanizado","armor","command","Peru",
    "The mechanised group acquired engineer, anti-aircraft and anti-tank companies during 1943. Each carried the number 13. The internal battalion charts illustrate typical organisation.",
    [["Compendio de la historia general del Ejército · mechanisation","https://www.anlivepa.org/resol_pdf/compendio-de-la-historia-general-del-ejercito.pdf#page=29"]],[
      G("Manoeuvre",[
        "armor|bn|T|Batallón de Carros",
        "recon|list|RE|Grupo de Reconocimiento y Exploración"
      ],"armor"),
      G("Companies added during 1943",[
        "pioneer|co|13|Compañía de Ingeniería 13",
        "aa|co|13|Compañía Antiaérea 13",
        "at|co|13|Compañía Antitanque 13"
      ],"pioneer")
    ]);
})();
