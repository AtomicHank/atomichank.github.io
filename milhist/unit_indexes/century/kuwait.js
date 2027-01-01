"use strict";
(()=>{
  const {R,G}=window.Century;
  const refs={
    jahra: ["Kuwait News Agency · Battle of Jahra","https://www.kuna.net.kw/en/News?newsId=2645915"],
    army: ["US Army Military Review · A History of the Kuwaiti Armed Forces","https://cgsc.contentdm.oclc.org/digital/api/collection/p124201coll1/id/192/download#page=70"],
    history: ["Athol Yates and Cliff Lord · The Military and Police Forces of the Gulf States, vol. 4, diagrams 6–7","https://www.helion.co.uk/military-history-books/the-military-and-police-forces-of-the-gulf-states-volume-4-bahrain-kuwait-qatar-1921-1980.php"],
    force: ["Kuwait Force and Frontier Force · Archive study","https://files.core.ac.uk/download/pdf/20486368.pdf#page=154"],
    egypt: ["Al-Anba · Kuwaiti veteran’s account of Yarmouk rotations","https://www.alanba.com.kw/ar/kuwait-news/421681/10"],
    syria: ["Diplomat · Kuwait’s participation in the October War","https://diplomatmagazineegypt.com/wp-content/uploads/2024/11/No328.pdf#page=85"],
    armor: ["ARMOR · The Battle of the Bridges, September–October 1995","https://d34w7g4gy10iej.cloudfront.net/pubs/pdf_33790.pdf#page=28"],
    joint: ["US Special Operations Command · Desert Shield and Desert Storm","https://irp.fas.org/agency/dod/socom/2007history.pdf#page=47"],
    gulf: ["Cordesman and Wagner · The Gulf War, Kuwaiti forces","https://csis-website-prod.s3.amazonaws.com/s3fs-public/160628_GW-3_Forces_Engaged_10-1-94.pdf#page=107"],
    oob: ["Liberation of Kuwait campaign · Coalition order of battle","https://en.wikipedia.org/wiki/Liberation_of_Kuwait_campaign_order_of_battle"],
    hornets: ["Air Force Magazine · Gulf air forces, October 1995","https://www.airandspaceforces.com/app/uploads/1995/10/1095_Oct1995.pdf#page=48"],
    hornet: ["Joe Baugher · Hornets for Kuwait","https://www.aircraftinformation.info/JB_AIF/navy_fighters/f18_15.html"],
    late: ["CSIS · The Challenge of Southern Gulf Alliances, pp. 42–44","https://csis-website-prod.s3.amazonaws.com/s3fs-public/publication/001102_subsoutherngulf.pdf#page=48"]
  };

  const slots=(kind,level,count,name)=>[..."ABCDEF"].slice(0,count).map(s=>`${kind}|${level}|${s}|${name} ${s}`);
  R("early",1920,"J","Defense of the Red Palace","inf","list","Al Jahra",
    "Sheikh Salem Al-Mubarak led the defense. Kuwait News Agency puts the number of Kuwaiti fighters at about 1,500 and describes reinforcements arriving by sea.",[refs.jahra],[
      G("Jahra",["inf|list|RP|Red Palace defenders","navy|list|J|Relief boats|Fighters, food and ammunition"])
    ],"10 October 1920");
  R("early",1953,"KF","Kuwait Force becomes the army","inf","army","Kuwait and the northern frontier",
    "The Kuwait Force adopted the army title in the winter of 1952–53. A mobile frontier force watched the desert and border with Iraq. The air arm began with light aircraft and helicopters.",[refs.force,refs.army,refs.history],[
      G("Early services",["recon|list|FF|Frontier Force|Motor patrols","airforce|list|AF|Kuwait air arm"])
    ]);
  R("early",1960,"KA","Kuwait Army · April establishment","inf","army","Kuwait",
    "The army still organized its combat units by company, squadron and battery. The letters distinguish the units counted in diagram 6 of Yates and Lord. They do not give official designations.",[refs.history],[
      G("Infantry",[...slots("inf","co",5,"Rifle Company"),"mg|co|MG|Medium Machine Gun Company"]),
      G("Armour and reconnaissance",[...slots("recon","co",3,"Armoured Car Squadron"),"recon|list|S|Armoured Scout Troop","armor|co|T|Armoured Squadron"]),
      G("Supporting weapons",["art|co|FA|Field Artillery Battery","at|co|AT|Antitank Squadron"])
    ],"April 1960");
  R("independence",1967,"Y","Yarmouk Brigade · Egyptian front","inf","brigade","Suez Canal",
    "Following the June war, Kuwait kept one rotating battalion on the front in Egypt. Brigade headquarters coordinated reliefs from Kuwait at three-month intervals.",[refs.egypt,refs.syria],[
      G("Yarmouk contingent",["hq|list|Y|Brigade headquarters|Kuwait","inf|bn|Y|Rotating infantry battalion|El Ferdan sector"])
    ]);
  const mixed=(n,support)=>R("independence",1970,n,`${n}th Mixed Brigade Group`,"inf","brigade","Kuwait",
    "The 1970 organization paired an armoured car regiment with infantry. Each regiment had three line squadrons, a motorized or mechanized company and a repair detachment. The infantry combined headquarters and heavy weapons in one company.",[refs.history],[
      G("Armoured Car Regiment",[...slots("recon","co",3,"Armoured car squadron"),"motor|co|M|Mounted infantry company","train|list|LA|Light Aid Detachment|3rd Transport Regiment"],"recon","bn","AC"),
      G("Infantry Battalion",[...slots("inf","co",3,"Rifle company"),"hq|list|HQ|Headquarters and heavy weapons company"],"inf","bn","I"),
      G("Brigade support",support)
    ],"Early 1970");
  mixed(6,["art|reg|1|1st Field Artillery Regiment|Two battalions of 25-pounders|2"]);
  mixed(15,["aa|reg|AA|Light Antiaircraft Regiment|Twelve 40 mm Bofors guns per battalion|2","at|co|AT|Antitank Company|Vigilant missiles and MoBAT recoilless guns"]);
  R("independence",1970,"GHQ","General headquarters and independent troops","command","army","Kuwait",
    "The army fielded two mixed brigades, one armoured brigade and independent infantry. General headquarters retained the guard, communications, engineers and military police.",[refs.history],[
      G("Brigades and independent infantry",["inf|list|6|6th Mixed Brigade Group","inf|list|15|15th Mixed Brigade Group","armor|list|35|35th Armoured Brigade","inf|bn|39|39th Infantry Battalion","inf|bn|40|40th Commando Battalion"]),
      G("Headquarters troops",["guards|bn|EG|Emiri Guard Battalion|Included an armoured car squadron","signal|list|S|Signal Regiment","pioneer|co|E|Engineer Squadron","guards|bn|MP|Military Police Battalion"])
    ],"Early 1970");
  R("independence",1973,"5","Yarmouk Brigade · October War","inf","brigade","Fayid, Great Bitter Lake",
    "The brigade’s veteran account places the battalion at Fayid, where the contingent had taken up positions in July 1970. Its October 1973 strength was 530 officers and men.",[refs.egypt,refs.syria],[
      G("Egyptian front",["inf|bn|5|5th Infantry Battalion|Major Khalid Al-Jiran"])
    ],"October 1973");
  R("independence",1973,"J","Jahra Force","armor","brigade","Golan front",
    "Kuwait sent an advance party by air and the main body by road. The force joined the Syrian 3rd Division in the northern sector.",[refs.syria],[
      G("Syrian front",["armor|bn|T|Tank battalion","inf|list|I|Infantry with armoured carriers","recon|list|R|Reconnaissance vehicles","art|co|A|Artillery battery","aa|list|AA|Air defense contingent","at|list|AT|Antitank teams","train|list|T|Ammunition transport"])
    ],"October 1973");
  R("gulf-war",1990,"LF","Land Forces on the eve of invasion","inf","army","Kuwait",
    "Four brigades covered the country. Two separate organizations provided palace security and commando forces.",[refs.armor],[
      G("Field brigades",["mech|list|6|6th Mechanized Brigade|Northern sector · M113s, BMP-2s and Vickers tanks","mech|list|15|15th Mechanized Brigade|South of Kuwait City · Chieftains and M113s","armor|list|35|35th Armoured Brigade|Salmi road west of Jahra","inf|list|80|80th Infantry Brigade|Jahra · Light infantry and Saladin armoured cars"]),
      G("Other land forces",["guards|list|AG|Amiri Guard","inf|bn|C|Commandos Battalion"])
    ],"1 August 1990");
  R("gulf-war",1990,"35","35th Armoured Brigade · Battle of the Bridges","armor","brigade","West of Al Jahra",
    "Colonel Salem Masoud Al Sorour commanded the brigade. This is its assigned strength. Island detachments and oil-field security duties kept part of that force away from the bridges.",[refs.armor],[
      G("Manoeuvre battalions",["armor|bn|7|7th Tank Battalion|Chieftain","armor|bn|8|8th Tank Battalion|Chieftain","mech|bn|57|57th Mechanized Infantry Battalion|M113 and BMP carriers"]),
      G("Brigade support",["at|co|AT|Antitank Company|Improved TOW vehicles","art|bn|51|51st Artillery Battalion|M109A2 155 mm self-propelled howitzers"])
    ],"2 August 1990");
  R("gulf-war",1990,"57","35th Brigade · detached companies","mech","list","Northern oil fields and offshore islands",
    "The 8th Battalion had sent men to guard the oil fields without their tanks. Its commander recalled the 3rd Company before the invasion. Two companies of the 57th remained on the islands without their carriers.",[refs.armor],[
      G("8th Tank Battalion",["armor|co|3|3rd Company|Recalled from oil-field duty"],"armor","bn","8"),
      G("57th Mechanized Infantry Battalion",["inf|co|B|Bubiyan Island company|Dismounted","inf|co|F|Faylaka Island company|Dismounted"],"mech","bn","57")
    ],"1–2 August 1990");
  R("gulf-war",1990,"FK","Free Kuwaiti forces · Desert Shield","inf","list","Hafr al-Batin and King Khalid Military City",
    "Escaped military personnel and volunteers reformed the 35th Brigade in Saudi Arabia. US special operations trainers helped build additional units for the liberation campaign.",[refs.joint,refs.gulf],[
      G("Reconstituted force",["armor|list|35|35th Free Kuwaiti Brigade","inf|bn|SF|Special Forces Battalion","inf|list|C|Commando Brigade"]),
      G("Infantry brigades",["inf|list|K|Al-Khulud Brigade","inf|list|H|Al-Haq Brigade","inf|list|F|Fatah Brigade","inf|list|B|Badr Brigade"])
    ],"1990–91");
  R("gulf-war",1991,"DS","Liberation of Kuwait","inf","list","Coalition land campaign",
    "Kuwaiti troops operated with both joint forces commands. Al-Haq and Al-Khulud participated in the liberation of the capital.",[refs.gulf,refs.oob],[
      G("Joint Forces Command North",["mech|list|35|35th Brigade|Force Muthannah","inf|list|15|15th Infantry Brigade|Force Saad"]),
      G("Eastern and joint operations",["inf|list|F|Al-Fatah Brigade|Task Force Othman","air|list|AV|Joint combat aviation battalion|Kuwaiti and Emirati personnel"]),
      G("Kuwait City",["inf|list|H|Al-Haq Brigade","inf|list|K|Al-Khulud Brigade"])
    ],"24–28 February 1991");
  R("postwar",1992,"25","No. 25 Squadron · Hornet conversion","airforce","list","Kuwait International Airport",
    "The first three Hornets reached Kuwait on 25 January. Deliveries of the original order of 32 single-seat and eight two-seat aircraft continued into August 1993.",[refs.hornets,refs.hornet],[
      G("First recipient",["airforce|list|25|No. 25 Squadron|F/A-18 Hornet"])
    ],"January 1992");
  R("postwar",2000,"LF","Rebuilt land forces","armor","army","Kuwait",
    "CSIS counted three armoured, two mechanized and one reconnaissance brigade title. It estimated that only three were active and that the formations generally fielded reinforced battalion strengths. The charts use that effective size. Letters distinguish repeated types.",[refs.late],[
      G("Brigade establishments",[...slots("armor","bn",3,"Armoured brigade"),...slots("mech","bn",2,"Mechanized brigade"),"recon|bn|R|Reconnaissance brigade"]),
      G("Army equipment pools",["armor|list|MBT|Tank fleet|M1A2, M-84 and remaining Chieftain tanks","mech|list|IFV|Armoured infantry vehicles|Desert Warrior, BMP-2 and BMP-3","art|list|SP|Self-propelled artillery|155 mm guns and Smerch rocket launchers"])
    ],"November 2000");
  R("postwar",2000,"AD","Air defense batteries","aa","list","Kuwait",
    "The CSIS survey lists four Improved Hawk batteries with 24 launchers and six Amoun batteries. Each Amoun installation combined Skyguard radar, two Aspide launchers and two twin 35 mm guns. Letters show the battery count.",[refs.late],[
      G("Missile batteries",slots("aa","co",4,"I-HAWK III battery")),
      G("Combined gun and missile batteries",slots("aa","co",6,"Amoun battery"))
    ],"November 2000");
  R("postwar",2000,"NG","National Guard and Coast Guard","guards","list","Kuwait",
    "CSIS reported six National Guard battalions at company strength. The charts follow that assessment. Letters identify the six positions in the return.",[refs.late],[
      G("National Guard",slots("guards","co",6,"Guard battalion")),
      G("Coast Guard",["navy|list|CG|Patrol force|Four patrol boats and 30 armed light craft"])
    ],"November 2000");
})();
