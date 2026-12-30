"use strict";
// Calendar year-end through 2000, then 10 September 2001. The charts distinguish a
// reduced headquarters from a division that has ceased to exist altogether.
(() => {
  const rows = [], sources = [];
  const source = (title, url) => sources.push([title, url]) - 1;
  const cmh = "https://history.army.mil/portals/143/Images/Publications/catalog/";
  const flags = "https://history.army.mil/Portals/143/UnitHistory/Reflagging%20the%20Army.pdf?ver=8o5pq85siZLnlaDNprilHg%3D%3D";
  const reductions = source("CMH · Maneuver and Firepower, postwar reductions",cmh+"60-14.pdf#page=444");
  const moves = source("CMH · Maneuver and Firepower, brigade moves and redesignations",cmh+"60-14.pdf#page=445");
  const early = source("CMH · Reflagging the Army, the first cuts",flags+"#page=15");
  const decisions = source("CMH · Reflagging the Army, selecting the ten divisions",flags+"#page=19");
  const orders = source("CMH · Reflagging the Army, effective dates and ceremonies",flags+"#page=32");
  const roster = source("CMH · Reflagging the Army, Appendix E, current and proposed unit assignments",flags+"#page=42");
  const fy91 = source("Army Historical Summary · FY 1990–91, reductions and roundout brigades",cmh+"101-22.pdf#page=76");
  const fy92 = source("Army Historical Summary · FY 1992, European drawdown",cmh+"101-23-1.pdf#page=15");
  const fy93 = source("Army Historical Summary · FY 1993, postwar division strength and stations",
    "https://history.army.mil/LinkClick.aspx?fileticket=3X6bn3WKXtI%3D&portalid=143#page=34");
  const fy95 = source("Army Historical Summary · FY 1995, brigade realignments",
    "https://history.army.mil/Portals/143/Images/Publications/Publication%20By%20Title%20Images/DAHSUM/PDF/CMH_Pub_101-26-1.pdf?ver=VMzrLVbazK3fQJXLcfgThw%3D%3D#page=50");
  const rhine = source("U.S. Army in Germany · Bad Kreuznach, January 1992",
    "https://usarmygermany.com/USAREUR_City_BadKreuznach.htm");
  const alaska = source("U.S. Army Alaska · Fort Wainwright history","https://home.army.mil/wainwright/about/history");
  const lewisHistory = source("CMH · Headquarters, 7th Infantry Division, lineage",
    "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/DivisionAndCombinedArmsBrigades/7th%20Infantry%20Division/Headquarters%20and%20Headquarters%20Company%207th%20Infantry%20Division.pdf?ver=tx_9NZpf-j3UfT2CsJYIJA%3D%3D");
  const guns29 = source("CMH · 2nd Battalion, 29th Field Artillery, lineage",cmh+"60-11-p1.pdf#page=801");
  const guns82 = source("CMH · 4th Battalion, 82nd Field Artillery, lineage",cmh+"60-11-p2.pdf#page=280");
  const ad = "Bad Kreuznach, Germany", wurzburg = "Würzburg, Germany";
  const hood = "Fort Hood, Texas", polk = "Fort Polk, Louisiana", riley = "Fort Riley, Kansas";
  const stewart = "Fort Stewart, Georgia", benning = "Fort Benning, Georgia", carson = "Fort Carson, Colorado";
  const lewis = "Fort Lewis, Washington", wainwright = "Fort Wainwright, Alaska", hawaii = "Schofield Barracks, Hawaii";
  const bragg = "Fort Bragg, North Carolina", campbell = "Fort Campbell, Kentucky", drum = "Fort Drum, New York";
  const ordinal = n=>n+(n%100>=11 && n%100<=13 ? "th" : ["th","st","nd","rd"][n%10] || "th");
  const bns = (branch,pairs)=>pairs.split(" ").map(pair=>{
    const [bn,reg] = pair.split("-").map(Number);
    return ordinal(bn)+" Battalion, "+ordinal(reg)+" "+branch;
  });
  const inf = pairs=>bns("Infantry",pairs);
  const ar = pairs=>bns("Armor",pairs);
  const fa = pairs=>bns("Field Artillery",pairs);
  const brigades = (...ns)=>ns.map(n=>ordinal(n)+" Brigade");
  function add(from,to,type,name,station,refs,note,units=[],id) {
    const row = {component:"ra",from,to,type,name,station,refs,note,units,id};
    rows.push(row);
    return row;
  }
  function div(id,from,to,station,refs,note,units=[]) {
    const branch = id.endsWith("AD") ? "Armored" : id==="1CD" ? "Cavalry" :
      id==="10ID" ? "Mountain" : ["82ID","101ID"].includes(id) ? "Airborne" : "Infantry";
    const type = ["Armored","Cavalry"].includes(branch) ? "armor" : id==="82ID" ? "airborne" :
      id==="101ID" ? "airmobile" : ["2ID","6ID","7ID","10ID","25ID"].includes(id) ? "infantry" : "mechanized";
    return add(from,to,type,ordinal(parseInt(id))+" "+branch+" Division",station,refs,note,units,id);
  }

  // German garrisons. The Bosnia deployment delayed several German battalion
  // redesignations until 1997. Keep the existing numbers in the 1996 roster.
  div("8ID",1991,1991,ad,[fy92,rhine,guns29],
    "The division remained in Bad Kreuznach through December. Its headquarters inactivated on 17 January 1992 and the 1st Armored Division took over the post.",fa("2-29"));
  div("3AD",1991,1991,"Frankfurt, Germany",[fy92,guns82],
    "The division returned from the Gulf to Germany and began closing its units. The Army inactivated the division on 15 August 1992.",fa("4-82"));
  div("1AD",1991,1991,"Ansbach, Germany",[rhine,fy92],
    "The division returned to its Ansbach headquarters after the Gulf War. It moved to Bad Kreuznach in January 1992.");
  div("1AD",1992,1993,ad,[rhine,reductions,guns29],
    "The division took over the former 8th Infantry Division station. The 2nd Battalion, 29th Field Artillery changed divisions there on 17 January 1992.",fa("2-29"));
  div("1AD",1994,1994,ad,[reductions,decisions],
    "The 3rd Brigade moved its personnel and equipment to Fort Lewis, Washington. The other two maneuver brigade headquarters remained in Germany.",brigades(1,2,3));
  const oldFirst = [...inf("3-12 4-12"),...ar("2-68 4-67 2-67"),"3rd Battalion, 5th Cavalry (Mechanized)","1st Squadron, 1st Cavalry",...fa("2-3 4-29")];
  const rileyAD = [...inf("1-41"),...ar("1-13 2-70"),...fa("4-1")];
  div("1AD",1995,1995,ad,[fy95,orders,roster],
    "The Fort Lewis brigade transferred to the 2nd Infantry Division in April. The division began deploying to Bosnia in December.",[...brigades(1,2),...oldFirst]);
  div("1AD",1996,1996,ad,[orders,roster],
    "The new 3rd Brigade at Fort Riley supported the division in Germany. The Bosnia deployment delayed several battalion name changes until 1997.",
    [...brigades(1,2,3),...oldFirst,...rileyAD]);
  div("3ID",1991,1993,wurzburg,[reductions,decisions],
    "The division remained in northern Bavaria as the Army reduced its European force to two divisions under V Corps.");
  div("3ID",1994,1994,wurzburg,[decisions],
    "The 2nd Brigade inactivated in January. The 1st and 3rd Brigades remained in Germany.",brigades(1,3));
  div("3ID",1995,1995,wurzburg,[orders,roster],
    "The division prepared to transfer its colors to Georgia. Its two brigades in Germany would serve under the 1st Infantry Division.",
    [...brigades(1,3),...inf("1-6 1-15 2-15"),...ar("1-37 2-37 2-64"),...fa("3-1 5-41")]);
  div("3ID",1996,1996,stewart,[orders,roster],
    "The 3rd Infantry Division took over the 24th Division’s troops at Fort Stewart and Fort Benning. The 3rd Brigade operated from Fort Benning.",
    [...brigades(1,2,3),...inf("2-7 3-7 1-15 3-15 1-30"),...ar("1-64 4-64 2-69 3-69"),"3rd Squadron, 7th Cavalry",...fa("1-9 1-10 1-41")]);

  // Stateside heavy divisions. The Army removed the 2nd Armored Division
  // from its funded force before it formally retired the headquarters.
  div("2AD",1991,1991,hood,[fy91,fy93],
    "The Army reduced the headquarters to zero strength on 15 September and removed the division from its operating force. The 3rd Brigade remained in Germany.",brigades(3)).cadre=true;
  div("5ID",1991,1991,polk,[fy91,fy93],
    "The division retained two active maneuver brigades at Fort Polk. The Louisiana Guard’s 256th Infantry Brigade held the round-out assignment.");
  div("2AD",1992,1992,"Fort Polk, Louisiana and Fort Hood, Texas",[fy93,reductions],
    "On 16 December the 5th Infantry Division inactivated at Fort Polk. Its soldiers and equipment filled two brigades of the 2nd Armored Division. The division also had a brigade at Fort Hood.");
  div("2AD",1993,1994,hood,[fy93,reductions],
    "The Army consolidated the division at Fort Hood as the Joint Readiness Training Center took over Fort Polk.");
  div("2AD",1995,1995,hood,[orders,roster],
    "Fort Hood held the reflagging ceremony on 15 December 1995. The orders transferring the 4th Infantry Division designation took effect on 15 January 1996.",
    [...inf("1-41 3-41"),...ar("1-66 3-66 1-67 3-67"),...fa("1-14 1-3")]);
  div("4ID",1991,1994,carson,[fy91,decisions],
    "The division kept its headquarters at Fort Carson during the first round of cuts.");
  div("4ID",1995,1995,carson,[orders,roster],
    "The division prepared to move its headquarters to Fort Hood. The plan retained one maneuver brigade in Colorado.",
    [...ar("2-77"),...fa("3-29")]);
  const carsonUnits = [...inf("1-8 1-12"),...ar("1-68"),...fa("3-29")];
  div("4ID",1996,1996,hood,[orders,roster],
    "The headquarters took over the former 2nd Armored Division at Fort Hood on 15 January. The 3rd Brigade stayed at Fort Carson.",
    [...brigades(1,2,3),...carsonUnits,...inf("2-8 1-22"),...ar("1-66 3-66 1-67 3-67"),"1st Squadron, 10th Cavalry",...fa("3-16 4-42")]);
  div("1ID",1991,1994,riley,[reductions,early],
    "The forward brigade headquarters at Göppingen, Germany, inactivated in August 1991. Division headquarters remained in Kansas.");
  const rileyID = [...inf("1-16"),...ar("1-34 2-34"),...fa("1-5")];
  div("1ID",1995,1995,riley,[orders,roster],
    "Fort Riley prepared to retain one brigade for the 1st Infantry Division and another for the 1st Armored Division.",
    [...rileyID,...inf("2-16"),...ar("3-37 4-37"),...fa("4-5")]);
  div("1ID",1996,1996,wurzburg,[orders,roster],
    "The 1st Infantry Division took over the 3rd Infantry Division’s positions in Germany. Its 1st Brigade remained at Fort Riley.",
    [...brigades(1,2,3),...rileyID,...inf("2-2 1-18 1-26"),...ar("1-63 2-63 1-77"),"1st Squadron, 4th Cavalry",...fa("1-6 1-7")]);
  div("24ID",1991,1994,stewart,[fy91,early],
    "The 197th Infantry Brigade at Fort Benning became the division’s 3rd Brigade after the Gulf War.",brigades(1,2,3));
  div("24ID",1995,1995,stewart,[orders,roster],
    "The division’s Georgia units prepared to become the 3rd Infantry Division in February 1996.",
    [...brigades(1,2,3),...inf("2-7 3-7 1-18 3-15 2-18"),...ar("1-64 4-64 2-69 3-69"),"2nd Squadron, 4th Cavalry",...fa("3-41 4-41 1-41")]);
  div("1CD",1991,1994,hood,[fy91,decisions],
    "The 1st Brigade of the 2nd Armored Division supplied the personnel for a new 3rd Brigade in May 1991. Fort Hood now provided all three maneuver brigades.",brigades(1,2,3));
  div("1CD",1995,1996,hood,[decisions,roster],
    "The division retained its cavalry designations for tank and mechanized infantry battalions during the reflagging program.",
    [...brigades(1,2,3),...bns("Cavalry (Mechanized)","1-5 2-5 2-7 1-9"),...bns("Cavalry (Armor)","1-8 2-8 3-8 1-12"),
      "1st Squadron, 7th Cavalry",...fa("1-82 2-82 3-82"),"27th Main Support Battalion"]);

  // Pacific commands and the surviving light brigades in Alaska and Washington.
  const casey = "Camp Casey, South Korea", redCloud = "Camp Red Cloud, South Korea";
  const corpsKorea = source("Army Corps of Engineers · The 1992 move to Camp Red Cloud",
    "https://www.pof.usace.army.mil/Portals/35/docs/Library/EGE/2019/FarEastHistoryBook.pdf?ver=2019-06-27-205129-760#page=179");
  const lewisID = [...ar("1-32 1-33"),...inf("1-23"),...fa("1-37")];
  const lewisLight = [...inf("1-5 5-20 1-24"),...fa("2-8")];
  const alaskaLight = [...inf("2-1 1-17 1-501"),...fa("4-11")];
  div("2ID",1991,1991,casey,[fy91,reductions],
    "The division defended the approaches to Seoul alongside Republic of Korea forces.");
  div("2ID",1992,1994,redCloud,[reductions,moves,corpsKorea],
    "The Army reduced the division to two forward maneuver brigades in Korea.",brigades(1,2));
  div("2ID",1995,1995,redCloud,[fy95,roster,corpsKorea],
    "In April the former 3rd Brigade of the 1st Armored Division at Fort Lewis became the division’s U.S.-based 3rd Brigade.",
    [...brigades(1,2,3),...lewisID,...ar("1-72 2-72"),...inf("1-9 2-9 1-503 1-506"),"5th Squadron, 17th Cavalry",...fa("1-15 8-8")]);
  div("2ID",1996,1996,redCloud,[orders,roster,corpsKorea],
    "Two maneuver brigade headquarters remained in Korea and one at Fort Lewis. The division’s cavalry squadron in Korea took the 7th Cavalry designation in May.",
    [...brigades(1,2,3),...lewisID,...ar("1-72 2-72"),...inf("1-9 2-9 1-503 1-506"),"4th Squadron, 7th Cavalry",...fa("1-15 2-17")]);
  div("6ID",1991,1993,wainwright,[alaska,fy93,decisions],
    "The Alaska division operated from Fort Wainwright and Fort Richardson. The Army retained one brigade after the division closed in 1994.");
  div("7ID",1991,1992,"Fort Ord, California",[fy93,lewisHistory],
    "The division prepared to leave Fort Ord. Its 1st Brigade would move north to Fort Lewis.");
  div("7ID",1993,1993,lewis,[fy93,lewisHistory],
    "Only headquarters and the 1st Brigade remained at Fort Lewis after the Fort Ord drawdown. Division headquarters inactivated on 16 June 1994.",brigades(1)).reduced=true;
  div("25ID",1991,1994,hawaii,[decisions,roster],
    "The light division kept all three brigade headquarters in Hawaii until the 1995 realignment.",brigades(1,2,3));
  div("25ID",1995,1995,hawaii,[fy95,roster],
    "The 1st Brigade at Schofield Barracks stood down. The Army transferred its designation to the remaining 7th Division brigade at Fort Lewis in August.",
    [...brigades(1,2,3),...lewisLight]);
  div("25ID",1996,1996,hawaii,[roster],
    "The division controlled six infantry battalions in Hawaii and three at Fort Lewis.",
    [...brigades(1,2,3),...lewisLight,...inf("2-5 1-14 1-21 1-27 2-27 2-35"),"3rd Squadron, 4th Cavalry",...fa("3-7 2-11")]);

  // The 325th, 327th, 502nd, 504th and 505th are outside the site's first
  // 200 regimental timelines, so their battalions are included explicitly.
  div("10ID",1991,1995,drum,[decisions,roster],
    "The 10th Mountain Division retained two active light infantry brigades at Fort Drum.",brigades(1,2));
  div("10ID",1996,1996,drum,[roster],
    "The 1st Battalion, 32nd Infantry and 4th Battalion, 31st Infantry replaced the designations of two Fort Drum battalions.",
    [...brigades(1,2),...inf("2-14 2-22 4-31 1-32 1-87 2-87"),"3rd Squadron, 17th Cavalry",...fa("3-6 2-15")]);
  const jump = inf("1-325 2-325 1-504 2-504 3-504 1-505 2-505 3-505");
  const wings = inf("1-187 2-187 3-187 1-327 2-327 3-327 1-502 2-502 3-502");
  const jumpSupport = ["1st Squadron, 17th Cavalry",...fa("1-319 2-319 3-319")];
  const assaultSupport = ["2nd Squadron, 17th Cavalry",...fa("1-320 2-320 3-320")];
  div("82ID",1991,1995,bragg,[fy93,roster],
    "Fort Bragg retained nine parachute infantry battalions. The division began changing its support battalions in October 1992.",
    [...jump,...inf("4-325"),...jumpSupport]);
  div("82ID",1996,1996,bragg,[roster],
    "The 3rd Battalion designation replaced the 4th Battalion designation in the 325th Infantry at Fort Bragg.",
    [...jump,...inf("3-325"),...jumpSupport]);
  div("101ID",1991,1996,campbell,[fy93,roster],
    "The division kept its air assault mission at Fort Campbell. Its infantry battalions belonged to the 187th, 327th and 502nd Infantry.",
    [...wings,...assaultSupport]);

  // Brigades with stations separate from their parent headquarters.
  add(1991,1991,"armorBrigade","3rd Brigade, 2nd Armored Division","Garlstedt, Germany",[fy91,reductions],
    "The forward brigade remained in Germany after the division headquarters dropped to zero strength.",[],"2AD");
  add(1991,1995,"infantryBrigade","3rd Brigade, 24th Infantry Division (Mechanized)",benning,[early,roster],
    "The former 197th Infantry Brigade supplied the division’s third active maneuver brigade.",inf("1-18 2-18"),"24ID");
  add(1996,1996,"infantryBrigade","3rd Brigade, 3rd Infantry Division (Mechanized)",benning,[orders,roster],
    "The Fort Benning brigade changed its parent division from the 24th to the 3rd in February.",
    [...inf("1-15 1-30"),...ar("2-69"),...fa("1-10")],"3ID");
  add(1994,1994,"infantryBrigade","1st Brigade, 7th Infantry Division",lewis,[lewisHistory,decisions,roster],
    "The brigade remained at Fort Lewis after division headquarters closed.",inf("1-9 2-9 3-9"),"7ID");
  add(1994,1994,"infantryBrigade","1st Brigade, 6th Infantry Division",wainwright,[alaska,decisions,roster],
    "The brigade retained the division’s name in Alaska after the headquarters closed.",inf("4-9 1-17 1-501"),"6ID");
  add(1995,1996,"infantryBrigade","1st Brigade, 6th Infantry Division",wainwright,[alaska,roster],
    "The 4th Battalion, 9th Infantry took the 2nd Battalion, 1st Infantry designation in December 1995. The brigade also included troops at Fort Richardson.",alaskaLight,"6ID");
  add(1994,1994,"armorBrigade","3rd Brigade, 1st Armored Division",lewis,[reductions,fy95],
    "This brigade redeployed from Germany with its troops and equipment. It transferred to the 2nd Infantry Division in April 1995.",[],"1AD");
  add(1995,1996,"infantryBrigade","3rd Brigade, 2nd Infantry Division (Mechanized)",lewis,[fy95,roster],
    "The brigade in Washington supported the Korea-based division.",lewisID,"2ID");
  add(1995,1996,"infantryBrigade","1st Brigade, 25th Infantry Division",lewis,[fy95,roster],
    "The brigade retained the personnel of the former 1st Brigade, 7th Infantry Division at Fort Lewis.",lewisLight,"25ID");
  add(1996,1996,"armorBrigade","3rd Brigade, 1st Armored Division",riley,[orders,roster],
    "The 2nd Brigade of the 1st Infantry Division at Fort Riley supplied the troops for this brigade.",rileyAD,"1AD");
  add(1996,1996,"infantryBrigade","1st Brigade, 1st Infantry Division (Mechanized)",riley,[orders,roster],
    "The brigade remained in Kansas when the division headquarters transferred to Germany.",rileyID,"1ID");
  add(1996,1996,"infantryBrigade","3rd Brigade, 4th Infantry Division (Mechanized)",carson,[orders,roster],
    "The brigade retained a Colorado presence for the division after the headquarters transferred to Fort Hood.",carsonUnits,"4ID");

  // Separate formations and changes of station.
  const rifles = source("U.S. Army · 3rd Cavalry Regiment history","https://home.army.mil/hood/units-tenants/3cr/3d-cavalry-regiment-history");
  const irwin = source("Army Museum Enterprise · National Training Center and 11th Armored Cavalry",
    "https://history.army.mil/Army-Museum-Enterprise/Find-an-Army-Museum/National-Training-Center-and-11th-Armored-Cavalry-Regiment-Museum/");
  const polkHistory = source("Fort Polk · Joint Readiness Training Center and 2nd Cavalry",
    "https://home.army.mil/polk/9516/8677/0292/Newcomers_Info_Guide_Fort_Johnson.pdf#page=3");
  const tenthGroup = source("Fort Carson · 10th Special Forces Group history","https://home.army.mil/carson/units-tenants/tenants/10sfg/10sfg-history");
  const ntc = "Fort Irwin, California";
  add(1991,1993,"infantryBrigade","Berlin Brigade","Berlin, Germany",[moves],
    "The Army retained the city garrison after German reunification. The brigade stood down in the summer of 1994.");
  add(1991,1993,"infantryBrigade","193rd Infantry Brigade","Fort Clayton, Panama",[moves,fy95],
    "The brigade continued to defend the canal until the Army inactivated it in October 1994.");
  add(1991,1994,"armorBrigade","194th Armored Brigade","Fort Knox, Kentucky",[fy91,fy95],
    "Fort Knox retained a reduced armored force until the brigade inactivated in June 1995.");
  add(1991,1991,"infantryBrigade","199th Infantry Brigade",lewis,[early,reductions],
    "The 9th Infantry Division’s final brigade became the separate 199th. Its personnel formed the nucleus of the light 2nd Armored Cavalry Regiment in 1992.");
  add(1991,1993,"armorBrigade","177th Armored Brigade",ntc,[moves,irwin],
    "The brigade provided the opposing force at the National Training Center.");
  add(1991,1991,"cavalryRegiment","2nd Armored Cavalry Regiment","Nuremberg, Germany",[reductions,early],
    "The VII Corps cavalry regiment returned from the Gulf before leaving Germany in 1992.");
  add(1992,1992,"cavalryRegiment","2nd Armored Cavalry Regiment",lewis,[reductions,fy93],
    "The Army transferred the regiment’s colors to Fort Lewis and began converting it to light cavalry with personnel from the 199th Infantry Brigade.");
  add(1993,1996,"cavalryRegiment","2nd Armored Cavalry Regiment",polk,[polkHistory,fy93],
    "The regiment moved from Fort Lewis to Fort Polk as a light cavalry formation for XVIII Airborne Corps.");
  add(1991,1995,"cavalryRegiment","3rd Armored Cavalry Regiment","Fort Bliss, Texas",[rifles],
    "The regiment returned to Fort Bliss after the Gulf War and prepared for a move to Colorado.");
  add(1996,1996,"cavalryRegiment","3rd Armored Cavalry Regiment",carson,[rifles],
    "The regiment completed its transfer from Fort Bliss to Fort Carson in April.");
  add(1991,1993,"cavalryRegiment","11th Armored Cavalry Regiment","Fulda, Germany",[moves,irwin],
    "The Fulda garrison wound down after the German border mission ended.");
  add(1994,1996,"cavalryRegiment","11th Armored Cavalry Regiment",ntc,[moves,irwin],
    "The 11th took over the National Training Center’s opposing force from the 177th Armored Brigade on 16 October 1994.");
  const airHood = source("Army Aviation · 3rd Squadron at Fort Hood, February 1992",
    "https://armyaviationmagazine.com/images/archive/backissues/1992/92_02.pdf#page=62");
  const airKorea = source("Army Aviation · 6th Cavalry in Korea, July 1997",
    "https://www.armyaviationmagazine.com/images/archive/backissues/1997/97_07.pdf#page=33");
  const airStation = source("Stars and Stripes · Blackhorse at Camp Humphreys",
    "https://www.stripes.com/news/2004-06-25/blackhorse-gets-new-co-1959038.html");
  const airUnits = ["Headquarters Troop","1st Squadron, 6th Cavalry","3rd Squadron, 6th Cavalry"];
  add(1991,1994,"airCavalryBrigade","6th Cavalry Brigade (Air Combat)",hood,[airHood,airKorea],
    "The brigade’s helicopter squadrons supported III Corps with reconnaissance and attack missions.",airUnits);
  add(1995,1995,"airCavalryBrigade","6th Cavalry Brigade (Air Combat)",hood,[airKorea],
    "The brigade received orders in November to move to South Korea. The 1st Squadron cased its colors for the transfer.",
    ["Headquarters Troop","3rd Squadron, 6th Cavalry"]);
  add(1996,1996,"airCavalryBrigade","6th Cavalry Brigade (Air Combat)","Camp Humphreys, South Korea",[airKorea,airStation],
    "The brigade became operational in Korea on 15 July. The 3rd Squadron deployed from Texas and the 5th Battalion, 501st Aviation became the 1st Squadron in Korea.",airUnits);
  const rangers = source("U.S. Army Special Operations Command · Ranger battalions","https://www.army.mil/usasoc");
  const rangerLineage = source("CMH · 75th Infantry and 75th Ranger Regiment",
    "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/InfantryIncludingRangers/75th%20Infantry%20Regiment.pdf?ver=1PVRLrCVClCMzJtlmlZMUA%3D%3D");
  add(1991,1996,"infantryRegiment","75th Ranger Regiment",benning,[rangers,rangerLineage],
    "Regimental headquarters and the 3rd Battalion served at Fort Benning. The 1st Battalion served at Hunter Army Airfield and the 2nd at Fort Lewis.",
    [1,2,3].map(n=>ordinal(n)+" Battalion, 75th Ranger Regiment"));
  add(1991,1994,"headquarters","10th Special Forces Group","Fort Devens, Massachusetts",[tenthGroup],
    "The group began moving from Massachusetts to Colorado in 1994.");
  add(1995,1996,"headquarters","10th Special Forces Group",carson,[tenthGroup],
    "The group completed the move of its headquarters to Fort Carson in August 1995.");
  add(1991,1991,"headquarters","U.S. Army Europe and Seventh Army","Heidelberg, Germany",[reductions,fy92],
    "V and VII Corps remained on the rolls while European units began closing.",["V Corps","VII Corps"]);
  add(1992,1996,"headquarters","U.S. Army Europe and Seventh Army","Heidelberg, Germany",[reductions,fy92],
    "V Corps remained as the Army’s only corps headquarters in Germany after VII Corps inactivated in 1992.",["V Corps"]);

  // Ten active divisions. The two additional headquarters supported Guard
  // brigades and did not raise the active maneuver division total to twelve.
  const experiment = source("Army Historical Summary · FY 1997, Task Force XXI",
    "https://history.army.mil/Portals/143/Images/Publications/Publication%20By%20Title%20Images/DAHSUM/PDF/cmhPub_101-28-1.pdf?ver=0-jyQki4SCTUTFGsPDBxrQ%3D%3D#page=18");
  const capstone = source("Army University Press · Artillery Strong, Division Capstone Exercise",
    "https://www.armyupress.army.mil/Portals/7/Research-and-Books/Archives/2018/PDF/April-2018-ArtilleryStrong.pdf#page=85");
  const wiesbaden = source("U.S. Army · 1st Armored Division moves from Germany to Texas",
    "https://www.army.mil/article/56568/1st_armored_division_cases_its_colors_before_moving_to_fort_bliss");
  const initial = source("Army Historical Summary · FY 2000, Fort Lewis brigades",
    "https://history.army.mil/Portals/143/Images/Publications/Publication%20By%20Title%20Images/DAHSUM/PDF/CMH_Pub_101-31-1.pdf?ver=lVFFii5Xvs8AIqIhS_ISWA%3D%3D#page=49");
  const interim = source("Army Historical Summary · FY 2001, brigade design",cmh+"101-32-1.pdf#page=32");
  const selection = source("Army Acquisition · July 2001 interim brigade selections",
    "https://asc.army.mil/docs/pubs/alt/archives/2001/Nov-Dec_2001.pdf#page=32");
  const reorganized = source("U.S. Army · The first Fort Lewis brigade",
    "https://www.army.mil/article-amp/271770/the_road_to_victory_the_20th_anniversary_of_the_first_stryker_deployment");
  const alaskaChange = source("Fort Wainwright · The 172nd Infantry Brigade in Alaska",
    "https://home.army.mil/wainwright/application/files/1815/0939/5912/FWA_INRMP_2013_Update_6-4-13_reduced.pdf#page=34");
  const airborneItaly = source("173rd Airborne Brigade · Official unit history",
    "https://www.skysoldiers.army.mil/Portals/22/documents/OFFICIAL%20Maroon%20Book%202.pdf?ver=WcYzjOxxCsy1bkXr2Scmrw%3D%3D#page=4");
  const integrated = source("Army University Press · The Brigade, integrated headquarters",
    "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/Brigade-AHistory.pdf#page=117");
  const enhanced = source("Army Historical Summary · FY 1998, Guard brigades",cmh+"101-29-1.pdf#page=74");
  const firstAD = [...brigades(1,2,3),...inf("1-6 2-6 1-36"),...ar("1-35 1-37 2-37"),
    "1st Squadron, 1st Cavalry",...fa("2-3 4-27"),...rileyAD];
  div("1AD",1997,2000,ad,[roster,wiesbaden],
    "The German brigades completed their post-Bosnia redesignations in 1997. The division retained its 3rd Brigade at Fort Riley.",firstAD);
  div("1AD",2001,2001,"Wiesbaden, Germany",[wiesbaden,roster],
    "Division headquarters moved from Bad Kreuznach to Wiesbaden before the July change of command.",firstAD);
  const previous = id=>rows.find(r=>r.id===id && r.to===1996 && r.name.endsWith(" Division"));
  div("4ID",1997,2000,hood,[experiment,roster],
    "The division tested Force XXI equipment and tactics. Task Force XXI took digital maps and shared position reports to the National Training Center in 1997.",previous("4ID").units);
  div("4ID",2001,2001,hood,[experiment,capstone,roster],
    "In the spring Division Capstone Exercise the 4th Infantry Division tested digital command systems across its maneuver, artillery and support units.",previous("4ID").units);
  const koreanUnits = previous("2ID").units.filter(name=>!lewisID.includes(name));
  const hawaiianUnits = previous("25ID").units.filter(name=>!lewisLight.includes(name));
  div("2ID",1997,1999,redCloud,[corpsKorea,roster,initial],
    "Two brigades served in Korea while the mechanized 3rd Brigade trained at Fort Lewis.",previous("2ID").units);
  div("2ID",2000,2001,redCloud,[corpsKorea,initial,interim,roster],
    "Fort Lewis began reorganizing the 3rd Brigade as the first interim brigade. The battalions listed here served in Korea.",koreanUnits);
  div("25ID",1997,1999,hawaii,[roster,initial],
    "The 1st Brigade served in Washington and the division’s other two brigades trained in Hawaii.",previous("25ID").units);
  div("25ID",2000,2000,hawaii,[roster,initial,interim],
    "Fort Lewis provided the 1st Brigade for the Army’s second interim formation. The listed battalions served in Hawaii.",hawaiianUnits);
  div("25ID",2001,2001,hawaii,[roster,interim,selection],
    "In July the Army selected Hawaii’s 2nd Brigade for future conversion. The 1st Brigade at Fort Lewis was already part of the initial program.",hawaiianUnits);
  for (const [id,note] of [
    ["1ID","The division retained its German headquarters and two brigades in Germany. The 1st Brigade trained at Fort Riley."],
    ["3ID","The two Fort Stewart brigades and the 3rd Brigade at Fort Benning formed the division’s maneuver force."],
    ["1CD","The division at Fort Hood used cavalry designations for its tank and mechanized infantry battalions."],
    ["10ID","Two light infantry brigades trained alongside the division’s aviation and support units at Fort Drum."],
    ["82ID","Three parachute infantry brigades formed the Fort Bragg division’s airborne force."],
    ["101ID","Fort Campbell’s air assault brigades drew their infantry battalions from the 187th, 327th and 502nd Infantry."]
  ]) {
    const base = previous(id);
    div(id,1997,2001,base.station,base.refs,note,
      ["82ID","101ID"].includes(id) ? [...brigades(1,2,3),...base.units] : base.units);
  }
  add(1999,2001,"headquarters","7th Infantry Division (Integrated HQ)",carson,[integrated,enhanced],
    "The active headquarters supervised training for three National Guard brigades in Arkansas, Oregon and Oklahoma.",
    [39,41,45].map(n=>ordinal(n)+" Infantry Brigade"),"7ID").reduced=true;
  add(1999,2001,"headquarters","24th Infantry Division (Integrated HQ)",riley,[integrated,enhanced],
    "The Fort Riley headquarters supported three mechanized Guard brigades in North Carolina, Georgia and South Carolina.",
    [30,48,218].map(n=>ordinal(n)+" Infantry Brigade"),"24ID").reduced=true;

  // Retain detached brigade and independent formation cards where stations
  // and designations continued, ending the old Fort Lewis lists in 1999.
  for (const row of rows) {
    if (row.to!==1996 || row.name.endsWith(" Division") && !row.name.includes("Brigade")) continue;
    if (row.station===lewis) row.to=1999;
    else if (row.station===wainwright) row.to=1997;
    else if (row.station===polk) row.to=2000;
    else row.to=2001;
  }
  add(1998,2000,"infantryBrigade","172nd Infantry Brigade",wainwright,[alaskaChange,roster],
    "The 172nd replaced the 1st Brigade, 6th Infantry Division in Alaska in 1998.",alaskaLight);
  add(2001,2001,"infantryBrigade","172nd Infantry Brigade",wainwright,[alaskaChange,selection],
    "The Army selected the Alaska brigade for a future interim conversion on 12 July. It still operated as light infantry in September.",alaskaLight);
  add(2000,2000,"airborneBrigade","173rd Airborne Brigade","Vicenza, Italy",[airborneItaly],
    "The Army reactivated the brigade in Italy on 12 June around the 1st Battalion, 508th Infantry.",inf("1-508"));
  add(2001,2001,"airborneBrigade","173rd Airborne Brigade","Vicenza, Italy",[airborneItaly],
    "On 25 January the 2nd Battalion, 503rd Infantry joined the 1st Battalion, 508th Infantry in Vicenza.",inf("1-508 2-503"));
  add(2001,2001,"cavalryRegiment","2nd Armored Cavalry Regiment",polk,[polkHistory,selection],
    "The Army selected this light cavalry regiment for the next round of interim brigade conversions on 12 July.");
  const prototype = ["1st Infantry Battalion","2nd Infantry Battalion","3rd Infantry Battalion",
    "Reconnaissance Squadron","Field Artillery Battalion"];
  add(2000,2001,"infantryBrigade","3rd Brigade, 2nd Infantry Division (Interim)",lewis,[initial,interim,reorganized],
    "The first brigade began reorganizing in May 2000. Its experimental design paired three infantry battalions with reconnaissance and artillery.",[],"2ID").model=prototype;
  add(2000,2001,"infantryBrigade","1st Brigade, 25th Infantry Division (Interim)",lewis,[initial,interim],
    "The former light brigade was the second Fort Lewis formation selected to test the new vehicle-based organization.",[],"25ID").model=prototype;

  window.coldWar.add("drawdown-active",sources,rows);
})();
