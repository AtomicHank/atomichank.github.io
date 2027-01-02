"use strict";
(()=>{
  const {R,G}=window.Century;
  const civil=["Guardia Civil · creation of the Guardia Colonial","https://web.guardiacivil.es/ca/destacados/efemerides/12-de-diciembre-de-1907.-Guardia-Colonial-de-los-territorios-espanoles-del-Golfo-de-Guinea/"];
  const guards=["Revista Ejército 930 · the colonial companies","https://ejercito.defensa.gob.es/it/Galerias/multimedia/revista-ejercito/2018/930/accesible/Revista_Ejercito_Accesible.pdf#page=70"];
  const border=["Ayer · the Río Muni frontier posts","https://revistasmarcialpons.es/index.php/revistaayer/article/download/puig-lopez-el-gobernador-y-su-colonia/4009#page=6"];
  const crossing=["Universidad Complutense de Madrid · the German withdrawal","https://revistas.ucm.es/index.php/RFAL/es/article/download/64348/4564456551812#page=3"];
  const marines=["Jesús Núñez Calvo · expeditionary marines in Guinea","https://jesusnarcisonunezcalvo.blogspot.com/2014/03/la-infanteria-de-marina-en-las-campanas.html"];
  const establishment=["Jesús Núñez Calvo · 1930 Guardia Colonial establishment","https://jesusnarcisonunezcalvo.blogspot.com/2014/02/la-guardia-civil-en-el-golfo-de-guinea.html"];
  const garrison=["Revista de Historia Militar · the garrison in wartime","https://bibliotecavirtual.defensa.gob.es/BVMDefensa/es/catalogo_imagenes/grupo.do?path=306540#page=13"];
  const army=["Revista de Historia Militar · expeditionary force, 1942–44","https://bibliotecavirtual.defensa.gob.es/BVMDefensa/es/catalogo_imagenes/grupo.do?path=306540#page=14"];
  const group=["Luis de Sequera Martínez · the Spanish Army in Guinea","https://publicaciones.defensa.gob.es/media/downloadable/files/links/R/E/REVISTAS_PDF592.pdf#page=22"];
  const stations=["Luis de Sequera Martínez · the island and mainland companies","https://publicaciones.defensa.gob.es/media/downloadable/files/links/R/E/REVISTAS_PDF592.pdf#page=28"];
  const posts=["Revista de Historia Militar · mainland posts and instructors","https://publicaciones.defensa.gob.es/media/downloadable/files/links/R/E/REVISTAS_PDF592.pdf#page=29"];
  const withdrawal=["Guardia Civil · end of the deployment, April 1969","https://web.guardiacivil.es/pdflink/es/54c4e1d3-1455-11f0-9bf8-6d0b3e4c7555/5-de-abril-de-1969.-Finaliza-la-presencia-de-la-Guardia-Civil-en-Guinea-Ecuatorial.pdf?themeconfigpath=%2Fsites%2FguardiaCivil%2F.themeconfig#page=1"];
  const dia=["US Defense Intelligence Agency · Equatorial Guinea land and naval forces","https://www.dia.mil/FOIA/FOIA-Electronic-Reading-Room/FileId/238464/#page=116"];
  const guard=["Amnesty International · the security forces, 1995","https://www.amnesty.org/en/wp-content/uploads/2021/06/afr240091995en.pdf#page=15"];
  const report=["El País · changes to presidential security, August 1993","https://elpais.com/diario/1993/08/15/internacional/745365612_850215.html"];
  const totals=["Relaciones de España con Guinea Ecuatorial · force strengths in 2000","https://asehismi.es/catalogo/docs/20151123195109_Relaciones_de_Espaa_con_Guinea_Ecuatorial_9788433857910.pdf#page=79"];
  const roll=(kind,short,title,rows)=>({kind,level:"co",short,title,roll:rows,note:"The chart follows the personnel categories reported for the force."});
  const co=(n,name,note="")=>`inf|co|${n}|Company ${n} · ${name}|${note}`;
  R("colonial",1907,"GC","Guardia Colonial · predecessor forces","guards","list","Spanish territories in the Gulf of Guinea",
    "The decree of 12 December brought three services together. The new force assumed the military, police and customs duties previously divided among them.",[civil,guards],[
      G("Forces entering the new command",["marine|co|IM|Compañía de Infantería de Marina del Golfo de Guinea","police|list|GC|Guardia Civil del Golfo de Guinea","police|list|RA|Resguardo de Aduanas"],"guards")
    ],"12 December 1907");
  R("colonial",1908,"GC","Guardia Colonial · island and mainland companies","guards","list","Fernando Poo and Río Muni",
    "The first company concentrated on customs, policing and garrison duties on Fernando Poo, now Bioko. The second company undertook military expeditions on the mainland.",[civil,guards],[
      G("Original companies",[co(1,"Fernando Poo"),co(2,"Río Muni")],"guards")
    ]);
  R("world-war-i",1915,"GC","Guardia Colonial · northern outposts","guards","list","Río Muni and the Kamerun frontier",
    "The colonial administration extended a line of posts along the northern border to Mikomeseng. Río Campo was a point of entry for German colonial forces withdrawing from Kamerun in February 1916.",[border,crossing],[
      G("Frontier posts",["guards|list|RC|Río Campo","guards|list|M|Mikomeseng"],"guards")
    ],"1915–16");
  R("world-war-i",1916,"IM","Marine infantry · internment guard","marine","co","Spanish Guinea",
    "Spain sent one expeditionary marine company to guard troops who had crossed from German Kamerun into neutral Spanish territory. The enlisted marines returned to Larache in March 1917.",[marines,crossing],[
      G("Infantería de Marina",["marine|co|IM|Expeditionary marine company"],"marine")
    ],"30 December 1916");
  R("world-war-i",1917,"GC","Guardia Colonial · internment duties","guards","list","Spanish Guinea",
    "The Guardia Colonial could provide the guard after the enlisted marines left. Officers and NCOs of the expeditionary company remained until the end of the war.",[marines],[
      G("Retained forces",["guards|list|GC|Guardia Colonial","marine|list|IM|Marine officers and NCOs"],"guards")
    ],"March 1917");
  R("interwar",1929,"GC","Guardia Colonial · six company headquarters","guards","list","Fernando Poo and Río Muni",
    "The Guardia Colonial deployed five territorial companies and a mobile sixth company. The 1929 numbering differs from the later Guardia Territorial.",[guards],[
      G("Territorial companies",["Santa Isabel","Bata","Mikomeseng","Cogo","Evinayong"].map((s,i)=>co(i+1,s)),"guards"),
      G("Mobile company",[co(6,"Bisum")],"guards")
    ]);
  R("interwar",1930,"GC","Guardia Colonial · personnel by rank","guards","list","Spanish Guinea",
    "Lieutenant Colonel Luis López Santisteban commanded the force. The personnel tables separate military and specialist posts, the locally recruited guard ranks and the musicians. The listed local categories total 655.",[establishment],[
      G("Command and specialist posts",[
        roll("guards","HQ","Officers and Guardia Civil cadre",[["Captain",1,"officer"],["Lieutenants and ensigns",13,"officer"],["Sergeants",7,"rifle"],["Guards",56,"rifle"]]),
        roll("support","S","Specialists",[["Master armourer",1,"crew"],["Civilian music director",1,"officer"]])
      ],"guards"),
      G("Locally recruited ranks",[
        roll("guards","GC","Guard ranks",[["Sergeants",4,"rifle"],["Corporals",24,"rifle"],["First-class guards",12,"rifle"],["Second-class guards",570,"rifle",10]]),
        roll("support","B","Band and buglers",[["Band leader",1,"officer"],["Musicians",20,"crew"],["Trainees",6,"crew"],["Buglers",18,"crew"]])
      ],"guards")
    ]);
  R("world-war-ii",1940,"GC","Guardia Colonial · four garrison centres","guards","list","Santa Isabel and mainland posts",
    "The wartime account places one company on the island and three on the mainland before the army reinforcement. The station initials distinguish the companies.",[garrison,army],[
      G("Company headquarters",["Santa Isabel","Bata","Mikomeseng","Evinayong"].map(s=>`guards|co|${s[0]}|${s} company`),"guards")
    ],"Early wartime deployment");
  R("world-war-ii",1942,"VI","VI Tabor de Tiradores de Ifni","inf","bn","Ifni to Spanish Guinea",
    "The Ifni battalion raised its sixth tabor for garrison service in Guinea under Commander Francisco Espejo. The company chart illustrates a battalion layout.",[army],[
      G("Reinforcement",["inf|bn|VI|VI Tabor · Tiradores de Ifni"])
    ],"1 May 1942");
  R("world-war-ii",1942,"ET","Agrupación del Ejército de Tierra","army","list","Spanish Guinea",
    "The army group reinforced the local garrison. Commander Nicanor Ojeda Fernández led the automatic weapons battalion with two machine-gun and mortar companies. The sixth tabor also has an individual card.",[group,garrison,army],[
      G("Infantry",["inf|bn|VI|VI Tabor de Tiradores de Ifni","inf|co|R|Compañía de Regulares"]),
      G("Batallón de Armas Automáticas",["mg|co|A|Machine-gun and mortar company A","mg|co|B|Machine-gun and mortar company B"],"mg","bn","AA"),
      G("Supporting arms",["at|co|CCC|Anti-tank company","art|bn|A|Mixed artillery group","signal|list|T|Signals section"],"support")
    ],"1942–44");
  R("transition",1960,"GT","Guardia Territorial · companies and outposts","guards","list","Santa Isabel, Bata and the interior",
    "The territorial guard had five fixed companies. The first covered the island, and the other four shared the mainland. Santa Isabel also received a new mobile company. The notes list selected subordinate posts.",[stations,posts],[
      G("Fernando Poo",[co(1,"Santa Isabel","San Carlos, Concepción, Musola and Moka"),"guards|co|M|New mobile company · Santa Isabel"],"guards"),
      G("Río Muni",[co(2,"Bata","Río Campo, Río Benito and Cogo"),co(3,"Ebebiyín","Biyabiyán, Alén, Mongomo, Nsork and Akonibe"),co(4,"Evinayong","Niefang and Akurenam"),co(5,"Mikomeseng","Embé, Afanenguí, Beaytop, Nsang and Añisok")],"guards")
    ],"April 1960");
  R("transition",1961,"MI","Mobile instructor companies","guards","list","Spanish Guinea",
    "The mobile companies staffed by the Guardia Civil took the title Compañías Móviles de Instructores de la Guardia Territorial. Their role remained distinct from the territorial garrisons.",[posts,stations],[
      G("Guardia Civil personnel",["guards|co|M|Mobile instructor company · Santa Isabel"],"guards")
    ],"May 1961");
  R("independence",1969,"GC","Guardia Civil · Spanish withdrawal","guards","list","Santa Isabel and Bata",
    "The Spanish garrisons sheltered evacuees after independence. The mainland contingent lowered its flag on 28 March during the evacuation. This record follows the departing Spanish forces.",[withdrawal],[
      G("Evacuation garrisons",["guards|list|SI|Santa Isabel barracks","guards|list|B|Bata barracks"],"guards")
    ],"March–April 1969","es");
  R("independence",1984,"FA","Land forces · five infantry companies","army","list","Bata, Mongomo and Akurenam",
    "The US survey estimates 2,000 land force personnel. It names three main concentrations without assigning each of the five infantry companies to a specific post. Letters identify positions in the list.",[dia],[
      G("Infantry",[..."ABCDE"].map(c=>`inf|co|${c}|Infantry company ${c}`)),
      G("Reported vehicles",["recon|list|R|Ten BRDM reconnaissance vehicles","mech|list|B|Four BTR-60P carriers"],"recon")
    ]);
  R("independence",1984,"M","Naval forces · personnel and patrol craft","navy","list","Equatorial Guinea",
    "The survey estimated 150 naval personnel and identified three Zhuk patrol craft, all out of operation. Vessel profiles represent their patrol role.",[dia],[
      G("Naval return",[roll("navy","M","Naval personnel and inventory",[["Estimated personnel",150,"crew",3],["Zhuk patrol craft",3,"ship"]])],"navy")
    ]);
  R("regional",1992,"AT","Antorchas and presidential security","guards","list","Bata",
    "A new paramilitary force formed for a gathering of Central African heads of state in Bata. The Antorchas drew recruits from the ruling party’s youth wing. Accounts also identify a Moroccan presidential security detail.",[guard,report],[
      G("Security elements",["guards|list|AT|Antorchas","guards|list|GP|Moroccan presidential guard detail"],"guards")
    ],"1992–95");
  R("regional",2000,"FA","Armed forces · strength by service","army","list","Equatorial Guinea",
    "The study reports 1,220 personnel across the three services. The diagrams preserve those totals without assuming a company structure.",[totals],[
      G("Service strengths",[roll("inf","ET","Army",[["Personnel",1000,"soldier",10]]),roll("navy","M","Navy",[["Personnel",120,"crew"]]),roll("airforce","A","Air force",[["Personnel",100,"crew"]])])
    ]);
})();
