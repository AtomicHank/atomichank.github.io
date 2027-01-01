"use strict";
(()=>{
  const {R,G}=window.Century;
  const refs={
    first: ["Brazil · Decree 6,971 of 4 June 1908, articles 1–6","https://www2.camara.leg.br/legin/fed/decret/1900-1909/decreto-6971-4-junho-1908-517579-publicacaooriginal-1-pe.html"],
    rail: ["SciELO Books · Contestado campaign, Western Column, note 15","https://books.scielo.org/id/djcms/pdf/schmitt-9786586545623-23.pdf#page=14"],
    org: ["Brazil · Decree 11,497 of 23 February 1915, articles 15–18","https://www2.camara.leg.br/legin/fed/decret/1910-1919/decreto-11497-23-fevereiro-1915-513642-publicacaooriginal-1-pe.html"],
    div: ["Brazil · Decree 12,978 of 24 April 1918, divisional rosters","https://www2.camara.leg.br/legin/fed/decret/1910-1919/decreto-12978-24-abril-1918-519242-publicacaooriginal-1-pe.html"],
    plan: ["Brazil · Decree 15,235 of 31 December 1921","https://www2.camara.leg.br/legin/fed/decret/1920-1929/decreto-15235-31-dezembro-1921-524983-publicacaooriginal-1-pe.html"],
    sao: ["Brazil · Decree 21,869 of 26 September 1932","https://www2.camara.leg.br/legin/fed/decret/1930-1939/decreto-21869-26-setembro-1932-511510-publicacaooriginal-1-pe.html"],
    provisional: ["Brazil · Decree-Law 609 of 10 August 1938, articles 1–4","https://www2.camara.leg.br/legin/fed/declei/1930-1939/decreto-lei-609-10-agosto-1938-350675-publicacaooriginal-1-pe.html"],
    recife: ["Brazil · Decree-Law 3,315 of 26 May 1941","https://www2.camara.leg.br/legin/fed/declei/1940-1949/decreto-lei-3315-26-maio-1941-413280-publicacaooriginal-1-pe.html"],
    natal: ["7th Motorized Infantry Brigade · Natal garrison","https://7bdainfmtz.eb.mil.br/index.php/institucional/16-bi-mtz"],
    regions: ["Brazil · Decree-Law 5,388 of 12 April 1943","https://www2.camara.leg.br/legin/fed/declei/1940-1949/decreto-lei-5388-12-abril-1943-415349-publicacaooriginal-1-pe.html"],
    feb: ["Brazilian Army · Virtual Museum of the FEB, divisional establishment","https://museuvirtualdafeb.eb.mil.br/estrutura-organizacional-da-forca-expedicionaria-brasileira/"],
    troop: ["Brazilian Army · Five convoys to Italy","https://eblog.eb.mil.br/w/os-80-anos-do-embarque-da-for%C3%A7a-expedicion%C3%A1ria-brasileira-feb-para-a-it%C3%A1lia-e-o-seu-preparo-para-a-guerra"],
    mount: ["Brazilian Army · Battle of Monte Castelo","https://eblog.eb.mil.br/w/80-anos-da-tomada-de-monte-castelo"],
    montese: ["Brazilian Army · Capture of Montese","https://eblog.eb.mil.br/w/a-tomada-de-montese-75-anos"],
    fornovo: ["Brazilian Army · Victory at Fornovo","https://eblog.eb.mil.br/de/w/vitoria-da-feb-em-fornovo-28-abr-1945"],
    suez: ["Federal Fluminense University · Batalhão Suez, 1957–67","https://www.historia.uff.br/stricto/td/1280.pdf#page=64"],
    faibras: ["Brazilian Army · Sixty years since FAIBRÁS","https://eblog.eb.mil.br/w/60-anos-do-faibras"],
    airborne: ["Brazil · Decree 63,573 of 7 November 1968","https://www2.camara.leg.br/legin/fed/decret/1960-1969/decreto-63573-7-novembro-1968-405265-publicacaooriginal-1-pe.html"],
    capital: ["Brazil · Decree 63,846 of 18 December 1968","https://www2.camara.leg.br/legin/fed/decret/1960-1969/decreto-63846-18-dezembro-1968-405079-publicacaooriginal-1-pe.html"],
    motor: ["Brazil · Decree 72,637 of 17 August 1973","https://www2.camara.leg.br/legin/fed/decret/1970-1979/decreto-72637-17-agosto-1973-421122-publicacaooriginal-1-pe.html"],
    rr: ["7th Jungle Infantry Battalion · Unit history","https://7bis.eb.mil.br/index.php/institucional/sintese-historica"],
    air: ["Brazil · Decree 93,208 of 3 September 1986","https://www2.camara.leg.br/legin/fed/decret/1980-1987/decreto-93208-3-setembro-1986-443373-publicacaooriginal-1-pe.html"],
    aviation: ["Brazil · Decree 98,445 of 24 November 1989","https://www2.camara.leg.br/legin/fed/decret/1989/decreto-98445-24-novembro-1989-448683-publicacaooriginal-1-pe.html"],
    angola: ["Brazilian Ministry of Defence · UNAVEM III","https://www.gov.br/defesa/pt-br/assuntos/relacoes-internacionais/copy_of_missoes-de-paz/arquivos/historico-da-participacao-brasileira-em-missoes-da-onu/historicobrasileironoconcertodasnacoesmar26.pdf#page=3"],
    contingent: ["Folha de S.Paulo · Brazilian contingent in Angola, January 1996","https://www1.folha.uol.com.br/fsp/1996/1/28/brasil/23.html"]
  };

  const ri=(n,note="",b=3,c="")=>`inf|reg|${n}|Infantry Regiment ${n}|${note}|${b}|${c}`;
  const bc=(n,note="",c="")=>`inf|bn|${n}|Caçadores Battalion ${n}|${note}||${c}`;
  const rc=(n,note="")=>`cav|bn|${n}|Cavalry Regiment ${n}|${note}||4`;
  const ram=(n,note="",b="")=>`art|reg|${n}|Mounted Artillery Regiment ${n}|${note}|${b}|3`;
  const group=(n,b="")=>`heavy|bn|${n}|Howitzer Group ${n}|||${b}`;
  const eng=n=>`pioneer|bn|${n}|Engineer Battalion ${n}`;
  R("early",1908,"B","Strategic brigade establishment","inf","brigade","Brazilian active army",
    "The 1908 decree made the brigade the largest permanent formation. Additional caçadores joined on mobilization. Regiment numbers in this example indicate positions.",[refs.first],[
      G("Line infantry",[1,2,3].map(i=>ri(i,"Three battalions of three companies",3,3))),
      G("Supporting arms",["art|reg|A|Mounted artillery regiment|Three groups of three four-gun batteries|3|3","heavy|co|H|Howitzer battery|Four pieces","cav|bn|C|Cavalry regiment|Two squadrons||2","mg|co|M|Machine gun company|Nine guns","pioneer|bn|E|Engineer battalion|Four companies||4"]),
      G("Transport and medical services",["train|co|T|Train squadron","train|list|A|Three ammunition columns","medical|list|S|Three brigade ambulances"])
    ],"4 June 1908");
  R("early",1914,"O","Contestado War · Western Column","inf","list","Rio do Peixe railway",
    "Lieutenant Colonel Eduardo Arthur Sócrates guarded the railway after the army recovered it in September. Units moved between these stations.",[refs.rail],[
      G("Railway stations",[bc(51,"União da Vitória"),"inf|bn|14|14th Infantry Battalion|São João",bc(53,"Calmon"),"inf|bn|16|16th Infantry Battalion|Rio Caçador",bc(57,"Herval")])
    ],"1914–15");
  const brigade=(id,regs,light,mg,note="")=>G(`Infantry Brigade ${id}`,[
    ...regs.map(n=>ri(n,n===13?"Detached to Mato Grosso":n===5?"Detached to Santa Catarina":"",3,4)),
    ...light.map(n=>bc(n,n===49?"Detached to the 2nd Military Region":"",4)),
    `mg|co|${mg}|Machine Gun Company ${mg}|${note}`
  ],"inf","brigade",id);
  for(const [id,hq,first,second,art,cavalry,engineers,mountain,notes] of [
    [1,"Recife",[[],[40,44,45,46,47,48],10,"Piquete powder factory"],[[12,13],[],8],[9,3],[3],4,0,"The first division would assemble only on mobilization. Its cavalry and 13th Infantry served in Mato Grosso. The 4th Engineers at Lorena and 10th Machine Gun Company were attached to the 4th Division."],
    [2,"Niterói",[[11],[41,42,49],7],[[],[50,51,54,58,59],9],[10,5],[14],5,19,"The infantry brigade headquarters were at Salvador and Niterói. One group of the 5th Mounted Artillery served in Mato Grosso."],
    [3,"Rio de Janeiro",[[1,2],[],5],[[3],[52,55,56],1],[1,6],[1,13],1,20,"The Federal District division fielded a two-regiment cavalry brigade. The 5th Infantry Brigade had its headquarters at Vila Militar."],
    [4,"São Paulo",[[4,5],[],2],[[6],[43,53,60],6],[2,7],[2],2,0,"The division covered the 6th Military Region. The mobilization roster lists the attached Lorena engineers and Piquete machine gunners under their parent division at Recife."],
    [5,"Porto Alegre",[[7,8],[],3],[[9,10],[],4],[4,8],[15],3,0,"Santa Maria and Porto Alegre housed the infantry brigade headquarters. The 5th Artillery Brigade headquarters was at São Gabriel."]
  ])R("early",1918,id,`Army Division ${id}`,"inf","division",hq,notes,[refs.div,refs.org],[
    brigade(2*id-1,...first),brigade(2*id,...second),
    G(`Artillery Brigade ${id}`,[...art.map(n=>ram(n,"Two groups of three batteries",2)),group(id,2),...(mountain?[`art|bn|${mountain}|Mountain Group ${mountain}|Attached`]:[])],"art","brigade",id),
    G(id===3?"4th Cavalry Brigade":"Divisional cavalry",cavalry.map(n=>rc(n)), "cav",id===3?"brigade":"list",id===3?4:""),
    G("Engineers and transport",[eng(engineers)+"|Sappers, pontoniers and telegraphists||3",`train|list|${id}|Train Corps ${id}|${id===1?"Detached to Saicã":""}`,...(id===5?["pioneer|bn|F|Railway battalion|Attached"]:[])])
  ],"24 April 1918");
  R("early",1918,"C","Independent cavalry · 7th Military Region","cav","list","Rio Grande do Sul",
    "Three independent cavalry brigades covered the southern frontier. Each had a separate artillery group.",[refs.div],[
      ...["São Borja","Bagé","Alegrete"].map((town,i)=>G(`Cavalry Brigade ${i+1} · ${town}`,[...[4,5,6].map(n=>rc(n+i*3)),`horseArt|bn|${16+i}|Artillery Group ${16+i}`],"cav","brigade",i+1))
    ],"24 April 1918");

  R("interwar",1921,"RI","Infantry regiment establishment","inf","reg","Brazilian active army",
    "The army numbered rifle companies in blocks of four, skipping 4, 8 and 12. Each battalion also had a light machine gun platoon. The heavy guns served in a regimental company.",[refs.plan],[
      ...["I","II","III"].map((code,i)=>G(`${code} Battalion`,[1,2,3].map(n=>`inf|co|${n+4*i}|Rifle Company ${n+4*i}`),"inf","bn",code)),
      G("Regimental troops",["mg|co|M|Heavy Machine Gun Company"])
    ],"31 December 1921");
  R("interwar",1921,"M","Mato Grosso Mixed Brigade","inf","brigade","1st Military District",
    "The 1921 plan provided a mixed brigade alongside five infantry and three cavalry divisions. The lettering distinguishes positions within the establishment.",[refs.plan],[
      G("Light infantry",["A","B","C"].map(k=>bc(k,"Three rifle companies and a mixed machine gun company",4))),
      G("Independent cavalry",[rc("A"),rc("B")]),
      G("Mixed artillery regiment",["art|bn|I|Mounted artillery group|Three batteries||3","horseArt|bn|II|Horse artillery group|Two batteries||2","art|bn|III|Mountain artillery group|Two batteries||2"],"art","reg","M"),
      G("Other arms",["pioneer|bn|E|Engineer battalion","airforce|list|A|Mixed aviation flight"])
    ],"31 December 1921");
  R("interwar",1932,"2","2nd Infantry Division · Reconstruction","inf","division","São Paulo",
    "The September decree specified how reinforcement drafts from other regions would rebuild the division. Towns indicate intended stations.",[refs.sao],[
      G("Infantry",[ri(4,"Quitaúna · Drafts from BC 23, 20 and 28"),ri(5,"Lorena and Barra Funda · BC 19 and 29"),ri(6,"Caçapava, Campinas and Rio Claro · BC 21 and 22"),bc(4,"Santana · BC 24 and 25")]),
      G("Mounted and artillery units",["cav|bn|2|2nd Divisional Cavalry Regiment|Pirassununga · Two squadrons||2","art|reg|4|4th Mounted Artillery Regiment|Itu","heavy|bn|2|2nd Heavy Artillery Group|Quitaúna","art|bn|2|2nd Mountain Artillery Group|Jundiaí"]),
      G("Engineer battalion · São Paulo",["pioneer|co|2|2nd Sapper and Miner Company","pioneer|co|1|1st Field Works Company","pioneer|co|4|4th Field Works Company"],"pioneer","bn","E"),
      G("Campo de Marte",["airforce|list|2|2nd Flight, Mixed Aviation Group"])
    ],"26 September 1932");
  for(const [id,town,regs,lights,artillery] of [
    [1,"Vila Militar",[1,2,14],[],[ram(1),group(1),"art|list|1|1º G.A.Do."]],
    [2,"Caçapava",[4,5,6],[],[]],
    [3,"Santa Maria",[7,8],[7,8,9],[ram(5),ram(6),group(3)]],
    [4,"Belo Horizonte",[10,11,12],[],[]],
    [5,"Ponta Grossa",[13],[13,14,15],[]]
  ])R("interwar",1938,id,`Infantry Division ${id} · Arms commands`,"inf","division",town,
    "The August decree replaced brigade staffs with divisional arms commands. It names the provisional infantry command units for all five divisions and artillery units for the 1st and 3rd.",[refs.provisional],[
      G("Divisional infantry",[...regs.map(n=>ri(n)),...lights.map(n=>bc(n))]),
      ...(artillery.length?[G(id===1?"Artillery · Federal District":"Artillery · Cruz Alta",artillery)]:[])
    ],"10 August 1938");

  R("world-war-ii",1943,"RM","Military regions and northeastern garrisons","command","army","Brazil",
    "The April law divided Brazil into ten military regions. Two key garrisons in the 7th protected Recife and Natal, including Natal’s air installations.",[refs.regions,refs.recife,refs.natal],[
      G("Regional headquarters",["Rio de Janeiro","São Paulo","Porto Alegre","Juiz de Fora","Curitiba","Salvador","Recife","Belém","Campo Grande","Fortaleza"].map((p,i)=>`command|list|${i+1}|Military Region ${i+1}|${p}`)),
      G("Northeast",[ri(14,"Recife"),ri(16,"Natal")])
    ],"April 1943");
  R("world-war-ii",1944,"1","1st Expeditionary Infantry Division","inf","division","Italian front",
    "The first convoy landed at Naples on 16 July with the 6th Regiment. The 1st and 11th arrived on 6 October. The Army museum gives a divisional establishment of 13,736.",[refs.feb,refs.troop,refs.mount,refs.fornovo],[
      G("Divisional infantry",[ri(1,"Sampaio"),ri(6,"Ipiranga"),ri(11,"Tiradentes")]),
      G("Artillery",["art|co|HQ|Headquarters Battery",...[1,2,3].map(i=>`art|bn|${i}|105 mm howitzer group ${i}|Three gun batteries and one command and service battery||3`),"heavy|bn|IV|155 mm howitzer group|Three gun batteries and one command and service battery||3","airforce|list|ELO|Liaison and observation flight"]),
      G("Divisional troops",["recon|co|1|1st Mechanized Reconnaissance Squadron","signal|co|T|Signals Company",eng(9),"medical|bn|S|Medical Battalion","train|co|M|Ordnance Company","train|list|I|Quartermaster service"])
    ],"October 1944");
  R("world-war-ii",1944,"RI","FEB infantry regiment · Company establishment","inf","reg","Italy",
    "Each rifle company had three rifle platoons and a weapons platoon. The battalion weapons company grouped heavy machine guns and 81 mm mortars. This establishment applied to all three regiments.",[refs.feb],[
      G("Regimental headquarters",["hq|co|HQ|Headquarters Company","train|co|S|Service Company","at|co|AT|Antitank Company|37 mm guns","medical|list|M|Medical detachment"]),
      ...["I","II","III"].map(n=>G(`${n} Battalion`,["hq|co|HQ|Headquarters Company",...["A","B","C"].map(k=>`inf|co|${k}|Rifle company ${k}|Position within battalion`),"mg|co|W|Weapons Company","train|co|S|Service Company"],"inf","bn",n))
    ]);
  R("world-war-ii",1945,"1","Monte Castelo · Sampaio Regiment","inf","reg","Northern Apennines",
    "The 1st and 3rd Battalions led the advance. The 2nd provided reserves. Company 5 joined the flanking force during the morning.",[refs.mount,refs.feb],[
      G("1st Infantry Regiment",["inf|bn|I|I Battalion|Flanking force","inf|bn|II|II Battalion|Reserve","inf|bn|III|III Battalion|Frontal attack"]),
      G("Identified companies",["inf|co|1|1st Company, I Battalion","inf|co|5|5th Company, II Battalion","inf|co|9|9th Company, III Battalion"]),
      G("Supporting units",["pioneer|co|1|1st Company, 9th Engineer Battalion","inf|bn|II|II Battalion, 11th Infantry|Diversion near Falfare","recon|co|1|Reconnaissance Squadron|Reserve"])
    ],"21 February 1945");
  R("world-war-ii",1945,"11","Montese · Tiradentes Regiment","inf","reg","Montese, Italy",
    "Colonel Delmiro Pereira de Andrade commanded the main attack. The cavalry squadron and divisional artillery supported the regiment.",[refs.montese,refs.feb],[
      G("11th Infantry Regiment",["I","II","III"].map(k=>`inf|bn|${k}|${k} Battalion`)),
      G("Division support",["recon|co|1|Reconnaissance Squadron","art|list|AD|Divisional artillery"])
    ],"14–17 April 1945");
  R("world-war-ii",1945,"6","Collecchio and Fornovo","inf","list","Parma, Italy",
    "Captain Pitaluga led the advance with three reconnaissance platoons. The 6th Infantry followed and helped block the German withdrawal.",[refs.fornovo],[
      G("Brazilian column",["recon|co|1|1st Mechanized Reconnaissance Squadron|About 120 men",ri(6,"Ipiranga")])
    ],"April 1945");

  R("cold-war",1957,"III","Suez Battalion · UNEF I","inf","bn","Egypt",
    "The first contingent assembled at Vila Militar in Rio de Janeiro. Rotations over ten years brought in soldiers from several regions of Brazil.",[refs.suez],[
      G("Brazilian contingent",["inf|bn|III|III Battalion, 2nd Infantry Regiment|531 officers and enlisted personnel in the first contingent"])
    ]);
  R("cold-war",1965,"F","FAIBRÁS · Inter-American Peace Force","inf","list","Santo Domingo",
    "Colonel Carlos de Meira Mattos commanded the Brazilian detachment. A reinforced marine company accompanied the army battalion in the Dominican Republic.",[refs.faibras],[
      G("Army",["inf|bn|I|I Battalion, Infantry School Regiment|840 personnel"]),
      G("Riachuelo Marine Battalion detachment",["marine|co|F|Reinforced marine rifle company","guards|list|P|Police platoon","train|list|S|Logistics support group"])
    ]);
  R("cold-war",1968,"A","Airborne Brigade","airborne","brigade","Brazil",
    "The Santos Dumont Regiment became the brigade’s 1st Battalion. The November decree established two additional airborne battalions and support groups.",[refs.airborne],[
      G("Airborne infantry",["airborne|bn|1|1st Airborne Battalion · Santos Dumont","airborne|bn|2|2nd Airborne Battalion","airborne|bn|3|3rd Airborne Battalion"]),
      G("Brigade troops",["hq|co|HQ|Headquarters Company","train|list|S|Airborne Support Group","medical|list|M|Airborne Medical Group"])
    ],"7 November 1968");
  R("cold-war",1968,"3","3rd Infantry Brigade","inf","brigade","Brasília",
    "The December decree concentrated brigade headquarters, the presidential guard and military police in Brasília. Three infantry units occupied stations in Goiás and Minas Gerais.",[refs.capital],[
      G("Capital garrison",["hq|co|HQ|Headquarters Company","guards|bn|GP|Presidential Guard Battalion","guards|bn|PE|Brasília Army Police Battalion"]),
      G("Regional garrisons",[bc(6,"Ipameri"),bc(10,"Goiânia"),"inf|bn|36|36th Infantry Battalion|Uberlândia"])
    ],"18 December 1968");
  R("cold-war",1969,"RR","Roraima Border Command","inf","list","Boa Vista",
    "The 9th Frontier Company provided detachments during the Rupununi uprising. The army established the border command in May and expanded the company into a battalion in September.",[refs.rr],[
      G("Earlier posts",["inf|co|9|9th Frontier Company|Boa Vista","inf|list|B|Bonfim platoon","inf|list|N|Normandia detachment","inf|list|V|Vila Pereira detachment"]),
      G("September reorganization",["inf|bn|2|2nd Special Frontier Battalion"])
    ]);
  R("cold-war",1973,"M","Motorized brigade reorganization","motor","list","Central and northeastern Brazil",
    "The 3rd Brigade and the divisional infantry of the 7th Division converted to motorized brigades. The decree also established a new brigade in Recife.",[refs.motor,refs.natal],[
      G("Headquarters",["motor|list|3|3rd Motorized Infantry Brigade|Brasília","motor|list|7|7th Motorized Infantry Brigade|Natal","motor|list|10|10th Motorized Infantry Brigade|Recife"]),
      G("Natal garrison",["motor|bn|16|16th Motorized Infantry Battalion"])
    ],"1973");
  R("republic",1986,"Av","Army aviation revival","air","list","Army General Staff",
    "The 1986 decree placed the new battalion directly under the Army General Staff. A separate decree established an Army Aviation Brigade headquarters in Brasília in November 1989.",[refs.air,refs.aviation],[
      G("Initial establishment",["air|bn|1|1st Army Aviation Battalion"])
    ],"3 September 1986");
  R("republic",1992,"1","1st Jungle Infantry Brigade · Roraima","inf","brigade","Boa Vista",
    "The brigade moved from Petrópolis to Boa Vista. The 2nd Special Frontier Battalion became the 7th Jungle Infantry Battalion, sharing its command with the Roraima frontier headquarters.",[refs.rr],[
      G("Frontier command",["inf|bn|7|7th Jungle Infantry Battalion · Forte São Joaquim","inf|list|4|4th Special Frontier Platoon|Serra das Surucucus, occupied in 1988"])
    ],"January 1992");
  R("republic",1992,"11","11th Mountain Infantry Battalion","inf","bn","Minas Gerais",
    "The wartime Tiradentes Regiment became a battalion in 1973. The 1992 change recognized the unit’s specialization in mountain warfare.",[refs.montese],[
      G("Mountain troops",["inf|bn|11|11th Mountain Infantry Battalion · Tiradentes"])
    ]);
  R("republic",1996,"UN","UNAVEM III · Brazilian contingent","inf","list","Angola",
    "The 72nd Motorized Infantry Battalion at Petrolina supplied most of this rotation’s personnel. The engineer company operated separately at Calomboloca.",[refs.angola,refs.contingent],[
      G("Central Angola",["inf|bn|BR|Brazilian Infantry Battalion|800 personnel in six companies||6"]),
      G("Calomboloca",["pioneer|co|E|Brazilian Engineer Company|About 200 personnel"])
    ],"January 1996");
})();
