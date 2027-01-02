"use strict";
(()=>{
  const {R,G}=window.Century;
  const tk=["Turkmen horse in the First World War · mobilisation","https://btgv.ru/history/troops-history/-russian-army/tekin-cavalry-regiment-in-the-first-world-war/"];
  const t18=["Russian military archives · 18th Mountain Cavalry Division","https://guides.rusarchives.ru/node/17097"];
  const cav97=["97th Cavalry Division · partial order of battle","https://en.wikipedia.org/wiki/97th_Cavalry_Division"];
  const handbook=["British War Office · Handbook of the Russian Army, 1914 · Turkistan district","https://djvu.online/file/JRHw6pduTwLNk"];
  const horse=["E. Drig · Red Army cavalry and national formations, 1924–35","https://unialm.com/pages/articles/drigef_019.html"];
  const history=["Michael Holm · 58th Motor Rifle Division · dated organisations and garrisons","https://ww2.dk/new/army/msd/58msd.htm"];
  const corps=["36th Army Corps · headquarters and subordinate divisions","https://ww2.dk/new/army/corps/36ak.htm"];
  R("empire",1914,"2","Transcaspian district troops","command","list","Merv, Kashi and Kushk",
    "The handbook places the mounted detachment at Kashi and the sappers at Merv. The two squadrons show the establishment before mobilisation.",[handbook,tk],[
      G("Turkmen horse",["cav|co|1|First squadron","cav|co|2|Second squadron"],"cav"),
      G("Corps troops",["pioneer|bn|2|2nd Turkestan Sapper Battalion|Five companies at Merv||5","train|co|K|Kushk Transport Company","horseArt|co|4|4th Kuban Cossack Horse Battery|Kaakhka"],"support")
    ],"Prewar establishment · 1914");
  R("empire",1914,"T","Turkmen Cavalry Regiment","cav","reg","Transcaspia",
    "The two-squadron detachment expanded to four squadrons at mobilisation. This is the same unit shown in the prewar roster.",[tk],[
      G("Mobilised regiment",[1,2,3,4].map(n=>"cav|co|"+n+"|Squadron "+n),"cav")
    ],"July 1914");
  R("red-army",1928,"T","Turkmen Cavalry Brigade","cav","brigade","Central Asian Military District",
    "The original regiment supplied men for a second regiment in 1927. The pair formed the Turkmen brigade the following year.",[horse,t18],[
      G("Mounted units",["cav|reg|1|1st Turkmen Cavalry Regiment","cav|reg|2|2nd Turkmen Cavalry Regiment"],"cav")
    ]);
  R("red-army",1932,"4","4th Turkmen Mountain Cavalry Division","cav","division","Turkmen SSR",
    "The brigade expanded into a mountain division. In 1936 the division became the 18th.",[horse,t18],[
      G("Cavalry regiments",["cav|reg|1|1st Turkmen Cavalry Regiment","cav|reg|2|2nd Turkmen Cavalry Regiment","cav|reg|83|83rd Cavalry Regiment"],"cav")
    ]);
  R("world-war-ii",1941,"97","97th Cavalry Division","cav","division","Central Asian Military District",
    "The Turkmen national formation began assembling in November. The surviving list identifies only two of its three regiments. The division disbanded in 1943 without seeing combat.",[cav97],[
      G("Cavalry regiments",["cav|reg|279|279th Cavalry Regiment","cav|reg|298|298th Cavalry Regiment","cav|list|–|Third regiment · number unknown"],"cav")
    ],"November 1941");
  R("cold-war",1960,"58","58th Motor Rifle Division","mech","division","Kyzyl-Arvat",
    "The 58th converted from a rifle division in 1957. The divisional headquarters at Kyzyl-Arvat directed regiments at three garrisons.",[history,corps],[
      G("Regiments",["mech|reg|160|160th Motor Rifle Regiment|Kazandzhik",
        "mech|reg|161|161st Motor Rifle Regiment|Kyzyl-Arvat",
        "mech|reg|162|162nd Motor Rifle Regiment|Nebit-Dag",
        "armor|reg|231|231st Guards Tank Regiment|Kazandzhik",
        "art|reg|1072|1072nd Guards Artillery Regiment|Kyzyl-Arvat",
        "aa|reg|999|999th Air Defence Artillery Regiment|Kyzyl-Arvat"],"mech"),
      G("Divisional troops",["recon|bn|–|Reconnaissance Battalion|Kyzyl-Arvat",
        "pioneer|bn|481|481st Sapper Battalion|Kyzyl-Arvat",
        "signal|bn|766|766th Signal Battalion|Kyzyl-Arvat",
        "support|list|–|Chemical Defence Company|Kyzyl-Arvat",
        "medical|bn|–|Medical Battalion|Kyzyl-Arvat",
        "train|bn|–|Motor Transport Battalion|Kazandzhik"],"support")
    ]);
  R("cold-war",1970,"58","58th Motor Rifle Division","mech","division","Kyzyl-Arvat",
    "The motor rifle regiments kept their consecutive numbers. The 231st Guards supplied the division’s tanks and the 1072nd Guards its field artillery.",[history,corps],[
      G("Regiments",["mech|reg|160|160th Motor Rifle Regiment|Kazandzhik",
        "mech|reg|161|161st Motor Rifle Regiment|Kyzyl-Arvat",
        "mech|reg|162|162nd Motor Rifle Regiment|Nebit-Dag",
        "armor|reg|231|231st Guards Tank Regiment|Kazandzhik",
        "art|reg|1072|1072nd Guards Artillery Regiment|Kyzyl-Arvat",
        "aa|reg|999|999th Air Defence Artillery Regiment|Kyzyl-Arvat"],"mech"),
      G("Divisional troops",["support|list|307|307th Missile Battalion|Kyzyl-Arvat",
        "recon|bn|–|Reconnaissance Battalion|Kyzyl-Arvat",
        "pioneer|bn|481|481st Engineer Battalion|Kyzyl-Arvat",
        "signal|bn|766|766th Signal Battalion|Kyzyl-Arvat",
        "support|list|–|Chemical Defence Company|Kyzyl-Arvat",
        "support|list|–|Maintenance and Recovery Battalion|Kyzyl-Arvat",
        "medical|bn|–|Medical Battalion|Kyzyl-Arvat",
        "train|bn|–|Motor Transport Battalion|Kazandzhik"],"support")
    ]);
  R("late-cold-war",1980,"58","58th Motor Rifle Division","mech","division","Kyzyl-Arvat",
    "The new supply battalion succeeded the motor transport battalion. Other supporting arms remained distributed across the division.",[history,corps],[
      G("Regiments",["mech|reg|160|160th Motor Rifle Regiment|Kazandzhik",
        "mech|reg|161|161st Motor Rifle Regiment|Kyzyl-Arvat",
        "mech|reg|162|162nd Motor Rifle Regiment|Nebit-Dag",
        "armor|reg|231|231st Guards Tank Regiment|Kazandzhik",
        "art|reg|1072|1072nd Guards Artillery Regiment|Kyzyl-Arvat",
        "aa|reg|999|999th Air Defence Artillery Regiment|Kyzyl-Arvat"],"mech"),
      G("Divisional troops",["support|list|307|307th Missile Battalion|Kyzyl-Arvat",
        "at|bn|–|Anti-Tank Artillery Battalion|Kyzyl-Arvat",
        "recon|bn|–|Reconnaissance Battalion|Kyzyl-Arvat",
        "pioneer|bn|481|481st Engineer Battalion|Kyzyl-Arvat",
        "signal|bn|766|766th Signal Battalion|Kyzyl-Arvat",
        "support|list|–|Chemical Defence Company|Kyzyl-Arvat",
        "support|list|–|Maintenance and Recovery Battalion|Kyzyl-Arvat",
        "medical|bn|–|Medical Battalion|Kyzyl-Arvat",
        "train|bn|–|Supply Battalion|Kazandzhik"],"support")
    ]);
  R("late-cold-war",1988,"58","58th Motor Rifle Division","mech","division","Kyzyl-Arvat",
    "The air defence regiment now used missiles. The division reported to the 36th Army Corps, established at Ashkhabad in 1982.",[history,corps],[
      G("Regiments",["mech|reg|160|160th Motor Rifle Regiment|Kazandzhik",
        "mech|reg|161|161st Motor Rifle Regiment|Kyzyl-Arvat",
        "mech|reg|162|162nd Motor Rifle Regiment|Nebit-Dag",
        "armor|reg|231|231st Guards Tank Regiment|Kazandzhik",
        "art|reg|1072|1072nd Guards Artillery Regiment|Kyzyl-Arvat",
        "aa|reg|999|999th Air Defence Missile Regiment|Kyzyl-Arvat"],"mech"),
      G("Divisional troops",["support|list|307|307th Missile Battalion|Kyzyl-Arvat",
        "at|bn|–|Anti-Tank Artillery Battalion|Kyzyl-Arvat",
        "recon|bn|–|Reconnaissance Battalion|Kyzyl-Arvat",
        "pioneer|bn|481|481st Engineer Battalion|Kyzyl-Arvat",
        "signal|bn|766|766th Signal Battalion|Kyzyl-Arvat",
        "support|list|–|Chemical Defence Company|Kyzyl-Arvat",
        "support|list|–|Maintenance and Recovery Battalion|Kyzyl-Arvat",
        "medical|bn|–|Medical Battalion|Kyzyl-Arvat",
        "train|bn|–|Supply Battalion|Kazandzhik"],"support")
    ]);
  R("independence",1992,"58","58th Motor Rifle Division · handover","mech","division","Kyzyl-Arvat",
    "The division passed to Turkmenistan in June 1992. The three rifle regiments below trace the former Soviet formation. Company charts illustrate the inherited organisation. The transfer notice gives no new strength return.",[history],[
      G("Regimental lineages",["mech|reg|160|160th Motor Rifle Regiment","mech|reg|161|161st Motor Rifle Regiment","mech|reg|162|162nd Motor Rifle Regiment"],"mech")
    ],"June 1992");

  R("empire",1913,"17","17th Turkestan Rifle Regiment","inf","reg","Askhabad · Transcaspian Province",
    "The regiment combined the former 1st and 2nd Transcaspian Rifle Battalions in 1910. The return places the regiment in Askhabad in February 1913. Company assignments are illustrative.",
    [["Regiment.ru · 17th Turkestan Rifles, station and formation history","https://mail.regiment.ru/reg/II/G/17/1.htm"]],[
      G("Rifle regiment",[
        "inf|reg|17|17th Turkestan Rifle Regiment|Two former Transcaspian battalions|2|4"
      ],"inf")
    ],"1 February 1913");
  R("world-war-ii",1942,"97","97th Cavalry Division · Turkmen national formation","cav","division","Central Asian Military District reserve",
    "The division remained in reserve from August to December. The formation history identifies two of the three regiments. The third is left unnumbered. Squadron layouts are illustrative.",
    [["97th Cavalry Division · regiments and reserve service","https://en.wikipedia.org/wiki/97th_Cavalry_Division"]],[
      G("Mounted regiments",[
        "cav|reg|279|279th Cavalry Regiment",
        "cav|reg|298|298th Cavalry Regiment",
        "cav|reg|–|Cavalry regiment · number unrecorded"
      ],"cav")
    ],"August–December 1942");
  R("independence",1996,"TM","Turkmen Army · land forces","army","army","Ashgabat · Gushgy · Gyzylarbat",
    "The country study gives an army strength of about 11,000 and identifies the three motor rifle divisions by garrison. The diagrams below regimental level are illustrative.",
    [["Library of Congress · Turkmenistan country study, army organisation","https://www.marines.mil/Portals/1/Publications/Kazakstan%2C%20Kyrgystan%2C%20Tajikistan%2C%20Turkmenistan%2C%20and%20Uzbekistan%20Study_5.pdf#page=30"]],[
      G("Corps headquarters and divisions",[
        "hq|list|HQ|Army corps headquarters",
        "mech|list|A|Motor Rifle Division · Ashgabat",
        "mech|list|G|Motor Rifle Division · Gushgy",
        "mech|list|Gy|Motor Rifle Division · Gyzylarbat"
      ],"mech"),
      G("Army support",[
        "art|list|A|Artillery brigade",
        "art|reg|R|Multiple rocket launcher regiment",
        "at|reg|AT|Anti-tank regiment",
        "pioneer|list|E|Engineer brigade",
        "air|co|H|Independent helicopter squadron",
        "signal|list|S|Signals elements",
        "recon|list|R|Reconnaissance elements",
        "train|list|L|Logistics elements"
      ],"art")
    ]);
})();
