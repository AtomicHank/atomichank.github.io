"use strict";
(()=>{
  const {R,G}=window.Century;
  const refs={
    tachira: ["Diccionario de Historia de Venezuela · José María García Velasco","https://bibliofep.fundacionempresaspolar.org/dhv/entradas/g/garcia-velasco-jose-maria/"],
    victoria: ["Fundación Empresas Polar · Battle of La Victoria","https://bibliofep.fundacionempresaspolar.org/dhv/entradas/l/la-victoria-batalla-de-2/"],
    orinoco: ["Fundación Empresas Polar · Battle of Ciudad Bolívar","https://bibliofep.fundacionempresaspolar.org/dhv/entradas/c/ciudad-bolivar-batalla-de/"],
    lopez: ["Diccionario de Historia de Venezuela · Eleazar López Contreras","https://bibliofep.fundacionempresaspolar.org/dhv/entradas/l/lopez-contreras-eleazar/"],
    students: ["Fundación Empresas Polar · Caracas and the April 1928 rising","https://bibliofep.fundacionempresaspolar.org/dhv/entradas/c/caracas/"],
    wing: ["Froilán Ramos-Rodríguez · Venezuelan military aviation, 1920–36","https://www.academia.edu/6522447/Revista_Ma%C3%B1ongo_No_41_2013_en_Dossier_sobre_la_Historia_Militar_Historia_Naval_y_las_Relaciones_Civiles_y_Militares_en_Hispanoam%C3%A9rica"],
    flight: ["Aviación Militar · First aviation regiment and flights","https://valorespatriosv.blogspot.com/p/anecdotas.html"],
    army: ["Diccionario de Historia de Venezuela · Fuerzas Armadas","https://bibliofep.fundacionempresaspolar.org/dhv/entradas/f/fuerzas-armadas/"],
    oct: ["Carlos Alarico Gómez · The October 1945 uprising","https://revista.svhm.org.ve/ediciones/2021/1-2/art-5"],
    groups: ["Military aviation chronicle · Reorganization at Boca de Río","https://es.slideshare.net/slideshow/el-primer-medio-siglo-de-vida-del-historico-ejemplar-y-referencial-grupo-aereo-de-caza-n-11-y-su-diablo-flameante-en-la-centuria-inicial-de-la-aviacion-militar-venezolana/282874774?nway-content_model=A"],
    catia: ["Según Milton · Uprising of 1 January 1958","https://www.segunmilton.com/post/no-151-alzamiento-del-1ro-de-enero-de-1958"],
    marine: ["Tiempo y Espacio 64 · Carúpano government forces","https://ve.scielo.org/pdf/te/v25n64/art24.pdf#page=26"],
    port: ["Tiempo y Espacio 64 · Naval uprising at Puerto Cabello","https://ve.scielo.org/pdf/te/v25n64/art24.pdf#page=28"],
    loyal: ["Tiempo y Espacio 64 · Relief forces at Puerto Cabello","https://ve.scielo.org/pdf/te/v25n64/art24.pdf#page=33"],
    action: ["Fundación Empresas Polar · El Porteñazo","https://bibliofep.fundacionempresaspolar.org/dhv/entradas/i/insurreccion-de-puerto-cabello/"],
    feb: ["Fundación Empresas Polar · 4 de febrero de 1992","https://bibliofep.fundacionempresaspolar.org/dhv/entradas/4/4-de-febrero-de-1992/"],
    nov: ["Fundación Empresas Polar · 27 de noviembre de 1992","https://bibliofep.fundacionempresaspolar.org/dhv/entradas/2/27-de-noviembre-de-1992/"],
    force: ["Century of Flight · Venezuelan Air Force","https://www.century-of-flight.freeola.com/Aviation%20history/jet%20age/venezuela.htm"],
    vargas: ["Inter-American Commission on Human Rights · Blanco Romero case, p. 20","https://www.cidh.oas.org/demandas/12.256%2012.258%20y%2012.307%20Blanco%20Romero%20y%20otros%20Venezuela%2030jun04%20ESP.pdf#page=20"]
  };

  const foot=(name,place="")=>`inf|bn|${name.slice(0,2)}|${name} Infantry Battalion|${place}`;
  R("early",1902,"T","Tocuyito Battalion","inf","list","Venezuela",
    "José María García Velasco commanded Tocuyito in 1901–02. In February 1902 he led the expedition to Táchira against Carlos Rangel Garbiras.",[refs.tachira],[
      G("García Velasco’s command",[foot("Tocuyito")])
    ],"1901–02");
  R("early",1902,"LV","Battle of La Victoria · Government positions","command","army","La Victoria, Aragua",
    "President Cipriano Castro commanded the government army with Diego Bautista Ferrer as chief of staff. The Táchira Division held the center between the two wings.",[refs.victoria],[
      G("Northern and central sectors",["inf|list|A|Aragua troops|Francisco Linares Alcántara","inf|bn|R|Emilio Ríos’s battalion|Supported by one artillery piece","inf|list|T|Táchira Division|Pedro María Cárdenas"]),
      G("Southern sector",["guards|list|GH|Presidential Honor Guard|Ovidio Pérez Bustamante","inf|list|S|Southern heights|Modesto Castro, Régulo Olivares and Román Moreno"])
    ],"October 1902");
  R("early",1902,"G","La Victoria · Reinforcements from Los Teques","inf","list","La Victoria, Aragua",
    "Juan Vicente Gómez arrived on 13 October with an ammunition reserve, a battery and reinforcements that included Leopoldo Baptista’s division.",[refs.victoria],[
      G("Relief force",[foot("Gómez"),foot("Mendoza"),"art|co|A|Artillery battery","inf|list|T|Trujillo Division|Leopoldo Baptista"])
    ],"13 October 1902");
  R("early",1903,"CB","Ciudad Bolívar · Orinoco expedition","navy","list","La Guaira to Ciudad Bolívar",
    "Three steamers carried Gómez’s expedition of about 3,000 men. The gunboat Miranda joined during the stop at Carúpano. Román Delgado Chalbaud directed naval fire during the siege.",[refs.orinoco],[
      G("Expedition vessels",["navy|list|R|Restaurador|Steamer","navy|list|B|Bolívar|Steamer","navy|list|Z|Zamora|Steamer","navy|list|M|Miranda|Gunboat"])
    ],"June–July 1903");
  R("early",1914,"17","17th Battalion · Rivas","inf","list","Caracas",
    "Eleazar López Contreras returned to active duty as the battalion’s first commander in February 1914. He continued to hold battalion commands in Caracas until 1919.",[refs.lopez],[
      G("Battalion command",["inf|bn|17|17th Battalion · Rivas|Eleazar López Contreras"])
    ],"February 1914");

  R("interwar",1928,"M","Miraflores uprising","inf","list","Caracas",
    "The battalion on guard duty at the presidential palace rose against the Gómez government. Civilians, many of them students, joined the attempt to seize the San Carlos barracks.",[refs.students],[
      G("Army contingent",["inf|bn|M|Battalion on duty at Miraflores"])
    ],"7 April 1928");
  R("interwar",1930,"V","Venezuela Aviation Group","airforce","list","Maracay",
    "The Military Aviation School supplied the pilots for Venezuela’s first tactical aviation group. The Ministry of War and Navy later grouped the flying units under a regimental headquarters.",[refs.wing,refs.flight],[
      G("Military aviation",["airforce|list|E|Military Aviation School","airforce|list|V|Venezuela Aviation Group"])
    ]);
  R("interwar",1936,"1","1st Military Aviation Regiment","airforce","reg","Venezuela",
    "The regiment answered to the Ministry of War and Navy. The Venezuela group organized pilots and mechanics into four specialist flights.",[refs.flight,refs.wing],[
      G("Venezuela Aviation Group",["airforce|list|C|Fighter flight","airforce|list|B|Bombardment flight","airforce|list|R|Reconnaissance flight","airforce|list|V|Coastal patrol flight"])
    ],"30 January 1936");
  R("interwar",1938,"1","1st Infantry Battalion · Venezuela","inf","list","Venezuela",
    "The Ministry of War and Navy intended the new battalion to serve as the model for subsequent infantry formations under its reorganization plan.",[refs.army],[
      G("New formation",["inf|bn|1|1st Battalion · Venezuela"])
    ],"31 August 1938");

  R("world-war-ii",1945,"B","October coup · Bolívar barracks","inf","list","Maracay",
    "Colonel José Anselmi Moreno commanded the two battalions at Bolívar barracks when insurgents seized the installation during the overthrow of Isaías Medina Angarita.",[refs.oct],[
      G("Bolívar garrison",[foot("Caracas"),"armor|bn|MB|Motoblindado Battalion"])
    ],"18 October 1945");
  R("world-war-ii",1945,"P","October coup · Páez and Sucre barracks","inf","list","Maracay",
    "The Páez garrison resisted the coup. Lieutenant Luis Álvarez Delgado led the infantry defense against tanks under Lieutenant Valentín Moncada Vidal. Sucre was the last local barracks to surrender.",[refs.oct],[
      G("Páez barracks",["inf|bn|P|Garrison infantry battalion|Government troops"]),
      G("Opposing armor",["armor|list|T|Tank detachment|Insurgent troops"]),
      G("Sucre barracks",["inf|list|S|Government garrison"])
    ],"October 1945");

  R("cold-war",1948,"AV","Boca de Río · Air groups","airforce","list","Boca de Río Air Base",
    "Two mixed groups replaced the 1st Aviation Regiment. Major Ángel Ramírez commanded the fighter and reconnaissance group.",[refs.groups],[
      G("9th Mixed Group",["airforce|list|C|Fighter Squadron","airforce|list|R|Reconnaissance Squadron"]),
      G("10th Mixed Group",["airforce|list|10|Bombardment and Transport Group"])
    ],"12 March 1948");
  R("cold-war",1958,"U","January uprising · Urdaneta barracks","armor","list","Catia, Caracas",
    "Colonel Trejo took the barracks during the uprising against Marcos Pérez Jiménez. The two resident units combined mobile armor and field artillery.",[refs.catia],[
      G("Barracks units",["armor|bn|1|1st Motoblindado Battalion · José Francisco Bermúdez|M18 Hellcats, M3 half-tracks and M8 Greyhounds","art|bn|A|Ayacucho Field Artillery Group"])
    ],"1 January 1958");
  R("cold-war",1962,"C","Carúpano uprising · Government column","inf","list","Carúpano, Sucre",
    "The government sent army battalions from three cities and marine infantry by sea. The 2nd Marines subsequently became the center of a separate revolt in Puerto Cabello.",[refs.marine,refs.port],[
      G("Army battalions",[foot("Mariño","Cumaná"),foot("Sucre","Maturín"),foot("Urdaneta","Ciudad Bolívar")]),
      G("Marine battalions",["marine|bn|1|1st Marine Infantry Battalion · Simón Bolívar|La Guaira","marine|bn|2|2nd Marine Infantry Battalion · Rafael Urdaneta|Puerto Cabello"]),
      G("Transport",["navy|list|13|LSM-T13","navy|list|14|LSM-T14"])
    ],"May 1962");
  R("cold-war",1962,"PC","Puerto Cabello · Naval insurgents","marine","list","Puerto Cabello",
    "Rebel officers led by Pedro Medina Silva took the marine battalion and detained the commanders of the base, fleet and destroyer division. The command posts indicate facilities seized.",[refs.port,refs.action],[
      G("Rebel formation",["marine|bn|2|2nd Marine Infantry Battalion · Rafael Urdaneta"]),
      G("Headquarters seized",["navy|list|B|Naval Base","navy|list|E|Fleet Command","navy|list|I|I Destroyer Division"])
    ],"2 June 1962");
  R("cold-war",1962,"IV","Puerto Cabello · Government forces","inf","list","Carabobo",
    "Colonel Alfredo Monch of IV Division directed the government response. Infantry came from Valencia, Barquisimeto and Maracay, with armor and artillery from Maracay.",[refs.loyal,refs.action],[
      G("Infantry",[foot("Carabobo","Valencia"),foot("Piar","Barquisimeto"),foot("Girardot","Maracay"),"airborne|list|P|Paratroopers|Maracay"]),
      G("Reinforcements",["armor|bn|BA|Bravos de Apure Armored Battalion|About 20 AMX-13 tanks","art|co|S|Battery, Salom Artillery Group","guards|list|55|55th National Guard Detachment"])
    ],"June 1962");

  const feb=(n,title,station,note,groups)=>R("modern",1992,n,"February coup attempt · "+title,"inf","list",station,note,[refs.feb],groups,"3–4 February 1992");
  feb("C","Capital insurgents","Caracas and Miranda","The mutiny drew elements of several commands. Two additional companies from outside Caracas were stopped before they reached the capital.",[
    G("Insurgent units",["airborne|bn|JC|José Leonardo Chirinos Parachute Battalion","airborne|bn|AB|Antonio Nicolás Briceño Battalion","recon|bn|A|Ayala Motorized Cavalry Group","pioneer|co|C|Company, Agustín Codazzi Engineer Regiment","art|bn|R|José Félix Ribas Artillery Group"]),
    G("Intercepted reinforcements",["armor|co|T|Tank company, Valencia Armored Brigade","at|co|M|MAPAT antitank missile company|San Juan de los Morros"])
  ]);
  feb("G","Capital defenders","Caracas and Miranda","Presidential security troops and police defended the official residence. Government forces included some of the Ayala unit’s vehicles alongside the 31st Brigade.",[
    G("Presidential residence",["guards|bn|G|Presidential guard battalion","guards|list|S|Sucre municipal police","guards|list|D|DISIP personnel"]),
    G("Other government forces",[foot("Simón Bolívar"),"inf|list|31|31st Infantry Brigade","armor|list|A|Ayala armored elements","guards|list|51|51st National Guard Detachment"])
  ]);
  feb("M","Maracay garrison","Maracay","Three parachute battalions and two other battalions rebelled. Letters distinguish the three slots in the source’s brigade total.",[
    G("41st Parachute Infantry Brigade",["A","B","C"].map(k=>`airborne|bn|${k}|Parachute battalion ${k}`),"airborne","brigade","41"),
    G("Other insurgent units",["inf|bn|GS|García de Sena Battalion|Lieutenant Colonel Jesús Urdaneta Hernández","inf|bn|GV|General Vásquez Cazadores Battalion|Lieutenant Colonel Jesús Ortiz Contreras"])
  ]);
  feb("V","Valencia and Maracaibo","Carabobo and Zulia","Insurgents mobilized separate groups in the two state capitals. Valencia’s group included signals and honor guard companies.",[
    G("Valencia",["armor|bn|PT|Pedro León Torres Armored Battalion","art|bn|L|Lara Field Artillery Group","train|bn|JL|José G. Lugo Support Battalion","signal|co|C|Communications Company","guards|co|H|Honor Guard Company"]),
    G("Maracaibo",["mech|bn|FA|Francisco Aramendi Mechanized Infantry Battalion","aa|co|A|Air defense battery","art|bn|PF|Pedro María Freites Field Artillery Group"])
  ]);
  R("modern",1992,"AV","November coup attempt · Air units","airforce","list","Venezuela",
    "Air Force General Francisco Visconti was among the leaders of the second attempted coup that year. These air groups supported the uprising.",[refs.nov,refs.force],[
      G("Participating elements",["airforce|list|10|10th Special Operations Group","airforce|list|11|11th Fighter Group"])
    ],"27 November 1992");
  R("modern",1999,"422","Vargas deployment · 422nd Parachute Infantry","airborne","list","Caraballeda, Vargas",
    "A military response reproduced by the Inter-American Commission on Human Rights places this unit in the area during the Vargas emergency.",[refs.vargas],[
      G("Army presence",["airborne|bn|422|422nd Parachute Infantry Battalion · Coronel Antonio Nicolás Briceño"])
    ],"21 December 1999");

  R("world-war-ii",1939,"EV","Army reorganisation · nine brigades","army","army","Venezuela",
    "The yearbook counted 43 infantry battalions in nine brigades. The new Batallón Venezuela was the nucleus for reorganisation. One example shows the battalion chart without assigning unsupported numbers to the other battalions.",
    [["League of Nations · 1939 Armaments Year-Book · Venezuela · army and National Guard","https://deriv.nls.uk/dcn23/1939/7130/193971305.23.pdf#page=376"]],[
      G("Infantry",[
        "inf|list|43|43 battalions in nine brigades",
        "inf|bn|V|Batallón Venezuela · model formation"
      ]),
      G("Cavalry",[
        "cav|reg|C|Cavalry regiment||0|6"
      ],"cav"),
      G("Artillery",[
        "art|list|5|Five fortress and coastal artillery groups",
        "art|list|F|Field artillery regiment",
        "mg|co|MG|Machine-gun company"
      ],"art"),
      G("Air regiment",[
        "air|list|F|Fighter squadron",
        "air|list|N|Night bombing squadron",
        "air|list|RB|Reconnaissance and bombing squadron",
        "air|list|CD|Coastal surveillance and defence squadron"
      ],"air","reg","A"),
      G("National Guard",[
        "police|list|T|Territorial service",
        "police|list|F|Frontier service"
      ],"police")
    ]);
})();
