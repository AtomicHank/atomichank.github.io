"use strict";
(()=>{
  const {R,G}=window.Century;
  const rts=["2e RTS · formation, companies and stations","https://fr.wikipedia.org/wiki/2e_r%C3%A9giment_de_tirailleurs_s%C3%A9n%C3%A9galais"];
  const revolt=["Le Pays · the Bwa revolt of 1915–16","https://lepays.bf/revolte-bwa-de-1915-1916-regard-dun-historien/"];
  const bts=["Upper Volta battalion · title changes and garrisons","https://fr.wikipedia.org/wiki/Bataillon_autonome_de_Haute-Volta"];
  const ivory=["Côte d’Ivoire battalion · company stations and reorganisations","https://fr.wikipedia.org/wiki/Bataillon_de_tirailleurs_s%C3%A9n%C3%A9galais_de_la_C%C3%B4te_d%27Ivoire"];
  const naf=["George Nafziger · French Forces in West Africa, 12 August 1943, pp. 2–3 (local collection)",""];
  const bima=["L’Ancre d’Or · battalions of marine infantry, 1958 conversion table","https://www.troupesdemarine-ancredor.org/wp-content/uploads/2020/09/BIC-BIMa_V2_compressed.pdf#page=4"];
  const dia=["US Defense Intelligence Agency · Burkina Faso, armed forces and organisation","https://www.dia.mil/FOIA/FOIA-Electronic-Reading-Room/FileId/238464/#page=43"];
  const rsp=["Review commission · creation of the Presidential Security Regiment","https://lepays.bf/restructuration-du-rsp-voici-les-conclusions-du-rapport-de-la-commission-de-reflexion/"];
  const army=["Burkina Faso Ministry of Defence · organisation of the armed forces","https://www.defense.gov.bf/le-ministere/lorganisation"];
  const early="colonial",ww="world-war-ii",post="transition",ind="independence";
  R(early,1906,"II","II Battalion · 2e régiment de tirailleurs sénégalais","inf","bn","Bobo-Dioulasso, Gaoua and Ouagadougou",
    "The regiment served on both sides of today’s Mali–Burkina Faso border. II Battalion’s four companies retained their regimental numbers. The 1st also had detachments at Koury and Sikasso.",[rts],[
      G("Company posts",["inf|co|1|1st Company · Bobo-Dioulasso, Koury and Sikasso","inf|co|8|8th Company · Gaoua and Diébougou","inf|co|9|9th Company · Bobo-Dioulasso","inf|co|16|16th Company · Ouagadougou"])
    ],"Early 1906");
  R(early,1915,"V","Volta-Bani war · December column","campaign","list","Volta region",
    "Communities resisting colonial rule repelled a French column in December. The account describes infantry from several territories and supporting artillery. The 2e RTS history confirms its service in the conflict without specifying which companies took part.",[revolt,rts],[
      G("Colonial forces",["inf|list|I|Battalions from French West Africa","art|co|A|Artillery detachment|Battery diagram illustrates the arm. Strength unreported."])
    ],"December 1915");
  R(early,1916,"D","Dédougou column · French campaign forces","campaign","list","Dédougou and the Bwa region",
    "Colonel Mollard commanded the Dédougou column. The historian estimates about 5,000 colonial troops across the campaign columns, with six guns and four machine-gun units. The totals span the campaign.",[revolt],[
      G("Reported campaign strength",[{kind:"inf",level:"co",short:"V",title:"Personnel across the columns",roll:[["Estimated troops",5000,"rifle",50]],note:"One figure represents fifty soldiers."}]),
      G("Fire support",[{kind:"art",level:"co",short:"A",title:"Six guns across the columns",pieces:6,note:"Grouped here to show the campaign total."},"mg|list|MG|Four machine-gun units"],"art")
    ]);
  R("interwar",1920,"6","Bataillon de tirailleurs sénégalais No. 6","inf","bn","Upper Volta",
    "Companies from the 2e RTS in three garrisons formed the new battalion. The station labels identify their origin.",[bts],[
      G("Former 2e RTS companies",["inf|co|B|Bobo-Dioulasso company","inf|co|O|Ouagadougou company","inf|co|D|Dédougou company"])
    ],"1 April 1920");
  R(ww,1939,"6","6e bataillon mobile de tirailleurs sénégalais","inf","bn","Former Upper Volta",
    "Upper Volta had ceased to be a separate colony in 1932. The September mobilisation gave the 6th Battalion a mobile designation until March 1940.",[bts],[
      G("Mobilisation",["inf|bn|6|6e BMTS"])
    ],"September 1939");
  R(ww,1940,"33","33rd Company · departure for the Gold Coast","inf","co","Northern Côte d’Ivoire to the Gold Coast",
    "The battalion raised this company to reinforce metropolitan France. Marcel Orsini led the crossing from Batié to the Gold Coast, where the company rallied to the Free French.",[bts,["Ordre de la Libération · Marcel Orsini","https://www.ordredelaliberation.fr/fr/compagnons/marcel-orsini"]],[
      G("BTS No. 6",["inf|co|33|33rd Company"])
    ],"10 July 1940","free-france");
  R(ww,1940,"6","Merger of the 5th and 6th battalions","inf","reg","Côte d’Ivoire",
    "The former Upper Volta battalion joined BTS No. 5 to form the Côte d’Ivoire regiment. The rows identify the component battalions by their earlier titles.",[bts,ivory],[
      G("Régiment de tirailleurs sénégalais de la Côte d’Ivoire",["inf|bn|5|Former BTS No. 5","inf|bn|6|Former BTS No. 6"])
    ],"1 October 1940");
  R(ww,1943,"CI","Côte d’Ivoire regiment · Middle West African Division","inf","reg","French West Africa",
    "The reconstituted regiment appears in the August return with two battalions. This shared parent formation also appears under Côte d’Ivoire. The return does not identify individual soldiers’ origins.",[naf,ivory],[
      G("Côte d’Ivoire Tirailleurs",["inf|bn|I|I Battalion","inf|bn|II|II Battalion"])
    ],"12 August 1943");
  for(const [y,code,title,note] of [
    [1947,"BA","Bataillon autonome de Haute-Volta","The former northern Côte d’Ivoire battalion took the name of the restored territory in October."],
    [1951,"2","Détachement motorisé autonome No. 2","The Upper Volta subgroup became part of an autonomous motorised detachment. The vehicle layout is illustrative."],
    [1956,"BA","Re-formed Upper Volta battalion","The army used the motorised detachment’s training centre to re-establish the territorial battalion in August."],
    [1958,"6","6e bataillon d’infanterie de marine","The December conversion gave the Upper Volta battalion its new marine infantry number."]
  ])R(post,y,code,title,y===1951?"motor":"inf","bn","Ouagadougou",note,[bts,bima],[
    G("Garrison",[`${y===1951?"motor":"inf"}|bn|${code}|${title}`])
  ]);
  R(ind,1960,"1","1st Upper Volta Battalion · founding companies","inf","bn","Bobo-Dioulasso and Ouagadougou",
    "The national army began with a single battalion of five infantry companies under Law 74-60/AN. The Ministry of Defence specifies the two garrisons and their company totals. Letters mark positions within each garrison.",[army],[
      G("Bobo-Dioulasso",["inf|co|A|Infantry company A","inf|co|B|Infantry company B"]),
      G("Ouagadougou",["inf|co|C|Infantry company C","inf|co|D|Infantry company D","inf|co|E|Infantry company E"])
    ],"3 August 1960");
  R(ind,1984,"BF","Army of Burkina Faso · regimental structure","army","list","Burkina Faso",
    "The survey counts five infantry regiments, a parachute regiment and a headquarters and support regiment. The letters distinguish the infantry units. Their battalion and company structures are illustrative.",[dia],[
      G("Infantry",[..."ABCDE"].map(s=>`inf|reg|${s}|Infantry regiment ${s}`)),
      G("Airborne and support",["airborne|reg|P|Parachute regiment","support|reg|S|Headquarters and support regiment"],"support")
    ],"1984–85 survey");
  R("regional",1995,"RSP","Régiment de sécurité présidentielle","guards","reg","Ouagadougou",
    "The presidential security regiment replaced the Centre national d’entraînement commando under Decree 95-482. Parachute commandos had performed the presidential protection mission since 1983. The decree date identifies the new regiment.",[rsp],[
      G("Presidential protection",["guards|reg|RSP|Presidential Security Regiment|The internal layout is illustrative."],"guards")
    ],"21 November 1995");
  R("regional",1998,"BF","MINURCA · Burkina Faso contingent","inf","list","Central African Republic",
    "The United Nations listed 125 personnel from Burkina Faso in the Central African Republic. The chart separates the roles reported in the mission return.",[["United Nations · S/1998/1203, annex, MINURCA strength by country","https://digitallibrary.un.org/record/266262/files/S_1998_1203-EN.pdf#page=14"]],[
      G("United Nations mission",[{kind:"inf",level:"co",short:"BF",title:"Burkina Faso · 125 personnel",note:"This chart represents the entire reported contribution.",roll:[["Staff officers",6,"officer"],["Troops",119,"soldier"]]}])
    ],"17 December 1998");
  R("interwar",1932,"N","Côte d’Ivoire Nord · change of territorial command","inf","list","Former Upper Volta",
    "When France abolished Upper Volta, the northern Ivorian sector took in the area served by the 6th Battalion. Its companies retained a separate battalion from the 5th in the south until the 1940 merger.",
    [["6e BTS · Upper Volta and Côte d’Ivoire Nord","https://fr.wikipedia.org/wiki/Bataillon_autonome_de_Haute-Volta"],["Ivorian regiment · merger chronology","https://fr.wikipedia.org/wiki/Bataillon_de_tirailleurs_s%C3%A9n%C3%A9galais_de_la_C%C3%B4te_d%27Ivoire"]],[
      G("Northern garrison",["inf|bn|6|Bataillon de tirailleurs sénégalais n° 6|Companies originally drawn from Bobo-Dioulasso, Ouagadougou and Dédougou"])
    ]);
})();
