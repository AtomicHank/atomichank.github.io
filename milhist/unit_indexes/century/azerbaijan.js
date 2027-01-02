"use strict";
(()=>{
  const {R,G}=window.Century;
  const history=["Azerbaijan Democratic Republic · Formation of the armed forces, late 1919","https://dergipark.org.tr/en/download/article-file/3554534#page=3"];
  const roster=["Azerbaijan Democratic Republic · Army organisation and regimental commanders","https://azlib.org/media/books/azerbaycan-xalq-cumhuriyyetinin-quruculari.pdf#page=233"];
  const defence=["Azerbaijani Ministry of Defence · Origins of the national army","https://mod.gov.az/en/ministry-of-defense-481/"];
  const period="first-republic",date="Late 1919";
  R(period,1919,"ADR","Army of the Azerbaijan Democratic Republic","army","army","Baku · Ministry of War",
    "By the end of 1919 the army had eight infantry regiments in two divisions and three mounted regiments in a cavalry division. Open a division to follow its regiments.",
    [history,roster,defence],[
      G("Field divisions",["inf|list|1|1st Infantry Division","inf|list|2|2nd Infantry Division","cav|list|C|Cavalry Division"]),
      G("Other arms",["art|list|A|Two artillery brigades","armor|list|Tr|Three armoured trains","recon|list|AC|Armoured cars"])
    ],date);
  R(period,1919,1,"1st Infantry Division","inf","division","Ganja",
    "The division’s three infantry regiments bore the names Javanshir, Zaqatala and Ganja. The company charts show a representative establishment.",
    [history,["1st Infantry Division · Regiments and garrison","https://en.wikipedia.org/wiki/1st_Infantry_Division_%28Azerbaijan%29"]],[
      G("Infantry",["inf|reg|1|1st Javanshir Infantry Regiment","inf|reg|2|2nd Zaqatala Infantry Regiment","inf|reg|3|3rd Ganja Infantry Regiment"])
    ],date);
  R(period,1919,2,"2nd Infantry Division","inf","division","Azerbaijan",
    "The expanded divisional roster includes the Shirvan Regiment, which grew out of the reserve battalion at Lankaran.",
    [history,roster],[
      G("Infantry",["inf|reg|4|4th Quba Infantry Regiment","inf|reg|5|5th Baku Infantry Regiment","inf|reg|6|6th Goychay Infantry Regiment","inf|reg|7|7th Shirvan Infantry Regiment","inf|reg|8|8th Agdash Infantry Regiment"])
    ],date);
  R(period,1919,"C","Cavalry Division","cav","division","Azerbaijan",
    "Major General Teymur bey Novruzov commanded the division. Cavalry regiments had their own numbering sequence.",
    [history,roster],[
      G("Mounted regiments",["cav|reg|1|1st Tatar Cavalry Regiment||0|4","cav|reg|2|2nd Karabakh Cavalry Regiment||0|4","cav|reg|3|3rd Shaki Cavalry Regiment||0|4"],"cav")
    ],date);
  R("independence",1992,"NA","Early National Army units","inf","command","Azerbaijan",
    "Two self-defence battalions entered the regular army in January. The September brigade in Nakhchivan formed separately. These entries show successive stages of army formation.",
    [["Saferworld · Azerbaijan, development of the National Army","https://www.saferworld-global.org/downloads/pubdocs/ArmedAzerbaijan.pdf#page=8"],["Ministry of Defence · Nakhchivan formation history","https://mod.gov.az/en/combined-arms-army-186/"]],[
      G("22 January · battalions assigned to Shusha and Lachin",["inf|bn|1|First regular battalion","inf|bn|2|Second regular battalion"]),
      G("15 September · Nakhchivan",["motor|list|705|705th Reinforced Motor Rifle Brigade"])
    ],"January–September 1992");
  const un=["UN Security Council · Azerbaijani statement on peacekeeping","https://digitallibrary.un.org/record/710037/files/S_PV.6603%28Resumption1%29-EN.pdf#page=37"];
  R("independence",1997,"PK","Armed Forces · Peacekeeping Company","inf","command","Azerbaijan",
    "The armed forces formed a peacekeeping company in 1997. It expanded into a battalion in 2001.",[un],[
      G("Peacekeeping force",["inf|co|PK|Peacekeeping Company"])
    ]);
  R("independence",1999,"PK","Peacekeeping Company · Kosovo detachment","inf","co","KFOR · Kosovo",
    "Azerbaijan sent one 34-person platoon to Kosovo. The diagram covers the parent company. Only the separate platoon listed below served with KFOR.",
    [un,["Ministry of Defence · Peacekeeping operations","https://mod.gov.az/en/participation-in-international-peacekeeping-operations-027/"]],[
      G("Home establishment",["inf|co|PK|Peacekeeping Company"]),
      G("Deployed detachment",["inf|list|K|KFOR platoon|One officer, one warrant officer and 32 soldiers"])
    ],"September 1999");

  R("first-republic",1920,"1","Ganja uprising · Azerbaijani units","inf","division","Ganja",
    "Elements of the former Azerbaijani 1st Infantry Division took part in the rising. Only the cavalry training team is identified. The list excludes local irregular bands and opposing Red Army formations.",
    [["Ganja revolt · participating forces and the former division","https://en.wikipedia.org/wiki/1920_Ganja_revolt"]],[
      G("Garrison elements",[
        "inf|list|3|3rd Ganja Infantry Regiment · local elements",
        "cav|list|3|3rd Sheki Cavalry Regiment · training team",
        "art|co|A|Artillery battery",
        "hq|list|HQ|Commandant’s detachment"
      ],"inf")
    ],"May 1920");
})();
