"use strict";
(()=>{
  const {R,G}=window.Century;
  const early="colonial",w1="world-war-i",inter="interwar",w2="world-war-ii",post="transition",army="independence",late="regional";
  const earlySurvey=["Le Dahomey · Kandi garrison and military organisation","https://patrimoine.sorbonne-universite.fr/medias/61/67/7c/0d/61677c0d-14f9-4076-9038-e9124d6080b9/files/GC_000009_001_pdf.pdf#page=170"];
  const guards=["Université d’Abomey-Calavi · colonial police and guard, section 2.1","https://bec.uac.bj/uploads/publication/ad4150d3fae70bba8fc589e9cd4990d8.pdf#page=8"];
  const togo=["Uirtus · Maroix’s 1914 forces and the later Lomé garrison","https://uirtus.net/wp-content/uploads/2025/10/uirtus.2021.2665.pdf#page=8"];
  const rts=["Régiment de tirailleurs sénégalais du Dahomey · chronology and establishment","https://fr.wikipedia.org/wiki/R%C3%A9giment_de_tirailleurs_s%C3%A9n%C3%A9galais_du_Dahomey"];
  const fad=["National Assembly of Benin · origins and components of the armed forces","https://assemblee-nationale.bj/index.php/2025/03/10/assemblee-nationale-le-personnel-militaire-et-civil-sensibilise-sur-lhistorique-la-mission-et-les-composantes-de-larmee-beninoise/"];
  const dia=["US Defense Intelligence Agency · Benin, army units and appendix","https://www.dia.mil/FOIA/FOIA-Electronic-Reading-Room/FileId/238464/#page=33"];
  const numbered=(letters,kind,name)=>[...letters].map(s=>kind+"|co|"+s+"|"+name+" "+s);
  R(early,1901,"D","Dahomean tirailleurs · Chari expedition","inf","co","Brazzaville to Chad",
    "A company from Dahomey assembled with two Sudanese companies at Brazzaville. They joined the company raised at Goulfey to form the Chari battalion. The chart follows the Dahomean contingent.",[["Bataillon indigène du Chari · founding companies","https://fr.wikipedia.org/wiki/R%C3%A9giment_de_tirailleurs_s%C3%A9n%C3%A9galais_du_Tchad"]],[
      G("Bataillon indigène du Chari",["inf|co|D|Dahomean company"],"inf","bn","C")
    ],"February 1901");
  R(early,1905,"7","7e compagnie · Kandi garrison","inf","co","Kandi, Moyen-Niger district",
    "The colonial survey places the 7th Senegalese Tirailleurs Company at Kandi. The interior administration also employed district guards, who had replaced the civil guards in 1901.",[earlySurvey],[
      G("Military garrison",["inf|co|7|7e compagnie de tirailleurs sénégalais"]),
      G("District service",["police|list|G|Gardes de cercle"],"police")
    ],"Around 1905");
  R(early,1911,"G","Gendarmerie indigène · two companies","police","list","Porto-Novo and Kandi",
    "The two colonial gendarmerie companies operated from the coast and the northern interior. They ceased to exist in 1911 before a new military guard took over.",[guards],[
      G("Gendarmerie",["police|co|1|1re compagnie · Porto-Novo","police|co|2|2e compagnie · Kandi"],"police")
    ]);
  R(early,1912,"3","Brigade du Dahomey · AOF Battalion n° 3","guards","bn","Dahomey",
    "The local guard had four sections with 200 African personnel in total. The roll counts all four sections together. Letters distinguish the sections because the source gives no distribution by section.",[guards],[
      G("Brigade de garde indigène",[{kind:"guards",level:"co",short:"3",title:"Battalion personnel",roll:[["African guards",200,"rifle"]]},...[..."ABCD"].map(s=>"guards|list|"+s+"|Section "+s)],"guards")
    ],"1 January 1912");
  R(w1,1914,"M","Maroix column · Togoland campaign","inf","list","Dahomey–Togoland frontier",
    "Maroix’s force had about 850 regulars, 1,000 auxiliaries and 1,000 carriers. Three tirailleur companies and a European reserve company formed the infantry. Letters mark positions in the return.",[togo],[
      G("Infantry",[...numbered("ABC","inf","Tirailleur company"),"inf|co|R|European reserve company"]),
      G("Fire support and services",["art|list|S|80 mm mountain artillery section","train|list|I|Supply service","medical|list|M|Medical service"]),
      G("Auxiliaries",["guards|list|A|District guard group A","guards|list|B|District guard group B","cav|list|G|Goumiers and auxiliaries from Haut-Sénégal-Niger"])
    ],"August 1914");
  R(w1,1914,"D","District guards · home and overseas service","guards","list","Dahomey and Côte d’Ivoire",
    "The French West African roster distinguishes the Dahomey guard at home from its expeditionary brigade serving in Côte d’Ivoire. The term brigade here identified a small colonial guard formation.",[["French colonial army · West African guards, 1914","https://fortifsere.fr/fortiffsere/armee1914/index_fichiers/Page2837.html"]],[
      G("Brigades indigènes",["guards|list|D|Brigade du Dahomey","guards|list|M|Brigade de marche du Dahomey · Côte d’Ivoire"],"guards")
    ]);
  R(inter,1927,"8","Bataillon de tirailleurs sénégalais n° 8","inf","bn","Ouidah",
    "The dissolution of the 3rd Senegalese Tirailleurs Regiment supplied the new battalion at Ouidah. The army directories continued to list five companies in the 1930s. Letters distinguish their positions.",[rts],[
      G("BTS n° 8",numbered("ABCDE","inf","Tirailleur company"))
    ],"1 January 1927");
  R(w2,1939,"8","Dahomey mobilisation · three mobile battalions","inf","list","Ouidah, Kandi and Niamey",
    "The 8th Battalion mobilised three field battalions. The 8th and 9th formed in Dahomey. The 10th formed across the border at Niamey in Niger.",[rts],[
      G("Dahomey",["inf|bn|8|8e bataillon mobile · Ouidah","inf|bn|9|9e bataillon mobile · Kandi"]),
      G("Niger",["inf|bn|10|10e bataillon mobile · Niamey"])
    ],"September 1939");
  R(w2,1940,"RD","Régiment de tirailleurs sénégalais du Dahomey","inf","reg","Cotonou, Ouidah, Kandi and Porto-Novo",
    "The regiment formed in October under the joint title Dahomey–Western Niger. It dropped the Niger designation in December. Its four stations appear together because the source gives no battalion allocations.",[rts],[
      G("Regional regiment",["inf|reg|RD|Régiment de tirailleurs sénégalais du Dahomey"])
    ],"1 December 1940","vichy");
  R(w2,1941,"DT","Dahomey–Togo military command","inf","reg","Dahomey and Togo",
    "The regimental title added Togo in October 1941. In Togo the colonial militia had mobilised a second company. The two militia companies appear separately from the regular regiment.",[rts,togo],[
      G("Regular troops",["inf|reg|DT|Régiment de tirailleurs sénégalais du Dahomey-Togo"]),
      G("Togo militia",["guards|co|1|1re compagnie de milice","guards|co|2|2e compagnie de milice"],"guards")
    ],"1 October 1941","vichy");
  R(w2,1944,"BD","Bataillon de tirailleurs sénégalais du Dahomey","inf","bn","Dahomey",
    "Transfers to the French liberation forces reduced the regiment to battalion strength in 1943. The new name took effect in January 1944.",[rts],[
      G("Garrison",["inf|bn|BD|Bataillon de tirailleurs sénégalais du Dahomey"])
    ],"1 January 1944","fr");
  R(post,1946,"BA","Bataillon autonome du Dahomey","inf","bn","Dahomey",
    "The former wartime garrison battalion became an autonomous command. It retained this title for a year before the north and south separated.",[rts],[
      G("Autonomous command",["inf|bn|BA|Bataillon autonome du Dahomey"])
    ],"1 July 1946");
  R(post,1947,"D","Northern and southern autonomous battalions","inf","list","Dahomey and Lomé",
    "The northern battalion separated from the original command, which became Dahomey South. The southern battalion’s motorised 2nd Company served in Togo.",[rts,togo],[
      G("Regional commands",["inf|bn|N|Bataillon autonome du Dahomey Nord","inf|bn|S|Bataillon autonome du Dahomey Sud"]),
      G("South battalion detachment",["motor|co|2|2e compagnie de fusiliers-voltigeurs motorisés · Lomé"],"motor")
    ],"July 1947");
  R(post,1950,"BA","Reunified command · Dahomey North subgroup","inf","bn","Cotonou and northern stations",
    "The northern battalion had become autonomous motorised detachment number 4 in 1948. Its personnel returned to the combined battalion as a northern subgroup in April. The 2nd Company remained at Lomé.",[rts],[
      G("Bataillon autonome du Dahomey",["hq|list|HQ|Headquarters · Cotonou","motor|list|N|Sous-groupement Dahomey-Nord","motor|co|2|2e compagnie · Lomé"],"inf","bn","BA")
    ],"1 April 1950");
  R(post,1958,"8","8e bataillon d’infanterie de marine","marine","bn","Dahomey",
    "The autonomous battalion became the 8th Marine Infantry Battalion. It continued under French command until dissolution in September 1961.",[rts],[
      G("French garrison",["marine|bn|8|8e BIMa"],"marine")
    ],"1 December 1958","fr");
  R(army,1960,"FA","Forces armées dahoméennes · founding organisation","army","army","Republic of Dahomey",
    "Law 60-32 established the national armed forces before independence on 1 August. The National Assembly identifies four founding components.",[fad],[
      G("National forces",["inf|list|GT|Groupement tactique","pioneer|bn|P|Bataillon des pionniers","support|list|GS|Groupement des services","police|list|GN|Gendarmerie nationale"])
    ],"28 July 1960");
  R(army,1984,"FD","Army · three motorised infantry garrisons","army","army","Cotonou, Parakou and Ouidah",
    "Each infantry battalion had one headquarters and three motorised companies. Separate armoured companies shared the Cotonou and Ouidah stations. Letters distinguish positions within each battalion.",[dia],[
      ...["Cotonou","Parakou","Ouidah"].map(place=>G("Infantry battalion · "+place,["hq|co|HQ|Headquarters company",...numbered("ABC","motor","Motorised company")],"inf","bn",place[0])),
      G("Armoured companies",["armor|co|C|Cotonou company","armor|co|O|Ouidah company"],"armor")
    ],"Mid-1980s");
  R(army,1984,"FD","Paracommandos and army support units","airborne","list","Ouassa, Cotonou and Cana",
    "The assessment lists two paracommando companies at Ouassa. Its narrative gives conflicting totals for the engineers. The station appendix identifies battalion headquarters at both Cotonou and Cana. Letters distinguish company positions.",[dia],[
      G("Paracommando battalion · Ouassa",numbered("AB","airborne","Paracommando company"),"airborne","bn","P"),
      G("Engineers",["pioneer|list|C|Engineer headquarters · Cotonou","pioneer|list|K|Engineer headquarters · Cana"],"pioneer"),
      G("Other units",["support|bn|S|Service battalion · Cotonou","aa|bn|AA|Air defence battalion · Cotonou","train|list|CI|Centre national d’instruction · Bembéréké"])
    ],"Mid-1980s");
  R(army,1984,"GN","Gendarmerie nationale · six territorial companies","police","list","Cotonou and provincial commands",
    "The gendarmerie numbered about 2,000. Its mobile squadron served alongside a separate territorial command with one company in each of the six provinces. The school occupied Porto-Novo.",[dia],[
      G("National command",["hq|list|HQ|Gendarmerie headquarters · Cotonou","police|co|M|Mobile squadron","train|list|E|École de gendarmerie · Porto-Novo"],"police"),
      G("Territorial companies",["Atlantique","Mono · Lokossa","Zou · Abomey","Ouémé · Porto-Novo","Borgou · Parakou","Atacora · Natitingou"].map(s=>"police|co|"+s.slice(0,2)+"|"+s),"police")
    ],"Mid-1980s");
  R(late,1996,"BJ","United Nations Mission in Haiti · civilian police","police","list","Haiti",
    "Benin contributed 34 personnel to UNMIH’s civilian police component on 1 February. The chart shows the entire police contribution.",[["United Nations · UNMIH civilian police return, annex III","https://digitallibrary.un.org/record/223905/files/DPI_1839%26%5EST_%5EDPI_1839-FR.pdf#page=606"]],[
      G("UNMIH",[{kind:"police",level:"co",short:"BJ",title:"Beninese civilian police",roll:[["Police officers",34,"soldier"]]}],"police")
    ],"1 February 1996");
  R(late,1996,"GR","Garde républicaine · special battalion","guards","bn","Republic of Benin",
    "Decree 96-588 placed the four-company battalion directly under the president. The army staff handled administration. Articles 4–6 identify the escort, intervention and support companies.",[["Government of Benin · Decree 96-588 of 23 December 1996","https://sgg.gouv.bj/doc/decret-1996-588/read#page=2"]],[
      G("Garde républicaine",["guards|co|ES|Compagnie d’escorte et de sécurité","guards|co|1|1re compagnie républicaine d’intervention","guards|co|2|2e compagnie républicaine d’intervention","hq|co|CS|Compagnie de commandement, d’appui et des services"],"guards")
    ],"23 December 1996");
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
  R("regional",1999,"UN","United Nations · uniformed contingents","command","list","All peacekeeping missions",
    "The monthly return records 17 Beninese personnel serving with the United Nations. It separates the observers and police. No formed troop contingent appears in the total.",
    [["United Nations · national contributions on 31 December 1999","https://peacekeeping.un.org/sites/default/files/dec-1999.pdf#page=1"]],[
      G("National contribution",[{"kind":"command","level":"co","short":"UN","title":"Beninese personnel","roll":[["Military observers",4,"soldier"],["Civilian police",13,"officer"]],"note":"","companyRoll":false}],"command")
    ],"31 December 1999");
  R("world-war-i",1917,"3","3e RTS · Dahomey command restored","inf","reg","Dahomey and Côte d’Ivoire",
    "The colonial army reconstituted the 3e régiment de tirailleurs sénégalais after disbanding it earlier that year. The Dahomey companies shared regimental command with the Ivorian garrisons until October 1919.",
    [["3e RTS · Afrique-Occidentale française","https://fr.wikipedia.org/wiki/3e_r%C3%A9giment_de_tirailleurs_s%C3%A9n%C3%A9galais"]],[
      G("Regimental stations",["inf|list|D|Dahomey companies · future Ouidah garrison","inf|list|CI|Côte d’Ivoire companies · detached in 1919"])
    ],"1 November 1917");
  R("interwar",1919,"3","Dahomey garrison · postwar regimental split","inf","reg","Dahomey",
    "The 3e RTS kept its Dahomey troops after five companies left to form a separate Ivorian battalion. The Dahomey contingent retained regimental status until December 1926.",
    [["3e RTS · transfers of October 1919 and December 1926","https://fr.wikipedia.org/wiki/3e_r%C3%A9giment_de_tirailleurs_s%C3%A9n%C3%A9galais"]],[
      G("Retained in Dahomey",["inf|list|3|3e régiment de tirailleurs sénégalais · remaining companies"]),
      G("Transferred out of command",["inf|bn|5|Bataillon de tirailleurs sénégalais n° 5|Five former Ivorian companies|0|5"])
    ],"1 October 1919");
})();
