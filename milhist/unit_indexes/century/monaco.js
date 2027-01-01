"use strict";
(()=>{
  const {R,G}=window.Century;
  const palace=["Prince’s Palace · Compagnie des Carabiniers","https://www.palais.mc/la-compagnie-des-carabiniers"];
  const history=["Journal de Monaco · bicentenary history","https://journaldemonaco.gouv.mc/fr/Editos/Bicentenaire-de-la-creation-du-corps-des-carabiniers-du-Prince"];
  const statute=["Legimonaco · Sovereign Ordinance 8.017, 1 June 1984","https://legimonaco.mc/tnc/ordonnance/1984/06-01-8.017/?V=pdf&contentName=ordonnance+n%C2%B0+8.017+%281984-06-01%29.pdf#page=3"];
  const roster=["Compagnie des Carabiniers du Prince · list of company commanders","https://fr.wikipedia.org/wiki/Compagnie_des_Carabiniers_du_Prince"];
  const service=["Société nationale de l’Histoire et du Patrimoine de la Gendarmerie · Monaco","https://www.forcepublique.org/sources/Annuaire/Monaco-fr.html"];
  const band=["Prince’s Palace · history of the musicians, 1966–2026","https://www.palais.mc/actualites/concert-de-gala-60-ans-de-lorchestre-des-carabiniers-du-prince"];
  const guards=note=>"guards|co|CP|Compagnie des Carabiniers du Prince|"+note;
  const fire=note=>"pioneer|list|SP|Corps des Sapeurs-Pompiers|"+note;

  R("early",1900,"PG","Palace guard before the reorganization","guards","list","Prince’s Palace, Monaco-Ville",
    "The Compagnie des Gardes still guarded the palace at the turn of the century. The Carabiniers were a separate force until Albert I transferred the palace duties in 1904.",[palace,history],[
    G("Prince’s troops",["guards|co|CG|Compagnie des Gardes|Palace guard","guards|list|C|Compagnie des Carabiniers|Separate company before 1904"],"guards")
  ],"1900");

  R("early",1904,"CP","Transfer of palace duties","guards","list","Prince’s Palace, Monaco-Ville",
    "Albert I dissolved the Compagnie des Gardes and assigned the security of the palace and his family to the renamed Carabiniers. The roster identifies Étienne de Capella as the company commander.",[palace,history,roster],[
    G("Prince’s guard",[guards("Étienne de Capella · 1904–1915")],"guards")
  ],"26 January 1904");

  R("early",1909,"FP","Prince’s troops · creation of the fire company","command","list","Principality of Monaco",
    "The new military fire service joined the Carabiniers. Firefighters had emergency duties in the principality while the Carabiniers retained the palace watch.",[statute,palace],[
    G("Military companies",[guards("Prince and palace protection"),"pioneer|list|SP|Compagnie des Sapeurs-Pompiers|Established by the ordinance of 19 June"],"command")
  ],"19 June 1909");

  R("early",1914,"FP","Mobilization of French reservists","command","list","Monaco · personnel recalled to France",
    "France recalled men from both companies, including almost all of the Carabiniers. The figures commemorate personnel killed across the war while serving in French units. Both entries identify their Monaco parent companies.",
    [history,["Journal de Monaco · First World War centenary","https://journaldemonaco.gouv.mc/en/Journaux/2018/Journal-8387/Commemoration-du-centenaire-de-la-Premiere-Guerre-mondiale"],
      ["Monaco Hebdo · reservists recalled by France","https://monaco-hebdo.com/culture/un-livre-hommage-aux-carabiniers-morts-pour-la-france/"]],[
    G("Home companies",[guards("Eight lost in French service"),"pioneer|list|SP|Compagnie des Sapeurs-Pompiers|Thirteen lost in French service"],"command")
  ],"1914–1918");

  R("early",1929,"FP","Service regulations under Louis II","command","list","Monaco",
    "The February ordinance regulated military service in the principality. Amédée de Serres de Mesples commanded the Carabiniers from 1919 to 1935.",[statute,roster],[
    G("Military services",[guards("Amédée de Serres de Mesples"),fire("Fire and rescue service")],"command")
  ],"11 February 1929");

  R("early",1942,"CP","Palace guard under Louis II","guards","list","Prince’s Palace, Monaco-Ville",
    "Xavier Buchet succeeded Roger Minvielle in 1942 and led the company through 1946. This roster covers Monaco’s own palace and emergency services during the occupation.",[roster,palace,statute],[
    G("Monaco’s own services",[guards("Xavier Buchet · 1942–1946"),fire("Fire and rescue service")],"guards")
  ],"1942–1945");

  R("postwar",1952,"CP","Carabiniers · motorized escort","guards","list","Prince’s Palace, Monaco-Ville",
    "Rainier III established a motorcycle escort using Harley-Davidson WLA motorcycles. The company’s official history dates its wider program of specialist training from this period.",[history,service,roster],[
    G("Palace company",[guards("Alexandre de Knorré · 1946–1954")],"guards"),
    G("New escort",["motor|list|PM|Peloton motocycliste|Motorcycle escort · 1942-model Harley-Davidson WLA"],"motor")
  ],"1952");

  R("postwar",1966,"CP","Carabiniers · palace musicians","guards","list","Prince’s Palace, Monaco-Ville",
    "The palace traces the musical ensemble to Rainier III and Princess Grace in 1966. It took the Fanfare name in 1978. Musicians trained and stood guard alongside their fellow Carabiniers.",[band,service,roster],[
    G("Palace company",[guards("André Saussie · 1957–1968")],"guards"),
    G("Company details",["guards|list|MU|Carabiniers-musiciens|Ceremonial music","motor|list|PM|Peloton motocycliste|Prince’s escort"],"guards")
  ],"1966");

  R("postwar",1984,"FP","Force publique · military statute","command","list","Principality of Monaco",
    "Sovereign Ordinance 8.017 governed career and contract personnel of both military services. The band and motorcycle escort belonged to the Carabiniers.",[statute,service,history],[
    G("Two military corps",[guards("Palace security and honours"),fire("Fire protection, rescue and emergency care")],"command"),
    G("Carabiniers · specialist details",["guards|list|F|Fanfare de la Compagnie","motor|list|PM|Peloton motocycliste"],"guards")
  ],"1 June 1984");

  R("postwar",1992,"CP","Carabiniers · specialist services","guards","list","Prince’s Palace and Monaco harbour",
    "Luc Fringant took command in 1992. The company combined palace duties with ceremonial escorts, water safety and first aid. The band had represented the prince abroad since 1989. The details show duties held within one company.",[palace,history,roster,service],[
    G("Palace company",[guards("Luc Fringant · company commander")],"guards"),
    G("Protection and honours",["guards|list|PG|Palace guard detail","motor|list|PM|Motorcycle escort","guards|list|F|Fanfare de la Compagnie"],"guards"),
    G("Support details",["medical|list|S|First-aid personnel","guards|list|P|Diving team","train|list|C|Drivers"],"medical")
  ],"1992 · company command and duties");
})();
