"use strict";
(()=>{
  const {R,G}=window.Century;
  const early=["Basutoland annual report · police establishment, 1905–06","https://libsysdigi.library.illinois.edu/ilharvest/Africana/Books2011-05/469256/469256_1905_1906/469256_1905_1906_opt.pdf#page=17"];
  const border=["Basutoland annual report · mounted and special police, 1909–10","https://libsysdigi.library.illinois.edu/ilharvest/Africana/Books2011-05/469256/469256_1909_1910/469256_1909_1910_opt.pdf#page=13"];
  const labour=["Basutoland annual report · overseas recruitment, 1917–18","https://libsysdigi.library.illinois.edu/ilharvest/Africana/Books2011-05/469256/469256_1917_1918/469256_1917_1918_opt.pdf#page=11"];
  const police=["National University of Lesotho · development of the police","https://repository.tml.nul.ls/server/api/core/bitstreams/6be14999-d8e7-4b53-9787-394ad159344e/content#page=13"];
  const r30=["Basutoland annual report · establishment, 1930","https://libsysdigi.library.illinois.edu/ilharvest/Africana/Books2011-05/469256/469256_1930/469256_1930_opt.pdf#page=16"];
  const r33=["Basutoland annual report · mounted police, 1933","https://libsysdigi.library.illinois.edu/ilharvest/Africana/Books2011-05/469256/469256_1933/469256_1933_opt.pdf#page=24"];
  const egypt=["The Runner Post · Basuto Company 1915","https://postalhistory.ca/wp-content/uploads/simple-file-list/Runner-Post/Runner-Post-87-Winter-2013.pdf#page=27"];
  const libya=["The Runner Post · Basuto Company 1946","https://postalhistory.ca/wp-content/uploads/simple-file-list/Runner-Post/Runner-Post-87-Winter-2013.pdf#page=26"];
  const parliament=["Hansard · Basutoland defence force, 24 March 1949","https://api.parliament.uk/historic-hansard/written-answers/1949/mar/24/defence-force"];
  const army=["Lesotho Defence Force · history and command","https://ldf.gov.ls/ldf/about"];
  const provost=["Lesotho Defence Force · military police","https://ldf.gov.ls/ldf/units/military-police"];
  const survey=["US Defense Intelligence Agency · Lesotho, paramilitary force","https://www.dia.mil/FOIA/FOIA-Electronic-Reading-Room/FileId/238464/#page=240"];
  const royal=["US Defense Intelligence Agency · Royal Lesotho Defence Force","https://www.dia.mil/FOIA/FOIA-Electronic-Reading-Room/FileId/238419/#page=38"];
  const maseru=["Reuters · Maseru garrisons, January 1994","https://www.the-independent.com/news/world/maseru-braced-for-new-battles-1402400.html"];
  const barracks=["Freedom House · the January 1994 clashes","https://secretaria.anticorrupcion.org/wp-content/uploads/2019/12/Freedom_in_the_World_1994-1995_complete_book.pdf#page=366"];
  const dam=["IOL · Katse Dam detachment","https://iol.co.za/news/africa/2001-04-11-lesotho-to-compensate-widows-of-slain-troops/"];
  const roll=(short,title,rows,kind="police",note="The figures follow the categories in the return.")=>({kind,level:"co",short,title,roll:rows,note});
  const pioneers=["University of Pretoria · High Commission Territories pioneer companies","https://repository.up.ac.za/bitstreams/99e771ba-2e29-47d4-a6cd-3938b2d95f8f/download#page=157"];
  const pioneer=n=>({...roll(n,n+" Basuto Company",[["Typical company · estimate",350,"crew",5]],"pioneer","The study places a typical pioneer company at about 350 men. Its strength on this date is unknown."),companyRoll:true});
  const strength=(short,title,n,scale,kind="police",role="rifle",caption="Personnel")=>roll(short,title,[[caption,n,role,scale]],kind);
  const policeReturn=(stage,year,note,ref,staff,other)=>R(stage,year,"MP","Basutoland Mounted Police · establishment","police","list","Maseru and district posts",note,[ref],[
    G("Mounted force",[roll("E","European establishment",staff),roll("B","Basotho establishment",other)],"police")
  ]);
  policeReturn("colonial",1906,"The annual return authorised 290 personnel. It recorded 1,846 patrols and 47,625 miles of mounted duty. The two charts preserve the personnel categories used in the report.",early,
    [["Officers",14,"officer"],["Constables",5,"rifle"]],
    [["Officers",3,"officer"],["Constables",4,"rifle"],["Sergeants",9,"rifle"],["Corporals",10,"rifle"],["Privates",245,"rifle",5]]);
  policeReturn("colonial",1910,"District detachments covered the borders from the magistracies. Members furnished their own horses and rations. The 292 regular posts excluded the special frontier police.",border,
    [["Officers",12,"officer"],["Constables",5,"rifle"]],
    [["Officers",4,"officer"],["Constables",4,"rifle"],["Sergeants",8,"rifle"],["Corporals",12,"rifle"],["Privates",247,"rifle",13]]);
  R("colonial",1910,"SP","Special frontier police","police","list","Natal and East Griqualand borders",
    "The administration recruited about 117 additional police to enforce livestock controls against East Coast fever. Regular mounted police supported their mountain pickets.",[border],[
      G("Special duty",[strength("SP","Special police · frontier pickets",117,1,"police","rifle","Approximate strength")],"police")
    ]);
  R("world-war-i",1917,"LC","Basutoland contingent · overseas labour","support","list","Basutoland recruitment districts",
    "In April the Basutoland Council sought 2,000 volunteers. Chiefs and district officers had raised 1,100 men when the Army Council stopped recruiting in southern Africa. The chart counts recruits across the territory.",[labour],[
      G("Overseas Native Labour Corps",[strength("LC","Basutoland recruits",1100,10,"support","crew","Recruited")],"support")
    ],"1917–18");
  R("world-war-i",1918,"MP","Mounted police · wartime strength","police","list","Basutoland",
    "A history of the service records 299 police in the territory by 1918. The figure covers the entire force.",[police],[
      G("Home service",[strength("MP","Basutoland Mounted Police",299,1)],"police")
    ]);
  policeReturn("interwar",1930,"The Resident Commissioner commanded the force with a staff officer in Maseru. The 352 authorised posts included a vacant warrant officer position.",r30,
    [["Inspectors including staff officer",6,"officer"],["Sub-inspectors",6,"officer"],["Warrant officer posts",2,"rifle"]],
    [["Sergeant major",1,"rifle"],["Sergeants",14,"rifle"],["Corporals",15,"rifle"],["Privates",308,"rifle",4]]);
  policeReturn("interwar",1933,"The year-end table gives 307 posts. Several senior personnel spent part of the year on administrative assignments or famine relief.",r33,
    [["Staff officer",1,"officer"],["Inspectors",5,"officer"],["Sub-inspectors",6,"officer"],["Warrant officer",1,"rifle"]],
    [["Sergeant major",1,"rifle"],["Sergeants",14,"rifle"],["Corporals",15,"rifle"],["Privates",260,"rifle",4],["Saddlers",4,"crew"]]);
  R("world-war-ii",1942,"1915","African Pioneer Corps · 1915 Basuto Company","pioneer","co","Alexandria, Egypt",
    "A letter addressed to the company in August places it on guard duty around Alexandria. Its number identifies the company, independent of the year.",[egypt,pioneers],[
      G("Middle East Forces",[pioneer("1915")],"pioneer")
    ],"August 1942");
  R("world-war-ii",1943,"1946","African Pioneer Corps · 1946 Basuto Company","pioneer","co","Tobruk and Tripoli, Libya",
    "The company reached Tobruk by rail in March and continued to Tripoli by sea. Its pioneers helped restore the harbour. The company also provided personnel for the royal inspection in June.",[libya,pioneers],[
      G("Middle East Forces",[pioneer("1946")],"pioneer")
    ],"March–June 1943");
  R("world-war-ii",1943,"1915","Basotho anti-aircraft personnel","aa","list","Mediterranean theatre",
    "The British Army distributed members of 1915 Basuto Company among a heavy anti-aircraft regiment early in 1943. The source identifies the former company and role without allocating personnel to batteries.",[egypt],[
      G("Heavy anti-aircraft regiment",["aa|list|AA|Personnel from 1915 Basuto Company"],"aa")
    ]);
  R("transition",1949,"HC","High Commission Territories Corps","guards","list","Middle East",
    "The Commons reviewed the postwar Basotho contingents in March 1949. Volunteers served two and a half years on guard and other duties. The authorities disbanded the contingents after those assignments.",[parliament],[
      G("Postwar service",["guards|list|HC|Basutoland contingents · former service"],"guards")
    ],"24 March 1949 review");
  R("transition",1957,"MP","Basutoland police · expanded establishment","police","list","Basutoland",
    "A four-year expansion programme brought the establishment to 519 posts. The Criminal Investigation Department dated from 1946, and the intelligence and signals branches from 1953. The specialist branches fall within the total.",[police],[
      G("Authorised personnel",[strength("MP","Police establishment",519,3)],"police"),
      G("Selected branches",["police|list|CID|Criminal Investigation Department","hq|list|I|Intelligence Branch","signal|list|S|Signals Branch"],"police")
    ]);
  R("transition",1965,"PM","Police Mobile Unit · four platoons","police","list","Basutoland",
    "The mobile unit formed in 1964. The following year three British police officers arrived from Zambia and took platoon commands. Lieutenant Metsing Lekhanya commanded the fourth platoon.",[army],[
      G("Platoon commanders",["Bunn","Mcfall","Hurst","Metsing Lekhanya"].map((n,i)=>`police|list|${i+1}|Platoon · ${n}`),"police")
    ]);
  R("independence",1966,"PM","Police Mobile Unit · provost service","police","list","Lesotho",
    "The military police history traces its first provost unit to the independence period. Its later expansion to a full company came as the army grew.",[provost,army],[
      G("Internal discipline",["police|list|P|Provost Unit"],"police")
    ]);
  R("independence",1978,"AW","Police Mobile Unit · first Air Wing","air","list","Lesotho",
    "The original fixed-wing element operated two Skyvans and a Cessna 152. The wing provided support to mobile units in rugged terrain.",[army],[
      G("Fixed-wing element",["air|list|SK|Two Skyvans","air|list|C|One Cessna 152"],"air")
    ]);
  R("independence",1984,"LPF","Lesotho Paramilitary Force","army","list","Maseru and district deployments",
    "The 1980 act gave the mobile force paramilitary status. The US assessment estimated 2,000 personnel. It identified two infantry battalions and a single company combining several support services. Letters distinguish the unnamed battalions.",[army,survey],[
      G("Manoeuvre",["inf|bn|A|Infantry battalion A","inf|bn|B|Infantry battalion B","recon|list|R|Special reconnaissance platoon"]),
      G("Service support",["train|co|S|Support company|Signals, engineering, medical, supply and transport elements"],"train")
    ]);
  R("independence",1988,"RL","Royal Lesotho Defence Force · company roster","army","list","Maseru and Makoanyane Barracks",
    "The force adopted its royal title in 1986. A later US assessment identifies seven line companies rotating from Maseru. Numbers distinguish places in the return. The assessment gives no allocation by battalion.",[royal,army],[
      G("Line companies",Array.from({length:7},(_,i)=>`inf|co|${i+1}|Line company ${i+1}`)),
      G("Supporting units",["recon|list|R|Reconnaissance platoon","train|co|S|Support company|Signals, engineers, medical, supply and transport"],"train")
    ],"Late 1980s");
  R("regional",1994,"LDF","Lesotho Defence Force · rival garrisons","inf","list","Maseru",
    "The January clashes involved troops from Makoanyane and Ratjomose. Reuters estimated the numbers on the two sides. These are forces involved in the fighting, with no established split by platoon.",[maseru,barracks,army],[
      G("Makoanyane",[strength("M","Barracks near the airport",600,5,"inf","soldier","Reported personnel")]),
      G("Ratjomose",[{...strength("R","Reconnaissance support company",150,1,"recon","soldier","Reported personnel"),companyRoll:true}],"recon")
    ],"January 1994");
  R("regional",1998,"K","Lesotho Defence Force · Katse Dam detachment","inf","list","Katse Dam",
    "Lesotho stationed troops at the dam during the September crisis. A later compensation report identifies sixteen members killed there. The report gives no full strength for the detachment.",[dam],[
      G("Dam security",["inf|list|K|Katse Dam detachment"])
    ],"September 1998");
})();
