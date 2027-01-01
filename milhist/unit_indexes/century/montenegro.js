"use strict";
(()=>{
  const {R,G}=window.Century;
  const refs={
    standing: ["Montenegrin Academy of Sciences and Arts · Standing army","https://canupub.me/Docs/2010/364-Kom-Int-ev-str/Kompetitivnost%20-%20Integracija%20u%20evr.%20i%20evroatl.%20str.%20-%2005.%20G.%20%C4%90urovic%CC%81%2C%20M.%20Tahirovic%CC%81.pdf#page=125"],
    districts: ["University of Montenegro · Formation orders of 1906 and 1908","https://www.ucg.ac.me/skladiste/blog_21710/objava_131532/fajlovi/Crnogorska%20artiljerija%20u%20XIX%20vijeku.pdf#page=118"],
    army: ["Srđa Martinović · Montenegrin army reform","https://maticacrnogorska.me/wp-content/uploads/2016/03/Matica-br.-65.pdf#page=315"],
    prewar: ["Boban Batrićević · The army before the Balkan Wars","https://www.researchgate.net/publication/334509825_CRNOGORSKA_VOJSKA_UOCI_BALKANSKIH_RATOVA"],
    scutari: ["Jovan Duranović · First Balkan War","https://maticacrnogorska.me/wp-content/uploads/2015/03/Matica-br.-60-61.pdf#page=235"],
    eastern: ["Matica crnogorska · Eastern Detachment","https://maticacrnogorska.me/wp-content/uploads/2021/11/Godisnjak-2013-2015.pdf#page=154"],
    andrijevica: ["Government of Montenegro · Vučeljić family service records","https://wapi.gov.me/download/b39bea06-073e-4e54-9866-12a1b7bfaa85?version=1.0#page=29"],
    aug: ["Vojska.net · Montenegro, August 1914","https://www.vojska.net/eng/world-war-1/montenegro/organization/1914/"],
    front: ["Zgodovinski časopis · Montenegrin deployments in 1914","https://ojs.inz.si/index.php/zc/sl/issue/download/366/315#page=160"],
    naf: ["Nafziger 915AJAB · Balkan front, Montenegro on 1 October 1915","https://www.314th.org/Nafziger-Collection-of-Orders-of-Battle/915AJAB.pdf#page=1"],
    battle: ["Matica crnogorska · Centenary of the Battle of Mojkovac","https://maticacrnogorska.me/wp-content/uploads/2025/02/Sto-godina-od-Mojkovacke-bitke.pdf#page=45"],
    battle2: ["Nova Sloboda · Sandžak Army at Mojkovac","https://novasloboda.me/images/Nova_Sloboda_svi_brojevi_u_pdf/Nova_Sloboda_br_10.pdf#page=15"]
  };

  const roman=["I","II","III","IV","V","VI","VII","VIII","IX","X","XI"];
  const districts=["Katunska","Riječko-crmnička","Primorska","Nikšićka","Vučedolska","Zetska","Spuška","Bjelopavlićka","Kolašinska","Durmitorska","Vasojevićka"];
  const battalions=(count,title)=>Array.from({length:count},(_,i)=>`inf|bn|${i+1}|${title} · ${i+1}|Position in the return`);
  R("principality",1903,"ST","Standing army · Training brigade","inf","brigade","Cetinje and Podgorica",
    "The permanent force trained successive intakes of recruits. A second training battalion opened in Podgorica in November, bringing the two battalions under a brigade headquarters at Cetinje.",[refs.standing],[
      G("Training battalions",["inf|bn|1|First training battalion|Cetinje","inf|bn|2|Second training battalion|Podgorica"])
    ],"November 1903");
  R("principality",1906,"R","District brigades · Reserve battalions","command","army","Principality of Montenegro",
    "Each of the eleven brigade districts raised one reserve battalion. The January order numbered the active battalions separately, using local or clan names. The 1st Battalion illustrates that system.",[refs.districts],[
      ...districts.map((name,i)=>G(`${roman[i]} · ${name} Brigade`,[...(i===0?["inf|bn|1|Njeguško-cetinjski Battalion|Active force"]:[]),`inf|bn|${roman[i]}|${name} reserve battalion`],"inf","brigade",roman[i]))
    ],"January 1906");
  R("principality",1908,"V","Divisional districts · September reorganisation","command","army","Cetinje",
    "The new system divided the country into four divisional, eleven brigade, 52 battalion and 322 company districts. Brigade numbers changed from the 1906 sequence. Battalion strengths ranged from three to eight companies.",[refs.districts,refs.army,refs.prewar],[
      G("Divisional headquarters",["Cetinje","Podgorica","Nikšić","Kolašin"].map((city,i)=>`command|list|${roman[i]}|Division ${roman[i]}|${city}`)),
      G("Brigade districts",[0,1,2,5,6,7,3,4,9,8,10].map((idx,i)=>`inf|list|${roman[i]}|${districts[idx]} Brigade`)),
      G("Artillery establishment per division",["A","B","C"].map(k=>`art|co|${k}|Artillery battery ${k}|Position in the three-battery allocation`),"art")
    ],"2 September 1908");

  R("kingdom",1912,"K","First Balkan War · Field detachments","command","army","Shkodër and the north-eastern frontier",
    "The Zeta and Coastal detachments advanced on Shkodër. Janko Vukotić led about 12,000 men of the Eastern Detachment from the Kolašin and Andrijevica area.",[refs.scutari,refs.eastern,refs.andrijevica],[
      G("Shkodër front",["inf|list|Z|Zeta Detachment","inf|list|P|Coastal Detachment"]),
      G("Eastern Detachment · Selected brigades",["inf|list|K|Kolašin Brigade","inf|list|GV|Gornjovasojevićka Brigade|Radomir Vešović"]),
      G("Gornjovasojevićka Brigade · III Battalion",["inf|co|KK|Konjuško-Košutićka Company|Andrijevica Battalion"],"inf","bn","III")
    ],"October 1912");
  R("kingdom",1914,"K","Montenegrin Army · Mobilisation","command","army","Cetinje",
    "The August order names four major commands. The Pljevlja force also appears as the Sandžak Detachment. Its ten battalions and the thirteen on the Albanian border are numbered here by position.",[refs.aug,refs.front],[
      G("Western front",["inf|list|P|Coastal Detachment|Mitar Martinović","inf|list|H|Herzegovina Detachment|Janko Vukotić"]),
      G("Pljevlja Division · Luka Gojnić",battalions(10,"Pljevlja infantry battalion"),"inf","division","P"),
      G("Starosrbijanski Detachment · Radomir Vešović",battalions(13,"Border infantry battalion"))
    ],"August 1914");
  R("kingdom",1915,"K","Four army groups · Balkan front","command","army","Montenegro",
    "King Nikola commanded the army. The October return gives the total strength of each group in battalions and guns. It identifies twelve battalions under the 1st Division at Lovćen.",[refs.naf],[
      G("Sandžak · 40 battalions and 54 guns",[...[1,2,3].map(n=>`inf|list|${n}|Sandžak Division ${n}`),"inf|list|K|Independent Kolašin Brigade"]),
      G("Herzegovina · 15 battalions and 19 guns",["inf|list|2|2nd Division","inf|list|3|3rd Division"]),
      G("Lovćen · 1st Division and 42 guns",battalions(12,"Infantry battalion"),"inf","division",1),
      G("Old Serbia group",["inf|list|V|Vešović’s command|15 battalions and 20 guns"])
    ],"1 October 1915");
  R("kingdom",1916,"S","Sandžak Army · Battle of Mojkovac","command","army","Mojkovac and the Tara River",
    "The Kolašin Brigade, Uskoci Battalion and two recruit battalions took part in the counterattack. The Drobnjaci Battalion fought at Bojna Njiva while the Bijelo Polje Brigade defended the Tara sector.",[refs.battle,refs.battle2],[
      G("1st Sandžak Division · Counterattack",["inf|list|K|Kolašin Brigade","inf|bn|U|Uskočki Battalion","inf|bn|A|Recruit battalion A","inf|bn|B|Recruit battalion B"],"inf","division","1"),
      G("Bojna Njiva and the Tara",["inf|bn|D|Drobnjački Battalion","inf|list|B|Bijelo Polje Brigade"])
    ],"6–7 January 1916");
})();
