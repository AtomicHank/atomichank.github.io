"use strict";
(()=>{
  const {R,G}=window.Century;
  const refs={
    dobruja: ["D. S. Niculae · Romanian military administration in Dobrogea","https://en-gmr.mapn.ro/webroot/fileslib/upload/files/arhiva%20reviste/RMT/2022/conference%202022/NICULAE.pdf#page=5"],
    mobil: ["Nafziger · Romanian Army, 27 August 1916","https://www.314th.org/Nafziger-Collection-of-Orders-of-Battle/916MHAA.pdf#page=1"],
    rebuilt: ["Nafziger · Romanian Army, 1917","https://www.314th.org/Nafziger-Collection-of-Orders-of-Battle/917MXAA.pdf#page=1"],
    hungary: ["Acta Moldaviae Meridionalis · 7th Division in Hungary","https://biblioteca-digitala.ro/reviste/Acta-Moldaviae-Meridionalis/40_Acta-Moldaviae-Meridionalis_XXXIX-II_2019_080.pdf#page=1"],
    armour: ["Romanian Military Archives · Training the tank arm","https://amnr.defense.ro/webroot/fileslib/upload/files/Revista_Document/Revista_052_2011.pdf#page=46"],
    div: ["Leo Niehorster · Mobilised infantry divisions, June 1941","https://niehorster.org/031_rumania/41_organ/div_inf_41.html"],
    infantry: ["WorldWar2.ro · Infantry organisation","https://worldwar2.ro/operatii/?article=28"],
    tanks: ["Victor Nitu · 1st Armoured Division, 1941","https://www.worldwar2.ro/oob/index.php?article=82&language=en"],
    tanks42: ["WorldWar2.ro · 1st Armoured Division, 1942–43","https://www.worldwar2.ro/oob/index.php?article=83"],
    tanks44: ["WorldWar2.ro · 1st Armoured Division, 1944","https://www.worldwar2.ro/oob/index.php?article=84"],
    don: ["Romanian Third Army · Stalingrad","https://en.wikipedia.org/wiki/Third_Army_%28Romania%29"],
    loc: ["Library of Congress · Romania, a country study","https://tile.loc.gov/storage-services/master/frd/frdcstdy/ro/romaniacountryst00bach_0/romaniacountryst00bach_0.pdf#page=311"],
    ifor: ["Romanian Military Thinking · Peace operations","https://en-gmr.mapn.ro/webroot/fileslib/upload/files/revista_4%20rmt%202009%281%29.pdf#page=166"],
    bosnia: ["Romanian Army · International missions","https://biblioteca-digitala.ro/reviste/carte/ISPAIM/Actionand-sprijinul-pacii-participarea-Armatei-Romaniei-misiuni-internationale-1990_2023.pdf#page=256"]
  };

  const infantry=n=>`inf|reg|${n}|Infantry Regiment ${n}`;
  const divisions=(...ns)=>ns.map(n=>`inf|list|${n}|Infantry Division ${n}`);
  R("early",1913,"V","V Corps · Dobrogea garrisons","command","corps","Dobrogea",
    "After the Second Balkan War the army demobilised much of V Corps. These units remained in the province. Both the 35th Infantry and the 5th Roșiori divided their forces between two stations.",[refs.dobruja],[
      G("Infantry stations",[[33,"Tulcea","Tulcea",3],[34,"Constanța","Constanța",3],[36,"Vasile Lupu","Cernavodă",2],[39,"Petru Rareș","Silistra",2],[35,"Neagoe Basarab","Two battalions in Dobrici and one in Balchik",3],[40,"Călugăreni","Turtucaia",2]].map(([n,label,station,count])=>`inf|reg|${n}|Infantry Regiment ${n} · ${label}|${station}|${count}`)),
      G("Light infantry and cavalry",["inf|bn|9|9th Vânători Battalion|Kurtbunar","cav|bn|5|5th Roșiori Regiment|Two squadrons in Dobrici and two in Kurtbunar||4"])
    ],"August 1913");
  R("world-war-i",1916,"A","Romanian mobilisation · Field armies","command","army","Transylvania and the Danube",
    "The northern, first and second armies faced Transylvania. The Third Army covered the southern front. V Corps formed the strategic reserve.",[refs.mobil],[
      G("Northern Army",[...divisions(14,7,8),"inf|list|4|4th Mixed Brigade","cav|list|2|2nd Cavalry Division"]),
      G("Second Army",[...divisions(6,5,4,3),"cav|list|1|1st Cavalry Division"]),
      G("First Army",[...divisions(13,2,11,1,12),"inf|list|AL|Olt–Lotru Group"]),
      G("Third Army",divisions(20,16,18,17,9,19)),G("V Corps",divisions(10,15)),
      G("Danube flotilla",["navy|list|M|Four monitors","navy|list|G|Five gunboats","navy|list|P|Eight patrol boats","navy|list|L|One minelayer"],"navy")
    ],"27 August 1916");

  const brigade=(n,a,b)=>G("Infantry Brigade "+n,[infantry(a),infantry(b)],"inf","brigade",n);
  for(const [n,a,b,c,d,v,gun,how] of [
    [1,17,18,1,31,1,1,5],[2,2,26,3,29,5,9,14],[3,4,28,22,30,2,6,15],[4,5,20,6,21,6,2,10],[5,7,32,8,9,3,7,19],
    [6,10,24,11,12,7,11,16],[7,15,27,14,16,4,4,8],[8,13,25,29,37,8,12,17],[9,34,40,35,36,9,13,18],[10,23,39,33,38,10,3,20],
    [11,"41/71","57/58","42/66","43/59"],[12,"44/45","46/61","60/68","62/70"],[13,"47/72","48/49","50/64","51/52"],
    [14,"53/65","54/56","55/67","69/77"],[15,"63/79","73/78","74/80","75/76"]
  ]){
    const groups=[brigade(n*2-1,a,b),brigade(n*2,c,d)];
    if(v)groups.push(G("Light infantry",[`inf|reg|${v}|Vânători Regiment ${v}|Two battalions|2`]));
    groups.push(G("Artillery Brigade "+n,gun?[`art|bn|${gun}|Field Artillery Regiment ${gun}|Four batteries authorised||4`,`heavy|bn|${how}|Howitzer Regiment ${how}|Two batteries commonly available||2`]:["art|list|A|Two artillery regiments"],"art","brigade",n));
    const note=v?"Each infantry regiment had three battalions. The two-battalion Vânători regiments left their divisions in the autumn.":"The army combined higher-numbered regiments in pairs. Each combined regiment fielded three battalions.";
    const discrepancy=n===2||n===8?" The source lists the 29th Regiment in both the 2nd and 8th Divisions. Its assignment remains uncertain.":n===12?" The chart follows the source’s introductory identification of 46/61. The divisional table prints 46/41.":"";
    R("world-war-i",1917,n,"Infantry Division "+n+" · Reorganisation","inf","division","Romanian front",note+discrepancy,[refs.rebuilt],groups,"Summer 1917");
  }
  R("world-war-i",1917,"C","Cavalry divisions · Reorganisation","cav","list","Romanian front",
    "Each division had three brigades of two regiments. The six squadrons in each regiment frequently served dismounted.",[refs.rebuilt],[
      ...[[1,10],[4,9],[5,4],[6,11],[2,3],[7,8]].map((ns,i)=>G(`Division ${i<3?1:2} · Brigade ${i+1}`,ns.map((n,j)=>`cav|bn|${n}|${i===2&&j===1?"Călărași":"Roșiori"} Regiment ${n}|Six squadrons||6`),"cav","brigade",i+1))
    ]);

  R("interwar",1919,"7","7th Infantry Division · Hungarian campaign","inf","division","Roman to Debrecen",
    "The division mobilised for Transylvania in late 1918 and entered Debrecen on 23 April 1919. This chart follows its initial mobilisation for that campaign.",[refs.hungary],[
      G("13th and 14th Infantry Brigades",[14,15,16,27].map(infantry)),
      G("Attached troops",["cav|co|8|Squadron, 8th Călărași Regiment · Roman","pioneer|bn|P|Pioneer battalion","art|co|A|Artillery battery A","art|co|B|Artillery battery B"])
    ],"1918–1919 campaign");
  R("interwar",1937,"T","Tank Regiment · Demonstration company","armor","reg","Romanian garrisons",
    "A company from the regiment visited infantry and cavalry garrisons to practise cooperation with tanks. The itinerary included Craiova, Sibiu and Pitești.",[refs.armour],[
      G("Training detachment",["armor|co|T|Tank demonstration company"],"armor")
    ],"18 September–11 October 1937");

  for(const [n,town,roster,gun,how] of [
    [1,"Timișoara","5V 85I 93I",1,38],[2,"Craiova","3I 26I 31I",9,14],[3,"Bucharest","1V 4D 30D",6,15],[4,"Bucharest","5I 20I 21I",2,10],
    [5,"Buzău","8D 9D 32D",7,28],[6,"Focșani","10D 15D 27D",11,16],[7,"Roman","14D 16D 37I",4,8],[8,"Suceava","7V 8V 29I",12,17],
    [9,"Craiova","34I 36I 40I",13,18],[10,"Brăila","23I 33D 38I",3,20],[11,"Slatina","2D 3D 19I",21,26],[13,"Ploiești","7D 22I 89I",19,41],
    [14,"Iași","6V 13D 39I",24,29],[15,"Bârlad","10V 25I 35I",23,25]
  ]){
    const regiments=roster.split(" ").map(code=>{
      const num=code.slice(0,-1),name={I:"Infantry",V:"Vânători",D:"Dorobanți"}[code.slice(-1)];
      return `inf|reg|${num}|${name} Regiment ${num}|Three rifle companies and one weapons company per battalion|3|4`;
    });
    R("world-war-ii",1941,n,"Infantry Division "+n+" · Mobilisation","inf","division",town,
      "The station identifies divisional headquarters. The regimental titles preserve historical distinctions. The pioneer and anti-tank units follow the standard divisional establishment.",[refs.div,refs.infantry],[
        G("Infantry Brigade "+n,regiments,"inf","brigade",n),
        G("Artillery Brigade "+n,[`art|reg|${gun}|Artillery Regiment ${gun}||${n===13?2:3}`,`art|reg|${how}|Artillery Regiment ${how}||${n===8||n===13?3:2}`],"art","brigade",n),
        G("Divisional support",["recon|list|R|Reconnaissance group","pioneer|bn|P|Pioneer battalion","at|co|AT|Anti-tank company|Six 47 mm Schneider guns"])
      ],"22 June 1941");
  }
  R("world-war-ii",1941,"G","Guards Infantry Division","guards","division","Bucharest",
    "The Guards Brigade retained three named regiments. The two artillery regiments together provided three gun battalions and two howitzer battalions.",[refs.div],[
      G("Guards Brigade",["Regina Elisabeta","Regele Alexandru","Mihai Viteazu"].map((name,i)=>`guards|reg|${["RE","RA","MV"][i]}|Guards Regiment ${name}`),"guards","brigade","G"),
      G("1st Guards Artillery Brigade",["art|reg|2|2nd Guards Artillery Regiment||3","art|reg|3|3rd Guards Artillery Regiment||2"],"art","brigade",1)
    ],"22 June 1941");
  R("world-war-ii",1941,"IR","Infantry regiment · Company establishment","inf","reg","Active infantry divisions",
    "Each rifle company had three platoons of three sections. The battalion weapons company fielded machine guns and 60 mm mortars. Regimental weapons included heavier mortars and anti-tank guns.",[refs.infantry],[
      ...["I","II","III"].map(n=>G("Battalion "+n,[...[1,2,3].map(i=>`inf|co|${i}|Rifle company ${i}`),"mg|co|W|Weapons company|Eight machine guns and six mortars"],"inf","bn",n)),
      G("Regimental companies",["recon|co|R|Reconnaissance company","heavy|co|W|Heavy weapons company|81 mm mortars and 37 mm and 47 mm guns"])
    ]);
  for(const year of [1941,1942,1944]){
    const groups=[G("Armoured and motorised regiments",[
      year===1941?"armor|reg|1|1st Tank Regiment|R-2 tanks":"armor|reg|1|1st Armoured Regiment",
      ...(year===1941?["motor|reg|3/4|3/4 Motorised Vânători Regiment"]:["motor|reg|3|3rd Motorised Vânători Regiment","motor|reg|4|4th Motorised Vânători Regiment"]),
      "art|reg|1|1st Motorised Artillery Regiment"
    ])];
    if(year===1941)groups.push(G("Divisional troops",["heavy|bn|W|Special Weapons Battalion","pioneer|bn|P|Motorised Pioneer Battalion","recon|list|R|Reconnaissance group","signal|co|S|Signals company","train|co|101|101st Truck Company","medical|list|101|101st Hospital"]));
    if(year===1944)groups.push(G("Engineers",["pioneer|reg|8|8th Motorised Pioneer Regiment"]));
    R("world-war-ii",year,1,"1st Armoured Division","armor","division","Romanian field army",
      year===1941?"The divisional return lists 103 R-2 tanks and a combined motorised rifle regiment.":year===1942?"The 3rd and 4th Motorised Vânători now appear as separate regiments.":"The 8th Motorised Pioneer Regiment joined the four principal regiments in the divisional return.",
      [year===1941?refs.tanks:year===1942?refs.tanks42:refs.tanks44],groups);
  }
  R("world-war-ii",1942,"3","Third Army · Stalingrad","command","army","Don River",
    "Petre Dumitrescu commanded four corps on the Don. The 7th Cavalry and 15th Infantry Divisions formed the army reserve before Operation Uranus.",[refs.don],[
      G("Forward divisions",["cav|list|1|1st Cavalry Division",...divisions(5,6,7,9,11,13,14)]),
      G("Army reserve",["cav|list|7|7th Cavalry Division",...divisions(15)]),
      G("Heavy artillery",[...[2,4,5,8].map(n=>`heavy|reg|${n}|Motorised Heavy Artillery Regiment ${n}`),"heavy|bn|41|41st Independent Motorised Heavy Artillery Battalion"])
    ],"November 1942");

  R("cold-war",1989,"MR","Motor rifle division · Wartime establishment","mech","division","Romanian land forces",
    "The Library of Congress study describes a division of about 12,000 men at full strength. Letters identify places in the establishment.",[refs.loc],[
      G("Manoeuvre units",["mech|reg|A|Motor rifle regiment A","mech|reg|B|Motor rifle regiment B","mech|reg|C|Motor rifle regiment C","armor|reg|T|Tank regiment"]),
      G("Artillery regiment",["art|bn|A|Artillery battalion A","art|bn|B|Artillery battalion B","heavy|bn|R|Multiple rocket launcher battalion","heavy|bn|M|Surface-to-surface missile battalion"],"art","reg","A")
    ]);
  R("post-cold-war",1996,"96","Romanian engineers · IFOR","pioneer","list","Bosnia and Herzegovina",
    "The engineer battalion joined the multinational implementation force in March. A fuel transport detachment followed in November.",[refs.ifor,refs.bosnia],[
      G("Romanian contingent",["pioneer|bn|96|96th Engineer Battalion","train|list|F|Fuel and lubricants transport detachment|From 1 November"],"pioneer")
    ]);
  R("post-cold-war",1998,"RO","Romanian contingent · SFOR","command","list","Bosnia and Herzegovina",
    "The engineer mission continued under SFOR. A military police platoon joined the Multinational Specialised Unit in August.",[refs.ifor,refs.bosnia],[
      G("National detachment",["pioneer|bn|96|96th Engineer Battalion","train|list|F|Fuel transport detachment","hq|list|S|Staff officers at force headquarters"]),
      G("Multinational Specialised Unit",["inf|list|MP|Military police platoon"])
    ],"August 1998");

  R("early",1907,"5","5th Dorobanți Regiment · Vlașca","inf","reg","Kingdom of Romania",
    "The account of the peasant revolt identifies 75 soldiers of this regiment who faced military courts. That figure is a subset of the regiment. Its battalions and companies are illustrative.",
    [["Romanian peasant revolt · 5th Dorobanți Regiment","https://en.wikipedia.org/wiki/1907_Romanian_peasants%27_revolt"]],[
      G("Territorial infantry",[
        "inf|reg|5|Regimentul 5 Dorobanți Vlașca"
      ],"inf")
    ]);
  R("cold-war",1968,"RO","New formations after the invasion of Czechoslovakia","army","army","Romanian Armed Forces",
    "A September order created the 57th Tank Division under 2nd Army. A separate October order established the mountain brigade at Rădăuți. Two further brigades authorised the following year are excluded.",
    [["Romanian Military Thinking · Florin Pascaru, military organisation in 1968","https://en-gmr.mapn.ro/webroot/fileslib/upload/files/arhiva%20reviste/RMT/2025/1/RMT_1__2025.pdf#page=114"]],[
      G("2nd Army · 11 September",[
        "armor|list|57|57th Tank Division"
      ],"armor"),
      G("Mountain troops · 17 October",[
        "inf|list|2|2nd Mountain Brigade|Rădăuți"
      ],"inf")
    ],"September–October 1968");
})();
