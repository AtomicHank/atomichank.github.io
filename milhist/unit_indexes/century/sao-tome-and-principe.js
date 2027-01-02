"use strict";
(()=>{
  const {R,G}=window.Century;
  const garrison=["Revista Militar · São Tomé garrison and the 1901 decree","https://site.revistamilitar.pt/artigo/722"];
  const survey=["ISCTE · Gago Coutinho and the geodetic mission","https://repositorio.iscte-iul.pt/server/api/core/bitstreams/3f050d19-de97-45ce-9b6e-1c8d5db3159b/content#page=2"];
  const law=["Diário do Governo · Colonial Legislative Decree 59, tables 1 and 2","https://files.diariodarepublica.pt/1s/1925/02/03600/01740174.pdf#page=1"];
  const band=["ISCTE · São Tomé military bands and personnel","https://repositorio.iscte-iul.pt/server/api/core/bitstreams/0a647918-b38b-409c-a97a-204a18fd100c/content#page=130"];
  const local=["Alberto Helder · Companhia de Caçadores de São Tomé, 1939–67","https://albertohelder.blogspot.com/2019/01/unidades-militares-criadas-localmente.html?m=0&showComment=1686502134971"];
  const army=["Alberto Helder · territorial command and local unit dates","https://albertohelder.blogspot.com/2018/11/unidades-militares-que-serviram-na.html?showComment=1616890834575"];
  const artillery=["Alberto Helder · Companhia de Artilharia 3376, nominal roll","https://albertohelder.blogspot.com/2019/01/unidades-militares-que-serviram-na.html?m=0"];
  const platoon=["Alberto Helder · Pelotão de Caçadores 5071/74, nominal roll","https://albertohelder.blogspot.com/2019/01/unidades-militares-que-serviram-na_11.html"];
  const dia=["US Defense Intelligence Agency · São Tomé and Príncipe service estimates","https://www.dia.mil/FOIA/FOIA-Electronic-Reading-Room/FileId/238464/#page=376"];
  const coup=["Gerhard Seibert · São Tomé and Príncipe, Military Coup as a Lesson, Lusotopie 1996","https://www.persee.fr/doc/luso_1257-0273_1996_num_3_1_1021"];
  const roll=(kind,short,title,rows,note,companyRoll=false)=>({kind,level:"co",short,title,roll:rows,note,companyRoll});
  const date="14 February 1925";
  const minimum=()=>roll("police","CP","Companhia de Polícia · 1901 minimum as a guide",[
    ["Officers",3,"officer"],["Sergeants",4,"rifle"],["Corporals",6,"rifle"],["Soldiers",60,"rifle"],["Buglers and trainees",4,"crew"]
  ],"This diagram uses the lower figure in the 1901 establishment. Actual strength on this date is unknown.",true);
  R("colonial",1901,"CP","Corpo de Polícia · minimum and maximum establishments","police","list","São Tomé",
    "The 16 November decree organised a military police garrison under an infantry captain. The table gives a minimum of 77 and a maximum of 145 personnel. The two charts are alternative establishments of one corps.",[garrison],[
      G("Authorised range",[[77,3,4,6,60,4],[145,4,6,10,120,5]].map(([n,o,s,c,p,b])=>roll("police",String(n),`${n===77?"Minimum":"Maximum"} · ${n} personnel`,[
        ["Officers",o,"officer"],["Sergeants",s,"rifle"],["Corporals",c,"rifle"],["Soldiers",p,"rifle"],["Buglers and trainees",b,"crew"]
      ],"The officer total includes the captain. Bugler strength includes the leader and trainee.")),"police")
    ],"16 November 1901");
  R("colonial",1912,"BM","Military band · former establishment","support","list","São Tomé",
    "The band disbanded in 1912. Its establishment provided for a European bandmaster and 26 locally recruited members. The chart groups the fifteen graded musicians together.",[band],[
      G("Music staff",[roll("support","BM","Military band · 27 posts",[["Bandmaster",1,"officer"],["Deputy",1,"crew"],["Graded musicians",15,"crew"],["Apprentices",4,"crew"],["Percussionists",6,"crew"]],"Figures represent the authorised complement.")],"support")
    ]);
  R("world-war-i",1916,"MG","Geodetic mission and island garrison","pioneer","list","São Tomé",
    "Portuguese naval officer Gago Coutinho took charge of the survey mission in 1915 and sailed for the islands in June 1916. The military police remained the garrison. The unit history shows continuity of the corps and a photograph of the company in 1919. The source gives no 1916 strength return.",[survey,garrison],[
      G("Survey mission",["pioneer|list|MG|Missão Geodésica · Gago Coutinho"],"pioneer"),
      G("Local garrison",[minimum()],"police")
    ],"June 1916");
  R("interwar",1919,"CP","São Tomé police company","police","co","São Tomé",
    "A photograph in the garrison history identifies the police company in 1919. Its accompanying organisational tables refer to the earlier decree. The company layout is illustrative.",[garrison],[
      G("Garrison",[minimum()],"police")
    ]);
  R("interwar",1925,"CP","Corpo de Polícia e Fiscalização · 278 posts","police","list","São Tomé and Príncipe",
    "Table 1 of Decree 59 gave the corps five officers, 23 European other ranks and 250 locally recruited personnel. The 269 main-body posts and nine machine-gun section posts together account for all 278.",[law],[
      G("Main body · 269 posts",[
        roll("police","C","Command and sergeants · 18",[["Captain",1,"officer"],["Subalterns",3,"officer"],["Senior sergeants",2,"rifle"],["Infantry sergeants",10,"rifle"],["Artillery sergeants",2,"rifle"]],"The captain also headed the military office."),
        roll("police","P","Corps personnel · 251",[["Corporals",19,"rifle"],["Buglers",4,"crew"],["Trainee buglers",2,"crew"],["Soldiers",226,"rifle",2]],"Five European and fourteen locally recruited corporals served in the main body.")
      ],"police"),
      G("Secção de metralhadoras",[
        roll("mg","M","Machine-gun section · two guns and nine men",[["Officer",1,"officer"],["Sergeants",2,"rifle"],["Corporal gunners",2,"rifle"],["Assistants",4,"rifle"]],"The section had two machine guns. The chart counts personnel by duty.")
      ],"mg")
    ],date);
  R("interwar",1925,"HQ","Garrison headquarters · staff duties","hq","list","São Tomé",
    "The governor commanded the armed force. Table 2 lists eight headquarters positions. The captain and several support staff came from the police corps, so these positions overlap with the corps establishment.",[law],[
      G("Quartel-general",[roll("hq","HQ","Eight headquarters assignments",[["Aide-de-camp",1,"officer"],["First section",2,"officer"],["Second section officer",1,"officer"],["Clerks",2,"crew"],["Orderlies",2,"crew"]],"These figures exclude the governor and include personnel on detached duty.")],"hq")
    ],date);
  R("interwar",1926,"B","Band of the Corpo de Polícia e Fiscalização","support","list","São Tomé",
    "The former municipal band passed to the garrison command. Funding lasted only a month after the reorganisation.",[band],[
      G("Military band",[roll("support","B","Reorganised band · 23 members",[["Deputy bandmaster",1,"crew"],["Musicians",22,"crew"]],"The return names one contramestre and 22 musicians.")],"support")
    ]);
  R("world-war-ii",1939,"ST","Companhia de Caçadores de São Tomé","inf","co","São Tomé",
    "Decree-Law 29,686 created a locally based rifle company in June 1939. It served through the war and remained in existence until the March 1967 reorganisation.",[local,garrison],[
      G("Local infantry",["inf|co|ST|Companhia de Caçadores de São Tomé|Service dates documented. Internal layout illustrative."])
    ],"14 June 1939");
  R("transition",1953,"CP","Fortress garrison · Batepá crisis","police","list","São Tomé fortress",
    "The garrison history identifies ten European military personnel at the fortress when Governor Gorgulho dismissed the locally recruited men and armed European civilians during the repression at Batepá. This partial return excludes civilians.",[garrison],[
      G("Personnel identified at the fortress",[roll("police","CP","European military personnel",[["Personnel",10,"rifle"]],"This count covers only the military personnel specified at the fortress.")],"police")
    ]);
  R("transition",1962,"CT","Comando Territorial Independente","hq","list","São Tomé and Príncipe",
    "The independent territorial command began on 16 February. The locally raised company continued to serve on São Tomé.",[army,local],[
      G("Selected local forces",["hq|list|CT|Independent territorial command","inf|co|ST|Companhia de Caçadores de São Tomé"])
    ],"16 February 1962");
  R("transition",1965,"CT","Command and services company","hq","co","São Tomé",
    "The territorial command established its own command and services company. The company served until independence in July 1975.",[army],[
      G("Territorial headquarters",["hq|co|CS|Companhia de Comando e Serviços do CTISTP"],"hq")
    ],"1 July 1965");
  R("transition",1967,"7","Companhia de Caçadores 7","inf","co","São Tomé",
    "The new numbered company succeeded the original Companhia de Caçadores de São Tomé. Both titles changed on 31 March.",[local,army],[
      G("Territorial forces",["inf|co|7|7th Caçadores Company","hq|co|CS|Territorial command and services company"])
    ],"31 March 1967");
  R("transition",1971,"3376","Companhia de Artilharia 3376","art","co","Funchal to São Tomé",
    "The 2nd Garrison Artillery Group mobilised this company in Madeira. The 159 personnel arrived aboard Vera Cruz on 18 June 1971 and departed by air on 19 August 1973. The nominal roll supplies the rank counts.",[artillery],[
      G("Expeditionary company",[roll("art","3376","Artillery Company 3376 · 159 personnel",[["Officers",5,"officer"],["Sergeants",15,"soldier"],["Other ranks",139,"soldier"]],"The roll identifies personnel without a weapon establishment.",true)],"art")
    ],"18 June 1971");
  R("transition",1974,"5071","Pelotão de Caçadores 5071/74","inf","list","Chaves to São Tomé",
    "The 10th Caçadores Battalion mobilised the 38-person platoon. It arrived on 11 September 1974 and left on 11 July 1975, the day before independence.",[platoon],[
      G("Expeditionary platoon",[roll("inf","P","Rifle platoon 5071/74 · nominal roll",[["Officer",1,"officer"],["Sergeants",3,"soldier"],["Other ranks",34,"soldier"]],"Each figure represents one member of the platoon.")])
    ],"11 September 1974");
  R("independence",1984,"FA","Revolutionary Armed Forces · army","army","list","São Tomé and Príncipe",
    "The assessment lists an army of 1,200 without an identified reserve. The report dates compulsory two-year service to April 1979. It gives no allocation of personnel to combat units.",[dia],[
      G("Army strength",[roll("inf","FA","Army · 1,200 personnel",[["Army personnel",1200,"soldier",10]],"The total covers all army units.")]),
      G("Selected equipment",["mortar|list|M|Fifty 82 mm mortars","aa|list|AA|Three ZPU-2 and six ZPU-4 mounts","armor|list|V|Three armoured vehicles of unidentified type"],"support")
    ]);
  R("independence",1984,"M","Naval service · initial organisation","navy","list","São Tomé",
    "The report described a navy still taking shape with an estimated 25 personnel. It identified several small patrol craft, including a Soviet delivery in early 1983.",[dia],[
      G("Naval service",[roll("navy","M","Naval personnel",[["Estimated personnel",25,"crew"]],"The estimate covers the entire service.")],"navy")
    ]);
  R("regional",1995,"FA","Army and presidential guard · August crisis","army","list","São Tomé",
    "Gerhard Seibert places the army’s strength at 600. He identifies about forty recruits in the detachment led by Second Lieutenant Fernando Sousa Pontes. That detachment belonged to the army total.",[coup],[
      G("Army",[
        roll("inf","FA","Army · overall strength",[["Personnel",600,"soldier",5]],"One figure represents five personnel."),
        roll("inf","D","Detachment under Sousa Pontes",[["Recruits · estimate",40,"soldier"]],"These recruits form part of the army total.")
      ]),
      G("Presidential security",["guards|list|GP|Presidential guard"],"guards")
    ],"15 August 1995");
  R("independence",1987,"A","Angolan garrison and Cuban advisers","command","list","São Tomé and Príncipe",
    "The country report distinguishes the Angolan garrison from about 75 Cuban technical advisers. Their military status is unspecified, so only the Angolan soldiers appear on the strength chart.",
    [["US Department of State · São Tomé and Príncipe country report, 1987","https://www.ecoi.net/en/document/1182090.html"]],[
      G("External support",[{"kind":"inf","level":"co","short":"A","title":"Angolan contingent","roll":[["Troops from Angola",500,"soldier",5]],"note":"","companyRoll":false},
        "support|list|C|Cuban technical advisers · approximately 75"],"command")
    ]);
  R("world-war-ii",1941,"RM","Military office and island police command","police","list","São Tomé and Príncipe",
    "The command list covers Governor Ricardo Vaz Monteiro’s tenure through 1941. Infantry ensign José R. Ricardo headed the military office in an acting capacity and also commanded the police. The second section and ordnance depot had vacant head posts.",
    [["Revista Militar · Monteiro administration, military office and police","https://www.revistamilitar.pt/artigo/722"]],[
      G("Colonial command",["hq|list|RM|Repartição Militar · José R. Ricardo","police|list|P|Corpo de Polícia Indígena · same commander","police|list|PR|Príncipe detachment · Lieutenant Manuel R. Curado"],"police"),
      G("Outlying command",["hq|list|AJ|Fort São João Baptista de Ajudá · Captain Miguel M. P. Correia"],"hq")
    ],"1933–41 administration");
  R("regional",1999,"FA","São Tomé and Príncipe · military and security branches","army","list","São Tomé and Príncipe",
    "The military personnel series gives an aggregate of 1,000. The 1999 service directory identifies the army, navy and security police without reporting their separate strengths.",
    [["World Factbook 1999 · São Tomé and Príncipe","https://thefactbook.org/sao-tome-and-principe/1999"],["IISS · armed forces personnel, via IndexMundi","https://www.indexmundi.com/facts/s%C3%A3o-tom%C3%A9-and-principe/indicator/MS.MIL.TOTL.P1"]],[
      G("Military strength",[{"kind":"army","level":"co","short":"FA","title":"Armed forces personnel","roll":[["Combined military return",1000,"soldier",10]],"note":"","companyRoll":false}],"army"),
      G("Military and security branches",["inf|list|A|Army","navy|list|N|Navy","police|list|P|Security Police"])
    ]);
  R("world-war-i",1914,"CP","Corpo de Polícia · São Tomé town garrison","police","co","São Tomé",
    "Lieutenant Guilherme Spínola de Melo assumed acting command in 1914. The diagram shows the lower end of the 1901 company establishment, which provided for 184 to 240 soldiers in addition to the officers, NCOs and specialists.",
    [["Guilherme Spínola de Melo · acting police command","https://pt.wikipedia.org/wiki/Guilherme_Sp%C3%ADnola_de_Melo"],["Revista Militar · São Tomé police company establishment","https://www.revistamilitar.pt/artigo/722"]],[
      G("Town police company",[{"kind":"police","level":"co","short":"CP","title":"Authorised company","roll":[["Captain, two lieutenants and two ensigns",5,"officer"],["Sergeants",12,"rifle"],["Corporals",24,"rifle"],["Soldiers · minimum",184,"rifle",2],["Four buglers and three tradesmen",7,"soldier"]],"note":"The lieutenant filled the captain’s command post in an acting capacity.","companyRoll":true}],"police")
    ]);
})();
