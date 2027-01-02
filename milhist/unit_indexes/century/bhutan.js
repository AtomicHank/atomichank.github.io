"use strict";
(()=>{
  const {R,G}=window.Century;
  const levies=["Matteo Miele · forces in Haa and Trongsa, p. 63","https://www.academia.edu/118073741/The_ghosts_of_Changlimithang_a_brief_Anglo_Bhutanese_negotiation_during_the_British_Expedition_to_Tibet_of_1903_1904"];
  const early=["Military history of Bhutan · early recruitment and training","https://en.wikipedia.org/wiki/Military_history_of_Bhutan"];
  const ura=["Karma Ura · Leadership of the Wise Kings of Bhutan","https://www.scribd.com/document/369861479/Leadership-of-Wise-Kings-of-Bhutan-2nd-Ed-by-Dasho-Karma-Ura-2010-197pages"];
  const army=["Library of Congress · Royal Bhutan Army strength and stations","https://tile.loc.gov/storage-services/master/frd/frdcstdy/ne/nepalbhutancount00sava/nepalbhutancount00sava.pdf#page=386"];
  const militia=["Library of Congress · militia training and mobilisation","https://tile.loc.gov/storage-services/master/frd/frdcstdy/ne/nepalbhutancount00sava/nepalbhutancount00sava.pdf#page=389"];
  const T=(short,title,n,scale=1,kind="inf",role="rifle",label="Personnel")=>({kind,level:"co",short,title,roll:[[label,n,role,scale]],note:label+" · "+n});

  R("levies",1907,"D","Trongsa and Haa commands","inf","list","Trongsa and Haa",
    "Ugyen Wangchuck supplied these figures, published in 1907. The two counts describe forces available to local leaders. They do not represent a field army assembled on one day.",[levies,militia],[
      G("Local commands",[T("T","Trongsa Penlop",4000,40,"inf","rifle","Reported strength"),T("H","Haa Drungpa",300,3,"inf","rifle","Reported strength")])
    ],"1907 report");
  R("recruits",1943,"K","Kheng recruits at Trongsa","inf","list","Trongsa",
    "One account traces a recruiting party to 1943. Karma Ura places the army’s foundation in 1948. The Library of Congress dates the organisation of the regular force to the 1950s. This card shows the early party only.",[early,ura,army],[
      G("Recruited in Mongar",[T("K","Kheng contingent",30,1,"inf","rifle","Recruits")])
    ],"1943 account");
  R("militia",1958,"M","National militia","inf","list","Northern frontier",
    "Army officers trained in India instructed the militia. Its initial task was to guard the northern border. The 1967 reorganisation introduced three annual training periods followed by reserve service.",[militia],[
      G("Frontier defence",[T("M","Militia raised",5000,50,"inf","rifle","Mobilised")])
    ]);
  R("militia",1958,"R","Standing army plan","inf","list","Bhutan",
    "The government announced a recruitment target for a permanent force. This figure belongs to the plan and is separate from the militia raised that year.",[army],[
      G("Regular establishment",[T("R","Proposed standing army",2500,25,"inf","rifle","Planned strength")])
    ]);
  R("wings",1978,"RBA","Royal Bhutan Army · four operational wings","inf","list","Thimphu and the border districts",
    "The 1978 station list puts four operational wings under army headquarters. Each contained companies, platoons and sections. The battalion layouts illustrate the chain of command because the study gives no company counts.",[army],[
      G("Headquarters and training",["hq|list|HQ|Army headquarters · Thimphu","support|list|T|Training centre · Tencholing","police|list|P|Airport security · Paro"],"hq"),
      G("Operational wings",["inf|bn|1|Wing 1 · Changjukha","inf|bn|2|Wing 2 · Damthang","inf|bn|3|Wing 3 · Goinichawa","inf|bn|4|Wing 4 · Yonphula"])
    ]);
  R("border",1990,"RBA","Royal Bhutan Army · regular strength","inf","list","Bhutan",
    "The regular total excludes the militia. Army personnel also guarded Paro airport and assisted the police with internal security.",[army,militia],[
      G("Regular force",[T("R","Royal Bhutan Army",6000,50,"inf","rifle","Reported strength")]),
      G("Other service",["inf|list|M|Militia groups · additional volunteers"],"inf")
    ]);

  const regionalStudy=["Institute for Defence Studies and Analyses · India’s Neighbourhood, Bhutan","https://www.idsa.in/system/files/book/book_ArmiesofSA.pdf#page=99"];
  R("militia",1965,"P","Royal Bhutan Police · transfer from the army","police","list","Bhutan",
    "The government created a separate police force by transferring officers and troops from the Royal Bhutan Army. These 555 personnel should be counted once.",
    [["Royal Bhutan Police · establishment on 1 September 1965","https://rbp.gov.bt/wp-content/uploads/2025/03/Statistical-Yearbook-2017.pdf#page=9"],["Library of Congress · Bhutan, police and internal security","https://tile.loc.gov/storage-services/master/frd/frdcstdy/ne/nepalbhutancount00sava/nepalbhutancount00sava.pdf#page=390"]],[
      G("Founding complement",[T("O","Officers",23,1,"police","officer","Officers"),T("T","Transferred troops",532,4,"police","rifle","Troops")],"police")
    ],"1 September 1965");
  R("wings",1968,"RBA","Royal Bhutan Army · reorganisation","inf","list","Bhutan",
    "The reorganisation brought the regular force to 4,850. The proposed annual intake of 600 recruits is separate from this strength.",[regionalStudy,army],[
      G("Regular establishment",[T("R","Royal Bhutan Army",4850,50,"inf","rifle","Reported strength")])
    ]);
  R("border",1997,"RBA","Royal Bhutan Army · expansion decision","inf","list","Bhutan",
    "The force estimate describes the lightly armed infantry at the start of the expansion. Bhutan sought to reinforce the eastern districts. The sources identify the Indian training team separately.",
    [regionalStudy,["Nepali Times · army training and expansion","https://archivenepal.s3.amazonaws.com/digitalhimalaya/collections/journals/nepalitimes/pdf/Nepali_Times_011.pdf#page=13"]],[
      G("Regular infantry",[T("R","Royal Bhutan Army",6000,50,"inf","rifle","Estimated personnel")]),
      G("Training support",["support|list|IT|Indian Military Training Team · Haa"],"support")
    ]);

  R("levies",1905,"40","Escort to the British mission","inf","list","Bhutan",
    "John Claude White travelled to confer an honour on Ugyen Wangchuck. The visiting escort included sepoys, musicians of the 40th Pathans under Subadar Jehandad Khan, and small pioneer and police details from Sikkim. The counts exclude the unnumbered musicians and attendants.",
    [["John Claude White · Sikhim & Bhutan, 1905 mission","https://pahar.in/pahar/Books%20and%20Articles/Bhutan/1909%20Sikhim%20%26%20Bhutan--Twenty-one%20years%20on%20the%20North-East%20Frontier%201887-1908%20by%20Claude%20White%20s.pdf#page=169"]],[
      G("Visiting escort",[T("40","40th Pathans · escort",24,1,"inf","rifle","Sepoys"),T("P","Sikkim Pioneers",2,1,"pioneer"),T("S","Sikkim police",2,1,"police")])
    ],"1905","british");
  R("recruits",1957,"ATC","Army Training Centre · recruit instruction","support","list","Tencholing, Wangdue Phodrang",
    "The Army Training Centre opened at Tencholing to train recruits. The later school at Haa served officers and noncommissioned officers. The country study gives no intake size for the opening year.",
    [["US Library of Congress · Nepal and Bhutan, army training","https://tile.loc.gov/storage-services/master/frd/frdcstdy/ne/nepalbhutancount00sava/nepalbhutancount00sava.pdf#page=387"]],[
      G("Royal Bhutan Army",["support|list|ATC|Army Training Centre · recruits"],"support")
    ]);
  R("border",2000,"RBA","Royal Bhutan Army · regulars and militia","inf","list","Bhutan",
    "The midyear estimate covers 7,000 regulars. The accompanying militia had a separate strength that the study does not quantify.",[regionalStudy],[
      G("Regular force",[T("R","Royal Bhutan Army",7000,50,"inf","rifle","Estimated personnel")]),
      G("Local forces",["inf|list|M|Militia"])
    ],"Mid-2000");
})();
