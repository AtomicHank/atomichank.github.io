"use strict";
(()=>{
  const {R,G,contingent}=window.Century;
  const royal=["Sierra Leone Truth and Reconciliation Commission · volume 3A, chapter 2","https://www.parliament.gov.sl/uploads/other_resources/TRCVolume3A.pdf#page=75"];
  const trc=["Truth and Reconciliation Commission · evidence on army readiness, pp. 146–147","https://www.parliament.gov.sl/uploads/other_resources/TRCVolume3A.pdf#page=146"];
  const war=["SOAS · Sierra Leone and World War I, pp. 57–64","https://eprints.soas.ac.uk/26223/1/10731720.pdf#page=57"];
  const yb=["League of Nations · Sierra Leone, p. 168","https://deriv.nls.uk/dcn23/1939/6472/193964723.23.pdf#page=172"];
  const naf=["George Nafziger · British Colonial Infantry Brigades 1939–1945, pp. 5–8 (local collection)",""];
  const nafDiv=["George Nafziger · British Colonial Divisions 1939–1945, pp. 3–4 (local collection)",""];
  const div=["British Military History · 81st West African Division","https://www.britishmilitaryhistory.co.uk/wp-content/uploads/sites/124/2019/11/81-W.A.-Division-1943-45.pdf"];
  const battalion=G("West African Frontier Force",["inf|bn|SL|Sierra Leone Battalion"]);
  const first="inf|bn|1S|1st Battalion, Sierra Leone Regiment",second="inf|bn|2S|2nd Battalion, Sierra Leone Regiment",fourth=contingent("nigeria-1914","inf|bn|4N|4th Battalion, Nigeria Regiment");
  R("colonial",1901,"SL","Sierra Leone Battalion · formation","inf","bn","Sierra Leone Protectorate",
    "The Frontier Police became a military battalion in November under Ordinance 22. The battalion retained the name of the territory within the West African Frontier Force.",[yb,["White Rose eTheses · Frontier Police and the new battalion","https://etheses.whiterose.ac.uk/id/eprint/14100/2/463867_VOL1_PT2.pdf#page=172"]],[battalion],"November 1901");
  R("colonial",1902,"G","Gambia Company · early affiliation","inf","co","Bathurst, Gambia",
    "The Gambia’s ordinance described its new company as part of the Sierra Leone Battalion. The company served in Bathurst and drew recruits from both territories.",[["Colonial Reports · Gambia 1902, ordinances","https://libsysdigi.library.illinois.edu/ilharvest/Africana/Books2011-05/466568/466568_1902/466568_1902_opt.pdf#page=7"]],[G("Attached company",[contingent("gambia-colony","inf|co|G|Gambia Company")])]);
  R("world-war-i",1914,"SL","Sierra Leone Battalion · mobilisation","inf","bn","West Africa",
    "The published mobilisation table gives 28 officers, one British other rank and 644 African ranks. The personnel chart shows that return separately from the model battalion.",[war,["CHACR · Forgotten Fronts, 1914 strengths","https://chacr.org.uk/wp-content/uploads/2020/10/20171115-Forgotten_Fronts.pdf#page=52"]],[
      battalion,G("Personnel return",[{kind:"inf",level:"co",short:"SL",title:"Mobilisation strength",note:"The African ranks use one figure per four men.",roll:[["Officers",28,"officer"],["British other rank",1,"rifle"],["African ranks",644,"rifle",4]]}])
    ]);
  R("world-war-i",1915,"SL","Cameroons expedition · reinforcements","inf","bn","Duala and Sierra Leone",
    "The battalion fighting in the Cameroons drew reinforcements from Sierra Leone. Between 3 September and 14 October, 102 recruits left to reinforce it.",[war],[
      battalion,G("Replacements",[{kind:"inf",level:"co",short:"R",title:"Reinforcement draft",note:"These men joined an existing battalion.",roll:[["Recruits",102,"rifle"]]}])
    ],"September–October 1915");
  R("interwar",1923,"SL","Sierra Leone Battalion · company stations","inf","bn","Daru and Makene",
    "A major commanded 13 officers and 379 other ranks. Two companies each had three platoons. The force also maintained a signalling school.",[yb],[
      G("Daru",["hq|list|HQ|Battalion headquarters","inf|co|D|Daru company"]),G("Makene",["inf|co|M|Makene company"]),
      G("Training",["signal|list|S|Signalling school"],"signal")
    ]);
  R("interwar",1928,"G","Gambia Company · regimental affiliation","inf","co","Gambia",
    "The 1928 title linked the Gambia Company to the Sierra Leone Battalion of the Royal West African Frontier Force.",[["Regiments.org · The Gambia Regiment","https://www.regiments.org/milhist/africawest/regts/gambia.html"]],[G("Gambia detachment",[contingent("gambia-colony","inf|co|G|Gambia Company")])]);
  R("world-war-ii",1941,6,"6th West African Infantry Brigade · formation","inf","brigade","Sierra Leone",
    "The brigade headquarters formed in Sierra Leone on 3 April. The two local battalions were its original infantry. The Nigerian battalions joined in June.",[naf],[G("Original infantry",[first,second])],"3 April 1941");
  R("world-war-ii",1942,6,"6th West African Infantry Brigade Group","inf","brigade","West Africa",
    "The group had four battalions at the start of the year. Its reconnaissance company became a squadron in July. The attached services are listed separately.",[naf],[
      G("Infantry",[first,second,fourth,contingent("nigeria-1914","inf|bn|11|11th Battalion, Nigeria Regiment")]),
      G("Group support",["recon|co|6|6th Brigade Reconnaissance Company","art|co|6|6th Light Battery","pioneer|co|6|6th Field Company","medical|co|6|6th Field Ambulance","police|list|6|Brigade provost section","train|list|S|West African Army Service Corps"],"support")
    ],"January 1942");
  R("world-war-ii",1943,3,"3rd Sierra Leone Battalion · attachment","inf","bn","1st West African Infantry Brigade Group",
    "The battalion joined the Nigerian group on 20 February and left on 24 May. The 11th Nigeria Battalion served in the same group for that interval.",[naf],[G("Additional battalions",["inf|bn|3|3rd Battalion, Sierra Leone Regiment",contingent("nigeria-1914","inf|bn|11|11th Battalion, Nigeria Regiment")])],"20 February–24 May 1943");
  R("world-war-ii",1944,6,"6th West African Infantry Brigade · Burma","inf","brigade","81st West African Division",
    "By September the brigade had reverted to an infantry brigade. Its three battalions came from different West African territories.",[naf,nafDiv,div],[G("Infantry",[first,fourth,contingent("gambia-colony","inf|bn|1G|1st Battalion, Gambia Regiment")])],"September 1944");
  R("independence",1960,"SL","Royal Sierra Leone Military Force","inf","army","Sierra Leone",
    "The Sierra Leone Regiment transferred from the Royal West African Frontier Force to national command before independence.",[["Simon David Taylor · the transfer of command","https://research-repository.st-andrews.ac.uk/bitstream/handle/10023/18590/Thesis-Simon-David-Taylor-complete-version.pdf?isAllowed=y&sequence=2#page=232"]],[G("Regimental core",["inf|bn|SL|Sierra Leone Regiment · infantry battalion"])],"2 August 1960");
  R("independence",1961,"SL","Army at independence","inf","army","Sierra Leone",
    "The small army occupied four barracks. Daru was one of the principal stations in the east. This chart illustrates the infantry organisation without assigning fixed companies to each station.",[royal],[G("Regular troops",["inf|bn|1|1st Battalion","inf|list|D|Daru garrison"])]);
  R("independence",1990,"SL","Leone Battalion · ECOMOG","inf","bn","Liberia",
    "The deployment of the operational Leone Battalion to Liberia reduced the troops available at home as the war spread toward the border.",[["US Army Combat Studies Institute · operations in Sierra Leone","https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/OP28.pdf#page=27"],trc],[G("ECOWAS Monitoring Group",["inf|bn|SL|Leone Battalion · LEOBATT"])]);
  R("civil-war",1991,"SLA","Sierra Leone Army · opening of the war","inf","army","Southern and Eastern Provinces",
    "The conflict mapping report lists three battalions. Testimony to the Truth and Reconciliation Commission describes only one full-strength battalion and about 500–600 men in the second. The charts represent establishment, with no assumption that each unit could field all its companies.",[trc,["No Peace Without Justice · conflict mapping, p. 49","https://www.npwj.org/wp-content/uploads/2023/04/NPWJCMReport10MAR04.pdf#page=49"]],[
      G("Regular infantry",["inf|bn|1|1st Battalion","inf|bn|2|2nd Battalion","inf|bn|3|3rd Battalion"]),
      G("Western Area",["hq|list|HQ|Defence headquarters · Cockerill","support|list|TC|Armed Forces Training Centre · near Waterloo"],"hq")
    ],"March 1991");
  R("civil-war",2000,"TC","Benguema · first training intake","inf","list","Benguema Training Centre",
    "The first 1,000 personnel completed the short-term programme with British instructors. The strength covers the intake as a whole.",[["United Nations · S/2000/727, President Kabbah’s address at Benguema","https://digitallibrary.un.org/record/419379"],["Soldier · Operation Basilica, July 2000","https://soldier.army.mod.uk/media/la3pnnje/july-2000-vol-56-no7.pdf#page=6"]],[G("Training intake",[{kind:"inf",level:"co",short:"TC",title:"First graduating intake",note:"One silhouette represents ten personnel.",roll:[["Personnel",1000,"soldier",10]]}])],"July 2000");
})();
