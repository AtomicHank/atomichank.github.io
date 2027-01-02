"use strict";
(()=>{
  const {R,G}=window.Century;
  const fort=["Jesús Martínez Milán · the Río de Oro garrison under Bens","https://www.hesperis-tamuda.com/Downloads/2000-2009/1-2001.pdf#page=13"];
  const chron=["Chronology of Spanish presence in Western Sahara · 1904 and the colonial garrisons","https://www.sahararekinkoordinadora.org/uploads/public/UploadManager/Documentos/Documentos%20varios/SO%20-%20Cronolog%C3%ADa%20de%20la%20presencia%20espa%C3%B1ola%20%28jun-13%29.pdf#page=27"];
  const annual=["El Protectorado español en Marruecos · Saharan police tables, 1926–36","https://calentamientoglobalacelerado.net/ebiblio_melilla_riff/PUBLICACIONES-REVISTAS-DIARIOS/2016_Protectorado_espanol_en_Marruecos_La_historia_trascendida_Ibredrola_Volumen-III.pdf#page=380"];
  const edchera=["Spanish Ministry of Defence · XIII Bandera at Edchera","https://publicaciones.defensa.gob.es/media/downloadable/files/links/l/e/legion-570.pdf#page=65"];
  const legion=["La Legión · Operation Teide and the Saharan tercios","https://publicaciones.defensa.gob.es/media/downloadable/files/links/l/e/legion534.pdf#page=57"];
  const nomads=["The Spanish garrison in 1975 · Tropas Nómadas","https://www.lamilienelsahara.net/wp-content/uploads/2018/01/AP_069_Sahara1975.pdf#page=21"];
  const withdraw=["Spanish Army · Legion centenary, withdrawal from the Sahara","https://ejercito.defensa.gob.es/de/Galerias/Imagenes/EjercitoTierra/eventos/centenario_legion/NOTICIAS/ExpoVirtual_CentenarioLegion_09003a9980b649e5.pdf#page=13"];
  const battle=["Gueltat Zemmour · order of battle and sources for October 1981","https://fr.wikipedia.org/wiki/Bataille_de_Gueltat_Zemmour_%28octobre_1981%29"];
  const war=["US Marine Corps University · War and Insurgency in the Western Sahara","https://media.defense.gov/2023/May/04/2003215968/-1/-1/0/2224.PDF#page=52"];
  const cia=["US assessment · Guelta Zemmur and Moroccan reinforcements","https://www.cia.gov/readingroom/docs/CIA-RDP84S00556R000100150003-7.pdf#page=19"];
  const un95=["UN Secretary-General · S/1995/240, paragraphs 31–33","https://documents.un.org/api/symbol/access?l=en&s=S%2F1995%2F240&t=pdf#page=8"];
  const un97=["UN Secretary-General · S/1997/882, paragraphs 42–44","https://documents.un.org/api/symbol/access?l=en&s=S%2F1997%2F882&t=pdf#page=11"];
  const un98=["UN Secretary-General · S/1998/316, military component","https://documents.un.org/api/symbol/access?l=en&s=S%2F1998%2F316&t=pdf#page=3"];
  const un99=["UN Secretary-General · S/1999/875, deployment return","https://documents.un.org/access.nsf/get?DS=S%2F1999%2F875&Lang=E&OpenAgent=#page=4"];
  const early="colonial",garrison="garrisons",ifni="ifni",province="province",conflict="war",peace="ceasefire";
  const page=n=>[chron[0].split(" · ")[0]+` · PDF p. ${n}`,chron[1].split("#")[0]+`#page=${n}`];
  const strength=status=>(kind,short,title,count,scale=1,companyRoll=false)=>({kind,level:"co",short,title,companyRoll,status,roll:[[status,count,"soldier",scale]],note:`${status} strength of ${count} personnel.`});
  const planned=strength("Planned"),deployed=strength("Deployed");
  R(early,1904,"RO","Villa Cisneros · garrison under Francisco Bens","inf","list","Río de Oro · present-day Dakhla",
    "When Captain Francisco Bens arrived, soldiers from the Canary Islands replaced the marines. The historian lists 33 personnel in the detachment, in addition to the captain-governor. The first six include the commander, a medical officer, one sergeant, two corporals and a bugler.",[fort,page(14)],[
      G("Garrison",["hq|list|G|Captain-governor · Francisco Bens",{kind:"inf",level:"co",short:"VC",title:"Villa Cisneros · 33 personnel",roll:[["Command, medical officer and cadres",6,"officer"],["Infantry",23,"rifle"],["Artillery",3,"rifle"],["Medical orderly",1,"rifle"]],note:"The medical officer and the medical orderly appear separately."}])
    ],"January 1904");
  R(early,1926,"M","First Saharan foot mía","inf","co","Cabo Juby · regional headquarters north of the territory",
    "The Royal Order of 27 July raised a company of Sahrawi personnel at Cabo Juby. Its establishment listed four Spanish officers, one local officer, 54 local noncommissioned officers and 54 soldiers. The post supported the wider Spanish Saharan command.",[annual,page(21)],[
      G("Foot company",[{kind:"inf",level:"co",short:"M",title:"Mía de infantería",companyRoll:true,roll:[["Spanish officers",4,"officer"],["Local officer",1,"officer"],["NCOs",54,"rifle"],["Soldiers",54,"rifle"]],note:"The four categories total 113 personnel."}])
    ],"27 July 1926");
  R(early,1928,"P","Tropas de Policía del Sáhara","police","list","Saharan posts",
    "A camel-mounted mía joined the 1926 foot company. The two formed the Saharan police troops. Each mía was a company-sized formation.",[page(22),annual],[
      G("Police troops",["inf|co|P|Foot mía","cav|co|C|Camel mía"],"police")
    ],"10 October 1928");
  R(early,1934,"P","Saharan police · locally recruited personnel","police","list","Spanish Sahara",
    "The military yearbook identifies 196 locally recruited posts. The return excludes Spanish personnel. The first group comprises two caídes and four foakhas. The last includes two musicians, fifteen first-class and 128 second-class askaris.",[annual],[
      G("Establishment",[{kind:"police",level:"co",short:"P",title:"Police troops · local establishment",roll:[["Local command",6,"officer"],["Clerk and medical orderly",2,"rifle"],["Camel handlers",18,"rifle"],["Sergeants and corporals",25,"rifle"],["Askaris",145,"rifle"]],note:"Seven sergeants and eighteen corporals served on this establishment."}],"police")
    ]);
  R(early,1934,"S","Smara camel company","cav","co","Cabo Juby to Smara",
    "Captain Galo Bullón Díaz led the company from Cabo Juby in June. It passed Daora and Sidi Hammed Laarosi before reaching Smara on 15 July.",[page(25)],[
      G("Smara post",["cav|co|M|Camel mía · Captain Bullón"],"cav")
    ],"24 June – 15 July 1934");
  R(garrison,1936,"P","Police troops · mounted elements","police","list","Río de Oro and the northern sector",
    "The 1936 yearbook identifies a mounted escort, a camel company under a captain and lieutenant, and a separate nomad section under another lieutenant. It does not repeat the 1934 personnel table.",[annual],[
      G("Police troops",["cav|list|E|Mounted escort","cav|co|M|Camel company","cav|list|RO|Río de Oro nomad section"],"cav")
    ],"1936 yearbook");
  R(garrison,1939,"A","El Aaiún · postwar garrison","inf","list","El Aaiún",
    "After the Spanish Civil War the garrison included the third tabor of the Ifni riflemen, its specialists and an armoured-car squadron. A tabor corresponded to a battalion. The specialist company is shown separately to identify its role.",[page(27)],[
      G("Tiradores de Ifni",["inf|bn|III|III Tabor · Tiradores de Ifni","support|co|E|Specialist company · part of the tabor"]),
      G("Mobile troops",["recon|co|A|Armoured-car squadron"],"recon")
    ]);
  R(garrison,1939,"SH","Saguia el Hamra nomad group","cav","list","Smara and El Aaiún",
    "The group kept its headquarters at Smara and a detachment at El Aaiún. The 165 personnel included 25 Europeans. The source gives no breakdown by station.",[page(27)],[
      G("Personnel return",[{kind:"cav",level:"co",short:"SH",title:"Grupo Nómada · 165 personnel",roll:[["European personnel",25,"rifle"],["Other personnel",140,"rifle"]],note:"The second row is the balance of the group total."}],"cav")
    ]);
  R(ifni,1957,"XIII","XIII Bandera · coastal detachment","inf","bn","Sidi Aztman, El Aaiún beach",
    "A detachment of the XIII Bandera held the beach position on 25 November. The diagram shows the parent Legion battalion. The detachment’s size is unknown.",[page(42),edchera],[
      G("Spanish Legion",["inf|bn|XIII|XIII Bandera · parent battalion"])
    ],"25 November 1957");
  R(ifni,1958,"XIII","Edchera · 1st Company, XIII Bandera","inf","co","Saguia el Hamra",
    "The Ministry of Defence account identifies 1st Company and its 3rd Section during the withdrawal. Spanish sección here corresponds to a platoon. The personnel grouping is illustrative.",[edchera,page(44)],[
      G("XIII Bandera",["inf|co|1|1st Company","inf|list|3|3rd Section · Brigada Fadrique"])
    ],"13 January 1958");
  R(ifni,1958,"EA","El Aaiún beachhead · reinforcements","marine","list","El Aaiún",
    "The Navy sent a marine company on 20 January and another on 8 February. A group of 105 mm howitzers from the 19th Artillery Regiment arrived between the landings.",[page(44)],[
      G("Infantería de Marina",["marine|co|A|January company","marine|co|B|February company"],"marine"),
      G("Army artillery",["art|bn|19|105/26 howitzer group · 19th Artillery Regiment"],"art")
    ],"January–February 1958");
  R(ifni,1958,"1A","Operation Teide · Legion elements","inf","list","Spanish Sahara",
    "The Legion’s campaign history names IV and XIII Banderas in Subgroup 1-A. This selection covers the two battalions identified together in the Spanish account.",[legion,page(44)],[
      G("Subagrupación 1-A",["inf|bn|IV|IV Bandera","inf|bn|XIII|XIII Bandera"])
    ],"February 1958");
  for(const [n,name,place,units] of [[3,"Don Juan de Austria","El Aaiún",["VII","VIII"]],[4,"Alejandro Farnesio","Villa Cisneros",["IX","X"]]]){
    R(province,1959,n,`Tercio Sahariano · ${name}`,"inf","reg",place,
      "The 1958 reorganisation paired two Legion battalions, a light armoured group and a transported artillery battery in each Saharan tercio. This card shows the resulting garrison structure.",[legion,withdraw],[
        G("Legion infantry",units.map(s=>`inf|bn|${s}|${s} Bandera`)),
        G("Mobile elements",["recon|bn|GL|Light armoured group","art|co|B|Transported artillery battery"],"recon")
      ],"1959 garrison");
  }
  R(province,1975,"ATN","Tropas Nómadas · Capitán La Gándara group","cav","list","Villa Cisneros",
    "The southern group had a headquarters, two mounted companies and a reinforced section on foot. Patrols covered widely separated posts. The letters distinguish the two companies.",[nomads],[
      G("Southern group",["hq|list|HQ|Plana Mayor","cav|co|A|Camel-mounted company A","cav|co|B|Camel-mounted company B","inf|list|S|Reinforced foot section"],"cav")
    ]);
  R(province,1975,"III","Withdrawal from El Aaiún","recon","list","El Aaiún and Villa Cisneros",
    "VIII Bandera and the I/3 Light Saharan Group left Sidi Buia in December. I/3 later moved south to Villa Cisneros. The chronology distinguishes the nomad group from the Legion’s light group.",[page(129),page(130),withdraw],[
      G("3rd Tercio",["inf|bn|VIII|VIII Bandera","recon|bn|I/3|I/3 Light Saharan Group"]),
      G("Tropas Nómadas",["cav|list|I|Group I · embarked at Villa Cisneros on 30 December"],"cav")
    ],"December 1975");
  R(conflict,1976,"GL","Last Spanish light groups","recon","list","Villa Cisneros",
    "The Legion history dates the departure of the first group to 4 January and the second to 11 January. The two entries show the last stage of the Spanish withdrawal.",[withdraw],[
      G("Legion cavalry",["recon|bn|I|1st Light Saharan Group","recon|bn|II|2nd Light Saharan Group"],"recon")
    ],"January 1976","es");
  R(conflict,1976,"MR","Mauritanian forces · southern sector","inf","list","Aargub and Villa Cisneros",
    "The January chronology places Mauritanian troops at Aargub on the approach to Villa Cisneros and records Moroccan assistance. The report does not name a battalion or give its establishment.",[page(131),page(132),war],[
      G("Southern sector",["inf|list|MR|Mauritanian contingent at Aargub","hq|list|VC|Mauritanian administration at Villa Cisneros"])
    ],"January 1976","mr");
  R(conflict,1981,"4","Guelta Zemmur · Moroccan garrison","motor","reg","Guelta Zemmur",
    "The 4th Motorised Infantry Regiment provided three battalions. The garrison also had engineers, AML armoured cars, 120 mm mortars, antitank missiles and 105 mm artillery.",[battle,cia],[
      G("4th Motorised Infantry Regiment",[1,2,3].map(n=>`motor|bn|${n}|Motorised infantry battalion ${n}`),"motor"),
      G("Garrison support",["pioneer|co|G|Engineer company","recon|list|A|Two AML groups","mortar|co|M|120 mm mortar battery","at|list|T|TOW platoon","art|list|A|105 mm artillery"],"support")
    ],"October 1981","ma");
  R(conflict,1981,"6","Guelta Zemmur · Moroccan relief column","motor","list","Guelta Zemmur",
    "Colonel Ghoujdami’s 6th Motorised Infantry Regiment brought two AML groups and heavy fire support. The artillery came from the 6th Royal Artillery Group.",[battle],[
      G("Relief force",["motor|reg|6|6th Motorised Infantry Regiment","recon|list|A|Two AML groups","heavy|bn|6|6th Royal Artillery Group · 155 mm guns"],"motor")
    ],"October 1981","ma");
  R(conflict,1981,"2","Guelta Zemmur · Sahrawi mobile forces","mech","list","Guelta Zemmur",
    "The account identifies elements from regions 1 to 4 plus a company from region 5. The vehicle figures apply to the second region. The diagrams illustrate how crews and platoons might have shared the equipment.",[battle,cia],[
      G("2nd Military Region",["mech|list|B|Mobile battalion · 30 BTRs and 30 Cascavels",
        {kind:"mech",level:"co",short:"M",title:"BMP-1 company · 20 vehicles",carriers:20,note:"Four groups of five illustrate the twenty BMP-1s. Crews only."},
        {kind:"armor",level:"co",short:"T",title:"Tank company · ten T-54 and T-55 tanks",tanks:10,note:"One T-55 profile represents both types. The allocation of tanks is illustrative."}],"mech"),
      G("Other formations",["inf|list|R|Elements of 1st, 3rd and 4th Military Regions","inf|co|3|3rd Company · 5th Military Region","art|list|A|Artillery companies","aa|list|AA|Air defence companies"])
    ],"October 1981","polisario");
  R(peace,1991,"UN","MINURSO · original deployment plan","command","list","Western Sahara",
    "The initial UN plan provided for 1,695 military personnel. These are planned strengths. The 1995 card shows the much smaller contingent actually present.",[un95,un97],[
      G("Monitoring and infantry",[planned("inf","MO","Military observers",550,5),planned("inf","B","Infantry battalion",700,5)]),
      G("Mission support",[planned("air","A","Air support group",110),planned("signal","S","Signals unit",45),planned("medical","M","Medical unit",50),planned("police","MP","Military police company",40,1,true),planned("train","L","Logistics battalion",200,2)],"support")
    ],"April 1991 plan","minurso");
  R(peace,1995,"UN","MINURSO · deployed strength","command","list","Western Sahara",
    "The Secretary-General reported 288 military personnel monitoring the ceasefire in March, including 240 observers. The figures cover military personnel only.",[un95],[
      G("Mission personnel",[deployed("inf","MO","Military observers",240,2),deployed("support","S","Military support",48)])
    ],"30 March 1995","minurso");
  R(peace,1997,"UN","MINURSO · revised military plan","command","list","Western Sahara",
    "The proposed expansion called for 1,850 personnel. The planned 800-person infantry battalion included four deployable companies. The UN gave no separate strength per company. The 1998 and 1999 returns show actual mission strengths.",[un97],[
      G("Observers and infantry",[planned("inf","MO","Military observers",550,5),{kind:"inf",level:"bn",short:"B",title:"Infantry battalion · 800 planned",note:"Four deployable companies",companies:4,personnel:800,status:"Planned",deployableOnly:true}]),
      G("Planned support",[planned("signal","S","Communications company",130,1,true),planned("medical","M","Medical unit",50),planned("police","MP","Military police company",40,1,true),planned("train","L","Logistics company",130,1,true),planned("pioneer","E","Engineer company",150,1,true)],"support")
    ],"1997 proposal","minurso");
  for(const [y,date,ref] of [[1998,"6 April 1998",un98],[1999,"9 August 1999",un99]]){
    R(peace,y,"UN","MINURSO · military component","command","list","Western Sahara",
      "The UN counted 230 military observers and other military personnel combined. Civilian police and election staff fall outside this total.",[ref],[
        G("Mission personnel",[deployed("inf","UN","Deployed military personnel",230,2)])
      ],date,"minurso");
  }
})();
