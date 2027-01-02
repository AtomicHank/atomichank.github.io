"use strict";
(()=>{
  const {R,G}=window.Century;
  const first=["1st Turkestan Rifle Regiment · garrison and battalions","https://gwar.mil.ru/army/718/"];
  const third=["3rd Turkestan Rifle Regiment · garrison and battalions","https://gwar.mil.ru/army/720/"];
  const uz=["War Heroes of Uzbekistan · military units raised in the republic","https://war-heroes.uz/en/military-units-formed-in-uzbekistan/"];
  const mountain=["Russian military archives · 19th Mountain Cavalry Division","https://guides.rusarchives.ru/terms/20/6761/upravlenie-19-gornokavaleriyskoy-divizii"];
  const r162=["162nd Rifle Division · third formation","https://en.wikipedia.org/wiki/162nd_Rifle_Division"];
  const handbook=["British War Office · Handbook of the Russian Army, 1914 · Turkistan district","https://djvu.online/file/JRHw6pduTwLNk"];
  const horse=["E. Drig · Red Army cavalry and national formations, 1924–35","https://unialm.com/pages/articles/drigef_019.html"];
  const history=["Michael Holm · 108th Motor Rifle Division · dated organisations and garrisons","https://www.ww2.dk/new/army/msd/108msd.htm"];
  const joint=["Stimson Center · the joint Central Asian battalion and the 1997 exercise","https://www.stimson.org/wp-content/files/CBMHandbook3-1998-kangas.pdf#page=2"];
  R("empire",1914,"1","Tashkent and the Ferghana Valley","inf","list","Tashkent, Andijan and Termez",
    "The regiments at Tashkent had two battalions each. Companies from the 1st also guarded posts north of the present border. At Andijan the British handbook identifies one detached battalion.",[handbook,first,third],[
      G("Tashkent",["inf|reg|1|1st Turkestan Rifles|Two battalions|2|4","inf|reg|3|3rd Turkestan Rifles|Two battalions|2|4"]),
      G("Other garrisons",["inf|bn|8|Detached battalion · 8th Turkestan Rifles|Andijan||4","art|bn|3|3rd Rifle Artillery Group|Termez · two field batteries and one mountain battery||3"])
    ]);
  R("red-army",1927,"UZ","Separate Uzbek Mixed Brigade","command","brigade","Central Asian Military District",
    "The October order combined Uzbek cavalry, infantry and a horse battery in one brigade.",[uz,horse],[
      G("Brigade units",["cav|reg|UZ|Uzbek Cavalry Regiment","inf|bn|S|Separate Uzbek Rifle Battalion","horseArt|co|B|Separate Uzbek Horse Battery"])
    ]);
  R("red-army",1932,"6","6th Uzbek Mountain Cavalry Division","cav","division","Uzbek SSR",
    "The division included two Uzbek regiments and the 79th. It became the 19th in May 1936.",[mountain,horse],[
      G("Cavalry regiments",["cav|reg|1|1st Uzbek Cavalry Regiment","cav|reg|2|2nd Uzbek Cavalry Regiment","cav|reg|79|79th Cavalry Regiment"],"cav")
    ]);
  R("world-war-ii",1943,"162","162nd Rifle Division · border troops","inf","division","Tashkent and Central Asia",
    "Border troops formed the nucleus of the new division. The Tashkent regiment retained its city name when the formation entered the field army.",[uz,r162],[
      G("Rifle regiments",["inf|reg|194|194th Tashkent Rifle Regiment","inf|reg|209|209th Zaisan Rifle Regiment","inf|reg|224|224th Pamir Rifle Regiment"]),
      G("Artillery",["art|reg|369|369th Artillery Regiment"],"art")
    ]);
  R("cold-war",1960,"108","108th Motor Rifle Division","mech","division","Termez",
    "The 108th grew from the 62nd Rifle Division in 1957. Most of its regiments were at Termez, with the 181st at Uchkyzyl.",[history],[
      G("Regiments",["mech|reg|177|177th Motor Rifle Regiment|Termez",
        "mech|reg|180|180th Motor Rifle Regiment|Termez",
        "mech|reg|181|181st Motor Rifle Regiment|Uchkyzyl",
        "armor|reg|234|234th Tank Regiment|Termez",
        "art|reg|1074|1074th Artillery Regiment|Termez",
        "aa|reg|1049|1049th Air Defence Artillery Regiment|Termez"],"mech"),
      G("Divisional troops",["recon|bn|781|781st Reconnaissance Battalion|Termez",
        "pioneer|bn|271|271st Sapper Battalion|Termez",
        "signal|bn|808|808th Signal Battalion|Termez",
        "support|list|113|113th Chemical Defence Company|Termez",
        "medical|bn|100|100th Medical Battalion|Termez",
        "train|bn|–|Motor Transport Battalion|Termez"],"support")
    ]);
  R("cold-war",1970,"108","108th Motor Rifle Division","mech","division","Termez",
    "The 271st had become an engineer-sapper battalion. The reconnaissance battalion would be among the first elements across the Afghan border in December 1979.",[history],[
      G("Regiments",["mech|reg|177|177th Motor Rifle Regiment|Termez",
        "mech|reg|180|180th Motor Rifle Regiment|Termez",
        "mech|reg|181|181st Motor Rifle Regiment|Uchkyzyl",
        "armor|reg|234|234th Tank Regiment|Termez",
        "art|reg|1074|1074th Artillery Regiment|Termez",
        "aa|reg|1049|1049th Air Defence Artillery Regiment|Termez"],"mech"),
      G("Divisional troops",["support|list|646|646th Missile Battalion|Termez",
        "recon|bn|781|781st Reconnaissance Battalion|Termez",
        "pioneer|bn|271|271st Engineer Battalion|Termez",
        "signal|bn|808|808th Signal Battalion|Termez",
        "support|list|113|113th Chemical Defence Company|Termez",
        "support|list|333|333rd Maintenance and Recovery Battalion|Termez",
        "medical|bn|100|100th Medical Battalion|Termez",
        "train|bn|–|Motor Transport Battalion|Termez"],"support")
    ]);
  R("late-cold-war",1980,"108","108th Motor Rifle Division","mech","division","Afghanistan",
    "The formation crossed from Termez in December 1979. This field roster shows the early campaign, before the exchange of tank regiments in June.",[history],[
      G("Regiments",["mech|reg|177|177th Motor Rifle Regiment|Dzhabal-Usaradzh",
        "mech|reg|180|180th Motor Rifle Regiment|Bagram",
        "mech|reg|181|181st Motor Rifle Regiment|Kabul",
        "armor|reg|234|234th Tank Regiment|Bagram",
        "art|reg|1074|1074th Artillery Regiment|Kabul",
        "aa|reg|1049|1049th Air Defence Artillery Regiment|Bagram"],"mech"),
      G("Divisional troops",["support|list|646|646th Missile Battalion|Bagram",
        "at|bn|738|738th Anti-Tank Artillery Battalion|Bagram",
        "recon|bn|781|781st Reconnaissance Battalion|Bagram",
        "pioneer|bn|271|271st Engineer Battalion|Bagram",
        "signal|bn|808|808th Signal Battalion|Bagram",
        "support|list|113|113th Chemical Defence Company|Bagram",
        "support|list|333|333rd Maintenance and Recovery Battalion|Bagram",
        "medical|bn|100|100th Medical Battalion|Bagram",
        "train|bn|1003|1003rd Supply Battalion|Bagram"],"support")
    ]);
  R("late-cold-war",1988,"108","108th Motor Rifle Division","mech","division","Afghanistan",
    "The 682nd had formed from the 285th Tank Regiment in 1984. After the withdrawal the regiment resumed its armoured role in 1989.",[history],[
      G("Regiments",["mech|reg|177|177th Motor Rifle Regiment|Dzhabal-Usaradzh",
        "mech|reg|180|180th Motor Rifle Regiment|Bagram",
        "mech|reg|181|181st Motor Rifle Regiment|Kabul",
        "mech|reg|682|682nd Motor Rifle Regiment|Rukha",
        "art|reg|1074|1074th Artillery Regiment|Kabul",
        "aa|reg|1415|1415th Air Defence Artillery Regiment|Termez"],"mech"),
      G("Divisional troops",["support|list|646|646th Missile Battalion|Termez",
        "at|bn|738|738th Anti-Tank Artillery Battalion|Bagram",
        "recon|bn|781|781st Reconnaissance Battalion|Bagram",
        "pioneer|bn|271|271st Engineer Battalion|Bagram",
        "signal|bn|808|808th Signal Battalion|Bagram",
        "support|list|113|113th Flame-Throwing Company|Bagram",
        "support|list|333|333rd Maintenance and Recovery Battalion|Bagram",
        "medical|bn|100|100th Medical Battalion|Bagram",
        "train|bn|1003|1003rd Supply Battalion|Bagram"],"support")
    ]);
  R("independence",1992,"108","108th Motor Rifle Division · handover","mech","division","Termez",
    "The division passed to Uzbekistan in January 1992. The three rifle regiments below trace the former Soviet formation. Company charts illustrate the inherited organisation. The transfer notice gives no new strength return.",[history],[
      G("Regimental lineages",["mech|reg|177|177th Motor Rifle Regiment","mech|reg|180|180th Motor Rifle Regiment","mech|reg|181|181st Motor Rifle Regiment"],"mech")
    ],"January 1992");
  R("independence",1997,"CB","CENTRASBAT · Uzbekistan","inf","bn","Southern Kazakhstan",
    "Kazakhstan, Kyrgyzstan and Uzbekistan supplied one combat company each. The battalion total of 530 included support personnel. Only the local contingent expands here.",[joint],[
      G("Joint battalion",["inf|list|KZ|Kazakhstan · combat company","inf|list|KG|Kyrgyzstan · combat company","inf|co|UZ|Uzbekistan · combat company","support|list|S|Shared support elements"])
    ],"CENTRASBAT 97");

  R("empire",1916,"1","1st Turkestan Rifle Regiment · wartime expansion","inf","reg","Tashkent garrison lineage · field regiment",
    "The Tashkent regiment entered the war with two battalions. It added a third in February 1916. The diagrams model companies under each battalion and do not imply that the field regiment remained in Tashkent.",
    [["Great War archive · 1st Turkestan Rifle Regiment, battalion changes","https://gwar.mil.ru/army/718/"]],[
      G("Wartime organisation",[
        "inf|reg|1|1st Turkestan Rifle Regiment|Three battalions from February|3|4"
      ],"inf")
    ],"February 1916");

  R("world-war-ii",1942,"69","69th Rifle Division · second formation","inf","division","Tashkent · Central Asian Military District",
    "The division completed its second formation at Tashkent on 14 February. The list follows the principal wartime units. Battalion and company breakdowns illustrate the establishment.",
    [["69th Rifle Division · Tashkent formation and wartime regiments","https://en.wikipedia.org/wiki/69th_Rifle_Division"]],[
      G("Rifle regiments",[
        "inf|reg|120|Rifle regiment 120",
        "inf|reg|237|Rifle regiment 237",
        "inf|reg|303|Rifle regiment 303"
      ],"inf"),
      G("Artillery and divisional units",[
        "art|reg|118|118th Artillery Regiment",
        "pioneer|bn|99|99th Sapper Battalion",
        "recon|co|20|20th Reconnaissance Company"
      ],"art")
    ],"14 February 1942");
})();
