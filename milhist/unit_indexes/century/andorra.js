"use strict";
(()=>{
  const {R,G}=window.Century;
  const refs=[["Policia d’Andorra · History of the service","https://www.policia.ad/ca/la-policia/historia-i-identitat/"],["Policia d’Andorra · Early regulations and first intake","https://www.policia.ad/ca/la-policia/historia-i-identitat-nou/"]];
  const unit=(short,title,note,roll)=>({kind:"police",level:"co",short,title,note,roll});
  R("service",1929,"S","Sometent · parish militia","command","list","Parish councils",
    "On the eve of the public order service, the parish councils could call up local men under 60 in exceptional circumstances. Each militia had a captain and a deputy.",refs,[
      G("Parish leadership",[unit("S","Command of a parish militia","The figures represent the two command appointments. The number of men called out depended on local circumstances.",[["Capità · captain",1],["Desener · deputy",1]])])
    ],"1929 · before the permanent service");
  R("service",1929,"SO","Proposed permanent police service","police","list","General Council · Principality of Andorra",
    "The hydroelectric concession called for a chief and five men, with the option of an increase. The service that opened in 1931 had six officers in addition to its chief.",refs,[
      G("Initial proposal",[unit("SO","Proposed establishment","The 1929 concession specified these six posts.",[["Chief",1],["Officers",5]])])
    ],"27 March 1929 · planned strength");
  R("service",1931,"SO","Servei d’Ordre · first intake","police","list","Andorra la Vella",
    "The two co-princes’ representatives created a permanent public order service. The police history identifies its chief and the six officers of the first intake.",refs,[
      G("Public order personnel",[unit("SO","First police complement","The personnel chart follows the names in the service’s 1931 photograph.",[["Chief",1],["Officers",6]])]),
      G("First intake",["police|list|01|Secundí Tomàs Roca|Chief of police","police|list|04|Josep Duedra Bonfill","police|list|02|Miquel Bondancia Mas","police|list|08|Josep Ros Riba","police|list|03|Joan Boronat Forné","police|list|05|Valentí Mora Armany","police|list|06|Joan Riberaygua Rossell"])
    ]);
  R("service",1940,"CP","Wartime police reorganisation","police","list","Principality of Andorra",
    "The General Council approved a reorganisation at an extraordinary session on 14 February. The service remained answerable to the co-princes’ representatives and the magistrates.",refs,[
      G("Chain of authority",["command|list|V|Veguers · representatives of the co-princes","command|list|B|Batlles · magistrates","police|list|CP|Cos de Policia · police service"])
    ],"14 February 1940");
  R("police",1974,"CP","Police Corps · first director","police","list","Principality of Andorra",
    "Antoni Aleix Camp became the first director in 1974. A chief had led the service until that appointment.",refs,[
      G("Command appointments",[unit("CP","Direction of the service","The chart shows the two representatives of the co-princes and the director. The magistrates also had judicial authority.",[["Veguers · co-princes’ representatives",2],["Director · Antoni Aleix Camp",1]])])
    ]);
  R("police",1993,"CP","Police Corps under the Constitution","police","list","Government of Andorra",
    "The Constitution placed the police under the government. Courts and the public prosecutor retained authority over judicial police work.",refs,[
      G("Organisation",["command|list|G|Government of Andorra|Administrative authority","police|list|CP|Cos de Policia","command|list|J|Judiciary and public prosecutor|Judicial direction"])
    ]);
})();
