"use strict";
(()=>{
  const {R,G}=window.Century;
  const src1=["Report of the Provisional Governor of Cuba · armed forces, p. 94","https://www.govinfo.gov/content/pkg/SERIALSET-05239_00_00-006-0155-0000/pdf/SERIALSET-05239_00_00-006-0155-0000.pdf#page=94"];
  const src2=["League of Nations · Cuba, rural guards, 1933–34","https://deriv.nls.uk/dcn23/1952/8738/195287389.23.pdf#page=267"];
  const src3=["League of Nations · Cuban army, 1937–38","https://deriv.nls.uk/dcn23/1939/7130/193971305.23.pdf#page=107"];
  const src4=["League of Nations · army establishment and budget, 1937–38","https://deriv.nls.uk/dcn23/1939/7130/193971305.23.pdf#page=108"];
  const src5=["Granma · history of Column 2","https://www.granma.cu/cuba/2023-08-18/asi-era-la-legendaria-columna-nro-2-del-ejercito-rebelde"];
  const src6=["Granma · departure strength of Column 8","https://www.granma.cu/cuba/2016-08-30/che-la-columna-8-y-la-necesaria-unidad-30-08-2016-21-08-36"];
  const src7=["US Army · Case Studies in Insurgency and Revolutionary Warfare, Cuba 1953–1959","https://www.govinfo.gov/content/pkg/GOVPUB-D101-PURL-gpo107949/pdf/GOVPUB-D101-PURL-gpo107949.pdf#page=109"];
  const src8=["Library of Congress · Cuba, p. 288","https://tile.loc.gov/storage-services/master/frd/frdcstdy/cu/cubacountrystudy00huds/cubacountrystudy00huds.pdf#page=378"];
  const src9=["Library of Congress · Cuba, p. 290","https://tile.loc.gov/storage-services/master/frd/frdcstdy/cu/cubacountrystudy00huds/cubacountrystudy00huds.pdf#page=380"];
  const src10=["Bay of Pigs · participant’s account of the 339th Battalion","https://www.themilitant.com/2001/6518/MIL6518.pdf#page=8"];
  const src11=["Library of Congress · Cuba, p. 292","https://tile.loc.gov/storage-services/master/frd/frdcstdy/cu/cubacountrystudy00huds/cubacountrystudy00huds.pdf#page=382"];
  const src12=["Library of Congress · Cuba, p. 293","https://tile.loc.gov/storage-services/master/frd/frdcstdy/cu/cubacountrystudy00huds/cubacountrystudy00huds.pdf#page=383"];
  const src13=["Wilson Center · Southern Africa in the Cold War, southwestern deployment","https://afghanistan.wilsoncenter.org/sites/default/files/media/documents/publication/CWIHP_SouthAfrica_Final_Web.pdf#page=150"];
  const src14=["Library of Congress · Cuba, p. 317","https://tile.loc.gov/storage-services/master/frd/frdcstdy/cu/cubacountrystudy00huds/cubacountrystudy00huds.pdf#page=407"];
  const src15=["Library of Congress · Cuba, p. 315","https://tile.loc.gov/storage-services/master/frd/frdcstdy/cu/cubacountrystudy00huds/cubacountrystudy00huds.pdf#page=405"];
  const src16=["Library of Congress · Cuba, p. 316","https://tile.loc.gov/storage-services/master/frd/frdcstdy/cu/cubacountrystudy00huds/cubacountrystudy00huds.pdf#page=406"];
  const src17=["Library of Congress · Cuba, p. 318","https://tile.loc.gov/storage-services/master/frd/frdcstdy/cu/cubacountrystudy00huds/cubacountrystudy00huds.pdf#page=408"];

  R("republic",1906,"GR","Guardia Rural · three regiments","cav","list","Cuba",
    "The provisional governor reported 5,170 personnel when the militia stood down. This total included eight headquarters officers. The diagrams preserve the reported regimental totals.",[src1],[
      G("Headquarters",[
        {"kind":"hq","level":"co","short":"HQ","title":"Headquarters of the armed forces","roll":[["Officers",8,"officer"]],"note":"Headquarters of the armed forces"}
      ],"hq"),
      G("Rural Guard",[
        {"kind":"cav","level":"co","short":"1","title":"1st Regiment · 1,734","roll":[["Grouped personnel",1700,"rifle",10],["Balance",34,"rifle"]],"note":"Officers and men combined."},
        {"kind":"cav","level":"co","short":"2","title":"2nd Regiment · 1,714","roll":[["Grouped personnel",1700,"rifle",10],["Balance",14,"rifle"]],"note":"Officers and men combined."},
        {"kind":"cav","level":"co","short":"3","title":"3rd Regiment · 1,714","roll":[["Grouped personnel",1700,"rifle",10],["Balance",14,"rifle"]],"note":"Officers and men combined."}
      ],"cav")
    ],"15 October 1906");
  R("army",1934,"GR","Rural Guard · squadron establishment","cav","list","Cuba",
    "The League’s detailed rural guard entry lists a ceiling of 42 squadrons and 4,657 privates in the army totals. Its general summary gives a different ceiling of 44. The chart follows the detailed personnel figure.",[src2],[
      G("Rural Guard",[
        {"kind":"cav","level":"co","short":"GR","title":"Private soldiers","roll":[["Grouped privates",4600,"rifle",50],["Balance",57,"rifle"]],"note":"These soldiers are included in army personnel totals."}
      ],"cav")
    ],"1933–34");
  R("army",1938,"EC","Ejército Constitucional · army and reserve","inf","list","Cuba",
    "The League counted eight regiments and listed a ceiling of 44 rural guard squadrons. Budgeted personnel totalled 16,347 including the Rural Guard, above the 15,323 establishment. The police formed part of the reserve system.",[src3,src4],[
      G("Budgeted personnel",[
        {"kind":"hq","level":"co","short":"EC","title":"Officers and NCOs","roll":[["Officers",895,"officer",5],["NCOs · grouped",1230,"rifle",10],["NCOs · balance",1,"rifle"]],"note":"Budgeted officers and NCOs total 2,126."},
        {"kind":"inf","level":"co","short":"R","title":"Corporals and men","roll":[["Grouped personnel",14200,"rifle",100],["Balance",21,"rifle"]],"note":"This figure of 14,221 includes the Rural Guard."}
      ]),
      G("Organisation",[
        "hq|list|HQ|General Staff",
        "inf|list|R|Eight regiments",
        "cav|list|G|Rural Guard · up to 44 squadrons",
        "pioneer|list|E|Engineers",
        "air|list|A|Flying corps",
        "medical|list|M|Medical and veterinary services",
        "police|list|P|National Police · 3,716 authorised"
      ])
    ],"1937–38");
  R("revolution",1958,"ER","Rebel Army · columns moving west","inf","list","Sierra Maestra to Las Villas",
    "The columns left the Sierra Maestra separately in August. Camilo Cienfuegos led Column 2 with about 82 rifles. Ernesto Guevara led Column 8 in five platoons. Its medical squad belonged to the command platoon. The figures show departure strengths.",[src5,src6,src7],[
      G("Rebel columns",[
        {"kind":"inf","level":"co","short":"2","title":"Column 2 · Antonio Maceo","roll":[["Combatants",92,"soldier"]],"note":"Camilo Cienfuegos · 22 August."},
        {"kind":"inf","level":"co","short":"8","title":"Column 8 · Ciro Redondo","roll":[["Combatants",144,"soldier"]],"note":"Ernesto Guevara · 31 August."}
      ])
    ],"August 1958");
  R("revolution",1958,"FA","Government forces · final strength estimate","inf","list","Cuba",
    "Batista’s military numbered about 40,000 at the end of the campaign. Its 35,000 army personnel included recent recruits. The country study combines naval and air personnel in one figure.",[src8],[
      G("Estimated personnel",[
        {"kind":"inf","level":"co","short":"FA","title":"Government armed forces","roll":[["Army",35000,"soldier",250],["Naval and air forces",5000,"crew",250]],"note":"One figure represents 250 personnel."}
      ])
    ],"End of 1958");
  R("revolutionary",1961,"339","Bay of Pigs · militia battalion","inf","list","Central Australia sugar mill, Matanzas",
    "The 339th Militia Battalion was stationed at the Australia mill when the landing began. The account identifies Cordero as its commander. The battalion shows illustrative companies. Other participating forces are grouped by service.",[src9,src10],[
      G("Militia",[
        "inf|bn|339|339th Militia Battalion"
      ]),
      G("Other Cuban forces",[
        "inf|list|ER|Rebel Army",
        "police|list|P|Revolutionary police",
        "air|list|A|Air force"
      ])
    ],"17–19 April 1961");
  R("revolutionary",1963,"A","Algeria · tank battalion and supporting contingent","armor","list","Algeria",
    "Cuba deployed 686 personnel during the border war with Morocco. The tank battalion accounted for 400. The remaining 286 represent the balance of the contingent.",[src11],[
      G("Expeditionary personnel",[
        {"kind":"armor","level":"co","short":"T","title":"Tank battalion","roll":[["Tank troops",400,"crew",4]],"note":"The source gives the number of tank personnel only."},
        {"kind":"support","level":"co","short":"S","title":"Remaining contingent","roll":[["Other personnel",286,"soldier",2]],"note":"Remaining contingent"}
      ])
    ],"October 1963");
  R("revolutionary",1973,"S","Tank brigade · Syria","armor","list","Syria",
    "The country study places the Cuban deployment at 800 tank troops. It gives no equipment issue by company.",[src11],[
      G("Brigade strength",[
        {"kind":"armor","level":"co","short":"T","title":"Tank brigade","roll":[["Personnel",800,"crew",5]],"note":"Tank brigade"}
      ],"armor")
    ],"October–November 1973");
  R("africa",1978,"E","Ethiopia · Ogaden campaign","inf","list","Ethiopia",
    "About 12,000 Cuban personnel served at the peak of the fighting. The contingent declined to about 5,000 after the campaign, then to 3,000 by the decision to withdraw in 1989.",[src12],[
      G("Campaign strength",[
        {"kind":"inf","level":"co","short":"P","title":"Cuban contingent","roll":[["Personnel",12000,"soldier",100]],"note":"Peak strength during 1978."}
      ])
    ]);
  R("africa",1988,"A","Angola · Cuito Cuanavale and the southwest","inf","list","Angola",
    "About 50,000 Cubans served across Angola by the late 1980s. The southern campaign study identifies five tank brigades in the southwest. The national total includes forces elsewhere. The combined tank estimate does not establish a unit-by-unit allocation.",[src12,src13],[
      G("Theatre estimate",[
        {"kind":"inf","level":"co","short":"A","title":"Angola · all Cuban personnel","roll":[["Estimated strength",50000,"soldier",250]],"note":"Angola · all Cuban personnel"}
      ]),
      G("Southwest",[
        "armor|list|T|Five tank brigades · about 500 tanks"
      ],"armor")
    ],"Late 1980s");
  R("special",1998,"2721","Battalion 2721 · armour reference","mech","list","San José de las Lajas",
    "A January photograph places a BMP-1 at Battalion 2721. The source documents the vehicle and its location. The mechanised companies illustrate how such vehicles might be grouped.",[src14],[
      G("Documented battalion",[
        "mech|bn|2721|Battalion 2721 · BMP-1 photographed on site"
      ])
    ],"January 1998");
  R("special",1999,"ER","Revolutionary Army · territorial commands","army","list","Havana, Santa Clara and Santiago de Cuba",
    "The 1999 estimate of 45,000 included reservists on active service. The study describes three commands and identifies artillery at Las Tunas. National brigade estimates cannot be distributed reliably between the commands.",[src15,src16,src17],[
      G("Western Army · Havana",[
        "command|list|E|Havana Eastern Corps",
        "command|list|W|Havana Western Corps",
        "command|list|P|Pinar del Río Corps",
        "hq|list|J|Isla de la Juventud Military Region"
      ]),
      G("Central Army · Santa Clara",[
        "command|list|M|Matanzas Corps",
        "command|list|C|Central Corps",
        "command|list|A|Ciego de Ávila Corps"
      ]),
      G("Eastern Army · Santiago de Cuba",[
        "command|list|C|Camagüey Corps",
        "command|list|N|Northern Corps",
        "command|list|S|Southern Corps",
        "inf|list|B|Border Brigade · Guantánamo",
        "art|reg|A|Artillery regiment · Las Tunas|Attached to a mechanised infantry brigade"
      ]),
      G("Nationwide estimates",[
        "armor|list|T|Four or five armoured brigades",
        "mech|list|M|Nine mechanised brigades",
        "inf|list|P|Airborne brigade",
        "inf|list|R|Fourteen reserve brigades",
        "aa|reg|AA|Air defence artillery regiment",
        "aa|list|SAM|Surface-to-air missile brigade"
      ])
    ]);

  R("republic",1909,"EP","Ejército Permanente · infantry brigade and artillery","army","army","Cuba",
    "The Pan American Union reported about 5,000 personnel. It gives six infantry battalions in two regiments, two light batteries and four machine-gun companies. Numbers distinguish slots in the published strengths.",
    [["Bulletin of the Pan American Union · Cuban army, July 1910","https://upload.wikimedia.org/wikipedia/commons/e/ec/Bulletin_of_the_Pan_American_Union_1910-07-_Vol_31_Iss_1_%28IA_sim_bulletin-of-the-pan-american-union_1910-07_31_1%29.pdf#page=146"]],[
      G("General staff",[
        "hq|list|EM|Estado Mayor General"
      ],"hq"),
      G("Infantry brigade · about 2,500",[
        "inf|reg|1|Infantry regiment · slot 1||3",
        "inf|reg|2|Infantry regiment · slot 2||3"
      ],"inf","brigade","B"),
      G("Artillery",[
        "art|co|1|Light field battery · slot 1",
        "art|co|2|Light field battery · slot 2",
        "art|list|C|Coastal artillery corps · about 1,000"
      ],"art"),
      G("Machine-gun corps · about 500",[
        "mg|co|1|Machine-gun company · slot 1",
        "mg|co|2|Machine-gun company · slot 2",
        "mg|co|3|Machine-gun company · slot 3",
        "mg|co|4|Machine-gun company · slot 4"
      ],"mg")
    ]);

  R("revolution",1957,"ER","Ejército Rebelde · Sierra Maestra reorganisation","inf","co","Sierra Maestra",
    "Che Guevara described three platoons and separate advance and rear guards. He served as medical officer on the staff. The account identifies commanders but gives no complete platoon strengths.",
    [["Ernesto Guevara · March and April 1957 in the Sierra Maestra","https://www.cubanamera.org/Documentos/Pasajesdelaguerrarevolucionaria.pdf#page=22"]],[
      G("Command",[
        "hq|list|EM|Staff squad · Universo Sánchez",
        "medical|list|M|Medical officer · Ernesto Guevara"
      ],"hq"),
      G("Marching formation",[
        "recon|list|V|Vanguard · Camilo Cienfuegos",
        "inf|list|RC|Platoon · Captain Raúl Castro",
        "inf|list|JA|Platoon · Captain Juan Almeida",
        "inf|list|JS|Platoon · Captain Jorge Sotús",
        "inf|list|R|Rearguard · Efigenio Ameijeiras"
      ])
    ],"March–April 1957");
})();
