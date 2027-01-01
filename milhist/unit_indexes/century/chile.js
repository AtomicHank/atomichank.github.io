"use strict";
(()=>{
  const {R,G}=window.Century;
  const refs={
    southern: ["Academia de Historia Militar · Historia del Ejército de Chile VIII, Magallanes","https://www.academiahistoriamilitar.cl/academia/wp-content/uploads/2021/11/Historia-del-Ejercito-de-Chile-Tomo-08_compressed.pdf#page=46"],
    reforms: ["Academia de Historia Militar · Anuario 3, army reforms","https://www.academiahistoriamilitar.cl/academia/wp-content/uploads/2018/04/anuario3.pdf#page=35"],
    caupo: ["Chilean Army · Caupolicán from Lautaro to Porvenir","https://www.ejercito.cl/prensa/visor/destacamento-motorizado-n-11-caupolican-el-dos-veces-primero-cumple-160-anos-al-servicio-del-pais"],
    division: ["Sergio Rosales · 1906 military reform, June 1909 returns","https://www.academiahistoriamilitar.cl/academia/wp-content/uploads/2019/01/A%C3%B1o-de-la-Reforma.-Sergio-Rosales.-2017-2018.pdf#page=65"],
    northern: ["Academia de Historia Militar · Historia del Ejército de Chile VIII, northern garrisons","https://www.academiahistoriamilitar.cl/academia/wp-content/uploads/2021/11/Historia-del-Ejercito-de-Chile-Tomo-08_compressed.pdf#page=41"],
    mobil: ["Academia de Historia Militar · 1920, La Movilización, divisional organization","https://www.academiahistoriamilitar.cl/academia/wp-content/uploads/2021/01/libro_1920_31dic.pdf#page=27"],
    crisis: ["Academia de Historia Militar · 1920, La Movilización, concentration orders","https://www.academiahistoriamilitar.cl/academia/wp-content/uploads/2021/01/libro_1920_31dic.pdf#page=38"],
    reform30: ["Academia de Historia Militar · Historia del Ejército de Chile VIII, 1930 reductions","https://www.academiahistoriamilitar.cl/academia/wp-content/uploads/2021/11/Historia-del-Ejercito-de-Chile-Tomo-08_compressed.pdf#page=329"],
    combat: ["Sandrino Vergara · El combate de Talcahuano, September muster rolls","https://www.academiahistoriamilitar.cl/academia/wp-content/uploads/2018/06/Combate-Talcahuano-Sandrino-Vergara.pdf#page=103"],
    talc: ["Sandrino Vergara · Talcahuano, formations and establishments","https://www.academiahistoriamilitar.cl/academia/wp-content/uploads/2018/06/Combate-Talcahuano-Sandrino-Vergara.pdf#page=118"],
    bulnes: ["Academia de Historia Militar · Anuario 19, Fort Bulnes","https://www.academiahistoriamilitar.cl/academia/wp-content/uploads/2018/04/anuario19.pdf#page=77"],
    school: ["Academia de Historia Militar · Chilean armored units, 1944–82","https://www.academiahistoriamilitar.cl/academia/wp-content/uploads/2020/10/Org.-Unid.-Blindadas.-PERSP.-PHE.-JUL.2019.pdf#page=14"],
    north: ["Academia de Historia Militar · Mechanization and armor, 1948–57","https://www.academiahistoriamilitar.cl/academia/wp-content/uploads/2020/10/Org.-Unid.-Blindadas.-PERSP.-PHE.-JUL.2019.pdf#page=17"],
    scouts: ["Academia de Historia Militar · Mechanized groups and armor school","https://www.academiahistoriamilitar.cl/academia/wp-content/uploads/2020/10/Org.-Unid.-Blindadas.-PERSP.-PHE.-JUL.2019.pdf#page=20"],
    tanks: ["Academia de Historia Militar · Armored battalions and companies, 1969–76","https://www.academiahistoriamilitar.cl/academia/wp-content/uploads/2020/10/Org.-Unid.-Blindadas.-PERSP.-PHE.-JUL.2019.pdf#page=22"],
    central: ["Horman and Teruggi case · Testimony on Agrupación Santiago Centro","https://expedientesdelarepresion.cl/wp-content/uploads/2018/03/sentencia-caso-charles-horman-y-frank-teruggi.pdf#page=72"],
    azapa: ["Academia de Historia Militar · Azapa Engineer Regiment","https://www.academiahistoriamilitar.cl/academia/wp-content/uploads/2026/03/1.-A-ARTICULO-H.-VILLAGRA-DE-SEMINARIO-ARICA-.docx.pdf#page=19"],
    south: ["CESIM · La Ruta Austral Antártica del Ejército de Chile","https://www.cesim.cl/wp-content/uploads/2024/08/La-Ruta-Austral-Antartica-del-Ejercito-de-Chile.pdf#page=132"],
    natales: ["Historia del Ejército de Chile IV · Puerto Natales","https://www.academiahistoriamilitar.cl/academia/wp-content/uploads/2025/09/TOMO-IV-Historia_digital.pdf#page=276"],
    mag: ["Academia de Historia Militar · 1978, Vivencias de quienes estuvieron en las trincheras","https://www.academiahistoriamilitar.cl/academia/wp-content/uploads/2020/10/1978-Vivencias.-PERSP.-AFR.-DIC.2018.pdf#page=33"],
    reinforcement: ["Historia del Ejército de Chile IV · Formation of southern reinforcements","https://www.academiahistoriamilitar.cl/academia/wp-content/uploads/2025/09/TOMO-IV-Historia_digital.pdf#page=291"],
    plateau: ["Historia del Ejército de Chile IV · Northern deployments","https://www.academiahistoriamilitar.cl/academia/wp-content/uploads/2025/09/TOMO-IV-Historia_digital.pdf#page=268"],
    fusion: ["Historia del Ejército de Chile IV · Armored cavalry reorganization","https://www.academiahistoriamilitar.cl/academia/wp-content/uploads/2025/09/TOMO-IV-Historia_digital.pdf#page=310"],
    cavalry: ["Historia del Ejército de Chile IV · Armored cavalry stations","https://www.academiahistoriamilitar.cl/academia/wp-content/uploads/2025/09/TOMO-IV-Historia_digital.pdf#page=311"],
    air: ["Historia del Ejército de Chile IV · Army aviation","https://www.academiahistoriamilitar.cl/academia/wp-content/uploads/2025/09/TOMO-IV-Historia_digital.pdf#page=179"],
    corps: ["Historia del Ejército de Chile IV · New formations in 1992–93","https://www.academiahistoriamilitar.cl/academia/wp-content/uploads/2025/09/TOMO-IV-Historia_digital.pdf#page=385"],
    leo: ["Historia del Ejército de Chile IV · Leopard 1V distribution plan","https://www.academiahistoriamilitar.cl/academia/wp-content/uploads/2025/09/TOMO-IV-Historia_digital.pdf#page=389"],
    mountain: ["Chilean Army · Service in the Los Ángeles Regiment","https://ejercito.cl/prensa/visor/sargento-2-patricio-carmona-la-lancha-capitan-ihl-es-una-gran-contribucion-a-la-soberania-efectiva"]
  };

  const ri=(n,name,place="",b="",c="")=>`inf|reg|${n}|Infantry Regiment ${n} · ${name}|${place}|${b}|${c}`;
  const sq=(n,name)=>`recon|co|${n}|Reconnaissance Squadron ${n}|${name}`;
  const tank=(note="")=>`armor|co|T|Tank Company|${note}`;
  const mech=(note="")=>`mech|co|I|Armored Infantry Company|${note}`;
  const repair="train|co|M|Maintenance Company";
  R("early",1901,"M","Punta Arenas garrison","inf","list","Magallanes",
    "The army organized a company in Punta Arenas under the name Maipú. It subsequently took the name Carrera Pinto before transferring north.",[refs.southern],[
      G("Permanent troops",["inf|co|M|Maipú Company"])
    ]);
  R("early",1906,"E","Infantry reorganization","inf","list","Chile",
    "The army formed two machine gun groups for existing regiments and reestablished Caupolicán in the south. Each group appears alongside its parent regiment.",[refs.reforms,refs.caupo],[
      G("New machine gun detachments",[ri(3,"Yungay"),"mg|list|Y|Yungay machine gun group",ri(8,"Valdivia"),"mg|list|V|Valdivia machine gun group"]),
      G("Lautaro",["inf|reg|C|Caupolicán Infantry Regiment|Reestablished on 15 May"])
    ]);
  R("early",1909,"I","I Military Division · Infantry returns","inf","division","Tacna",
    "Each regiment mustered four of its six authorized companies across two battalions. The charts show two companies per battalion to illustrate that strength. Totals come from the June return.",[refs.division,refs.northern],[
      G("1st Infantry Brigade",[ri(4,"Rancagua","366 personnel",2,2),ri(5,"Carampangue","497 personnel",2,2)],"inf","brigade","1"),
      G("2nd Infantry Brigade",[ri(7,"Esmeralda","486 personnel",2,2),ri(13,"O’Higgins","301 personnel",2,2)],"inf","brigade","2")
    ],"June 1909");
  R("early",1909,"I","I Military Division · Mounted and support arms","cav","division","Northern Chile",
    "The returns show the actual squadron and battery numbers. The train company still assembled equipment in Santiago and moved to Iquique in 1910.",[refs.division],[
      G("Granaderos Cavalry Regiment",[102,104,95,110].map((size,i)=>`cav|co|${i+1}|Squadron ${i+1}|${size} personnel`),"cav","reg","1"),
      G("2nd Artillery Regiment · Arica",[[1,80],[2,69],[4,82],[5,81]].map(([n,size])=>`art|co|${n}|Battery ${n}|${size} personnel`),"art","reg","2"),
      G("Service troops",["pioneer|co|Z|Sapper Company|126 personnel","train|co|1|1st Train Company|92 personnel"])
    ],"June 1909");
  R("early",1910,"M","Magallanes Battalion","inf","bn","Punta Arenas",
    "Major Alberto Lara Espinoza commanded the new infantry battalion in the southern garrison. It later became the nucleus of the Magallanes Regiment.",[refs.southern,refs.mobil],[
      G("IV Division",["inf|bn|M|Magallanes Infantry Battalion"])
    ],"2 December 1910");
  R("early",1914,"I","I Division · Northern stations","inf","division","Tacna to La Serena",
    "The garrison list covers 1910–14. The infantry occupied four towns, while cavalry, artillery, sappers and transport served under division headquarters.",[refs.northern],[
      G("1st Infantry Brigade",[ri(4,"Rancagua","Tacna"),ri(5,"Carampangue","Iquique")],"inf","brigade","1"),
      G("2nd Infantry Brigade",[ri(7,"Esmeralda","Antofagasta"),ri(13,"O’Higgins","Copiapó")],"inf","brigade","2"),
      G("Divisional units",["cav|bn|1|1st Cavalry Regiment · Granaderos|Iquique","art|reg|2|2nd Artillery Regiment · Arica|La Serena","pioneer|co|4|4th Sapper Company · Atacama|Tacna","train|co|1|1st Train Company|Iquique"])
    ],"1910–14");

  R("interwar",1920,"E","Four-division army","command","army","Chile",
    "Each divisional establishment called for two infantry brigades, cavalry, artillery, sappers and transport. The central and southern divisions also controlled specialist and outlying units.",[refs.mobil],[
      G("Headquarters",["Tacna","Santiago","Concepción","Valdivia"].map((city,i)=>`command|list|${i+1}|Division ${i+1}|${city}`)),
      G("II Division · Additional arms",["horseArt|bn|A|Horse artillery group","pioneer|reg|F|Railway Regiment","signal|bn|T|Telegraph Battalion"],"inf","division","II"),
      G("IV Division · Southern post",["inf|bn|M|Magallanes Infantry Battalion|Punta Arenas"],"inf","division","IV")
    ]);
  R("interwar",1920,"I","Northern mobilization · Tacna concentration","inf","division","Tacna",
    "The army ordered I Division to concentrate at partial war strength. The 3rd Brigade departed Santiago on 20 July at peacetime strength. III Division supplied replacement troops for the vacated garrisons.",[refs.crisis,refs.northern],[
      G("Tacna garrison",[ri(4,"Rancagua"),"pioneer|list|4|4th Sappers"]),
      G("I Division · Reinforcements",[ri(5,"Carampangue","Iquique"),ri(7,"Esmeralda","Antofagasta"),ri(13,"O’Higgins","Copiapó"),"cav|bn|1|Granaderos Cavalry Regiment|Iquique","art|reg|2|Arica Artillery Regiment|La Serena"]),
      G("3rd Infantry Brigade",["inf|reg|B|Buin Infantry Regiment","inf|reg|P|Pudeto Infantry Regiment"],"inf","brigade","3"),
      G("III Division · Relief forces",["inf|reg|V|Valdivia Infantry Regiment|Talca","cav|bn|D|Dragones Cavalry Regiment|Curicó","art|bn|A|Aldunate Artillery Group|Cauquenes","signal|list|T|Communications troops"])
    ],"July 1920");
  R("interwar",1925,"M","Magallanes Detachment","inf","list","Punta Arenas",
    "The southern battalion became the 17th Infantry Regiment in July 1922. The November 1925 decree established a combined detachment around it.",[refs.southern],[
      G("Detachment", [ri(17,"Magallanes"),"art|co|M|Mountain Artillery Battery","train|list|T|Motor vehicle section"])
    ],"17 November 1925");
  R("interwar",1930,"E","Army after the April reductions","command","army","Chile",
    "The 5th Infantry Division disbanded on 10 April. The remaining formations included a separate cavalry division, the southern detachment and railway troops.",[refs.reform30],[
      G("Divisions",[...["I","II","III","IV"].map(n=>`inf|list|${n}|${n} Infantry Division`),"cav|list|C|Cavalry Division"]),
      G("Separate formations",["inf|list|M|Magallanes Detachment","pioneer|reg|F|Railway Regiment|Iquique"])
    ],"April 1930");
  const tal=(id,title,kind,level,station,note,groups)=>R("interwar",1931,id,title,kind,level,station,note,[refs.combat,refs.talc],groups,"September 1931");
  const rifle=(n,officer,total)=>`inf|co|${n}|Rifle Company ${n}|${officer} · ${total}`;
  const machine=(n,officer,total)=>`mg|co|${n}|Machine Gun Company ${n}|${officer} · ${total} personnel`;
  tal(6,"Talcahuano · Chacabuco Infantry Regiment","inf","reg","Concepción",
    "Colonel Luis Herrera Simms commanded the 6th Regiment. September rolls give assigned strength, including personnel who remained at the home garrison. Company 1 includes regimental headquarters.",[
      G("I Battalion · Major Carlos Asenjo Lau",[rifle(1,"Captain Hernán Baquedano","103 including HQ"),rifle(2,"Lieutenant Juan Martínez","87 personnel"),machine(4,"Captain Alfonso Poblete",93)],"inf","bn","I"),
      G("II Battalion · Major Francisco Weldt David",[rifle(5,"Captain Camilo Iturriaga","107 personnel"),rifle(6,"Captain Julio Jara","108 personnel"),machine(8,"Captain Armando Alarcón",83)],"inf","bn","II"),
      G("Regimental troops",["art|list|C|Infantry gun section","signal|list|T|Communications section"])
    ]);
  tal(9,"Talcahuano · O’Higgins Infantry Regiment","inf","reg","Chillán",
    "Lieutenant Colonel Ariosto Herrera Ramírez commanded the 9th Regiment. Economy measures had eliminated its second battalion. The September totals include regimental headquarters in Company 1.",[
      G("I Battalion · Major Luis Gonzáles Devoto",[rifle(1,"Captain Miguel Brown","160 including HQ"),rifle(2,"Captain Víctor Arias","48 personnel"),rifle(3,"Captain Leonidas Banderas","155 personnel"),machine(4,"Captain Edgardo Andrade",158)],"inf","bn","I")
    ]);
  for(const [n,name,station,cmd,first,second,mg] of [
    [3,"Húsares de Carrera","Angol","Roberto Silva Izquierdo","Hernán Vidal","Adrián Ortiz","Jorge García"],
    [7,"Guías de Benavente","Concepción","Luis Clavel Dinator","Alejandro Blanco","Alberto Martínez","Crecente Pavéz"]
  ])tal(n,`Talcahuano · ${name} Cavalry Regiment`,"cav","reg",station,`Lieutenant Colonel ${cmd} commanded Cavalry Regiment ${n}. The September return records the mounted squadrons and specialist elements.`,[
    G("Field squadrons",[`cav|co|1|1st Squadron|Captain ${first}`,`cav|co|2|2nd Squadron|Captain ${second}`,`mg|co|M|Machine Gun Squadron|Captain ${mg}`]),
    G("Other elements",["cav|list|D|Divisional cavalry group","signal|list|T|Communications section"])
  ]);
  tal("III","Talcahuano · Artillery and transport","command","list","Angol and Concepción",
    "The 3rd Cavalry Brigade furnished the Silva Renard horse artillery group. The III Infantry Division’s transport battalion also carried the divisional medical company.",[
      G("3rd Horse Artillery Group · Silva Renard",["horseArt|co|1|1st Battery|Captain Enrique Gutiérrez","horseArt|co|2|2nd Battery|Captain Ángel Lira"],"horseArt","bn","3"),
      G("3rd Train Battalion",["train|co|H|Horse transport company|Captain Julio Sánchez","train|co|A|Motor transport company|Captain Máximo Alvarado","medical|co|S|Medical company|Captain Agustín Rodríguez"],"train","bn","3")
    ]);
  R("interwar",1944,"P","Pudeto Regiment · Fort Bulnes","inf","reg","Punta Arenas",
    "The Magallanes Detachment’s infantry became Pudeto in November 1931. Its soldiers participated in rebuilding Fort Bulnes, which reopened in February 1944.",[refs.southern,refs.bulnes],[
      G("Southern garrison",[ri(10,"Pudeto")])
    ],"February 1944");
  R("interwar",1944,"1","1st Armored Regiment","armor","reg","Iquique",
    "The April decree authorized two armored regiments. Only the 1st could form with the trained personnel available. The Santiago formation remained a battalion in training.",[refs.school],[
      G("Original companies",[tank(),mech(),"recon|co|R|Reconnaissance Company",repair])
    ],"15 April 1944");
  R("interwar",1944,"E","School of Motorized Units","armor","list","Santiago",
    "The November decree organized two instructional battalions. The mixed company combined sappers, scouts, antitank personnel and signalers.",[refs.school],[
      G("Armored battalion",[tank(),mech(),repair,"art|co|A|Motorized Artillery Battery","inf|co|M|Mixed Company"],"armor","bn","B"),
      G("Transport training battalion",["train|list|1|1st Motor Column","train|list|2|2nd Motor Column","medical|co|S|Medical Company"],"train","bn","T")
    ],"9 November 1944");

  R("postwar",1948,"1","1st Armored Detachment","armor","list","Iquique",
    "The 1st Armored Regiment became a combined detachment in March. The planned second detachment never formed under this decree.",[refs.north],[
      G("Maneuver elements",[tank(),mech(),"inf|co|A|Mixed infantry company A","inf|co|B|Mixed infantry company B","recon|co|R|Scout and reconnaissance company"]),
      G("Support",["art|co|A|Motorized artillery battery|105 mm howitzers","pioneer|co|E|Motorized engineer company",repair])
    ],"March 1948");
  R("postwar",1954,"2","2nd Armored Detachment","armor","list","Antofagasta",
    "The army reorganized the mechanized cavalry formation as a detachment. Its battery carried a self-propelled designation but lacked self-propelled guns.",[refs.north],[
      G("Mechanized reconnaissance",[1,2,3].map(n=>sq(n,"Position within the detachment"))),
      G("Tanks and support",["armor|co|T|Light tank squadron","train|co|S|Service squadron","art|co|A|Artillery battery"])
    ],"March 1954");
  R("postwar",1957,"8","8th Armored Cavalry Regiment · Exploradores","armor","reg","Antofagasta",
    "The former 2nd Detachment took its new regimental designation on 10 May. Medium tanks replaced the light tank squadron in this establishment.",[refs.north],[
      G("Squadrons",[sq(1,"First of two"),sq(2,"Second of two"),"recon|co|E|Scout and reconnaissance squadron","armor|co|T|Medium tank squadron|M4 Sherman","train|co|S|Maintenance and service squadron"]),
      G("Fire support",["art|co|A|Artillery battery|Self-propelled in designation only"])
    ],"10 May 1957");
  R("postwar",1961,"R","Mechanized reconnaissance groups","recon","list","Chile",
    "The 1961 reorganization assigned the groups to three divisional commands. Granaderos and Exploradores returned to regimental status in August 1962.",[refs.scouts],[
      G("I Division",["recon|bn|8|8th Mechanized Reconnaissance Group · Exploradores|Antofagasta"]),
      G("VI Division",["recon|bn|1|1st Mechanized Reconnaissance Group · Granaderos|Iquique"]),
      G("V Division",["recon|bn|5|5th Reinforced Light Reconnaissance Group · Natales|Puerto Natales"])
    ],"26 January 1961");
  R("postwar",1966,"E","Armor School","armor","list","Santiago",
    "The School of Mechanized Units became the Armor School in February. It combined three squadrons with smaller training and support elements.",[refs.scouts],[
      G("Squadrons",["hq|co|HQ|Headquarters squadron","recon|co|R|Mechanized reconnaissance squadron","armor|co|T|Medium tank squadron|M41"]),
      G("Smaller elements",["armor|list|L|Light tank section","signal|list|S|Signals section","aa|list|A|Antiaircraft section","train|list|T|Tractor section","train|list|P|Service platoon"])
    ],"February 1966");
  R("postwar",1969,"G","Garrison changes · Porvenir and Santiago","command","list","Tierra del Fuego and Santiago",
    "Caupolicán arrived in Porvenir from Valdivia in January. The army raised a new armored battalion in the capital in October after moving its armor school north.",[refs.caupo,refs.tanks],[
      G("Porvenir",["motor|reg|11|11th Motorized Infantry Regiment · Caupolicán"]),
      G("II Division · Santiago",["armor|bn|2|2nd Armored Battalion"])
    ]);
  R("postwar",1970,"5","5th Armored Battalion","armor","bn","Punta Arenas",
    "Lieutenant Colonel Manuel Silva Opazo organized the battalion at the facilities of the 5th Signals Battalion Patagonia. The first American vehicles arrived in June.",[refs.tanks],[
      G("Initial companies",[tank("M41A3"),mech("M113")])
    ],"June 1970");
  R("postwar",1973,"SC","Military coup · Agrupación Santiago Centro","inf","list","Santiago",
    "Court testimony identifies these parent units as sources of companies during the September military takeover. The list records contributing units without attributing entire regiments to the grouping.",[refs.central],[
      G("Contributing formations",["inf|list|B|Buin Regiment","art|list|T|Tacna Regiment","inf|list|E|Infantry School|San Bernardo"])
    ],"September 1973");
  R("modern",1975,"6","6th Engineer Regiment · Azapa","pioneer","reg","Arica",
    "The new engineer regiment drew personnel from central Chile and two existing northern units. The roster identifies the founding elements.",[refs.azapa],[
      G("Transferred personnel",["pioneer|co|E|Engineer company previously attached to 6th Signals Regiment · Tarapacá","pioneer|list|R|Engineers from 4th Reinforced Infantry Regiment · Rancagua","pioneer|list|C|Central zone engineer personnel"])
    ],"2 June 1975");
  R("modern",1976,"B","Armored forces · Regional stations","armor","list","Chile",
    "Three independent reconnaissance companies reported to the divisions in their respective sectors. A tank company transferred from Punta Arenas to Iquique in 1975.",[refs.tanks],[
      G("Armored formations",["armor|bn|1|1st Armored Regiment · Granaderos|Iquique","armor|bn|2|2nd Armored Regiment · Libertadores|Antofagasta","armor|bn|5|5th Armored Unit · Punta Arenas","armor|list|E|Armor School|Santiago"]),
      G("Independent companies",["Arica","Calama","Punta Arenas"].map(p=>`recon|co|R|Armored reconnaissance company · ${p}`))
    ]);
  R("modern",1978,"V","Beagle crisis · Southern reinforcements","inf","division","Magallanes",
    "The V Division received reinforcements from central and southern Chile. The army history identifies the battalions and artillery group that joined Pudeto and Caupolicán, as well as the crews sent south by the Armor School.",[refs.south,refs.mag,refs.reinforcement],[
      G("Punta Arenas · 10th Reinforced Motorized Infantry Regiment Pudeto",["inf|bn|A|Battalion from Andalién Regiment|Cauquenes"],"motor","reg","10"),
      G("Tierra del Fuego · 11th Infantry Regiment Caupolicán",["inf|bn|C|Battalion from Chacabuco Regiment|Concepción","art|bn|S|Artillery group from Silva Renard Regiment"],"inf","reg","11"),
      G("Punta Arenas · 5th Armored Regiment",["armor|list|E|Armor School crews and vehicles"],"armor","reg","5"),
      G("Engineers and other contingents",["pioneer|co|5|5th Motorized Engineer Company","inf|list|B|Buin Regiment contingent|Santiago","inf|list|M|Maipo Regiment contingent|Valparaíso","inf|list|E|Infantry School contingent"])
    ],"1978 mobilization");
  R("modern",1978,"N","Beagle crisis · Puerto Natales Detachment","inf","list","Puerto Natales",
    "The Lanceros Regiment formed the nucleus of the detachment. Light infantry, gunners from Pudeto’s Magallanes Group and about a hundred carabineros reinforced it.",[refs.natales,refs.mag],[
      G("Puerto Natales",["cav|bn|5|5th Cavalry Regiment · Lanceros","inf|list|I|Light infantry reinforcements","art|list|M|Magallanes Artillery Group detachment","guards|list|C|Carabineros detachment"])
    ],"December 1978");
  R("modern",1978,"I","Northern command · Altiplano deployment","command","list","Northern Chile",
    "The northern deployment began in June amid concern over possible Bolivian intervention. Elements of these regiments remained on the plateau into January 1979.",[refs.plateau,refs.tanks],[
      G("Contributing regiments",["Esmeralda","Calama","Copiapó","Antofagasta","Libertadores","Atacama","El Loa"].map((n,i)=>`${i===4?"armor":"inf"}|list|${n.slice(0,2)}|${n} Regiment detachment`)),
      G("Support",["train|bn|T|Tocopilla Logistics Battalion"])
    ],"June 1978–January 1979");
  R("modern",1982,"CB","Armored cavalry · Regimental stations","armor","list","Chile",
    "The cavalry and armor branches merged at the end of 1981. These are the initial assignments in the Army history. Regimental numbers changed later.",[refs.fusion,refs.cavalry],[
      G("Armored cavalry regiments",["Granaderos|Putre","Cazadores|Valdivia","Húsares|Angol","Coraceros|Cañal Bajo, Osorno","Lanceros|Puerto Natales","Dragones|Punta Arenas","Guías|Concepción","Vencedores|Arica","Exploradores|Antofagasta","Libertadores|Santiago"].map((row,i)=>`armor|bn|${i+1}|Armored Cavalry Regiment ${i+1} · ${row}`)),
      G("Training establishment",["armor|list|E|Armored Cavalry School|Quillota"])
    ]);
  R("modern",1982,"7","7th Artillery Regiment · Chorrillos","art","reg","Punta Arenas",
    "The new regiment brought together artillery previously serving with Dragones and Pudeto, alongside a self-propelled battery.",[refs.fusion],[
      G("Constituent units",["heavy|bn|S|Soltam artillery group|155 mm, formerly with Dragones","art|bn|M|Magallanes artillery group|105 mm, formerly with Pudeto","heavy|co|A|Self-propelled battery|155 mm"])
    ]);
  R("modern",1985,"A","Army aviation · Divisional reconnaissance","air","list","Chile",
    "The army created these air reconnaissance platoons between 1978 and 1985. Dates indicate formation, with the airfield beside each platoon.",[refs.air],[
      G("Air reconnaissance platoons",[[6,"Arica","El Buitre, October 1978"],[3,"Concepción","Carriel Sur, November 1979"],[4,"Valdivia","Las Marías, November 1979"],[5,"Punta Arenas","Carlos Ibáñez del Campo, April 1981"],[1,"Antofagasta","La Chimba, November 1985"]].map(([n,name,p])=>`air|list|${n}|Platoon ${n} · ${name}|${p}`))
    ],"November 1985");
  R("modern",1992,"I","I Army Corps","command","corps","Tarapacá",
    "The new corps assumed jurisdiction over the Tarapacá region with a division and two brigades.",[refs.corps],[
      G("Higher formations",["command|list|VI|VI Army Division","command|list|12|12th Brigade","command|list|13|13th Brigade"])
    ]);
  R("modern",1993,"VII","VII Division · Artillery expansion","art","division","Aysén",
    "The artillery group of the Aysén Infantry Regiment provided the nucleus for the new divisional artillery regiment.",[refs.corps],[
      G("Change of establishment",["art|bn|A|Former artillery group, 14th Infantry Regiment · Aysén","art|reg|8|8th Artillery Regiment · San Carlos de Ancud"])
    ],"6 May 1993");
  R("modern",1995,"Av","Army Aviation Brigade","air","brigade","Rancagua",
    "The army established the brigade around La Independencia and closed the previous aviation command facilities at Tobalaba.",[refs.air],[
      G("Founding unit",["air|reg|1|1st Army Aviation Regiment · La Independencia"])
    ],"2 August 1995");
  R("modern",1998,"L","Leopard 1V distribution plan","armor","list","Chilean Army",
    "The February contract covered 200 Leopard 1V tanks. These units appear in the planned distribution. Delivery and crew training proceeded in stages.",[refs.leo],[
      G("Armored cavalry regiments",["Vencedores|Arica","Exploradores|Antofagasta","Dragones|Punta Arenas","Libertadores|Colina"].map(row=>`armor|bn|${row[0]}|${row}`)),
      G("Training",["armor|list|E|Armored Cavalry School|Quillota"])
    ],"February 1998");
  R("modern",1999,"17","17th Mountain Infantry Regiment · Los Ángeles","inf","reg","Los Ángeles",
    "The army’s account of a conscript who joined in 1999 records the mountain infantry designation then in use.",[refs.mountain],[
      G("Mountain infantry",[ri(17,"Los Ángeles","Mountain regiment")])
    ]);
})();
