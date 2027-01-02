"use strict";
(()=>{
  const {R,G}=window.Century;
  const nile=["Sudan Government · The Anglo-Egyptian Sudan, vol. 1, chapter VI","https://www.cyberlibrary.org/en/books/the-anglo-egyptian-sudan-a-compendium-prepared-by-officers-of-t-37c95081/chapters/25/"];
  const turkana=["Sudanese Infantry · Turkana Patrol, 1917–18, pp. 12–13","https://www.chakoten.dk/wp-content/uploads/Britains-figures-Sudanese-Infantry-1.pdf#page=12"];
  const sdf=["Melik Society · the formation of the Sudan Defence Force","https://www.melik.org.uk/discover/soldiers-of-the-nile/the-sudan-defence-force/"];
  const patrol=["Air Power Review · Sudan Defence Force and RAF, 1927–28, pp. 12–14","https://www.raf.mod.uk/what-we-do/centre-for-air-and-space-power-studies/aspr/apr-vol22-iss1-3-pdf/#page=12"];
  const corps=["C. G. Tounsel · southern recruitment and wartime service","https://deepblue.lib.umich.edu/bitstream/handle/2027.42/116734/cgtoun_1.pdf?sequence=1#page=123"];
  const we=["British War Office · War Establishment VI/SDF/162A/1, Sudan Defence Force","https://vickersmg.blog/wp-content/uploads/2020/03/vi_sdf_162a_1-16-march-1942-sudan-defence-force-an-infantry-battalion-1.pdf#page=5"];
  const torit=["Scopas Poggo · The First Sudanese Civil War, Equatoria Corps","https://sahistory.org.za/sites/default/files/archive-files/scopas_s._poggo_the_first_sudanese_civil_war_afbook4you.pdf#page=52"];
  const posts=["Radio Tamazuj · Southern garrisons before the 1955 uprising","https://www.radiotamazuj.org/en/news/article/history-the-situation-in-south-sudan-before-1955-the-uprising"];
  const report=["The August 1955 Uprising · company and platoon locations","https://updm-rss.org/opinion/"];
  const anya=["University of Edinburgh · Anyanya in Equatoria and Bahr el Ghazal, pp. 52–53","https://era.ed.ac.uk/server/api/core/bitstreams/2753a5a5-5fe2-4d81-b23b-333799b31142/content#page=73"];
  const lagu=["Scopas Poggo · Joseph Lagu and the regional commands","https://sahistory.org.za/sites/default/files/archive-files/scopas_s._poggo_the_first_sudanese_civil_war_afbook4you.pdf#page=164"];
  const accord=["Addis Ababa Agreement · military provisions","https://paanluelwel.com/wp-content/uploads/2023/05/The-1972-Addis-Ababa-Accord-What-the-Agreement-Means.pdf#page=9"];
  const integration=["David H. Shinn · integration under the Addis Ababa Agreement","https://www.cmi.no/file/1867-Addis-Ababa-agreement.pdf#page=8"];
  const johnson=["Douglas H. Johnson · The Root Causes of Sudan’s Civil Wars, chronology","https://www.cambridge.org/core/books/abs/root-causes-of-sudans-civil-wars/appendix-chronology-of-events/C8588C583C0ECE5AF5407C8F601973CB"];
  const command=["Requiem for the Sudan · proposed transfers, p. 26 of preview","https://api.pageplace.de/preview/DT0400.9780429966217_A37407492/preview-9780429966217_A37407492.pdf#page=26"];
  const bor=["Human Rights Watch · the 105th Battalion at Bor","https://www.hrw.org/reports/2003/sudan1103/10.htm"];
  const spla=["World Bank · the first SPLA formations and training intakes","https://documents1.worldbank.org/curated/en/165521468321282897/pdf/344110v10PAPER101Official0Use0only1.pdf#page=219"];
  const juba=["Battle of Juba · formations present in June and July 1992","https://en.wikipedia.org/wiki/Battle_of_Juba_%281992%29"];
  const thunder=["Operation Thunderbolt · forces in Western Equatoria","https://en.wikipedia.org/wiki/Operation_Thunderbolt_%281997%29"];
  const famine=["Human Rights Watch · Famine in Sudan, 1998","https://www.refworld.org/reference/countryrep/hrw/1999/91497"];
  const early="colonial",inter="interwar",ww="world-war-ii",first="first-war",last="second-war";
  const roll=(short,title,count,scale=1,role="soldier",kind="inf")=>({kind,level:"co",short,title,roll:[[title,count,role,scale]],note:`${count.toLocaleString("en")} personnel in the reported grouping.`});
  const company=n=>`inf|co|${n}|No. ${n} Company · Equatoria Corps`;
  R(early,1904,"N","Nasser post on the Sobat","inf","list","Nasir, Upper Nile",
    "The January station report names a half-company under a British officer and a police detachment. The troop chart illustrates the half-company as two platoons.",[nile],[
      G("Post garrison",[{kind:"inf",level:"co",short:"N",title:"Sudanese half-company",platoons:2},"police|list|P|Police officer and detachment"])
    ],"January 1904");
  R(early,1905,"M","Mongalla and the White Nile","inf","list","Mongalla",
    "Two companies came from the Sudanese battalion at Taufikia. The compendium records a British officer in command and a gunboat on station. The letters distinguish the two companies.",[nile],[
      G("Military detachment",["inf|co|A|Taufikia battalion · company A","inf|co|B|Taufikia battalion · company B"]),
      G("River station",["navy|list|G|Gunboat · name unreported"],"navy")
    ],"1905 compendium");
  R(early,1917,"E","Equatorial Battalion · Turkana Patrol assembly","inf","list","Ikoto",
    "Major R. F. White assembled this force in southern Sudan for the patrol across the frontier. The two infantry companies came from the Equatorial Battalion. No. 6 later replaced No. 2.",[turkana],[
      G("Equatorial Battalion",["inf|co|2|No. 2 Company · Captain Barker","inf|co|5|No. 5 Company · Captain Wolff"]),
      G("Attached troops",["cav|list|MI|Half-company of mounted infantry · Major Betterton","police|list|MP|Mongalla police detachment","mg|list|MG|Maxim gun section"])
    ],"21 December 1917");
  R(early,1918,"P","Turkana Patrol · combined columns","inf","list","Murissi and the Lorusia Mountains",
    "About 250 men from Sudan joined roughly 300 from British East Africa on 22 February. The subsequent division into columns placed the Sudanese troops under White and the King’s African Rifles under Major Rayne.",[turkana],[
      G("Sudanese column",[roll("S","Sudanese force · approximate strength",250,2,"rifle"),"mg|list|L|Lewis gun section · attached","police|list|U|Uganda Protectorate Police · attached"]),
      G("East African column",["inf|co|A|King’s African Rifles · company A","inf|co|B|King’s African Rifles · company B"])
    ],"February 1918");
  R(inter,1925,"EC","Equatorial Corps · Sudan Defence Force","inf","list","Southern provinces",
    "The Equatorial Corps became one of four principal corps in the new Sudan Defence Force. Recruitment was local. The company illustrates the basic field unit. A contemporary officer’s account describes companies of roughly 150 to 200 soldiers.",[sdf,corps],[
      G("Regional infantry",["inf|co|EC|Representative Equatorial Corps company|The size of individual detachments varied."])
    ],"January 1925");
  R(inter,1927,"7","Malakal · No. 7 Company detachment","inf","list","Upper Nile",
    "The patrol drew sixty riflemen from the Malakal company alongside forty mounted police and engineers from Khartoum. A flight from No. 47 Squadron RAF provided air support. The personnel diagrams count only the reported detachments.",[patrol],[
      G("Initial ground force",[roll("7","No. 7 Company · riflemen",60,1,"rifle"),roll("P","Mounted police · personnel",40,1,"rifle","police"),"pioneer|list|E|Khartoum engineer detachment"]),
      G("Air support",["airforce|list|47|Flight · No. 47 (Bomber) Squadron RAF"],"airforce")
    ],"December 1927");
  R(inter,1927,"S8","Patrol S.8 · mounted reinforcement","cav","list","Malakal and the Sobat",
    "No. 1 Company joined on 26 December. Captain J. R. Chidlaw-Roberts took command of the patrol. This card isolates the mounted reinforcement from the initial force.",[patrol],[
      G("Cavalry and Mounted Rifles",["cav|co|1|No. 1 Company"],"cav")
    ],"26 December 1927");
  R(inter,1928,"9","Equatorial Corps · No. 9 Company","inf","list","Upper Nile",
    "The campaign account identifies No. 9 Company during the follow-up operations in the Lou Nuer area. It gives no personnel return for the company.",[patrol],[G("Field infantry",[company(9)])]);
  R(ww,1942,"SDF","Sudan Defence Force · infantry battalion establishment","inf","bn","War Establishment VI/SDF/162A/1",
    "The Equatoria Corps served in the Sudan Defence Force. This March table gives the force’s authorised battalion model. Actual southern postings varied. A rifle platoon had a five-man headquarters and three sections of eleven.",[we,corps],[
      G("Battalion headquarters",["hq|list|HQ|Headquarters","signal|list|1|No. 1 Signal Platoon","aa|list|2|No. 2 Anti-Aircraft Platoon","mortar|list|3|No. 3 Mortar Platoon · four 3-inch mortars"]),
      G("Companies",["inf|co|A|Rifle company A","inf|co|B|Rifle company B","inf|co|C|Rifle company C",{kind:"mg",level:"co",short:"MG",title:"Machine gun company",platoons:3,pieces:12,note:"Twelve guns across three platoons."}])
    ],"16 March 1942");
  R("transition",1955,"EC","Equatoria Corps · stations before the mutiny","inf","bn","Torit, Wau, Kapoeta and Malakal",
    "A southern account places headquarters and No. 2 Company at Torit, with other companies at provincial stations. It identifies platoon posts at Juba and Yambio. The next card gives Poggo’s different account of the Torit concentration.",[posts,report,torit],[
      G("Torit",["hq|list|HQ|Corps headquarters",company(2)]),
      G("Other company stations",["inf|co|3|No. 3 Company · Wau","inf|co|4|No. 4 Company · Kapoeta","inf|co|5|No. 5 Company · Malakal"]),
      G("Detached platoons",["inf|list|J|Juba","inf|list|Y|Yambio"])
    ],"Before August 1955");
  R("transition",1955,"T","Torit garrison · August uprising","inf","list","Torit",
    "Scopas Poggo lists Nos. 1, 2 and 5 Companies at Torit. The order to send No. 2 north preceded the mutiny. This and the station roster give overlapping accounts of the same corps.",[torit,report],[
      G("Company roster in Poggo’s account",[1,2,5].map(company))
    ],"18 August 1955");
  R(first,1964,"A","Anyanya · Bernardino Mau’s group","inf","list","Near Wau, Bahr el Ghazal",
    "The account places Bernardino Mau near Wau with 99 men in early January. Only twelve had firearms. The chart separates those twelve from the other 87 and excludes Mau himself.",[anya],[
      G("Reported strength",[{kind:"inf",level:"co",short:"A",title:"Wau group · 99 men",roll:[["With firearms",12,"rifle"],["Others",87,"crew"]],note:"The groups show the reported distribution of firearms."}])
    ],"January 1964","anyany");
  R(first,1971,"AN","Anyanya · regional commands","inf","list","Equatoria and Bahr el Ghazal",
    "Joseph Lagu relied on locally based groups. Poggo describes the limits on transfers between regions and identifies the depot in Western Equatoria. The account gives no common company establishment.",[lagu],[
      G("Regional elements",["inf|list|BG|Bahr el Ghazal groups","inf|list|CE|Central Equatoria groups","train|list|A|Angundri supply depot · Western Equatoria"])
    ],"1971–72","anyany");
  R(first,1972,"SC","Southern Command · agreed establishment","command","list","Southern Region",
    "The Addis Ababa Agreement provided for a 12,000-person national force in Southern Command. The chart shows the agreed regional split. Implementation fell short of that ratio.",[accord,integration],[
      G("Agreement strength",[{kind:"inf",level:"co",short:"SC",title:"Southern Command · planned personnel",roll:[["Southern Region",6000,"soldier",100],["Other regions",6000,"soldier",100]],note:"One silhouette represents one hundred personnel."}])
    ],"1972 agreement");
  R("autonomy",1975,"AK","Akobo garrison · mutiny","inf","list","Akobo",
    "Former Anyanya soldiers mutinied in March. A group escaped to Ethiopia and became an early nucleus of Anyanya II. Neither source gives a secure company number or strength.",[johnson,integration],[
      G("Southern Command",["inf|list|AK|Former Anyanya troops in the Akobo garrison"])
    ],"March 1975");
  R("autonomy",1982,"SC","Southern Command · six battalion stations","army","list","Upper Nile, Bahr el Ghazal and Equatoria",
    "Khartoum planned to transfer the battalions north in two stages. The 110th left Aweil for Darfur in December 1982. The Bor and Rumbek units resisted transfer. The groups below follow the planned schedule.",[command],[
      G("First group · 1982–83",["inf|bn|105|105th Battalion · Bor","inf|bn|110|110th Battalion · Aweil","inf|bn|117|117th Battalion · Kapoeta"]),
      G("Second group · 1983–84",["inf|bn|104|104th Battalion · Nasir","inf|bn|111|111th Battalion · Rumbek","inf|bn|116|116th Battalion · Juba"])
    ],"1982 transfer plan");
  R(last,1983,"105","105th Battalion · Bor","inf","bn","Bor, Upper Nile",
    "Major Kerubino Kuanyin Bol commanded the battalion at the time of the May mutiny. Many soldiers had served in Anyanya. The card shows the Sudanese Army parent unit before the break.",[bor,integration],[
      G("Sudanese Army",["inf|bn|105|105th Battalion · headquarters at Bor"])
    ],"May 1983");
  R(last,1983,"SPLA","Sudan People’s Liberation Army · founding groups","inf","list","Southern Sudan and Ethiopia",
    "Elements of the 104th and 105th Battalions joined Anyanya II personnel. Only parts of these battalions were present. The diagrams identify the parent formations and their illustrative organisation.",[spla,bor],[
      G("Founding elements",["inf|bn|104|Former 104th Battalion · elements","inf|bn|105|Former 105th Battalion · elements","inf|list|A2|Anyanya II personnel"])
    ],"1983","splm");
  R(last,1989,"SPLA","SPLA · successive training intakes","inf","list","Training camps in Ethiopia",
    "The World Bank history gives each intake a divisional title. The dates record graduation years. They do not establish that six complete divisions served together.",[spla],[
      G("Graduating formations",["Jarad","Mour Mour","Kazuk","Zaizal","Intifadha","Intisar"].map((n,i)=>`inf|list|${1984+i}|${n} Division · ${1984+i}`))
    ],"1984–89","splm");
  R(last,1992,"J","Juba · Southern Military Command","army","list","Juba",
    "The June attack reached the command area and overran the 116th Artillery Battalion. The campaign account identifies two additional brigades during the July fighting.",[juba],[
      G("June garrison",["hq|list|HQ|Southern Military Command","art|bn|116|116th Artillery Battalion"]),
      G("July defence",["inf|list|M|Martyr Marhum Brigade","inf|list|AJ|Martyr Abd al-Jalil Brigade"])
    ],"June–July 1992");
  R(last,1997,"Y","Operation Thunderbolt · Western Equatoria","campaign","list","Yei and the Uganda frontier",
    "The SPLA’s Torit faction and its allies advanced from the Uganda frontier and took Yei in March. The campaign account names allied forces but gives no complete breakdown of the SPLA units.",[thunder,famine],[
      G("SPLA",["inf|list|T|SPLA-Torit field forces"]),
      G("Allied forces",["inf|list|23|Uganda · 23rd Battalion","inf|list|ET|Ethiopian contingent","inf|list|ER|Eritrean contingent"])
    ],"March–April 1997","splm");
  R("transition",1949,"T","Equatoria Corps · Torit garrison","inf","list","Torit",
    "By 1949 Torit regularly housed about 900 soldiers. The estimate covers the headquarters station alone. Other southern posts fall outside the count.",
    [["Christopher Tounsel · Chosen Peoples, Torit strength, note 25","https://dokumen.pub/chosen-peoples-christianity-and-political-imagination-in-south-sudan-1nbsped-9781478091707-9781478010630.html"]],[
      G("Station strength",[{"kind":"inf","level":"co","short":"T","title":"Torit garrison","roll":[["Soldiers · about",900,"rifle",10]],"note":"","companyRoll":false}])
    ]);
  R("world-war-ii",1940,"47","No. 47 Squadron RAF · Kapoeta detachment","airforce","list","Kapoeta",
    "The squadron detached three Vickers Vincents from D Flight to Kapoeta on 3 April. They returned to Khartoum on 22 April. The roster covers the aircraft detached to southern Sudan.",
    [["RAFweb · No. 47 Squadron, organisational movements, April 1940","https://www.rafweb.org/Members%20Pages/Unit%20Details/Squadrons/001-050/No%20047%20Sqn.htm"]],[
      G("D Flight",["airforce|list|V|Three Vickers Vincent aircraft · Kapoeta detachment"],"airforce")
    ],"3–22 April 1940");
})();
