"use strict";
(()=>{
  const {R,G}=window.Century;
  const rows=[
    ["early",1900,8,"8th Division · Uri contingent","inf","division","Central Switzerland","The Uri battalion served in Regiment 29 of the 15th Brigade under the militia system that preceded the 1911 reforms.",[["Swiss Army · Field Division 8 history","https://de.wikipedia.org/wiki/Felddivision_8"]],[["15th Brigade · Regiment 29",["inf|bn|87|87th Infantry Battalion|Uri||4"],"inf","reg","29"]],"1900"],
    ["world-war-i",1917,5,"5th Division","inf","division","Swiss border mobilisation","The first four regiments belonged to Infantry Brigades 13 and 14. The final pair served with Mountain Brigade 15. The two-letter codes identify recruiting cantons.",[["Swiss Army · Field Division 6 history","https://de.wikipedia.org/wiki/Felddivision_6"]],[["25th Infantry Regiment",["inf|bn|61|61st Infantry Battalion|SH","inf|bn|62|62nd Infantry Battalion|ZH","inf|bn|98|98th Infantry Battalion|SH/ZH","inf|bn|S6|6th Rifle Battalion|ZH"],"inf","reg","25"],["26th Infantry Regiment",["inf|bn|63|63rd Infantry Battalion|ZH","inf|bn|64|64th Infantry Battalion|ZH","inf|bn|65|65th Infantry Battalion|ZH"],"inf","reg","26"],["27th Infantry Regiment",["inf|bn|67|67th Infantry Battalion|ZH","inf|bn|68|68th Infantry Battalion|ZH","inf|bn|69|69th Infantry Battalion|ZH"],"inf","reg","27"],["28th Infantry Regiment",["inf|bn|66|66th Infantry Battalion|ZH","inf|bn|70|70th Infantry Battalion|ZH","inf|bn|71|71st Infantry Battalion|ZH"],"inf","reg","28"],["29th Mountain Infantry Regiment",["inf|bn|47|47th Mountain Infantry Battalion|OW/NW","inf|bn|72|72nd Mountain Infantry Battalion|SZ","inf|bn|86|86th Mountain Infantry Battalion|SZ"],"inf","reg","29"],["30th Mountain Infantry Regiment",["inf|bn|94|94th Mountain Infantry Battalion|TI","inf|bn|95|95th Mountain Infantry Battalion|TI","inf|bn|96|96th Mountain Infantry Battalion|TI"],"inf","reg","30"]],"1917"],
    ["world-war-i",1917,6,"6th Division","inf","division","Swiss border mobilisation","The first four regiments belonged to Infantry Brigades 16 and 17. The final pair served with Mountain Brigade 18. The two-letter codes identify recruiting cantons.",[["Swiss Army · Field Division 7 history","https://de.wikipedia.org/wiki/Felddivision_7"]],[["31st Infantry Regiment",["inf|bn|73|73rd Infantry Battalion|TG","inf|bn|74|74th Infantry Battalion|TG","inf|bn|75|75th Infantry Battalion|TG"],"inf","reg","31"],["32nd Infantry Regiment",["inf|bn|79|79th Infantry Battalion|SG","inf|bn|80|80th Infantry Battalion|SG","inf|bn|85|85th Infantry Battalion|GL"],"inf","reg","32"],["33rd Infantry Regiment",["inf|bn|78|78th Infantry Battalion|SG","inf|bn|81|81st Infantry Battalion|SG","inf|bn|82|82nd Infantry Battalion|SG"],"inf","reg","33"],["34th Infantry Regiment",["inf|bn|83|83rd Infantry Battalion|AR","inf|bn|84|84th Infantry Battalion|AR/AI","inf|bn|S7|7th Rifle Battalion|GR/TG"],"inf","reg","34"],["35th Mountain Infantry Regiment",["inf|bn|76|76th Mountain Infantry Battalion|SG","inf|bn|77|77th Mountain Infantry Battalion|SG","inf|bn|S8|8th Rifle Battalion|AR/SG"],"inf","reg","35"],["36th Mountain Infantry Regiment",["inf|bn|91|91st Mountain Infantry Battalion|GR","inf|bn|92|92nd Mountain Infantry Battalion|GR","inf|bn|93|93rd Mountain Infantry Battalion|GR"],"inf","reg","36"]],"1917"],
    ["interwar",1938,8,"8th Division · Mountain infantry","inf","division","Central Switzerland","The 1938 reorganisation restored the division. The 47th Battalion drew two companies from Obwalden and one from Nidwalden.",[["Swiss Army · Field Division 8 history","https://de.wikipedia.org/wiki/Felddivision_8"]],[["19th Mountain Infantry Regiment",["inf|bn|41|41st Mountain Infantry Battalion|LU||3","inf|bn|42|42nd Mountain Infantry Battalion|LU||3"],"inf","reg","19"],["20th Mountain Infantry Regiment",["inf|bn|45|45th Mountain Infantry Battalion|LU||3","inf|bn|47|47th Mountain Infantry Battalion|OW/NW||3"],"inf","reg","20"],["37th Mountain Infantry Regiment",["inf|bn|S6|6th Rifle Battalion|ZH||3","inf|bn|S11|11th Rifle Battalion|ZH||3","inf|bn|48|48th Mountain Infantry Battalion|ZG||3"],"inf","reg","37"],["81st Mountain Infantry Regiment",["inf|bn|43|43rd Mountain Infantry Battalion|LU||3","inf|bn|44|44th Mountain Infantry Battalion|LU||3"],"inf","reg","81"]],"1938"],
    ["world-war-ii",1940,1,"1st Division","inf","division","Fribourg","The May mobilisation chart identifies these infantry battalions, artillery and supporting units. S marks a rifle battalion. Most infantry battalions have four companies.",[["L. Niehorster · WWII armed forces · div_01.html","https://www.niehorster.org/083_switzerland/40-05-11_oob/div_01.html"]],[["2nd Infantry Regiment",["inf|bn|4|4th Infantry Battalion|||4","inf|bn|5|5th Infantry Battalion|||4","inf|bn|III|III Battalion, 183rd Infantry Regiment|Attached to Regiment 2"],"inf","reg","2"],["7th Mountain Infantry Regiment",["inf|bn|14|14th Mountain Infantry Battalion|||4","inf|bn|15|15th Mountain Infantry Battalion|||4","inf|bn|16|16th Mountain Infantry Battalion|||4"],"inf","reg","7"],["1st Field Artillery Regiment",["art|bn|1|1st Field Artillery Battalion|75 mm field guns","art|bn|2|2nd Field Artillery Battalion|75 mm field guns","art|bn|3|3rd Field Artillery Battalion|75 mm field guns"],"art","reg","1"],["Division troops",["pioneer|bn|1|1st Combat Engineer Battalion","medical|bn|1|1st Medical Battalion","hq|co|1|1st Headquarters Security Company"]]],"11 May 1940"],
    ["world-war-ii",1940,2,"2nd Division","inf","division","Jura","The May mobilisation chart identifies these infantry battalions, artillery and supporting units. S marks a rifle battalion. Most infantry battalions have four companies.",[["L. Niehorster · WWII armed forces · div_02.html","https://www.niehorster.org/083_switzerland/40-05-11_oob/div_02.html"]],[["1st Infantry Regiment",["inf|bn|S3|3rd Rifle Battalion|||4","inf|bn|17|17th Infantry Battalion|||4","inf|bn|101|101st Infantry Battalion|||4"],"inf","reg","1"],["8th Infantry Regiment",["inf|bn|18|18th Infantry Battalion|||4","inf|bn|19|19th Infantry Battalion|||4","inf|bn|20|20th Infantry Battalion|||4"],"inf","reg","8"],["13th Infantry Regiment",["inf|bn|25|25th Infantry Battalion|||4","inf|bn|26|26th Infantry Battalion|||4","inf|bn|27|27th Infantry Battalion|||4"],"inf","reg","13"],["2nd Field Artillery Regiment",["art|bn|4|4th Field Artillery Battalion|75 mm field guns","art|bn|5|5th Field Artillery Battalion|75 mm field guns","art|bn|6|6th Field Artillery Battalion|75 mm field guns"],"art","reg","2"],["Division troops",["pioneer|bn|2|2nd Combat Engineer Battalion","medical|bn|2|2nd Medical Battalion","hq|co|2|2nd Headquarters Security Company"]]],"11 May 1940"],
    ["world-war-ii",1940,3,"3rd Division","inf","division","Aarau","The May mobilisation chart identifies these infantry battalions, artillery and supporting units. S marks a rifle battalion. Most infantry battalions have four companies.",[["L. Niehorster · WWII armed forces · div_03.html","https://www.niehorster.org/083_switzerland/40-05-11_oob/div_03.html"]],[["14th Mountain Infantry Regiment",["inf|bn|28|28th Mountain Infantry Battalion|||4","inf|bn|29|29th Mountain Infantry Battalion|||4","inf|bn|30|30th Mountain Infantry Battalion|||4"],"inf","reg","14"],["15th Mountain Infantry Regiment",["inf|bn|31|31st Mountain Infantry Battalion|||4","inf|bn|32|32nd Mountain Infantry Battalion|||4","inf|bn|33|33rd Mountain Infantry Battalion|||4"],"inf","reg","15"],["16th Mountain Infantry Regiment",["inf|bn|37|37th Mountain Infantry Battalion|||4","inf|bn|38|38th Mountain Infantry Battalion|||4","inf|bn|39|39th Mountain Infantry Battalion|||4"],"inf","reg","16"],["3rd Field Artillery Regiment",["art|bn|7|7th Field Artillery Battalion|75 mm field guns","art|bn|8|8th Field Artillery Battalion|75 mm field guns","art|bn|9|9th Field Artillery Battalion|75 mm field guns"],"art","reg","3"],["Division troops",["pioneer|bn|3|3rd Combat Engineer Battalion","medical|bn|3|3rd Medical Battalion","hq|co|3|3rd Headquarters Security Company"]]],"11 May 1940"],
    ["world-war-ii",1940,4,"4th Division","inf","division","Sissach","The May mobilisation chart identifies these infantry battalions, artillery and supporting units. S marks a rifle battalion. Most infantry battalions have four companies.",[["L. Niehorster · WWII armed forces · div_04.html","https://www.niehorster.org/083_switzerland/40-05-11_oob/div_04.html"]],[["11th Infantry Regiment",["inf|bn|49|49th Infantry Battalion|||4","inf|bn|50|50th Infantry Battalion|||4","inf|bn|51|51st Infantry Battalion|||4"],"inf","reg","11"],["21st Infantry Regiment",["inf|bn|52|52nd Infantry Battalion|||4","inf|bn|53|53rd Infantry Battalion|||4","inf|bn|90|90th Infantry Battalion|||4"],"inf","reg","21"],["22nd Infantry Regiment",["inf|bn|54|54th Infantry Battalion|||4","inf|bn|97|97th Infantry Battalion|||4","inf|bn|99|99th Infantry Battalion|||4"],"inf","reg","22"],["76th Infantry Regiment",["inf|bn|138|138th Infantry Battalion|||4","inf|bn|139|139th Infantry Battalion|||4","inf|bn|140|140th Infantry Battalion|||4"],"inf","reg","76"],["4th Field Artillery Regiment",["art|bn|10|10th Field Artillery Battalion|75 mm field guns","art|bn|11|11th Field Artillery Battalion|75 mm field guns","art|bn|12|12th Field Artillery Battalion|75 mm field guns"],"art","reg","4"],["Division troops",["pioneer|bn|4|4th Combat Engineer Battalion","medical|bn|4|4th Medical Battalion","hq|co|4|4th Headquarters Security Company"]]],"11 May 1940"],
    ["world-war-ii",1940,5,"5th Division","inf","division","Lenzburg","The May mobilisation chart identifies these infantry battalions, artillery and supporting units. S marks a rifle battalion. Most infantry battalions have four companies.",[["L. Niehorster · WWII armed forces · div_05.html","https://www.niehorster.org/083_switzerland/40-05-11_oob/div_05.html"]],[["4th Infantry Regiment",["inf|bn|103|103rd Infantry Battalion|||4","inf|bn|104|104th Infantry Battalion|||4","inf|bn|105|105th Infantry Battalion|||4"],"inf","reg","4"],["23rd Infantry Regiment",["inf|bn|55|55th Infantry Battalion|||4","inf|bn|56|56th Infantry Battalion|||4","inf|bn|57|57th Infantry Battalion|||4"],"inf","reg","23"],["24th Infantry Regiment",["inf|bn|S4|4th Rifle Battalion|||4","inf|bn|46|46th Infantry Battalion|||4","inf|bn|102|102nd Infantry Battalion|||4"],"inf","reg","24"],["5th Field Artillery Regiment",["art|bn|13|13th Field Artillery Battalion|75 mm field guns","art|bn|14|14th Field Artillery Battalion|75 mm field guns","art|bn|15|15th Field Artillery Battalion|75 mm field guns"],"art","reg","5"],["Division troops",["pioneer|bn|5|5th Combat Engineer Battalion","medical|bn|5|5th Medical Battalion","hq|co|5|5th Headquarters Security Company"]]],"11 May 1940"],
    ["world-war-ii",1940,6,"6th Division","inf","division","Bonstetten","The May mobilisation chart identifies these infantry battalions, artillery and supporting units. S marks a rifle battalion. Most infantry battalions have four companies.",[["L. Niehorster · WWII armed forces · div_06.html","https://www.niehorster.org/083_switzerland/40-05-11_oob/div_06.html"]],[["25th Infantry Regiment",["inf|bn|62|62nd Infantry Battalion|||4","inf|bn|98|98th Infantry Battalion|||4","inf|bn|106|106th Infantry Battalion|||4"],"inf","reg","25"],["27th Infantry Regiment",["inf|bn|67|67th Infantry Battalion|||4","inf|bn|68|68th Infantry Battalion|||4","inf|bn|69|69th Infantry Battalion|||4"],"inf","reg","27"],["28th Infantry Regiment",["inf|bn|66|66th Infantry Battalion|||4","inf|bn|70|70th Infantry Battalion|||4","inf|bn|71|71st Infantry Battalion|||4"],"inf","reg","28"],["6th Field Artillery Regiment",["art|bn|16|16th Field Artillery Battalion|75 mm field guns","art|bn|17|17th Field Artillery Battalion|75 mm field guns","art|bn|18|18th Field Artillery Battalion|75 mm field guns"],"art","reg","6"],["Division troops",["pioneer|bn|6|6th Combat Engineer Battalion","medical|bn|6|6th Medical Battalion","hq|co|6|6th Headquarters Security Company"]]],"11 May 1940"],
    ["world-war-ii",1940,7,"7th Division","inf","division","Einsiedeln","The May mobilisation chart identifies these infantry battalions, artillery and supporting units. S marks a rifle battalion. Most infantry battalions have four companies.",[["L. Niehorster · WWII armed forces · div_07.html","https://www.niehorster.org/083_switzerland/40-05-11_oob/div_07.html"]],[["31st Infantry Regiment",["inf|bn|73|73rd Infantry Battalion|||4","inf|bn|74|74th Infantry Battalion|||4","inf|bn|76|76th Infantry Battalion|||4"],"inf","reg","31"],["33rd Infantry Regiment",["inf|bn|80|80th Infantry Battalion|||4","inf|bn|81|81st Infantry Battalion|||4","inf|bn|82|82nd Infantry Battalion|||4"],"inf","reg","33"],["34th Infantry Regiment",["inf|bn|79|79th Infantry Battalion|||4","inf|bn|83|83rd Infantry Battalion|||4","inf|bn|84|84th Infantry Battalion|||4"],"inf","reg","34"],["7th Field Artillery Regiment",["art|bn|19|19th Field Artillery Battalion|75 mm field guns","art|bn|20|20th Field Artillery Battalion|75 mm field guns","art|bn|21|21st Field Artillery Battalion|75 mm field guns"],"art","reg","7"],["Division troops",["pioneer|bn|7|7th Combat Engineer Battalion","medical|bn|7|7th Medical Battalion","hq|co|7|7th Headquarters Security Company"]]],"11 May 1940"],
    ["world-war-ii",1940,8,"8th Division","inf","division","Aargau","The May mobilisation chart identifies these infantry battalions, artillery and supporting units. S marks a rifle battalion. Most infantry battalions have four companies.",[["L. Niehorster · WWII armed forces · div_08.html","https://www.niehorster.org/083_switzerland/40-05-11_oob/div_08.html"]],[["19th Mountain Infantry Regiment",["inf|bn|41|41st Mountain Infantry Battalion|||4","inf|bn|42|42nd Mountain Infantry Battalion|||4","inf|bn|43|43rd Mountain Infantry Battalion|||4"],"inf","reg","19"],["20th Mountain Infantry Regiment",["inf|bn|44|44th Mountain Infantry Battalion|||4","inf|bn|45|45th Mountain Infantry Battalion|||4","inf|bn|47|47th Mountain Infantry Battalion|||4"],"inf","reg","20"],["37th Mountain Infantry Regiment",["inf|bn|S6|6th Rifle Battalion|||4","inf|bn|S11|11th Rifle Battalion|||4","inf|bn|48|48th Mountain Infantry Battalion|||4"],"inf","reg","37"],["81st Mountain Infantry Regiment",["inf|bn|152|152nd Mountain Infantry Battalion|||4","inf|bn|153|153rd Mountain Infantry Battalion|||4","inf|bn|180|180th Mountain Infantry Battalion|||4"],"inf","reg","81"],["8th Field Artillery Regiment",["art|bn|22|22nd Field Artillery Battalion|75 mm field guns","art|bn|23|23rd Field Artillery Battalion|75 mm field guns","art|bn|24|24th Field Artillery Battalion|75 mm field guns"],"art","reg","8"],["Division troops",["pioneer|bn|8|8th Combat Engineer Battalion","medical|bn|8|8th Medical Battalion","hq|co|8|8th Headquarters Security Company"]]],"11 May 1940"],
    ["world-war-ii",1940,9,"9th Division","inf","division","St Gotthard","The May mobilisation chart identifies these infantry battalions, artillery and supporting units. S marks a rifle battalion. Most infantry battalions have four companies.",[["L. Niehorster · WWII armed forces · div_09.html","https://www.niehorster.org/083_switzerland/40-05-11_oob/div_09.html"]],[["12th Mountain Infantry Regiment",["inf|bn|S10|10th Rifle Battalion|||4","inf|bn|87|87th Mountain Infantry Battalion|||4","inf|bn|109|109th Mountain Infantry Battalion|||4"],"inf","reg","12"],["21st Heavy Artillery Regiment",["heavy|bn|41|41st Howitzer Battalion|120 mm","heavy|bn|42|42nd Howitzer Battalion|120 mm"],"heavy","reg","21"],["Detached regiments",["inf|list|29|29th Mountain Infantry Regiment|Dietikon Group","inf|list|65|65th Territorial Regiment|St Gotthard Fortress","inf|list|78|78th Territorial Regiment|St Gotthard Fortress"]],["Division troops",["pioneer|bn|9|9th Combat Engineer Battalion","medical|bn|9|9th Medical Battalion","hq|co|9|9th Headquarters Security Company"]]],"11 May 1940"],
    ["cold-war",1987,6,"6th Field Division","inf","division","Zurich","The division history lists these regiments and battalions under the late Cold War structure. The order of battle shows their wartime roles in the militia army.",[["Swiss Army · Field Division 6 history","https://de.wikipedia.org/wiki/Felddivision_6"],["Swiss Army · Army 61","https://de.wikipedia.org/wiki/Armee_61"]],[["Field formations",["inf|reg|26|26th Infantry Regiment","inf|reg|28|28th Infantry Regiment","inf|reg|54|54th Infantry Regiment","armor|bn|6|6th Tank Battalion","armor|bn|23|23rd Tank Battalion","inf|reg|4|4th Airport Regiment|Zurich Airport"]],["Support",["art|reg|6|6th Artillery Regiment","aa|bn|6|6th Light Air Defence Battalion","pioneer|reg|4|4th Engineer Regiment"]]],"1987"],
    ["cold-war",1987,7,"7th Field Division","inf","division","Eastern Switzerland","The division history lists these regiments and battalions under the late Cold War structure. The order of battle shows their wartime roles in the militia army.",[["Swiss Army · Field Division 7 history","https://de.wikipedia.org/wiki/Felddivision_7"],["Swiss Army · Army 61","https://de.wikipedia.org/wiki/Armee_61"]],[["Field formations",["inf|reg|31|31st Infantry Regiment","inf|reg|33|33rd Infantry Regiment","inf|reg|34|34th Infantry Regiment","armor|bn|7|7th Tank Battalion"]],["Support",["art|reg|7|7th Artillery Regiment","aa|bn|7|7th Light Air Defence Battalion","pioneer|reg|7|7th Engineer Regiment"]]],"1987"],
    ["post-cold-war",1995,"95","Army 95 · Field corps","command","corps","Swiss Plateau","The 1995 field corps model was common to the 1st, 2nd and 4th Corps. Unit numbers below corps level identify slots in that model.",[["Swiss Army · Army 95 organisation","https://de.wikipedia.org/wiki/Armee_95"]],[["Field division 1",["inf|reg|1|1st Infantry Regiment","inf|reg|2|2nd Infantry Regiment","inf|reg|3|3rd Infantry Regiment","art|reg|A|Self-propelled howitzer regiment"],"inf","division","1"],["Field division 2",["inf|reg|1|1st Infantry Regiment","inf|reg|2|2nd Infantry Regiment","inf|reg|3|3rd Infantry Regiment","art|reg|A|Self-propelled howitzer regiment"],"inf","division","2"],["Corps troops",["armor|list|P|Armoured brigade","inf|reg|R|Cyclist regiment","art|reg|A|Artillery regiment","pioneer|reg|G|Engineer regiment","signal|reg|S|Signal regiment","inf|reg|F|Fortress regiment","train|list|T|Territorial division"]]],"1995"],
  ];
  for(const [period,y,code,title,kind,level,station,note,sources,groups,date] of rows){
    R(period,y,code,title,kind,level,station,note,sources,groups.map(g=>G(...g)),date);
  }

  R("post-cold-war",1997,"UNM","UNMOT · UN Mission of Observers in Tajikistan","command","list","Tajikistan",
    "The mission comprised 28 military observers from nine countries and 54 civilian staff.",
    [["UN Security Council · S/1997/198, paragraph on mission strength","https://digitallibrary.un.org/record/231795/files/S_1997_198-EN.pdf#page=3"]],[
      G("National contingent",[
        {kind:"command",level:"co",short:"O",title:"Military observers",roll:[["Observers",5,"officer",1]],note:"5 personnel in the national return."}
      ],"command")
    ],"March 1997");
  R("post-cold-war",1998,"UNO","UNOMIG · UN Observer Mission in Georgia","command","list","Georgia",
    "The mission reported 98 military observers. This detail shows only the national contribution.",
    [["UN Security Council · S/1998/1012, annex","https://digitallibrary.un.org/record/262837/files/S_1998_1012-EN.pdf#page=13"]],[
      G("National contingent",[
        {kind:"command",level:"co",short:"O",title:"Military observers",roll:[["Observers",4,"officer",1]],note:"4 personnel in the national return."}
      ],"command")
    ],"23 October 1998");

  R("early",1911,"G","Mountain brigades · Truppenordnung 1911","inf","list","Alpine districts",
    "The reorganisation created four mountain brigades with 21 battalions in total. Each brigade belonged to a field division.",
    [["Swiss 3rd Division · mountain formations under TO 11","https://de.wikipedia.org/wiki/Felddivision_3"]],[
      G("Divisional assignments",[
        "inf|list|3|Mountain Brigade 3|1st Division · Valais and Vaud",
        "inf|list|9|Mountain Brigade 9|3rd Division · Bernese Oberland",
        "inf|list|15|Mountain Brigade 15|5th Division · central Switzerland and Ticino",
        "inf|list|18|Mountain Brigade 18|6th Division · Graubünden"
      ],"inf")
    ]);
  R("cold-war",1962,"12","12th Mountain Division · Army 61","inf","division","3rd Mountain Army Corps",
    "The former 12th Mountain Brigade expanded into a division. The two artillery regiments remained separate until 1979.",
    [["Festung Oberland · Gebirgsdivision 12","https://www.festung-oberland.ch/bunker_festungen/gebirgsdivision-12/"]],[
      G("Mountain infantry",[
        "inf|reg|35|Mountain Infantry Regiment 35|St. Gallen and Glarus",
        "inf|reg|36|Mountain Infantry Regiment 36|Graubünden",
        "inf|reg|37|Mountain Infantry Regiment 37|Zurich"
      ],"inf"),
      G("Artillery and support",[
        "art|reg|12|Artillery Regiment 12",
        "art|reg|16|Artillery Regiment 16",
        "pioneer|list|E|Engineers",
        "signal|list|S|Signals",
        "at|list|AT|Anti-tank troops",
        "aa|list|AD|Air defence",
        "train|list|T|Train troops"
      ],"art")
    ]);

  R("world-war-ii",1939,"11","Mountain Brigade 11","inf","brigade","Upper Valais · Simplon and Grimsel",
    "The mobilisation order assigned the Simplon sector to the brigade. The three mountain regiments are shown separately from the border regiment formed later. Personnel below the named units are illustrative.",
    [["Festung Oberland · Mountain Brigade 11 and its wartime organisation","https://www.festung-oberland.ch/sperren/grenzbrigade-11/"]],[
      G("Mountain Infantry Regiment 10",[
        "inf|bn|110|Battalion 110 · Mountain Fusiliers",
        "inf|bn|40|Battalion 40 · Mountain Fusiliers"
      ],"inf"),
      G("Mountain Infantry Regiment 17",[
        "inf|bn|34|Mountain Fusilier Battalion 34|Simmental",
        "inf|bn|35|Mountain Fusilier Battalion 35|Kandertal",
        "inf|bn|36|Mountain Fusilier Battalion 36|Oberhasli"
      ],"inf"),
      G("Mountain Infantry Regiment 18",[
        "inf|bn|88|Battalion 88 · Mountain Fusiliers",
        "inf|bn|89|Battalion 89 · Mountain Fusiliers",
        "recon|co|41|Cyclist Company 41",
        "art|co|11|Motor Infantry Gun Company 11",
        "recon|co|11|Motorcycle Company 11",
        "mg|co|11|Motor Machine Gun Company 11"
      ],"inf"),
      G("Mountain Artillery Group 3",[
        "art|co|3|Mountain Battery 3",
        "art|co|7|Mountain Battery 7"
      ],"art"),
      G("Motor Gun Group 27",[
        "art|co|78|Motor Gun Battery 78",
        "art|co|77|Motor Gun Battery 77"
      ],"art")
    ],"September 1939");
  R("world-war-i",1914,"K","Cavalry Division · August deployment","cav","division","Swiss frontier mobilisation",
    "The first wartime allocation combined Cavalry Brigades 2 and 4. Brigade 3 appears separately in the order and is excluded here.",
    [["General Wille · report on active service, initial deployment","https://www.fschuppisser.ch/ch1wk/willeberichtaktivdienst.pdf#page=159"]],[
      G("Mounted brigades",[
        "cav|list|2|Cavalry Brigade 2",
        "cav|list|4|Cavalry Brigade 4"
      ],"cav")
    ],"August 1914");
  const fieldCompanies1936=()=>[
    ...[1,2,3].map(n=>({kind:"inf",short:String(n),title:"Rifle Company "+n,
      layout:{platoons:4,groups:5,sizes:[9,9,9,8,8],branches:["inf","inf","inf","mg","mg"]},
      note:"Four platoons. Each automatic rifle group carries one automatic rifle. Command figures are illustrative."})),
    {kind:"mg",short:"MG",title:"Machine Gun Company",
      layout:{platoons:3,strength:3,crew:4,echelon:"section"},
      note:"Three sections of three guns. Crew figures are illustrative."}
  ];
  R("interwar",1936,"EL","First-line infantry regiment · field establishment","inf","reg","Elite infantry · standard regiment",
    "Of the 37 first-line infantry regiments, all but one had three battalions. Each rifle platoon had three nine-man rifle groups and two eight-man automatic rifle groups. The machine-gun company had nine guns. Leaders and crew strengths are illustrative.",
    [["League of Nations · Armaments Year-Book 1937 · Switzerland","https://deriv.nls.uk/dcn23/1952/8738/195287389.23.pdf#page=790"],
      ["League of Nations · Swiss infantry companies and platoons, p. 781","https://deriv.nls.uk/dcn23/1952/8738/195287389.23.pdf#page=791"]],[
      G("Field battalions",[
        {kind:"inf",level:"bn",short:"1",title:"Rifle Battalion 1",subunits:fieldCompanies1936()},
        {kind:"inf",level:"bn",short:"2",title:"Rifle Battalion 2",subunits:fieldCompanies1936()},
        {kind:"inf",level:"bn",short:"3",title:"Rifle Battalion 3",subunits:fieldCompanies1936()}
      ],"inf")
    ]);
})();
