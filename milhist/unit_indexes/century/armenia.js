"use strict";
(()=>{
  const {R,G}=window.Century;
  const early="first-republic", late="independence";
  const sardarabad="https://en.wikipedia.org/wiki/Battle_of_Sardarabad";
  const corps="https://en.wikipedia.org/wiki/4th_Army_Corps_(Armenia)";
  const beginnings=["Armedia · organization of the national army","https://armedia.am/eng/news/29160/armenia-celebrats-the-24th-anniversary-of-its-army.html"];
  const founding=["Armenpress · Ministry of Defence and first draft","https://armenpress.am/en/article/1002834"];

  R(early,1918,"YD","Yerevan Detachment · Armenian Corps","inf","corps","Etchmiadzin, Ararat plain and southern approaches",
    "Movses Silikyan commanded the forces covering Yerevan. This wider order includes units sent toward Bash-Aparan. The May battles began before Armenia declared independence on 28 May. The Sardarabad card shows the forces committed there separately.",sardarabad,[
    G("2nd Division",[
      "inf|bn|III|III Battalion, 5th Regiment|Poghos Bek-Pirumyan",
      "inf|reg|6|6th Infantry Regiment|Abraham Dolukhanyan · twelve companies shown in three modeled battalions|3|4",
      "cav|reg|2|2nd Cavalry Regiment|Colonel Zalinyan|4",
      "inf|reg|P|Partisan Infantry Regiment|Aleksei Perekrestov|8",
      "cav|reg|P|Partisan Cavalry Regiment|Colonel Korolkov|3",
      "inf|bn|B|Border Battalion|Lieutenant Colonel Silin","recon|bn|P|Patrol Battalion"
    ],"inf","division",2),
    G("1st Division · southern detachment",["inf|bn|4|Battalion of the 4th Infantry Regiment|Davalu"],"inf","division",1),
    G("Special Armenian Detachment · infantry",[
      "inf|reg|E|Erzincan Regiment|1st Special Brigade · Karapet Hassan-Pashaian|6",
      "inf|reg|Kh|Khnus Regiment|2nd Special Brigade","inf|reg|K|Karakilisa Regiment|2nd Special Brigade",
      "inf|reg|1|1st Van Infantry Regiment|3rd Special Brigade · Colonel Yuzbashev",
      "inf|reg|2|2nd Van Infantry Regiment|3rd Special Brigade · Colonel Chakhmakhchev"
    ]),
    G("Special Armenian Detachment · cavalry",[
      "cav|reg|1|1st Special Cavalry Regiment|Pavel Zolotarev","cav|reg|2|2nd Special Cavalry Regiment of Zeytun|Colonel Salibekyan|4"
    ],"cav"),
    G("Fire support and volunteers",[
      "art|list|A|Detachment artillery|Christophor Araratyan · five batteries",
      "cav|bn|Y|Yezidi Cavalry Battalion|Usub Bek and Jangir Agha","inf|list|V|Western Armenian volunteers"
    ])
  ],"May 1918 · Yerevan approaches");

  R(early,1918,"S","Sardarabad · counterattack","inf","division","Sardarabad railway station and Ararat plain",
    "Colonel Daniel Bek-Pirumyan directed the attack on 22 May. The 5th and 6th Regiments advanced in the center with four batteries supporting the front. Regiment charts show parent establishments where the number of men committed is uncertain.",sardarabad,[
    G("Center",["inf|reg|5|5th Infantry Regiment|Poghos Bek-Pirumyan","inf|reg|6|6th Infantry Regiment|Abraham Dolukhanyan · twelve companies|3|4"]),
    G("Other troops assigned to the front",[
      "inf|reg|K|Karakilisa Infantry Regiment|2nd Special Brigade · Lieutenant Colonel Areshyan",
      "inf|reg|P|Partisan Infantry Regiment|Aleksei Perekrestov|8","cav|bn|Y|Yezidi Cavalry Battalion|Jangir Agha","inf|list|V|Western Armenian volunteers"
    ]),
    G("Supporting batteries",["art|co|I|Khoren Igitkhanyan’s Battery","art|co|S|Vladimir Sakkilari’s Battery","art|co|K|Nikolay Klich’s Battery","art|co|A|Sergo Atanesyan’s Battery"],"art")
  ],"21–22 May 1918");

  R(early,1919,"RA","National Army · strength return","command","army","Republic of Armenia",
    "The 26 September return distinguished 13,570 bayonets from 21,459 people drawing rations. It recorded 14 field guns and 30 mountain guns. The groups below sort the return by area and function without implying a chain of command between its entries.",
    [["Armenian Army return, Appendix C · reproduced by İsmail Köse, p. 216","https://dergipark.org.tr/en/download/article-file/102252#page=28"]],[
    G("Northern and western garrisons",[
      "inf|list|K|Kars Detachment|2,931 bayonets · four field and six mountain guns",
      "guards|bn|K|Kars Sentry Battalion|389 bayonets · 482 drawing rations",
      "heavy|list|K|Kars Fortress Artillery|362 drawing rations",
      "inf|list|Kr|Karakilisa Detachment|1,800 bayonets · two mountain guns",
      "inf|list|A|Alexandropol Detachment|783 bayonets · two mountain guns"
    ]),
    G("Army troops and separately listed infantry",[
      "hq|list|HQ|Office of the military chief","air|list|AV|Aviation Detachment|49 drawing rations",
      "hq|list|4|4th Independent Infantry Brigade headquarters","inf|reg|7|7th Infantry Regiment|795 bayonets · four mountain guns"
    ]),
    G("Yerevan and outlying detachments",[
      "inf|list|E|Erivan Garrison|1,059 bayonets · six field and ten mountain guns",
      "inf|list|Ka|Kamarlu Detachment|1,583 bayonets · four mountain guns",
      "inf|list|Et|Etchmiadzin Detachment|50 bayonets",
      "inf|list|Ig|Igdir Detachment|1,871 bayonets · four field and four mountain guns",
      "inf|list|NB|Novo Bayazet Detachment|1,105 bayonets · two mountain guns",
      "inf|list|D|Daralagez Detachment|1,204 bayonets"
    ])
  ],"26 September 1919");

  R(early,1920,"K","Kars fortress and field forces","inf","corps","Kars, Sarıkamış road and Ardahan flank",
    "General Daniel Bek-Pirumyan commanded the fortress and its sector. This deployment precedes the final withdrawal toward the fortress and the replacement of General Harutyun Hovsepian immediately before Kars fell on 30 October.",
    "https://en.wikipedia.org/wiki/Battle_of_Kars_(1920)",[
    G("Fortress command",["hq|list|HQ|Kars sector headquarters|Chief of staff Vahan Ter-Arakelian","heavy|list|FA|Fortress Artillery|Colonel Babajanov"],"command"),
    G("Sarıkamış road and railway · Hovsepian",["inf|reg|1|1st Regiment|Hovhannes Mazmanian","inf|reg|4|4th Regiment|Colonel Mirimanian","inf|reg|5|5th Regiment|Colonel Shaghubadian"]),
    G("Right flank · Sebouh Nersesian’s Brigade",[
      "inf|reg|7|7th Regiment|Colonel Ishkhanian","inf|reg|8|8th Regiment|Tigran Baghdasarian",
      "cav|bn|1|1st Cavalry Battalion|Dmitry Korganian","cav|bn|2|2nd Cavalry Battalion|Dmitry Korganian",
      "inf|list|V|Western Armenian volunteer detachments"
    ],"inf","brigade","R")
  ],"October 1920");

  R(late,1991,"SD","Self-defence forces before the national army","inf","army","Yerevan and border districts",
    "The Yerevan Special Regiment began under the Ministry of Internal Affairs in 1990. A defence committee followed in May 1991. Armedia’s retrospective identifies the local battalions below. Other accounts vary on the districts represented.",
    [beginnings,["Vagharshak Harutyunyan · formation of the regiment and defence committee","https://a1plus.am/en/article/312035"]],[
    G("Internal Affairs",["inf|reg|Y|Yerevan Special Regiment|Organized in September 1990"]),
    G("Local self-defence battalions",["Ararat","Goris","Vardenis","Ijevan","Meghri"].map(town=>"inf|bn|"+town.slice(0,2)+"|"+town+" Self-Defence Battalion"))
  ],"1991 · precursor formations");

  R(late,1992,"RA","National Army · formation and first draft","command","army","Yerevan and Vanadzor",
    "The government established the Defence Ministry on 28 January. The first draft followed in May. The four initial transfers appear separately from units raised or reorganized during the year.",
    [founding,beginnings,["Armenian Ministry of Defence · Eagle Battalion","https://mil.am/en/news/10941"],
      ["Armenian Ministry of Defence · engineer troops","https://www.mil.am/hy/structures/22"],
      ["Vanadzor · formation of Military Unit 63853","https://en.wikipedia.org/wiki/3rd_Army_Corps_(Armenia)"]],[
    G("Initial transfers to the Ministry of Defence",[
      "guards|reg|P|Patrol Regiment|Ministry of Internal Affairs","inf|reg|S|Special Operations Regiment",
      "pioneer|list|CD|Civil Defence Regiment","command|list|MC|Republican Military Commissariat"
    ],"command"),
    G("New formations and departments",[
      "inf|reg|DK|Drastamat Kanayan Regiment|Vanadzor · unit 63853 formed from Construction Department 606",
      "inf|bn|E|Eagle Volunteer Battalion|Raised in August following Vazgen Sargsyan’s call",
      "pioneer|list|E|Engineer Troops Department|Reorganized on 8 September"
    ])
  ],"January–September 1992");

  R(late,1993,"HG","Ministry of Defence · ceremonial guard","guards","co","Yerevan",
    "The ministry formed its guard on 18 January. In June it provided honours at Monte Melkonian’s funeral. The company’s first formal welcome for a visiting defence minister followed in 1994.",
    "https://en.wikipedia.org/wiki/Honour_Guard_Company_(Armenia)",[
    G("Protocol duties",["guards|co|HG|Honour Guard Company|Ashot Hakobyan"],"guards")
  ],"18 January 1993");

  R(late,1998,"RA","National Army · regional commands","command","army","Armenia",
    "The army expanded its regional commands in the years after the ceasefire. This selection traces three dated corps headquarters. It does not project later lists of subordinate regiments back to their founding dates.",
    ["https://en.wikipedia.org/wiki/1st_Army_Corps_(Armenia)",corps,["Armenian Ministry of Defence · founding of 5th Army Corps","https://mil.am/en/news/5543"]],[
    G("Selected corps headquarters",["command|list|1|1st Army Corps|Formed 20 June 1996","command|list|4|4th Army Corps|Formed July 1997","command|list|5|5th Army Corps|Formed 28 August 1998"],"command")
  ],"August 1998");

  R(late,2000,4,"4th Army Corps · component lineages","motor","corps","Yeghegnadzor, Vayots Dzor",
    "These units appear in the corps history with formation dates through June 2000. Dates mark creation of the units, which sometimes preceded the corps itself. Later honorary names identify regiments whose numbers the account omits. Dates of attachment remain uncertain.",corps,[
    G("Independent motor rifle regiments",[
      "motor|reg|GN|Motor Rifle Regiment · Garegin Nzhdeh|Formed 2 September 1993",
      "motor|reg|N|Motor Rifle Regiment “N”|Formed 4 March 1994 · received colours 21 September 1995",
      "motor|reg|VS|Motor Rifle Regiment · Vazgen Sargsyan|Formed 21 May 1996 · received colours 14 February 2000",
      "motor|reg|MR|Separate Motor Rifle Regiment|Formed 25 May 1996"
    ],"motor"),
    G("Supporting arms",["art|bn|A|Independent Mixed Artillery Battalion|Formed 14 May 1996","signal|bn|S|Signals Battalion|Formed 24 June 2000"],"command")
  ],"June 2000 · lineage survey");
})();
