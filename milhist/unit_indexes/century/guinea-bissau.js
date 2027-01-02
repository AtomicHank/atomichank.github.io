"use strict";
(()=>{
  const {R,G}=window.Century;
  const expedition=["University of Coimbra · O primeiro fotógrafo de guerra português","https://ap1.sib.uc.pt/bitstream/10316.2/2876/1/o_1o_fotografo_de_guerra_portugues_2008.pdf#page=40"];
  const garrison=["Revista Militar · O início da guerra na Guiné","https://www.revistamilitar.pt/artigo/1066"];
  const northern=["Afonso and Gomes · Guidaje, May 1973","https://blogueforanadaevaotres.blogspot.com/2006/10/guin-6374-p1198-antologia-53-guidaje.html"];
  const dia=["DIA · Guinea-Bissau, Army","https://www.dia.mil/FOIA/FOIA-Electronic-Reading-Room/FileId/238464/#page=210"];
  const civil=["Henrik Vigh · Navigating Terrains of War, note 62","https://dokumen.pub/navigating-terrains-of-war-youth-and-soldiering-in-guinea-bissau-9781782387275-1845451481-184545149x-1782387277.html"];
  const light=n=>`inf|co|${n}|Companhia de Caçadores ${n}`;
  const groups=n=>Array.from({length:n},(_,i)=>`inf|list|${i+1}|Bigrupo · ${i+1}`);
  R("colonial",1908,"13","Regimento de Infantaria 13 · expeditionary company","inf","co","Portuguese Guinea",
    "RI 13 sent a company of 250 men with artillery, engineer and support personnel attached. The infantry roll excludes the attachments.",[["Portuguese Army · Regimento de Infantaria 13, Século XX","https://livrozilla.com/doc/390058/s%C3%A9culo-xx---ex%C3%A9rcito"],expedition],[
      G("Expeditionary column",[{kind:"inf",level:"co",short:"13",title:"RI 13 · infantry company",companyRoll:true,roll:[["Company strength",250,"rifle",2]]},"art|list|A|Artillery contingent · 69 other ranks","pioneer|list|E|Engineer detachment","support|list|S|Support element"])
    ]);
  R("colonial",1908,"9","9.ª Companhia de Infantaria · Mozambique contingent","inf","co","Bissau",
    "The company reached Bissau via Praia during the Portuguese campaign along the Geba and around Bissau. Contemporary newspapers called the unit the Landins.",[expedition],[
      G("Reinforcement from Mozambique",["inf|co|9|9.ª Companhia Indígena de Infantaria de Moçambique"])
    ],"16 May 1908");
  R("colonial",1915,"2","Teixeira Pinto campaign · Bissau column","inf","list","Bissau",
    "The provincial order assigned a platoon of the 2nd Company to the column. Abdul Indjai’s 1,500 auxiliaries included 200 horsemen. The company card identifies the parent unit.",[["Boletim Oficial · column order","https://blogueforanadaevaotres.blogspot.com/2025/04/guine-6174-p2678-historiografia-da.html"],["ISCTE · Teixeira Pinto and Abdul Indjay, 1911–15","https://repositorio.iscte-iul.pt/server/api/core/bitstreams/7c8b8591-251b-450c-a9ea-357d4394efa8/content#page=64"]],[
      G("Regular contingent",["inf|co|2|2.ª Companhia Indígena|One platoon detached","heavy|list|MG|Hotchkiss detachment","medical|list|S|Medical service · Francisco Regala"]),
      G("Auxiliaries",["inf|list|AI|Abdul Indjai’s force","cav|list|C|Mounted element · 200"])
    ]);
  R("interwar",1936,"GP","Colonial garrison · Portuguese Guinea","police","list","Portuguese Guinea",
    "The League of Nations counted the locally recruited police company among Portugal’s colonial troops, alongside a recruiting and training depot.",[["League of Nations · Portugal, colonial forces","https://deriv.nls.uk/dcn23/1952/8738/195287389.23.pdf#page=710"]],[
      G("Permanent force",["police|co|P|Companhia de Polícia","support|list|D|Recruiting and training depot"],"police")
    ],"Mid-1930s");
  R("postwar",1959,"1","Bissau garrison · outstations","inf","list","Bissau, Farim, Bedanda and Nova Lamego",
    "The reinforcement company detached platoons to Farim and Bedanda. Bissau’s 1st Company sent one to Nova Lamego. The detachments lasted two months.",[garrison],[
      G("Parent companies",["inf|co|1|1.ª Companhia de Caçadores|Nova Lamego detachment","inf|co|R|Metropolitan reinforcement company|Farim and Bedanda detachments"])
    ],"1959–60");
  R("postwar",1961,"CT","Comando Territorial · company exchange","inf","list","Nova Lamego and Bissau",
    "The 3rd Company relieved the 1st at Nova Lamego. The 1st returned to Bissau and sent troops to smaller posts in the west and south.",[["Fichas de unidades 27 · 1.ª CCaç","https://blogueforanadaevaotres.blogspot.com/search?by-date=false&max-results=35&reverse-paginate=true&start=18&updated-max=2022-10-28T00%3A30%3A00%2B01%3A00"]],[
      G("August reorganisation",["inf|co|1|1.ª Companhia de Caçadores · Bissau","inf|co|3|3.ª Companhia de Caçadores · Nova Lamego"])
    ],"23 August 1961");
  R("liberation",1963,"356","Batalhão de Caçadores 356 · Ganjola","inf","bn","Ganjola",
    "The battalion commander and these two companies operated together at Ganjola. CART denotes a company raised by the artillery arm and serving as infantry.",[["Fichas de unidade 12 · CCaç 414","https://blogueforanadaevaotres.blogspot.com/2020/04/guine-6174-p20801-fichas-de-unidades-12.html"]],[
      G("Participating elements",["hq|list|356|Commander · BCaç 356",light(414),"inf|co|494|Companhia de Artilharia 494"])
    ],"16 October 1963","pt");
  R("liberation",1967,"1933","Batalhão de Caçadores 1933","inf","bn","Nova Lamego (Gabú)",
    "The battalion stationed its headquarters at Nova Lamego in October. The historical account identifies the three operational companies separately from the headquarters and service company.",[["Company history · BCaç 1933 posting","https://www.mlemasantos.com/blogue-pdf/20200808_Guine_CompanhiadeCacadores1801-Resumohistorico.pdf#page=4"]],[
      G("Battalion companies",["support|co|CCS|Companhia de Comando e Serviços",...[1790,1791,1792].map(light)])
    ],"October 1967","pt");
  R("liberation",1971,"199A","PAIGC · Corpo de Exército 199-A/70","inf","list","Poubosse / Campada",
    "The Portuguese battalion history attributes this force to Quecuta Mané. The account questions its identification. Numbers mark positions in the reported structure.",[["History of Battalion 3846 · northern sector reports","https://blogueforanadaevaotres.blogspot.com/2008/10/guin-6374-p3258-instruo-tctica-e.html"]],[
      G("Infantry",[...groups(3),"inf|list|G1|Grupo · 1","inf|list|G2|Grupo · 2"]),
      G("Weapons",["mortar|list|M|82 mm mortar group","at|list|R|Recoilless gun group","at|list|B|Special bazooka group"],"heavy")
    ],"1971–73","paigc");
  R("liberation",1973,"19","Guidaje garrison","inf","co","Guidaje",
    "A locally recruited company and a howitzer platoon held the post at the beginning of May. A forward command post arrived on 10 May.",[northern],[
      G("Garrison",[light(19),"art|list|24|Pelotão de Artilharia 24 · 105 mm howitzers"])
    ],"May 1973","pt");
  R("liberation",1973,"199C","PAIGC · Corpo de Exército 199/C/70","inf","list","Guidaje sector",
    "The account of the siege identifies five infantry bigrupos and an artillery battery in this formation. Its strength was only part of the total PAIGC force in the sector.",[northern],[
      G("Infantry and artillery",[...groups(5),"art|co|A|Artillery battery"])
    ],"May 1973","paigc");
  R("independence",1984,"FA","FARP · manoeuvre forces","inf","list","Guinea-Bissau",
    "The US estimate counted 7,000 army personnel overall. Letters distinguish the four infantry battalions whose numbers the report omits.",[dia],[
      G("Infantry",[..."ABCD"].map(i=>`inf|bn|${i}|Infantry battalion · ${i}`)),
      G("Other formations",["mech|list|M|Mechanized brigade","guards|list|GP|Presidential Guard"])
    ]);
  R("independence",1984,"CS","FARP · artillery and army services","art","list","Guinea-Bissau",
    "The national inventory included rocket launchers, mortars and air-defence guns. The report gives no allocations by battery.",[dia],[
      G("Fire support",["art|list|A|Artillery group","aa|list|AA|Antiaircraft unit"],"art"),
      G("Army services",["signal|co|T|Signal company","train|list|TR|Transport group"],"signal")
    ]);
  R("regional",1998,"AG","Aguentas · government militia","inf","list","Bissau",
    "The first recruits trained in Guinea-Conakry. Vigh identifies four battalions by barracks. Their duties included artillery, infantry, naval and police service. The chart uses each post as its battalion label.",[civil],[
      G("Militia battalions",["QG","Presidência","Amura","Marinha"].map((name,i)=>`inf|bn|${["QG","P","A","M"][i]}|Aguentas · ${name}`))
    ],"1998–99");
  R("regional",1999,"GP","Presidency · final fighting","guards","list","Bissau",
    "Vigh describes the Presidential Guard defending the presidency against the Military Junta. Militia recruits also served in the Presidência barracks battalion.",[civil],[
      G("Government forces",["guards|list|GP|Guarda Presidencial","inf|bn|P|Aguentas · Presidência barracks"],"guards")
    ],"1999");
  R("interwar",1935,"B","Bijagós expedition · supporting contingents","inf","list","Canhabaque, Bijagós Islands",
    "When Portuguese forces entered the islands in November, Fula leaders from Badora and Cussara brought their own fighters. Both leaders had served in the 1925 campaign. The account identifies their contingents without giving strengths.",
    [["Universidade do Estado de Santa Catarina · Bijagós resistance, p. 61","https://www.udesc.br/arquivos/faed/id_cpmenu/8908/As_memoria_Bijag_s_na_luta_anticolonial_17334907993605_8908.pdf#page=61"]],[
      G("Expedition and auxiliaries",["inf|list|P|Portuguese expeditionary troops","inf|list|B|Badora contingent · Bocô Sanha","inf|list|C|Cussara contingent · Mamadu Alfa"])
    ],"November 1935");
  R("independence",1989,"FA","FARP · three-service establishment","army","list","Guinea-Bissau",
    "The People’s Revolutionary Armed Force maintained separate army, navy and air components. The military personnel series gives 10,000 for the force as a whole in 1989, up from 8,550 in 1985.",
    [["World Factbook 1989 · Guinea-Bissau","https://www.worldfactbook.co/edition.php?country=guinea-bissau&year=1989"],["IISS · military personnel series, via IndexMundi","https://www.indexmundi.com/facts/guinea-bissau/indicator/MS.MIL.TOTL.P1"]],[
      G("All-service estimate",[{"kind":"army","level":"co","short":"FA","title":"Forças Armadas Revolucionárias do Povo","roll":[["Combined military personnel",10000,"soldier",100]],"note":"","companyRoll":false}],"army"),
      G("Service commands",["inf|list|A|Army","navy|list|N|Navy","airforce|list|AF|Air Force"])
    ]);
})();
