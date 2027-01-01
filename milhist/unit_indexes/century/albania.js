"use strict";
(()=>{
  const {R,G}=window.Century;
  const refs={
    prince: ["Armed Forces Museum · Prince Vilhelm","https://www.muzeu-fa.gov.al/english/monarchy/15-prince-vilhem-vidi"],
    early: ["Albanian Military Review · Army reorganisation, 1920–22","https://www.mod.gov.al/eng/images/revistaushtarake/pdf/military_review_01_2013.pdf#page=36"],
    rivers: ["Albanian Military Review · Early army battalions","https://www.mod.gov.al/eng/images/revistaushtarake/pdf/military_review_01_2013.pdf#page=37"],
    royal: ["Armed Forces Museum · Royal Army","https://www.muzeu-fa.gov.al/english/monarchy/8-ushtria-mbreterore"],
    order: ["Susan Cross · Albanian Army, 7 April 1939","https://www.niehorster.org/042_albania/Albania.htm"],
    partisan: ["Albanian Ministry of Defence · Assault brigades, 1943","https://www.mod.gov.al/images/revistaushtarake/pdf/Revista-Ushtarake-edicioni-shtator-2023.pdf#page=162"],
    first: ["Ushtria · First Assault Brigade","https://www.mod.gov.al/images/gazetaushtria/pdf/ushtria_15_08_2014.pdf#page=15"],
    ww2: ["Armed Forces Museum · National Liberation Army","https://www.muzeu-fa.gov.al/english/world-war-ii/12-ushtria-nacionalclirimtare"],
    army: ["US Army · Handbook on the Satellite Armies, 1960","https://upload.wikimedia.org/wikipedia/commons/6/6e/Handbook_on_the_Satellite_Armies_%28Department_of_the_Army_Pamphlet_30-50-2%29_%28US_GPO%2C_1960%29.pdf#page=38"],
    loc: ["Library of Congress · Albania, a country study","https://tile.loc.gov/storage-services/master/frd/frdcstdy/al/albaniacountryst00zick/albaniacountryst00zick.pdf#page=266"],
    air: ["Armed Forces Museum · Air Force","https://www.muzeu-fa.gov.al/english/air-force-and-naval-force/22-air-force"],
    visit: ["C. Dennison Lane · Military advisory mission, 1995","https://www.files.ethz.ch/isn/38686/2002_Aug.pdf#page=7"],
    commandos: ["Commando Battalion · Formation","https://en.wikipedia.org/wiki/Commando_Battalion_%28Albania%29"]
  };

  R("independence",1914,"K","Defence of Korçë","inf","list","Korçë",
    "The government of Prince Vilhelm sent a battalion south to defend Korçë. The Dutch military mission had already raised four detachments in southern Albania.",[refs.prince],[
      G("Government troops",["inf|bn|K|Battalion sent to Korçë|About 300 men"])]);
  R("independence",1916,"K","Autonomous Korçë","inf","list","French occupation zone",
    "The autonomous administration fielded an Albanian regiment under a French major. The regiment drew its officers and men from Albania.",[refs.prince],[
      G("Local forces",["inf|reg|K|Albanian Regiment of Korçë|Approximately 1,000 men"])]);
  R("independence",1922,"1","Reorganization of the army","inf","division","Albania",
    "The Ministry of War raised a three-regiment division after the Congress of Lushnjë. The 1922 establishment provided one active and two reserve battalions per regiment. Numbers here indicate positions in the establishment.",[refs.early],[
      ...[1,2,3].map(n=>G(`Infantry regiment ${n}`,["inf|bn|A|Active battalion","inf|bn|R1|First reserve battalion","inf|bn|R2|Second reserve battalion"],"inf","reg",n))]);
  R("kingdom",1926,"AL","Republican army","inf","list","Albania",
    "The early regular battalions took the names of Albanian rivers. This group shows the first three formations of that series.",[refs.rivers],[
      G("Infantry",["inf|bn|V|Vjosa Battalion","inf|bn|E|Erzeni Battalion","inf|bn|D|Devolli Battalion"])]);
  const guns=n=>Array.from({length:n},(_,i)=>`art|co|${i+1}|Mountain battery ${i+1}|Two 65 mm guns`);
  const gen="guards|bn|G|Gendarmerie battalion";
  R("kingdom",1939,"AL","Royal Army at the Italian invasion","inf","army","Western Albania",
    "The four zones cover the coastal approaches. Durrës had its own garrison under Major Abas Kupi. Battery numbers are positional. The source marks two battalion identifications as uncertain.",[refs.order,refs.royal],[
      G("Zone I · Milot to the Shkumbin",["inf|bn|D|Deja Battalion","inf|bn|Dj|Dajti Battalion","inf|bn|K|Korata Battalion",...guns(4),"pioneer|co|P|Sapper and miner company","signal|list|R|Radio station","inf|list|R|Kreshnikë reservists|About 1,000 men"]),
      G("Zone II · Milot to Shkodër",["inf|bn|T|Tarabosh Battalion","inf|bn|G|Gramos Battalion|Identification uncertain",...guns(2),gen,"inf|list|R|Reservists|About 500 men"]),
      G("Zone III · Shkumbin to the Vjosa",["inf|bn|T|Tomori Battalion","inf|bn|K|Kaptina Battalion|Identification uncertain","art|co|S|Semani mountain battery|Two 65 mm guns","art|co|2|Second mountain battery|Two 65 mm guns",gen,"pioneer|list|P|Engineer platoon"]),
      G("Zone IV · Sarandë",["guards|bn|1|First border guard battalion in zone","guards|bn|2|Second border guard battalion in zone",gen,"inf|list|R|Reservists|About 800 men"]),
      G("Durrës garrison",["guards|bn|BG|Border guard battalion",gen,"art|co|D|Drin Battery|Two 75 mm guns"])],"7 April 1939");
  const bns=n=>Array.from({length:n},(_,i)=>`inf|bn|${i+1}|Infantry battalion ${i+1}`);
  R("world-war-ii",1943,"1","1st Assault Brigade","inf","brigade","Vithkuq, Korçë",
    "The National Liberation Army assembled 556 partisans on the Makërzë plain. Four battalions formed the brigade at its creation.",[refs.first,refs.ww2],[
      G("Original battalions",bns(4))],"15 August 1943");
  R("world-war-ii",1943,"3","3rd Assault Brigade","inf","brigade","Arbanë, Tirana",
    "The Ishëm Battalion and Tirana guerrillas provided the nucleus of the 379-strong brigade. Battalion numbers show positions in the formation.",[refs.partisan],[
      G("Partisan battalions",bns(3)),G("Fire support",["art|co|75|75 mm battery","mortar|co|81|81 mm mortar company"])],"9 October 1943");
  R("world-war-ii",1943,"2","2nd Assault Brigade","inf","brigade","Shëngjergj, Tirana",
    "The brigade mustered 450 partisans in three battalions at its formation.",[refs.partisan],[
      G("Partisan battalions",bns(3))],"28 November 1943");
  R("world-war-ii",1944,"1","1st Assault Brigade reinforcements","inf","brigade","Albania",
    "Italian volunteers joined the brigade in October 1943. The brigade added a fifth numbered battalion in January 1944.",[refs.first],[
      G("Additions since formation",["inf|bn|AG|Antonio Gramsci Battalion|137 Italian volunteers at formation","inf|bn|5|5th Battalion"])],"January 1944");
  R("cold-war",1955,"AF","First jet aircraft","airforce","list","Kuçova and Tirana",
    "The Tirana flying group began with training aircraft in 1951. Kuçova received the first jet fighters in 1955.",[refs.air],[
      G("Air stations",["airforce|list|K|Kuçova|MiG-15 fighters","airforce|list|T|Tirana flying group|Po-2 and Yak-18 trainers at formation"])]);
  R("cold-war",1960,"IB","Infantry brigade establishment","inf","brigade","Albania",
    "The US Army handbook describes the brigade within a two-corps regional organization. Battalion numbers are positional.",[refs.army],[
      G("Line and training units",[...bns(3),"inf|bn|T|NCO training battalion","art|reg|A|Lightly equipped artillery regiment"]),
      G("Brigade companies",["signal|co|S|Signal company","recon|co|R|Reconnaissance company","pioneer|co|E|Engineer company","pioneer|co|C|Chemical company"])]);
  R("cold-war",1991,"IB","Infantry and coastal defence","inf","army","Albania and Adriatic coast",
    "The country study records four infantry brigades of about 3,000 troops each. One representative brigade appears alongside the independent artillery formations.",[refs.loc],[
      G("Infantry brigade establishment",[...bns(3),"art|bn|A|Light artillery battalion"],"inf","brigade","IB"),
      G("Separate formations",["art|list|A|Three independent artillery regiments","heavy|list|C|Six coastal artillery battalions"])]);
  R("republic",1995,"AL","Military advisory mission","inf","list","Tirana, Durrës and Krujë",
    "The American advisory team visited these commands during the restructuring. The 8th Division combined the former 1st and 5th Divisions.",[refs.visit],[
      G("8th Division · Tirana",["armor|list|88|88th Tank Brigade|Colonel Pellumb Lame"],"inf","division","8"),
      G("7th Division · Durrës",["command|list|C|Coastal defence operations centre"],"inf","division","7"),
      G("Other sites",["navy|list|D|Durrës naval base","aa|list|K|Krujë air defence unit|SA-2 missiles","inf|list|SF|Special Forces Command"])],"May 1995");
  R("republic",1998,"SO","Special operations forces","inf","list","Albanian–Yugoslav frontier",
    "The unit history identifies the commandos as part of the Special Operations Battalion during the 1998 border fighting.",[refs.commandos],[
      G("Border deployment",["inf|bn|C|Commando Battalion"])]);
})();
