"use strict";
(()=>{
  const {R,G}=window.Century;
  const refs={
    riyadh: ["Saudipedia · Recovery of Riyadh","https://saudipedia.com/%D9%85%D8%B9%D8%B1%D9%83%D8%A9-%D8%A7%D8%B3%D8%AA%D8%B9%D8%A7%D8%AF%D8%A9-%D8%A7%D9%84%D8%B1%D9%8A%D8%A7%D8%B6"],
    coast: ["Imam Muhammad ibn Saud University · Saeed Jawdat and the Royal Guard","https://journals.imamu.edu.sa/index.php/jshs/article/download/2879/1897/32293#page=14"],
    army: ["Saudipedia · Royal Saudi Land Forces","https://saudipedia.com/en/royal-saudi-land-forces"],
    early: ["Sabq · Formation of the regular army","https://sabq.org/article/A-TnVF7"],
    guard: ["Saudipedia · Saudi Royal Guard Command","https://saudipedia.com/en/saudi-royal-guard-command"],
    palestine: ["Al Yaum · The regular expeditionary contingent in Palestine","https://www.alyaum.com/articles/18868/%D8%A7%D9%84%D9%85%D9%84%D9%83-%D8%B9%D8%A8%D8%AF-%D8%A7%D9%84%D8%B9%D8%B2%D9%8A%D8%B2-%D9%88%D8%A7%D9%84%D9%82%D8%B6%D9%8A%D8%A9-%D8%A7%D9%84%D9%81%D9%84%D8%B3%D8%B7%D9%8A%D9%86%D9%8A%D8%A9"],
    gaza: ["Palestinian Ministry of Local Government · Arab contingents in 1948","https://www.molg.pna.ps/uploads/userfiles/file/pdfs/%D8%A7%D9%84%D8%B9%D8%AF%D8%AF201.pdf#page=72"],
    field: ["UK National Archives · FCO 8/750, annual review 1966–67","https://agda.ae/en/archives/TNA/FCO/8/750"],
    syrian: ["Sabq · Saudi participation in the October War","https://sabq.org/article/-EFTe1G"],
    front: ["Library of Congress · Saudi Arabia, regional deployments","https://tile.loc.gov/storage-services/master/frd/frdcstdy/sa/saudiarabiacount00metz_0/saudiarabiacount00metz_0.pdf#page=276"],
    study: ["Library of Congress · Saudi Arabia, Royal Saudi Land Forces","https://tile.loc.gov/storage-services/master/frd/frdcstdy/sa/saudiarabiacount00metz_0/saudiarabiacount00metz_0.pdf#page=293"],
    posture: ["US government · Saudi Arabia country profile, July 1979","https://upload.wikimedia.org/wikipedia/commons/6/6d/Documents_from_the_U.S._Espionage_Den_-_v35_text.pdf#page=15"],
    order: ["Coalition ground order of battle · Liberation of Kuwait","https://en.wikipedia.org/wiki/Liberation_of_Kuwait_campaign_order_of_battle"],
    khafji: ["US Marine Corps History Division · Al-Khafji, blocking force","https://www.usmcu.edu/Portals/218/Khafji%20Battle%20Study.pdf#page=29"],
    guard91: ["US Marine Corps · Al-Khafji, order of battle","https://www.marines.mil/Portals/1/Publications/U.S.%20Marines%20in%20Battle%20Al-Khafji%20%20PCN%20106000400_5.pdf#page=4"],
    attack: ["US Marine Corps · Liberating Kuwait, Al-Khafji assault","https://www.govinfo.gov/content/pkg/GOVPUB-D214-PURL-gpo52758/pdf/GOVPUB-D214-PURL-gpo52758.pdf#page=139"],
    task: ["Cordesman and Wagner · Joint Forces Command East","https://csis-website-prod.s3.amazonaws.com/s3fs-public/160628_GW-3_Forces_Engaged_10-1-94.pdf#page=83"],
    air: ["Arabian Aerospace · No. 13 Squadron","https://www.timesaerospace.aero/sites/aerospace/times/files/magazines/2011/arabian-aerospace-vol-3-issue-1/content/arabian-aerospace-vol-3-issue-1.pdf#page=95"],
    shield: ["CSIS · The Challenge of Southern Gulf Alliances, Ar’ar and air operations","https://csis-website-prod.s3.amazonaws.com/s3fs-public/publication/001102_subsoutherngulf.pdf#page=39"],
    regional: ["CSIS · The Challenge of Southern Gulf Alliances, land forces","https://csis-website-prod.s3.amazonaws.com/s3fs-public/publication/001102_subsoutherngulf.pdf#page=36"]
  };

  const slots=(kind,level,count,title)=>[..."ABCDEF"].slice(0,count).map(t=>`${kind}|${level}|${t}|${title} ${t}`);
  R("unification",1902,"R","Riyadh expedition","inf","list","Al-Shuqayb to Masmak",
    "Abdulaziz divided his party twice on the approach to Riyadh. The first detachment guarded the camels and baggage. His brother Muhammad held the larger group outside the city walls.",[refs.riyadh],[
      G("Three parties",["inf|list|B|Baggage guard|About 23 men","inf|list|M|Muhammad ibn Abdulrahman’s party|33 men","inf|list|A|Abdulaziz’s entry party|Seven companions"])
    ],"January 1902");
  R("unification",1926,"Y","Hejaz garrisons","inf","list","Yanbu and Jeddah",
    "Orders dated 23 Shawwal 1344 and 20 Rabi II 1345 established the Yanbu detachment and Jeddah garrison. The Finance Agency supervised both.",[refs.coast],[
      G("Yanbu detachment",["art|list|A|Artillery section","mg|list|M|Machine gun section"]),
      G("Jeddah",["inf|list|J|Jeddah garrison"])
    ]);
  R("unification",1929,"MA","First regular army units","inf","army","Mecca",
    "The new military affairs directorate oversaw three regular branches. A contemporary fawj was roughly battalion strength. Four companies of about 112 men each formed the machine gun branch. Letters mark their positions in the count.",[refs.army,refs.early],[
      G("Regular arms",["inf|bn|F|Infantry fawj|Representative of the 659–962 man formations","art|list|A|Artillery arm"]),
      G("Machine gun branch",slots("mg","co",4,"Machine gun company")),
      G("Existing forces",["inf|list|J|Jihad Army|Settled communities","cav|list|I|Ikhwan Army|Bedouin contingents"])
    ]);
  R("kingdom",1937,"G","Hajj protection force","guards","list","Hejaz",
    "Saeed Jawdat’s army detachment guarded Abdulaziz during the pilgrimage season and his stay in the western region.",[refs.guard],[
      G("Royal escort",["guards|list|G|Saeed Jawdat’s detachment"])
    ]);
  R("kingdom",1940,"RG","Royal Guard · Murabba Palace","guards","list","Riyadh",
    "Jawdat’s force accompanied the king to Riyadh. It took over palace security from the city police and assumed responsibility for the defense of the capital.",[refs.guard],[
      G("Capital duty",["guards|list|RG|Royal Guard|Murabba Palace and Riyadh"])
    ]);
  R("kingdom",1948,"P","Palestine expedition · regular contingent","inf","list","El Arish, Rafah and Gaza",
    "The regular contingent assembled in Egypt before advancing through Rafah under Egyptian command. Published manpower totals vary. The company count follows Al Yaum’s account of the regular contingent, with letters for the unnamed infantry companies.",[refs.palestine,refs.gaza],[
      G("Rifle companies",slots("inf","co",6,"Infantry company")),
      G("Supporting arms",["mg|co|MG|Machine gun company","armor|co|AR|Armoured company"])
    ]);
  R("kingdom",1964,"RG","Royal Guard reorganization","guards","reg","Riyadh and Jeddah",
    "The 1964 reorganization drew two battalions from existing guard units and linked the force to the General Staff.",[refs.guard],[
      G("Guard infantry",["guards|bn|1|1st Infantry Battalion|Riyadh","guards|bn|2|2nd Infantry Battalion|Jeddah"]),
      G("Regimental services",["train|co|T|Transport and Maintenance Company","medical|list|M|Medical Department","hq|list|B|Band"])
    ]);
  R("modernization",1967,"FG","Field force brigade group","inf","brigade","Field Army",
    "The British annual review described four independent brigade groups of about 4,500 men each. This establishment shows one group. Letters distinguish its three infantry battalions.",[refs.field],[
      G("Combat battalions",[...slots("inf","bn",3,"Infantry battalion"),"art|bn|A|Artillery battalion"]),
      G("Companies and services",["mortar|co|M|Mortar company","at|co|AT|Antitank company|Recoilless weapons","recon|co|R|Reconnaissance company","pioneer|list|E|Engineers","signal|list|S|Signals","medical|list|H|Medical support","train|list|L|Logistics"])
    ]);
  R("modernization",1973,"KA","October War · Syrian front","mech","list","Golan Heights",
    "Saudi Arabia already had a brigade in Jordan from 1967. The Syrian deployment included elements of the King Abdulaziz Brigade and additional artillery, parachute and support troops.",[refs.front,refs.syrian],[
      G("Formation elements",["mech|list|KA|King Abdulaziz Brigade contingent","art|bn|A|Artillery fawj","airborne|bn|P|Parachute fawj"]),
      G("Separate elements",["inf|co|R|Rifle company","signal|co|S|Signal company","mortar|co|M|Mortar company","train|co|W|Unit maintenance company","train|list|AR|Armoured maintenance platoon"])
    ],"October 1973");
  R("modernization",1979,"LF","Regular army and National Guard","inf","army","Saudi Arabia",
    "A July 1979 profile counted six regular brigades and eight battalions separately. Letters distinguish repeated battalion types. The source counted the National Guard separately from the army.",[refs.posture],[
      G("Brigade totals",["inf|list|I|Three infantry brigades","mech|list|M|One mechanized brigade","armor|list|T|Two armoured brigades"]),
      G("Separate battalions",["guards|bn|RG|Royal Guard battalion",...slots("airborne","bn",2,"Airborne battalion"),...slots("armor","bn",2,"Light armoured battalion"),"inf|bn|SF|Special Forces battalion",...slots("art","bn",2,"Field artillery battalion")]),
      G("Air defense and guard",["aa|list|AA|18 air defense artillery batteries","aa|list|H|10 Hawk missile batteries","guards|list|NG|National Guard|45 battalion-size units"])
    ],"July 1979");
  R("gulf-war",1990,"DS","Desert Shield · Saudi deployment","inf","army","Kuwaiti, Iraqi and Yemeni borders",
    "The Library of Congress study records the army’s December dispositions before the coalition offensive. The airborne brigade remained in reserve.",[refs.study],[
      G("Kuwait frontier",["armor|list|AR|Two armoured brigades","mech|list|M|Two mechanized brigades"]),
      G("Other commitments",["mech|list|W|Mechanized brigade|Western Iraq frontier","mech|list|S|Mechanized brigade|Yemen frontier","guards|list|RG|Royal Guard Regiment|Riyadh","airborne|list|AB|Airborne Brigade|Reserve"])
    ],"December 1990");
  R("gulf-war",1991,"13","No. 13 Squadron · Gulf interception","airforce","list","Persian Gulf",
    "Captain Ayedh Al-Shamrani shot down two Iraqi Mirage F1s in the course of a single interception.",[refs.air,refs.shield],[
      G("Royal Saudi Air Force",["airforce|list|13|No. 13 Squadron|F-15C Eagle"])
    ],"24 January 1991");
  R("gulf-war",1991,"2","2nd National Guard Brigade · Al-Khafji","motor","brigade","Al-Khafji",
    "The 5th Battalion screened the road north of the town with Saudi army tank support. Lieutenant Colonel Hamid Matar led the 7th Battalion’s attack with two Qatari tank companies in support.",[refs.khafji,refs.guard91,refs.attack],[
      G("Blocking force",["motor|bn|5|5th National Guard Battalion","armor|co|8|Tank company from the 8th Brigade|M60 Patton"]),
      G("Guard assault elements",["motor|bn|7|7th National Guard Battalion","motor|bn|8|8th National Guard Battalion"])
    ],"30–31 January 1991");
  R("gulf-war",1991,"E","Joint Forces Command East","mech","list","Saudi–Kuwaiti border to the Gulf",
    "Saudi formations provided the core of three multinational task forces. These are the Saudi elements in the coalition ground offensive.",[refs.task],[
      G("Task force assignments",["mech|list|10|10th Mechanized Infantry Brigade|Omar","mech|list|8|8th Mechanized Brigade|Othman","motor|list|2|2nd National Guard Brigade|Abu Bakr"])
    ],"February 1991");
  R("gulf-war",1991,"N","Joint Forces Command North","mech","list","Northern Saudi Arabia to Kuwait",
    "The Saudi brigades operated alongside Kuwaiti formations in two task forces. Joint command retained aviation and artillery.",[refs.order],[
      G("Task forces",["mech|list|20|20th Mechanized Brigade|Muthannah","armor|list|4|4th Armoured Brigade|Saad"]),
      G("Saudi command troops",["air|list|1|1st Aviation Battalion","art|bn|15|15th Field Artillery Battalion"])
    ],"24–28 February 1991");
  R("gulf-war",1991,"AR","Joint Forward Forces Command Ar’ar","guards","list","Ar’ar",
    "Two Saudi Guard battalions and an army airborne battalion screened the border alongside a Pakistani armoured brigade under the northern command. Letters distinguish the Guard units.",[refs.shield],[
      G("Saudi screening force",[...slots("guards","bn",2,"National Guard battalion"),"airborne|bn|AB|Army airborne battalion"])
    ],"February 1991");
  const armor=(n,station,equipment)=>R("postwar",1992,n,`${n}th Armoured Brigade`,"armor","brigade",station,
    `${equipment} The Library of Congress establishment lists three tank battalions, one mechanized battalion and a support battalion. Letters distinguish the three tank units.`,[refs.study],[
      G("Brigade battalions",[...slots("armor","bn",3,"Tank battalion"),"mech|bn|M|Mechanized infantry battalion","train|bn|S|Support battalion"])
    ]);
  armor(4,"Tabuk","The first Saudi armoured brigade followed French practice and used AMX-30 tanks and AMX-10P carriers.");
  armor(8,"Khamis Mushayt","US assistance shaped the brigade’s formation in the late 1970s. Its principal equipment included M60A3 tanks and M113 carriers.");
  R("postwar",1992,"AB","Airborne Brigade","airborne","brigade","Saudi Arabia",
    "The army’s airborne reserve combined two parachute battalions and three special forces companies. Letters reflect the establishment count.",[refs.study],[
      G("Parachute battalions",slots("airborne","bn",2,"Parachute battalion")),
      G("Special Forces",slots("airborne","co",3,"Special Forces company"))
    ]);
  R("postwar",1992,"RG","Royal Guard Regiment","guards","reg","Riyadh",
    "The royal protection force answered directly to the king and maintained its own communications network. Letters distinguish its three light infantry battalions.",[refs.study],[
      G("Guard infantry",slots("guards","bn",3,"Light infantry battalion"))
    ]);
  R("postwar",2000,"LF","Land forces at the turn of the century","inf","army","Saudi Arabia",
    "The CSIS survey counted nine active army brigades and reported a separate National Guard equipped primarily with wheeled armoured vehicles.",[refs.regional],[
      G("Regular formations",["armor|list|AR|Three armoured brigades|M1A2 Abrams and M60A3 tanks","mech|list|M|Five mechanized brigades|M2 Bradley and M113 carriers","airborne|list|AB|One airborne brigade"]),
      G("Supporting arms",["art|list|SP|Self-propelled artillery|M109 and GCT","art|list|ML|Rocket artillery|ASTROS II","air|list|AH|Army attack helicopters|AH-64"])
    ],"November 2000");
})();
