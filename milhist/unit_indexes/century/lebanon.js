"use strict";
(()=>{
  const {R,G}=window.Century;
  const refs={
    mandate: ["Lebanese Army · Military units and the struggle for independence","https://army.gov.lb/ar/content/%D8%AF%D9%88%D8%B1-%D8%A7%D9%84%D9%88%D8%AD%D8%AF%D8%A7%D8%AA-%D8%A7%D9%84%D8%B9%D8%B3%D9%83%D8%B1%D9%8A%D8%A9-%D8%A7%D9%84%D9%84%D8%A8%D9%86%D8%A7%D9%86%D9%8A%D8%A9-%D9%81%D9%8A-%D9%85%D8%B9%D8%B1%D9%83%D8%A9-%D8%A7%D9%84%D8%A7%D8%B3%D8%AA%D9%82%D9%84%D8%A7%D9%84"],
    history: ["Lebanese Army Magazine · Development of the army, 1945–58","https://magazine.lebarmy.gov.lb/pages/%D8%AA%D8%B7%D9%88%D9%8F%D9%91%D8%B1-%D8%A8%D9%8F%D9%86%D9%8A%D8%A9-%D8%A7%D9%84%D8%AC%D9%8A%D8%B4-%D8%A7%D9%84%D9%84%D8%A8%D9%86%D8%A7%D9%86%D9%8A-%D8%A8%D9%8A%D9%86-1945-%D9%881958/"],
    chehab: ["Lebanese Army · Fouad Chehab’s service record","https://www.lebarmy.gov.lb/en/content/president-fouad-shehab"],
    malikiya: ["Lebanese Army · The army and national stability, p. 46","https://www.lebarmy.gov.lb/sites/default/files/7.pdf#page=46"],
    aoun: ["Lebanese Army · Michel Aoun’s service record","https://lebarmy.gov.lb/en/content/michel-aoun"],
    sleiman: ["Lebanese Army · Michel Sleiman’s service record","https://www.lebarmy.gov.lb/en/content/michel-sleiman"],
    kahwagi: ["Lebanese Army · Jean Kahwagi’s service record","https://lebarmy.gov.lb/en/content/jean-kahwagi"],
    eighth: ["Lebanese Army · 8th Infantry Brigade history","https://www.lebarmy.gov.lb/ar/content/%D9%84%D9%88%D8%A7%D8%A1-%D8%A7%D9%84%D9%85%D8%B4%D8%A7%D8%A9-%D8%A7%D9%84%D8%AB%D8%A7%D9%85%D9%86"],
    joseph: ["Lebanese Army · Joseph Aoun’s service record","https://www.lebarmy.gov.lb/en/content/joseph-aoun"],
    audi: ["Lebanese Army · Hassan Audi’s service record","https://lebarmy.gov.lb/en/content/hassan-audi"],
    airborne: ["Lebanese Army · Airborne Regiment","https://lebarmy.gov.lb/en/content/airborne-regiment"],
    school: ["Lebanese Army · Special Forces School","https://www.lebarmy.gov.lb/en/node/3988"],
    ranger: ["Lebanese Army · Rangers Regiment","https://www.lebarmy.gov.lb/ar/node/39886"],
    draft: ["Lebanese Army · Ten years of national service","https://www.lebarmy.gov.lb/ar/content/%D8%AE%D8%AF%D9%85%D8%A9-%D8%A7%D9%84%D8%B9%D9%84%D9%85-%D8%A8%D8%B9%D8%AF-10-%D8%B3%D9%86%D9%88%D8%A7%D8%AA-%D8%B9%D9%84%D9%89-%D8%A7%D9%86%D8%B7%D9%84%D8%A7%D9%82%D9%87%D8%A7"]
  };

  const chasseurs=(n)=>`inf|bn|${n}|Lebanese Chasseurs Battalion No. ${n}`;
  const companies=n=>Array.from({length:n},(_,i)=>`inf|co|${i+1}|Infantry Company ${i+1}`);
  R("mandate",1926,"CL","Chasseur companies at Akroum","inf","list","Northern Lebanon",
    "Lebanese chasseur companies served under French command in the early years of the mandate. The army history records their participation at Akroum without a complete company roll.",[refs.mandate],[
      G("Mandate forces",["inf|list|CL|Lebanese chasseur companies"])
    ],"20–21 May 1926");
  R("mandate",1930,"3","3rd Demi-Brigade · Lebanese battalions","inf","brigade","French Levant forces",
    "The first two Lebanese chasseur battalions joined the 3rd Demi-Brigade on formation. The Lebanese army’s retrospective calls the formations afwaj and identifies their battalion scale.",[refs.history,refs.mandate],[
      G("Lebanese infantry",[chasseurs(1),chasseurs(2)])
    ],"1 April 1930");
  R("mandate",1939,"3","3rd Lebanese Chasseurs","inf","bn","French Levant forces",
    "The third battalion began with four companies. The numbers here indicate the count in the army history.",[refs.history],[
      G("3rd Chasseurs",companies(4),"inf","bn","3")
    ],"21 September 1939");
  R("mandate",1943,"TS","Lebanese elements of the Troupes Spéciales","inf","list","Lebanon",
    "An army history identifies these Lebanese elements on the eve of independence. Fouad Chehab commanded the all-Lebanese 5th Mountain Brigade. The service-wide list includes elements outside his command.",[refs.mandate,refs.chehab,refs.history],[
      G("Combat units",[chasseurs(1),chasseurs(2),chasseurs(3),"art|bn|A|Artillery battalion","armor|list|T|Half of the special tank company","recon|list|3|3rd Armoured Car Troop"]),
      G("Garrison and support",["guards|co|G|Garrison company","pioneer|co|5|5th Engineer Construction Company","air|list|1|1st Aviation Service Company","cav|co|H|Mounted company","train|co|D|Remount depot company","train|co|S|Administrative labor company","art|list|W|Artillery labor platoon"])
    ],"November 1943");
  R("mandate",1945,"LAF","Transfer to Lebanese command","inf","army","Beirut",
    "Lebanon assumed control of 3,300 personnel, including 125 officers and 503 NCOs. The artillery group had ten guns of 75 and 105 mm. Headquarters Company became the nucleus of the national army staff.",[refs.history],[
      G("Army headquarters and infantry",["hq|co|HQ|General Headquarters Company",chasseurs(1),chasseurs(2),chasseurs(3)]),
      G("Mounted and supporting arms",["cav|list|C|Cavalry element","armor|co|T|Tank Company","recon|list|3|3rd Armoured Car Troop","art|co|A|Artillery battery A","art|co|B|Artillery battery B"])
    ],"1 August 1945");
  R("independence",1948,"M","Al-Malikiyya engagement","inf","list","Al-Malikiyya ridge",
    "Lieutenant Colonel Jamil al-Hussami commanded the infantry. Captains Fouad Lahoud and Iskandar Ghanem led the supporting armour and artillery.",[refs.malikiya],[
      G("Lebanese attacking force",["inf|list|I|Al-Hussami’s infantry","armor|bn|T|Tank battalion|Captain Fouad Lahoud","art|co|A|Artillery battery|Captain Iskandar Ghanem"])
    ],"5 June 1948");
  R("independence",1950,"LC","Light Cavalry Regiment","cav","bn","Lebanon",
    "The reorganized regiment counted 10 officers, 39 NCOs and 265 other ranks. Its equipment still included 259 troop horses alongside armoured cars and tanks.",[refs.history],[
      G("Mounted force",["cav|bn|LC|Light Cavalry Regiment|Formed 1 October 1949"])
    ],"28 June 1950");
  R("independence",1953,"M","Motorized Regiment","motor","bn","Lebanon",
    "Personnel from the disbanded Light Cavalry Regiment formed this unit with 62 jeeps, 14 pickups and 15 armoured vehicles. The regiment became a reconnaissance unit in August 1955.",[refs.history],[
      G("Converted cavalry",["motor|bn|M|Motorized Regiment"])
    ],"1 March 1953");
  R("independence",1955,"5","5th Lebanese Chasseurs","inf","bn","Lebanon",
    "The battalion, formed in 1950, had 13 officers, 63 NCOs and 495 enlisted men. Seven horses and 59 mules provided animal transport.",[refs.history],[
      G("5th Chasseurs",["hq|list|HQ|Battalion headquarters",...companies(3),"heavy|co|H|Heavy weapons company"],"inf","bn","5")
    ]);
  R("independence",1957,"AR","Armoured Regiment","armor","bn","Lebanon",
    "Deliveries of Charioteer and AMX-13 tanks enabled the army to add a tank battalion. The figures below cover the regiment’s holdings, including older vehicles.",[refs.history],[
      G("New formation",["armor|bn|T|Additional tank battalion"]),
      G("Regimental inventory",["armor|list|R|17 Renault tanks","armor|list|M4|25 Sherman tanks","armor|list|13|22 AMX-13 tanks","armor|list|CH|20 Charioteer tanks"])
    ],"22 February 1957");
  R("independence",1957,"6","6th Lebanese Chasseurs","inf","bn","Lebanon",
    "The new battalion had two numbered rifle companies as well as service and support companies. The return lists 11 officers and 678 other personnel.",[refs.history],[
      G("6th Chasseurs",["hq|list|HQ|Battalion headquarters","train|co|S|Services company",...companies(2),"heavy|co|H|Support company"],"inf","bn","6")
    ],"1 July 1957");
  R("independence",1958,"4","4th Lebanese Chasseurs","inf","bn","Lebanon",
    "Formed in March 1946, the battalion reported 13 officers and 621 other personnel in 1958. Its service company included headquarters and staff.",[refs.history],[
      G("4th Chasseurs",["hq|co|HQ|Headquarters and services company",...companies(3),"heavy|co|H|Support company"],"inf","bn","4")
    ]);
  R("independence",1961,"2","2nd Artillery Regiment","art","reg","Lebanon",
    "Michel Aoun’s assignments identify two batteries. He served with the 2nd in 1959 and 1962 and with the 3rd in 1961. This is a selection of documented batteries.",[refs.aoun],[
      G("Battery assignments",["art|co|2|2nd Battery","art|co|3|3rd Battery"])
    ],"1959–62");
  R("independence",1973,"2","Artillery battalion commands","art","list","Lebanon",
    "Michel Aoun’s service record identifies the 1st Battalion’s headquarters company in April 1972 and his appointment to command the 2nd Battalion in September 1973.",[refs.aoun],[
      G("1st Artillery Battalion · 1972",["hq|co|HQ|Command and Service Company"],"art","bn","1"),
      G("September 1973",["art|bn|2|2nd Artillery Battalion"])
    ],"1972–73");
  R("independence",1974,"2","2nd Infantry Battalion","inf","bn","Lebanon",
    "The appointment of Michel Sleiman identifies a company command in the battalion shortly before the civil war.",[refs.sleiman],[
      G("2nd Infantry Battalion",["inf|co|3|3rd Company|Michel Sleiman"],"inf","bn","2")
    ],"12 August 1974");
  R("civil-war",1977,"MP","Military Police Battalion","guards","bn","Lebanon",
    "The army records Jean Kahwagi’s posting to the battalion in February 1977 and his subsequent appointment to the Mount Lebanon military police company in December 1982.",[refs.kahwagi],[
      G("Service assignments",["guards|bn|MP|Military Police Battalion|1977","guards|co|ML|Mount Lebanon Military Police Company|1982"])
    ],"1977–82");
  R("civil-war",1983,"4","4th and 8th Infantry Brigades","inf","list","Lebanon",
    "The army created the 8th Brigade on 1 January with headquarters at Rihaniyeh, Baabda. Separate personnel orders place Jean Kahwagi in the 4th Brigade in September.",[refs.eighth,refs.aoun,refs.kahwagi],[
      G("8th Infantry Brigade",["hq|list|8|Brigade headquarters|Michel Aoun, acting commander from 18 January"],"inf","brigade","8"),
      G("4th Infantry Brigade",["inf|co|422|Company 422|Jean Kahwagi, 28 September"],"inf","brigade","4")
    ]);
  R("civil-war",1985,"MA","Military Academy training battalions","inf","list","Lebanon",
    "Successive training appointments in Michel Sleiman’s record document three academy battalions during the war.",[refs.sleiman],[
      G("Training battalions",["inf|bn|1|1st Training Battalion|April 1984","inf|bn|2|2nd Training Battalion|February 1985","inf|bn|3|3rd Training Battalion|November 1985"])
    ],"1984–85");
  R("civil-war",1987,"10","10th Airborne Brigade","airborne","brigade","Lebanon",
    "The personnel record identifies Company 103 in the airborne brigade in November 1987.",[refs.kahwagi],[
      G("Recorded assignment",["airborne|co|103|Company 103|Jean Kahwagi"])
    ],"1 November 1987");
  R("civil-war",1989,"9","9th Infantry and 10th Airborne Brigades","inf","list","Lebanon",
    "Appointments in June and August identify two separate company numbers and staff sections held by Michel Sleiman.",[refs.sleiman],[
      G("9th Infantry Brigade",["inf|co|901|Company 901|2nd Section · 13 June"],"inf","brigade","9"),
      G("10th Airborne Brigade",["airborne|co|1001|Company 1001|3rd Section · 1 August"],"airborne","brigade","10")
    ],"June–August 1989");
  R("reconstruction",1991,"R","Rangers Regiment","inf","reg","Lebanon",
    "The army’s service record identifies Joseph Aoun as commander of the regiment’s 5th combat company from June 1991.",[refs.joseph],[
      G("Regimental company",["inf|co|5|5th Rangers Combat Company"])
    ],"26 June 1991");
  R("reconstruction",1992,"AB","Airborne Regiment and Special Forces School","airborne","list","Ghosta and Broumana",
    "The army established the school on 7 August and the regiment on 29 September. Jean Kahwagi assumed command of the regiment on 12 October.",[refs.airborne,refs.school,refs.kahwagi],[
      G("New establishments",["airborne|bn|AB|Airborne Regiment|Ghosta · Battalion-size chart","hq|list|SF|Special Forces School|Broumana"])
    ],"August–October 1992");
  R("reconstruction",1992,"3","Infantry brigade assignments","inf","list","Lebanon",
    "Joseph Aoun transferred from the 71st Battalion in the 7th Brigade to a company command in the 31st Battalion of the 3rd Brigade.",[refs.joseph],[
      G("7th Infantry Brigade",["inf|bn|71|71st Infantry Battalion|January"],"inf","brigade","7"),
      G("3rd Infantry Brigade · 31st Battalion",["inf|co|311|Company 311|30 September"],"inf","bn","31")
    ]);
  R("reconstruction",1995,"NS","National service training","inf","list","Lebanon",
    "The first camp opened in Warwar in 1993. A 1995 company posting in Hassan Audi’s record documents the second camp’s training establishment.",[refs.draft,refs.audi],[
      G("Recruit training",["hq|list|1|First National Service Camp|Warwar","inf|co|4|4th Recruit Training Company|Second National Service Camp"])
    ],"1993–95");
  R("reconstruction",1996,"IR","Intervention regiments","armor","list","Lebanon",
    "The 1st Regiment’s two company designations come from January 1996 and January 1997 assignments. Jean Kahwagi’s record identifies the 3rd Regiment in January 1996.",[refs.audi,refs.kahwagi],[
      G("1st Intervention Regiment",["armor|co|2|2nd Armoured Intervention Company|1996","armor|co|1|1st Armoured Intervention Company|1997"],"armor","reg","1"),
      G("Separate formation",["inf|list|3|3rd Intervention Regiment|Jean Kahwagi took command on 22 January 1996"])
    ],"1996–97");
  R("reconstruction",1998,"R","Rangers · mountain combat","inf","reg","Aqoura",
    "The Rangers Regiment established its first mountain combat company at Ibrahim Salloum Barracks in 1998.",[refs.ranger],[
      G("Mountain troops",["inf|co|1|1st Mountain Combat Company"])
    ]);
  R("reconstruction",1999,"11","11th Infantry Brigade · 111th Battalion","inf","brigade","Lebanon",
    "The battalion’s command and service company appears in Joseph Aoun’s May appointment. Jean Kahwagi became the brigade’s chief of staff in July.",[refs.joseph,refs.kahwagi],[
      G("111th Battalion",["hq|co|HQ|Command and Service Company","hq|list|1|1st staff section","hq|list|4|4th staff section"],"inf","bn","111")
    ],"May–July 1999");
})();
