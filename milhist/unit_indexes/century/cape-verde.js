"use strict";
(()=>{
  const {R,G}=window.Century;
  const porto=["Momentos de História · Cabo Verde na Grande Guerra","https://www.momentosdehistoria.com/001-grande_guerra/001-01-marinha/001-01-09-marinha_cabo_verde.html"];
  const study=p=>["ISCTE · Os militares portugueses e a descolonização de Cabo Verde, PDF p. "+p,"https://repositorio.iscte-iul.pt/server/api/core/bitstreams/bd656ce8-39ea-4035-9df2-007f08ef15e0/content#page=146".split("#")[0]+"#page="+p];
  const fort=["Forças Armadas · Centro de Instrução Militar do Morro Branco","https://fa.gov.cv/centro-de-instrucao-militar-do-morro-branco/"];
  const forces=["Forças Armadas de Cabo Verde · historical outline","https://fa.gov.cv/wp-content/uploads/2022/09/Historia-das-Forcas-Armadas-de-Cabo-Verde.pdf#page=3"];
  const band=["Forças Armadas · Banda Militar, 1984–86","https://fa.gov.cv/wp-content/uploads/2022/09/Banda-Militar.pdf#page=1"];
  const dia=["DIA · Cape Verde Islands, Army","https://www.dia.mil/FOIA/FOIA-Electronic-Reading-Room/FileId/238464/#page=74"];
  const seq=(n,k,t,l="co")=>Array.from({length:n},(_,i)=>`${k}|${l}|${i+1}|${t} · ${i+1}`);
  const guns=(short,title,pieces)=>({kind:"art",level:"co",short,title,pieces});
  R("colonial",1915,"MB","Morro Branco · harbour defence","art","co","Porto Grande, São Vicente",
    "A naval party arrived from Lisbon in November. The original defence scheme placed guns on both shores of the bay. Construction continued at João Ribeiro during 1916.",[porto],[
      G("South point",[guns("MB","Morro Branco · 152 mm",2),"navy|list|N|Naval detachment · one officer and twelve sailors"],"art")
    ],"November 1915");
  R("colonial",1917,"SV","São Vicente · army reinforcements","inf","list","Mindelo and Ponta João Ribeiro",
    "Captain Paulo Mendes brought approximately 200 infantrymen. Captain João Sequeira commanded a 75-man battery. The roll rounds the reported infantry strength to 200.",[porto],[
      G("City and harbour",[{kind:"inf",level:"co",short:"I",title:"Companhia de Infantaria · Paulo Mendes",companyRoll:true,roll:[["Approximate strength",200,"rifle",2]]},guns("A","João Sequeira’s battery · 76 mm",4)])
    ],"January 1917");
  R("colonial",1918,"2","Second naval battery","art","co","Porto Grande",
    "The gunboat Beira brought a 90 mm gun from Dakar to supplement two 47 mm Hotchkiss guns. A separate lookout occupied Ilhéu dos Pássaros.",[porto],[
      G("Naval artillery",[guns("2","2.ª Bateria · two 47 mm and one 90 mm gun",3),"navy|list|P|Lookout · one sergeant and nine ratings"],"art")
    ],"January 1918");
  R("interwar",1939,"CV","Cape Verde garrison","inf","list","Cape Verde",
    "Portugal enlarged the garrison early in 1939. Numbers identify positions in the return wherever the source gives only totals.",[study(154)],[
      G("Permanent troops",[...seq(2,"inf","Companhia de Caçadores"),"mortar|list|M|Mortar platoon"])
    ]);
  R("interwar",1941,"SV","São Vicente · expeditionary force","inf","list","São Vicente",
    "Three infantry battalions and specialist units reinforced the island during the war. This summary combines the wartime deployments.",[study(154)],[
      G("Infantry and engineers",[...seq(3,"inf","Expeditionary infantry battalion","bn"),"pioneer|co|S|Companhia de Sapadores"]),
      G("Harbour and air defence",[...seq(2,"art","Coast battery"),...seq(2,"aa","Antiaircraft battery"),"art|list|R|Bateria de Referenciação · observation"],"art")
    ],"1941–45");
  R("interwar",1941,"SL","Sal and outer island garrisons","inf","list","Sal, Santo Antão and Santiago",
    "Sal received two expeditionary battalions. Santiago retained a locally recruited light infantry company. The islands had separate posts.",[study(154)],[
      G("Sal",[...seq(2,"inf","Expeditionary infantry battalion","bn"),"aa|co|AA|Antiaircraft battery"]),
      G("Other islands",["inf|co|SA|Infantry company · Santo Antão","inf|co|ST|Companhia de Caçadores · Santiago"])
    ],"1941–45");
  R("postwar",1949,"2","Morro Branco · coastal position","art","co","São Vicente",
    "The armed forces date the post to 1949. Its history places No. 2 Battery in a network with João Ribeiro and Alto de São João.",[fort],[
      G("Coastal defence",["art|co|2|Bateria de Artilharia de Costa n.º 2","art|list|JR|João Ribeiro position","art|list|SJ|Alto de São João position"],"art")
    ],"From 1949");
  R("postwar",1954,"CM","Comando Militar de Cabo Verde","hq","list","Cape Verde",
    "The peacetime decree provided for 539 military personnel across the command, including the territorial military court.",[study(155)],[
      G("Garrison",["inf|co|C|Companhia de Caçadores","art|co|B|Bateria de Defesa de Costa"]),
      G("Administration",["support|list|D|Depósito Geral de Material","support|list|CD|Companhia Disciplinar","hq|list|T|Territorial military court"],"support")
    ],"16 February 1954");
  for(const [year,n,p] of [[1962,4,2],[1966,1,1]])R("liberation",year,"CV","Island command · caçadores","inf","list","Cape Verde",
    `The command reported ${n} metropolitan light infantry ${n===1?"company":"companies"} and two locally raised companies. The return counts detached platoons separately.`,[study(158)],[
      G("Local recruitment",seq(2,"inf","Cape Verdean caçadores company")),
      G("Metropolitan units",[...seq(n,"inf","Metropolitan caçadores company"),...seq(p,"inf","Detached platoon","list"),"support|list|M|Companhia Mista"])
    ]);
  R("liberation",1974,"CT","Territorial command · final Portuguese establishment","inf","list","Cape Verde",
    "By April some 700 Cape Verdeans served among 1,800 army personnel. The three caçadores companies had remained constant since 1968.",[study(146)],[
      G("Rifle companies",[...seq(2,"inf","Locally recruited company"),"inf|co|M|Metropolitan company"])
    ],"April 1974");
  R("independence",1975,"FA","FARP · territorial commands","hq","list","São Vicente, Sal and Santiago",
    "The new state established a general command for the armed forces and militias. Morro Branco passed to the First Military Region in September.",[forces,fort],[
      G("Regiões Militares",["hq|list|1|Primeira Região · São Vicente","hq|list|2|Segunda Região · Sal","hq|list|3|Terceira Região · Santiago","support|list|MB|Morro Branco · First Region"],"hq")
    ],"September 1975");
  R("independence",1984,"RM","Army · three regional brigades","inf","list","Mindelo, Sal and Praia",
    "The US assessment estimated 1,800 army personnel and one brigade per military region. It also identified troops at Tarrafal and Sal airfield.",[dia,forces],[
      G("Army personnel",[{kind:"inf",level:"co",short:"CV",title:"Army · total strength",roll:[["Estimated personnel",1800,"soldier",15]],note:"All three regions combined. The survey gives no individual brigade strengths."}]),
      G("Reported brigades",["inf|list|I|First Region brigade · Mindelo","inf|list|II|Second Region brigade · Sal","inf|list|III|Third Region brigade · Praia"])
    ]);
  R("independence",1986,"CE","Companhia Especial","inf","co","Quartel Jaime Mota, Praia",
    "The military band joined the special company at Jaime Mota for ceremonial duties and guards of honour. The band appears separately as a supporting unit.",[band],[
      G("Plateau garrison",["inf|co|CE|Companhia Especial","support|list|BM|Banda Militar"])
    ]);
  R("regional",1997,"FN","First marine company and Coast Guard","marine","co","Cape Verde",
    "The armed forces formed a marine company during the 1990s reorganisation. The Coast Guard fielded naval and aviation elements during the same decade.",[forces,["Reis · history of the Cape Verdean marines","https://repositorio.am.ac.mz/wp-content/uploads/tainacan-items/26/416/TIA-Reis-GAE-FZ-_Ret.-Final-infantaria.pdf#page=35"]],[
      G("Marines",["marine|co|1|1.ª Companhia de Fuzileiros Navais"],"marine"),
      G("Guarda Costeira",["navy|list|N|Naval units","airforce|list|A|Air units"],"navy")
    ],"December 1997");
  R("regional",1998,"GC","Guarda Costeira · naval reinforcement","navy","list","Cabo Verde",
    "The Coast Guard commander recalled acquiring more than two vessels through Chinese cooperation in 1998. The diagram shows the minimum of three deliveries. The earlier Vigilante appears separately in the acquisition sequence.",
    [["Expresso das Ilhas · interview with the Coast Guard commander","https://www.expressodasilhas.cv/pais/2023/10/15/e-fundamental-que-tenhamos-uma-guarda-costeira-pujante-bem-apetrechada/88151"]],[
      G("Patrol vessels",["navy|list|V|Vigilante · earlier ocean patrol vessel from Germany",
        {"kind":"navy","level":"co","short":"GC","title":"Chinese cooperation programme","roll":[["New vessels · minimum",3,"ship"]],"note":"","companyRoll":false}],"navy")
    ]);
})();
