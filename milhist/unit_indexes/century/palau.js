"use strict";
(()=>{
  const {R,G}=window.Century;
  const pal=["Palauan House · police at Koror","https://files01.core.ac.uk/download/pdf/84320258.pdf#page=136"];
  const usn=["US Navy · Civil Affairs Handbook, 1944, South Seas district garrisons","https://www.govinfo.gov/content/pkg/GOVPUB-N27-a23c0035e1ef233819170f5e7910862d/html/GOVPUB-N27-a23c0035e1ef233819170f5e7910862d.htm"];
  const survey=["National Park Service · Japanese mandate, police stations","https://npshistory.com/series/archeology/scrc/36/report.pdf#page=199"];
  const order=["Nafziger · Japanese 31st Army, late May 1944","https://www.generalstaff.org/NAF/Pt_I_1943-1945/944peab.pdf#page=1"];
  const sector=["US Marine Corps · General Inoue’s dispositions","https://www.marines.mil/portals/1/Publications/History%20of%20U.S.%20Marine%20Corps%20Operations%20in%20WWII%20Vol%20IV_Western%20Pacific%20Operations%20%20PCN%201900026270.pdf#page=81"];
  const ang=["US Marine Corps · Angaur and Peleliu sectors","https://www.marines.mil/portals/1/Publications/History%20of%20U.S.%20Marine%20Corps%20Operations%20in%20WWII%20Vol%20IV_Western%20Pacific%20Operations%20%20PCN%201900026270.pdf#page=82"];
  const beach=["US Marine Corps · Bloody Beaches, the Peleliu landings","https://www.usmcu.edu/Portals/218/Bloody%20Beaches%20The%20Marines%20At%20Peleliu%20%20PCN%2019000313700.pdf?ver=2018-10-30-100134-027#page=3"];
  const trust=["United Nations · T/1762, district constabularies, 30 June 1974","https://digitallibrary.un.org/nanna/record/3939685/files/T_1762-EN.pdf?registerDownload=1&version=1&withMetadata=0&withWatermark=0#page=188"];
  const ships=["Sea Power Centre Australia · project handovers, table 1","https://seapower.navy.gov.au/sites/default/files/2023-02/Working_Paper_7.pdf#page=52"];
  const crew=["Navy League of Australia · Pacific patrol boat crew, 1987","https://navyleague.org.au/wp-content/uploads/2019/12/The-Navy-Vol_49_Part2-1987-Jul-and-Oct-1987.pdf#page=6"];
  const roll=(kind,short,title,rows,note)=>({kind,level:"co",short,title,roll:rows,note});
  const boat=(short,title)=>roll("navy",short,title,[["Patrol boat",1,"ship"],["Officers",3,"officer"],["Senior crew",2,"crew"],["Junior crew",9,"crew"]],"Design complement of fourteen.");
  R("mandate",1905,"P","Police under German administration","police","list","Koror",
    "The German administration established its headquarters at Koror and recruited Palauan police. The men trained and lived together and supervised agricultural work.",[pal],[
      G("Colonial administration",["police|list|P|Local police · Koror"],"police")
    ],"German period","de");
  R("mandate",1914,"NG","South Seas Defense Corps · regional garrison","navy","list","Palau",
    "The Japanese provisional naval administration established a garrison at Palau. District officers reported to the South Seas Defense Corps at Truk.",[usn],[
      G("Naval administration",["navy|list|G|Regional garrison · Palau"],"navy")
    ],"December 1914","jp");
  R("mandate",1933,"SS","South Seas Bureau · police posts","police","list","Palau",
    "The bureau maintained police offices at the locations shown. The strength diagram counts all 159 members throughout the mandate, including Saipan. The three modern country pages share this total. The report gives no local breakdown.",[survey],[
      G("Local offices",["police|list|1|Palau police office",
        "police|list|2|Peleliu police office",
        "police|list|3|Angaur police office",
        "police|list|4|Babeldaob police office"],"police"),
      G("Mandate-wide return",[roll("police","SS","Entire South Seas Bureau",[["All districts combined",159,"crew"]],"One overall total across the mandate.")],"police")
    ]);
  R("world-war-ii",1944,"14","14th Division · Palau group","inf","division","Koror and the Palau Islands",
    "General Inoue placed his headquarters on Koror. The May army list identifies three infantry regiments and a divisional tank unit. The separate September records show the detachments on Peleliu and Angaur.",[order,sector],[
      G("14th Division",["inf|reg|2|2nd Infantry Regiment",
        "inf|reg|15|15th Infantry Regiment",
        "inf|reg|59|59th Infantry Regiment",
        "armor|list|T|14th Division tank unit",
        "signal|list|14|14th Signal Unit"]),
      G("Other Palau group formations",["inf|list|49|49th Independent Mixed Brigade",
        "inf|list|53|53rd Independent Mixed Brigade"])
    ],"Late May 1944","jp");
  R("world-war-ii",1944,"2","Peleliu Sector Unit","inf","list","Peleliu",
    "Colonel Kunio Nakagawa commanded the sector. The 2nd Infantry formed the core of his force. The Marine Corps history also identifies two battalions from the 15th Infantry in the fighting.",[sector,ang],[
      G("Infantry in the battle",["inf|reg|2|2nd Infantry Regiment",
        "inf|bn|2|2nd Battalion, 15th Infantry",
        "inf|bn|3|3rd Battalion, 15th Infantry"])
    ],"September 1944","jp");
  R("world-war-ii",1944,"59","Angaur Sector Unit","inf","list","Angaur",
    "Major Ushio Goto retained the 1st Battalion after most of the regiment left for Babeldaob. About 1,400 troops remained, including artillery, engineers and service personnel.",[ang],[
      G("Sector garrison",["inf|bn|1|1st Battalion, 59th Infantry",
        "art|list|A|Artillery",
        "aa|list|AA|Antiaircraft element",
        "mortar|list|M|Mortars",
        "pioneer|list|E|Engineers",
        "support|list|S|Service units"])
    ],"September 1944","jp");
  R("world-war-ii",1944,"1","1st Marine Division · Peleliu landing","marine","division","Peleliu",
    "Five infantry battalions from three regiments crossed the reef in the opening assault. The diagrams show each parent regiment, including follow-on elements.",[beach],[
      G("Infantry regiments",["marine|reg|1|1st Marines",
        "marine|reg|5|5th Marines",
        "marine|reg|7|7th Marines"],"marine")
    ],"15 September 1944","usww2");
  R("trust",1974,"P","Palau district constabulary","police","list","Palau",
    "The district return records 52 personnel including firefighters. The command row combines chiefs, captains and lieutenants. The sergeant row includes detective sergeants.",[trust],[
      G("District personnel",[roll("police","P","Palau establishment",[["Command",4,"officer"],["Sergeants",6,"crew"],["Patrolmen and detectives",33,"crew"],["Clerks and other staff",4,"crew"],["Firefighters",5,"crew"]],"28 patrolmen and 5 detectives.")],"police")
    ],"30 June 1974");
  R("compact",1996,"PP","Maritime patrol · Remeliik","police","list","Palau",
    "Palau received its Pacific-class patrol boat in May 1996. The vessel silhouette is illustrative. The original design provided for fourteen crew members. Actual crewing could vary.",[ships,crew,["Palau · Division of Marine Law Enforcement","https://palaugov.pw/wp-content/uploads/2016/05/palau_mcs_strategic_plan_final.pdf#page=26"]],[
      G("Palau Police",[boat("R","Remeliik")],"police")
    ]);

  R("trust",1970,"P","Pacific Island Constabulary · Palau district","police","list","Palau",
    "The US Army handbook dates its district table to 1970 and credits an earlier trusteeship report. These counts exclude the other districts of the Trust Territory.",
    [["US Army · Area Handbook for Oceania, p. 528, table 20","https://files.eric.ed.gov/fulltext/ED056946.pdf#page=541"]],[
      G("District personnel",[roll("police","P","Palau district",[["Sheriff",1,"officer"],["Sergeants",5,"crew"],["Corporals",8,"crew"],["Constables",14,"crew"]],"28 personnel. The table lists no deputy.")],"police")
    ],"1970 table");

  R("world-war-ii",1945,"7","7th Antiaircraft Artillery Battalion · Angaur","aa","list","Angaur",
    "The Marine battalion remained on Angaur after the 1944 landings. Relief ended its garrison assignment on 12 July. The personnel transferred before the unit disbanded on Guam.",
    [["Naval Cover Museum · 7th Antiaircraft Artillery Battalion history","https://www.navalcovermuseum.org/wiki/United_States_Marine_Corps_7th_Defense_Battalion"]],[
      G("Angaur garrison",["aa|bn|7|7th Antiaircraft Artillery Battalion|Battery layout is illustrative."],"aa")
    ],"12 July 1945","usww2");

  R("compact",1999,"P","Palau · police and maritime enforcement","police","list","Palau",
    "The 1999 country report identifies a civilian police presence and a dedicated division for maritime border patrol. Australia assisted the patrols. Civil authorities controlled both functions.",
    [["US Department of State · Palau, 1999 country report","https://www.refworld.org/reference/annualreport/usdos/2000/en/25440"]],[
      G("Civil law enforcement",["police|list|P|Local police","navy|list|ML|Marine Law Enforcement Division · border patrol"],"police")
    ]);
})();
