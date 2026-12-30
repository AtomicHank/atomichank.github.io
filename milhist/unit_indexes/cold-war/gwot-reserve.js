"use strict";
// Reserve stations on 31 December. Training commands and geographic commands
// retain their division insignia without counting as maneuver divisions.
(() => {
  const sources = [], rows = [];
  const source = (label,url) => sources.push([label,url])-1;
  const army = "https://history.army.mil/";
  const reserve = "https://www.usar.army.mil/";
  const history = reserve+"Portals/98/Documents/historycorner/";
  const command = reserve+"Commands/";
  const functional = command+"Functional/";
  const historyOf = (label,path) => source("Army Reserve · "+label,functional+path+"/About-Us/");
  const study = (label,page) => source("Army Reserve · The Indispensable Force, "+label,history+"IndispensableForce.pdf#page="+page);
  const support = study("training support divisions",233);
  const regional = study("geographic commands",397);
  const schools = study("training commands and divisions",412);
  const transition = source("Army Reserve · 2008–09 Historical Summary, restructuring the force",history+"USARC%202008_2009%20History%20for%20Web.pdf#page=143");
  const profile = source("Army Reserve · At a Glance, 2020",reserve+"Portals/98/Documents/At%20A%20Glance%202020/AtAGlance-2020.pdf#page=87");
  const knox = source("Fort Knox · The 84th moves to Kentucky","https://home.army.mil/knox/7016/0008/7184/Fort_Knox_Web_Timelinev2.pdf#page=10");
  const east = source("Center of Military History · 78th Training Division",army+"LinkClick.aspx?fileticket=g5c3U8Gz1uI%3D&portalid=143#page=2");
  const lakes = historyOf("86th Training Division history","84th-TNG-CMD/86th-TNG-DIV");
  const acorn = source("Army Reserve · 87th Training Division history",reserve+"84thTC/87thTD/AboutUs/");
  const century = historyOf("100th Training Division history","80th-TNG-CMD/100th-TD-LD");
  const instructors = historyOf("80th Training Command","80th-TNG-CMD");
  const ordinal = n => n+({1:"st",2:"nd",3:"rd"}[n%10] || "th");
  const station = {
    75:"Houston, Texas",78:"Edison, New Jersey",80:"Richmond, Virginia",84:"Milwaukee, Wisconsin",
    85:"Arlington Heights, Illinois",87:"Birmingham, Alabama",91:"Camp Parks, California",
    95:"Oklahoma City, Oklahoma",98:"Rochester, New York",100:"Louisville, Kentucky",
    104:"Vancouver Barracks, Washington",108:"Charlotte, North Carolina"
  };
  function add(n,from,to,suffix,location,refs,note,units=[],mission="") {
    const name = n ? ordinal(n)+" "+suffix : suffix;
    const exercise = mission==="support" || mission==="exercise";
    rows.push({component:"usar",from,to,name,station:location,refs,note,units,id:n ? n+"ID" : "",
      type:mission ? "training" : "headquarters",exercise,trainingSupport:mission==="support",
      institutional:mission==="school",specialized:mission==="school" && from>=2007});
  }
  const train = (n,a,b,place,refs,note,units=[]) => add(n,a,b,"Training Division",place,refs,note,units,"school");
  const field = (n,a,b,place,refs,note,units=[]) => add(n,a,b,"Training Division",place,refs,note,units,"exercise");
  const brigades = (labels,kind) => Array.from(labels,d=>ordinal(+d)+" "+kind+" Brigade");
  const book = "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/Brigade-AHistory.pdf#page=";
  // McGrath's register gives the numbered brigades before realignment.
  for (const [n,page,end,labels,note] of [
    [75,218,2006,"12345","The 1st Brigade ran simulations in Houston. Other brigades trained units at Fort Riley and Fort Sill."],
    [78,220,2001,"12345","The division supported training across the Northeast and at Fort Bragg."],
    [85,224,2006,"1234","The 1st Brigade ran simulations at Fort Sheridan. The 2nd Brigade supported exercises at Fort McCoy."],
    [87,225,2006,"12345","The division supported mobilization and training in the Southeast, including Camp Shelby and Fort Stewart."],
    [91,226,2006,"1234","The division trained units at Camp Parks, Fort Carson, Travis Air Force Base and Fort Lewis."],
    [80,221,2007,"12345678","The 80th trained soldiers in military police, combat support and health services specialties."],
    [84,223,2003,"12345678","The division provided individual training across the Midwest, including infantry instruction at Livonia."],
    [95,227,2007,"12345678","The division provided basic combat training and field artillery instruction."],
    [98,228,2007,"12345678","The division supplied instructors for individual training and professional development in the Northeast."],
    [100,229,2007,"123456","The division trained armor crews and helped mobilize National Guard soldiers at Fort Knox."],
    [104,230,2006,"1345678","The 104th trained soldiers across the western states and provided instructors for senior ROTC."],
    [108,231,2007,"123456789","The division provided initial entry training in the Southeast and taught health services in Jacksonville."]
  ]) {
    const collective = [75,78,85,87,91].includes(n);
    const refs = [source("Combat Studies Institute · "+ordinal(n)+" Division brigades",book+page),collective ? support : schools];
    const units = brigades(labels,collective ? "Training Support" : "Training");
    if (n===104) units.push("4690th Brigade");
    add(n,2001,end,"Division",station[n],refs,note,units,collective ? "support" : "school");
    if (n===78) add(n,2002,2006,"Division",station[n],[...refs,east],"The 3rd Brigade at Fort Devens closed in 2002.",
      brigades("1245","Training Support"),"support");
  }

  const mccoy = "Fort McCoy, Wisconsin", dix = "Fort Dix, New Jersey", liggett = "Fort Hunter Liggett, California";
  const kentucky = "Fort Knox, Kentucky", school = ["94th Training Division","100th Training Division","102nd Training Division"];
  add(80,2008,2021,"Training Command",station[80],[schools,instructors,profile],
    "The 80th took charge of the Total Army School System. Its divisions taught sustainment, operations and maneuver support specialties.",school);
  add(84,2004,2006,"Army Reserve Readiness Training Command","Milwaukee and Fort McCoy, Wisconsin",[schools,
    source("84th Division Association · Merger with the readiness training center","https://www.84thrailsplitters.com/history.html"),
    source("Fort McCoy · Readiness training headquarters","https://d34w7g4gy10iej.cloudfront.net/pubs/pdf_77123.pdf#page=9")],
    "The command combined readiness training at Fort McCoy with personnel from the former Milwaukee training organization.");
  add(84,2007,2007,"Training Command",mccoy,[schools],"The 84th took responsibility for leader readiness in October 2007.",["104th Training Division"]);
  add(84,2008,2008,"Training Command",mccoy,[schools],"The 70th and 104th trained officers and noncommissioned officers.",["70th Training Division","104th Training Division"]);
  add(84,2009,2009,"Training Command",mccoy,[transition],"In October the 84th shifted to unit readiness. It assumed responsibility for collective training at three regional sites.",["78th Training Brigade","91st Training Brigade"]);
  const fieldDivisions = ["78th Training Division","86th Training Division","91st Training Division"];
  for (const [a,b,place] of [[2010,2010,mccoy],[2011,2020,kentucky],[2021,2021,kentucky]]) {
    add(84,a,b,"Training Command",place,[transition,knox,lakes,acorn],
      "The 84th directed collective training and evaluated units during field exercises."+(a===2011 ? " Its headquarters moved from Fort McCoy in August 2011." : ""),
      a===2021 ? [...fieldDivisions,"87th Training Division"] : fieldDivisions);
  }
  const drill = ["95th Training Division","98th Training Division"];
  add(108,2008,2008,"Training Command",station[108],[schools],"The 108th consolidated the Reserve’s initial entry training mission.",drill);
  add(108,2009,2021,"Training Command",station[108],[schools,transition,profile],
    "The command supplied drill sergeants for basic training and instructors for officer candidates and ROTC cadets.",[...drill,"104th Training Division"]);
  train(70,2008,2011,"Fort Knox, Kentucky",[schools,transition,
    source("84th Division Association · Functional training at Fort Knox","https://www.84thrailsplitters.com/history.html"),
    source("70th Division Association · Training mission and 2012 inactivation","https://www.trailblazersww2.org/70thtoday.htm")],
    "The division ran functional training and professional military education until 2012. Both division associations place its headquarters at Fort Knox. The Army Reserve’s training map shows Fort Leavenworth.");
  train(94,2008,2021,"Fort Lee, Virginia",[schools,historyOf("94th Training Division","80th-TNG-CMD/94th-TD-FS")],
    "The 94th taught sustainment specialties under the 80th Training Command.");
  train(102,2008,2021,"Fort Leonard Wood, Missouri",[schools,historyOf("102nd Training Division","80th-TNG-CMD/102nd-TD-MS")],
    "The 102nd trained soldiers in maneuver support specialties, including engineering and military police duties.");
  const sill = source("U.S. Army · 95th Division headquarters relocation","https://www.army.mil/article/124202/wwii_vets_rededicate_95th_training_division_memorial_at_fort_sill");
  const newYork = source("Center of Military History · 98th Training Division",army+"Portals/143/LineageAndHonorsDocuments/TrainingUnits/Headquarters%2098th%20Training%20Division.pdf?ver=TrKzTI_WF2uodAmcQeb9dQ%3D%3D#page=2");
  const lewis = source("Center of Military History · 104th Training Division",army+"LinkClick.aspx?fileticket=VtJO-osMmAI%3D&portalid=143#page=1");
  const cadre = source("Center of Military History · 334th Regiment assignments",army+"Portals/143/LineageAndHonorsDocuments/TrainingUnits/334th%20Regiment.pdf?ver=6uUPLkiTXSBfjfR8qsrNKA%3D%3D#page=2");
  train(95,2008,2009,station[95],[schools,cadre],"The 95th took up initial entry training under the 108th Training Command.",
    ["1st Battalion, 334th Regiment","2nd Battalion, 334th Regiment","3rd Battalion, 334th Regiment"]);
  train(95,2010,2010,station[95],[schools,sill],"The division supplied drill sergeants from its Oklahoma City headquarters.");
  train(95,2011,2021,"Fort Sill, Oklahoma",[sill,profile],"The division moved to the new Armed Forces Reserve Center at Fort Sill during base realignment.");
  train(98,2008,2011,station[98],[schools,newYork],"The 98th trained recruits as part of the 108th Training Command.");
  train(98,2012,2021,"Fort Benning, Georgia",[newYork,profile],"Headquarters moved from Rochester to Fort Benning on 15 May 2012. The 98th provided drill sergeants for initial entry training.");
  train(100,2008,2010,station[100],[schools,century],"The division took on the operations support mission in 2008.");
  train(100,2011,2016,kentucky,[century,source("Fort Knox · Base realignment","https://armycemeteries.army.mil/Portals/1/Documents/FortKnox/A%20History%20of%20the%20Fort%20Knox%20Post%20Cemetery%20-%202016.pdf?ver=2018-05-14-110917-853#page=10")],
    "The division taught operations support specialties under the 80th Training Command.");
  train(100,2017,2021,kentucky,[century,profile],"On 1 October 2017 the division switched from operations support to leader development.");
  train(104,2007,2009,station[104],[schools,lewis,transition],"The 104th took on leader training in 2007. Its headquarters received the Training Division designation in 2009.");
  train(104,2010,2021,"Joint Base Lewis-McChord, Washington",[lewis,profile],"The headquarters moved to Washington’s Joint Base Lewis-McChord on 16 May 2010. Instructors supported officer training and ROTC.");

  const houston = source("Army Reserve · 75th Division, 2008",history+"75th%20Division%20AHS%202008-%20Final.pdf#page=5");
  field(75,2007,2011,station[75],[houston,schools],"The division coached commanders and staffs through simulated battle command exercises.");
  add(75,2012,2017,"Training Command",station[75],[source("Army Reserve · Houston simulation exercise",reserve+"CIOR/igphoto/2001262158/"),profile],
    "The command linked headquarters across state lines for computer-assisted mission command exercises.");
  add(75,2018,2021,"Innovation Command",station[75],[source("Department of the Army Historical Summary · 2018",army+"portals/143/Images/Publications/catalog/101-49-1.pdf#page=71"),profile],
    "In January 2018 the 75th shifted from staff training to supporting Army modernization.");
  for (const [n,place,refs] of [[78,dix,[east,transition]],[91,liggett,[transition,
    source("Department of the Army · Camp Parks realignment","https://www.asafm.army.mil/Portals/72/Documents/BudgetMaterial/2010/base%20budget/military%20construction/brac2005.pdf#page=46")]]]) {
    add(n,2007,2008,"Division",station[n],[...refs,schools],"The division prepared for transfer to a regional collective training site.",[],"support");
    add(n,2009,2009,"Training Brigade",place,refs,"The former training support division became a training brigade at its new station.",["Brigade Headquarters"],"exercise");
    field(n,2010,2021,place,[...refs,profile],"The division directed field exercises and evaluated combat support and sustainment units under the 84th Training Command.");
  }
  field(86,2010,2020,mccoy,[lakes,profile],"The 86th activated at Fort McCoy in September 2010 and directed collective training for the 84th Training Command.");
  field(86,2021,2021,mccoy,[lakes],"The 86th took responsibility for the Great Lakes and Pacific training divisions during 2021.",["Great Lakes Training Division","Pacific Training Division"]);
  add(85,2008,2021,"Support Command",station[85],[schools,profile,
    source("U.S. Army · 85th Support Command and First Army","https://www.army.mil/article/123594/army_reserve_unit_receives_superior_unit_award_during_106th_birthday_of_army_reserve")],
    "The command supported Army Reserve units working with First Army to prepare deploying forces.");
  add(87,2007,2007,"Division",station[87],[acorn,schools],"The division began transferring its training mission to First Army.",[],"support");
  add(87,2008,2014,"Army Reserve Support Command East",station[87],[acorn,schools,
    source("WVTM Birmingham · 87th Support Command inactivation","https://www.wvtm13.com/article/birmingham-based-army-reserve-unit-deactivated/3832200")],
    "The 87th became a support command on 4 November 2008 and provided administrative support to First Army units until its 2015 inactivation.");
  field(87,2021,2021,"Hoover, Alabama",[acorn,source("Army Reserve · Return of the Golden Acorn",reserve+"News/Article/3053530/golden-acorn-division-hosts-change-of-command/"),
    source("Center of Military History · 1st Brigade, 87th Training Division",army+"Portals/143/LineageAndHonorsDocuments/TrainingUnits/Headquarters%201st%20Brigade%2087th%20Division.pdf?ver=edMtY47YngueHVSaLcCC8g%3D%3D#page=2")],
    "The 87th returned in October 2021 to conduct combat support exercises for the 84th Training Command.",["1st Brigade, 87th Training Division"]);

  const usarc = source("Army Reserve · United States Army Reserve Command",reserve+"USARC/");
  add(0,2001,2010,"U.S. Army Reserve Command","Fort McPherson, Georgia",[usarc,regional],"The command directed Army Reserve training and mobilization from the Atlanta area.");
  add(0,2011,2021,"U.S. Army Reserve Command","Fort Bragg, North Carolina",[usarc],"The command moved from Fort McPherson to Fort Bragg in 2011 alongside Forces Command.");
  const northeast = source("Army Reserve · 99th command history",command+"Support/99th-RSC/our-history/");
  for (const [n,old,place,year,area,ref] of [
    [63,"Los Alamitos, California","Moffett Field, California",2017,"the Southwest",source("Army Reserve · 63rd command history",command+"Geographic/63rd-Readiness-Division/About-Us/our-history/")],
    [81,station[87],"Fort Jackson, South Carolina",2018,"the Southeast",source("Army Reserve · 81st command history",command+"Support/81st-RSC/About-Us/")],
    [88,"Fort Snelling, Minnesota",mccoy,2017,"the northern states",source("Army Reserve · 88th command history",command+"Geographic/88th-Readiness-Division/88th-RD-History/")],
    [99,"Coraopolis, Pennsylvania",dix,2017,"the Northeast",northeast]
  ]) {
    const early = [ref,regional];
    if (n===63) early.push(source("Army Base Realignment and Closure · Southwest","https://www.denix.osd.mil/armybrac/usar-command-and-control-southwest/"));
    add(n,2001,2002,"Regional Support Command",n===99 ? "Western Pennsylvania" : old,early,
      n===99 ? "Headquarters moved from Oakdale to Coraopolis during mobilization after the September attacks." : "The command oversaw Army Reserve units in "+area+".");
    add(n,2003,2007,"Regional Readiness Command",old,early,"The command supported readiness and mobilization across "+area+".");
    add(n,2008,year-1,"Regional Support Command",place,[ref,regional],"The Army Reserve combined ten regions into four. This headquarters provided installation and personnel services in "+area+".");
    add(n,year,2021,"Readiness Division",n===88 ? "Fort Snelling, Minnesota, and Fort McCoy, Wisconsin" : place,[...new Set([ref,northeast,profile])],
      "The division provided personnel services, facility support and mobilization assistance in "+area+".");
  }
  rows.push({component:"usar",from:2001,to:2021,name:"100th Battalion, 442nd Infantry",station:"Fort Shafter, Hawaii",type:"infantryBattalion",
    refs:[source("Center of Military History · 100th Battalion, 442nd Infantry",army+"LinkClick.aspx?fileticket=gs2Fiye8knk%3D&portalid=143#page=1"),
      source("Army Reserve · The 100th Battalion in the Pacific",reserve+"News/News-Display/Article/2740548/go-for-broke-in-jblm-army-reserve-infantry-unit-relocates-across-the-pacific/")],
    note:"The Army Reserve’s Pacific infantry battalion retained its headquarters in Hawaii while its companies trained at several locations."});
  window.coldWar.add("gwot-reserve",sources,rows);
})();
