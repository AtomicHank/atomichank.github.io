"use strict";
(()=>{
  const {R,G}=window.Century;
  const w1="world-war-i",w2="world-war-ii",un="peacekeeping",late="modern";
  const northey=["Northey and Morris · The Gurkhas, Nepalese contingents","https://pahar.in/pahar/Books%20and%20Articles/Nepal/1928%20The%20Gurkhas--their%20manners%20customs%20and%20country%20by%20Northey%20s.pdf#page=376"];
  const mem=["Under Ten Viceroys · training at Dehra Dun and Abbottabad","https://www.electricscotland.com/history/scotreg/Gurkha.pdf#page=170"];
  const betham=["Sir Geoffrey Betham · Nepal, 1948","https://pahar.in/pahar/Journals/Royal%20Central%20Asian%20Society%20Journal%201904-1962/1948%20Journal%20of%20the%20Royal%20Central%20Asian%20Society%20Vol%2035%20s.pdf#page=26"];
  const ifa=["Institute of Foreign Affairs, Nepal · 200 Years of Nepal–Britain Relations, pp. 28–29","https://ifa.gov.np/media/publications/documents/200_Years_of_Nepal-Britain_Relations_A_Way_Forward.pdf#page=36"];
  const leonard=["Leonard · Nepal and the Gurkhas, appendix C","https://pahar.in/pahar/Books%20and%20Articles/Nepal/1965%20Nepal%20and%20the%20Gurkhas%20by%20Leonard%20s.pdf#page=172"];
  const peace=["Embassy of Nepal · Nepalese peacekeepers in the Middle East","https://il.nepalembassy.gov.np/wp-content/uploads/2021/09/BOOK_FINAL.pdf#page=165"];
  const study=["Federal Research Division · Nepal and Bhutan, force dispositions","https://tile.loc.gov/storage-services/master/frd/frdcstdy/ne/nepalbhutancount00sava/nepalbhutancount00sava.pdf#page=260"];
  const slots=n=>Array.from({length:n},(_,i)=>`inf|bn|${i+1}|Battalion ${i+1}|Position in this grouping`);
  R(w1,1915,"N","First contingent · Indian garrisons","command","list","Kathmandu to British India",
    "General Baber Shumsher commanded the Nepalese contingent. Four units went to the North-West Frontier and two to the United Provinces. These units remained part of Nepal’s army. The Gurkha regiments of the British Indian Army had separate establishments.",[northey,mem],[
      G("Known units in the contingent",["inf|bn|1|1st Rifles","inf|bn|KB|Kali Bahadur"]),
      G("Area commanders",["command|list|P|General Padma Shumsher|North-West Frontier","command|list|T|General Tej Shumsher|United Provinces"])
    ],"March 1915");
  R(w1,1915,"DD","Dehra Dun · first arrivals","inf","list","United Provinces",
    "The brigade commander recalled two battalions of 1,060 each. Their numbers here indicate positions in the contingent. The company diagrams illustrate organisation only.",[mem],[
      G("Garrison battalions",slots(2))
    ],"April 1915");
  R(w1,1916,"N","Second contingent · reinforcements","inf","list","Dehra Dun and Abbottabad",
    "Two additional battalions went to each station. Periodic drafts kept both contingents up to strength. This roster covers the additions only.",[mem,northey],[
      G("Dehra Dun",slots(2)),G("Abbottabad",slots(2))
    ],"1916 · reinforcements");
  R(w1,1917,"MD","Mahindra Dal · Waziristan","inf","bn","North-West Frontier",
    "Northey and Morris single out the Mahindra Dal contingent among the Nepalese units that took part in the campaign.",[northey],[
      G("Nepalese troops",["inf|bn|MD|Mahindra Dal"])
    ]);
  R(w2,1939,"N","Offer of eight battalions","command","list","Kathmandu",
    "Prime Minister Juddha Shumsher renewed his 1938 offer to send Nepalese troops under their own officers. The contingent moved to India the following March.",[betham],[
      G("Proposed contingent",["inf|list|8|Eight infantry battalions|For the internal defence of India"])
    ]);
  R(w2,1940,"N","Nepalese contingent · two brigades","command","list","India",
    "General Bahadur Shumsher took eight battalions to India. The source names both brigade commanders. The chart divides the eight battalions equally for illustration.",[betham],[
      G("Major General Brahma Shumsher",slots(4),"inf","brigade","B"),G("Major General Ekraj Shumsher",slots(4),"inf","brigade","E")
    ],"March 1940");
  R(w2,1944,"S","Sher Battalion · Assam","inf","bn","Assam",
    "The battalion history identifies Sher in Assam during the 1944 campaign.",[leonard,ifa],[
      G("Nepalese infantry",["inf|bn|S|Sher Battalion"])
    ]);
  R(w2,1945,"N","Nepalese units · India and Burma","command","list","Fourteenth Army theatre",
    "This campaign list follows Nepal’s Institute of Foreign Affairs. Jagannath performed engineering duties, including road and bridge work. Most troops had returned to Kathmandu by October.",[ifa,leonard],[
      G("Infantry",["inf|bn|MD|Mahindra Dal","inf|bn|S|Sher","inf|bn|KB|Kali Bahadur"]),
      G("Engineers",["pioneer|bn|J|Jagannath Battalion|Field construction"],"pioneer")
    ],"Campaign to October 1945");
  R(un,1958,"UN","First United Nations observers","command","list","Middle East",
    "Nepal began its UN service with five military observers. The first full battalion followed in 1974.",[peace],[
      G("Observer group",[{kind:"command",level:"co",short:"UN",title:"Military observers",roll:[["Observers",5,"officer"]],note:"Individual officers on UN service."}])
    ]);
  R(un,1965,"RN","Royal Nepalese Army · selected battalion lineages","inf","list","Nepal",
    "Leonard recorded a selection of the army’s older battalions in 1965. Sri Nath was the senior unit. Sher had seen service in both world wars.",[leonard],[
      G("Battalions in the regimental account",["inf|bn|SN|Sri Nath Battalion","inf|bn|S|Sher Battalion"])
    ]);
  R(un,1974,"PG","Purano Gorakh Battalion · UNEF II","inf","bn","Sinai, Egypt",
    "Purano Gorakh was Nepal’s first formed battalion on United Nations peacekeeping service.",[peace],[
      G("United Nations Emergency Force",["inf|bn|PG|Purano Gorakh Battalion"])
    ]);
  R(un,1978,"UN","First contingent in Lebanon","inf","list","Southern Lebanon",
    "Nepal joined the United Nations Interim Force in Lebanon. A later army survey describes the rotation of personnel through the battalion.",[peace,study],[
      G("UNIFIL",["inf|bn|NP|Nepalese infantry contingent"])
    ]);
  R(late,1991,"RNA","Royal Nepalese Army · field brigades","army","army","Nepal",
    "The country study lists about 35,000 personnel and fourteen infantry brigades. The army skipped numbers 8 and 12. The source identifies specialist units at army level without assigning them to individual brigades.",[study],[
      G("Infantry brigades",[1,2,3,4,5,6,7,9,10,11,13,14,15,16].map(n=>`inf|list|${n}|Infantry brigade ${n}`)),
      G("Mobile and independent units",["airborne|bn|AB|Airborne battalion","recon|co|AC|Armoured car company","inf|co|I|Independent infantry company · example","inf|list|SF|Special forces"]),
      G("Technical arms",["aa|bn|AD|Air defence regiment","signal|bn|S|Signal battalion","train|bn|T|Transport regiment"])
    ]);
  R(late,1991,"UN","UNIFIL · rotating battalion","inf","bn","Southern Lebanon",
    "One army battalion served on the UN mission. Personnel from across the army rotated through it on six-month tours.",[study,peace],[
      G("Overseas service",["inf|bn|NP|Nepalese infantry battalion · UNIFIL"])
    ]);

  R("modern",1996,"UNI","UNIFIL · UN Interim Force in Lebanon","command","list","Southern Lebanon",
    "The UN listed 4,483 troops across nine contributing countries. Poland had assumed the Norwegian maintenance role in May.",
    [["UN Security Council · S/1996/575, force composition","https://digitallibrary.un.org/record/218489/files/S_1996_575-EN.pdf#page=7"]],[
      G("National contingent",[
        {kind:"inf",level:"co",short:"T",title:"Troops",roll:[["Troops",600,"soldier",10]],note:"600 personnel in the national return."}
      ],"command")
    ],"July 1996");
  R("modern",2000,"UNT","UNTAET · UN Transitional Administration in East Timor","command","list","East Timor",
    "The return counts all military personnel including observers. The national figure does not specify their distribution among units.",
    [["UN Security Council · S/2000/738, paragraph 55","https://digitallibrary.un.org/record/419525/files/S_2000_738-EN.pdf#page=8"]],[
      G("National contingent",[
        {kind:"inf",level:"co",short:"T",title:"Troops",roll:[["All military personnel",168,"soldier",1]],note:"168 personnel in the national return."}
      ],"command")
    ],"July 2000");
})();
