"use strict";
(()=>{
  const {R,G}=window.Century;
  const early="colonial",w1="world-war-i",inter="interwar",w2="world-war-ii",post="transition",army="independence",late="regional";
  const btoc=["Bataillon de tirailleurs de l’Oubangui-Chari · history and stations","https://fr.wikipedia.org/wiki/Bataillon_de_tirailleurs_de_l%27Oubangui-Chari"];
  const bm2=["Ordre de la Libération · Bataillon de marche n° 2","https://www.ordredelaliberation.fr/les-unites-militaires-compagnon/bataillon-de-marche-n2"];
  const dia=["US Defense Intelligence Agency · Central African Republic, armed forces","https://www.dia.mil/FOIA/FOIA-Electronic-Reading-Room/FileId/238464/#page=79"];
  const field=["Jean Balazuc · Opérations Almandin, 1996","https://legionetrangere.fr/la-fsale/actualites-de-la-fsale/4761-jean-balazuc-fiche-153-operations-almandin-en-republique-centrale-dafrique-1996.html"];
  const companies=posts=>posts.map((p,i)=>"inf|co|"+(i+1)+"|"+(i+1)+(i?"e":"re")+" compagnie"+(p?" · "+p:""));
  R(early,1908,"OC","Bataillon de l’Oubangui-Chari · formation","inf","bn","Bangui",
    "Two companies raised at Dakar joined the former 3rd Company of the Middle Congo battalion. The new battalion established its headquarters at Bangui.",[btoc],[
      G("Founding companies",companies(["Dakar contingent","Dakar contingent","from Moyen-Congo"]))
    ],"1 October 1908");
  R(early,1911,"OC","Bataillon de l’Oubangui-Chari · expansion","inf","bn","Bangui and outstations",
    "The 4th Company arrived in 1909. Two further companies brought the battalion to six in 1911. A photograph from about 1910 records a detachment of the 3rd at Mobaye.",[btoc],[
      G("Six-company battalion",companies(["","","Mobaye detachment","","",""]))
    ]);
  R(w1,1914,"3","AEF Battalion n° 3 · Kamerun mobilisation","inf","bn","Bangui and the Kamerun frontier",
    "The 4th Company of the Middle Congo battalion became the 7th Company here. Five of the seven companies served in the campaign. The chart shows the full battalion and the documented stations of three companies.",[btoc,["French colonial army · 1914 stations in Equatorial Africa","https://fortifsere.fr/fortiffsere/armee1914/index_fichiers/Page2837.html"]],[
      G("Bataillon de l’Oubangui-Chari",companies(["","Bangui","","Dar Kouti","M’Poko","","from Moyen-Congo"]))
    ]);
  R(w1,1916,"3","Neukamerun · occupation companies","inf","list","Former German border districts",
    "The field force returned to Oubangui-Chari in June. Two companies remained in the districts that France had ceded to Germany in 1911.",[btoc],[
      G("Occupation detachments",["inf|co|1|1re compagnie","inf|co|5|5e compagnie"])
    ],"June 1916");
  R(inter,1922,"2","Middle Congo battalion · Bangui headquarters","inf","bn","Bangui",
    "The Oubangui-Chari battalion disbanded. Its three remaining companies came under the Middle Congo battalion, which transferred its headquarters to Bangui. The Chad regiment took over the companies a year later. Letters distinguish the three positions.",[btoc,["Bataillon du Moyen-Congo · transfer to Bangui","https://fr.wikipedia.org/wiki/Bataillon_de_tirailleurs_du_Congo-Gabon"]],[
      G("AEF Battalion n° 2",["hq|list|HQ|Headquarters · Bangui",...[..."ABC"].map(s=>"inf|co|"+s+"|Former Oubangui-Chari company "+s)])
    ],"1 January 1922");
  R(inter,1931,"OC","Bataillon de tirailleurs de l’Oubangui-Chari","inf","bn","Oubangui-Chari",
    "The colonial administration re-established a separate battalion following uprisings in the Bouar region. Its pre-mobilisation strength reached four companies by early 1939.",[btoc],[
      G("Reconstituted command",["inf|bn|OC|Bataillon de tirailleurs de l’Oubangui-Chari"])
    ]);
  R(w2,1939,"OC","Mobilisation · active and reserve battalions","inf","list","Bangui and Berbérati",
    "The existing battalion divided into two commands. The reserve used the title Bataillon de tirailleurs sénégalais de l’Oubangui-Chari.",[btoc],[
      G("Mobilised units",["inf|bn|OC|Bataillon de tirailleurs de l’Oubangui-Chari","inf|bn|R|Bataillon de tirailleurs sénégalais de l’Oubangui-Chari · reserve"])
    ],"September 1939");
  R(w2,1940,"2","BM 2 · founding companies","inf","bn","Bangui",
    "Commandant de Roux formed BM 2 with 25 officers, 115 NCOs and more than 800 African soldiers. The three rifle companies appear under their original commanders. Lieutenant Bourgoin led the separate raiding group.",[bm2,btoc],[
      G("Bataillon de marche de l’Oubangui-Chari",["inf|co|A|Voltigeurs · Captain Amiel","inf|co|H|Voltigeurs · Lieutenant Hautefeuille","inf|co|F|Voltigeurs · Lieutenant Féraud","support|co|L|Heavy company · Captain de Bricourt","recon|list|GF|Groupe franc · Lieutenant Bourgoin"])
    ],"1 November 1940","free-france");
  R(w2,1941,"5","5e compagnie · Mayadine","inf","co","Euphrates valley, Syria",
    "The battalion history identifies the 5th Company in the fighting at Mayadine after the Syrian campaign. Amiel took command of the battalion the following month.",[bm2],[
      G("Bataillon de marche n° 2",["inf|co|5|5e compagnie · BM 2"],"inf","bn","2")
    ],"29 September 1941","free-france");
  R(w2,1942,"2","BM 2 · Bir Hakeim","inf","bn","Libya",
    "The Oubangui-Chari battalion served in the defence of Bir Hakeim with the 1st Free French Brigade. The battalion chart illustrates its field organisation.",[bm2],[
      G("1re brigade française libre",["inf|bn|2|Bataillon de marche n° 2"],"inf","brigade","1")
    ],"May–June 1942","free-france");
  R(w2,1945,"2","BM 2 · Royan and Didonne","inf","bn","Atlantic coast, France",
    "At Royan the battalion fielded five companies, including the headquarters and heavy companies. Letters distinguish the three rifle companies. The battalion fought at Didonne on 15 and 16 April.",[bm2],[
      G("Bataillon de marche n° 2",["hq|co|HR|Compagnie hors rang","inf|co|A|Rifle company A","inf|co|B|Rifle company B","inf|co|C|Rifle company C","support|co|L|Compagnie lourde"])
    ],"April 1945","fr");
  R(post,1946,"O","Bataillon de tirailleurs de l’Oubangui","inf","bn","Bangui and Bouar",
    "The postwar garrison covered Bangui and Bouar. It also supplied a separate field battalion, the Bataillon de marche de l’Oubangui-Chari.",[btoc],[
      G("Garrison and field battalion",["inf|bn|O|Bataillon de tirailleurs de l’Oubangui","inf|bn|M|Bataillon de marche de l’Oubangui-Chari"])
    ]);
  R(post,1948,"CP","Compagnie portée autonome de l’Oubangui-Chari","motor","co","Oubangui-Chari",
    "The autonomous battalion contracted to a single motorised company. In 1951 that company joined the Bangui transition and garrison company to rebuild the battalion.",[btoc],[
      G("Independent company",["motor|co|CP|Compagnie portée autonome"],"motor")
    ]);
  R(post,1958,"13","13e bataillon d’infanterie de marine","marine","bn","Oubangui-Chari and Cameroon",
    "A company from the battalion served in Sanaga-Maritime from March and in the Bamiléké region from October. The parent unit took the number 13 in December. Its 3rd Company left Cameroon in 1960.",[btoc],[
      G("Regional command",["marine|bn|13|13e BIMa · former BTOC"],"marine"),
      G("Detached company",["marine|co|3|3e compagnie · Cameroon"],"marine")
    ],"1 December 1958");
  R(army,1965,"RC","Army and presidential security · New Year’s Eve","army","list","Bangui",
    "Jean-Bédel Bokassa commanded the army. The government had also formed a 500-strong gendarmerie under Jean Izamo and a separate Presidential Guard of 120. The guard figure represents the whole force.",[["Saint-Sylvestre coup · army, gendarmerie and guard","https://fr.wikipedia.org/wiki/Coup_d%27%C3%89tat_de_la_Saint-Sylvestre"]],[
      G("Separate commands",["hq|list|EM|Army headquarters · Bokassa","police|list|G|Gendarmerie · Izamo",{kind:"guards",level:"co",short:"GP",title:"Presidential Guard",roll:[["Personnel",120,"soldier"]]}])
    ],"31 December 1965");
  R(army,1984,"FA","Forces armées centrafricaines · combat regiments","army","army","Bangui and planned territorial stations",
    "The army return counts 3,200 personnel. The territorial regiment planned one company at each of four towns and headquarters at Bambari. The army also held nine former navy patrol craft. Letters indicate company positions.",[dia],[
      G("Parachute intervention regiment",[..."ABC"].map(s=>"airborne|co|"+s+"|Parachute company "+s),"airborne","reg","IP"),
      G("Territorial defence regiment",["Bambari","Bangassou","Bossangoa","Berbérati"].map((s,i)=>"inf|co|"+"ABCD"[i]+"|Company · "+s+"|Planned station"),"inf","reg","DT"),
      G("River forces",["marine|co|F|Riverine company"],"marine")
    ],"Mid-1980s");
  R(army,1984,"GN","Gendarmerie · airfields and mobile legion","police","list","Central African Republic",
    "The gendarmerie had 1,600 personnel. Each airfield security company had 130. Three mobile squadrons were operational and a fourth held reinforcements. Letters distinguish positions.",[dia],[
      G("Airfield security",[..."ABC"].map(s=>({kind:"police",level:"co",short:s,title:"Airfield company "+s,companyRoll:true,roll:[["Personnel",130,"soldier"]]})),"police"),
      G("Mobile legion",[..."ABCD"].map(s=>"police|co|"+s+"|Squadron "+s+(s==="D"?" · reinforcements":"")),"police"),
      G("Territorial legion",["hq|list|R|Four regional headquarters","command|list|I|Military intelligence unit"],"police")
    ],"Mid-1980s");
  R(late,1996,"FA","Camp Kassaï · two FACA regiments","army","list","Bangui",
    "On 18 May, NCOs from two army regiments resisted disarmament by presidential security personnel. These are the parent units identified in the campaign account. Only elements of each took part. Their internal charts are illustrative.",[field,["Small Arms Survey · The Central African Republic and Small Arms","https://ecofaune.org/IMG/pdf/sas-central-african-republic-and-small-arms.pdf#page=31"]],[
      G("Parent regiments",["inf|reg|MI|Régiment mixte d’intervention","inf|reg|DT|Régiment de défense opérationnelle du territoire"]),
      G("Presidential security",["guards|list|GP|Presidential security personnel"])
    ],"18 May 1996");
  R("regional",1998,"CF","Election security · FACA support","inf","list","Central African Republic",
    "The Central African armed forces provided 150 additional personnel for the elections. The UN lists them separately from its 1,362 mission personnel.",[["United Nations · S/1998/1203, annex, MINURCA strength by country","https://digitallibrary.un.org/record/266262/files/S_1998_1203-EN.pdf#page=14"]],[
      G("National election support",[{kind:"inf",level:"co",short:"CF",title:"FACA · 150 personnel",note:"This chart represents the entire reported contribution.",roll:[["Troops",150,"soldier"]]}])
    ],"17 December 1998");
})();
