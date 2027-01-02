"use strict";
(()=>{
  const {R,G}=window.Century;
  const history=["Mauritania battalion · lineage, changes of title and stations","https://fr.wikipedia.org/wiki/Bataillon_autonome_de_Mauritanie"];
  const riders=["Revue d’histoire des colonies · first Mauritanian camel sections","https://www.persee.fr/doc/outre_0399-1385_1958_num_45_158_1291?pageId=T1_55"];
  const papers=["Service historique de la Défense · GR 5 H, files 160–161","https://www.servicehistorique.sga.defense.gouv.fr/sites/default/files/notices_files/SHDGR5%20H%20VProvisoire2018.pdf#page=33"];
  const adrar=["La Pacification de la Mauritanie · march on Atar, 7 January","https://elmountada.org/wp-content/uploads/2025/05/La-Pacification-de-la-Mauritanie_2.pdf#page=69"];
  const campaign=["Mauritanian resistance · battles of the Adrar, January 1909","https://www.ar.cnt.mr/sites/default/files/10R%C3%A9pertoire%20r%C3%A9sistance%20Fr.pdf#page=31"];
  const rts=["1er RTS · Order 42 and company stations","https://fr.wikipedia.org/wiki/1er_r%C3%A9giment_de_tirailleurs_s%C3%A9n%C3%A9galais"];
  const stations=["Fortif’Séré · colonial garrisons in 1914","https://fortifsere.fr/fortiffsere/armee1914/index_fichiers/Page2837.html"];
  const trarza=["Oum Tounsi · estimates of the Trarza group and its opponents","https://api.pageplace.de/preview/DT0400.9782140051746_A49325693/preview-9782140051746_A49325693.pdf#page=48"];
  const founding=["Agence mauritanienne d’information · foundation of the army","https://ami.mr/category/Activit%C3%A9s-pr%C3%A9sidentielles/article/112221-Aper%C3%A7u-historique-sur-la-cr%C3%A9ation-des-forces-arm%C3%A9es-nationales"];
  const paris=["Le Calame · Paris agreements and transfer of forces","https://www.mauriweb.info/node/10740"];
  const study=["Library of Congress · Mauritania, armed forces since independence","https://tile.loc.gov/storage-services/master/frd/frdcstdy/ma/mauritaniacountr00hand_0/mauritaniacountr00hand_0.pdf#page=197"];
  const sahara=["Library of Congress · participation in the Western Sahara war","https://tile.loc.gov/storage-services/master/frd/frdcstdy/ma/mauritaniacountr00hand_0/mauritaniacountr00hand_0.pdf#page=60"];
  const balance=["Library of Congress · Mauritania, 1987 service summary","https://tile.loc.gov/storage-services/master/frd/frdcstdy/ma/mauritaniacountr00hand_0/mauritaniacountr00hand_0.pdf#page=21"];
  const parachute=["Mauritanian Army · commander of 1er BCP, deployment history","https://armee.mr/fr/sites/default/filesimages/banners/50.pdf#page=15"];
  const regions=["Mauritanian Army · military regions, command appointments and 1er BCP","https://armee.mr/fr/sites/default/filesimages/banners/49.pdf#page=15"];
  const dia=["US Defense Intelligence Agency · Mauritania, army dispositions","https://www.dia.mil/FOIA/FOIA-Electronic-Reading-Room/FileId/238464/#page=299"];
  const equipment=["US Defense Intelligence Agency · Mauritania, numbered companies and equipment","https://www.dia.mil/FOIA/FOIA-Electronic-Reading-Room/FileId/238464/#page=300"];
  const early="colonial",war="world-war-i",inter="interwar",ww="world-war-ii",post="transition",ind="independence",late="regional";
  function total(short,title,roll,note){
    return {kind:"inf",level:"co",short,title,roll,note};
  }
  R(early,1906,"M","Trarza and Tagant · first camel sections","cav","list","Boutilimit, Tidjikja and Moudjéria",
    "The administration attached one camel section to the Trarza company and two to the Tagant company. The diagrams show the parent companies. The section entries identify their individual stations.",[riders],[
      G("Trarza",["inf|co|TR|Trarza company","cav|list|B|Boutilimit camel section"]),
      G("Tagant",["inf|co|TA|Tagant company","cav|list|T|Tidjikja camel section","cav|list|M|Moudjéria camel section"])
    ],"November 1906");
  R(early,1908,"M","Bataillon de Mauritanie","inf","bn","Mauritania",
    "Companies of the 1er régiment de tirailleurs sénégalais formed the territorial battalion. Its order books and the journals of the Adrar expedition survive in the French military archives.",[history,papers],[
      G("Territorial infantry",["inf|bn|M|Mauritania battalion"])
    ],"1 January 1908");
  R(early,1909,"A","Gouraud’s Adrar column · march on Atar","campaign","list","Adrar",
    "The 7 January march order describes the combat echelon separately from the convoy. The camel company marched on foot because its mounts were exhausted. The reserve diagram reflects its dismounted role.",[adrar,campaign,papers],[
      G("Advance guard",[total("P","Captain Dupertuis · point",[["Auxiliaries",40,"rifle"]],"The return identifies forty auxiliaries in the leading party."),"inf|co|1|1st Company"]),
      G("Main body",["inf|co|2|2nd Company · right","art|list|A|Artillery · centre","mg|list|MG|Machine-gun section · centre","medical|list|M|Light field ambulance · centre","inf|co|4|4th Company · left"]),
      G("Reserve",["inf|co|R|Dismounted méhariste company"])
    ],"7 January 1909");
  R(early,1911,"1","1er RTS · companies in Mauritania","inf","list","Port-Étienne and Kaédi",
    "Order 42 assigned two of the regiment’s eleven companies to Mauritania. The other nine served in Senegal and Côte d’Ivoire.",[rts],[
      G("1er régiment de tirailleurs sénégalais",["inf|co|PE|Port-Étienne company","inf|co|K|Kaédi company"])
    ],"31 May 1911");
  R(war,1914,"1","Lower Senegal · troops covering Mauritania","inf","reg","Saint-Louis, Podor and the Senegal River",
    "The station return places the regiment on the Senegal side of the frontier, where it could support Mauritania. The mounted company belonged to the regiment. Its entry highlights that role within the three-battalion establishment.",[stations,history],[
      G("Parent regiment",["inf|reg|1|1er régiment de tirailleurs sénégalais|Three battalions|3"]),
      G("Identified components",["cav|co|M|Horse-mounted company","cav|list|D|Four camel sections","art|list|80|80 mm mountain gun section"],"cav")
    ]);
  R(war,1914,"BI","Mauritanian guard and territorial troops","guards","list","Mauritania",
    "The station list gives a typical brigade indigène about 150 local guards and a dozen French officers and NCOs. It also names a Mauritania battalion. The battalion history places its merger with the 1er RTS in 1913, so its title appears here as a cross-reference.",[stations,history],[
      G("Local security",[{kind:"guards",level:"co",short:"BI",title:"Brigade indigène de Mauritanie",note:"Typical establishment from the station list. Local strength could vary.",roll:[["French cadre · estimate",12,"officer"],["Local personnel · estimate",150,"rifle"]]}],"guards"),
      G("Earlier designation",["inf|list|1|1st Senegalese Battalion of Mauritania"])
    ]);
  R(inter,1919,"1","Bataillon de tirailleurs sénégalais No. 1","inf","bn","Saint-Louis, Senegal",
    "The French army reconstituted the battalion from elements of the 1er RTS. Its headquarters remained across the Senegal River at Saint-Louis.",[history],[
      G("Mauritania garrison",["inf|bn|1|BTS No. 1"])
    ],"1 October 1919");
  R(inter,1932,"TR","Trarza nomad group · Oum Tounsi","cav","list","Inchiri",
    "The account estimates the strength at around a hundred. The three rounded component figures add to ninety. The card preserves those estimates without allocating the difference.",[trarza],[
      G("Groupement nomade du Trarza",[{kind:"cav",level:"co",short:"TR",title:"Trarza group · estimated composition",note:"The estimates count men across the whole group. The source gives no mount return.",roll:[["French personnel",10,"rifle"],["Tirailleurs",30,"rifle"],["Goumiers",50,"rifle"]]}],"cav")
    ],"August 1932");
  R(ww,1940,"M","Mauritania battalion · wartime designation","inf","bn","Mauritania",
    "BTS No. 1 reverted to the territorial name during the second half of 1940. The accounts differ on the month. The battalion subsequently merged with the 1er RTS in September 1941.",[history],[
      G("Territorial troops",["inf|bn|M|Bataillon de Mauritanie"])
    ],"Late 1940","vichy");
  R(ww,1943,"A","Bataillon de l’Adrar","inf","bn","Adrar",
    "The 1er RTS transferred the identity of its III Battalion to the new Adrar battalion in November. This title continued until July 1946.",[history],[
      G("Former III Battalion",["inf|bn|A|Adrar battalion"])
    ],"November 1943");
  R(post,1946,"M","Postwar Mauritania battalion","inf","bn","Mauritania",
    "The Adrar battalion took the territorial title in July 1946. In June 1947 it became I Battalion of the 1er RTS.",[history],[
      G("Territorial battalion",["inf|bn|M|Bataillon de Mauritanie · former Adrar battalion"])
    ],"July 1946");
  R(post,1957,"BA","Bataillon autonome de Mauritanie","inf","bn","Mauritania",
    "I Battalion of the 1er RTS gained autonomous status in May. The battalion later took part in Operation Écouvillon.",[history],[
      G("Territorial battalion",["inf|bn|BA|Autonomous Mauritania battalion"])
    ],"May 1957");
  R(post,1958,"1","1er bataillon d’infanterie de marine","inf","bn","Mauritania",
    "The December numbering change placed the autonomous battalion in the marine infantry series.",[history],[
      G("Marine infantry",["inf|bn|1|1er BIMa · former Mauritania battalion"])
    ],"1 December 1958");
  R(ind,1961,"FA","Founding land forces · Paris agreements","army","list","Mauritania",
    "Mauritania created its armed forces on 25 November 1960. The agreement of 19 June 1961 specified the formations France would transfer. The transfer began on 7 August. Letters distinguish the three planned infantry companies.",[founding,paris],[
      G("Army headquarters",["hq|list|HQ|Command and instruction elements","support|list|S|Service elements"],"hq"),
      G("Infantry battalion",[..."ABC"].map(s=>`inf|co|${s}|Infantry company ${s}`),"inf","bn","I"),
      G("Independent elements",["recon|list|GN|Motorised nomad reconnaissance group","airborne|list|P|Parachute section","train|list|T|Two transport platoons","pioneer|list|G|Engineer section"],"support")
    ],"June–August 1961");
  R(ind,1961,"G","Gendarmerie and supporting services","police","list","Mauritania",
    "The same agreement listed the police, aviation and coastal elements separately. The gendarmerie used the word brigade for its local detachments.",[paris],[
      G("Gendarmerie",["police|list|B|Twenty-five local brigades","police|list|M|Four mobile platoons","police|list|E|Escort platoon"],"police"),
      G("Other services",["air|list|A|Aviation element · three Broussards and one C-47","navy|list|N|Coastal surveillance element"],"support")
    ],"19 June 1961");
  R(ind,1966,"FA","Forces at the French withdrawal","army","list","Mauritania",
    "The Library of Congress study estimates the combined establishment at 1,000. The chart separates the 900 in the army from the hundred in the emerging air force.",[study],[
      G("Strength by service",[total("FA","Service personnel",[["Army",900,"soldier",10],["Air force",100,"soldier",10]],"Each figure represents ten personnel in the service shown.")])
    ]);
  R(ind,1977,"2","2nd Military Region · Western Sahara war","army","list","F’Dérick",
    "The armed forces grew from about 3,000 at the start of 1976 to about 12,000 a year later. The August command appointment identifies a sub-group in the 2nd Military Region. The strength chart covers all services across Mauritania.",[regions,sahara],[
      G("F’Dérick",["hq|list|2|2nd Military Region sub-group"],"hq"),
      G("National mobilisation",[total("FA","National forces · early 1977",[["All services",12000,"soldier",100]],"Estimated strength at the start of the year. Each figure represents one hundred personnel.")])
    ],"1977");
  R(ind,1979,"FA","Army · post-ceasefire reorganisation","army","list","Mauritania",
    "After the ceasefire the army reorganised around a reported strength of 7,500. The two armoured car squadrons appear separately from the infantry and fire support formations.",[study],[
      G("Manoeuvre",["inf|bn|I|Infantry battalion","recon|co|A|Armoured car squadron A","recon|co|B|Armoured car squadron B"]),
      G("Support",["art|bn|A|Artillery battalion","aa|co|AA|Anti-aircraft battery","pioneer|co|G|Engineer company"],"support")
    ]);
  R(ind,1984,"FA","Regional commands and the capital garrison","army","list","Nouakchott and the northwest",
    "The survey puts roughly thirty companies around Bir Mogrein, Zouérat and Nouadhibou. It names the 1st and 2nd Infantry Companies as numbering examples. The report assigns companies directly to regional headquarters and distinguishes a small battalion in the capital.",[dia,equipment],[
      G("Capital",["inf|bn|A|Autonomous infantry battalion · Nouakchott"]),
      G("Regional companies and support",["inf|co|1|1st Infantry Company","inf|co|2|2nd Infantry Company","recon|list|R|Armoured car troops","art|list|A|Artillery batteries"])
    ],"1984–85 survey");
  R(ind,1987,"FA","Army · combat units by arm","army","list","Mauritania",
    "The country study counts the parachute commando and airborne companies separately. Letters distinguish squadrons and batteries where the source gives only their totals.",[balance],[
      G("Infantry and airborne",["inf|bn|I|Infantry battalion","airborne|co|P|Parachute commando company","airborne|co|A|Airborne company"]),
      G("Reconnaissance",["recon|co|A|Armoured car squadron A","recon|co|B|Armoured car squadron B",...[..."CDE"].map(s=>`recon|co|${s}|Reconnaissance squadron ${s}`)],"recon"),
      G("Fires and engineers",["art|co|A|Artillery battery A","art|co|B|Artillery battery B","aa|co|AA|Anti-aircraft battery","pioneer|list|G|Engineer corps"],"support")
    ]);
  R(late,1992,"1","1er Bataillon de Commandos Parachutistes · southern frontier","airborne","bn","Southern Mauritania",
    "The battalion commander dates the border mission to 1989–92. The company chart uses the organisation described in his later interview as an illustration. It does not establish the strength deployed on the frontier.",[parachute,regions],[
      G("1er BCP",["hq|co|HQ|Command, support and services company",...[..."ABC"].map(s=>`airborne|co|${s}|Parachute commando company ${s}`)],"airborne","bn","1")
    ],"1989–92 deployment");
  R(late,1998,"1","1er BCP · joint exercise with British forces","airborne","bn","Mauritania",
    "The battalion commander lists a bilateral exercise in 1998 among the unit’s activities. The chart identifies the parent battalion. The exercise contingent’s size is unknown.",[parachute],[
      G("Mauritanian participant",["airborne|bn|1|1st Parachute Commando Battalion|Participating elements"])
    ]);

  const aug43=["George Nafziger · French Forces in West Africa, 12 August 1943, p. 2","https://cgsc.contentdm.oclc.org/digital/api/collection/p15040coll6/id/5229/download#page=2"];
  const gun43=(id,mm,pieces,label)=>({kind:mm>100?"heavy":"art",level:"co",short:id,pieces,title:`${label} · ${mm} mm`,note:`${pieces} guns in the August return.`});
  R("world-war-ii",1943,"M","Mauritanian nomad infantry","inf","list","West African Command",
    "The August intelligence return counts four Mauritanian nomad infantry companies. It gives no company numbers, stations or mount returns. The letters identify places in the list.",[aug43],[
      G("Nomad companies",[..."ABCD"].map(s=>`inf|co|${s}|Nomad infantry company ${s}`))
    ],"12 August 1943");
  R("world-war-ii",1943,"SM","Senegal-Mauritania artillery regiment","art","reg","West African Command · Dakar sector",
    "The joint regiment supported a wider command based at Dakar. Its place in this index reflects its territorial title. The return identifies I, II and IV Battalions. It also lists gun detachments without battery numbers.",[aug43],[
      G("I Battalion · Northern Group",[
        gun43("11",75,4,"11th Motorised Battery"),gun43("12",75,4,"12th Motorised Battery"),
        gun43("A",75,4,"Separate battery"),gun43("B",164,4,"Separate heavy battery"),"art|list|75|Additional 75 mm element · two guns"
      ],"art","bn","I"),
      G("II Battalion · Southern Group",["aa|co|13|13th Anti-aircraft Battery|Gun count unknown",gun43("14",90,2,"14th Battery"),"art|list|15|15th Battery · designation in the return"],"art","bn","II"),
      G("Additional entries under the Southern Group",[gun43("M",75,4,"Mountain battery"),...[..."ABC"].map(s=>gun43(s,90,4,"Battery "+s))],"art"),
      G("IV Battalion",[gun43("16",90,4,"16th Battery"),gun43("17",138,4,"17th Battery"),gun43("18",138,4,"18th Battery")],"art","bn","IV")
    ],"12 August 1943");
  R("world-war-i",1917,"4","Oualata garrison · 4th Company","inf","co","Oualata · present-day Walata",
    "The 4th Company at Oualata transferred from the 2nd Senegalese Tirailleurs Battalion to the 2nd Senegalese Tirailleurs Regiment. The location falls inside present-day Mauritania.",
    [["Bataillon des confins soudanais · 4th Company transfer","https://fr.wikipedia.org/wiki/Bataillon_des_confins_soudanais"]],[
      G("2e régiment de tirailleurs sénégalais",["inf|co|4|4e compagnie · Oualata"],"inf","reg","2")
    ],"1 August 1917");
})();
