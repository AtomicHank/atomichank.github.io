"use strict";
(()=>{
  const {R,G}=window.Century;
  const history=["Icelandic Coast Guard · Institutional history","https://www.lhg.is/um-okkur/sagan/"];
  const origins=["Landhelgisgæsla Íslands · First patrol vessels","https://www.lhg.is/wp-content/uploads/2025/01/LHG-Yfirlitsritid.pdf#page=18"];
  const fleet=["Icelandic Coast Guard · Historic vessels","https://en.wikipedia.org/wiki/Icelandic_Coast_Guard"];
  const ships=(names)=>names.map((name,i)=>"navy|list|"+(i+1)+"|"+name);
  const flotilla=(short,title,roll)=>({kind:"navy",level:"co",short,title,roll,note:"Each silhouette represents one vessel in the listed group. The profiles are schematic."});
  R("coast-guard",1926,"LG","Icelandic Coast Guard · founding vessels","navy","list","Icelandic waters",
    "The government took over Þór on 1 July. Óðinn, a purpose-built patrol ship, had arrived from Denmark in June.",[history,origins,fleet],[
      G("Coast Guard vessels",[flotilla("LG","Founding vessels",[["Þór · converted trawler",1,"trawler"],["Óðinn · patrol ship",1,"ship"]]),"navy|list|Þ|Þór|Former Westman Islands rescue vessel","navy|list|Ó|Óðinn|Two 57 mm guns"])
    ],"1 July 1926");
  R("coast-guard",1929,"LG","Fleet expansion · Ægir","navy","list","Icelandic waters",
    "The coastal defence ship Ægir joined the fleet on 14 July. The ship names recurred in later generations of Coast Guard vessels.",[history,origins,fleet],[
      G("Patrol vessels",[flotilla("LG","The first three vessels",[["Þór",1,"trawler"],["Óðinn and Ægir",2,"ship"]]),...ships(["Þór","Óðinn","Ægir"])])
    ],"July 1929");
  R("world-war-ii",1940,"49","49th (West Riding) Infantry Division","inf","division","British garrison · Iceland",
    "Britain occupied Iceland in May. The British garrison expanded as the 146th Brigade joined the 147th, followed by the 70th Independent Brigade. These were British Army units stationed in Iceland.",
    [["British Journal for Military History · 49th Division in Iceland","https://journals.gold.ac.uk/index.php/bjmh/article/download/1606/1720/#page=9"],["Canadian Army Historical Section · British and Canadian forces in Iceland","https://publications.gc.ca/collections/collection_2016/mdn-dnd/D63-5-33-1949-eng.pdf#page=11"]],[
      G("British brigades",["inf|list|146|146th Infantry Brigade","inf|list|147|147th Infantry Brigade","inf|list|70|70th Independent Infantry Brigade"])
    ],"1940 · garrison build-up","british");
  R("world-war-ii",1941,"1","1st Marine Brigade (Provisional)","marine","brigade","United States Marine Corps · Iceland",
    "Brigadier General John Marston commanded the US reinforcement. The roster follows the brigade assembled for the Iceland deployment, including units that left detachments behind.",
    [["US Marine Corps Historical Branch · The defence of Iceland","https://www.ibiblio.org/hyperwar/USMC/USMC-C-Iceland.html"],["US Marine Corps · Pearl Harbor to Guadalcanal, Iceland troop list","https://www.marines.mil/portals/1/Publications/History%20of%20U.S.%20Marine%20Corps%20Operations%20in%20WWII%20Vol%20I_Pearl%20Harbor%20to%20Guadalcanal%20%20PCN%201900026240.pdf#page=49"],["US Marine Corps · Outpost in the North Atlantic","https://www.marines.mil/portals/1/Publications/Outpost%20in%20the%20North%20Atlantic_Marines%20in%20the%20Defense%20of%20Iceland%20%20PCN%2019000311800.pdf#page=34"]],[
      G("Brigade headquarters",["hq|list|HQ|Brigade Headquarters Platoon","command|list|B|Brigade Band"]),
      G("Infantry and artillery",["marine|reg|6|6th Marines","aa|bn|5|5th Defense Battalion|Without the 5-inch artillery group","art|bn|2|2nd Battalion, 10th Marines"]),
      G("Attached companies",["armor|co|A|Company A, 2nd Tank Battalion|Without 3rd Platoon","medical|co|A|Company A, 2nd Medical Battalion","pioneer|co|C|Company C, 1st Engineer Battalion"]),
      G("Smaller detachments",["train|list|1|1st Platoon, Company A, 2nd Service Battalion","recon|list|3|3rd Platoon, 1st Scout Company","support|list|C|Chemical Platoon"])
    ],"July 1941 · US deployment","us");
  R("republic",1975,"LG","Third Cod War · Coast Guard vessels","navy","list","Icelandic fishing grounds",
    "The Coast Guard enforced the 200-nautical-mile fishing limit with four patrol vessels and two armed trawlers. The list covers the dispute from 1975 to 1976.",
    [history,["Cod Wars · Vessels of the third dispute","https://en.wikipedia.org/wiki/Cod_Wars"]],[
      G("Patrol force",[flotilla("LG","Maritime patrols",[["Patrol vessels",4,"ship"],["Armed trawlers",2,"trawler"]])]),
      G("Patrol vessels",ships(["Óðinn","Þór","Týr","Ægir"])),G("Armed trawlers",ships(["Baldur","Ver"]))
    ],"1975–1976");
  R("republic",1995,"LÍF","Coast Guard · rescue aviation","air","list","Reykjavík",
    "The Coast Guard added TF-LÍF in June. This entry covers the new rescue aircraft and its role in maritime emergencies.",
    [["Icelandic Coast Guard · Arrival of TF-LÍF","https://www.lhg.is/media/leit_og_bjorgun/LIF-kemur.pdf#page=1"],["Icelandic Coast Guard · Service history of TF-LÍF","https://www.lhg.is/2022/06/21/tf-lif-kvodd/"]],[
      G("Air division",[{kind:"air",level:"co",short:"LÍF",title:"TF-LÍF · AS332 Super Puma",note:"The helicopter silhouette represents the new acquisition only.",roll:[["Search and rescue helicopter",1,"helicopter"]]}])
    ],"June 1995");
})();
