"use strict";
(()=>{
  const {R,G}=window.Century;
  const early="colonial",w1="world-war-i",inter="interwar",w2="world-war-ii",post="transition",army="independence",late="regional";
  const german=["Schutztruppe für Kamerun · early strength and wartime service","https://de.wikipedia.org/wiki/Schutztruppe_f%C3%BCr_Kamerun"];
  const rtc=["1er régiment de tirailleurs du Cameroun · unit history","https://fr.wikipedia.org/wiki/1er_r%C3%A9giment_de_tirailleurs_du_Cameroun"];
  const guard=["Garde camerounaise · guard and gendarmerie","https://fr.wikipedia.org/wiki/Garde_camerounaise"];
  const handover=["Antoine Ondoua · Mise sur pied de l’armée camerounaise, chronology","https://s1084e755aa436055.jimcontent.com/download/version/1652656484/module/12430933557/name/Ondoua_Antoine.pdf#page=450"];
  const dia=["US Defense Intelligence Agency · Cameroon, army sectors and major units","https://www.dia.mil/FOIA/FOIA-Electronic-Reading-Room/FileId/238464/#page=58"];
  const bli=["Decree 99/016 · Light Intervention Battalion, annex 1","https://savoirs.cames.online/jspui/bitstream/20.500.12177/12369/1/FALSH_THESE_BC_24_%200051.PDF#page=317"];
  const slots=(n,label="Rifle company")=>Array.from({length:n},(_,i)=>"inf|co|"+(i+1)+"|"+label+" "+(i+1));
  R(early,1900,"K","Schutztruppe für Kamerun · two companies","inf","list","German Kamerun",
    "Fifteen German officers and 23 NCOs commanded two companies with 318 African soldiers between them. A separate police force numbered 150. The letters distinguish the two companies.",[german],[
      G("Colonial troops",["inf|co|A|Askari company A","inf|co|B|Askari company B"]),
      G("Police",["police|list|P|Polizeitruppe"],"police")
    ],"Around 1900");
  R(w1,1914,"K","Kamerun · Schutztruppe company stations","inf","list","Soppo and outstations",
    "The command at Soppo distributed twelve companies across the colony. The posts include territory acquired from French Equatorial Africa in 1911. Company labels use the station names in the return.",[german,["Schutztruppe · Kamerun garrisons","https://en.wikipedia.org/wiki/Schutztruppe#Kamerun"]],[
      G("Central command",["hq|list|HQ|Staff · Soppo","hq|co|1|1. Kompanie · Douala","art|list|A|Artillery detachment · Douala","inf|co|4|4. Kompanie · Soppo|Survey and expedition duties"]),
      G("Other company stations",[[2,"Bamenda, Wum and Kentu"],[3,"Mora and Kusseri"],[5,"Bouar, Carnot and Ebolowa"],[6,"Mbaiki, Nola and Nguku"],[7,"Garua, Marua and Mubi"],[8,"Ngaundere"],[9,"Dume and Baturi"],[10,"Ojem and Mimwoul"],[11,"Akoafim and Minkebe"],[12,"Bumo, Fianga and Gore"]].map(([n,station])=>"inf|co|"+n+"|"+n+". Kompanie · "+station))
    ],"August 1914","de");
  R(w1,1915,"RM","Régiment de marche de tirailleurs sénégalais du Cameroun","inf","reg","Douala",
    "France grouped three battalions already on campaign under Lieutenant Colonel Faucon. A fourth landed at Douala in mid-October. The regiment disbanded in April 1916.",[rtc],[
      G("French expeditionary regiment",["inf|bn|I|I Battalion","inf|bn|II|II Battalion","inf|bn|III|III Battalion","inf|bn|IV|IV Battalion · reinforcement"])
    ],"October 1915","fr");
  R(w1,1917,"2","2e compagnie · I Battalion","inf","co","Édéa",
    "A photograph dated 30 January places this company at Édéa. It belonged to the garrison regiment raised in July 1916 after the dissolution of the expeditionary regiment.",[rtc],[
      G("Régiment de tirailleurs sénégalais du Cameroun",["inf|co|2|2e compagnie, I Battalion"])
    ],"30 January 1917","fr");
  R(inter,1923,"G","Garde indigène and garrison forces","police","list","French Cameroons",
    "The new indigenous guard served alongside the regional guard and the tirailleur regiment. The two guards performed police duties.",[guard,rtc],[
      G("Police forces",["police|list|GI|Garde indigène","police|list|GR|Garde régionale"],"police"),
      G("Garrison",["inf|reg|RT|Régiment de tirailleurs sénégalais du Cameroun"])
    ],"21 February 1923");
  R(inter,1926,"M","Bataillon de milice du Cameroun","inf","bn","French Cameroons",
    "The militia battalion replaced the regiment at the end of 1925. It comprised four companies and an artillery detachment. Letters mark the four positions.",[rtc,guard],[
      G("Militia",["A","B","C","D"].map(s=>"inf|co|"+s+"|Militia company "+s).concat("art|list|D|Artillery detachment"))
    ]);
  R(w2,1940,"RT","Régiment de tirailleurs du Cameroun · mobilisation","inf","reg","Yaoundé",
    "The Free French administration brought the colonial police forces into a regiment. The October return counts 17 companies plus a headquarters and services company. Numbers here count positions across the regiment.",[rtc,["France–Cameroon historical commission · wartime recruitment","https://www.vie-publique.fr/files/rapports/fichiers_joints/297054_version_anglaise.pdf#page=53"]],[
      G("Regimental establishment",["hq|co|HR|Compagnie hors rang",...slots(17,"Tirailleur company")])
    ],"1 October 1940","free-france");
  R(w2,1941,"4","Bataillon de marche n° 4","inf","bn","Cameroon to Syria",
    "The first III Battalion of the Cameroon regiment became BM 4 in January. It went on to serve in the Syrian campaign.",[rtc,["BM 4 · formation and operations","https://fr.wikipedia.org/wiki/Bataillon_de_marche_no_4"]],[
      G("Free French field battalion",["inf|bn|4|BM 4 · former III/RTC"])
    ],"January 1941","free-france");
  R(w2,1942,"5","Bataillon de marche n° 5","inf","bn","Syria and Egypt",
    "A new III Battalion trained at Yaoundé from May 1941 and took the designation BM 5 in Syria. It joined the 2nd Free French Brigade in July 1942 and served in Egypt.",[rtc,["BM 5 · Yaoundé to El Alamein","https://fr.wikipedia.org/wiki/Bataillon_de_marche_no_5"]],[
      G("2e brigade française libre",["inf|bn|5|BM 5 · Cameroon"],"inf","brigade","2")
    ],"July 1942","free-france");
  R(post,1946,"B","Bataillon de tirailleurs du Cameroun","inf","bn","Yaoundé",
    "The wartime regiment had contracted to one battalion in 1943. The designation changed formally in January 1946.",[rtc],[
      G("Garrison",["inf|bn|B|Bataillon de tirailleurs du Cameroun"])
    ],"1 January 1946");
  R(post,1957,"BT","Cameroon battalions · two garrisons","inf","list","Yaoundé and Douala",
    "The existing battalion split in February. Its two successors became the 10th and 17th Marine Infantry Battalions respectively.",[rtc],[
      G("Tirailleurs du Cameroun",["inf|bn|1|BTC n° 1 · Yaoundé","inf|bn|2|BTC n° 2 · Douala"])
    ],"1 February 1957","fr");
  R(army,1960,"AC","Armée camerounaise · independence transfer","inf","list","Koutaba and field companies",
    "The 10e BIMa supplied two companies of 150 Cameroonian soldiers each. The training centre at Koutaba came under national administration on the same day. The two companies deployed separately in January.",[handover],[
      G("Transferred companies",[[1,"Bamiléké, 12 January"],[3,"Sanaga-Maritime, 3 January"]].map(([n,station])=>({kind:"inf",level:"co",short:String(n),title:n+(n===1?"re":"e")+" compagnie",note:station,companyRoll:true,roll:[["Personnel",150,"rifle"]]}))),
      G("Administration and training",["hq|list|BA|Bureau administratif de l’armée camerounaise","train|list|CI|Centre d’instruction · Koutaba"])
    ],"1 January 1960");
  R(army,1960,"1","1er bataillon · first four companies","inf","bn","Western Cameroon and Sanaga-Maritime",
    "The 2nd and 4th Companies joined the two transferred companies in the 1st Battalion. The July chronology separately records the deployment of the 5th and 7th Companies.",[handover],[
      G("1er bataillon",slots(4),"inf","bn","1"),
      G("Further deployments",["inf|co|5|5e compagnie","inf|co|7|7e compagnie"])
    ],"July 1960");
  R(army,1962,"AC","National army · three battalions","army","army","Cameroon",
    "The April return lists three battalions, an armoured squadron and two service companies. The 13th Company, formed from Cameroonians returning from Nigerian service, had taken station at Bamenda in January.",[handover],[
      G("Infantry",["inf|bn|1|1er bataillon","inf|bn|2|2e bataillon","inf|bn|3|3e bataillon"]),
      G("Armour and services",["armor|co|EB|Escadron blindé","hq|co|EM|Compagnie d’état-major et des services","pioneer|co|G|Compagnie du génie · forming"]),
      G("January posting",["inf|co|13|13e compagnie · Bamenda"])
    ],"1 April 1962");
  R(army,1984,"AC","Army · combat battalions and regions","army","army","Yaoundé, Douala and Maroua",
    "Three regional commands administered seven sectors. The national unit table counts five infantry battalions without giving their numbers. Letters distinguish those battalions.",[dia],[
      G("Regional headquarters",["hq|list|1|Yaoundé · sectors 1–3","hq|list|2|Douala · sectors 4–5","hq|list|3|Maroua · sectors 6–7"],"hq"),
      G("Infantry and intervention force",[...[..."ABCDE"].map(s=>"inf|bn|"+s+"|Infantry battalion "+s),"airborne|bn|I|Airborne intervention battalion"]),
      G("Other battalions",["armor|bn|B|Armoured battalion","pioneer|bn|G|Engineer battalion","art|bn|A|Artillery battalion","aa|bn|AA|Antiaircraft battalion","hq|bn|S|Headquarters and service battalion"])
    ],"Mid-1980s");
  R(late,1999,"BL","Bataillon léger d’intervention","inf","bn","Maroua",
    "Decree 99/016 created a light infantry reserve for commando operations. It specified a staff, a headquarters and services company and light intervention units. It left their number and strength to a later decision.",[bli],[
      G("Battalion headquarters",["hq|list|EM|Staff · administration, personnel, intelligence, operations and logistics","hq|co|CS|Compagnie de commandement et de services"]),
      G("Field element",["inf|list|UL|Unités légères d’intervention"])
    ],"February 1999");
  R(late,1999,"BA","Bataillon spécial amphibie","marine","bn","Cameroon",
    "The army created this separate amphibious battalion under Decree 99/017. Its designation survives in the list of earlier decrees cited by the 2001 reorganisation.",[["Cameroon · 2001 reorganisation, reference to Decree 99/017",bli[1].split("#")[0]]],[
      G("Specialised infantry",["marine|bn|BA|Bataillon spécial amphibie"],"marine")
    ],"1 February 1999");
  R("colonial",1912,"K","Schutztruppe für Kamerun · personnel establishment","inf","list","German Kamerun",
    "The 1912 establishment separates commissioned, technical and medical personnel from the African enlisted force. The pay branch included two paymasters and ten assistant paymasters.",
    [["Deutsche Schutzgebiete · Kamerun, Schutztruppe 1912","https://www.deutsche-schutzgebiete.de/wordpress/projekte/kolonien/kamerun/"]],[
      G("Command and line troops",[{"kind":"inf","level":"co","short":"K","title":"Commissioned ranks and line troops","roll":[["Staff officers",2,"officer"],["Captains",16,"officer"],["Lieutenants",44,"officer"],["NCOs",70,"rifle"],["African soldiers",1550,"rifle",25]],"note":"","companyRoll":false}]),
      G("Medical and technical branches",[{"kind":"medical","level":"co","short":"M","title":"Medical service","roll":[["Medical officers",17,"officer"],["Medical NCOs",28,"soldier"]],"note":"","companyRoll":false},
        {"kind":"support","level":"co","short":"S","title":"Pay and ordnance","roll":[["Pay branch",12,"soldier"],["Ordnance specialists",3,"soldier"],["Gunsmiths",8,"soldier"]],"note":"","companyRoll":false}],"support")
    ]);
  R("regional",2000,"UN","Cameroonian civilian police · UN missions","police","list","United Nations operations",
    "Cameroon contributed 24 police to UN operations in December. The monthly return records no military observers or troop contingent from Cameroon.",
    [["United Nations · December 2000 national contribution table","https://peacekeeping.un.org/sites/default/files/pk_nationalcontrib_2000-12_p-o-t-tot-rank_dec2000.pdf#page=1"]],[
      G("National contribution",[{"kind":"police","level":"co","short":"P","title":"Police serving abroad","roll":[["Civilian police",24,"soldier"]],"note":"","companyRoll":false}],"police")
    ],"December 2000");
})();
