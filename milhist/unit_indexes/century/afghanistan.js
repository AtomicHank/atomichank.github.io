"use strict";
(()=>{
  const {R,G}=window.Century;
  const nam=["National Army Museum · Afghan regulars, 1919","https://collection.nam.ac.uk/detail.php?acc=2008-07-3-65"];
  const war=["Army Headquarters India · Third Afghan War, p. 24","https://pahar.in/pahar/Books%20and%20Articles/Afghanistan/1926%20Third%20Afghan%20War%201919--Official%20Account%20by%20Army%20HQ%20India%20s.pdf#page=32"];
  const yearbook=["League of Nations · Armaments Year-Book 1937, Afghanistan, pp. 7–9","https://deriv.nls.uk/dcn23/1952/8738/195287389.23.pdf#page=17"];
  const herat=["US Army · Block by Block, Afghanistan","https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/BlockByBlock_TheChallengesOfUrbanOperations.pdf#page=305"];
  const dra=["Naval Postgraduate School · Afghan army in the 1980s","https://calhoun.nps.edu/server/api/core/bitstreams/f7128703-d800-443c-ab73-89d14f2a105a/content"];
  const army=["Afghan Army · development of field formations","https://en.wikipedia.org/wiki/Afghan_Army"];
  const north=["Nils Wörmer · The Networks of Kunduz, pp. 10–11","https://www.afghanistan-analysts.org/wp-content/uploads/downloads/2012/09/The_Networks_of_Kunduz_FINAL.pdf#page=10"];
  const corps=["6th Corps · competing commands in northern Afghanistan","https://en.wikipedia.org/wiki/6th_Corps_(Afghanistan)"];
  const series=(kind,level,name,n)=>Array.from({length:n},(_,i)=>`${kind}|${level}|${i+1}|${name} ${i+1}`);
  const divisions=ns=>ns.map(n=>`inf|list|${n}|${n}th Division`);
  const k="kingdom",r="republic",c="civil-war";
  R("emirate",1919,"A","Third Anglo-Afghan War · regular army","army","army","Afghanistan",
    "The National Army Museum gives totals by arm. One representative infantry battalion and one cavalry regiment illustrate the units behind those totals. They are included in the counts.",[nam,war],[
      G("National totals",["inf|list|78|78 infantry battalions","cav|list|21|21 cavalry regiments","art|list|280|280 breech-loading guns"]),
      G("Examples of regular units",["inf|bn|I|Infantry battalion · illustrative","cav|reg|C|Cavalry regiment · illustrative"])
    ]);
  R("emirate",1919,"K","Frontier militia · Khassadars","inf","list","Afghan frontier",
    "The Indian official history estimates roughly 10,000 militiamen. The company of 100 rifles was the largest permanent grouping it recorded.",[war],[
      G("Company establishment",[{kind:"inf",level:"co",short:"K",title:"Khassadar company",roll:[["Riflemen",100,"rifle"]],note:"One figure per rifle. The source gives no platoon breakdown."}])
    ]);
  R(k,1937,"RD","Royal Division · Kabul","inf","division","Kabul",
    "The royal formation had its own guard regiment, infantry and mounted troops. The yearbook lists units by type. Their numbers here show positions in the chart. The infantry establishment lists three battalions per regiment, each with three rifle companies and one machine gun company.",[yearbook],[
      G("Infantry regiments",series("inf","reg","Infantry regiment",3)),
      G("Royal Guard Regiment",[...series("cav","co","Guard cavalry squadron",4),"guards|co|G|Guard infantry company"],"guards","reg","G"),
      G("Mounted and artillery elements",["cav|list|C|Cavalry brigade","art|reg|A|Artillery regiment","art|bn|G|Artillery group","armor|list|T|Tank and armoured car section"]),
      G("Division services",["pioneer|bn|P|Pioneer battalion","signal|bn|S|Signal battalion",...series("train","bn","Transport battalion",2)])
    ]);
  for(const [tag,station] of [["K","Kabul"],["S","Khost"]]){
    R(k,1937,tag,station+" · mixed corps","command","corps",station,
      "The yearbook identifies the corps establishment separately from the district forces. The mixed divisions are listed without designations. See the mixed division chart for their subordinate units.",[yearbook],[
        G("Divisions",series("inf","list","Mixed division",3)),
        G("Corps troops",["art|reg|A|Artillery regiment","pioneer|bn|P|Pioneer battalion|Three companies||3","signal|bn|S|Signal battalion",...(tag==="S"?["cav|reg|C|Additional cavalry regiment"]:[])])
      ]);
  }
  R(k,1937,"MD","Mixed division · district establishment","inf","division","Ghazni, Kandahar, Herat, Mazar-e Sharif, Faizabad and Jalalabad",
    "The yearbook gives three to five infantry regiments and one or two cavalry regiments. This chart shows the smaller establishment. The last group records the permitted additions.",[yearbook],[
      G("Infantry",series("inf","reg","Infantry regiment",3)),
      G("Other arms",["art|reg|A|Artillery regiment","cav|reg|C|Cavalry regiment","pioneer|bn|P|Pioneer battalion","signal|bn|S|Signal battalion","train|bn|T|Transport battalion"]),
      G("Variable attachments",["inf|list|2|Up to two additional infantry regiments","cav|list|1|One possible additional cavalry regiment"])
    ]);
  R(k,1937,"AD","Independent Artillery Division","art","division","Kabul",
    "Three regiments each contained two groups of two or three batteries. The charts use the two-battery establishment throughout.",[yearbook],[
      G("Artillery regiments",series("art","reg","Artillery regiment",3).map(line=>line+"|Two groups|2|2"),"art")
    ]);
  R(k,1937,"F","Farah district · independent troops","command","list","Shakhansur",
    "The independent cavalry brigade had two regiments. Each had five to eight squadrons and a machine gun company. The charts show the lower end of the range.",[yearbook],[
      ...[1,2].map(i=>G("Cavalry regiment "+i,[...series("cav","co","Mounted squadron",5),"mg|co|MG|Machine gun company"],"cav","reg",i)),
      G("District support",["art|reg|A|Artillery regiment","pioneer|bn|P|Pioneer battalion","signal|bn|S|Signal battalion"])
    ]);
  R(r,1979,17,"17th Infantry Division · Herat revolt","inf","division","Herat",
    "Much of the garrison joined the uprising in March. Loyalist troops reoccupied Herat after air attacks. The source provides no reliable company return for either side.",[herat],[
      G("Garrison",["inf|list|17|17th Infantry Division|Partial mutiny"])
    ],"March 1979");
  R(r,1984,"DRA","Government army · 1980s establishment","army","army","Afghanistan",
    "The Naval Postgraduate School gives a decade-wide establishment. The date marks the extension of conscript service to four years. Actual strength varied sharply.",[dra],[
      G("Reported formations",["command|list|4|Four corps","inf|list|13|Thirteen infantry divisions","command|list|22|Twenty-two brigades reported","inf|list|40|Forty separate regiments"]),
      G("Brigade categories",["armor|list|3|Three tank brigades","mech|list|1|One mechanised brigade","inf|list|11|Eleven border brigades","art|list|1|One artillery brigade","aa|list|1|One air defence brigade","support|list|2|Two support brigades","guards|list|1|Guards brigade","inf|list|2|Two commando brigades"])
    ]);
  R(r,1988,53,"53rd Infantry Division · militia expansion","inf","division","Sheberghan",
    "Abdul Rashid Dostum’s Jowzjani militia became a government division. The infantry chart illustrates a component battalion. Surviving accounts differ on when the division acquired its number.",[army,["Brookings · The Afghan Communists","https://www.brookings.edu/wp-content/uploads/2016/07/Chapter-1-3.pdf#page=5"]],[
      G("Divisional infantry",["inf|bn|I|Militia infantry battalion · illustrative"])
    ],"Late 1980s");
  R(r,1989,11,"Defence of Jalalabad","inf","division","Jalalabad",
    "The government defence included the 11th Infantry Division and forces outside its chain of command. The Sarandoy regiment belonged to the Interior Ministry.",[["Battle of Jalalabad · government order of battle","https://en.wikipedia.org/wiki/Battle_of_Jalalabad_(1989)"],army],[
      G("Regular and guard forces",["inf|list|11|11th Infantry Division","guards|list|NG|Afghan National Guard"]),
      G("Interior Ministry",["inf|reg|7|7th Operative Regiment · Sarandoy"])
    ],"Spring 1989");
  R(r,1992,6,"6th Corps · end of the government garrison","command","corps","Kunduz",
    "Kunduz housed the corps headquarters and the 54th Division command. The local garrison surrendered in April. Later forces reused the same numbers.",[north,corps],[
      G("Divisions before the surrender",divisions([20,54,80]))
    ],"April 1992");
  R(c,1992,"J","Junbish · northern formations","command","list","Northern Afghanistan",
    "The newly formed movement brought together divisions, independent brigades and militia. Their paper designations give little indication of field strength. The example shows how to read a battalion below a brigade.",[corps,north],[
      G("Divisions",[...divisions([19,20]),"inf|list|53|53rd Division",...divisions([54,80])]),
      G("Independent brigades",["inf|list|510|510th Brigade","inf|list|511|511th Brigade"]),
      G("Illustrative subordinate unit",["inf|bn|I|Infantry battalion · model only"])
    ],"After April 1992");
  R(c,1994,6,"6th Corps · Junbish command","command","corps","Pul-i-Khumri",
    "Two rival commands used the title 6th Corps. This one answered to Dostum and included the 80th Division.",[corps,north],[
      G("Divisional locations",["inf|list|20|20th Division|Bagh-i-Momtaz","inf|list|54|54th Division|Samangan","inf|list|80|80th Division|Kiligai"])
    ],"Mid-1994");
  R(c,1994,6,"6th Corps · Kabul government command","command","corps","Kunduz",
    "Accounts agree on the competing corps headquarters. The 20th and 54th numbers also appear in the rival command. Accounts vary on the other formations.",[corps,north],[
      G("Shared designations",divisions([20,54]))
    ],"Mid-1994");
  R(c,1999,"K","Kabul front · Taliban and allied forces","command","list","Kabul and the northern front",
    "A 1999 communication circulated at the United Nations reported a foreign formation with its own command. It is listed separately from the Taliban forces. The report does not establish a reliable internal roster.",[["United Nations · A/53/1027, annex","https://digitallibrary.un.org/record/276959"],north],[
      G("Forces reported",["inf|list|T|Taliban field forces","inf|list|055|Foreign 055 Brigade|Separate command"])
    ],"1999","taliban");

  const hamilton=["Angus Hamilton · Afghanistan (1906), p. 321, return at Abdur Rahman’s death","https://www.gutenberg.org/files/73258/73258-h/73258-h.htm#Page_321"];
  const roll=(kind,short,title,rows,note)=>({kind,level:"co",short,title,roll:rows,note});
  R("emirate",1901,"A","Army at the succession of Habibullah Khan","army","army","Afghanistan",
    "Hamilton estimated the peace establishment at the death of Abdur Rahman. The three line arms total 82,000. The separate royal guard adds 6,400. The figures below show average strengths of individual units. The police and permanent tribal auxiliaries appear separately.",[hamilton],[
      G("80 infantry regiments · 56,000",[roll("inf","I","Infantry regiment",[["Average personnel",700,"rifle",5]],"700 men per regiment.")]),
      G("40 cavalry regiments · 16,000",[roll("cav","C","Cavalry regiment",[["Average personnel",400,"rifle",4]],"400 men per regiment.")],"cav"),
      G("100 batteries · 10,000",[{...roll("art","B","Artillery battery · six guns",[["Battery personnel",100,"crew"],["Guns",6,"gun"]],"100 men and six guns per battery."),companyRoll:true}],"art"),
      G("Royal bodyguard · 6,400",[
        roll("guards","I","Four infantry regiments",[["One infantry regiment",1000,"rifle",10]],"1,000 per regiment."),
        roll("cav","C","Three cavalry regiments",[["One cavalry regiment",800,"rifle",8]],"800 per regiment.")
      ],"guards")
    ],"October 1901");
  R("emirate",1901,"L","Police and permanent tribal auxiliaries","police","list","Afghanistan",
    "Hamilton’s return lists 30,000 police and an equal number of tribal auxiliaries in addition to the army and bodyguard. Together the detailed categories yield 148,400, close to his rounded estimate of 150,000.",[hamilton],[
      G("Police",[roll("police","P","Police",[["Police personnel",30000,"crew",200]],"Estimated strength of 30,000.")],"police"),
      G("Permanent tribal auxiliaries",[roll("inf","F","Foot levies",[["Unmounted personnel",20000,"rifle",200]],"20,000 on foot."),roll("cav","M","Mounted levies",[["Mounted personnel",10000,"rifle",100]],"10,000 mounted.")])
    ],"October 1901");
  const commandoHistory=["Afghan Commando Forces · formation of the 444th Battalion","https://en.wikipedia.org/wiki/Afghan_Commando_Forces"];
  R(k,1967,"444","444th Commando Battalion · formation","inf","bn","Kabul",
    "Sardar Abdul Wali organised the new battalion in the summer of 1967. It became the royal army’s second commando formation. The diagram illustrates the company structure.",[commandoHistory],[
      G("Royal Afghan Army",["inf|bn|444|444th Commando Battalion"])
    ],"Summer 1967");
  R(k,1973,"K","Kabul garrison · end of the monarchy","command","list","Kabul",
    "A group of officers supported Mohammad Daoud Khan’s takeover. Members of the 444th Commando Battalion occupied the royal residence and airport. The Royal Guard appears on both sides of the published order of battle and is counted once. The unit names identify parent formations. Their full strengths did not necessarily participate.",
    [["US Embassy Kabul · telegram of 17 July 1973","https://history.state.gov/historicaldocuments/frus1969-76ve08/d4"],["1973 Afghan coup · units involved","https://en.wikipedia.org/wiki/1973_Afghan_coup_d%27%C3%A9tat"],commandoHistory],[
      G("Elements supporting Daoud",["armor|list|4|4th Tank Brigade","armor|list|15|15th Tank Brigade","inf|bn|444|444th Commando Battalion|Illustrative companies.",
        "heavy|reg|88|88th Heavy Artillery Regiment|Illustrative battalions and batteries.","police|list|717|717th Civil Disciplinary Unit","airforce|list|AF|Royal Afghan Air Force personnel"]),
      G("Divided loyalties",["guards|list|RG|Royal Guard Brigade"],"guards"),
      G("Other royal forces",[...divisions([7,8]),"police|list|G|Regional Gendarmerie"])
    ],"17 July 1973");
})();
