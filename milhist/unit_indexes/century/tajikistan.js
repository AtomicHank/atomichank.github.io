"use strict";
(()=>{
  const {R,G}=window.Century;
  const posts=["Angus Hamilton · Afghanistan, 1906 · Pamir posts","https://pahar.in/pahar/Books%20and%20Articles/Afghanistan/1906%20Afghanistan%20by%20Hamilton%20s.pdf#page=192"];
  const pamir=["Pamir detachment · command and stations","https://ru.wikipedia.org/wiki/%D0%9F%D0%B0%D0%BC%D0%B8%D1%80%D1%81%D0%BA%D0%B8%D0%B9_%D0%BE%D1%82%D1%80%D1%8F%D0%B4"];
  const orders=["Institute of History, Tajikistan · 1941 mobilisation","https://istorik.tarena.tj/sites/default/files/Book-Istorik/2018/muarrikh-majallai-ilm-1%2813%29-2018.pdf#page=114"];
  const war=["Tajik units on the Eastern Front","https://www.rsuh.ru/upload/main/ieivi/VOV_v%20sovr_istoriografii_SNG.pdf#page=74"];
  const guard=["Government of Tajikistan · formation of the armed forces","https://istilohot.tj/en/content/strengthening-state-independence"];
  const horse=["E. Drig · Red Army cavalry and national formations, 1924–35","https://unialm.com/pages/articles/drigef_019.html"];
  const history=["Michael Holm · 201st Motor Rifle Division · dated organisations and garrisons","https://www.ww2.dk/new/army/msd/201msd.htm"];
  R("empire",1906,"P","Pamir detachment · Langar Kisht","inf","list","Upper Oxus",
    "Hamilton recorded a small company of thirty at Langar Kisht. Its size illustrates the difference between a frontier post and a field company.",[posts,pamir],[
      G("Frontier posts",[{kind:"inf",level:"co",short:"L",title:"Langar Kisht company",companyRoll:true,roll:[["Garrison",30,"rifle"]],note:"Thirty soldiers at the post."},"hq|list|K|District headquarters at Khorog","inf|list|M|Murghab post"])
    ],"1906 account");
  R("red-army",1932,"7","7th Mountain Cavalry Division","cav","division","Stalinabad and Central Asia",
    "The Tajik Cavalry Regiment formed at Stalinabad, now Dushanbe. The two other regiments show its place in the division across the district.",[horse],[
      G("Mounted units",["cav|reg|TJ|Tajik Cavalry Regiment|Stalinabad","cav|reg|80|80th Cavalry Regiment","cav|reg|81|81st Cavalry Regiment"],"cav")
    ]);
  R("world-war-ii",1941,"TJ","Tajik mobilisation programme","command","list","Tajik SSR",
    "The August request called for two rifle brigades and a cavalry division. The separately listed wartime units drew on Tajik manpower and served under different commands.",[orders,war],[
      G("August programme",["inf|list|98|98th Separate Rifle Brigade","inf|list|99|99th Rifle Brigade","cav|list|104|104th Cavalry Division"]),
      G("Wartime units",["inf|bn|31|31st Separate Stalinabad Submachine Gun Battalion","cav|reg|45|45th Reserve Cavalry Regiment","mortar|reg|179|179th Mortar Regiment"])
    ],"August 1941 and subsequent service");
  R("independence",1995,"PG","Presidential Guard","guards","list","Dushanbe",
    "In January the government used the Interior Ministry’s rapid response brigade to form the Presidential Guard. The brigade number identifies its predecessor. The company view illustrates a guard element.",[guard],[
      G("Presidential Guard",["guards|co|G|Guard company · illustrative organisation","guards|list|3571|Former rapid response brigade · Unit 3571"],"guards")
    ],"January 1995");
  R("cold-war",1960,"124","124th Motor Rifle Division","mech","division","Dushanbe",
    "The 451st Mountain Rifle Regiment provided the nucleus of the new 124th in April. The division became the 201st in 1965.",[history],[
      G("Regiments",["mech|reg|92|92nd Motor Rifle Regiment|Dushanbe",
        "mech|reg|122|122nd Motor Rifle Regiment|Dushanbe",
        "mech|reg|191|191st Motor Rifle Regiment|Kurgan-Tyube",
        "armor|reg|401|401st Tank Regiment|Dushanbe",
        "art|reg|998|998th Artillery Regiment|Dushanbe",
        "aa|reg|990|990th Air Defence Artillery Regiment|Dushanbe"],"mech"),
      G("Divisional troops",["recon|bn|783|783rd Reconnaissance Battalion|Dushanbe",
        "pioneer|bn|541|541st Sapper Battalion|Dushanbe",
        "signal|bn|252|252nd Signal Battalion|Dushanbe",
        "support|list|114|114th Chemical Defence Company|Dushanbe",
        "medical|bn|99|99th Medical Battalion|Dushanbe",
        "train|bn|–|Motor Transport Battalion|Dushanbe"],"support")
    ]);
  R("cold-war",1970,"201","201st Motor Rifle Division","mech","division","Dushanbe",
    "The 201st held garrisons at Dushanbe, Kulyab and Kurgan-Tyube. The deployment to Afghanistan lay nearly a decade ahead.",[history],[
      G("Regiments",["mech|reg|92|92nd Motor Rifle Regiment|Dushanbe",
        "mech|reg|122|122nd Motor Rifle Regiment|Dushanbe",
        "mech|reg|191|191st Motor Rifle Regiment|Kurgan-Tyube",
        "armor|reg|401|401st Tank Regiment|Dushanbe",
        "art|reg|998|998th Artillery Regiment|Dushanbe",
        "aa|reg|990|990th Air Defence Artillery Regiment|Dushanbe"],"mech"),
      G("Divisional troops",["support|list|71|71st Missile Battalion|Dushanbe",
        "recon|bn|783|783rd Reconnaissance Battalion|Dushanbe",
        "pioneer|bn|541|541st Engineer Battalion|Dushanbe",
        "signal|bn|252|252nd Signal Battalion|Dushanbe",
        "support|list|114|114th Chemical Defence Company|Dushanbe",
        "support|list|340|340th Maintenance and Recovery Battalion|Dushanbe",
        "medical|bn|99|99th Medical Battalion|Dushanbe",
        "train|bn|–|Motor Transport Battalion|Dushanbe"],"support")
    ]);
  R("late-cold-war",1980,"201","201st Motor Rifle Division","mech","division","Dushanbe",
    "This roster shows the division at mobilisation. In January the 92nd stayed at Dushanbe as the division began moving south. Further exchanges followed before and after the crossing.",[history],[
      G("Regiments",["mech|reg|92|92nd Motor Rifle Regiment|Dushanbe",
        "mech|reg|122|122nd Motor Rifle Regiment|Kulyab",
        "mech|reg|191|191st Motor Rifle Regiment|Kurgan-Tyube",
        "armor|reg|401|401st Tank Regiment|Dushanbe",
        "art|reg|998|998th Artillery Regiment|Dushanbe",
        "aa|reg|990|990th Air Defence Artillery Regiment|Dushanbe"],"mech"),
      G("Divisional troops",["support|list|71|71st Missile Battalion|Dushanbe",
        "at|bn|370|370th Anti-Tank Artillery Battalion|Dushanbe",
        "recon|bn|783|783rd Reconnaissance Battalion|Dushanbe",
        "pioneer|bn|541|541st Engineer Battalion|Dushanbe",
        "signal|bn|252|252nd Signal Battalion|Dushanbe",
        "support|list|114|114th Chemical Defence Company|Dushanbe",
        "support|list|340|340th Maintenance and Recovery Battalion|Dushanbe",
        "medical|bn|99|99th Medical Battalion|Dushanbe",
        "train|bn|636|636th Supply Battalion|Dushanbe"],"support")
    ]);
  R("late-cold-war",1988,"201","201st Motor Rifle Division","mech","division","Afghanistan",
    "The field formation had changed since mobilisation. On return from Afghanistan the 122nd and 395th disbanded, and the 401st Tank Regiment rejoined.",[history],[
      G("Regiments",["mech|reg|122|122nd Motor Rifle Regiment|Tashkurgan",
        "mech|reg|149|149th Guards Motor Rifle Regiment|Kunduz",
        "mech|reg|395|395th Motor Rifle Regiment|Puli-Khumri",
        "armor|reg|234|234th Tank Regiment|Samarkand",
        "art|reg|998|998th Artillery Regiment|Kunduz",
        "aa|reg|990|990th Air Defence Artillery Regiment|Dushanbe"],"mech"),
      G("Divisional troops",["support|list|71|71st Missile Battalion|Dushanbe",
        "at|bn|370|370th Anti-Tank Artillery Battalion|Kunduz",
        "recon|bn|783|783rd Reconnaissance Battalion|Kunduz",
        "pioneer|bn|541|541st Engineer Battalion|Tashkurgan",
        "signal|bn|252|252nd Signal Battalion|Kunduz",
        "support|list|114|114th Flame-Throwing Company|Kunduz",
        "support|list|340|340th Maintenance and Recovery Battalion|Kunduz",
        "medical|bn|99|99th Medical Battalion|Kunduz",
        "train|bn|636|636th Supply Battalion|Kunduz"],"support")
    ]);
  R("independence",1992,"201","201st Motor Rifle Division","mech","division","Dushanbe",
    "Russia retained command of the division after the Soviet break-up. The 149th Guards and 191st served alongside the 92nd. The separate Tajik forces appear on their own cards.",[history],[
      G("Regiments",["mech|reg|92|92nd Motor Rifle Regiment|Dushanbe",
        "mech|reg|149|149th Guards Motor Rifle Regiment|Kulyab",
        "mech|reg|191|191st Motor Rifle Regiment|Kurgan-Tyube",
        "armor|reg|401|401st Tank Regiment|Dushanbe",
        "art|reg|998|998th Artillery Regiment|Dushanbe",
        "aa|reg|1098|1098th Air Defence Missile Regiment|Dushanbe"],"mech"),
      G("Divisional troops",["recon|bn|783|783rd Reconnaissance Battalion|Dushanbe",
        "pioneer|bn|541|541st Engineer Battalion|Dushanbe",
        "signal|bn|252|252nd Signal Battalion|Dushanbe",
        "support|list|114|114th Chemical Defence Company|Dushanbe",
        "signal|list|118|118th Electronic Warfare Company|Dushanbe",
        "support|list|340|340th Maintenance and Recovery Battalion|Dushanbe",
        "medical|bn|99|99th Medical Battalion|Dushanbe",
        "train|bn|636|636th Supply Battalion|Dushanbe"],"support")
    ], "1992","rus");

  R("empire",1902,"P","Pamir Detachment · establishment and return","inf","bn","Russian Turkestan · Pamirs",
    "The instructions authorised 184 named positions plus an unspecified number of local mounted auxiliaries. The return recorded 146 personnel. The two charts describe the same detachment and should be compared separately.",
    [["Pamir Detachment · 1902 instructions and recorded strength","https://ru.wikipedia.org/wiki/%D0%9F%D0%B0%D0%BC%D0%B8%D1%80%D1%81%D0%BA%D0%B8%D0%B9_%D0%BE%D1%82%D1%80%D1%8F%D0%B4"]],[
      G("Authorised establishment",[
        {kind:"inf",level:"co",short:"E",title:"184 specified positions",roll:[["Officers",7,"officer"],["Infantry",100,"rifle"],["Cossacks",72,"rider"],["Doctor and medical assistants",5,"officer"]],note:"Seven officers, 100 infantry, 72 Cossacks, one doctor and four assistants. Local mounted auxiliaries had no fixed number."}
      ],"inf"),
      G("Recorded strength",[
        {kind:"inf",level:"co",short:"R",title:"146 present",roll:[["Officers",6,"officer"],["Infantry",85,"rifle"],["Cossacks",51,"rider"],["Medical and veterinary staff",4,"officer"]],note:"One doctor, two medical assistants and a veterinary assistant accompanied the troops."}
      ],"inf")
    ]);
  R("red-army",1936,"47","47th Mountain Cavalry Regiment","cav","reg","20th Mountain Cavalry Division",
    "The Tajik national cavalry regiment became the 47th in the 1936 redesignation. It retained that number until 1939. Squadron and troop arrangements are illustrative.",
    [["291st Guards Motor Rifle Regiment · Tajik cavalry lineage and 1936 redesignation","https://ru.wikipedia.org/wiki/291-%D0%B9_%D0%B3%D0%B2%D0%B0%D1%80%D0%B4%D0%B5%D0%B9%D1%81%D0%BA%D0%B8%D0%B9_%D0%BC%D0%BE%D1%82%D0%BE%D1%81%D1%82%D1%80%D0%B5%D0%BB%D0%BA%D0%BE%D0%B2%D1%8B%D0%B9_%D0%BF%D0%BE%D0%BB%D0%BA"]],[
      G("Mountain cavalry",[
        "cav|reg|47|47th Mountain Cavalry Regiment|Former Tajik Cavalry Regiment"
      ],"cav")
    ]);

  R("world-war-ii",1942,"63","63rd Cavalry Division · field service","cav","division","Leninabad lineage · Caucasus",
    "The division drew on Leninabad in the Tajik SSR. The cavalry regiments appear with their wartime support. The later anti-aircraft, sapper and tank additions are excluded. Lower diagrams are illustrative.",
    [["63rd Cavalry Division · 214th, 220th and 223rd regiments","https://tnu.tj/Dissertatsii/ShermatovGN/ShermatovGN.pdf#page=131"],
      ["63rd Cavalry Division · field roster and dates of attachment","https://ru.wikipedia.org/wiki/63-%D1%8F_%D0%BA%D0%B0%D0%B2%D0%B0%D0%BB%D0%B5%D1%80%D0%B8%D0%B9%D1%81%D0%BA%D0%B0%D1%8F_%D0%B4%D0%B8%D0%B2%D0%B8%D0%B7%D0%B8%D1%8F"]],[
      G("Cavalry regiments",[
        "cav|reg|214|Cavalry regiment 214",
        "cav|reg|220|Cavalry regiment 220",
        "cav|reg|223|Cavalry regiment 223"
      ],"cav"),
      G("Divisional units",[
        "art|bn|65|65th Horse Artillery Battalion",
        "art|list|65|65th Artillery Park",
        "signal|list|47|47th Signal Half-Squadron",
        "medical|co|46|46th Medical Squadron",
        "pioneer|co|63|63rd Chemical Defence Squadron",
        "train|list|45|45th Supply Transport",
        "medical|list|251|251st Veterinary Infirmary",
        "support|list|182|182nd Field Postal Station"
      ],"art")
    ]);
})();
