"use strict";
(()=>{
  const {R,G}=window.Century;
  const lineage=["Côte d’Ivoire battalion · company stations and reorganisations","https://fr.wikipedia.org/wiki/Bataillon_de_tirailleurs_s%C3%A9n%C3%A9galais_de_la_C%C3%B4te_d%27Ivoire"];
  const rts=["1er RTS · company stations, 1911","https://fr.wikipedia.org/wiki/1er_r%C3%A9giment_de_tirailleurs_s%C3%A9n%C3%A9galais"];
  const posts=["Fortif’Séré · French colonial troops in 1914","https://fortifsere.fr/fortiffsere/armee1914/index_fichiers/Page2837.html"];
  const upper=["Upper Volta battalion · title changes and garrisons","https://fr.wikipedia.org/wiki/Bataillon_autonome_de_Haute-Volta"];
  const naf=["George Nafziger · French Forces in West Africa, 12 August 1943, pp. 2–3 (local collection)",""];
  const marines=["L’Ancre d’Or · battalions of marine infantry, 1958 conversion table","https://www.troupesdemarine-ancredor.org/wp-content/uploads/2020/09/BIC-BIMa_V2_compressed.pdf#page=4"];
  const army=["Kadet · the founding of the Ivorian army","https://api.pageplace.de/preview/DT0400.9782296472235_A24226370/preview-9782296472235_A24226370.pdf#page=32"];
  const dia=["US Defense Intelligence Agency · Côte d’Ivoire, armed forces and organisation","https://www.dia.mil/FOIA/FOIA-Electronic-Reading-Room/FileId/238464/#page=215"];
  const study=["Library of Congress · Côte d’Ivoire, a country study","https://tile.loc.gov/storage-services/master/frd/frdcstdy/co/cotedivoirecount00hand_0/cotedivoirecount00hand_0.pdf#page=236"];
  const command=["Mathias Doué · assignments at Akouédo","https://fr.wikipedia.org/wiki/Mathias_Dou%C3%A9"];
  const early="colonial",ww="world-war-ii",post="transition",ind="independence";
  const date="12 August 1943";
  R(early,1902,"CI","Côte d’Ivoire battalion · company stations","inf","bn","Baoulé country and Kong district",
    "The battalion began with four companies. The 1st, 2nd and 4th operated in Baoulé country, while the 3rd covered the northern district of Kong. The named posts are examples from each company’s station list.",[lineage],[
      G("Baoulé",["inf|co|1|1st Company · Captain Privey|Bouaké and Assekro","inf|co|2|2nd Company · Captain Conrad|Languassou and Simbo","inf|co|4|4th Company · Captain Garnier|Kokumbo and Bonzi"]),
      G("Kong",["inf|co|3|3rd Company · Captain Moreau|Kong, Mankono, Odienné and other posts"])
    ],"1 January 1902");
  R(early,1904,"4","Transfer to the 4e RTS","inf","reg","Grand-Lahou",
    "The four local companies entered the new regiment. The first two changed numbers. This roster follows the Côte d’Ivoire contingent alone.",[lineage],[
      G("Former territorial battalion",[5,6,3,4].map((n,i)=>`inf|co|${n}|Company ${n} · 4e RTS|Former company ${i+1}`))
    ],"1 April 1904");
  R(early,1906,"CI","Côte d’Ivoire battalion · re-formation","inf","bn","Grand-Lahou",
    "Five companies from the 4e RTS formed the battalion. The return counts 755 personnel in all. The 1st Company subsequently left for Dakar in May 1908.",[lineage],[
      G("Reassigned companies",[8,6,3,4,5].map((n,i)=>`inf|co|${i+1}|Company ${i+1}|Former Company ${n} of the 4e RTS`))
    ],"1 October 1906");
  R(early,1911,"1","1er RTS · companies in Côte d’Ivoire","inf","list","Western and central posts",
    "Order 42 placed five of the regiment’s companies in Côte d’Ivoire. The posts identify them here. The other six were in Senegal and Mauritania.",[rts],[
      G("Company stations",["Bouaflé","Zuénoula","Daloa","Sinfra","Oumé"].map((s,i)=>`inf|co|${i+1}|${s} company`))
    ],"31 May 1911");
  R("world-war-i",1914,"3","3e régiment de tirailleurs sénégalais","inf","reg","Grand-Lahou",
    "The station return places the regiment’s headquarters at Grand-Lahou. One battalion operated in Côte d’Ivoire while the other covered posts in Niger.",[posts],[
      G("Regimental dispositions",["inf|bn|CI|Côte d’Ivoire battalion","inf|bn|N|Niger battalion · detached"])
    ]);
  R("interwar",1919,"5","Bataillon de tirailleurs sénégalais No. 5","inf","bn","Côte d’Ivoire",
    "The postwar territorial battalion took number 5. It remained a separate formation from No. 6 in Upper Volta until the wartime merger.",[lineage,upper],[
      G("Territorial troops",["inf|bn|5|BTS No. 5 · Côte d’Ivoire"])
    ],"1 October 1919");
  R(ww,1939,"5","5e bataillon mobile de tirailleurs sénégalais","inf","bn","Côte d’Ivoire",
    "The battalion took a mobile designation at mobilisation and reverted to its territorial title in March 1940.",[lineage],[
      G("Mobilised troops",["inf|bn|5|5e BMTS"])
    ],"2 September 1939");
  R(ww,1940,"CI","Côte d’Ivoire regiment · founding battalions","inf","reg","Côte d’Ivoire",
    "The Côte d’Ivoire and former Upper Volta battalions combined in October. The regiment dissolved in March 1941 and re-formed in October of that year.",[lineage,upper],[
      G("Predecessors",["inf|bn|5|BTS No. 5 · Côte d’Ivoire","inf|bn|6|BTS No. 6 · former Upper Volta"])
    ],"1 October 1940");
  R(ww,1943,"CI","Côte d’Ivoire Tirailleurs","inf","reg","Middle West African Division",
    "The August return lists two battalions under the divisional command. These are the same units shown under the former Upper Volta territory.",[naf],[
      G("Infantry",["inf|bn|I|I Battalion · Côte d’Ivoire","inf|bn|II|II Battalion · Côte d’Ivoire"])
    ],date);
  R(ww,1943,"A","Côte d’Ivoire artillery battalion","art","bn","Middle West African Division",
    "The source identifies four batteries. It lists two 90 mm and two 95 mm guns in the 32nd, plus anti-aircraft and 47 mm weapons of uncertain number. Its diagram counts only the four guns with known totals. The other battery diagrams are illustrative.",[naf],[
      G("Batteries",["aa|co|24|24th Battery · anti-aircraft guns","art|co|31|31st Battery · motorised",{kind:"art",level:"co",short:"32",title:"32nd Battery · documented gun pairs",pieces:4,note:"Two 90 mm and two 95 mm guns. Other weapons uncounted."},"art|co|33|33rd Battery · 75 mm guns"],"art")
    ],date);
  R(post,1946,"BA","Bataillon autonome de la Côte d’Ivoire","inf","bn","Côte d’Ivoire",
    "The postwar conversion reduced the regiment to an autonomous battalion. Its later garrisons included Daloa, Korhogo, Man, Bouaké, Kong and Grand-Lahou.",[lineage],[
      G("Territorial battalion",["inf|bn|BA|Bataillon autonome de la Côte d’Ivoire"])
    ],"1 June 1946");
  R(post,1958,"CI","Marine infantry · two territorial battalions","inf","list","Côte d’Ivoire and lower coast",
    "The conversion table lists separate battalions for Côte d’Ivoire and Basse Côte d’Ivoire. They took numbers 5 and 24 respectively.",[marines,lineage],[
      G("Marine infantry",["inf|bn|5|5e BIMa · Côte d’Ivoire","inf|bn|24|24e BIMa · Basse Côte d’Ivoire"])
    ],"1 December 1958");
  R(ind,1961,"1","FANCI · first infantry battalion","inf","bn","Abidjan, Akouédo and Man",
    "Units transferred from French service provided a nucleus for the first infantry battalion. The law creating the national armed forces dates from July 1960. The battalion followed a year later.",[army],[
      G("National infantry",["inf|bn|1|1st Infantry Battalion"])
    ],"1 August 1961");
  R(ind,1983,"CI","Joint manoeuvres on the Ghana frontier","inf","list","Eastern Côte d’Ivoire",
    "All three Ivorian infantry battalions took part in the joint manoeuvres. The French 43rd Marine Infantry Battalion also participated and appears separately under French colours.",[dia],[
      G("Ivorian contingent",[..."ABC"].map(s=>`inf|bn|${s}|Infantry battalion ${s}`))
    ],"October 1983");
  R(ind,1983,"43","43e BIMa · French exercise contingent","inf","bn","Based near Abidjan",
    "The French battalion joined three Ivorian battalions on the frontier in October. The battalion remained under French colours.",[dia],[
      G("French forces",["inf|bn|43|43e bataillon d’infanterie de marine"])
    ],"October 1983","fr");
  R(ind,1984,"FA","Army · combat units","army","list","Côte d’Ivoire",
    "The survey counts three infantry battalions and a separate armoured group. The artillery group included howitzers and heavy mortars. The air defence battery operated two gun types.",[dia],[
      G("Manoeuvre units",["inf|bn|A|Infantry battalion A","inf|bn|B|Infantry battalion B","inf|bn|C|Infantry battalion C","armor|bn|B|Armoured group"]),
      G("Fire support",["art|bn|A|Artillery group · 105 mm howitzers and 120 mm mortars","aa|co|AA|Air defence battery · 40 mm and twin 20 mm guns"],"art")
    ],"1984–85 survey");
  R(ind,1988,"43","French garrison · 43e BIMa","inf","bn","Near Abidjan",
    "The country study gives 400 personnel for the French marine infantry battalion stationed near Abidjan. These troops are separate from the Ivorian establishment.",[study],[
      G("French garrison",[{kind:"inf",level:"co",short:"43",title:"43e BIMa · battalion return",roll:[["Battalion strength",400,"soldier",4]],note:"One figure represents four members of the battalion."}])
    ],"1988","fr");
  R("regional",1990,"AK","Akouédo garrison · infantry and armour","army","list","Akouédo",
    "Command assignments for Mathias Doué identify both battalions and the Akouédo camps. This selection covers the units named in his posting history.",[command],[
      G("Garrison",["inf|bn|1|1st Infantry Battalion","armor|bn|1|1st Armoured Battalion"])
    ],"1990–91");
  R("regional",1998,"CI","MINURCA · Côte d’Ivoire contingent","inf","list","Central African Republic",
    "The United Nations listed 233 personnel from Côte d’Ivoire in the Central African Republic. The chart separates the roles reported in the mission return.",[["United Nations · S/1998/1203, annex, MINURCA strength by country","https://digitallibrary.un.org/record/266262/files/S_1998_1203-EN.pdf#page=14"]],[
      G("United Nations mission",[{kind:"inf",level:"co",short:"CI",title:"Côte d’Ivoire · 233 personnel",note:"This chart represents the entire reported contribution.",roll:[["Staff officers",8,"officer"],["Troops",210,"soldier"],["Support personnel",15,"soldier"]]}])
    ],"17 December 1998");
  R("world-war-i",1917,"3","Côte d’Ivoire companies · 3e RTS re-formed","inf","reg","Côte d’Ivoire and Dahomey",
    "The 3e régiment de tirailleurs sénégalais returned to service in November. The four Ivorian posts below identify the companies by their October 1919 transfer record. That record gives no individual company numbers for November 1917.",
    [["3e RTS · wartime reconstitution and postwar detachments","https://fr.wikipedia.org/wiki/3e_r%C3%A9giment_de_tirailleurs_s%C3%A9n%C3%A9galais"]],[
      G("Ivorian detachments identified at transfer",["inf|list|A|Abidjan","inf|list|B|Bouna","inf|list|BK|Bouaké","inf|list|D|Dimbokro"]),
      G("Other colonial contingent",["inf|list|DA|Dahomey companies"])
    ],"1 November 1917");
  R("interwar",1932,"CI","Côte d’Ivoire · north and south garrisons","inf","list","Côte d’Ivoire",
    "The transfer of territory from Upper Volta brought two separate rifle battalions into the enlarged colony. The 5th drew on former 3e RTS companies and the 6th on former 2e RTS companies.",
    [["5e BTS · Côte d’Ivoire and the northern sector","https://fr.wikipedia.org/wiki/Bataillon_de_tirailleurs_s%C3%A9n%C3%A9galais_de_la_C%C3%B4te_d%27Ivoire"],["6e BTS · Upper Volta garrisons","https://fr.wikipedia.org/wiki/Bataillon_autonome_de_Haute-Volta"]],[
      G("Territorial battalions",["inf|bn|5|5e bataillon de tirailleurs sénégalais · south","inf|bn|6|6e bataillon de tirailleurs sénégalais · north"])
    ]);
})();
