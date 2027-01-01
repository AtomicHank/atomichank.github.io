"use strict";
(()=>{
  const {R,G}=window.Century;
  const g="german",m="mandate",s="south-africa",b="border-war",n="independence";
  const gs=["Imperial Schutztruppe · district organisation","https://en.wikipedia.org/wiki/Imperial_Schutztruppe_for_German_South_West_Africa"];
  const front=["1914–1918 Online · South African invasion of German South West Africa","https://encyclopedia.1914-1918-online.net/article/south-african-invasion-of-german-south-west-africa-union-of-south-africa/"];
  const hist=["South African Military History Society · South West Africa, 1915–80","https://www.samilitaryhistory.org/diaries/swamilsa.html"];
  const mandate=["International Court of Justice · South African submission on military units, p. 56","https://icj-web.leman.un-icc.cloud/sites/default/files/case-related/47/9271.pdf#page=71"];
  const swatf=["SADF.info · South West Africa Territory Force unit histories","https://sadf.info/UnitSWATF.html"];
  const plan=["People’s Liberation Army of Namibia · formation and service","https://en.wikipedia.org/wiki/People%27s_Liberation_Army_of_Namibia"];
  const founding=["André du Pisani · Namibia’s new armed forces","https://digital.unam.edu.na/bitstream/handle/11070.1/17478/Andre_Du_Pisani.pdf?isAllowed=y&sequence=1#page=8"];
  const ndf=["Namibian Army · operational history","https://en.wikipedia.org/wiki/Namibian_Army"];
  const roll=(short,title,rows)=>({kind:"inf",level:"co",short,title,roll:rows,note:"The return covers the full group. Counts follow the categories in the source."});
  const slots=(n,type)=>Array.from({length:n},(_,i)=>"inf|co|"+(i+1)+"|"+type+" "+(i+1));
  R(g,1904,"GS","German columns · Waterberg","inf","list","Ohamakari",
    "General Lothar von Trotha’s forces attacked the Herero under Samuel Maharero. Families and fighters escaped into the Omaheke, where many died during the German campaign of genocide.",
    ["https://en.wikipedia.org/wiki/Battle_of_Waterberg"],[
      G("German forces",["inf|list|E|Eastern column","inf|list|W|Western column","inf|list|S|Southern blocking column","inf|list|SE|South-eastern blocking column"]),
      G("Supporting weapons",["art|list|A|Artillery","mg|list|MG|Fourteen Maxim guns"],"art")
    ],"11 August 1904");
  R(g,1914,"N","Schutztruppe · northern district","cav","list","Windhuk",
    "The district controlled mounted infantry companies and artillery. Windhuk also housed the colony’s headquarters and technical services.",[gs,front],[
      G("Mounted infantry",["cav|co|1|1st Company · Regenstein and Seeis","cav|co|4|4th Company · Okanjande","cav|co|6|6th Company · Outjo and Otavi"],"cav"),
      G("Other arms",["art|co|2|2nd Battery · Johann-Albrechts-Höhe","train|list|1|1st Transport Platoon · Karibib","train|list|D|Artillery and train depot · Windhuk"],"art")
    ]);
  R(g,1914,"S","Schutztruppe · southern district","cav","list","Keetmanshoop",
    "The district supported scattered mounted companies, including camel troops. Only the horse-mounted units use the standard cavalry chart.",[gs,front],[
      G("Mounted infantry",["cav|co|2|2nd Company · Ukamas","cav|co|3|3rd Company · Kanus","cav|co|5|5th Company · Chamis and Churutabis","cav|list|7|7th Company · camel troops","cav|list|8|8th Company · Gochas and Arahoab area"],"cav"),
      G("Artillery",["art|co|1|1st Battery · Narubis","art|co|3|3rd Battery · Gibeon"],"art"),
      G("Keetmanshoop",["train|list|2|2nd Transport Platoon","train|list|D|Artillery and train depot","medical|list|M|Military hospital and medical depot"],"train")
    ]);
  R(m,1920,"P","Transition to the South West Africa Police","police","list","Windhoek",
    "Lieutenant Colonel Hedley Kirkpatrick headed the new police service. It took over security responsibilities when the wartime regiments disbanded.",[hist],[
      G("New service",["police|list|P|South West Africa Police"],"police"),
      G("Disbanded on 30 June",["cav|list|MC|Mounted Military Constabulary regiments","inf|list|PG|Protectorate Garrison Regiment"])
    ],"January–June 1920");
  R(m,1922,"SW","Mandate forces · Bondelswarts uprising","inf","list","Southern Namibia",
    "The administration used police, volunteers and air support against the Bondelswarts Nama. The fighting killed more than a hundred Bondelswarts.",[hist],[
      G("Personnel",[roll("SW","Administration force",[["Officers",22,"officer"],["Other ranks",348,"rifle",4]])]),
      G("Support",["art|list|A|Two mountain guns","mg|list|MG|Four machine guns","airforce|list|AF|Two South African aircraft"],"art")
    ],"May 1922");
  R(m,1925,"CF","Citizen Force · Rehoboth","inf","list","Rehoboth",
    "The administration mobilised volunteers from nine districts and deployed police against resistance to restrictions on local autonomy. The combined strength was 621.",
    [hist,["University of the Witwatersrand · Rehoboth, April 1925","https://wiredspace.wits.ac.za/server/api/core/bitstreams/413f52c1-7a50-4a78-a4b7-77c2b0a11c86/content"]],[
      G("Mobilisation",[roll("CF","Citizen Force",[["Officers",36,"officer"],["Other ranks",428,"rifle",4]]),"police|list|P|Police under Major van Coller|157 personnel"])
    ],"April 1925");
  R(m,1939,"1","1st South West Africa Infantry Battalion","inf","bn","Windhoek",
    "Lieutenant Colonel E. W. Bassingthwaighte commanded the Active Citizen Force battalion. Its personnel also served at six inland posts and Walvis Bay.",[hist,mandate],[
      G("Union Defence Force",["inf|bn|1|1st South West Africa Infantry Battalion"]),
      G("Inland detachments",["Grootfontein","Kalkfeld","Keetmanshoop","Okahandja","Otjiwarongo","Outjo"].map(t=>"inf|list|"+t.slice(0,2)+"|"+t)),
      G("Walvis Bay",["art|list|A|Artillery contingent","aa|list|AD|Air defence contingent"],"art")
    ],"1 December 1939");
  R(m,1940,"VR","Home defence volunteers","inf","list","South West Africa",
    "Four commands originally administered 32 rifle clubs. During 1940 a system of 17 reserve volunteer units replaced them.",[hist],[
      G("Territorial defence",["inf|list|RC|Rifle clubs · four commands","inf|list|VR|National Reserve Volunteer Units · seventeen"])
    ]);
  R(s,1946,"SW","South West African Infantry","inf","list","South West Africa",
    "A new Citizen Force unit succeeded the wartime battalion. Its later names included Regiment Suidwes-Afrika and Regiment Windhoek.",[mandate],[
      G("Citizen Force",["inf|list|SW|South West African Infantry"])
    ]);
  R(s,1957,"C","Territorial commandos","inf","list","South West Africa",
    "The local commando system comprised seven territorial commands. These were reserve formations tied to districts.",[hist],[
      G("District commands",["Etosha","Northern SWA","North Western SWA","Central SWA","Southern SWA","Gibeon","Gobabis"].map(t=>"inf|list|"+t.slice(0,2)+"|"+t+" Commando"))
    ]);
  R(s,1959,"SW","Regiment Suidwes-Afrika","recon","reg","Windhoek",
    "South Africa’s submission to the International Court of Justice gives the strength of this Armoured Corps unit. It became Regiment Windhoek in June 1960.",[mandate],[
      G("Citizen Force",[roll("SW","Regimental strength",[["Officers",16,"officer"],["Other ranks",205,"rifle",5]])],"recon")
    ],"1 December 1959");
  R(s,1962,"2","2 South African Infantry Battalion Group","inf","bn","Walvis Bay",
    "The South African garrison at Walvis Bay expanded after the Air Force took over Rooikop airfield. The port then fell under South African jurisdiction.",[hist],[
      G("Garrison",["inf|bn|2|2 South African Infantry Battalion Group","airforce|list|AF|Rooikop airfield"])
    ],"1 January 1962");
  R(s,1965,"1","SWALA · Group 1","inf","list","Kongwa, Tanzania and northern Namibia",
    "SWAPO sent a six-member group from Kongwa. At this stage its armed wing used the name South West African Liberation Army.",[plan],[
      G("SWALA",[roll("1","Group 1",[["Members",6,"soldier"]])])
    ],"September 1965","swapo");
  R(b,1968,"SW","South West Africa Command · new regiments","inf","list","Otjiwarongo and South West Africa",
    "Regiment Namutoni formed in June 1967 and Regiment Erongo followed in March 1968. Both later provided infantry for 91 Brigade.",[hist,swatf],[
      G("Infantry",["inf|bn|N|Regiment Namutoni","inf|bn|E|Regiment Erongo"])
    ]);
  R(b,1976,"1","1 Ovambo Battalion","inf","bn","Northern Namibia",
    "The battalion formed in January 1976. It became 35 Battalion in 1978 and 101 Battalion in 1980.",[swatf],[
      G("Infantry",["inf|bn|1|1 Ovambo Battalion"])
    ],"January 1976");
  R(b,1982,"101","101 Battalion · first Casspirs","mech","bn","Ovamboland",
    "The battalion received Buffels early in the year and equipped one company with twelve Casspir Mk 2 vehicles by midyear.",[swatf],[
      G("Initial issue",[{kind:"mech",level:"co",short:"C",title:"Casspir company",casspir:true,note:"Twelve Casspir Mk 2 vehicles. The three platoons of four illustrate one distribution of the company total."}],"mech")
    ],"Mid-1982");
  const battalion=(id,place,units)=>R(b,1988,id,id+" Battalion · territorial forces","inf","bn",place,
    "The unit history identifies the following elements. Company numbers indicate positions in the establishment.",[swatf],[G("South West Africa Territory Force",units)],"Late 1980s");
  const staff=["hq|co|HQ|Headquarters","support|co|S|Support company"];
  battalion(101,"Ovamboland",[...staff,"train|list|W|Maintenance workshop","support|list|T|Training wing",...slots(4,"Special service company")]);
  battalion(202,"Kavango",[...staff,...slots(4,"Infantry company · Buffel carriers"),"recon|list|R|Armoured reconnaissance wing|Two platoons"]);
  battalion(701,"East Caprivi",[...staff,...slots(3,"Infantry company"),"recon|list|R|Reconnaissance wing|Trackers"]);
  R(b,1988,"91","91 South West Africa Brigade","motor","brigade","South West Africa",
    "The mobile brigade grouped three infantry battalions with an armoured car regiment, artillery and services. The history lists five companies in 911 Battalion.",[swatf],[
      G("Infantry",["inf|bn|911|911 Battalion|Five companies||5","inf|bn|912|912 Battalion · Regiment Erongo","inf|bn|913|913 Battalion · Regiment Namutoni"]),
      G("Supporting arms",["recon|bn|RW|Regiment Windhoek","art|bn|91|91 Composite Field Regiment"]),
      G("Support and training",["train|list|91|91 Maintenance Unit","medical|co|91|91 Field Ambulance Unit","inf|bn|91|91 Training Battalion","hq|list|91|91 Mobilisation Centre"])
    ],"Late 1980s");
  R(b,1989,"PLAN","People’s Liberation Army of Namibia","inf","list","Angola and northern Namibia",
    "By the end of the war SWAPO’s armed wing included three semi-conventional battalions alongside irregular forces. Letters distinguish these battalions in the account.",[plan],[
      G("Semi-conventional forces",[..."ABC"].map(x=>"inf|bn|"+x+"|Battalion "+x)),
      G("Other forces",["inf|list|I|Irregular units"])
    ],"1989","swapo");
  R(n,1990,"NDF","Namibian Defence Force · integration","inf","army","Namibia",
    "Former PLAN and SWATF personnel trained together for the new national army. The 1st Battalion took over at Rundu and the 3rd was in place by year’s end.",[founding,ndf],[
      G("Infantry",["inf|bn|1|1st Infantry Battalion · Rundu","inf|bn|2|2nd Infantry Battalion · Ovambo","inf|bn|3|3rd Infantry Battalion"]),
      G("Services",["train|bn|L|Logistic Support Battalion · Grootfontein"],"train")
    ],"December 1990");
  R(n,1998,"BG","Operation Atlantic · Namibian battle group","inf","list","Democratic Republic of the Congo",
    "Brigadier James Auala initially commanded the Namibian contribution. Published estimates range from 1,600 to 2,000 personnel.",[ndf,["Great Lakes Conflagration · Namibian deployment","https://igobooks.co.za/wp-content/uploads/2013/09/Great-Lakes-Conflagration.pdf#page=10"]],[
      G("Namibian contingent",["inf|bn|5|5th Infantry Battalion|Casspir carriers","art|list|A|Artillery detachment","signal|list|S|Signals detachment","airforce|list|AF|Air Force detachment"])
    ]);
  R(n,2000,"NDF","Army · national organisation","inf","army","Namibia",
    "The International Crisis Group recorded six infantry battalions and a combat support brigade. Letters distinguish the six battalions. The regimental subdivisions are illustrative.",
    [["ICG · Le partage du Congo, p. 88","https://archiv.kongo-kinshasa.de/dokumente/ngo/icg2000.pdf#page=99"]],[
      G("Infantry",[..."ABCDEF"].map(x=>"inf|bn|"+x+"|Infantry battalion "+x)),
      G("Combat support brigade",["art|reg|A|Artillery regiment","aa|reg|AD|Air defence regiment","at|reg|AT|Anti-tank regiment"],"support","brigade")
    ],"December 2000");
})();
