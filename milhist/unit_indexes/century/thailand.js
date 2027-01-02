"use strict";
(()=>{
  const {R,G}=window.Century;
  const guard=["1st Division · Siamese army reforms and the 1932 revolution","https://en.wikipedia.org/wiki/1st_Division_(Thailand)"];
  const hart=["Siam Society · A note on the military participation of Siam in World War I","https://thesiamsociety.org/wp-content/uploads/1982/03/JSS_070_0n_Hart_MilitaryParticipationOfSiamInWW1.pdf"];
  const west=["Stefan Hell · Siam, 1914–1918 Online","https://encyclopedia.1914-1918-online.net/article/siam/"];
  const phayap=["Phayap Army · 1942 order of battle","https://en.wikipedia.org/wiki/Phayap_Army#Order_of_Battle_of_the_Phayap_Army_1942"];
  const unc=["United Nations Command · Thailand","https://www.unc.mil/Organization/Contributors/Thailand/"];
  const vietnam=["US Army Center of Military History · Allied Participation in Vietnam, chapter II","https://history.army.mil/portals/143/Images/Publications/catalog/90-5-1.pdf#page=46"];
  const v="cold-war",p="phayap";
  const ord=n=>n+([11,12,13].includes(n)?"th":({1:"st",2:"nd",3:"rd"})[n%10]||"th");
  R("siam",1906,1,"1st Division · Bangkok garrison","inf","division","Bangkok",
    "King Chulalongkorn established the division in 1905. By the next year it had filled its ranks and taken up garrison duties in Bangkok. The 1908 roster shows the reorganised division.",[guard],[
      G("Capital garrison",["inf|list|1|1st Division|Bangkok"])
    ]);
  R("siam",1908,1,"1st Division · capital defence","inf","division","Bangkok and the Chao Phraya basin",
    "Two infantry regiments formed the core of the capital garrison. The division also protected the royal household and palace. Its second infantry regiment later took the number 11.",[guard],[
      G("Infantry",["guards|reg|1|1st Infantry Regiment · King’s Own Bodyguard","inf|reg|2|2nd Infantry Regiment"]),
      G("Mounted troops and support",["cav|reg|1|1st Cavalry Regiment","art|co|1|1st Artillery Battery","pioneer|reg|1|1st Engineer Regiment"])
    ]);
  R("world-war-i",1918,"SEF","Siamese Expeditionary Force · deployment","command","list","Bangkok to France",
    "About 1,230 personnel sailed for France. Hart records 370 men in the aviation contingent, including 113 pilots, and about 850 in the motor transport and medical force. The airmen trained in France while the ground contingents served at the front.",[west,hart],[
      G("Ground contingent",["train|list|T|Motor transport","medical|list|M|Medical detachment"]),
      G("Aviation contingent",[{kind:"airforce",level:"co",short:"AV",title:"Aviation personnel",roll:[["Pilots",113,"rifle"],["Other aviation personnel",257,"rifle"]],note:"The other ranks and specialists are the remainder of the 370 personnel after subtracting the 113 pilots."}],"airforce")
    ],"June–July 1918");
  R("world-war-i",1918,3,"Siamese motor transport · French service","train","list","France · Groupement no. 25",
    "A staff section and three transport groups made up the Siamese motor formation. The group titles below use their commanders’ names. Truck numbers and crews illustrate the transport role.",[["Jean-Noël Grandhomme · Siamese motor transport, p. 38","https://www.cairn.info/load_pdf.php?ID_ARTICLE=GMCC_256_0033&download=1#page=7"],hart],[
      G("3e groupement automobile siamois",["hq|list|HQ|Staff section",...["Sukavadi","Unahasuta","Hemasihuta"].map((name,i)=>`train|co|${i+1}|Transport group · Lieutenant ${name}`)],"train")
    ],"September 1918");
  R(p,1932,1,"King’s Own Bodyguard · Bangkok revolution","guards","list","Bangkok",
    "Major Luang Kraichingrit ordered a single company towards Makawan Bridge. The troops returned to barracks after the coup succeeded.",[guard],[
      G("Company called out",["guards|co|G|King’s Own Bodyguard company"],"guards")
    ],"24 June 1932");
  const bns=(kind,type,ns)=>ns.map(n=>`${kind}|bn|${n}|${ord(n)} ${type} Battalion`);
  const regiment=(n,ns,cav=false)=>{
    const k=cav?"cav":"inf",title=cav?"Cavalry":"Infantry";
    return G(`${ord(n)} ${title} Regiment`,bns(k,title,ns),k,"reg",n);
  };
  R(p,1942,"PA","Phayap Army · headquarters troops","army","army","Lampang · northern Thailand",
    "The Phayap Army assembled three infantry divisions and a cavalry division for the campaign in the Shan States. The four division rosters for this year give their regiments separately.",[phayap],[
      G("Field formations",["inf|list|2|2nd Infantry Division","inf|list|3|3rd Infantry Division","inf|list|4|4th Infantry Division","cav|list|C|Cavalry Division"]),
      G("12th Independent Cavalry Regiment",bns("cav","Cavalry",[1,2]),"cav","reg",12),
      G("Army infantry and artillery",[...bns("inf","Infantry",[35]),...bns("art","Artillery",[1,11]),"aa|bn|AA|Army Anti-Aircraft Battalion"]),
      G("Army engineers",bns("pioneer","Engineer",[1,2,3,4]),"pioneer"),
      G("Transport",["train|bn|T|Army Transport Battalion","navy|list|WT|Water Transport Battalion"],"train")
    ]);
  for(const [n,base,infantry,artillery] of [
    [2,"Chiang Mai",[[4,[10,11,12]],[5,[13,14,15]],[12,[28,29,33]]],[4,5,6]],
    [3,"Chiang Rai",[[7,[19,20,21]],[8,[17,18,52]],[9,[25,26,27]]],[7,8,9]],
    [4,"Chiang Rai",[[3,[4,6,8]],[13,[30,31,34]]],[3,10]]
  ]){
    R(p,1942,n,ord(n)+" Infantry Division · Phayap Army","inf","division",base,
      "The numbered battalions follow the field order of battle. "+(n===2?"The 5th Cavalry Battalion appears under its parent division as well as on attachment here.":n===3?"The division advanced to Kengtung in June.":"The roster identifies two infantry regiments and two artillery battalions."),[phayap],[
        ...infantry.map(([r,ns])=>regiment(r,ns)),
        G("Divisional artillery",bns("art","Artillery",artillery),"art"),
        ...(n===2?[G("Attached cavalry",["cav|list|5|5th Cavalry Battalion|From the Cavalry Division"],"cav")]:n===3?[G("Reconnaissance",["recon|list|R|Motorcycle Reconnaissance Squadron"],"recon")]:[])
      ]);
  }
  R(p,1942,"C","Cavalry Division · Phayap Army","cav","division","Chiang Rai",
    "The division grouped four battalions in two regiments. The 5th Cavalry Battalion served with the 2nd Infantry Division on attachment.",[phayap],[
      regiment(35,[3,5],true),regiment(46,[4,6],true)
    ]);
  R(v,1950,21,"Thai infantry contingent · Korea","inf","bn","United Nations Command",
    "An advance party arrived in October. The main contingent followed in November. United Nations Command puts the initial battalion at about 1,000 soldiers.",[unc],[
      G("Ground contingent",["inf|bn|21|Thai Infantry Battalion"])
    ],"October–November 1950");
  R(v,1952,1,"1st Battalion, 21st Regiment · Pork Chop Hill","inf","bn","Korea",
    "The battalion fought alongside US forces at Pork Chop Hill. Its soldiers earned the nickname Little Tigers.",[unc,["Korea JoongAng Daily · Thai service in Korea","https://www.koreajoongangdaily.com/korea/heroes-from-afar-thailands-little-tigers-fought-bravely-in-korea/12388738"]],[
      G("Thai infantry",["inf|bn|1|1st Battalion, 21st Regiment"])
    ],"November 1952");
  R(v,1967,"QC","Queen’s Cobras · Royal Thai Volunteer Regiment","inf","reg","South Vietnam",
    "Four rifle companies served directly under the regiment. Headquarters Company included communications, aviation, armoured carriers, psychological operations and heavy weapons. The artillery battery had six 105 mm howitzers.",[vietnam,["Thailand chronology · 1967, volunteer regiment organisation","https://www.payer.de/thailandchronik/chronik1967.htm"]],[
      G("Headquarters and service",["hq|co|HQ|Headquarters Company","train|co|S|Service Company"],"hq"),
      G("Rifle companies",[1,2,3,4].map(n=>`inf|co|${n}|Rifle company ${n}|Illustrative numbering`)),
      G("Combat and medical support",["pioneer|co|E|Reinforced engineer company","medical|co|M|Medical company","recon|co|R|Cavalry reconnaissance troop|Two reconnaissance platoons and one M113 platoon","art|co|A|Howitzer battery|Six 105 mm howitzers"])
    ]);
  R(v,1968,"BP","Black Panthers · first divisional increment","inf","division","South Vietnam",
    "The first lift of the new division included a brigade headquarters, three infantry battalions and part of the division’s support units. Numbers on the infantry battalions show their order in this extract.",[vietnam],[
      G("First brigade element",["hq|list|HQ|Brigade headquarters",...bns("inf","Infantry",[1,2,3])]),
      G("Supporting elements",["pioneer|list|E|Engineer battalion less one company","recon|list|R|Reconnaissance squadron less one mechanised troop","art|list|HQ|Division artillery headquarters","art|bn|A|105 mm howitzer battalion"])
    ]);
  R(v,1969,2,"2nd Brigade · Royal Thai Army Volunteer Force","inf","brigade","South Vietnam",
    "Two battalions committed a total of six rifle companies to the operation. The cards illustrate an even split between the battalions.",[vietnam,["Thailand chronology · 1969, 2nd Brigade operations","https://www.payer.de/thailandchronik/chronik1969.htm"]],[
      G("Participating infantry",bns("inf","Infantry",[2,3]))
    ]);
  R("modern",1999,972,"Joint Task Force 972 · INTERFET","command","list","East Timor",
    "Thailand provided an infantry battalion, an air transport element and a landing ship. A Thai general served as deputy commander of the multinational force.",[["Challenges Forum · Thai participation in peace operations, p. 175","https://www.challengesforum.org/wp-content/uploads/2019/06/Melbourne-Seminar-Report-2002.pdf#page=175"],["Australian War Memorial · Thai contingent in Dili","https://www.awm.gov.au/collection/C391497"]],[
      G("Land component",["inf|bn|TH|Thai infantry battalion"]),
      G("Transport support",["airforce|list|AF|C-130 transport aircraft","navy|list|722|HTMS Surin · landing ship"])
    ]);

  R("modern",2000,"UNT","UNTAET · UN Transitional Administration in East Timor","command","list","East Timor",
    "The return counts all military personnel including observers. The national figure does not specify their distribution among units.",
    [["UN Security Council · S/2000/738, paragraph 55","https://digitallibrary.un.org/record/419525/files/S_2000_738-EN.pdf#page=8"]],[
      G("National contingent",[
        {kind:"inf",level:"co",short:"T",title:"Troops",roll:[["All military personnel",919,"soldier",1]],note:"919 personnel in the national return."}
      ],"command")
    ],"July 2000");

  R("world-war-i",1919,"SEF","Siamese Expeditionary Force · occupation and return","train","command","Neustadt, Palatinate and France",
    "The motor corps served in the German occupation zone around Neustadt into July, reporting directly to the French motor services. The air contingent had trained in France. It returned to Siam in May, four months before the motor corps.",
    [["Jean-Noël Grandhomme · transfer to Neustadt, p. 46","https://www.cairn.info/load_pdf.php?ID_ARTICLE=GMCC_256_0033&download=1#page=15"],
     ["Stefan Hell · Siam, occupation in Germany","https://encyclopedia.1914-1918-online.net/article/siam/?format=pdf#page=10"],
     ["Stefan Hell · return of the expeditionary force","https://encyclopedia.1914-1918-online.net/wp-content/uploads/2023/01/ams/959505/pdf/1914-1918-Online-siam-2015-03-31.pdf#page=6"]],[
      G("Palatinate · occupation duty",[
        "train|list|T|Independent Siamese motor transport contingent",
        "hq|list|L|French liaison · Captain Lelorain"
      ],"train"),
      G("France · return in May",[
        {"kind":"air","level":"co","short":"AV","title":"Siamese aviation corps","roll":[["All ranks",400,"rifle",1]],"note":"Rounded figure in the return account. The earlier embarkation estimates differ.","companyRoll":false}
      ],"air")
    ],"January–September 1919");
})();
