"use strict";
(()=>{
  const {R,G}=window.Century;
  const early="colonial",w1="world-war-i",inter="interwar",w2="world-war-ii",post="transition",army="independence",late="regional";
  const rt=["Régiment de tirailleurs sénégalais du Tchad · history and company returns","https://fr.wikipedia.org/wiki/R%C3%A9giment_de_tirailleurs_s%C3%A9n%C3%A9galais_du_Tchad"];
  const rmt=["Ordre de la Libération · Régiment de marche du Tchad","https://www.ordredelaliberation.fr/les-unites-militaires-compagnon/regiment-de-marche-du-tchad"];
  const study=["Library of Congress · Chad, a country study","https://www.marines.mil/portals/1/Publications/Chad%20Study_1.pdf?ver=2012-10-11-163235-690#page=17"];
  const companies=posts=>posts.map(([n,p,k="inf"])=>k+"|co|"+n+"|"+n+(n===1?"re":"e")+" compagnie · "+p);
  const decree=(name,id)=>["Légitchad · "+name,"https://legitchad.org/textes/decrets/decret-"+id+"/"];
  R(early,1901,"C","Bataillon indigène du Chari","inf","bn","Goulfey and Brazzaville",
    "A company raised at Goulfey in December 1900 joined three assembled at Brazzaville in February. The Goulfey recruits included former soldiers of Rabah. Letters distinguish companies from the same recruiting area.",[rt],[
      G("Goulfey",["inf|co|G|Chari and Senegalese tirailleurs"]),
      G("Brazzaville",["inf|co|A|Sudanese company A","inf|co|B|Sudanese company B","inf|co|D|Dahomean company"])
    ],"February 1901");
  R(early,1909,"M","Bataillon mixte du Tchad","inf","bn","Chad",
    "The Chari battalion absorbed local cavalry and artillery in 1908. Its infantry expanded from four to six companies during 1909 and to eight the following year.",[rt],[
      G("Mixed battalion",["inf|bn|M|Six infantry companies||1|6","cav|list|C|Attached cavalry","art|list|A|Attached artillery"])
    ]);
  R(early,1911,"RT","Régiment de tirailleurs sénégalais du Tchad","inf","reg","Ouaddaï, Kanem and the Chari basin",
    "The new regiment fielded twelve companies. Four mobile companies served in Ouaddaï, while the 7th and 8th used camels. A mounted squadron of 80 accompanied the 1st and mountain guns reinforced the 5th.",[rt],[
      G("Mobile companies",companies([[1,"Ouaddaï"],[10,"Ouaddaï"],[11,"Ouaddaï"],[12,"Ouaddaï"]])),
      G("Occupation companies",companies([[2,"Bas-Chari"],[3,"Batha"],[4,"Kanem"],[5,"Ouaddaï"],[6,"Moyen-Chari"],[9,"Ouaddaï and Salamat"]])),
      G("Camel companies",companies([[7,"camel troops, Kanem","cav"],[8,"camel troops, Ouaddaï","cav"]]),"cav"),
      G("Attachments",["cav|co|E|Mounted squadron · 80 riders","art|list|S|80 mm mountain gun section"])
    ],"1 January 1911");
  R(w1,1914,"RT","RTST · three battalion districts","inf","reg","Fort-Lamy",
    "The garrison return groups the numbered companies by battalion station. Colonel Largeau’s northern column drew on this regiment for the Kamerun campaign. The chart covers the parent regiment.",[rt,["French colonial army · Chad station list","https://fortifsere.fr/fortiffsere/armee1914/index_fichiers/Page2837.html"],["Chakoten · Kamerun columns","https://www.chakoten.dk/wp-content/uploads/2018/01/Franske-og-belgiske-enheder-under-felttoget-i-Kamerun-1914-1916.pdf#page=4"]],[
      G("I Battalion · Mao",companies([[4,"Mao"],[7,"Faya · camel company","cav"],[8,"Fada · camel company","cav"]]),"inf","bn","I"),
      G("II Battalion · Abéché",[...companies([[1,"Abéché"],[10,"Biltine"],[11,"Toumtouma"],[12,"Goz Beïda"]]),"art|list|S|Mixed artillery section · Abéché","cav|co|14|Escadron de spahis du Tchad · Am Guéréda"],"inf","bn","II"),
      G("III Battalion · Fort-Lamy",companies([[2,"Fort-Lamy"],[3,"Ati"],[5,"Oum Hadjer"],[6,"Fort-Archambault"],[9,"Am Timan"]]),"inf","bn","III")
    ]);
  R(inter,1919,"RT","RTST · postwar garrisons","inf","reg","Mao, Abéché and Fort-Lamy",
    "The 7th and 8th Companies now appear under Abéché. The regiment retained a cavalry squadron at Moussoro and distributed its artillery between Abéché and Faya.",[rt],[
      G("I Battalion · Mao",[...companies([[4,"Mao"],[16,"camel reserve, Koro Toro","cav"],[12,"Massakory"]]),"cav|co|14|14e unité · cavalry squadron, Moussoro"],"inf","bn","I"),
      G("II Battalion · Abéché",[...companies([[1,"Abéché"],[10,"Biltine, Arada and Oum Chalouba"],[11,"Adré"],[7,"Faya and Gouro"],[8,"Fada and Ounianga"],[18,"Goz Beïda"]]),"art|list|13|13e unité · artillery"],"inf","bn","II"),
      G("III Battalion · Fort-Lamy",companies([[2,"Bas-Chari"],[3,"Lower Batha"],[5,"Middle Batha"],[6,"Moyen-Chari"],[9,"Salamat"],[19,"Mayo-Kebbi"]]),"inf","bn","III")
    ]);
  R(inter,1924,"GN","RTST · groupes nomades","cav","list","Kanem, Borkou and Ennedi",
    "The regiment concentrated camel platoons previously scattered among its companies. Each new group had two mounted sections and a machine-gun group.",[rt],
    ["Kanem","Borkou","Ennedi"].map(name=>G("Groupe nomade du "+name,["cav|list|A|Camel section A","cav|list|B|Camel section B","mg|list|M|Machine-gun group"],"cav")));
  R(inter,1929,"6","6e compagnie and Groupe nomade du Tibesti","inf","co","Bardaï",
    "The regiment raised a new 6th Company at Bardaï with a newly created nomad group attached. Its number had previously appeared in Moyen-Chari.",[rt],[
      G("Tibesti district",["inf|co|6|6e compagnie · Bardaï","cav|list|T|Groupe nomade du Tibesti · camel troops"])
    ]);
  R(w2,1940,"RT","RTST · garrison distribution","inf","reg","Fort-Lamy, Abéché and Faya-Largeau",
    "Nine companies belonged to the three battalions in Chad. A tenth served separately at Bangui. Letters indicate company positions within each garrison. The regiment joined Free France in August.",[rt,rmt],[
      ...[["Fort-Lamy","ABC"],["Abéché","ABCD"],["Faya-Largeau","AB"]].map(([place,labels])=>G("Battalion · "+place,[...labels].map(s=>"inf|co|"+s+"|Rifle company "+s),"inf","bn",place[0])),
      G("Oubangui-Chari",["inf|co|D|Detached company · Bangui"])
    ],"Early 1940","fr");
  R(w2,1941,"RT","Colonne Leclerc · reconnaissance and combat companies","recon","list","Chad",
    "After the capture of Koufra, Leclerc formed two mobile companies for desert service. The regiment subsequently took part in the Fezzan expeditions. Letters distinguish the companies.",[rmt],[
      G("Compagnies de découverte et de combat",["recon|co|A|Reconnaissance and combat company A","recon|co|B|Reconnaissance and combat company B"],"recon")
    ],"June–July 1941","free-france");
  R(w2,1944,"RM","Régiment de marche du Tchad · lineage in France","motor","reg","2e division blindée, Normandy",
    "The RMT inherited the RTST’s traditions. Its new establishment excluded the African tirailleurs, who returned to Africa. This entry follows the successor regiment and identifies its three tactical attachments.",[rt,rmt],[
      G("Regimental staff",["hq|co|CC|Compagnie de commandement"]),
      G("Tactical attachments",["motor|bn|I|I/RMT · Farret, Groupement Dio","motor|bn|II|II/RMT · Massu, Groupement Langlade","motor|bn|III|III/RMT · Putz, Groupement Warabiot"],"motor"),
      G("III Battalion · advance into Paris",["motor|co|9|9e compagnie · Captain Dronne"],"motor","bn","III")
    ],"August 1944","fr");
  R(post,1957,"RT","RTST · Cameroon detachment","inf","co","Bamiléké region, Cameroon",
    "One company detached from Chad served in western Cameroon from 1957 until December 1960. The parent regiment changed its name during this posting.",[rt],[
      G("Detached troops",["inf|co|D|RTST field company"])
    ],"1957–60");
  R(post,1958,"70","70e régiment d’infanterie de marine","marine","reg","Chad",
    "The RTST took the number 70 in December 1958. On dissolution in January 1961 its first two battalions became Saharan groups 4 and 2 respectively.",[rt],[
      G("Battalion lineages",["marine|bn|I|I/70e RIMa · later Groupement saharien n° 4","marine|bn|II|II/70e RIMa · later Groupement saharien n° 2"],"marine")
    ],"1 December 1958");
  const reform=["La France en guerre au Tchad, 1969–1972 · Chadian units and joint commands","https://www.amicale-cp.com/cpima/images/pdf/tchad.pdf"];
  R(army,1960,"FA","Forces armées tchadiennes · first national army","army","list","Chad",
    "The Library of Congress estimates about 400 soldiers in the new national army after independence. Many had served in French units. The chart represents the total, with one silhouette for ten soldiers.",[["Library of Congress · Chad, a country study, National Security","https://tile.loc.gov/storage-services/master/frd/frdcstdy/ch/chadcountrystudy00coll/chadcountrystudy00coll.pdf#page=201"]],[
      G("National army",[{kind:"inf",level:"co",short:"FA",title:"Army strength · estimate",roll:[["Personnel",400,"rifle",10]]}])
    ],"After independence, 1960");
  R(army,1969,"AN","Chadian companies · joint tactical commands","inf","list","Fort-Archambault, Am Timan and Abéché",
    "Chadian companies served with French tactical headquarters during the intervention. The numbers here identify the headquarters. The Chadian parachute company also served with the French 6e RIAOM.",[reform],[
      G("Tactical attachments",["inf|co|2|Company with EMT 2 · Fort-Archambault and Am Timan","inf|co|4|Company with EMT 4 · Abéché","airborne|co|P|Parachute company · attached to 6e RIAOM"])
    ],"October 1969");
  R(army,1972,"AN","National army · twelve combat companies","army","army","Chad",
    "The army had 4,200 personnel by 1972. Letters distinguish its twelve combat companies. Three army companies served in Operation Dauphine in March. Separate security organisations included the gendarmerie and nomad guard.",[reform],[
      G("Combat companies",[..."ABCDEFGHIJKL"].map(s=>"inf|co|"+s+"|Combat company "+s)),
      G("Security organisations",["police|list|G|Gendarmerie · 14 mobile platoons, 60 brigades and an intervention detachment","guards|list|CT|Compagnies tchadiennes de sécurité · 1,000 personnel","guards|list|GN|Garde nomade · 60 mobile sections"])
    ]);
  R(army,1983,"FA","Forces armées nationales tchadiennes · high command","command","army","N’Djamena",
    "The February decree placed the commander in chief under the defence minister. The same officer commanded the capital’s garrison and directed the four branches listed here.",[decree("Decree 83/017, articles 1–3","83-017-1983-02-12-pr-mdnacvg")],[
      G("High command",["army|list|T|Land forces","air|list|A|Air force","police|list|PM|Military police","support|list|S|Joint services"],"command")
    ],"12 February 1983");
  R(army,1987,"FA","FANT · operational infantry and independent companies","army","army","Chad",
    "The country study counts three operational battalions of about 400 each and 127 infantry companies of 100–150 soldiers. Letters distinguish the battalions. The company panels illustrate the two ends of the reported range.",[study],[
      G("Operational battalions",[..."ABC"].map(s=>"inf|bn|"+s+"|Infantry battalion "+s)),
      G("Company strengths · examples",[100,150].map(n=>({kind:"inf",level:"co",short:String(n),title:"Company of "+n,companyRoll:true,roll:[["Personnel",n,"soldier"]]}))),
      G("Other forces",["armor|list|E|Independent armoured squadrons","guards|list|GP|Presidential Guard · 3,600 personnel"])
    ]);
  const strength=(kind,short,title,n,companyRoll=true)=>({kind,level:"co",short:String(short),title,companyRoll,roll:[["Personnel",n,"soldier"]]});
  const grades=(kind,short,title,o,n,r,companyRoll=true)=>({kind,level:"co",short:String(short),title,companyRoll,roll:[["Officers",o,"officer"],["NCOs",n,"soldier"],["Other ranks",r,"soldier"]]});
  const line=(bn,numbered=true)=>G((numbered?bn+"e":"Infantry")+" Battalion"+(numbered?"":" "+bn),[
    strength("hq","HQ","Battalion headquarters",60,false),
    ...[1,2].map(i=>{const s=numbered?bn*10+i:bn+i;return strength("inf",s,numbered?s+"e compagnie":"Infantry company "+s,120);})
  ],"inf","bn",String(bn));
  const hq=n=>G("Regimental services",[strength("hq","CS","Compagnie de commandement et de services",n)],"hq");
  R(late,1993,"4","4e régiment d’infanterie · Republican Guard attachment","inf","reg","Koundoul",
    "The army retained command of this 1,100-person regiment while the guard directed its employment. The decree names ten field companies. It omits strengths for the three light support companies. The heavy support detail adds to 141 although the battalion total reads 150.",[decree("Decree 93/049, articles 2–6","93-049-1993-02-04-pr-mdprc-dnacvg-93")],[
      hq(150),line(41),line(42),
      G("43e Battalion · light support",[strength("hq","HQ","Command section",32,false),...[431,432,433].map(n=>"support|co|"+n+"|"+n+"e compagnie")],"support","bn","43"),
      G("44e Battalion · heavy support",[strength("hq","HQ","Command section",45,false),...[441,442,443].map(n=>strength("support",n,n+"e compagnie",32))],"support","bn","44")
    ],"4 February 1993");
  R(late,1993,"RC","Régiment d’infanterie commando","inf","reg","Chad",
    "The founding decree authorised 800 personnel in a headquarters and services company and two battalions. Each battalion had 60 at headquarters and two companies of 120. Letters identify positions in the table.",[decree("Decree 93/052, articles 2–4","93-052-1993-02-05-pr-mdprc-dnacvg-93")],[
      hq(200),line("A",false),line("B",false)
    ],"5 February 1993");
  R(late,1993,"3","3e régiment d’infanterie · establishment by rank","inf","reg","Chadian National Army",
    "The October decree took effect on 1 September. Its company and section rolls total 1,100 personnel. Each silhouette represents one person in the listed grade group.",[decree("Decree 93/589, articles 2–5","93-589-1993-10-12-pr-mdprc-dnacvg")],[
      G("Regimental services",[grades("hq","CS","Compagnie de commandement et de services",18,46,86)],"hq"),
      ...[31,32].map(b=>G(b+"e Battalion",[grades("hq",b,b+"e CCAS · command and support",3,7,50),...[1,2].map(i=>grades("inf",10*b+i,(10*b+i)+"e compagnie",5,15,100))],"inf","bn",String(b))),
      G("33e Battalion · light support",[grades("hq","33","33e SCS · command and support section",8,11,13,false),...[331,332,333].map(n=>grades("support",n,n+"e compagnie",5,16,35))],"support","bn","33"),
      G("34e Battalion · heavy support",[grades("hq","34","34e SCS · command and support section",5,10,30,false),...[341,342,343].map(n=>grades("support",n,n+"e compagnie",5,8,22))],"support","bn","34")
    ],"1 September 1993");
  R(late,1994,"5","5e régiment d’infanterie · Moussoro","inf","reg","Moussoro",
    "The 5th Regiment reported to the army chief of staff. The April decree set its establishment at 750, effective from March. Each battalion had a staff of 60 and two companies of 120.",[decree("Decree 94/082, articles 2–6","94-082-1994-04-12-pr-mdprc-dnacvg-94")],[
      hq(150),line(51),line(52)
    ],"1 March 1994");
  R(late,1997,"TD","MISAB · Chadian contingent","inf","list","Bangui, Central African Republic",
    "The inter-African mission reported 147 Chadian personnel among the 796 troops monitoring the Bangui agreements. The chart covers the entire contingent.",[["United Nations · S/1997/759, paragraph 46","https://digitallibrary.un.org/record/244098/files/S_1997_759-EN.pdf#page=13"]],[
      G("Inter-African monitoring mission",[strength("inf","TD","Chadian contingent",147,false)])
    ]);
  R("regional",1998,"TD","MINURCA · Chad contingent","inf","list","Central African Republic",
    "The United Nations listed 124 personnel from Chad in the Central African Republic. The chart separates the roles reported in the mission return.",[["United Nations · S/1998/1203, annex, MINURCA strength by country","https://digitallibrary.un.org/record/266262/files/S_1998_1203-EN.pdf#page=14"]],[
      G("United Nations mission",[{kind:"inf",level:"co",short:"TD",title:"Chad · 124 personnel",note:"This chart represents the entire reported contribution.",roll:[["Staff officers",6,"officer"],["Troops",118,"soldier"]]}])
    ],"17 December 1998");
  R("world-war-i",1915,"B","Brisset and Ferrandi · northern column","inf","list","Chad to Garoua, Kamerun",
    "The force from Chad reached Garoua in January, where it joined troops advancing from Nigeria. The four companies retain the numbers given by Mveng.",
    [["Engelbert Mveng · Histoire du Cameroun, northern column","https://es.scribd.com/document/556558665/Histoire-Du-Cameroun-by-Engelbert-Mveng-Z-lib-org-Epub"],["Chakoten · Garoua campaign, pp. 6–7","https://denstorekrig1914-1918.dk/wp-content/uploads/2018/08/Felttoget-i-Kamerun-1914-1916.pdf#page=7"]],[
      G("Tirailleurs from Chad",["inf|co|1|1re compagnie · Capt. Thibaut","inf|co|2|2e compagnie · Capt. Chrétien","inf|co|3|3e compagnie · Capt. Rémond","inf|co|12|12e compagnie · Capt. Simonnet"]),
      G("Mounted elements",["cav|co|S|Spahi squadron · Capt. Godart","cav|list|P|Mounted platoon"],"cav"),
      G("Support",["art|list|A|Artillery · Capt. Pujas","mg|list|M|Machine-gun section","medical|list|H|Field ambulance · Dr Muraz"],"support")
    ],"January 1915");
})();
