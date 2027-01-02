"use strict";
(()=>{
  const {R,G}=window.Century;
  const pol=["Brunei government · police chronology","https://www.information.gov.bn/Publication%20listsPDF/Annual_Report_BruneiDarussalam_2005-2009%28Part_One%29.pdf#page=306"];
  const hist=["Rebellion in Brunei · police and wartime administration","https://islamawareness.net/Asia/Brunei/brunei_article0003.pdf#page=94"];
  const book=["Graham Saunders · A History of Brunei, p. 115","https://dokumen.pub/a-history-of-brunei-2nbsped-070071698x-9780700716982.html"];
  const march=["Australian War Memorial · 2/17th at Brunei Bay","https://collection.awm.gov.au/C205204"];
  const gun=["Australian War Memorial · machine gunners on the Brooketon road","https://collection.awm.gov.au/C205200"];
  const gov=["Brunei government · Land Forces chronology","https://www.information.gov.bn/Publication%20listsPDF/Annual_Report_BruneiDarussalam_2005-2009%28Part_One%29.pdf#page=132"];
  const army=["Royal Brunei Land Force · battalion histories","https://www.globalsecurity.org/military/world/brunei/army-orbat.htm"];
  const training=["Training Institute · Cadre Company chronology","https://ilabdb.mindef.gov.bn/Publication/Blueprint%20-%20Latest.pdf#page=12"];
  const third=["Triarius · origins of the 3rd Battalion","https://www.fuerzasmilitares.org/triarius/Boletin-Triarius-0095-en.pdf#page=16"];
  const T=(short,title,n,scale=1,kind="inf",role="rifle",label="Personnel")=>({kind,level:"co",short,title,roll:[[label,n,role,scale]],note:label+" · "+n});
  const C=(k,s,t,n="")=>({kind:k,level:"co",short:s,title:t,note:n});

  R("police",1921,"P","Brunei Police Force · separate establishment","police","list","Brunei",
    "The Straits Settlements had provided police from 1906. A royal decree established a separate force in 1921. A British inspector led the early recruits, who included former Indian Army soldiers.",[pol,hist,book],[
      G("Police",[T("P","Brunei Police Force",39,1,"police")],"police")
    ],"1 January 1921");
  R("war",1942,"P","Police under occupation","police","list","Brunei",
    "The Japanese military administration took over the existing police. Immigration and prison duties were among the force’s prewar responsibilities.",[pol,hist],[
      G("Civil administration",["police|list|P|Brunei Police Force"],"police")
    ],"1942–45","japan");
  R("war",1945,"20","Australian companies on the Brooketon road","inf","list","Brooketon to Brunei Town",
    "Australian War Memorial photographs identify men from these two companies on the road inland. This is a selection of units on the route, and the diagrams show typical companies.",[march,gun],[
      G("2/17th Infantry Battalion",[C("inf","C","C Company")]),
      G("2/2nd Machine Gun Battalion",[C("mg","B","B Company")],"mg")
    ],"June 1945","australia");
  const rifles=letters=>[...letters].map(l=>C("inf",l,l+" Company"));
  R("regiment",1961,"AMB","Brunei Malay Regiment · first intake","inf","list","Port Dickson, Malaya",
    "The first recruits completed training on 4 November. The regiment initially trained outside Brunei.",[gov],[
      G("Recruit training",[T("1","First intake",60,1,"inf","rifle","Recruits")])
    ],"4 November 1961");
  R("regiment",1962,"AMB","Brunei Malay Regiment · first companies","inf","list","Segenting Camp",
    "The first three intakes supplied the three companies. The regiment moved from Segenting to Berakas in May 1964 and received the royal title the following year.",[gov],[
      G("Rifle companies",rifles("ABC"))
    ],"16 June 1962");
  R("regiment",1969,"T","Cadre Company","support","co","Berakas",
    "The regiment formed its own training company. This unit became the nucleus of the later training institution.",[training],[
      G("Regimental training",[C("support","T","Cadre Company")],"support")
    ],"7 April 1969");
  R("battalions",1972,"1","1st Battalion, Royal Brunei Malay Regiment","inf","bn","Berakas",
    "The official chronology places the battalion reorganisation at the end of 1972. Its five rifle companies included the two that later moved to the new 2nd Battalion.",[gov,army],[
      G("1st Battalion",[C("hq","HQ","Headquarters Company"),...rifles("ABCDE"),C("support","S","Support Company")])
    ],"End of 1972");
  R("battalions",1975,"2","2nd Battalion · founding companies","inf","bn","Bolkiah Garrison",
    "The 1st Battalion transferred B and E Companies to Lieutenant Colonel A. E. Hibbert’s new battalion. It moved to Tutong in May 1976.",[army],[
      G("Transferred companies",rifles("BE"))
    ],"2 January 1975");
  R("independence",1990,"S","Support Battalion","support","bn","Penanjong",
    "The Land Force history identifies three principal elements at formal establishment. The diagrams illustrate each role without assigning an equipment inventory.",[army],[
      G("Support Battalion",[C("hq","HQ","Headquarters Company"),C("recon","R","Armoured Reconnaissance Squadron"),C("pioneer","E","Combat Engineer Squadron")],"support")
    ],"2 January 1990");
  R("independence",1994,"3","3rd Battalion · founding companies","inf","bn","Penanjong",
    "D Company came from the 1st Battalion and F Company from the 2nd. Both parent battalions supplied command personnel.",[army,third],[
      G("3rd Battalion",[C("hq","HQ","Command Company"),...rifles("DF")])
    ],"31 May 1994");

  R("police",1906,"P","Brunei Town · seconded policemen","police","list","Brunei Town",
    "Two policemen, a Pathan and a Sikh, arrived on secondment. This small detail predates the separate police establishment of 1921.",
    [["A Community in Transition · policemen in Brunei Town","https://api.pageplace.de/preview/DT0400.9789812305732_A38587206/preview-9789812305732_A38587206.pdf#page=27"]],[
      G("Town duty",[T("P","Seconded police detail",2,1,"police","rifle","Officers on secondment")],"police")
    ]);
})();
