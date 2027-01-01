"use strict";
(()=>{
  const {R,G}=window.Century;
  const police=["South African Military History Society · Northern Rhodesia Police","https://www.samilitaryhistory.org/7/p07mayne.html"];
  const reg=["Northern Rhodesia Regiment · service history","https://en.wikipedia.org/wiki/Northern_Rhodesia_Regiment"];
  const journal=["Queen’s Royal Regiment Journal · November 1955","https://queensroyalsurreys.org.uk/journals-and-newsletters/queens-royal-regiment-journals/volume-11/qrr-1955-nov.pdf#page=13"];
  const third=["Orders of Battle · 3rd Battalion assignments","https://www.ordersofbattle.com/Units/UnitSuperiors?UniX=9741"];
  const survey=["The Back Badge · The Zambian Army, 1968","https://www.rcmcollection.com/archives/back-badge-1968-winter.pdf#page=70"];
  const study=["Institute for Security Studies · The Zambian military","https://issafrica.s3.amazonaws.com/site/uploads/EVOLUTCHAP12.PDF#page=5"];
  const un=["UNIDIR · Peacekeeping in Africa, Zambian forces","https://unidir.org/files/publication/pdfs/peacekeeping-in-africa-capabilities-and-culpabilities-104.pdf#page=485"];
  const num=(arr,type)=>arr.map(i=>"inf|bn|"+i+"|"+type+" "+i);
  const roll=(short,title,rows)=>({kind:"police",level:"co",short,title,roll:rows,note:"The chart gives the reported force total across all stations."});
  const nrr=ns=>num(ns,"Northern Rhodesia Regiment · Battalion");
  R("colonial",1902,"NE","North Eastern Rhodesia Constabulary","police","list","Fort Jameson",
    "Fourteen stations reported to headquarters at Fort Jameson. A separate force held the territory to the west.",[police],[
      G("Fourteen stations",[roll("NE","Constabulary",[["Personnel",385,"rifle",5]])],"police")
    ]);
  R("colonial",1902,"BN","Barotse Native Police","police","list","Kalomo",
    "The western force, raised in 1900, covered five stations from Kalomo.",[police],[
      G("Five stations",[roll("BN","Barotse Native Police",[["Personnel",149,"rifle"]])],"police")
    ]);
  R("colonial",1912,"NR","Northern Rhodesia Police · amalgamation","police","list","Livingstone",
    "The constabulary and Barotse police merged after the two territories united. The combined force had 777 personnel.",[police],[
      G("Force headquarters and stations",[roll("NR","Northern Rhodesia Police",[["Officers",19,"officer"],["British NCOs",8,"rifle"],["Other ranks",750,"rifle",10]])],"police")
    ]);
  R("colonial",1913,"NR","Northern Rhodesia Police · reorganisation","police","list","Livingstone",
    "The administration divided the police into separate military and civil branches.",[police],[
      G("Branches",["inf|list|M|Military branch · Fighting Force","police|list|C|Civil police"],"police")
    ],"August 1913");
  R("world-war-i",1914,"NR","Northern Rhodesia Police · frontier detachments","inf","list","Abercorn and Sesheke",
    "The force went on active service on 11 August. Police and volunteers defended Abercorn on 5 September. A second action took place across the Zambezi on 21 September.",[police],[
      G("Northern frontier",["police|list|NR|Local police at Abercorn","inf|list|V|Local volunteers"]),
      G("Southern frontier",["police|list|S|Sesheke detachment|Caprivi post"])
    ],"August–September 1914");
  R("world-war-i",1916,"NR","Service companies · Northey’s advance","inf","list","German East Africa",
    "Five companies of the Northern Rhodesia Police joined Major General Northey’s advance. Letters distinguish the five positions in the account.",[police],[
      G("Military branch",[..."ABCDE"].map(s=>"inf|co|"+s+"|Service company "+s))
    ],"May 1916");
  R("interwar",1933,"NRR","Northern Rhodesia Regiment · formation","inf","list","Northern Rhodesia",
    "The former military branch became an independent infantry regiment. Civil policing remained with the Northern Rhodesia Police.",[reg,police],[
      G("Successor forces",["inf|list|NRR|Northern Rhodesia Regiment","police|list|NRP|Northern Rhodesia Police"])
    ]);
  R("interwar",1937,"NRR","Northern Rhodesia Regiment · half-strength battalion","inf","bn","Northern Rhodesia",
    "The League of Nations lists 395 officers and other ranks. A training depot supported two rifle companies and a machine-gun company. Letters distinguish the two rifle companies.",
    [["League of Nations · Armaments Year-Book 1937, p. 191","https://deriv.nls.uk/dcn23/1952/8738/195287389.23.pdf#page=201"]],[
      G("Battalion",["hq|list|D|Training depot","inf|co|A|Rifle company A","inf|co|B|Rifle company B","mg|co|MG|Machine-gun company"])
    ]);
  R("world-war-ii",1940,"1","1st Battalion · Tug Argan Gap","inf","bn","British Somaliland",
    "The battalion held the pass alongside East African artillery and the machine gunners of the Somaliland Camel Corps.",[journal,reg],[
      G("Northern Rhodesia",nrr([1])),
      G("Other defenders",["art|co|EA|East African Light Battery","mg|co|SC|Machine-gun Company, Somaliland Camel Corps"])
    ],"August 1940");
  R("world-war-ii",1942,"27","27th Northern Rhodesia Infantry Brigade","inf","brigade","Madagascar",
    "The three Northern Rhodesia battalions moved to Madagascar. The 3rd Battalion remained under the brigade until July 1943.",[journal,third,["Battalion histories · Northern Rhodesia Regiment","https://www.armedconflicts.com/topic/view/43202"]],[
      G("Infantry battalions",nrr([2,3,4]))
    ]);
  R("world-war-ii",1944,"1","1st Battalion · Kabaw Valley","inf","bn","Burma",
    "The battalion served with the 11th East African Division in the Fourteenth Army during the Kabaw Valley advance.",[reg,journal],[
      G("11th East African Division · contribution",nrr([1]))
    ],"Late 1944");
  R("world-war-ii",1945,"3","3rd Battalion · Arakan","inf","bn","Burma",
    "The 3rd Battalion served in the 22nd East Africa Infantry Brigade following its transfer from the Northern Rhodesia brigade.",[journal,third],[
      G("22nd East Africa Infantry Brigade · contribution",nrr([3]))
    ]);
  R("transition",1954,"1","1st Battalion · Malayan Emergency","inf","bn","Singapore and Malaya",
    "A contemporary regimental account records the battalion’s arrival at Singapore in November. Lieutenant Colonel G. H. W. Goode commanded it.",[journal,reg],[
      G("Federal regular forces",nrr([1]))
    ],"November 1954");
  R("transition",1955,"3","Royal Rhodesia Regiment · territorial expansion","inf","bn","Northern Rhodesia",
    "Extension of territorial training north of the Zambezi led to the formation of a local battalion of the Royal Rhodesia Regiment.",["https://en.wikipedia.org/wiki/Rhodesia_Regiment"],[
      G("Territorial Force",["inf|bn|3|3rd (Northern Rhodesia) Battalion, Royal Rhodesia Regiment"])
    ]);
  R("transition",1963,"FA","Regular infantry at the end of Federation","inf","list","Northern Rhodesia",
    "Two regular battalions remained in Northern Rhodesia. They formed the first two battalions of the Zambia Regiment at independence.",[survey,study],[
      G("Federal Army",["inf|bn|1|1st Battalion, Northern Rhodesia Regiment","inf|bn|2|2nd Battalion, King’s African Rifles"])
    ],"December 1963");
  R("independence",1964,"ZA","Army headquarters and Ndola brigade group","inf","army","Zambia",
    "The 1st Northern Rhodesia Regiment and 2nd King’s African Rifles became the 1st and 2nd Battalions of the Zambia Regiment. A British team assisted with training.",[survey,study],[
      G("Command and training",["hq|list|HQ|Army headquarters","hq|list|B|Brigade headquarters · Ndola","hq|list|S|Training school","support|list|UK|British Joint Services Training Team"],"hq"),
      G("Brigade group",["inf|bn|1|1st Battalion, Zambia Regiment","inf|bn|2|2nd Battalion, Zambia Regiment","recon|co|AC|Armoured car squadron","art|co|L|Light battery","pioneer|co|E|Engineer squadron"]),
      G("Services",["signal|co|S|Signals squadron","train|co|T|Transport squadron","train|co|O|Ordnance supply company","medical|list|M|Medical unit"],"support")
    ],"24 October 1964");
  R("independence",1995,"UN","UNAMIR · Zambia battalion","inf","bn","Rwanda",
    "The UN Secretary-General reported changes in patrol assignments for the Zambian and Ghanaian battalions early in the year.",[["UN Security Council · S/1995/107","https://documents.un.org/api/symbol/access?l=en&s=S%2F1995%2F107&t=pdf#page=6"],un],[
      G("Zambian contingent",["inf|bn|UN|Zambian infantry battalion"])
    ],"February 1995");
  R("independence",2000,"ZA","Zambian Army · national survey","inf","army","Zambia",
    "The UNIDIR survey estimates 17,000 active army personnel. Numbers distinguish the infantry battalions counted in the survey. Regimental subdivisions are illustrative.",[un],[
      G("Infantry",num([1,2,3,4,5,6],"Infantry battalion")),
      G("Other arms",["armor|reg|AR|Armoured regiment","art|reg|FA|Artillery regiment","pioneer|bn|E|Engineer battalion"])
    ],"c. 2000");
  R("independence",2000,"UN","UNAMSIL · Zambian battalion","inf","bn","Sierra Leone",
    "The UN report records the detention of Zambian personnel during the May crisis. The diagram illustrates the parent battalion.",[["UN Security Council · S/2000/455","https://docs.un.org/en/S/2000/455"]],[
      G("Zambian contingent",["inf|bn|UN|Zambian infantry battalion"])
    ],"May 2000");
})();
