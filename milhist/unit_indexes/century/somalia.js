"use strict";
(()=>{
  const {R,G}=window.Century;
  const italy=n=>["Leland Ness · Italian East Africa, PDF p. "+n,"https://tacticalorganization.com/wp-content/uploads/2023/07/Italy-Colonial-Foreign-text.pdf#page="+n];
  const study=n=>["Library of Congress · Somalia, a country study, PDF p. "+n,"https://tile.loc.gov/storage-services/master/frd/frdcstdy/so/somaliacountryst00metz_0/somaliacountryst00metz_0.pdf#page="+n];
  const camel=["Somaliland Camel Corps · early service and 1939 company stations","https://en.wikipedia.org/wiki/Somaliland_Camel_Corps"];
  const sna=["Somali Armed Forces · army history and deployment by sector","https://en.wikipedia.org/wiki/Somali_Armed_Forces"];
  const trust=["Italian Army historical office · Somalia trusteeship","https://www.esercito.difesa.it/assets/allegati/93917/I-2_Amministrazione_Fiduciaria_Italiana_Somalia.pdf#page=2"];
  const north=["State-Making in Somalia and Somaliland · chapter 5","https://saxafimedia.com/wp-content/uploads/2019/10/State-Making-In-Somalia-And-Somaliland.pdf#page=176"];
  const bns=ids=>ids.map(i=>`inf|bn|${i}|Somali Infantry Battalion ${i}`);
  const slots=(kind,level,n,name)=>Array.from({length:n},(_,i)=>`${kind}|${level}|${String.fromCharCode(65+i)}|${name} ${String.fromCharCode(65+i)}`);
  const positions="Letters identify positions where the return gives only a total.";
  R("colonial",1902,"KAR","King’s African Rifles · Somaliland orders","inf","list","Somaliland expedition",
    "A parliamentary answer identifies the two battalions ordered to serve in full. The other three supplied contingents only.",
    [["House of Commons · Somaliland Operations, 24 November 1902","https://api.parliament.uk/historic-hansard/commons/1902/nov/24/somaliland-operations-kings-african"]],[
      G("Complete battalions",["inf|bn|2|2nd Battalion, King’s African Rifles","inf|bn|6|6th Battalion, King’s African Rifles"]),
      G("Detachments",[1,3,5].map(n=>`inf|list|${n}|Contingent from Battalion ${n}`))
    ],"24 November 1902","british");
  R("colonial",1913,"CC","Camel Constabulary · Dul Madoba","cav","list","British Somaliland",
    "The constabulary lost its commander, Richard Corfield, in the engagement. The account puts its strength at 110 and reports 57 killed or wounded.",[camel],[
      G("Constabulary",[{kind:"cav",level:"co",short:"CC",title:"Constabulary personnel",note:"The figures count personnel alone.",roll:[["Reported strength",110,"rifle",2]]}],"cav")
    ],"9 August 1913","british");
  R("colonial",1914,"SCC","Somaliland Camel Corps · formation","cav","list","British Somaliland",
    "British authorities began forming the corps in March. Its Somali personnel later served in both mounted and dismounted companies.",[camel,study(244)],[
      G("Mounted force",["cav|list|SCC|Somaliland Camel Corps"],"cav")
    ],"March 1914","british");
  R("colonial",1915,"RC","First Somali colonial battalions","inf","list","Italian Somaliland",
    "Italy raised the first four infantry battalions between 1913 and 1915. Their numbers belong to the Somali colonial corps.",[italy(3)],[
      G("New battalions",bns(["I","II","III","IV"]))
    ],"1913–15","it");
  R("interwar",1920,"SCC","Taleh campaign · British forces","cav","list","British Somaliland",
    "The Camel Corps served with police and infantry detachments in the campaign against the Dervish movement. The Royal Air Force supplied twelve aircraft.",[camel],[
      G("Ground forces",["cav|list|CC|Somaliland Camel Corps","police|list|P|Somaliland Police","inf|list|2|Detachment, 2nd King’s African Rifles","inf|list|6|Detachment, 6th King’s African Rifles","inf|bn|I|Indian infantry battalion"]),
      G("Air support",["airforce|list|Z|Z Force · Royal Air Force|Twelve aircraft"],"airforce")
    ],"1920","british");
  R("interwar",1926,"RC","Southern border troops · expansion","inf","list","Italian Somaliland",
    "Two new battalions joined the Somali corps. The mobile border guards, or dubat, dated from 1924. Nine irregular bands of roughly 40 to 50 men each augmented them in 1926.",[italy(3)],[
      G("Additional battalions",bns(["V","VI"])),
      G("Frontier troops",["inf|list|D|Dubat border guards","inf|list|B|Nine irregular frontier bands"])
    ],"1926","it");
  R("interwar",1931,"SCC","Somaliland Camel Corps · mounted and motor troops","cav","list","British Somaliland",
    "The early 1930s organisation combined two Somali mounted companies with Yao infantry drawn from the King’s African Rifles.",[study(244),camel],[
      G("Companies",["cav|co|C|Camel company","cav|co|P|Pony company","motor|co|M|Yao motorised infantry company"],"cav")
    ],"Early 1930s","british");
  R("interwar",1935,"RC","Somali colonial corps · invasion of Ethiopia","inf","list","Southern front",
    "The colonial corps contributed four regimental headquarters and twelve infantry battalions. Each battalion had three rifle companies and one machine gun company. Six of the battalions had formed earlier that year.",[italy(3)],[
      G("Original battalions",bns(["I","II","III","IV","V","VI"])),
      G("1935 expansion",bns(["VII","VIII","IX","X","XI","XII"])),
      G("Other troops",["inf|list|D|Six dubat groups","inf|list|G|Thirteen garrison companies"])
    ],"1935","it");
  R("interwar",1935,"A","Somali colonial artillery · Ethiopian campaign","art","list","Southern front",
    "Seven camel artillery batteries each had four guns. The motorised artillery used 77/28 guns. The return also counts eight platoons equipped with 70/14 infantry howitzers. "+positions,[italy(3),italy(4)],[
      G("Camel transport",slots("art","co",7,"Camel artillery battery").map(s=>s+"|Four guns"),"art"),
      G("Other artillery",["art|bn|M|Motorised artillery battalion|Three batteries of 77/28 guns||3","art|list|H|Eight infantry howitzer platoons"],"art")
    ],"1935","it");
  R("world-war-ii",1939,"SCC","Somaliland Camel Corps · company stations","cav","bn","British Somaliland",
    "Only A Company still rode camels at the outbreak of war. The other companies fought on foot. Two platoons of D Company served at Sheekh.",[camel],[
      G("Headquarters",["hq|co|HQ|Headquarters Company · Laferug"],"hq"),
      G("Field companies",["cav|co|A|A Camel Company · Hargeisa","inf|co|B|B Company · Nyasa infantry, Tug Argan","inf|co|C|C Company · Burao","inf|co|D|D Company · Tug Argan|Two platoons detached to Sheekh"])
    ],"September 1939","british");
  for(const [i,ids,guns] of [[20,[76],"art|bn|20|20th Colonial Field Artillery Battalion"],[91,[75,194,196],"art|co|91|91st Colonial Pack Artillery Battery"],[92,[74,191,192],"art|co|52|52nd Colonial Pack Artillery Battery"]]){
    R("world-war-ii",1940,i,"Colonial Brigade "+i+" · Giuba sector","inf","brigade","Italian Somaliland",
      "The July return lists units by sector of deployment. The Italian East African battalion numbers replaced the earlier Somali corps numbering system.",[italy(5),italy(6)],[
        G("Colonial infantry",ids.map(n=>`inf|bn|${n}|Colonial Infantry Battalion ${n}`)),G("Fire support",[guns],"art")
      ],"July 1940","it");
  }
  R("world-war-ii",1943,"SS","Somaliland Scouts · wartime formations","inf","list","British administration",
    "The Somali Prisoner of War Guards of 1941 became the Somali Companies in 1942 and the Somaliland Scouts in 1943. The Somali battalions of the King’s African Rifles had a separate history.",[study(244)],[
      G("Local troops",["inf|list|SS|Somaliland Scouts","cav|list|CC|Reconstituted Somaliland Camel Corps"]),
      G("Wartime Somali battalions",["inf|bn|71|71st (Somali) Battalion, King’s African Rifles","inf|bn|72|72nd (Somali) Battalion, King’s African Rifles"])
    ],"Wartime formations, 1941–43","british");
  R("trusteeship",1950,"CS","Corpo di Sicurezza · initial deployment","motor","list","Mogadishu and six military zones",
    "Italian authorities took over the southern territory in April. The initial force included four motorised infantry battalions. Its headquarters operated from Mogadishu. "+positions,[trust,["Italian Ministry of Defence · formation of the security corps","https://www.difesa.it/assets/allegati/43994/atti_2012_italia_1945_1955_ricostruzione_paese_ffaa.pdf#page=403"]],[
      G("Security Corps",slots("motor","bn",4,"Motorised infantry battalion"),"motor")
    ],"April 1950","it");
  R("trusteeship",1951,"P","Somali Police Corps","police","list","Trust Territory of Somalia",
    "The police had about 2,000 Somali members by the end of 1951. Italian Carabinieri handled training and supervision. District commissioners controlled a separate local force.",
    [["University of Warwick · the security forces during trusteeship","https://wrap.warwick.ac.uk/id/eprint/150661/1/WRAP_Theses_Bruzzone_2019.pdf#page=145"]],[
      G("Internal security",["police|list|P|Somali Police Corps","police|list|C|Carabinieri instructors and supervisors","police|list|I|Ilaloes · district police"],"police")
    ],"End of 1951","it");
  R("trusteeship",1953,"CS","Corpo di Sicurezza · June reorganisation","inf","list","Trust Territory of Somalia",
    "The decree reduced the Italian component to command elements and a single national battalion. The return counts 692 Italian and 1,348 Somali personnel.",
    [["Italian Ministry of Defence · the June 1953 decree","https://www.difesa.it/assets/allegati/44005/missioni_militari_it_estero_tempo_pace1946_1989_rid.pdf#page=157"]],[
      G("Security Corps",["hq|list|HQ|Commands","inf|bn|I|Italian battalion","inf|list|S|Somali units"])
    ],"June 1953","it");
  R("independence",1960,"SNA","Somali National Army · unification","inf","army","Somali Republic",
    "The Somaliland Scouts and the police Mobile Group supplied the two principal components of the new army. Colonel Daud Abdullahi Hersi became its first commander.",[study(244),sna],[
      G("Forces entering the army",["inf|list|SS|Somaliland Scouts","inf|list|D|Darawishta · police Mobile Group"])
    ],"July 1960");
  R("independence",1962,"SNA","National Army · garrison return","inf","army","Hargeisa and Mogadishu",
    "The northern zone supervised two battalions. Army headquarters still controlled the four southern battalions while planners considered a separate southern zone. Station names identify the units.",[sna],[
      G("Northern Military Zone",["inf|bn|H|Hargeisa battalion","inf|bn|B|Burao battalion"]),
      G("Army headquarters",["inf|bn|M|Mogadishu battalion","inf|bn|BW|Beledweyne battalion","inf|bn|G|Galkayo battalion","inf|bn|BA|Baidoa battalion"])
    ],"October 1962");
  R("republic",1976,"SNA","National Army · prewar establishment","inf","army","Somalia",
    "The IISS estimate counted about 22,000 personnel. The US Army handbook agreed on the tank and mechanised battalions but differed on infantry and field artillery. This chart follows the IISS figures. "+positions,[sna],[
      G("Armour",slots("armor","bn",6,"Tank battalion"),"armor"),
      G("Mechanised forces",slots("mech","bn",9,"Mechanised infantry battalion"),"mech"),
      G("Foot troops",[...slots("inf","bn",5,"Infantry battalion"),...slots("inf","bn",2,"Commando battalion")]),
      G("Artillery",[...slots("art","bn",6,"Field artillery battalion"),...slots("aa","bn",5,"Anti-aircraft battalion")],"art")
    ],"July 1976");
  R("republic",1977,"DD","Ogaden War · Dire Dawa","mech","list","Dire Dawa, Ethiopia",
    "A tank battalion supported a mechanised brigade with artillery. During the war Somali brigades grouped two to four battalions and typically numbered between 1,200 and 2,000 personnel.",[study(229),sna],[
      G("Attacking elements",["armor|bn|T|Tank battalion","mech|list|M|Mechanised infantry brigade","art|list|A|Artillery support"]),
      G("Brigade example · three-battalion variant",slots("mech","bn",3,"Illustrative mechanised battalion"),"mech")
    ]);
  R("republic",1981,"SNA","National Army · sector headquarters","command","army","Somalia",
    "The army had seven divisions. Accounts identify Hargeisa as the northern headquarters and tentatively locate the other commands at Galkayo and Beledweyne.",[sna],[
      G("Sector headquarters",["command|list|26|Sector 26 · Hargeisa","command|list|NC|North-central sector · Galkayo","command|list|SC|South-central sector · Beledweyne"],"command"),
      G("Selected totals",["mech|list|3|Three mechanised infantry brigades","aa|list|10|Ten anti-aircraft battalions","art|list|13|Thirteen artillery battalions"])
    ]);
  R("civil-war",1993,"F","Factions during the UN intervention","inf","list","Mogadishu and southern Somalia",
    "The US command history distinguishes the armed factions active during the intervention. These groups answered to separate leaders. The national flag identifies the country only.",
    [["United States Forces, Somalia · political factions and militia","https://cgsc.contentdm.oclc.org/digital/api/collection/p4013coll11/id/1339/download#page=65"]],[
      G("Selected organisations",["inf|list|USC|United Somali Congress · Somali National Alliance","inf|list|SPM|Somali Patriotic Movement · SNA faction","inf|list|SSF|Somali Salvation Democratic Front"])
    ]);
  R("civil-war",1994,"1","Somaliland · 1st Brigade","inf","brigade","Northwestern Somalia",
    "By March the Somaliland administration had a brigade in operation. The account identifies the formation but gives no internal strength return. The chart illustrates one infantry battalion.",[north],[
      G("Brigade example",["inf|bn|I|Infantry battalion · illustrative organisation"])
    ],"March 1994","somaliland");
  R("civil-war",1995,"SL","Somaliland · army and police","command","list","Hargeisa, Borama and Berbera",
    "Estimates for September put the Somaliland army as high as 15,000. Local police forces developed separately in the three towns.",
    [north,["Mark Bradbury · Somaliland country report","https://www.progressio.org.uk/sites/progressio.org.uk/files/Somaliland-Country-Report-Mark-Bradbury.pdf#page=31"]],[
      G("Security institutions",["inf|list|A|Somaliland army","police|list|H|Hargeisa police","police|list|B|Borama police","police|list|BE|Berbera police"])
    ],"September 1995","somaliland");
})();
