"use strict";
(()=>{
  const {R,G}=window.Century;
  const outline=["Adrian J. English · The Chaco armies in July 1932","https://www.histarmar.com.ar/archivo/ArmadasExtranjeras/Paraguay/EjercitoParaguayo-breveHistoria.htm"];
  R("early",1903,"AC","Acre expedition · La Paz contingent","inf","command","La Paz to the Acre frontier",
    "President José Manuel Pando led an expedition towards Acre in January. The 5th Infantry Battalion marched from La Paz to relieve Colonel Manuel Canseco’s garrison at Puerto Alonso.",[["Edizioni Ca’ Foscari · The expedition to Acre in 1903","https://edizionicafoscari.unive.it/media/pdf/chapter/978-88-6969-787-6/978-88-6969-787-6-ch-14.pdf#page=5"]],[
      G("Relief column",["inf|bn|5|5th Infantry Battalion"]),
      G("Puerto Alonso garrison",["inf|bn|3|3rd Infantry Battalion|250 men · Colonel Manuel Canseco"])
    ],"26 January 1903");
  R("early",1926,"EB","Army divisional reorganisation","command","army","Bolivia",
    "The army grouped its scattered regiments into six divisions, assigning four to frontier protection and retaining two in the interior.",[["Ramón César Bejarano · Boquerón, prewar organisation","https://www.portalguarani.com/845_ramon_cesar_bejarano/13890_boqueron__la_batalla_decisiva_gral_bgda_ramon_cesar_bejarano_.html"]],[
      G("Territorial organisation",["command|list|4|Frontier commands|Four divisions","command|list|2|Interior commands|Two divisions"])
    ]);
  R("chaco",1932,"EB","Army on the eve of mobilisation","army","army","Bolivia and the Chaco",
    "The six peacetime divisions had about 5,539 men between them. Three divisions had elements in or near the Chaco. Regimental totals below cover the whole army.",[outline],[
      G("Frontier dispositions",["inf|list|3|3rd Division|Roboré · about 1,000 personnel","inf|list|4|4th Division|Muñoz · about 1,200 personnel","inf|list|5|5th Division|Puerto Suárez · part of a 600-man division"]),
      G("Army totals by arm",["inf|list|13|Infantry|13 regiments","cav|list|5|Cavalry|5 regiments","art|list|3|Artillery|3 regiments","pioneer|list|4|Engineers|4 regiments"])
    ],"July 1932");
  R("chaco",1932,"6","Fortín Boquerón · Campos Regiment","inf","reg","Boquerón · Bolivian garrison",
    "The garrison included the Campos Regiment and detachments from other units. A participant describes the regimental establishment on this front as three 100-man rifle companies and one heavy machine gun section.",
    [["Bolivian account of the defence of Boquerón · page 56","https://www.lahaine.org/bolivia2019/biblio-laboral/Biblio_65.pdf#page=56"],["Ramón César Bejarano · The battle of Boquerón","https://www.portalguarani.com/845_ramon_cesar_bejarano/13890_boqueron__la_batalla_decisiva_gral_bgda_ramon_cesar_bejarano_.html"]],[
      G("6th Infantry Regiment · Campos",[1,2,3].map(n=>`inf|co|${n}|Rifle company ${n}|100 men`).concat("mg|list|MG|Heavy machine gun section"),"inf","reg","6"),
      G("Other defenders",["inf|list|14|14th Infantry Regiment · detachment","inf|list|16|16th Infantry Regiment · detachment","cav|list|5|5th Cavalry Regiment · Lanza|One section"])
    ],"September 1932");
  R("revolution",1952,"LP","La Paz · Army garrison","inf","command","La Paz and Viacha",
    "The April uprising divided the security forces. These were the army formations in the capital and nearby Viacha. The police and carabineros appear separately.",
    [["Gerardo Irusta Medrano · La lucha armada en Bolivia, p. 182","https://www.marxists.org/espanol/tematica/guerrilla/bolivia/Libro-No-29-La-lucha-armada-en-Bolivia-Gerardo-Irusta-Medrano.pdf#page=184"],["Konrad Adenauer Foundation · Political history of Bolivia, vol. II","https://www.kas.de/documents/288373/288422/Antolog%C3%ADa%2BPol%C3%ADtica%2Bde%2Bla%2BHistoria%2Bde%2BBolivia%2B%281825-2020%29%2BTomo%2BII.pdf/0ab49276-cc0d-ba5d-57da-c71c4d7b4b65?version=1.0#page=50"]],[
      G("Army infantry",["inf|reg|S|Sucre Regiment","inf|reg|P|Pérez Regiment","inf|reg|L|Loa Regiment"]),
      G("Other army elements",["art|reg|B|Bolívar Artillery Regiment|Viacha","inf|list|CM|Military College cadet companies"]),
      G("Carabineros and police",["police|list|Z|Zeballos Regiment","police|list|LP|La Paz Regiment · 21 de Julio","police|list|ENP|National Police School"])
    ],"9–10 April 1952");
  R("cold-war",1967,"2","2nd Ranger Battalion","inf","bn","La Esperanza · 8th Division",
    "The battalion organised three rifle companies and one heavy weapons company. Each rifle platoon had three rifle squads and a weapons squad, all nine men strong.",
    [["US Army Special Operations History · Battalion and rifle company organisation","https://arsof-history.org/articles/v4n4_welcome_to_bolivia_page_1.html"],["US Army Special Operations History · Battalion headquarters and companies","https://arsof-history.org/articles/v4n4_turning_tables_che_page_1.html"]],[
      G("Battalion staff",["hq|list|HQ|Headquarters section","signal|list|R|Radio section","recon|list|Rec|Reconnaissance platoon"]),
      G("Rifle companies",["inf|co|A|A Company","inf|co|B|B Company|Captain Gary Prado Salmón","inf|co|C|C Company"]),
      G("Supporting arms",["support|co|HW|Heavy Weapons Company"])
    ]);
  R("cold-war",1989,"EB","Bolivian Army · national establishment","army","army","Bolivia",
    "The country study counted ten divisions and an army of about 20,200. Its inventory lists several formations at battalion strength despite their regimental titles. Letters and numbers on unnamed battalions indicate their positions in this overview.",
    [["Federal Research Division · Bolivia, national security","https://sites.usc.edu/latinamerica/files/2022/04/Bolivia.-A-Country-Study-1991.pdf#page=275"],["Federal Research Division · Bolivia, country study and profile","https://www.marines.mil/portals/1/Publications/Bolivia%20Study%20and%20Profile_1.pdf#page=47"]],[
      G("Army-wide totals",["inf|list|22|Infantry|22 battalions","cav|list|8|Cavalry|Eight regiments","mech|list|2|Mechanised forces|Two regiments"]),
      G("Motorised infantry",["motor|reg|M|Motorised Infantry Regiment|Two battalions|2"]),
      G("Rangers",["A","B","C"].map(c=>`inf|bn|${c}|Ranger battalion ${c}`)),
      G("Other battalions",["airborne|bn|P|Paratroop battalion",...Array.from({length:6},(_,i)=>`pioneer|bn|${i+1}|Engineer battalion ${i+1}`)]),
      G("Artillery",["art|list|3|Three artillery regiments|Battalion-sized units","art|list|5|Five artillery batteries"])
    ]);

  R("chaco",1934,"CS","Cañada Strongest · Bolivian divisions","army","army","Chaco Boreal",
    "The 9th Division fielded six regiments. The 8th and 3rd Divisions had three each. Two named regiments of the 3rd took part in the northern envelopment. The regimental drill-down illustrates organisation below the documented formations.",
    [["Cañada Strongest · forces and battle narrative","https://es.wikipedia.org/wiki/Batalla_de_Ca%C3%B1ada_Strongest"]],[
      G("3rd Division · identified regiments",[
        "inf|reg|1|RI 1 · Jordán|Colonel Demetrio Ramos",
        "inf|reg|4|RI 4 · Loa|Lieutenant Colonel Julio Bretel"
      ],"inf","division","3"),
      G("Other divisional commands",[
        "inf|list|8|8th Division · three regiments",
        "inf|list|9|9th Division · six regiments"
      ])
    ],"May 1934");
  R("revolution",1953,"EB","Regular army after the revolution","army","army","Bolivia",
    "The army fell to about 5,000 men, including an estimated 1,000 retained officers. Workers’ and peasant militias assumed much of its former role. Both schools below continued to operate.",
    [["Library of Congress · Bolivia, post-revolutionary army","https://tile.loc.gov/storage-services/master/frd/frdcstdy/bo/boliviacountryst00huds_0/boliviacountryst00huds_0.pdf#page=268"]],[
      G("Estimated regular strength",[
        {"kind":"inf","level":"co","short":"EB","title":"Regular army","roll":[["All ranks",5000,"rifle",10]],"note":"Approximate total including officers.","companyRoll":false}
      ]),
      G("Military education",[
        "hq|list|EA|School of Arms",
        "hq|list|EM|Marshal Andrés de Santa Cruz Command and Staff School · Cochabamba"
      ],"hq")
    ]);
  R("revolution",1963,"FFL","Fuerza Fluvial y Lacustre","navy","command","Bolivian rivers and lakes",
    "The new river and lake force drew much of its manpower from the army. Personnel strength applies to the force as a whole.",
    [["Library of Congress · Bolivia, formation of the river and lake force","https://tile.loc.gov/storage-services/master/frd/frdcstdy/bo/boliviacountryst00huds_0/boliviacountryst00huds_0.pdf#page=269"]],[
      G("Initial establishment",[
        {"kind":"navy","level":"co","short":"FFL","title":"River and lake force","roll":[["Personnel",1800,"crew",10],["Patrol boats",4,"ship"]],"note":"The United States supplied four patrol boats.","companyRoll":false}
      ],"navy")
    ],"January 1963");
})();
