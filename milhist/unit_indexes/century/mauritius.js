"use strict";
(()=>{
  const {R,G}=window.Century;
  const naf=["Nafziger · Distribution of the British Army, July 1903","https://generalstaff.org/NAF/Pt_I_1901-08-1939/903gaa.pdf#page=2"];
  const commons=["House of Commons · Mauritius garrison, 17 December 1906","https://api.parliament.uk/historic-hansard/commons/1906/dec/17/mauritius-garrison"];
  const vol=["Mauritius Museums Council · the Great War","https://mauritiusmuseums.govmu.org/mauritiusmuseums/?page_id=4239"];
  const count=["They Met in Mauritius · the Volunteer Force in 1916","https://www.theymetinmauritius.com/s/They_Met_In_Mauritius.pdf#page=192"];
  const league=["League of Nations · Armaments Year-Book, Mauritius, pp. 192–93","https://deriv.nls.uk/dcn23/1939/6472/193964723.23.pdf#page=196"];
  const stations=["League of Nations · Mauritius stations and police establishment","https://deriv.nls.uk/dcn23/1939/6472/193964723.23.pdf#page=197"];
  const museum=["Mauritius Museums Council · the Territorial Force and Mauritius Regiment","https://mauritiusmuseums.govmu.org/mauritiusmuseums/?page_id=4262"];
  const guns=["Mauritius Museums Council · harbour defences","https://mauritiusmuseums.govmu.org/mauritiusmuseums/?page_id=4432"];
  const sailing=["Mauritius Museums Council · the crossing to Diégo-Suarez","https://mauritiusmuseums.govmu.org/mauritiusmuseums/?page_id=4155"];
  const rpc=["Royal Pioneer Corps Association · Mauritius overseas forces, 1940–41","https://www.royalpioneercorps.co.uk/rpc/newsletters/2014_April_Newsletter.pdf#page=28"];
  const kar=["House of Commons · military garrison, 7 July 1959","https://api.parliament.uk/historic-hansard/written-answers/1959/jul/07/military-garrison"];
  const smf=["Mauritius Police Force · Special Mobile Force history","https://police.govmu.org/police/?page_id=4926"];
  const troops=["Soldier · Mauritius and the Special Mobile Force, March 1968","https://soldier.army.mod.uk/media/4xinzgt5/march-1968-vol-24-no3.pdf#page=10"];
  const ncg=["Mauritius Police Force · National Coast Guard history","https://police.govmu.org/police/?page_id=4922"];
  const dia=["US Defense Intelligence Agency · Mauritius, police and mobile units","https://www.dia.mil/FOIA/FOIA-Electronic-Reading-Room/FileId/238464/#page=307"];
  const table=["Library of Congress · Indian Ocean, security forces in 1994, table 8","https://tile.loc.gov/storage-services/master/frd/frdcstdy/in/indianoceanfivei00metz_0/indianoceanfivei00metz_0.pdf#page=382"];
  const early="colonial",w1="world-war-i",inter="interwar",ww="world-war-ii",post="transition",ind="independence",late="regional";
  const roll=(kind,short,title,rows,note)=>({kind,level:"co",short,title,roll:rows,note});
  R(early,1903,"1","1st Battalion, Northumberland Fusiliers","inf","bn","Mauritius",
    "The British Army station return places the regiment’s 1st Battalion on Mauritius. The other battalions served elsewhere.",[naf],[
      G("Regular infantry",["inf|bn|1|1st Battalion · Northumberland Fusiliers"])
    ],"July 1903","british");
  R(early,1904,"G","Imperial garrison · annual return","inf","list","Mauritius",
    "A parliamentary reply records 3,605 personnel in the 1904–05 garrison. The chart covers all arms serving on the island.",[commons],[
      G("Imperial troops",[roll("inf","G","Garrison strength",[["Personnel",3605,"rifle",35]],"Each figure represents 35 personnel.")])
    ],"1904–05","british");
  R(w1,1916,"V","Mauritius Volunteer Force","inf","list","Mauritius",
    "By April the force had about 500 men. It combined three infantry companies with artillery, engineers and an ambulance corps. Letters identify infantry companies by their place in the count.",[vol,count],[
      G("Infantry",[..."ABC"].map(s=>`inf|co|${s}|Infantry company ${s}`)),
      G("Other arms",["art|co|A|Artillery company","pioneer|co|E|Engineer company","medical|list|M|Ambulance corps"],"support")
    ],"April 1916");
  R(w1,1916,"G","Regular companies retained in the garrison","support","list","Mauritius",
    "The volunteers relieved most of the regular garrison. Two British units remained to support the island’s defences.",[vol,count],[
      G("Specialist companies",["art|co|59|59th Company · Royal Garrison Artillery","pioneer|co|25|25th Company · Royal Engineers"],"support")
    ],"1916","british");
  R(w1,1916,"LB","Mauritius Labour Battalion","train","bn","Mesopotamia",
    "The museums council records more than 1,500 recruits in the first two years. Personnel from Mauritius and Rodrigues served as drivers, dock workers, cooks, carpenters and other tradesmen.",[vol],[
      G("Overseas service",["train|bn|LB|Labour battalion|The chart illustrates a service organisation. Recruitment figures accumulated over time."],"train")
    ]);
  R(inter,1923,"VF","Volunteer Force · company stations","inf","list","Vacoas, Port Louis and St Pierre",
    "The League of Nations recorded one infantry company at Port Louis and one at St Pierre. Vacoas housed the other headquarters. The band served at Port Louis.",[league,stations],[
      G("Vacoas",["inf|co|V|Infantry company","art|co|A|Artillery company","medical|list|M|Medical Corps section"]),
      G("Detached posts",["inf|co|P|Port Louis infantry company","support|list|B|Band · Port Louis","inf|co|S|St Pierre infantry company"])
    ]);
  R(inter,1923,"P","Mauritius Police Force · establishment","police","list","Mauritius",
    "Police recruits received drill and musketry training. The police had no statutory liability for military service and had a separate establishment.",[league,stations],[
      G("Police personnel",[roll("police","P","Police force",[["Officers",16,"officer"],["Other ranks",625,"crew",5]],"The two rows use separate scales.")],"police")
    ]);
  R(inter,1934,"TF","Mauritius Territorial Force","inf","list","Mauritius",
    "The new territorial organisation combined coast artillery with infantry. The available account identifies the arms and dates the later expansion to the war years.",[museum],[
      G("Territorial arms",["inf|list|I|Infantry formations","art|list|CA|Coast artillery"])
    ]);
  R(ww,1940,"BV","Bell Village · pioneer training camp","pioneer","list","Near Port Louis",
    "The military took over the housing estate for recruit training in November. Captain F. Rountree led the camp. The 25th Coast Battery provided the quartermaster.",[rpc],[
      G("Initial staff",[roll("hq","HQ","Camp staff",[["Captains",2,"officer"],["Lieutenants",2,"officer"]],"The return names the four initial camp officers.")],"hq"),
      G("Supporting unit",["art|list|25|25th Coast Battery · quartermaster on loan"],"art")
    ],"November 1940");
  R(ww,1942,"TF","Territorial Force · local strength","inf","list","Mauritius",
    "The museum reports 611 local troops. Its separate counts of 321 conscripts and 291 volunteers sum to 612. The chart retains those published categories and leaves the one-person discrepancy unresolved.",[museum],[
      G("Recruitment categories",[roll("inf","TF","Local personnel",[["Conscripts",321,"rifle",3],["Volunteers",291,"rifle",3]],"The category figures differ from the published total by one.")])
    ]);
  R(ww,1942,"A","Coast artillery · imperial and local personnel","art","list","Mauritius",
    "The artillery return distinguishes 111 imperial personnel and 72 local troops. The latter included 31 conscripts, already counted within the 72.",[museum],[
      G("Artillery personnel",[roll("art","A","Artillery strength",[["Imperial personnel",111,"rifle"],["Local personnel",72,"rifle"]],"The chart covers the artillery arm.")],"art")
    ]);
  R(ww,1942,"GP","Grand Port and Mahébourg Bay","art","list","Île aux Aigrettes and Île de la Passe",
    "The museums council puts the first island’s artillery garrison at 100–125. A heavy battery covered the channel at Île de la Passe. Its garrison numbered about 100. The first chart shows the pair of naval guns transferred in 1942.",[guns],[
      G("Coastal positions",[{kind:"heavy",level:"co",short:"AA",title:"Île aux Aigrettes · transferred naval guns",pieces:2,note:"The position also held lighter weapons."},"heavy|co|P|Île de la Passe · heavy battery|Illustrative gun count"],"heavy")
    ]);
  R(ww,1943,"MR","Mauritius Regiment · wartime expansion","inf","reg","Mauritius and Madagascar",
    "The Territorial Force expanded to two battalions and took the name Mauritius Regiment. Its 1st Battalion sailed for Madagascar in December. The museum estimates 1,000 men in that battalion.",[museum,sailing],[
      G("Regimental battalions",["inf|bn|1|1st Battalion · Madagascar","inf|bn|2|2nd Battalion"])
    ]);
  R(ww,1943,"1","1st Battalion · embarkation for Madagascar","inf","bn","Troopship Burma",
    "Lieutenant Colonel Yates commanded the battalion on the crossing to Diégo-Suarez. This personnel return covers the same 1st Battalion shown on the regimental card.",[museum,sailing],[
      G("Overseas strength",[roll("inf","1","1st Battalion, Mauritius Regiment",[["Estimated personnel",1000,"rifle",10]],"One figure represents ten soldiers.")])
    ],"17 December 1943");
  R(post,1959,"EA","East African garrison companies","inf","list","Vacoas",
    "The British government reported two East African companies under the land forces administration in Nairobi. The King’s African Rifles occupied the barracks at Vacoas before the withdrawal.",[kar,smf],[
      G("East African Land Forces",["inf|co|A|Garrison company A","inf|co|B|Garrison company B"])
    ],"7 July 1959","british");
  R(post,1960,"SMF","Special Mobile Force · formation","police","list","Abercromby Barracks, Vacoas",
    "The new police formation took over the barracks from the departing British garrison. Its first recruits included veterans of World War II and selected police officers.",[smf,troops],[
      G("Founding elements",["police|list|V|Volunteer veterans","police|list|P|Mauritius Police Force recruits"],"police")
    ]);
  R(post,1965,"2","2nd Battalion, Coldstream Guards · reinforcement","guards","co","Mauritius",
    "A company flew from Aden during the emergency and assisted the local police until July. Only the deployed company appears here.",[troops],[
      G("Coldstream Guards",["guards|co|G|Detached company · 2nd Battalion"],"guards")
    ],"May–July 1965","british");
  R(ind,1974,"M","Police Marine Wing","navy","list","Mauritius",
    "Mauritius acquired the vessel Amar in 1974. The police Marine Wing preceded the National Coast Guard.",[ncg],[
      G("Marine patrol",[roll("navy","M","Mauritius Naval Ship Amar",[["Patrol vessel",1,"ship"]],"The silhouette represents the patrol role.")],"navy")
    ]);
  R(ind,1984,"SMF","Special Mobile Force · company structure","inf","list","Mauritius",
    "The US survey identifies a headquarters company, three rifle companies, an engineer squadron and a mobile wing. Letters distinguish otherwise unnamed units. The intervention group drew selected personnel from the force.",[dia],[
      G("Headquarters and infantry",["hq|co|HQ|Headquarters company",...[..."ABC"].map(s=>`inf|co|${s}|Rifle company ${s}`)]),
      G("Specialists",["pioneer|co|E|Engineer squadron",roll("inf","GI","Groupe d’intervention de la police mauricienne",[["Estimated personnel",20,"soldier"]],"These personnel came from the Special Mobile Force.")],"pioneer"),
      G("Mobile Wing",["recon|co|A|Mobile squadron A","recon|co|B|Mobile squadron B"],"recon")
    ],"1984–85 survey");
  R(ind,1987,"CG","National Coast Guard · establishment","navy","list","Mauritius",
    "The police created the new maritime service in July. Parliament defined its duties by statute in December 1988.",[ncg],[
      G("Mauritius Police Force",["navy|list|CG|National Coast Guard · maritime security"],"navy")
    ],"24 July 1987");
  R(late,1994,"MP","Police and specialist forces","police","list","Mauritius",
    "The country study tabulates the police and specialist formations separately. These returns show each line as published, without assuming that all categories are additive.",[table],[
      G("Police and mobile troops",[roll("police","P","Police",[["Personnel",4000,"crew",40]],"The police figure covers the service as reported."),roll("inf","SM","Special Mobile Force",[["Personnel",1300,"soldier",10]],"The force remained part of the police.")],"police"),
      G("Specialist services",[roll("police","SS","Special Support Unit",[["Personnel",240,"crew",2]],"Special support personnel."),roll("guards","VP","VIP Security Unit",[["Personnel",100,"soldier"]],"Protective service personnel."),roll("navy","CG","National Coast Guard",[["Personnel",500,"crew",5]],"One figure represents five personnel.")],"support")
    ]);
  R("regional",1992,"NC","National Coast Guard · maritime air patrol","airforce","list","Mauritius",
    "The Coast Guard added the BN-2T to its longer-range Dornier. Its training establishment at Le Chaland operated under the Coast Guard commander. The Coast Guard dates the Defender’s commissioning to 21 October.",
    [["Mauritius Police Force · National Coast Guard, maritime air squadron","https://police.govmu.org/police/%3Fpage_id%3D4922"],["Institute for Defence Studies and Analyses, Africa Trends, maritime patrol","https://www.idsa.in/system/files/page/2015/africatrend_5_2.pdf#page=7"]],[
      G("Maritime aviation",["airforce|list|D|Dornier patrol aircraft · acquired in 1990","airforce|list|BN|BN-2T Defender · commissioned in October"],"airforce"),
      G("Shore command",["train|list|T|Maritime Training Establishment · Le Chaland"],"train")
    ],"21 October 1992");
  R("world-war-i",1917,"ML","Mauritius Labour Battalion · Basra draft","support","bn","Mauritius to Basra",
    "A War Office telegram reported 1,030 all ranks aboard Benefactor, due to sail for Basra around 10 May. This embarkation return covers the labour battalion.",
    [["Army Headquarters India war diary · May 1917, folio 149r","https://www.qdl.qa/en/archive/81055/vdc_100187247377.0x00000d"]],[
      G("Embarked strength",[{"kind":"support","level":"co","short":"ML","title":"Mauritius Labour Battalion","roll":[["Officers",12,"officer"],["Other ranks",1018,"soldier",2]],"note":"","companyRoll":false}],"support")
    ],"10 May 1917");
})();
