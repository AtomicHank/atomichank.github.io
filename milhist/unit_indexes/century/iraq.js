"use strict";
(()=>{
  const {R,G}=window.Century;
  const refs={
    early: ["University of Basrah · Formation of the Iraqi armed forces","https://faculty.uobasrah.edu.iq/uploads/teaching/1631970074.pdf#page=1"],
    army: ["Pesach Malovany · Wars of Modern Babylon, chapter 1","https://www.perlego.com/book/874472/wars-of-modern-babylon-a-history-of-the-iraqi-army-from-1921-to-2003-pdf"],
    naz: ["Nafziger 941XDAA · Iraqi Army, 15 April 1941","https://www.generalstaff.org/NAF/Pt_I_1941-1942/941xdaa.pdf#page=1"],
    jenin: ["Palestine 48 · The Iraqi battalion at Jenin","https://pal48.ps/en/article/1419/the-battle-of-jenin-1948-when-the-iraqi-army-and-palestinian-fighters-liberated-the-town"],
    bank: ["Samir A. Mutawi · Jordan in the 1967 War, chapter 9","https://www.cambridge.org/core/books/abs/jordan-in-the-1967-war/aftermath/147A067ECD9D72375F84BB212F62D81C"],
    jordan: ["National Defense University · Saddam’s War, Iraqi officer interviews","https://ndupress.ndu.edu/Portals/68/Documents/Books/saddams-war.pdf#page=36"],
    syrian: ["Iraqi officer’s memoir · October 1973, land forces on the Syrian front","https://www.odabasham.net/%D9%85%D9%82%D8%A7%D9%84%D8%A9/32767-%D9%85%D8%B0%D9%83%D8%B1%D8%A7%D8%AA-%D8%B6%D8%A7%D8%A8%D8%B7-%D8%B9%D8%B1%D8%A7%D9%82%D9%8A-%D8%B4%D8%A7%D8%B1%D9%83-%D9%81%D9%8A-%D8%AD%D8%B1%D8%A8-%D8%AA%D8%B4%D8%B1%D9%8A%D9%86-1973"],
    jaf: ["Jordan Armed Forces · Historical Encyclopedia, October War","https://www.jaf.mil.jo/Assets/File/hestoryPdfEn.pdf#page=141"],
    invasion: ["ACIG · Iraqi invasion of Iran, September 1980","https://acig.org/artman/publish/article_206.shtml"],
    late: ["Federation of American Scientists · Republican Guard and regular army, 1987","https://irp.fas.org/world/iraq/rg/index.html"],
    majnun: ["Cooper, Hooton and Nadimi · The Iran-Iraq War, vol. 3, table 6","https://www.helion.co.uk/military-history-books/the-iran-iraq-war-volume-3-iraqs-triumph.php"],
    bridges: ["Robert A. Nelson · The Battle of the Bridges, ARMOR, 1995","https://d34w7g4gy10iej.cloudfront.net/pubs/pdf_33790.pdf#page=28"],
    marsh: ["US Marine Corps · Liberating Kuwait, Al-Khafji plan","https://www.usmcu.edu/Portals/218/Liberating%20Kuwait.pdf?vZHEeHTNF=V1b7C#page=111"],
    road: ["US Marine Corps · Al-Khafji, Observation Post 4","https://www.usmcu.edu/Portals/218/Khafji%20Battle%20Study.pdf#page=22"],
    gulf: ["US Army ARMOR · Battle of 73 Easting","https://www.benning.army.mil/Armor/eARMOR/content/issues/2015/OCT_DEC/IaDrangMain.pdf#page=7"],
    prior: ["CSIS · Iraqi Army order of battle, February 1998","https://csis-website-prod.s3.amazonaws.com/s3fs-public/legacy_files/files/media/csis/pubs/iraq_targets.pdf#page=12"],
    special: ["US Department of Defense · Special Republican Guard estimate","https://www.esd.whs.mil/Portals/54/Documents/FOID/Reading%20Room/Acquisition_Budget_and_Financial_Matters/LOGCAPIII%20Annex%20B.pdf?ver=2017-05-15-134307-860#page=7"]
  };

  const slots=(kind,level,n,title)=>[..."ABCDEFGHIJKLM"].slice(0,n).map(t=>`${kind}|${level}|${t}|${title} ${t}`);
  R("kingdom",1921,"1","First infantry battalion","inf","bn","Baghdad to Hillah",
    "The army formed its first fawj at the Baghdad cavalry barracks on 28 July. It moved to Kadhimiya in August and Hillah in October. Malovany dates the formal name Musa al-Kazim to March 1922.",[refs.early,refs.army],[
      G("Founding unit",["inf|bn|1|1st Infantry Battalion|Later Musa al-Kazim"])
    ],"July–October 1921");
  R("kingdom",1922,"IA","Volunteer army and Northern Headquarters","inf","army","Baghdad, Hillah and Mosul",
    "The first regional headquarters opened at Mosul in December 1921. The second infantry battalion followed in April 1922. The army also raised mounted troops, artillery, a guard company and services in its first years.",[refs.early,refs.army],[
      G("Headquarters and volunteers",["hq|list|N|Northern Headquarters|Mosul","inf|bn|1|Musa al-Kazim Battalion","inf|bn|2|2nd Infantry Battalion"]),
      G("Early supporting units",["cav|bn|C|Cavalry regiment","art|list|A|Artillery batteries","guards|co|RG|Royal Guard Company","train|list|T|Transport companies and workshops","medical|list|M|Medical service"])
    ],"Early 1920s");
  R("kingdom",1932,"IA","Army at the end of the mandate","inf","army","Iraq",
    "Malovany counts three regional headquarters, eleven infantry battalions, two cavalry regiments, five batteries and one flying squadron at the end of 1932. Letters distinguish units without assigning official numbers.",[refs.army],[
      G("Infantry",slots("inf","bn",11,"Infantry battalion")),
      G("Cavalry and artillery",[...slots("cav","bn",2,"Cavalry regiment"),...slots("art","co",5,"Artillery battery")]),
      G("Aviation",["airforce|list|S|Flying squadron"])
    ],"December 1932");
  const ww=(number,name,kind,level,place,notes,groups)=>R("kingdom",1941,number,name,kind,level,place,notes,[refs.naz],groups,"15 April 1941");
  const division=(n,place,infantry,art)=>G(`Division ${n} · ${place}`,[`inf|list|I|${infantry} infantry brigades`,`art|list|F|${art}`,"art|list|M|Mountain artillery brigade","cav|co|C|Cavalry squadron"],"inf","division",n);
  ww("IA","Four army divisions","inf","army","Baghdad, Kirkuk and Diwaniya",
    "The April return identifies a mountain artillery brigade from the 1st Division serving with the 4th. This formation appears in both the parent and receiving division accounts.",[
      division(1,"Baghdad","Two","One field artillery brigade"),division(2,"Kirkuk","Three","Two field artillery brigades"),division(3,"Baghdad","Three","Two field artillery brigades"),
      G("4th Division · Diwaniya",["inf|list|I|One first-line infantry brigade","inf|list|II|Two second-line infantry brigades","art|list|M|Mountain artillery brigade","art|list|1|Mountain artillery brigade from 1st Division"],"inf","division","4")
    ]);
  ww("IB","Infantry brigade establishment","inf","brigade","Iraqi Army",
    "An infantry brigade had a headquarters section and three first-line battalions. Each battalion carried 26 officers and 820 other ranks. Its support company had two platoons of four Vickers machine guns. Letters distinguish the battalions.",[
      G("Brigade establishment",["hq|list|HQ|Headquarters section|Five officers, 15 other ranks and ten animals",...["A","B","C"].map(t=>`inf|bn|${t}|First-line battalion ${t}|Three rifle companies and one support company||3`)]),
      G("Company detail · one battalion",["inf|co|R|Rifle company|Three platoons, each with three rifle squads and one Bren section","mg|co|S|Support company|Eight Vickers guns","aa|list|AA|Headquarters antiaircraft section|Two Lewis guns"])
    ]);
  ww("M","Independent mechanized force","mech","brigade","Baghdad",
    "The force combined two mechanized infantry battalions with a separate artillery formation and three specialist companies. Letters distinguish the two infantry units.",[
      G("Infantry and supporting companies",[...slots("motor","bn",2,"Mechanized infantry battalion"),"mg|co|MG|Mechanized machine gun company","armor|co|T|Light tank company","recon|co|AC|Armoured car company","art|list|A|Mechanized artillery brigade"])
    ]);
  ww("B","Basra area artillery and river flotilla","art","list","Southern Iraq",
    "The Basra artillery account includes two howitzer batteries detached to Diwaniya. The navy operated four Thornycroft gunboats.",[
      G("Mountain artillery",["art|co|Z|Zubeila mountain battery|3.7-inch howitzers","art|co|A|Amara mountain battery|2.75-inch guns","art|list|M|Mountain brigade"]),
      G("Field and detached batteries",["art|co|Z1|Zubair field battery|18-pounders","art|co|Z2|Zubair howitzer battery|3.7-inch howitzers","art|co|D1|Diwaniya battery A|Attached to 4th Division","art|co|D2|Diwaniya battery B|Attached to 4th Division"]),
      G("River flotilla",["navy|list|RF|Four Thornycroft gunboats|Each carried a 3.7-inch howitzer, a 3-inch mortar and three heavy machine guns"])
    ]);
  R("kingdom",1948,"5","5th Infantry Brigade · Jenin","inf","brigade","Jenin",
    "Lieutenant Colonel Omar Ali led the battalion sent from northern Iraq via Kirkuk, Mosul and Mafraq. It took part in the relief of Jenin in early June.",[refs.jenin],[
      G("Reinforcements",["inf|bn|2|2nd Battalion, 5th Infantry Brigade"])
    ],"June 1948");
  R("republic",1967,"EB","East Bank defense","inf","list","Jordan",
    "On 7 June the two Iraqi brigades formed part of the force available to defend the East Bank alongside Jordanian and Syrian troops.",[refs.bank],[
      G("Iraqi contingent",["mech|list|8|8th Mechanized Brigade","inf|list|1|1st Infantry Brigade"])
    ],"7 June 1967");
  R("republic",1972,"3","3rd Armoured Division · return from Jordan","armor","division","Jordan to Iraq",
    "A veteran interviewed for the National Defense University study records the 71st Brigade’s return with the 3rd Armoured Division in 1972.",[refs.jordan],[
      G("Returning element",["inf|list|71|71st Brigade"])
    ]);
  R("republic",1973,"3","3rd Armoured Division · Golan front","armor","division","Syria",
    "Brigadier Muhammad Fathi Amin al-Kawwaz commanded the Iraqi 3rd Division. Jordan’s 40th Armoured Brigade fought alongside its Iraqi brigades.",[refs.syrian,refs.jaf],[
      G("Iraqi manoeuvre brigades",["armor|list|12|12th Armoured Brigade “Ibn al-Walid”","armor|list|6|6th Armoured Brigade","mech|list|8|8th Mechanized Infantry Brigade"])
    ],"October 1973");
  R("republic",1973,"12","12th Armoured Brigade “Ibn al-Walid”","armor","brigade","Golan front",
    "Colonel Salim Shakir al-Imam’s first echelon included two named tank battalions and mechanized infantry. A shortage of tank transporters delayed Al-Qadisiyah.",[refs.syrian],[
      G("Initial commitment",["armor|bn|M|Al-Mu‘tasim Tank Battalion","armor|bn|Q|Qutayba Tank Battalion","mech|list|I|Mechanized infantry contingent"]),
      G("Follow-on force",["armor|bn|QF|Al-Qadisiyah Tank Battalion"])
    ],"October 1973");
  R("republic",1973,"6","6th Armoured Division and reinforcements","armor","list","Jubb al-Safa and the Golan",
    "The 6th Division opened its tactical headquarters at Jubb al-Safa. The other two brigades came from separate Iraqi divisions.",[refs.syrian],[
      G("6th Armoured Division",["armor|list|30|30th Armoured Brigade","armor|list|16|16th Armoured Brigade","mech|list|25|25th Mechanized Infantry Brigade"],"armor","division","6"),
      G("Other formations",["mech|list|20|20th Mechanized Infantry Brigade|5th Mechanized Division","inf|list|5|5th Mountain Infantry Brigade|4th Infantry Division"])
    ],"October 1973");
  const front=(n,title,place,notes,groups)=>R("iran-iraq-war",1980,n,title,"inf","corps",place,notes,[refs.invasion],groups,"September 1980");
  front("I","I Corps · northern sector","Rawanduz to Marivan",
    "Both infantry divisions had headquarters at Sulaymaniyah. Parts of the 113th Brigade served in the south with III Corps.",[
      G("Infantry",["inf|list|7|7th Infantry Division","inf|list|11|11th Infantry Division|Included the 113th Infantry Brigade"])
    ]);
  front("II","II Corps · central sector","Qasr-e Shirin to Mehran",
    "The opening order of battle lists armoured and infantry divisions across a wide front. The 10th operated in more than one corps sector.",[
      G("Armoured divisions",["armor|list|6|6th Armoured Division|Baqubah","armor|list|9|9th Armoured Division|35th and 43rd Armoured, 14th Mechanized Brigades","armor|list|10|10th Armoured Division|17th and 42nd Armoured, 24th Mechanized Brigades"]),
      G("Infantry divisions",["inf|list|2|2nd Infantry Division|Kirkuk","inf|list|4|4th Infantry Division|Mosul","inf|list|8|8th Infantry Division|Erbil"])
    ]);
  front("III","III Corps · southern sector","Al-Qurnah, Dezful to Abadan",
    "The corps advanced with armoured and mechanized units. The 31st Special Forces Brigade detached battalions to two divisions. Letters distinguish the two attachments.",[
      G("Armour",["armor|list|3|3rd Armoured Division|6th and 12th Armoured, 8th Mechanized Brigades","armor|list|12|12th Armoured Division|Reserve"]),
      G("Mechanized divisions",["mech|list|1|1st Mechanized Division|1st and 27th Mechanized, 34th Armoured Brigades","mech|list|5|5th Mechanized Division|15th and 20th Mechanized, 26th Armoured Brigades"]),
      G("31st Special Forces Brigade",["inf|bn|A|Special forces battalion A|Attached to 5th Mechanized Division","inf|bn|B|Special forces battalion B|Attached to 3rd Armoured Division"],"inf","brigade","31"),
      G("Further support",["inf|list|33|33rd Special Forces Brigade","inf|list|113|113th Infantry Brigade detachments"])
    ]);
  R("iran-iraq-war",1980,"AA","Army Air Corps","air","list","Al-Taji",
    "The two composite wings fielded eight helicopter squadrons between them. The aviation history identifies two squadrons with distinctive aircraft.",[refs.invasion],[
      G("Composite combat transport wings",["air|list|1|1st Wing","air|list|2|2nd Wing"]),
      G("Identified squadrons",["air|list|3|3rd Assault, Transport and Training Squadron|Wessex HU.52","air|list|4|4th Assault, Transport, Training and Special Operations Squadron|Mi-8, Gazelle and Mi-25 helicopters"])
    ],"September 1980");
  R("iran-iraq-war",1987,"GHQ","Regular army and Republican Guard","command","army","Iraq",
    "The army had expanded to seven corps. Republican Guard Forces Command provided a separate reserve directly under General Headquarters.",[refs.late],[
      G("Regular army",["hq|list|C|Seven corps","armor|list|A|Five armoured divisions","mech|list|M|Three mechanized divisions"]),
      G("Republican Guard Forces Command",["guards|list|RG|Armour, mechanized infantry, infantry and special forces"])
    ]);
  R("iran-iraq-war",1988,"III","Tawakkalna ala Allah II","inf","list","Majnun sector",
    "The June offensive included corps commandos, special forces, artillery and the Republican Guard. These are selected Iraqi formations in table 6 of the campaign history.",[refs.majnun],[
      G("III Corps elements",["inf|list|1|1st Commando Brigade","inf|list|2|2nd Commando Brigade","art|list|III|III Corps Artillery Brigade"]),
      G("Other formations",["inf|list|65|65th Special Forces Brigade","inf|list|66|66th Special Forces Brigade","mech|list|1|1st Mechanized Division","guards|list|BG|Baghdad Infantry Division|Republican Guard"])
    ],"June 1988");
  const lead=(code,name,kind,tanks)=>R("gulf-war",1990,code,name,kind,"division","Kuwait",
    "ARMOR describes this as one of the two leading Republican Guard divisions. The support chart follows the typical establishment in that account. Letters distinguish unnamed battalions.",[refs.bridges],[
      G("Manoeuvre brigades",[`armor|list|A|${tanks===2?"Two armoured brigades":"One armoured brigade"}`,`mech|list|M|${tanks===2?"One mechanized brigade":"Two mechanized brigades"}`]),
      G("Divisional artillery",[...slots("art","bn",3,"2S1 howitzer battalion"),"art|bn|S3|2S3 howitzer battalion"]),
      G("Separate battalions",["pioneer|bn|E|Engineer battalion","inf|bn|C|Commando battalion","aa|bn|AA|Air defense battalion","recon|bn|R|Reconnaissance battalion","train|list|L|Logistics elements"])
    ],"2 August 1990");
  lead("H","Hammurabi Mechanized Division","mech",1);
  lead("M","Medina Armoured Division","armor",2);
  R("gulf-war",1991,"III","III Corps · Al-Khafji","mech","corps","Saudi–Kuwaiti frontier",
    "Major General Salah Aboud Mahmoud directed the operation. The 5th Mechanized Division advanced on Al-Khafji while armour from the 3rd Division fought at Observation Post 4.",[refs.marsh,refs.road],[
      G("Principal elements",["mech|list|5|5th Mechanized Division|Al-Khafji","armor|list|3|3rd Armoured Division","armor|list|6|6th Armoured Brigade, 3rd Division|Observation Post 4"])
    ],"29–31 January 1991");
  R("gulf-war",1991,"T","Tawakalna Division · 73 Easting","mech","division","Southeastern Iraq",
    "The US Army account places the 18th Brigade in the battle and describes reinforcement by the 9th Armoured Brigade. The Iraqi 12th Armoured Division held positions farther south.",[refs.gulf],[
      G("Republican Guard elements",["mech|list|18|18th Mechanized Brigade","armor|list|9|9th Armoured Brigade"]),
      G("Adjacent formation",["armor|list|12|12th Armoured Division|Regular army"])
    ],"26 February 1991");
  const corps=(number,title,place,notes,units)=>R("postwar",1998,number,title,"inf","corps",place,
    notes,[refs.prior],[
      G("Divisions and component brigades",units.map(([kind,n,name,brigades])=>`${kind}|list|${n}|${name}|${brigades?"Brigades "+brigades:"Brigade numbers unlisted"}`))
    ],"February 1998");
  corps("I","I Corps","Kirkuk","Khaled Camp housed the Al Rashid corps command. The 5th Mechanized and 8th Infantry Divisions both had headquarters in the Shuwan area.",[
    ["inf",2,"2nd Infantry Division"],["mech",5,"5th Mechanized Division","15, 20, 26"],["inf",8,"8th Infantry Division","22, 44, 48"],["inf",38,"38th Infantry Division","130, 847, 848"]
  ]);
  corps("II","II Corps","Diyala","The Al Yarmouk corps command operated from Mansouria. Its 3rd Armoured Division had headquarters at Jalawla.",[
    ["armor",3,"3rd Armoured Division","6, 8, 12"],["inf",15,"15th Infantry Division","76, 104, 436"],["inf",34,"34th Infantry Division","90, 502, 504, 6"]
  ]);
  corps("III","III Corps","Southern Iraq","The 11th Infantry Division had headquarters at Nasiriyah. The 51st Mechanized Division operated from Zubair.",[
    ["inf",11,"11th Infantry Division","23, 45, 47, 82"],["mech",51,"51st Mechanized Division","41, 31, 25"],["armor",6,"6th Armoured Division","11, 30, 70"]
  ]);
  corps("IV","IV Corps","Al-Amarah","The corps contained the 10th Armoured Division and two infantry divisions. Its 14th Infantry Division was south and southeast of Al-Amarah.",[
    ["armor",10,"10th Armoured Division","17, 24, 42"],["inf",14,"14th Infantry Division","420, 18, 14"],["inf",18,"18th Infantry Division","95, 422, 774"]
  ]);
  corps("V","V Corps","Mosul","The corps used Alsalamia Camp. Its mechanized headquarters was near Makhmur and the 16th Infantry Division was in the Mosul area.",[
    ["mech",1,"1st Mechanized Division","1, 27, 34"],["inf",4,"4th Infantry Division","29, 5, 96"],["inf",7,"7th Infantry Division","38, 39, 116"],["inf",16,"16th Infantry Division","108, 505, 606"]
  ]);
  corps("N","Republican Guard · Northern Corps","Baghdad region and Tikrit","CSIS placed the Adnan Division at Mosul and the Al-Abed Division at Khaled Camp in Kirkuk. The Medina Division used camps at Al-Rashedia and Taji.",[
    ["mech","AD","Adnan Mechanized Division","11, 12, 21"],["inf","BG","Baghdad Infantry Division","4, 5, 6"],["armor","M","Medina Armoured Division","10, 2, 17, 14"],["inf","AB","Al-Abed Infantry Division","38, 39, 40"]
  ]);
  corps("S","Republican Guard · Southern Corps","Al-Suwayrah","The southern corps grouped three divisions. CSIS reported the Hammurabi Division in Al-Wahda and the Al-Nida Division near Baqubah.",[
    ["inf","N","Nebuchadnezzar Infantry Division","19, 22, 23"],["mech","H","Hammurabi Mechanized Division","17, 8, 14"],["armor","AN","Al-Nida Armoured Division","27, 28, 29"]
  ]);
  R("postwar",1998,"SRG","Special Republican Guard","guards","division","Baghdad",
    "The presidential guard was separate from the Republican Guard field corps. Contemporary assessments give uncertain strengths. The chart uses the reported 13 infantry battalions across four brigades. Letters show the count without assigning individual battalions to brigades.",[refs.prior,refs.special],[
      G("Infantry battalions",slots("guards","bn",13,"Guard battalion")),
      G("Supporting arms",["armor|list|T|Armour","aa|list|AA|Air defense","art|list|A|Artillery"])
    ]);

  R("postwar",1994,"RG","Republican Guard · October deployment","guards","list","Southern Iraq",
    "By 8 October the 15th Mechanized Brigade had moved close to the Kuwaiti border. Elements of its parent division moved to the Shaibah airfield area while Al Nida began moving south from Mosul and Baghdad. These entries cover the reported movements only.",
    [["US President’s report to Congress · 27 October 1994, p. 2173","https://www.govinfo.gov/content/pkg/WCPD-1994-10-31/pdf/WCPD-1994-10-31.pdf#page=78"]],[
      G("Hammurabi Division",["mech|list|15|15th Mechanized Brigade","armor|list|H|Other divisional elements · Shaibah"],"armor","division","H"),
      G("Reinforcements",["armor|list|AN|Al Nida Division · elements moving south"],"armor")
    ],"October 1994");
})();
