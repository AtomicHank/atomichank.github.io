"use strict";
(()=>{
  const {R,G}=window.Century;
  const pre=["Royal Academy for Overseas Sciences · Flament, Force Publique","https://www.kaowarsom.be/documents/ATLAS/1956_Flament_Force%20publique_FR.pdf#page=2"];
  const fp=["Force Publique · 1914 organization and Vanderstraeten’s July 1960 stations","https://en.wikipedia.org/wiki/Force_Publique"];
  const war=["Belgium · colonial troops, field organization and Sudan contingents, pp. 40–45","https://tacticalorganization.com/wp-content/uploads/2023/07/Belgium.pdf#page=43"];
  const history=["Congolese armed forces · ANC, FAZ and FAC organization","https://en.wikipedia.org/wiki/Armed_Forces_of_the_Democratic_Republic_of_the_Congo"];
  const dia=["Defense Intelligence Agency · Zaire, establishments and garrisons","https://www.dia.mil/FOIA/FOIA-Electronic-Reading-Room/FileId/238464/#page=595"];
  const battalions=(letters,type="inf",label="Infantry battalion")=>[...letters].map(s=>`${type}|bn|${s}|${label} ${s}`);
  R("colonial",1907,"FP","Force Publique · district system","inf","army","Congo Free State",
    "The district company kept a garrison at its administrative centre and sent detachments to outlying posts. The chart shows company types. Contemporary accounts differ on the number of active companies.",[pre,["Report to the King · 1907","https://fr.scribd.com/document/821432918/Bulletin-Officiel-EIC-Anne-e-1907-Rapport-au-Roi"]],[
      G("District service",["inf|co|D|Compagnie active|Representative district establishment","inf|list|R|Corps de réserve"])
    ]);
  R("world-war-i",1914,"FP","Force Publique · district companies","inf","army","Belgian Congo",
    "The administrative companies covered large districts. The smaller field company combined a cadre of four with two or three platoons of fifty. The chart gives the upper establishment.",[fp],[
      G("Selected administrative companies",["Aruwimi","Bangala","Bas-Congo","Équateur","Ituri","Kasai","Kwango","Lualaba","Ruzizi-Kivu","Stanley Pool"].map(t=>`inf|list|${t.slice(0,2)}|Compagnie ${t}`)),
      G("Field establishment",[{kind:"inf",level:"co",short:"M",title:"Compagnie de marche",companyRoll:true,roll:[["Officers and NCOs",4,"officer"],...[1,2,3].map(i=>["Platoon "+i,50,"rifle"])]}])
    ]);
  R("world-war-i",1914,"K","Troupes du Katanga","inf","army","Katanga",
    "Mobilization brought the Katanga field units together in three battalions for the eastern frontier and Northern Rhodesia.",[fp],[
      G("Battalions formed",["I","II","III"].map(s=>`inf|bn|${s}|${s} · Katanga infantry battalion`))
    ]);
  R("world-war-i",1914,"B","Fort de Shinkakasa","art","army","Boma",
    "The combined artillery and engineer company served eight 160 mm guns. The silhouettes indicate the gun count.",[fp],[
      G("River defences",[{kind:"art",level:"co",short:"AG",title:"Compagnie d’artillerie et de génie",pieces:8,note:"Eight 160 mm guns"}],"art")
    ]);
  R("world-war-i",1916,"FP","Force Publique · East African campaign","inf","army","Lake Kivu and Ruzizi",
    "Molitor’s northern brigade occupied Kigali. Olsen’s southern column advanced through the Ruzizi valley. The roster follows the regiments identified in the campaign account.",[["1914–1918 Online · Ruanda and Urundi","https://encyclopedia.1914-1918-online.net/article/ruanda-and-urundi/"]],[
      G("Brigade Nord",["inf|reg|3|3e régiment","inf|reg|4|4e régiment"],"inf","brigade","N"),
      G("Brigade Sud",["inf|reg|2|2e régiment"],"inf","brigade","S")
    ]);
  R("interwar",1932,"FP","Force Publique · group establishment","inf","army","Belgian Congo",
    "Each of three groups covered two provinces. Letters distinguish units within a representative group. The two territorial battalions averaged six district companies apiece.",[war],[
      G("Troupes campées",[...battalions("AB"),"art|co|B|Artillery battery","inf|co|C|Cyclist company","pioneer|list|G|Engineer unit"]),
      G("Service territorial",["inf|bn|A|Provincial battalion A|||6","inf|bn|B|Provincial battalion B|||6"])
    ]);
  R("interwar",1938,"DBF","Défense du Bas-Fleuve","inf","army","Congo estuary",
    "The separate river command retained a field company, another rifle platoon, a territorial company and the fort.",[war],[
      G("Estuary troops",["inf|co|C|Field infantry company","inf|list|P|Detached rifle platoon","inf|co|T|Territorial company","art|list|F|Fort de Shinkakasa|Two naval guns and two 120 mm howitzers"])
    ]);
  R("world-war-ii",1941,"BCS1","Sudan · airfield guard","inf","army","Juba",
    "The 3rd Company arrived on 6 February. The 1st Company later relieved it. The two cards represent successive assignments.",[war],[
      G("Initial detachment",["inf|co|3|3e compagnie, VIe bataillon"]),
      G("Relief",["inf|co|1|1re compagnie, XVIIIe bataillon"])
    ]);
  R("world-war-ii",1941,"XI","XIe bataillon · BCS 2","inf","bn","Sudan and Ethiopia",
    "The battalion served in the upper Nile sector. This reconstruction applies the field table to its rifle companies. Each platoon had three 13-man sections, a leader, a bugler and a runner. The source gives 43 men per platoon but the listed posts add to 42.",[war],[
      G("Rifle companies",[..."ABC"].map(s=>({kind:"inf",level:"co",short:s,title:"Rifle company "+s,companyRoll:true,note:"Platoon posts only. Letter labels distinguish the companies.",roll:[1,2,3].map(n=>["Platoon "+n+" · enumerated posts",42,"rifle"])}))),
      G("Machine guns",["mg|co|MG|Machine-gun company|Three platoons with two Hotchkiss guns each"],"mg")
    ]);
  R("world-war-ii",1941,"BCS3","3e brigade · Sudan contingent","inf","brigade","Sudan and Ethiopia",
    "The contingent moved to Sudan in April. XI Battalion joined from BCS 2. The transport company left its 6th Regiment section behind.",[war],[
      G("5e régiment d’infanterie",["V","XVII","XI"].map(s=>`inf|bn|${s}|${s}e bataillon`),"inf","reg","5"),
      G("Brigade support",["inf|co|3|3e compagnie cycliste","mortar|co|3|3e compagnie de mortiers",...[3,4].map(n=>({kind:"art",level:"co",short:String(n),title:n+"e batterie",pieces:4,note:"Four 70 mm guns on the field establishment"})),"pioneer|co|3|3e compagnie de pionniers","train|co|3|3e compagnie de transport automobile"],"support")
    ]);
  R("world-war-ii",1942,"GCM","Groupe de chasseurs motorisés","motor","bn","Nigeria",
    "The 1st Brigade took this motorized group to West Africa. The reconnaissance squadron had twenty scout cars. The two rifle squadrons used three-ton trucks.",[war],[
      G("Group organization",["recon|co|R|Reconnaissance squadron","motor|co|A|Motorized rifle squadron A","motor|co|B|Motorized rifle squadron B","pioneer|list|P|Pioneer platoon","signal|list|T|Radio platoon"],"motor")
    ]);
  R("world-war-ii",1945,"FP","Mobile infantry garrisons","inf","army","Belgian Congo",
    "The postwar mobile force retained six infantry battalions. Their stations follow the 1945 return.",[fp],[
      G("Mobile battalions",["V|Stanleyville","VI|Watsa","VIII|Luluabourg","XI|Rumangabo","XII|Élisabethville","XIII|Léopoldville"].map(row=>`inf|bn|${row.split("|")[0]}|${row.replace("|","e bataillon|")}`))
    ]);
  R("transition",1951,"FP","Force Publique · Ruanda-Urundi contingent","inf","army","Usumbura, Kitega and Kigali",
    "Belgium recruited this contingent in the Congo for service across the border. Another 374 African soldiers served in detached territorial posts outside these companies.",[["Belgian annual report to the UN · A/2199, 1951","https://digitallibrary.un.org/record/1317528/files/A_2199--T_998-FR.pdf#page=34"]],[
      G("Station companies",["Usumbura","Kitega","Kigali"].map((s,i)=>({kind:"inf",level:"co",short:s.slice(0,3),title:s+" · "+(i?"territorial":"field")+" company",companyRoll:true,roll:[["European cadre",i?2:4,"officer"],["African personnel",i?76:123,"rifle"]]})))
    ]);
  for(const [id,place,rows] of [
    ["2","Léopoldville Province",["inf|bn|13|13th Infantry Battalion|Léopoldville","police|bn|15|15th Gendarmerie Battalion|Léopoldville","inf|bn|2|2nd Infantry Battalion|4th Brigade, Thysville","inf|bn|3|3rd Infantry Battalion|4th Brigade, Thysville","recon|co|2|2nd Reconnaissance Squadron|Thysville"]],
    ["3","Province Orientale",["inf|bn|5|5th Infantry Battalion|Stanleyville","inf|bn|6|6th Infantry Battalion|Watsa","police|bn|16|16th Gendarmerie Battalion|Stanleyville","recon|co|3|3rd Reconnaissance Squadron|Gombari"]],
    ["K","Kivu",["inf|bn|11|11th Infantry Battalion|Rumangabo","police|list|7|7th Gendarmerie Battalion headquarters|Bukavu","police|co|A|Gendarmerie company A|Bukavu","police|co|B|Gendarmerie company B|Bukavu","inf|list|3|3rd Instruction Centre|Lokandu"]]
  ])R("crisis",1960,id,"Force Publique · "+place,"inf","army",place,
    "Selected stations at independence, before the army’s reorganization. Letters distinguish unnamed companies.",[fp],[G("Provincial roster",rows)],"July 1960");
  R("crisis",1964,"ANC","Armée nationale congolaise · Stanleyville","mech","army","Stanleyville",
    "The 5th Mechanized Brigade reached the city during the November hostage rescue. This card follows the ground column.",[history],[
      G("Ground formation",["mech|brigade|5|5th Mechanized Brigade"],"mech")
    ],"November 1964");
  R("zaire",1968,"P","Parachute brigade","airborne","brigade","Democratic Republic of the Congo",
    "The army formed two regiments of three battalions each. A and B are chart labels.",[history],[
      G("Airborne regiments",["airborne|reg|A|Parachute regiment A||3","airborne|reg|B|Parachute regiment B||3"],"airborne")
    ],"16 May 1968");
  R("zaire",1971,"1","1er groupement","inf","brigade","Kananga",
    "The Kananga command combined infantry with a guard battalion and an attached gendarmerie battalion.",[history],[
      G("Group troops",["guards|bn|G|Guard battalion",...battalions("AB"),"police|bn|P|Attached gendarmerie battalion"])
    ]);
  for(const [number,title,kind,station,rows] of [
    ["31","31st Airborne Brigade","airborne","Kinshasa",[...battalions("ABC","airborne","Airborne battalion"),"support|bn|L|Logistics battalion"]],
    ["1","1st Armoured Brigade","armor","Mbanza-Ngungu",["armor|bn|T|Tank battalion","art|bn|A|Artillery battalion","mech|bn|M|Mechanized infantry battalion"]],
    ["13","13th Infantry Brigade","inf","Kalemie",battalions("ABCDE")],
    ["21","21st Infantry Brigade","inf","Kolwezi to Lubumbashi",battalions("ABCD")],
    ["BSP","Special Brigade","guards","Kinshasa",["airborne|bn|P|Airborne battalion","guards|bn|GP|Presidential Guard battalion","guards|bn|GH|Honour guard battalion","art|reg|A|Artillery regiment"]]
  ])R("zaire",1984,number,title,kind,"brigade",station,
    "The US assessment lists the brigade’s station and subordinate strength during reorganization. Letters distinguish units whose numbers the table omits.",[dia],[G("Brigade establishment",rows,kind)]);
  R("congo-wars",1998,"FAC","Forces armées congolaises","inf","army","Kinshasa, Goma and Bukavu",
    "These brigade locations precede the August revolt. The 10th Brigade commander broke with the government on 2 August.",[history,["International Crisis Group · How Kabila Lost His Way","https://www.files.ethz.ch/isn/28673/008_performance_kabila.pdf#page=19"]],[
      G("Brigade headquarters",["inf|brigade|50|50th Brigade|Camp Kokolo, Kinshasa","inf|brigade|10|10th Brigade|Goma","inf|brigade|12|12th Brigade|Bukavu"])
    ],"Mid-1998");
  R("congo-wars",1999,"ALC","Armée de libération du Congo · opposition","inf","army","Équateur front",
    "Jean-Pierre Bemba’s account identifies eight opposition battalions. The first drew former FAZ and FAC personnel from Kisangani, Buta and Bumba. Its reported strength was 986. Company diagrams are illustrative.",[["Bemba · Le choix de la liberté, Équateur campaign","https://mlc-rdc.org/uploads/ouvrage/liberte.pdf#page=25"]],[
      G("Opposition operational command",Array.from({length:8},(_,i)=>`inf|bn|${i+1}|${i+1}${i?"e":"er"} bataillon, ALC`))
    ],"May 1999");
  R("transition",1959,"FP","Force Publique · Léopoldville garrison","inf","list","Léopoldville",
    "The parliamentary inquiry counted about 2,500 under the local commander on 4 January, rising to about 3,633 on 8 January. The Force Publique commando company was separate from the European paracommandos at Kamina.",
    [["Belgian Chamber of Representatives · inquiry into the January disturbances, p. 51","https://www.lachambre.be/FLWB/pdf/digidoc/DPS/K3166/K31660853/K31660853.pdf#page=51"]],[
      G("Garrison",["inf|bn|13|13th Infantry Battalion","inf|co|1|1st Territorial Service Company","police|co|1|1st Military Police Company","support|list|S|School and service personnel"]),
      G("Reinforcements",["inf|bn|3|3rd Infantry Battalion · Thysville","inf|co|1|1st Commando Company","recon|co|R|Reconnaissance squadron"])
    ],"4–14 January 1959");
  R("colonial",1912,"FP","Force Publique · authorised strength","inf","list","Belgian Congo",
    "Belgium planned a force of 17,833 men for 1912. The statistical yearbook records 465 European officers and NCOs as the cadre. Recruits served seven years on active duty.",
    [["Annuaire statistique de la Belgique 1912 · Force publique, p. LXXXIX","https://doc.statbel.fgov.be/publications/S000.A4/S000.A4F_Ann_stat_1912_043.pdf#page=87"]],[
      G("Command cadre",[{"kind":"hq","level":"co","short":"FP","title":"European cadre","roll":[["Officers and NCOs",465,"officer",5]],"note":"","companyRoll":false}],"hq"),
      G("Company distribution",["inf|list|D|District companies","train|list|T|Training camp companies"])
    ]);
})();
