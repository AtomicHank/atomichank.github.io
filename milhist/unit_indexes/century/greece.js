"use strict";
(()=>{
  const {R,G}=window.Century;
  const refs={
    first: ["First Balkan War · Hellenic Army","https://en.wikipedia.org/wiki/First_Balkan_War_order_of_battle%3A_Hellenic_Army"],
    arch: ["Archipelago Division · Formation and deployment","https://en.wikipedia.org/wiki/Archipelago_Division"],
    skra: ["Skra-di-Legen · Divisional assignments","https://en.wikipedia.org/wiki/Battle_of_Skra-di-Legen"],
    sak: ["Sakarya · Army of Asia Minor","https://en.wikipedia.org/wiki/Battle_of_the_Sakarya_order_of_battle"],
    pindus: ["Battle of Pindus · Eptachori detachment","https://thesecondwar.pl/en/battle-of-pindus"],
    campaign: ["Greco-Italian War · Opening dispositions","https://en.wikipedia.org/wiki/Greco-Italian_War"],
    ships: ["US Naval Institute · The Greek Navy Fights On","https://www.usni.org/magazines/proceedings/1944/august/greek-navy-fights"],
    crete: ["Nafziger · Crete, 20 May 1941","https://www.generalstaff.org/NAF/Pt_I_1941-1942/941bemb.pdf#page=2"],
    rimini: ["Hellenic Army · Capture of Rimini","https://stelexi.army.gr/en/events/occupation-of-rimini-by-the-iii-greek-mountain-brigade/"],
    unc: ["United Nations Command · Greece","https://www.unc.mil/Organization/Contributors/Greece/"],
    cyprus: ["Marine Corps University Press · Phase Line Attila, table 6.1","https://www.ikaros.net.gr/wp-content/uploads/2020/06/Phase_Line_Attila-2.pdf#page=194"],
    ifor: ["Congressional Research Service · IFOR contributions, March 1996","https://www.everycrsreport.com/files/20020108_IB93056_6fd0d4b4663ddc0238870f63f3babb36d7dc5dc3.pdf#page=12"],
    kfor: ["NATO SHAPE · Greek KFOR contribution","https://shape.nato.int/resources/1/national%20pages/documents/greece/greek%20military%20forces.pdf#page=6"]
  };

  const line=n=>`${typeof n==="string"?"guards":"inf"}|reg|${n}|${typeof n==="string"?"Evzone":"Infantry"} Regiment ${n}`;
  const ev=n=>`guards|bn|${n}|Evzone Battalion ${n}`;
  const cav=()=>G("Cavalry Brigade",[1,3].map(n=>`cav|bn|${n}|Cavalry Regiment ${n}`),"cav","brigade","C");
  const div=(n,...r)=>G("Infantry Division "+n,r.map(line),"inf","division",n);
  R("early",1912,"TH","Army of Thessaly","command","army","Larissa and the Thessalian frontier",
    "Crown Prince Constantine commanded the divisions directly. The 7th Division was still forming at Larissa. Field artillery squadrons came from the first four regiments.",[refs.first],[
      ...[[2,4,5],[1,3,7],[6,10,12],[8,9,11],[16,22,23],["1",17,18],[19,20,21]].map((reg,i)=>{
        const n=i+1;
        const units=reg.map(line);
        for(const j of n<5?[1,2]:[3]) units.push(`art|bn|${j}|Field Artillery Squadron ${j}|Artillery Regiment ${n<5?n:n-4}`);
        if(n>=3&&n<=5)units.push(`art|bn|${[3,1,2][n-3]}|Mountain Artillery Squadron ${[3,1,2][n-3]}`);
        if(n===7)units.push("mg|co|MG|Machine gun squadron");
        return G("Infantry Division "+n,units,"inf","division",n);
      }),cav(),G("Gennadis Detachment · Koniskos",[ev(1),ev(4)]),G("Konstantinopoulos Detachment · Tyrnavos",[ev(2),ev(6)])
    ],"October 1912");
  R("early",1912,"EP","Army of Epirus · Initial concentration","command","army","Arta",
    "The independent units around Arta together amounted to about one division. Reinforcements from Thessaly arrived later in the campaign.",[refs.first],[
      G("Infantry",[line(15),ev(3),"guards|bn|3|3rd Independent Evzone Battalion",ev(7),"guards|bn|10|10th Reserve Evzone Battalion","inf|bn|2|2nd National Guard Battalion"]),
      G("Supporting arms",["cav|co|C|Cavalry company","heavy|bn|2|2nd Fortress Artillery Squadron","art|bn|3|3rd Squadron, 4th Field Artillery Regiment","art|bn|2|2nd Mountain Artillery Squadron"])
    ],"18 October 1912");
  R("early",1913,"EP","Army of Epirus · Bizani","command","army","Ioannina",
    "Two army detachments covered the front. The left combined the 4th Division with attached battalions in three assault columns.",[refs.first],[
      G("Right · Mixed Metsovon Brigade",[line(4),"inf|list|M|Metsovon Detachment"],"inf","brigade","M"),
      G("Right · 8th Division",["inf|reg|C|Cretan Regiment|Three battalions|3","guards|reg|2|2nd Evzone Regiment|Two battalions|2","art|list|G|Eight field guns"],"inf","division",8),
      G("Other right-wing troops",["inf|list|6|6th Infantry Division|Three battalions","inf|list|2|2nd Infantry Division|Four and a half battalions"]),
      G("Left · 4th Division group",["inf|list|1|Antoniadis column|Six battalions","inf|list|2|Giannakitsas column|Eight battalions","inf|list|3|Delagrammatikas column|Six battalions"])
    ]);
  R("world-war-i",1916,"A","Archipelago Division · Island recruiting districts","inf","division","Aegean islands",
    "The regiments initially carried numbers 7, 8 and 9. The new numbering took effect late in 1916. The fifth split its battalions between two islands.",[refs.arch],[
      G("Regimental headquarters",["inf|reg|4|4th Archipelago Regiment|Lesbos|2","inf|reg|5|5th Archipelago Regiment|Lesbos and Lemnos|2","inf|reg|6|6th Archipelago Regiment|Samos with a battalion on Chios"])
    ],"Late 1916");
  R("world-war-i",1918,"ND","National Defence formations · Skra-di-Legen","command","corps","Macedonian front",
    "The 1st Serres reinforced the Archipelago Division for the assault. The 4th Archipelago remained in southern Greece.",[refs.arch,refs.skra],[
      G("Archipelago Division and reinforcement",["inf|reg|5|5th Archipelago Regiment","inf|reg|6|6th Archipelago Regiment","inf|reg|1|1st Serres Regiment|Attached"],"inf","division","A"),
      G("Crete Division · Right flank",["inf|reg|7|7th Regiment","inf|reg|8|8th Regiment"],"inf","division","C")
    ],"May 1918");
  for(const [id,commander,groups] of [
    ["I","Alexandros Kontoulis",[div(1,4,5,"1/38"),div(2,1,7,34),div(12,14,41,46)]],
    ["II","Prince Andrew",[div(5,33,43,44),div(9,25,26,"3/40"),div(13,3,2,"5/42"),G("Army reserve",["heavy|reg|H|Reserve Heavy Artillery Regiment"])]],
    ["III","Georgios Polymenakos",[div(3,6,12,"2/39"),div(7,22,23,37),div(10,27,28,30),cav(),G("Detached infantry",[line(16)+"|From the 11th Division"])]]
  ])R("interwar",1921,id,id+" Corps · Sakarya","command","corps","Army of Asia Minor",
    commander+" commanded the corps. The two numbers on an Evzone regiment identify its place in the Evzone and army infantry sequences.",[refs.sak],[...groups,G("Corps artillery",["art|reg|A|Artillery regiment"])],"July–September 1921");
  R("interwar",1921,"S","Southern Group of Divisions","command","list","Asia Minor",
    "Nikolaos Trikoupis commanded the southern group. The 11th Division supplied its 16th Regiment to III Corps.",[refs.sak],[div(4,8,11,35),div(11,17,45)],"July 1921");

  R("world-war-ii",1940,"P","Pindus Detachment","inf","reg","Eptachori",
    "Konstantinos Davakis had two battalions in position when Italy invaded. A third battalion formed in mid-October and was still arriving.",[refs.pindus,refs.campaign],[
      G("51st Infantry Regiment",["inf|bn|I|I Battalion","inf|bn|II|II Battalion","inf|bn|III|III Battalion|En route"],"inf","reg",51),
      G("Attached units",["cav|co|C|Cavalry squadron","art|co|A|Artillery battery","art|list|G|Additional half battery"])
    ],"28 October 1940");
  R("world-war-ii",1940,"RH","Royal Hellenic Navy · Surface force","navy","list","Greek waters",
    "The navy entered the war with one armoured cruiser, six modern destroyers and four older destroyers. This roster covers those eleven ships.",[refs.ships],[
      G("Armoured cruiser",["navy|list|A|Georgios Averof"],"navy"),
      ...[["Modern destroyers","Vasilefs Georgios I","Vasilissa Olga","Hydra","Kountouriotis","Psara","Spetsai"],["Older destroyers","Aetos","Ierax","Leon","Panther"]].map(([title,...ships])=>G(title,ships.map(s=>`navy|list|${s.slice(0,2)}|${s}`),"navy"))
    ],"October 1940");
  R("world-war-ii",1941,"CR","Greek defenders of Crete","command","list","Crete",
    "The island command assigned eight Greek regiments and a garrison battalion to four sectors. The units had widely differing strengths and equipment.",[refs.crete],[
      G("Heraklion",[line(3),line(7),"inf|bn|G|Garrison Battalion"]),
      G("Rethymno and Georgioupolis",[line(4),line(5)]),
      G("Maleme and Galatas",[line(1)+"|Kastelli",line(6),line(8)]),G("Souda Bay",[line(2)+"|About 500 rifles"])
    ],"20 May 1941");
  R("world-war-ii",1944,"III","III Mountain Brigade · Rimini","inf","brigade","Adriatic coast, Italy",
    "Colonel Thrasyvoulos Tsakalotos led the brigade from its formation in Lebanon in June. The three battalions served with the 1st Canadian Division at Rimini.",[refs.rimini],[
      G("Mountain infantry",[1,2,3].map(n=>`inf|bn|${n}|Mountain Infantry Battalion ${n}`))
    ],"September 1944");
  R("cold-war",1951,"SP","Hellenic Expeditionary Force · Korea","inf","bn","United Nations Command",
    "The Sparta Battalion had 849 men and six vehicles. Each rifle company had three rifle platoons and a machine gun and mortar platoon.",[refs.unc],[
      G("Sparta Battalion",["hq|co|HQ|Headquarters company",...[1,2,3].map(n=>`inf|co|${n}|Rifle company ${n}|Three rifle platoons and one weapons platoon`)],"inf","bn","SP"),
      G("Air contingent",["airforce|list|F|Royal Hellenic Air Force flight"],"airforce")
    ]);
  R("cold-war",1974,"EL","Hellenic Force in Cyprus · ELDYK","inf","reg","Nicosia",
    "The Greek contingent served under the Nicosia sector command. This roster covers the Greek Army regiment and excludes Cypriot National Guard units.",[refs.cyprus],[
      G("ELDYK Regiment",["inf|bn|1|1st Infantry Battalion","inf|bn|2|2nd Infantry Battalion"])
    ],"July–August 1974");
  R("post-cold-war",1996,"IF","Greek Implementation Force contingent","train","list","Bosnia and Herzegovina",
    "The March IFOR return lists the Greek contribution as one transport battalion. Its logistics role preceded the smaller transport company contribution to SFOR.",[refs.ifor],[
      G("IFOR",["train|bn|T|Greek transport battalion"],"train")
    ],"March 1996");
  R("post-cold-war",1999,"34","Hellenic contingent · Kosovo Force","mech","brigade","Kosovo",
    "The initial deployment included the 34th Brigade and a separate group for allied headquarters.",[refs.kfor],[
      G("KFOR",["mech|list|34|34th Mechanised Brigade|1,162 personnel","hq|list|S|Allied staff assignments|30 personnel"],"mech")
    ],"June 1999");

  const rifleCompanies1936=()=>[
    {kind:"inf",short:"1",title:"Rifle Company 1"},
    {kind:"inf",short:"2",title:"Rifle Company 2"},
    {kind:"inf",short:"3",title:"Rifle Company 3"},
    {kind:"mg",short:"MG",title:"Machine Gun Company"}
  ];
  const mountedCompanies1936=()=>[
    {kind:"cav",short:"1",title:"Cavalry Squadron 1"},
    {kind:"cav",short:"2",title:"Cavalry Squadron 2"},
    {kind:"mg",short:"MG",title:"Machine Gun Company"}
  ];
  R("interwar",1936,"H","Hellenic Army · peacetime organisation","inf","army","Greece",
    "Ten infantry divisions belonged to the four corps. Three more reported directly to the Ministry of War. The cavalry division at Salonica had two brigades.",
    [["League of Nations · Armaments Year-Book 1937 · Greece","https://deriv.nls.uk/dcn23/1952/8738/195287389.23.pdf#page=418"]],[
      G("Corps headquarters",[
        "command|list|I|I Corps|Athens",
        "command|list|II|II Corps|Larissa",
        "command|list|III|III Corps|Salonica",
        "command|list|IV|IV Corps|Cavalla"
      ],"inf"),
      G("Regimental establishments",[
        {kind:"inf",level:"reg",short:"R",title:"Infantry regiment",note:"One of 26 line regiments",bns:2,subunits:rifleCompanies1936()},
        {kind:"cav",level:"reg",short:"C",title:"Cavalry regiment",note:"Two half-regiments with two squadrons and a machine-gun group each",bns:2,subunits:mountedCompanies1936()},
        "inf|list|E|Evzone troops|Two regiments and two independent battalions"
      ],"inf")
    ],"1 June 1936");
})();
