"use strict";
(()=>{
  const {R,G}=window.Century;
  const old="sultanate", pre="protectorate", war="world-war-ii", transition="independence", post="kingdom";
  const sources={
    1:"https://www.les-tirailleurs.fr/documents/b3e6f841-4e6f-43b7-9c86-f90d0f117af5/telecharger",
    2:"https://www.les-tirailleurs.fr/documents/4c7712a3-4729-456d-95f7-2503f8906d96/telecharger",
    3:"https://www.les-tirailleurs.fr/documents/f3f46c8e-2598-4104-b6e5-59cf93111c9b/telecharger",
    4:"https://www.les-tirailleurs.fr/documents/22d24eb2-8286-4f9a-85eb-0457090590a9/telecharger"
  };
  const hist=(n,p)=>["Éric de Fleurian · "+n+"e RTM, PDF p. "+p,sources[n]+"#page="+p];
  const goums=p=>["Éric de Fleurian · Moroccan goums, PDF p. "+p,"https://www.les-tirailleurs.fr/documents/bcd31623-159c-411c-9a0a-32e64c387e97/telecharger#page="+p];
  const italy=["Nafziger · French Expeditionary Corps in Italy","https://www.generalstaff.org/NAF/Pt_I_1943-1945/944feaa.pdf"];
  const reg=(n,ids)=>G(n+" Moroccan Tirailleurs",ids.map(x=>"inf|bn|"+x+"|Battalion "+x+", "+n+" Moroccan Tirailleurs"),"inf","reg",n);
  const goum=n=>"inf|co|"+n+"|Moroccan Goum "+n;
  const tabor=(n,ids,h="GCE")=>G("Tabor "+n,["hq|co|"+h+"|Command and support goum",...ids.map(goum)],"inf","bn",n);
  const span=["Spanish Army · origins of the Melilla Regulares","https://ejercito.defensa.gob.es/noticias/2015/11/4690_regulares_melilla_100.html"];

  R(old,1907,"TG","Tangier · Moroccan police tabors","command","list","Tangier",
    "The Franco-Spanish agreement of 27 February called for two locally recruited tabors. French officers supervised the outer district and Spanish officers the city. The figures cover the Moroccan ranks described in the agreement.",[["Italian Navy historical bulletin · Tangier, note 4","https://www.marina.difesa.it/media-cultura/editoria/bollettino/Documents/2011/settembre/tamburini.pdf#page=3"]],[
    G("Tabor 1 · outer district",["inf|co|I|Foot contingent|250 soldiers","cav|co|C|Mounted contingent|200 riders","art|list|A|Artillery detachment|20 gunners"],"inf","bn",1),
    G("Tabor 2 · urban police",["inf|co|II|Urban contingent|250 soldiers"],"inf","bn",2)
  ],"February 1907 · planned establishment");
  R(old,1908,"GM","First six Moroccan goums","inf","list","Chaouia",
    "French forces organized six locally recruited company-sized units in November. The stations below predate the protectorate.",[goums(3),goums(11)],[
    G("Original stations",["Sidi Bou Beker","Kasbah des Oulad Saïd","Settat","Kasbah Ben Ahmed","Camp du Boucheron","Camp Boulhaut"].map((s,i)=>goum(i+1)+"|"+s))
  ],"1 November 1908","fr");
  R(old,1911,"GM","Auxiliary goums · expansion","inf","list","Chaouia and northern Morocco",
    "Each original goum raised an auxiliary unit with the same number and the suffix bis. In September 1912 they became goums 7 through 12.",[goums(3),goums(11)],[
    G("Auxiliary units",["Meknès","Camp Petitjean","Mehdia","Camp Bataille","Tiflet","N’Kheila"].map((s,i)=>goum((i+1)+" bis")+"|"+s))
  ],"1 November 1911","fr");

  R(pre,1914,1,"Moroccan chasseurs · field regiment","inf","reg","Aisne, France",
    "The survivors of two regiments combined after the battles of the Ourcq and Soissons. A third battalion formed in November with reinforcements from Arles and returning wounded.",[hist(1,3)],[
    G("Field battalions",["inf|bn|1|I Battalion|From 1st Chasseurs","inf|bn|2|II Battalion|From 2nd Chasseurs","inf|bn|3|III Battalion|Reformed on 5 November"])
  ],"5 November 1914","fr");
  R(pre,1915,"ME","Regulares · Melilla Group","inf","reg","Spanish zone · Melilla",
    "The Spanish Army organized this group around the Alhucemas police tabor. The original 1911 Melilla force had already moved west to Yebala.",[span],[
    G("Infantry tabors",["inf|bn|I|First infantry tabor|Three companies||3","inf|bn|II|Second infantry tabor|Three companies||3"]),
    G("Mounted troops",["cav|bn|C|Cavalry tabor|Three squadrons||3"],"cav")
  ],"1915","es");
  R(pre,1918,2,"2nd Moroccan Tirailleurs · formation","inf","reg","Western Front",
    "The 1st and 4th Battalions came from Morocco. The 2nd transferred from the first field regiment in February.",[hist(1,3),hist(2,3)],[reg(2,[1,2,4])],"February 1918","fr");
  R(pre,1918,1,"1st Moroccan Tirailleurs · Armistice","inf","reg","Western Front",
    "The 6th Battalion returned to the regiment on 1 November. The 3rd, 6th and 9th remained together through the Armistice.",[hist(1,3)],[reg(1,[3,6,9])],"11 November 1918","fr");
  R(pre,1920,"RTM","New Moroccan field regiments","inf","list","Morocco",
    "France raised the 3rd and 4th field regiments in Morocco on the same day using six existing Moroccan battalions.",[hist(3,3),hist(4,3)],[reg(3,[5,7,12]),reg(4,[8,10,11])],"1 January 1920","fr");
  R(pre,1935,3,"3rd Moroccan Tirailleurs · reactivation","inf","reg","France",
    "After the 1934 dissolution, two battalions from other regiments and one newly formed battalion from Morocco provided the new 3rd.",[hist(3,3)],[
    G("Contributing battalions",["inf|bn|4/5|IV Battalion, 5th Moroccan Tirailleurs","inf|bn|4/6|IV Battalion, 6th Moroccan Tirailleurs","inf|bn|N|New battalion raised in Morocco"])
  ],"1 June 1935","fr");
  R(pre,1939,4,"4th Moroccan Tirailleurs · mobilization","inf","reg","Morocco",
    "The original 2nd Battalion went to the new 9th Regiment. V became II, IV became III and III became IV.",[hist(4,3)],[reg(4,[1,2,3,4])],"1 September 1939","fr");

  R(war,1940,"RTM","Armistice army · Moroccan regiments","inf","list","Morocco",
    "Reconstruction in Morocco drew on regional formations and training companies. The earlier battalion numbers show where the new units came from.",[hist(2,3),hist(4,3)],[
    G("2nd Moroccan Tirailleurs",["V","XII","XIII"].map((n,i)=>"inf|bn|"+(i+1)+"|Battalion "+(i+1)+"|Former Battalion "+n),"inf","reg",2),
    G("4th Moroccan Tirailleurs",["XII with one company of XI","V","IV"].map((n,i)=>"inf|bn|"+(i+1)+"|Battalion "+(i+1)+"|Former Battalion "+n),"inf","reg",4)
  ],"1 November 1940","fr");
  R(war,1943,4,"4th Tabor · Sicily","inf","bn","Sicily",
    "The independent tabor retained its Tunisian campaign organization for the Sicily landings. A goum was the company-sized element of a tabor.",[goums(8)],[tabor(4,[66,67,68])],"13 July–4 September 1943","fr");
  [[1,"Italy",[[2,[51,61,62]],[3,[4,65,101]],[12,[12,63,64]]]],
   [2,"Elba",[[1,[58,59,60]],[6,[8,11,73]],[15,[39,47,74]]]],
   [3,"Italy",[[9,[81,82,83]],[10,[84,85,86]],[17,[14,18,22]]]],
   [4,"Italy",[[5,[41,70,71]],[8,[78,79,80]],[11,[88,89,93]]]]
  ].forEach(([n,place,units])=>R(war,1944,n,"Moroccan Tabor Group "+n+" · "+place,"inf","reg",place,
    "Each group fielded its own command and support goum. Its three tabors each had another command and support goum and three line goums.",[goums(8),goums(27)],[
    G("Group headquarters",["hq|co|GCE|Group command and support goum"],"hq"),...units.map(([t,ids])=>tabor(t,ids))
  ],n===2?"17–20 June 1944":"May 1944","fr"));
  [[2,"2nd Moroccan Infantry Division",[4,5,8],3,63],[4,"4th Moroccan Mountain Division",[1,2,6],4,69]].forEach(([n,title,ns,s,a])=>
    R(war,1944,n,title,"inf","division","Italy · Garigliano",
      "The French Expeditionary Corps return identifies the three infantry regiments and their supporting Moroccan spahis and artillery.",[italy],[
      G("Infantry",ns.map(x=>"inf|reg|"+x+"|"+x+" Moroccan Tirailleurs")),
      G("Divisional troops",["recon|bn|"+s+"|"+s+" Moroccan Spahis|||4","art|reg|"+a+"|"+a+" Artillery Regiment"],"command")
    ],"11 May 1944","fr"));

  R(transition,1947,3,"3rd Moroccan Tirailleurs · Vendée","inf","reg","Fontenay-le-Comte and La Roche-sur-Yon",
    "Three battalions of Moroccan recruits formed the regiment in France. Two were based with headquarters at Fontenay-le-Comte.",[hist(3,3)],[reg(3,[62,63,64])],"15 December 1947","fr");
  R(transition,1950,"GTM","Moroccan tabors in Indochina · Route 4","inf","list","Indochina",
    "These tabors served together in September. The 8th left in October. The 1st and 11th each lost a goum in the Route 4 fighting and replaced it in 1951.",[goums(9)],[
    tabor(8,[78,79,80],"GCAT"),tabor(3,[4,36,51],"GCAT"),tabor(1,[58,59,60],"GCAT"),tabor(11,[3,5,8],"GCAT")
  ],"September 1950","fr");
  R(transition,1953,"GTM","Moroccan tabors in Indochina · relief formations","inf","list","Indochina",
    "The 9th, 5th and 2nd Tabors arrived during 1952. Each deployed with a separately numbered headquarters and support goum.",[goums(9)],[
    tabor(9,[9,42,46],"17"),tabor(5,[7,10,32],"38"),tabor(2,[21,33,66],"15")
  ],"1953","fr");
  const transfers=[
    ["Casablanca",[[15,2],[16,3],[17,0],[18,4],[50,5]]],
    ["N’Kheila",[[20,4],[47,2],[52,8],[60,10]]],
    ["Fez",[[21,2],[23,3],[51,12],[53,30],[58,5],[59,14]]],
    ["Khénifra",[[4,2],[54,18],[66,19]]],
    ["Marrakesh",[[8,0],[11,5],[48,23],[61,22],[106,4]]],
    ["Kasbah Tadla",[[1,6],[12,0],[42,28]]],
    ["Oujda",[[3,2],[19,3],[26,4],[33,0],[46,35]]],
    ["Taza",[[31,39],[45,36],[62,37],[74,3],[105,5]]],
    ["Agadir",[[7,5],[24,4],[30,0]]],
    ["Ouezzane",[[2,4],[6,2]]]
  ];
  R(transition,1956,"FAR","Royal Armed Forces · formation from the goums","inf","army","Morocco",
    "Former goums joined the new army alongside troops from the Spanish zone and the northern Liberation Army. The regimental historian marks this transfer list as incomplete and uncertain. It gives no company number for Goum 49 at Kasbah Tadla.",
    [goums(10),["Le Monde · formation of the Royal Armed Forces","https://www.lemonde.fr/archives/article/1958/08/18/l-armee-est-elle-au-maroc-un-element-de-la-stabilite-monarchique_2300711_1819218.html"]],transfers.map(([place,rows],i)=>
    G("Battalion "+(i+1)+" · "+place,rows.map(([old,n])=>(n?"inf|co|"+n+"|Company "+n:"hq|co|HQ|Command and support company")+"|Former "+(old>100?"cavalry ":"")+"Goum "+old),"inf","bn",i+1)
  ),"May 1956 · provisional identifications");

  R(post,1960,"ONU","Moroccan brigade · UN Operation in the Congo","inf","brigade","Léopoldville and Katanga",
    "The UN location return places headquarters in Léopoldville. It records two companies from the 2nd Battalion detached to Katanga. Station labels identify the detachments where no company number appears.",
    [["UN · S/4531, annex 1, location returns","https://digitallibrary.un.org/record/620382/files/S_4531-EN.pdf#page=28"]],[
    G("1st Battalion · Thysville",["inf|co|M|Matadi company","inf|co|S|Songololo company headquarters|With one platoon","inf|list|B|Boende platoon"],"inf","bn",1),
    G("2nd Battalion · Kikwit",["inf|co|L|Leverville company","inf|co|P|Popokabaka company headquarters|With two platoons","inf|co|J|Jadotville company headquarters|Katanga","inf|co|LU|Lubudi company headquarters|Katanga"],"inf","bn",2),
    G("3rd Battalion · Kolwezi",["inf|co|D|Dilolo company headquarters|With one platoon","inf|list|N|Nzilo platoon"],"inf","bn",3),
    G("Airborne troops",["airborne|co|P|Parachute company · Coquilhatville"],"airborne")
  ],"1960 · ONUC return");
  R(post,1973,"SY","Moroccan expeditionary battalion · Syria","inf","list","Latakia, Syria",
    "A contemporary dispatch reported a Moroccan battalion arriving by sea in March. The report predates the October war and gives no battalion number.",[["Jewish Telegraphic Agency · dispatch of 23 March","https://www.jta.org/archive/report-moroccan-army-battalion-in-syria-to-fight-against-israel"]],[
    G("Reported arrival",["inf|bn|MA|Moroccan Army battalion"])
  ],"March 1973");
  R(post,1979,14,"Mahbès garrison · Western Sahara","motor","list","Mahbès",
    "The garrison included infantry from the 14th Regiment, field artillery and an armoured squadron. The account lists four AMX-13 tanks present on the day of the battle.",[["Battle of Mahbès · garrison","https://fr.wikipedia.org/wiki/Bataille_de_Mahb%C3%A8s_%281979%29"]],[
    G("Garrison",["motor|bn|14|Battalion, 14th Motorized Infantry Regiment","art|co|FA|Artillery battery","armor|co|T|Armoured squadron|AMX-13 light tanks","at|list|AT|TOW anti-tank weapons"])
  ],"14 October 1979");
  R(post,1980,"LR","Larak column · Ras-el-Khanfra","motor","list","Western Sahara",
    "Colonel Mohamed Ben Othman commanded the Larak column. The battle account names three contributing regiments. Their charts represent the parent units, only elements of which took part.",[["Ras-el-Khanfra · Moroccan forces","https://fr.wikipedia.org/wiki/Bataille_de_Ras-el-Khanfra_%281980%29"]],[
    G("Contributing regiments",[6,8,10].map(n=>"motor|reg|"+n+"|"+n+" Motorized Infantry Regiment"),"motor")
  ],"1980");
  R(post,1991,6,"6th Infantry Regiment · Gulf War","inf","list","Saudi–Kuwaiti border",
    "The CSIS coalition roster places the Moroccan regiment in Task Force Tariq alongside Saudi marines and Senegalese infantry.",[["CSIS · Desert Storm coalition order of battle","https://csis-website-prod.s3.amazonaws.com/s3fs-public/160628_Lessons_of_the_Gulf_War_1990-1991_full.pdf#page=539"]],[
    G("Joint Forces Command East · Task Force Tariq",["inf|reg|6|6th Infantry Regiment · Morocco"])
  ],"February 1991");
  R(post,1999,"BIH","Moroccan contingents · Bosnia and Herzegovina","inf","list","Bosnia and Herzegovina",
    "NATO’s 1999 review records Moroccan service with both implementation and stabilization forces. These are successive missions.",[["NATO · Washington summit reader’s guide, p. 102","https://archives.nato.int/uploads/r/null/1/3/137978/0340_The_Reader_s_Guide_to_the_NATO_Summit_in_Washington_1999_ENG.pdf#page=102"]],[
    G("Mission sequence",["inf|list|IF|Implementation Force · IFOR","inf|list|SF|Stabilisation Force · SFOR"])
  ],"1996–99 · service review");
})();
