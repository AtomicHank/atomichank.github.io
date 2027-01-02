"use strict";
(()=>{
  const {R,G}=window.Century;
  const pembe=["Academia de Marinha · João Roby e o desastre do Vau de Pembe","https://academia.marinha.pt/pt/academiademarinha/Edies/Livro%20J.Roby.pdf#page=35"];
  const front=["Momentos de História · Angola na Grande Guerra","https://momentosdehistoria.com/001-grande_guerra/001-02-exercito/001-02-02-angola/"];
  const military=["Revista Militar · Angola’s garrison on the eve of war","https://www.revistamilitar.pt/artigo/615"];
  const school=["Museu Comando · Luanda training centre company rolls","https://museucomando.pt/wp/mocambique/"];
  const battle=["Operation Modular · opposing orders of battle","https://www.sa-soldier.com/data/09-SADF-links/UsedPDFs/SADF_OPs_analysis.pdf#page=27"];
  const river=["Operation Modular · engagements on the Lomba","https://www.sa-soldier.com/data/09-SADF-links/UsedPDFs/SADF_OPs_analysis.pdf#page=32"];
  const seq=(n,title,kind="inf",level="co")=>Array.from({length:n},(_,i)=>`${kind}|${level}|${i+1}|${title} · ${i+1}`);
  const battery=(short,title,pieces)=>({kind:"art",level:"co",short,title,pieces});
  R("colonial",1904,"VP","Vau de Pembe · Angola contingent","inf","list","Southern Angola",
    "The Luanda infantry company and disciplinary battalion each supplied two platoons. The markers identify the parent formations. The artillery and engineer contingents also came from several units.",[pembe],[
      G("Infantry",["inf|co|L|Companhia Europeia de Infantaria · Luanda|Two platoons under Captain Salgado","inf|bn|D|Batalhão Disciplinar|Two platoons under Captain Tamegão"]),
      G("Attached sections",["art|list|BM|Mixed mountain and garrison battery · two sections","art|list|2|2.ª Companhia Mista · one section","heavy|list|N|Naval machine gunners · nine men","pioneer|list|E|Sapper section","train|list|T|Supply train · 41 wagons"],"art")
    ]);
  R("world-war-i",1914,"1","First expedition · Alves Roçadas","inf","list","Southern Angola",
    "On 1 October the expedition numbered 1,525. Viseu supplied the infantry and Porto the cavalry. Colonial troops and technical units subsequently joined the force.",[front],[
      G("Expeditionary units",["inf|bn|III|III / Regimento de Infantaria 14|Four companies before the division into columns||4","cav|co|3|3.º Esquadrão · Cavalaria 9","art|co|2|2.ª Bateria de Montanha","heavy|co|2|2.ª Bateria · 1.º Grupo de Metralhadoras"]),
      G("Services",["medical|list|S|Medical service · Lisbon","train|list|T|Administration and transport"],"support")
    ],"1 October 1914");
  R("world-war-i",1914,"AR","Alves Roçadas column","inf","list","Lubango",
    "The field command divided III/14 between two columns. One company marched with Alves Roçadas alongside units from Angola and Mozambique.",[front],[
      G("Infantry",["inf|co|14|Company from III/14","inf|co|1|1.ª Companhia de Infantaria Colonial",...[15,16].map(i=>`inf|co|${i}|${i}.ª Companhia · Mozambique`),...[16,17].map(i=>`inf|co|${i}|${i}.ª Companhia · Angola`)]),
      G("Supporting troops",["cav|co|3|3.º Esquadrão · Cavalaria 9",battery("2","2.ª Bateria de Montanha · Canet",6),"heavy|co|2|2.ª Bateria · 1.º Grupo|Four machine guns","pioneer|list|E|Engineer section","signal|list|T|Telegraph and sapper section"],"art")
    ],"31 October 1914");
  R("world-war-i",1914,"S","Major Salgado’s column","inf","list","Southern Angola",
    "Three companies of III/14 operated with colonial dragoons. The numbers distinguish the three companies in this column.",[front],[
      G("Column",[...seq(3,"III/14 infantry company"),"cav|co|D|Esquadrão de Dragões Colonial",battery("M","Mountain battery · Ehrhardt",3),"heavy|list|MG|Machine-gun section · two guns"])
    ],"31 October 1914");
  R("world-war-i",1914,"PV","Pires Viegas reinforcements","inf","list","Angola",
    "The November contingent included 2,803 army personnel and 563 sailors. The naval battalion had three companies and two machine-gun sections.",[front,["Momentos de História · Batalhão de Marinha","https://www.momentosdehistoria.com/MH_02_10_Marinha.htm"]],[
      G("Army",["inf|bn|16|III / Infantaria 16 · Lisbon","inf|bn|17|III / Infantaria 17 · Beja","cav|co|3|3.º Esquadrão · Cavalaria 11","art|co|1|1.ª Bateria de Montanha · Évora","art|co|2|2.ª Bateria de Montanha · Évora","heavy|co|2/2|2.ª Bateria · 2.º Grupo de Metralhadoras","heavy|co|2/3|2.ª Bateria · 3.º Grupo de Metralhadoras"]),
      G("Batalhão de Marinha",[...seq(3,"Marine company","marine"),"heavy|list|MG|Two machine-gun sections"],"marine","bn")
    ],"November 1914");
  R("interwar",1936,"GA","Portuguese colonial establishment","inf","list","Angola",
    "The League of Nations enumerated fourteen locally raised infantry companies. Numbers here mark places in the establishment wherever the return omits unit identities.",[["League of Nations · Portugal, colonial forces","https://deriv.nls.uk/dcn23/1952/8738/195287389.23.pdf#page=710"]],[
      G("Locally recruited infantry",seq(14,"Infantry company")),
      G("Fire support and supply",["art|co|M|Mixed mountain battery","heavy|co|MG|Motor-drawn heavy machine-gun company",...seq(2,"Depot company","support"),"train|list|T|Military transport section"],"support")
    ],"Mid-1930s");
  R("postwar",1960,"RM","Região Militar de Angola","inf","list","Luanda, Nova Lisboa and Sá da Bandeira",
    "The three infantry regiments maintained dispersed detachments. The cavalry group based at Silva Porto also kept a detachment in Luanda. The garrison summary spans the turn of the year.",[military],[
      G("Regimental headquarters",["inf|reg|L|Regimento de Infantaria de Luanda","inf|reg|NL|Regimento de Infantaria de Nova Lisboa","inf|reg|SB|Regimento de Infantaria de Sá da Bandeira"]),
      G("Cavalry",["cav|list|SP|Grupo de Cavalaria · Silva Porto","cav|list|L|Luanda detachment"],"cav")
    ],"Late 1960");
  R("liberation",1961,"6","6.ª Companhia de Caçadores Especiais","inf","co","Luanda",
    "Amadora’s RI 1 mobilised the company as CCE 67 for Portuguese India. Portugal redirected it to Angola after the February attacks and assigned it to Luanda’s infantry regiment.",[["Paulo Rodrigues · 6.ª Companhia de Caçadores Especiais","https://www.defesa.gov.pt/pt/defesa/organizacao/comissoes/cphm/rphm/edicoes/ano1/n12021/6compcacesp/Paginas/default.aspx"]],[
      G("Regimento de Infantaria de Luanda",["inf|co|6|6.ª Companhia de Caçadores Especiais · ex-67"])
    ],"1961","pt");
  R("liberation",1961,"96","Batalhão de Caçadores 96 · field company","inf","bn","Angola",
    "A military award record identifies Company 105 with this battalion. The selected company is the portion documented by the citation.",[["Portuguese service record · CCaç 105 / BCaç 96","https://www.ultramar.terraweb.biz/JoseRamosdaConceicaoDuarte_Cobre_ValorMilitar.htm"]],[
      G("Documented company",["inf|co|105|Companhia de Caçadores 105"])
    ],"1961","pt");
  R("liberation",1965,"CIC","Centro de Instrução de Comandos","inf","list","Luanda",
    "The training centre formed companies for service in Angola and Mozambique. These are selected graduates across successive courses, so the companies did not all serve together.",[school,["Museu Comando · founding of the Luanda centre","https://museucomando.pt/wp/genese/"]],[
      G("Companies trained in Luanda",[1,2,6,8,11,12,14,19,20,22,24,25].map(i=>`inf|co|${i}|${i}.ª Companhia de Comandos`))
    ],"1965–74","pt");
  R("independence",1975,"9","FAPLA · 9.ª Brigada de Infantaria Motorizada","motor","list","Quifangondo",
    "David António Moisés commanded the brigade. The defence included a BRDM battalion on the Bengo flank and a Cuban special troops company. The chart lists reinforcements separately.",[["Justino da Glória Ramos · Quifangondo command","https://www.academia.edu/37236160/pref%C3%A1cio_ao_livro_do_General_Justino_da_Gl%C3%B3ria_Ramos_intitulado_Angola_pelos_Caminhos_da_Paz_Guerra_e_Diplomacia_1975_2002_Luanda_2018_pp_28_36_"],["Quifangondo · forces on the eve of battle","https://www.veteranangola.ru/getfile.php?file=%2Fupload%2F1618488442_FILE.pdf&name=O+Triunfo+da+batalha+de+Quifangongo+1975#page=9"]],[
      G("Brigade command",["hq|list|9|9.ª Brigada · David António Moisés","hq|list|EM|Chief of staff · António dos Santos França","art|list|A|Artillery staff · Roberto Leal Ramos Monteiro"],"hq"),
      G("Reported reinforcements",["recon|bn|R|BRDM battalion","inf|list|CU|Cuban special troops company · attached"])
    ],"10 November 1975","mpla");
  R("independence",1975,"EL","FNLA · ELNA assault force","inf","list","Quifangondo",
    "ELNA commander Tonta Afonso de Castro recalled four infantry battalions and a reserve battalion. Other witnesses gave different figures. Zairian troops are excluded.",[["Batalha de Quifangondo · ELNA commander’s estimate","https://www.veteranangola.ru/getfile.php?file=%2Fupload%2F1620902550_FILE.pdf&name=Batalha+Hist#page=42"]],[
      G("Reported FNLA battalions",[...seq(4,"Infantry battalion","inf","bn"),"inf|bn|R|Reserve battalion"])
    ],"November 1975","fnla");
  for(const [n,date,detail] of [[21,"9–10 September 1987","Two battalions and five tanks crossed to the south bank."],[47,"13–14 September 1987","Two battalions and a tank detachment encountered Combat Group Bravo."]]){
    R("independence",1987,n,`FAPLA · ${n}${n===21?"st":"th"} Brigade`,"motor","list","Lomba River",
      `${detail} The chart gives the study’s full brigade model of about 1,900 troops. It distinguishes the three motorized battalions by position. Each had three rifle companies and separate weapons platoons.`,[battle,river],[
        G("Motorized infantry",[1,2,3].map(i=>`motor|bn|${i}|Motorized infantry battalion · ${i}|Mortar, antitank, automatic grenade launcher and air defence platoons||3`),"motor"),
        G("Brigade support",[{kind:"armor",level:"co",short:"T",title:"Tank company · ten T-54/55 tanks",tanks:10},"art|bn|A|Artillery battalion"],"art")
      ],date,"mpla");
  }
  R("independence",1987,"3","UNITA · 3rd Regular Battalion","inf","bn","Lomba River",
    "A South African participant identifies UNITA’s 3rd Regular Battalion with the force operating against the 47th Brigade. The diagram isolates the Angolan contribution.",[["South African Military History Society · Commandant Laäs","https://samilitaryhistory.org/91/d91novne.html"],battle],[
      G("FALA",["inf|bn|3|3rd Regular Battalion"])
    ],"1987","unita");
  R("regional",1991,"FA","UNITA · FALA establishment","inf","list","Angola",
    "Human Rights Watch reports about twenty regular infantry battalions of roughly 1,000 each. Semi-regular battalions averaged 600. One example represents each type.",[["Human Rights Watch · Angola, military organization","https://www.hrw.org/reports/pdfs/a/angola/angola94n.pdf#page=36"]],[
      G("Regular formations",["inf|bn|R|Batalhão regular","inf|bn|P|Batalhão de penetração","inf|list|C|Comandos especiais"]),
      G("Irregular formations",["inf|bn|S|Semi-regular battalion","inf|list|G|Guerrilla forces"])
    ],"1991","unita");
  R("regional",1999,"FAA","Government forces · Andulo sector","inf","list","Bié",
    "UNITA listed these government formations in its account of the March fighting. The identification comes from the opposing side and remains unconfirmed.",[["Federation of American Scientists archive · UNITA communiqué","https://irp.fas.org/world/para/docs/unita/en0503991.htm"]],[
      G("Reported groupings",[1,2,18,170].map(i=>`inf|list|${i}|Agrupamento ${i}`)),
      G("Specialist units",["inf|bn|C|Special commando battalion","inf|co|OE|Special operations company","inf|co|DA|Landing and assault company"])
    ],"3 March 1999");
  R("colonial",1907,"R","Alves Roçadas column · Cuamato campaign","inf","list","Forte Roçadas to Cuamato Grande",
    "The column left the fort on 26 August. The return lists 1,602 rifles and ten artillery pieces. Its two machine-gun counts disagree. The strength chart keeps the categories used in the contemporary roll.",
    [["O papel da Marinha nas campanhas de ocupação · southern Angola, p. 70","https://www.academia.edu/89797893/O_papel_da_Marinha_nas_campanhas_de_ocupa%C3%A7%C3%A3o_e_pacifica%C3%A7%C3%A3o_em_Angola"]],[
      G("Column strength",[{"kind":"inf","level":"co","short":"R","title":"Regular personnel","roll":[["Officers",87,"officer"],["European other ranks",1306,"rifle",2],["African other ranks · about",906,"rifle",6]],"note":"","companyRoll":false},
        {"kind":"support","level":"co","short":"A","title":"Attached personnel","roll":[["Auxiliaries",115,"rifle"],["Civilians",57,"soldier"],["Deportees",24,"soldier"]],"note":"","companyRoll":false}]),
      G("Guns and transport",["art|list|A|Ten artillery pieces","train|list|T|Wagon train · 50 ox wagons","train|list|P|375 horses and mules"],"train")
    ],"26 August 1907");
  R("world-war-i",1915,"M","Pereira d’Eça · Mongua column","inf","list","Southern Angola",
    "The naval battalion led the square. Two companies of the 17th held the right and its third company guarded the rear. The two cavalry squadrons dismounted inside the square. Letters distinguish positions and battery allocations are illustrative.",
    [["Revista Militar · A Batalha de Mongua","https://www.revistamilitar.pt/artigo/1243"]],[
      G("Advance guard",["marine|bn|M|Naval battalion"],"marine"),
      G("17th Infantry Battalion",["inf|co|A|Right flank · company A","inf|co|B|Right flank · company B","inf|co|C|Rear guard company"],"inf","bn","17"),
      G("Other infantry",["inf|co|A|Landim company A","inf|co|B|Landim company B","guards|list|D|Damara auxiliaries"]),
      G("Guns and machine guns",["art|co|A|Field battery A",
        "art|co|B|Field battery B",
        {"kind":"mg","level":"co","short":"A","title":"Machine-gun battery A","note":"Four guns per battery illustrate the stated total of sixteen.","pieces":4},
        {"kind":"mg","level":"co","short":"B","title":"Machine-gun battery B","note":"Four guns per battery illustrate the stated total of sixteen.","pieces":4},
        {"kind":"mg","level":"co","short":"C","title":"Machine-gun battery C","note":"Four guns per battery illustrate the stated total of sixteen.","pieces":4},
        {"kind":"mg","level":"co","short":"N","title":"Naval machine-gun battery","note":"Four guns per battery illustrate the stated total of sixteen.","pieces":4}],"art"),
      G("Dismounted cavalry",["inf|co|A|Dismounted squadron A","inf|co|B|Dismounted squadron B"],"cav")
    ],"August 1915");
  R("postwar",1958,"D","Dragões de Angola · first cavalry unit","cav","co","Luanda",
    "The Luanda unit preceded the later reconnaissance group at Silva Porto. The source identifies the founding squadron without a vehicle return.",
    [["Dragões de Angola · origins in Luanda","https://pt.wikipedia.org/wiki/Drag%C3%B5es_de_Angola"]],[
      G("Cavalry arm",["recon|co|D|Dragões de Angola · reconnaissance squadron"],"cav")
    ]);
  R("interwar",1924,"A","Norton de Matos · proposed Angolan establishment","army","list","Angola",
    "General Norton de Matos proposed maintaining 15,000 locally recruited regulars and mobilising a further 45,000 reservists in wartime. The two figures describe his intended establishment. Actual recruitment could differ.",
    [["King’s College London · Portuguese forces, citing O Exército em Angola, March 1924","https://kclpure.kcl.ac.uk/ws/portalfiles/portal/2930588/363059.pdf#page=189"]],[
      G("Proposed personnel",[{"kind":"army","level":"co","short":"A","title":"Standing and mobilisation strengths","roll":[["Regulars",15000,"rifle",250],["Additional wartime reservists",45000,"rifle",250]],"note":"","companyRoll":false}],"army")
    ],"March 1924");
})();
