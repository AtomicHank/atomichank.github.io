"use strict";
// Year-end Guard headquarters through 2000, then 10 September 2001.
// A unit mobilized for an active division stays
// in its home component. Divisional brigades appear under their current parent.
(() => {
  const sources = [], rows = [];
  const source = (label, url) => sources.push([label, url]) - 1;
  const cmh = "https://history.army.mil/";
  const catalog = cmh + "portals/143/Images/Publications/catalog/";
  const lineage = cmh + "Portals/143/LineageAndHonorsDocuments/";
  const inf = lineage + "InfantryIncludingRangers/";
  const historical = "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/Brigade-AHistory.pdf#page=";
  const honors = "https://www.officialmilitaryribbons.com/pdf/army_divisions_brigade_lineage_honors_pdf/Headquarters%20and%20Headquarters%20Company%2C%20";
  const baseline = source("Army Historical Summary · FY 1990–91, Guard divisions and brigades",catalog + "101-22.pdf#page=78");
  const fy93 = source("Army Historical Summary · FY 1993, Guard consolidation",cmh + "LinkClick.aspx?fileticket=3X6bn3WKXtI%3D&portalid=143#page=53");
  const changes = source("CMH · Maneuver and Firepower, pp. 423–424",catalog + "60-14.pdf#page=446");
  const divisional = source("Combat Studies Institute · The Brigade, divisional headquarters",historical + 205);
  const separate = source("Combat Studies Institute · The Brigade, separate headquarters",historical + 243);
  const enhanced = source("National Guard Bureau · I Am the Guard, table 9, fifteen enhanced brigades",
    "https://www.nationalguard.mil/portals/31/Documents/About/Publications/Documents/I%20am%20the%20Guard.pdf#page=303");
  const integrated = source("GAO · October 1999 integrated divisions and enhanced brigades",
    "https://www.gao.gov/assets/nsiad-00-162.pdf#page=10");
  const wisconsin = source("Red Arrow Association · Wisconsin’s 1997 and 2001 brigade transfers",
    "https://www.32nd-division.org/history/brief-history-of-the-32d-red-arrow-infantry-division-brigade/");
  const kansasFires = source("CMH · 69th Brigade conversion to the 130th Field Artillery Brigade",catalog+"60-11-p1.pdf#page=281");
  const bosnia = source("Combat Studies Institute · Mustering for War, Guard service in Bosnia",
    "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/Mustering-for-War.pdf#page=34");
  const eagle = source("Army Command and General Staff College · Task Force Eagle, 2000",
    "https://cgsc.contentdm.oclc.org/digital/api/collection/p4013coll3/id/202/download#page=48");
  const readiness = source("Army Historical Summary · FY 1996, enhanced brigades",catalog + "101-27-1.pdf#page=92");
  const yankee = source("CMH · 26th Brigade headquarters lineage",honors + "26th%20Maneuver%20Enhancement%20Brigade.pdf#page=2");
  const mass = source("CMH · 181st Infantry, 26th Brigade and 29th Division",inf + "181st%20Infantry%20Regiment.pdf?ver=fa73ReJVZj_40JO-Y7Qj1A%3D%3D#page=4");
  const ohio = source("Ohio National Guard · 73rd and 37th Brigades",
    "https://www.nationalguard.mil/News/article/1253913/ohio-national-guards-37th-infantry-brigade-combat-team-celebrates-a-century-of/");
  const buckeye = source("CMH · 148th Infantry, transfers in 1993 and 1994",inf + "148th%20Infantry%20Regiment.pdf?ver=0X-nvUrAHcL8nFdeErRKLQ%3D%3D#page=3");
  const cavalry = source("CMH · Ohio’s 107th Cavalry, 1993–96",lineage + "ArmoredCavalry/145th%20Armored%20Regiment.pdf#page=3");
  const redBull = source("Minnesota National Guard · History of the 34th Infantry Division",
    "https://minnesotanationalguard.ng.mil/wp-content/uploads/2021/06/34th-infantry-division-history.pdf#page=5");
  const rose = source("Minnesota Military Museum · 34th Division headquarters records, Rosemount armory",
    "https://mnmilarchive.libraryhost.com/repositories/2/resources/224");
  const illinois = source("CMH · Illinois brigade headquarters lineage",honors + "33d%20Infantry%20Brigade%20Combat%20Team.pdf#page=3");
  const il130 = source("CMH · 130th Infantry, 34th and 35th Divisions",inf + "130th%20Infantry%20Regiment.pdf?ver=WDhKWwOubAfF1_DLfmJ5Rg%3D%3D#page=4");
  const kansas = source("Kansas National Guard · 35th Division and 69th Brigade, March 1991",
    "https://www.kslegislature.gov/b2025_26/archive/historical/minutes/1992/1991_S_Min_ECO_0318.pdf#page=51");
  const montana = source("Montana National Guard · 163rd Armored Brigade and the 116th Cavalry", "https://www.montanaguard.gov/");
  const jersey = source("New Jersey National Guard · 50th Armored Division headquarters in Somerset",
    "https://www.nj.gov/military/community/civic-engagement/guardlife/issues/V28%20N2.pdf#page=3");
  const rainbow = source("CMH · 42nd Infantry Division headquarters lineage",
    lineage + "DivisionAndCombinedArmsBrigades/42dInfantryDivision/Headquarters%20and%20Headquarters%20Battalion%2042d%20Infantry%20Division.pdf?ver=CILmSozjOo7Gc-2-2_NAkA%3D%3D#page=2");
  const california = source("CMH · 40th Infantry Division headquarters lineage",
    lineage + "DivisionAndCombinedArmsBrigades/40thInfantryDivision/Headquarters%20and%20Headquarters%20Battalion%2040th%20Infantry%20Division.pdf?ver=E0Bjw8j-ZF3H_F8RJJSKAw%3D%3D#page=2");
  const fires = "https://tradocfcoeccafcoepfwprod.blob.core.usgovcloudapi.net/fires-bulletin-archive/";
  const redArt = source("Field Artillery · 34th Division conversion and 35th Division artillery, December 1993",fires + "1993/DEC_1993/DEC_1993_FULL_EDITION.pdf#page=40");
  const keystone = source("Field Artillery · 28th Division conversion, December 1994",fires + "1994/DEC_1994/DEC_1994_FULL_EDITION.pdf#page=38");
  const cyclone = source("Field Artillery · 38th Division, 1994–95 reorganization",fires + "1995/NOV_DEC_1995/NOV_DEC_1995_FULL_EDITION.pdf#page=38");
  const ordinal = n => n + (n%100 >= 11 && n%100 <= 13 ? "th" : ["th","st","nd","rd"][n%10] || "th");
  function add(from,to,name,station,type,refs,note,units=[],id="") {
    rows.push({component:"ng",from,to,name,station,type,refs,note,units,id});
  }
  function division(n,from,to,type,station,brigades,refs,note,other=[]) {
    const title = n === 49 || n === 50 ? "Armored Division" : n === 29 ? "Infantry Division (Light)" :
      type === "mechanized" ? "Infantry Division (Mechanized)" : "Infantry Division";
    add(from,to,ordinal(n)+" "+title,station,type,[divisional,...refs],note,
      [...brigades.map(b=>ordinal(b)+" Brigade"),...other],n+(title === "Armored Division" ? "AD" : "ID"));
  }

  division(26,1991,1992,"infantry","Camp Edwards, Massachusetts",[3,43,86],[baseline,yankee,fy93],
    "Massachusetts, Connecticut and Vermont supplied the Yankee Division’s three brigades. Its headquarters became the separate 26th Infantry Brigade in September 1993.");
  const pa = "Harrisburg, Pennsylvania";
  division(28,1991,1992,"infantry",pa,[2,55,56],[baseline],"The Keystone Division drew its three maneuver brigade headquarters from Pennsylvania.");
  division(28,1993,1993,"mechanized",pa,[2,55,56,37],[changes,ohio,buckeye,cavalry],
    "Pennsylvania began converting the division to a heavy force. Ohio’s 37th Brigade joined in September for one year.",["1st Battalion, 148th Infantry","1st Battalion, 107th Cavalry (Armor)"]);
  division(28,1994,1996,"mechanized",pa,[2,55,56],[changes,keystone],
    "Ohio’s brigade left for the 38th Division in 1994. The Pennsylvania artillery battalions converted to M109 self-propelled howitzers.");
  const va = "Fort Belvoir, Virginia";
  division(29,1991,1992,"infantry",va,[1,2,3],[baseline],"Virginia and Maryland provided the Guard’s light infantry division.");
  division(29,1993,1994,"infantry",va,[1,3],[fy93,yankee],
    "Virginia’s 2nd Brigade left the division. The Massachusetts brigade still had a separate headquarters during this transition.");
  division(29,1995,1996,"infantry",va,[1,3,26],[yankee,mass],
    "The 26th Brigade joined the light division on 1 October 1995, bringing Massachusetts units alongside those of Virginia and Maryland.");
  const red = [redBull,illinois,il130];
  const il = ["2nd Battalion, 130th Infantry","3rd Battalion, 130th Infantry"];
  division(34,1991,1992,"infantry","St. Paul, Minnesota",[1,2,66],red,
    "On 10 February 1991 the Guard replaced the 47th Infantry Division with the 34th. Minnesota supplied the 1st Brigade, Iowa the 2nd and Illinois the 66th.",il);
  division(34,1993,1993,"infantry","St. Paul, Minnesota",[1,2,66],[...red,redArt],
    "The Red Bulls began converting to a mechanized force. Artillery units from three states trained together during the changeover.",
    [...il,"1st Battalion, 125th Field Artillery","1st Battalion, 194th Field Artillery","2nd Battalion, 123rd Field Artillery","1st Battalion, 151st Field Artillery"]);
  division(34,1994,1995,"mechanized","Rosemount, Minnesota",[1,2,66],[...red,rose,redArt],
    "The division opened its Rosemount armory in 1994 as its Minnesota, Iowa and Illinois units converted to mechanized organization.",il);
  division(34,1996,1996,"mechanized","Rosemount, Minnesota",[1,2,66],[...red,rose,redArt],
    "The 2nd Battalion, 130th Infantry transferred to the 35th Division in October. The 66th Brigade headquarters followed in 1997.");
  const ks = "Fort Leavenworth, Kansas";
  division(35,1991,1995,"mechanized",ks,[67,69,149],[kansas,redArt],
    "Nebraska provided the 67th Brigade, Kansas the 69th and Kentucky the 149th. Division artillery operated from Hutchinson, Kansas.");
  division(35,1996,1996,"mechanized",ks,[67,69,149],[kansas,il130,illinois],
    "Illinois’s 2nd Battalion, 130th Infantry joined on 1 October, a year before the transfer of its brigade headquarters.",["2nd Battalion, 130th Infantry"]);
  const ind = "Indianapolis, Indiana";
  division(38,1991,1993,"infantry",ind,[2,46,76],[baseline,changes],
    "Indiana’s 2nd and 76th Brigades served with Michigan’s 46th Brigade.");
  const buckeyeUnits = ["1st Battalion, 148th Infantry","1st Battalion, 107th Cavalry (Armor)","2nd Squadron, 107th Cavalry"];
  division(38,1994,1994,"mechanized",ind,[2,37,46],[changes,cyclone,buckeye,cavalry],
    "The 37th Brigade arrived from the 28th Division in September. Indiana reorganized the 76th as a separate brigade.",buckeyeUnits);
  division(38,1995,1995,"mechanized",ind,[2,37,46],[cyclone,buckeye,cavalry],
    "The three direct-support artillery battalions trained with the maneuver brigades in Indiana, Ohio and Michigan.",
    [...buckeyeUnits,"1st Battalion, 134th Field Artillery","1st Battalion, 119th Field Artillery","3rd Battalion, 139th Field Artillery"]);
  division(38,1996,2001,"mechanized",ind,[2,37,46],[cyclone,buckeye,cavalry],
    "The division included Indiana’s 2nd Brigade, Ohio’s 37th Brigade and Michigan’s 46th Brigade.",buckeyeUnits);
  division(40,1991,2001,"mechanized","Los Alamitos, California",[1,2,3],[california],
    "California retained all three brigade headquarters at Fort MacArthur, Los Alamitos and San Jose.");
  const ny = "Troy, New York";
  const nyAvn = source("New York National Guard · 42nd Aviation Brigade and the 1995 reorganization",
    "https://dmna.ny.gov/arng/42div/42cab/?nav=42cabhistory");
  const nyAir = ["1st Battalion, 142nd Aviation","2nd Battalion, 142nd Aviation"];
  division(42,1991,1992,"infantry",ny,[3],[rainbow,baseline,fy93,nyAvn],
    "The 3rd Brigade operated from Buffalo. The helicopter unit at Niagara Falls became the 2nd Battalion, 142nd Aviation in 1991.",nyAir);
  division(42,1993,1994,"armor",ny,[3,50,86],[rainbow,fy93,changes,nyAvn],
    "The 42nd retained its infantry title when it adopted an armored organization. New York’s 3rd Brigade served with New Jersey’s 50th and Vermont’s 86th.",nyAir);
  division(42,1995,2001,"armor",ny,[3,50,86],[rainbow,fy93,changes,nyAvn],
    "In 1995 the division inactivated the 2nd Battalion, 142nd Aviation. The 1st Battalion moved to Rochester and the 3rd Battalion took over at Latham.",
    ["1st Battalion, 142nd Aviation","3rd Battalion, 142nd Aviation"]);
  division(49,1991,1991,"armor","Austin, Texas",[1,2,3],[baseline],
    "Three Texas brigades served with the 49th. The state also provided the 36th Brigade to New Jersey’s 50th Armored Division.");
  division(49,1992,1999,"armor","Austin, Texas",[2,3,36],[fy93],
    "The Texas-based 36th Brigade transferred from the 50th Armored Division in 1992, replacing the 1st Brigade.");
  division(50,1991,1991,"armor","Somerset, New Jersey",[1,2,36],[jersey,baseline],
    "New Jersey supplied two brigade headquarters and Texas the 36th Brigade.");
  division(50,1992,1992,"armor","Somerset, New Jersey",[1,2],[jersey,fy93],
    "Texas withdrew the 36th Brigade. In 1993 the New Jersey division became the 50th Brigade of the 42nd Infantry Division.");
  division(28,1997,2001,"mechanized",pa,[2,55,56],[keystone],
    "Pennsylvania retained the 2nd, 55th and 56th Brigades under its mechanized division headquarters.");
  division(29,1997,1998,"infantry",va,[1,3,26],[yankee,mass,bosnia],
    "Company C, 3rd Battalion, 116th Infantry served in Bosnia from September 1997 to April 1998.",["3rd Battalion, 116th Infantry"]);
  division(29,1999,2001,"infantry",va,[1,3,26],[yankee,mass],
    "The Fort Belvoir headquarters directed brigades from Virginia, Maryland and Massachusetts.");
  division(34,1997,2001,"mechanized","Rosemount, Minnesota",[1,2,32],[redBull,rose,illinois,wisconsin],
    "Wisconsin’s 32nd Brigade joined the division on 1 October 1997 as the Illinois brigade transferred to the 35th Division.");
  division(35,1997,2001,"mechanized",ks,[66,67,149],[kansasFires,illinois,il130],
    "Illinois provided the 66th Brigade. The Kansas Guard converted the former 69th Brigade headquarters into the 130th Field Artillery Brigade in September 1997.",["2nd Battalion, 130th Infantry"]);
  division(49,2000,2001,"armor","Austin, Texas",[2,3,36],[eagle],
    "The division headquarters led Task Force Eagle in Bosnia from March to October 2000. Austin remained its home station.");

  // The enhanced brigade program covered fourteen brigades and one cavalry
  // regiment. The 1996 designation does not imply full readiness in that year.
  const designations = {
    infantry:"Infantry Brigade", mechanized:"Infantry Brigade (Mechanized)",
    armor:"Armored Brigade", cavalry:"Cavalry Brigade", regiment:"Armored Cavalry Regiment"
  };
  function brigade(n,kind,from,to,station,note,refs=[],units=[]) {
    const type = kind === "regiment" ? "cavalryRegiment" :
      ["armor","cavalry"].includes(kind) ? "armorBrigade" : "infantryBrigade";
    add(from,to,ordinal(n)+" "+designations[kind],station,type,[separate,...refs],note,units);
  }
  const enhancedUnits = [
    [27,"infantry","Syracuse, New York","New York provided a brigade to round out the 10th Mountain Division through 1992."],
    [29,"infantry","Honolulu, Hawaii","The brigade included the Army Reserve’s 100th Battalion, 442nd Infantry."],
    [30,"mechanized","Clinton, North Carolina","North Carolina retained the Old Hickory brigade as a separate mechanized force."],
    [39,"infantry","Little Rock, Arkansas","Arkansas retained its separate infantry brigade after the end of the Cold War."],
    [41,"infantry","Portland, Oregon","Oregon’s brigade had returned to a separate role when the 7th Infantry Division began converting to light infantry."],
    [45,"infantry","Edmond, Oklahoma","Oklahoma kept the Thunderbird brigade as a separate infantry formation."],
    [48,"mechanized","Macon, Georgia","The Georgia brigade returned from federal service in 1991 and continued as a roundout force for the 24th Infantry Division through 1992."],
    [53,"infantry","Tampa, Florida","Florida retained the brigade as a separate infantry formation."],
    [76,"infantry",ind,"Indiana created a separate brigade in 1994 when Ohio’s 37th Brigade joined the 38th Division."],
    [81,"mechanized","Seattle, Washington","The brigade’s roundout mission ended when the Army inactivated the 9th Infantry Division in 1991."],
    [116,"cavalry","Boise, Idaho","The brigade retained its cavalry title while serving as a mechanized force for the 4th Infantry Division."],
    [155,"armor","Tupelo, Mississippi","Mississippi’s brigade returned from federal service in 1991, the final year of its roundout mission with the 1st Cavalry Division."],
    [218,"mechanized","Newberry, South Carolina","South Carolina provided a roundout brigade for the 1st Infantry Division."],
    [256,"mechanized","Lafayette, Louisiana","Louisiana’s brigade returned from federal service in 1991. Its roundout assignment changed from the 5th Infantry Division to the 2nd Armored Division in 1992."],
    [278,"regiment","Knoxville, Tennessee","Tennessee kept its armored cavalry regiment as a separate maneuver force."]
  ];
  for (const [n,kind,station,note] of enhancedUnits) {
    const refs = n === 76 ? [changes] : [baseline];
    brigade(n,kind,n === 76 ? 1994 : 1991,n === 116 ? 1994 : 1995,station,note,refs);
    const units = n === 116 ? ["1st Battalion, 163rd Infantry"] : [];
    if (n === 116) {
      refs.push(montana);
      brigade(n,kind,1995,1995,station,"Montana’s 1st Battalion, 163rd Infantry joined the Idaho-based brigade after the 163rd Armored Brigade disbanded.",refs,units);
    }
    const text = n === 278 ? "The regiment was the only armored cavalry regiment among the Guard’s fifteen enhanced formations." :
      n === 45 ? "The brigade moved to Oklahoma City and began training as an enhanced separate brigade." :
      "The Guard selected this brigade for its enhanced force. The program paired equipment modernization with training for service alongside active divisions.";
    brigade(n,kind,1996,1996,n === 45 ? "Oklahoma City, Oklahoma" : station,text,[...refs,enhanced,readiness],units);
    const post = n === 45 ? "Oklahoma City, Oklahoma" : station;
    const parent = [39,41,45].includes(n) ? "7th" : [30,48,218].includes(n) ? "24th" : "";
    const role = n === 278 ? "Tennessee supplied the enhanced force’s armored cavalry regiment." :
      "This brigade trained as one of the Guard’s fifteen enhanced formations.";
    brigade(n,kind,1997,parent ? 1998 : 2001,post,role,[enhanced],units);
    if (parent) brigade(n,kind,1999,2001,post,
      "From October 1999, the Regular Army’s "+parent+" Infantry Division headquarters supervised this Guard brigade’s training under the integrated division program.",
      [enhanced,integrated],units);
  }
  brigade(26,"infantry",1993,1994,"Springfield, Massachusetts",
    "The former Yankee Division headquarters became a separate brigade on 1 September 1993. It joined the 29th Infantry Division on 1 October 1995.",[fy93,yankee,mass]);
  brigade(30,"armor",1991,1996,"Jackson, Tennessee",
    "Tennessee maintained the armored brigade independently of North Carolina’s 30th Infantry Brigade.",[baseline]);
  brigade(31,"armor",1991,2001,"Northport, Alabama",
    "Alabama kept the Dixie Brigade in the separate armored force during the drawdown.",[baseline]);
  brigade(32,"mechanized",1991,1996,"Milwaukee, Wisconsin",
    "The Red Arrow remained a separate brigade until Wisconsin joined the 34th Infantry Division in 1997.",[baseline]);
  brigade(73,"infantry",1991,1992,"Columbus, Ohio",
    "Ohio’s separate brigade became the 37th Brigade of the 28th Infantry Division in 1993.",[ohio,buckeye]);
  brigade(92,"infantry",1991,2001,"San Juan, Puerto Rico",
    "Puerto Rico retained its separate brigade headquarters at San Juan.",[baseline]);
  brigade(107,"regiment",1991,1992,"Cleveland, Ohio",
    "In September 1993 Ohio reorganized the regiment. Its 1st Battalion entered the 28th Infantry Division.",[cavalry]);
  brigade(163,"armor",1991,1994,"Bozeman, Montana",
    "Montana disbanded this headquarters in 1995. Its 1st Battalion, 163rd Infantry transferred to the 116th Cavalry Brigade.",[montana],["1st Battalion, 163rd Infantry"]);
  const enid = source("CMH · 45th Field Artillery Brigade headquarters lineage",
    lineage + "FieldArtillery/45th%20Fires%20Brigade.pdf?ver=uWy-dPbC7qax-UaproCI6g%3D%3D#page=4");
  add(1991,2001,"45th Field Artillery Brigade","Enid, Oklahoma","artillery",[enid],
    "Oklahoma’s field artillery headquarters remained at Enid during the drawdown.");
  window.coldWar.add("drawdown-guard",sources,rows);
})();
