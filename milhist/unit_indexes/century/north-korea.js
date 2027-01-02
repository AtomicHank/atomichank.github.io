"use strict";
(()=>{
  const {R,G}=window.Century;

  R("founding",1946,"SOC","Security officer training camps","inf","command","Northern Korea · Soviet occupation",
    "The authorities established a training centre at Kaechon in June, followed by three branches. These schools trained the security forces that preceded the Korean People’s Army.",
    [["Korea Citation Index · Security officer training and organisation in 1946","https://www.kci.go.kr/kciportal/ci/sereArticleSearch/ciSereArtiView.kci?sereArticleSearchBean.artiId=ART001643107"],["SOAS · The North Korean People’s Army, training camps","https://eprints.soas.ac.uk/33699/1/11010462.pdf#page=55"]],[
      G("Security officer training network",[
        "inf|list|HQ|Kaechon · Training headquarters",
        "inf|list|1|Sinuiju · 1st branch",
        "inf|list|2|Chongju · 2nd branch",
        "inf|list|3|Kanggye · 3rd branch"
      ])
    ],"June 1946");

  R("founding",1948,"105","105th Armoured Battalion · Formation","armor","bn","Korean People’s Army",
    "Appleman identifies this as the army’s first armoured unit. The army expanded it to regimental strength in May 1949 and to brigade strength by June 1950.",
    [["US Army · Appleman, South to the Naktong, chapter II and table 1","https://www.koreanwaronline.com/history/Appleman/Chapter2.htm"]],[
      G("Armoured force",[
        "armor|bn|105|105th Armoured Battalion"
      ])
    ],"October 1948");

  R("founding",1949,"5","5th Infantry Division · Formation","inf","division","Korean People’s Army · Transfer from China",
    "About 7,500 Korean personnel from the Chinese 164th Division crossed into Korea in July. They formed the three rifle regiments of the 5th Division.",
    [["US Army · Appleman, South to the Naktong, chapter II and table 1","https://www.koreanwaronline.com/history/Appleman/Chapter2.htm"]],[
      G("Rifle regiments",[
        "inf|reg|10|10th Rifle Regiment",
        "inf|reg|11|11th Rifle Regiment",
        "inf|reg|12|12th Rifle Regiment"
      ])
    ],"July 1949");

  R("founding",1949,"6","6th Infantry Division · Formation","inf","division","Korean People’s Army · Transfer from China",
    "About 10,000 Korean personnel from the Chinese 166th Division crossed into Korea in July. They formed the three rifle regiments of the 6th Division. A further 800 replacements brought the formation to full strength.",
    [["US Army · Appleman, South to the Naktong, chapter II and table 1","https://www.koreanwaronline.com/history/Appleman/Chapter2.htm"]],[
      G("Rifle regiments",[
        "inf|reg|13|13th Rifle Regiment",
        "inf|reg|14|14th Rifle Regiment",
        "inf|reg|15|15th Rifle Regiment"
      ])
    ],"July 1949");

  R("korean-war",1950,"7","7th Infantry Division · Later 12th Division","inf","division","Wonsan",
    "Korean veterans of the Chinese 138th, 140th, 141st and 156th Divisions assembled in Henan and travelled by rail to Korea. These are the original regimental numbers reported for the Wonsan reorganisation.",
    [["US Army · Appleman, South to the Naktong, chapter II and table 1","https://www.koreanwaronline.com/history/Appleman/Chapter2.htm"]],[
      G("Initial rifle regiments",[
        "inf|reg|1|1st Rifle Regiment",
        "inf|reg|2|2nd Rifle Regiment",
        "inf|reg|3|3rd Rifle Regiment"
      ])
    ],"April 1950");

  R("korean-war",1950,"BC","Border Constabulary · Five brigades","inf","command","38th parallel, northern frontier and Pyongyang",
    "Three brigades guarded the 38th parallel. Each of their six or seven battalions had three rifle companies and machine-gun and mortar support. The 2nd Brigade fielded seven lighter battalions along the northern border.",
    [["US Army · Appleman, South to the Naktong, chapter II and table 1","https://www.koreanwaronline.com/history/Appleman/Chapter2.htm"]],[
      G("38th parallel · West to east",[
        "inf|list|7|7th Border Constabulary Brigade|Ongjin · 4,000 personnel",
        "inf|list|3|3rd Border Constabulary Brigade|Haeju to Chorwon · 4,000 personnel",
        "inf|list|1|1st Border Constabulary Brigade|Kansong · 5,000 personnel"
      ]),
      G("Representative frontier battalion",[
        "inf|co|1|1st Rifle Company",
        "inf|co|2|2nd Rifle Company",
        "inf|co|3|3rd Rifle Company",
        "mg|co|MG|Machine Gun Company",
        "mortar|co|M|Mortar Company",
        "at|list|AT|Anti-Tank Platoon"
      ],"inf","bn","BC"),
      G("Other brigades",[
        "inf|list|2|2nd Brigade|Yalu and Tumen rivers · 2,600 personnel",
        "inf|list|5|5th Brigade|Railway security · Pyongyang · 3,000 personnel"
      ])
    ],"June 1950");

  R("korean-war",1950,"ID","Infantry division · Wartime establishment","inf","division","Korean People’s Army",
    "A full-strength infantry division had about 11,000 men. Each of the three rifle regiments had three battalions. Numbers distinguish positions in the establishment. Individual divisions used their own regimental numbers.",
    [["US Army · Appleman, South to the Naktong, chapter II and table 1","https://www.koreanwaronline.com/history/Appleman/Chapter2.htm"]],[
      G("Infantry",[
        "inf|reg|1|1st rifle regiment in division|Authorised strength · 2,794 personnel",
        "inf|reg|2|2nd rifle regiment in division|Authorised strength · 2,794 personnel",
        "inf|reg|3|3rd rifle regiment in division|Authorised strength · 2,794 personnel"
      ]),
      G("Artillery",[
        "art|reg|AR|Artillery regiment|24 × 76 mm guns and 12 × 122 mm howitzers",
        "heavy|bn|SP|Self-propelled gun battalion|12 × SU-76",
        "at|bn|AT|Anti-tank battalion|12 × 45 mm guns"
      ]),
      G("Supporting units",[
        "medical|bn|MD|Medical battalion",
        "signal|bn|S|Signal battalion",
        "pioneer|bn|EN|Engineer battalion",
        "inf|list|TR|Training battalion",
        "inf|co|RC|Reconnaissance company",
        "train|co|T|Transport company"
      ])
    ],"June 1950");

  R("korean-war",1950,"105","105th Armoured Brigade","armor","brigade","Seoul campaign",
    "The brigade had 120 T-34s in three tank regiments. Each regiment had one headquarters tank plus three 13-tank battalions. Each battalion had one command tank and three companies of four. The brigade became a division in Seoul at the end of June.",
    [["US Army · Appleman, South to the Naktong, chapter II and table 1","https://www.koreanwaronline.com/history/Appleman/Chapter2.htm"]],[
      G("Tank regiments",[
        "armor|reg|107|107th Tank Regiment|40 × T-34|3|3",
        "armor|reg|109|109th Tank Regiment|40 × T-34|3|3",
        "armor|reg|203|203rd Tank Regiment|40 × T-34|3|3"
      ]),
      G("Infantry",[
        "mech|reg|206|206th Mechanised Infantry Regiment|About 2,500 personnel"
      ])
    ],"June 1950");

  R("korean-war",1950,"1","1st Engineer Regiment · Han River","pioneer","reg","Seoul",
    "The regiment supported river crossings at Seoul during the summer. A later study questions the location of a photograph purporting to show accompanying anti-aircraft artillery, so that battery is omitted.",
    [["KPA Journal 1.7 · Mechanised battalion equipment, pp. 4–5","https://www.nkeconwatch.com/nk-uploads/KPA-Journal-Vol-1-No-7.pdf#page=4"]],[
      G("River crossing troops",[
        "pioneer|reg|1|1st Engineer Regiment|Pontoon bridging"
      ])
    ],"July–September 1950");

  R("korean-war",1950,"3/16","4th Infantry Division · Naktong crossing","inf","division","Naktong River · Yongsan sector",
    "Appleman identifies about 800 soldiers of the 3rd Battalion in the initial crossing. This entry follows that element of the division.",
    [["US Army · Appleman, First Battle of the Naktong Bulge","https://www.koreanwaronline.com/history/Appleman/Chapter17.htm"]],[
      G("16th Infantry Regiment",[
        "inf|bn|3|3rd Battalion|About 800 men"
      ],"inf","reg","16")
    ],"5–6 August 1950");

  R("korean-war",1950,"4","4th Infantry Division · Taejon","inf","division","Kongju to Taejon",
    "After crossing the Kum River, most of the division approached Taejon by way of Nonsan. The 5th Regiment took the route towards Yusong with tank support.",
    [["US Army · Appleman, South to the Naktong, approach to Taejon","https://history.army.mil/Portals/143/Images/Publications/Publication%20By%20Title%20Images/S%20PDF/CMH_Pub_20-2.pdf?ver=PGb_O0IB_iw%3D#page=184"],["US Army · Appleman, First Battle of the Naktong Bulge","https://www.koreanwaronline.com/history/Appleman/Chapter17.htm"]],[
      G("Nonsan column",[
        "inf|reg|16|16th Infantry Regiment",
        "inf|reg|18|18th Infantry Regiment",
        "art|reg|AR|Divisional artillery regiment",
        "armor|list|T|Tank elements"
      ]),
      G("Yusong column",[
        "inf|reg|5|5th Infantry Regiment",
        "armor|co|T|Attached tank company"
      ])
    ],"July 1950");

  R("cold-war",1959,"PT","Paratroop Training Company","airborne","co","Pyongyang · Reconnaissance Bureau",
    "The parachute school preceded the first training company. The company expanded to battalion strength around the turn of 1960–61. The designation 71st Airborne Reconnaissance Battalion remains tentative.",
    [["KPA Journal 1.6 · Reconnaissance Bureau, 1960s","https://www.nkeconwatch.com/nk-uploads/kpa-journal-vol-1-no-6.pdf#page=6"]],[
      G("Airborne training",[
        "airborne|co|PT|Paratroop Training Company"
      ])
    ],"November 1959");

  R("cold-war",1967,"17","17th Foot Reconnaissance Brigade","inf","brigade","Reconnaissance Bureau",
    "A retrospective study estimates five reconnaissance battalions. The company listing shows one battalion. Numbers mark positions because the study gives no individual company designations.",
    [["KPA Journal 1.6 · Reconnaissance Bureau, 1960s","https://www.nkeconwatch.com/nk-uploads/kpa-journal-vol-1-no-6.pdf#page=6"]],[
      G("Brigade troops",[
        "inf|list|5|Five reconnaissance battalions",
        "inf|co|S|Security Company",
        "pioneer|co|EN|Engineer Company",
        "signal|co|C|Communications Company",
        "signal|co|IR|Instrument Reconnaissance Company"
      ]),
      G("Reconnaissance battalion",[
        "hq|list|HQ|Battalion headquarters|About 45 personnel",
        "hq|list|C|Command company|About 71 personnel",
        "inf|co|1|1st reconnaissance company|About 301 personnel",
        "inf|co|2|2nd reconnaissance company|About 301 personnel",
        "inf|co|3|3rd reconnaissance company|About 301 personnel",
        "inf|co|4|4th reconnaissance company|About 301 personnel",
        "inf|co|5|5th reconnaissance company|About 301 personnel",
        "mortar|co|HW|Heavy weapons company|About 99 personnel · 82 mm mortars"
      ],"inf","bn","R")
    ]);

  R("cold-war",1968,"124","124th Army Unit","inf","command","Reconnaissance Bureau",
    "The unit reportedly comprised five operational bases and a sixth for replacement training. Each operational base had ten companies. The chart shows one base, with numbers for the ten positions.",
    [["KPA Journal 1.6 · Reconnaissance Bureau, 1960s","https://www.nkeconwatch.com/nk-uploads/kpa-journal-vol-1-no-6.pdf#page=6"]],[
      G("Reported base structure",[
        "inf|list|5|Five operational bases",
        "inf|list|6|Replacement training base|Probable role"
      ]),
      G("One operational base",[
        "inf|co|1|1st company|Estimated 75–100 personnel",
        "inf|co|2|2nd company|Estimated 75–100 personnel",
        "inf|co|3|3rd company|Estimated 75–100 personnel",
        "inf|co|4|4th company|Estimated 75–100 personnel",
        "inf|co|5|5th company|Estimated 75–100 personnel",
        "inf|co|6|6th company|Estimated 75–100 personnel",
        "inf|co|7|7th company|Estimated 75–100 personnel",
        "inf|co|8|8th company|Estimated 75–100 personnel",
        "inf|co|9|9th company|Estimated 75–100 personnel",
        "inf|co|10|10th company|Estimated 75–100 personnel"
      ])
    ],"April 1968");

  R("cold-war",1969,"38","38th Airborne Brigade","airborne","brigade","Reconnaissance Bureau · Transfer to VIII Special Purpose Corps",
    "Estimates for the late 1960s place brigade strength at about 6,700 including headquarters and support staff. Numbers distinguish the twelve battalions in the estimate.",
    [["KPA Journal 1.6 · Reconnaissance Bureau, 1960s","https://www.nkeconwatch.com/nk-uploads/kpa-journal-vol-1-no-6.pdf#page=6"]],[
      G("Airborne battalions",[
        "airborne|bn|1|1st airborne battalion|About 500 personnel",
        "airborne|bn|2|2nd airborne battalion|About 500 personnel",
        "airborne|bn|3|3rd airborne battalion|About 500 personnel",
        "airborne|bn|4|4th airborne battalion|About 500 personnel",
        "airborne|bn|5|5th airborne battalion|About 500 personnel",
        "airborne|bn|6|6th airborne battalion|About 500 personnel",
        "airborne|bn|7|7th airborne battalion|About 500 personnel",
        "airborne|bn|8|8th airborne battalion|About 500 personnel",
        "airborne|bn|9|9th airborne battalion|About 500 personnel",
        "airborne|bn|10|10th airborne battalion|About 500 personnel",
        "airborne|bn|11|11th airborne battalion|About 500 personnel",
        "airborne|bn|12|12th airborne battalion|About 500 personnel"
      ])
    ],"Late 1960s");

  R("cold-war",1975,"MI","Mechanised infantry battalion · Early establishment","mech","bn","Tank formations · 1960s–70s pattern",
    "The 105th Tank Division was among the early users of mechanised infantry battalions. The estimated establishment was 460 soldiers, 31 armoured personnel carriers and 19 trucks. Each company had one headquarters carrier and three platoons with three carriers each.",
    [["KPA Journal 1.7 · Mechanised infantry battalions, pp. 2–3","https://www.nkeconwatch.com/nk-uploads/KPA-Journal-Vol-1-No-7.pdf#page=3"]],[
      G("Headquarters and infantry",[
        "hq|list|HQ|Headquarters and rear services|One carrier and six trucks",
        "mech|co|1|1st mechanised infantry company|About 106 personnel and 10 carriers",
        "mech|co|2|2nd mechanised infantry company|About 106 personnel and 10 carriers",
        "mech|co|3|3rd mechanised infantry company|About 106 personnel and 10 carriers"
      ]),
      G("Supporting weapons",[
        "mortar|co|M|Mortar battery|Nine 82 mm mortars",
        "at|list|AT|Anti-tank platoon|Four 107 mm B-11 recoilless rifles"
      ])
    ],"Mid-1970s establishment");

  R("cold-war",1985,"KPA","Expansion of mechanised formations","mech","army","Korean People’s Army",
    "Motorised divisions of six corps supplied the new mechanised formations. The study identifies seven mechanised divisions, followed by the activation of four mechanised corps, one tank corps and one artillery corps.",
    [["KPA Journal 1.7 · Mechanised infantry battalions, pp. 2–3","https://www.nkeconwatch.com/nk-uploads/KPA-Journal-Vol-1-No-7.pdf#page=3"]],[
      G("Corps providing divisions",[
        "motor|list|III|III Corps|West coast",
        "motor|list|VII|VII Corps|East coast",
        "motor|list|I|I Corps|Forward area",
        "motor|list|II|II Corps|Forward area",
        "motor|list|IV|IV Corps|Forward area",
        "motor|list|V|V Corps|Forward area"
      ]),
      G("New commands",[
        "mech|list|4|Four mechanised corps",
        "armor|list|1|Tank corps",
        "art|list|1|Artillery corps"
      ])
    ],"Mid-1980s");

  R("post-cold-war",1995,"MI","Mechanised infantry battalion · VTT-323","mech","bn","Korean People’s Army · 1980s–90s establishment",
    "The estimated establishment grew to 525–550 personnel with 46–54 armoured carriers. Mortar and anti-tank units gained self-propelled vehicles and the battalion added air defence. Equipment holdings varied by formation.",
    [["KPA Journal 1.7 · Mechanised battalion equipment, pp. 4–5","https://www.nkeconwatch.com/nk-uploads/KPA-Journal-Vol-1-No-7.pdf#page=4"]],[
      G("Battalion troops",[
        "hq|list|HQ|Headquarters and rear services|One to three carriers",
        "mech|co|1|1st mechanised infantry company|10 VTT-323 carriers each",
        "mech|co|2|2nd mechanised infantry company|10 VTT-323 carriers each",
        "mech|co|3|3rd mechanised infantry company|10 VTT-323 carriers each"
      ]),
      G("Fire support",[
        "mortar|co|M|Self-propelled mortar battery|9–11 vehicles with 82 mm mortars",
        "at|list|AT|Self-propelled anti-tank platoon|3–5 missile carriers",
        "aa|list|AA|Self-propelled air defence platoon|3–5 vehicles with 37 mm guns"
      ])
    ],"Mid-1990s establishment");

  R("post-cold-war",1996,"KPA","Ground forces · Major formations","inf","army","Korean People’s Army",
    "A US Army study estimated 153 combat divisions and brigades across 20 corps commands. The totals classify formations by type.",
    [["US Army Strategic Studies Institute · North Korea’s Military Threat","https://www.govinfo.gov/content/pkg/GOVPUB-D101-PURL-LPS81858/pdf/GOVPUB-D101-PURL-LPS81858.pdf#page=36"],["Federation of American Scientists · Korean People’s Army in 1996","https://nuke.fas.org/guide/dprk/agency/army.htm"]],[
      G("Manoeuvre and supporting formations",[
        "inf|list|60|Infantry divisions and brigades · 60",
        "mech|list|25|Mechanised infantry brigades · 25",
        "armor|list|13|Tank brigades · 13",
        "airborne|list|25|Special operations brigades · 25",
        "art|list|30|Artillery brigades · 30"
      ]),
      G("Specialised corps",[
        "mech|list|4|Four mechanised corps",
        "art|list|2|Two artillery corps"
      ])
    ]);

  R("post-cold-war",1996,"22","Reconnaissance Bureau · Gangneung incident","command","list","Eastern coast of Korea",
    "A Sang-O class submarine ran aground near Gangneung in September. The Academy of Korean Studies records 26 crew and reconnaissance personnel. The organisational designations follow the US Army account.",
    [["US Army Military Intelligence Professional Bulletin · Gangneung incident","https://irp.fas.org/agency/army/mipb/2004_04.pdf#page=30"],["Academy of Korean Studies · Gangneung, September 1996","https://encykorea.aks.ac.kr/Article/E0075762"]],[
      G("22nd Squadron · Second Team",[
        "navy|list|1|No. 1 Reconnaissance Submarine",
        "inf|list|R|Embarked reconnaissance party"
      ])
    ],"September 1996");

  R("korean-war",1951,"KPA","Korean People’s Army · forward corps","army","army","Korean front",
    "US Eighth Army intelligence estimated 62,000 personnel in three corps at the front. Each chart represents one formation’s assessed strength, including support personnel. The separate estimate for guerrillas is excluded from that total.",
    [["US Eighth Army G-2 · Intelligence Estimate, 27 July 1951, map and strengths","https://upload.wikimedia.org/wikipedia/commons/0/04/NDL3540908_Intelligence_Estimate%2C_27_Jul_1951%22_%28GHQ%2C_8th_United_States_Army_Korea%2C_Office_of_the_AC_of_S%2C_G-2%29.pdf#page=16"]],[
      G("II Corps · 18,200 estimated",[
        {"kind":"hq","level":"co","short":"II","title":"Corps troops","roll":[["All ranks",2000,"soldier",100]],"note":"Personnel outside subordinate formations.","companyRoll":false},
        {"kind":"inf","level":"co","short":"2","title":"2nd Division","roll":[["All ranks",4400,"rifle",100]],"note":"Estimated strength in the US intelligence return.","companyRoll":false},
        {"kind":"inf","level":"co","short":"13","title":"13th Division","roll":[["All ranks",6200,"rifle",100]],"note":"Estimated strength in the US intelligence return.","companyRoll":false},
        {"kind":"inf","level":"co","short":"27","title":"27th Division","roll":[["All ranks",5600,"rifle",100]],"note":"Estimated strength in the US intelligence return.","companyRoll":false}
      ],"inf","corps","II"),
      G("III Corps · 30,000 estimated",[
        {"kind":"hq","level":"co","short":"III","title":"Corps troops","roll":[["All ranks",2500,"soldier",100]],"note":"Personnel outside subordinate formations.","companyRoll":false},
        {"kind":"inf","level":"co","short":"1","title":"1st Division","roll":[["All ranks",9500,"rifle",100]],"note":"Estimated strength in the US intelligence return.","companyRoll":false},
        {"kind":"inf","level":"co","short":"15","title":"15th Division","roll":[["All ranks",8500,"rifle",100]],"note":"Estimated strength in the US intelligence return.","companyRoll":false},
        {"kind":"inf","level":"co","short":"45","title":"45th Division","roll":[["All ranks",9500,"rifle",100]],"note":"Estimated strength in the US intelligence return.","companyRoll":false}
      ],"inf","corps","III"),
      G("V Corps · 13,800 estimated",[
        {"kind":"hq","level":"co","short":"V","title":"Corps troops","roll":[["All ranks",1500,"soldier",100]],"note":"Personnel outside subordinate formations.","companyRoll":false},
        {"kind":"inf","level":"co","short":"6","title":"6th Division","roll":[["All ranks",3200,"rifle",100]],"note":"Estimated strength in the US intelligence return.","companyRoll":false},
        {"kind":"inf","level":"co","short":"12","title":"12th Division","roll":[["All ranks",3700,"rifle",100]],"note":"Estimated strength in the US intelligence return.","companyRoll":false},
        {"kind":"inf","level":"co","short":"32","title":"32nd Division","roll":[["All ranks",5400,"rifle",100]],"note":"Estimated strength in the US intelligence return.","companyRoll":false}
      ],"inf","corps","V"),
      G("Separate estimate",[
        {"kind":"inf","level":"co","short":"G","title":"Guerrillas behind UN lines","roll":[["All ranks",7500,"rifle",100]],"note":"Excluded from the three corps.","companyRoll":false}
      ])
    ],"27 July 1951");
  R("korean-war",1951,"RES","Korean People’s Army · reserves","army","army","North Korea",
    "Eighth Army estimated 136,600 in reserve formations it had located, including two units whose parent command it could not identify. Another 19,000 personnel were believed to exist but had no known location. Charts give estimates by formation.",
    [["US Eighth Army G-2 · Intelligence Estimate, 27 July 1951, map and strengths","https://upload.wikimedia.org/wikipedia/commons/0/04/NDL3540908_Intelligence_Estimate%2C_27_Jul_1951%22_%28GHQ%2C_8th_United_States_Army_Korea%2C_Office_of_the_AC_of_S%2C_G-2%29.pdf#page=16"]],[
      G("I Corps · 23,700 estimated",[
        {"kind":"hq","level":"co","short":"I","title":"Corps troops","roll":[["All ranks",1700,"soldier",100]],"note":"Personnel outside subordinate formations.","companyRoll":false},
        {"kind":"inf","level":"co","short":"8","title":"8th Division","roll":[["All ranks",8000,"rifle",100]],"note":"Estimated strength in the US intelligence return.","companyRoll":false},
        {"kind":"inf","level":"co","short":"19","title":"19th Division","roll":[["All ranks",7000,"rifle",100]],"note":"Estimated strength in the US intelligence return.","companyRoll":false},
        {"kind":"inf","level":"co","short":"47","title":"47th Division","roll":[["All ranks",7000,"rifle",100]],"note":"Estimated strength in the US intelligence return.","companyRoll":false}
      ],"inf","corps","I"),
      G("IV Corps · 29,200 estimated",[
        {"kind":"hq","level":"co","short":"IV","title":"Corps troops","roll":[["All ranks",2500,"soldier",100]],"note":"Personnel outside subordinate formations.","companyRoll":false},
        {"kind":"inf","level":"co","short":"4","title":"4th Division","roll":[["All ranks",9500,"rifle",100]],"note":"Estimated strength in the US intelligence return.","companyRoll":false},
        {"kind":"inf","level":"co","short":"5","title":"5th Division","roll":[["All ranks",9500,"rifle",100]],"note":"Estimated strength in the US intelligence return.","companyRoll":false},
        {"kind":"armor","level":"co","short":"105","title":"105th Armoured Division","roll":[["All ranks",5200,"soldier",100]],"note":"Estimated strength in the US intelligence return.","companyRoll":false},
        {"kind":"inf","level":"co","short":"26","title":"26th Brigade","roll":[["All ranks",2500,"rifle",100]],"note":"Estimated strength in the US intelligence return.","companyRoll":false}
      ],"inf","corps","IV"),
      G("VI Corps · 35,500 estimated",[
        {"kind":"hq","level":"co","short":"VI","title":"Corps troops","roll":[["All ranks",2500,"soldier",100]],"note":"Personnel outside subordinate formations.","companyRoll":false},
        {"kind":"inf","level":"co","short":"9","title":"9th Division","roll":[["All ranks",7000,"rifle",100]],"note":"Estimated strength in the US intelligence return.","companyRoll":false},
        {"kind":"mech","level":"co","short":"17","title":"17th Mechanised Division","roll":[["All ranks",7000,"soldier",100]],"note":"Estimated strength in the US intelligence return.","companyRoll":false},
        {"kind":"inf","level":"co","short":"18","title":"18th Division","roll":[["All ranks",9500,"rifle",100]],"note":"Estimated strength in the US intelligence return.","companyRoll":false},
        {"kind":"inf","level":"co","short":"23","title":"23rd Division","roll":[["All ranks",9500,"rifle",100]],"note":"Estimated strength in the US intelligence return.","companyRoll":false}
      ],"inf","corps","VI"),
      G("VII Corps · 42,500 estimated",[
        {"kind":"hq","level":"co","short":"VII","title":"Corps troops","roll":[["All ranks",2500,"soldier",100]],"note":"Personnel outside subordinate formations.","companyRoll":false},
        {"kind":"inf","level":"co","short":"3","title":"3rd Division","roll":[["All ranks",7000,"rifle",100]],"note":"Estimated strength in the US intelligence return.","companyRoll":false},
        {"kind":"inf","level":"co","short":"7","title":"7th Division","roll":[["All ranks",7000,"rifle",100]],"note":"Estimated strength in the US intelligence return.","companyRoll":false},
        {"kind":"inf","level":"co","short":"24","title":"24th Division","roll":[["All ranks",9500,"rifle",100]],"note":"Estimated strength in the US intelligence return.","companyRoll":false},
        {"kind":"inf","level":"co","short":"37","title":"37th Division","roll":[["All ranks",7000,"rifle",100]],"note":"Estimated strength in the US intelligence return.","companyRoll":false},
        {"kind":"inf","level":"co","short":"46","title":"46th Division","roll":[["All ranks",9500,"rifle",100]],"note":"Estimated strength in the US intelligence return.","companyRoll":false}
      ],"inf","corps","VII"),
      G("Parent command unidentified",[
        {"kind":"inf","level":"co","short":"10","title":"10th Division","roll":[["All ranks",3200,"rifle",100]],"note":"Counted in located reserves.","companyRoll":false},
        {"kind":"inf","level":"co","short":"63","title":"63rd Brigade","roll":[["All ranks",2500,"rifle",100]],"note":"Counted in located reserves.","companyRoll":false}
      ])
    ],"27 July 1951");
})();
