"use strict";
// 31 December home stations. The pre-modular records share the September
// 2001 roster until each division's transition to brigade combat teams.
(() => {
  const cw = window.coldWar, rows = [], sources = [];
  const src = (label,url) => sources.push([label,url])-1;
  const base = cw.rows.filter(r=>r.collection==="drawdown-active" && r.to===2001);
  const start = key=>base.find(r=>r.name===key || (r.id===key && !r.name.includes("Brigade")));
  const inherited = row=>row.sources.map(s=>src(...s));
  function carry(key,to,note,extra=[]) {
    const old = start(key);
    rows.push({...old,from:2001,to,note,refs:[...inherited(old),...extra]});
  }
  const kind = {A:"Armored ",H:"Heavy ",S:"Stryker ",I:"Infantry ",P:"Airborne ",B:""};
  // Numbers are brigade designations. Leave a team unqualified during a
  // conversion if the sources establish its number but not its final mix.
  const teams = list=>list.split(" ").map(([n,code])=>
    n+["","st","nd","rd","th","th"][n]+" "+kind[code]+"Brigade Combat Team");
  function division(id,from,to,station,list,refs,note,other=["Combat Aviation Brigade"]) {
    const {type,name,station:home} = start(id);
    rows.push({from,to,id,type,name,station:station||home,refs,note,component:"ra",
      modular:true,units:[...teams(list),...other]});
  }
  function unit(from,to,type,name,station,refs,note,units=[],id) {
    const row = {from,to,type,name,station,refs,note,units,id,component:"ra"};
    rows.push(row);
    return row;
  }
  const riley="Fort Riley, Kansas", carson="Fort Carson, Colorado", bliss="Fort Bliss, Texas";
  const lewis="Fort Lewis, Washington", jblm="Joint Base Lewis-McChord, Washington";
  const hood="Fort Hood, Texas", humphreys="Camp Humphreys, South Korea";
  const modules = src("CMH · FY 2004, modular force and first conversions",
    "https://history.army.mil/Portals/143/Images/Publications/Publication%20By%20Title%20Images/DAHSUM/PDF/cmhPub_101-35-1.pdf?ver=RIdDk2yrLOVYQt6CCrtE4Q%3D%3D#page=40");
  const cuts = src("U.S. Army · June 2013 force reductions",
    "https://www.army.mil/article/106433/june_25_2013_csa_press_conference_on_force_structure_reductions_as_delivered_includes_qa");
  const retype = src("U.S. Army · Fort Bliss and Fort Carson conversions",
    "https://www.army.mil/article/211368/army_announces_conversion_of_two_brigade_combat_teams");
  const rileyHistory = src("Fort Riley · Division history and the move from Germany",
    "https://home.army.mil/riley/index.php/about/history");
  const rileyMod = src("U.S. Army · Division modularization and Iraq rotations",
    "https://www.army.mil/article/24344/army_prepares_for_next_rotations_in_oif");
  const knox = src("U.S. Army · Fort Knox brigade inactivation",
    "https://www.army.mil/article/126677/duke_brigade_cases_colors_inactivates_at_fort_knox");
  const rileyCut = src("Army Sustainment · Closing the 4th Brigade at Fort Riley",
    "https://www.army.mil/article/176873/inactivation_an_opportunity_for_a_major_logistics_training_event");
  const tank = src("U.S. Army · 1st Armored Division at Fort Bliss",
    "https://www.army.mil/article/235464/1st_armored_division_marks_ninth_anniversary_at_fort_bliss");
  const tanks = src("U.S. Army · Restoring three armored brigades",
    "https://www.army.mil/article/223475/1st_stryker_brigade_combat_team_converts_to_armored_brigade");
  const cavalry = src("U.S. Army · Long Knife Brigade inactivation",
    "https://www.army.mil/article-amp/113345/long_knife_brigade_cases_colors_inactivates_during_ceremony");
  const korea = src("2nd Infantry Division · Unit history",
    "https://www.army.mil/2id");
  const seoul = src("U.S. Army · Division headquarters moves to Camp Humphreys",
    "https://www.army.mil/article/214028/2id_begins_anew_on_camp_humphreys");
  const rotations = src("Eighth Army · Korea’s rotational armored brigade",
    "https://www.army.mil/article/151600/1st_bct_inactivates_as_2nd_id_marks_50_years_in_korea");
  const fifth = src("U.S. Army · Fifth Stryker brigade at Fort Lewis",
    "https://www.army.mil/article/2929/new_stryker_brigade_takes_center_stage");
  const bayonet = src("Joint Base Lewis-McChord · 7th Infantry Division",
    "https://home.army.mil/lewis-mcchord/application/files/9615/6867/2725/UPDATE_JBLM_Standards_Book_-_v8_-_05_MAR_2019.pdf#page=14");
  const georgia = src("U.S. Army · Light infantry at Fort Stewart",
    "https://www.army.mil/article-amp/27810/vanguard_swarm_highlights_multiple_milestones_new_light_infantry_brigade_ready_for_any");
  const benning = src("Fort Benning · The last Sledgehammer battalions",
    "https://home.army.mil/benning/about");
  const bennTask = src("CMH · FY 2016, 1st Battalion, 28th Infantry",
    "https://history.army.mil/portals/143/Images/Publications/catalog/101-47-1.pdf#page=51");
  const stewart = src("U.S. Army · Fort Stewart armored conversion",
    "https://www.army.mil/article-amp/178911/army_announces_conversion_of_fort_stewart_based_infantry_brigade");
  const carsonHistory = src("Fort Carson · Station history and 2020 organization",
    "https://home.army.mil/carson/application/files/2516/7518/3649/INRMP2020to2025SIGNED.pdf#page=27");
  const carsonBct = src("U.S. Army · Fort Carson brigade reflagging",
    "https://www.army.mil/article/153311/4th_IBCT_reflags_to_2nd_IBCT/");
  const carson4 = src("U.S. Army · 4th Brigade in transformation",
    "https://www.army.mil/article/17623/army_units_announced_for_afghanistan_rotation");
  const drum = src("Fort Drum · 10th Mountain Division history",
    "https://home.army.mil/drum/units-tenants/10th-mountain-division-li");
  const polk = src("Fort Drum · 3rd Brigade moves to Fort Polk",
    "https://home.army.mil/drum/units-tenants/3rd-M-BDE");
  const tropic = src("U.S. Army · 25th Infantry Division history",
    "https://www.army.mil/article/202819/25th_id_history");
  const arctic = src("U.S. Army · Alaska’s transition from the 172nd",
    "https://www.army.mil/article/9262/Army_Prepares_for_Fall_2008_Active_duty_Rotations_in_Iraq/");
  const hawaii = src("U.S. Army · The 2016 infantry conversion in Hawaii",
    "https://home.army.mil/hawaii/7615/5503/2876/12-23.pdf#page=4");
  const jump = src("82nd Airborne Division · The 2006 reorganization",
    "https://api.army.mil/e2/c/downloads/2022/09/22/2e148f08/aaw22-press-kit.pdf#page=21");
  const jumpCut = src("82nd Airborne Division · The 2014 inactivation",
    "https://api.army.mil/e2/c/downloads/2022/02/04/29ae4116/82nd-airborne-division-press-kit-cao-3feb22.pdf#page=13");
  const eagles = src("Fort Campbell · 101st Airborne Division history",
    "https://home.army.mil/campbell/units/history");
  const currahee = src("U.S. Army · Inactivation of the 4th Brigade",
    "https://www.army.mil/article/125422/preserving_a_legacy_4th_brigade_combat_team_inactivating");
  const dragoon = src("U.S. Army · Stryker regiment moves to Germany",
    "https://www.army.mil/article/165/stryker_unit_now_calls_germany_home");
  const vilseck = src("2nd Cavalry Regiment · Regimental fact sheet",
    "https://www.2cr.army.mil/Portals/26/documents/2CR%20Fact%20Sheet.pdf?ver=2#page=1");
  const rifles = src("Fort Hood · 3rd Cavalry Regiment history",
    "https://home.army.mil/hood/units-tenants/3cr/3d-cavalry-regiment-history");
  const riflesChange = src("U.S. Army · 3rd Cavalry converts to Strykers",
    "https://www.army.mil/article-amp/70060/3rd_acr_transitions_to_strykers_changes_name");
  const alaska = src("Fort Wainwright · Changes in the Alaska brigade",
    "https://home.army.mil/wainwright/application/files/1815/0939/5912/FWA_INRMP_2013_Update_6-4-13_reduced.pdf#page=34");
  const italy = src("173rd Airborne Brigade · Unit history",
    "https://www.skysoldiers.army.mil/Portals/22/documents/OFFICIAL%20Maroon%20Book%202.pdf?ver=WcYzjOxxCsy1bkXr2Scmrw%3D%3D#page=4");
  const blackhawk = src("U.S. Army Europe · 172nd Infantry Brigade cases colors",
    "https://www.armyupress.army.mil/Journals/NCO-Journal/Archives/2013/May/05-31-172nd-Infantry-Brigade-cases-colors-in-Germany/");
  const baumholder = src("U.S. Army · 170th Brigade at Baumholder",
    "https://www.army.mil/article/88809/Bayonet_brigade_deactivates_at_Baumholder/");
  const conversion = src("Armor · 2005 brigade transitions",
    "https://www.benning.army.mil/armor/eARMOR/content/issues/2005/MAR_APR/ArmorMarchApril2005web.pdf#page=6");
  const fortLewis = src("U.S. Army · First Stryker deployment",
    "https://www.army.mil/article-amp/271770/the_road_to_victory_the_20th_anniversary_of_the_first_stryker_deployment");
  const aviation = src("Army Command and General Staff College · Korea aviation reorganization",
    "https://cgsc.contentdm.oclc.org/digital/api/collection/p15040coll2/id/1181/download#page=5");
  const rileyChange = src("U.S. Army · Fort Riley realignment",
    "https://www.army.mil/article/1048/army_accelerates_pace_of_modular_conversion");
  const bulldogs = src("U.S. Army · 3rd Brigade activation at Fort Bliss",
    "https://www.army.mil/article/23989/1st_armored_division_brigade_activated_at_fort_bliss");
  const iron = src("U.S. Army · Fort Carson Stryker conversion",
    "https://www.army.mil/article/118571/Army_to_convert_brigade_combat_team_at_Fort_Carson/");

  carry("1AD",2006,"The division headquarters remained in Wiesbaden as its brigades rotated to Iraq.",[tank]);
  division("1AD",2007,2007,null,"1H 2H",[tank,rileyChange],
    "The Fort Riley brigade transferred to the 1st Infantry Division as divisional units began moving to Fort Bliss.");
  division("1AD",2008,2008,null,"1H 2H 4H",[tank],
    "The 4th Brigade took the place of a 1st Cavalry Division brigade at Fort Bliss in March.");
  division("1AD",2009,2010,null,"1B 2B 3I 4H",[tank,bulldogs],
    "Fort Bliss activated the 3rd Infantry Brigade in July 2009. Division headquarters remained in Wiesbaden.");
  division("1AD",2011,2014,bliss,"1S 2B 3I 4A",[tank,tanks,cuts],
    "The headquarters moved from Wiesbaden in May 2011. The division gathered four maneuver brigades at Fort Bliss.");
  division("1AD",2015,2018,bliss,"1S 2A 3A",[tank,cuts,tanks],
    "After consolidation, one Stryker and two armored brigades remained at Fort Bliss.");
  division("1AD",2019,2021,bliss,"1A 2A 3A",[tank,tanks,retype],
    "The 1st Brigade exchanged its Strykers for tanks and Bradleys in 2019, giving the division three armored brigades.");
  carry("1CD",2004,"The Fort Hood division retained three maneuver brigades through its first Iraq rotation.",[cavalry]);
  division("1CD",2005,2012,null,"1H 2H 3H 4H",[cavalry,modules],
    "The division added its 4th Brigade at Fort Bliss in 2005. The Long Knife Brigade later joined the other brigades at Fort Hood.");
  division("1CD",2013,2021,null,"1A 2A 3A",[cavalry,cuts],
    "The 4th Brigade cased its colors in October 2013, leaving three armored teams at Fort Hood.");
  carry("1ID",2004,"Division headquarters remained at Würzburg while the 1st Brigade trained at Fort Riley.",[rileyHistory]);
  division("1ID",2005,2005,null,"1B 2B 3B 4I",[rileyHistory,modules],
    "The division began its transition with the addition of the 4th Brigade at Fort Riley. Headquarters remained in Germany.");
  division("1ID",2006,2007,riley,"1B 2B 3B 4I",[rileyHistory,rileyMod],
    "Headquarters returned from Würzburg in August 2006. Brigades reorganized on both sides of the Atlantic.");
  division("1ID",2008,2013,riley,"1H 2H 3I 4I",[rileyHistory,rileyMod,knox],
    "The division completed its modular conversion in 2008. The 3rd Brigade moved to Fort Knox in 2009.");
  division("1ID",2014,2014,riley,"1A 2A 4I",[rileyHistory,knox,rileyCut],
    "The 3rd Brigade inactivated at Fort Knox in May. The two armored brigades and the 4th Infantry Brigade remained.");
  division("1ID",2015,2021,riley,"1A 2A",[rileyHistory,rileyCut],
    "The 4th Brigade closed at Fort Riley in June 2015. Two armored brigades remained.");

  carry("2ID",2004,"Division headquarters remained in Korea. The 3rd Brigade at Fort Lewis pioneered the Stryker organization.",[korea]);
  division("2ID",2005,2005,null,"1H 2I 3S",[korea,conversion],
    "The 2nd Brigade returned from Iraq to Fort Carson. The 1st Brigade served in Korea and the 3rd trained at Fort Lewis.");
  division("2ID",2006,2006,null,"1H 2I 3S 4S",[korea],
    "The 4th Brigade formed at Fort Lewis on 1 June, joining the 3rd as the division’s second Stryker brigade.");
  division("2ID",2007,2007,null,"1H 2I 3S 4S 5S",[korea,fifth],
    "The new 5th Brigade at Fort Lewis brought the division to three Stryker brigades.");
  division("2ID",2008,2009,null,"1H 3S 4S 5S",[korea,fifth],
    "The division’s United States maneuver brigades were concentrated at Fort Lewis. The 5th took its Strykers to Afghanistan in 2009.");
  division("2ID",2010,2013,null,"1A 2S 3S 4S",[korea,bayonet,cuts],
    "The 5th Brigade became the 2nd in July 2010. The Lewis-McChord brigades retained their 2nd Division designations under the 7th Division training headquarters from 2012.");
  division("2ID",2014,2014,null,"1A 2S 3S",[korea,cuts,rotations],
    "Two Stryker brigades remained in Washington. The division still had an armored brigade permanently stationed in Korea.");
  const koreaNote = "The Army replaced its permanently stationed armored brigade with rotations in 2015. The two Stryker brigades carried 2nd Division designations in Washington.";
  division("2ID",2015,2017,null,"1S 2S",[rotations,bayonet,korea],koreaNote);
  division("2ID",2018,2021,humphreys,"1S 2S",[seoul,bayonet,rotations],
    "The headquarters moved from Camp Red Cloud to Camp Humphreys in 2018. Rotating armored brigades served in Korea while the two Stryker brigades trained at Lewis-McChord.");

  carry("3ID",2003,"The Fort Stewart and Fort Benning brigades formed the division’s force for the 2003 invasion of Iraq.",[modules,benning]);
  division("3ID",2004,2008,null,"1H 2H 3H 4H",[modules,georgia],
    "The division pioneered the Army’s modular heavy organization. A fourth brigade joined the three that went to Iraq in 2003.");
  division("3ID",2009,2014,null,"1H 2H 3H 4I",[georgia,benning,cuts],
    "The 4th Brigade converted to light infantry at Fort Stewart in 2009. The division retained its 3rd Brigade at Fort Benning.");
  division("3ID",2015,2016,null,"1A 2I",[benning,bennTask,stewart],
    "The Fort Benning brigade’s battalions stood down in December 2015. The division retained a battalion task force there.",
    ["Combat Aviation Brigade","1st Battalion, 28th Infantry"]);
  division("3ID",2017,2021,null,"1A 2A",[stewart,bennTask],
    "The 2nd Brigade began its return to armor in 2017, bringing the two Fort Stewart brigades to the same design.",
    ["Combat Aviation Brigade","1st Battalion, 28th Infantry"]);
  carry("4ID",2003,"The division operated from Fort Hood with its 3rd Brigade at Fort Carson.",[carsonHistory]);
  division("4ID",2004,2007,null,"1H 2H 3H 4H",[carson4,carsonHistory],
    "The division added its 4th Brigade in December 2004 as the Army adopted modular brigades.");
  division("4ID",2008,2008,null,"1H 2H 3H 4I",[carsonHistory,carsonBct],
    "The headquarters was still at Fort Hood as the Army consolidated brigades at Fort Carson.");
  division("4ID",2009,2013,carson,"1H 2H 3H 4I",[carsonHistory,carsonBct],
    "The headquarters returned to Fort Carson in 2009, bringing a heavy brigade from Texas.");
  division("4ID",2014,2014,carson,"1S 3A 4I",[carsonHistory,carsonBct,iron],
    "The division reorganized around one Stryker, one armored and one infantry brigade.");
  division("4ID",2015,2019,carson,"1S 2I 3A",[carsonBct,retype],
    "The 4th Infantry Brigade Combat Team took the 2nd Brigade designation in April 2015.");
  division("4ID",2020,2021,carson,"1S 2S 3A",[retype,carsonHistory],
    "The 2nd Brigade’s conversion gave Fort Carson two Stryker brigades alongside the 3rd Armored Brigade.");

  carry("10ID",2003,"The two Fort Drum brigades supplied light infantry for the early Afghanistan rotations.",[drum]);
  division("10ID",2004,2004,null,"1I 2I 3I",[drum,modules],
    "The division began converting to modular infantry brigades while the 2nd Brigade served in Iraq.");
  division("10ID",2005,2013,null,"1I 2I 3I 4I",[drum,polk],
    "The 4th Brigade at Fort Polk joined the three Fort Drum brigades in 2005.");
  division("10ID",2014,2014,null,"1I 2I 4I",[drum,polk],
    "The 3rd Brigade stood down at Fort Drum. The 4th remained at Fort Polk.");
  division("10ID",2015,2021,null,"1I 2I 3I",[drum,polk],
    "The 3rd Brigade reactivated at Fort Polk in February 2015 using the former 4th Brigade’s soldiers and equipment.");
  carry("25ID",2004,"The 1st Brigade trained at Fort Lewis while the 2nd and 3rd remained based in Hawaii.",[tropic]);
  division("25ID",2005,2005,null,"1S 2B 3I 4P",[tropic,arctic],
    "The Army activated the airborne 4th Brigade in Alaska in July. The division still had its 1st Brigade at Fort Lewis.");
  division("25ID",2006,2015,null,"1S 2S 3I 4P",[tropic,arctic,hawaii],
    "In December 2006 Alaska’s 172nd Brigade became the division’s 1st Brigade. The 1st and 4th were based in Alaska and the 2nd and 3rd in Hawaii.");
  division("25ID",2016,2021,null,"1S 2I 3I 4P",[tropic,hawaii,arctic],
    "The 2nd Brigade returned its Strykers in 2016. Both Hawaii brigades now served as light infantry while Alaska retained a Stryker and an airborne brigade.");
  carry("82ID",2005,"The division retained three parachute infantry brigades at Fort Bragg before converting in 2006.",[jump]);
  division("82ID",2006,2013,null,"1P 2P 3P 4P",[jump,jumpCut],
    "The June 2006 reorganization created four airborne brigade combat teams at Fort Bragg.");
  division("82ID",2014,2021,null,"1P 2P 3P",[jumpCut],
    "The 4th Brigade inactivated on 14 May 2014. Its 508th Infantry battalions transferred to the 2nd and 3rd Brigades.");
  carry("101ID",2003,"The three air assault brigades were based at Fort Campbell.",[eagles]);
  division("101ID",2004,2013,null,"1I 2I 3I 4I",[modules,eagles,currahee],
    "The division activated its fourth brigade in September 2004 during the first wave of modular conversions.",
    ["101st Combat Aviation Brigade","159th Combat Aviation Brigade"]);
  division("101ID",2014,2014,null,"1I 2I 3I",[eagles,currahee],
    "The Currahee Brigade inactivated in 2014, leaving three air assault infantry brigades and two aviation brigades.",
    ["101st Combat Aviation Brigade","159th Combat Aviation Brigade"]);
  division("101ID",2015,2021,null,"1I 2I 3I",[eagles],
    "The 159th Combat Aviation Brigade inactivated on 17 March 2015. The 101st Combat Aviation Brigade retained the division’s aviation mission.",
    ["101st Combat Aviation Brigade"]);

  // Give the detached brigades their own cards until their parent division
  // shows the same formation as a brigade combat team.
  carry("3rd Brigade, 3rd Infantry Division (Mechanized)",2003,
    "The 3rd Brigade operated from Fort Benning, separate from the Fort Stewart brigades.",[benning]);
  carry("3rd Brigade, 4th Infantry Division (Mechanized)",2003,
    "Fort Carson remained the home of the division’s Colorado brigade.",[carsonHistory]);
  carry("3rd Brigade, 1st Armored Division",2006,
    "The division’s 3rd Brigade was based at Fort Riley while its headquarters remained in Germany.",[rileyChange]);
  carry("1st Brigade, 1st Infantry Division (Mechanized)",2004,
    "The 1st Brigade remained in Kansas while division headquarters was based in Würzburg.",[rileyHistory]);
  carry("3rd Brigade, 2nd Infantry Division (Interim)",2001,
    "The Fort Lewis brigade continued testing the interim organization before receiving Strykers.",[fortLewis]);
  carry("1st Brigade, 25th Infantry Division (Interim)",2001,
    "This was the second Fort Lewis brigade selected to test the new organization.",[arctic]);
  unit(2002,2004,"infantryBrigade","3rd Stryker Brigade Combat Team, 2nd Infantry Division",lewis,[fortLewis,korea],
    "The Arrowhead Brigade fielded Strykers and made the first Stryker deployment to Iraq in 2003.",[],"2ID").modular=true;
  unit(2002,2004,"infantryBrigade","1st Stryker Brigade Combat Team, 25th Infantry Division",lewis,[arctic],
    "The Lancers started conversion in 2002 and deployed to Iraq in October 2004.",[],"25ID").modular=true;
  carry("6th Cavalry Brigade (Air Combat)",2004,
    "The brigade remained at Camp Humphreys until the Korean aviation reorganization in June 2005.",[aviation]);
  carry("U.S. Army Europe and Seventh Army",2005,
    "V Corps reported to the combined European headquarters in Heidelberg.");

  // Integrated and training headquarters are outside the ten maneuver
  // divisions. The Washington brigades appear once, under their 2ID colors.
  carry("7ID",2005,"Fort Carson’s active headquarters supported three National Guard brigades through 2005.",[bayonet]);
  carry("24ID",2005,"Fort Riley’s active headquarters supported three mechanized National Guard brigades until the 1st Division returned in 2006.",[rileyHistory]);
  unit(2012,2021,"headquarters","7th Infantry Division (Training and Readiness HQ)",jblm,[bayonet],
    "The division supervised training at Lewis-McChord. The Stryker teams kept their 2nd Infantry Division designations and appear under that division.",
    ["16th Combat Aviation Brigade","555th Engineer Brigade"],"7ID").reduced=true;
  carry("75th Ranger Regiment",2021,"Regimental headquarters and the 3rd Battalion were at Fort Benning. The 1st served at Hunter Army Airfield and the 2nd in Washington.");
  carry("10th Special Forces Group",2021,"The group retained its headquarters at Fort Carson.");
  carry("11th Armored Cavalry Regiment",2021,"The regiment provided the opposing force for rotations at the National Training Center.");
  carry("2nd Armored Cavalry Regiment",2003,"The light cavalry regiment operated from Fort Polk before the Fort Lewis conversion.",[conversion]);
  unit(2004,2005,"cavalryRegiment","2nd Cavalry Regiment",lewis,[conversion,modules],
    "The regiment moved from Fort Polk to Fort Lewis to begin Stryker conversion.");
  unit(2006,2010,"cavalryRegiment","2nd Stryker Cavalry Regiment","Vilseck, Germany",[dragoon,vilseck],
    "The Army welcomed its first Europe-based Stryker regiment to Vilseck in September 2006.").modular=true;
  unit(2011,2021,"cavalryRegiment","2nd Cavalry Regiment","Vilseck, Germany",[vilseck,dragoon],
    "The regiment retained its Stryker organization at Rose Barracks.").modular=true;
  carry("3rd Armored Cavalry Regiment",2005,"The regiment’s last Colorado home station was Fort Carson.",[rifles]);
  unit(2006,2010,"cavalryRegiment","3rd Armored Cavalry Regiment",hood,[rifles],
    "The regiment moved from Colorado to Fort Hood in 2006.");
  unit(2011,2021,"cavalryRegiment","3rd Cavalry Regiment",hood,[rifles,riflesChange],
    "The regiment dropped the armored designation as it began converting to Strykers in 2011.").modular=true;
  carry("172nd Infantry Brigade",2003,"The light infantry brigade trained in Alaska before its Stryker conversion.",[alaska]);
  unit(2004,2005,"infantryBrigade","172nd Stryker Brigade Combat Team","Fort Wainwright, Alaska",[alaska,arctic],
    "The Alaska brigade converted to Strykers in 2004 and deployed to Iraq in 2005.").modular=true;
  unit(2008,2012,"infantryBrigade","172nd Infantry Brigade","Grafenwöhr, Germany",[blackhawk],
    "The brigade formed in Germany in 2008 using the 1st Infantry Division’s former 2nd Brigade. It inactivated in 2013.").modular=true;
  unit(2009,2011,"infantryBrigade","170th Infantry Brigade","Baumholder, Germany",[baumholder],
    "The brigade at Baumholder retained a heavy presence in Germany until it inactivated in October 2012.").modular=true;
  carry("173rd Airborne Brigade",2005,"The two Vicenza infantry battalions formed the brigade’s airborne core.",[italy]);
  unit(2006,2021,"airborneBrigade","173rd Airborne Brigade","Vicenza, Italy",[italy],
    "In May 2006 the 1st Battalion, 508th Infantry became the 1st Battalion, 503rd Infantry. Both parachute infantry battalions now carried the 503rd designation.",
    ["1st Battalion, 503rd Infantry","2nd Battalion, 503rd Infantry"]).modular=true;

  for (const row of rows) {
    if (!row.modular) continue;
    if (row.type==="cavalryRegiment") row.teamType="Stryker";
    if (row.station.endsWith(", Germany") && row.type==="infantryBrigade") row.teamType="Heavy";
  }
  cw.add("gwot-active",sources,rows);
})();
