"use strict";
(()=>{
  const {R,G,contingent}=window.Century;
  const early="colonial",w1="world-war-i",inter="interwar",w2="world-war-ii",post="transition",army="independence";
  const kar=["King’s African Rifles · organisation and wartime expansion","https://en.wikipedia.org/wiki/King%27s_African_Rifles"];
  const assoc=["King’s African Rifles Association · regimental history","https://www.kingsafricanriflesassociation.co.uk/the-history-of-the-kar/"];
  const mobil=["Chakoten · 1914 establishments after Hordern, p. 7","https://www.chakoten.dk/wp-content/uploads/2018/01/The-Kings-African-Rifles-eng.pdf#page=7"];
  const colony=["League of Nations · Kenya, local military forces, p. 148","https://deriv.nls.uk/dcn23/1939/6472/193964723.23.pdf#page=152"];
  const division=["British Military History · 11th African Division, 1940–41","https://www.britishmilitaryhistory.co.uk/wp-content/uploads/sites/124/2020/01/11-African-Division-1940-41.pdf"];
  const burma=["British Military History · 11th East Africa Division, 1944–45","https://www.britishmilitaryhistory.co.uk/wp-content/uploads/sites/124/2024/04/11-E.A.-Division-1943-45-V2_1.pdf"];
  const national=["Kenya Army · independence and expansion","https://en.wikipedia.org/wiki/Kenya_Army"];
  const field=["Federal Research Division · Kenya, army organisation in 1982","https://electricscotland.com/independence/sip/kenya03.pdf#page=280"];
  const seven=["Kenya Ministry of Defence · Maroon Commandos","https://www.mod.go.ke/our-community/maroon-commandos-celebrate-regimental-day/"];
  const slots=(k,n,label)=>Array.from({length:n},(_,i)=>`${k}|bn|${String.fromCharCode(65+i)}|${label} ${String.fromCharCode(65+i)}`);
  R(early,1902,"3","3rd (East Africa) Battalion · King’s African Rifles","inf","bn","East Africa Protectorate",
    "The East Africa Rifles became the 3rd Battalion of the new regiment. Seven ordinary companies served alongside one camel company. Letters indicate positions in the establishment.",[kar,assoc],[
      G("Battalion companies",[...[..."ABCDEFG"].map(s=>`inf|co|${s}|Rifle company ${s}`),"cav|co|CC|Camel company"])
    ],"1 January 1902");
  R(early,1908,"3","3rd Battalion · reduced establishment","inf","bn","East Africa Protectorate",
    "The battalion history describes six companies after the reduction. Recruiting drew on Sudanese, Ethiopian, Nandi and other East African communities. The chart illustrates the company count.",[mobil],[
      G("Battalion",["inf|bn|3|3rd Battalion, King’s African Rifles|Six companies in all||6"])
    ],"From 1908");
  const roll=(s,label)=>({kind:"inf",level:"co",short:s,title:label,companyRoll:true,roll:[["Other ranks",125,"rifle"]],note:"One figure per other rank. The table counts British officers and the sergeant major separately."});
  R(w1,1914,"3","3rd King’s African Rifles · mobilisation","inf","bn","Nairobi and outstations",
    "The official history lists five ordinary companies and a camel company, each of 125 other ranks. The battalion also had 24 officers and one British NCO. The figures for the camel company show personnel only.",[mobil,kar],[
      G("Headquarters",["hq|list|HQ|Battalion headquarters · Nairobi"]),
      G("Companies",[...[..."ABCDE"].map(s=>roll(s,`Rifle company ${s}`)),roll("CC","Camel company")])
    ],"August 1914");
  R(w1,1915,"3","3rd Battalion · wartime reorganisation","inf","bn","British East Africa",
    "The three existing KAR battalions adopted a four-company structure as the army expanded. The establishment of 1,045 covered the whole battalion.",[kar],[
      G("Reorganised battalion",["inf|bn|3|3rd Battalion, King’s African Rifles|Four rifle companies||4"])
    ]);
  R(w1,1916,"K","King’s African Rifles · expansion","inf","list","East Africa",
    "Recruiting produced a second battalion in the 3rd and revived the number 5. The earlier 5th had been an Indian contingent of the Uganda Rifles.",[kar,mobil],[
      G("3rd King’s African Rifles",["inf|bn|1/3|1/3 KAR","inf|bn|2/3|2/3 KAR"]),
      G("New Kenya formation",["inf|bn|5|5th King’s African Rifles"])
    ]);
  R(w1,1918,"K","Kenya battalions · campaign and garrison returns","inf","list","East Africa",
    "The battalions of the 3rd served with three separate commands. The 5th provided garrison troops in British East Africa. The first number before the slash identifies the battalion.",[kar],[
      G("Eastern Force",["inf|bn|1/3|1/3 KAR","inf|bn|2/3|2/3 KAR"]),
      G("German East Africa garrison",["inf|bn|3/3|3/3 KAR"]),
      G("British East Africa garrison",["inf|bn|1/5|1/5 KAR"]),
      G("Training Force",["inf|bn|4/3|4/3 KAR · training battalion"])
    ],"Late 1918");
  R(inter,1921,"3","3rd King’s African Rifles · Nairobi and Turkana","inf","bn","Nairobi, Turkana and Jubaland",
    "The League return authorises 27 officers and 781 other ranks. Nairobi held one company. Detachments in Turkana amounted to two and a half companies and included the mounted infantry platoon. A detachment also served at Gobwen.",[colony],[
      G("Battalion establishment",["inf|bn|3|3rd Battalion · four companies|Nairobi headquarters||4","train|list|D|Depot","support|list|B|Band","cav|list|M|Mounted infantry platoon|Included in the four companies"])
    ],"1921–22 return");
  R(inter,1921,"5","5th King’s African Rifles · Northern Frontier District","inf","bn","Meru and outstations",
    "The battalion had an establishment of 29 officers and 943 other ranks. Headquarters, the depot and half a company occupied Meru. Outposts extended into Jubaland.",[colony],[
      G("Battalion establishment",["inf|bn|5|5th Battalion · four companies||1|4","train|list|D|Depot · Meru"]),
      G("Detachments",["inf|list|NF|Northern Frontier District|Barsaloi, Wajheir, Neboi, Marsabit and Moyali","inf|list|J|Jubaland|Sankuri, Dolo and Serenli"])
    ],"1921–22 return");
  R(w2,1941,"11","Kenya troops · 11th African Division","inf","division","East African campaign",
    "The divisional return lists C Company of 1/3 KAR as an attached machine-gun company. The 5th Battalion served with the 22nd East Africa Infantry Brigade in the February grouping.",[division],[
      G("Divisional troops",["mg|co|C|C Company, 1/3 King’s African Rifles"]),
      G("22nd East Africa Infantry Brigade",["inf|bn|5|5th King’s African Rifles"],"inf","brigade","22")
    ],"February 1941");
  R(w2,1944,"11","11th (Kenya) Battalion · Burma campaign","inf","bn","11th East Africa Division",
    "The 25th East Africa Infantry Brigade brought together three recruiting territories. The Kenyan battalion appears in full here. Its two partners appear for context.",[burma],[
      G("25th East Africa Infantry Brigade",["inf|bn|11|11th (Kenya) Battalion, KAR",contingent("tanzania-1923","inf|list|26|26th (Tanganyika Territory) Battalion, KAR"),contingent("uganda-protectorate","inf|list|34|34th (Uganda) Battalion, KAR")],"inf","brigade","25")
    ],"1944–45");
  R(post,1951,"3","3rd and 23rd King’s African Rifles","inf","list","Nanyuki and Kenya",
    "The 3rd Battalion received orders to prepare for service in Malaya. The 23rd formed in Kenya as its second line.",[assoc],[
      G("Kenya battalions",["inf|bn|3|3rd Battalion · Nanyuki","inf|bn|23|23rd Battalion · second line"])
    ]);
  R(post,1956,"K","Kenya Emergency · selected units","inf","list","Kenya",
    "The 7th Battalion took the number 11 in 1956. The 23rd received its colours that year. The Kenya Regiment also took part in the campaign.",[kar,assoc],[
      G("King’s African Rifles",["inf|bn|11|11th Battalion|Former 7th Battalion","inf|bn|23|23rd Battalion"]),
      G("Territorial force",["inf|list|KR|Kenya Regiment"])
    ]);
  R(army,1963,"70","Independence · army handover","inf","brigade","Kenya",
    "The transfer began in December 1963 and continued into January 1964. The three KAR battalions formed the infantry nucleus of the new army.",[national,["Kenya Ministry of Defence · history","https://www.mod.go.ke/history-and-evolution-of-the-ministry-of-defence/"]],[
      G("70th East African Infantry Brigade",["hq|list|70|Brigade headquarters","inf|bn|3|3rd Battalion, KAR","inf|bn|5|5th Battalion, KAR","inf|bn|11|11th Battalion, KAR"],"inf","brigade","70"),
      G("Attached training companies",[..."ABC"].map(s=>`inf|co|${s}|Training company ${s}`)),
      G("Supporting units",["signal|co|1|1 Signal Squadron","train|co|91|91 General Transport Company","support|list|W|Workshops"])
    ],"December 1963 – January 1964");
  R(army,1964,"1","1st Battalion, Kenya Rifles","inf","bn","Nanyuki",
    "On the first Jamhuri Day, Joshua Korigo Barno took command of the battalion. The Ministry of Defence identifies him as its first commanding officer.",[["Kenya Ministry of Defence · first battalion commander","https://www.mod.go.ke/our-community/a-happy-veteran/"]],[
      G("Kenya Rifles",["inf|bn|1|1st Battalion"])
    ],"12 December 1964");
  R(army,1965,"1","1st Independent Parachute Company","airborne","co","Kenya",
    "The first trainees went to RAF Abingdon in October 1964. Successive courses produced about 200 qualified men by the formation of the company.",[national],[
      G("Airborne force",["airborne|co|1|1st Independent Parachute Company"],"airborne")
    ],"24 April 1965");
  R(army,1968,"7","7th Battalion · Maroon Commandos","inf","bn","Gilgil",
    "The Kenya Rifles raised the 7th Battalion in 1968. Its first commander, James Lengees, later moved the unit to Lang’ata.",[seven],[
      G("Kenya Rifles",["inf|bn|7|7th Battalion · Maroon Commandos"])
    ]);
  R(army,1979,"9","9th Battalion · O’Rangers","inf","bn","Kenya",
    "The Ministry of Defence dates the establishment of the 9th Battalion of the Kenya Rifles to 1979.",[["Kenya Ministry of Defence · O’Rangers reunion","https://www.mod.go.ke/our-community/orangers-reunion/"]],[
      G("Kenya Rifles",["inf|bn|9|9th Battalion · O’Rangers"])
    ]);
  R(army,1982,"KA","Kenya Army · brigade commands and combat troops","army","army","Gilgil and Nanyuki",
    "Two brigade headquarters grouped units for particular operations. The return counts battalions by arm. Letters distinguish the reported battalions without assigning them permanently to a brigade.",[field],[
      G("Brigade headquarters",["hq|list|G|Gilgil","hq|list|N|Nanyuki"],"hq"),
      G("Infantry",slots("inf",5,"Infantry battalion")),
      G("Armoured units",[...slots("armor",2,"Tank battalion"),"recon|bn|R|Armoured reconnaissance battalion"],"armor"),
      G("Fire support",[...slots("art",2,"Artillery battalion"),"air|bn|AC|Air cavalry battalion"],"art"),
      G("Supporting arms",["pioneer|list|E|Engineers","train|list|T|Transport","signal|list|S|Communications"])
    ]);
  R(army,1988,"UN","Military observers · UNIIMOG","command","list","Iran and Iraq",
    "Kenya’s first contribution to a United Nations operation consisted of military observers assigned to the Iran–Iraq observer group.",[["Kenya Ministry of Defence · peacekeeping missions","https://www.mod.go.ke/kenyas-peace-keeping-missions/"]],[
      G("UN Iran–Iraq Military Observer Group",["command|list|KE|Kenyan military observers"],"command")
    ],"1988–90");
  R(army,2000,"UN","Kenyan battalion · UNAMSIL","inf","bn","Makeni and Magburaka, Sierra Leone",
    "The Special Court’s account places 920 personnel in KENBATT. It identifies a headquarters company and four combat companies by letter.",[["Special Court for Sierra Leone · RUF trial judgment, paras. 1753–54","https://sierra-leone.org/Documents/Decisions/RUF/1234/SCSL-04-15-T-1234-searchable.pdf#page=530"]],[
      G("KENBATT",["hq|co|HQ|Headquarters Company",...[..."ABCD"].map(s=>`inf|co|${s}|${s} Company`)])
    ],"January 2000");
  R("interwar",1937,"K","King’s African Rifles · reduced battalions","inf","list","Kenya Colony",
    "The 3rd Battalion had a machine-gun company and the 5th a machine-gun platoon. Both fielded two rifle companies. The 4th Battalion in Uganda also detached a company headquarters and three platoons to Kenya. Company numbers show positions.",
    [["League of Nations · Armaments Year-Book, 1937, p. 183","https://deriv.nls.uk/dcn23/1952/8738/195287389.23.pdf#page=193"],["League of Nations · Armaments Year-Book, 1937, p. 184","https://deriv.nls.uk/dcn23/1952/8738/195287389.23.pdf#page=194"]],[
      G("3rd Battalion",["inf|co|1|Rifle company 1","inf|co|2|Rifle company 2","mg|co|MG|Machine-gun company"],"inf","bn","3"),
      G("5th Battalion",["inf|co|1|Rifle company 1","inf|co|2|Rifle company 2","mg|list|MG|Machine-gun platoon"],"inf","bn","5"),
      G("Local services",["signal|list|W|Wireless section",
        "signal|list|V|Visual signalling section",
        "train|list|T|Mechanised supply and transport service",
        {"kind":"inf","level":"co","short":"R","title":"King’s African Rifles reserve","roll":[["Authorised reservists",300,"rifle",5]],"note":"","companyRoll":false}],"support")
    ]);
})();
