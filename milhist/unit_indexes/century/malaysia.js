"use strict";
(()=>{
  const {R,G}=window.Century;
  const start="malay-regiment", malaya="malaya", conflict="confrontation", later="federation";
  const army=["Malaysian Army · Sorotan Darat 80, June 2022","https://elibrary.army.mil.my/images/Sorotan%20Darat%20pdf/SD80.pdf#page=80"];
  const regiment=["Royal Malay Regiment · formation and service history","https://en.wikipedia.org/wiki/Royal_Malay_Regiment"];
  const recce=["Royal Armoured Corps · Federation units","https://en.wikipedia.org/wiki/Royal_Armoured_Corps_(Malaysia)"];
  const ranger=["Royal Ranger Regiment · battalion histories","https://en.wikipedia.org/wiki/Royal_Ranger_Regiment"];
  const missions=["Malaysian Army · United Nations operations","https://army.mil.my/index.php/mengenai-kami/sejarah/misi-pbb"];
  const malays=n=>Array.from({length:n},(_,i)=>"inf|bn|"+(i+1)+"|"+(i+1)+(["st","nd","rd"][i]||"th")+" Battalion, Malay Regiment");
  const bde=["British Army Review · raising the Malaysian Rangers, p. 103","https://www.army.mod.uk/media/6558/bar-report-malayan-emergency.pdf#page=103"];
  const camb=["British Army · Soldier, August 1957, p. 21","https://soldier.army.mod.uk/media/vqblh3eb/august-1957-vol-13-no6.pdf#page=21"];

  R(start,1933,1,"Malay Regiment · experimental company","inf","co","Port Dickson, Negeri Sembilan",
    "Twenty-five recruits reported to the new company under Major G. McBruce. This first intake formed the nucleus of the regiment.",[army,regiment,camb],[
    G("First intake",["inf|co|1|1st Experimental Company|25 recruits"])
  ],"1 March 1933");

  R(start,1935,"MR","Malay Regiment · expansion from company strength","inf","list","Port Dickson",
    "The unit reached 150 personnel at the beginning of 1935. Further recruiting provided two rifle companies and a headquarters section with machine guns, signals and drums.",[regiment],[
    G("Rifle companies",["inf|co|I|First rifle company","inf|co|II|Second rifle company"]),
    G("Headquarters section",["mg|list|MG|Vickers machine-gun platoon","signal|list|S|Signallers","inf|list|D|Corps of drums"],"hq")
  ],"1935 expansion");

  R(start,1938,1,"First full battalion","inf","list","Port Dickson",
    "The regiment reached battalion strength in January. The return records 17 British officers, six Malayan officers, 11 warrant officers and 759 other personnel.",[army,regiment],[
    G("Malay Regiment",malays(1))
  ],"1 January 1938");

  R(start,1941,"MR","Malay Regiment · two battalions","inf","reg","Malaya and Singapore",
    "The new 2nd Battalion formed on 1 December. The entries cover the Malay Regiment’s own units in the defence of Singapore. Captain R. R. C. Carter led the carrier platoon during training.",[army,regiment],[
    G("Infantry battalions",malays(2)),G("Specialist element",["recon|list|BC|Bren carrier platoon"],"recon")
  ],"December 1941");

  R(start,1942,1,"Pasir Panjang and Bukit Chandu","inf","bn","Singapore · 1st Malaya Infantry Brigade",
    "The 1st Battalion defended the ridge. B Company fought on 13 February. C Company moved to Bukit Chandu, where Second Lieutenant Adnan Saidi commanded a platoon. The supporting platoons appear separately from the rifle companies.",
    [regiment,["Battle of Pasir Panjang · defence of the ridge","https://en.wikipedia.org/wiki/Battle_of_Pasir_Panjang"]],[
    G("1st Battalion · identified companies",["hq|co|HQ|Headquarters Company","inf|co|A|A Company","inf|co|B|B Company|Pasir Panjang Ridge","inf|co|C|C Company|Bukit Chandu"]),
    G("Platoons recorded in the defence",["inf|list|AS|Adnan Saidi’s platoon|C Company","mortar|list|M|Mortar Platoon","aa|list|AA|Anti-Aircraft Platoon","recon|list|BC|Bren Carrier Platoon"])
  ],"13–14 February 1942");

  R(malaya,1948,"MR","Malay Regiment · opening of the Emergency","inf","reg","Federation of Malaya",
    "Two Malay Regiment battalions served in Malaya at the start of the Emergency. The 3rd Battalion joined them later in 1948.",[regiment],[
    G("Existing force",malays(2)),G("Expansion during 1948",["inf|bn|3|3rd Battalion, Malay Regiment"])
  ],"June 1948 · initial force and expansion");

  R(malaya,1954,"FA","Federation Army · Emergency expansion","command","list","Federation of Malaya",
    "By 1954 the Malay Regiment had seven battalions. Two additional formations raised in 1952 drew recruits from several communities. The infantry and armoured car units later supplied the reconnaissance corps.",[regiment,recce],[
    G("Malay Regiment",malays(7),"inf","reg","MR"),
    G("Federation units",["inf|bn|1|1st Battalion, Federation Regiment","recon|bn|AC|Federation Armoured Car Regiment"])
  ],"1954");

  R(malaya,1957,"FA","Federation Army · independence","command","list","Federation of Malaya",
    "The August issue of Soldier documented a locally staffed brigade signals service, armoured cars and military training. These entries distinguish the brigade headquarters from other units in the same account.",[camb,recce],[
    G("1st Federal Infantry Brigade",["hq|list|HQ|Brigade headquarters","signal|list|S|Headquarters signallers"],"inf","brigade",1),
    G("Other Federation formations",["inf|bn|1|1st Battalion, Federation Regiment","recon|bn|AC|Federation Armoured Car Regiment","command|list|MC|Military College|Officer training"])
  ],"August 1957 · independence period");

  R(malaya,1960,"RC","Federation Reconnaissance Corps","recon","list","Federation of Malaya",
    "The Federation Regiment and the Federation Armoured Car Regiment merged to form the corps. Its regiments operated British scout and armoured cars, including Daimler and Ferret vehicles.",[recce],[
    G("Reconnaissance regiments",["recon|bn|1|1st Federation Reconnaissance Regiment","recon|bn|2|2nd Federation Reconnaissance Regiment"],"recon")
  ],"1 January 1960");

  R(malaya,1960,"MSF","Malayan Special Force · first Congo contingent","inf","list","Republic of the Congo · ONUC",
    "Lieutenant Colonel Ungku Nazaruddin commanded the first contingent. The infantry battalion deployed less one company, with C Squadron from 2 Recce.",
    [regiment,["Malayan Parliament · defence report on the Congo deployment","https://repositori.parlimen.gov.my/bitstream/123456789/4155/1/DR-26041962#page=111"],
      ["Malaysian Peacekeeping Centre · first deployment","https://aaptc.asia/storage/files/1/agm/2023-Australia/AAPTC%20-%20Malaysia%20-%20MPC%20Comdt.pdf#page=2"]],[
    G("Malayan contingent",["inf|bn|4|4th Battalion, Royal Malay Regiment|Less one company","recon|co|C|C Squadron, 2nd Reconnaissance Regiment"])
  ],"1960 · first rotation");

  R(malaya,1962,"MSF","Malayan Special Force · brigade expansion","inf","brigade","Congo · ONUC",
    "The 1962 defence report described a brigade headquarters, an infantry battalion and a reconnaissance regiment with supporting troops. Those unit types appear below without assuming the original contingent remained in place.",
    [["National Archives of Malaysia · Tun Abdul Razak’s 1962 defence statement, p. 16","https://pustakailmu.arkib.gov.my/images/koleksi-ucapan-perdana-menteri/tun-abdul-razak/1962-ucapan-ucapan-tun-haji-abdul-razak-bin-hussein.pdf#page=16"],regiment],[
    G("Reported strength",["hq|list|HQ|Brigade headquarters","inf|bn|I|Royal Malay Regiment battalion","recon|bn|R|Reconnaissance regiment","train|list|S|Supporting troops"])
  ],"1962");

  R(conflict,1963,1,"First Malaysian Rangers","inf","list","Baird Camp, Ulu Tiram · Johor",
    "The Sarawak Rangers disbanded on 15 September. About 100 former members joined the new battalion the next day under Lieutenant Colonel E. Gopsill. Its training cadre moved to Sungai Petani in October.",[ranger,bde],[
    G("Malaysia Day formation",["inf|bn|1|1st Battalion, Malaysian Rangers|Former Sarawak Rangers cadre"])
  ],"16 September 1963");

  R(conflict,1963,3,"Kalabakan · Royal Malay Regiment","inf","bn","Tawau district, Sabah",
    "The Kalabakan post drew personnel from C Company under Major Zainal Abidin bin Haji Yaacob. The company card identifies the parent unit of the smaller party at the post.",
    [regiment,["University of Malaya · Kalabakan incident study","https://sare.um.edu.my/index.php/SEJARAH/article/download/61661/18557/174058#page=3"]],[
    G("3rd Battalion, Royal Malay Regiment",["inf|co|C|C Company|Kalabakan detachment"],"inf","bn",3)
  ],"29 December 1963");

  R(conflict,1965,"MR","Malaysian Rangers · regional recruiting","inf","reg","Peninsular Malaysia, Sarawak and Sabah",
    "The first two battalions grew from different recruiting bases in Borneo. A third battalion formed at Ipoh in July, bringing together recruits from the peninsula, Sarawak and Sabah.",[ranger,bde],[
    G("Ranger battalions",["inf|bn|1|1st Malaysian Rangers|Sarawak cadre","inf|bn|2|2nd Malaysian Rangers|Sabah recruits","inf|bn|3|3rd Malaysian Rangers|Suvla Lines, Ipoh · formed 1 July"])
  ],"July 1965");

  R(later,1970,7,"7th Rangers · first companies","inf","bn","Quetta Camp, Kluang · Johor",
    "The first 202 recruits formed two rifle companies. The battalion subsequently drew personnel from the 8th Malay Regiment and the 2nd, 3rd and 4th Rangers.",[ranger],[
    G("Initial intake",["inf|co|I|First rifle company","inf|co|II|Second rifle company"])
  ],"10 May 1970");

  R(later,1979,"RR","Ranger Regiment · regular and territorial units","inf","reg","Perak and Penang",
    "The 8th Rangers served in Perak from 1977. On 1 March 1979 the 14th Territorial Battalion became the regular 9th Rangers. Its original 1971 intake came from Sabah’s Local Defence Force.",[ranger],[
    G("Selected battalions",["inf|bn|8|8th Rangers|Hulu Perak, Kinta and Kuala Kangsar","inf|bn|9|9th Rangers|Batu Uban, Penang · former 14th Territorial Battalion"])
  ],"March 1979");

  R(later,1990,8,"8th Rangers · airborne conversion","airborne","list","10th Strategic Brigade",
    "The 8th Rangers reached operational status as a parachute battalion on 1 July. The parent brigade became the 10th Parachute Brigade in 1994.",
    [ranger,["10th Parachute Brigade · formation history","https://en.wikipedia.org/wiki/10th_Parachute_Brigade_(Malaysia)"]],[
    G("Parachute infantry",["airborne|bn|8|8th Battalion (Parachute), Ranger Regiment"],"airborne")
  ],"1 July 1990");

  R(later,1993,19,"19th Royal Malay · Somalia","mech","list","Mogadishu · UNOSOM II",
    "The battalion began deploying 870 personnel in June. Its Condor armoured carriers supported the rescue force during the battle of Mogadishu on 3–4 October.",[missions,regiment],[
    G("Mechanized infantry",["mech|bn|19|19th Battalion, Royal Malay Regiment|Condor armoured personnel carriers"],"mech")
  ],"June–October 1993");

  [[1993,"I",23,3,"September 1993"],[1994,"II",5,2,"August 1994"],[1995,"III",12,1,"28 March 1995"]].forEach(([y,no,bn,ar,date])=>{
    R(later,y,no,"MALBATT "+no+" · Bosnia and Herzegovina","mech","bn","Bosnia and Herzegovina · UNPROFOR",
      "The Malaysian contingent combined personnel from the Royal Malay Regiment and the armoured corps. The numbered units identify the contributors to this rotation. Their entire home establishments did not deploy together.",[regiment,missions],[
      G("Contingent and contributing units",["mech|bn|"+no+"|Malaysian Battalion "+no,"inf|list|"+bn+"|Royal Malay Regiment · Battalion "+bn,"armor|list|"+ar+"|Armoured Regiment "+ar],"mech")
    ],date);
  });
})();
