"use strict";
(()=>{
  const {R,G}=window.Century;
  const independence="independence", interwar="interwar", restoration="restoration";
  const march="https://www.generalstaff.org/NAF/Pt_I_1939-1940/940rcaa.pdf";
  const baltbat="https://www.dcaf.ch/sites/default/files/publications/documents/publication.pdf#page=46";
  const list="https://en.wikipedia.org/wiki/List_of_Lithuanian_Army_units_%281939%29";
  const division="https://kariuomene.lt/data/public/uploads/2025/03/warrior_2025_nr_3_internetui.pdf#page=17";
  const seventh="https://en.wikipedia.org/wiki/7th_Infantry_Regiment_%28Lithuania%29";
  const first="https://en.wikipedia.org/wiki/1st_Infantry_Regiment_%28Lithuania%29";
  R(independence,1918,"LT","First Lithuanian infantry formations","inf","list","Lithuania","The first two regiments began forming in November and December. The Panevėžys defence unit subsequently became a separate battalion and later the 4th Infantry Regiment.",[list,first,"https://en.wikipedia.org/wiki/4th_Infantry_Regiment_%28Lithuania%29"],[
    G("Infantry formations",["inf|list|1|1st Infantry Regiment|23 November","inf|list|2|2nd Infantry Regiment|5 December","inf|list|P|Panevėžys Defence Unit|29 December"]),
    G("Army services",["train|list|Q|Quartermaster Department","train|list|S|War Supply Board","medical|list|M|Military Medical Board"])
  ],"November–December 1918");
  R(independence,1919,1,"1st Infantry Regiment · Alytus","inf","reg","Alytus","On the eve of the fighting the regiment had 36 officers, thirteen military officials, a doctor and 678 soldiers. The second battalion’s three companies were still forming.",[first],[
    G("I Battalion · Ignas Musteikis",["inf|co|1|First infantry company","inf|co|2|Second infantry company","mg|co|MG|Machine-gun company"],"inf","bn","I"),
    G("II Battalion · Pranas Tamašauskas",["inf|co|1|First infantry company|Forming","inf|co|2|Second infantry company|Forming","inf|co|3|Third infantry company|Forming"],"inf","bn","II")
  ],"11 February 1919");
  R(independence,1919,"KAU","Kaunas Battalion · operations against the Bermontians","inf","list","Baisogala, Raseiniai and Tauragė","A company drawn from the Kaunas commandant’s office grew into a battalion under Edvardas Adamkavičius. The battalion became the 7th Infantry Regiment in January 1920.",[seventh],[
    G("Field force",["inf|bn|K|Kaunas Battalion"])
  ],"October 1919");
  R(independence,1920,1,"1st Brigade · before conversion to a division","inf","brigade","Ukmergė, Širvintos and Alytus","This January register shows the brigade before its conversion into the 1st Division in February. The 7th Regiment had just formed from the Kaunas Battalion.",[division,seventh,"https://en.wikipedia.org/wiki/1st_Division_%28Lithuania%29"],[
    G("Infantry",["inf|reg|1|1st Infantry Regiment","inf|reg|4|4th Infantry Regiment","inf|reg|7|7th Infantry Regiment · Duke Butigeidis"]),
    G("Attached arms",["cav|co|2|2nd Squadron, 1st Cavalry Regiment","art|co|3|3rd Artillery Battery","art|co|5|5th Artillery Battery"]),
    G("Commandants’ offices",["command|list|U|Ukmergė","command|list|S|Širvintos","command|list|A|Alytus"])
  ],"January 1920");
  R(independence,1920,7,"7th Infantry Regiment · Širvintos","inf","reg","1st Division","On the night of 18–19 November, a selected force of 200 men under Teodoras Balnas moved around the Polish positions. The chart illustrates the parent regiment.",[seventh,division],[
    G("Participating formation",["inf|reg|7|7th Infantry Regiment · Duke Butigeidis"]),
    G("Selected detachment",["inf|list|TB|Balnas detachment|200 men"])
  ],"18–19 November 1920");
  R(interwar,1935,"LT","Restored regiments and technical troops","command","list","Lithuanian Army","Two infantry regiments, a cavalry regiment and an artillery regiment returned to the order of battle in 1935 after disbandment in the 1920s. The army also added specialist units.",[list],[
    G("Reconstituted",["inf|reg|3|3rd Infantry Regiment","inf|reg|6|6th Infantry Regiment","cav|bn|3|3rd Dragoon Regiment","art|list|1|1st Artillery Regiment"]),
    G("New support units",["pioneer|bn|2|2nd Engineer Battalion","aa|bn|AA|Anti-Aircraft Group"])
  ],"1935");
  const garrisons=["Ukmergė","Kaunas and Jonava","Kėdainiai, Raseiniai and Seredžius","Panevėžys and Kupiškis","Aukštoji Panemunė and Prienai","Plungė and Telšiai","Tauragė and Tauragės Naumiestis","Šiauliai and Varniai","Marijampolė and Vilkaviškis"];
  const ordinals=["1st","2nd","3rd","4th","5th","6th","7th","8th","9th"];
  R(interwar,1939,"LT","Lithuanian Army · garrison register","command","army","Lithuania","The September list records three divisions and nine infantry regiments. The regiments below follow the national numerical register. The towns are garrisons before the partial mobilisation of 17 September.",[list,"https://kam.lt/wp-content/uploads/2022/03/Karo-archyvas.-26-asis-tomas.pdf#page=278"],[
    G("Field commands",["inf|list|1|1st Infantry Division","inf|list|2|2nd Infantry Division","inf|list|3|3rd Infantry Division"]),
    G("Line infantry",garrisons.map((place,i)=>"inf|reg|"+(i+1)+"|"+ordinals[i]+" Infantry Regiment|"+place)),
    G("Cavalry",["cav|bn|1|1st Hussar Regiment|Kaunas","cav|bn|2|2nd Uhlan Regiment|Alytus","cav|bn|3|3rd Dragoon Regiment|Tauragė"],"cav"),
    G("Artillery",["art|list|1|1st Artillery Regiment|Ukmergė, Panevėžys, Kupiškis","art|list|2|2nd Artillery Regiment|Kėdainiai, Seredžius, Raseiniai","art|list|3|3rd Artillery Regiment|Marijampolė, Kaunas, Prienai","art|list|4|4th Artillery Regiment|Šiauliai, Tauragė, Plungė, Varniai"],"art"),
    G("Specialist formations",["aa|bn|AA|Anti-Aircraft Group|Kaunas","armor|bn|A|Armoured Group|Radviliškis","train|bn|T|Motor Transport Group|Kaunas","pioneer|bn|1|1st Engineer Battalion|Kaunas","pioneer|bn|2|2nd Engineer Battalion|Radviliškis","signal|bn|S|Signal Battalion|Kaunas"])
  ],"September 1939");
  R(interwar,1939,3,"3rd Infantry Regiment · battalion garrisons","inf","reg","Central Lithuania","The three peacetime battalions occupied separate towns. Earlier mobilisation plans used these battalions as cadres for a fourth division.",[list,"https://kam.lt/wp-content/uploads/2022/03/Karo-archyvas.-26-asis-tomas.pdf#page=278"],[
    G("Line battalions",["inf|bn|I|I Battalion|Kėdainiai","inf|bn|II|II Battalion|Raseiniai","inf|bn|III|III Battalion|Seredžius"])
  ],"September 1939");
  R(interwar,1940,"AA","Air defence and airfield troops","aa","list","Lithuania","The Nafziger inventory records five air defence companies alongside separate searchlight and airfield security units. The return gives no individual airfield assignments.",[march],[
    G("Air Defence Battalion",[1,2,3,4,5].map(n=>"aa|co|"+n+"|Air defence company "+n),"aa","bn","AA"),
    G("Airfield support",["inf|bn|G|Airfields Guard Battalion","aa|list|SL|Searchlight Company","signal|list|O|Observation company"])
  ],"1 March 1940");
  const iron="https://kariuomene.lt/doclib/qcti3f5pfptyxd3m3ej2n93jw17ph7wy#page=9";
  R(restoration,1992,1,"1st Motorised Assault Brigade · Iron Wolf","motor","brigade","Lithuanian Land Forces","The first conscripts went to five battalions and two independent companies. The brigade received the name Iron Wolf at the oath ceremony in Vilnius on 6 June. The Alytus and Marijampolė companies later grew into battalions.",[iron,"https://kariuomene.lt/data/public/uploads/2021/02/lmd_2020_nr.-4_balandis_internetui.pdf#page=7"],[
    G("Initial battalion locations",["Vilnius","Kaunas","Klaipėda","Šiauliai","Tauragė"].map(city=>"motor|bn|"+city.slice(0,2).toUpperCase()+"|"+city+" Battalion"),"motor"),
    G("Separate companies",["motor|co|A|Alytus Company","motor|co|M|Marijampolė Company"],"motor")
  ],"Spring–June 1992");
  R(restoration,1996,"LT","Lithuanian company · BALTBAT","inf","list","Baltic Battalion","In October 1996 BALTBAT became a permanent Baltic infantry battalion. Estonia, Latvia and Lithuania each provided one company. The three partners shared headquarters and logistics.",[baltbat,"https://www.vestnesis.lv/ta/id/209480"],[
    G("National contribution",["inf|co|LT|Lithuanian infantry company"]),
    G("Multinational support",["hq|list|HQ|Joint headquarters and logistics company"])
  ],"October 1996");
  R(restoration,1999,"LP","Lithuanian contribution to LITPOLBAT","motor","list","Alytus · joint headquarters at Orzysz","The bilateral battalion drew Lithuanian personnel from the Alytus motorised infantry battalion. The chart shows the national contributor. Only part of its personnel served in the joint unit.",["https://www.mfa.lt/storage/main/public/uploads/2024/10/lfpr-2001-1.pdf#page=29","https://csis-website-prod.s3.amazonaws.com/s3fs-public/legacy_files/files/media/csis/pubs/2002_lithuaniasecurity.pdf#page=43"],[
    G("Contributing formation",["motor|bn|A|Alytus Motorised Infantry Battalion"],"motor")
  ],"1999");
  R(restoration,2000,"AD","Air Force · ground-based air defence","aa","list","Šiauliai district","The Air Force formed a dedicated air defence battalion in 2000. The company diagram represents an illustrative grouping.",["https://kariuomene.lt/en/structure/air-force/23584"],[
    G("Ground unit",["aa|bn|AD|Air Defence Battalion"],"aa")
  ],"2000");
})();
