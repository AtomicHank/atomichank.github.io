"use strict";
(()=>{
  const {R,G}=window.Century;
  const corps=["Ottoman Seventh Corps · table 2, pre-mobilisation stations","https://unis.kafkas.edu.tr/app_files/2025/12/Yayin_Pdf_19551_4ca3d9ee.pdf#page=6"];
  const imam=["Joshua Rogers · the armies of the imamate","https://www.academia.edu/42261267/Violence_and_the_trans_formation_of_the_state_in_the_Yemen_Arab_Republic_1962_1970"];
  const post=["Rogers · provincial garrisons, infantry and artillery","https://eprints.soas.ac.uk/30895/1/4623_Rogers.pdf#page=81"];
  const ad=["RAF Historical Society · the Aden Protectorate Levies","https://www.rafmuseum.org.uk/documents/Research/RAF-Historical-Society-Journals/Journal-49.pdf#page=140"];
  const south=["National Intelligence Survey 32B · history of the southern forces","https://upload.wikimedia.org/wikipedia/commons/0/08/NATIONAL_INTELLIGENCE_SURVEY_32B%3B_SOUTHERN_YEMEN_%28ADEN%29%3B_ARMED_FORCES_CIA-RDP01-00707R000200100023-0.pdf#page=8"];
  const forces=["National Intelligence Survey 32B · July 1973 order of battle","https://upload.wikimedia.org/wikipedia/commons/0/08/NATIONAL_INTELLIGENCE_SURVEY_32B%3B_SOUTHERN_YEMEN_%28ADEN%29%3B_ARMED_FORCES_CIA-RDP01-00707R000200100023-0.pdf#page=14"];
  const egypt=["The International History of the Yemen Civil War · Sa’dah","https://www.almendron.com/tribuna/wp-content/uploads/2017/11/the-international-history-of-the-yemen-civil-war-1962-1968.pdf#page=138"];
  const iraq=["US intelligence assessment · North and South Yemen, force comparison","https://www.cia.gov/readingroom/docs/CIA-RDP88T00096R000800980002-6.pdf#page=8"];
  const amran=["Brian Whitaker · The Birth of Modern Yemen, chapter 12","https://al-bab.com/birth-modern-yemen-chapter-12"];
  const balance=["Brian Whitaker · north–south military balance and brigade composition","https://al-bab.com/node/2728"];

  R("ottoman",1914,"VII","Seventh Corps · Yemen","command","corps","Sana’a and the Red Sea coast",
    "The prewar table lists corps troops, the two divisions and detachments. The 1st Battalion at Luhayya also belongs to the 115th Regiment. Count it once.",[corps],[
      G("Corps troops",["cav|reg|26|26th Cavalry Regiment","art|reg|19|19th Field Artillery Regiment","heavy|bn|H|Heavy artillery battalion","inf|bn|N|NCO training battalion","pioneer|co|E|Engineer company","signal|co|T|Telegraph company","train|bn|S|Transport battalion|Three companies||3"],"support"),
      G("39th Division",["inf|reg|115|115th Infantry Regiment|Three battalions|3","inf|reg|116|116th Infantry Regiment|Two regular battalions|2","inf|bn|T|Taiz local battalion · attached to 116th","inf|bn|2|2nd Battalion, 120th · Hajjah","inf|bn|2|2nd Battalion, 119th · Manakha"]),
      G("40th Division · selected detachments",["inf|bn|3|3rd Battalion, 117th","inf|bn|3|3rd Battalion, 120th","inf|bn|2|2nd Battalion, 117th · Zaydiyya","inf|list|1|1st Battalion, 115th · Luhayya","inf|co|B|Beni Cami local company","mg|co|M|Carb command machine gun company"])
    ],"Before mobilisation · 1914","tr");
  R("kingdom",1928,"APL","Aden Protectorate Levies","inf","reg","Aden",
    "The RAF took responsibility for the levies in 1928. The RAF history describes two battalions with four rifle companies apiece and a separate armoured car section. The organisation represents the RAF period.",[ad,south],[
      G("Levies",["inf|bn|1|First battalion|Four rifle companies||4","inf|bn|2|Second battalion|Four rifle companies||4"]),
      G("Attached support",["recon|list|8|Armoured car section · No. 8 Squadron RAF"],"recon")
    ],"RAF administration from 1928","british");
  R("kingdom",1938,"Y","Imamate · regular and provincial forces","command","list","Sana’a, Taiz, Hudaydah and Hajjah",
    "Regular infantry concentrated in the main towns. Provincial governors also commanded small regular companies. The chart illustrates one such company. Contemporary estimates of the army’s size vary.",[imam],[
      G("Regular army",["inf|co|P|Provincial regular company · representative","inf|list|G|Town infantry garrisons"]),
      G("Other forces",["inf|list|D|Defence levies","inf|list|B|Tribal contingents"])
    ],"Late 1930s");
  R("world-war-ii",1940,"APL","Aden air defence","aa","list","Aden",
    "The levies formed a temporary anti-aircraft unit during the war. The survey credits it with bringing down an Italian bomber in 1940. The weapons on the battery diagram illustrate its task.",[south,ad],[
      G("Aden Protectorate Levies",["aa|co|AA|Anti-aircraft unit · battery illustration"],"aa")
    ],"1940","aden");
  R("postwar",1952,"Y","Kingdom of Yemen · garrison arms","command","list","Northern Yemen",
    "Accounts from the early 1950s distinguish infantry and artillery service in the regular army. These diagrams illustrate each arm. The sources give no numbered company or battery roster.",[post,imam],[
      G("Regular forces",["inf|co|I|Regular infantry company · example","art|co|A|Field battery · example"])
    ],"Early 1950s");
  R("postwar",1961,"FA","Federal Regular Army · transition","inf","list","Aden and the protectorates",
    "The former Aden Protectorate Levies became the Federal Regular Army. The example shows a rifle company during the transition.",[south,ad],[
      G("Federal service",["inf|co|F|Federal rifle company · example"])
    ],"1961","aden");
  R("revolution",1962,"18","Egyptian paratroopers at Sa’dah","airborne","list","Sa’dah",
    "Part of Egypt’s 18th Parachute Brigade reached Sa’dah in October. The company illustrates the airborne detachment. The account does not place the entire brigade there.",[egypt],[
      G("18th Parachute Brigade",["airborne|co|P|Parachute company · example"],"airborne")
    ],"October 1962","egyptian");
  R("revolution",1967,"FG","Federal Guard battalions","inf","list","South Arabia",
    "Four Federal Guard battalions joined the Federal Regular Army in June. The letters distinguish the four transfers where the summary omits unit numbers.",[south],[
      G("Transferred battalions",["A","B","C","D"].map(c=>"inf|bn|"+c+"|Federal Guard battalion "+c))
    ],"June 1967","british");
  R("two-states",1973,"SY","South Yemen · army headquarters","command","army","Aden",
    "The July survey gives six infantry brigades with three battalions each. The letters distinguish formations. Reported battalion strengths varied from 300 to 500. The charts illustrate the companies.",[forces],[
      ...["A","B","C","D","E","F"].map(c=>G("Infantry brigade "+c,[1,2,3].map(n=>"inf|bn|"+n+"|Battalion "+n+" · brigade "+c))),
      G("Separate troops",["signal|bn|S|Signal battalion","inf|bn|T|Training battalion","police|list|P|Military police","armor|list|A|Armoured units","art|list|G|Artillery units"],"support")
    ],"July 1973","pdry");
  R("two-states",1987,"NY","North Yemen · contingent in Iraq","inf","list","Iraq",
    "Two northern brigades served in Iraq on six-month rotations. The assessment records 3,000 troops together during the eleventh rotation. It gives no split by brigade.",[iraq],[
      G("Expeditionary force",[{kind:"inf",level:"co",short:"IQ",title:"Two brigades · combined strength",roll:[["Troops",3000,"soldier",20]],note:"3,000 troops in two brigades."}])
    ],"October 1987","yar");
  R("united",1994,"3","Southern brigades in the north","command","list","Amran, Dhamar, Yarim, Kawlan and Harf Sufyan",
    "These five southern formations occupied northern garrisons before fighting broke out. The 3rd Armoured fought at Amran. Its outline follows the published brigade model. The tank totals in the field are unknown.",[amran,balance],[
      G("3rd Armoured Brigade · Amran",["armor|bn|1|Tank battalion A","armor|bn|2|Tank battalion B","armor|bn|3|Tank battalion C","mech|bn|M|Mechanised battalion","art|bn|A|Artillery battalion","pioneer|bn|E|Engineer battalion"],"armor"),
      G("Other southern formations",["inf|list|B|Basahib Brigade · Dhamar","art|list|1|1st Artillery Brigade · Yarim","inf|list|4|4th Infantry Brigade · Kawlan","inf|list|5|5th Infantry Brigade · Harf Sufyan"])
    ],"April 1994");

  const lahij=["Eugene Rogan · The Fall of the Ottomans, Lahij campaign","https://ndl.ethernet.edu.et/bitstream/123456789/53344/1/16.pdf.pdf#page=252"];
  R("ottoman",1915,"L","Ottoman concentration · approaches to Lahij","inf","list","Southern Yemen",
    "British intelligence counted six Ottoman battalions in June. A battalion in this theatre typically had 350 to 500 men. The numbers distinguish the six reported battalions. Their company diagrams illustrate the organisation.",[lahij],[
      G("Southern concentration",[1,2,3,4,5,6].map(n=>"inf|bn|"+n+"|Ottoman battalion · "+n+" of 6"))
    ],"June 1915","tr");
  R("ottoman",1915,"A","Aden relief column · advance party","inf","list","Aden to Lahij",
    "On the night of 3 July the Indian advance party left for Lahij with machine guns and 10-pounder artillery. The strength covers the advance party alone.",[lahij],[
      G("Advance party",[{kind:"inf",level:"co",short:"A",title:"Indian troops",roll:[["Personnel",250,"rifle",2]],note:"250 personnel."}]),
      G("Supporting weapons",["mg|list|MG|Machine guns","art|list|10|10-pounder artillery"],"art")
    ],"3–4 July 1915","aden");
  R("world-war-ii",1943,"AHQ","Air Headquarters Aden · maritime reconnaissance","airforce","list","Aden command",
    "The RAF’s 1 November return gives six Catalinas and sixteen Blenheims. Temporary loans had previously increased the flying boat inventory. These numbers reflect the force before the arrival of Wellington reinforcements.",
    [["RAF Air Historical Branch · Air HQ Aden dispositions, November 1943","https://www.raf.mod.uk/what-we-do/our-history/air-historical-branch/second-world-war-campaign-narratives/raf-in-maritime-war-vol-vii-part-iii-the-indian-ocean-and-south-east-asia-operations-november-1943-august-1945/#page=61"]],[
      G("Maritime squadrons",["airforce|list|321|No. 321 Squadron · six Catalinas","airforce|list|8|No. 8 Squadron · sixteen Blenheim Vs"],"airforce")
    ],"1 November 1943","aden");
  R("united",1993,"A","Unified army · brigade and equipment estimates","command","army","Yemen",
    "The September study drew on recent inventories. It reports 65,000 full-time members of the armed forces, with higher estimates counting part-time service. The study’s brigade subtotals differ from its stated manoeuvre total. The cards retain its branch counts separately.",
    [["CSIS · The Military Balance and Arms Sales in Yemen and the Red Sea States, September 1993, p. 23","https://csis-website-prod.s3.amazonaws.com/s3fs-public/legacy_files/files/media/csis/pubs/9309_yemen%26redseamilbal.pdf#page=23"]],[
      G("Manoeuvre brigades",["armor|list|9|Nine armoured brigades","inf|list|19|Nineteen infantry brigades","mech|list|5|Five mechanized brigades","airborne|list|2|Two airborne and commando brigades"]),
      G("Additional forces",["inf|list|5|Five militia brigades","art|list|7|Seven artillery brigades","art|list|2|Two surface-to-surface missile brigades"]),
      G("Tank inventory · about 1,275",["armor|list|54|725 T-54 and T-55","armor|list|62|250 T-62","armor|list|60|50 M60A1","armor|list|34|250 T-34"],"armor")
    ],"September 1993 · published estimate");
})();
