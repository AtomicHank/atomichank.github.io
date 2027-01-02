"use strict";
(()=>{
  const {R,G}=window.Century;
  const pol=["Maldives Police Service · original establishment","https://www.police.gov.mv/about"];
  const study=["University of New England · military and police duties","https://rune.une.edu.au/server/api/core/bitstreams/3ce80f58-de1f-4ca2-9478-bda052314c31/content#page=168"];
  const gan=["Addu Atoll · the Royal Marine garrison","https://www.avalanchepress.com/AdduAtoll.php"];
  const india=["Gulbin Sultana · Operation Cactus","https://www.idsa.in/wp-content/uploads/2024/04/jds-17-4-Gulbin-Sultana.pdf#page=6"];
  const cactus=["Bharat Rakshak · first airlift and naval interception","https://www.bharat-rakshak.com/army/history/operation-cactus/"];
  const nss=["Library of Congress · National Security Service","https://tile.loc.gov/storage-services/master/frd/frdcstdy/in/indianoceanfivei00metz_0/indianoceanfivei00metz_0.pdf#page=371"];
  const police=["Maldives Police Service · 1972 reorganisation","https://en.wikipedia.org/wiki/Maldives_Police_Service"];
  const T=(short,title,n,scale=1,kind="inf",role="rifle",label="Personnel")=>({kind,level:"co",short,title,roll:[[label,n,role,scale]],note:label+" · "+n});
  const C=(k,s,t,n="")=>({kind:k,level:"co",short:s,title:t,note:n});

  R("sultanate",1933,"P","Police under Sultan Mohamed Shamsudhdheen III","police","list","Malé",
    "The new service guarded markets and harbours. Soldiers joined police during the May disturbances. The chart counts only the officers of the original police service.",[pol],[
      G("Police establishment",[T("P","First police force",120,1,"police","rifle","Officers")],"police")
    ],"29 March 1933");
  R("addu",1941,"1","Royal Marines · Addu Atoll","art","reg","Addu Atoll",
    "HMS Guardian landed the first British construction parties in August 1941. Royal Marines provided coastal and anti-aircraft defence for the anchorage. The unit history identifies the roles of the batteries, so the two examples show typical crews and guns.",[gan],[
      G("1st Royal Marine Coast Defence Regiment",[C("art","C","Coastal battery · example"),C("aa","AA","Anti-aircraft battery · example")],"art")
    ],"1941–42","british");
  R("transition",1960,"S","Sifain · army and policing","inf","list","Malé",
    "Soldiers guarded prisons and performed police duties. The historical account estimates the strength across the 1960s. The year marks the start of that decade.",[study],[
      G("Domestic security",[T("S","Army personnel",300,3,"inf","rifle","Approximate strength")])
    ],"1960s estimate");
  R("independence",1972,"P","Police branch · National Guards","police","list","Malé",
    "The government re-established the police within the National Guards under the Ministry of Public Safety. Investigators worked at desks for theft, political matters and serious crime.",[pol,police],[
      G("Police office",["police|list|P|Police branch","police|list|I|Investigation office"],"police")
    ],"13 March 1972");
  R("independence",1980,"NSS","National Security Service · combined duties","police","list","Malé and the atolls",
    "By the early 1980s a single service of fewer than 1,000 people covered defence, policing and maritime patrol. The company example illustrates the land role. The study does not give the allocation of personnel between these duties.",[nss],[
      G("Service duties",[C("inf","L","Land security · illustrative company"),"police|list|P|Internal policing","support|list|M|Maritime patrol"],"police")
    ],"Early 1980s");
  R("cactus",1988,"6","Operation Cactus · first Indian airlift","inf","list","Hulhulé and Malé",
    "Two Indian transports arrived at Hulhulé on the night of 3 November. Elements of 6 PARA secured the airfield and control tower. The diagrams show the parent units, and only part of each unit travelled in the first lift.",[india,cactus],[
      G("Elements in the first lift",["inf|bn|6|6th Battalion, Parachute Regiment","art|reg|17|17th Parachute Field Regiment"],"inf")
    ],"3 November 1988","india");
  R("cactus",1988,"N","Operation Cactus · Indian naval response","inf","list","Indian Ocean",
    "The Indian Navy pursued the ship carrying hostages. INS Deepak carried the marine commando party. The count excludes the ship’s crew.",[india,cactus],[
      G("INS Deepak",[T("M","Marine commando party",25)]),
      G("Interception",["support|list|G|INS Godavari","support|list|T|INS Tir"],"support")
    ],"November 1988","india");
  for(const [year,n] of [[1988,1500],[1990,1800]]){
    R("cactus",year,"NSS","National Security Service · expanded force","police","list","Maldives",
      "The National Security Service expanded after the November 1988 coup attempt. This figure combines all service branches and excludes Indian troops.",[nss],[
        G("Combined service",[T("N","National Security Service",n,15,"police","rifle","Approximate strength")],"police")
      ],year===1988?"After November 1988":"1990");
  }

  R("sultanate",1934,"S","Sifain · palace and internal security","guards","list","Malé",
    "The Office of Peace and Security directed the Sifain during the removal of Sultan Mohamed Shamsudheen III in 1934. The military history puts the force below fifty soldiers for this period. It gives no exact count for the deployment.",
    [["University of New England · military and internal security, pp. 151–152","https://rune.une.edu.au/server/api/core/bitstreams/3ce80f58-de1f-4ca2-9478-bda052314c31/content#page=168"]],[
      G("Office of Peace and Security",["hq|list|HQ|Sifainge · army headquarters","guards|list|S|Sifain · fewer than fifty soldiers"],"guards")
    ]);
  R("addu",1943,"RM","Royal Marines · base support at Addu","marine","list","Addu Atoll",
    "The January station list places Q Company directly under the atoll headquarters. The landing unit controlled a landing company, boat company and workshop detachment. Its second landing company remained in Egypt. Company diagrams illustrate roles only.",
    [["Steve Rothwell · 1st Royal Marine Group, MNBDO I, 1 January 1943","https://www.rmindianoceanww2.co.uk/images/RMIO-MNBDO-1st-January-1943.pdf#page=1"]],[
      G("Addu Atoll headquarters",["pioneer|co|Q|Q Company, Royal Marine Engineers"],"pioneer"),
      G("Landing and Maintenance Unit",["marine|co|1|No. 1 Landing Company","navy|list|B|Boat Company","support|list|W|Workshop Company detachment"],"marine")
    ],"1 January 1943","british");
  R("transition",1959,"8","RAF Gan · radio installation party","signal","list","Gan, Addu Atoll",
    "The RAF moved the party to Gan on 1 February and transferred its administration to Far East Air Force. The unit disbanded on 19 December 1960.",
    [["Air of Authority · radio fitting parties","https://www.rafweb.org/Members%20Pages/Unt%20Histories/Radar-Signals%20Units/Signals_Miscellaneous.htm"],["Air of Authority · RAF Gan station list","https://bb.jaff.eu.org/http/www.rafweb.org/Stations/Stations-G.htm"]],[
      G("Far East Air Force",["signal|list|8|No. 8 (Addu Atoll) Radio Fitting Party"],"signal")
    ],"1 February 1959","british");
})();
