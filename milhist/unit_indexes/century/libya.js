"use strict";
(()=>{
  const {R,G}=window.Century;
  const ot="ottoman", conquest="conquest", pre="colonial", war="world-war-ii", royal="kingdom", post="republic";
  const provinces=["Istanbul University · Ottoman defences in Tripolitania, table 12","https://www.academia.edu/42834174/Trablusgarp_Vilayeti_%C3%9Czerinde_%C4%B0talya_Tehdidinin_Ortaya_%C3%87%C4%B1k%C4%B1%C5%9F%C4%B1_ve_Osmanl%C4%B1_Devletinin_Ald%C4%B1%C4%9F%C4%B1_Askeri_Siyasi_Tedbirler"];
  const lib=p=>["Italian colonial forces · Libya, PDF p. "+p,"https://tacticalorganization.com/wp-content/uploads/2023/07/Italy-Colonial-Foreign-text.pdf#page="+p];
  const ns=p=>["National Intelligence Survey 49 · Libyan armed forces, PDF p. "+p,"https://www.cia.gov/readingroom/docs/CIA-RDP01-00707R000200080014-2.pdf#page="+p];
  const lc=p=>["Library of Congress · Libya, a country study, PDF p. "+p,"https://tile.loc.gov/storage-services/master/frd/frdcstdy/li/libyacountrystud00metz_0/libyacountrystud00metz_0.pdf#page="+p];
  const guard=["Soldier · British Military Mission, September 1958","https://soldier.army.mod.uk/media/k2dpl1yv/september-1958-vol-14-no7.pdf#page=21"];
  const air=["Italian Army Elite Units and Special Forces · formation of the parachute battalion","https://new.zodml.org/sites/default/files/2023-07/epdf.pub_italian-army-elite-units-and-special-forces-1940-4.pdf#page=21"];
  const maletti=["Maletti Group · July and December orders of battle","https://en.wikipedia.org/wiki/Maletti_Group"];
  const number=(k,lv,desc,ns)=>ns.map(n=>k+"|"+lv+"|"+n+"|"+desc+" "+n);
  const libyan=ids=>number("inf","bn","Libyan Infantry Battalion",ids);

  R(ot,1911,42,"42nd Independent Division · Tripoli district","inf","division","Tripoli, Ottoman Empire",
    "The May return and the account of the outbreak of war show a dispersed force. Five infantry battalions near Tripoli together mustered only about 1,070 men. The numbered batteries and squadrons below indicate the quantities reported.",
    [provinces],[
      G("Infantry",["inf|list|5|Five infantry battalions|Reduced strength"]),
      G("Cavalry",number("cav","co","Mounted squadron",[1,2,3]),"cav"),
      G("Field batteries",number("art","co","Field battery",[1,2,3,4]).map(x=>x+"|Four guns"),"art"),
      G("Garrison artillery",["heavy|bn|F|Fortress artillery battalion|About 160 personnel"],"heavy")
    ],"1911 · opening of the Italo-Turkish War","tr");
  R(ot,1911,57,"57th Ottoman Infantry · Derna detachments","inf","reg","Derna, Cyrenaica",
    "Two battalions of the Ottoman 57th Infantry received new designations and went to the Derna front. These entries trace their former numbers.",
    [["Çanakkale Savaşları Ansiklopedisi · 57th Infantry","https://canakkalesavaslariansiklopedisi.com/57nci-piyade-alayi/"]],[
      G("Redesignated battalions",["inf|bn|42|42nd Tripoli Rifle Battalion|Former II Battalion, 57th Infantry","inf|bn|III|III Battalion, 124th Infantry|Former III Battalion, 57th Infantry"])
    ],"1911 · Derna front","tr");

  R(conquest,1913,"TR","First locally raised colonial infantry","inf","list","Italian-held Libya",
    "The Italian encyclopedia names five battalion commanders and lists a sixth battalion forming during the summer. The separate colonial governments retained control of their own troops.",
    [["Treccani · Italian colonial forces in Libya","https://www.treccani.it/enciclopedia/colonia_%28Enciclopedia-Italiana%29/"]],[
      G("Battalions in service",["De Marchi","Brighenti","Versace","Rivieri","Nigra"].map((name,i)=>"inf|bn|"+(i+1)+"|Libyan Battalion "+(i+1)+"|"+name)),
      G("Organizing",["inf|list|6|6th Libyan Battalion"])
    ],"Summer 1913","it");
  R(conquest,1915,"SN","Senussi forces · western Egyptian frontier","inf","list","Sollum to Mersa Matruh",
    "Ottoman advisers supported Ahmed Sharif al-Senussi’s forces. Contemporary estimates distinguished trained regulars from tribal fighters. The campaign account records about 300 regulars at Sidi Barrani in November.",
    [["National Army Museum · Senussi Revolt","https://www.nam.ac.uk/explore/senussi-revolt"],["Senussi campaign · frontier engagements","https://en.wikipedia.org/wiki/Senussi_campaign"]],[
      G("Senussi forces",["inf|list|M|Muhafizia · regular troops","inf|list|B|Bedouin irregulars","art|list|G|Four field guns reported near Gebel Medwa","mg|list|MG|Machine-gun detachments"])
    ],"November–December 1915");
  R(conquest,1930,"CY","Colonial Corps of Cyrenaica","inf","list","Cyrenaica",
    "An Italian account records the force available when Graziani arrived in Benghazi. Italian forces also displaced civilians and confined communities in camps during the campaign against Omar al-Mukhtar.",
    [["Regio Esercito · Cyrenaica campaign, March 1930 return","https://www.regioesercito.it/pages/camplibia4.html"]],[
      G("Infantry",["inf|list|LY|Two Libyan battalions","inf|list|ER|Five Eritrean battalions","motor|co|F|Motorized frontier company"]),
      G("Mounted and mobile troops",["cav|list|S|Five Savari cavalry squadrons","recon|list|C|Two Meharisti camel squadrons","recon|list|AC|Three armoured car units"],"cav"),
      G("Support",["art|list|A|Three batteries","air|list|AF|Four air squadrons"],"art")
    ],"March 1930","it");
  R(conquest,1931,"LY","Libyan colonial establishment","inf","list","Tripolitania and Cyrenaica",
    "The authorized local force included six infantry battalions and seven Saharan groups. Mounted units served under a cavalry command. Company and battery labels distinguish positions in the establishment.",
    [lib(9)],[
      G("Field forces",["inf|list|I|Six infantry battalions","recon|list|S|Seven Saharan groups","cav|list|SV|Two Savari squadrons","cav|list|SP|Three Spahi groups"]),
      G("Camel artillery group",number("art","co","Camel artillery battery",[1,2,3]),"art","bn","A"),
      G("Other arms",["art|list|G|Two gunner companies","art|list|SA|Two Saharan artillery platoons",...number("signal","co","Signal company",[1,2,3]),"pioneer|co|E|Engineer company"],"command")
    ],"December 1931","it");

  R(pre,1935,"DIV","Libyan Colonial Division · East Africa","inf","division","Ethiopian campaign",
    "Guglielmo Nasi’s expeditionary division organized its six main infantry battalions in pairs. This order follows the October expeditionary roster, which also lists X Battalion separately.",[["Libyan Colonial Division · 3 October order of battle","https://en.wikipedia.org/wiki/Italian_Libyan_Colonial_Division"],lib(11)],[
      ...[["II","III"],["IV","V"],["VIII","IX"]].map((ids,i)=>G("Libyan Infantry Regiment "+(i+1),libyan(ids),"inf","reg",i+1)),
      G("Additional infantry and artillery",["inf|bn|X|X Libyan Battalion","art|list|1|1st Libyan Artillery Regiment","art|bn|65|65/17 howitzer group"])
    ],"3 October 1935","it");
  R(pre,1938,"FA","Fanti dell’Aria · parachute training battalion","airborne","bn","Castel Benito airfield, Tripoli",
    "Lt Col Goffredo Tonini commanded about 300 Libyans and 30 Italian officers and NCOs. The battalion had a headquarters and four rifle companies.",[air,["Ascari del Cielo · recruitment and command","https://en.wikipedia.org/wiki/1st_Paratroopers_Regiment_%22Fanti_dell%27Aria%22"]],[
      G("Training battalion",["hq|list|HQ|Battalion headquarters",...number("airborne","co","Parachute rifle company",[1,2,3,4])],"airborne")
    ],"22 March 1938","it");
  R(pre,1939,1,"1st Libyan Parachute Regiment · formation","airborne","reg","Castel Benito",
    "A second battalion formed in April. The two battalions provided the nucleus of the first parachute regiment the following month.",[air],[
      G("Parachute battalions",["airborne|bn|I|I Parachute Battalion|||4","airborne|bn|II|II Parachute Battalion|||4"],"airborne")
    ],"18 May 1939","it");
  R(pre,1939,"RC","Royal Corps of Libyan Troops · mobilization","inf","list","Italian Libya",
    "The Italian staff ordered a partial mobilization in August. The order specified the battalions and machine-gun companies by number. It preceded the creation of the two Libyan infantry divisions.",
    [lib(11)],[
      G("Infantry",libyan(["I","II","III","V","VI","VII","VIII","IX"])),
      G("Other manoeuvre units",["cav|list|I|I Spahi Group","cav|list|SV|Savari Group","airborne|bn|P|Parachute Battalion"]),
      G("Static machine guns",number("mg","co","Static machine-gun company",[2,3,5,8,9,12,13,16,18]),"mg"),
      G("Mobile machine guns",["mg|co|8|8th Motorized Machine Gun Squadron",...number("mg","co","Motorized machine-gun company",[1,2])],"mg"),
      G("Artillery and engineers",[...number("art","bn","77/28 field gun group",[1,2,6,7]),"art|bn|4|4th Group · 65/17 howitzers",...number("pioneer","bn","Engineer battalion",[1,2])],"art")
    ],"15 August 1939","it");

  const divisional=["Niehorster · Libyan infantry divisions, 10 June 1940","https://niehorster.org/019_italy/40_organ/div_libica_40.html"];
  const infantry=(r,ids)=>G("Libyan Infantry Grouping "+r,ids.map(([n,name])=>"inf|bn|"+n+"|"+n+" Libyan Infantry Battalion · "+name),"inf","reg",r);
  [
    [1,"1st","Luigi Sibille",[["VIII","Bardia"],["IX","Agedabia"],["X","Nufilia"]],[["XI","Derna"],["XII","Barce"],["XIII","Zezem"]],[6,7],"https://en.wikipedia.org/wiki/1st_Libyan_Division_%28Italy%29"],
    [2,"2nd","Armando Pescatori",[["II","Offella"],["VI","Gefara"],["VII","Buerat"]],[["XIV","Sorman"],["XV","Tefren"],["XVI","Aziza"]],[1,2],"https://en.wikipedia.org/wiki/2nd_Libyan_Division_%28Italy%29"]
  ].forEach(([n,ord,commander,first,second,guns,src])=>R(war,1940,n,ord+" Libyan Division","inf","division","Italian North Africa",
    "General "+commander+" commanded the division. Two infantry groupings each fielded three named Libyan battalions. The divisional engineer battalion included the radio operators.",
    [divisional,[ord+" Libyan Division · battalion names and services",src],lib(12)],[
      G("Headquarters",["hq|co|HQ|Command Company","guards|list|C|Carabinieri section"],"hq"),
      infantry(2*n-1,first),infantry(2*n,second),
      G(ord+" Libyan Artillery Grouping",[...number("art","bn","77/28 field artillery group",guns),...number("aa","co","20/65 anti-aircraft battery",guns)],"art","reg",n),
      G(ord+" Mixed Engineer Battalion",["pioneer|co|E|Engineer company","signal|co|R|Telegraph and radio company","pioneer|list|S|Searchlight section"],"pioneer","bn",n),
      G("Other divisional troops",["at|co|"+n+"|"+ord+" Libyan Anti-Tank Company|47/32 guns","train|list|"+n+"|"+ord+" Libyan Transport Group","medical|list|M|Medical section","train|list|S|Supply section"])
    ],"10 June 1940","it"));
  R(war,1940,"M","Maletti Group · Nibeiwa","motor","list","Western Desert, Egypt",
    "The group’s strength changed between mobilization in July and the British offensive in December. This is the December combat roster, including Italian tank support.",[maletti,lib(12)],[
      G("Motorized battalions",[...number("motor","bn","Libyan Infantry Battalion",["I","V","XVII","XIX"]),"motor|bn|S|I Saharan Battalion"],"motor"),
      G("Artillery",["art|bn|I|I Group · 65/17 guns","art|bn|II|II Group · 75/27 guns","heavy|co|105|105/28 battery|Four guns","mortar|co|81|Mortar company|Nine 81 mm mortars",...number("at","co","47/32 anti-tank company",[1,2]),...number("aa","co","20 mm anti-aircraft battery",[1,2])],"art"),
      G("Attached armour",["armor|bn|II|II Medium Tank Battalion, 4th Tank Infantry Regiment|22 M11/39 tanks"],"armor")
    ],"December 1940","it");
  R(war,1940,"LY","Libyan infantry battalion · establishment","inf","bn","Italian North Africa",
    "By December a rifle company had three rifle platoons and a machine-gun platoon. The equipment table gives twelve light machine guns and three medium machine guns per company. The headquarters company included two 47 mm anti-tank guns.",[lib(12)],[
      G("Companies",["hq|co|HQ|Headquarters Company|Two-gun anti-tank platoon",...number("inf","co","Rifle company",[1,2,3])])
    ],"December 1940","it");
  R(war,1941,"LAF","Libyan Arab Force · Senussi Army","inf","list","Egypt and Cyrenaica",
    "Libyan exiles raised five battalions under British command. In December the 3rd and 4th advanced into Cyrenaica. Idris declined a British proposal to send the 1st and 2nd to Syria.",[lc(273),["Libyan Studies · the Libyan Arab Force and its war diaries","https://www.cambridge.org/core/journals/libyan-studies/article/popskis-private-myth-vladimir-peniakoff-the-libyan-arab-force-and-the-problem-of-memoir-evidence/F6F5D8152E7AD781993DE0820774600A"]],[
      G("Cyrenaica movement",number("inf","bn","Libyan Arab Force Battalion",[3,4])),
      G("Other battalions",number("inf","bn","Libyan Arab Force Battalion",[1,2,5]))
    ],"December 1941");

  R(royal,1952,"KG","King’s Guard · nucleus of the federal army","guards","list","Tripoli to Susa, Cyrenaica",
    "The government moved the King’s Guard from Tripoli to Susa to begin forming a national army. The British Military Mission arrived in December.",[ns(9),guard],[
      G("Founding personnel",["guards|co|KG|King’s Guard cadre|Former Emiral Guard","command|list|MM|British Military Mission|Advisory staff"])
    ],"1952");
  R(royal,1953,1,"Idris El Awal Battalion","inf","list","Cyrenaica",
    "About 80 former guardsmen provided the cadre for the first battalion. Officers and NCOs from the Cyrenaican police joined recruits from all three provinces. Training began in April.",[ns(9),guard],[
      G("Royal Libyan Army",["inf|bn|1|1st Infantry Battalion · Idris El Awal"])
    ],"Spring 1953");
  R(royal,1958,"RLA","Royal Libyan Army · expansion","inf","army","Kingdom of Libya",
    "The British mission reported a third infantry battalion approaching full strength. Field batteries and an armoured car squadron were completing training.",[guard],[
      G("Infantry",["inf|bn|1|Idris El Awal Battalion","inf|bn|2|2nd Infantry Battalion","inf|bn|3|3rd Infantry Battalion|Still forming"]),
      G("New arms",["recon|co|AC|Armoured car squadron","art|list|FA|Field batteries"])
    ],"September 1958");
  R(royal,1968,"RLA","Royal Libyan Army · final brigade arrangement","inf","army","Al Bayda",
    "The pre-coup structure placed a brigade in each of the two main cities. The national security force remained outside the Army. The survey describes the late monarchy without giving a precise muster date.",[ns(12),lc(273)],[
      G("Headquarters and brigades",["hq|list|HQ|General headquarters · Al Bayda","inf|list|T|Tripoli brigade","inf|list|B|Benghazi brigade"])
    ],"Late 1960s · before September 1969");

  R(post,1973,"LAR","Libyan Arab Republic Army · reorganization","command","army","Libya",
    "An early 1970s survey describes a reorganization with Egyptian advisers. Each mechanized brigade included an air defence artillery battalion of about 300 personnel.",[ns(13)],[
      G("Mechanized infantry",["mech|list|A|First of two mechanized infantry brigades","aa|bn|A|Air defence artillery battalion · first brigade","mech|list|B|Second mechanized infantry brigade","aa|bn|B|Air defence artillery battalion · second brigade"],"mech"),
      G("Other formations",["armor|list|T|Armoured brigade","guards|list|RG|Republican Guard brigade","airborne|bn|C|Airborne commando battalion"])
    ],"Early 1970s");
  R(post,1979,"UG","Libyan expeditionary force · Uganda","inf","list","Entebbe and Lukaya",
    "Libya airlifted personnel to support Idi Amin’s government. Accounts disagree on strengths and how much equipment reached the fighting. The entries identify the reported components.",[["Monitor · Battle of Lukaya","https://www.monitor.co.ug/uganda/magazines/people-power/how-battle-of-lukaya-shaped-war-between-uganda-tanzania-3339404"]],[
      G("Ground contingent",["inf|list|I|Infantry elements","armor|list|T|Tank elements|T-54 and T-55","art|list|R|Rocket artillery|BM-21"]),
      G("Entebbe",["air|list|AF|Air force detachment"],"air")
    ],"March 1979");
  R(post,1987,"LA","Libyan Army · independent battalions","command","army","Libya",
    "The country study counted independent battalions grouped for particular deployments. The rows distinguish the reported totals from one representative establishment per arm. The latter illustrate units within those totals.",[lc(290)],[
      G("Manoeuvre units",["armor|bn|T|Tank battalion|One of 20","mech|bn|M|Mechanized infantry battalion|One of 30","airborne|bn|P|Parachute battalion|One of ten under two special forces groups"]),
      G("Fire support",["art|bn|A|Artillery battalion|One of ten","aa|bn|AA|Anti-aircraft battalion|One of two","aa|list|SM|Six surface-to-air missile battalions","heavy|list|SS|Two surface-to-surface missile brigades"],"art")
    ],"1987");
  R(post,1987,"FD","Fada garrison · northern Chad","armor","list","Fada, Chad",
    "The Library of Congress study estimates 1,200 Libyan troops and 400 allied CDR fighters at Fada. The allies remained a separate Chadian force.",[["Library of Congress · Chad, the January offensive","https://www.marines.mil/Portals/1/Publications/Chad%20Study_4.pdf#page=78"]],[
      G("Libyan garrison",["armor|list|T|Tank elements","mech|list|M|Armoured vehicle elements"]),G("Local allies",["inf|list|CDR|Chadian CDR contingent"])
    ],"2 January 1987");
  R(post,1994,"AZ","Aouzou Strip · withdrawal return","command","list","Northern Chad",
    "The joint Libyan–Chadian team listed these eight locations for UN verification. The two governments confirmed the withdrawal on 30 May. The UN return does not specify the size of each battle group.",[["United Nations · S/1994/672, annex II","https://documents.un.org/api/symbol/access?l=en&s=S%2F1994%2F672&t=pdf#page=5"]],[
      G("Aouzou sites",["inf|list|AB|Aouzou base battle group","air|list|AF|Air force elements at the base","inf|list|AV|Aouzou village battle group"]),
      G("Other positions",["inf|list|C|Cazandou platoon","pioneer|list|E|Cazandou engineer troop","inf|list|OM|Oumou battle group","inf|co|OS|Oumshi infantry company","inf|list|RM|Ras El Mia combat team","inf|list|40|Well 40 battle group","inf|list|PK|Korizo Pass section"])
    ],"April–May 1994");

  const appointments=["Turkish Ministry of National Defence · official appointments, p. 80","https://www.msb.gov.tr/Content/Upload/Docs/askeritariharsiv/132-komutanbiyog2.pdf#page=80"];
  R(ot,1907,"85","85th Tripoli Regiment · second company","inf","reg","Tripolitania",
    "The Turkish military register records a posting to the second company of the third battalion on 26 February. The company diagram illustrates the recorded subunit. Other companies of the regiment are outside this return.",[appointments],[
      G("3rd Battalion, 85th Tripoli Regiment",["inf|co|2|2nd Company"],"inf","bn","3")
    ],"26 February 1907","tr");
  R(ot,1910,"57","Tripoli Division · 57th Regiment","inf","reg","Ottoman Libya",
    "The August appointment names the regiment’s fourth battalion. In the subsequent reorganisation the same formation became the third battalion of the 125th Regiment. The company layout is illustrative.",[appointments],[
      G("57th Regiment",["inf|bn|4|4th Battalion · later 3rd Battalion, 125th Regiment"],"inf","reg","57")
    ],"30 August 1910","tr");
})();
