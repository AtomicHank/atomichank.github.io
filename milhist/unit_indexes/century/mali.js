"use strict";
(()=>{
  const {R,G}=window.Century;
  const rts=["2e RTS · formation, companies and stations","https://fr.wikipedia.org/wiki/2e_r%C3%A9giment_de_tirailleurs_s%C3%A9n%C3%A9galais"];
  const stations=["Fortif’Séré · French colonial troops in 1914","https://fortifsere.fr/fortiffsere/armee1914/index_fichiers/Page2837.html"];
  const survey=["French West Africa · Le Soudan français, 1931","https://kwize.com/fr/textes/Afrique-occidentale-fran%C3%A7aise-Le-Soudan-fran%C3%A7ais/"];
  const naf=["George Nafziger · French Forces in West Africa, 12 August 1943, pp. 2–3 (local collection)",""];
  const west=["West Sudan battalion · Kayes and Nioro","https://fr.wikipedia.org/wiki/Bataillon_autonome_du_Soudan_occidental"];
  const east=["East Sudan battalion · organisation by station","https://fr.wikipedia.org/wiki/Bataillon_autonome_du_Soudan_est"];
  const marines=["L’Ancre d’Or · battalions of marine infantry, 1958 conversion table","https://www.troupesdemarine-ancredor.org/wp-content/uploads/2020/09/BIC-BIMa_V2_compressed.pdf#page=4"];
  const army=["Mali · the army’s first battalion and subsequent organisation","https://bamada.net/defense-nationale-focus-sur-larmee-de-terre"];
  const dia=["US Defense Intelligence Agency · Mali, armed forces and organisation","https://www.dia.mil/FOIA/FOIA-Electronic-Reading-Room/FileId/238464/#page=293"];
  const liberia=["UN University · ECOMOG strength, January 1997, table 7.2","https://digitallibrary.un.org/nanna/record/445262/files/nLib9280810316.pdf#page=112"];
  const early="colonial",w1="world-war-i",inter="interwar",w2="world-war-ii",post="transition",ind="independence";
  const co=(id,station,kind="inf")=>`${kind}|co|${id}|Company ${id} · ${station}`;
  const date="12 August 1943";
  R(early,1900,"2","2e régiment de tirailleurs sénégalais","inf","reg","French Sudan",
    "The former Sudanese tirailleur regiment took the number 2 in May. Its companies served across several territories. The next roster identifies their individual stations.",[rts],[
      G("Regimental lineage",["inf|reg|2|2e RTS|Former régiment de tirailleurs soudanais. Battalion layout illustrative."])
    ],"7 May 1900");
  R(early,1906,"2","2e RTS · four battalions by company station","inf","reg","Kati, the Volta region and the Niger valley",
    "The regiment’s sixteen companies retained their own numbers across four battalions. Some posts lay in what are now Burkina Faso, Niger and Senegal. The 6th Company detached to Timbuktu in January.",[rts],[
      G("I Battalion",[co(10,"Kati"),co(14,"Kati, Bamako and Koulikoro"),co(15,"Bandiagara and Mopti"),co(6,"Kati to Timbuktu")],"inf","bn","I"),
      G("II Battalion",[co(1,"Bobo-Dioulasso, Koury and Sikasso"),co(8,"Gaoua and Diébougou"),co(9,"Bobo-Dioulasso"),co(16,"Ouagadougou")],"inf","bn","II"),
      G("III Battalion",[co(3,"Dori and Niamey"),co(4,"Raz-el-Ma to Bamba"),co(5,"Gao"),co(11,"Timbuktu")],"inf","bn","III"),
      G("IV Battalion",[co(2,"Kayes to Zinder"),co(7,"Kayes and Bakel"),co(12,"Kayes"),co(13,"Nioro")],"inf","bn","IV")
    ],"Early 1906");
  R(early,1906,"T","Independent Timbuktu battalion","inf","bn","Niger bend",
    "When the regiment dissolved III Battalion, three companies formed an independent battalion. The 4th became a camel company.",[rts],[
      G("Former III Battalion companies",[co(4,"Bamba camel company","cav"),co(5,"Gao"),co(11,"Timbuktu")])
    ],"May 1906");
  R(w1,1914,"2","Kati garrison and the Upper Senegal posts","inf","list","Kati, Kayes, Ségou and Bandiagara",
    "The colonial order of battle lists three battalions of the 2e RTS and a separate mountain battery at Kati. It gives locations for detachments without assigning each post to a numbered battalion.",[stations],[
      G("Line troops",["inf|reg|2|2e régiment de tirailleurs sénégalais|Three battalions|3"]),
      G("6e régiment d’artillerie coloniale",["art|co|M|Kati mountain battery"],"art")
    ]);
  R(w1,1914,"2","Timbuktu territorial battalion","inf","bn","Timbuktu",
    "The return lists seven camel sections and a mountain gun section alongside the battalion. The sections appear separately to preserve their actual echelon.",[stations],[
      G("Infantry",["inf|bn|2|2nd Senegalese Battalion · Timbuktu"]),
      G("Attached sections",[...Array.from({length:7},(_,i)=>`cav|list|${i+1}|Camel section ${i+1}`),"art|list|80|80 mm mountain gun section"],"cav")
    ]);
  R(inter,1931,"S","French Sudan · territorial forces","inf","list","Kati, Timbuktu and Gao",
    "The 1931 colonial survey places the regiment at Kati and the separate No. 2 battalion around Timbuktu. Both the Kati and Gao posts had mountain artillery.",[survey],[
      G("Tirailleurs",["inf|reg|2|2e RTS · Kati","inf|bn|2|BTS No. 2 · Timbuktu"]),
      G("Mountain artillery",["art|list|K|Kati section","art|list|G|Gao section"],"art")
    ]);
  R(w2,1943,"S","Sudan regiment · split between commands","inf","reg","French Sudan and Dakar",
    "The German intelligence return puts three battalions with the division reforming at Dakar and IV Battalion under Middle West African Division. Sudan here means French Sudan, now Mali.",[naf],[
      G("2nd Colonial Division · forming at Dakar",["I","II","III"].map(n=>`inf|bn|${n}|${n} Battalion · Sudan regiment`)),
      G("Middle West African Division",["inf|bn|IV|IV Battalion · Sudan regiment","inf|bn|F|Sudan frontier battalion"])
    ],date);
  R(w2,1943,"G","Sudan garrison companies and local services","support","list","French Sudan",
    "The return identifies seven garrison companies by number. Kati’s radio company and the construction company appear separately from the other divisional services.",[naf],[
      G("Garrison companies",[31,32,33,34,36,37,39].map(n=>`inf|co|${n}|Sudan Garrison Company ${n}`)),
      G("Specialists",["signal|co|K|Kati radio company","pioneer|co|2|2nd Sudan construction company"],"support")
    ],date);
  R(post,1956,"E","Bataillon autonome du Soudan est","inf","bn","Ségou, Timbuktu and Gao",
    "Two rifle companies stayed with the command and services company at Ségou. The other posts paired an infantry company with motorised Saharan troops.",[east],[
      G("Ségou",["hq|co|HQ|Command and services company","inf|co|A|Rifle company A","inf|co|B|Rifle company B"]),
      ...["Timbuktu","Gao"].map(s=>G(s,[`inf|co|I|${s} infantry company`,`motor|co|S|${s} motorised Saharan company`]))
    ]);
  R(post,1956,"W","Bataillon autonome du Soudan occidental","inf","bn","Kayes and Nioro",
    "The western battalion’s detachments included the 2nd Motorised Saharan Company at Nioro and a camel platoon at Oualata, across the border in Mauritania.",[west],[
      G("Kayes and outstations",["inf|bn|W|West Sudan battalion · Kayes","motor|co|2|2nd Motorised Saharan Company · Nioro","cav|list|O|Oualata camel platoon"])
    ]);
  R(post,1958,"S","The marine infantry conversion","inf","list","Ségou and Kayes",
    "The eastern and western battalions retained separate identities under the new marine infantry numbering system.",[east,west,marines],[
      G("Marine infantry",["inf|bn|2|2e BIMa · former East Sudan battalion","inf|bn|18|18e BIMa · former West Sudan battalion"])
    ],"1 December 1958");
  R(ind,1960,"1","1st Malian Battalion","inf","bn","Ségou, Gao and Nioro",
    "Captain Pinana Drabo led the first battalion at Ségou. The founding account also identifies two reconnaissance companies without specifying their place in the battalion.",[army],[
      G("Ségou",["inf|bn|1|1st Malian Battalion|Autonomous commando companies. The chart illustrates their grouping.","hq|list|HQ|Command detachment · Captain Balla Koné"]),
      G("Reconnaissance",["recon|co|G|Gao company","recon|co|N|Nioro company"],"recon")
    ],"October 1960");
  R(ind,1961,"M","Four autonomous battalions and the presidential guard","army","list","Mali",
    "The November order counted 3,429 personnel. Four commands grouped the autonomous units. The presidential guard company remained outside them.",[army],[
      G("Battalion headquarters",["Ségou","Kayes","Kati","Gao · Eastern Sahel"].map(s=>`inf|bn|${s[0]}|${s} commando battalion`)),
      G("Separate company",["guards|co|GP|Presidential Guard Company"],"guards")
    ],"2 November 1961");
  R(ind,1966,"M","Combat companies and supporting arms","army","list","Bamako and Kati",
    "The army reorganised its commandos as combat battalions with twelve combat companies in total. The source gives no split by battalion. Numbers mark places in the total.",[army],[
      G("Combat companies",Array.from({length:12},(_,i)=>`inf|co|${i+1}|Combat company ${i+1}`)),
      G("Support",["pioneer|co|G|Engineer company · Bamako","armor|co|B|Armoured squadron · Kati","art|bn|A|Mixed artillery group · Kati"],"support")
    ],"17 November 1966");
  R(ind,1984,"M","Army · combat and support formations","army","list","Mali",
    "The survey distinguishes four infantry battalions from the parachute, special and Sahelian units. The army also had a tank group, engineers, mixed artillery and an air defence battery. Letters distinguish otherwise unnamed formations.",[dia],[
      G("Combat units",[..."ABCD"].map(n=>`inf|bn|${n}|Infantry battalion ${n}`).concat(["airborne|bn|P|Parachute battalion","inf|bn|S|Special battalion","inf|bn|SH|Sahelian battalion","armor|bn|B|Tank group"])),
      G("Combat support",["pioneer|bn|G|Engineer battalion","art|bn|A|Mixed artillery group","aa|co|SA|SA-3 missile battery","support|list|S|Bamako service units"],"support")
    ],"1984–85 survey");
  R("regional",1997,"ML","Malian contingent · ECOMOG","inf","list","Liberia",
    "ECOMOG reported 612 Malians in the force in January. The strength diagram represents the contingent as a whole, including its support personnel.",[liberia],[
      G("West African monitoring force",[{kind:"inf",level:"co",short:"ML",title:"Mali · 612 personnel",note:"Contingent return. Each figure represents six personnel.",roll:[["Personnel",612,"soldier",6]]}])
    ],"January 1997");
  R("regional",1998,"ML","MINURCA · Mali contingent","inf","list","Central African Republic",
    "The United Nations listed 130 personnel from Mali in the Central African Republic. The total includes six civilian police observers.",[["United Nations · S/1998/1203, annex, MINURCA strength by country","https://digitallibrary.un.org/record/266262/files/S_1998_1203-EN.pdf#page=14"]],[
      G("United Nations mission",[{kind:"inf",level:"co",short:"ML",title:"Mali · 130 personnel",note:"This chart represents the entire reported contribution.",roll:[["Staff officers",5,"officer"],["Troops",119,"soldier"],["Civilian police observers",6,"guard"]]}])
    ],"17 December 1998");
  R("world-war-i",1915,"2","Bataillon no 2 · Dédougou column","inf","bn","French Sudan to Yankasso",
    "The Timbuktu battalion detached two marching companies for the Dédougou column. The first lost its officers at Yankasso. These companies formed a field detachment during the Bani-Volta uprising.",
    [["Bataillon des confins soudanais · campaign history, 1915–1917","https://fr.wikipedia.org/wiki/Bataillon_des_confins_soudanais"]],[
      G("Demi-bataillon de marche",["inf|co|1|1re compagnie de marche","inf|co|2|2e compagnie de marche"],"inf","bn","2")
    ],"23 December 1915");
  R("interwar",1920,"2","2e RTS · French Sudan after the Volta transfer","inf","reg","Kati and Ségou",
    "Lieutenant Colonel de Fajolle’s regiment gave up its Upper Volta companies to form the 6th Battalion. The regimental history places its two interwar battalions at Kati and Ségou.",
    [["2e RTS · commanders and interwar battalions","https://fr.wikipedia.org/wiki/2e_r%C3%A9giment_de_tirailleurs_s%C3%A9n%C3%A9galais"],["6e BTS · 1 April formation","https://fr.wikipedia.org/wiki/Bataillon_autonome_de_Haute-Volta"]],[
      G("French Sudan battalions",["inf|bn|1|1er bataillon · Kati","inf|bn|2|2e bataillon · Ségou"])
    ],"April 1920");
  R("world-war-ii",1945,"S","Régiment du Soudan · frontier battalion attached","inf","reg","French Sudan",
    "The frontier battalion came under the Sudan regiment in January. It had carried the name Bataillon des confins soudanais since October 1940 and disbanded on 31 December 1945.",
    [["BTS n° 2 · attachment and dissolution","https://fr.wikipedia.org/wiki/Bataillon_des_confins_soudanais"],["2e RTS · wartime regiment","https://fr.wikipedia.org/wiki/2e_r%C3%A9giment_de_tirailleurs_s%C3%A9n%C3%A9galais"]],[
      G("Regimental command and attachment",["hq|list|S|Régiment de tirailleurs sénégalais du Soudan","inf|bn|BC|Bataillon des confins soudanais · former BTS n° 2"])
    ],"January 1945");
})();
