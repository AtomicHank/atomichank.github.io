"use strict";
(()=>{
  const {R,G}=window.Century;
  const history=["Revista Militar · A Defensão de Moçambique","https://www.revistamilitar.pt/artigo/907"];
  const front=["Momentos de História · Moçambique na Grande Guerra","https://momentosdehistoria.com/001-grande_guerra/001-02-exercito/001-02-03-mocambique/"];
  const forces=["Forças Armadas de Defesa de Moçambique · history","https://fadm.mil.mz/sobre/historia"];
  const brigades=["Oxford · brigade formation and stations, p. 127","https://ora.ox.ac.uk/objects/uuid%3A2639f5b6-1756-4807-86cf-62ad177ff62b/files/rs7526f140#page=127"];
  const cc=["Museu Comando · Mozambique battalion and company lists","https://museucomando.pt/wp/mocambique/"];
  const un=["United Nations · S/1994/1449, formation of the FADM","https://digitallibrary.un.org/nanna/record/167855/files/S_1994_1449-EN.pdf?registerDownload=1&version=1&withMetadata=0&withWatermark=0#page=4"];
  const seq=(n,title,kind="inf",level="co")=>Array.from({length:n},(_,i)=>`${
    kind}|${level}|${i+1}|${title} · ${i+1}`);
  const infantry=n=>`inf|co|${n}|${n}.ª Companhia de Infantaria · Mozambique`;
  R("colonial",1901,"GM","Portuguese first-line establishment","inf","list","Mozambique",
    "The November decree specified ten locally recruited infantry companies. Numbers mark positions wherever the source gives a count alone. The peacetime establishment also included three recruiting depots.",[history,front],[
      G("Infantry",seq(10,"Locally raised infantry company")),
      G("Other arms",["cav|co|C|Cavalry squadron","art|co|A|Artillery battery",...seq(2,"Machine-gun company","heavy")]),
      G("Recruiting",seq(3,"Depot and recruiting company","support"),"support")
    ],"14 November 1901");
  R("colonial",1908,"9","9.ª Companhia · Guinea expedition","inf","co","Mozambique to Bissau",
    "The 9th Company left Mozambique for Portuguese Guinea. The transport called at Praia en route to Bissau.",[["University of Coimbra · O primeiro fotógrafo de guerra português","https://ap1.sib.uc.pt/bitstream/10316.2/2876/1/o_1o_fotografo_de_guerra_portugues_2008.pdf#page=40"]],[
      G("Detached overseas",[infantry(9)])
    ],"May 1908");
  R("world-war-i",1914,"1","First expedition · Massano de Amorim","inf","list","Mozambique",
    "Tomar supplied 200 of the infantry battalion’s 1,000 men. Volunteers from other units filled its ranks. The expedition also brought mounted troops, mountain guns and services.",[front],[
      G("Field units",["inf|bn|15|III / Infantaria 15 · Tomar","art|co|M|Mountain battery","cav|co|C|Cavalry squadron"]),
      G("Services",["pioneer|list|E|Sappers","signal|list|T|Telegraph personnel","medical|list|S|Medical service","support|list|A|Administration"],"support")
    ],"August 1914");
  R("world-war-i",1915,"2","Second expedition · Moura Mendes","inf","list","Mozambique",
    "The expedition numbered 41 officers and 1,502 other ranks. Its principal infantry contingent came from Penamacor.",[front],[
      G("Combat units",["inf|bn|21|III / Infantaria 21 · Penamacor","art|co|5|5.ª Bateria de Montanha","heavy|co|2/7|2.ª Bateria · 7.º Grupo de Metralhadoras","cav|co|4/3|4.º Esquadrão · Cavalaria 3"]),
      G("Services",["pioneer|list|E|Sappers and miners","signal|list|T|Field telegraph","train|list|A|Transport and subsistence","medical|list|S|Medical personnel"],"support")
    ],"23 August 1915");
  R("world-war-i",1916,"3","Third expedition · Ferreira Gil","inf","list","Northern Mozambique",
    "The expedition drew infantry battalions from three regiments. The September crossing order accounts for the four companies of each across the columns and reserve.",[front],[
      G("Metropolitan infantry",["inf|bn|23|Infantaria 23 · Coimbra|Four companies||4","inf|bn|24|Infantaria 24 · Aveiro|Four companies||4","inf|bn|28|Infantaria 28 · Figueira da Foz|Four companies||4"])
    ],"May–September 1916");
  R("world-war-i",1916,"LP","Liberato Pinto’s column","inf","list","Rovuma River",
    "The column drew three infantry companies from Mozambique and one from Battalion 23. Francisco Curado led the 21st Company.",[front],[
      G("Infantry",[...[19,21,23].map(infantry),"inf|co|23|Company from Battalion 23 · Coimbra"]),
      G("Attachments",["heavy|co|4|Machine-gun battery · 4.º Grupo","cav|list|C|Mounted infantry platoon","art|list|A|Mountain artillery detachment","signal|list|R|Wireless section"])
    ],"September 1916");
  R("world-war-i",1916,"RV","Rovuma crossing · main body","inf","list","N’hica ford",
    "Three columns crossed with a general reserve. Each column drew three companies from a different metropolitan infantry battalion. The numbered company positions within columns are illustrative.",[front],[
      G("Downstream · Pires",[...seq(3,"Battalion 24 company"),infantry(25),"heavy|co|5|Machine-gun battery · 5.º Grupo","pioneer|list|E|Sapper platoon","art|list|A|Mountain artillery detachment"]),
      G("Centre · Aristides Cunha",[...seq(3,"Battalion 23 company"),"heavy|co|7|Machine-gun battery · 7.º Grupo","guards|list|G|Guarda Republicana · Lourenço Marques"]),
      G("Upstream · Lobo",[...seq(3,"Battalion 28 company"),infantry(22),"heavy|co|2/8|2.ª Bateria · 8.º Grupo de Metralhadoras","hq|list|HQ|Headquarters escort"]),
      G("Reserve",["inf|co|24|Company from Battalion 24","inf|co|28|Company from Battalion 28","inf|co|M|Locally raised infantry company","cav|list|C|Cavalry","art|list|A|Artillery"])
    ],"19 September 1916");
  R("interwar",1936,"GM","Portuguese colonial garrison","inf","list","Mozambique",
    "The League of Nations reported ten locally raised infantry companies and two machine-gun batteries. Serial positions here follow the published counts.",[["League of Nations · Portugal, colonial forces","https://deriv.nls.uk/dcn23/1952/8738/195287389.23.pdf#page=710"]],[
      G("Infantry",seq(10,"Infantry company")),
      G("Other arms",["cav|co|C|Cavalry squadron","art|co|A|Mixed artillery battery",...seq(2,"Machine-gun battery","heavy")]),
      G("Depot system",seq(3,"Depot and recruiting company","support"),"support")
    ],"Mid-1930s");
  for(const [id,station,posts] of [["B","Boane",["Inhambane"]],["VG","Vila Gouveia",["Mutarara","Tete","Vila Manica","Beira"]],["N","Nampula",["Porto Amélia","Vila Cabral"]]]){
    R("postwar",1950,id,`Batalhão de Caçadores · ${station}`,"inf","bn",station,
      `The colonial command in Lourenço Marques maintained three locally recruited battalions. The chart shows the detached companies reported for ${station}, identified by duty station.`,[history],[
        G("Detached companies",posts.map((p,i)=>`inf|co|${i+1}|Companhia de Caçadores · ${p}`))
      ],"1950s");
  }
  R("postwar",1950,"A","Artillery command and cavalry","art","list","Lourenço Marques",
    "Three light batteries served under the artillery command. Beira was the provisional station for No. 2. The planned third coast battery at Beira never entered service.",[history],[
      G("Field artillery",["art|co|1|BLA 1 · Lourenço Marques","art|co|2|BLA 2 · Beira","art|co|3|BLA 3 · Nampula"],"art"),
      G("Coast artillery",["art|co|1|BAC 1 · Ponta Mahone","art|co|2|BAC 2 · Xefina Island"],"art"),
      G("Cavalry",["cav|list|GE|Grupo de Esquadrões de Moçambique"],"cav")
    ],"1950s");
  R("liberation",1964,"FL","FRELIMO · Chai detachment","inf","list","Cabo Delgado",
    "Alberto Chipande led the attack on the Chai administrative post. Mozambique’s armed forces trace the opening of the liberation war to this action.",[forces,["Natalia Telepneva · origins of support for FRELIMO","https://warwick.ac.uk/fac/arts/history/students/modules/hi277/programme/t2w14/telepneva_mediators_of_liberation_eastern_bloc_officials_mozambican_diplomacy_and_the_origins_of_soviet_support_for_frelimo_1958_1965.pdf#page=2"]],[
      G("Liberation forces",["inf|list|FL|FPLM guerrilla detachment · Alberto Chipande"])
    ],"25 September 1964","frelimo");
  R("liberation",1969,"BC","Batalhão de Comandos de Moçambique","inf","bn","Montepuez",
    "The battalion began on 1 October 1969 and also ran a training centre. Its nine locally recruited companies appear as a cumulative training roster across successive courses.",[cc],[
      G("Local companies",[1,2,3,4,5,6,7,8,"1/74"].map(i=>`inf|co|${i}|Companhia de Comandos ${i} / Moçambique`))
    ],"1969–74","pt");
  R("liberation",1970,"NG","Operation Nó Górdio · task groups","inf","list","Cabo Delgado",
    "The cordon groups used artillery battalion headquarters and their companies. The interior groups drew on commandos, paratroops and naval infantry. The cards show contributing units.",[["Instituto Universitário Militar · Operation Nó Górdio","https://www.ium.pt/files/publicacoes/Cadernos/24/Cadernos_IUM_24_Forca_Combate_Mocambique_1964_1975.pdf#page=151"]],[
      G("Cordon",["hq|list|A|Artillery battalion command · A","hq|list|B|Artillery battalion command · B"]),
      G("Interior groups",["inf|bn|BC|Batalhão de Comandos","airborne|bn|BP|Batalhão de Paraquedistas","marine|list|F|Fuzileiros"])
    ],"1970","pt");
  R("liberation",1972,"FL","FRELIMO · field organisation","inf","list","Cabo Delgado, Niassa and Tete",
    "A contemporary survey describes an earlier battalion and company structure. By the early 1970s the principal field unit was a twelve-person section. Smaller teams operated in Tete.",[["National Intelligence Survey 58 · Mozambique, armed forces","https://upload.wikimedia.org/wikipedia/commons/d/d5/NATIONAL_INTELLIGENCE_SURVEY_58_MOZAMBIQUE_ARMED_FORCES_CIA-RDP01-00707R000200100009-6.pdf#page=20"]],[
      G("Reported command chain",["hq|list|QG|General headquarters","hq|list|P|Provincial commands","inf|list|B|Battalion and company echelons · earlier organisation"]),
      G("Field section",[{kind:"inf",level:"co",short:"S",title:"Operational section · twelve combatants",roll:[["Section",12,"soldier"]]}])
    ],"Early 1970s","frelimo");
  R("liberation",1974,"RM","Portuguese army · field organisation","inf","list","Mozambique",
    "The year-end study lists 31 battalions and 128 light infantry companies across the theatre. One field battalion illustrates the reduced four-company structure. Army-level specialists appear separately.",[["IUM · battalion organisation","https://www.ium.pt/files/publicacoes/Cadernos/24/Cadernos_IUM_24_Forca_Combate_Mocambique_1964_1975.pdf#page=134"],["IUM · 1974 return","https://www.ium.pt/files/publicacoes/Cadernos/24/Cadernos_IUM_24_Forca_Combate_Mocambique_1964_1975.pdf#page=234"]],[
      G("Representative Batalhão de Caçadores",["support|co|CCS|Companhia de Comando e Serviços",...seq(3,"Companhia de Caçadores")],"inf","bn"),
      G("Specialist units",["mortar|co|M|Companhia de Morteiros",...seq(3,"Cavalry squadron","recon"),...seq(5,"Military police company","police"),...seq(7,"Engineer company","pioneer")])
    ],"1974","pt");
  R("independence",1978,"FAM","FAM / FPLM · brigade formation","inf","list","Mozambique",
    "Soviet and Cuban instructors helped form the brigades. The 2nd had about 1,554 troops. The 5th trained in Inhambane before moving to Beira.",[brigades,["Institute for Security Studies · formation of the new army","https://issafrica.s3.amazonaws.com/site/uploads/EVOLUTCHAP7.PDF#page=11"]],[
      G("Infantry brigades",["Boane","Mapai","Chimoio","Tete","Beira"].map((s,i)=>i===1?
        {kind:"inf",level:"co",short:"2",title:"Brigade 2 · Mapai",roll:[["Approximate brigade strength",1554,"soldier",14]],note:"The estimate covers the entire brigade."}:
        "inf|list|"+(i+1)+"|Brigade "+(i+1)+" · "+s))
    ],"1977–78");
  R("independence",1980,"FAM","FAM / FPLM · additional brigades","armor","list","Matola-Gare, Cuamba and Chókwè",
    "The 6th Brigade provided the tank formation in the Maputo area. The 7th and 8th extended the brigade system into Niassa and Gaza.",[brigades,["Mozambique Defence Armed Forces · brigade stations","https://en.wikipedia.org/wiki/Mozambique_Defence_Armed_Forces"]],[
      G("New formations",["armor|list|6|6th Tank Brigade · Matola-Gare","inf|list|7|7th Brigade · Cuamba","inf|list|8|8th Brigade · Chókwè"])
    ],"1979–80");
  R("independence",1988,"RN","RENAMO · field company","inf","co","Mozambique",
    "Former members described companies of about 100–150 fighters based at a main camp with smaller security and reconnaissance posts. The roll illustrates the midpoint of that range.",[["Inside Renamo · former participants’ accounts","https://pdfproc.lib.msu.edu/?file=%2FDMC%2FAfrican+Journals%2Fpdfs%2Ftransformation%2Ftran010%2Ftran010002.pdf#page=21"]],[
      G("Company base",[{kind:"inf",level:"co",short:"C",title:"Field company · representative strength",companyRoll:true,roll:[["Illustrative midpoint",125,"soldier"]]},"guards|list|S|Security post","recon|list|R|Reconnaissance post"])
    ],"Late 1980s","renamo");
  R("regional",1994,"FA","FADM · integrated battalions","inf","list","Mozambique",
    "Former government and RENAMO volunteers entered a single force under the peace settlement. The UN recorded six infantry and three special forces battalions trained by December. Numbers indicate places in that tally.",[forces,un],[
      G("Infantry",seq(6,"Infantry battalion","inf","bn")),
      G("Special forces",seq(3,"Special forces battalion","inf","bn"))
    ],"December 1994");
  R("regional",1994,"CS","FADM · specialist units","marine","list","Mozambique",
    "The United Nations also listed one company of marines, one of sappers and two logistics units among the trained Mozambican forces.",[un],[
      G("Companies",["marine|co|F|Companhia de Fuzileiros","pioneer|co|S|Companhia de Sapadores"]),
      G("Logistics",seq(2,"Logistics specialist unit","support","list"),"support")
    ],"December 1994");
  R("interwar",1939,"RM","Military Region · June establishment","army","army","Portuguese Mozambique",
    "Decree 29686 authorised three infantry inspectorates. Each weapons company had two mortar platoons and one gun platoon. Numbering indicates places in the establishment. The later military mission’s alternative organisation was a proposal.",
    [["Revista Militar · A Defensão de Moçambique, Decree 29686","https://www.revistamilitar.pt/artigo/907"]],[
      G("Infantry",["inf|co|1|Infantry company 1",
        "inf|co|2|Infantry company 2",
        "inf|co|3|Infantry company 3",
        "inf|co|4|Infantry company 4",
        "inf|co|5|Infantry company 5",
        "inf|co|6|Infantry company 6",
        "inf|co|7|Infantry company 7",
        "inf|co|8|Infantry company 8",
        "inf|co|9|Infantry company 9",
        "inf|co|10|Infantry company 10",
        "inf|co|11|Infantry company 11",
        "inf|co|12|Infantry company 12"]),
      G("Weapons company A",["mortar|list|1|Mortar platoon 1","mortar|list|2|Mortar platoon 2","art|list|G|Gun platoon"],"mortar","co","A"),
      G("Weapons company B",["mortar|list|1|Mortar platoon 1","mortar|list|2|Mortar platoon 2","art|list|G|Gun platoon"],"mortar","co","B"),
      G("Weapons company C",["mortar|list|1|Mortar platoon 1","mortar|list|2|Mortar platoon 2","art|list|G|Gun platoon"],"mortar","co","C"),
      G("Artillery and dragoons",["art|co|1|Artillery battery 1","art|co|2|Artillery battery 2","art|co|3|Artillery battery 3","cav|co|D|Mounted dragoon squadron"],"art")
    ],"14 June 1939");
  R("postwar",1963,"M","Mozambique command · Portuguese forces","army","list","Mozambique",
    "The Portuguese staff tables count 9,243 troops from Portugal and 5,003 locally recruited troops, a combined strength of 14,246. Local recruits accounted for 35.1 per cent of the total.",
    [["Instituto Universitário Militar · Cadernos 24, quadros 2 and 3","https://www.ium.pt/files/publicacoes/Cadernos/24/Cadernos_IUM_24_Forca_Combate_Mocambique_1964_1975.pdf#page=31"]],[
      G("Theatre strength",[{"kind":"army","level":"co","short":"M","title":"Portuguese armed forces","roll":[["Locally recruited and Portuguese troops",14246,"soldier",419]],"note":"","companyRoll":false}],"army")
    ]);
  R("regional",1999,"FA","Forças Armadas de Defesa de Moçambique · service return","army","list","Mozambique",
    "The military personnel series gives a combined strength of 6,100. The 1999 service directory lists the militia alongside three regular branches without allocating personnel to each.",
    [["World Factbook 1999 · Mozambique, military branches","https://thefactbook.org/mozambique/1999"],["IISS · military personnel series for Mozambique, via IndexMundi","https://www.indexmundi.com/facts/mozambique/indicator/MS.MIL.TOTL.P1"]],[
      G("Combined military return",[{"kind":"army","level":"co","short":"FA","title":"Armed forces personnel","roll":[["Service total",6100,"soldier",50]],"note":"","companyRoll":false}],"army"),
      G("Branches and militia",["inf|list|A|Army","navy|list|N|Naval Command","airforce|list|AF|Air and Air Defence Forces","inf|list|M|Militia"])
    ]);
})();
