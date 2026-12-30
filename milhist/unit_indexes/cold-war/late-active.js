"use strict";
// Regular Army home stations. Each interval ends in the last calendar year
// represented. Short deployments and mobilization partners belong in the notes.
(() => {
  const rows = [], sources = [];
  const source = (title, url) => sources.push([title, url]) - 1;
  const cmh = "https://history.army.mil/portals/143/Images/Publications/catalog/";
  const wilson = "https://webdoc.sub.gwdg.de/ebook/p/2005/CMH_2/www.army.mil/cmh-pg/books/lineage/m-f/chapter";
  const brigade = "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/Brigade-AHistory.pdf";
  const usars = "https://www.ausa.org/sites/default/files/SR-1984-Regiments-of-the-US-Army.pdf";
  const germany = "https://www.usarmygermany.com/Units/";
  const total = source("CMH · Maneuver and Firepower, tables 34–36 (1978)", wilson + "13.htm");
  const modern = source("CMH · Maneuver and Firepower, chapter XIV and tables 37–39", wilson + "14.htm");
  const partners = source("Combat Studies Institute · The Brigade, round-out assignments", brigade + "#page=92");
  const gulf = source("CMH · War in the Persian Gulf, deployment of VII Corps",
    "https://history.army.mil/Portals/143/Images/Publications/Publication%20By%20Title%20Images/W%20PDF/CMH_70-117-1.pdf?ver=-a7yKDCH8sYqb_HqknWdEA%3D%3D#page=26");
  const fy89 = source("Army Historical Summary · FY 1989, light divisions", cmh + "101-21.pdf#page=77");
  const fy90 = source("Army Historical Summary · FY 1990–91, force structure", cmh + "101-22.pdf#page=77");
  const excellence = source("TRADOC · The Army of Excellence, light division trials", cmh + "69-4-1.pdf#page=88");
  const regiments = source("Association of the United States Army · Regiments of the U.S. Army, 1984", usars + "#page=13");
  const panama = source("CMH · U.S. Military Intervention in Panama, 1987–89", cmh + "55-1-1.pdf");
  const bragg = "Fort Bragg, North Carolina";
  const campbell = "Fort Campbell, Kentucky";
  const hood = "Fort Hood, Texas";
  const stewart = "Fort Stewart, Georgia";
  const lewis = "Fort Lewis, Washington";
  const benning = "Fort Benning, Georgia";
  const ord = "Fort Ord, California";
  const schofield = "Schofield Barracks, Hawaii";
  const carson = "Fort Carson, Colorado";
  const ordinal = n => n + (n % 100 >= 11 && n % 100 <= 13 ? "th" : ["th","st","nd","rd"][n % 10] || "th");
  const infantry = (reg, ...numbers) => numbers.map(n => ordinal(n) + " Battalion, " + ordinal(reg) + " Infantry");
  const add = (from, to, type, name, station, refs, note, units = [], id) => {
    const row = {component:"ra", from, to, type, name, station, refs, note, units};
    if (id) row.id = id;
    rows.push(row);
  };
  function division(id, type, station, from, to, refs, note, units) {
    const branch = id.endsWith("AD") ? "Armored" : id === "1CD" ? "Cavalry" :
      id === "10ID" ? "Mountain" : ["82ID","101ID"].includes(id) ? "Airborne" : "Infantry";
    add(from, to, type, ordinal(parseInt(id)) + " " + branch + " Division", station, refs, note, units, id);
  }

  // Year-end German stations reflect reunification. The overseas deployments
  // below retain the home garrison so that a station search spans 1990.
  const franconia = source("U.S. Army · Ansbach and VII Corps mobilization",
    "https://www.army.mil/article/243613/thirty_years_desert_storm_ansbach_community_members_look_back");
  const forward = source("1st Infantry Division (Forward) · Göppingen and brigade units",
    germany + "1st%20Inf%20Div/USAREUR_1st%20Inf%20DivFwd.htm");
  const north = source("2nd Armored Division (Forward) · Brigade 75 and Garlstedt",
    germany + "2nd%20Armd%20Div/USAREUR_2nd%20ArmdDivFwd.htm");
  const wiesbaden = source("4th Infantry Division (Forward) · Brigade 76",
    germany + "4th%20Inf%20Div/USAREUR_4th%20InfDivFwd.htm");
  const vCorps = source("V Corps history · Order of battle in 1990",
    "https://www.usarmygermany.com/units/corps/V%20Corps%20History%20Revised%20Nov%202001.pdf#page=6");
  const lions = source("U.S. Army · 1st Battalion, 68th Armor lineage",
    "https://www.officialmilitaryribbons.com/pdf/army_armored_cavalry_lineage_honors_pdf/1st%20Battalion%2C%2068th%20Armor%20Regiment.pdf#page=2");
  division("1AD","armor","Ansbach, West Germany",1977,1989,[total,modern,franconia],
    "The 1st Armored Division served with VII Corps in Bavaria. Its headquarters operated from Hindenburg Kaserne in Ansbach.");
  division("1AD","armor","Ansbach, Germany",1990,1990,[modern,gulf,franconia],
    "The division received orders to join VII Corps in Saudi Arabia. Its 1st Brigade stayed in Germany.");
  division("3AD","armor","Frankfurt, West Germany",1977,1989,[total,modern],
    "The division trained for the defense of central Germany. Its tank and mechanized infantry battalions served under V Corps.");
  division("3AD","armor","Frankfurt, Germany",1990,1990,[modern,gulf,vCorps,
    source("3rd Armored Division Association · 4th Battalion, 18th Infantry","https://www.3ad.org/unitpages.cfm?subpage=5060")],
    "The division prepared for deployment with VII Corps. The V Corps list still uses earlier infantry designations, so the infantry entry follows the Gelnhausen battalion’s record.",
    [...infantry(18,4),"2nd Battalion, 32nd Armor","4th Battalion, 32nd Armor","3rd Battalion, 8th Cavalry (Armor)",
      "4th Battalion, 8th Cavalry (Armor)","2nd Battalion, 67th Armor","4th Battalion, 67th Armor","3rd Squadron, 12th Cavalry",
      "2nd Battalion, 3rd Field Artillery","4th Battalion, 82nd Field Artillery","23rd Engineer Battalion","143rd Signal Battalion",
      "45th Forward Support Battalion","54th Forward Support Battalion","503rd Forward Support Battalion","122nd Main Support Battalion"]);
  division("3ID","mechanized","Würzburg, West Germany",1977,1989,[total,modern,franconia],
    "The division served in northern Bavaria. Its 1989 organization balanced five mechanized infantry battalions with five tank battalions.");
  division("3ID","mechanized","Würzburg, Germany",1990,1990,[modern,franconia,gulf],
    "Division headquarters remained in Germany. The 3rd Brigade joined the 1st Armored Division for the Gulf deployment.");
  division("8ID","mechanized","Bad Kreuznach, West Germany",1977,1989,[total,modern,lions],
    "The division served in the V Corps sector. Its active maneuver force went from eleven battalions in the 1978 return to ten in 1989.",
    ["1st Battalion, 68th Armor"]);
  division("8ID","mechanized","Bad Kreuznach, Germany",1990,1990,[modern,vCorps],
    "The division retained its German headquarters. The V Corps order of battle lists five mechanized infantry and five armor battalions.",
    [...infantry(8,3,4,5),...infantry(13,1),...infantry(39,1),"4th Battalion, 34th Armor",
      "1st Battalion, 68th Armor","2nd Battalion, 68th Armor","3rd Battalion, 77th Armor","5th Battalion, 77th Armor",
      "3rd Squadron, 7th Cavalry","2nd Battalion, 29th Field Artillery","4th Battalion, 29th Field Artillery","6th Battalion, 29th Field Artillery",
      "12th Engineer Battalion","8th Signal Battalion","118th Forward Support Battalion","208th Forward Support Battalion",
      "202nd Forward Support Battalion","708th Main Support Battalion"]);
  division("1ID","mechanized","Fort Riley, Kansas",1977,1989,[total,modern,forward],
    "The 1st and 2nd Brigades trained at Fort Riley. The 3rd Brigade served in Germany as the 1st Infantry Division (Forward).");
  division("1ID","mechanized","Fort Riley, Kansas",1990,1990,[modern,gulf,forward],
    "The Fort Riley force received orders for Southwest Asia. The forward brigade remained based in Germany.");
  const firstForward = (from,to,note,units) => add(from,to,"infantryBrigade","3rd Brigade, 1st Infantry Division (Mechanized)",
    "Göppingen, " + (from === 1990 ? "Germany" : "West Germany"),[forward,total],note,units,"1ID");
  firstForward(1977,1982,"The forward headquarters at Cooke Barracks controlled units at several southern German posts.",infantry(26,1));
  firstForward(1983,1983,"The 299th Support Battalion activated on 20 October to support the brigade.",
    [...infantry(26,1),"299th Support Battalion"]);
  firstForward(1984,1988,"The 299th Support Battalion supplied and maintained the forward brigade.",["299th Support Battalion"]);
  firstForward(1989,1989,"The German brigade operated separately from the two Fort Riley brigades.",
    [...infantry(16,1,4),"3rd Battalion, 34th Armor","2nd Battalion, 5th Field Artillery","299th Support Battalion"]);
  firstForward(1990,1990,"The brigade remained in Germany. Selected personnel reinforced the Gulf deployment.",
    [...infantry(16,4),"299th Support Battalion"]);
  division("2AD","armor",hood,1977,1977,[total,north],
    "The division rotated units between Texas and its Brigade 75 commitment in Germany.");
  division("2AD","armor",hood,1978,1989,[total,modern,north],
    "Two brigades served at Fort Hood. The 3rd Brigade took up permanent stations in northern Germany as the 2nd Armored Division (Forward).");
  division("2AD","armor",hood,1990,1990,[modern,gulf],
    "The 1st Brigade from Texas and the forward brigade from Germany received separate missions in the Gulf buildup.");
  const secondForward = (from,to,station,note,units) =>
    add(from,to,"armorBrigade","3rd Brigade, 2nd Armored Division",station,[north,total,modern],note,units,"2AD");
  secondForward(1977,1977,"Grafenwöhr, West Germany","Brigade 75 brought successive Fort Hood contingents to German training areas.");
  secondForward(1978,1978,"Garlstedt, West Germany","The brigade became the 2nd Armored Division (Forward) in July. Its move north began that autumn.");
  secondForward(1979,1979,"Garlstedt, West Germany","Permanent units replaced the last rotating contingents early in the year.",
    [...infantry(41,3),...infantry(50,2),"2nd Battalion, 66th Armor","1st Battalion, 14th Field Artillery",
      "Troop C, 2nd Squadron, 1st Cavalry","Company D, 17th Engineer Battalion"]);
  secondForward(1980,1988,"Garlstedt, West Germany","The forward brigade trained from Lucius D. Clay Kaserne in northern Germany.");
  secondForward(1989,1989,"Garlstedt, West Germany","The brigade paired two tank battalions with a mechanized infantry battalion.",
    ["2nd Battalion, 66th Armor","3rd Battalion, 66th Armor",...infantry(41,1),"4th Battalion, 3rd Field Artillery"]);
  secondForward(1990,1990,"Garlstedt, Germany","The brigade received deployment orders for Southwest Asia as part of the VII Corps buildup.");
  division("4ID","mechanized",carson,1977,1983,[total,modern,wiesbaden],
    "In addition to its Colorado force the division maintained a 4th Brigade at Wiesbaden for NATO.");
  division("4ID","mechanized",carson,1984,1988,[modern,wiesbaden],
    "The Army inactivated the forward brigade in 1984 as it modernized heavy units in Europe.");
  division("4ID","mechanized",carson,1989,1990,[modern,partners],
    "The 1989 reduction removed the 2nd Brigade. The Guard’s 116th Cavalry Brigade took on the mobilization mission. Earlier 1989 charts show the force before that reduction.");
  add(1977,1983,"infantryBrigade","4th Brigade, 4th Infantry Division (Mechanized)","Wiesbaden, West Germany",[total,modern,wiesbaden],
    "Brigade 76 reinforced V Corps from Wiesbaden until its 1984 inactivation.",[],"4ID");
  division("5ID","mechanized","Fort Polk, Louisiana",1977,1990,[total,modern,partners],
    "Two active brigades trained at Fort Polk. Louisiana’s 256th Infantry Brigade would bring the division to three brigades on mobilization.");
  const gimlets = source("25th Infantry Division Association · 21st Infantry assignments",
    "https://www.25thida.org/units/infantry/21st-infantry-regiment/");
  division("24ID","infantry",stewart,1977,1978,[total,partners,gimlets],
    "The Fort Stewart division paired two active brigades with Georgia’s 48th Infantry Brigade for mobilization.",infantry(21,2));
  division("24ID","mechanized",stewart,1979,1986,[modern,partners,gimlets],
    "The division converted to mechanized infantry in September 1979. The 48th Infantry Brigade continued as its National Guard partner.",infantry(21,2));
  division("24ID","mechanized",stewart,1987,1989,[modern,partners,gimlets],
    "The 2nd Battalion, 21st Infantry inactivated in December 1987. Battalions of the 7th Infantry joined the division that year.");
  division("24ID","mechanized",stewart,1990,1990,[modern,gulf,partners],
    "The division deployed to Saudi Arabia with the 197th Infantry Brigade from Fort Benning in place of its Guard brigade.");
  const cavalry = source("1st Cavalry Division Association · 5th Cavalry", "https://1cda.org/history/history-5cav/");
  const cavEarly = ["1st Battalion, 5th Cavalry (Mechanized)","2nd Battalion, 5th Cavalry (Armor)"];
  const cavLate = ["1st Battalion, 5th Cavalry (Mechanized)","2nd Battalion, 5th Cavalry (Mechanized)"];
  division("1CD","armor",hood,1977,1983,[total,modern,cavalry],
    "The Army used a 1st Cavalry Division brigade to test a proposed heavy division organization at Fort Hood in 1979.",cavEarly);
  division("1CD","armor",hood,1984,1985,[modern,cavalry,partners],
    "Mississippi’s 155th Armored Brigade became the division’s round-out brigade in 1984.",cavEarly);
  division("1CD","armor",hood,1986,1986,[modern,cavalry],
    "The 2nd Battalion, 5th Cavalry left the division in September, during an exchange of regimental assignments.",[cavEarly[0]]);
  division("1CD","armor",hood,1987,1989,[modern,cavalry,partners],
    "The 2nd Battalion, 5th Cavalry returned to Fort Hood in January 1987. The 155th Armored Brigade retained its mobilization role.",cavLate);
  division("1CD","armor",hood,1990,1990,[modern,gulf,cavalry],
    "The Fort Hood division deployed to Saudi Arabia on Operation Desert Shield.",cavLate);

  const alaska = source("U.S. Army Alaska · 172nd Brigade and 6th Division", "https://home.army.mil/wainwright/history");
  const drum = source("Fort Drum · 10th Mountain Division history", "https://home.army.mil/drum/units-tenants/10th-mountain-division-li");
  const drum2 = source("Fort Drum · 2nd Brigade history", "https://home.army.mil/drum/units-tenants/2nd-M-BDE");
  const light = source("Army History · Light Fighters at Fort Ord", "https://www.lineofdeparture.army.mil/Journals/Army-History/Archive/Winter-2025/The-Light-Fighters/");
  const motor = source("TRADOC · The interim motorized division", cmh + "69-4-1.pdf#page=102");
  const hawaii = source("U.S. Army Hawaii · 25th Infantry Division history", "https://home.army.mil/hawaii/5215/4941/3783/25th_ID_History.pdf");
  division("2ID","infantry","Camp Casey, South Korea",1977,1989,[total,modern],
    "The division combined foot infantry, mechanized infantry and armor north of Seoul. Its mission alongside the Republic of Korea Army required a different structure from the new U.S. light divisions.");
  division("2ID","infantry","Camp Casey, South Korea",1990,1990,[modern,fy90],
    "By September the division had adopted a special organization with two U.S. armor, two mechanized and two air assault infantry battalions. Korean units supplied additional maneuver forces.");
  division("6ID","infantry","Fort Richardson, Alaska",1986,1989,[alaska,modern,partners],
    "The 172nd Infantry Brigade provided the nucleus of the light division in March 1986. The Army Reserve’s 205th Infantry Brigade held the round-out mission.");
  division("6ID","infantry","Fort Wainwright, Alaska",1990,1990,[alaska,modern,
    source("U.S. Army · 1st Battalion, 501st Infantry","https://www.army.mil/article/166602/1st_battalion_airborne_501st_infantry_unit_history")],
    "Division headquarters moved north to Fort Wainwright in 1990. The airborne battalion remained at Fort Richardson.",["1st Battalion, 501st Parachute Infantry"]);
  const polarBears = source("Army Historical Foundation · 31st Infantry history","https://armyhistory.org/31st-infantry-regiment/");
  division("7ID","infantry",ord,1977,1983,[total,partners,polarBears],
    "The Oregon National Guard’s 41st Infantry Brigade would complete the Fort Ord division on mobilization.",infantry(31,2));
  division("7ID","infantry",ord,1984,1984,[light,excellence,partners,polarBears],
    "Fort Ord began the Army’s first conversion of a standard infantry division to the light organization. The 41st Brigade’s round-out mission ended.",infantry(31,2));
  division("7ID","infantry",ord,1985,1985,[light,excellence,polarBears,gimlets],
    "By October the division had converted to a rapid deployment force. Nine active infantry battalions replaced the earlier reliance on a Guard brigade.",
    [...infantry(31,2),...infantry(21,5)]);
  division("7ID","infantry",ord,1986,1988,[light,modern,gimlets],
    "The 4th Battalion, 21st Infantry joined its sister battalion at Fort Ord in January 1986.",infantry(21,4,5));
  division("7ID","infantry",ord,1989,1989,[modern,panama,light],
    "The division deployed light infantry to Panama in December for Operation Just Cause.");
  division("7ID","infantry",ord,1990,1990,[fy90,light],
    "The division remained based at Fort Ord after the Panama operation.");
  division("9ID","infantry",lewis,1977,1979,[total],
    "Fort Lewis trained an infantry division with its own mechanized and tank elements.");
  division("9ID","infantry",lewis,1980,1981,[modern,source("Combat Studies Institute · High Technology Test Bed", brigade + "#page=97")],
    "The Army chose the 9th Infantry Division as its High Technology Test Bed in 1980 to try lighter equipment and new ways to organize a division.");
  division("9ID","infantry",lewis,1982,1985,[modern,motor],
    "In 1982 the test bed shifted from evaluating individual weapons to testing how a motorized division could deploy and fight.");
  division("9ID","infantry",lewis,1986,1987,[modern,motor],
    "The 9th began operating as an interim motorized division in October 1986. Its wheeled force included combined arms battalions.");
  division("9ID","infantry",lewis,1988,1989,[modern,motor,partners,
    source("CMH · 1st Battalion, 33rd Armor lineage",
      "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/ArmoredCavalry/1st%20Squadron%2033d%20Cavalry%20Regiment.pdf?ver=W3IpQGlz8J6_QfMwXlLzIA%3D%3D")],
    "The division lost its 2nd Brigade in 1988. Washington’s 81st Infantry Brigade took the round-out mission and I Corps transferred the 1st Battalion, 33rd Armor to the division.",
    ["1st Battalion, 33rd Armor"]);
  division("9ID","infantry",lewis,1990,1990,[modern,fy90,partners],
    "The 9th remained on the rolls as the Army prepared to reduce it to a separate motorized brigade. The 81st Infantry Brigade retained the mobilization mission.");
  division("10ID","infantry","Fort Drum, New York",1985,1985,[drum,drum2],
    "The Army reactivated the 10th Mountain Division on 13 February. Its 2nd Brigade formed at Fort Benning in October while Fort Drum expanded.",["1st Brigade","2nd Brigade"]);
  division("10ID","infantry","Fort Drum, New York",1986,1987,[drum2,partners,modern],
    "The division split its two active brigades between New York and Georgia. New York’s 27th Infantry Brigade held the third brigade mission.");
  division("10ID","infantry","Fort Drum, New York",1988,1990,[drum2,fy89,partners],
    "The 2nd Brigade moved from Fort Benning to Fort Drum in October 1988. The Army completed the division’s activation in fiscal 1989.");
  add(1985,1987,"infantryBrigade","2nd Brigade, 10th Mountain Division",benning,[drum2,fy89],
    "The brigade organized at Fort Benning on 7 October 1985 and trained there until moving to Fort Drum in 1988.",[],"10ID");
  division("25ID","infantry",schofield,1977,1984,[total,partners,hawaii],
    "The division relied on Hawaii’s 29th Infantry Brigade to complete its wartime organization.");
  division("25ID","infantry",schofield,1985,1986,[hawaii,modern,partners],
    "The Army selected the division for conversion to light infantry in 1985. The new design called for all three brigades on active duty.");
  division("25ID","infantry",schofield,1987,1990,[fy89,hawaii,modern],
    "The division completed its light infantry conversion in October 1987. Its three brigades drew on nine infantry battalions.");

  // The infantry index covers regiments 1–200. Add the higher-numbered
  // airborne regiments here using the dated redesignations of their battalions.
  const airborne = source("82nd Airborne Division · Grenada, Honduras and Panama",
    "https://api.army.mil/e2/c/downloads/2022/09/22/2e148f08/aaw22-press-kit.pdf#page=18");
  const devils = source("CMH · 3rd Battalion, 504th Infantry lineage",
    "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/InfantryIncludingRangers/3d%20Battalion%20504th%20Infantry.pdf?ver=LvQOh6pMvxmPkqZtMCkGJg%3D%3D");
  const panthers = source("505th Panther Association · 3rd Brigade history","https://505thpantherassociation.org/history.html");
  const falcons = source("325th Infantry · Exchange of the Italy and Fort Bragg battalions","https://en.wikipedia.org/wiki/325th_Infantry_Regiment");
  const airAssault = source("Fort Campbell · Brigade lineages", "https://home.army.mil/campbell/units/history");
  const old82 = [...infantry(504,1,2),...infantry(508,2),...infantry(325,1,2,3),...infantry(505,1,2),...infantry(508,1)];
  const new82 = [...infantry(504,1,2,3),...infantry(325,1,2,4),...infantry(505,1,2,3)];
  const refs82 = [modern,airborne,devils,panthers,falcons];
  division("82ID","airborne",bragg,1977,1982,[total,airborne,regiments],
    "The division kept nine parachute infantry battalions ready for deployment from Fort Bragg.",old82);
  division("82ID","airborne",bragg,1983,1985,[airborne,regiments],
    "The 2nd Battalion, 325th Infantry led the division’s deployment to Grenada in October 1983. Battalions of the 505th and 508th followed.",old82);
  division("82ID","airborne",bragg,1986,1987,refs82,
    "The 1986 changes brought each brigade’s infantry under one regimental designation. The division completed its new airborne organization in fiscal 1987.",new82);
  division("82ID","airborne",bragg,1988,1988,refs82,
    "Two battalions of the 504th Infantry deployed to Honduras for Operation Golden Pheasant in March.",new82);
  division("82ID","airborne",bragg,1989,1989,[...refs82,panama],
    "The 1st Brigade deployed to Panama in December for Operation Just Cause.",new82);
  division("82ID","airborne",bragg,1990,1990,[...refs82,gulf],
    "Fort Bragg paratroopers were among the first Army units sent to Saudi Arabia in August for Operation Desert Shield.",new82);
  const first = infantry(327,1,2,3), second = infantry(502,1,2,3), third = infantry(187,1,2,3);
  const old101 = [...infantry(327,1,2),...infantry(502,2),...infantry(501,1),...infantry(502,1),...infantry(506,1),
    ...infantry(187,3),...infantry(503,1,2)];
  const new101 = [...first,...second,...third];
  division("101ID","airmobile",campbell,1977,1982,[total,airAssault,regiments],
    "The division retained its airborne title while training its infantry for helicopter assaults.",old101);
  division("101ID","airmobile",campbell,1983,1983,[airAssault,regiments],
    "The 1st Brigade grouped its battalions under the 327th Infantry. The 4th Battalion, 187th Infantry replaced the 2nd Battalion, 503rd Infantry in October.",
    [...first,...infantry(501,1),...infantry(502,1),...infantry(506,1),...infantry(187,3,4),...infantry(503,1)]);
  division("101ID","airmobile",campbell,1984,1986,[airAssault,regiments,modern],
    "The 3rd Brigade now had the 3rd, 4th and 5th Battalions of the 187th Infantry. The regiment’s first two battalions served in Panama.",
    [...first,...second,...infantry(187,3,4,5)]);
  division("101ID","airmobile",campbell,1987,1989,[airAssault,modern],
    "In 1987 the 4th and 5th Battalions, 187th Infantry became the 1st and 2nd Battalions. Each brigade now had three battalions numbered 1 through 3.",new101);
  division("101ID","airmobile",campbell,1990,1990,[airAssault,modern,gulf],
    "The air assault division deployed to Saudi Arabia with its aviation brigade and nine infantry battalions.",new101);

  // Independent brigades, armored cavalry and selected supporting formations.
  const brigadeHistory = source("Combat Studies Institute · The Brigade, active brigade history", brigade + "#page=250");
  const berlin = source("Berlin U.S. Military Veterans Association · Brigade history",
    "https://www.berlinveterans.com/content.aspx?club_id=564697&module_id=790305&page_id=22");
  add(1977,1982,"infantryBrigade","Berlin Brigade","West Berlin",[berlin,modern],
    "Three battalions of the 6th Infantry formed the American infantry garrison in the divided city.",infantry(6,2,3,4));
  add(1983,1983,"infantryBrigade","Berlin Brigade","West Berlin",[berlin,modern],
    "The Army adopted the separate infantry brigade table for Berlin to strengthen the brigade headquarters.",infantry(6,2,3,4));
  add(1984,1989,"infantryBrigade","Berlin Brigade","West Berlin",[berlin,modern],
    "The 502nd Infantry replaced the 6th Infantry designations in 1984. Its other three battalions served with the 101st Airborne Division.",infantry(502,4,5,6));
  add(1990,1990,"infantryBrigade","Berlin Brigade","Berlin, Germany",[berlin,modern],
    "The U.S. brigade remained in Berlin after German reunification.",infantry(502,4,5,6));
  add(1977,1982,"infantryBrigade","172nd Infantry Brigade","Fort Richardson, Alaska",[alaska,total],
    "The brigade trained for arctic operations at Fort Richardson and Fort Wainwright.");
  add(1983,1985,"infantryBrigade","172nd Infantry Brigade","Fort Richardson, Alaska",[alaska,regiments],
    "Three battalions took the 327th Infantry designation in 1983. The brigade became the basis for the 6th Infantry Division in March 1986.",infantry(327,4,5,6));
  add(1977,1978,"infantryBrigade","193rd Infantry Brigade","Fort Kobbe, Canal Zone",[total],
    "The brigade defended the canal and U.S. installations on both coasts.");
  add(1979,1983,"infantryBrigade","193rd Infantry Brigade","Panama Canal area, Panama",[total,brigadeHistory],
    "The brigade continued to protect the canal after the end of the Canal Zone in 1979.");
  add(1984,1986,"infantryBrigade","193rd Infantry Brigade","Panama Canal area, Panama",[airAssault,brigadeHistory],
    "The 187th Infantry split its battalions between Panama and Fort Campbell. Two served in this brigade.",infantry(187,1,2));
  add(1987,1990,"infantryBrigade","193rd Infantry Brigade","Fort Clayton, Panama",[modern,panama,airAssault],
    "The Atlantic side’s light infantry served at Fort Davis. The Pacific side’s airborne battalion served at Fort Kobbe.",
    [...infantry(87,5),"1st Battalion, 508th Airborne Infantry"]);
  const knox = "Fort Knox, Kentucky";
  const reduction = source("Armor · Reorganization of the 194th Armored Brigade, September 1990",
    "https://www.benning.army.mil/armor/EArmor/content/issues/1990/NOV_DEC/ArmorNovemberDecember1990web.pdf#page=7");
  add(1977,1983,"armorBrigade","194th Armored Brigade",knox,[total,brigadeHistory],
    "The 1978 return lists two tank battalions and a mechanized infantry battalion at Fort Knox.");
  add(1984,1988,"armorBrigade","194th Armored Brigade",knox,[modern,brigadeHistory],
    "Forces Command reorganized the 194th under its new heavy brigade design in 1984.");
  add(1989,1989,"armorBrigade","194th Armored Brigade",knox,[modern,reduction],
    "The two tank battalions carried the colors of the 10th Cavalry.",
    ["1st Battalion, 10th Cavalry (Armor)","2nd Battalion, 10th Cavalry (Armor)",...infantry(15,4),"1st Battalion, 77th Field Artillery","522nd Engineer Company"]);
  add(1990,1990,"armorBrigade","194th Armored Brigade",knox,[reduction],
    "The brigade reorganized on 28 September. Four battalions and two company-size elements cased their colors. The model illustrates the earlier heavy brigade.");
  add(1977,1983,"infantryBrigade","197th Infantry Brigade",benning,[total,brigadeHistory],
    "The separate brigade trained at Fort Benning. In 1978 it had two mechanized infantry battalions and a tank battalion.");
  add(1984,1989,"infantryBrigade","197th Infantry Brigade (Mechanized)",benning,[modern,brigadeHistory],
    "The brigade adopted the heavy brigade organization in 1984.");
  add(1990,1990,"infantryBrigade","197th Infantry Brigade (Mechanized)",benning,[modern,brigadeHistory,gulf],
    "The brigade deployed from Fort Benning to join the 24th Infantry Division in Saudi Arabia.");

  const rifles = source("Fort Hood · 3rd Cavalry Regiment history","https://home.army.mil/hood/units-tenants/3cr/3d-cavalry-regiment-history");
  const blackhorse = source("11th Armored Cavalry Regiment · Germany",germany + "ArmoredCav/USAREUR_11thACR.htm");
  add(1977,1989,"cavalryRegiment","2nd Armored Cavalry Regiment","Nuremberg, West Germany",[franconia,gulf],
    "The regiment screened the frontier in the VII Corps sector.");
  add(1990,1990,"cavalryRegiment","2nd Armored Cavalry Regiment","Nuremberg, Germany",[gulf,franconia],
    "The regiment received orders to move from Germany to Saudi Arabia with VII Corps.");
  add(1977,1989,"cavalryRegiment","3rd Armored Cavalry Regiment","Fort Bliss, Texas",[rifles],
    "The regiment trained for desert operations and for NATO reinforcement exercises in Europe.");
  add(1990,1990,"cavalryRegiment","3rd Armored Cavalry Regiment","Fort Bliss, Texas",[rifles,gulf],
    "The regiment deployed from Fort Bliss to Saudi Arabia during Operation Desert Shield.");
  add(1977,1989,"cavalryRegiment","11th Armored Cavalry Regiment","Fulda, West Germany",[blackhorse],
    "The regiment screened the Fulda Gap for V Corps.");
  add(1990,1990,"cavalryRegiment","11th Armored Cavalry Regiment","Fulda, Germany",[blackhorse],
    "The regiment remained based in Fulda after the border opened.");
  const helicopter = source("Army Aviation · Fort Hood aviation directory, 1988",
    "https://www.armyaviationmagazine.com/images/archive/backissues/1988/88_08_09.pdf#page=84");
  add(1977,1987,"airCavalryBrigade","6th Cavalry Brigade (Air Combat)",hood,[total,helicopter],
    "This separate air combat brigade gave the corps its own reconnaissance and attack helicopters.",["Headquarters Troop"]);
  add(1988,1990,"airCavalryBrigade","6th Cavalry Brigade (Air Combat)",hood,[helicopter,source("Army Historical Summary · FY 1989, Apache units",cmh + "101-21.pdf#page=88")],
    "The brigade operated attack helicopters for III Corps at Fort Hood.",["Headquarters Troop","1st Squadron, 6th Cavalry"]);

  const ranger = source("U.S. Army Special Operations Command · Ranger battalions","https://www.army.mil/usasoc");
  const rangerLineage = source("CMH · 75th Infantry and 75th Ranger Regiment",
    "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/InfantryIncludingRangers/75th%20Infantry%20Regiment.pdf?ver=1PVRLrCVClCMzJtlmlZMUA%3D%3D");
  add(1977,1977,"infantryBattalion","1st Battalion (Ranger), 75th Infantry",stewart,[ranger],
    "The first Ranger battalion remained at Fort Stewart before its move to Hunter Army Airfield.");
  add(1978,1983,"infantryBattalion","1st Battalion (Ranger), 75th Infantry","Hunter Army Airfield, Georgia",[ranger],
    "The battalion moved from Fort Stewart to Hunter Army Airfield in September 1978.");
  add(1977,1983,"infantryBattalion","2nd Battalion (Ranger), 75th Infantry",lewis,[ranger],
    "The second Ranger battalion trained at Fort Lewis before regimental headquarters formed.");
  const rangers = infantry(75,1,2,3);
  add(1984,1985,"infantryRegiment","75th Infantry Regiment (Ranger)",benning,[ranger,rangerLineage],
    "Regimental headquarters and the 3rd Battalion formed at Fort Benning in 1984. The 1st and 2nd remained at Hunter Army Airfield and Fort Lewis.",rangers);
  add(1986,1990,"infantryRegiment","75th Ranger Regiment",benning,[ranger,rangerLineage],
    "The regiment received its new designation on 3 February 1986. Its three battalions served at Hunter Army Airfield, Fort Lewis and Fort Benning respectively.",
    [1,2,3].map(n => ordinal(n) + " Battalion, 75th Ranger Regiment"));

  const tenth = source("Fort Carson · 10th Special Forces Group history","https://home.army.mil/carson/units-tenants/tenants/10sfg/10sfg-history");
  const fifth = source("Fort Campbell · 5th Special Forces Group history","https://home.army.mil/campbell/index.php/5thSFG");
  add(1977,1990,"headquarters","10th Special Forces Group","Fort Devens, Massachusetts",[tenth],
    "Group headquarters stayed at Fort Devens while the 1st Battalion served at Bad Tölz.");
  add(1977,1989,"headquarters","1st Battalion, 10th Special Forces Group","Bad Tölz, West Germany",[tenth],
    "The forward battalion remained in Bavaria after the group moved to Massachusetts.");
  add(1990,1990,"headquarters","1st Battalion, 10th Special Forces Group","Bad Tölz, Germany",[tenth],
    "The forward battalion continued to serve in Bavaria after reunification.");
  add(1977,1990,"headquarters","7th Special Forces Group",bragg,
    [source("CMH · 7th Special Forces Group lineage","https://history.army.mil/LinkClick.aspx?fileticket=Z9rX3ym6Dv0%3D&portalid=143#page=2"),panama],
    "The group maintained its headquarters at Fort Bragg and deployed elements to Latin America.");
  add(1977,1987,"headquarters","5th Special Forces Group",bragg,[fifth],
    "The group operated from Fort Bragg following its return from Southeast Asia.");
  add(1988,1990,"headquarters","5th Special Forces Group",campbell,[fifth],
    "The group transferred its headquarters from Fort Bragg to Fort Campbell in 1988.");
  add(1984,1990,"headquarters","1st Special Forces Group",lewis,
    [source("CMH · 1st Special Forces Group lineage","https://history.army.mil/LinkClick.aspx?fileticket=sbxprI_XdZ4%3D&portalid=143")],
    "The group headquarters activated at Fort Lewis in September 1984.");
  add(1990,1990,"headquarters","3rd Special Forces Group",bragg,
    [source("U.S. Army · 3rd Special Forces Group history","https://www.army.mil/article/214761/3rd_special_forces_group_history")],
    "The Army reactivated the group on 1 July 1990.");
  const engineers = source("7th Engineer Brigade · VII Corps service and deployment",
    "https://www.21tsc.army.mil/Portals/21/7%20EN%20BDE%20-%20Welcome%20Letter.pdf#page=1");
  const medical = source("Army Medical Logistics Command · Medical materiel in Europe","https://www.amlc.army.mil/USAMMC-E/History/");
  const seventh = source("7th Army Training Command · U.S. Army Europe and Seventh Army",
    "https://www.7atc.army.mil/Portals/17/Documents/7ATC_2020PCSguide.pdf#page=4");
  for (const [from,to,country] of [[1977,1989,"West Germany"],[1990,1990,"Germany"]]) {
    add(from,to,"headquarters","U.S. Army Europe and Seventh Army","Heidelberg, " + country,[seventh,modern,gulf],
      "The Heidelberg headquarters controlled the two U.S. corps in Germany.",["V Corps","VII Corps"]);
    add(from,to,"engineer","7th Engineer Brigade","Stuttgart area, " + country,[engineers],
      from === 1990 ? "The brigade deployed with VII Corps for Operation Desert Shield." : "The brigade provided combat engineers for VII Corps.");
    add(from,to,"medical","U.S. Army Medical Materiel Center, Europe","Pirmasens, " + country,[medical],
      "The center supplied medical materiel to the European theater.");
  }
  window.coldWar.add("late-active", sources, rows);
})();
