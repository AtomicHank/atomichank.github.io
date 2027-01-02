"use strict";
(()=>{
  const {R,G}=window.Century;
  const nam=["National Army Museum · Fiji’s wartime contingents","https://collection.nam.ac.uk/detail.php?acc=2020-11-9-1-1"];
  const first=["Pacific Islands Monthly · first Fiji contingent","https://pacificislandsmonthly.com/articles/1957-09-01-nla.obj-320273850/034-fiji-s-first-contingent-to-world-war-i.html"];
  const nz=["NZ History · Fiji and Gilbert Islands","https://nzhistory.govt.nz/war/pacific-islanders-nzef/fijians"];
  const arm=["League of Nations · Armaments Year-Book 1937, p. 201","https://deriv.nls.uk/dcn23/1952/8738/195287389.23.pdf#page=211"];
  const rise=["Australian National University · Fiji’s military history","https://press-files.anu.edu.au/downloads/press/p223711/pdf/ch04.pdf#page=5"];
  const campaign=["Fiji Sun · battalions and companies on Bougainville","https://fijisun.com.fj/living/lifestyle/the-fiji-infantry-regiment-operations-in-world-war-ii"];
  const hansard=["House of Commons · service in Malaya","https://hansard.parliament.uk/Commons/1957-05-01/debates/cf36f81d-b389-4674-b91d-87e60a416d69/Troops%28MalayaService%29"];
  const co=["Pacific Islands Monthly · C Company in Malaya","https://www.pacificislandsmonthly.com/articles/1952-07-01-nla.obj-318626068/047-fijians-kill-their-first-terrorists.html"];
  const ships=["Sea Power Centre Australia · project handovers, table 1","https://seapower.navy.gov.au/sites/default/files/2023-02/Working_Paper_7.pdf#page=52"];
  const crew=["Navy League of Australia · Pacific patrol boat crew, 1987","https://navyleague.org.au/wp-content/uploads/2019/12/The-Navy-Vol_49_Part2-1987-Jul-and-Oct-1987.pdf#page=6"];
  const un98=["United Nations · S/1998/652, paragraph on troop strength","https://documents.un.org/api/symbol/access?l=en&s=S%2F1998%2F652&t=pdf#page=4"];
  const un99=["United Nations · S/1999/807, UNIFIL strength","https://digitallibrary.un.org/record/1489317/files/S_1999_807-EN.pdf#page=4"];
  const un00=["United Nations · S/2000/28, paragraph 16","https://digitallibrary.un.org/record/406005/files/S_2000_28-EN.pdf#page=4"];
  const roll=(kind,short,title,rows,note)=>({kind,level:"co",short,title,roll:rows,note});
  const boat=(short,title)=>roll("navy",short,title,[["Patrol boat",1,"ship"],["Officers",3,"officer"],["Senior crew",2,"crew"],["Junior crew",9,"crew"]],"Design complement of fourteen.");
  R("service",1915,"1","First Fiji contingent","inf","list","Suva to Europe",
    "Around fifty volunteers sailed aboard Makura. Britain initially restricted recruitment in Fiji to Europeans. The 1917 labour contingent later opened service to Indigenous Fijians.",[nam,first,nz],[
      G("Approximate sailing strength",[roll("inf","1","First Fiji contingent",[["Approximate sailing strength",50,"rifle",1]],"50 personnel.")])
    ],"January 1915");
  R("service",1917,"LC","Fiji Labour Corps","train","list","French and Italian ports",
    "The British authorities accepted a Fijian labour force to unload shipping in Europe.",[nam,nz],[
      G("Port labour",["train|list|LC|Fiji Labour Corps · unloading and supply"],"train")
    ]);
  R("interwar",1937,"DF","Fiji Defence Force","inf","list","Fiji",
    "The active force maintained two companies with rifles and Vickers and Lewis guns. The establishment was 13 officers and 402 other ranks. The company letters and platoon sizes are illustrative.",[arm],[
      G("Active force",["hq|list|HQ|Commandant",
        "inf|co|A|Company A · European and mixed-descent recruits",
        "inf|co|B|Company B · Indigenous Fijian recruits",
        "inf|list|R|Reserve personnel"])
    ]);
  R("interwar",1937,"P","Colonial police","police","list","Suva and island stations",
    "The Inspector-General commanded a separate armed police force available for local defence. Members enrolled for three years.",[arm],[
      G("Police establishment",[roll("police","P","Colonial police",[["Police establishment",213,"rifle",3]],"213 personnel, with each figure representing 3.")],"police")
    ]);
  R("world-war-ii",1943,"FC","Fiji Guerrillas","recon","list","New Georgia",
    "The First Commandos operated with Allied troops on New Georgia. The later Bougainville deployment involved regular Fiji Infantry Regiment battalions.",[rise],[
      G("Guerrilla operations",["recon|list|1|First Commandos · Fiji Guerrillas"],"recon")
    ]);
  R("world-war-ii",1943,"1","1st Battalion, Fiji Infantry Regiment","inf","list","Bougainville",
    "The battalion received its Bougainville assignment in December. Company composition is illustrative. The 1944 record covers a different battalion.",[rise,campaign],[
      G("Fiji Infantry Regiment",["inf|bn|1|1st Battalion"])
    ],"December 1943");
  R("world-war-ii",1944,"3","3rd Battalion, Fiji Infantry Regiment","inf","bn","Mawaraka, Bougainville",
    "The battalion landed five companies on its first Mawaraka mission. They established a beachhead and patrolled inland. The company letters follow the operational account.",[campaign,rise],[
      G("3rd Battalion",["inf|co|A|A Company",
        "inf|co|B|B Company",
        "inf|co|C|C Company",
        "inf|co|D|D Company",
        "inf|co|E|E Company"])
    ]);
  R("malaya",1952,"1","1st Battalion · Malayan Emergency","inf","list","Malaya",
    "The battalion arrived in January 1952 and served until June 1956. Parliament counted 1,650 Fijians over the whole tour. A contemporary report identifies a platoon of C Company in action.",[hansard,co],[
      G("Fiji Infantry Regiment",["inf|bn|1|1st Battalion|C Company documented in 1952. Other subunits follow the period model."])
    ]);
  R("malaya",1956,"1","1st Battalion · return from Malaya","inf","list","Malaya to Fiji",
    "The battalion returned for disbandment after more than four years in Malaya. The British government arranged leave and employment assistance for returning soldiers.",[hansard],[
      G("Demobilisation",["inf|list|1|1st Battalion, Fiji Infantry Regiment"])
    ],"18 June 1956");
  R("independence",1978,"UN","UNIFIL · Fiji infantry battalion","inf","list","Southern Lebanon",
    "The Security Council approved the increase in May. Fiji offered a battalion and the June mission return recorded 500 Fijians. The diagram illustrates the battalion’s companies.",[["United Nations · S/12620/Add.5","https://digitallibrary.un.org/nanna/record/224525/files/S_12620_Add.5-EN.pdf?registerDownload=1&version=1&withMetadata=0&withWatermark=0#page=1"],["United Nations · S/12845","https://unispal.un.org/pdfs/s12845.pdf#page=4"]],[
      G("UNIFIL infantry",["inf|bn|F|Fiji infantry battalion · 500 personnel"])
    ],"13 June 1978");
  R("regional",1995,"PP","Naval patrol boats","navy","list","Fiji",
    "The navy received Kula in 1994, followed by Kikau and Kiro in 1995. The vessel silhouette is illustrative. The original design provided for fourteen crew members. Actual crewing could vary.",[ships,crew],[
      G("Fiji Navy",[boat("1","Kula · May 1994"),
        boat("2","Kikau · May 1995"),
        boat("3","Kiro · October 1995")],"navy")
    ]);
  R("regional",1998,"UN","UNIFIL · Fiji contingent","inf","list","Southern Lebanon",
    "The Secretary-General’s report gives Fiji’s share of the mission on this date. Each return covers the whole contingent and replaces the previous count.",[un98],[
      G("Deployed personnel",[roll("inf","UN","UNIFIL · Fiji contingent",[["Groups of five",585,"soldier",5],["Remainder",1,"soldier"]],"586 deployed personnel.")])
    ],"30 June 1998");
  R("regional",1999,"UN","UNIFIL · Fiji contingent","inf","list","Southern Lebanon",
    "The Secretary-General’s report gives Fiji’s share of the mission on this date. Each return covers the whole contingent and replaces the previous count.",[un99],[
      G("Deployed personnel",[roll("inf","UN","UNIFIL · Fiji contingent",[["Deployed personnel",595,"soldier",5]],"595 personnel, with each figure representing 5.")])
    ],"June 1999");
  R("regional",2000,"UN","UNIFIL · Fiji contingent","inf","list","Southern Lebanon",
    "The Secretary-General’s report gives Fiji’s share of the mission on this date. Each return covers the whole contingent and replaces the previous count.",[un00],[
      G("Deployed personnel",[roll("inf","UN","UNIFIL · Fiji contingent",[["Deployed personnel",600,"soldier",5]],"600 personnel, with each figure representing 5.")])
    ],"January 2000");

  R("interwar",1924,"DF","Fiji Defence Force · three companies","inf","list","Fiji",
    "The 1924 yearbook lists three companies armed with rifles, Lewis guns and Vickers guns. Cadets trained separately. Company numbers and internal organisation illustrate the three units.",
    [["League of Nations · Armaments Year-Book 1924, pp. 195–196","https://deriv.nls.uk/dcn23/1939/6472/193964723.23.pdf#page=199"]],[
      G("Defence Force",["inf|co|1|Company 1","inf|co|2|Company 2","inf|co|3|Company 3"]),
      G("Fiji Constabulary · liable for military service",[
        roll("police","S","Suva headquarters",[["Officers",5,"officer"],["Other ranks",107,"rifle"]],"112 personnel at Suva."),
        roll("police","D","Nineteen outstations",[["Officers",13,"officer"],["Other ranks",158,"rifle"]],"Balance of the reported 18 officers and 265 other ranks after deducting Suva.")
      ],"police")
    ],"1924 yearbook");

  R("independence",1982,"2","Fiji Infantry Regiment · Sinai contingent","inf","list","Sinai, Egypt",
    "Fiji contributed an infantry battalion when the Multinational Force and Observers began its mission on 25 April. FIJICON served alongside other national contingents. The diagram illustrates an infantry battalion without assigning a strength to the first rotation.",
    [["Multinational Force and Observers · Fiji","https://www.mfo.org/contingents/FJI"],["MFO · mission launch","https://www.mfo.org/mission-begins"],["Republic of Fiji Military Forces · 2 FIR in Sinai","https://www.rfmf.mil.fj/double-celebrations-for-troops-in-sinai/"]],[
      G("FIJICON",["inf|bn|2|2nd Battalion, Fiji Infantry Regiment|Illustrative company structure."])
    ],"25 April 1982");
})();
