"use strict";
(()=>{
  const {R,G}=window.Century;
  const refs={
    north: ["Universidad Industrial de Santander · Ejército del Norte at Palonegro","https://noesis.uis.edu.co/server/api/core/bitstreams/409ef016-93af-4a99-be24-c03478d261e9/content#page=126"],
    law: ["Decree 445 of 13 May 1910 · First Division appointments","https://grupodeartilleriasb.com/wp-content/uploads/2022/06/La-artilleria-colombiana.pdf#page=100"],
    plan: ["La artillería colombiana · Army organization under Law 26 of 1916","https://grupodeartilleriasb.com/wp-content/uploads/2022/06/La-artilleria-colombiana.pdf#page=103"],
    war: ["Ministry of War · Report to Congress, 1932","https://esdegrepositorio.edu.co/bitstream/handle/20.500.14205/6699/201005749.pdf?isAllowed=y&sequence=1#page=5"],
    river: ["Colombian Navy · Batallas y ríos, Putumayo campaign","https://www.armada.mil.co/sites/default/files/gbb-uploads/Varios/Libro%20entre%20Batallas%20y%20Rios.pdf#page=177"],
    tarapaca: ["Escuela Superior de Guerra · Operations at Tarapacá and Güepí","https://esdeglibros.edu.co/index.php/editorial/catalog/download/276/238/3952?inline=1#page=8"],
    junin: ["Colombian Army · Junín Battalion history","https://www.army.mil.co/batallon-de-infanteria-no33-junin"],
    marines: ["Colombian Navy · History of the marine infantry","https://www.armada.mil.co/es/content/historia-3"],
    navy: ["Colombian Navy · ARC Caldas in the Caribbean","https://www.armada.mil.co/es/content/la-fragata-misilera-arc-%E2%80%9Ccaldas%E2%80%9D-cumple-24-a%C3%B1os-de-servicios-colombia"],
    korea: ["Colombian Navy · Korean War deployments","https://www.armada.mil.co/es/content/aniversario-de-la-guerra-de-corea-y-la-participaci%C3%B3n-de-colombia"],
    army: ["Colombian Army · Korean War contingent","https://www.ejercito.mil.co/enio/recurso_user/doc_contenido_pagina_web/800130633_4/600911/resena_historica_del_ejercito__10_.pdf#page=9"],
    baldy: ["US Army Special Operations History · Batallón Colombia at Old Baldy","https://arsof-history.org/pdf/v2n4.pdf#page=21"],
    canal: ["Colombian Navy · Riverine forces, 1956–99","https://www.armada.mil.co/es/content/10%C2%BA-aniversario-de-la-brigada-fluvial-infanter%C3%ADa-de-marina-no-1-la-ofensiva-nuestra-actitud"],
    sinai: ["Colombian Army · Experticia Militar, Sinai contingent","https://www.ejercito.mil.co/recurso_user/doc_contenido_pagina_web/800130633_4/459612/experticiamilitar_6.pdf#page=12"],
    mobile: ["Colombian Army · Transformaciones del Ejército Nacional, mobile brigades","https://www.ejercito.mil.co/enio/recurso_user/doc_contenido_pagina_web/800130633_4/631869/transformaciones_del_ejercito_nacional_de_colombia__1_.pdf#page=19"],
    billar: ["Colombian Army · El Billar, 1998","https://www.ejercito.mil.co/el-ejercito-nacional-recuerda-a-sus-heroes-victimas-del-ataque-a-el-billar"]
  };

  const bn=(name,station="")=>`inf|bn|${name.slice(0,2)}|${name} Battalion|${station}`;
  const division=(n,names,additional=[])=>G(`Division ${n}`,[...names.map(name=>bn(name)),...additional],"inf","division",n);
  const pal=(num,span,note,groups)=>R("early",1900,num,"Palonegro · "+span,"inf","army","Santander",note,[refs.north],groups,"11–26 May 1900");
  pal("N","Headquarters and Divisions 1–3","General Próspero Pinzón commanded the government’s Army of the North during the Thousand Days’ War. The return places the artillery battalion at headquarters.",[
    G("Army headquarters",["art|bn|A|Artillery Battalion"]),
    division(1,["Bárbula","Boyacá","Nariño"]),division(2,["Granaderos","Sucre","Holguín","Voltígeros"]),
    division(3,["Cúcuta","Pamplona","Pamplonita","Páez","Patriota","Chinácota","Arboleda","Arboleda No. 2","Gramalote","Girardot","Canal","Mutiscua"],["inf|list|C|Cilos half-battalion","cav|co|S|Sucre Squadron"])
  ]);
  pal("4","Divisions 4–9","General Juan B. Tovar’s 4th Division records two brigades. The other divisional returns list their battalions directly.",[
    G("4th Division · 1st Brigade",["Hernández","Santander","Soto","Ayacucho"].map(n=>bn(n)),"inf","brigade",1),
    G("4th Division · 2nd Brigade",["Rifles No. 1","Rifles No. 2","Santander No. 2","Pichincha"].map(n=>bn(n)),"inf","brigade",2),
    division(5,["Politécnico","Bolívar","Cundinamarca","Santos"],["cav|co|N|Neira Squadron"]),
    division(6,["Canal","Bernal","Girardot","Neira"]),
    division(7,["Güicán","Norte","Valderrama"],["inf|list|P|Piquete Volante"]),
    division(8,["Ospina","Posano","Málaga","Ricaurte"]),division(9,["Tenerife","Cauca No. 11","Julio Arboleda","Cauca No. 13"])
  ]);
  pal("10","Divisions 10–15","The divisions varied considerably in strength. The 14th reported 1,500 rank and file, compared with 420 in the 15th.",[
    division(10,["Tiradores","Bomboná","San Clemente"]),division(11,["Regenerador","Urdaneta","Santos"]),
    division(12,["Popayán","Timbío","Zipaquirá"]),division(13,["Enciso","Palacio","Montoya"]),
    division(14,["Manizales","Girardot","La Popa","Salamina","Caro"]),division(15,["Junín","Peña Solano","Camilo Sánchez"])
  ]);
  pal("16","Divisions 16–21","The last six divisions in the government return include the Rondón Squadron and an independent body of troops under the 21st Division.",[
    division(16,["José Santos","Jaramillo","Cardoso","Marroquín"],["cav|co|R|Rondón Squadron"]),
    division(17,["Córdoba","Lozada"]),division(18,["Silvia","Calibío","Timbío No. 2","Córdoba No. 2"]),
    division(19,["Pienta No. 1","Pienta No. 2"]),division(20,["Cuervo","Santander","Briceño","Junín"]),
    division(21,["Pichincha No. 2","Girardot","Oriente","Junín","Boyacá No. 1"],["inf|list|C|Cuerpo Suelto · independent detachment"])
  ]);
  R("early",1910,"1","First Division · 1st Infantry Brigade","inf","brigade","Bogotá",
    "General Juan Francisco Urdaneta commanded the brigade. The decree lists Colonels Francisco J. Rodríguez and Jacinto Romero as regimental commanders.",[refs.law],[
      G("Infantry regiments",["inf|reg|1|1st Infantry Regiment · Bolívar|Colonel Francisco J. Rodríguez|2|2","inf|reg|2|2nd Infantry Regiment · Sucre|Colonel Jacinto Romero"])
    ],"13 May 1910");
  R("early",1910,"1","Bolívar Infantry Regiment · Company appointments","inf","reg","Bogotá",
    "The appointments preserve the original gap between Companies 2 and 5. The battalions each had two companies on the published roster.",[refs.law],[
      G("I Battalion · Lieutenant Colonel Miguel Cote",["inf|co|1|1st Company|Captain Leopoldo Vega","inf|co|2|2nd Company|Captain Isidoro González"],"inf","bn","I"),
      G("II Battalion · Lieutenant Colonel Pedro Soriano",["inf|co|5|5th Company|Captain Daniel Cadena","inf|co|6|6th Company|Captain Julio Arenas"],"inf","bn","II")
    ],"13 May 1910");
  R("early",1916,"D","Peacetime infantry division","inf","division","Colombia",
    "The organization under Law 26 called for three divisions. Each had two infantry brigades. Limited funds delayed some supporting arms. Letters mark positions in a typical division.",[refs.plan],[
      ...["A","B"].map(l=>G(`Infantry brigade ${l}`,[1,2].map(n=>`inf|reg|${l}${n}|Infantry regiment ${l}${n}|Two battalions of two companies|2|2`),"inf","brigade",l))
    ],"Law 26 of 1916");
  R("interwar",1932,"B","Home stations · Bogotá and Cali","command","list","Colombia",
    "The War Ministry’s returns to Congress locate infantry and cavalry in Bogotá and a brigade headquarters in Cali.",[refs.war],[
      G("Bogotá",["inf|bn|2|2nd Infantry Battalion · Sucre","cav|bn|1|1st Cavalry Group · Páez"]),
      G("Cali",["command|list|3|3rd Brigade headquarters"])
    ]);
  R("interwar",1933,"P","Upper Putumayo · Expeditionary battalions","inf","list","Colombia–Peru conflict",
    "Battalions from Pasto, Neiva and Popayán furnished troops for the river campaign. The stations identify the home garrisons.",[refs.river,refs.junin],[
      G("Parent battalions",[bn("Boyacá","Pasto"),bn("Juanambú","Neiva"),bn("Junín","Popayán")])
    ]);
  R("interwar",1933,"T","Tarapacá · Juanambú detachment","inf","list","Putumayo River",
    "A rifle company from the Juanambú Battalion landed with machine gun and aviation support.",[refs.tarapaca,refs.river],[
      G("Landing force",["inf|co|F|Juanambú rifle company","mg|list|M|Machine gun section","airforce|list|A|Air support"])
    ],"February 1933");
  R("interwar",1933,"G","Güepí · Special detachment","inf","list","Upper Putumayo",
    "The assault column drew infantry and heavy weapons from Caucayá and two additional platoons from Chavaco. Two gunboats supported the crossing.",[refs.river,refs.tarapaca],[
      G("Ground force",["inf|co|L|Light infantry company","mg|list|M|Heavy machine gun section","art|list|A|Artillery section","inf|list|C|Two platoons from Chavaco"]),
      G("Naval support",["navy|list|C|Cartagena|Gunboat","navy|list|S|Santa Marta|Gunboat"])
    ],"26 March 1933");
  R("world-war-ii",1940,"1","First Marine Infantry Battalion","marine","bn","Colombia",
    "The Navy authorized three companies to cover the department of Bolívar, the Putumayo and the San Andrés islands. The stations identify the companies.",[refs.marines],[
      G("Marine companies",["Bolívar","Putumayo","San Andrés"].map(t=>`marine|co|${t[0]}|${t} marine company`))
    ],"8 March 1940");
  R("world-war-ii",1944,"IM","Marine Infantry · Cartagena and outstations","marine","bn","Cartagena",
    "The battalion moved alongside the San Pedro Claver convent and added heavy weapons. The 1943 assignments identify other posts that received marine personnel.",[refs.marines],[
      G("Battalion addition",["mg|co|AP|Heavy Weapons Company"]),
      G("Posts staffed from 1943",["Buenaventura","Barranquilla","Puerto Leguízamo","Eastern plains"].map(t=>`marine|list|${t.slice(0,2)}|${t} detachment`))
    ]);
  R("world-war-ii",1944,"C","Caribbean patrol · ARC Caldas","navy","list","Approaches to the Panama Canal",
    "The destroyer’s log records an attack on a submarine contact with gunfire and depth charges.",[refs.navy],[
      G("Patrol vessel",["navy|list|C|ARC Caldas|Destroyer"])
    ],"29 March 1944");
  R("cold-war",1951,"UN","Korean War · Colombian contingent","inf","list","Korea",
    "The army deployed the first Colombia Battalion in 1951. The navy rotated three frigates through the theatre over successive tours.",[refs.army,refs.korea,refs.junin],[
      G("Army",["inf|bn|1|1st Infantry Battalion · Colombia|Junín contributed officers and soldiers"]),
      G("Naval rotations",["navy|list|P|Almirante Padilla|Two tours","navy|list|T|Capitán Tono|Two tours","navy|list|B|Almirante Brión|One tour"])
    ],"1951–53");
  R("cold-war",1953,"1","Old Baldy · Colombia Battalion","inf","bn","31st Infantry Regiment sector, Korea",
    "Lieutenant Colonel Ruiz Novoa placed Company B on Hill 266 while A and C held the main line. C later received orders to relieve B.",[refs.baldy],[
      G("Initial positions",["inf|co|A|Company A|Main line","inf|co|B|Company B|Old Baldy · Captain Irmer Perea","inf|co|C|Company C|Main line · Captain Gustavo Acevedo"])
    ],"13 March 1953");
  R("cold-war",1956,"A","Flotilla Avispa","marine","list","Southern rivers",
    "The navy introduced small aluminum patrol boats crewed by marines. Each boat carried a Browning machine gun and M1 carbines.",[refs.canal],[
      G("River patrols",["navy|list|A|Avispa flotilla|13-foot patrol boats","marine|list|IM|Marine infantry boat crews"])
    ]);
  R("cold-war",1982,"3","Multinational Force and Observers","inf","list","Sinai Peninsula",
    "The 3rd Colombia Battalion joined the multinational force monitoring the Egypt–Israel treaty arrangements.",[refs.sinai],[
      G("Colombian contingent",["inf|bn|3|3rd Infantry Battalion · Colombia"])
    ]);
  R("cold-war",1989,"FE","Urban special forces","inf","list","Colombia",
    "The army’s history traces the urban special forces group to the company formed and equipped in 1989.",[refs.mobile],[
      G("Founding element",["inf|co|FE|Urban Special Forces Company"])
    ]);
  for(const [num,year,date,ids] of [[1,1990,"26 March",[19,20,21]],[2,1991,"13 March",[15,16,17,18]]])
    R("modern",year,num,`Mobile Brigade ${num}`,"inf","brigade","Colombia",
      "The army grouped volunteer counterguerrilla battalions under mobile brigade headquarters. This roster records the founding battalions.",[refs.mobile],[
        G("Counterguerrilla battalions",ids.map(id=>`inf|bn|${id}|Counterguerrilla Battalion ${id}`))
      ],`${date} ${year}`);
  R("modern",1998,"3","3rd Mobile Brigade · El Billar","inf","brigade","Caquetá",
    "The brigade’s 52nd Battalion was operating in Caquetá when the fighting at El Billar began.",[refs.billar],[
      G("Unit engaged",["inf|bn|52|52nd Counterguerrilla Battalion"])
    ],"March 1998");
  R("modern",1999,"IM","Riverine Marine Infantry Brigade","marine","brigade","Colombia",
    "The navy combined its river force and the 51st Battalion in August. The battalion had succeeded the riverine marine command in 1997.",[refs.canal],[
      G("Predecessor commands",["navy|list|F|Riverine Naval Force","marine|bn|51|51st Riverine Marine Infantry Battalion"])
    ],"August 1999");
})();
