"use strict";
(()=>{
  const {R,G}=window.Century;
  const engineers=["Engineer Corps Museum · formation orders","https://studylib.es/doc/7526280/documentos-hist%C3%B3ricos---museo-del-arma-de-ingenieros"];
  const bridges=["4th Engineer Battalion · historical orders and renumbering","https://studylib.es/doc/6162134/el-batallon-de-ingenieros-de-combate-no-4"];
  const armor=["Uruguayan military vehicle association · armoured vehicle assignments","https://aammeu.wordpress.com/2023/03/12/blindados-utilizados-en-uruguay/"];
  const lightTanks=(short,title,quantity,type)=>({
    kind:"armor",level:"bn",short:String(short),title,note:quantity+" "+type,
    fleet:{quantity,model:type.split(" ")[0]},companies:Math.ceil(quantity/10)
  });
  const army=["IMPO · Law 10.050, article 123","https://impo.com.uy/bases/leyes-originales/10050-1941/123"];
  const roll=["IMPO · Decree 59/990, army unit anniversary register","https://www.impo.com.uy/bases/decretos-reglamento/59-1990/1"];
  const peace=["Army Historical Studies Department · peace missions","https://uuee.ejercito.mil.uy/eehh/2025/12/22/sala-misiones-de-paz/"];
  const moz=["Uruguayan Army · ONUMOZ, accounts and documents, pp. 29–36","https://www.ejercito.mil.uy/wp-content/uploads/2023/12/ONUMOZ_relatos_documentos.pdf#page=29"];
  const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i+1));
  const region=["I","II","III","IV"];

  R("early",1904,6,"6th Line Infantry Battalion · formation","inf","bn","Uruguay",
    "The government raised a battalion from former National Guardsmen in January. Contemporary records called it the 6th Cazadores. It became Infantry Battalion No. 6 in 1907 and acquired the number 10 in 1939.",
    [["Correo Uruguayo · centenary of Infantry Battalion No. 10","https://www.correo.com.uy/sellos?_SOFISCorreoSellos_WAR_SOFISCorreoSellosportlet_assetEntryId=227982&_SOFISCorreoSellos_WAR_SOFISCorreoSellosportlet_struts_action=%2Fasset_publisher%2Fview_content&_SOFISCorreoSellos_WAR_SOFISCorreoSellosportlet_type=content&_SOFISCorreoSellos_WAR_SOFISCorreoSellosportlet_urlTitle=100-anos-batallon-33-orientales-de-infanteria-mecanizada-n-10-n-10&p_p_col_count=1&p_p_col_id=column-2&p_p_id=SOFISCorreoSellos_WAR_SOFISCorreoSellosportlet&p_p_lifecycle=0&p_p_mode=view&p_p_state=normal"]],[
    G("New line unit",["inf|bn|6|Batallón 6º de Cazadores|Raised 24 January 1904"])
  ],"24 January 1904");

  R("early",1904,"VG","Masoller · government advance guard","cav","list","Cuchilla de Haedo, near Rivera",
    "About 1,400 government troops occupied the ridge before the main force arrived. The cavalry dismounted and took cover behind stone walls. General Eduardo Vázquez brought about 5,000 reinforcements during the afternoon.",
    [["Uruguayan Army · Revista ECEME, April 2024, p. 22","https://www.ejercito.mil.uy/wp-content/uploads/2024/07/Revista_ECEME_2.pdf#page=23"]],[
    G("Line cavalry",["cav|reg|3|Regimiento de Caballería de Línea Nº 3","cav|reg|4|Regimiento de Caballería de Línea Nº 4"],"cav"),
    G("Reinforcements",["inf|list|GN|Four National Guard units|Attached to the advance guard","command|list|EV|Vázquez’s main force|Arrived at about 2 p.m."],"command")
  ],"1 September 1904");

  R("early",1915,1,"Engineer arm · first battalion","pioneer","list","Uruguay",
    "The government confirmed the creation of the engineer arm on 20 December. Its first battalion supplied the nucleus for separate sapper and pontoon battalions in 1921.",
    [engineers,["Army Historical Studies Department · engineer traditions","https://uuee.ejercito.mil.uy/eehh/uniformologia/"]],[
    G("Engineer arm",["pioneer|bn|1|Batallón de Ingenieros Nº 1"],"pioneer")
  ],"20 December 1915");

  R("interwar",1921,"ING","Sappers and pontoniers · division of the first battalion","pioneer","list","Uruguay",
    "The existing engineer companies combined with the three squadrons of the 6th Cavalry Regiment, Atanasildo Suárez. The pontoon battalion received two companies and the sappers three. The labels identify the source of each company.",[engineers,bridges],[
    G("Batallón de Pontoneros Nº 1",["pioneer|co|P|Pontoon company|From Engineer Battalion No. 1","pioneer|co|1|Converted pontoon company|From 1st Squadron, 6th Cavalry"],"pioneer","bn",1),
    G("Batallón de Zapadores Nº 1",["pioneer|co|Z|Sapper company|From Engineer Battalion No. 1","pioneer|co|2|Converted sapper company|From 2nd Squadron, 6th Cavalry","pioneer|co|3|Converted sapper company|From 3rd Squadron, 6th Cavalry"],"pioneer","bn",1)
  ],"1921 reorganization");

  R("interwar",1925,"ING","Four specialist engineer battalions","pioneer","list","Uruguay",
    "Law 7.819 arranged the engineers in a single numbered series. Sappers, pontoniers, railway troops and telegraphers each had a distinct role. Celestino Bové commanded the railway unit in Maldonado.",
    [engineers,bridges,["Semanario La Prensa · Celestino Bové and the railway battalion","https://semanariolaprensa.com/100-anos-del-batallon-biografia-del-primer-jefe-general-celestino-c-bove-1882-1982/"]],[
    G("Engineer battalions",["pioneer|bn|1|Batallón de Ingenieros Nº 1|Zapadores · sappers","pioneer|bn|2|Batallón de Ingenieros Nº 2|Pontoneros · bridging","pioneer|bn|3|Batallón de Ingenieros Nº 3|Ferrocarrileros · railways","signal|bn|4|Batallón de Ingenieros Nº 4|Telegrafistas · telegraph service"],"pioneer")
  ],"7 February 1925");

  R("interwar",1938,"RM","Military regions and cavalry brigades","command","list","Salto and Melo",
    "President Alfredo Baldomir established four military regions and two cavalry brigades. The 1st Brigade shared the 7th Infantry Battalion’s premises in Salto until its 1948 move to Rivera.",
    [["Uruguayan Army · history of 1st Cavalry Brigade","https://www.ejercito.mil.uy/index.php/2024/06/26/86-aniversario-de-la-brigada-de-caballeria-n1/"]],[
    G("Regional headquarters",region.map(n=>"command|list|"+n+"|Región Militar "+n),"command"),
    G("Cavalry brigades",["cav|list|1|Brigada de Caballería Nº 1|Salto","cav|list|2|Brigada de Caballería Nº 2|Melo"],"cav"),
    G("Salto garrison",["inf|bn|7|Batallón de Infantería Nº 7|Shared barracks with the brigade headquarters"])
  ],"28 June 1938");

  R("interwar",1940,"ING","Engineer battalions · regional distribution","pioneer","list","Four military regions",
    "Resolution 1.261 reassigned the numbers. The old pontoon battalion became No. 4 and the telegraph battalion became No. 5. Infantry Battalion No. 17 supplied the new No. 2.",[bridges],[
    G("Regional engineers",["Montevideo","Florida","Paso de los Toros","Maldonado"].map((town,i)=>"pioneer|bn|"+(i+1)+"|Batallón de Ingenieros Nº "+(i+1)+"|Region "+region[i]+" · "+town),"pioneer"),
    G("Communications",["signal|bn|5|Batallón de Ingenieros Nº 5|Transmisiones · former No. 4"],"signal")
  ],"5 March 1940");

  R("interwar",1941,"EN","Ejército Nacional · statutory establishment","command","army","Uruguay",
    "Article 123 set the peacetime organization. Each infantry regiment had three battalions, at least one near wartime strength. Each artillery group had three batteries, two at reduced strength. Roman numerals identify positions in the law’s table.",[army],[
    G("Infantry",["I","II","III","IV","V"].map(n=>"inf|reg|"+n+"|Infantry regiment "+n+"|Three battalions|3")),
    G("Cavalry",["cav|list|1|First brigade allocation","cav|list|2|Second brigade allocation","cav|list|D|Divisional and special-service cavalry"],"cav"),
    G("Artillery",["I","II","III","IV","V"].map(n=>"art|bn|"+n+"|Artillery group "+n+"|Three batteries||3"),"art"),
    ...region.map(n=>G("Engineer battalion "+n,["signal|co|T|Signals Company","pioneer|co|Z|Sapper Company","pioneer|co|P|Bridge Train Company"],"pioneer","bn",n)),
    G("Aviation and transport",["air|list|A|Aviation group|At least two bases","train|list|T|Transport train|At least four cadre groups with horse and motor transport"],"train")
  ],"September 1941 · Law 10.050");

  R("interwar",1945,4,"4th Cavalry · first tank deliveries","armor","list","Uruguay",
    "Forty M3A1 Stuart light tanks arrived under Lend-Lease between November 1944 and January 1945. Lieutenant Colonel Luciano Dubra led the regiment’s conversion from horses to motorized and armoured equipment.",
    [armor,["Uruguayan Army · Luciano Dubra, La Fuerza de Todos 38, p. 19","https://www.ejercito.mil.uy/wp-content/uploads/2021/11/Revista-38-2020.pdf#page=19"]],[
    G("Initial allocation",[lightTanks(4,"Regimiento Moto-Mecanizado Nº 4",40,"M3A1 Stuart light tanks")],"armor")
  ],"January 1945");

  R("postwar",1946,"M3","Cavalry · division of the Stuart fleet","armor","list","Uruguay",
    "The 4th Cavalry transferred twenty of its forty M3A1s to the 2nd Cavalry. Counts refer to the allocation of tanks between regiments.",[armor],[
    G("Light tank allocations",[lightTanks(2,"Regimiento de Caballería Nº 2",20,"M3A1 Stuart"),lightTanks(4,"Regimiento de Caballería Nº 4",20,"M3A1 Stuart retained")],"armor")
  ],"1946");

  R("postwar",1958,13,"13th Armoured Infantry Battalion","armor","list","Uruguay",
    "The United States delivered seventeen M24 Chaffee light tanks in 1957–1958. The army assigned them to its armoured infantry battalion.",[armor],[
    G("Recipient unit",[lightTanks(13,"Batallón de Infantería Blindado Nº 13",17,"M24 Chaffee light tanks")],"armor")
  ],"1957–1958");

  R("postwar",1970,4,"4th Cavalry · armoured carriers","mech","list","Uruguay",
    "The first fifteen M113A1 armoured personnel carriers arrived in 1969–1970. The army initially assigned them to the 4th Cavalry and transferred them to the 2nd Cavalry in 1980–1982.",[armor],[
    G("Initial carrier assignment",["mech|bn|4|Regimiento de Caballería Nº 4|15 M113A1 carriers"],"mech")
  ],"1969–1970");

  R("postwar",1973,10,"Guayabos cavalry · Bella Unión","cav","reg","Artigas · northwestern frontier",
    "In 1970 the 10th Cavalry sent 24 men to relieve the 9th Infantry Battalion’s outpost. The detachment reached squadron strength in 1973. The army later recognized 15 June as its foundation date.",
    [["Uruguayan Army · fiftieth anniversary of Bella Unión Squadron","https://www.ejercito.mil.uy/index.php/2023/06/15/50-anos-del-escuadron-bella-union/"]],[
    G("Regimiento de Caballería Nº 10",["cav|co|BU|Grupo de Escuadrones Bella Unión|Major José Sosa · squadron-strength detachment"],"cav","reg",10)
  ],"15 June 1973");

  R("postwar",1980,1,"Brigada de Ingenieros Nº 1","pioneer","brigade","Army General Command",
    "Decree 93/980 specified the brigade’s initial units. Four combat engineer battalions remained outside the specialized brigade. The construction and services battalions subsequently received numbers 5, 6 and 7.",
    [["IMPO · Decree 93/980, articles 1 and 4","https://impo.com.uy/bases/decretos-originales/93-1980"],bridges,roll],[
    G("Brigade headquarters",["hq|co|HQ|Compañía de Comando y Servicios"],"command"),
    G("Construction and support",["pioneer|bn|CV|Batallón de Construcciones Viales","pioneer|bn|CM|Batallón de Construcciones Militares","train|bn|S|Batallón de Servicios"],"pioneer"),
    G("Separate companies",["train|co|CV|Compañía de Camiones Volcadores|Dump trucks","pioneer|co|P|Compañía de Puentes|Bridging"],"pioneer")
  ],"12 February 1980");

  R("postwar",1980,2,"2nd Cavalry · Walker Bulldog allocation","armor","list","Uruguay",
    "Uruguay acquired 22 M41A1 light tanks from Belgium. Twenty went to the regiment and two to the training centre. The 90 mm modernization came a decade later.",[armor],[
    G("M41A1 recipients",[lightTanks(2,"Regimiento de Caballería Mecanizado Nº 2",20,"M41A1 Walker Bulldog"),"armor|list|CI|Centro de Instrucción de Blindados y Mecanizados|Two training tanks"],"armor")
  ],"1980 procurement");

  R("peacekeeping",1990,"EN","Ejército Nacional · home establishment","command","army","Uruguay",
    "The Army’s 1990 anniversary register identifies these headquarters and units by name. They are grouped here by branch because the register does not specify which brigade commanded each battalion.",[roll],[
    G("Major commands",[...region.map(n=>"command|list|"+n+"|División de Ejército "+n),"train|list|CA|Comando de Apoyo Administrativo"],"command"),
    G("Brigade headquarters",[...seq(5,n=>"inf|list|"+n+"|Brigada de Infantería Nº "+n),...seq(3,n=>"cav|list|"+n+"|Brigada de Caballería Nº "+n),"pioneer|list|1|Brigada de Ingenieros Nº 1","signal|list|1|Brigada de Comunicaciones Nº 1"],"command"),
    G("Infantry",[...seq(12,n=>"inf|bn|"+n+"|Batallón de Infantería Nº "+n+({1:" · Florida",2:" · Resistencia",3:" · 24 de Abril",8:" · Leandro Gómez"}[n]||"")),"mech|bn|13|Batallón de Infantería Blindado Nº 13","airborne|bn|14|Batallón de Infantería Paracaidista Nº 14","motor|bn|15|Batallón de Infantería Motorizado Nº 15"]),
    G("Cavalry",[
      "cav|bn|1|Regimiento Blandengues de Artigas Nº 1","armor|bn|2|Regimiento de Caballería Blindado Nº 2 · Pablo Galarza","cav|bn|3|Regimiento de Caballería Nº 3",
      "mech|bn|4|Regimiento de Caballería Mecanizado Nº 4","mech|bn|5|Regimiento de Caballería Mecanizado Nº 5","cav|bn|6|Regimiento de Caballería Nº 6 · Atanasildo Suárez",
      "cav|bn|7|Regimiento de Caballería Nº 7","mech|bn|8|Regimiento de Caballería Mecanizado Nº 8","motor|bn|9|Regimiento de Caballería Motorizado Nº 9","cav|bn|10|Regimiento de Caballería Nº 10",
      "cav|list|V|Grupo de Escuadrones Vichadero","cav|list|BU|Grupo de Escuadrones Bella Unión"
    ],"cav"),
    G("Artillery",["art|list|I|Artillería Divisionaria I",...seq(5,n=>"art|bn|"+n+"|Grupo de Artillería Nº "+n),"aa|bn|1|Grupo de Artillería Antiaérea Nº 1"],"art"),
    G("Engineers",[...seq(4,n=>"pioneer|bn|"+n+"|Batallón de Ingenieros de Combate Nº "+n),"pioneer|bn|5|Batallón de Construcciones Viales Nº 5","pioneer|bn|6|Batallón de Construcciones Militares Nº 6","train|bn|7|Batallón de Ingenieros de Servicios Nº 7"],"pioneer"),
    G("Signals",["signal|bn|1|Batallón de Comunicaciones Nº 1","signal|bn|2|Batallón de Apoyo y Servicios de Comunicaciones Nº 2","signal|list|EC|Escuela de Comunicaciones del Ejército"],"signal")
  ],"1990 · unit register");

  R("peacekeeping",1992,"UY","Batallón Uruguay · UNTAC","inf","list","Cambodia",
    "Law 16.259 authorized an 18-month deployment of 850 Army and Air Force personnel. The total includes 46 officers and 804 other ranks. The government ended the battalion’s mission in August 1993.",
    [["IMPO · Law 16.259","https://www.impo.com.uy/bases/leyes/16259-1992"],["IMPO · Decree 370/993","https://www.impo.com.uy/bases/decretos/370-1993"]],[
    G("UN Transitional Authority in Cambodia",["inf|bn|UY|Batallón Uruguay|First battalion-level contingent"])
  ],"14 May 1992 · authorization");

  R("peacekeeping",1993,"II","Batallón Uruguay II · ONUMOZ","motor","bn","Mozambique",
    "Uruguay authorized 820 personnel for the mission. The roughly 800-strong motorized infantry battalion included an armoured rifle company. The account identifies its first platoon. Uruguay also contributed officers to mission and regional staffs.",[moz,peace],[
    G("Motorized infantry battalion",["motor|bn|II|Batallón Uruguay II|Parent formation"],"motor"),
    G("Documented company and platoon",["mech|co|FB|Compañía de Fusileros Blindada|Part of the battalion","mech|list|1|Sección 1|First Lieutenant Romualdo Boldrini"],"mech"),
    G("Other UN assignments",["command|list|EM|Force and Southern Region staff officers","recon|list|OM|Military observers|Northern, Central and Southern regions"],"command")
  ],"April 1993");

  R("peacekeeping",1994,"II","ONUMOZ · Southern Region","command","list","Mozambique",
    "Uruguay provided the Southern Region commander and chief of staff from February 1994. A separate 22-person logistics section served from March through December while the battalion remained on mission.",[moz,["IMPO · completion of the Mozambique mission","https://www.impo.com.uy/bases/decretos/19-1995"]],[
    G("Southern Region assignments",["command|list|HQ|Regional command and staff","train|list|L|Sección Logística de Región Sur|22 personnel"],"command"),
    G("National contingent",["motor|bn|II|Batallón Uruguay II"])
  ],"March–December 1994");

  R("peacekeeping",1995,"III","Batallón Uruguay III · UNAVEM III","inf","list","Angola",
    "Law 16.695 authorized 51 officers and 749 other ranks. The government designated this contingent Batallón Uruguay III on 21 March, continuing the sequence begun in Cambodia and Mozambique.",
    [["IMPO · Law 16.695","https://www.impo.com.uy/bases/leyes/16695-1995"],["IMPO · Decree 124/995","https://www.impo.com.uy/bases/decretos/124-1995"],peace],[
    G("UN Angola Verification Mission III",["inf|bn|III|Batallón Uruguay III|800 authorized"])
  ],"21 March 1995");
})();
