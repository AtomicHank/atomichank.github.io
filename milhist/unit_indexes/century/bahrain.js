"use strict";
(()=>{
  const {R,G}=window.Century;
  const refs={
    graduates: ["Bahrain Defence Force · Land Forces history","https://www.bdf.bh/copy-of-%D8%A7%D9%84%D8%A8%D8%B1%D9%8A%D8%A9"],
    battalion: ["Bahrain Defence Force · First Royal Mechanized Infantry Battalion museum","https://www.bdf.bh/News/2983e560-cea0-4b6b-97a5-de82f85a85f3"],
    book: ["Yates and Lord · The Military and Police Forces of the Gulf States, vol. 4, pp. 30–31","https://www.helion.co.uk/military-history-books/the-military-and-police-forces-of-the-gulf-states-volume-4-bahrain-kuwait-qatar-1921-1980.php"],
    navy: ["Bahrain Defence Force · Naval Force history","https://www.bdf.bh/en/copy-of-%D8%A7%D9%84%D8%A8%D8%AD%D8%B1%D9%8A%D8%A9"],
    isa: ["Bahrain Defence Force · Isa Detachment Force and reinforcements, p. 36","https://www.bdf.bh/_files/ugd/29ff6d_fe0daa6dd1cf41ca813cb6b012d7de3d.pdf#page=36"],
    gulf: ["Cordesman and Wagner · The Gulf War, table 3.12","https://csis-website-prod.s3.amazonaws.com/s3fs-public/160628_GW-3_Forces_Engaged_10-1-94.pdf#page=73"],
    east: ["Cordesman and Wagner · Joint Forces Command East","https://csis-website-prod.s3.amazonaws.com/s3fs-public/160628_GW-3_Forces_Engaged_10-1-94.pdf#page=83"],
    return: ["Bahrain Defence Force · Isa Detachment Force returns from Kuwait","https://www.bdf.bh/_files/ugd/29ff6d_fe0daa6dd1cf41ca813cb6b012d7de3d.pdf#page=91"],
    survey: ["Library of Congress · Persian Gulf States, Bahrain armed forces","https://countrystudies.us/persian-gulf-states/99.htm"],
    army: ["Library of Congress · Bahrain’s army in 1992","https://tile.loc.gov/storage-services/master/frd/frdcstdy/pe/persiangulfstate00metz_0/persiangulfstate00metz_0.pdf#page=398"],
    late: ["CSIS · The Challenge of Southern Gulf Alliances, Bahrain","https://csis-website-prod.s3.amazonaws.com/s3fs-public/publication/001102_subsoutherngulf.pdf#page=68"]
  };

  R("formation",1969,"1","First infantry battalion","inf","bn","Bahrain",
    "The first recruits graduated on 5 February 1969. The battalion formed on 25 February and received its colours on 5 February 1970. Today the unit carries the title First Royal Mechanized Infantry Battalion.",[refs.graduates,refs.battalion],[
      G("Bahrain Defence Force",["inf|bn|1|1st Infantry Battalion|Original land force"])
    ],"25 February 1969");
  R("formation",1972,"AC","Independent armoured car company","recon","co","Bahrain",
    "The first Shorland patrol vehicles arrived in 1971. Eight Ferrets and eight Saladins followed in 1972. The Defence Force grouped its armoured cars in an independent company.",[refs.book],[
      G("Mounted reconnaissance",["recon|co|AC|Armoured Car Company|Shorland, Ferret and Saladin"])
    ]);
  R("formation",1972,"EG","Emiri Guard","guards","list","Bahrain",
    "The guard assumed responsibility for personal protection of the ruler and family, as well as fixed guard posts. Its strength reached about 600 by 1975.",[refs.book],[
      G("Protection force",["guards|list|EG|Emiri Guard|First commander Lt. Col. Motlog Eid"])
    ]);
  R("formation",1978,"M","Infantry mechanization","mech","bn","Bahrain",
    "Deliveries of Panhard M3 VTT personnel carriers began the change from motor transport to mechanized infantry. The family also included command, engineer, recovery, mortar and ambulance vehicles.",[refs.book,refs.battalion],[
      G("Land force transition",["mech|bn|1|1st Infantry Battalion|Mechanization era","train|list|W|Engineering workshop|Vehicle and weapons repair"])
    ]);
  R("formation",1979,"N","First warship","navy","list","Bahrain",
    "The Defence Force had begun sending naval personnel for training in 1974. Al Zubara became its first warship in 1979. Coastal policing remained a separate responsibility.",[refs.navy,refs.survey],[
      G("Naval force",["navy|list|AZ|Al Zubara|First warship"])
    ],"20 March 1979");
  R("formation",1982,"AW","Helicopter wing","airforce","list","Riffa",
    "The arrival of twelve Agusta-Bell helicopters in 1982 enabled the air wing to operate two rotary-wing squadrons.",[refs.book],[
      G("Flying squadrons",["airforce|list|3|No. 3 Squadron|Agusta-Bell AB.212","airforce|list|7|No. 7 Squadron|MBB Bo.105C"])
    ]);
  R("formation",1988,"N","Missile ships enter service","navy","list","Bahrain",
    "The February 1988 ceremony introduced Manama and Muharraq. The naval history also records the earlier entry of Abdullah Al-Fadil in April 1987.",[refs.navy],[
      G("Missile ships",["navy|list|M|Manama","navy|list|MU|Muharraq","navy|list|AF|Abdullah Al-Fadil|In service from 21 April 1987"])
    ],"3 February 1988");
  R("gulf-war",1990,"ISA","Isa Detachment Force · Desert Shield","mech","bn","Hafr al-Batin, Saudi Arabia",
    "The force was with Peninsula Shield at King Khalid Military City on 2 August and moved outside the city on 7 August. The Arabic Defence Force roster describes a reinforced mechanized company and lists the following supporting elements.",[refs.isa],[
      G("Manoeuvre and fire support",["mech|co|I|Mechanized infantry company","mortar|list|81|81 mm mortar platoon","at|list|T|TOW antitank platoon","heavy|list|19|Two Mk 19 grenade launcher sections","mg|list|MG|Two heavy machine gun sections","aa|list|70|RBS 70 air defense section"]),
      G("Services",["signal|list|S|Signals team","train|list|W|Maintenance team","medical|list|M|Medical team"])
    ],"2–7 August 1990");
  R("gulf-war",1991,"OT","Force Othman · Bahraini contingent","mech","co","Kuwait offensive",
    "Bahrain’s infantry company served with the Saudi 8th Mechanized Brigade. The coalition order also places Omani and Kuwaiti troops in Force Othman under Joint Forces Command East.",[refs.isa,refs.gulf,refs.east],[
      G("Bahrain Defence Force",["mech|co|I|Isa Detachment infantry company"])
    ],"February 1991");
  R("gulf-war",1991,"ISA","Isa Detachment reinforcements","armor","list","Kuwait",
    "The Arabic roster calls the tank element a company and the English translation a platoon. The chart leaves its size open. The detachment returned to Bahrain on 23 March.",[refs.isa,refs.return],[
      G("Additional elements",["armor|list|T|Tank detachment","mortar|list|M|Two 120 mm mortar sections","pioneer|list|E|Bomb disposal team","train|list|W|Mechanical section"])
    ],"28 February 1991");
  R("modern",1992,"BDF","Army brigade","mech","brigade","Bahrain",
    "The Federal Research Division counted 5,000 army personnel. One brigade contained the manoeuvre battalions, reconnaissance squadron and batteries below. Letters distinguish repeated units in the survey.",[refs.army,refs.survey],[
      G("Manoeuvre units",["mech|bn|A|Mechanized infantry battalion A","mech|bn|B|Mechanized infantry battalion B","armor|bn|T|Tank battalion|M60A3","inf|bn|SF|Special forces battalion","recon|co|AC|Armoured car squadron"]),
      G("Fire support",["art|co|A|Artillery battery A","art|co|B|Artillery battery B","mortar|co|A|Mortar battery A","mortar|co|B|Mortar battery B"])
    ]);
  R("modern",1992,"AF","Air and maritime forces","airforce","list","Al Muharraq and Bahraini waters",
    "The survey gives 650 air force personnel and 500 naval personnel. It lists the Coast Guard separately from the navy.",[refs.survey],[
      G("Air force",["airforce|list|F5|Twelve F-5 fighters","airforce|list|16|Twelve F-16 fighters"]),
      G("Naval force",["navy|list|C|Two 62-metre corvettes","navy|list|F|Four 45-metre fast attack craft","navy|list|P|Two 38-metre craft","air|list|D|Dauphin helicopter|Corvette support"])
    ]);
  R("modern",1997,"S","Frigate Sabha","navy","list","Bahrain",
    "Sheikh Isa bin Salman Al Khalifa presided over the ceremony marking Sabha’s entry into Bahraini service.",[refs.navy],[
      G("Naval force",["navy|list|S|Sabha|Frigate"])
    ],"21 July 1997");
  R("modern",2000,"LF","Armoured and mechanized forces","armor","army","Bahrain",
    "CSIS counted two active brigades and assessed each at reinforced battalion strength. The charts reflect that estimate. The army also operated the country’s Improved Hawk battery.",[refs.late],[
      G("Active formations",["armor|bn|A|Armoured brigade|M60A3 tanks","mech|bn|M|Mechanized brigade|M113A2 carriers and YPR-765 vehicles"]),
      G("Army air defense",["aa|co|IH|Improved Hawk missile battery"])
    ],"November 2000");
})();
