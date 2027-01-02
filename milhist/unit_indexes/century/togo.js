"use strict";
(()=>{
  const {R,G}=window.Century;
  const police=["Die blanken Waffen der Polizeitruppen · Togo, pp. 1–2","https://seitengewehr.de/ptk.pdf"];
  const campaign=["Revue des Deux Mondes · 1914 campaign in Togo","https://fr.wikisource.org/wiki/La_Campagne_coloniale_des_alli%C3%A9s_en_1914_et_1915/01"];
  const glasman=["Joël Glasman · Unruly Agents in Interwar Togo, Fig. 1, p. 84","https://www.geschichte-afrikas.uni-bayreuth.de/de/team/02-Joel-Glasmann/Publikationen_Bilder-und-Dokumente/Text_Unruly-agents.pdf#page=6"];
  const dahomey=["Dahomey tirailleurs · battalion lineage and Lomé station","https://fr.wikipedia.org/wiki/R%C3%A9giment_de_tirailleurs_s%C3%A9n%C3%A9galais_du_Dahomey"];
  const jo=(y,no,page,file="jo")=>[`Journal officiel du Togo · ${y}, no ${no}`,`https://jo.gouv.tg/sites/default/files/annee/${y}/${file}%20${y}-${no}.pdf#page=${page}`];
  const decree=["Journal officiel · 2 September 1980 orders, p. 696","https://www.jo.gouv.tg/sites/default/files/annee_txt/1980/Pages%20from%20jo_1980-029-2.pdf#page=1"];
  const dia=["Defense Intelligence Agency · Togo, Army organization and equipment","https://www.dia.mil/FOIA/FOIA-Electronic-Reading-Room/FileId/238464/#page=561"];
  const rifle=(letters,kind="inf",label="Infantry")=>[...letters].map(s=>`${kind}|co|${s}|${label} company ${s}`);
  const roll=(short,title,rows,companyRoll=false)=>({kind:"police",short,title,level:"co",roll:rows,companyRoll});
  R("colonial",1913,"PT","Polizeitruppe für Togo","police","list","German Togoland",
    "The governor relied on a centrally controlled armed police force. The chart covers the entire force, excluding the separate municipal police. The African personnel figure is approximate.",[police],[
      G("Protectorate establishment",[roll("PT","Polizeitruppe",[["Commander and lieutenant",2,"officer"],["Polizeimeister",6,"officer"],["African police soldiers",560,"rifle",10]])],"police")
    ],"1913","de");
  R("world-war-i",1914,"PT","Lomé police garrison","police","list","Lomé",
    "French intelligence reported 144 rifles at Lomé in July. The figures represent the rifle strength of this local group. Mobilization subsequently brought in reservists and frontier personnel.",[campaign,police],[
      G("Station estimate",[roll("L","Lomé detachment",[["Reported rifle strength",144,"rifle"]])],"police")
    ],"July 1914","de");
  R("world-war-i",1914,"PT","Mobilized defence force","police","list","Togoland",
    "A German account estimates about 900 combatants across the protectorate. The French account gives over a thousand and three Maxim guns. The personnel chart follows the German estimate.",[police,campaign],[
      G("Mobilized personnel",[roll("PT","Police, reservists and other personnel",[["European personnel",200,"rifle",10],["African personnel",700,"rifle",10]])],"police")
    ],"August 1914","de");
  R("world-war-i",1914,"D","Maroix’s French column","inf","army","Dahomey frontier and Togo",
    "Maroix directed the eastern advance. The Niger company assembled at Goya but remained too distant to fight. The Mossi force helped occupy northern Togo.",[campaign],[
      G("French field forces",["inf|list|D|Brigade indigène du Dahomey","inf|list|M|Brigade de marche|From Côte d’Ivoire","inf|list|R|Reserve tirailleurs","art|list|A|80 mm artillery section"]),
      G("Northern forces",["inf|co|N|Company of the Niger military territory|Goya, outside the fighting","inf|list|M|Brigade Mossi"])
    ],"August 1914","fr");
  R("interwar",1922,"GI","Tirailleurs and territorial guard","inf","list","French Togoland",
    "The May 1922 circular described the guard’s duties. The colonial government retained a separate company of tirailleurs until 1925, when many of its soldiers joined the guard.",[glasman],[
      G("Security forces",["inf|co|T|Compagnie de tirailleurs","police|list|GI|Garde indigène"])
    ]);
  R("interwar",1928,"CM","Compagnie de milice du Togo","police","list","Lomé and Sokodé",
    "The 1927 organization order assigned two sections to Lomé and one to Sokodé. Glasman’s 1928 chart gives the station strengths, including company personnel.",[jo(1927,"95",6),glasman],[
      G("Company by station",[roll("CM","Compagnie de milice",[["Lomé · two sections",86,"rifle"],["Sokodé · one section",34,"rifle"]],true)],"police")
    ]);
  R("interwar",1928,"GI","Garde indigène · district platoons","police","list","French Togoland",
    "Six district administrators controlled 270 guards. The police superintendent in Lomé employed another 30 in the city. The total establishment was 300.",[glasman],[
      G("District administrators",[[["Lomé",60],["Aného",40],["Atakpamé",55]],[["Klouto",30],["Sokodé",40],["Mango",45]]].map(rows=>roll(rows[0][0].slice(0,2),rows.map(r=>r[0]).join(" · "),rows.map(([s,n])=>[s,n,"rifle"]))),"police"),
      G("Superintendent of police",[roll("L","Urban police · Lomé",[["Guards on city duty",30,"rifle"]])],"police")
    ]);
  R("world-war-ii",1940,"FP","Territorial police forces","police","list","French Togoland",
    "The December 1939 order lists eight guard platoon stations for 1940. The militia company remained a distinct formation under the territorial police command. Its internal organization is illustrative.",[jo(1940,"389",45),jo(1940,"392",8)],[
      G("Militia",["police|co|CM|Compagnie de milice"],"police"),
      G("Guard platoons",["Mango","Sokodé","Bassari","Atakpamé","Palimé","Lomé","Anécho","Tsévié"].map(s=>`police|list|${s.slice(0,2)}|Peloton de ${s}`),"police")
    ],"Early 1940");
  for(const [year,suffix] of [[1947," Sud"],[1950,""]])R("transition",year,"2","Bataillon autonome du Dahomey"+suffix,"motor","bn","Lomé",
    "The battalion kept its 2nd Company in Togo while the other stations remained in Dahomey. The company served in Lomé under both battalion titles.",[dahomey],[
      G("Togo detachment",["motor|co|2|2e compagnie de fusiliers-voltigeurs motorisés"],"motor")
    ],year===1947?"July 1947":"March 1950","fr");
  R("transition",1957,"GT","Garde togolaise","police","list","Lomé",
    "Captain Kléber Dadjo transferred from the 2nd Company of the Dahomey battalion to command the Togolese guard. The two commands remained separate.",[jo(1957,"21",12,"Jo"),dahomey],[
      G("Territorial command",["police|list|GT|Garde togolaise|Captain Kléber Dadjo"],"police")
    ],"5 May 1957");
  R("independence",1960,"GT","Garde togolaise · platoon stations","police","list","Lomé and Lama-Kara",
    "Personnel notices published in November identify both platoons. These stations represent the posts documented in that issue.",[jo(1960,"135",20)],[
      G("Confirmed posts",["police|list|L|Peloton de Lomé","police|list|LK|Peloton de Lama-Kara"],"police")
    ]);
  R("independence",1962,"CIT","National infantry company","inf","army","Togo",
    "A September military order records the enlistment of soldiers in the national infantry company.",[jo(1962,"201",8)],[
      G("Army",["inf|co|CIT|Compagnie d’infanterie togolaise"])
    ],"September 1962");
  R("independence",1963,"1","1er bataillon d’infanterie togolaise","inf","bn","Togo",
    "Orders issued during 1963 identify the battalion and its first two companies. The list includes the companies named in those orders.",[jo(1963,"223",29),jo(1963,"233",6)],[
      G("Documented companies",["inf|co|1|1re compagnie","inf|co|2|2e compagnie"])
    ]);
  R("independence",1967,"FAT","Armed forces · January return","inf","army","Togo",
    "A contemporary account counted one infantry battalion alongside gendarmerie brigades, signals, medical and air sections.",[["Le Monde · 14 January 1967","https://www.lemonde.fr/archives/article/1967/01/14/le-lieutenant-colonel-eyadema_2610938_1819218.html"]],[
      G("Army and gendarmerie",["inf|bn|BI|Infantry battalion","police|list|G|Gendarmerie brigades"]),
      G("Specialized sections",["air|list|A|Air section|Three Broussard light aircraft","medical|list|M|Medical section","signal|list|T|Signals section"],"support")
    ]);
  R("independence",1975,"1","Combined arms organization","inf","army","Togo",
    "The September recruitment order names the first combined arms regiment as the administrative posting for incoming soldiers. Battalion and company details are illustrative.",[jo(1975,"030",17)],[
      G("Army",["inf|reg|1|1er régiment interarmes togolais"])
    ]);
  R("independence",1978,"RSA","Régiment de soutien et d’appui","support","reg","Lomé",
    "The creation order placed administrative support in one battalion and combat support in another. The same order established the presidential guard regiment.",[jo(1978,"018",7,"JO")],[
      G("Bataillon de soutien",["hq|co|CCS|Compagnie de commandement et des services","signal|co|T|Compagnie légère des transmissions","train|co|TR|Escadron du train"],"support","bn","S"),
      G("Bataillon d’appui",["art|co|A|Batterie d’artillerie de 105 mm","pioneer|co|G|Compagnie de combat du génie"],"support","bn","A")
    ],"1 May 1978");
  const armor=(n,platoons,note)=>({kind:"recon",level:"co",short:String(n),title:n+(n===1?"er":"e")+" escadron blindé",pieces:platoons*3,platoons,note});
  R("independence",1980,"2","2e bataillon mécanisé · armoured squadron","mech","bn","Lomé",
    "The former 4th Company of the 1st Infantry Regiment became the 1st Squadron. The September order lists a command platoon, five combat platoons and a training detachment.",[decree],[
      G("Armoured cars",[armor(1,5,"Five combat platoons of three vehicles. Wheeled profiles represent UR-416, AML and Cascavel vehicles. Command and training elements are outside this count.")],"recon")
    ],"September 1980");
  R("independence",1980,"2","2e régiment inter-armes","inf","reg","Lama-Kara",
    "The September decree assigned two tactical headquarters to the command company and four infantry companies to the regiment. Letters distinguish the latter. The armoured squadrons each had a separate command platoon.",[decree],[
      G("Command and infantry",["hq|co|CCAS|Compagnie de commandement, d’appui et des services",...rifle("ABCD")]),
      G("Armoured squadrons",[2,3].map(n=>armor(n,4,"Each combat platoon had three UR-416 or AML vehicles. Profiles illustrate the vehicle class."+(n===2?" This squadron also had a training detachment.":""))),"recon")
    ],"September 1980");
  R("independence",1984,"1","1st Infantry Regiment","inf","reg","Lomé",
    "The US assessment identified two battalions. Letters distinguish the battalions and their companies follow the illustrative infantry model.",[dia],[
      G("Infantry battalions",["inf|bn|A|Infantry battalion A","inf|bn|B|Infantry battalion B"])
    ]);
  R("independence",1984,"2","2nd Infantry Regiment","inf","reg","Atakpamé",
    "The US survey places the second regiment at Atakpamé and counts five companies plus two armoured squadrons. The 1980 order used a different station and classified the headquarters company separately. Letters indicate positions in the US estimate.",[dia,decree],[
      G("Companies",rifle("ABCDE")),G("Armoured squadrons",["recon|co|A|Armoured squadron A","recon|co|B|Armoured squadron B"],"recon")
    ]);
  R("independence",1984,"RPC","Paracommando Regiment","airborne","reg","Lama-Kara",
    "The five companies served at Lama-Kara. A separate parachute training centre operated in Lomé. Letters are chart identifiers.",[dia],[
      G("Paracommandos",rifle("ABCDE","airborne","Paracommando"),"airborne")
    ]);
  R("independence",1984,"GP","Presidential Guard Regiment","guards","reg","Lomé and Pya",
    "Two guard battalions had two companies apiece. The air defence company and the detached Pya company brought the regiment to six. Letters distinguish the four battalion companies.",[dia],[
      G("Guard battalion A",rifle("AB","guards","Guard"),"guards","bn","A"),
      G("Guard battalion B",rifle("CD","guards","Guard"),"guards","bn","B"),
      G("Separate companies",["aa|co|5|Air defence company","guards|co|6|Guard company · Pya"],"guards")
    ]);
  R("independence",1984,"RSA","Service and Support Regiment","support","reg","Lomé",
    "The US survey lists four companies and a battery. The equipment table lists four 105 mm howitzers and the 1978 decree also names a 105 mm battery. The chart assumes all four guns served together.",[dia,jo(1978,"018",7,"JO")],[
      G("Regimental establishment",["hq|co|CCS|Command and services company","signal|co|T|Signal company","pioneer|co|G|Engineer company","train|co|TR|Light transport company",{kind:"art",level:"co",short:"A",title:"105 mm artillery battery",pieces:4}],"support")
    ]);
  R("regional",1991,"FAT","Presidential guard and combined arms","guards","army","Lomé and Témédja",
    "Personnel notices in October and December identify these regiments by name and station. The charts use representative subordinate units.",[jo(1991,"031",13),jo(1991,"042",6)],[
      G("Regimental stations",["guards|reg|GP|Régiment commando de la garde présidentielle|Lomé","inf|reg|3|3e régiment inter-armes|Témédja"])
    ]);
  R("regional",1998,"FAT","Army units in the June orders","inf","army","Togo",
    "Service records published in 1998 identify these commands, including personnel who had served in 1997. The orders establish unit names without giving battalion or company strengths.",[jo(1998,"018",18)],[
      G("Line and airborne regiments",["inf|reg|1|1er régiment d’infanterie|Lomé","inf|reg|3|3e régiment inter-armes|Témédja","airborne|reg|RPC|Régiment parachutiste commando"]),
      G("Other commands",["support|reg|RSA|Régiment de soutien et d’appui|Lomé","inf|list|FIR|Force d’intervention rapide|Lomé"],"support")
    ],"June 1998");
  const naf=["George Nafziger · French Forces in West Africa, 12 August 1943, p. 3 (local collection)",""];
  R("world-war-ii",1943,"DT","Dahomey-Togo Tirailleurs · August return","inf","reg","Dahomey and Togo",
    "The group return identifies I and V Battalions under the joint regimental title. It gives no finer division by territory. Both country indexes point to this same force.",[naf],[
      G("Dahomey-Togo sector",["inf|bn|I|I Battalion · Dahomey-Togo Tirailleurs","inf|bn|V|V Battalion · Dahomey-Togo Tirailleurs"])
    ],"12 August 1943");
  R("world-war-ii",1943,"A","Niger-Dahomey-Togo Group · artillery and services","art","bn","Shared group troops",
    "The group controlled three batteries across the territories. The return assigns fourteen guns to these batteries in all. The same batteries appear under Niger, Dahomey and Togo.",[naf],[
      G("Independent artillery battalion",[[41,4,"Two 75 mm mountain and two 75 mm field guns"],[42,6,"Six 90 mm guns"],[43,4,"Two 75 mm mountain and two motorised 75 mm field guns"]].map(([n,pieces,note])=>({kind:"art",level:"co",short:String(n),title:`Battery ${n}`,pieces,note})),"art"),
      G("Group services",["signal|co|3|3rd Colonial Signals Company","train|bn|III|III Battalion · colonial transport"],"support")
    ],"12 August 1943");
  R("regional",1998,"TG","MINURCA · Togo contingent","inf","list","Central African Republic",
    "The United Nations listed 126 personnel from Togo in the Central African Republic. The chart separates the roles reported in the mission return.",[["United Nations · S/1998/1203, annex, MINURCA strength by country","https://digitallibrary.un.org/record/266262/files/S_1998_1203-EN.pdf#page=14"]],[
      G("United Nations mission",[{kind:"inf",level:"co",short:"TG",title:"Togo · 126 personnel",note:"This chart represents the entire reported contribution.",roll:[["Staff officers",6,"officer"],["Troops",120,"soldier"]]}])
    ],"17 December 1998");
  R("world-war-i",1915,"P","Togoland · British occupation police","police","list","British occupation zone",
    "The British recruited about 50 former soldiers of German Togoland into a small police force. This return covers the British zone of the occupied territory.",
    [["Uirtus · Le corps des agents de maintien de l’ordre au Togo, note 107","https://uirtus.net/wp-content/uploads/2022/09/Le-corps-des-agents-de-maintien-de-lordre-au-Togo-creation-reorganisations-roles-1884-1946.pdf#page=10"]],[
      G("Local enlistment",[{"kind":"police","level":"co","short":"P","title":"Former German colonial troops","roll":[["Local recruits · about",50,"rifle"]],"note":"","companyRoll":false}],"police")
    ],"May 1915","british");
  R("colonial",1910,"P","Polizeitruppe für Togo · reserve established","police","list","German Togoland",
    "The colonial administration formed a police reserve that included honourably discharged policemen still resident in Togoland. New active recruits had signed on for five years since 1908.",
    [["Polizeitruppe der Kolonie Togo · enlistment and reserve","https://de.wikipedia.org/wiki/Polizeitruppe_der_Kolonie_Togo"]],[
      G("Active and reserve establishments",["police|list|P|Polizeitruppe · five-year first engagement","police|list|R|Reserve · locally resident former police"],"police")
    ]);
})();
