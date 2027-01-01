"use strict";
(()=>{
  const {R,G}=window.Century;
  const troops=["Ellen Klinkers · The creation of the Surinamese armed forces","https://www.dbnl.org/tekst/_oso001201601_01/_oso001201601_01_0017.php"];
  const war=["Paul Scheer · Surinamese volunteers for the Netherlands East Indies","https://www.dbnl.org/tekst/_oso001199501_01/_oso001199501_01_0023.php"];
  const tris=["TRIS historical collection · Troepenmacht in Suriname from the 1950s","https://www.trisonline.nl/de-tris/de-tris-vanaf-de-jaren-50/"];
  const depot=["TRIS historical collection · Training in the Netherlands","https://www.trisonline.nl/de-tris-in-nederland/"];
  const transfer=["Militaire Spectator · TRIS-75 and the SKM, 1976","https://militairespectator.nl/sites/default/files/bestanden/uitgaven/1976/1976-0479-01-0127.PDF#page=3"];
  const organisation=["The Dutch Army in Suriname · Infantry company organisation","https://regimentbent.nl/bureau-geschiedschrijving-bt/f/files/download/bgbt/publicaties/stageopdrachten/2020-tris-troepenmacht-in-suriname.pdf#page=13"];
  const rifle=n=>Array.from({length:n},(_,i)=>`inf|co|${"ABCD"[i]}|${"ABCD"[i]} Company`);
  const earlier="garrison",late="independence";
  const detachment=(number,title,note,roll)=>({kind:"inf",level:"co",short:String(number),title,note,roll});
  R(earlier,1940,"SG","Suriname · defence at the start of mobilisation","command","list","Dutch Guiana",
    "The pre-expansion force included about 180 local conscripts and 200 soldiers of the Royal Netherlands East Indies Army. Wartime recruitment and reinforcements increased the garrison substantially.",[war],[
      G("Initial strength",["inf|list|S|Schutterij|About 180 conscripts","inf|list|KL|Royal Netherlands East Indies Army|About 200 KNIL personnel"])
    ]);
  R(earlier,1944,"SV","Surinamese volunteers · overseas detachments","inf","list","Suriname to Australia",
    "Two groups of volunteers left to train in Australia for service in the Netherlands East Indies. The surviving account places each detachment at about 200 men.",[war],[
      G("Overseas contingents",["February","July"].map((month,i)=>detachment(i+1,month+" contingent","Approximate strength at departure.",[["Volunteers · approximately",200,"rifle",5]])))
    ]);
  R(earlier,1952,"103","103 Commando Compagnie","inf","co","Netherlands to Suriname",
    "The Dutch army selected the newly trained 103rd Commando Company for a temporary posting. Captain R. J. de Graaf led the first detachment to leave on 25 September.",[tris,["TRIS historical collection · 103 Commando Compagnie","https://www.trisonline.nl/de-tris/103-commando-compagnie/"]],[
      G("Reinforcement",["inf|co|103|103 Commando Compagnie|Suriname Company"])
    ],"September 1952");
  R(earlier,1953,"VH","First rotating Suriname company","inf","co","Oirschot to Suriname",
    "The first regular rotation relieved the commandos in early 1953. The Van Heutsz Regiment trained consecutive intakes to form each company.",[tris,depot],[
      G("Incoming infantry",["inf|co|VH|Suriname Company|Regiment Van Heutsz training intake"]),
      G("Returned by March",["inf|list|103|103 Commando Compagnie"])
    ]);
  R("tris",1959,"TR","Troepenmacht in Suriname · garrison strength","command","list","Paramaribo and outstations",
    "The Dutch garrison included a permanent core of Surinamese professionals alongside personnel posted from the Netherlands. Klinkers records a total of 769 in 1959.",[troops,depot],[
      G("Garrison",["inf|list|TR|Troepenmacht in Suriname|769 personnel"]),
      G("Reinforcement training",["inf|list|VH|Regiment Van Heutsz|Oirschot, Netherlands"])
    ]);
  R("tris",1966,"TR","TRIS · battalion headquarters reorganisation","inf","bn","Paramaribo",
    "The battalion divided its large headquarters company into headquarters and service companies. The rifle companies each had three infantry platoons and one support platoon.",[organisation,transfer],[
      G("Command and services",["hq|co|HQ|Headquarters Company","train|co|V|Service Company"],"hq"),
      G("Rifle companies",rifle(3))
    ]);
  R("tris",1969,"TR","Troepenmacht in Suriname · rotation system","command","list","Suriname and the Netherlands",
    "The garrison had grown to about 1,000 personnel. The infantry training centre in the Netherlands prepared replacements for service in Suriname.",[troops,depot],[
      G("In country",["inf|list|TR|Troepenmacht in Suriname|About 1,000 personnel"]),
      G("In the Netherlands",["inf|list|IOC|Infanterie Opleidings Centrum|Replacement training"])
    ]);
  R("tris",1975,"TR","Dutch infantry · organisation before transfer","inf","list","Suriname and the Netherlands",
    "The three rifle companies in Suriname each had about 200 men. Relief drafts rotated by detachment. Each company operated as three rifle platoons and a support platoon.",[troops,tris,organisation,transfer],[
      G("In Suriname",rifle(3)),
      G("Outside Suriname",["inf|list|4|Fourth company|Training in the Netherlands"])
    ],"1975 · before the handover");
  R("tris",1975,"D","TRIS-75 · transition to four companies","inf","bn","Suriname",
    "The transition plan activated D Company locally before the transfer of sovereignty. Compare the new Surinamese organisation on the independence card for the same year.",[transfer,troops],[
      G("Active rifle companies",rifle(4))
    ],"1975 · transition");
  R(late,1975,"SKM","Surinaamse Krijgsmacht · independence","inf","list","Paramaribo and outstations",
    "Surinamese companies replaced the Dutch rotations. A fourth company formed locally, and the last Dutch company departed on independence day. Each new rifle company had three platoons. The former headquarters and service companies combined.",[troops,transfer],[
      G("Command and training",["hq|co|SSV|Headquarters and Service Company","inf|co|T|Training Company"],"hq"),
      G("Rifle companies",rifle(4))
    ],"25 November 1975");
  R(late,1980,"NL","From the SKM to the Nationaal Leger","command","list","Paramaribo",
    "After the military coup the Surinaamse Krijgsmacht took the name Nationaal Leger. The Prins Bernhard barracks became the Memre Boekoe barracks.",[troops],[
      G("Successor force",["command|list|NL|Nationaal Leger|Memre Boekoe barracks"])
    ],"February 1980");
  R(late,1986,"NL","Eastern military posts · opening of the Interior War","command","list","Stolkertsijver and Albina",
    "Armed opponents of the government attacked these two army posts on the first night of the conflict. The source does not identify the garrison companies.",[["Gerard Volker · De Surinaamse Burgeroorlog, 1986–1992","https://www.dbnl.org/tekst/_oso001199801_01/_oso001199801_01_0020.php"]],[
      G("Army posts",["inf|list|S|Stolkertsijver","inf|list|A|Albina"])
    ],"21–22 July 1986");
  R(late,1996,"NL","National Army · statutory organisation","command","army","Suriname",
    "Article 7 of the National Army Act placed each of the three services and the two independent components under its own commander.",[["Wet Nationaal Leger · article 7","https://www.sris.sr/wp-content/uploads/2018/11/wet_nationaal_leger.pdf#page=3"],["Ministry of Defence · Het Nationaal Leger","https://gov.sr/ministeries/ministerie-van-defensie/het-nationaal-leger/"]],[
      G("Armed services",["inf|list|L|Landmacht · army","navy|list|M|Marine · navy","airforce|list|LM|Luchtmacht · air force"]),
      G("Independent components",["police|list|MP|Militaire Politie · military police","inf|list|R|Reservistenkorps · reserve corps"])
    ],"27 May 1996");
})();
