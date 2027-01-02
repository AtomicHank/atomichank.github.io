"use strict";
(()=>{
  const {R,G}=window.Century;
  const early="first-republic", pre="insular", cw="commonwealth", war="world-war-ii", post="republic";
  const ord=n=>n+((n%100>=11&&n%100<=13)?"th":({1:"st",2:"nd",3:"rd"}[n%10]||"th"));
  const scouts=["U.S. Army History · From Native Guides to Commonwealth Defenders","https://www.lineofdeparture.army.mil/Portals/144/PDF/Journals/Army-History/Native-Guides-UA2.pdf#page=3"];
  const phil=["U.S. Philippine Division · activation and July 1941 return","https://en.wikipedia.org/wiki/Philippine_Division_(United_States)"];
  const korea=["National Historical Commission of the Philippines · PEFTOK","https://philhistoricsites.nhcp.gov.ph/registry_database/philippine-expeditionary-force-to-korea-peftok/"];
  const guerrillas=["USAFIP–North Luzon · organization","https://en.wikipedia.org/wiki/United_States_Army_Forces_in_the_Philippines_%E2%80%93_Northern_Luzon"];
  const bessang=["U.S. Army Combat Studies Institute · Bessang Pass","https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/the-competitive-advantage-lsco-volume-8.pdf#page=163"];
  const source=n=>[[ord(n)+" Division · organization and campaign history","https://en.wikipedia.org/wiki/"+ord(n)+"_Division_(Philippines)"]];
  const line=n=>"inf|reg|"+n+"|"+ord(n)+" Infantry Regiment";
  const art=n=>"art|reg|"+n+"|"+ord(n)+" Field Artillery Regiment";
  const infantry=ns=>G("Infantry regiments",ns.map(line));
  const support=n=>G("Division troops",[
    "hq|co|HQ|Division Headquarters Company","pioneer|bn|"+n+"|"+ord(n)+" Engineer Battalion",
    "medical|bn|"+n+"|"+ord(n)+" Medical Battalion","signal|co|"+n+"|"+ord(n)+" Signal Company",
    "train|co|QM|"+ord(n)+" Quartermaster Company|Motorized","train|co|Tr|"+ord(n)+" Quartermaster Transport Company|Trucks"
  ],"command");

  R(early,1898,"AR","Revolutionary Army · provincial battalions","inf","army","Luzon, Mindoro and Marinduque",
    "Emilio Aguinaldo’s July decree established a regular organization before the formal inauguration of the First Republic. The authorized company had 110 officers and men. The size of a battalion varied with the population available to each province.",
    [["Philippine Revolutionary Army · organization and provincial strengths","https://en.wikipedia.org/wiki/Philippine_Revolutionary_Army"]],[
    G("Six-company battalions",["inf|bn|CV|Cavite battalion|Six companies||6","inf|bn|MN|Manila battalion|Six companies||6"]),
    G("Four-company battalions",["inf|bn|MO|Morong battalion|Four companies||4","inf|bn|BA|Bataan battalion|Four companies||4","inf|bn|NE|Nueva Ecija battalion|Four companies||4"]),
    G("Smaller provincial forces",["inf|bn|MI|Mindoro battalion|Two companies||2","inf|co|MQ|Marinduque company|One independent company"])
  ],"30 July 1898 · provincial establishments");

  R(early,1899,"TP","Tirad Pass · presidential rear guard","inf","list","Ilocos Sur",
    "Brigadier General Gregorio del Pilar led a hand-picked detachment of about 60 men covering Aguinaldo’s withdrawal north. Their reduced strength appears separately from the provincial establishment.",
    [["Battle of Tirad Pass · rear guard","https://en.wikipedia.org/wiki/Battle_of_Tirad_Pass"]],[
    G("Del Pilar’s detachment",["guards|list|RG|Presidential rear guard|About 60 men"])
  ],"2 December 1899");

  R(early,1900,"MA","Pulang Lupa · Máximo Abad’s force","inf","list","Marinduque",
    "Colonel Máximo Abad combined regular soldiers with local bolomen against the detachment of Captain Devereux Shields. Sources differ widely on the number present.",
    [["Battle of Pulang Lupa · Marinduque","https://en.wikipedia.org/wiki/Battle_of_Pulang_Lupa"]],[
    G("Filipino forces",["inf|list|R|Abad’s regular soldiers|Rifles and bolos","inf|list|B|Local bolomen|Irregular contingent"])
  ],"13 September 1900");

  R(pre,1905,"PS","Philippine Scouts · battalion expansion","inf","list","United States Army · Philippine Department",
    "The U.S. Army grouped locally recruited Scouts into new battalions. Five of these units organized in February and the 8th followed later in the year. This list covers the 1905 additions.",[scouts],[
    G("New Scout battalions",[2,3,4,5,7,8].map(n=>"inf|bn|"+n+"|"+ord(n)+" Battalion, Philippine Scouts"))
  ],"1905");

  R(pre,1918,2,"2nd Philippine Infantry (Provisional)","inf","reg","United States Army · Philippine Scouts",
    "Three existing Scout battalions and four separately identified companies supplied the provisional regiment. Its personnel later formed the basis of the 57th Infantry (Philippine Scouts).",
    [scouts,["57th Infantry · lineage of the 2nd Philippine Infantry","https://en.wikipedia.org/wiki/57th_Infantry_Regiment_(United_States)"]],[
    G("Contributing battalions",[4,10,15].map(n=>"inf|bn|"+n+"|"+ord(n)+" Battalion, Philippine Scouts")),
    G("Additional companies",[72,73,74,75].map(n=>"inf|co|"+n+"|"+ord(n)+" Company, Philippine Scouts"))
  ],"5 April 1918");

  R(pre,1922,"PD","Philippine Division · activation","inf","division","Fort William McKinley · United States Army",
    "The U.S. Army activated the division around the 23rd Infantry Brigade. Philippine Scout units served alongside the U.S. 31st Infantry. The 24th Infantry Brigade began with a headquarters.",[phil,scouts],[
    G("23rd Infantry Brigade",["inf|reg|45|45th Infantry (Philippine Scouts)","inf|reg|57|57th Infantry (Philippine Scouts)"],"inf","brigade",23),
    G("Additional infantry",["inf|reg|31|31st Infantry (U.S. Army)","hq|co|24|24th Infantry Brigade Headquarters Company"]),
    G("Division troops",["art|bn|1|1st Battalion, 24th Field Artillery","pioneer|bn|1|1st Battalion, 14th Engineers","train|co|12|12th Motorcycle Company","train|list|QM|Philippine Division Quartermaster Train"],"command")
  ],"10 April 1922");

  R(pre,1927,26,"26th Cavalry · Philippine Scouts","cav","reg","Fort Stotsenburg and Nichols Field",
    "The 26th Cavalry formed in 1922 from Scout infantry and artillery personnel. In December 1927 it adopted a three-squadron organization. F Troop served separately at Nichols Field.",
    [["26th Cavalry · organization in the Philippines","https://en.wikipedia.org/wiki/26th_Cavalry_Regiment_(Philippine_Scouts)"]],[
    G("Mounted squadrons",[1,2,3].map(n=>"cav|bn|"+n+"|"+ord(n)+" Squadron, 26th Cavalry"),"cav"),
    G("Regimental elements",["hq|co|HQ|Headquarters Troop","mg|co|MG|Machine Gun Troop","cav|list|F|Troop F|Nichols Field · included in squadron establishment"],"cav")
  ],"1 December 1927");

  R(cw,1941,"PD","Philippine Scouts · Philippine Division","inf","division","Luzon · United States Army",
    "The July return distinguishes Philippine Scouts in U.S. service from the Commonwealth’s own mobilizing divisions. This selection follows the Scout formations and excludes the later assignment of the U.S. 31st Infantry.",[phil,scouts],[
    G("23rd Infantry Brigade",["inf|reg|45|45th Infantry (Philippine Scouts)","inf|reg|57|57th Infantry (Philippine Scouts)"],"inf","brigade",23),
    G("Infantry and artillery",["inf|bn|1|1st Battalion, 43rd Infantry","art|reg|23|23rd Field Artillery|2.95-inch mountain guns","art|reg|24|24th Field Artillery|75 mm M1917"]),
    G("Divisional services",["pioneer|reg|14|14th Engineers","medical|reg|12|12th Medical Regiment","train|reg|12|12th Quartermaster Regiment","signal|co|12|12th Signal Company","guards|co|MP|12th Military Police Company","train|co|OD|12th Ordnance Company","medical|co|V|4th Veterinary Company"],"command")
  ],"July 1941","us");

  [
    [11,"Lingayen Gulf approaches","William E. Brougher’s division deployed south of Lingayen Gulf after mobilization in September."],
    [21,"Central Luzon","Mateo Capinpin’s division fought delaying actions in the Central Luzon plain before the withdrawal to Bataan."],
    [31,"Zambales","Clifford Bluemel’s division trained in Zambales after its November activation."],
    [41,"Southern Luzon","Vicente Lim commanded the division, which mobilized in August and later defended Bataan."],
    [51,"Bicol Peninsula and southern Luzon","Albert Jones’s division initially covered eastern southern Luzon. Heavy losses later forced a reorganization in Bataan."]
  ].forEach(([n,area,note])=>{
    R(cw,1941,n,ord(n)+" Division · Philippine Army","inf","division",area,
      note+" The mobilization table includes divisional services even where equipment and manpower fell short.",source(n),[
      infantry([n,n+1,n+2]),G("Artillery",[art(n)],"art"),support(n)
    ],"1941 · mobilization");
  });

  R(war,1942,71,"71st Division · Luzon contingent","inf","division","Bataan",
    "The division mobilized on Negros and transferred troops to Luzon. This field roster covers units sent north and excludes the provisional formations that remained on Negros.",source(71),[
    infantry([71,72]),G("Fire support and reconnaissance",[art(71),"recon|bn|71|71st Reconnaissance Battalion"],"art"),support(71)
  ],"January 1942");

  R(war,1942,91,"91st Division · Bataan force","inf","division","Bataan",
    "Luther Stevens commanded the Bataan formation. The 93rd Infantry served separately in Mindanao, so only the two regiments at Bataan appear in the division’s line.",source(91),[
    infantry([91,92]),G("Artillery",[art(91)],"art"),support(91)
  ],"January 1942");

  R(war,1942,101,"101st Division · Mindanao","inf","division","Mindanao",
    "Alongside the original three infantry regiments the division fielded the provisional 104th with two battalions. The first battalion of the 102nd went to the Zamboanga sector.",source(101),[
    G("Infantry",[line(101),line(102),line(103),"inf|reg|104|104th Provisional Infantry Regiment|Two battalions|2"]),
    G("Artillery and reconnaissance",[art(101),"recon|co|101|101st Reconnaissance Company"],"art"),support(101),
    G("Additional services",["train|co|SV|101st Service Troops Company","train|co|SS|101st Special Service Troops Company","train|co|OD|101st Ordnance Company"],"train")
  ],"January 1942");

  R(war,1942,81,"81st Division · Cebu Brigade","inf","brigade","Cebu",
    "The Cebu force retained two battalions and a provisional battalion of the 82nd Infantry, plus the 83rd Infantry. The 82nd’s 2nd Battalion had gone to Mindanao.",source(81),[
    G("82nd Infantry Regiment",["inf|bn|1|1st Battalion","inf|bn|3|3rd Battalion","inf|bn|P|Provisional Battalion"],"inf","reg",82),
    G("83rd Infantry Regiment",["hq|bn|HQ|Headquarters Battalion","inf|bn|1|1st Battalion","inf|bn|2|2nd Battalion","inf|bn|3|3rd Battalion"],"inf","reg",83)
  ],"January–May 1942");

  R(war,1942,61,"61st Division · Panay Force","inf","division","Panay",
    "After transfers to Mindanao the force on Panay relied on the 63rd Infantry and two new provisional regiments. The divisional support units remained on the island.",source(61),[
    G("Panay infantry",[line(63),"inf|reg|64|64th Provisional Infantry Regiment","inf|reg|65|65th Provisional Infantry Regiment"]),support(61)
  ],"March–May 1942");

  R(war,1945,"NL","USAFIP · Northern Luzon","inf","division","Northern Luzon",
    "Russell Volckmann’s guerrilla command had grown to roughly 20,000 personnel by 1945. The five regiments drew on different areas of northern Luzon.",[guerrillas,bessang],[
    G("Regional infantry",[line(11)+"|Cagayan Valley",line(14)+"|Nueva Vizcaya",line(15)+"|Ilocos Norte",line(66)+"|Baguio and southern Mountain Province",line(121)+"|Ilocos Sur and La Union"]),
    G("Supporting battalions",["art|bn|FA|Field Artillery Battalion","pioneer|bn|E|Engineer Combat Battalion","guards|bn|MP|Military Police Battalion","train|bn|QM|Quartermaster Battalion","train|bn|RC|Replacement and Casualty Battalion"],"command")
  ],"1945 liberation campaign");

  R(war,1945,"BP","Bessang Pass · renewed attack","inf","list","Route 4 · Ilocos Sur",
    "The 121st Infantry returned to the attack with the 15th Infantry and elements of the 66th. The latter contributed only part of its strength.",[bessang,guerrillas],[
    G("Volckmann’s force",[line(121),line(15),"inf|list|66|Elements of the 66th Infantry Regiment"])
  ],"1 June 1945");

  R(post,1950,"PK","Philippine Expeditionary Force to Korea","inf","list","Korea · United Nations Command",
    "Five battalion combat teams rotated through Korea. The first group landed at Pusan on 19 September 1950 and the last returned in May 1955. The entries span successive tours.",[korea],[
    G("Successive contingents",[10,20,19,14,2].map(n=>"inf|bn|"+n+"|"+ord(n)+" Battalion Combat Team"))
  ],"September 1950–May 1955");

  R(post,1951,10,"10th Battalion Combat Team · Yultong","inf","bn","Yultong, Korea",
    "Colonel Dionisio Ojeda commanded the battalion. The unit still known as Tank Company fought in a heavy-weapons role. Captain Conrado Yap led it in support of Baker Company.",
    [korea,["Battle of Yultong · company actions","https://en.wikipedia.org/wiki/Battle_of_Yultong"]],[
    G("Companies identified in the account",["inf|co|B|Baker Company|Lieutenant José Artiaga Jr.","inf|co|C|Charlie Company|Reserve position","mg|co|HW|Heavy Weapons Company|Former Tank Company · Captain Conrado Yap"])
  ],"22–23 April 1951");

  R(post,1966,"CV","Philippine Civic Action Group · Vietnam","pioneer","list","South Vietnam",
    "The roughly 2,000-person group centered on an engineer construction battalion. Its security battalion protected the work. Five civilian assistance teams served with headquarters.",
    [["U.S. Army · Allied Participation in Vietnam, Philippine contingent","https://history.army.mil/portals/143/Images/Publications/catalog/90-5-1.pdf#page=90"],["Joint Chiefs of Staff · Vietnam, 1960–1968","https://www.jcs.mil/Portals/36/Documents/History/Vietnam/Vietnam_1960-1968_P002.pdf#page=456"]],[
    G("Headquarters",["hq|co|HQ|Headquarters Company|Five civic action teams","train|co|SV|Headquarters Service Company"],"command"),
    G("Construction and security",["pioneer|bn|E|Engineer Construction Battalion","inf|bn|S|Security Battalion","medical|list|M|Medical teams"],"pioneer")
  ],"1966");

  const corps=["Philippine Marine Corps · official chronology","https://www.marinecorps.mil.ph/history"];
  const seventies=["AFP Museum archive · Philippine Army in the 1970s","https://www.oocities.org/afpmuseum/history/history_chapter05.htm"];
  R(post,1971,"PA","Army deployments · Isabela","inf","list","Isabela, Luzon",
    "The Army sent three infantry battalions into Isabela in response to reports of New People’s Army activity. The account identifies units that operated in the province without assigning them to a single brigade.",[seventies],[
    G("Infantry battalions",[4,5,20].map(n=>"inf|bn|"+n+"|"+ord(n)+" Infantry Battalion"))
  ],"November 1971");

  R(post,1974,4,"4th Infantry Division · Battle of Jolo","inf","division","Jolo, Sulu",
    "The division commander directed operations from the brigade headquarters during the fighting in Jolo. This selection covers the local headquarters and an infantry battalion identified in accounts of the battle.",
    [seventies,["Al-Jāmi‘ah · Tausug accounts of the Battle of Jolo","https://aljamiah.or.id/ajis/article/download/62101/900/0#page=11"]],[
    G("Selected Army units",["hq|list|1/4|Headquarters, 1st Brigade, 4th Infantry Division","inf|bn|14|14th Infantry Battalion"])
  ],"February 1974");

  R(post,1984,3,"3rd Marine Brigade · Davao","marine","brigade","Tugbok district, Davao City",
    "The Marine Corps records the 2nd Landing Team under the 3rd Brigade in the Tugbok action. The brigade began local civil affairs work that same year.",[corps],[
    G("Landing team",["marine|bn|2|2nd Marine Battalion Landing Team"],"marine")
  ],"3 July 1984");

  R(post,1990,"PA","Philippine Army · force structure","command","army","Fort Bonifacio, Manila",
    "The Army reorganized four light infantry divisions into eight in the late 1980s. Seven divisions had three brigades each and one had two. Operational control generally rested with the area commands.",
    [["Library of Congress · Philippines, a country study","https://tile.loc.gov/storage-services/master/frd/frdcstdy/ph/philippinescount00dola_0/philippinescount00dola_0.pdf#page=313"]],[
    G("Divisions by region",["inf|list|LU|Luzon · three light infantry divisions","inf|list|VI|Visayas · two light infantry divisions","inf|list|MI|Mindanao · three light infantry divisions"]),
    G("Army support formations",["armor|list|LA|Light Armored Brigade","art|list|FA|Eight artillery battalions","pioneer|list|EN|Three engineer brigades","pioneer|bn|CB|Construction Battalion","train|list|SS|Service Support Brigade","signal|list|SG|Signal Group","command|list|IS|Intelligence and Security Group","command|bn|CM|Civil-Military Operations Battalion"],"command")
  ],"1990");

  R(post,1991,6,"6th Infantry Division · Task Force Kutawato","inf","division","Cotabato, Mindanao",
    "The 2nd Marine Battalion Landing Team flew to Awang Airport to reinforce the division’s task force after a rise in kidnappings. Its assignment was temporary.",[corps],[
    G("Marine attachment",["marine|bn|2|2nd Marine Battalion Landing Team"],"marine")
  ],"April 1991");

  R(post,1995,"MC","Philippine Marine Corps · reorganization","marine","list","Philippine Navy",
    "The Philippine Marines took the title Philippine Marine Corps on 7 November. The service history records ten landing teams and lists the regular and reserve brigades separately.",[corps],[
    G("Brigades and landing teams",["marine|list|1|1st Marine Brigade","marine|list|2|2nd Marine Brigade","marine|list|3|3rd Marine Brigade","marine|list|4|4th Marine Brigade · Reserve","marine|list|LT|Ten Marine Battalion Landing Teams"],"marine"),
    G("Headquarters and support",["hq|bn|HQ|Headquarters Battalion","recon|bn|RC|Reconnaissance Battalion","command|list|CS|Combat Support Brigade","command|list|TR|Marine Training Center","guards|list|SE|Marine Security Escort Group"],"command")
  ],"November 1995");

  R(post,2000,1,"1st Marine Brigade · Kauswagan","marine","brigade","Kauswagan, Lanao del Norte",
    "The Marine Corps identifies the 34th Company and 4th Landing Team in its account of the fighting at the town hall. Only elements of the units took part.",[corps],[
    G("Participating elements",["marine|co|34|34th Marine Company","marine|bn|4|4th Marine Battalion Landing Team"],"marine")
  ],"16–17 March 2000");

  R(post,2000,"TV","Operation Terminal Velocity","command","list","Camp Abubakar, Mindanao",
    "The 6th Division approached from the south and the 4th from the west. The 1st Division formed the reserve. Two Marine brigades and air force aircraft supported the operation.",
    [["Battle of Camp Abubakar · July offensive","https://en.wikipedia.org/wiki/Battle_of_Camp_Abubakar"]],[
    G("Army formations",["inf|list|6|6th Infantry Division|Southern approach","inf|list|4|4th Infantry Division|Western approach","inf|list|1|1st Infantry Division|Reserve"]),
    G("Joint support",["marine|list|MC|Two Philippine Marine Corps brigades","air|list|AF|Air support|OV-10 and F-5 aircraft"],"command")
  ],"1–9 July 2000");

  R("commonwealth",1938,"PA","Commonwealth Army · reserve training districts","army","army","Philippines",
    "The defence plan called for each of ten military districts to train the equivalent of one tactical division in roughly three years. The first two classes had sent 36,601 men to the reserve. Another 33,247 trained during 1938. District numbers identify training commands.",
    [["Philippine presidential report · 1938, defence and training","https://www.govinfo.gov/content/pkg/SERIALSET-10477_00_00-002-0545-0000/pdf/SERIALSET-10477_00_00-002-0545-0000.pdf#page=16"],
     ["Philippine presidential report · 1938, manoeuvres and constabulary, pp. 11–12","https://www.govinfo.gov/content/pkg/SERIALSET-10477_00_00/pdf/SERIALSET-10477_00_00.pdf#page=19"]],[
      G("Military districts",[
        "command|list|1|Military District 1|Reserve training district.",
        "command|list|2|Military District 2|Trainees joined the US–Philippine manoeuvres in Pampanga.",
        "command|list|3|Military District 3|Trainees joined the US–Philippine manoeuvres in Pampanga.",
        "command|list|4|Military District 4|Trainees joined the US–Philippine manoeuvres in Pampanga.",
        "command|list|5|Military District 5|Reserve training district.",
        "command|list|6|Military District 6|Reserve training district.",
        "command|list|7|Military District 7|Reserve training district.",
        "command|list|8|Military District 8|Reserve training district.",
        "command|list|9|Military District 9|Reserve training district.",
        "command|list|10|Military District 10|Reserve training district."
      ],"command"),
      G("Regular and specialist training",[
        "inf|list|1|First Regular Division · Rizal manoeuvres",
        "art|list|FW|Coast artillery instruction · Fort Wint",
        "air|list|ZF|Primary training school · Zablan Field, Camp Murphy",
        "air|list|CF|Army Air Corps tactical unit · planned at Clark Field",
        "air|list|21|Philippine Army · 21 aircraft at year-end"
      ]),
      G("Philippine Constabulary · detached from the army on 23 June",[
        {"kind":"police","level":"co","short":"PC","title":"Constabulary establishment","roll":[["Officers",350,"officer"],["Other ranks",4500,"crew",10]],"note":"The year-end authorisation provided for 4,850 personnel in a separate national police force.","companyRoll":false}
      ],"police")
    ]);
})();
