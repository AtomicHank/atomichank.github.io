"use strict";
(()=>{
  const {R,G,contingent}=window.Century;
  const army=["Nigerian Army · regimental origins and amalgamation","https://army.mil.ng/about/"];
  const book=["Nigeria Handbook, 1919 · military forces","https://wasc.org.uk/Nigeria%20history%20docs/1919nigeriahandbookc00nige.pdf#page=146"];
  const yr=["League of Nations · Nigeria Regiment, pp. 165–166","https://deriv.nls.uk/dcn23/1939/6472/193964723.23.pdf#page=169"];
  const cam=["National Archives of Nigeria · Cameroons and East Africa, pp. 225–226","https://www.devletarsivleri.gov.tr/cdn?fileId=167#page=225"];
  const naf=p=>["George Nafziger · British Colonial Infantry Brigades 1939–1945, p. "+p+" (local collection)",""];
  const nafDiv=["George Nafziger · British Colonial Divisions 1939–1945, pp. 3–4 (local collection)",""];
  const burma=["British Military History · 81st West African Division","https://www.britishmilitaryhistory.co.uk/wp-content/uploads/sites/124/2019/11/81-W.A.-Division-1943-45.pdf"];
  const independence=["University of Edinburgh · transfer of military control and battalion locations","https://era.ed.ac.uk/server/api/core/bitstreams/b985d80c-4a18-4da6-b0e3-14b85c60a14b/content#page=185"];
  const tradoc=p=>["Nigerian Army Training and Doctrine Command · Military History Lectures","https://tradoc.mil.ng/material/MIL%20HISTORY%20_LECTURES%201%20%26%202_%20VOL%201-3.pdf#page="+p];
  const study=["Federal Research Division · Nigeria, field army and organisation chart","https://tile.loc.gov/storage-services/master/frd/frdcstdy/ni/nigeriacountryst00metz_0/nigeriacountryst00metz_0.pdf#page=317"];
  const biafra=["Igbo Studies Review · The Biafra Army","https://www.igbostudies.org/media/articles/pdfs/isr-no-9-2021-pp-75-94.pdf#page=7"];
  const bns=(...ids)=>ids.map(n=>`inf|bn|${n}|${n}${["th","st","nd","rd"][n]||"th"} Battalion, Nigeria Regiment`);
  const troops=(n)=>G("Brigade group services",[
    `art|co|${n}|${n} West African Light Battery`,`pioneer|co|${n}|${n} West African Field Company`,
    `medical|co|${n}|${n} West African Field Ambulance`,`police|list|${n}|Brigade provost section`,
    "train|list|S|West African Army Service Corps elements"
  ],"support");
  R("colonial",1901,"N","Northern Nigeria Regiment","inf","reg","Northern Protectorate",
    "The regiment had two foot battalions and two batteries. A mounted infantry battalion joined later. Battery letters distinguish the two positions in the handbook.",[book,army],[
      G("Infantry",["inf|bn|1|1st Battalion, Northern Nigeria Regiment","inf|bn|2|2nd Battalion, Northern Nigeria Regiment"]),
      G("Artillery",["art|co|A|Battery A","art|co|B|Battery B"],"art")
    ],"Late 1901","northern");
  R("colonial",1901,"S","Southern Nigeria Regiment","inf","reg","Southern Protectorate",
    "The southern force entered the West African Frontier Force separately from its northern counterpart. Its infantry later supplied the 3rd and 4th Battalions of the combined regiment.",[army,book],[
      G("Southern infantry",["inf|bn|1|First southern battalion","inf|bn|2|Second southern battalion"])
    ],"Late 1901","southern");
  R("world-war-i",1914,"NR","Nigeria Regiment · amalgamation","inf","reg","Nigeria",
    "The protectorates merged in January. The two northern and two southern foot battalions received consecutive numbers. The mounted infantry retained a distinct role. The 1916 ordinance confirmed the combined regiment in law.",[army,book,yr],[
      G("Former northern forces",[...bns(1,2),"cav|bn|MI|Mounted Infantry Battalion"]),G("Former southern forces",bns(3,4))
    ]);
  R("world-war-i",1917,"NB","Nigerian Brigade · East Africa","inf","brigade","Kilwa sector",
    "Over 4,000 men went to East Africa in four infantry battalions and a battery. In September most of the brigade concentrated at Kilwa. The letters indicate the four places in the expeditionary force.",[cam],[
      G("Expeditionary infantry",[..."ABCD"].map(n=>`inf|bn|${n}|Nigerian infantry battalion ${n}`)),
      G("Artillery",["art|co|B|Nigerian artillery battery"],"art")
    ],"September 1917");
  R("interwar",1923,"NR","Nigeria Regiment · home stations","inf","reg","Kaduna Junction",
    "The yearbook gives four infantry battalions of three companies each. It places the artillery at Zaria and the machine gunners and signalling school at Kano. Detachments belong to the battalions listed against each station.",[yr],[
      G("Regimental headquarters",["hq|list|HQ|Headquarters staff · Kaduna Junction"],"hq"),
      G("Infantry stations",["inf|bn|1|1st Battalion · Kaduna|Maiduguri and Sokoto||3","inf|bn|2|2nd Battalion · Lokoja|Keffi, Yola and Ankpa||3","inf|bn|3|3rd Battalion · Calabar|Bamenda, Okigwi and Abakaliki||3","inf|bn|4|4th Battalion · Ibadan|Abeokuta, Agbor and Lagos||3"]),
      G("Zaria",[{kind:"heavy",level:"co",short:"H",title:"3.7-inch howitzer battery",pieces:4},{kind:"mortar",level:"co",short:"M",title:"3-inch Stokes mortar battery",pieces:8}],"art"),
      G("Kano",["mg|list|MG|Machine gun platoon","signal|list|S|Signalling school"],"support")
    ]);
  R("interwar",1923,"R","West African Frontier Force · Nigeria Reserve","inf","list","Nigeria",
    "The reserve table separates the infantry and machine gun units, artillery and two groups of carriers. Each row records its own scale.",[["League of Nations · West Africa, reserve table, p. 159","https://deriv.nls.uk/dcn23/1939/6472/193964723.23.pdf#page=163"]],[
      G("Reserve personnel",[{kind:"inf",level:"co",short:"R",title:"Nigeria reserve establishment",note:"These are reserve categories for the whole territory.",roll:[["Infantry and machine guns",600,"rifle",10],["Artillery",20,"rifle"],["Gun carriers",48,"crew"],["Machine gun carriers",14,"crew"]]}])
    ]);
  R("world-war-ii",1939,1,"1st West African Infantry Brigade · formation","inf","brigade","Nigeria",
    "The Nigeria Regiment headquarters became brigade headquarters. The three original battalions stayed together until the 3rd left in March 1941.",[naf(5)],[G("Nigeria Regiment",bns(1,2,3))],"3 October 1939");
  R("world-war-ii",1940,23,"23rd Nigerian Infantry Brigade","inf","brigade","East African campaign",
    "The brigade used the title 3rd Nigerian Infantry Brigade from 24 June. On 18 July it became the 23rd. The same three battalions appear on either side of the change.",[naf(5),nafDiv],[G("Nigeria Regiment",bns(1,2,3))],"18 July 1940");
  R("world-war-ii",1941,4,"4th West African Infantry Brigade","inf","brigade","Nigeria",
    "The brigade formed around three Nigerian battalions. In February 1942 the 9th replaced the 6th.",[naf(7)],[G("Original battalions",bns(5,6,10))],"24 February 1941");
  R("world-war-ii",1943,1,"1st West African Infantry Brigade Group","inf","brigade","West Africa",
    "For part of the spring the 11th Nigeria and 3rd Sierra Leone Battalions augmented the original three. Both attachments ended on 24 May.",[naf(5)],[
      G("Regular battalions",bns(1,2,3)),G("Temporary attachments",[...bns(11),contingent("sierra-leone-1916","inf|bn|3S|3rd Battalion, Sierra Leone Regiment")]),
      G("Reconnaissance",["recon|co|1|1st Brigade Reconnaissance Squadron"],"recon"),troops(1)
    ],"March 1943");
  R("world-war-ii",1943,3,"3rd West African Infantry Brigade · Special Force","inf","brigade","India",
    "In November the brigade left the 81st Division for long-range penetration duties. This is the parent order of battle before the battalions split into columns.",[naf(6),naf(7),nafDiv,burma],[
      G("Infantry",bns(6,9,12)),G("Support",["support|list|1|1st West African Auxiliary Group"],"support")
    ],"November 1943");
  R("world-war-ii",1944,82,"82nd West African Division","inf","division","India and Burma",
    "The three brigades reverted from brigade groups to infantry brigades in August. The division combined six Nigerian and three Gold Coast battalions. Specialist troops appear at divisional level.",[nafDiv,naf(5),naf(6),naf(7)],[
      G("1st West African Infantry Brigade",bns(1,2,3),"inf","brigade","1"),
      G("2nd West African Infantry Brigade",[1,2,3].map(n=>contingent("ghana-colony",`inf|bn|${n}|${n} Battalion, Gold Coast Regiment`)),"inf","brigade","2"),
      G("4th West African Infantry Brigade",bns(5,9,10),"inf","brigade","4"),
      G("Artillery",["art|bn|102|102nd Light Artillery Regiment","at|bn|22|22nd Anti-Tank Regiment","mortar|bn|42|42nd Mortar Regiment"],"art"),
      G("Divisional troops",["recon|bn|82|82nd Division Regiment · armoured cars","pioneer|co|1|1st Field Company","pioneer|co|2|2nd Field Company","pioneer|co|4|4th Field Company","pioneer|co|9|9th Field Park Company","signal|list|82|Divisional signals","support|list|7|7th Auxiliary Group"],"support")
    ],"December 1944");
  R("world-war-ii",1945,3,"3rd West African Infantry Brigade · re-formation","inf","brigade","India",
    "The former brigade disbanded in November 1944. Headquarters re-formed on 1 March 1945. The 12th returned on 10 March and the 7th on 12 March.",[naf(6)],[G("Returning battalions",bns(7,12))],"12 March 1945");
  R("transition",1956,"NMF","Nigerian Military Forces","army","army","Nigeria",
    "The abolition of the Royal West African Frontier Force command separated Nigeria’s force from the other territories. The British Army Council retained authority until April 1958.",[independence],[G("National command",["hq|list|HQ|Nigerian Military Forces headquarters"])],"1 July 1956");
  R("transition",1960,"NA","Infantry at independence","inf","army","Kaduna, Ibadan, Abeokuta and Enugu",
    "Two of the five battalions were at Kaduna. The other three occupied separate garrisons. Letters distinguish battalions by station without assuming regimental numbers.",[independence],[
      G("Kaduna",["inf|bn|A|Kaduna battalion A","inf|bn|B|Kaduna battalion B","pioneer|co|E|Engineer squadron","art|co|B|Artillery battery"]),
      G("Other stations",["inf|bn|I|Ibadan battalion","inf|bn|A|Abeokuta battalion","inf|bn|E|Enugu battalion"])
    ]);
  R("transition",1965,"NA","Two-brigade army","army","army","Kaduna and Apapa",
    "Nigerian officers took command of the battalions by 1963 and held army and brigade staff posts by 1964. The army command changed hands in February 1965.",[tradoc(34)],[
      G("Brigade headquarters",["inf|list|1|1 Brigade · Kaduna","inf|list|2|2 Brigade · Apapa"],"hq")
    ]);
  R("civil-war",1967,"EC","Eastern Command · Enugu","inf","list","Eastern Region",
    "Around 240 soldiers of eastern origin remained at the former 1st Battalion. The command considered forming two more battalions. They appear separately as proposals.",[tradoc(37)],[
      G("Initial cadre",[{kind:"inf",level:"co",short:"1",title:"1st Battalion remnant",note:"One figure represents four soldiers.",roll:[["Soldiers at Enugu",240,"rifle",4]]}]),
      G("Proposed battalions",["inf|list|7|7 Battalion","inf|list|8|8 Battalion"])
    ],"Before secession");
  R("civil-war",1967,"3MC","Federal amphibious operations","marine","list","Bonny and Calabar",
    "The Lagos Garrison Organisation took Bonny in July. Two battalions of 3 Marine Commando Division landed at Calabar in October. NNS Lokoja carried 8 Battalion.",[tradoc(86)],[
      G("Bonny",["inf|list|LGO|Lagos Garrison Organisation"]),
      G("Calabar",["marine|bn|8|8 Battalion","marine|bn|B|Second landing battalion|Number unspecified","navy|list|L|NNS Lokoja"],"marine")
    ],"July–October 1967");
  R("civil-war",1968,"BA","Biafran Army · wartime expansion","army","army","Biafra",
    "The published account gives the divisions at the army’s greatest extent. The 13th became the 15th. These designations span the expansion and do not imply full divisional strengths.",[biafra],[
      G("Field divisions",[11,12,13,14,101].map(n=>`inf|list|${n}|Division ${n}`)),
      G("Independent brigades",["guards|list|S|S Brigade · presidential guard","inf|list|4|4th Commando Brigade"])
    ],"1968–69 · wartime organisation","biafra");
  R("republic",1986,6,"6th Guard Battalion","guards","bn","Lagos to Port Harcourt",
    "Guard battalions rotated between stations. The federal country study records this battalion’s move to Port Harcourt in midyear.",[study],[G("Transferred battalion",["guards|bn|6|6th Guard Battalion"],"guards")],"Mid-1986");
  const formations=[[1,"1st Mechanized Infantry Division","Kaduna","mech"],[2,"2nd Mechanized Infantry Division","Ibadan","mech"],[3,"3rd Armoured Division","Jos","armor"],[82,"82nd Airborne Division","Enugu","airborne"]];
  R("republic",1990,"NA","Federal army · field commands","army","army","Nigeria",
    "The army had four field divisions. A separate Guard Brigade and an armoured reconnaissance battalion protected the seat of government and army facilities near Lagos.",[study],[
      G("Field divisions",formations.map(([n,title,,kind])=>`${kind}|list|${n}|${title}`)),
      G("Lagos",["guards|bn|A|Guard battalion A","guards|bn|B|Guard battalion B","guards|bn|C|Guard battalion C","recon|bn|AR|Armoured reconnaissance battalion"],"guards")
    ]);
  for(const [n,title,place,kind] of formations)R("republic",1990,n,title,kind,"division",place,
    "The organisation chart places the division at "+place+". Each division had a reconnaissance battalion, an artillery brigade and an engineer brigade. The company diagrams illustrate the reconnaissance battalion.",[study],[
      ...(n===3?[G("Manoeuvre brigades",["armor|list|A|Armoured brigade A","armor|list|B|Armoured brigade B","mech|list|M|Mechanized brigade"],"armor")]:[]),
      G("Divisional troops",["recon|bn|R|Reconnaissance battalion","art|list|A|Artillery brigade","pioneer|list|E|Engineer brigade"],"support")
    ]);
  R("colonial",1906,"S","Northern Nigeria Regiment · Satiru column","inf","list","Sokoto district",
    "After the defeat of a mounted detachment in February, the West African Frontier Force assembled this column in March. The three groups together totalled 547.",
    [["Northern Nigeria Regiment · Satiru concentration","https://en.wikipedia.org/wiki/Northern_Nigeria_Regiment"]],[
      G("Column strength",[{"kind":"inf","level":"co","short":"S","title":"Field column","roll":[["Officers",21,"officer"],["British NCOs",9,"soldier"],["Rank and file",517,"rifle",11]],"note":"","companyRoll":false}])
    ],"March 1906","northern");
  R("interwar",1937,"NR","Nigeria Regiment · six infantry battalions","inf","reg","Royal West African Frontier Force",
    "Six battalions each had two rifle companies and one support company. The regiment also maintained a depot and a signal training centre. Company labels indicate positions. The battery profile illustrates a howitzer crew.",
    [["League of Nations · Armaments Year-Book, 1937, p. 189","https://deriv.nls.uk/dcn23/1952/8738/195287389.23.pdf#page=199"]],[
      G("Infantry battalion 1",["inf|co|1|Rifle company 1","inf|co|2|Rifle company 2","support|co|S|Support company"],"inf","bn","1"),
      G("Infantry battalion 2",["inf|co|1|Rifle company 1","inf|co|2|Rifle company 2","support|co|S|Support company"],"inf","bn","2"),
      G("Infantry battalion 3",["inf|co|1|Rifle company 1","inf|co|2|Rifle company 2","support|co|S|Support company"],"inf","bn","3"),
      G("Infantry battalion 4",["inf|co|1|Rifle company 1","inf|co|2|Rifle company 2","support|co|S|Support company"],"inf","bn","4"),
      G("Infantry battalion 5",["inf|co|1|Rifle company 1","inf|co|2|Rifle company 2","support|co|S|Support company"],"inf","bn","5"),
      G("Infantry battalion 6",["inf|co|1|Rifle company 1","inf|co|2|Rifle company 2","support|co|S|Support company"],"inf","bn","6"),
      G("Regimental troops",["hq|list|HQ|Regimental headquarters",
        "art|co|A|3.7-inch howitzer battery",
        "signal|list|S|Signal training centre",
        "train|list|D|Depot",
        {"kind":"inf","level":"co","short":"R","title":"Regimental reserve","roll":[["Reserve establishment",1200,"rifle",20]],"note":"","companyRoll":false}],"support")
    ]);
})();
