"use strict";
(()=>{
  const {R,G}=window.Century;
  const home="https://gdf.mil.gy/";
  const v=["Guyana Defence Force · British Guiana Volunteer Force",home+"the-british-guiana-volunteer-force/"];
  const r=["Guyana Defence Force · National Reserve",home+"history-of-the-guyana-national-reserve/"];
  const m=["Guyana Defence Force · Colonel Cecil Martindale",home+"colonel-cecil-martindale/"];
  const inf=["Guyana Defence Force · 1st Infantry Battalion",home+"1st-infantry-batallion/"];
  const study=["Federal Research Division · Guyana and Belize, national security","https://tile.loc.gov/storage-services/master/frd/frdcstdy/gu/guyanabelizecoun00merr_0/guyanabelizecoun00merr_0.pdf#page=174"];
  const militia=["The Military of Guyana · reserve organisation, figure 2","https://www.flacso.edu.ec/biblio/catalog/resGet.php?resId=51039#page=11"];
  const phase="volunteers",post="independence",late="militia";
  const generic=n=>Array.from({length:n},(_,i)=>`inf|co|${i+1}|Company ${i+1}|Position in the chart`);
  R(phase,1945,"BG","British Guiana Regiment · wartime establishment","inf","reg","South Caribbean Force",
    "The British Guiana Militia became a regiment under the War Office. Its seven Home Guard companies appear here before demobilisation. Numbers show the sequence in the diagram.",[v],[
      G("Home Guard companies",generic(7),"inf","reg","BG")
    ],"1945 · wartime");
  R(phase,1945,"VC","British Guiana Volunteer Corps","inf","list","British Guiana",
    "Four companies stood down at the end of the war. The other three continued as the Volunteer Corps until 1948. The surviving company designations are uncertain.",[v],[
      G("Companies retained",generic(3))
    ],"1945 · demobilisation");
  R(phase,1948,"VF","British Guiana Volunteer Force · new ordinance","inf","bn","British Guiana",
    "The new force could reinforce the police, guard installations and provide escorts and patrols. Its authorised ceiling was 600 officers and men. The 1963 roster gives the company locations.",[v],[
      G("Volunteer establishment",["inf|list|VF|Volunteer battalion|Up to 600 personnel"])
    ],"14 June 1948");
  R(phase,1957,"D","Volunteer Force · D Company","inf","co","Mackenzie · Upper Demerara",
    "A new rifle company extended the force into the Upper Demerara district.",[v],[
      G("New company",["inf|co|D|D Company|Mackenzie"])
    ]);
  R(phase,1963,"VF","British Guiana Volunteer Force · battalion","inf","bn","Georgetown, New Amsterdam, Mackenzie and West Coast Demerara",
    "The addition of E Company brought the volunteer battalion to five rifle companies and a headquarters company. Battalion headquarters shared the Eve Leary station with A and C Companies.",[v],[
      G("Battalion headquarters",["command|list|HQ|Battalion headquarters|Eve Leary, Georgetown","hq|co|HQ|Headquarters Company"],"hq"),
      G("Rifle companies",["Eve Leary, Georgetown","New Amsterdam, Berbice","Eve Leary, Georgetown","Mackenzie","West Coast Demerara"].map((station,i)=>`inf|co|${"ABCDE"[i]}|${"ABCDE"[i]} Company|${station}`))
    ]);
  R(phase,1965,"GDF","Guyana Defence Force · first training intake","command","list","British Guiana",
    "British instructors began training the new force before independence. Its recruits came from three existing services and the civilian population.",[v,["Guyana Defence Force · origins",home+"where-it-all-began/"]],[
      G("Sources of personnel",["inf|list|VF|British Guiana Volunteer Force","inf|list|SSU|Special Service Unit","police|list|PF|British Guiana Police Force","support|list|CV|Civilian volunteers"])
    ],"1 November 1965");
  R(post,1966,1,"1st Battalion · headquarters","inf","bn","Guyana Defence Force",
    "Cecil Martindale transferred to the Defence Force in March to command Headquarters Company. This entry follows the company through the year of independence.",[m,v],[
      G("Headquarters element",["hq|co|HQ|Headquarters Company, 1 GDF|Cecil Martindale"],"hq")
    ]);
  R(post,1967,2,"2nd Battalion · command appointment","inf","bn","Guyana",
    "Lieutenant Colonel Cecil Martindale assumed command of the second battalion. The subordinate companies illustrate its role.",[m],[
      G("Second battalion",["inf|bn|2|2nd Battalion, Guyana Defence Force"])
    ]);
  R(post,1969,"GDF","Guyana Defence Force · infantry commands","command","army","Guyana",
    "Colonel Clarence Price became the first Guyanese-born chief of staff. Both battalion commanders had served in the Volunteer Force.",[v,m],[
      G("Infantry battalions",["inf|bn|1|1st Battalion|Lieutenant Colonel Robert Stephenson","inf|bn|2|2nd Battalion|Lieutenant Colonel Cecil Martindale"])
    ]);
  R(post,1969,1,"New River · 1st Battalion elements","inf","bn","New River area",
    "Lieutenant Colonel Robert Stephenson’s battalion supplied two numbered companies and specialist platoons for the deployment. The charts illustrate the companies’ internal organisation.",[["Stabroek News · The defence of the New River, 1967–1969","https://www.stabroeknews.com/2009/02/15/features/the-defence-of-the-new-river-1967-1969/"]],[
      G("Infantry companies",["inf|co|1|No. 1 Company|Captain Martin Nascimento","inf|co|2|No. 2 Company|Captain Asad Ishoof"]),
      G("Battalion platoons",["mortar|list|M|Medium Mortar Platoon|Lieutenant Harry Hinds","recon|list|R|Reconnaissance Platoon|Lieutenant Marcus Munroe"])
    ]);
  R(late,1976,"GPM","Guyana People’s Militia · new reserve","inf","list","Diamond · East Bank Demerara",
    "The new militia provided a volunteer reserve for the regular force. Group A brought together general volunteers. Group B included specialists.",[r,militia],[
      G("Volunteer groups",["inf|list|A|Group A|General reserve","support|list|B|Group B|Civil and military defence specialists"])
    ],"1 December 1976");
  R(late,1982,"GPM","Guyana People’s Militia · reorganisation","inf","list","Guyana",
    "The mobile element could reinforce the regular force. The regional element organised local personnel into lettered companies. The chart shows a representative regional company.",[militia,r],[
      G("Reserve elements",["inf|list|M|Mobile Reserve|Former Group A","inf|list|R|Regional Reserve","support|list|S|Specialist Corps"]),
      G("Mobile Reserve · illustrative numbering",[1,2,3,4,5].map(n=>`inf|bn|${n}|Mobile reserve battalion ${n}`)),
      G("Regional organisation",["inf|co|R|Regional reserve company|Illustrative company"])
    ]);
  R(late,1988,1,"1st Infantry Battalion · amalgamation","inf","bn","Frontier sectors",
    "The Defence Force dates the merger of its two infantry battalions to 1988. The National Service had covered the Kutari sector while the army covered the other four listed here.",[inf],[
      G("Amalgamated infantry",["inf|bn|1|1st Infantry Battalion"]),
      G("Earlier sector responsibilities",["inf|list|GDF|Guyana Defence Force|Amawai, Roraima, Ireng and Takutu","support|list|GNS|Guyana National Service|Kutari"])
    ]);
  R(late,1990,"GDF","Land component · reported organisation","army","army","Guyana",
    "The Federal Research Division estimated about 1,400 active personnel. It still listed two infantry battalions, although the Defence Force dates their merger to 1988. The first group preserves that discrepancy. Its two entries should not be added to the merged battalion.",[study,inf],[
      G("Infantry in the country study",["inf|list|2|Two infantry battalions reported|Compare the 1988 amalgamation"]),
      G("Other combat elements",["guards|bn|G|Guard battalion","inf|bn|SF|Special Forces battalion","support|bn|W|Support weapons battalion"]),
      G("Artillery and engineers",["art|co|A|Artillery battery","pioneer|co|E|Engineer company"])
    ]);
  R(late,1997,2,"2nd Infantry Battalion Group (Reserve)","inf","bn","Guyana",
    "The People’s Militia lost its independent status and became the reserve battalion group. Its new title reused the number of an earlier regular battalion.",[r,militia],[
      G("Reserve element",["inf|bn|2|2nd Infantry Battalion Group (Reserve)"])
    ],"August 1997");
})();
