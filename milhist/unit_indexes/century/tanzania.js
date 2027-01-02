"use strict";
(()=>{
  const {R,G}=window.Century;
  const early="colonial",w1="world-war-i",inter="interwar",w2="world-war-ii",post="transition",army="independence",late="regional";
  const schutz=["Schutztruppe · German East African garrisons","https://en.wikipedia.org/wiki/Schutztruppe#German_East_Africa"];
  const field=["Portugal and the African Campaigns · opposing forces, p. 198","https://www.portugalgrandeguerra.defesa.pt/SiteCollectionDocuments/Campanhas_Africa/Portugal_Campanha_Africa_ENG.pdf#page=198"];
  const mahenge=["Auftrag 289 · Mahenge and German field company organisation","https://gemeinschaft-katholischer-soldaten.de/media/com_dpattachments/attachments/com_content.article/100/AUFTRAG_289.pdf#page=37"];
  const kar=["King’s African Rifles · wartime expansion and garrisons","https://en.wikipedia.org/wiki/King%27s_African_Rifles"];
  const mobil=["Chakoten · the KAR and German recruiting, pp. 7–8","https://www.chakoten.dk/wp-content/uploads/2018/01/The-Kings-African-Rifles-eng.pdf#page=7"];
  const league=["League of Nations · Tanganyika military forces, p. 154","https://deriv.nls.uk/dcn23/1939/6472/193964723.23.pdf#page=158"];
  const transition=["Institute for Security Studies · the army in Tanzania, pp. 2–4","https://issafrica.s3.amazonaws.com/site/uploads/EVOLUTCHAP11.PDF#page=2"];
  const rifles=["Tanganyika Rifles · formation and mutiny","https://en.wikipedia.org/wiki/Tanganyika_Rifles"];
  const tpdf=["Tanzania People’s Defence Force · army history and IISS returns","https://en.wikipedia.org/wiki/Tanzania_People%27s_Defence_Force"];
  const kagera=["Invasion of Kagera · formation and command details","https://en.wikipedia.org/wiki/Invasion_of_Kagera"];
  const dia=["US Defense Intelligence Agency · Tanzania, organisation and mainland deployments","https://www.dia.mil/FOIA/FOIA-Electronic-Reading-Room/FileId/238464/#page=546"];
  const table=["US Defense Intelligence Agency · Tanzania, ground unit table","https://www.dia.mil/FOIA/FOIA-Electronic-Reading-Room/FileId/238464/#page=547"];
  const fk=(n,s)=>`inf|co|${n}|${n}. Feldkompanie · ${s}`;
  const slots=(kind,level,n,label,note="")=>Array.from({length:n},(_,i)=>`${kind}|${level}|${i+1}|${label} ${i+1}|${note}`);
  R(early,1905,"DOA","Schutztruppe · southern stations","inf","list","German East Africa",
    "During the Maji Maji uprising the Mahenge station held the 12th Company. The station history describes three platoons of about 50 to 60 askaris, each led by a lieutenant and three or four NCOs.",[mahenge],[
      G("Southern garrisons",[fk(12,"Mahenge"),fk(5,"Neu-Langenburg")])
    ],"1905","de");
  R(early,1911,"DOA","13th and 14th field companies · recruiting","inf","list","German East Africa",
    "The two companies drew on former soldiers of the disbanded 2nd Battalion, King’s African Rifles. English remained in use for commands among those recruits.",[mobil,schutz],[
      G("New field companies",["inf|co|13|13. Feldkompanie","inf|co|14|14. Feldkompanie"])
    ],"1911","de");
  R(w1,1914,"DOA","Schutztruppe · fourteen field companies","inf","list","German East Africa",
    "The territory included present-day Rwanda and Burundi. The station list covers the whole colonial force. Its companies could operate independently with their own carriers and machine guns. The diagrams show rifle platoons. The district headings group stations geographically.",[schutz,field,mahenge],[
      G("Command",["hq|list|HQ|Schutztruppe headquarters · Dar es Salaam"],"hq"),
      G("Northern and central stations",[fk(1,"Arusha and Neu Moshi"),fk(4,"Kilimatinde and Singida"),fk(8,"Tabora"),fk(13,"Kondoa Irangi")]),
      G("Coast and south",[fk(2,"Iringa and Unbena"),fk(3,"Lindi"),fk(5,"Massoko"),fk(10,"Dar es Salaam"),fk(12,"Mahenge")]),
      G("Lake districts and western stations",[fk(6,"Ujiji and Kassulo"),fk(7,"Bukoba and outstations"),fk(9,"Usumbura"),fk(11,"Kissenji and Ruhengeri"),fk(14,"Mwanza and Ikoma")])
    ],"On mobilisation, 1914","de");
  R(w1,1914,"T","Tanga · German reinforcements","inf","list","Tanga",
    "Railway reinforcements included two volunteer rifle companies. The 8th left its horses at Neu Moshi. The two reserve field companies joined the fighting on 4 November. This roster covers those reinforcements.",[["Battle of Tanga · German counterattack","https://en.wikipedia.org/wiki/Battle_of_Tanga"],field],[
      G("Volunteer rifle companies",["inf|list|7|7. Schützenkompanie","inf|list|8|8. Schützenkompanie · dismounted"]),
      G("Askari field companies",["inf|co|13|13. Feldkompanie","inf|co|4|4. Feldkompanie"])
    ],"4 November 1914","de");
  R(w1,1918,"6","6th King’s African Rifles · former German askaris","inf","list","East African garrisons",
    "The British raised two battalions of the 6th from former German soldiers. The 7th drew on the Zanzibar and Mafia constabularies. The garrison return places them on opposite sides of the old colonial frontier.",[kar,mobil],[
      G("British East Africa garrison",["inf|bn|1/6|1/6 King’s African Rifles"]),
      G("Occupied German East Africa",["inf|bn|2/6|2/6 King’s African Rifles","inf|bn|1/7|1/7 King’s African Rifles"])
    ],"Late 1918","british");
  R(inter,1921,"2","2nd King’s African Rifles · western garrisons","inf","bn","Tabora, Mwanza and Kigoma",
    "The battalion recruited in Nyasaland and served in Tanganyika. Each of the three garrisons held a company. The headquarters shared Tabora with one of them.",[league],[
      G("Battalion stations",["hq|list|HQ|Headquarters · Tabora","inf|co|T|Tabora company","inf|co|M|Mwanza company","inf|co|K|Kigoma company"])
    ],"1921–22 return");
  R(inter,1921,"6","6th King’s African Rifles · eastern garrisons","inf","bn","Dar es Salaam, Arusha and Iringa",
    "Two of the four companies shared the Dar es Salaam station with headquarters and the depot. One each served at Arusha and Iringa.",[league],[
      G("Dar es Salaam",["hq|list|HQ|Battalion headquarters","train|list|D|Depot","inf|co|1|First resident company","inf|co|2|Second resident company"]),
      G("Detachments",["inf|co|A|Arusha company","inf|co|I|Iringa company"])
    ],"1921–22 return");
  R(inter,1938,"KAR","Tanganyika · two peacetime battalions","inf","list","Tanganyika Territory",
    "The League entry lists the 1st and 6th battalions and gives an establishment of two rifle companies and a machine-gun section. The reserve arrangements extended to Nyasaland.",[["League of Nations · Tanganyika, p. 62","https://deriv.nls.uk/dcn23/1939/7130/193971305.23.pdf#page=68"]],[
      ...[1,6].map(n=>G(`${n===1?"1st":"6th"} King’s African Rifles`,["inf|co|A|Rifle company A","inf|co|B|Rifle company B","mg|list|MG|Machine-gun section"],"inf","bn",n))
    ],"1938 return");
  R(w2,1941,"22","Tanganyika units · 22nd East Africa Infantry Brigade","inf","brigade","East African campaign",
    "The Tanganyika battalion and its territory’s field ambulance served in the brigade alongside infantry from Kenya and Nyasaland.",[["British Military History · 11th African Division, February 1941","https://www.britishmilitaryhistory.co.uk/wp-content/uploads/sites/124/2020/01/11-African-Division-1940-41.pdf#page=4"]],[
      G("Tanganyika units",["inf|bn|1/6|1/6 King’s African Rifles","medical|co|1|1st Tanganyika Field Ambulance"]),
      G("Other brigade infantry",["inf|list|1/1|1/1 King’s African Rifles","inf|list|5|5th King’s African Rifles"])
    ],"23 February 1941");
  R(w2,1944,"11","Tanganyika battalions · Burma campaign","inf","division","11th East Africa Division",
    "The 26th and 36th Battalions served in different brigades. The name of the later Kalewa Barracks at Tabora commemorated the 26th Battalion’s service in Burma.",[transition,["British Military History · 11th East Africa Division, 1944–45","https://www.britishmilitaryhistory.co.uk/wp-content/uploads/sites/124/2024/04/11-E.A.-Division-1943-45-V2_1.pdf"]],[
      G("25th East Africa Infantry Brigade",["inf|bn|26|26th (Tanganyika Territory) Battalion, KAR"],"inf","brigade","25"),
      G("26th East Africa Infantry Brigade",["inf|bn|36|36th (Tanganyika Territory) Battalion, KAR"],"inf","brigade","26")
    ],"1944–45");
  R(post,1956,"KAR","Tanganyika stations · Colito and Kalewa","inf","list","Dar es Salaam and Tabora",
    "Colito Barracks opened in 1954. A training wing followed in 1956, the year of the new Kalewa Barracks at Tabora. The two battalions shown are the units associated with these stations at the transfer to national service.",[transition,rifles],[
      G("Colito Barracks",["inf|bn|6|6th King’s African Rifles","support|list|T|Infantry training wing"]),
      G("Kalewa Barracks",["inf|bn|26|26th King’s African Rifles"])
    ],"Stations established by 1956");
  R(army,1961,"TR","Tanganyika Rifles · independence","inf","reg","Dar es Salaam and Tabora",
    "The two KAR battalions in Tanganyika entered the new army under consecutive numbers. The 6th became the 1st Tanganyika Rifles and the 26th became the 2nd.",[transition,rifles],[
      G("Tanganyika Rifles",["inf|bn|1|1st Battalion · Colito Barracks","inf|bn|2|2nd Battalion · Kalewa Barracks"])
    ],"9 December 1961");
  R(army,1964,"TR","Tanganyika Rifles · January mutiny","inf","reg","Dar es Salaam and Tabora",
    "The mutiny began in the 1st Battalion and spread to the 2nd at Tabora. The government called in British troops. This was the final crisis of the old Tanganyika Rifles.",[transition,rifles],[
      G("Tanganyika battalions",["inf|bn|1|1st Battalion · Dar es Salaam","inf|bn|2|2nd Battalion · Tabora"])
    ],"January 1964","tanganyika");
  R(army,1965,"TPDF","Tanzania People’s Defence Force · first garrisons","inf","army","Tanzania",
    "Three mainland stations held infantry battalions by August. The Zanzibar force, estimated at about 1,000 men, was still integrating into the new organisation.",[tpdf,transition],[
      G("Mainland",["inf|bn|N|Nachingwea battalion","inf|bn|C|Colito battalion","inf|bn|T|Tabora battalion"]),
      G("Islands",["inf|list|Z|Zanzibar force"])
    ],"August 1965");
  R(army,1972,"TPDF","Army and armour holdings","army","army","Tanzania",
    "The IISS estimate gives 10,000 army personnel and four infantry battalions. Numbers mark positions in the count. The vehicle totals cover the national inventory and include equipment awaiting spares.",[tpdf],[
      G("Infantry",slots("inf","bn",4,"Infantry battalion")),
      G("Armoured equipment",["armor|list|59|20 Type 59 medium tanks","armor|list|62|14 Type 62 light tanks","mech|list|BTR|BTR-40 and BTR-152 carriers"],"armor")
    ]);
  R(late,1978,"202","202nd Brigade · Kagera frontier","inf","brigade","Tabora and northern Tanzania",
    "Brigadier Himid commanded the brigade from Tabora. Lieutenant Colonel Morris Singano’s understrength 3rd Battalion patrolled the frontier before the main invasion.",[kagera],[
      G("Forward troops",["inf|bn|3|3rd Battalion|Frontier reconnaissance and patrols"])
    ],"October 1978");
  R(late,1979,"20","20th Division · advance into Uganda","inf","division","Southern Uganda",
    "Major General David Musuguri commanded the 20th Division. The 201st Brigade took Lukaya before withdrawing under attack. It then fought alongside the 208th in the counterattack. The attached Ugandan exile battalion appears separately.",[tpdf,["Battle of Lukaya · brigade actions","https://en.wikipedia.org/wiki/Battle_of_Lukaya"]],[
      G("Tanzanian brigades at Lukaya",["inf|list|201|201st Brigade","inf|list|208|208th Brigade"]),
      G("Attached Ugandan force",["inf|list|KM|Kikosi Maalum battalion"])
    ],"10–11 March 1979");
  R(late,1979,"TF","Western Uganda · Mayunga’s task force","inf","list","Western Uganda",
    "Major General Silas Mayunga commanded two brigades on the western axis. His force operated with considerable independence from the 20th Division.",[tpdf,["Western Uganda campaign of 1979","https://en.wikipedia.org/wiki/Western_Uganda_campaign_of_1979"]],[
      G("Task force",["inf|list|206|206th Brigade","inf|list|M|Minziro Brigade"])
    ]);
  R(late,1984,"TPDF","Mainland army · divisions and infantry","inf","army","Tabora, Kibaha and Songea",
    "The survey describes three mainland division headquarters. Its narrative implies eight brigades while its table counts seven headquarters. The battalions appear as a separate national pool. The numbers distinguish positions in the table.",[dia,table],[
      G("Mainland division headquarters",["inf|list|20|20th Division · Tabora","inf|list|30|30th Division · Kibaha","inf|list|40|40th Division · Songea"]),
      G("Mainland infantry",slots("inf","bn",25,"Infantry battalion","About 550 personnel"))
    ]);
  R(late,1984,"CS","Mainland army · combat and support units","armor","list","Mainland Tanzania",
    "The survey gives estimated strengths of 500 for each tank regiment and 250 for the separate tank battalion. The small regiments open at battalion scale. The numbers distinguish positions in the national totals.",[table],[
      G("Armour",[...slots("armor","bn",2,"Tank regiment"),"armor|bn|B|Tank battalion"],"armor"),
      G("Artillery",slots("art","bn",7,"Field artillery regiment","About 400 personnel"),"art"),
      G("Air defence",slots("aa","bn",8,"Light anti-aircraft regiment","About 500 personnel"),"aa"),
      G("Engineers and signals",[...slots("pioneer","reg",2,"Field engineer regiment","About 1,200 personnel"),"signal|bn|S|Communications regiment"]),
      G("Services",slots("train","bn",8,"Service battalion"),"train")
    ]);
  R(late,1984,"10","Zanzibar and Pemba · island garrison","inf","division","Zanzibar and Pemba",
    "The survey reports that the island garrison and a mainland reinforcement formed the 10th Division. It lists three infantry battalions at about 600 personnel apiece and one brigade headquarters.",[dia,table],[
      G("Island garrison",["hq|list|B|Brigade headquarters",...slots("inf","bn",3,"Infantry battalion")]),
      G("Supporting troops",["art|bn|A|Artillery regiment","aa|bn|AD|Light anti-aircraft regiment","art|bn|FA|Field artillery regiment","train|bn|S|Service battalion"])
    ]);
  R(late,1992,"TPDF","Army establishment · postwar reorganisation","army","army","Tanzania",
    "The IISS return lists 45,000 personnel and three division headquarters. It counts six batteries in two anti-aircraft battalions. The chart divides the batteries evenly and uses numbers for unnamed units.",[tpdf],[
      G("Manoeuvre formations",[...slots("inf","list",8,"Infantry brigade"),"armor|list|T|Tank brigade"]),
      G("Artillery and anti-tank units",[...slots("art","bn",2,"Field artillery battalion"),...slots("mortar","bn",2,"Mortar battalion"),...slots("at","bn",2,"Anti-tank battalion")],"art"),
      G("Air defence",["aa|bn|1|Anti-aircraft battalion 1|Three batteries illustrated||3","aa|bn|2|Anti-aircraft battalion 2|Three batteries illustrated||3","aa|bn|SAM|Surface-to-air missile battalion|SA-3 and SA-6"],"aa"),
      G("Engineers",["pioneer|bn|E|Engineer regiment|Battalion strength"],"pioneer")
    ]);
  R(late,1995,"TZ","ECOMOG · Tanzania contingent","inf","list","Liberia",
    "The UN counted 747 Tanzanian personnel when the government announced its intention to withdraw. The report cites the cost of the deployment and delays in the peace process.",[["UN Secretary-General · S/1995/158, p. 5","https://documents.un.org/api/symbol/access?l=en&s=S%2F1995%2F158&t=pdf#page=5"]],[
      G("ECOMOG",["inf|list|TZ|Tanzanian contingent|747 personnel"])
    ]);
  R("transition",1958,"6","6th King’s African Rifles · A Company","inf","bn","Colito Barracks, Dar es Salaam",
    "John Butler Walden completed training in February and joined A Company at Colito. This company record follows a documented posting within the 6th Battalion.",
    [["John Butler Walden · Tanganyika service at Colito","https://www.taifatanzania.com/huyu-sasa-ndiye-aliyekuwa-brigedia-walden/"]],[
      G("Documented rifle company",["inf|co|A|A Company · 6th Battalion, King’s African Rifles"])
    ],"February 1958");
})();
