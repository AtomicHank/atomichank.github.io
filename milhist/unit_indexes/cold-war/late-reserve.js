"use strict";
// Home stations and year-end assignments. A roundout brigade retains its
// component, even when it trains with a Regular Army division.
(() => {
  const sources = [], rows = [];
  const source = (title, url) => sources.push([title, url]) - 1;
  const wilson = "https://webdoc.sub.gwdg.de/ebook/p/2005/CMH_2/www.army.mil/cmh-pg/books/lineage/m-f/chapter";
  const total = source("CMH · The Total Army, tables 35–36 and training divisions", wilson + "13.htm");
  const aoe = source("CMH · A New Assessment, tables 37–38 and reserve reorganization", wilson + "14.htm");
  const mcgrath = "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/Brigade-AHistory.pdf#page=";
  const divisional = source("Combat Studies Institute · McGrath, divisional brigade histories", mcgrath + 205);
  const independent = source("Combat Studies Institute · McGrath, separate brigade histories", mcgrath + 243);
  const training = source("Combat Studies Institute · McGrath, Army Reserve training brigades", mcgrath + 217);
  const mod8 = source("NATO Order of Battle · 1989, Mod 8, U.S. Army and reserve components", "https://studylib.net/doc/27872854/nato-order-of-battle-mod-8");
  const history = "https://history.army.mil/";
  const lineage = history + "Portals/143/LineageAndHonorsDocuments/";
  const hq = (id, ver) => source("U.S. Army · " + id + " Infantry Division headquarters lineage",
    lineage + "DivisionAndCombinedArmsBrigades/" + id + "InfantryDivision/Headquarters%20and%20Headquarters%20Battalion%20" +
    id + "%20Infantry%20Division.pdf?ver=" + ver + "%3D%3D#page=2");
  const california = hq("40th", "E0Bjw8j-ZF3H_F8RJJSKAw");
  const rainbow = hq("42d", "CILmSozjOo7Gc-2-2_NAkA");
  const fy77 = source("Army Historical Summary · FY 1977, Guard reorganization", history + "LinkClick.aspx?fileticket=vmnyz6FXap8%3D&portalid=143#page=78");
  const fy84 = source("Army Historical Summary · FY 1984, 35th Division headquarters", history + "LinkClick.aspx?fileticket=gebBuoWbfeM%3D&portalid=143#page=75");
  const light = source("CMH · The Army of Excellence, light division roundout", history + "portals/143/Images/Publications/catalog/69-4-1.pdf#page=97");
  const fy90 = source("Army Historical Summary · FY 1990–91, tables 2–5 and division consolidation",
    history + "portals/143/Images/Publications/catalog/101-22.pdf#page=77");
  const shield = source("CMH · War in the Persian Gulf, mobilizing the roundout brigades",
    history + "Portals/143/Images/Publications/Publication%20By%20Title%20Images/W%20PDF/CMH_70-117-1.pdf?ver=-a7yKDCH8sYqb_HqknWdEA%3D%3D#page=34");
  const ordinal = n => n + (n % 100 >= 11 && n % 100 <= 13 ? "th" : ["th","st","nd","rd"][n % 10] || "th");
  const brigades = (...ns) => ns.map(n => ordinal(n) + " Brigade");
  function add(component, from, to, name, station, type, refs, note, units = [], id = "") {
    rows.push({component, from, to, name, station, type, refs, note, units, id});
  }
  const ng = (...args) => add("ng", ...args);
  const usar = (...args) => add("usar", ...args);

  function division(n, type, from, to, station, commands, note, refs = []) {
    const title = {armor:"Armored Division", infantry:"Infantry Division",
      light:"Infantry Division (Light)", mechanized:"Infantry Division (Mechanized)"}[type];
    ng(from, to, ordinal(n) + " " + title, station, type === "light" ? "infantry" : type,
      [divisional, total, aoe, ...refs], note, brigades(...commands), n + (type === "armor" ? "AD" : "ID"));
  }
  division(26,"infantry",1977,1987,"Boston, Massachusetts",[1,3,43],
    "Massachusetts provided the 1st and 3rd Brigades. Connecticut provided the 43rd.");
  division(26,"infantry",1988,1990,"Massachusetts",[3,43,86],
    "Vermont’s 86th Brigade replaced the Massachusetts 1st Brigade in 1988. The division now drew units from three New England states.");
  division(28,"infantry",1977,1990,"Harrisburg, Pennsylvania",[2,55,56],
    "Pennsylvania supplied all three brigade headquarters after Maryland and Virginia formed separate brigades.");
  division(29,"light",1985,1990,"Fort Belvoir, Virginia",[1,2,3],
    "The Guard rebuilt the 29th as a light division in 1985. Virginia’s 116th and Maryland’s 58th Infantry Brigades supplied its core.");
  division(35,"mechanized",1984,1984,"Fort Leavenworth, Kansas",[67,69,149],
    "The Guard reactivated division headquarters on 25 August. Nebraska, Kansas and Kentucky supplied three existing brigades. The Army had yet to identify a tenth maneuver battalion at the end of the fiscal year.",[fy84]);
  division(35,"mechanized",1985,1990,"Fort Leavenworth, Kansas",[67,69,149],
    "Nebraska and Kansas supplied the mechanized brigades and Kentucky supplied the armored brigade. Colorado and Missouri also contributed units.",[fy84,mod8]);
  division(38,"infantry",1977,1990,"Indianapolis, Indiana",[2,46,76],
    "Ohio withdrew in 1977 to form its own 73rd Infantry Brigade. Indiana and Michigan retained the division.",[fy77]);
  division(40,"mechanized",1977,1980,"Long Beach, California",[1,2,3],
    "California had combined its separate brigades into a mechanized division in 1974.",[california]);
  division(40,"mechanized",1981,1984,"Los Alamitos, California",[1,2,3],
    "Division headquarters moved from Long Beach to Los Alamitos on 1 February 1981.",[california]);
  division(40,"mechanized",1985,1990,"Los Alamitos, California",[1,2,3],
    "The 40th adopted the Army of Excellence heavy division structure in 1985.",[california]);
  division(42,"infantry",1977,1985,"New York City, New York",[1,2,27],
    "The 27th Brigade served in the Rainbow Division until its selection to round out the 10th Mountain Division in 1985.",[light,independent]);
  division(42,"infantry",1986,1988,"New York City, New York",[1,2,3],
    "The new 3rd Brigade in Buffalo replaced the 27th Brigade in 1986.");
  division(42,"infantry",1989,1990,"Troy, New York",[1,2,3],
    "Division headquarters moved from New York City to Troy on 1 December 1989.",[rainbow]);
  division(47,"infantry",1977,1990,"St. Paul, Minnesota",[1,34,66],
    "Minnesota, Iowa and Illinois fielded the 1st, 34th and 66th Brigades, respectively.");
  division(49,"armor",1977,1984,"Austin, Texas",[1,2,3],
    "The three Texas brigade headquarters operated from San Antonio, Fort Worth and Dallas.");
  division(49,"armor",1985,1990,"Austin, Texas",[1,2,3],
    "Texas reorganized its division under the Army of Excellence heavy division tables in 1985.");
  division(50,"armor",1977,1984,"Somerset, New Jersey",[1,2,86],
    "Two New Jersey brigades served alongside Vermont’s 86th Brigade.");
  division(50,"armor",1985,1987,"Somerset, New Jersey",[1,2,86],
    "The division adopted the Army of Excellence heavy division tables in 1985.");
  division(50,"armor",1988,1990,"Somerset, New Jersey",[1,2,36],
    "The 36th Brigade in Texas replaced Vermont’s 86th Brigade in 1988. The 86th transferred to the 26th Infantry Division.");
  for (const row of rows.filter(r => ["26ID","42ID","50AD"].includes(r.id) && r.to === 1990)) {
    row.to = 1989;
    rows.push({...row, from:1990, to:1990, refs:[...row.refs, fy90],
      note:"The 26th Infantry, 42nd Infantry and 50th Armored Divisions remained separate commands in 1990. The Army announced plans to consolidate them into one heavy division by 1993."});
  }

  // A designation can stay the same when a brigade changes its mobilization assignment.
  function brigade(n, kind, from, to, station, note, extra = []) {
    const component = [157,187,205].includes(n) ? "usar" : "ng";
    const label = kind === "armor" ? "Armored Brigade" : kind === "cavalry" ? "Cavalry Brigade" :
      "Infantry Brigade" + (kind === "mechanized" ? " (Mechanized)" : "");
    add(component, from, to, ordinal(n) + " " + label, station,
      ["armor","cavalry"].includes(kind) ? "armorBrigade" : "infantryBrigade",
      [independent, ...(from <= 1980 ? [total] : []), ...(to >= 1980 ? [aoe] : []), ...extra], note);
  }
  const separate = "Separate maneuver brigade of the Army National Guard.";
  brigade(27,"infantry",1986,1990,"Syracuse, New York","New York assigned the former 27th Brigade of the 42nd Division to round out the 10th Mountain Division.",[light]);
  brigade(29,"infantry",1977,1984,"Honolulu, Hawaii","Hawaii’s roundout brigade for the 25th Infantry Division included the Army Reserve’s 100th Battalion, 442nd Infantry.");
  brigade(29,"infantry",1985,1989,"Honolulu, Hawaii","The 25th Division restored its third Regular Army brigade in 1985. The 29th kept its two Guard battalions and one Army Reserve battalion.");
  brigade(29,"infantry",1990,1990,"Honolulu, Hawaii","The fiscal 1990 Army summary lists the brigade as a reserve reinforcement for the 25th Infantry Division.",[fy90]);
  brigade(30,"armor",1977,1990,"Jackson, Tennessee","Tennessee formed this brigade from the former 30th Armored Division.");
  brigade(30,"mechanized",1977,1990,"Clinton, North Carolina","North Carolina’s Old Hickory Brigade carried on the identity of the former 30th Infantry Division.");
  brigade(31,"armor",1977,1978,"Tuscaloosa, Alabama",separate);
  brigade(31,"armor",1979,1990,"Northport, Alabama","The brigade moved from Tuscaloosa to Northport in 1979.");
  brigade(32,"mechanized",1977,1990,"Milwaukee, Wisconsin","Wisconsin had mechanized the Red Arrow Brigade in 1971.");
  brigade(33,"infantry",1977,1990,"Chicago, Illinois",separate);
  ng(1977,1979,"36th Airborne Brigade","Houston, Texas","headquarters",[total,aoe,independent],
    "The brigade had a headquarters but no assigned maneuver battalions. Texas disbanded it in 1980.",["Headquarters Company"]);
  brigade(39,"infantry",1977,1990,"Little Rock, Arkansas",separate);
  brigade(41,"infantry",1977,1983,"Portland, Oregon","Oregon supplied the roundout brigade for the 7th Infantry Division at Fort Ord.");
  brigade(41,"infantry",1984,1990,"Portland, Oregon","The brigade returned to a separate role when the 7th Infantry Division began converting to light infantry.");
  brigade(45,"infantry",1977,1990,"Edmond, Oklahoma",separate);
  brigade(53,"infantry",1977,1990,"Tampa, Florida",separate);
  brigade(58,"infantry",1977,1984,"Pikesville, Maryland","Maryland contributed the brigade to the reactivated 29th Infantry Division in 1985.");
  brigade(67,"mechanized",1977,1983,"Lincoln, Nebraska","Nebraska’s brigade joined the new 35th Infantry Division during the 1984–85 reorganization.",[fy84,divisional]);
  brigade(69,"mechanized",1977,1983,"Topeka, Kansas","The brigade mechanized in 1977. Kansas used its headquarters to form the 35th Infantry Division in 1984.",[fy77,fy84]);
  brigade(73,"infantry",1977,1990,"Columbus, Ohio","Ohio organized the separate brigade in 1977 from its share of the 38th Infantry Division.",[fy77]);
  brigade(81,"mechanized",1977,1987,"Seattle, Washington",separate);
  brigade(81,"mechanized",1988,1990,"Seattle, Washington","The 81st took the roundout role when the 9th Infantry Division lost its 2nd Brigade in 1988.");
  brigade(92,"infantry",1977,1990,"San Juan, Puerto Rico","Puerto Rico maintained four infantry battalions in this brigade.");
  brigade(116,"infantry",1977,1984,"Staunton, Virginia","Virginia provided this brigade for the reactivation of the 29th Infantry Division in 1985.");
  ng(1977,1979,"149th Armored Brigade","Bowling Green, Kentucky","headquarters",[total,aoe],
    "Kentucky maintained a brigade headquarters without maneuver battalions until 1980.",["Headquarters Company"]);
  brigade(149,"armor",1980,1983,"Kentucky","The brigade received maneuver battalions in 1980. It joined the 35th Infantry Division during the 1984–85 reorganization.",[divisional,fy84]);
  brigade(218,"mechanized",1977,1990,"Newberry, South Carolina",separate);
  brigade(48,"mechanized",1977,1989,"Macon, Georgia","Georgia supplied the roundout brigade for the 24th Infantry Division at Fort Stewart.");
  brigade(155,"armor",1977,1983,"Tupelo, Mississippi",separate);
  brigade(155,"armor",1984,1989,"Tupelo, Mississippi","Mississippi furnished the roundout brigade for the 1st Cavalry Division at Fort Hood.");
  brigade(256,"mechanized",1977,1989,"Lafayette, Louisiana","Louisiana supplied the roundout brigade for the 5th Infantry Division at Fort Polk.",[fy77]);
  brigade(48,"mechanized",1990,1990,"Macon, Georgia","The brigade mobilized at Fort Stewart in December and began training at Fort Irwin. It remained in the United States during Desert Shield.",[shield]);
  brigade(155,"armor",1990,1990,"Tupelo, Mississippi","Federal service began on 7 December. The brigade trained at Fort Hood and remained in the United States during Desert Shield.",[shield]);
  brigade(256,"mechanized",1990,1990,"Lafayette, Louisiana","The brigade mobilized at Fort Polk after receiving Abrams tanks the previous year. It remained in the United States during Desert Shield.",[shield]);
  brigade(157,"mechanized",1977,1990,"Horsham, Pennsylvania","The 157th was the Army Reserve’s only mechanized infantry brigade.");
  brigade(187,"infantry",1977,1990,"Fort Devens, Massachusetts","The Army retained the brigade in New England after considering a move south.");
  brigade(205,"infantry",1977,1985,"Fort Snelling, Minnesota","The Army Reserve took over the Arctic contingency mission from Oregon’s 41st Infantry Brigade in 1976.");
  brigade(205,"infantry",1986,1990,"Fort Snelling, Minnesota","The 205th became the roundout brigade for Alaska’s 6th Infantry Division.");

  const montana = source("U.S. Army · 163rd Armored Cavalry conversion, December 1988",
    history + "Portals/143/Images/Publications/Publication%20By%20Title%20Images/F%20Pdf/CMH_Pub_60-11_pt2.pdf?ver=UFFPgB4JbbSA-PJcjbzqHQ%3D%3D#page=569");
  const ohio = source("U.S. Army · 107th Cavalry lineage",lineage + "ArmoredCavalry/107th%20Cavalry%20Regiment.pdf?ver=iIvvCR03yfUniyqWjl0OTA%3D%3D#page=3");
  const idaho = source("U.S. Army · 116th Armored Cavalry lineage","https://www.benning.army.mil/Armor/eARMOR/content/issues/1987/JAN_FEB/ArmorJanuaryFebruary1987web.pdf#page=56");
  ng(1977,1990,"107th Armored Cavalry Regiment","Cleveland, Ohio","cavalryRegiment",[ohio,mod8],"Ohio’s Guard retained the regimental cavalry organization.");
  ng(1977,1988,"116th Armored Cavalry Regiment","Idaho","cavalryRegiment",[idaho,aoe],"The regiment supplied the core of the 116th Cavalry Brigade in 1989.");
  brigade(116,"cavalry",1989,1990,"Boise, Idaho","The 116th reorganized as a heavy brigade in 1989 to round out the 4th Infantry Division. Idaho, Oregon and Nevada supplied units.");
  ng(1977,1979,"163rd Armored Cavalry Regiment","Montana and Nevada","cavalryRegiment",[montana],"Nevada supplied the 3rd Squadron.");
  ng(1980,1987,"163rd Armored Cavalry Regiment","Montana and Texas","cavalryRegiment",[montana],"Texas took over the 3rd Squadron on 1 April 1980.");
  brigade(163,"armor",1988,1990,"Bozeman, Montana","The former armored cavalry regiment reorganized on 1 December 1988. The new brigade included the 1st Battalion, 163rd Infantry.",[montana]);
  ng(1977,1990,"278th Armored Cavalry Regiment","Knoxville, Tennessee","cavalryRegiment",[fy77,mod8],"Tennessee organized this regiment in 1977 with two squadrons transferred from other states.");
  const enid = source("U.S. Army · 45th Field Artillery Brigade lineage",lineage + "FieldArtillery/45th%20Fires%20Brigade.pdf?ver=uWy-dPbC7qax-UaproCI6g%3D%3D#page=4");
  ng(1977,1977,"45th Field Artillery Group","Enid, Oklahoma","artillery",[enid],"The group headquarters became a field artillery brigade headquarters in 1978.");
  ng(1978,1990,"45th Field Artillery Brigade","Enid, Oklahoma","artillery",[enid],"The brigade received its new designation on 1 September 1978.");

  // McGrath dates each brigade separately. The 1978 shift to combined basic
  // and advanced instruction did not bring back all the dropped brigades.
  const sill = source("Field Artillery · Formation of the 402nd Brigade, March–April 1985",
    "https://tradocfcoeccafcoepfwprod.blob.core.usgovcloudapi.net/fires-bulletin-archive/1985/MAR_APR_1985/MAR_APR_1985_FULL_EDITION.pdf#page=21");
  const schools = [
    [70,"Livonia, Michigan","1234"], [76,"West Hartford, Connecticut","124"],
    [78,"Edison, New Jersey","124"], [80,"Richmond, Virginia","124",1988],
    [84,"Milwaukee, Wisconsin","1234"], [85,"Arlington Heights, Illinois","123"],
    [91,"Fort Baker, California","124",1984], [95,"Oklahoma City, Oklahoma","1234",1985],
    [98,"Rochester, New York","1234"], [100,"Louisville, Kentucky","123"],
    [104,"Vancouver Barracks, Washington","1234"], [108,"Charlotte, North Carolina","1234"]
  ];
  for (const [n, station, initial, change] of schools) {
    const starts = [1977,1978,change,1988,1990,1991].filter((v,i,a) => v && a.indexOf(v) === i);
    for (let i = 0; i < starts.length - 1; ++i) {
      const year = starts[i], expanded = change && year >= change;
      const labels = expanded && n !== 95 ? "1234" : initial;
      const refs = [training, total, aoe, mod8];
      const units = Array.from(labels, v => ordinal(+v) + " Training Brigade");
      let note = year === 1977 ? "The division prepared to operate training facilities on mobilization. Basic and advanced instruction still had separate programs." :
        year < 1988 ? "The 1978 reorganization combined basic and advanced instruction in one station unit training. Brigades tailored their courses to designated mobilization posts." :
        year < 1990 ? "Beginning in September 1988, the Army Reserve shifted its training divisions to staffing tables tailored to their individual missions." :
        "The Army Reserve completed the change to mission-specific staffing tables in September 1990. The divisions retained their lineages.";
      if (expanded && n === 95) {
        units.push("402nd Field Artillery Training Brigade");
        refs.push(sill);
        note += " The 402nd Brigade joined in 1985 to train artillerymen at Fort Sill.";
      } else if (expanded) {
        note += " The 3rd Brigade returned in " + change + " at " + (n === 80 ? "Charleston, West Virginia." : "Marina, California.");
      }
      usar(year,starts[i+1]-1,ordinal(n) + " Division",station,"training",refs,note,units,n + "ID");
    }
  }
  usar(1977,1990,"5th Brigade (Training)","Lincoln, Nebraska","training",
    [total,aoe,source("U.S. Army · 5th Brigade headquarters lineage",history + "LinkClick.aspx?fileticket=P--wrgQHF6Q%3D&portalid=143#page=1")],
    "The independent armor training brigade at Lincoln drew on personnel from the former 89th Division.");
  usar(1977,1990,"100th Battalion, 442nd Infantry","Fort DeRussy, Hawaii","infantryBattalion",
    [total,aoe,source("U.S. Army · 100th Battalion, 442nd Infantry lineage",history + "LinkClick.aspx?fileticket=gs2Fiye8knk%3D&portalid=143#page=1")],
    "This Army Reserve battalion served with Hawaii’s 29th Infantry Brigade alongside two Guard battalions.");
  usar(1977,1990,"3rd Battalion, 87th Infantry","Fort Carson, Colorado","infantryBattalion",[total,aoe],
    "This Army Reserve battalion had a wartime assignment to the 193rd Infantry Brigade in Panama.");
  const vanguard = source("U.S. Army · Project Vanguard, maneuver area commands, December 1990",
    "https://api.army.mil/e2/c/downloads/2025/03/25/8f003e2b/1990-project-vanguard-volume-i-part-a.pdf#page=173");
  for (const [n,station] of [[75,"Houston, Texas"],[87,"Birmingham, Alabama"]]) {
    usar(1977,1990,ordinal(n) + " Maneuver Area Command",station,"headquarters",[total,vanguard],
      "The command planned and directed field exercises for reserve units.");
  }
  for (const [n,station,path] of [
    [63,"Southern California, Arizona and Nevada","Geographic/63rd-Readiness-Division/About-Us/our-history/"],
    [81,"Atlanta, Georgia","Support/81st-RSC/About-Us/"],
    [102,"St. Louis, Missouri","Functional/80th-TNG-CMD/102nd-TD-MS/About-Us/"]
  ]) {
    usar(1977,1990,ordinal(n) + " Army Reserve Command",station,"headquarters",
      [source("Army Reserve · " + ordinal(n) + " command history","https://www.usar.army.mil/Commands/" + path)],
      "The regional headquarters administered and trained Army Reserve units.",[],n + "ID");
  }
  usar(1990,1990,"U.S. Army Reserve Command (Provisional)","Fort Gillem, Georgia","headquarters",
    [source("Army Reserve · History of the Office of the Chief, Army Reserve",
      "https://www.usar.army.mil/Portals/98/Documents/historycorner/OCAR_FA_Revised%20April%202013%20for%20web.pdf#page=18")],
    "The Army established a provisional command at Fort Gillem on 1 October 1990. Full activation followed in 1991.");

  // Only attach the dated Mod 8 battalion and company records to 1989.
  // Where the draft disagrees with Army totals, show a partial roster.
  function roster(number, type, infantry, armor = "", artillery = "", others = []) {
    const prefix = ordinal(number) + " ";
    const row = rows.find(r => r.name.startsWith(prefix) && r.type === type && r.from <= 1989 && r.to >= 1989);
    if (row.from < 1989) rows.push({...row, to:1988});
    if (row.to > 1989) rows.push({...row, from:1990});
    row.from = row.to = 1989;
    row.refs = [...row.refs, mod8];
    const battalions = (pairs, branch) => pairs ? pairs.split(" ").map(pair => {
      const [bn,reg] = pair.split("-").map(Number);
      return ordinal(bn) + " Battalion, " + ordinal(reg) + " " + branch;
    }) : [];
    row.units = [...battalions(infantry,"Infantry"), ...battalions(armor,"Armor"),
      ...battalions(artillery,"Field Artillery"), ...others];
  }
  const infantry = "infantryBrigade", armored = "armorBrigade";
  roster(27,infantry,"1-105 2-108 3-108");
  roster(29,infantry,"1-299 2-299 100-442","","1-487",["Troop E, 19th Cavalry","227th Engineer Company"]);
  roster(30,infantry,"1-119 1-120","1-252","",["Troop E, 196th Cavalry","881st Engineer Company"]);
  roster(30,armored,"4-117","3-109 4-109","3-115",["Troop B, 230th Cavalry","890th Engineer Company"]);
  roster(31,armored,"1-167","1-131 1-152","1-117",["Troop E, 31st Cavalry","31st Engineer Company"]);
  roster(32,infantry,"1-128 2-127","1-632","1-120",["Troop E, 105th Cavalry","32nd Engineer Company"]);
  roster(33,infantry,"2-129 1-131","","2-122",["Troop E, 106th Cavalry"]);
  roster(39,infantry,"1-153 2-153 3-153","","5-206",["Troop E, 151st Cavalry","239th Engineer Company"]);
  roster(41,infantry,"1-162 2-162 1-186","","2-218",["162nd Engineer Company"]);
  roster(45,infantry,"1-179 1-180 1-279","","1-160",["Troop E, 145th Cavalry","245th Engineer Company","45th Military Police Company"]);
  roster(48,infantry,"1-121 2-121","1-108","",["Troop E, 348th Cavalry"]);
  roster(53,infantry,"1-124 2-124 3-124","","2-116",["Troop E, 153rd Cavalry","153rd Engineer Company"]);
  roster(73,infantry,"1-147 1-148 1-166","","1-136",["Troop A, 237th Cavalry","837th Engineer Company"]);
  roster(81,infantry,"1-161 3-161","1-303 1-803","",["Troop E, 303rd Cavalry"]);
  roster(92,infantry,"1-65 2-65 1-295 1-296","","1-162",["Troop E, 192nd Cavalry","892nd Engineer Company"]);
  roster(116,armored,"","","1-148",["2nd Battalion, 116th Cavalry (Armor)","3rd Battalion, 116th Cavalry (Armor)",
    "1st Battalion, 82nd Cavalry (Mechanized Infantry)","Troop E, 116th Cavalry","129th Engineer Company"]);
  roster(155,armored,"1-155","1-198 2-198","",["Troop A, 98th Cavalry"]);
  roster(157,infantry,"1-314 1-315","6-68","3-15",["Troop C, 9th Cavalry","420th Engineer Company","157th Aviation Company"]);
  roster(163,armored,"1-163","2-163","3-49",["Troop E, 163rd Cavalry","1063rd Engineer Company"]);
  roster(187,infantry,"3-16 3-18 3-35","","5-5",["Troop D, 5th Cavalry","756th Engineer Company"]);
  roster(205,infantry,"3-3 1-409 1-410","","",["492nd Engineer Company"]);
  roster(218,infantry,"1-118 4-118","2-263","1-178",["Troop B, 713th Cavalry","125th Engineer Company"]);
  roster(256,infantry,"2-156 3-156","1-156","",["Troop E, 256th Cavalry"]);

  window.coldWar.add("late-reserve", sources, rows);
})();
