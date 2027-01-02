"use strict";
(()=>{
  const {R,G}=window.Century;
  const sep=["US Consulate · report from Panama, 9 November 1903","https://history.state.gov//historicaldocuments/frus1903/d309"];
  const colon=["Educa Panamá · November 1903 chronology","https://www.educapanama.edu.pa/?q=download%2Ffile%2Ffid%2F34216#page=7"];
  const pol=["League of Nations · Panama police strength, 1931–33","https://deriv.nls.uk/dcn23/1952/8738/195287389.23.pdf#page=650"];
  const canal=["US Army Center of Military History · Canal garrison, p. 302","https://history.army.mil/portals/143/Images/Publications/catalog/4-2.pdf#page=324"];
  const ng=["Library of Congress · late 1960s strength","https://tile.loc.gov/storage-services/master/frd/frdcstdy/pa/panamacountrystu00medi/panamacountrystu00medi.pdf#page=267"];
  const force=["Library of Congress · Public Order Company","https://tile.loc.gov/storage-services/master/frd/frdcstdy/pa/panamacountrystu00medi/panamacountrystu00medi.pdf#page=275"];
  const dates=["Library of Congress · 1959 reorganisation","https://tile.loc.gov/storage-services/master/frd/frdcstdy/pa/panamacountrystu00medi/panamacountrystu00medi.pdf#page=268"];
  const loc=["Library of Congress · infantry companies and stations","https://tile.loc.gov/storage-services/master/frd/frdcstdy/pa/panamacountrystu00medi/panamacountrystu00medi.pdf#page=277"];
  const jc=["US Army Center of Military History · Operation Just Cause","https://history.army.mil/Research/Reference-Topics/Army-Campaigns/Brief-Summaries/Armed-Forces-Expeditions/Panama/"];
  const post=["Margaret E. Scranton · Panama’s Democratic Transition","https://www.academia.edu/54007009/Panama_s_Democratic_Transition"];
  const law=["US State Department · 1999 Panama country report","https://www.justice.gov/sites/default/files/eoir/legacy/2013/06/07/hrp99panama.pdf#page=1"];
  const T=(short,title,n,scale=1,kind="inf",role="rifle",label="Personnel")=>({kind,level:"co",short,title,roll:[[label,n,role,scale]],note:label+" · "+n});
  const C=(k,s,t,n="")=>({kind:k,level:"co",short:s,title:t,note:n});

  R("separation",1903,"C","Colombia Battalion · separation of Panama","inf","bn","Panama City",
    "General Esteban Huertas commanded the Colombia Battalion. His men detained senior Colombian officials during the break with Colombia. The Tiradores Battalion had arrived at Colón and remained a separate Colombian force.",[sep,colon],[
      G("Panama City",["inf|bn|C|Colombia Battalion"]),
      G("At Colón",["inf|list|T|Tiradores Battalion · Colombian reinforcements"])
    ],"3 November 1903");
  R("police",1933,"PN","National Police · interwar strength","police","list","Panama",
    "The League of Nations recorded one military police force. Its figure for 1931–33 includes officers and other ranks.",[pol],[
      G("National Police",[T("PN","Policía Nacional",1163,1,"police","rifle","Officers and police")],"police")
    ],"1931–33 return");
  R("canal",1939,"PC","US Panama Canal Department","command","list","Canal Zone",
    "About 13,500 US personnel served across the two sectors and department troops. Both coast artillery regiments included anti-aircraft units. The batteries illustrate the artillery role and do not give a fort-by-fort gun inventory.",[canal],[
      G("Pacific sector",["art|reg|4|4th Coast Artillery","inf|reg|33|33rd Infantry","art|bn|2|One battalion, 2nd Field Artillery"]),
      G("Atlantic sector",["art|reg|1|1st Coast Artillery","inf|reg|14|14th Infantry"]),
      G("Department troops",["pioneer|reg|E|Combat engineer regiment","air|list|19|19th Wing · composite","signal|list|S|Signal units","train|list|Q|Quartermaster units","support|list|O|Ordnance units"],"support")
    ],"Beginning of 1939","us");
  R("guard",1959,"OP","Public Order Company","police","co","Panamá Viejo",
    "After the 1959 landing by dissidents, the National Guard used a police detachment at Panamá Viejo as the cadre of its new mobile company. The company combined field duties with police reserve service.",[dates,force],[
      G("National Guard",[C("police","OP","Compañía de Orden Público")],"police")
    ]);
  R("guard",1968,"GN","National Guard · late 1960s","police","list","Panama",
    "The country study places the Guard at 5,000 people by the late 1960s, including 465 officers. The second row is the difference between those two figures.",[ng],[
      G("National Guard",[{kind:"police",level:"co",short:"GN",title:"Guardia Nacional",roll:[["Officers",465,"officer",5],["Other ranks",4535,"rifle",5]],note:"5,000 personnel across the service."}],"police")
    ],"Late 1960s");
  R("defence",1987,"FDP","Ground Forces · eight numbered companies","inf","list","Panama City, canal approaches and the interior",
    "The country study describes eight independently stationed companies in the late 1980s. Captains commanded the companies and lieutenants led platoons. The estimated average of 200 per company is approximate. Diagrams illustrate roles.",[loc,force],[
      G("Infantry and military police",[
        C("inf","1","1st · Tigres","Airmobile · Tinajitas"),C("inf","2","2nd · Pumas","Tocumen airport"),
        C("inf","3","3rd · Diablos Rojos","David"),C("inf","4","4th · Urraca","Central headquarters, Panama City"),
        C("police","5","5th · Victoriano Lorenzo","Military police · Fort Amador"),
        C("inf","6","6th · Expedicionaria","Omar Torrijos military base"),C("inf","7","7th · Macho del Monte","Omar Torrijos military base"),
        C("police","8","8th Military Police Company","Fort Espinar")]),
      G("Mounted troops",[C("cav","C","Cavalry Squadron","Panamá Viejo")],"cav"),
      G("Police Forces",[C("police","1","1st Public Order Company · Doberman")],"police")
    ],"Late 1980s");
  R("defence",1989,"2K","Battalion 2000 · Fort Cimarrón","inf","bn","Fort Cimarrón",
    "The US Army campaign account puts the battalion at 200 men. Many left the post before US troops secured it. The count represents the garrison rather than the number who fought.",[jc],[
      G("Panama Defence Forces",[T("2K","Battalion 2000",200,2,"inf","rifle","Reported strength")])
    ],"20–21 December 1989");
  R("defence",1989,"JS","Operation Just Cause · selected US units","inf","list","Torrijos airport, Madden Dam and Fort Cimarrón",
    "The campaign history distinguishes four conventional task forces. The chart follows selected airborne and Ranger elements. Letters distinguish the four Ranger companies where the summary gives no designations.",[jc],[
      G("Torrijos airport",[..."ABCD"].map(l=>C("inf",l,"Ranger company "+l+" · 75th Ranger Regiment")).concat(["inf|bn|1|1st Battalion, 504th Infantry","inf|bn|2|2nd Battalion, 504th Infantry"])),
      G("Madden Dam",["inf|bn|3|3rd Battalion, 504th Infantry"]),
      G("Fort Cimarrón",["inf|bn|4|4th Battalion, 325th Infantry"])
    ],"20 December 1989","us");
  R("public",1991,"FP","Panamanian Public Forces","police","list","Panama",
    "The government established the Public Forces in 1990. The 1991 total includes clerical, maintenance and technical staff. The chart gives the combined workforce because the source does not apportion it by service.",[post,law],[
      G("Combined workforce",[T("FP","Fuerza Pública",10500,100,"police","crew","Staff")],"police"),
      G("Services",["police|list|PN|National Police","support|list|M|National Maritime Service","air|list|A|National Air Service","police|list|PI|Institutional Protection Service"],"police")
    ]);

  R("separation",1902,"US","Isthmus railway · American landings","marine","command","Colón and Panama City",
    "Naval parties guarded traffic across the isthmus while Panama was still part of Colombia. The 17 September parties returned on board that evening. The marine battalion arrived separately on 23 September.",
    [["Tufts University · Military Intervention Project, 1902 Colombia","https://bpb-us-e1.wpmucdn.com/sites.tufts.edu/dist/0/7319/files/2023/04/Combined-Case-Narratives_MIP.pdf#page=280"],
     ["US Naval History and Heritage Command · 1902 expedition","https://www.history.navy.mil/content/history/nhhc/research/library/online-reading-room/title-list-alphabetically/l/list-of-expeditions-1901-1929.html"]],[
      G("Colón · USS Cincinnati, 17 September",[
        {"kind":"navy","level":"co","short":"1","title":"First landing party","roll":[["All ranks",52,"soldier",1]],"note":"Railway protection.","companyRoll":false},
        {"kind":"navy","level":"co","short":"2","title":"Second landing party","roll":[["All ranks",30,"soldier",1]],"note":"Landed later the same day.","companyRoll":false}
      ],"navy"),
      G("Colón · USS Panther, 23 September",[
        {"kind":"marine","level":"co","short":"P","title":"Marine battalion","roll":[["Officers",16,"officer"],["Other ranks",325,"rifle",1]],"note":"341 officers and enlisted men.","companyRoll":false}
      ],"marine","bn","P"),
      G("Pacific side",[
        "navy|list|R|USS Ranger · landing party|Daily landings from 18 to 23 September.",
        "navy|list|W|USS Wisconsin · held in support"
      ],"navy")
    ],"September 1902","us");
  R("police",1915,"PN","National Police · rifle inventory","police","command","Panama City and Colón",
    "Former police chief General Pretelt estimated that Panama owned about 3,000 rifles. His account locates 1,550 in these two cities. Counts refer to weapons in police stores and give no personnel strengths.",
    [["US Foreign Relations · police rifles in Panama and Colón, 1915","https://history.state.gov/historicaldocuments/frus1915/d1839"]],[
      G("Panama City · 1,300 rifles",[
        "police|list|800|800 older rifles",
        "police|list|500|500 modern rifles"
      ],"police"),
      G("Colón",[
        "police|list|250|250 older rifles"
      ],"police")
    ]);
  R("canal",1942,"CZ","Canal Zone · coastal defence and military police","army","command","Panama Canal Zone",
    "Selected US Army regiments and the military police battalion listed for the reinforced Canal Zone. Coast artillery organisations varied with the installations and weapons. The numbers here identify regiments rather than assigning a common battery establishment.",
    [["Ray Todd · Panama in World War 2, the army in the Canal Zone","https://raytodd.blog/wp-content/uploads/2024/06/the-army-in-the-canal-zone.pdf#page=8"]],[
      G("Coast artillery",[
        "art|list|1|1st Coast Artillery",
        "art|list|4|4th Coast Artillery",
        "art|list|72|72nd Coast Artillery",
        "art|list|73|73rd Coast Artillery"
      ],"art"),
      G("Military police",[
        "police|bn|760|760th Military Police Battalion"
      ],"police")
    ],"1942","us");
  R("public",1999,"PN","Policía Nacional · operating zones","police","command","Panama",
    "Articles 7–9 of the 1999 regulations define twelve police zones and the special services. The abbreviations identify areas on the cards.",
    [["Gaceta Oficial · Decreto Ejecutivo 172, articles 7–9","https://gacetas.procuraduria-admon.gob.pa/23858_1999.pdf#page=2"]],[
      G("Police zones",[
        "police|list|MT|Metropolitana",
        "police|list|C|Canal",
        "police|list|SM|San Miguelito",
        "police|list|PE|Panamá Este",
        "police|list|PO|Panamá Oeste",
        "police|list|CO|Colón",
        "police|list|D|Darién",
        "police|list|CC|Coclé",
        "police|list|H|Herrera",
        "police|list|LS|Los Santos",
        "police|list|V|Veraguas",
        "police|list|CH|Chiriquí"
      ],"police"),
      G("Special services",[
        "police|list|TR|Traffic operations",
        "police|list|CM|Crowd control",
        "police|list|GA|Grupo de Acción Policial",
        "police|list|PM|Juvenile police",
        "police|list|II|Police information and investigation",
        "police|list|SP|Prison security"
      ],"police")
    ],"29 July 1999");
})();
