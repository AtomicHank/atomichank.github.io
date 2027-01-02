"use strict";
(()=>{
  const {R,G,contingent}=window.Century;
  const early="colonial",w1="world-war-i",inter="interwar",w2="world-war-ii",post="transition",army="independence",late="regional";
  const kar=["King’s African Rifles · formation and wartime expansion","https://en.wikipedia.org/wiki/King%27s_African_Rifles"];
  const mobil=["Chakoten · battalions and Hordern’s 1914 return","https://www.chakoten.dk/wp-content/uploads/2018/01/The-Kings-African-Rifles-eng.pdf#page=7"];
  const home=["Uganda National NGO Forum · Militarisation of Public Administration, p. 9","https://ngoforum.or.ug/wp-content/uploads/2024/03/Militarisation-of-Public-Administration-A-Threat-to-Democratic-Governance-1.pdf#page=11"];
  const rifles=["Uganda Army · formation and unit table, 1962–71","https://en.wikipedia.org/wiki/Uganda_Army_(1962%E2%80%931971)"];
  const amin=["Uganda Army · military government and war, 1971–80","https://en.wikipedia.org/wiki/Uganda_Army_(1971%E2%80%931980)"];
  const kagera=["Invasion of Kagera · units and chronology","https://en.wikipedia.org/wiki/Invasion_of_Kagera"];
  const kampala=["Battle of Kampala · January 1986","https://en.wikipedia.org/wiki/Battle_of_Kampala"];
  const congo=["International Court of Justice · Armed Activities on the Territory of the Congo, 2005 judgment","https://api.icj-cij.org/sites/default/files/case-related/116/116-20051219-JUD-01-00-EN.pdf#page=42"];
  R(early,1902,"4","4th (Uganda) Battalion · King’s African Rifles","inf","bn","Uganda Protectorate",
    "The African companies of the Uganda Rifles formed the 4th Battalion of the new regiment. Its nine companies made it the largest battalion by company count.",[kar,mobil],[
      G("Former Uganda Rifles",["inf|bn|4|4th Battalion, KAR|Nine companies||9"])
    ],"1 January 1902");
  R(early,1902,"5","5th (Uganda) Battalion · Indian contingent","inf","bn","Uganda Protectorate",
    "The Indian contingent of the Uganda Rifles became a separate battalion of four companies. This unit disbanded in 1904. The later 5th Battalion recruited in Kenya.",[kar,mobil],[
      G("Indian contingent",["inf|bn|5|5th Battalion, KAR|Four companies||4"])
    ],"1 January 1902");
  R(w1,1914,"4","4th King’s African Rifles · mobilisation","inf","bn","Bombo and East African outstations",
    "The seven companies each had 125 other ranks. The official history lists 22 officers and one British NCO separately. Letters distinguish companies in the return.",[mobil],[
      G("Headquarters",["hq|list|HQ|Battalion headquarters · Bombo"]),
      G("Companies",[..."ABCDEFG"].map(s=>({kind:"inf",level:"co",short:s,title:`Company ${s}`,companyRoll:true,roll:[["Other ranks",125,"rifle"]],note:"Each silhouette represents one of the 125 other ranks in the company."})))
    ],"August 1914");
  R(w1,1915,"4","4th King’s African Rifles · reorganisation","inf","bn","East Africa",
    "The pre-war small companies gave way to four larger rifle companies. The new battalion establishment totalled 1,045 men.",[kar],[
      G("Reorganised infantry",["inf|bn|4|4th Battalion, KAR|Four companies||4"])
    ]);
  R(w1,1917,"4/4","4/4 King’s African Rifles · forming battalion","inf","bn","Mbagathi, near Nairobi",
    "Uganda supplied the recruits for the fourth battalion of the 4th Regiment. It formed at the training centre outside Nairobi and subsequently joined the pursuit of German raiders.",[["Great War in Africa Association · 4/4 KAR","https://gweaa.com/th-battalion-of-th-regiment-uganda-of-kings-african-rifles-great-war/"]],[
      G("4th Regiment",["inf|bn|4/4|4th Battalion, 4th King’s African Rifles"])
    ],"1 May 1917");
  R(w1,1918,"4","4th Regiment · six Ugandan battalions","inf","reg","East Africa",
    "The 4th Regiment expanded to six battalions. In the unit fractions the first number indicates the battalion. The last two battalions served in garrison and training roles.",[kar],[
      G("Western Force",["inf|bn|1/4|1/4 KAR","inf|bn|2/4|2/4 KAR"]),
      G("Eastern Force",["inf|bn|3/4|3/4 KAR","inf|bn|4/4|4/4 KAR"]),
      G("German East Africa garrison",["inf|bn|5/4|5/4 KAR"]),
      G("Training Force",["inf|bn|6/4|6/4 KAR"])
    ],"Late 1918");
  R(inter,1921,"4","4th Battalion · Bombo and the north-east frontier","inf","bn","Uganda Protectorate",
    "The establishment allowed 20 officers and 659 other ranks. Each of three rifle companies had three platoons. Headquarters, the depot and one company occupied Bombo. Two platoons served in Entebbe and the remaining troops covered the north-east frontier.",[["League of Nations · Uganda, p. 152","https://deriv.nls.uk/dcn23/1939/6472/193964723.23.pdf#page=156"]],[
      G("Battalion",["hq|list|HQ|Headquarters · Bombo","inf|co|A|Rifle company A · Bombo","inf|co|B|Rifle company B","inf|co|C|Rifle company C","mg|list|MG|Machine-gun section","train|list|D|Depot · Bombo"]),
      G("Reserve",["inf|list|R|KAR reserve|342 at the end of 1921","inf|list|V|Uganda Rifle Corps|36 volunteers"])
    ],"1921–22 return");
  R(inter,1937,"4","4th King’s African Rifles · peacetime return","inf","bn","Uganda and Kenya",
    "A company headquarters and three platoons served in Kenya. The return covers the whole battalion and gives a reserve of 150 other ranks.",[["League of Nations · Armaments Year-Book 1937, Uganda, p. 184","https://deriv.nls.uk/dcn23/1952/8738/195287389.23.pdf#page=194"]],[
      G("Battalion companies",["inf|co|A|Rifle company A","inf|co|B|Rifle company B","mg|co|MG|Machine-gun company"])
    ]);
  R(w2,1941,"21","1/4 King’s African Rifles · East African campaign","inf","brigade","11th African Division",
    "The Uganda battalion fought in the 21st East Africa Infantry Brigade. The two other battalions in the brigade came from Nyasaland and Northern Rhodesia.",[["British Military History · 11th African Division, February 1941","https://www.britishmilitaryhistory.co.uk/wp-content/uploads/sites/124/2020/01/11-African-Division-1940-41.pdf"]],[
      G("21st East Africa Infantry Brigade",["inf|bn|1/4|1/4 King’s African Rifles",contingent("malawi-1925","inf|list|1/2|1/2 King’s African Rifles"),contingent("zambia-1939","inf|list|1|1st Battalion, Northern Rhodesia Regiment")],"inf","brigade","21")
    ],"10 February 1941");
  R(w2,1944,"11","Uganda battalions · Burma campaign","inf","division","11th East Africa Division",
    "Each of the three East African brigades had a Ugandan infantry battalion. The 4th, 34th and 44th were separate battalions.",[["British Military History · 11th East Africa Division, 1944–45","https://www.britishmilitaryhistory.co.uk/wp-content/uploads/sites/124/2024/04/11-E.A.-Division-1943-45-V2_1.pdf"]],[
      G("21st East Africa Infantry Brigade",["inf|bn|4|4th (Uganda) Battalion, KAR"],"inf","brigade","21"),
      G("25th East Africa Infantry Brigade",["inf|bn|34|34th (Uganda) Battalion, KAR"],"inf","brigade","25"),
      G("26th East Africa Infantry Brigade",["inf|bn|44|44th (Uganda) Battalion, KAR"],"inf","brigade","26")
    ],"1944–45");
  R(post,1956,"4","4th King’s African Rifles · A Company in Kenya","inf","bn","Gilgil, Kenya",
    "A photograph in the National Army Museum collection identifies A Company of the Uganda battalion on a route march in the Rift Valley.",[["National Army Museum · A Company near Gilgil","https://collection.nam.ac.uk/detail.php?acc=1991-03-14-7"]],[
      G("4th (Uganda) Battalion",["inf|co|A|A Company"])
    ],"c. 1956");
  R(post,1961,"4","4th King’s African Rifles · pre-independence garrison","inf","bn","Jinja",
    "The 4th Battalion at Jinja formed the nucleus of the national army. The sources identify the battalion immediately before the transfer without giving a company return.",[home,rifles],[
      G("Jinja garrison",["inf|bn|4|4th (Uganda) Battalion, KAR"])
    ],"On the eve of independence");
  R(army,1962,"1","Uganda Rifles · national army","inf","bn","Jinja",
    "The Uganda Rifles inherited the former 4th KAR. The new army initially numbered about 700. The Uganda Army name came into use in August, before independence in October.",[home,rifles],[
      G("Former 4th KAR",["inf|bn|1|1st Battalion, Uganda Rifles"])
    ],"October 1962");
  R(army,1965,"UA","Uganda Army · four infantry battalions","inf","army","Jinja, Moroto, Mubende and Mbarara",
    "The army added the 3rd and 4th battalions in 1965. The roster gives the battalion stations and lists the new brigade headquarters separately.",[rifles],[
      G("Command",["hq|list|1|1st Brigade headquarters"],"hq"),
      G("Infantry",["inf|bn|1|1st Infantry Battalion · Jinja","inf|bn|2|2nd Infantry Battalion · Moroto","inf|bn|3|3rd Infantry Battalion · Mubende","inf|bn|4|4th Infantry Battalion · Mbarara"])
    ]);
  R(army,1969,"UA","New specialist units and brigade headquarters","army","army","Uganda",
    "The specialist reconnaissance regiment and Military Police date from 1967. The Fort Portal paratroopers followed in 1969.",[rifles],[
      G("Brigade headquarters",["hq|list|1|1st Brigade","hq|list|2|2nd Brigade · Masaka"],"hq"),
      G("Specialists",["recon|list|5|5th Mechanised Specialist Reconnaissance Regiment · Malire","airborne|bn|2|2nd Paratrooper Battalion · Fort Portal","police|list|MP|Military Police"])
    ]);
  R(army,1974,"UA","Army mutinies · selected garrisons","inf","list","Kampala and Mbarara",
    "Unrest at Malire Barracks marked the March coup attempt. In November troops at Mbuya and members of the Suicide Battalion at Mbarara revolted. These are unit identifications across separate events.",[amin],[
      G("Kampala",["inf|list|M|Malire Barracks troops","inf|list|MB|Mbuya Barracks troops"]),
      G("Mbarara",["inf|bn|S|Suicide Battalion"])
    ],"March and November 1974");
  R(late,1978,"UA","Kagera invasion · Ugandan forces","army","army","Northern Tanzania",
    "The units listed took part at different stages of the invasion. The reported 2,000 to 3,000 troops in late October represent the field force. The diagrams illustrate parent units.",[kagera,amin],[
      G("Battalions",["mech|bn|M|Malire Battalion","inf|bn|G|Gonda Battalion","inf|bn|S|Simba Battalion","airborne|bn|2|2nd Paratrooper Battalion"]),
      G("Other participating formations",["marine|list|MR|Marine Regiment","armor|list|K|Kifaru Regiment","art|list|AS|Artillery and Signals Regiment","airforce|list|AF|Uganda Army Air Force"])
    ],"October–November 1978");
  R(late,1979,"UA","Lukaya · opposing Ugandan units","inf","list","Lukaya",
    "Government troops fought alongside Libyan and Palestinian forces. The Ugandan exile unit Kikosi Maalum fought with the Tanzanians. Accounts disagree on the presence of the Suicide Battalion.",[["Battle of Lukaya · forces engaged","https://en.wikipedia.org/wiki/Battle_of_Lukaya"]],[
      G("Uganda Army",["art|list|AS|Artillery and Signals Regiment","inf|list|CH|Chui Regiment","inf|list|S|Suicide Battalion|Presence disputed"]),
      G("Ugandan exiles with Tanzania",["inf|bn|KM|Kikosi Maalum"])
    ],"March 1979");
  R(late,1986,"NRA","Mobile Division · National Resistance Army","inf","division","Uganda",
    "A later account by Yoweri Museveni identifies eleven battalions under Salim Saleh. Their strength varied. Zonal forces held territory behind the mobile units.",[["Uganda Broadcasting Corporation · retrospective command list, p. 4","https://ubc.go.ug/wp-content/uploads/2025/09/PPU-H.E-THE-PRESIDENTS-STATEMENT-ON-THE-NRMS-TIME-TESTED-STRATEGY-OF-PRINCIPLED-UNITY.pdf#page=4"],kampala],[
      G("Mobile battalions",[1,3,5,7,9,11,13,15,17,19,21].map(n=>`inf|bn|${n}|NRA Battalion ${n}`))
    ],"January 1986");
  R(late,1986,"K","Battle of Kampala","inf","list","Kampala",
    "This action roster separates the National Resistance Army units that attacked Kampala from the government formations defending it. The Mobile Division return covers a wider force.",[kampala],[
      G("National Resistance Army",[...[1,3,5,7,11].map(n=>`inf|bn|${n}|NRA Battalion ${n}`),"inf|list|SF|Special Force"]),
      G("Uganda National Liberation Army",["inf|list|SB|Southern Brigade","air|list|AW|Air Wing"])
    ],"17–26 January 1986");
  R(late,1990,"NRA","National Resistance Army · reported commands","army","army","Uganda",
    "The country study reports six brigades. No detailed public establishment was available. The source lists the Police Air Wing separately.",[["Federal Research Division · Uganda, organisation and strength","https://tile.loc.gov/storage-services/master/frd/frdcstdy/ug/ugandacountrystu00byrn_0/ugandacountrystu00byrn_0.pdf#page=246"]],[
      G("Brigade commands",[..."ABCDEF"].map(s=>`inf|list|${s}|Brigade ${s} · position in return`))
    ]);
  R(late,1995,"UG","ECOMOG · Uganda contingent","inf","list","Liberia",
    "The UN reported 760 Ugandan personnel in the regional peace force. The figures represent the whole contingent.",[["UN Secretary-General · S/1995/158, p. 5","https://documents.un.org/api/symbol/access?l=en&s=S%2F1995%2F158&t=pdf#page=5"]],[
      G("ECOMOG",[{kind:"inf",level:"co",short:"UG",title:"Uganda contingent",roll:[["Personnel",760,"soldier",10]],note:"Each figure represents ten personnel."}])
    ]);
  R(late,1998,"UPDF","Uganda People’s Defence Force · eastern Congo","inf","list","Beni, Butembo and Bunia",
    "Uganda reported three battalions and no more than 2,000 personnel in eastern Congo on 1 August. The International Court of Justice recorded this as Uganda’s account. Letters identify positions in that account.",[congo],[
      G("Border deployment",[..."ABC"].map(s=>`inf|bn|${s}|Infantry battalion ${s}`))
    ],"1 August 1998");
  R(late,1998,"7","7th Infantry Battalion · Congo deployment","inf","bn","Aru to Watsa",
    "A field report cited by the International Court of Justice identifies the battalion’s operational force at Aru. It left for Watsa via Duruba on 14 August.",[congo],[
      G("UPDF field force",["inf|bn|7|7th Infantry Battalion|Operational element"])
    ],"10–14 August 1998");
  R("colonial",1913,"U","Uganda Protectorate · rifles and constabulary","inf","list","Uganda",
    "The yearbook lists one King’s African Rifles battalion and a separate armed constabulary. The rifle return counts rank and file only. A police commissioner commanded the constabulary.",
    [["The Statesman’s Year-Book 1913 · Uganda","https://en.wikisource.org/wiki/Page%3AStatesman%27s_Year-Book_1913.djvu/300"]],[
      G("Military force",[{"kind":"inf","level":"co","short":"K","title":"King’s African Rifles · one battalion","roll":[["Rank and file",850,"rifle",10]],"note":"","companyRoll":false}]),
      G("Police command",[{"kind":"police","level":"co","short":"P","title":"Armed constabulary","roll":[["Constabulary",1026,"rifle",9]],"note":"","companyRoll":false}],"police")
    ],"1913 yearbook");
})();
