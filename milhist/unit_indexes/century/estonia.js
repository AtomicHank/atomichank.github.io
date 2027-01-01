"use strict";
(()=>{
  const {R,G}=window.Century;
  const independence="independence", interwar="interwar", restoration="restoration";
  const march="https://www.generalstaff.org/NAF/Pt_I_1939-1940/940rcaa.pdf";
  const baltbat="https://www.dcaf.ch/sites/default/files/publications/documents/publication.pdf#page=46";
  const history="https://mil.ee/en/defence-forces/history-of-the-defence-forces/", ces="https://www.pygmywars.com/rcw/history/latvia/natoobcesis.pdf#page=2";
  R(independence,1918,"EV","Estonian Army · first mobilisation","inf","division","Republic of Estonia","On 21 November the Provisional Government authorised one division with six infantry regiments. This is the initial plan. A second division followed in December.",[history],[
    G("Planned infantry regiments",Array.from({length:6},(_,i)=>"inf|reg|"+(i+1)+"|"+(i+1)+". jalaväepolk")),
    G("Specialists",["pioneer|bn|E|Engineer Battalion","air|list|A|Air half-company|Part of the engineer battalion"])
  ],"21 November 1918");
  R(independence,1918,"KP","Tartu partisans · Kuperjanov","inf","bn","Puurmani","Julius Kuperjanov formed a small partisan force in December. It grew into the battalion that fought at Paju in January and later carried his name. The company layout illustrates the later battalion.",["https://mil.ee/uudised/tartus-malestati-julius-kuperjanovi-103-surma-aastapaeva/",ces],[
    G("Founding detachment",["inf|list|T|Tartu partisan detachment"]),
    G("Later field establishment",["inf|bn|KP|Kuperjanov Partisan Battalion|Four companies at Cēsis in June 1919||4"])
  ],"23 December 1918 · formation");
  const companies=(first,counts)=>counts.map((n,i)=>"inf|co|"+(first+i)+"|"+(first+i)+". kompanii"+(n?"|"+n+" bayonets":""));
  const rifle=(n,first,counts)=>G(n+". pataljon",companies(first,counts),"inf","bn",n);
  R(independence,1919,3,"3rd Infantry Regiment · Cēsis","inf","reg","3rd Division · southern front","The regiment had three four-company battalions. Tallinn’s independent squadron transferred from the 6th Regiment. Two platoons of the 4th Battery supported different regiments.",[ces],[
    ...[1,2,3].map(n=>rifle(n,4*n-3,[0,0,0,0])),
    G("Scouts and attached cavalry",["recon|list|F|Foot scouts","cav|list|H|Mounted scouts","cav|co|T|Tallinn Independent Squadron|65 sabres"],"cav"),
    G("3rd Artillery Regiment",["art|co|3|3rd Battery|Two six-inch Schneider howitzers","art|list|I|1st Platoon, 4th Battery|Two 18-pounders"],"art","reg",3)
  ],"Late June 1919");
  R(independence,1919,6,"6th Infantry Regiment · Cēsis","inf","reg","3rd Division · southern front","Company returns count rifle strength in bayonets. Most of 12th Company served with narrow-gauge armoured train No. 4. A company of students reinforced the fourth battalion.",[ces],[
    rifle(1,1,[105,114,114,80]),
    G("2. pataljon",[...companies(5,[179,139,163,167]),"mg|co|MG|Machine-gun company|130 personnel"],"inf","bn",2),
    G("3. pataljon",[...companies(10,[92,95]),"inf|list|12|Platoon of 12th Company|38 bayonets","recon|list|R|Foot scouts|63 bayonets"],"inf","bn",3),
    G("4. pataljon",[...companies(13,[44,136,60]),"inf|co|1|1st Company, Viljandi–Pärnu Students Battalion|105 bayonets"],"inf","bn",4),
    G("Regimental troops",["mg|co|MG|Regimental machine-gun company|Four platoons","pioneer|list|E|Sapper detachment","cav|list|H|Mounted scouts","signal|list|S|Signals detachment","train|co|L|Labour company","hq|list|HQ|Staff detachment"]),
    G("Attached Estonian units",["art|co|6|6th Battery, 3rd Artillery Regiment|18-pounders","art|co|1|1st Battery, 3rd Artillery Regiment|Schneider howitzers","recon|list|V|Armoured car Vanapagan","inf|co|4|Landing company, narrow-gauge train No. 4"])
  ],"Late June 1919");
  R(independence,1919,9,"9th Infantry Regiment · Cēsis","inf","reg","3rd Division · southern front","The field return lists two infantry battalions. Second Battalion’s figures represent rifle strength. The regiment also received a two-gun platoon from the 3rd Artillery Regiment.",[ces],[
    rifle(1,1,[0,0,0,0]),rifle(2,5,[106,157,116,110]),
    G("Regimental troops",["mg|co|MG|Machine-gun company","art|co|B|Regimental battery|Two 57 mm and two 88 mm guns","recon|list|R|Foot scouts","signal|list|S|Signals detachment","inf|co|T|Training company","train|co|L|Labour company","art|list|II|2nd Platoon, 4th Battery, 3rd Artillery Regiment"])
  ],"Late June 1919");
  R(independence,1919,"CES","Reinforcements at Cēsis","command","list","Southern front","The 1st and 2nd Divisions sent detachments south. Three broad-gauge armoured trains also supplied landing parties. The fourth Kalev company arrived around 21 June.",[ces],[
    G("1st Division",["inf|bn|II|II Battalion, 1st Infantry Regiment","mg|co|MG|Machine-gun company, 1st Infantry Regiment","art|co|1|1st Battery, 1st Artillery Regiment"],"inf","division",1),
    G("2nd Division",["inf|bn|KP|Kuperjanov Partisan Battalion|||4","inf|bn|K|Kalevlaste Maleva Battalion|||4","art|co|2|2nd Battery, 3rd Artillery Regiment","recon|list|E|Armoured car Estonia","recon|list|T|Armoured car Toonela"],"inf","division",2),
    G("Broad-gauge train landing battalions",["inf|bn|2|Train No. 2|130 bayonets","inf|bn|3|Train No. 3|171 bayonets","inf|bn|KI|Kapten Irv|195 bayonets"])
  ],"Late June 1919");
  R(interwar,1924,"ENG","Reorganisation of the Engineer Battalion","pioneer","list","Estonian Army","The army separated signals and field engineering into two independent battalions.",[history],[G("Successor battalions",["signal|bn|S|Signal Battalion","pioneer|bn|P|Pioneer Battalion"])],"15 March 1924");
  const cover="https://kirj.ee/public/Acta_hist/2008/issue_1/acta-2008-1-3.pdf#page=24";
  R(interwar,1939,"E","Eastern frontier covering forces","command","army","Eastern Estonia","These units were to cover mobilisation. Each division would receive one armoured train, an Auto-Tank Regiment company and an aviation squadron. The supporting units appear under their intended recipients.",[cover],[
    G("1st Division",["inf|reg|1|1st Infantry Regiment","inf|list|4|Two platoons, 4th Infantry Battalion","at|co|1|1st Anti-Tank Company","art|bn|1|1st Artillery Group","armor|co|1|1st Company, Auto-Tank Regiment","air|co|1|1st Air Squadron","armor|list|AT|Armoured train"],"inf","division",1),
    G("2nd Division",["inf|reg|7|7th Infantry Regiment","at|co|2|2nd Anti-Tank Company","at|co|3|3rd Anti-Tank Company","art|bn|3|3rd Artillery Group","cav|bn|C|Cavalry Regiment","armor|co|2|2nd Company, Auto-Tank Regiment","air|co|2|2nd Air Squadron","armor|list|AT|Armoured train"],"inf","division",2)
  ],"September 1939 · covering plan");
  R(interwar,1940,"EV","Estonian Defence Forces","command","army","Estonia","The March inventory lists four infantry divisions and separate land, air and naval formations. The aviation groups follow the numbering in that inventory.",[march],[
    G("Infantry divisions",[1,2,3,4].map(n=>"inf|list|"+n+"|"+n+". diviis")),
    G("Army troops",["armor|list|AT|Armoured Train Regiment","armor|list|T|Auto-Tank Regiment","guards|bn|G|Guard Battalion","signal|bn|S|Signals Battalion","pioneer|list|C|Chemical company"]),
    ...[1,2,3].map(n=>G("Aviation group "+n,[1,2,3].map(i=>"air|co|"+((n-1)*3+i)+"|Aircraft detachment "+((n-1)*3+i)).concat(["air|list|"+n+"|Airfield command "+n]),"air","list",n)),
    G("Searchlight command",[1,2,3].map(n=>"aa|list|"+n+"|Searchlight company "+n),"aa"),
    G("Naval forces",["navy|list|SD|Sea Division","navy|list|P|Lake Peipus Flotilla","navy|list|F|Coastal forts at Suurupi, Aegna and Naissaar","marine|co|T|Training company"],"navy")
  ],"1 March 1940");
  R(restoration,1992,"EDF","First restored battalions","inf","army","Estonian Defence Forces","The official chronology dates the first infantry battalions to March and the Viru and radar units to May.",[history],[
    G("18 March",["inf|bn|K|Kalev Independent Infantry Battalion","inf|bn|KP|Kuperjanov Independent Infantry Battalion"]),
    G("22 May",["inf|bn|V|Viru Independent Infantry Battalion","signal|bn|RT|Independent Radiotechnical Air Defence Battalion"])
  ],"1992 formation orders");
  R(restoration,1993,"EDF","Guard, signals and regional companies","command","army","Estonian Defence Forces","New units received separate orders during 1993. The three infantry companies were independent formations.",[history],[
    G("Battalions",["guards|bn|G|Independent Guard Battalion|22 January","signal|bn|S|Independent Signals Battalion|29 October"]),
    G("Independent infantry companies",["inf|co|T|Tartu Company|6 July","inf|co|P|Pärnu Company|6 July","inf|co|N|Põhja Company|29 July"])
  ],"1993 formation orders");
  R(restoration,1994,"EDF","Logistics and peacekeeping companies","command","list","Estonia","Separate orders created a logistics company in June and the independent peacekeeping company in July.",[history],[G("New companies",["train|co|L|Logistics Company","inf|co|PK|Estonian Independent Peacekeeping Company"])],"June–July 1994");
  R(restoration,1996,"EST","ESTCOY · UNIFIL","inf","list","Southern Lebanon","The Estonian company served with the Norwegian battalion in UNIFIL from December 1996 through May 1997.",["https://ilias.mil.ee/ilias.php?baseClass=ilrepositorygui&cmd=sendfile&cmdClass=ilObjFileGUI&cmdNode=xu%3Amz&ref_id=29762#page=44"],[G("National contingent",["inf|co|EST|ESTCOY · Estonian infantry company"])],"December 1996 – May 1997");
  R(restoration,1998,"EDF","Reconnaissance and artillery expansion","command","army","Estonian Defence Forces","The government authorised four units on 13 March and the National Defence College four days later.",[history],[
    G("Land forces and supply",["recon|bn|R|Reconnaissance Battalion","art|bn|A|Artillery Group","train|list|D|Central Depot"]),
    G("Navy and education",["navy|list|M|Mine Countermeasures Division","command|list|N|National Defence College"])
  ],"March 1998");
  R(restoration,1996,"EE","Estonian company · BALTBAT","inf","list","Baltic Battalion","In October 1996 BALTBAT became a permanent Baltic infantry battalion. Estonia, Latvia and Lithuania each provided one company. The three partners shared headquarters and logistics.",[baltbat,"https://www.vestnesis.lv/ta/id/209480"],[
    G("National contribution",["inf|co|EE|Estonian infantry company"]),
    G("Multinational support",["hq|list|HQ|Joint headquarters and logistics company"])
  ],"October 1996");
})();
