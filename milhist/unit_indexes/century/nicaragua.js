"use strict";
(()=>{
  const {R,G}=window.Century;
  const marines=["Pacific Fleet · dispositions in Nicaragua, October 1912","https://history.state.gov/historicaldocuments/frus1912/d1458"];
  const sandino=["Nicaraguan Army · Sandino’s original column","https://www.ejercito.mil.ni/contenido/relaciones-publicas/publicaciones/docs/memoria-1979-2009.pdf#page=36"];
  const draft=["US Legation · November 1932 draft law, article IV","https://history.state.gov/historicaldocuments/frus1932v05/d891"];
  const gn=["Library of Congress · National Guard and overseas service","https://tile.loc.gov/storage-services/master/frd/frdcstdy/ni/nicaraguacountry00merr_0/nicaraguacountry00merr_0.pdf#page=240"];
  const eps=["Nicaraguan Army · reserve and irregular formations","https://www.ejercito.mil.ni/contenido/relaciones-publicas/publicaciones/docs/memoria-1979-2009-098-106.pdf#page=4"];
  const totals=["Nicaraguan Army · formations raised in 1983–86","https://www.ejercito.mil.ni/contenido/relaciones-publicas/publicaciones/docs/memoria-1979-2009.pdf#page=99"];
  const study=["Library of Congress · 1993 field organisation","https://tile.loc.gov/storage-services/master/frd/frdcstdy/ni/nicaraguacountry00merr_0/nicaraguacountry00merr_0.pdf#page=255"];
  const chart=["Library of Congress · organisation chart, figure 13","https://tile.loc.gov/storage-services/master/frd/frdcstdy/ni/nicaraguacountry00merr_0/nicaraguacountry00merr_0.pdf#page=252"];
  const T=(short,title,n,scale=1,kind="inf",role="rifle",label="Personnel")=>({kind,level:"co",short,title,roll:[[label,n,role,scale]],note:label+" · "+n});
  const C=(k,s,t,n="")=>({kind:k,level:"co",short:s,title:t,note:n});

  R("intervention",1912,"US","US Marines · station plan","inf","list","León and Managua",
    "The Pacific Fleet report describes intended headquarters and outlying detachments. The platoons and companies in the battalion diagrams are illustrative. The detached sections and squads came from those battalions.",[marines],[
      G("León headquarters",["inf|bn|1|1st Marine Battalion","inf|bn|2|2nd Marine Battalion","inf|list|S|One section at Chinandega","inf|list|D|Two squads each at Chichigalpa, Posoltega and Quezalguaque"]),
      G("Managua headquarters",["inf|bn|3|3rd Marine Battalion","inf|list|S|One section at Granada"])
    ],"18 October 1912","us");
  R("sandino",1927,"S","Sandino’s founding column","inf","list","Nicaragua",
    "The army history credits Augusto César Sandino with founding the Ejército Defensor de la Soberanía Nacional de Nicaragua with 29 veterans of his column. The roll counts those veterans separately from Sandino.",[sandino],[
      G("Founding party",[T("S","Column veterans",29)])
    ],"2 September 1927");
  R("sandino",1932,"GN","Guardia Nacional · proposed establishment","inf","list","Nicaragua",
    "The November draft law proposed 2,367 posts, including ten contract surgeons. The chart follows the proposed payroll categories. It gives no count of personnel actually on duty.",[draft],[
      G("Line personnel",[T("O","Line officers",200,2,"inf","officer","Planned"),T("E","Enlisted personnel",2058,21,"inf","rifle","Planned")]),
      G("Medical and band",[{kind:"medical",level:"co",short:"M",title:"Medical personnel",roll:[["Commissioned",7,"officer"],["Contract surgeons",10,"crew"],["Enlisted",62,"crew"]],note:"79 proposed posts."},T("B","Band",30,1,"support","crew","Planned")],"support")
    ],"November 1932 draft");
  R("guard",1965,"GN","National Guard · Dominican Republic","inf","list","Dominican Republic",
    "One Nicaraguan company served in the Organization of American States force. The country study gives no breakdown of its platoons.",[gn],[
      G("OAS contingent",[C("inf","N","National Guard company")])
    ]);
  R("guard",1978,"GN","National Guard · final organisation","inf","list","Managua and the departments",
    "The Guard had a reinforced tactical battalion, a presidential battalion and security companies across sixteen departments. Numbers distinguish those companies. The artillery diagrams each show one example.",[gn],[
      G("Central units",["inf|bn|R|Reinforced battalion","inf|bn|P|Presidential Guard Battalion","mech|co|M|Mechanised company","pioneer|bn|E|Engineer battalion","art|co|A|Field battery · example","aa|co|AA|Anti-aircraft battery · example"]),
      G("Departmental security",Array.from({length:16},(_,i)=>C("police",String(i+1),"Security company "+(i+1))),"police")
    ],"1978–79");
  R("eps",1985,"BLI","Irregular warfare battalions","inf","list","Nicaragua",
    "The army raised twelve Batallones de Lucha Irregular between 1983 and 1985. The chart uses their names. The numbers distinguish the entries in the army history.",[eps,totals],[
      G("De Pomares a Fonseca programme",["Simón Bolívar","Germán Pomares Ordóñez","Sócrates Sandino","Pedro Altamirano","Farabundo Martí","Francisco Estrada","Ramón Raudales","Santos López","Juan Gregorio Colindres","Rufo Marín","Miguel Ángel Ortez","Juan Pablo Umanzor"].map((n,i)=>"inf|bn|"+(i+1)+"|BLI "+n))
    ],"1983–85");
  R("eps",1986,"BLC","Light hunter battalion · organisation","inf","bn","Infantry brigade areas",
    "The army raised 21 light hunter battalions during its wartime expansion. Each had three companies with smaller support and service elements. This example represents one battalion.",[eps,totals],[
      G("Batallón Ligero Cazador",[C("inf","1","1st company"),C("inf","2","2nd company"),C("inf","3","3rd company"),"support|list|S|Combat support and services"])
    ],"1984–86");
  R("eps",1989,"BIR","Reserve infantry brigade · organisation","inf","brigade","Military regions",
    "A reserve brigade had three or four battalions. The army history counts 26 brigades raised over 1979–90. That cumulative figure does not show simultaneous field strength.",[eps],[
      G("Reserve infantry",["inf|bn|1|First reserve battalion","inf|bn|2|Second reserve battalion","inf|bn|3|Third reserve battalion","inf|bn|4|Fourth reserve battalion · where present"]),
      G("Smaller elements",["art|list|A|Field artillery","aa|list|AA|Air defence","support|list|S|Combat support and logistics"],"support")
    ],"1979–90 establishment");
  R("reduction",1993,"EPS","Sandinista People’s Army · postwar structure","inf","list","Six regional commands and two military departments",
    "The estimated army strength was 13,500. The narrative describes the reduced irregular warfare units as ten infantry companies. Many formations were below establishment. Numbers distinguish units where the chart gives counts only.",[study,chart],[
      G("Motorised infantry brigade",[1,2,3,4].map(n=>"motor|bn|"+n+"|Motorised battalion "+n),"motor"),
      G("Other field troops",["mech|bn|M|Mechanised infantry battalion","inf|bn|SF|Special forces battalion",...[1,2,3].map(n=>"art|bn|"+n+"|Artillery battalion "+n)]),
      G("Former irregular warfare units",Array.from({length:10},(_,i)=>C("inf",String(i+1),"Infantry company "+(i+1))))
    ]);

  R("reduction",1998,"EN","Ejército de Nicaragua · personnel return","army","army","Nicaragua",
    "The official strength of 14,143 included 1,374 civilians. Subtraction gives 12,769 service personnel. The two charts separate them and use different scales.",
    [["US Department of State · 1998 military expenditure report, Nicaragua","https://1997-2001.state.gov/global/arms/98_amiex2.html"]],[
      G("Army personnel",[
        {"kind":"inf","level":"co","short":"M","title":"Military personnel","roll":[["All ranks",12769,"rifle",113]],"note":"Uniformed strength derived from the official total.","companyRoll":false},
        {"kind":"support","level":"co","short":"C","title":"Civilian personnel","roll":[["All ranks",1374,"soldier",6]],"note":"Civilian workforce included in the return.","companyRoll":false}
      ])
    ]);

  R("intervention",1926,"USN","US Navy · Caribbean coast landing parties","navy","command","Bluefields and Puerto Cabezas",
    "Separate landings supported the declaration of neutral zones. The dates distinguish the earlier landing at Bluefields from the later occupation of Puerto Cabezas. The notes identify the parent ships.",
    [["US Foreign Relations · Bluefields, 29 August 1926","https://history.state.gov/historicaldocuments/frus1926v02/d486"],
     ["US Foreign Relations · Puerto Cabezas, 24 December 1926","https://history.state.gov/historicaldocuments/frus1926v02/d522"]],[
      G("Bluefields · 26 August",[
        "navy|list|G|USS Galveston · landing force"
      ],"navy"),
      G("Puerto Cabezas · 23 December",[
        "navy|list|C|USS Cleveland · landing force",
        "navy|list|D|USS Denver · landing force"
      ],"navy")
    ],"August–December 1926","us");
})();
