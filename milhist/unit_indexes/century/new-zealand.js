"use strict";
(()=>{
  const {R,G}=window.Century;

  R("early",1900,"MR","New Zealand Mounted Rifles · South African War","cav","list","South Africa",
    "The first contingent reached South Africa in 1899. Four more followed in 1900. Local subscriptions helped raise the Third and Fourth Contingents, known as the Rough Riders. The contingents served in separate columns.",
    [["NZ History · South African War contingents","https://nzhistory.govt.nz/war/nz-units-south-africa/the-contingents"],["NZ History · New Zealand units in South Africa","https://nzhistory.govt.nz/war/nz-units-south-africa"]],[
      G("Mounted contingents",[
        "cav|bn|1|1st Contingent · New Zealand Mounted Rifles",
        "cav|bn|2|2nd Contingent · New Zealand Mounted Rifles",
        "cav|bn|3|3rd Contingent · Rough Riders",
        "cav|bn|4|4th Contingent · Rough Riders",
        "cav|bn|5|Fifth Contingent · New Zealand Mounted Rifles"
      ])
    ]);

  R("early",1911,"TF","Territorial Force · District regiments","inf","list","New Zealand · Four military districts",
    "The new Territorial Force grouped twelve mounted rifle regiments and sixteen infantry regiments by district. Each infantry regiment supplied one battalion.",
    [["Manawatū Standard · Territorial units, 18 March 1911","https://paperspast.natlib.govt.nz/newspapers/MS19110318.2.14"],["New Zealand Official Yearbook 1913 · Defence","https://www3.stats.govt.nz/New_Zealand_Official_Yearbooks/1913/NZOYB_1913.html"]],[
      G("Auckland Military District",[
        "cav|bn|3|3rd Mounted Rifles · Auckland",
        "cav|bn|4|4th Mounted Rifles · Waikato",
        "cav|bn|11|11th Mounted Rifles · North Auckland",
        "inf|bn|3|3rd Regiment · Auckland · Countess of Ranfurly’s Own",
        "inf|bn|6|6th Regiment · Hauraki",
        "inf|bn|15|15th Regiment · North Auckland",
        "inf|bn|16|16th Regiment · Waikato"
      ]),
      G("Wellington Military District",[
        "cav|bn|2|2nd Mounted Rifles · Wellington West Coast",
        "cav|bn|6|6th Mounted Rifles · Manawatū",
        "cav|bn|9|9th Mounted Rifles · Wellington East Coast",
        "inf|bn|5|5th Regiment · Wellington Rifles",
        "inf|bn|7|7th Regiment · Wellington West Coast Rifles",
        "inf|bn|9|9th Regiment · Wellington East Coast Rifles",
        "inf|bn|11|11th Regiment · Taranaki Rifles"
      ]),
      G("Canterbury Military District",[
        "cav|bn|1|1st Mounted Rifles · Canterbury Yeomanry Cavalry",
        "cav|bn|8|8th Mounted Rifles · South Canterbury",
        "cav|bn|10|10th Mounted Rifles · Nelson",
        "inf|bn|1|1st Regiment · Canterbury",
        "inf|bn|2|2nd Regiment · South Canterbury",
        "inf|bn|12|12th Regiment · Nelson",
        "inf|bn|13|13th Regiment · North Canterbury"
      ]),
      G("Otago Military District",[
        "cav|bn|5|5th Mounted Rifles · Otago Hussars",
        "cav|bn|7|7th Mounted Rifles · Southland",
        "cav|bn|12|12th Mounted Rifles · Otago",
        "inf|bn|4|4th Regiment · Otago Rifles",
        "inf|bn|8|8th Regiment · Southland Rifles",
        "inf|bn|10|10th Regiment · North Otago Rifles",
        "inf|bn|14|14th Regiment · South Otago Rifles"
      ])
    ],"March 1911");

  R("world-war-i",1915,"NZ","New Zealand contingent · Gallipoli","inf","list","New Zealand and Australian Division · ANZAC",
    "The four infantry battalions recruited by military district. The mounted rifles fought dismounted on the peninsula. The artillery battery assignments follow the opening months of the campaign.",
    [["NZ History · Infantry units","https://nzhistory.govt.nz/page/infantry-units"],["NZ History · Mounted rifles","https://nzhistory.govt.nz/war/new-zealand-mounted-rifles"],["NZ History · Artillery at Anzac","https://nzhistory.govt.nz/media/photo/new-zealand-artillery-anzac"],["NZ History · Field artillery brigades","https://nzhistory.govt.nz/war/new-zealand-artillery"]],[
      G("New Zealand Infantry Brigade",[
        "inf|bn|A|Auckland Infantry Battalion",
        "inf|bn|W|Wellington Infantry Battalion",
        "inf|bn|C|Canterbury Infantry Battalion",
        "inf|bn|O|Otago Infantry Battalion"
      ],"inf","brigade","NZ"),
      G("New Zealand Mounted Rifles Brigade",[
        "cav|bn|A|Auckland Mounted Rifles",
        "cav|bn|W|Wellington Mounted Rifles",
        "cav|bn|C|Canterbury Mounted Rifles"
      ],"cav","brigade","MR"),
      G("1st Field Artillery Brigade",[
        "art|co|1|1st Field Battery",
        "art|co|2|2nd Field Battery",
        "art|co|3|3rd Field Battery",
        "art|co|4|4th Howitzer Battery"
      ],"art","brigade","1")
    ],"April–May 1915");

  R("world-war-i",1915,"NZ","New Zealand Infantry Brigade · Rifle companies","inf","brigade","Gallipoli · New Zealand and Australian Division",
    "The four battalions each drew four companies from their district. Companies retained the numbers and names of their regional units. Wellington’s fourth company took the number 17 and the name Ruahine.",
    [["NZ History · Auckland Infantry Regiment","https://nzhistory.govt.nz/page/auckland-infantry-regiment"],["NZ History · Wellington Infantry Regiment","https://nzhistory.govt.nz/page/wellington-infantry-regiment"],["NZ History · Canterbury Infantry Regiment","https://nzhistory.govt.nz/page/canterbury-infantry-regiment"],["NZ History · Otago Infantry Regiment","https://nzhistory.govt.nz/page/otago-infantry-regiment"]],[
      G("Auckland Battalion",[
        "inf|co|3|3rd Company · Auckland",
        "inf|co|6|6th Company · Hauraki",
        "inf|co|15|15th Company · North Auckland",
        "inf|co|16|16th Company · Waikato"
      ],"inf","bn","A"),
      G("Wellington Battalion",[
        "inf|co|7|7th Company · Wellington West Coast",
        "inf|co|9|9th Company · Hawke’s Bay",
        "inf|co|11|11th Company · Taranaki",
        "inf|co|17|17th Company · Ruahine"
      ],"inf","bn","W"),
      G("Canterbury Battalion",[
        "inf|co|1|1st Company · Canterbury",
        "inf|co|2|2nd Company · South Canterbury",
        "inf|co|12|12th Company · Nelson",
        "inf|co|13|13th Company · North Canterbury and Westland"
      ],"inf","bn","C"),
      G("Otago Battalion",[
        "inf|co|4|4th Company · Otago",
        "inf|co|8|8th Company · Southland",
        "inf|co|10|10th Company · North Otago",
        "inf|co|14|14th Company · South Otago"
      ],"inf","bn","O")
    ]);

  R("world-war-i",1916,"NZ","New Zealand Division","inf","division","Western Front · France",
    "After Gallipoli the original infantry battalions formed the 1st Brigade. Their new sister battalions formed the 2nd Brigade. The Rifle Brigade recruited nationally.",
    [["NZ History · Infantry units","https://nzhistory.govt.nz/page/infantry-units"],["NZ History · New Zealand Rifle Brigade","https://nzhistory.govt.nz/page/new-zealand-rifle-brigade"],["NZ History · Field artillery brigades","https://nzhistory.govt.nz/war/new-zealand-artillery"]],[
      G("1st Infantry Brigade",[
        "inf|bn|1A|1st Battalion · Auckland Infantry Regiment",
        "inf|bn|1W|1st Battalion · Wellington Infantry Regiment",
        "inf|bn|1C|1st Battalion · Canterbury Infantry Regiment",
        "inf|bn|1O|1st Battalion · Otago Infantry Regiment"
      ],"inf","brigade","1"),
      G("2nd Infantry Brigade",[
        "inf|bn|2A|2nd Battalion · Auckland Infantry Regiment",
        "inf|bn|2W|2nd Battalion · Wellington Infantry Regiment",
        "inf|bn|2C|2nd Battalion · Canterbury Infantry Regiment",
        "inf|bn|2O|2nd Battalion · Otago Infantry Regiment"
      ],"inf","brigade","2"),
      G("3rd New Zealand (Rifle) Brigade",[
        "inf|bn|1|1st Battalion · New Zealand Rifle Brigade",
        "inf|bn|2|2nd Battalion · New Zealand Rifle Brigade",
        "inf|bn|3|3rd Battalion · New Zealand Rifle Brigade",
        "inf|bn|4|4th Battalion · New Zealand Rifle Brigade"
      ],"inf","brigade","3")
    ]);

  R("world-war-i",1917,"NZ","New Zealand Division · Messines","inf","division","Belgium · Western Front",
    "Third battalions of the four regional infantry regiments formed the 4th Brigade. The division had four infantry brigades until the fourth disbanded early in 1918.",
    [["NZ History · Infantry units","https://nzhistory.govt.nz/page/infantry-units"],["NZ History · Machine gunners","https://nzhistory.govt.nz/war/specialist-units/machine-gunners"],["NZ History · Engineers","https://nzhistory.govt.nz/war/specialist-units/engineers"],["NZ History · Medical Corps","https://nzhistory.govt.nz/war/medical-units/new-zealand-medical-corps"],["NZ History · Pioneer Battalion","https://nzhistory.govt.nz/war/maori-in-first-world-war/pioneer-battalion"]],[
      G("1st Infantry Brigade",[
        "inf|bn|1A|1st Battalion · Auckland Infantry Regiment",
        "inf|bn|1W|1st Battalion · Wellington Infantry Regiment",
        "inf|bn|2A|2nd Battalion · Auckland Infantry Regiment",
        "inf|bn|2W|2nd Battalion · Wellington Infantry Regiment",
        "mg|co|1|1st New Zealand Machine Gun Company"
      ],"inf","brigade","1"),
      G("2nd Infantry Brigade",[
        "inf|bn|1C|1st Battalion · Canterbury Infantry Regiment",
        "inf|bn|1O|1st Battalion · Otago Infantry Regiment",
        "inf|bn|2C|2nd Battalion · Canterbury Infantry Regiment",
        "inf|bn|2O|2nd Battalion · Otago Infantry Regiment",
        "mg|co|2|2nd New Zealand Machine Gun Company"
      ],"inf","brigade","2"),
      G("3rd New Zealand (Rifle) Brigade",[
        "inf|bn|1|1st Battalion · New Zealand Rifle Brigade",
        "inf|bn|2|2nd Battalion · New Zealand Rifle Brigade",
        "inf|bn|3|3rd Battalion · New Zealand Rifle Brigade",
        "inf|bn|4|4th Battalion · New Zealand Rifle Brigade",
        "mg|co|3|3rd New Zealand Machine Gun Company"
      ],"inf","brigade","3"),
      G("4th Infantry Brigade",[
        "inf|bn|3A|3rd Battalion · Auckland Infantry Regiment",
        "inf|bn|3W|3rd Battalion · Wellington Infantry Regiment",
        "inf|bn|3C|3rd Battalion · Canterbury Infantry Regiment",
        "inf|bn|3O|3rd Battalion · Otago Infantry Regiment",
        "mg|co|4|4th New Zealand Machine Gun Company"
      ],"inf","brigade","4"),
      G("Engineers and pioneers",[
        "pioneer|co|1|1st Field Company · New Zealand Engineers",
        "pioneer|co|2|2nd Field Company · New Zealand Engineers",
        "pioneer|co|3|3rd Field Company · New Zealand Engineers",
        "pioneer|co|4|4th Field Company · New Zealand Engineers",
        "pioneer|bn|P|New Zealand Pioneer Battalion|||4"
      ]),
      G("New Zealand Medical Corps",[
        "medical|co|1|1st New Zealand Field Ambulance",
        "medical|co|2|2nd New Zealand Field Ambulance",
        "medical|co|3|3rd New Zealand Field Ambulance",
        "medical|co|4|4th New Zealand Field Ambulance"
      ])
    ],"June 1917");

  R("world-war-i",1917,"NZ","Mounted forces · Sinai and Palestine","cav","list","Palestine · Egyptian Expeditionary Force",
    "The mounted rifles served in the Anzac Mounted Division. Two New Zealand camel companies served separately in the Imperial Camel Corps.",
    [["NZ History · Sinai and Palestine","https://nzhistory.govt.nz/war/nz-first-world-war-horses/sinai-and-palestine"],["NZ History · Machine gunners","https://nzhistory.govt.nz/war/specialist-units/machine-gunners"],["NZ History · Engineers","https://nzhistory.govt.nz/war/specialist-units/engineers"],["NZ History · Medical Corps","https://nzhistory.govt.nz/war/medical-units/new-zealand-medical-corps"],["NZ History · Imperial Camel Corps","https://nzhistory.govt.nz/war/specialist-units/imperial-camel-corps"]],[
      G("New Zealand Mounted Rifles Brigade",[
        "cav|bn|A|Auckland Mounted Rifles",
        "cav|bn|C|Canterbury Mounted Rifles",
        "cav|bn|W|Wellington Mounted Rifles",
        "mg|co|1|1st New Zealand Machine Gun Squadron",
        "medical|co|FA|New Zealand Mounted Rifles Field Ambulance"
      ],"cav","brigade","NZ"),
      G("Anzac Mounted Division",[
        "pioneer|list|FT|New Zealand Engineers · Field Troop"
      ]),
      G("4th Battalion · Imperial Camel Corps",[
        "cav|co|15|15th New Zealand Camel Company",
        "cav|co|16|16th New Zealand Camel Company"
      ],"cav","bn","4")
    ],"Late 1917");

  R("world-war-i",1918,"NZ","New Zealand Division","inf","division","Western Front · France",
    "The 1st Brigade grouped the North Island battalions and the 2nd grouped the South Island battalions. The 2nd Army Field Artillery Brigade operated separately under British control.",
    [["NZ History · Infantry units","https://nzhistory.govt.nz/page/infantry-units"],["NZ History · New Zealand Rifle Brigade","https://nzhistory.govt.nz/page/new-zealand-rifle-brigade"],["NZ History · Field artillery brigades","https://nzhistory.govt.nz/war/new-zealand-artillery"]],[
      G("1st Infantry Brigade",[
        "inf|bn|1A|1st Battalion · Auckland Infantry Regiment",
        "inf|bn|1W|1st Battalion · Wellington Infantry Regiment",
        "inf|bn|2A|2nd Battalion · Auckland Infantry Regiment",
        "inf|bn|2W|2nd Battalion · Wellington Infantry Regiment"
      ],"inf","brigade","1"),
      G("2nd Infantry Brigade",[
        "inf|bn|1C|1st Battalion · Canterbury Infantry Regiment",
        "inf|bn|1O|1st Battalion · Otago Infantry Regiment",
        "inf|bn|2C|2nd Battalion · Canterbury Infantry Regiment",
        "inf|bn|2O|2nd Battalion · Otago Infantry Regiment"
      ],"inf","brigade","2"),
      G("3rd New Zealand (Rifle) Brigade",[
        "inf|bn|1|1st Battalion · New Zealand Rifle Brigade",
        "inf|bn|2|2nd Battalion · New Zealand Rifle Brigade",
        "inf|bn|3|3rd Battalion · New Zealand Rifle Brigade",
        "inf|bn|4|4th Battalion · New Zealand Rifle Brigade"
      ],"inf","brigade","3"),
      G("1st Field Artillery Brigade",[
        "art|co|1|1st Field Battery",
        "art|co|3|3rd Field Battery",
        "art|co|7|7th Field Battery",
        "art|co|15|15th Howitzer Battery"
      ],"art","brigade","1"),
      G("3rd Field Artillery Brigade",[
        "art|co|11|11th Field Battery",
        "art|co|12|12th Field Battery",
        "art|co|13|13th Field Battery",
        "art|co|4|4th Howitzer Battery"
      ],"art","brigade","3")
    ]);

  R("interwar",1919,"MR","New Zealand Mounted Rifles Brigade · Egypt","cav","brigade","Nile Delta and Cairo",
    ["On 17 March the brigade left Rafah to help British forces suppress the Egyptian uprising. The squadrons appear under their parent regiments, including those detached during the month.",
     "Auckland drew 337 horses at Kantara on 20 March. Its return for 31 March counted 22 officers and 367 other ranks. Those figures cover the whole regiment."],
    ["Auckland","Canterbury","Wellington"].map(name=>["NZ History · "+name+" Mounted Rifles, March 1919","https://nzhistory.govt.nz/war/"+name.toLowerCase()+"-mounted-rifles/1914"]),[
      G("Auckland Mounted Rifles",[
        "cav|co|3|3rd (Auckland) Squadron|Stayed behind when the regiment left Tanta on 28 March.",
        "cav|co|4|4th (Waikato) Squadron",
        "cav|co|11|11th (North Auckland) Squadron"
      ],"cav","reg","A"),
      G("Canterbury Mounted Rifles",[
        "cav|co|1|1st (Canterbury Yeomanry Cavalry) Squadron",
        "cav|co|8|8th (South Canterbury) Squadron|Patrolled villages near Kafr el Sheik on 26 March.",
        "cav|co|10|10th (Nelson) Squadron|Returned to Tanta on 26 March."
      ],"cav","reg","C"),
      G("Wellington Mounted Rifles",[
        "cav|co|2|2nd (Wellington West Coast) Squadron",
        "cav|co|6|6th (Manawatū) Squadron",
        "cav|co|9|9th (Wellington East Coast) Squadron|Major W. R. Foley took the squadron to Cairo on 26 March to join a composite regiment."
      ],"cav","reg","W")
    ],"March 1919");

  const yearbook=y=>["New Zealand Official Yearbook "+y+" · Defence","https://www3.stats.govt.nz/New_Zealand_Official_Yearbooks/"+y+"/NZOYB_"+y+".html"];
  const report=(year,id)=>["New Zealand Parliament · Military forces, "+year+" (H–19)","https://paperspast.natlib.govt.nz/parliamentary/AJHR"+year+"-"+id];
  const districts=["Northern","Central","Southern"];
  const ord=n=>n+({1:"st",2:"nd",3:"rd",21:"st",22:"nd",23:"rd"}[n]||"th");
  const depots=[
    "pioneer|list|E|Field Engineer Depot","signal|list|S|Corps of Signals Depot",
    "train|list|AS|Army Service Corps Depot","medical|list|M|Medical Corps Depot"
  ];
  const support=[
    "pioneer|co|E|Field Company · New Zealand Engineers","signal|list|S|Corps of Signals Depot",
    "train|co|AS|Composite Company · Army Service Corps","medical|co|FA|Field Ambulance · Medical Corps"
  ];
  const otagoMedical="medical|co|OU|Otago University Medical Company · Dunedin";
  const reports1921=[report(1921,"I-II.2.3.2.23"),yearbook("1921-22")];
  const infantrySource=["New Zealand infantry reorganisation, 1921–23","https://hcvv.nl/milweb/New-Zealand/Infantry/changes-1921.html"];
  R("interwar",1921,"TF","Territorial Force · Infantry","inf","list","New Zealand",
    "Seventeen former territorial regiments combined into twelve battalions. The names alongside each battalion show its later regional successor.",
    [...reports1921,infantrySource],[
      G("Auckland Regiment",[
        "inf|bn|1|1st Battalion · Auckland Regiment|1923 successor · Auckland (Countess of Ranfurly’s Own) Regiment",
        "inf|bn|2|2nd Battalion · Auckland Regiment|1923 successor · Hauraki Regiment",
        "inf|bn|3|3rd Battalion · Auckland Regiment|1923 successor · North Auckland Regiment",
        "inf|bn|4|4th Battalion · Auckland Regiment|1923 successor · Waikato Regiment"
      ],"inf","reg","A"),
      G("Wellington Regiment",[
        "inf|bn|1|1st Battalion · Wellington Regiment|1923 successor · Wellington Regiment",
        "inf|bn|2|2nd Battalion · Wellington Regiment|1923 successor · Wellington West Coast Regiment",
        "inf|bn|3|3rd Battalion · Wellington Regiment|1923 successor · Hawke’s Bay Regiment",
        "inf|bn|4|4th Battalion · Wellington Regiment|1923 successor · Taranaki Regiment"
      ],"inf","reg","W"),
      G("Canterbury Regiment",[
        "inf|bn|1|1st Battalion · Canterbury Regiment|1923 successor · Canterbury Regiment",
        "inf|bn|2|2nd Battalion · Canterbury Regiment|1923 successor · Nelson, Marlborough and West Coast Regiment"
      ],"inf","reg","C"),
      G("Otago Regiment",[
        "inf|bn|1|1st Battalion · Otago Regiment|1923 successor · Otago Regiment",
        "inf|bn|2|2nd Battalion · Otago Regiment|1923 successor · Southland Regiment"
      ],"inf","reg","O")
    ]);

  const commands1921=[
    {horse:[[3,"Auckland","Auckland"],[4,"Waikato","Hamilton"],[9,"North Auckland","Whangārei"]],
      batteries:[[1,"Auckland"],[2,"Hamilton"],[3,"Auckland"],[4,"Auckland"],[13,"Auckland"],[18,"Auckland"],[20,"Auckland"]]},
    {horse:[[2,"Wellington West Coast","Hāwera"],[6,"Manawatū","Palmerston North"],[7,"Wellington East Coast","Dannevirke"]],
      batteries:[[5,"Wellington"],[6,"Napier"],[7,"Palmerston North"],[8,"Palmerston North"],[15,"Wellington"],[17,"Lower Hutt"],[19,"Wellington"]]},
    {horse:[[1,"Canterbury","Christchurch"],[5,"Otago","Dunedin"],[8,"Nelson","Blenheim"]],
      batteries:[[9,"Christchurch"],[10,"Christchurch"],[11,"Invercargill"],[12,"Dunedin"],[14,"Dunedin"],[16,"Lyttelton"]]}
  ];
  function battery1921([n,station]){
    const type=n<=12?n%4?"18-pounder":"4.5-inch howitzer":
      n===13||n===15?"Coast artillery":n===16||n===20?"Pack artillery":n===19?"60-pounder":"6-inch howitzer";
    return [n>12&&n!==16&&n!==20?"heavy":"art","co",n,ord(n)+" Battery · "+type,station].join("|");
  }
  R("interwar",1921,"MR","Territorial Force · Mounted rifles, artillery and depots","cav","list","Three regional commands",
    ["The 1921 return names nine mounted regiments and twenty batteries. Each command also had four infantry battalions, shown in the infantry roster for this year.",
     "The yearbook gives seven batteries per command. The Southern Command entry here follows the six batteries individually identified in the parliamentary report. Gun types and stations come from that report. Battery diagrams illustrate the layout."],
    reports1921,commands1921.flatMap(({horse,batteries},i)=>[
      G(districts[i]+" Command · Mounted rifles",horse.map(([n,name,station])=>
        "cav|bn|"+n+"|"+ord(n)+" ("+name+") Mounted Rifles|"+station),"cav"),
      G(districts[i]+" Command · New Zealand Artillery",batteries.map(battery1921),"art"),
      G(districts[i]+" Command · Depots",depots,"train")
    ]));

  R("interwar",1923,"TF","Territorial Force · Infantry","inf","list","New Zealand",
    "The twelve battalions of 1921 became individual territorial regiments. The groups preserve the earlier regimental affiliations for comparison.",
    [yearbook("1921-22"),infantrySource],[
      G("Former Auckland Regiment",[
        "inf|bn|1|Auckland (Countess of Ranfurly’s Own) Regiment",
        "inf|bn|2|Hauraki Regiment",
        "inf|bn|3|North Auckland Regiment",
        "inf|bn|4|Waikato Regiment"
      ],"inf","list","A"),
      G("Former Wellington Regiment",[
        "inf|bn|1|Wellington Regiment",
        "inf|bn|2|Wellington West Coast Regiment",
        "inf|bn|3|Hawke’s Bay Regiment",
        "inf|bn|4|Taranaki Regiment"
      ],"inf","list","W"),
      G("Former Canterbury Regiment",[
        "inf|bn|1|Canterbury Regiment",
        "inf|bn|2|Nelson, Marlborough and West Coast Regiment"
      ],"inf","list","C"),
      G("Former Otago Regiment",[
        "inf|bn|1|Otago Regiment",
        "inf|bn|2|Southland Regiment"
      ],"inf","list","O")
    ]);

  // The yearbooks print a dated strength return alongside the command establishment.
  const commandReturns=[
    [1927,"760 officers and 21,245 other ranks. The four support depots in each command provided the basis for mobilisation."],
    [1931,"971 officers and 3,655 other ranks. The Army now listed field companies, composite supply companies and field ambulances in place of several depots."],
    [1932,"1,020 officers, including 405 on the supernumerary list, plus 6,081 other ranks and 532 bandsmen. The return counted prospective cadet recruits separately."]
  ];
  for(const [year,strength] of commandReturns){
    const early=year===1927;
    R("interwar",year,"TF","Territorial Force · Regional commands","command","list","Northern, Central and Southern Commands",
      "The 31 March return counted "+strength+" The mobilisation plan provided for one division and three mounted rifle brigades.",
      [yearbook(year+1)],districts.map((district,i)=>{
        const batteries=early?7:7-i;
        return G(district+" Command",[
          "cav|list|3|Three mounted rifle regiments","inf|list|4|Four infantry battalions",
          "art|list|"+batteries+"|"+batteries+" artillery batteries",
          ...(early?depots:support),...(!early&&i===2?[otagoMedical]:[])
        ],"command");
      }),"31 March "+year);
  }

  const infantryDistricts=[
    [["A","Auckland (Countess of Ranfurly’s Own)","Auckland"],["H","Hauraki","Paeroa"],["NA","North Auckland","Whangārei"],["W","Waikato","Hamilton"]],
    [["W","Wellington","Wellington"],["WC","Wellington West Coast","Whanganui"],["HB","Hawke’s Bay","Napier"],["T","Taranaki","New Plymouth"]],
    [["C","Canterbury","Christchurch"],["O","Otago","Dunedin"],["S","Southland","Invercargill"],["NW","Nelson, Marlborough and West Coast","Nelson"]]
  ];
  const territorialBattalion=([id,name,station])=>"inf|bn|"+id+"|1st Battalion · "+name+" Regiment|"+station;
  for(const year of [1934,1936]){
    const early=year===1934;
    const date=early?"30 June 1934":"31 March 1936";
    const strength=early?"635 officers and 7,756 other ranks, with another 878 bandsmen":"779 officers and 8,251 other ranks, with another 946 bandsmen";
    const refs=[yearbook(year+1),infantrySource];
    if(!early)refs.push(["League of Nations · Armaments Yearbook, New Zealand, p. 624","https://deriv.nls.uk/dcn23/1952/8738/195287389.23.pdf#page=634"]);
    R("interwar",year,"TF","Territorial Force · Brigades and supporting arms","command","list","New Zealand · Three regional commands",
      ["The Territorial Force reported "+strength+". The commands each supplied one infantry brigade and one mounted rifle brigade.",
       "Each regiment in an infantry brigade had one battalion. The artillery counts follow the command table, including the "+(early?"single medium battery":"two medium batteries")+" in Northern Command."],
      refs,districts.flatMap((district,i)=>[
        G(district+" Command · "+ord(i+1)+" Infantry Brigade",infantryDistricts[i].map(([id,name])=>
          "inf|bn|"+id+"|1st Battalion · "+name+" Regiment"),"inf","brigade",String(i+1)),
        G(district+" Command · "+ord(i+1)+" Mounted Rifles Brigade",["cav|list|3|Three mounted rifle regiments"],"cav","brigade",String(i+1)),
        G(district+" Command · Artillery",[
          i===0?"art|list|4|Four field batteries":"art|list|3|Three field batteries",
          i===1||(!early&&i===0)?"heavy|list|2|Two medium batteries":"heavy|list|1|One medium battery",
          ...(i!==2?["heavy|list|C|Coast battery"]:[]),
          ...(i!==1?[early?"art|list|P|Pack battery":"art|list|L|Light battery"]:[])
        ],"art"),
        G(district+" Command · Supporting arms",[...support,...(i===2?[otagoMedical]:[])],"train")
      ]),date);
  }

  const report1938=report(1938,"I.2.3.2.20");
  const report1939=report(1939,"I.2.3.2.22");
  R("interwar",1937,"TF","Territorial Force · Composite infantry battalions","inf","list","New Zealand · District training organisation",
    ["With about 7,900 Territorials available, the Army grouped nine understrength field battalions into three composite battalions for training. Each contributing regiment kept its identity. The Auckland, Wellington and Canterbury battalions continued to defend the main ports.",
     "The abbreviations identify the regiments supplying rifle companies. In April 1938 the 3rd Composite Battalion’s B Company trained at Dunedin, drawing platoons from Port Chalmers, Oamaru and Central Otago."],
    [report(1937,"I.2.3.2.21"),report1938,["Greymouth Evening Star · District training plan","https://paperspast.natlib.govt.nz/newspapers/GEST19370823.2.33"],
     ["Waikato Regiment · 1st Composite Battalion","https://en.wikipedia.org/wiki/Waikato_Regiment"],
     ["Wellington West Coast Regiment · 2nd Composite Battalion","https://en.wikipedia.org/wiki/Wellington_West_Coast_Regiment"],
     ["Evening Star · B Company, 3rd Composite Battalion, April 1938","https://paperspast.natlib.govt.nz/newspapers/ESD19380426.2.164"]],[
      G("Fortress troops",infantryDistricts.map(d=>"inf|bn|"+d[0][0]+"|"+d[0][1]+" Regiment · Fortress battalion")),
      ...districts.map((district,i)=>G(ord(i+1)+" Composite Battalion · "+district+" District",
        infantryDistricts[i].slice(1).map(([id,name])=>"inf|co|"+id+"|Rifle company · "+name+" Regiment"),"inf","bn",String(i+1)))
    ],"1 September 1937");

  R("interwar",1938,"TF","Territorial Force · Defence and field troops","inf","list","New Zealand · 1937 reorganisation",
    ["On 31 May the active list comprised 745 officers and 6,367 other ranks. The Army counted another 797 bandsmen separately. The peacetime establishment on 1 August allowed for 713 officers and 8,426 other ranks.",
     "The three infantry battalions defending the main ports also formed regimental depots to prepare a second battalion each. The figures for field and medium batteries cover the whole country."],
    [yearbook(1939),report1938],[
      G("Coastal defence",[
        "inf|bn|A|Auckland infantry battalion",
        "inf|bn|W|Wellington infantry battalion",
        "inf|bn|C|Canterbury infantry battalion",
        "heavy|list|2|Two heavy batteries",
        "aa|list|2|Two anti-aircraft gun sections",
        "aa|list|2|Two searchlight sections"
      ]),
      G("Motorised Composite Mounted Rifles Regiment",[
        "recon|co|N|Northern District squadron",
        "recon|co|C|Central District squadron",
        "recon|co|S|Southern District squadron"
      ],"recon","reg","MR"),
      G("Field troops",[
        "inf|list|3|Three composite infantry battalions",
        "cav|list|3|Three composite mounted rifle regiments",
        "art|list|10|Ten field batteries|Seven with 18-pounders and three with 4.5-inch howitzers.",
        "heavy|list|4|Four medium batteries|Three with 6-inch howitzers and one with 60-pounders.",
        "art|list|2|Two mountain batteries|3.7-inch howitzers",
        "pioneer|list|3|Three field companies",
        "signal|list|3|Three signal depots",
        "train|list|3|Three Army Service Corps composite companies",
        "medical|list|3|Three field ambulances"
      ]),
      G("University training",[otagoMedical],"medical")
    ]);

  R("interwar",1938,"3","3rd Composite Mounted Rifles Regiment · Annual camp","cav","reg","Motukarara · Southern Military District",
    ["Lieutenant-Colonel A. J. Nicoll commanded the camp. Canterbury and Otago provided the horse squadrons. Major W. R. Pigou brought the motorised squadron from Blenheim.",
     "Each gun detachment in Troops 2 to 4 had its own vehicle. The chart shows the reported gun counts. The crews and the two Canterbury squadron labels are illustrative."],
    [["Evening Star · Composite regimental camp, 21 March 1938","https://paperspast.natlib.govt.nz/newspapers/ESD19380321.2.4"],report1938],[
      G("Canterbury Yeomanry Cavalry",[
        "cav|co|1|Rifle squadron 1","cav|co|2|Rifle squadron 2","mg|list|MG|Machine gun troop"
      ],"cav"),
      G("Otago Mounted Rifles",[
        "cav|co|O|Rifle squadron","mg|list|MG|Machine gun troop",
        "signal|list|S|Signal troop","recon|list|LC|Light car troop"
      ],"cav"),
      G("Nelson–Marlborough Mounted Rifles · Motorised squadron",[
        "hq|list|1|No. 1 Troop · Headquarters|Light car detachment and two motorcycle light machine gun sections.",
        {kind:"mg",level:"co",short:"MG",title:"Gun troops · Nos. 2, 3 and 4",pieces:10,
          sections:[{profile:"mg",count:4},{profile:"lmg",count:3},{profile:"lmg",count:3}],
          note:"No. 2 Troop had four Vickers guns. Nos. 3 and 4 Troops each had three light machine guns. No. 1 Troop is separate."}
      ],"recon","co","NM")
    ],"1 April 1938");

  // The field-force expansion specified four guns per battery, up from two.
  const fieldTypes=[
    ["art","18","18-pounder field battery",7],["art","4.5","4.5-inch howitzer battery",3],
    ["heavy","6","6-inch howitzer battery",3],["heavy","60","60-pounder medium battery",1],
    ["art","3.7","3.7-inch mountain howitzer battery",2]
  ];
  R("interwar",1938,"NZ","Field artillery · Battery establishments","art","list","New Zealand · Territorial Force",
    "The 1938 establishment covered sixteen batteries. Each diagram illustrates one two-gun battery of the indicated type. In 1939 the Army ordered a move to four guns per battery.",
    [yearbook(1939),report1939],[G("Field force · One example per gun type",fieldTypes.map(([kind,short,title,count])=>({
      kind,level:"co",short,title,pieces:2,note:count+(count===1?" battery":" batteries")+" in the field force. Two guns per battery."
    })),"art")],"1 August 1938");

  const nafziger=["Nafziger Collection · The New Zealand Army, September 1939 to March 1941","https://www.generalstaff.org/NAF/Pt_I_1939-1940/939bibf.pdf"];
  const arms=[
    ["cav","MR","Mounted rifles",156,2005],["art","A","Artillery",121,1863],["pioneer","E","Engineers",16,342],
    ["signal","S","Signals",21,268],["inf","I","Infantry",305,4426],["train","AS","Army Service Corps",20,308],
    ["medical","M","Medical Corps",107,374],["medical","V","Veterinary Corps",15,0],["medical","D","Dental Corps",12,0],
    ["hq","L","Army Legal Department",5,0]
  ];
  R("world-war-ii",1939,"TF","Territorial Force · Active strength by arm","command","list","New Zealand · Before mobilisation",
    ["The active list counted 778 officers and 9,586 other ranks, up from 7,112 all ranks a year earlier. The Army counted the Nursing Service and 647 bandsmen separately.",
     "The Regular Force had 593 personnel, including 15 officer cadets. Its figures are separate from the Territorial Force return."],
    [report1939],[G("Active list · 10,364 all ranks",arms.map(([kind,id,title,o,r])=>
      [kind,"list",id,title+" · "+(o+r).toLocaleString("en"),o+" officers"+(r?" and "+r.toLocaleString("en")+" other ranks":"")].join("|"))),
      G("Separate return",["medical|list|NS|New Zealand Army Nursing Service · 35"])
    ],"31 May 1939");

  R("world-war-ii",1939,"SC","New Zealand Scottish Regiment","inf","reg","Auckland, Wellington, Christchurch and Dunedin",
    "The regiment raised a company in each of the four main centres early in 1939. The Army reported that all four had recruited to full strength. The established strength of 135 per company gives 540 across the four companies.",
    [report1939,nafziger,["New Zealand Scottish Regiment · Company establishment","https://en.wikipedia.org/wiki/New_Zealand_Scottish_Regiment"]],[
      G("1st Battalion · Companies by recruiting centre",[["A","Auckland"],["W","Wellington"],["C","Christchurch"],["D","Dunedin"]].map(([short,city])=>({
        kind:"inf",level:"co",short,title:city+" company",roll:[["Company establishment · all ranks",135,"rifle"]],companyRoll:true,
        note:"The marker identifies the recruiting centre. Each figure represents one authorised position."
      })),"inf","bn","1")
    ],"1939");

  const districtForces=[
    {
      hq:"Auckland",group:"Narrow Neck",fort:"Devonport",coast:13,aa:18,
      cadres:["Field artillery · Narrow Neck","Coast artillery · Devonport","Anti-aircraft artillery · Narrow Neck"],
      depot:"Auckland",mounted:[["AE","Auckland (East Coast) Mounted Rifles","Paeroa"],["W","Waikato Mounted Rifles","Hamilton"],["NA","North Auckland Mounted Rifles","Whangārei"]],
      batteries:[[1,"Field","Auckland"],[3,"Field","Auckland"],[4,"Field","Auckland"],[21,"Field","Onehunga"],[20,"Light","Auckland"],[2,"Medium","Hamilton"]]
    },
    {
      hq:"Wellington",group:"Fort Dorset",fort:"Fort Dorset",coast:15,aa:22,
      cadres:["Field artillery · Fort Dorset","Coast artillery · Fort Dorset","Field artillery · Palmerston North"],
      depot:"Trentham",mounted:[["QA","Queen Alexandra’s Mounted Rifles","Hāwera"],["M","Manawatū Mounted Rifles","Palmerston North"],["WE","Wellington East Coast Mounted Rifles","Gisborne"]],
      batteries:[[5,"Field","Wellington"],[6,"Field","Napier"],[7,"Field","Palmerston North"],[17,"Medium","Petone"],[19,"Medium","Wellington"]]
    },
    {
      hq:"Christchurch",group:"Dunedin",fort:"Christchurch",coast:23,
      cadres:["Field and light artillery · Christchurch","Field artillery · Dunedin"],
      depot:"Burnham",mounted:[["CY","Canterbury Yeomanry Cavalry","Christchurch"],["O","Otago Mounted Rifles","Dunedin"],["NM","Nelson–Marlborough Mounted Rifles","Blenheim"]],
      batteries:[[9,"Field","Christchurch"],[10,"Field","Christchurch"],[12,"Field","Dunedin"],[14,"Medium","Dunedin"],[16,"Light","Christchurch"]]
    }
  ];
  districtForces.forEach(({hq,group,fort,coast,aa,cadres,depot,mounted,batteries},i)=>{
    const n=i+1,district=districts[i],brigade=ord(n),infantry=infantryDistricts[i];
    const notes=["The district kept its fortress battalion separate from the field brigades. The Army planned to expand field-force batteries from two guns to four. The charts show the four-gun establishment. Actual issues could vary."];
    if(n===2)notes.push("Nafziger lists the 7th and 8th Batteries at Palmerston North. The Army’s 1939 report records their merger and the return of the 6th Battery to Napier. The roster follows that report and includes the new ambulance section at Napier.");
    R("world-war-ii",1939,String(n),district+" Military District · Home forces","command","list",hq+" · New Zealand",
      notes,[nafziger,report1939],[
        G("Regular Force · Artillery cadres and ordnance",[
          ...cadres.map(title=>"art|list|RA|"+title),"train|list|OD|Ordnance depot · "+depot
        ],"art"),
        G("Fortress troops",[
          territorialBattalion(infantry[0]),"heavy|list|"+coast+"|"+ord(coast)+" Heavy Battery · "+fort,
          ...(aa?["aa|list|"+aa+"|"+ord(aa)+" Anti-Aircraft Battery · "+fort,"aa|list|"+n+"|"+brigade+" Searchlight Company · "+fort]:[])
        ]),
        G(brigade+" Mounted Rifles Brigade",mounted.map(([id,name,town])=>"cav|list|"+id+"|"+name+"|"+town),"cav","brigade",String(n)),
        G(brigade+" Infantry Brigade",infantry.slice(1).map(territorialBattalion),"inf","brigade",String(n)),
        G(brigade+" Artillery Brigade Group · "+group,batteries.map(([num,type,station])=>({
          kind:type==="Medium"?"heavy":"art",level:"co",short:String(num),pieces:4,
          title:num===7?"Combined field battery · Former 7th and 8th":ord(num)+" "+type+" Battery",note:station+" · Four-gun establishment"
        })),"art","brigade",String(n)),
        G("District support",[
          "pioneer|co|"+n+"|"+brigade+" Field Company · New Zealand Engineers|"+hq,
          "signal|list|S|"+district+" Depot · Corps of Signals|"+hq,
          "train|co|"+n+"|"+brigade+" Composite Company · Army Service Corps|"+hq,
          "medical|co|"+n+"|"+brigade+" Field Ambulance|"+hq+(n===2?" · Detached section at Napier":""),
          ...(n===3?[otagoMedical]:[])
        ],"train")
      ],"3 September 1939");
  });

  const toGreece=page=>["New Zealand official history · To Greece, mobilisation tables","https://www.22battalion.org.nz/publications/histories/greece.pdf#page="+page];
  const echelon="2nd New Zealand Expeditionary Force · Mobilisation camps";
  const fieldCompany=n=>"pioneer|co|"+n+"|"+ord(n)+" Field Company · New Zealand Engineers";
  const antiTank=n=>"at|co|"+n+"|"+ord(n)+" Anti-Tank Company";
  const antiBattery=n=>"at|co|"+n+"|"+ord(n)+" Battery · 7th Anti-Tank Regiment";
  const battalion=n=>"inf|bn|"+n+"|"+ord(n)+" Infantry Battalion";
  const maori="inf|bn|28|28th (Māori) Battalion";
  R("world-war-ii",1939,"1","2 NZEF · First Echelon","inf","list",echelon,
    "The main drafts arrived on 3 October. The 18th Battalion moved to Papakura on 7 November. Detachments of the 4th Reserve Motor Transport Company trained at three camps.",
    [toGreece(37),nafziger],[
      G("Papakura",[
        battalion(18),"train|co|A|Divisional Ammunition Company","train|list|4|4th Reserve Motor Transport Company · Detachment"
      ]),
      G("Ngāruawāhia",[
        "recon|co|A|A Squadron · Divisional Cavalry","recon|co|B|B Squadron · Divisional Cavalry",
        "art|bn|4|4th Field Regiment|9th Light Aid Detachment attached",
        "pioneer|co|5|5th Field Park Company|10th Light Aid Detachment attached",fieldCompany(6),
        "hq|list|HQ|Divisional artillery and engineer headquarters · Advance parties",
        "support|list|13|13th Light Aid Detachment · Divisional Cavalry"
      ]),
      G("Trentham",[
        "hq|list|HQ|Divisional headquarters · Advance party","hq|list|4|4th Infantry Brigade headquarters|11th Light Aid Detachment attached",
        battalion(19),"signal|list|S|Divisional Signals|14th Light Aid Detachment attached",
        "hq|list|I|Divisional Intelligence Section","hq|list|E|Divisional Employment Platoon",
        "train|list|P|Divisional Petrol Company · Detachment","train|list|4|4th Reserve Motor Transport Company · Detachment",
        "hq|list|MP|Divisional Provost Company · Detachment","hq|list|B|Base depot, pay office and postal parties"
      ]),
      G("Burnham",[
        battalion(20),"mg|bn|27|27th Machine Gun Battalion|12th Light Aid Detachment attached",
        "train|list|SC|Divisional Supply Column · Detachment","train|list|4|4th Reserve Motor Transport Company · Detachment",
        "medical|co|4|4th Field Ambulance","medical|list|4|4th Field Hygiene Section"
      ])
    ],"October–November 1939");
  R("world-war-ii",1940,"2","2 NZEF · Second Echelon","inf","list",echelon,
    "The main drafts assembled on 12 January. Brigadier James Hargest commanded the 5th Infantry Brigade. Two anti-tank companies trained alongside brigade headquarters at Trentham.",
    [toGreece(70),nafziger],[
      G("Papakura",[
        "recon|co|C|C Squadron · Divisional Cavalry",battalion(21),fieldCompany(7),
        "pioneer|co|11|11th Forestry Company","train|list|A|Divisional Ammunition Company · Detachment",
        "hq|list|E|Engineer headquarters · Advance party"
      ]),
      G("Ngāruawāhia",[
        "art|bn|5|5th Field Regiment|16th Light Aid Detachment attached",
        "hq|list|7|7th Anti-Tank Regiment headquarters|15th Light Aid Detachment attached",
        antiBattery(31),antiBattery(32),"hq|list|A|Artillery headquarters · Advance party"
      ]),
      G("Palmerston North",[maori]),
      G("Trentham",[
        "hq|list|5|5th Infantry Brigade headquarters|17th Light Aid Detachment attached",battalion(22),antiTank(4),antiTank(5),
        "signal|list|S|Divisional Signals · Detachment","train|list|P|Divisional Petrol Company · Detachment",
        "hq|list|MP|Divisional Provost Company · Detachment","medical|list|1|1st General Hospital","medical|list|1|1st Convalescent Depot"
      ]),
      G("Burnham",[
        battalion(23),"hq|list|R|Railway Construction and Maintenance Group headquarters",
        "pioneer|co|9|9th Railway Survey Company","pioneer|co|10|10th Railway Construction Company"
      ])
    ],"12 January 1940");
  R("world-war-ii",1940,"3","2 NZEF · Third Echelon","inf","list",echelon,
    "The main drafts formed the 6th Infantry Brigade and its supporting units. The official camp returns list 3,531 reinforcements separately. The Burnham count follows the official history, which records 1,167 against 1,162 in the Nafziger table.",
    [toGreece(98),nafziger],[
      G("Papakura",[
        battalion(24),"art|bn|6|6th Field Regiment|18th Light Aid Detachment attached",antiBattery(33),
        "hq|list|B|Overseas base and pay office parties","inf|list|R|Reinforcements · 1,136 all ranks"
      ]),
      G("Trentham",[
        "hq|list|6|6th Infantry Brigade headquarters · Detachment|19th Light Aid Detachment attached",
        battalion(25),fieldCompany(8),antiTank(6),"signal|list|S|Divisional Signals · Detachment",
        "hq|list|MP|Divisional Provost Company","medical|list|2|2nd General Hospital",
        "hq|list|B|Base depot, overseas base, pay and postal parties","inf|list|R|Reinforcements · 1,228 all ranks"
      ]),
      G("Burnham",[
        battalion(26),"train|list|C|C Section · Divisional Ammunition Company","train|list|P|Divisional Petrol Company · Detachment",
        "train|list|SC|Divisional Supply Column · Detachment","medical|co|6|6th Field Ambulance",
        "hq|list|B|Overseas base and pay office parties","inf|list|R|Reinforcements · 1,167 all ranks"
      ])
    ],"15–17 May 1940");
  R("world-war-ii",1940,"UK","2 NZEF · Defence of Britain","inf","list","United Kingdom · Second Echelon",
    ["The Second Echelon landed in Scotland on 16 June. By 6 July the force had formed three groups. Gunners without guns served as infantry while the 5th Field Regiment kept a single battery.",
     "The two anti-tank companies used armoured Bedford trucks with Bren guns and anti-tank rifles. The borrowed British motor coaches carried troops."],
    [toGreece(85),nafziger,["NZ History · The invasion threat","https://nzhistory.govt.nz/war/battle-of-britain/invasion-threat"]],[
      G("Force headquarters and support",[
        "hq|list|HQ|2 NZEF (UK) headquarters",fieldCompany(7),
        "art|list|5|5th Field Regiment · One battery|18-pounder guns and 4.5-inch howitzers",
        "train|list|8|8th Motor Coach Company · British Royal Army Service Corps",
        "train|list|9|9th Motor Coach Company · British Royal Army Service Corps"
      ]),
      G("Covering Force · Brigadier Miles",[
        "recon|list|C|C Squadron · Divisional Cavalry|Six light tanks and six Bren carriers",
        "mg|co|MG|Machine gun company · 5th Field Regiment",
        "inf|list|AT|Infantry battalion · Personnel of two batteries of the 7th Anti-Tank Regiment"
      ]),
      G("Mixed Brigade · Brigadier Barrowclough",[
        maori,"inf|bn|29|29th (Composite) Battalion|Formed from infantry reinforcements",
        "at|list|4|4th Anti-Tank Company · Armoured trucks"
      ],"inf","brigade","M"),
      G("5th Infantry Brigade · Brigadier Hargest",[
        battalion(21),battalion(22),battalion(23),"at|list|5|5th Anti-Tank Company · Armoured trucks"
      ],"inf","brigade","5")
    ],"6 July 1940");

  R("world-war-ii",1941,"NZ","New Zealand Division · Assembly in Egypt","inf","division","Egypt · Before deployment to Greece",
    "The division concentrated in Egypt in March. Each infantry brigade had machine guns from the 27th Battalion, a field regiment, an anti-tank battery and engineers. The troop list shows the parent units separately from their detachments.",
    [["British Military History · New Zealand Division, 1939–42","https://www.britishmilitaryhistory.co.uk/wp-content/uploads/sites/124/2023/12/2-New-Zealand-Division-1939-1942.pdf#page=11"]],[
      G("4th Infantry Brigade",[
        "inf|bn|18|18th Battalion",
        "inf|bn|19|19th Battalion",
        "inf|bn|20|20th Battalion",
        "mg|co|2|No. 2 Company · 27th Machine Gun Battalion",
        "art|bn|4|4th Field Regiment",
        "at|co|34|34th Anti-Tank Battery",
        "pioneer|co|6|6th Field Company · New Zealand Engineers"
      ],"inf","brigade","4"),
      G("5th Infantry Brigade",[
        "inf|bn|21|21st Battalion",
        "inf|bn|22|22nd Battalion",
        "inf|bn|23|23rd Battalion",
        "inf|bn|28|28th (Māori) Battalion",
        "mg|co|3|No. 3 Company · 27th Machine Gun Battalion",
        "art|bn|5|5th Field Regiment",
        "at|co|32|32nd Anti-Tank Battery",
        "pioneer|co|7|7th Field Company · New Zealand Engineers"
      ],"inf","brigade","5"),
      G("6th Infantry Brigade",[
        "inf|bn|24|24th Battalion",
        "inf|bn|25|25th Battalion",
        "inf|bn|26|26th Battalion",
        "mg|co|1|No. 1 Company · 27th Machine Gun Battalion",
        "art|bn|6|6th Field Regiment",
        "at|co|33|33rd Anti-Tank Battery",
        "pioneer|co|19|19th Army Troops Company · New Zealand Engineers"
      ],"inf","brigade","6"),
      G("Divisional troops",[
        "recon|bn|DC|Divisional Cavalry Regiment",
        "mg|list|27|27th Machine Gun Battalion|Companies attached to brigades",
        "at|list|7|7th Anti-Tank Regiment|Batteries attached to brigades",
        "pioneer|co|5|5th Field Park Company",
        "signal|list|2|2nd New Zealand Divisional Signals",
        "medical|list|4|4th Field Hygiene Section",
        "medical|co|4|4th Field Ambulance",
        "medical|co|5|5th Field Ambulance",
        "medical|co|6|6th Field Ambulance",
        "hq|list|MP|Divisional Provost Company",
        "train|list|P|Divisional Postal Unit"
      ]),
      G("New Zealand Army Service Corps",[
        "train|co|A|Ammunition Company",
        "train|co|P|Petrol Company",
        "train|co|S|Supply Company"
      ])
    ],"March 1941");

  R("world-war-ii",1941,"2","2nd New Zealand Division · Crete","inf","division","Maleme sector · Crete",
    "After the evacuation from Greece, the New Zealanders held the approaches to Maleme. The improvised 10th Brigade included the Divisional Cavalry, a composite battalion and two Greek infantry regiments.",
    [["British Military History · New Zealand Division in Crete","https://www.britishmilitaryhistory.co.uk/wp-content/uploads/sites/124/2020/09/2-New-Zealand-Division-Crete.pdf#page=1"],["NZ History · Battle for Crete","https://nzhistory.govt.nz/war/the-battle-for-crete/the-battle-day-1-3"]],[
      G("4th Infantry Brigade",[
        "inf|bn|18|18th Battalion",
        "inf|bn|19|19th Battalion",
        "inf|bn|20|20th Battalion",
        "mg|list|27|27th Machine Gun Battalion|One platoon"
      ],"inf","brigade","4"),
      G("5th Infantry Brigade",[
        "inf|bn|21|21st Battalion",
        "inf|bn|22|22nd Battalion",
        "inf|bn|23|23rd Battalion",
        "inf|bn|28|28th (Māori) Battalion",
        "mg|list|27|27th Machine Gun Battalion|Two platoons",
        "pioneer|co|7|7th Field Company · New Zealand Engineers",
        "pioneer|co|19|19th Army Troops Company · New Zealand Engineers",
        "inf|list|1|1st Greek Regiment"
      ],"inf","brigade","5"),
      G("10th Infantry Brigade",[
        "inf|bn|DC|Divisional Cavalry Regiment|Fighting dismounted",
        "inf|bn|C|Composite Infantry Battalion",
        "mg|list|27|27th Machine Gun Battalion|One platoon",
        "inf|list|6|6th Greek Infantry Regiment",
        "inf|list|8|8th Greek Infantry Regiment"
      ],"inf","brigade","10"),
      G("Divisional troops",[
        "art|bn|5|5th Field Regiment",
        "pioneer|co|5|5th Field Park Company",
        "signal|list|2|2nd New Zealand Divisional Signals",
        "medical|list|4|4th Field Hygiene Section",
        "medical|co|5|5th Field Ambulance",
        "medical|co|6|6th Field Ambulance",
        "train|list|D|Detail Issue Depot",
        "medical|list|7|7th British General Hospital"
      ])
    ],"20 May 1941");

  R("world-war-ii",1941,"28","28th (Māori) Battalion · Recruiting areas","inf","bn","5th New Zealand Infantry Brigade",
    "Each rifle company drew recruits from a particular region. Headquarters Company drew men from across the country. The Māori Battalion history records three platoons per rifle company and three sections per platoon.",
    [["28 Māori Battalion · Company boundaries","https://28maoribattalion.org.nz/photo/map-showing-battalion-company-boundaries"],["28 Māori Battalion · Battalion organisation","https://28maoribattalion.org.nz/story-of-the-28th/about-the-28th?page=0"],["British Military History · New Zealand Division in Crete","https://www.britishmilitaryhistory.co.uk/wp-content/uploads/sites/124/2020/09/2-New-Zealand-Division-Crete.pdf#page=1"]],[
      G("Headquarters and rifle companies",[
        "hq|list|HQ|Headquarters Company · Odds and Sods|All regions",
        "inf|co|A|A Company · Gum Diggers|Ngāpuhi, Ngāti Whātua and other northern iwi",
        "inf|co|B|B Company · Penny Divers|Te Arawa and Mataatua",
        "inf|co|C|C Company · Cowboys|Tairāwhiti and the East Coast",
        "inf|co|D|D Company · Ngāti Walkabout|South Island and remaining North Island districts"
      ])
    ]);

  R("world-war-ii",1943,"3","3rd New Zealand Division","inf","division","Solomon Islands",
    "The 14th Brigade Group fought on Vella Lavella. The 8th Brigade Group subsequently landed on the Treasury Islands. The attachments reflect those operations.",
    [["New Zealand in the Pacific War · 3rd Division","https://www.theanzacs.co.nz/pacific/third-division"],["3rd New Zealand Division · Pacific operations","https://en.wikipedia.org/wiki/3rd_Division_%28New_Zealand%29"]],[
      G("14th Brigade Group · Vella Lavella",[
        "inf|bn|30|30th Battalion",
        "inf|bn|35|35th Battalion",
        "inf|bn|37|37th Battalion",
        "art|bn|17|17th Field Regiment",
        "aa|co|207|207th Light Anti-Aircraft Battery",
        "at|co|53|53rd Anti-Tank Battery",
        "pioneer|co|20|20th Field Company"
      ],"inf","brigade","14"),
      G("8th Brigade Group · Treasury Islands",[
        "inf|bn|29|29th Battalion",
        "inf|bn|34|34th Battalion",
        "inf|bn|36|36th Battalion",
        "art|bn|38|38th Field Regiment",
        "aa|bn|29|29th Light Anti-Aircraft Regiment",
        "at|co|54|54th Anti-Tank Battery",
        "pioneer|co|23|23rd Field Company"
      ],"inf","brigade","8")
    ],"September–November 1943");

  R("world-war-ii",1944,"2","2nd New Zealand Division · Cassino","inf","division","New Zealand Corps · Italy",
    "Three former infantry battalions had converted to armour. The 22nd Battalion supplied motor infantry to the 4th Armoured Brigade.",
    [["British Military History · 2nd New Zealand Division, 1943–45","https://www.britishmilitaryhistory.co.uk/wp-content/uploads/sites/124/2020/06/2-New-Zealand-Division-1944-45.pdf#page=5"],["Steven Thomas · 2 New Zealand Division rosters","https://balagan.info/order-of-battle-of-2-new-zealand-division"],["Monte Cassino · February 1944 order of battle","https://en.wikipedia.org/wiki/Second_Battle_of_Monte_Cassino_order_of_battle_February_1944"]],[
      G("4th Armoured Brigade",[
        "armor|bn|18|18th Armoured Regiment",
        "armor|bn|19|19th Armoured Regiment",
        "armor|bn|20|20th Armoured Regiment",
        "motor|bn|22|22nd Motor Battalion"
      ],"armor","brigade","4"),
      G("5th Infantry Brigade",[
        "inf|bn|21|21st Battalion",
        "inf|bn|23|23rd Battalion",
        "inf|bn|28|28th (Māori) Battalion"
      ],"inf","brigade","5"),
      G("6th Infantry Brigade",[
        "inf|bn|24|24th Battalion",
        "inf|bn|25|25th Battalion",
        "inf|bn|26|26th Battalion"
      ],"inf","brigade","6"),
      G("Cavalry and machine guns",[
        "recon|bn|DC|Divisional Cavalry Regiment",
        "mg|bn|27|27th Machine Gun Battalion"
      ]),
      G("Artillery and engineers",[
        "art|bn|4|4th Field Regiment",
        "art|bn|5|5th Field Regiment",
        "art|bn|6|6th Field Regiment",
        "at|bn|7|7th Anti-Tank Regiment",
        "aa|bn|14|14th Light Anti-Aircraft Regiment",
        "pioneer|co|6|6th Field Company",
        "pioneer|co|7|7th Field Company",
        "pioneer|co|8|8th Field Company"
      ])
    ],"February 1944");

  R("world-war-ii",1945,"2","2nd New Zealand Division · Final offensive","inf","division","Eighth Army · Italy",
    "The new 9th Brigade took the 22nd Battalion from the armoured brigade. The 27th Machine Gun Battalion and Divisional Cavalry also converted to infantry.",
    [["British Military History · 2nd New Zealand Division, 1943–45","https://www.britishmilitaryhistory.co.uk/wp-content/uploads/sites/124/2020/06/2-New-Zealand-Division-1944-45.pdf#page=5"],["Steven Thomas · 2 New Zealand Division rosters","https://balagan.info/order-of-battle-of-2-new-zealand-division"]],[
      G("4th Armoured Brigade",[
        "armor|bn|18|18th Armoured Regiment",
        "armor|bn|19|19th Armoured Regiment",
        "armor|bn|20|20th Armoured Regiment"
      ],"armor","brigade","4"),
      G("5th Infantry Brigade",[
        "inf|bn|21|21st Battalion",
        "inf|bn|23|23rd Battalion",
        "inf|bn|28|28th (Māori) Battalion"
      ],"inf","brigade","5"),
      G("6th Infantry Brigade",[
        "inf|bn|24|24th Battalion",
        "inf|bn|25|25th Battalion",
        "inf|bn|26|26th Battalion"
      ],"inf","brigade","6"),
      G("9th Infantry Brigade",[
        "inf|bn|22|22nd Battalion",
        "inf|bn|27|27th Battalion",
        "inf|bn|DC|Divisional Cavalry Battalion"
      ],"inf","brigade","9"),
      G("Artillery and engineers",[
        "art|bn|4|4th Field Regiment",
        "art|bn|5|5th Field Regiment",
        "art|bn|6|6th Field Regiment",
        "at|bn|7|7th Anti-Tank Regiment",
        "pioneer|co|6|6th Field Company",
        "pioneer|co|7|7th Field Company",
        "pioneer|co|8|8th Field Company"
      ])
    ],"April 1945");

  R("cold-war",1951,"K","Kayforce · Korean War","art","list","Imjin River · 28th British Commonwealth Infantry Brigade",
    "The 16th Field Regiment supported the brigade in Operation Commando. The New Zealand service corps company joined the Commonwealth Division on 15 October.",
    [["NZ History · Kayforce in Korea","https://nzhistory.govt.nz/war/korean-war/fifth-phase-offensive"],["NZ History · The Commonwealth Division","https://nzhistory.govt.nz/war/korean-war/the-commonwealth-division"]],[
      G("Royal New Zealand Artillery",[
        "art|bn|16|16th Field Regiment"
      ]),
      G("Commonwealth Division",[
        "train|co|10|10th Company · Royal New Zealand Army Service Corps"
      ])
    ],"October 1951");

  R("cold-war",1964,"NZ","Royal New Zealand Infantry Regiment","inf","reg","New Zealand · Infantry reorganisation",
    "The army brought its regular and territorial infantry battalions into a single regiment. The regional names preserve the identities of the former territorial regiments.",
    [["Royal New Zealand Infantry Regiment · Battalion history","https://en.wikipedia.org/wiki/Royal_New_Zealand_Infantry_Regiment"]],[
      G("Regular Force",[
        "inf|bn|1|1st Battalion · Royal New Zealand Infantry Regiment"
      ]),
      G("Territorial Force",[
        "inf|bn|2|2nd Battalion · Canterbury, Nelson, Marlborough and West Coast",
        "inf|bn|3|3rd Battalion · Auckland (Countess of Ranfurly’s Own) and Northland",
        "inf|bn|4|4th Battalion · Otago and Southland",
        "inf|bn|5|5th Battalion · Wellington West Coast and Taranaki",
        "inf|bn|6|6th Battalion · Hauraki",
        "inf|bn|7|7th Battalion · Wellington (City of Wellington’s Own) and Hawke’s Bay"
      ])
    ],"1 April 1964");

  R("cold-war",1968,"NZ","New Zealand forces · Vietnam","inf","list","Phước Tuy · South Vietnam",
    "The two infantry companies served with Australian battalions. The artillery battery supported the Australian task force.",
    [["NZ History · New Zealand and the Vietnam War","https://nzhistory.govt.nz/war/vietnam-war"],["NZ History · Vietnam deployment map","https://nzhistory.govt.nz/media/photo/vietnam-war-map"],["VietnamWar.govt.nz · Deployment timeline","https://vietnamwar.govt.nz/resources/timeline"]],[
      G("2RAR/NZ (ANZAC) Battalion · New Zealand companies",[
        "inf|co|V2|Victor 2 Company",
        "inf|co|W|Whiskey Company"
      ]),
      G("Royal New Zealand Artillery",[
        "art|co|161|161 Battery"
      ]),
      G("Bồng Sơn",[
        "medical|list|MED|New Zealand Services Medical Team"
      ])
    ],"March 1968");

  R("cold-war",1988,"NZ","New Zealand Army · Regular and territorial forces","inf","army","New Zealand and Singapore",
    "The 1st Battalion served at Dieppe Barracks in Singapore until 1989. The 2nd/1st Battalion formed at Burnham in 1973. The yearbook lists support units by arm and gives their totals.",
    [["Royal New Zealand Infantry Regiment · Battalion history","https://en.wikipedia.org/wiki/Royal_New_Zealand_Infantry_Regiment"],["New Zealand Official Yearbook 1988–89 · Defence","https://www3.stats.govt.nz/New_Zealand_Official_Yearbooks/1988-89/NZOYB_1988-89.html"],["NZ History · New Zealand base in Singapore","https://nzhistory.govt.nz/media/photo/new-zealand-military-base-singapore"]],[
      G("Regular Force",[
        "inf|bn|1|1st Battalion RNZIR · Singapore",
        "inf|bn|2/1|2nd/1st Battalion RNZIR · Burnham",
        "recon|co|AR|Armoured reconnaissance squadron",
        "art|co|FA|Field artillery battery"
      ]),
      G("Territorial Force · Royal New Zealand Infantry Regiment",[
        "inf|bn|2|2nd Battalion · Canterbury, Nelson, Marlborough and West Coast",
        "inf|bn|3|3rd Battalion · Auckland (Countess of Ranfurly’s Own) and Northland",
        "inf|bn|4|4th Battalion · Otago and Southland",
        "inf|bn|5|5th Battalion · Wellington West Coast and Taranaki",
        "inf|bn|6|6th Battalion · Hauraki",
        "inf|bn|7|7th Battalion · Wellington (City of Wellington’s Own) and Hawke’s Bay"
      ]),
      G("Territorial and composite formations",[
        "art|list|2|Artillery regiments · 2",
        "armor|list|3|Armoured squadrons · 3",
        "pioneer|list|4|Engineer squadrons · 4",
        "signal|list|4|Signals squadrons · 4",
        "recon|list|1|Special Air Service group · 1",
        "train|list|3|Transport squadrons · 3",
        "train|list|5|Composite transport squadrons · 5",
        "train|list|4|Field workshops · 4",
        "train|list|1|Base workshop · 1",
        "train|list|3|Supply companies · 3",
        "train|list|1|Base supply battalion · 1",
        "medical|list|2|Medical battalions · 2",
        "medical|list|1|Field hospital · 1"
      ])
    ]);

  R("post-cold-war",1994,"NZ","Kiwi Company · UNPROFOR","inf","co","Šantići near Vitez · Bosnia and Herzegovina",
    "The New Zealand Army sent a reinforced infantry company of about 250 personnel to central Bosnia. It operated under a British battalion in the United Nations Protection Force.",
    [["Massey University · New Zealand military deployments in Bosnia","https://mro.massey.ac.nz/server/api/core/bitstreams/3a0280cf-7b8b-4821-a8af-00da2e78f947/content#page=186"],["UK Parliament · Bosnia, research paper 95/69","https://researchbriefings.files.parliament.uk/documents/RP95-69/RP95-69.pdf#page=21"]],[
      G("BRITBAT 1 · New Zealand contingent",[
        "inf|co|KI|Kiwi Company I · Reinforced infantry"
      ])
    ],"September 1994");

  R("post-cold-war",1999,"NZ","New Zealand battalion group · INTERFET","inf","bn","Dili and Suai · East Timor",
    "The first SAS personnel arrived at Dili in September. A two-company New Zealand infantry contingent developed into a multinational battalion group that included Fijian infantry and Irish support.",
    [["NZ History · Arrival in East Timor","https://nzhistory.govt.nz/first-new-zealand-troops-arrive-east-timor"],["New Zealand Government · Movement from Dili","https://www.beehive.govt.nz/release/nz-troops-move-out-dili"],["New Zealand Government · East Timor commitment","https://www.beehive.govt.nz/release/nz-commitment-east-timor"]],[
      G("New Zealand elements",[
        "inf|co|V|Victor Company Group",
        "inf|co|2|Second rifle company|Position in the contingent",
        "recon|list|SAS|New Zealand Special Air Service|Detachment"
      ]),
      G("Attached elements",[
        "inf|co|FJ|Fijian infantry company",
        "inf|list|IE|Irish contingent"
      ])
    ],"September–December 1999");

  R("post-cold-war",2000,"NZ","New Zealand battalion groups · UNTAET","inf","list","East Timor · UN transitional administration",
    "The third rotation drew about 500 regulars and 100 territorial soldiers. The 16th Field Regiment supplied the core of an infantry battalion group for this deployment. The two groups served in succession.",
    [["New Zealand Government · East Timor rotation","https://www.beehive.govt.nz/release/third-rotation-new-zealand-troops-serve-east-timor"]],[
      G("Outgoing rotation",[
        "inf|bn|2/1|2nd/1st Battalion RNZIR Group"
      ]),
      G("Incoming rotation",[
        "inf|bn|NZ3|NZBatt 3 · 16th Field Regiment group|Infantry role"
      ])
    ],"November 2000");
})();
