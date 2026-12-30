"use strict";
// December snapshots of home headquarters. After modularization, brigade
// associations include training relationships, which could differ in theater.
(function (cw) {
  const sources = [], rows = [];
  const source = (label,url) => sources.push([label,url]) - 1;
  const book = "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/Brigade-AHistory.pdf#page=";
  const divisions = source("Combat Studies Institute · Divisional brigades",book+205);
  const separate = source("Combat Studies Institute · Separate brigades",book+243);
  const map = source("National Guard Bureau · Division and brigade locations",
    "https://www.nationalguard.mil/Portals/31/Documents/ARNGpdfs/BCT.pdf#page=1");
  const training = source("National Guard Bureau · Division training relationships, August 2020",
    "https://www.army.mil/article/237760/army_national_guard_to_establish_eight_divisions_by_aligning_existing_arng_division_headquarters_with_down_trace_formations_for_training");
  const pa = source("CMH · Keystone Division headquarters lineage",
    "https://history.army.mil/LinkClick.aspx?fileticket=2p_NsMntcmU%3D&portalid=143#page=2");
  const keystone = source("Pennsylvania Manual · Division organization and stations",
    "https://www.pa.gov/content/dam/copapwp-pagov/en/dgs/documents/publications/documents/pa-manual-v-126.pdf#page=480");
  const stryker = source("U.S. Army · 56th Brigade and 104th Cavalry",
    "https://innovation.army.mil/News/Article-View/Article/4442056/2-104th-cavalry-deactivated/");
  const scranton = source("Pennsylvania National Guard · 55th Brigade conversion",
    "https://www.dvidshub.net/news/417642/55th-meb-gets-new-commander");
  const va = source("U.S. Army · 29th Division operations and training partners",
    "https://www.army.mil/article/246588/29th_id_cases_colors_begins_federal_active_duty");
  const spartan = source("Army Central · 29th and 35th Division relief, July 2017",
    "https://www.usarcent.army.mil/News/Article/1250552/task-force-spartan-changes-hands/");
  const wi = source("Red Arrow Association · 32nd Brigade history",
    "https://www.32nd-division.org/history/brief-history-of-the-32d-red-arrow-infantry-division-brigade/");
  const mn = source("Minnesota National Guard · 34th Division history",
    "https://minnesotanationalguard.ng.mil/wp-content/uploads/2021/06/34th-infantry-division-history.pdf#page=5");
  const first = source("CMH · 1st Brigade Combat Team, 34th Division",
    "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/DivisionAndCombinedArmsBrigades/Headquarters%20and%20Headquarters%20Company%201st%20Brigade%20Combat%20Team%2034th%20Infantry%20Division.pdf?ver=iNVKNvRl5uJzzg1rUu7Fzg%3D%3D#page=3");
  const iowa = source("U.S. Army · Iowa’s 2nd Brigade Combat Team in Afghanistan",
    "https://www.army.mil/article/242194/task_force_red_bulls_10_year_anniversary_tribute_to_iowa_national_guards_largest_deployment_since_wwii");
  const move = source("Minnesota National Guard · 2020 move to Arden Hills",
    "https://www.lrl.mn.gov/docs/2021/mandated/210172.pdf#page=14");
  const ks = source("Kansas Adjutant General · 35th Division partners, 2020",
    "https://media.defense.gov/2022/Jan/31/2002930747/-1/-1/1/2020%20ANNUAL%20REPORT.PDF#page=20");
  const tx = source("CMH · Texas division headquarters lineage",
    "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/DivisionAndCombinedArmsBrigades/36thInfantryDivision/Headquarters%20and%20Headquarters%20Battalion%2036th%20Infantry%20Division.pdf?ver=jKpPYGaR2Ine6ljQxMJTfg%3D%3D#page=2");
  const texas = source("Texas Military Department · 36th Division brigades",
    "https://tmd.texas.gov/36th-infantry-division");
  const ind = source("Indiana National Guard · 38th Division operations",
    "https://www.in.gov/indiana-national-guard/indiana-army-national-guard/38th-infantry-Division/");
  const allies = source("38th Division · Regional training assignments, 2021",
    "https://www.dvidshub.net/news/printable/398325");
  const ca = source("CMH · 40th Division headquarters lineage",
    "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/DivisionAndCombinedArmsBrigades/40thInfantryDivision/Headquarters%20and%20Headquarters%20Battalion%2040th%20Infantry%20Division.pdf?ver=E0Bjw8j-ZF3H_F8RJJSKAw%3D%3D#page=2");
  const south = source("U.S. Army · Train, Advise and Assist Command South",
    "https://www.army.mil/article/208146/new_commander_welcomed_at_train_advise_and_assist_command_south");
  const sun = source("CMH · 160th Infantry and California’s brigade redesignation",
    "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/InfantryIncludingRangers/160th%20Infantry%20Regiment.pdf?ver=7wwVwaXGB8wwqlkmV5WNuA%3D%3D#page=4");
  const ny = source("New York National Guard · Division operations and brigade training, 2009",
    "https://dmna.ny.gov/pressroom/?id=1241398460");
  const rainbow = source("New York National Guard · Task Force Liberty and Operation Spartan Shield",
    "https://dmna.ny.gov/pressroom/?id=1738619128");
  const troy = source("New York National Guard · Headquarters battalion and brigade training, 2015",
    "https://dmna.ny.gov/pressroom/?id=1445967733");
  const nj = source("New Jersey National Guard · 50th Brigade became the 44th",
    "https://www.nj.gov/military/outreach/newsletters/20250626.html");
  const washington = source("Washington Military Department · 81st Brigade history",
    "https://mil.wa.gov/about-the-81st");
  const conversion = source("Washington Military Department · 2016 Stryker conversion",
    "https://mil.wa.gov/asset/5ba421a0cd6d0#page=57");
  const seattle = source("Washington Military Department · 81st Brigade roster, fall 2019",
    "https://media-cdn.dvidshub.net/pubs/pdf_49164.pdf#page=9");

  const texasReport = source("Texas Military Department · 2018 biennial report, 36th Division",
    "https://tmd.texas.gov/SharedFiles/Download.aspx?fileid=236&mid=4369&pageid=1291#page=24");
  const heavy = source("Minnesota National Guard · 1st Heavy Brigade Combat Team, 2011",
    "https://www.dvidshub.net/image/499607/operation-new-dawn");
  const home = {
    28:"Harrisburg, Pennsylvania", 29:"Fort Belvoir, Virginia", 34:"Rosemount, Minnesota",
    35:"Fort Leavenworth, Kansas", 36:"Austin, Texas", 38:"Indianapolis, Indiana",
    40:"Los Alamitos, California", 42:"Troy, New York", 49:"Austin, Texas"
  };
  const ordinal = n => n + (n%100 >= 11 && n%100 <= 13 ? "th" : ["th","st","nd","rd"][n%10] || "th");
  const brigade = (n,kind="Infantry") => ordinal(n)+" "+kind+" Brigade Combat Team";
  const aviation = n => ordinal(n)+" Combat Aviation Brigade";
  function division(n,from,to,refs,units,note) {
    const modular = from >= 2006;
    const station = n === 34 && from >= 2020 ? "Arden Hills, Minnesota" : home[n];
    const type = n === 49 || (!modular && n === 42) ? "armor" :
      modular || n === 29 || n === 36 ? "infantry" : "mechanized";
    const suffix = type === "mechanized" ? " (Mechanized)" : n === 29 && !modular ? " (Light)" : "";
    const name = ordinal(n)+(n === 49 ? " Armored Division" : " Infantry Division")+suffix;
    const id = n+(n === 49 ? "AD" : "ID");
    rows.push({component:"ng",id,from,to,name,station,type,modular,
      refs:[...refs,modular ? map : divisions,...(from >= 2020 ? [training] : [])],
      units:units.map(u=>typeof u === "number" ? ordinal(u)+" Brigade" : u),note});
  }

  division(28,2001,2003,[pa],[2,55,56],
    "The Harrisburg headquarters entered federal service in 2002 and returned to state control in May 2003.");
  division(28,2004,2005,[pa,stryker],[2,55,56],
    "The 56th Brigade began its transition to Stryker vehicles in 2004.");
  const penn = [brigade(2),brigade(56,"Stryker"),aviation(28)];
  division(28,2006,2006,[pa,stryker],[brigade(56,"Stryker")],
    "The division was converting its brigades to the modular organization. The 56th led the Guard’s transition to Stryker vehicles.");
  division(28,2007,2011,[pa,keystone,stryker,scranton],[...penn,brigade(55,"Heavy")],
    "The 55th and 56th Brigades each received a squadron of the 104th Cavalry in 2007.");
  division(28,2012,2015,[pa,keystone,scranton],[...penn,brigade(55,"Armored")],
    "The division combined infantry, Stryker and armored brigades with the 28th Combat Aviation Brigade.");
  division(28,2016,2021,[pa,keystone,scranton],[...penn,"55th Maneuver Enhancement Brigade"],
    "On 1 September 2016 the Scranton headquarters changed from an armored brigade to a maneuver enhancement brigade.");

  division(29,2001,2002,[va],[1,3,26],
    "The headquarters led Task Force Eagle in Bosnia from October 2001 through April 2002.");
  division(29,2003,2005,[va],[1,3,26],
    "The light division brought together units from Virginia, Maryland and Massachusetts.");
  division(29,2006,2015,[va],[aviation(29)],
    "Maryland and Virginia soldiers from the division served in Kosovo from August 2006 through November 2007.");
  division(29,2016,2020,[va,spartan],[aviation(29)],
    "The division headquarters led Task Force Spartan until the 35th Division relieved it in July 2017.");
  division(29,2021,2021,[va],[brigade(30,"Armored"),brigade(53),aviation(29),"226th Maneuver Enhancement Brigade","113th Sustainment Brigade","142nd Fires Brigade"],
    "The division returned to federal service for Task Force Spartan. The brigades shown were its training partners at home.");

  division(34,2001,2004,[mn,wi],[1,2],
    "The 32nd Brigade left the division on 1 October 2001. The Minnesota and Iowa brigade headquarters remained.");
  division(34,2005,2005,[mn,first],[1,2],
    "Minnesota reorganized the 1st Brigade as a brigade combat team on 1 September. It entered federal service five days later.");
  division(34,2006,2011,[mn,first,heavy,iowa],[brigade(1,"Heavy"),brigade(2)],
    "The 1st Brigade served in Iraq. Iowa’s 2nd Brigade deployed to Afghanistan in 2010.");
  const redBulls = [brigade(1,"Armored"),brigade(2),aviation(34)];
  division(34,2012,2019,[mn,iowa,move],redBulls,
    "The Red Bulls combined Minnesota’s armored brigade with Iowa’s infantry brigade. The division headquarters remained in Rosemount.");
  division(34,2020,2021,[move,iowa],redBulls,
    "The headquarters moved from Rosemount to Arden Hills. Soldiers held their first training weekend at the new Vessey Readiness Center in November 2020.");

  division(35,2001,2002,[ks],[66,67,149],
    "Illinois provided the 66th Brigade, Nebraska the 67th and Kentucky the 149th.");
  division(35,2003,2005,[ks],[66,149],
    "Nebraska converted the 67th Brigade headquarters into an area support group in 2003.");
  division(35,2006,2016,[ks],[],
    "The Santa Fe Division retained its headquarters at Fort Leavenworth during the change to modular brigade combat teams.");
  division(35,2017,2019,[ks,spartan],[],
    "On 13 July 2017 the 35th Division took command of Task Force Spartan in Kuwait from the 29th Division.");
  division(35,2020,2021,[ks],[brigade(39),brigade(45),brigade(155,"Armored"),"35th Expeditionary Combat Aviation Brigade"],
    "Kansas listed training partners from Arkansas, Oklahoma, Mississippi and Missouri. The headquarters remained at Fort Leavenworth.");

  division(49,2001,2003,[tx],[2,3,36],
    "Texas retained the Lone Star armored division until the return of the 36th Infantry Division in 2004.");
  division(36,2004,2005,[tx],[],
    "On 1 May 2004 the former 36th Brigade headquarters of the 49th Armored Division became the 36th Infantry Division headquarters at Austin.");
  const texans = [brigade(56),brigade(72),aviation(36)];
  division(36,2006,2011,[tx,texas,texasReport],texans,
    "Texas organized infantry brigade combat teams at Fort Worth and Houston. The division headquarters returned from federal service in October 2011.");
  division(36,2012,2019,[tx,texasReport],texans,
    "Texas expanded the headquarters into a headquarters battalion in September 2012. The division’s two infantry brigades operated from Fort Worth and Houston.");
  division(36,2020,2021,[tx,texas],texans,
    "The Austin headquarters entered federal service on 24 September 2020 and returned to state control on 28 October 2021.");

  division(38,2001,2005,[ind],[2,37,46],
    "The Cyclone Division brought together Indiana’s 2nd Brigade, Ohio’s 37th and Michigan’s 46th.");
  division(38,2006,2018,[ind],[aviation(38)],
    "The Indianapolis headquarters trained with other components at Camp Atterbury, including a division exercise in February 2015.");
  division(38,2019,2019,[ind],[aviation(38)],
    "The headquarters deployed to Camp Arifjan, Kuwait, in July to lead Task Force Spartan.");
  division(38,2020,2021,[ind,allies],[brigade(33),brigade(37),brigade(76),aviation(38),"38th Sustainment Brigade","149th Maneuver Enhancement Brigade"],
    "Regional training paired the Indiana headquarters with brigades from Illinois, Ohio and Kentucky alongside Indiana units.");

  division(40,2001,2006,[ca],[1,2,3],
    "California’s three brigade headquarters served with the Los Alamitos division.");
  division(40,2007,2007,[ca,sun],[brigade(40)],
    "California organized the 40th Infantry Brigade Combat Team as part of the Guard’s modular reorganization.");
  division(40,2008,2016,[ca,sun],[brigade(79)],
    "California redesignated its 40th Infantry Brigade Combat Team as the 79th on 1 September 2008.");
  division(40,2017,2021,[ca,sun,south],[brigade(79)],
    "Division personnel formed the headquarters staff of Train, Advise and Assist Command South in Afghanistan in October 2017.");

  division(42,2001,2004,[ny],[3,50,86],
    "The Rainbow Division helped lead New York’s response to the attacks on the World Trade Center in September 2001.");
  // The four responding battalions are a dated selection from the division
  // history. Keep this group separate from year-end brigade assignments.
  rows.at(-1).response = {
    year:2001, title:"11 September 2001 · New York City",
    units:["1st Battalion, 69th Infantry","1st Battalion, 101st Cavalry",
      "1st Battalion, 258th Field Artillery","642nd Division Aviation Support Battalion"]
  };
  division(42,2005,2005,[ny,rainbow],[3,50,86],
    "The division led Task Force Liberty north of Baghdad. Its home brigades and the units under its command in Iraq differed.");
  division(42,2006,2008,[ny],[aviation(42)],
    "The Troy headquarters trained with Egyptian forces in the Bright Star exercise in November 2007.");
  const rainbowTeams = n => [brigade(27),brigade(n),brigade(86),aviation(42)];
  division(42,2009,2016,[ny,troy],rainbowTeams(50),
    "Training partners included New York’s 27th, New Jersey’s 50th and Vermont’s 86th. Troy organized a headquarters battalion in October 2011.");
  division(42,2017,2019,[troy,nj],rainbowTeams(44),
    "On 15 June 2017 New Jersey replaced the 50th Brigade designation with the historic 44th.");
  division(42,2020,2021,[rainbow,nj,troy],rainbowTeams(44),
    "The headquarters led Operation Spartan Shield forces in 2020. The brigades shown reflect home training relationships.");

  // The September file supplies only the documented pre-modular headquarters.
  // Give each a fresh year range and local source indexes in the December series.
  const fy04 = source("Army budget overview · FY 2004 Guard divisions and brigades",
    "https://www.asafm.army.mil/Portals/72/Documents/BudgetMaterial/20042005/base%20budget/overview%20and%20highlights/greenbk.pdf#page=18");
  const hawaii = source("Hawaii Department of Defense · 29th Brigade headquarters lineage",
    "https://dod.hawaii.gov/blog/history-of-the-headquarters-and-headquarters-company-29th-infantry-brigade-combat-team/");
  const tennessee = source("Tennessee Military Department · 278th regimental reorganizations",
    "https://www.tn.gov/military/news/2025/5/23/278th-armored-cavalry-regiment-selected-for-army-s-force-structure-transformation.html");
  const cavalry = source("CMH · 108th Cavalry squadrons in the 48th and 256th Brigades",
    "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/ArmoredCavalry/108th%20Cavalry%20Regiment.pdf?ver=QWTRpP9bb4sSKDvoCiNM8g%3D%3D#page=2");
  const macon = source("Georgia National Guard · 48th Brigade in Macon",
    "https://ga.ng.mil/Public-Affairs/Media/Article/2824068/volunteer-brigade-hosts-change-of-command-welcomes-29th-commander/");
  const lafayette = source("Louisiana National Guard · 256th Infantry Brigade Combat Team",
    "https://geauxguard.la.gov/organization/louisiana-national-guard/");
  const enid = source("CMH · 45th Fires Brigade lineage",
    "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/FieldArtillery/45th%20Fires%20Brigade.pdf?ver=uWy-dPbC7qax-UaproCI6g%3D%3D#page=2");
  const thunderbird = source("CMH · Oklahoma’s 45th Infantry Brigade Combat Team",
    "https://history.army.mil/LinkClick.aspx?fileticket=gL_vdr-lJgY%3D&portalid=143#page=2");
  const cmhCopy = "https://www.officialmilitaryribbons.com/pdf/army_divisions_brigade_lineage_honors_pdf/Headquarters%20and%20Headquarters%20Company%2C%20";
  const empire = source("CMH · 27th Infantry Brigade Combat Team lineage",cmhCopy+"27th%20Infantry%20Brigade%20Combat%20Team.pdf#page=2");
  const volunteer = source("CMH · 48th Infantry Brigade Combat Team lineage",cmhCopy+"48th%20Infantry%20Brigade%20Combat%20Team.pdf#page=3");
  const tiger = source("Louisiana National Guard · September 2006 brigade reorganization",
    "https://geauxguardmuseums.com/wp-content/uploads/2022/12/2009winterpelicandispatch.pdf#page=13");
  const lastYear = {29:2002,31:2001,45:2007,48:2006,256:2005,278:2005};
  const previous = cw.rows.filter(r=>r.collection === "drawdown-guard" && r.to === 2001 && !r.id);
  for (const row of previous) {
    const n = parseInt(row.name);
    if (n === 81) continue;
    const artillery = row.type === "artillery";
    const to = lastYear[n] || 2004;
    const refs = row.sources.map(ref=>{
      const index = sources.indexOf(ref);
      return index === -1 ? sources.push(ref)-1 : index;
    });
    if (artillery) refs.push(enid);
    else if (to >= 2004) refs.push(fy04);
    if (n === 29) refs.push(hawaii);
    if (n === 45 && !artillery) refs.push(thunderbird);
    if (n === 48) refs.push(volunteer);
    if (n === 278) refs.push(tennessee);
    const {name,station,type,units,note} = row;
    rows.push({component:"ng",from:2001,to,name,station,type,units,refs,
      note:artillery ? "Oklahoma retained the field artillery brigade headquarters at Enid." : note});
  }
  function independent(from,to,name,station,refs,note,units=[],teamType) {
    const modular = name.includes("Combat Team") || !!teamType;
    const type = /Armored|Heavy/.test(name) ? "armorBrigade" : "infantryBrigade";
    rows.push({component:"ng",from,to,name,station,type,modular,refs,note,units,teamType});
  }
  // From 2009 the 27th appears with the 42nd. The 45th appears with the
  // 35th starting in 2020, when the Kansas report lists its training partners.
  independent(2005,2008,brigade(27),"Syracuse, New York",[empire],
    "New York reorganized the Syracuse headquarters as a brigade combat team on 1 September 2005. The brigade entered federal service in January 2008.");
  independent(2003,2006,"29th Infantry Brigade","Kapolei, Hawaii",[hawaii],
    "The headquarters moved from Honolulu to Kapolei on 1 January 2003. It entered federal service in August 2004.");
  independent(2007,2021,brigade(29),"Kapolei, Hawaii",[hawaii],
    "Hawaii reorganized the brigade on 1 September 2007. The headquarters served federal tours in 2008–09, 2012–13 and 2018–19.");
  independent(2008,2009,brigade(45),"Oklahoma City, Oklahoma",[thunderbird],
    "The 45th converted to a brigade combat team on 1 September 2008 while in federal service.");
  independent(2010,2019,brigade(45),"Norman, Oklahoma",[thunderbird],
    "The Thunderbird headquarters moved from Oklahoma City to Norman on 1 July 2010 and returned to federal service in March 2011.");
  independent(2007,2021,brigade(48),"Macon, Georgia",[macon,cavalry,volunteer],
    "Georgia’s Volunteer Brigade received the 1st Squadron, 108th Cavalry in September 2007.",["1st Squadron, 108th Cavalry"]);
  independent(2006,2006,brigade(256),"Lafayette, Louisiana",[lafayette,tiger],
    "Louisiana formed the 256th Special Troops Battalion during the brigade’s September reorganization.",["256th Special Troops Battalion"]);
  independent(2007,2021,brigade(256),"Lafayette, Louisiana",[lafayette,cavalry],
    "Louisiana’s Tiger Brigade received the 2nd Squadron, 108th Cavalry in September 2007.",["2nd Squadron, 108th Cavalry"]);
  independent(2006,2017,"278th Armored Cavalry Regiment","Knoxville, Tennessee",[tennessee],
    "Tennessee retained the cavalry title when it reorganized the regiment as a heavy brigade combat team in 2006.",[],"Heavy");
  independent(2018,2021,"278th Armored Cavalry Regiment","Knoxville, Tennessee",[tennessee],
    "In 2018 the Knoxville headquarters reorganized as an armored brigade combat team under its regimental colors.",[],"Armored");
  const camp = source("Library of Congress · Camp Williams brigade headquarters, 2001–05",
    "https://tile.loc.gov/storage-services/master/pnp/habshaer/wi/wi0700/wi0755/data/wi0755data.pdf#page=2");
  const redArrow = source("Red Arrow Association · Wisconsin brigade roster, 2007–17",
    "https://www.32nd-division.org/history/history-of-the-32d-red-arrow-infantry-brigade-combat-team/organization-of-the-32d-red-arrow-infantry-brigade-combat-team-ibct-from-1-oct-07-to-ca-jan-17/");
  independent(2001,2006,"32nd Infantry Brigade","Camp Douglas, Wisconsin",[wi,camp],
    "On 1 October 2001 Wisconsin’s Red Arrow left the 34th Division and became a separate light infantry brigade.");
  independent(2007,2021,brigade(32),"Camp Douglas, Wisconsin",[wi,redArrow],
    "Wisconsin reorganized the brigade as an infantry brigade combat team and returned it to the 34th Division in October 2007. The brigade mobilized for Iraq in February 2009.");

  const sea = "Seattle, Washington";
  independent(2001,2005,"81st Infantry Brigade (Mechanized)",sea,[washington,separate],
    "Washington’s mechanized brigade mobilized for Iraq and served there in 2004.");
  independent(2006,2011,brigade(81,"Heavy"),sea,[washington,map],
    "The brigade served a second rotation in Iraq from August 2008 to August 2009.");
  independent(2012,2015,brigade(81,"Armored"),sea,[washington],
    "The brigade used Abrams tanks and Bradley fighting vehicles before its selection for conversion to Strykers in 2015.");
  independent(2016,2018,brigade(81,"Stryker"),sea,[conversion,washington],
    "Washington converted the 81st to a Stryker brigade in 2016.");
  independent(2019,2019,brigade(81,"Stryker"),sea,[seattle],
    "Washington’s fall 2019 roster lists five battalions in Washington, one cavalry squadron in Oregon and one infantry battalion in California.",
    ["1st Battalion, 161st Infantry","3rd Battalion, 161st Infantry","1st Battalion, 185th Infantry",
     "1st Squadron, 82nd Cavalry","2nd Battalion, 146th Field Artillery","898th Brigade Engineer Battalion","181st Brigade Support Battalion"]);
  independent(2020,2021,brigade(81,"Stryker"),sea,[seattle,washington],
    "The brigade headquarters in Seattle drew units from Washington, Oregon and California.");

  cw.add("gwot-guard",sources,rows);
})(window.coldWar);
