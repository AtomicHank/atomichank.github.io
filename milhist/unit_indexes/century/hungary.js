"use strict";
(()=>{
  const {R,G}=window.Century;
  const refs={
    treaty: ["Leo Niehorster · Military organisation and rearmament","https://niehorster.org/015_hungary/book/chap-02.htm"],
    mixed: ["Leo Niehorster · 1st Mixed Brigade, p. 217","https://www.niehorster.org/015_hungary/book/Royal_Hungarian_Army_1920-1945.pdf#page=217"],
    oob: ["Leo Niehorster · Administrative order of battle, March 1941","https://www.niehorster.org/015_hungary/book/chap-03_oob.htm"],
    brig: ["Leo Niehorster · Infantry brigade establishment","https://www.niehorster.org/015_hungary/book/chap-03-41_brig-inf.htm"],
    hpa: ["Hungarian People’s Army · Organisation","https://en.wikipedia.org/wiki/Hungarian_People%27s_Army"],
    revolution: ["The Hungarian Revolution 1956 · October order of battle","https://www.cristoraul.org/ENGLISH/readinghall/UNIVERSAL-HISTORY/PDFLIBRARY/HUNGARY/the-hungarian-revolution-1956.pdf#page=22"],
    army: ["Library of Congress · Hungary, a country study","https://tile.loc.gov/storage-services/master/frd/frdcstdy/hu/hungarycountryst00bura_0/hungarycountryst00bura_0.pdf#page=300"],
    engineers: ["Tibor Babos · Hungarian participation in IFOR and SFOR","https://www.bundesheer.at/pdf_pool/publikationen/10_wg8_pmp_03_babos.pdf#page=10"],
    ifor: ["US Senate · NATO enlargement hearings, Hungarian engineering contingent","https://www.govinfo.gov/content/pkg/CHRG-105shrg46832/html/CHRG-105shrg46832.htm"],
    kfor: ["US Army Sergeants Major Academy · Hungarian Guard and Security Battalion","https://cgsc.contentdm.oclc.org/digital/api/collection/p15040coll2/id/963/download#page=4"]
  };

  const naf=(letter,name)=>["Nafziger 942HKA"+letter+" · "+name,""];
  const rifle=n=>`inf|reg|${n}|Infantry Regiment ${n}|Three battalions|3|4`;
  const bicycle=n=>`inf|bn|${n}|Bicycle Battalion ${n}`;
  const numbered=(n,kind,name)=>Array.from({length:n},(_,i)=>`${kind}|co|${i+1}|${name} ${i+1}`);
  const batteries=(n,calibre)=>numbered(n,"art","Battery").map(u=>u+"|Four "+calibre+" mm guns");

  R("interwar",1927,"H","Royal Honvéd · Territorial brigades","command","army","Hungary",
    "The interwar army organised its territory around seven mixed brigades. Two independent cavalry brigades and the river flotilla complemented the district forces.",[refs.treaty],[
      G("Mixed brigades",["Budapest","Székesfehérvár","Szombathely","Pécs","Szeged","Debrecen","Miskolc"].map((place,i)=>`inf|list|${i+1}|Mixed Brigade ${i+1}|${place}`)),
      G("Other arms",["cav|list|1|1st Cavalry Brigade|Budapest","cav|list|2|2nd Cavalry Brigade|Nyíregyháza","guards|list|BG|Border Guards","navy|list|DF|Danube Flotilla"])
    ]);
  R("interwar",1938,"1","1st Mixed Brigade · Peacetime stations","inf","brigade","Budapest",
    "The brigade’s six infantry battalions served in two regiments. One battalion stood at Szolnok. On 1 October the brigade headquarters became part of I Corps.",[refs.mixed,refs.treaty],[
      G("Infantry",["inf|reg|1|1st Infantry Regiment|I Battalion at Szolnok, II and III at Budapest|3","inf|reg|2|2nd Infantry Regiment|Budapest|3",bicycle(1)+"|Vác"]),
      G("1st Artillery Battalion",[...numbered(3,"art","Battery"),"art|co|O|1st Artillery Observation Battery","mortar|co|1|1st Mortar Battery"],"art","bn",1),
      G("Brigade companies",["cav|co|1|1st Cavalry Company|Komáromújváros","signal|co|1|1st Signals Company","train|co|1|1st Supply Company","train|co|1|1st Motor Transport Company"])
    ],"Before October 1938");

  // Entries give corps headquarters, peacetime brigade stations, and the first infantry regiment of each pair.
  const districts=[
    ["I","Budapest",["Budapest","Budapest","Budapest"],[1,2,15]],
    ["II","Székesfehérvár",["Székesfehérvár","Győr","Komárom"],[3,16,22]],
    ["III","Szombathely",["Sopron","Szombathely","Nagykanizsa"],[4,5,17]],
    ["IV","Pécs",["Kaposvár","Pécs","Szekszárd"],[6,8,18]],
    ["V","Szeged",["Kecskemét","Szeged","Szabadka"],[7,9,20]],
    ["VI","Debrecen",["Szolnok","Debrecen","Békéscsaba"],[10,11,19]],
    ["VII","Miskolc",["Miskolc","Eger","Losonc"],[13,14,23]],
    ["VIII","Kassa",["Nyíregyháza","Kassa","Ungvár"],[12,21,24]],
    ["IX","Kolozsvár",["Nagyvárad","Kolozsvár","Marosvásárhely"],[25,26,27]]
  ];
  districts.forEach(([roman,hq,places,regiments],i)=>{
    const groups=regiments.map((reg,j)=>{
      const n=3*i+j+1;
      return G(`Infantry Brigade ${n} · ${places[j]}`,[rifle(reg),rifle(reg+30),`art|reg|${n}|Artillery Regiment ${n}|Two battalions|2`,
        `cav|co|${n}|Cavalry Company ${n}`,`signal|co|${n}|Signals Company ${n}`,`aa|co|${n}|Motorised Anti-aircraft Company ${n}`],"inf","brigade",n);
    });
    if(i===5)groups.push(G("Frontier troops",["guards|list|66|66th Border Guard Group"]));
    if(i===7)groups.push(G("Carpathian formations",["inf|list|1|1st Mountain Brigade|Beszterce","guards|list|8|8th Border Guard Brigade|Munkács"]));
    if(i===8)groups.push(G("Frontier troops",["guards|list|9|9th Border Guard Brigade|Csíkszereda"]));
    R("world-war-ii",1941,roman,roman+" Corps · Territorial organisation","command","corps",["First","Second","Third"][Math.floor(i/3)]+" Army · "+hq,
      "This administrative roster includes reserve and training formations. Niehorster lists the stations in his March table, which also incorporates later changes. The brigade companies follow the authorised establishment.",[refs.oob,refs.brig],groups,"1941 administrative roster");
  });
  R("world-war-ii",1941,"IB","Infantry brigade · Company and battery establishment","inf","brigade","Royal Hungarian Army",
    "Each of the two infantry regiments had three battalions and a separate machine gun company. The first artillery battalion had three batteries and the second had four.",[refs.brig],[
      ...["I","II","III"].map(n=>G("Representative regiment · Battalion "+n,[...numbered(3,"inf","Rifle company"),"mg|co|MG|Machine gun company|Nine heavy machine guns"],"inf","bn",n)),
      G("Regimental troops",["mg|co|MG|Regimental machine gun company|Eight heavy machine guns","at|list|AT|Anti-tank platoon","mortar|list|M|Mortar platoon","signal|list|S|Telephone platoon","pioneer|list|P|Pioneer platoon"]),
      G("Artillery Battalion I",["art|co|1|1st Battery|75 mm mountain guns","art|co|2|2nd Battery|76.5 mm field guns","art|co|3|3rd Battery|100 mm howitzers"],"art","bn","I"),
      G("Artillery Battalion II",[100,105,149,149].map((x,i)=>`art|co|${i+4}|Battery ${i+4}|Four ${x} mm howitzers`),"art","bn","II"),
      G("Other brigade companies",["cav|co|C|Cavalry company","signal|co|S|Signal company","aa|co|AA|Motorised anti-aircraft company","medical|co|H|Field hospital company","train|co|B|Field bakery company"])
    ]);
  R("world-war-ii",1941,"M","Mobile Corps · General headquarters reserve","command","corps","Budapest",
    "The mobile reserve combined two motorised and two cavalry brigades. The regiments of the motorised brigades used consecutive battalion numbers across the corps.",[refs.oob],[
      ...[1,2].map(n=>G(`Motorised Brigade ${n} · ${n===1?"Budapest":"Munkács"}`,[
        `motor|reg|${n}|Motorised Regiment ${n}|${n===1?"Battalions 1–3":"Battalions 4–6"}|3|4`,bicycle(7+2*n),bicycle(8+2*n),`recon|bn|${n}|Armoured Reconnaissance Battalion ${n}`,`art|bn|${n}|Motorised Artillery Battalion ${n}`
      ],"motor","brigade",n)),
      ...[1,2].map(n=>G(`Cavalry Brigade ${n} · ${n===1?"Nyíregyháza":"Budapest"}`,[
        ...(n===1?[3,4]:[1,2]).map(r=>`cav|reg|${r}|Cavalry Regiment ${r}||2`),bicycle(11+2*n),bicycle(12+2*n),`recon|bn|${n+2}|Armoured Reconnaissance Battalion ${n+2}`,`horseArt|bn|${n}|Cavalry Artillery Battalion ${n}`,`art|bn|${n+2}|Motorised Artillery Battalion ${n+2}`
      ],"cav","brigade",n))
    ],"March 1941");
  R("world-war-ii",1941,"AA","Air Defence Corps and heavy artillery","aa","corps","Budapest and Hajmáskér",
    "The three air defence brigades reported through the Budapest corps. The 101st Artillery Brigade formed a separate reserve at Hajmáskér.",[refs.oob],[
      ...[[104,105,204],[101,102,201,202,206],[103,203,205]].map((ns,i)=>G("Air Defence Brigade "+(i+1),ns.map(n=>`aa|bn|${n}|Air Defence Battalion ${n}`),"aa","brigade",i+1)),
      G("101st Artillery Brigade",[...[101,102,103,150].map(n=>`heavy|bn|${n}|Motorised Heavy Artillery Battalion ${n}`),...[104,151,152,153,154].map(n=>`heavy|co|${n}|Independent Heavy Battery ${n}`)],"heavy","brigade",101)
    ],"March 1941");
  R("world-war-ii",1942,"AD","Armoured division · November return","armor","division","Hungarian field army",
    "The return labels both tank battalions as the first. Letters distinguish them here. The motorised infantry battalions each had rifle, machine gun, mortar and anti-tank companies.",[naf("A","Hungarian armoured division, 17 November 1942")],[
      ...[["A","13 T-38","13 T-38","9 Panzer IV"],["B","7 T-38","9 Panzer III","7 Panzer IV"]].map(([label,a,b,c])=>G("Tank battalion "+label,["hq|co|HQ|Staff company","armor|co|A|Light company A|"+a,"armor|co|B|Light company B|"+b,"armor|co|M|Medium company|"+c],"armor","bn",label)),
      ...[1,2,3].map(n=>G("Motorised Infantry Battalion "+n,["hq|co|HQ|Staff company",...numbered(3,"motor","Motorised rifle company"),"mg|co|MG|Machine gun company","mortar|co|M|Mortar company|Six 81 mm mortars","at|co|AT|Anti-tank company"],"motor","bn",n)),
      G("51st Anti-tank Battalion",[...numbered(3,"at","Self-propelled company"),"train|co|W|Maintenance company"],"at","bn",51),
      G("Artillery and reconnaissance",["art|bn|1|1st Motorised Artillery Battalion|105 mm||3","art|bn|5|5th Motorised Artillery Battalion|105 mm||3","recon|bn|R|Reconnaissance battalion","aa|bn|AA|Anti-aircraft battalion|40 and 80 mm batteries||2"])
    ],"17 November 1942");
  R("world-war-ii",1942,"124","124th Brigade","inf","brigade","Hungarian field army",
    "The infantry regiments combined battalions from several parent regiments. Each had three rifle companies and a machine gun company.",[naf("B","124th Brigade")],[
      G("44th Infantry Regiment",["inf|bn|II|II Battalion, 43rd Regiment|||4","inf|bn|II|II Battalion, 44th Regiment|||4","inf|bn|3|Battalion from 3rd Regiment|||4","pioneer|co|44|44th Pioneer Company","mg|co|43|43rd Machine Gun Company","mortar|co|43|43rd Mortar Company","at|co|53|53rd Anti-tank Company"],"inf","reg",44),
      G("54th Infantry Regiment",["inf|bn|I|I Battalion, 42nd Regiment|||4","inf|bn|I|I Battalion, 51st Regiment|||4","inf|bn|54|Battalion from 54th Regiment|||4","pioneer|co|54|54th Pioneer Company","mg|co|42|42nd Machine Gun Company","mortar|co|12|12th Mortar Company","at|co|51|51st Anti-tank Company"],"inf","reg",54)
    ]);
  for(const n of [1,2]){
    const first=n===1;
    R("world-war-ii",1942,n,(first?"1st":"2nd")+" Motorised Infantry Brigade","motor","brigade","Hungarian field army",
      "Each motorised battalion combined three infantry companies with one machine gun company. The tank battalion had two light companies of eighteen tanks each.",[naf(first?"C":"D","Motorised infantry brigade "+n)],[
        ...[1,2,3].map(i=>{const j=i+3*(n-1);return G("Motorised Infantry Battalion "+j,[...numbered(3,"motor","Motorised infantry company"),"mg|co|MG|Machine gun company|Eight heavy machine guns"],"motor","bn",j);}),
        G("Mobile troops",[`armor|bn|${first?9:11}|Armoured Battalion ${first?9:11}|Two tank companies||2`,`recon|bn|${n}|Reconnaissance Battalion ${n}`,bicycle(first?"VIII":6)+"|Two bicycle companies||2",bicycle(first?10:12)]),
        G("Motorised artillery",[...batteries(3,105),"heavy|co|H|Heavy battery|Four 150 mm guns","aa|co|AA|Anti-aircraft battery|Eight 40 mm guns"],"art")
      ]);
  }
  R("world-war-ii",1942,"I","I Corps · Corps troops","command","corps","Hungarian field army",
    "These corps troops provided communications, engineering and supply support outside the infantry brigades.",[naf("E","Hungarian I Corps troops")],[
      G("Signals and engineers",["signal|bn|150|150th Signals Battalion|Four motorised companies||4","pioneer|bn|151|151st Pioneer Battalion","pioneer|bn|152|152nd Pioneer Battalion",...[154,155,156].map(n=>`pioneer|list|${n}|Bridging Train ${n}`)]),
      G("Supply and evacuation",[...[101,106,107].map(n=>`train|bn|${n}|Motorised Supply Battalion ${n}|Three columns`),...["VII/1","VII/2","104","102"].map(n=>`medical|co|${n}|Ambulance Company ${n}`)])
    ]);
  R("world-war-ii",1942,"1","1st Cavalry Brigade","cav","brigade","Hungarian field army",
    "The two cavalry regiments fielded two battalions each. The brigade also had cycle infantry and a light tank battalion.",[naf("F","1st Cavalry Brigade")],[
      ...[3,4].map(n=>G("Cavalry Regiment "+n,["cav|bn|I|I Cavalry Battalion","cav|bn|II|II Cavalry Battalion","pioneer|co|P|Mounted pioneer squadron"],"cav","reg",n)),
      G("1st Light Tank Battalion",["armor|co|A|Light tank company A|Ten tanks","armor|co|B|Light tank company B|Fourteen tanks","recon|co|AC|Armoured car company|Fourteen cars"],"armor","bn",1),
      G("Other brigade troops",[bicycle(13),bicycle(14),"signal|co|1|1st Radio Company","pioneer|co|1|1st Motorised Pioneer Company"])
    ]);
  R("cold-war",1956,"H","People’s Army · Autumn reorganisation","command","army","Hungary",
    "The October survey counts the regiments by branch while the army was reorganising. Tank formations still used the T-34/85.",[refs.revolution],[
      G("Manoeuvre troops",["inf|list|R|Fourteen rifle regiments","mech|list|M|Six mechanised rifle regiments","armor|list|T|Six tank regiments"]),
      G("Supporting arms",["art|list|A|Thirteen artillery regiments","heavy|list|S|Six assault gun regiments","mortar|reg|M|Mortar regiment","at|reg|AT|Anti-tank regiment","aa|list|AA|Fourteen air defence regiments"])
    ],"October 1956");
  const rifleDivision=(n,place)=>`mech|list|${n}|Motor Rifle Division ${n}|${place}`;
  R("cold-war",1963,"5","People’s Army · Field commands","command","army","Székesfehérvár and Cegléd",
    "The 5th Army and the independent 3rd Corps divided responsibility for the ground forces. The tank division belonged to the 5th Army.",[refs.hpa],[
      G("5th Army · Székesfehérvár",[rifleDivision(7,"Kiskunfélegyháza"),rifleDivision(8,"Zalaegerszeg"),rifleDivision(9,"Kaposvár"),"armor|list|11|11th Tank Division|Tata","recon|bn|34|34th Special Reconnaissance Battalion|Székesfehérvár"],"command","army",5),
      G("3rd Corps · Cegléd",[rifleDivision(4,"Gyöngyös"),rifleDivision(15,"Nyíregyháza")],"command","corps",3)
    ]);
  R("cold-war",1983,"AD","Homeland Air Defence Army","airforce","list","Veszprém",
    "Two divisions controlled fighters, ground-based air defence and radar warning units. They merged into a single corps the following year.",[refs.hpa],[
      G("1st Air Defence Division · Veszprém",["airforce|list|47|47th Fighter Regiment|Pápa","airforce|list|31|31st Fighter Regiment|Taszár","aa|list|11|11th Air Defence Brigade|Érd","aa|reg|104|104th Air Defence Regiment","signal|list|45|45th Radar Warning Regiment|Taszár"],"aa","division",1),
      G("2nd Air Defence Division · Miskolc",["airforce|list|59|59th Fighter Regiment|Kecskemét","aa|reg|105|105th Air Defence Regiment|Miskolc","signal|list|54|54th Radar Warning Regiment|Kecskemét"],"aa","division",2)
    ]);
  R("cold-war",1989,"5","5th Army · Transition to brigades","command","army","Székesfehérvár",
    "The reorganisation replaced divisions with brigades under three corps. The Library of Congress study gives army-wide totals of five tank brigades and ten motor rifle brigades.",[refs.army,refs.hpa],[
      G("Corps headquarters",["command|list|1|1st Corps|Tata","command|list|2|2nd Corps|Kaposvár","command|list|3|3rd Corps|Cegléd"]),
      G("Army troops",["at|reg|AT|Anti-tank regiment","aa|reg|AA|Anti-aircraft artillery regiment","aa|reg|SA|Air defence missile regiment|SA-4","navy|list|D|Danube Flotilla"])
    ]);
  R("post-cold-war",1996,"HE","Hungarian Engineer Contingent · IFOR","pioneer","list","Bosnia and Croatia",
    "The engineer battalion supported the implementation force by repairing bridges and restoring road and rail links. The mission continued under SFOR. Reported strengths differ by rotation.",[refs.engineers,refs.ifor],[
      G("Engineering contingent",["pioneer|bn|HE|Hungarian engineer battalion|Bridge construction and transport infrastructure"],"pioneer")
    ]);
  R("post-cold-war",1999,"KG","Hungarian Guard and Security Battalion · KFOR","guards","list","Pristina, Kosovo",
    "The Hungarian contingent provided security at KFOR headquarters and escorted Hungarian supply convoys.",[refs.kfor],[
      G("Headquarters protection",["guards|bn|HU|Hungarian Guard and Security Battalion"],"guards")
    ]);
})();
