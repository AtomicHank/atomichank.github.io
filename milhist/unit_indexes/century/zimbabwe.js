"use strict";
(()=>{
  const {R,G}=window.Century;
  const rr=["Rhodesia Regiment · chronology and battalions","https://en.wikipedia.org/wiki/Rhodesia_Regiment"];
  const sf=["Rhodesian Security Forces · formation and organisation","https://en.wikipedia.org/wiki/Rhodesian_Security_Forces"];
  const ww=["Southern Rhodesia in the Second World War","https://en.wikipedia.org/wiki/Southern_Rhodesia_in_World_War_II"];
  const rli=["Rhodesian Light Infantry Association · battalion history","https://therli.com/history/more-information"];
  const army=["Zimbabwe National Army · integration and campaigns","https://en.wikipedia.org/wiki/Zimbabwe_National_Army"];
  const un=["United Nations · UNOSOM I contributors","https://peacekeeping.un.org/sites/default/files/past/unosom1facts.html"];
  const icg=["International Crisis Group · Scramble for the Congo, Appendix C","https://www.files.ethz.ch/isn/28694/026_scramble_for_the_congo.pdf#page=115"];
  const battalions=ns=>ns.map(i=>"inf|bn|"+i+"|Rhodesia Regiment · Battalion "+i);
  const roll=(short,title,rows)=>({kind:"inf",level:"co",short,title,roll:rows,note:"The figures show the recorded strength of this group."});
  const ww1="world-war-i",ww2="world-war-ii",t="transition",r="rhodesia",z="independence";
  R("colonial",1900,"RR","Rhodesia Regiment · Plumer’s column","cav","reg","Bechuanaland railway and Mafeking",
    "Colonel Plumer led the regiment south towards Mafeking. The column reached Gaberones in January and fought near Crocodile Pools in February. The regiment disbanded after the relief.",
    [rr,["Anglo Boer War · Rhodesia Regiment","https://www.angloboerwar.com/unit-information/south-african-units/rhodesia-regiment"],["University of Botswana · Crocodile Pools and nominal returns","https://www.thuto.org/ubh/afhist/saw/saw01.htm"]],[
      G("Mounted troops",["cav|co|A|A Squadron, Rhodesia Regiment","police|list|BP|British South Africa Police detachment"],"cav")
    ],"January–May 1900");
  R(ww1,1914,"1","1st Rhodesia Regiment · formation","inf","reg","Southern Rhodesia",
    "The first contingent formed in October with 20 officers and 500 soldiers. It later served with South African troops in German South West Africa.",[rr],[
      G("Initial muster",[roll("1","1st Rhodesia Regiment",[["Officers",20,"officer"],["Soldiers",500,"rifle",10]])])
    ],"October 1914");
  R(ww1,1915,"RR","Rhodesian contingents in Africa","inf","list","South West Africa and East Africa",
    "The two regiments served in different theatres. After the first disbanded in July, many men joined the second. Each regiment appears here at battalion scale.",[rr],[
      G("South West Africa",["inf|bn|1|1st Rhodesia Regiment"]),
      G("East Africa",["inf|bn|2|2nd Rhodesia Regiment","recon|list|S|African scouts|Thirty personnel"])
    ],"First half of 1915");
  R(ww1,1917,"RN","Rhodesia Native Regiment","inf","reg","German East Africa",
    "The regiment recruited African soldiers across colonial boundaries. Its ranks included Bakalanga volunteers from the Bechuanaland Protectorate.",[["Mmegi · Batswana in the First World War","https://www.mmegi.bw/ampArticle/76943"],"https://en.wikipedia.org/wiki/Rhodesia_Native_Regiment"],[
      G("Field battalions",["inf|bn|1|1st Battalion, Rhodesia Native Regiment","inf|bn|2|2nd Battalion, Rhodesia Native Regiment|Mbewa on Lake Nyasa"])
    ],"September 1917");
  R("interwar",1927,"RR","Territorial Force · Rhodesia Regiment","inf","reg","Salisbury and Bulawayo",
    "The Defence Act established a permanent staff and territorial force. Both battalions detached a B Company to another town. The companies shown belong to their respective battalions.",[rr,sf],[
      G("1st Battalion · Salisbury",["inf|co|B|B Company · Umtali"],"inf","bn","1"),
      G("2nd Battalion · Bulawayo",["inf|co|B|B Company · Gwelo"],"inf","bn","2"),
      G("Permanent staff",["hq|list|SC|Rhodesian Staff Corps"],"hq")
    ]);
  R("interwar",1937,"SR","Defence and police establishments","inf","list","Southern Rhodesia",
    "The League of Nations distinguishes the Defence Force, cadets and police. The territorial infantry comprised the two battalions of the Rhodesia Regiment.",[rr,["League of Nations · Armaments Year-Book 1937, p. 191","https://deriv.nls.uk/dcn23/1952/8738/195287389.23.pdf#page=201"]],[
      G("Territorial infantry",battalions([1,2])),
      G("Other services",["inf|list|CF|Cadet Force","police|list|BP|British South Africa Police"])
    ]);
  R(ww2,1939,"RR","Rhodesia Regiment · home service","inf","reg","Southern Rhodesia",
    "The two territorial battalions stayed in Southern Rhodesia while many of their members joined British or South African units overseas.",[rr,ww],[G("Home battalions",battalions([1,2]))]);
  R(ww2,1940,"AT","Southern Rhodesian anti-tank battery","at","co","Kenya",
    "The battery reached Kenya in October and received two-pounder guns before deploying to Garissa. The Rhodesian air squadron also operated in East Africa.",[ww],[
      G("Ground force",["at|co|AT|Southern Rhodesian Anti-Tank Battery|Two-pounder guns"],"at"),
      G("Air support",["airforce|list|237|No. 237 Squadron RAF"],"airforce")
    ],"October–December 1940");
  R(ww2,1944,"RAR","Rhodesian African Rifles · Burma","inf","bn","Burma",
    "The battalion of African troops with white officers joined the Burma campaign late in the war.",[ww,["British Military History · East African infantry establishments","https://www.britishmilitaryhistory.co.uk/wp-content/uploads/sites/124/2017/10/British_-African-and-Indian-Battalions-Overview-V1_1.pdf#page=14"]],[
      G("Field battalion",["inf|bn|1|1st Battalion, Rhodesian African Rifles"])
    ],"Late 1944");
  R(t,1951,"DF","Defence forces · April reorganisation","inf","army","Southern Rhodesia",
    "The British South Africa Police and Staff Corps served in the permanent establishment. Staff Corps officers led the regular infantry battalion.",[sf],[
      G("Permanent forces",["police|list|BP|British South Africa Police","hq|list|SC|Southern Rhodesia Staff Corps","inf|bn|1|1st Battalion, Rhodesian African Rifles"]),
      G("Territorial infantry",["inf|bn|1|1st Battalion, Royal Rhodesia Regiment","inf|bn|2|2nd Battalion, Royal Rhodesia Regiment"]),
      G("Other territorial arms",["recon|bn|AC|Armoured Car Regiment","art|list|A|Artillery","pioneer|list|E|Engineers","signal|list|S|Signals","medical|list|M|Medical Corps","train|list|T|Transport Corps","airforce|list|AF|Auxiliary Air Force"])
    ],"April 1951");
  R(t,1959,"4","4th Battalion · Royal Rhodesia Regiment","inf","bn","Manicaland",
    "The emergency in Nyasaland prompted expansion of the territorial regiment. The fourth battalion formed in June.",[rr],[G("Territorial infantry",battalions([4]))],"June 1959");
  R(t,1960,"RR","Royal Rhodesia Regiment · new reserve battalions","inf","reg","Federation of Rhodesia and Nyasaland",
    "The regiment added three reserve battalions in March. The following year it formed the 8th and 9th Battalions.",[rr],[G("Reserve",battalions([5,6,7]))],"March 1960");
  R(t,1961,"RLI","Rhodesian Light Infantry · formation","inf","bn","Bulawayo",
    "The federal army formed the new regular battalion around members of Number One Training Unit.",[rli],[G("Regular infantry",["inf|bn|1|1st Battalion, Rhodesian Light Infantry"])],"1 February 1961");
  R(t,1964,"RR","Rhodesia Regiment · training and expansion","inf","reg","Southern Rhodesia",
    "The Depot Company formed on 1 January. Its training staff could provide two additional rifle companies if called upon. The 10th Battalion also formed that year.",[rr],[
      G("Additions",["inf|co|D|Depot Company",...battalions([10])])
    ]);
  R(r,1978,"HQ","Rhodesian Army · four area brigades","inf","army","Salisbury",
    "A fourth brigade joined the three commands created in 1964. These district headquarters controlled units within their areas.",[sf],[
      ...["Bulawayo","Salisbury","Umtali","Fort Victoria"].map((city,i)=>G((i+1)+" Brigade · "+city,["hq|list|HQ|Brigade headquarters","signal|co|S|Brigade signals squadron"],"inf","brigade",i+1))
    ]);
  R(r,1978,"RLI","1st Battalion · Rhodesian Light Infantry","inf","bn","Rhodesia",
    "The battalion called its company-sized units commandos. A commando usually had four troops in the field and an average fighting strength of about 70. The account gives five troops on paper.",[rli],[
      G("Commandos",[...[1,2,3].map(i=>roll(String(i),i+" Commando",[["Average fighting strength",70,"soldier"]])),"support|co|S|Support Commando"])
    ]);
  R(r,1979,"RR","Rhodesia Regiment · territorial infantry","inf","reg","Rhodesia",
    "The late-war organisation included eight numbered battalions and independent companies of national servicemen. The short-lived seventh independent company is omitted.",[sf,rr],[
      G("Territorial battalions",battalions([1,2,4,5,6,8,9,10])),
      G("National service",[1,2,3,4,5,6].map(i=>"inf|co|"+i+"|Independent Company "+i))
    ],"Early 1979");
  R(r,1979,"ZAN","Zimbabwe African National Liberation Army","inf","list","Mozambique and Rhodesia",
    "ZANLA organised three military provinces. These were operational zones and their names also referred to the neighbouring Mozambican provinces.",
    [["University of Amsterdam · ZANLA’s three zones","https://pure.uva.nl/ws/files/3736313/19049_Thesis.pdf#page=101"],"https://en.wikipedia.org/wiki/Zimbabwe_African_National_Liberation_Army"],[
      G("Military provinces",["inf|list|T|Tete · north","inf|list|M|Manica · centre","inf|list|G|Gaza · south"])
    ],"Late 1970s","zanla");
  R(r,1979,"ZIP","Zimbabwe People’s Revolutionary Army","inf","list","Zambia and Rhodesia",
    "ZIPRA fielded both regular and guerrilla forces. Its operational area extended from Sipolilo to Plumtree.",["https://en.wikipedia.org/wiki/Zimbabwe_People%27s_Revolutionary_Army"],[
      G("Front commands",["inf|list|N|Northern Front","inf|list|S|Southern Front"])
    ],"1979","zipra");
  R(z,1980,"ZNA","Zimbabwe National Army · integration","inf","army","Zimbabwe",
    "The Joint High Command brought together personnel from ZANLA, ZIPRA and the former Rhodesian forces. The initial four brigades eventually encompassed 29 battalions.",[army,["Institute for Security Studies · Zimbabwe’s military integration","https://issafrica.s3.amazonaws.com/site/uploads/EVOLUTCHAP13.PDF#page=8"]],[
      G("Brigades",["inf|list|1|1 Brigade · Matabeleland","inf|list|2|2 Brigade · Mashonaland","inf|list|3|3 Brigade · Manicaland","inf|list|4|4 Brigade · Masvingo"])
    ],"1980–81");
  R(z,1983,"5","5 Brigade · Gukurahundi","inf","brigade","Matabeleland and Midlands",
    "The government deployed the brigade in January. Its troops carried out mass killings of civilians. Published estimates put its strength between 2,500 and 3,500.",
    [["Rationalizing Gukurahundi · regional history","https://scielo.org.za/scielo.php?pid=S0259-01902011000100006&script=sci_arttext"],["Cambridge University Press · Gukurahundi","https://www.cambridge.org/core/books/race-and-diplomacy-in-zimbabwe/gukurahundi-and-zimbabwes-place-in-the-1980s-cold-war/86604C49012907D12D19FE127A4D1130"]],[
      G("Deployed formation",["inf|list|5|5 Brigade"])
    ],"January 1983");
  R(z,1984,"3","Operation Lemon","inf","list","Mozambique",
    "Elements of 3 Infantry Brigade and specialist troops took part in the December operation from northern Manicaland.",[army],[
      G("Army elements",["inf|list|3|3 Infantry Brigade elements","airborne|bn|1|1 Parachute Regiment · battalion model","inf|list|SAS|Zimbabwe Special Air Service elements"])
    ],"5–9 December 1984");
  R(z,1993,"UN","Somalia · first company group","inf","co","Somalia",
    "Major Vitalis Chigume led the first 163 personnel. The contingent expanded to a 939-strong battalion by June.",[army,un],[
      G("Initial contingent",[roll("UN","Infantry company group",[["Deployed personnel",163,"soldier"]])])
    ],"15 January 1993");
  R(z,1993,"UN","UNOSOM II · battalion deployment","inf","bn","Somalia",
    "The 939-strong battalion replaced the initial company group. Six-month rotations continued into 1994.",[army],[
      G("Zimbabwe contingent",["inf|bn|UN|Zimbabwe infantry battalion"])
    ],"June 1993");
  R(z,2000,"ZNA","National army · force structure","inf","army","Zimbabwe",
    "The International Crisis Group counted 18 infantry battalions including five specialist battalions. Letters indicate the remaining thirteen positions. Supporting regimental charts are illustrative.",[icg],[
      G("Headquarters",["hq|list|B|Five brigade headquarters","mech|list|M|Mechanised brigade","art|list|A|Artillery brigade","guards|list|PG|Presidential Guard Group"]),
      G("Line infantry",[..."ABCDEFGHIJKLM"].map(x=>"inf|bn|"+x+"|Infantry battalion "+x)),
      G("Specialist battalions",["guards|bn|A|Presidential Guard battalion A","guards|bn|B|Presidential Guard battalion B","mech|bn|M|Mechanised battalion","inf|bn|C|Commando battalion","airborne|bn|P|Parachute battalion"]),
      G("Support arms",["armor|co|T|Armoured squadron","art|reg|A|Field artillery regiment A","art|reg|B|Field artillery regiment B","pioneer|reg|E|Engineer regiment","aa|reg|AD|Air defence regiment"])
    ],"December 2000");
  R(z,2000,"DRC","Zimbabwean contingent · Second Congo War","inf","list","Democratic Republic of the Congo",
    "The International Crisis Group estimated about 11,000 Zimbabwean troops in the Congo, including 6,000 infantry. The units belong to the national total and should not be counted twice.",[icg],[
      G("Combat arms",["inf|list|I|Infantry · about 6,000 personnel","art|reg|A|Artillery regiment","recon|co|AC|Armoured car squadron","armor|co|T|Tank squadron"]),
      G("Other elements",["pioneer|list|E|Field engineer task force","police|list|MP|Military police","support|list|S|Support units"])
    ],"December 2000");
  R("colonial",1911,"BS","British South Africa Police · Southern Rhodesia","police","list","Southern Rhodesia",
    "The 1911 survey treats the police as Southern Rhodesia’s military force. It estimates about 990 personnel across three categories, separate from the northern forces.",
    [["Encyclopædia Britannica 1911 · Rhodesia, Military Forces","https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Rhodesia"]],[
      G("Southern force",[{"kind":"police","level":"co","short":"BS","title":"British South Africa Police","roll":[["Officers",40,"officer"],["NCOs and men",400,"rifle",5],["African police",550,"rifle",5]],"note":"","companyRoll":false}],"police")
    ],"1911 survey");
})();
