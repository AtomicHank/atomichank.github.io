"use strict";
(()=>{
  const {R,G}=window.Century;
  const pr=["Andrey Ganin · the suppression of the 1916 uprising","https://orenbkazak.narod.ru/PDF/Turkestan.pdf#page=11"];
  const orig=["Nazarbek Tunteev · early Kyrgyz cavalry","https://ru.sputnik.kg/20230817/voennaya-istoriya-voennaya-intelligentsiya-kyrgyzstanskiy-divizion-ofitsery-1077864062.html"];
  const frunze=["385th Rifle Division · order of battle at formation","https://en.wikipedia.org/wiki/385th_Rifle_Division"];
  const div=["Historical account of the 385th Rifle Division","https://imomi.unn.ru/wp-content/uploads/2017/docs/Yunovidov_A%20lonely%20war.pdf#page=25"];
  const handbook=["British War Office · Handbook of the Russian Army, 1914 · Turkistan district","https://djvu.online/file/JRHw6pduTwLNk"];
  const horse=["E. Drig · Red Army cavalry and national formations, 1924–35","https://unialm.com/pages/articles/drigef_019.html"];
  const history=["Michael Holm · 8th Guards Motor Rifle Division · dated organisations and garrisons","https://www.ww2.dk/new/army/msd/8gvmsd.htm"];
  const joint=["Stimson Center · the joint Central Asian battalion and the 1997 exercise","https://www.stimson.org/wp-content/files/CBMHandbook3-1998-kangas.pdf#page=2"];
  R("empire",1914,"20","20th Turkestan Rifles · detached companies","inf","reg","Pishpek and Naryn",
    "The Russian Army handbook locates the parent regiment at Verny. It records one detached company at each of these posts. The letters identify places.",[handbook],[
      G("Outlying posts",["inf|co|P|Pishpek company","inf|co|N|Naryn company"])
    ]);
  R("empire",1916,"S","Semirechye · reinforcements","cav","list","Pishpek–Tokmak road and Naryn region",
    "Imperial troops suppressed the uprising across Semirechye. These units reinforced the region as a whole. Only part of that force operated in present-day Kyrgyzstan.",[pr],[
      G("Reinforcements",["cav|reg|7|7th Orenburg Cossacks","cav|reg|9|9th Siberian Cossacks","horseArt|co|B|Cossack battery","mg|list|MG|Two machine gun detachments"],"cav")
    ]);
  R("red-army",1925,"K","Kyrgyz cavalry squadron","cav","co","Pishpek",
    "The first national squadron grew into a larger cavalry detachment in 1927. It became a regiment in 1932.",[orig,horse],[
      G("National formation",["cav|co|K|Kyrgyz Cavalry Squadron"],"cav")
    ]);
  R("red-army",1932,"8","8th Mountain Cavalry Division","cav","division","Central Asian Military District",
    "The Kyrgyz regiment served beside two numbered cavalry regiments after the district reorganisation.",[horse,orig],[
      G("Cavalry regiments",["cav|reg|K|Kyrgyz Cavalry Regiment","cav|reg|82|82nd Cavalry Regiment","cav|reg|84|84th Cavalry Regiment"],"cav")
    ]);
  R("world-war-ii",1941,"385","385th Rifle Division","inf","division","Frunze",
    "Formation began in August. The division moved west in November, leaving the district where it had raised its regiments.",[frunze,div],[
      G("Rifle regiments",["inf|reg|1266|1266th Rifle Regiment","inf|reg|1268|1268th Rifle Regiment","inf|reg|1270|1270th Rifle Regiment"]),
      G("Artillery",["art|reg|948|948th Artillery Regiment"],"art")
    ],"August 1941");
  R("cold-war",1970,"8","8th Guards Motor Rifle Division","mech","division","Frunze",
    "The division moved from Estonia to Frunze in 1967. The new 4th took the place of the 254th, which stayed behind. This formation inherited Panfilov’s honours in 1960.",[history],[
      G("Regiments",["mech|reg|4|4th Motor Rifle Regiment|Rybachye",
        "mech|reg|23|23rd Guards Motor Rifle Regiment|Kurday",
        "mech|reg|282|282nd Guards Motor Rifle Regiment|Frunze",
        "armor|reg|50|50th Guards Tank Regiment|Kurday",
        "art|reg|14|14th Guards Artillery Regiment|Rybachye",
        "aa|reg|1059|1059th Guards Air Defence Artillery Regiment|Kurday"],"mech"),
      G("Divisional troops",["support|list|965|965th Missile Battalion|Rybachye",
        "recon|bn|793|793rd Reconnaissance Battalion|Rybachye",
        "pioneer|bn|32|32nd Guards Engineer Battalion|Rybachye",
        "signal|bn|41|41st Guards Signal Battalion|Rybachye",
        "support|list|–|Chemical Defence Company|Rybachye",
        "support|list|300|300th Maintenance and Recovery Battalion|Kurday",
        "medical|bn|–|Medical Battalion|Rybachye",
        "train|bn|–|Motor Transport Battalion|Rybachye"],"support")
    ]);
  R("late-cold-war",1980,"8","8th Guards Motor Rifle Division","mech","division","Frunze",
    "The 4th at Rybachye served alongside two Guards rifle regiments. The division also maintained equipment across the republican boundary in Kazakhstan.",[history],[
      G("Regiments",["mech|reg|4|4th Motor Rifle Regiment|Rybachye",
        "mech|reg|23|23rd Guards Motor Rifle Regiment|Kurday",
        "mech|reg|282|282nd Guards Motor Rifle Regiment|Frunze",
        "armor|reg|50|50th Guards Tank Regiment|Kurday",
        "art|reg|14|14th Guards Artillery Regiment|Rybachye",
        "aa|reg|1059|1059th Guards Air Defence Artillery Regiment|Kurday"],"mech"),
      G("Divisional troops",["support|list|965|965th Missile Battalion|Rybachye",
        "at|bn|689|689th Anti-Tank Artillery Battalion|Rybachye",
        "recon|bn|793|793rd Reconnaissance Battalion|Rybachye",
        "pioneer|bn|32|32nd Guards Engineer Battalion|Rybachye",
        "signal|bn|41|41st Guards Signal Battalion|Rybachye",
        "support|list|–|Chemical Defence Company|Rybachye",
        "support|list|300|300th Maintenance and Recovery Battalion|Kurday",
        "medical|bn|–|Medical Battalion|Rybachye",
        "train|bn|–|Supply Battalion|Rybachye"],"support")
    ]);
  R("late-cold-war",1988,"8","8th Guards Motor Rifle Division","mech","division","Frunze",
    "The return distinguishes the 1059th missile regiment from the 965th missile battalion. The former provided air defence.",[history],[
      G("Regiments",["mech|reg|4|4th Motor Rifle Regiment|Rybachye",
        "mech|reg|23|23rd Guards Motor Rifle Regiment|Kurday",
        "mech|reg|282|282nd Guards Motor Rifle Regiment|Frunze",
        "armor|reg|50|50th Guards Tank Regiment|Kurday",
        "art|reg|14|14th Guards Artillery Regiment|Rybachye",
        "aa|reg|1059|1059th Guards Air Defence Missile Regiment|Kurday"],"mech"),
      G("Divisional troops",["support|list|965|965th Missile Battalion|Rybachye",
        "at|bn|689|689th Anti-Tank Artillery Battalion|Rybachye",
        "recon|bn|793|793rd Reconnaissance Battalion|Rybachye",
        "pioneer|bn|32|32nd Guards Engineer Battalion|Rybachye",
        "signal|bn|41|41st Guards Signal Battalion|Rybachye",
        "support|list|–|Chemical Defence Company|Rybachye",
        "support|list|300|300th Maintenance and Recovery Battalion|Kurday",
        "medical|bn|–|Medical Battalion|Rybachye",
        "train|bn|–|Supply Battalion|Rybachye"],"support")
    ]);
  R("independence",1992,"8","8th Guards Motor Rifle Division · handover","mech","division","Frunze",
    "The division passed to Kyrgyzstan in June 1992. The three rifle regiments below trace the former Soviet formation. Company charts illustrate the inherited organisation. The transfer notice gives no new strength return.",[history],[
      G("Regimental lineages",["mech|reg|4|4th Motor Rifle Regiment","mech|reg|23|23rd Guards Motor Rifle Regiment","mech|reg|282|282nd Guards Motor Rifle Regiment"],"mech")
    ],"June 1992");
  R("independence",1997,"CB","CENTRASBAT · Kyrgyzstan","inf","bn","Southern Kazakhstan",
    "Kazakhstan, Kyrgyzstan and Uzbekistan supplied one combat company each. The battalion total of 530 included support personnel. Only the local contingent expands here.",[joint],[
      G("Joint battalion",["inf|list|KZ|Kazakhstan · combat company","inf|co|KG|Kyrgyzstan · combat company","inf|list|UZ|Uzbekistan · combat company","support|list|S|Shared support elements"])
    ],"CENTRASBAT 97");

  R("cold-war",1967,"8","8th Guards Motor Rifle Division · transfer","mech","division","Frunze · transfer from Estonia",
    "When the division moved in May, the 254th Guards Motor Rifle Regiment stayed behind. The new 4th took its place. The card isolates the change in regimental assignment.",
    [["Michael Holm · 8th Guards Motorised Rifle Division, 1967 transfer","https://www.ww2.dk/new/army/msd/8gvmsd.htm"]],[
      G("Incoming regiment",[
        "mech|reg|4|4th Motor Rifle Regiment|Newly formed replacement"
      ],"mech"),
      G("Retained in Estonia",[
        "mech|list|254|254th Guards Motor Rifle Regiment|Transferred to the new 144th Motor Rifle Division"
      ],"mech")
    ],"May 1967");

  R("world-war-ii",1942,"385","385th Rifle Division · Western Front","inf","division","10th Army · west of Moscow",
    "Raised at Frunze and staffed mainly by Kyrgyz personnel, the division reached 10th Army in early February. The roster uses the original battery and signals designations before the later changes.",
    [["385th Rifle Division · formation, unit list and assignment to 10th Army","https://en.wikipedia.org/wiki/385th_Rifle_Division"]],[
      G("Rifle regiments",[
        "inf|reg|1266|Rifle regiment 1266",
        "inf|reg|1268|Rifle regiment 1268",
        "inf|reg|1270|Rifle regiment 1270"
      ],"inf"),
      G("Artillery and field units",[
        "art|reg|948|948th Artillery Regiment",
        "at|bn|403|403rd Anti-Tank Battalion",
        "aa|co|456|456th Anti-Aircraft Battery",
        "recon|co|447|447th Reconnaissance Company",
        "pioneer|bn|665|665th Sapper Battalion",
        "signal|bn|836|836th Signal Battalion"
      ],"art"),
      G("Divisional services",[
        "medical|bn|470|470th Medical Battalion",
        "pioneer|co|463|463rd Chemical Protection Company",
        "train|co|500|500th Motor Transport Company",
        "train|list|252|252nd Field Bakery",
        "medical|list|808|808th Veterinary Hospital",
        "support|list|1417|1417th Field Postal Station",
        "support|list|756|756th State Bank Field Office"
      ],"train")
    ],"February 1942");
})();
