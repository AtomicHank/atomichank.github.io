"use strict";
(()=>{
  const {R,G,contingent}=window.Century;
  const early="colonial",w1="world-war-i",inter="interwar",w2="world-war-ii",post="transition",army="independence";
  const kar=["King’s African Rifles · formation and wartime expansion","https://en.wikipedia.org/wiki/King%27s_African_Rifles"];
  const assoc=["King’s African Rifles Association · regimental history","https://www.kingsafricanriflesassociation.co.uk/the-history-of-the-kar/"];
  const mobil=["Chakoten · 1914 establishments after Hordern, pp. 7–8","https://www.chakoten.dk/wp-content/uploads/2018/01/The-Kings-African-Rifles-eng.pdf#page=7"];
  const federal=["Timothy Lovering · the KAR in the Federation, p. 41","https://www.storre.stir.ac.uk/bitstream/1893/1966/1/Lovering-thesis.pdf#page=54"];
  const mdf=["Malawi Defence Force · origins and operations","https://www.mdf.gov.mw/origins"];
  const moyale=["Nyasa Times · Moyale Barracks anniversary","https://www.nyasatimes.com/malawi-armys-moyale-marks-45-years-anniversary-in-style-msonthi-lauds-barracks/"];
  const return84=["US Defense Intelligence Agency · Malawi, ground forces","https://www.dia.mil/FOIA/FOIA-Electronic-Reading-Room/FileId/238464/#page=287"];
  const campaign=["British Military History · 11th African Division, February 1941","https://www.britishmilitaryhistory.co.uk/wp-content/uploads/sites/124/2020/01/11-African-Division-1940-41.pdf"];
  const burma=["British Military History · 11th East Africa Division, 1944–45","https://www.britishmilitaryhistory.co.uk/wp-content/uploads/sites/124/2024/04/11-E.A.-Division-1943-45-V2_1.pdf"];
  R(early,1902,"CA","Central African battalions · formation of the KAR","inf","list","British Central Africa Protectorate",
    "Two battalions of the Central Africa Regiment joined the King’s African Rifles. The first had eight companies and the second had six.",[kar,assoc,mdf],[
      G("Central African battalions",["inf|bn|1|1st Battalion, KAR|Eight companies||8","inf|bn|2|2nd Battalion, KAR|Six companies||6"])
    ],"1 January 1902");
  R(early,1902,"1","1st Central African Battalion · Somaliland","inf","bn","Erego",
    "The record of Alexander Cobbe’s Victoria Cross places the 1st Central African Battalion in the Somaliland campaign. The chart shows the parent battalion’s establishment. Its full strength at Erego is uncertain.",[kar,assoc],[
      G("Parent unit",["inf|bn|1|1st Battalion, King’s African Rifles|Home establishment||8"])
    ],"6 October 1902");
  R(early,1911,"CA","Nyasaland · reduction to one battalion","inf","list","Nyasaland Protectorate",
    "The 2nd Battalion disbanded. Some of its former soldiers later joined the Schutztruppe in neighbouring German East Africa.",[kar,mobil],[
      G("Remaining battalion",["inf|bn|1|1st Battalion, KAR"]),
      G("Removed from the establishment",["inf|list|2|2nd Battalion, KAR|Disbanded"])
    ]);
  const companies=(letters,n)=>[...letters].map(s=>({kind:"inf",level:"co",short:s,title:`Company ${s} · ${n} other ranks`,companyRoll:true,roll:[["Other ranks",n,"rifle"]],note:"One figure per other rank. The letters identify positions in the return."}));
  R(w1,1914,"1","1st King’s African Rifles · divided garrison","inf","bn","Zomba and British East Africa",
    "The four companies in Nyasaland had 70 other ranks apiece. The four detached to the East Africa Protectorate each had 100. The battalion total of 700 other ranks also covered personnel outside these companies.",[mobil],[
      G("Headquarters",["hq|list|HQ|Battalion headquarters · Zomba"]),
      G("Nyasaland",companies("ABCD",70)),
      G("East Africa Protectorate",companies("EFGH",100))
    ],"August 1914");
  R(w1,1915,"1","1st King’s African Rifles · wartime reorganisation","inf","bn","East Africa",
    "The KAR adopted the four-company battalion. The new establishment provided for 1,045 personnel across the whole battalion.",[kar],[
      G("Reorganised battalion",["inf|bn|1|1st Battalion, KAR|Four rifle companies||4"])
    ]);
  R(w1,1916,"2","2nd King’s African Rifles · re-formation","inf","list","Nyasaland recruiting area",
    "The 2nd returned to the establishment early in 1916. Recruiting allowed it to raise a second battalion later that year.",[kar],[
      G("2nd King’s African Rifles",["inf|bn|1/2|1/2 KAR","inf|bn|2/2|2/2 KAR"])
    ],"Late 1916");
  R(w1,1918,"CA","Nyasaland battalions · field and training forces","inf","list","East Africa",
    "The two recruiting groups each supplied three field battalions and one training battalion. In the fraction, the first number denotes the battalion and the second the parent regiment.",[kar],[
      G("Western Force",["inf|bn|1/1|1/1 KAR","inf|bn|2/1|2/1 KAR","inf|bn|3/1|3/1 KAR"]),
      G("Eastern Force",["inf|bn|1/2|1/2 KAR","inf|bn|2/2|2/2 KAR","inf|bn|3/2|3/2 KAR"]),
      G("Training Force",["inf|bn|4/1|4/1 KAR","inf|bn|4/2|4/2 KAR"])
    ],"Late 1918");
  R(inter,1921,"1","1st Battalion · Zomba garrison","inf","bn","Zomba",
    "The League return lists 17 officers and 424 other ranks. A separate volunteer reserve numbered 270 at the end of 1921. The 2nd Battalion appears in the Tanganyika garrison return.",[["League of Nations · Nyasaland, p. 150","https://deriv.nls.uk/dcn23/1939/6472/193964723.23.pdf#page=154"],["League of Nations · Tanganyika, p. 154","https://deriv.nls.uk/dcn23/1939/6472/193964723.23.pdf#page=158"]],[
      G("1st King’s African Rifles",["inf|co|A|Rifle company A","inf|co|B|Rifle company B","train|co|D|Depot company"]),
      G("Separate reserve",["inf|list|VR|Volunteer Reserve"])
    ],"1921–22 return");
  R(inter,1937,"2","2nd Battalion · Nyasaland establishment","inf","bn","Nyasaland and Tanganyika",
    "The yearbook gives two infantry companies and a machine-gun company with four guns. One company was away in Tanganyika. A and B distinguish the two rifle companies.",[["League of Nations · Armaments Year-Book 1937, Nyasaland, p. 184","https://deriv.nls.uk/dcn23/1952/8738/195287389.23.pdf#page=194"]],[
      G("2nd King’s African Rifles",["inf|co|A|Rifle company A","inf|co|B|Rifle company B",{kind:"mg",level:"co",short:"MG",title:"Machine-gun company",companyRoll:true,roll:[["Machine guns",4,"mg"]],note:"The table specifies four guns. Crew figures are unavailable."}])
    ]);
  R(w2,1941,"21","Nyasaland in the 21st East Africa Infantry Brigade","inf","brigade","East African campaign",
    "The 1/2 KAR served alongside the 1/4 KAR from Uganda and the 1st Northern Rhodesia Regiment in the 11th African Division.",[campaign],[
      G("Nyasaland infantry",["inf|bn|1/2|1/2 King’s African Rifles"]),
      G("Other brigade infantry",[contingent("uganda-protectorate","inf|list|1/4|1/4 King’s African Rifles"),contingent("zambia-1939","inf|list|1|1st Battalion, Northern Rhodesia Regiment")])
    ],"10 February 1941");
  R(w2,1941,"22","Nyasaland in the 22nd East Africa Infantry Brigade","inf","brigade","Juba River campaign",
    "The 22nd Brigade transferred to the 11th African Division. The 1/1 KAR served alongside units recruited in Kenya and Tanganyika.",[campaign],[
      G("Nyasaland infantry",["inf|bn|1/1|1/1 King’s African Rifles"]),
      G("Other brigade infantry",["inf|list|5|5th King’s African Rifles","inf|list|1/6|1/6 King’s African Rifles"])
    ],"23 February 1941");
  R(w2,1944,"11","Nyasaland infantry · Burma campaign","inf","division","11th East Africa Division",
    "Two brigades in the division included Nyasaland battalions. The wartime numbering distinguishes the 2nd and 22nd as separate units.",[burma],[
      G("21st East Africa Infantry Brigade",["inf|bn|2|2nd (Nyasaland) Battalion, KAR"],"inf","brigade","21"),
      G("26th East Africa Infantry Brigade",["inf|bn|22|22nd (Nyasaland) Battalion, KAR"],"inf","brigade","26")
    ],"1944–45");
  R(post,1951,"1","1st King’s African Rifles · Malaya orders","inf","bn","Lusaka, Northern Rhodesia",
    "The Nyasaland battalion at Lusaka received orders to prepare for service in Malaya alongside Kenya’s 3rd Battalion.",[assoc],[
      G("Nyasaland contingent",["inf|bn|1|1st Battalion, KAR"])
    ]);
  R(post,1955,"CA","Nyasaland battalions in the Federal Army","inf","list","Zomba and Lusaka",
    "After returning from Malaya the 2nd took over duties in Lusaka. The 1st remained at Zomba. One battalion generally served outside Nyasaland during the Federation.",[federal],[
      G("Nyasaland",["inf|bn|1|1st Battalion, KAR · Zomba"]),
      G("Northern Rhodesia",["inf|bn|2|2nd Battalion, KAR · Lusaka"])
    ],"After the Malaya deployment");
  R(post,1961,"CA","Central African Rifles · final station exchange","inf","list","Federation of Rhodesia and Nyasaland",
    "The two battalions exchanged stations in 1958 and again in September 1961. Their Central African Rifles subtitle reflected federal service.",[federal],[
      G("Zomba",["inf|bn|1|1st Battalion, KAR"]),
      G("Lusaka",["inf|bn|2|2nd Battalion, KAR"])
    ],"September 1961");
  R(army,1964,"1","1st Battalion, Malawi Rifles","inf","bn","Cobbe Barracks, Zomba",
    "The Malawi Defence Force dates the new army to independence day and places its first battalion at Cobbe Barracks. The KAR battalions had previously served on a federal basis.",[mdf,federal],[
      G("Malawi Rifles",["inf|bn|1|1st Battalion · Cobbe Barracks"])
    ],"6 July 1964");
  R(army,1967,"M","Northern garrison · Moyale","inf","list","Mzuzu",
    "The army established a permanent garrison in northern Malawi in December 1967. The garrison anniversary account gives the station but no company roster.",[moyale],[
      G("Northern Region",["inf|list|M|Moyale garrison"])
    ],"6 December 1967");
  R(army,1981,"PW","Paratrooper Wing and airborne school","airborne","list","Malawi",
    "The army created the wing and its training school in 1981. A later proposal for a special operations company was still under discussion when the military survey appeared.",[return84],[
      G("Airborne organisation",["airborne|list|PW|Paratrooper Wing","support|list|AS|Airborne school"],"airborne")
    ]);
  R(army,1984,"MA","Malawi Army · light infantry and support","inf","army","Malawi",
    "The military survey credits each of the three light infantry battalions with 1,114 authorised posts, including a large headquarters company and five rifle companies. A fourth battalion remained a proposal. The letters identify positions in the return.",[return84],[
      G("Light infantry",[..."ABC"].map(s=>`inf|bn|${s}|Light infantry battalion ${s}|Five rifle companies||5`)),
      G("Support battalion",["art|co|A|105 mm artillery battery","recon|list|R|Reconnaissance troop","aa|list|AD|Air defence detachment","navy|list|N|Naval detachment"],"support","bn","S"),
      G("Other elements",["air|list|AW|Air Wing","airborne|list|PW|Paratrooper Wing","support|list|MC|Military college"])
    ]);
  R(army,1987,"K","Operation Kwaeni · Nacala corridor","inf","list","Northern Mozambique",
    "The Malawi Defence Force dates the operation to 1986–93. Human Rights Watch dates the deployment along the railway to April 1987 and records the withdrawal in 1993. The reports do not list the individual companies.",[mdf,["Human Rights Watch · Nacala railway deployment","https://www.hrw.org/reports/1997/rusfed/lmsa/"]],[
      G("Malawian troops",["inf|list|K|Nacala railway security force"])
    ],"April 1987 – mid-1993");
  R(army,1993,"M","Operation Bwezani · northern troops","inf","list","Mzuzu",
    "Soldiers from Moyale Barracks took part in the operation to disarm the Malawi Young Pioneers. The account identifies the participating garrison.",[mdf,moyale],[
      G("Northern Region",["inf|list|M|Moyale Barracks troops"])
    ],"December 1993");
})();
