"use strict";
(()=>{
  const {R,G}=window.Century;
  const desert=["Niger · tirailleur companies and camel units, chapter 2","https://cdnc.heyzine.com/files/uploaded/v2/8f359f5d76a20440edd2a07500d25a6fee62fbef.pdf#page=33"];
  const rts=["2e RTS · formation, companies and stations","https://fr.wikipedia.org/wiki/2e_r%C3%A9giment_de_tirailleurs_s%C3%A9n%C3%A9galais"];
  const garrison=["Fortif’Séré · French colonial troops in 1914","https://fortifsere.fr/fortiffsere/armee1914/index_fichiers/Page2837.html"];
  const survey=["French West Africa · La Colonie du Niger, 1931","https://kwize.com/fr/textes/La-Colonie-du-Niger/"];
  const eve=["ATF40 · overseas units on the eve of mobilisation","https://www.atf40.fr/atf40/documents/chapitre%201.pdf#page=47"];
  const naf=["George Nafziger · French Forces in West Africa, 12 August 1943, pp. 2–3 (local collection)",""];
  const west=["West Niger battalion · organisation and stations","https://fr.wikipedia.org/wiki/Bataillon_autonome_du_Niger_ouest"];
  const marine=["L’Ancre d’Or · battalions of marine infantry, 1958 conversion table","https://www.troupesdemarine-ancredor.org/wp-content/uploads/2020/09/BIC-BIMa_V2_compressed.pdf#page=4"];
  const agency=["Niger Press Agency · the army’s founding strength and companies","https://anp.ne/62eme-anniversaire-de-larmee-nigerienne-le-gouvernement-entend-porter-les-effectifs-militaires-a-30-000-hommes-dici-2025-voire-100-000-a-lhorizon-2030/"];
  const dia=["US Defense Intelligence Agency · Niger, armed forces and organisation","https://www.dia.mil/FOIA/FOIA-Electronic-Reading-Room/FileId/238464/#page=339"];
  const ecowas=["UN University · ECOMOG strength, January 1997, table 7.2","https://digitallibrary.un.org/nanna/record/445262/files/nLib9280810316.pdf#page=112"];
  const colonial="colonial",war="world-war-i",inter="interwar",ww="world-war-ii",post="transition",ind="independence";
  const stations=names=>names.map((s,i)=>`inf|co|${i+1}|${s} company`);
  for(const [year,n] of [[1901,25],[1902,60]]){
    R(colonial,year,"M","Guidam-Bado camel section","cav","list","Near Tahoua",
      `The first méhariste section in Niger ${year===1901?"started with 25 men":"had grown from 25 to 60 men within a year"}. The figures count riders. The source gives no separate return for mounts.`,[desert],[
        G("Desert patrol",[{kind:"cav",level:"co",short:"M",title:"Guidam-Bado · section strength",note:"One figure per man in the section.",roll:[["Camel section",n,"rifle"]]}],"cav")
      ]);
  }
  R(colonial,1906,"2","2e RTS · detachments in Niger","inf","list","Niamey and Zinder",
    "The 3rd Company covered Dori and Niamey. The 2nd came from Kayes and passed to the Zinder battalion in July. The regiment’s full roster appears under Mali.",[rts],[
      G("Companies of the 2e RTS",["inf|co|3|3rd Company · Dori and Niamey","inf|co|2|2nd Company · Kayes to Zinder"])
    ]);
  R(war,1914,"3","Niger posts of the 3e RTS","inf","list","Zinder, Gouré, Madaoua, Tahoua and N’Guigmi",
    "The 1914 station list divides the regiment between Côte d’Ivoire and Niger. Its Niger battalion covered a wide area, with outposts extending north toward Bilma and the Tibesti.",[garrison],[
      G("3e régiment de tirailleurs sénégalais",["inf|bn|N|Niger battalion · 3e RTS"])
    ]);
  R(war,1914,"Z","Zinder battalion and desert detachments","inf","bn","Zinder",
    "The station list also identifies an independent battalion under the name of Zinder, with seven camel sections and a section of mountain guns.",[garrison],[
      G("Territorial infantry",["inf|bn|3|3rd Senegalese Battalion · Zinder"]),
      G("Detachments",[...Array.from({length:7},(_,i)=>`cav|list|${i+1}|Camel section ${i+1}`),"art|list|80|80 mm mountain gun section"],"cav")
    ]);
  R(inter,1922,"N","Niger battalion · seven company posts","inf","bn","Colony of Niger",
    "When Niger became a colony the battalion maintained seven companies. The post names identify the companies. Numbers show their order in this roster.",[desert],[
      G("Company stations",stations(["Zinder","Tanout","Gouré","N’Guigmi","Tahoua","Bilma","Agadez"]))
    ]);
  R(inter,1931,"3","Bataillon de tirailleurs sénégalais No. 3","inf","bn","Niamey to Lake Chad",
    "The colonial survey now records six companies, including one in Niamey. Compare the 1922 roster for Tanout and Gouré. Numbers mark places in the list.",[survey],[
      G("Company stations",stations(["Niamey","Agadez","Bilma","N’Guigmi","Tahoua","Zinder"]))
    ]);
  R(ww,1939,"3","BTS No. 3 · before mobilisation","inf","bn","Niger",
    "The prewar roster identifies the territorial battalion and dates its dissolution to 1 September. This is the unit immediately before the change.",[eve],[
      G("Territorial battalion",["inf|bn|3|3rd Senegalese Tirailleur Battalion"])
    ],"August 1939");
  R(ww,1943,"N","Niger-Dahomey-Togo Group · Niger sectors","inf","list","Western Niger and the Chad frontier",
    "The August return assigns II Battalion to western Niger and separates the light company near Chad from the motorised platoons. The four nomad detachments have no recorded company numbers.",[naf],[
      G("Niger-Chad",["inf|co|L|Light company","motor|list|1|1st Light Motorised Platoon"]),
      G("Western Niger",["inf|bn|II|II Battalion · Western Niger Tirailleurs","motor|list|2|2nd Light Motorised Platoon"]),
      G("Niger frontier",[1,2,3,4].map(n=>`inf|list|${n}|Nomad border detachment ${n}`))
    ],"12 August 1943");
  R(ww,1943,"A","Niger-Dahomey-Togo Group · artillery and services","art","bn","Shared group troops",
    "The group controlled three batteries across the territories. The return assigns fourteen guns to these batteries in all. The same batteries appear on the Dahomey and Togo pages.",[naf],[
      G("Independent artillery battalion",[[41,4,"Two 75 mm mountain and two 75 mm field guns"],[42,6,"Six 90 mm guns"],[43,4,"Two 75 mm mountain and two motorised 75 mm field guns"]].map(([n,pieces,note])=>({kind:"art",level:"co",short:String(n),title:`Battery ${n}`,pieces,note})),"art"),
      G("Group services",["signal|co|3|3rd Colonial Signals Company","train|bn|III|III Battalion · colonial transport"],"support")
    ],"12 August 1943");
  R(post,1950,"N","East and West Niger autonomous battalions","inf","list","Niamey and Zinder",
    "The western battalion took over the Niamey area from the Niger regiment in July. Its eastern counterpart covered Zinder.",[west],[
      G("Territorial battalions",["inf|bn|W|BANO · Niamey","inf|bn|E|BANE · Zinder"])
    ],"July 1950");
  R(post,1958,"N","Marine infantry redesignations","inf","list","East, West and North Niger",
    "The December conversion table identifies three autonomous battalions by territorial name and gives each a new number.",[marine,west],[
      G("Marine infantry",["inf|bn|3|3e BIMa · Niger East","inf|bn|20|20e BIMa · Niger West","inf|bn|22|22e BIMa · Niger North"])
    ],"1 December 1958");
  R(ind,1960,"FAN","Forces armées nigériennes · founding companies","army","list","Niamey, Zinder and Agadez",
    "The minister’s retrospective lists 818 personnel at formation, including six officers and 36 musicians. It gives the missions and locations of all three companies without a headcount for each.",[agency],[
      G("Three initial companies",["hq|co|HQ|Command and services · Niamey","motor|co|Z|Motorised combat company · Zinder","motor|co|A|Saharan motorised company · Agadez"])
    ],"1 August 1960");
  R(ind,1984,"FAN","Army · three defence zones","army","list","Niger",
    "The survey identifies three zone headquarters and counts the army’s companies and squadrons by function. Letters separate units where the survey omits numbers. It gives no fixed allocation to zones.",[dia],[
      G("Command and support",["hq|list|Z|Three defence zone headquarters","hq|co|HQ|Headquarters and support company","pioneer|co|G|Engineer company"],"hq"),
      G("Saharan companies",[..."ABCDEF"].map(s=>`motor|co|${s}|Saharan motorised infantry company ${s}`),"motor"),
      G("Mobile reserve",["airborne|co|P|Airborne company","recon|co|A|Armed reconnaissance squadron A","recon|co|B|Armed reconnaissance squadron B"],"recon")
    ],"1984–85 survey");
  R("regional",1997,"NE","Nigerien contingent · ECOMOG","inf","list","Liberia",
    "The ECOMOG operations staff reported 500 personnel from Niger. This is a contingent strength, including support, with no breakdown by company.",[ecowas],[
      G("West African monitoring force",[{kind:"inf",level:"co",short:"NE",title:"Niger · 500 personnel",note:"Each figure represents five members of the contingent.",roll:[["Personnel",500,"soldier",5]]}])
    ],"January 1997");
  R("world-war-i",1917,"M","Mourin column · relief of Agadez","inf","list","Zinder to Agadez",
    "Lieutenant Colonel Mourin assembled the relief force over about six weeks. The column reached the French garrison on 3 March after nearly three months of siege. The return gives column strength and 1,800 camels.",
    [["Agadez · the Kaoussen siege and relief column","https://bu-documents.univ-reims.fr/theses/exl-doc/GED00000355.pdf#page=13"]],[
      G("Relief column",[{"kind":"inf","level":"co","short":"M","title":"Column personnel","roll":[["Column strength",1250,"rifle",10]],"note":"","companyRoll":false},
        "train|list|T|Camel train · 1,800 animals"])
    ],"3 March 1917");
  R("regional",1999,"AN","Nigerien army · former combatants integrated","army","list","Niger",
    "A March report put the number of former combatants integrated into the army at 1,400. Fourteen former rebel fronts still disputed the implementation of the peace settlement. The count covers the reported intake alone.",
    [["Notre Dame Peace Accords Matrix · Niger military reform, 1999","https://peaceaccords.nd.edu/provision/military-reform-agreement-between-the-republic-niger-government-and-the-ora"]],[
      G("Army intake",[{"kind":"army","level":"co","short":"AN","title":"Former combatants in the national army","roll":[["Reported integrations",1400,"soldier",10]],"note":"","companyRoll":false}],"army")
    ],"March 1999");
})();
