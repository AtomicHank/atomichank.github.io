"use strict";
(()=>{
  const {R,G}=window.Century;
  const independence="independence", interwar="interwar", restoration="restoration";
  const march="https://www.generalstaff.org/NAF/Pt_I_1939-1940/940rcaa.pdf";
  const baltbat="https://www.dcaf.ch/sites/default/files/publications/documents/publication.pdf#page=46";
  const rifles="https://enciklopedija.lv/skirklis/31625";
  const army="https://enciklopedija.lv/skirklis/156316";
  const sigulda="https://enciklopedija.lv/skirklis/197076";
  const riflemen=["Daugavgrīva","Rīga","Kurzeme","Vidzeme","Zemgale","Tukums","Bauska","Valmiera"];
  const numbers=(n,start=1)=>Array.from({length:n},(_,i)=>start+i);
  const rifleCompanies=(n,start=1)=>numbers(n,start).map(i=>"inf|co|"+i+"|Rifle company "+i);
  riflemen.forEach((place,i)=>{
    R("riflemen",1915,i+1,place+" Latvian Rifle Battalion","inf","bn","Russian Army · Latvian territorial units","The battalion establishment provided 1,286 personnel, including four companies of 267 each, a headquarters of 18 and five specialist detachments. These units predated the Republic of Latvia.",[rifles,"https://militaryheritagetourism.info/en/military/topics/view/85"],[
      G("Rifle companies",rifleCompanies(4)),
      G("Headquarters and detachments",["hq|list|HQ|Battalion staff","recon|list|R|Scouts","mg|list|MG|Machine gunners","pioneer|list|E|Demolitions","signal|list|S|Signallers","train|list|T|Supply detachment"])
    ],(i<3?"August":i===3?"September":"November")+" 1915 · formation");
  });
  R("riflemen",1916,"LR","Latvian Riflemen · battalion expansion","inf","list","Russian Army · Riga front","After the March fighting, the rifle battalions began adding two extra companies each. This view shows the six-company stage before the regimental reorganisation.",[rifles,"https://encyclopedia.1914-1918-online.net/wp-content/uploads/2023/01/ams/958382/pdf/1914-1918-Online-latvian_riflemen-2014-10-08.pdf#page=2"],[
    G("Field battalions",riflemen.map((name,i)=>"inf|bn|"+(i+1)+"|"+name+" Rifle Battalion|||6")),
    G("Replacement training",["inf|list|R|Reserve Battalion"])
  ],"1916 · six-company establishment");
  riflemen.forEach((place,i)=>{
    R("riflemen",1916,i+1,place+" Latvian Rifle Regiment","inf","reg","Russian Army · Latvian Riflemen","The new regimental establishment called for 2,555 personnel, two battalions and nine specialist detachments. The regiment had sixteen machine guns and six bomb throwers or mortars.",[rifles,"https://militaryheritagetourism.info/en/military/topics/view/85"],[
      G("I Battalion",rifleCompanies(4),"inf","bn","I"),
      G("II Battalion",rifleCompanies(4,5),"inf","bn","II"),
      G("Regimental troops",["command|list|HQ|Regimental headquarters","inf|list|9|Nine specialist detachments"])
    ],"November 1916");
  });
  R("riflemen",1917,"LR","Latvian Rifle Division · Christmas Battles","inf","division","Russian 12th Army · Jelgava operation","The two brigades came together on 3 January by the Gregorian calendar, 21 December under the calendar then in use in Russia. Augusts Ernests Misiņš commanded the temporary division.",[rifles,"https://militaryheritagetourism.info/en/military/topics/view/85"],[
    ...[1,2].map(n=>G("Latvian Rifle Brigade "+n,riflemen.slice(4*n-4,4*n).map((place,i)=>"inf|reg|"+(4*n-3+i)+"|"+place+" Rifle Regiment||2|4"),"inf","brigade",n))
  ],"January 1917");
  R(independence,1919,"N","North Latvian Brigade","inf","brigade","Northern Latvia · Estonian southern front","Jorģis Zemitāns commanded this Latvian formation under Estonian operational control. Valmiera and Cēsis followed a three-battalion model. The new Jelgava regiment initially had only two battalions.",["https://enciklopedija.lv/skirklis/58539","https://www.pygmywars.com/rcw/history/latvia/natoobcesis.pdf#page=2",sigulda],[
    G("Line regiments",["inf|reg|1|1st Valmiera Infantry Regiment|Raised in Tartu|3|4","inf|reg|2|2nd Cēsis Infantry Regiment|Former reserve battalion|3|4","inf|reg|3|3rd Jelgava Infantry Regiment|Rūjiena and Naukšēni|2|4"]),
    G("Other brigade units",["inf|list|P|North Latvian partisan detachment","art|bn|A|Artillery group|Two batteries attached to Cēsis||2","cav|co|1|1st Cavalry Squadron","cav|co|2|2nd Cavalry Squadron"])
  ],"Late June 1919");
  R(independence,1919,"CES","Latvian attachments · Cēsis","inf","list","Estonian 6th Infantry Regiment","The Estonian regiment’s field return identifies a Latvian cavalry squadron and the local students’ company fighting alongside it.",["https://www.pygmywars.com/rcw/history/latvia/natoobcesis.pdf#page=2"],[
    G("Latvian detachments",["cav|co|C|Plan-Dubrovsky’s cavalry squadron|75 sabres","inf|co|S|Cēsis Students Company|40 bayonets"])
  ],"Late June 1919");
  const divisions=[
    ["Kurzeme",["Liepāja","Ventspils","Jelgava"],"The South Latvian Brigade formed the core of this division."],
    ["Vidzeme",["Valmiera","Cēsis","Rīga"],"The North Latvian Brigade provided the Valmiera and Cēsis regiments. They changed numbers from 1 and 2 to 4 and 5."],
    ["Latgale",["Sigulda","Daugavpils","Rēzekne"],"The former 3rd Jelgava Regiment became the 7th Sigulda in August. The division began forming its own artillery in January 1920."],
    ["Zemgale",["Aizpute","Dobele","Bauska"],"The army began organising the fourth division in December. This register shows its three infantry regiments."]
  ];
  divisions.forEach(([place,names,notes],idx)=>{
    const title=(idx+1)+". "+place+" Division";
    const infantry=names.map((name,i)=>"inf|reg|"+(idx*3+i+1)+"|"+name+" Infantry Regiment");
    R(independence,1919,idx+1,title,"inf","division","Latvian Army",notes,[army],[
      G("Infantry",infantry),...(idx<2?[G("Artillery",["art|list|A|"+place+" Artillery Regiment"],"art")]:[])
    ],"December 1919");
    R(interwar,1939,idx+1,title,"inf","division","Latvian Army","Peacetime infantry regiments usually had two or three battalions with two or three companies each. The diagrams show the larger pattern. The Sigulda regiment had a separate four-battalion establishment.",[army,sigulda],[
      G("Infantry",infantry.map((r,i)=>r+(idx===2&&i===0?"||4|3":"||3|3"))),
      G("Field artillery regiment",numbers(3).map(i=>"art|bn|"+i+"|"+place+" Field Artillery Group "+i),"art","reg",idx+1),
      ...(idx===3?[G("Mounted troops",["cav|list|1|1st Cavalry Regiment"],"cav")]:[])
    ],"1939 peacetime organisation");
  });
  R(independence,1920,"SIB","Latvian formations returning from Siberia","inf","list","Siberia to Latvia","Allied shipping brought these formations back to Latvia during the second half of 1920. The army absorbed the returning personnel.",[army],[
    G("Returning formations",["inf|bn|1|1st Latvian Liberation Battalion · Troitsk","inf|list|IM|Imanta Regiment"])
  ],"July–December 1920");
  R(interwar,1921,1,"1st Cavalry Regiment","cav","reg","Daugavpils · Zemgale Division","The regiment combined cavalry drawn from the four infantry divisions. Two mounted groups each had two cavalry squadrons and one machine-gun squadron. Cyclists also served in the regiment.",["https://vesture.eu/index.php/Latvijas_armijas_j%C4%81tnieku_pulks",army],[
    ...["I","II"].map(n=>G("Mounted group "+n,["cav|co|1|First cavalry squadron","cav|co|2|Second cavalry squadron","mg|co|MG|Machine-gun squadron"],"cav","bn",n)),
    G("Cyclists",["inf|co|I|First cyclist squadron","inf|co|II|Second cyclist squadron"])
  ],"Formed 5 March 1921 · regimental establishment");
  R(interwar,1922,"TD","Technical Division · formation","command","division","Latvian Army","The command brought engineers, armoured vehicles, communications, railway troops and aviation under a common administration.",[army],[
    G("Original units",["pioneer|bn|E|Sapper Battalion","armor|bn|T|Motor and Tank Group","signal|bn|S|Electrotechnical Group","armor|list|AT|Armoured Train Group","air|list|A|Aviation Group"])
  ],"16 January 1922");
  R(interwar,1939,7,"7th Sigulda Infantry Regiment","inf","reg","Latgale Division","The regimental history describes an exceptional four-battalion structure with separate cyclist and ski companies. Each battalion normally grouped three rifle companies and a machine-gun company. Positions illustrate the pattern.",[sigulda],[
    ...numbers(4).map(n=>G("Battalion "+n,[...rifleCompanies(3),"mg|co|MG|Machine-gun company"],"inf","bn",n)),
    G("Specialist companies",["inf|co|C|Cyclist company","inf|co|S|Ski company"])
  ],"Interwar establishment");
  R(interwar,1940,"TD","Technical Division and independent artillery","command","list","Latvian Army","The Latvian chronology records the end of the armoured train regiment on 3 February and formation of the motor and tank brigade on 1 March. The artillery inspector controlled the independent artillery.",[army,march],[
    G("Technical Division",["pioneer|list|E|Sapper Regiment","armor|list|T|Motor and Tank Brigade","signal|bn|S|Signals Battalion","air|list|A|Aviation Regiment"],"command","division","TD"),
    G("Artillery inspector",["heavy|list|H|Heavy Artillery Regiment","art|list|C|Coastal Artillery Regiment","aa|list|AA|Anti-Aircraft Regiment","art|bn|I|Independent Artillery Group"],"art")
  ],"1 March 1940");
  const base="https://www.mil.lv/en/node/3462";
  R(restoration,1992,"LV","First Defence Forces battalions","inf","army","Rīga and Suži","A headquarters battalion replaced the Riga training centre. The reconnaissance assault battalion at Suži had 262 authorised posts and trained conscripts.",["https://www.mil.lv/lv/par-mums/vesture/latvijas-armija-no-1991gada-lidz-musdienam","https://www.mil.lv/lv/vienibas/sauszemes-speku-mehanizeta-kajnieku-brigade/1-mehanizetais-kajnieku-bataljons"],[
    G("Headquarters Battalion",["guards|co|G|Guard of Honour Company|2 May"],"hq","bn","HQ"),
    G("Training and field forces",["airborne|bn|ID|Reconnaissance Assault Battalion|Suži · 1 May"])
  ],"1992 formation orders");
  R(restoration,1996,"MS","Mobile Rifle Brigade","motor","brigade","Ādaži","The brigade formed around the Defence Forces Training Centre in January 1995. The gun group joined in September 1996.",[base],[
    G("Field battalions",["motor|bn|MR|Mobile Rifle Battalion|Alūksne","pioneer|bn|E|Engineer Battalion|Salaspils","airborne|bn|ID|Reconnaissance Assault Battalion|Suži","art|bn|A|100 mm Gun Group|Ādaži"]),
    G("Training and support",["hq|list|HQ|Brigade headquarters","train|bn|S|Support Battalion","inf|bn|T|Training Battalion","signal|list|SC|Signals Training Centre|Sigulda","inf|list|BG|Border Guard Training Centre|Ventspils"])
  ],"September 1996");
  R(restoration,1996,"LV","Latvian company · BALTBAT","inf","list","Baltic Battalion","In October 1996 BALTBAT became a permanent Baltic infantry battalion. Estonia, Latvia and Lithuania each provided one company. The three partners shared headquarters and logistics.",[baltbat,"https://www.vestnesis.lv/ta/id/209480"],[
    G("National contribution",["inf|co|LV|Latvian infantry company"]),
    G("Multinational support",["hq|list|HQ|Joint headquarters and logistics company"])
  ],"October 1996");
  R(restoration,1999,"MS","Mobile Rifle Training Centre","inf","brigade","Ādaži","The training centre gained brigade responsibilities in July. Latvia’s Baltic Battalion contingent fell under its administrative authority.",[base],[
    G("New subordinate elements",["art|bn|A|Artillery Group","inf|bn|C|Type C Infantry Battalion","inf|list|LV|Latvian BALTBAT contingent|Administrative attachment"])
  ],"1 July 1999");
})();
