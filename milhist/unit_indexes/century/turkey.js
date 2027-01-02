"use strict";
(()=>{
  const {R,G}=window.Century;
  const refs={
    early: ["Ottoman I Corps · 1911 establishment","https://en.wikipedia.org/wiki/I_Corps_%28Ottoman_Empire%29"],
    gallipoli: ["Gallipoli Association · April landings","https://www.gallipoli-association.org/campaign/order-of-battle-mef/oob-gallipoli-landings-april"],
    sak: ["Sakarya · Orders of battle","https://en.wikipedia.org/wiki/Battle_of_the_Sakarya_order_of_battle"],
    ww2: ["Turkish Army · June 1941 mobilisation","https://en.wikipedia.org/wiki/Turkish_Army_order_of_battle_in_1941"],
    korea: ["United Nations Command · Turkey","https://www.unc.mil/Organization/Contributors/Turkey/"],
    brigade: ["Turkish Brigade · Korean War","https://en.wikipedia.org/wiki/Turkish_Brigade"],
    cyprus: ["Marine Corps University Press · Phase Line Attila, table 7.1","https://www.usmcu.edu/Portals/218/Attila_web.pdf#page=209"],
    un: ["Atatürk Higher Institution · Balkan contingents","https://ayk.gov.tr/en/laureates-of-ataturk-international-peace-prize/bosna-hersek-turk-baris-gucu-gorev-kuvveti/"]
  };

  const infantry=n=>`inf|reg|${n}|Infantry Regiment ${n}`;
  const cavalry=n=>`cav|bn|${n}|Cavalry Regiment ${n}`;
  const field=n=>`art|reg|${n}|Artillery Regiment ${n}`;
  const division=(n,...units)=>G("Infantry Division "+n,units.map(infantry),"inf","division",n);
  const mounted=(n,...units)=>G("Cavalry Division "+n,units.map(cavalry),"cav","division",n);
  R("ottoman",1911,"I","Ottoman I Corps · Metropolitan garrisons","command","corps","Harbiye, Constantinople",
    "The corps combined three infantry divisions and two cavalry brigades. The 3rd and 4th Infantry Regiments served at İşkodra while their divisional headquarters remained in the capital.",[refs.early],[
      ...["Harbiye","Selimiye","Pangaltı"].map((place,i)=>G(`Infantry Division ${i+1} · ${place}`,[...[1,2,3].map(j=>infantry(3*i+j)),`inf|bn|${i+1}|Rifle Battalion ${i+1}`,field(i+1)],"inf","division",i+1)),
      ...[1,2].map(n=>G("Cavalry Brigade "+n,[cavalry(2*n-1),cavalry(2*n)],"cav","brigade",n)),
      G("Corps troops",["inf|reg|1|1st Rifle Regiment","horseArt|bn|1|1st Horse Artillery Battalion","art|bn|1|1st Mountain Artillery Battalion","heavy|bn|1|1st Field Howitzer Battalion","pioneer|bn|1|1st Engineer Battalion","signal|bn|1|1st Telegraph Battalion","medical|bn|1|1st Medical Battalion","train|bn|1|1st Railway Battalion","train|bn|2|2nd Railway Battalion"]),
      G("War Academy · Harbiye",["cav|co|C|Cavalry squadron","inf|co|I|Infantry company","inf|co|A|Provisional company A","inf|co|B|Provisional company B","mg|co|MG|Machine gun company"])
    ]);

  for(const [d,corps,commander,inf,art] of [[7,"III","Ahmet Remzi",[19,20,21],7],[9,"III","Halil Sami",[25,26,27],9],[19,"III","Mustafa Kemal",[57,72,77],39],[3,"XV","Nicolai",[31,32,39],3],[11,"XV","Refet",[33,128,127],11]]){
    const troops=inf.map(infantry);
    if(d===9)troops.push("inf|bn|B|Bursa Gendarmerie Battalion");
    R("world-war-i",1915,d,`Ottoman ${d===3?"3rd":d+"th"} Division · Gallipoli`,"inf","division",`${corps} Corps · Dardanelles`,
      `${commander} commanded the division at the time of the Allied landings. The division included three infantry regiments and an artillery regiment.`,[refs.gallipoli],[
        G("Line regiments",troops),G("Divisional artillery",[field(art)],"art")
      ],"April 1915");
  }
  const sak=(id,formation,groups)=>R("independence",1921,id,formation+" · Sakarya","command","corps","Western Front",
    "The Turkish army grouped its divisions under temporary commands for the battle. The chart identifies the line regiments listed with each division.",[refs.sak],groups,"August–September 1921");
  sak("II","II Group",[division(4,40,42,58),division(5,14,15,24),division(9,25,26,27)]);
  sak("III","III Group",[division(7,2,23,41),division(8,131,135,189),division(15,38,48,56)]);
  sak("IV","IV Group",[G("5th Caucasian Division",[9,10,13].map(infantry),"inf","division",5),division(61,159,174,190)]);
  sak("V","V Cavalry Group",[mounted(14,3,54,55),mounted(4,5,20)]);
  sak("P","Provisional Group",[mounted(1,10,11,14),division(1,3,4,5),division(17,61,62,63),division(41,12,16,19)]);
  sak("WF","Western Front troops",[mounted(2,2,4,13),mounted(3,27,28),G("3rd Caucasian Division",[7,8,11].map(infantry),"inf","division",3),division(6,34,50,51),division(57,37,39,176),G("Other front units",[...[29,47,48,49].map(infantry),"pioneer|bn|P|Pioneer battalion"])]);

  const corps=(n,location,nums,extra=[])=>G(`${n} Corps · ${location}`,[...nums.map(i=>`inf|list|${i}|Infantry Division ${i}`),...extra],"command","corps",n);
  const army=(n,title,place,note,groups)=>R("republic",1941,n,title,"command","army",place,note,[refs.ww2],groups,"June 1941");
  army(1,"First Army · Thrace and the Bosporus","Istanbul",
    "Fahrettin Altay commanded the western approaches to Istanbul. The return lists the 46th Division under two corps. It appears once here under X Corps.",[
      corps("X","Kırklareli",[46]),corps("XX","Çatalca area",[23,24,33,52]),corps("IV","Çatalca",[8,22,28,64]),corps("III","Çorlu",[1,61,62]),
      G("Thrace and Istanbul",["cav|list|2|2nd Cavalry Division","armor|list|A|Independent Armoured Brigade","inf|list|26|26th Infantry Brigade","inf|list|K|Kırklareli Brigade","inf|list|11|11th Infantry Division|Istanbul Command"])
    ]);
  army(2,"Second Army · Marmara and the Aegean","Balıkesir",
    "The army covered the Dardanelles, Marmara and the western coast. Fortified commands complemented its four corps.",[
      corps("II","Gelibolu",[4,69,32,66],["inf|list|72|72nd Infantry Brigade"]),corps("I","Çanakkale",[16,57]),corps("V","Bursa",[5,6,25]),corps("XII","İzmir",[70,71,63]),
      G("Coast and straits",["inf|list|A|Antalya Brigade",...["Demirkapı","Dardanelles","İzmir"].map((p,i)=>`command|list|${i+1}|${p} Fortified Area`)])
    ]);
  army(3,"Third Army · Eastern districts","Erzincan",
    "Kâzım Orbay commanded the eastern districts. The 1st Cavalry Division at Karaköse belonged to IX Corps. The return leaves the formation date of the 51st Division uncertain.",[
      corps("IX","Sarıkamış",[9,3,29]),mounted(1,11,14,40,41),corps("VIII","Merzifon",[12,15]),corps("VII","Diyarbakır",[2,10,53]),corps("XVIII","Kars",[48,67],["inf|list|51|51st Infantry Division|Date uncertain"])
    ]);
  R("cold-war",1950,"1","1st Turkish Brigade · Korea","inf","brigade","United Nations Command",
    "Turkey’s first contingent arrived in October. The three battalions came from the 241st Infantry Regiment. The brigade brought its own medical and transport units.",[refs.korea,refs.brigade],[
      G("241st Infantry Regiment",[1,2,3].map(n=>`inf|bn|${n}|Infantry Battalion ${n}`),"inf","reg","241"),
      G("Brigade troops",["art|bn|FA|Field artillery battalion","aa|co|AA|Anti-aircraft battery","pioneer|co|E|Engineer company","signal|list|S|Signal platoon","medical|co|M|Medical company","train|co|T|Truck company","train|list|R|Repair and maintenance unit","inf|co|R|Replacement company"])
    ],"October–November 1950");
  const tanks=parent=>["A","B"].map(n=>`armor|co|${n}|Tank company ${n}|From ${parent}`);
  R("cold-war",1974,"VI","VI Corps · Operation Victory","command","corps","Cyprus",
    "These two reinforced regiments served with the 28th and 39th Divisions. Letters distinguish the two companies from each contributing formation.",[refs.cyprus],[
      G("28th Division · Provisional Armoured Battle Group",[infantry(14),...tanks("28th Tank Battalion"),...tanks("5th Armoured Brigade")],"armor","reg","14"),
      G("39th Division · Task Force Bora",[infantry(49),...tanks("39th Tank Battalion"),...tanks("5th Armoured Brigade")],"armor","reg","49")
    ],"August 1974");
  R("post-cold-war",1994,"UN","Turkish task force · UNPROFOR","command","list","Zenica, Bosnia and Herzegovina",
    "The regiment arrived at Split in June and began its mission at Zenica in August. It came under NATO command in December 1995.",[refs.un],[
      G("Turkish contingent",["inf|reg|TR|Turkish regimental task force"])
    ],"August 1994");
  R("post-cold-war",1997,"AL","Multinational force · Albania","marine","list","Albania",
    "The Turkish contingent numbered 779 personnel. The marine battalion served alongside eleven officers and four non-commissioned officers in the multinational force.",[refs.un],[
      G("Turkish contingent",["marine|bn|M|Marine infantry battalion task force","hq|list|HQ|Staff contingent|15 personnel"],"marine")
    ]);

  const rifleCompanies1937=()=>[
    {kind:"inf",short:"1",title:"Rifle Company 1"},
    {kind:"inf",short:"2",title:"Rifle Company 2"},
    {kind:"inf",short:"3",title:"Rifle Company 3"},
    {kind:"mg",short:"MG",title:"Machine Gun Company"}
  ];
  const mountedCompanies1937=()=>[
    {kind:"cav",short:"1",title:"Cavalry Squadron 1"},
    {kind:"cav",short:"2",title:"Cavalry Squadron 2"},
    {kind:"cav",short:"3",title:"Cavalry Squadron 3"},
    {kind:"cav",short:"4",title:"Cavalry Squadron 4"},
    {kind:"mg",short:"MG",title:"Machine Gun Company"}
  ];
  R("republic",1937,"C","Army corps · peacetime establishment","inf","corps","Turkish Army",
    "The nine line corps each had two infantry divisions. Istanbul Command formed a tenth corps headquarters. The infantry battalion’s fourth company served the machine guns.",
    [["League of Nations · Armaments Year-Book 1937 · Turkey","https://deriv.nls.uk/dcn23/1952/8738/195287389.23.pdf#page=822"]],[
      G("Infantry division I",[
        {kind:"inf",level:"reg",short:"1",title:"Infantry regiment 1",bns:3,subunits:rifleCompanies1937()},
        {kind:"inf",level:"reg",short:"2",title:"Infantry regiment 2",bns:3,subunits:rifleCompanies1937()},
        {kind:"inf",level:"reg",short:"3",title:"Infantry regiment 3",bns:3,subunits:rifleCompanies1937()},
        "art|reg|A|Field artillery regiment"
      ],"inf"),
      G("Infantry division II",[
        {kind:"inf",level:"reg",short:"1",title:"Infantry regiment 1",bns:3,subunits:rifleCompanies1937()},
        {kind:"inf",level:"reg",short:"2",title:"Infantry regiment 2",bns:3,subunits:rifleCompanies1937()},
        {kind:"inf",level:"reg",short:"3",title:"Infantry regiment 3",bns:3,subunits:rifleCompanies1937()},
        "art|reg|A|Field artillery regiment"
      ],"inf"),
      G("Corps troops",[
        {kind:"cav",level:"reg",short:"C",title:"Corps cavalry regiment",bns:0,subunits:mountedCompanies1937()},
        "heavy|reg|H|Heavy artillery regiment",
        "pioneer|bn|E|Engineer battalion",
        "train|bn|T|Transport battalion",
        "train|bn|M|Motor train battalion"
      ],"inf")
    ]);

  R("ottoman",1912,"I","I Corps · First Eastern Army","command","corps","Eastern Thrace",
    "By 29 October, the corps had added a provisional division and the Uşak reserve division to its two regular divisions. The 1st Provisional Division was a separate formation from the prewar 1st Division.",
    [refs.early],[
      corps("I","First Eastern Army",[2,3],["inf|list|1|1st Provisional Division","inf|list|U|Uşak Redif Division"])
    ],"29 October 1912");
  R("ottoman",1913,"I","I Corps · Second Balkan War","command","corps","Thrace",
    "The July roster paired the 2nd and 28th Divisions with the Fatih Infantry Division. It differs from both the First Eastern Army roster and the March Çatalca line.",[refs.early],[
      corps("I","Thrace",[2,28],["inf|list|F|Fatih Infantry Division"])
    ],"July 1913");
  R("world-war-i",1914,"3","Third Army · Sarıkamış campaign","command","army","Caucasus front",
    "Before Sarıkamış, the three army corps each fielded three infantry divisions. The cavalry brigades are shown separately from the nine divisions.",
    [["Ottoman Third Army · 1914 order of battle","https://en.wikipedia.org/wiki/Third_Army_%28Ottoman_Empire%29"],["1914–1918 Online · Battle of Sarıkamış","https://encyclopedia.1914-1918-online.net/wp-content/uploads/2023/01/ams/958992/pdf/1914-1918-Online-sarkams_battle_of-2021-02-18.pdf#page=1"]],[
      corps("IX","Ahmed Fevzi Pasha",[17,28,29]),corps("X","Hafız Hakkı Pasha",[30,31,32]),corps("XI","Abdülkerim Pasha",[18,33,34]),
      G("Mounted formations",["cav|list|2|2nd Cavalry Brigade","cav|list|V|Van Cavalry Brigade"],"cav")
    ],"December 1914");
  const offensive=["Battle of Dumlupınar · deployment on the Western Front","https://en.wikipedia.org/wiki/Battle_of_Dumlup%C4%B1nar"];
  R("independence",1922,"WF","Western Front · Great Offensive","command","army","Kocatepe and Doğlat",
    "First Army massed eleven divisions in three corps. Second Army also controlled two independent infantry divisions. The Kocaeli Group and Fahrettin Altay’s cavalry corps reported to the front headquarters.",[offensive],[
      corps("I","First Army",[14,15,23,57]),corps("II","First Army",[3,4,7]),corps("IV","First Army",[5,8,11,12]),
      corps("III","Second Army",[41],["inf|reg|P|Porsuk Detachment · regimental strength"]),
      corps("VI","Second Army",[16,17],["cav|list|P|Provisional Cavalry Division"]),
      G("Second Army · independent divisions",["inf|list|1|1st Infantry Division","inf|list|61|61st Infantry Division"]),
      G("Kocaeli Group",["inf|list|18|18th Infantry Division","inf|list|I|Additional infantry","cav|list|C|Additional cavalry"]),
      G("V Cavalry Corps",[1,2,14].map(n=>"cav|list|"+n+"|Cavalry Division "+n),"cav","corps","V")
    ],"August 1922");
  R("independence",1922,"ID","Western Front · infantry division establishment","inf","division","Western Front",
    "An infantry division averaged about 7,500 men. The assault battalion was additional to the nine line battalions. The regimental letters distinguish the three slots in the establishment. Company layouts are illustrative.",[offensive],[
      G("Divisional troops",["inf|bn|A|Assault battalion","art|list|12|Divisional artillery · 12 pieces"]),
      G("Line infantry",["A","B","C"].map(n=>"inf|reg|"+n+"|Infantry regiment "+n+"|Three battalions|3"))
    ],"August 1922");
})();
