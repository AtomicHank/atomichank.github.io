"use strict";
(()=>{
  const {R,G}=window.Century;
  const early=["National Taiwan Library · garrison table 2-1-7, 1907","https://www.ntl.edu.tw/public/ntl/4216/%E6%B2%88%E6%98%B1%E5%BB%B7%E5%85%A8%E6%96%87.pdf#page=53"];
  const luzon=["US Army · The Fall of the Philippines, Luzon landings","https://www.ibiblio.org/hyperwar/USA/USA-P-PI/USA-P-PI-6.html"];
  const formosa=["Nafziger collection · 10th Area Army, Formosa, July 1945","https://cgsc.contentdm.oclc.org/digital/api/collection/p15040coll6/id/4296/download#page=1"];
  const kin=["Guningtou · deployment of the 3rd Tank Regiment","https://en.wikipedia.org/wiki/Battle_of_Guningtou"];
  const battle=["Taiwan Ministry of National Defense · Kinmen and Dengbu, 1949","https://www.mnd.gov.tw/NewUpload/201910/p7-28_281162.pdf#page=3"];
  const tank=["M5A1 Stuart · profile and crew","https://www.wardrawings.be/WW2/Files/1-Vehicles/Allies/1-USA/01-LightTanks/M3-M5Stuart/Data/M5A1.htm"];
  const equipment=["US Army · artillery profiles, TM 9-3305","https://www.military-references.com/wp-content/uploads/books/artillery/general/Army_Principles_of_Artillery_Weapons_TM-9-3305_1981.pdf#page=18"];
  const bulldog=["Norfolk Tank Museum · M41 Walker Bulldog","https://norfolktankmuseum.co.uk/walker-bulldog-m41-light-tank/"];
  const aid=["US Army Center of Military History · Taiwan emergency, 1958","https://history.army.mil/portals/143/Images/Publications/catalog/45-6.pdf#page=286"];
  const east=["Republic of China Army · Eastern Defense Command infantry battalion lineage","https://army.mnd.gov.tw/GoldenAward/hdc/unit_listno11.html"];
  const at=["Republic of China Army · anti-armour company lineage","https://army.mnd.gov.tw/GoldenAward/hdc/unit_listno12.html"];

  R("garrison",1907,"T","Taiwan garrison · Japanese Army","command","list","Taipei and Tainan",
    "The November table puts the two infantry headquarters in Taipei and Tainan. The field artillery battalion served alongside separate fortress artillery at Keelung and Magong.",[early],[
      G("Infantry garrisons",["inf|reg|N|Northern regiment · Taipei","inf|reg|S|Southern regiment · Tainan"]),
      G("Artillery",["art|bn|F|Garrison field artillery battalion","heavy|bn|K|Keelung fortress artillery","heavy|bn|M|Magong fortress artillery"],"art")
    ],"17 November 1907","jp");
  R("world-war-ii",1941,"2","2nd Formosa Infantry Regiment","inf","reg","48th Division · northern Luzon",
    "For the landings, the regiment split its first battalion between two detachments. The half-battalions appear as entries to avoid duplicating a complete battalion chart.",[luzon],[
      G("Tanaka Detachment · Aparri",["hq|list|HQ|Regimental headquarters","inf|bn|II|2nd Battalion","inf|list|I|Half of the 1st Battalion"]),
      G("Kanno Detachment · Vigan",["inf|bn|III|3rd Battalion","inf|list|I|Remaining half of the 1st Battalion"])
    ],"December 1941","jp");
  R("world-war-ii",1945,"9","9th Division · 10th Area Army","inf","division","Formosa",
    "The July order of battle lists 36 mountain guns of 75 mm in the artillery regiment. The nine four-gun batteries illustrate one distribution of that total.",[formosa],[
      G("Infantry regiments",["inf|reg|7|7th Infantry Regiment","inf|reg|19|19th Infantry Regiment","inf|reg|35|35th Infantry Regiment"]),
      G("Divisional units",["cav|reg|9|9th Cavalry Regiment","art|reg|9|9th Mountain Artillery Regiment|36 mountain guns|3|3","pioneer|reg|9|9th Engineer Regiment","signal|list|9|9th Signal Unit","train|reg|9|9th Transport Regiment"],"support")
    ],"July 1945","jp");
  R("kinmen",1949,"3","Guningtou · tanks at Lungkou","armor","list","Kinmen",
    "Three tanks from 1st Company stood near the landing area. The plate shows only this group. The adjacent infantry divisions provide the wider setting.",[kin,battle,tank],[
      G("3rd Tank Regiment · 1st Battalion",[{kind:"armor",level:"co",short:"1",title:"1st Company · Lungkou detachment",roll:[["M5A1 Stuart",3,"stuart"],["Crews · four per tank",12,"soldier"]],companyRoll:true,note:"Three light tanks. The crews use the standard four-man complement."}],"armor"),
      G("Greater Kinmen",["command|list|22|22nd Army Corps headquarters","inf|list|45|45th Division","inf|list|201|201st Division"])
    ],"25 October 1949","roc");
  R("strait",1958,"A","Taiwan emergency · artillery reinforcements","art","list","Taiwan Strait",
    "The US Army recorded shipments of 36 guns of 155 mm, twelve 8-inch howitzers and twelve 240 mm howitzers. These totals describe the shipment to Taiwan. They do not establish which weapons reached Kinmen.",[aid,equipment,bulldog],[
      G("Artillery shipments",[{kind:"art",level:"co",short:"155",title:"155 mm guns",roll:[["Guns",36,"longtom"]],note:"36 guns. The profile illustrates the 155 mm class."},
        {kind:"heavy",level:"co",short:"8",title:"8-inch howitzers",roll:[["Howitzers",12,"how203"]],note:"12 howitzers on wheeled carriages."},
        {kind:"heavy",level:"co",short:"240",title:"240 mm howitzers",roll:[["Howitzers",12,"how240"]],note:"12 heavy howitzers. The silhouette shows the gun in its firing position."}],"art"),
      G("Armoured reinforcement",[{kind:"armor",level:"co",short:"41",title:"M41 Walker Bulldog",roll:[["Light tanks",66,"m41"]],note:"66 light tanks to replace the older M5s."}],"armor")
    ],"1958 crisis","roc");
  for(const [year,parent,number,note] of [
    [1982,"201st Division",6,"The Army combined personnel from the 10th and 305th divisions to form this battalion."],
    [1989,"628th Infantry Brigade",6,"The eastern command took the reorganised battalion under the 628th Infantry Brigade."],
    [1999,"128th Infantry Brigade",3,"On 1 January the 6th Battalion of the 628th became the 3rd Battalion of the 128th at Beipu."]
  ]){
    R(year<1990?"divisions":"brigades",year,String(number),parent+" · infantry battalion","inf","bn","Eastern Taiwan",
      note+" The numbered companies illustrate the battalion structure.",[east],[
        G(parent,["inf|bn|"+number+"|"+(number===6?"6th":"3rd")+" Infantry Battalion"])
      ],String(year),"roc");
  }
  R("brigades",2000,"128","128th Infantry Brigade · anti-armour company","at","co","Hualien",
    "The brigade formed the company in 2000. It later passed to the eastern defence command. Weapons and crews illustrate its role.",[at],[
      G("Brigade troops",["at|co|AT|Anti-armour company"],"at")
    ],"2000","roc");
  R("garrison",1927,"T","Taiwan Army · reorganised garrison","command","list","Taipei, Tainan and eastern Taiwan",
    "The June reorganisation left about 5,000 Japanese troops in Taiwan. Two infantry regiments held the main garrisons and detached companies to the east. The Taipei mountain artillery battalion became a regiment in June 1936.",
    [["Lin Yi-hung · Research in Taiwan Studies 27, table 3, p. 79","https://www.ntl.edu.tw/public/Attachment/2959312346.pdf#page=13"]],[
      G("1st Taiwan Infantry Regiment · Taipei",["inf|co|Y|Yilan garrison company","inf|co|S|Su’ao garrison company","inf|list|T|Taichung detachment"],"inf","reg","1"),
      G("2nd Taiwan Infantry Regiment · Tainan",["inf|co|T|Taitung garrison company","inf|co|Y|Yuli garrison company","inf|list|H|Hualien port detachment"],"inf","reg","2"),
      G("Supporting arms",["art|bn|M|Taiwan Mountain Artillery Battalion · Taipei","heavy|reg|K|Keelung Heavy Artillery Regiment","heavy|reg|M|Magong Heavy Artillery Regiment","airforce|list|8|8th Air Regiment · Pingtung"],"art")
    ],"June 1927","jp");
  R("kinmen",1955,"Y","Yijiangshan Islands · garrison","inf","list","Dachen approaches, Zhejiang coast",
    "Wang Shengming commanded a garrison of 1,030. The Taiwan defence ministry table assigns four companies to the 4th Assault Battalion and lists two attached companies. The chart keeps the attachments separate from their parent battalions.",
    [["Ministry of National Defense · Army Academic Bimonthly, table 4, p. 141","https://www.mnd.gov.tw/File/22028#page=11"],["Ministry of National Defense · Yijiangshan landings on 18 January","https://www.mnd.gov.tw/File/21587#page=9"]],[
      G("4th Assault Battalion",["inf|bn|4|4th Assault Battalion|Four companies|0|4"],"inf","bn","4"),
      G("Attached companies",["inf|co|4|4th Company · 2nd Assault Battalion","art|co|4|4th Battery · Artillery Battalion"])
    ],"18 January 1955","roc");
  R("strait",1965,"W","Republic of China Navy · Wuqiu relief force","navy","list","Taiwan Strait",
    "Mai Bingkun led two ships sent to Wuqiu. The Republic of China account describes a mission to evacuate injured soldiers. The vessel silhouettes show the size of the force and use the same patrol-ship outline for both hulls.",
    [["Battle of East Chongwu · Wuqiu force and commanders","https://en.wikipedia.org/wiki/Battle_of_East_Chongwu"]],[
      G("Wuqiu detachment",[{"kind":"navy","level":"co","short":"W","title":"Ships under Mai Bingkun","roll":[["ROCS Lin Huai · Chen Dekui",1,"ship"],["ROCS Shan Hai · Zhu Puhua",1,"ship"]],"note":"","companyRoll":false}],"navy")
    ],"November 1965","roc");
})();
