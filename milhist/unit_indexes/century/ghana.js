"use strict";
(()=>{
  const {R,G}=window.Century;
  const unit=(n,area)=>["Ghana Army · "+n+" Infantry Battalion","https://ga.mil.gh/deployment/commands/"+area+"/"+n+"-infantry-battalion"];
  const first=unit(1,"southern"),second=unit(2,"southern"),fourth=unit(4,"central"),sixth=unit(6,"northern");
  const report=["Gold Coast annual report 1906 · military forces","https://libsysdigi.library.illinois.edu/ilharvest/Africana/Books2011-05/5530214/5530214_1906/5530214_1906_opt.pdf#page=40"];
  const yearbook=["League of Nations · Armaments Year-Book, Gold Coast, pp. 162–63","https://deriv.nls.uk/dcn23/1939/6472/193964723.23.pdf#page=166"];
  const command=["British Military History · West Africa Command","https://www.britishmilitaryhistory.co.uk/wp-content/uploads/sites/124/2020/08/West-Africa-Command-History-Personnel.pdf#page=9"];
  const brigades=["George Nafziger · British Colonial Infantry Brigades 1939–1945, pp. 6–7 (local collection)",""];
  const divisions=["George Nafziger · British Colonial Divisions 1939–1945, pp. 3–4 (local collection)",""];
  const c="colonial",w="world-war-i",i="interwar",v="world-war-ii",t="transition",g="independence",p="republic";
  const gcr=(...ids)=>ids.map(x=>"inf|bn|"+x+"|Gold Coast Regiment · Battalion "+x);
  const rifles=(letters,platoons)=>[...letters].map(s=>({kind:"inf",level:"co",short:s,title:"Rifle Company "+s,platoons}));
  const hq="hq|co|HQ|Headquarters Company",support="support|co|S|Support Company";
  const light=n=>"art|co|"+n+"|"+n+" (West Africa) Light Battery";
  const home=(n,city)=>"inf|bn|"+n+"|"+n+" Infantry Battalion · "+city;
  R(c,1901,"GCR","Gold Coast Regiment · West African Frontier Force","inf","reg","Kumasi and Gambaga",
    "The Gold Coast Constabulary provided the nucleus of the 1st Battalion in January. The Northern Territories Battalion became the 2nd Battalion with headquarters at Gambaga in August.",[first,second],[
      G("Regimental battalions",["inf|bn|1|1st Battalion · Kumasi","inf|bn|2|2nd Battalion · Gambaga"])
    ],"August 1901");
  R(c,1906,"GCR","Gold Coast Regiment · garrison return","inf","reg","Kumasi, Accra, Cape Coast and Gambaga",
    "The two battalions together had 36 officers, eleven European noncommissioned officers and 1,411 rank and file. The regimental headquarters and battery were at Kumasi.",[report],[
      G("Regiment",["hq|list|HQ|Regimental headquarters",...gcr(1,2),"art|co|B|Artillery battery · Kumasi"]),
      G("Infantry detachments",["inf|list|A|Accra","inf|list|C|Cape Coast","inf|list|G|Gambaga"])
    ],"December 1906");
  R(c,1907,"1","1st Battalion · reorganisation","inf","bn","Gold Coast",
    "The 2nd Battalion disbanded on 1 January. Most of its men joined the new Northern Territories Constabulary. The 1st Battalion had eight companies and a light battery. Letters distinguish the eight positions.",[first,second,report],[
      G("1st Battalion",[...rifles("ABCDEFGH"),"art|co|B|Light battery"]),
      G("Northern Territories",["police|list|NT|Northern Territories Constabulary|Two officers and 319 other ranks"],"police")
    ]);
  R(w,1914,"GCR","Gold Coast Regiment · Togoland campaign","inf","reg","Gold Coast",
    "The opening establishment included seven infantry companies and a pioneer company. Each company had one machine gun. The mountain battery had four 2.95-inch guns. Letters identify the infantry slots in the establishment.",
    [["F. J. Moberly · Military Operations, Togoland","https://www.wasc.org.uk/Togo_documents/Togoland%201914-16%20Military%20Operations%20by%20Moberly.pdf#page=4"]],[
      G("West African Frontier Force",[...rifles("ABCDEFG"),"pioneer|co|P|Pioneer company"]),
      G("Artillery",[{kind:"art",level:"co",short:"B",title:"Mountain battery",pieces:4,note:"Four 2.95-inch quick-firing mountain guns"}],"art")
    ],"August 1914 · opening establishment");
  R(w,1918,"2","Gold Coast Brigade · projected Palestine service","inf","brigade","Gold Coast",
    "Brigadier General Rose’s command brought together three battalions and a battery. The re-formed 2nd Battalion disbanded again in December after the armistice.",[second],[
      G("Proposed expeditionary force",[...gcr(1,2,3),"art|co|B|Artillery battery"])
    ],"1 November 1918");
  R(i,1923,"GCR","Gold Coast Regiment · station establishment","inf","reg","Kumasi, Kintampo, Tamale and Accra",
    "The yearbook assigns two companies to Kumasi, one to training at Kintampo and one to Tamale. A platoon from Kumasi served at Accra. The chart uses letters to distinguish the companies and an illustrative three-platoon layout.",[yearbook],[
      G("Kumasi",["hq|list|HQ|Regimental headquarters",...rifles("AB",3),"art|co|B|Pack artillery battery|2.95-inch howitzers","mg|list|MG|Machine-gun platoon","signal|list|S|Signalling school"]),
      G("Kintampo · training",rifles("C",3)),
      G("Tamale",rifles("D",3)),
      G("Accra",["inf|list|P|Detached platoon from Kumasi"]),
      G("Other forces",["inf|list|V|Gold Coast Volunteers","inf|list|RC|Rifle clubs","police|list|NT|Northern Territories Constabulary|Liable for military service"])
    ]);
  R(i,1932,"2","2nd Battalion · re-formation","inf","bn","Gold Coast",
    "A headquarters and two rifle companies formed the new battalion. Each company had three platoons.",[second],[
      G("2nd Battalion, Gold Coast Regiment",["hq|list|HQ|Battalion headquarters",...rifles("AB",3)])
    ]);
  R(i,1936,"2","2nd Battalion · additional platoons","inf","bn","Gold Coast",
    "A fourth platoon joined each rifle company. The battalion added a support company during the same reorganisation.",[second],[
      G("2nd Battalion, Gold Coast Regiment",["hq|list|HQ|Battalion headquarters",...rifles("AB",4),support])
    ]);
  R(i,1938,"2","2nd (Territorial) Battalion · cadre","inf","bn","Tamale",
    "The Army’s history lists a battalion headquarters, a headquarters company and two rifle companies. The charts retain the four-platoon pattern introduced in 1936.",[second],[
      G("Gold Coast Regiment",["hq|list|B|Battalion headquarters",hq,...rifles("AB",4)])
    ]);
  R(v,1940,"24","24th (Gold Coast) Infantry Brigade","inf","brigade","East Africa",
    "The brigade embarked in June. It took the title 24th (Gold Coast) Brigade on 18 October and served in the East African campaign.",[second,command,["British Military History · 12th African Division","https://www.britishmilitaryhistory.co.uk/wp-content/uploads/sites/124/2020/01/12-African-Division-1940-41.pdf#page=1"]],[
      G("Gold Coast infantry",gcr(1,2,3))
    ],"October 1940");
  R(v,1940,"4","4th Battalion · Brikama garrison","inf","bn","The Gambia",
    "The new battalion deployed to Brikama in response to concern about Vichy French forces in neighbouring Senegal.",[fourth],[
      G("Garrison",gcr(4))
    ],"26 September 1940");
  R(v,1942,"2","2nd (West Africa) Infantry Brigade Group","inf","brigade","The Gambia",
    "The brigade group had its own artillery, engineers, medical and service elements. Its reconnaissance company remained on the establishment until July.",[brigades,second],[
      G("Infantry and reconnaissance",[...gcr(1,2,3),"recon|co|2|2nd Brigade Reconnaissance Company"]),
      G("Brigade group troops",[light(2),"pioneer|co|2|2nd Field Company, West African Engineers","medical|co|2|2nd Field Ambulance","police|list|P|Provost section","train|list|S|West African Army Service Corps elements"])
    ],"March 1942");
  R(v,1942,"5","5th (West Africa) Infantry Brigade · formation","inf","brigade","Gold Coast",
    "Brigade headquarters formed on 3 March. The three Gold Coast battalions and a reconnaissance company joined on 9 March. A squadron replaced the reconnaissance company in August.",[brigades,command],[
      G("Brigade troops",[...gcr(5,7,8),"recon|co|5|5th Brigade Reconnaissance Company"])
    ],"9 March 1942");
  R(v,1944,"81","81st (West Africa) Division","inf","division","Burma campaign",
    "The division reorganised in September. The Gold Coast battalions of 5th Brigade appear alongside their divisional support and the neighbouring brigade.",[divisions,brigades],[
      G("5th (West Africa) Infantry Brigade",[...gcr(5,7,8),"recon|co|5|5th Brigade Reconnaissance Squadron","support|list|3|3rd Auxiliary Group"],"inf","brigade","5"),
      G("Other infantry",["inf|list|6|6th (West Africa) Infantry Brigade","support|list|1|1st Auxiliary Group"]),
      G("Reconnaissance",["recon|bn|81|81st Reconnaissance Battalion","recon|list|11|11th East African Division Scouts"],"recon"),
      G("Engineers and signals",[...[3,5,6].map(x=>"pioneer|co|"+x+"|West African Field Company "+x),"pioneer|co|8|8th Field Park Company","signal|list|81|81st Divisional Signals"],"pioneer"),
      G("Divisional artillery",["art|bn|101|101st Light Artillery Regiment","at|bn|21|21st Anti-Tank Regiment","mortar|bn|41|41st Mortar Regiment"],"art")
    ],"December 1944");
  R(v,1945,"82","82nd (West Africa) Division","inf","division","Burma campaign",
    "The division included three infantry brigades. The 2nd Brigade carried the 1st, 2nd and 3rd Battalions of the Gold Coast Regiment through the campaign.",[divisions,brigades,second],[
      G("2nd (West Africa) Infantry Brigade",[...gcr(1,2,3),"support|list|6|6th Auxiliary Group"],"inf","brigade","2"),
      G("Other infantry",["inf|list|1|1st (West Africa) Infantry Brigade","inf|list|4|4th (West Africa) Infantry Brigade","support|list|7|7th Auxiliary Group"]),
      G("Divisional troops",["recon|bn|82|82nd Division Regiment","signal|list|82|82nd Divisional Signals"]),
      G("Engineers",[...[1,2,4].map(x=>"pioneer|co|"+x+"|West African Field Company "+x),"pioneer|co|9|9th Field Park Company"],"pioneer"),
      G("Divisional artillery",["art|bn|102|102nd Light Artillery Regiment","at|bn|22|22nd Anti-Tank Regiment","mortar|bn|42|42nd Mortar Regiment"],"art")
    ],"March 1945");
  R(t,1946,"GCR","Postwar battalion changes","inf","reg","Gold Coast",
    "The 1st Battalion returned from Burma and moved to Tamale. The 4th disbanded on 10 June after Middle East service. The 6th also disbanded during the year.",[first,fourth,sixth],[
      G("Reconstituted",["inf|bn|1|1st Battalion · Tamale"]),
      G("Disbanded",["inf|list|4|4th Battalion","inf|list|6|6th Battalion · Kumasi"])
    ]);
  R(t,1948,"2","2nd Battalion · move to Takoradi","inf","bn","Takoradi",
    "The battalion returned to its home establishment at Tamale in 1947. It moved to Takoradi after the disturbances of 28 February 1948.",[second],[G("Gold Coast Regiment",gcr(2))]);
  R(g,1957,"GR","Ghana Regiment · independence","inf","reg","Tamale and Takoradi",
    "The first two battalions changed their titles in March. The 1st subsequently moved to Kumasi in 1958 and then Takoradi in 1959.",[first,second],[G("Ghana Regiment",[home(1,"Tamale"),home(2,"Takoradi")])],"March 1957");
  R(g,1960,"4","4 Infantry Battalion · formation","inf","bn","Takoradi",
    "Major F. D. Ingle commanded the re-formed battalion. Its unit history records the colour assigned to each company.",[fourth],[
      G("4 Infantry Battalion",["hq|co|HQ|Headquarters Company · yellow","inf|co|A|A Company · red","inf|co|B|B Company · blue","inf|co|C|C Company · green"])
    ],"September 1960");
  R(g,1961,"UN","United Nations Operation in the Congo","inf","list","Congo",
    "The 2nd Battalion operated from Luluaburg during its second tour. The 4th arrived on 24 January. Both served in the Congo during the first half of 1961.",[second,fourth],[
      G("Overlapping tours",["inf|bn|2|2 Infantry Battalion · Lt Col N. A. Aferi","inf|bn|4|4 Infantry Battalion · Lt Col P. G. Thompson"])
    ],"February 1961");
  R(g,1964,"6","6 Infantry Battalion · re-formation","inf","bn","Ranchi Barracks, Takoradi",
    "Lieutenant Colonel A. K. Ocran commanded 1,000 personnel in six companies. Most of the new soldiers came from the training centre in Kumasi.",[sixth],[
      G("6 Infantry Battalion",[hq,...rifles("ABCD"),support])
    ],"15 May 1964");
  const mission=(year,no,op,station,dates,co)=>R(p,year,no,op+" · GHANBATT "+no,"inf","bn",station,
    "Ghana’s 2 Infantry Battalion provided this contingent under Lieutenant Colonel "+co+". The GHANBATT number identifies the mission rotation.",[second],[
      G("Ghanaian contingent",["inf|bn|2|2 Infantry Battalion · GHANBATT "+no])
    ],dates);
  mission(1979,11,"UNEF II","Mitla Camp, Sinai","February–August 1979","I. G. M. Kpeto");
  mission(1979,11,"UNIFIL","Kafr Dunin, Lebanon","August–November 1979","I. G. M. Kpeto");
  mission(1987,28,"UNIFIL","Marakeh, Lebanon","June–December 1987","C. A. Okae");
  mission(1990,1,"ECOMOG","Free Port, Monrovia, Liberia","August 1990–January 1991","G. Aryiku");
  mission(1993,2,"UNTAC","Roussey Keo, Cambodia","March–October 1993","G. E. Amamoo");
  mission(1995,3,"UNAMIR","Kibungo, Rwanda","May 1995–March 1996","G. E. Amamoo");
  mission(1997,47,"UNIFIL","Al Qaranis, Lebanon","August 1997–March 1998","J. K. Kumah");
})();
