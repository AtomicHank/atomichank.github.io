"use strict";
(()=>{
  const {R,G}=window.Century;
  const study=n=>["Library of Congress · Ethiopia, a country study, PDF p. "+n,"https://tile.loc.gov/storage-services/master/frd/frdcstdy/et/ethiopiacountrys00ofca_0/ethiopiacountrys00ofca_0.pdf#page="+n];
  const guard=["The Italian Invasion of Abyssinia · the Imperial Guard","https://sahistory.org.za/sites/default/files/archive-files3/_the_italian_invasion_of_abyssinia_1935-36bookos-z1.org_.pdf#page=16"];
  const oob=["Nevington War Museum · Ethiopian mobilisation","https://www.nevingtonwarmuseum.com/abyssinian-order-of-battle-1935.html"];
  const kg=["Kagnew battalions · rotations in Korea","https://en.wikipedia.org/wiki/Kagnew_Battalion"];
  const army=["Ethiopian Army · revolutionary armies and corps","https://en.wikipedia.org/wiki/Ethiopian_Army"];
  const border=["Africa Confidential · The border war, vol. 40, no. 22","https://library.fes.de/libalt/journals/swetsfulltext/6654766.pdf#page=2"];
  const ao=["Leland Ness · Italian East Africa, July 1940 return and colonial battalion","https://tacticalorganization.com/wp-content/uploads/2023/07/Italy-Colonial-Foreign-text.pdf#page=5"];
  const regiments=()=>[1,2,3].map(i=>`guards|bn|${i}|Imperial Guard Battalion ${i}`);
  R("imperial",1917,"IB","Imperial Bodyguard · standing force","guards","list","Addis Ababa",
    "Ras Tafari recruited a force under his direct command. Some of the men had served in the British campaign in East Africa.",[study(317)],[
      G("Regent’s household",["guards|list|IB|Imperial Bodyguard"],"guards")
    ]);
  R("imperial",1930,"KZ","Kebur Zabagna · Belgian training mission","guards","list","Addis Ababa",
    "Major Polet’s training mission reorganised part of the guard. The new establishment included mounted troops and a military band alongside the infantry.",[study(317),guard],[
      G("Guard elements",["guards|bn|I|Guard infantry battalion","cav|co|C|Cavalry squadron","support|list|B|Military band"],"guards")
    ]);
  R("invasion",1935,"KZ","Imperial Guard · mobilisation","guards","list","Addis Ababa",
    "The emperor held the three regular battalions at the capital. Asfau Wolde Giorghis commanded the second. The cadet school later provided officers for a separate wartime battalion.",[guard,oob],[
      G("Regular battalions",regiments(),"guards"),
      G("Training establishment",["inf|list|C|Cadet school"])
    ]);
  R("invasion",1935,"N","Northern armies · provincial mobilisation","inf","army","Northern front",
    "Ras Imru led the left, Ras Mulugeta the centre and Ras Kassa the right. Provincial leaders brought their own contingents, which differed widely in training and arms.",[oob,study(317)],[
      G("Army of the Left",["inf|list|G|Gojjam provincial troops","inf|list|WS|Wolqayt and Semien force|Ayalew Birru","inf|list|GL|Gojjam levies|Gessesse Belew"]),
      G("Other commands",["inf|list|C|Army of the Centre · Mahel Sefari","inf|list|R|Army of the Right"])
    ]);
  R("invasion",1936,"KZ","Imperial Guard · Maychew","guards","list","Maychew, Tigray",
    "The guard fought the 2nd Eritrean Division and subsequently covered the withdrawal. The charts use the three-battalion establishment and make no estimate of remaining strength.",
    [oob,["Kebur Zabagna · battle of Maychew","https://en.wikipedia.org/wiki/Kebur_Zabagna"]],[G("Guard establishment",regiments(),"guards")],"31 March 1936");
  for(const [n,ids] of [[2,[4,5,9,10]],[13,[20,39,48]],[14,[37,64,83]],[15,[38,40,49,142]],[70,[62,140,143]]]){
    R("invasion",1940,n,"Colonial Brigade "+n+" · Harar command","inf","brigade","Harar, Italian East Africa",
      "An Italian formation stationed in occupied Ethiopia. Its battalions drew recruits from across Italian East Africa. The colonial rifle companies had two platoons and the battalion had a separate machine gun company.",[ao],[
        G("Colonial infantry",ids.map(i=>`inf|bn|${i}|Colonial Infantry Battalion ${i}`)),
        G("Fire support",[`art|bn|${n}|Colonial Pack Artillery Battalion ${n}|Three batteries`,...(n===15?["mortar|co|M|Mortar company"]:[])],"art")
      ],"July 1940","it");
  }
  R("restoration",1950,"IG","Imperial armed forces · Korean War mobilisation","command","army","Ethiopia",
    "The emperor offered a volunteer infantry battalion to the United Nations. The Imperial Bodyguard supplied most of its officers and men.",[study(318),kg],[
      G("Home forces",["guards|list|IG|Imperial Bodyguard Division","inf|list|A|Three army divisions","inf|list|TA|Territorial Army","airforce|list|AF|Air force"]),
      G("Volunteer force",["inf|bn|K|Kagnew Battalion · forming"])
    ]);
  [1,2,3].forEach(n=>R("restoration",1950+n,n,["","1st","2nd","3rd"][n]+" Kagnew Battalion","inf","bn","United Nations Command · Korea",
    "Ethiopia rotated its battalions through the US 7th Infantry Division. "+(n===3?"The third contingent remained after the armistice and served into 1954.":"This card covers one contingent during its year of arrival."),[kg,study(318)],[
      G("Ethiopian infantry",[`inf|bn|${n}|Kagnew Battalion ${n}|Imperial Bodyguard volunteers`])
    ]));
  R("restoration",1960,"UN","Ethiopian contingent · ONUC","guards","list","Republic of the Congo",
    "About 3,000 Imperial Bodyguard personnel served in the Congo over four years. This figure covers successive deployments. Ethiopia also contributed aircraft and personnel.",[study(318)],[
      G("Peacekeeping contributions",["guards|list|IG|Imperial Bodyguard contingents","airforce|list|AF|Air force squadron detachment"])
    ],"1960–64");
  const corps=[[1,"Harar",[601,602]],[2,"Asmara",[606,607,608,609,610]],[3,"Kombolcha",[603,604,605]],[4,"Nekemte",[611,612,614]]];
  for(const [n,station,ids] of corps){
    R("derg",1988,n,["","First","Second","Third","Fourth"][n]+" Revolutionary Army","command","army",station,
      "The corps assignments follow the 1988 return. Reorganisation and frequent transfers changed the composition of the field armies before 1991.",[army,study(322)],[
        G("Subordinate corps",ids.map(i=>`command|list|${i}|Corps ${i}`),"command")
      ]);
  }
  R("derg",1991,"HQ","National army · final establishment","command","army","Ethiopia and Eritrea",
    "The country study reports five armies, 31 infantry divisions and eight commando brigades. Separate totals cover 32 tank, 40 artillery and 12 air defence battalions. One example of each support arm illustrates these totals.",[study(322),army],[
      G("Field commands",[...corps,[5,"Gondar"]].map(([n,city])=>`command|list|${n}|Revolutionary Army ${n}|${city}`),"command"),
      G("Support battalions · examples",["armor|bn|T|Tank battalion","art|bn|A|Artillery battalion","aa|bn|AD|Air defence battalion"])
    ],"Early 1991");
  R("federal",1999,"B","Badme front · June fighting","command","list","Merab–Setit sector",
    "General Samora Yunus commanded the Ethiopian forces. The contemporary account identifies three divisions by number and reports that reinforcements brought the total to seven.",[border],[
      G("Identified divisions",[21,22,23].map(n=>`inf|list|${n}|Division ${n}`)),
      G("Reinforcements",["inf|list|R|Four other divisions"])
    ],"June 1999");
  R("federal",1999,"D","Field division · border war establishment","inf","division","Eritrean front",
    "Africa Confidential estimated about 10,000 troops at full strength. It counted three infantry brigades and a mechanised brigade per division. The two battalions below illustrate the arms represented.",[border],[
      G("Brigade establishment",["inf|list|I|Three infantry brigades","mech|list|M|Mechanised brigade"]),
      G("Illustrative battalions",["inf|bn|I|Infantry battalion","mech|bn|M|Mechanised battalion"])
    ]);
  R("federal",2000,"W","Western front · Barentu offensive","inf","list","Western Eritrea",
    "Major Shegaw Guale’s infantry operated with air and heavy artillery support. The contemporary estimate of 350,000 covers the entire Ethiopian Army. The dispatch gives no battalion numbers or strength for the assault force.",
    [["Associated Press · Andrew England at Barentu, 22 May 2000","https://www.geocities.ws/dagmawi.geo/NewsMay2000/Eritrea_Barentu_Battle.html"]],[
      G("Forces reported at Barentu",["inf|list|I|Infantry under Major Shegaw Guale","heavy|list|A|Heavy artillery support","airforce|list|F|Air support"]),
      G("National strength estimate",[{"kind":"army","level":"co","short":"E","title":"Ethiopian Army","roll":[["Estimated army strength",350000,"soldier",2500]],"note":"","companyRoll":false}],"army")
    ],"18 May 2000");
})();
