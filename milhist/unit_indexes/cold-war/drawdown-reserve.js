"use strict";
// Calendar year-end records through 2000, then 10 September 2001.
// Count a headquarters until it actually closed,
// even when the Reserve had already agreed to reduce its training base.
(() => {
  const sources = [], rows = [];
  const source = (name,url) => sources.push([name,url])-1;
  const army = "https://history.army.mil/";
  const reserve = "https://www.usar.army.mil/";
  const commands = reserve + "Commands/";
  const history = reserve + "Portals/98/Documents/historycorner/";
  const study = history + "IndispensableForce.pdf#page=";
  const book = "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/Brigade-AHistory.pdf#page=";
  const wilson = source("Center of Military History · Maneuver and Firepower, postwar reductions",army+"portals/143/Images/Publications/catalog/60-14.pdf#page=446");
  const schools = source("Army Reserve · The Indispensable Force, institutional training",study+130);
  const exercises = source("Army Reserve · The Indispensable Force, exercise divisions",study+128);
  const integration = source("Army Reserve · The Indispensable Force, training support divisions",study+233);
  const regions = source("Army Reserve · The Indispensable Force, regional commands",study+224);
  const separate = source("Combat Studies Institute · Separate infantry brigades",book+248);
  const units = {
    70:source("70th Division Association · Retirement of the division colors","https://www.trailblazersww2.org/TrailblazerMagazine/TSF_Specialissue_1997.pdf#page=10"),
    76:source("Army Reserve · 76th Division history",commands+"Functional/76th-ORC/About-Us/"),
    87:source("Army Reserve · 87th Division history",reserve+"84thTC/87thTD/AboutUs/"),
    91:source("National Park Service · Fort Baker","https://www.nps.gov/articles/fort-baker.htm"),
    95:source("Center of Military History · 402nd Brigade lineage",army+"Portals/143/LineageAndHonorsDocuments/FieldArtillery/Headquarters%20402d%20Field%20Artillery%20Brigade.pdf?ver=CB5gyRP3zxrmp7dzV-Ygpg%3D%3D#page=1")
  };
  const ordinal = n => n + (n%100 >= 11 && n%100 <= 13 ? "th" : ["th","st","nd","rd"][n%10] || "th");
  function add(from,to,name,station,type,refs,note,units=[],id="",mission="") {
    rows.push({component:"usar",from,to,name,station,type,refs,note,units,id,
      exercise:mission==="Exercise" || mission==="Training Support",
      trainingSupport:mission==="Training Support", institutional:mission==="Institutional Training"});
  }
  // McGrath lists the active intervals of each brigade separately. Some
  // divisions skipped a brigade number or added commands during the transition.
  const stations = {
    70:"Livonia, Michigan",75:"Houston, Texas",76:"West Hartford, Connecticut",
    78:"Edison, New Jersey",80:"Richmond, Virginia",84:"Milwaukee, Wisconsin",
    85:"Arlington Heights, Illinois",87:"Birmingham, Alabama",91:"Fort Baker, California",
    95:"Oklahoma City, Oklahoma",98:"Rochester, New York",100:"Louisville, Kentucky",
    104:"Vancouver Barracks, Washington",108:"Charlotte, North Carolina"
  };
  const pages = {70:217,75:218,76:219,78:220,80:221,84:223,85:224,87:225,
    91:226,95:227,98:228,100:229,104:230,108:231};
  const tables = {};
  function division(n,from,to,kind,labels,note,station=stations[n]) {
    const exercise = kind === "Exercise";
    const refs = [tables[n] ??= source("Combat Studies Institute · "+ordinal(n)+" Division brigade histories",book+pages[n]),
      exercise ? exercises : schools, from>=1997 ? integration : wilson];
    if (units[n] !== undefined) refs.push(units[n]);
    const suffix = kind==="Training Support" ? " Training Support Brigade" : exercise ? " Exercise Brigade" : " Training Brigade";
    const brigades = Array.from(labels,d=>ordinal(+d)+suffix);
    if (n===104 && from>=1999) brigades.push("4690th Brigade");
    if (n===95 && to<1996) brigades.push("402nd Field Artillery Training Brigade");
    add(from,to,ordinal(n)+" Division",station,"training",refs,note,brigades,n+"ID",kind);
  }
  const initial = "Training", institutional = "Institutional Training";
  division(70,1991,1993,initial,"1234","The 1st and 3rd Brigades mobilized in 1991. The division trained soldiers in Michigan and Indiana.");
  division(70,1994,1995,institutional,"1234","The Reserve selected the 70th for consolidation. The brigades shown served before the headquarters began transferring its mission to the 84th Division. The 70th retired its colors on 15 November 1996.");
  division(76,1991,1992,initial,"124","The 76th trained replacements for mobilization. Its 1st, 2nd and 4th Brigades operated in New England.");
  division(76,1993,1993,initial,"1234","The 3rd Brigade returned at Red Bank, New Jersey. The 2nd Brigade moved to Lodi.");
  division(76,1994,1994,institutional,"1234","The division received its new designation in October 1994. The formal reorganization followed in April 1995.");
  division(76,1995,1995,institutional,"24","The 2nd and 4th Brigades remained during consolidation. The division headquarters closed on 15 November 1996.");
  for (const [n,teams,oldRole,newRole] of [
    [80,"1234","The 3rd Brigade at Charleston, West Virginia, served alongside three Virginia brigades.",
      "The division added health services training at Wilmington, Delaware, and professional development at Fort Belvoir. Its provisional 8th Brigade supported ROTC."],
    [84,"1234","Wisconsin units provided the division’s core. The 1st Brigade moved from Milwaukee to Fort Sheridan in 1993.",
      "The 1st Brigade moved to Livonia as the 70th Division closed. The 4th Brigade operated in Indianapolis."],
    [95,"1234","The 402nd Brigade at Lawton supported artillery training at Fort Sill.",
      "The 402nd Brigade inactivated in October. The reorganized 1st Brigade took up the field artillery training mission at Lawton."],
    [98,"1234","The division trained soldiers across upstate New York. Its 2nd and 4th Brigades operated in Buffalo.",
      "The 4th Brigade in West Hartford took over training responsibilities from the 76th Division. The 5th Brigade taught health services at Fort Hamilton."],
    [100,"123","The 1st Brigade mobilized in 1991. Training sites included Lexington and Owensboro, Kentucky.",
      "The division retained armor and cavalry training in Kentucky and added brigades in Alabama and Tennessee."],
    [104,"1234","The division ran training programs from bases in Washington and California.",
      "The 2nd Brigade at Pasco closed. The division added health services training in Utah and professional education in Colorado."],
    [108,"1234","The division trained soldiers in the Carolinas. Brigade headquarters included Clemson, Hickory and Garner.",
      "The 5th Brigade at Jacksonville taught health services. The 7th Brigade at Fort Jackson provided training support."]
  ]) {
    division(n,1991,1993,initial,teams,oldRole);
    division(n,1994,1995,institutional,teams,
      "The Army began combining initial entry training and Army Reserve schools under the Total Army School System. "+oldRole);
    division(n,1996,1996,institutional,n===104 ? "134567" : n===80 ? "12345678" : "1234567",newRole);
    if (n===80) {
      division(n,1997,2001,institutional,"12345678","The 80th trained military police at Fort Meade, taught health services in Delaware and supported senior ROTC through its provisional 8th Brigade.");
    } else if (n===104) {
      division(n,1997,1998,institutional,"134567","The division taught military specialties across the western states. The 5th Brigade provided health services training in Utah.");
      division(n,1999,1999,institutional,"134567","The division added the 4690th Brigade in 1999.");
      division(n,2000,2001,institutional,"1345678","The 8th Brigade joined the division in 2000 to support senior ROTC.");
    } else {
      division(n,1997,1999,institutional,"1234567",{
        84:"The division oversaw infantry training in Michigan and combat support instruction at Fort Snelling.",
        95:"The 2nd Brigade moved from Norman to Oklahoma City in 1997 to conduct basic combat training.",
        98:"The 3rd Brigade moved to the Bronx in 1997. The 4th Brigade operated in West Hartford.",
        100:"The 5th Brigade moved its health services training from Memphis to Millington, Tennessee, in 1997.",
        108:"The division’s training network extended from the Carolinas to Jacksonville, Florida."
      }[n]);
      division(n,2000,2001,institutional,n===100 ? "123456" : n===108 ? "123456789" : "12345678",{
        84:"The provisional 8th Brigade at Milwaukee supported senior ROTC.",
        95:"The provisional 8th Brigade at Stillwater, Oklahoma, supported senior ROTC.",
        98:"The provisional 8th Brigade at West Hartford supported senior ROTC.",
        100:"The 7th Brigade at Fort Knox closed in 2000. The remaining brigades included the armor training brigade at Lexington.",
        108:"The division added the 8th and 9th Brigades in 2000."
      }[n]);
    }
  }
  for (const n of [75,87]) {
    add(1991,1992,ordinal(n)+" Maneuver Area Command",stations[n],"headquarters",[exercises,wilson],
      "The command directed field exercises. In October 1993 the "+ordinal(n)+" Division assumed the exercise mission.");
  }
  division(78,1991,1992,initial,"124","The 2nd Brigade mobilized in 1991. The 4th Brigade moved from Edison to Richmond in 1992.");
  division(85,1991,1992,initial,"123","The division ran three training brigades. Its 1st Brigade moved to Fort Sheridan in 1992.");
  division(91,1991,1992,initial,"1234","The 91st trained soldiers across the western states from headquarters at Fort Baker.");
  division(75,1993,1996,"Exercise","12345","The 75th succeeded the Houston maneuver area command. Its 1st Brigade ran simulations. Other brigades supported field exercises in Texas, Oklahoma and Kansas.");
  division(78,1993,1994,"Exercise","123456789","The division converted to an exercise mission in October 1993. Its 1st Brigade ran simulations at Camp Kilmer and three brigades operated at Fort Dix.");
  division(78,1995,1996,"Exercise","1234567","The 8th and 9th Brigades at Fort Dix closed in 1995. The division continued to train units through simulations and field exercises.");
  division(85,1993,1996,"Exercise","123456","The 85th added three brigades in 1993. Fort Sheridan hosted the simulation brigade and the 4th Brigade.");
  division(87,1993,1996,"Exercise","12346","The 87th succeeded the Birmingham maneuver area command on 1 October 1993. The 6th Brigade conducted exercises at Fort Buchanan, Puerto Rico.");
  division(91,1993,1995,"Exercise","1234","The division changed to collective training. Its 1st Brigade ran simulations at Camp Parks.");
  division(91,1996,1996,"Exercise","123456","The division added the 5th Brigade at Salt Lake City and the 6th Brigade at Denver. The 4th Brigade moved to Fort Lewis.");
  for (const [n,oldTeams,newTeams,change] of [
    [75,"12345","12345","The 3rd Brigade moved to Fort Riley and the 4th to Fort Sill."],
    [78,"1234567","12345","The 2nd Brigade moved to Fort Drum, the 4th to Fort Bragg and the 5th to Fort Meade."],
    [85,"123456","1234","The 5th and 6th Brigades closed. The 1st Brigade continued simulation training at Fort Sheridan."],
    [87,"12346","12345","The 5th Brigade formed at Fort Jackson and the 6th Brigade closed."],
    [91,"123456","123456","The 2nd Brigade moved to Fort Carson and the 3rd to Travis Air Force Base."]
  ]) {
    division(n,1997,1998,"Exercise",oldTeams,"The division combined field exercises for small units with computer simulations for commanders and staffs.");
    division(n,1999,n===91 ? 1999 : 2001,"Training Support",newTeams,
      "The division integrated active and reserve trainers in October 1999. "+change);
  }
  division(91,2000,2001,"Training Support","1234","The division moved from Fort Baker to Camp Parks in 2000. The 5th and 6th Brigades closed.","Camp Parks, California");

  // The brigade register and the Bristol battalion lineage date the final
  // Pennsylvania headquarters to 1995, one year after Wilson's general summary.
  const bristol = source("Center of Military History · 3rd Battalion, 42nd Field Artillery",army+
    "Portals/143/Images/Publications/Publication%20By%20Title%20Images/F%20Pdf/CMH_Pub_60-11_pt2.pdf?ver=UFFPgB4JbbSA-PJcjbzqHQ%3D%3D#page=179");
  add(1991,1994,"157th Infantry Brigade (Mechanized)","Horsham, Pennsylvania","infantryBrigade",[separate,bristol,wilson,
    source("314th Infantry Regiment · 1st Battalion lineage","https://en.wikipedia.org/wiki/314th_Infantry_Regiment"),
    source("68th Armor Regiment · 6th Battalion lineage","https://en.wikipedia.org/wiki/68th_Armor_Regiment")],
    "The brigade register dates the 157th through 1995. Its artillery battalion remained assigned until September of that year.",
    ["1st Battalion, 314th Infantry","6th Battalion, 68th Armor","3rd Battalion, 42nd Field Artillery"]);
  add(1991,1993,"187th Infantry Brigade","Fort Devens, Massachusetts","infantryBrigade",[separate,wilson,
    source("16th Infantry Regiment Association · Battalion stations","https://16thinfassn.org/wp-content/uploads/2017/02/16th-Infantry-Station-List-2017-01-02.pdf#page=11"),
    source("25th Infantry Division Association · 35th Infantry history","https://www.25thida.org/units/infantry/35th-infantry-regiment/")],
    "The New England brigade inactivated in 1994 as the Army Reserve shifted to supporting arms and services.",
    ["3rd Battalion, 16th Infantry","3rd Battalion, 35th Infantry"]);
  add(1991,1993,"205th Infantry Brigade","Fort Snelling, Minnesota","infantryBrigade",[separate,wilson,
    source("Army Reserve · The Old Guard in the 205th Infantry Brigade",history+"88thRSC_2011_AnnualHistoricalSummary.pdf#page=151")],
    "The brigade had a wartime assignment to Alaska’s 6th Infantry Division. It inactivated in 1994.",["3rd Battalion, 3rd Infantry"]);
  add(1991,1994,"5th Brigade (Training)","Lincoln, Nebraska","training",
    [source("Center of Military History · 5th Brigade lineage",army+"LinkClick.aspx?fileticket=P--wrgQHF6Q%3D&portalid=143#page=1")],
    "The independent armor training brigade inactivated at Lincoln on 15 September 1995.");
  const hawaii = source("Center of Military History · 100th Battalion, 442nd Infantry",army+"LinkClick.aspx?fileticket=gs2Fiye8knk%3D&portalid=143#page=1");
  add(1991,1993,"100th Battalion, 442nd Infantry","Fort DeRussy, Hawaii","infantryBattalion",[hawaii],
    "The battalion served in the Army Reserve alongside units of the Hawaii National Guard.");
  add(1994,2001,"100th Battalion, 442nd Infantry","Fort Shafter, Hawaii","infantryBattalion",[hawaii],
    "Battalion headquarters transferred to Fort Shafter on 1 September 1994. The battalion remained in the Army Reserve after the separate brigades closed.");
  add(1991,1993,"3rd Battalion, 87th Infantry","Fort Carson, Colorado","infantryBattalion",[
    source("Army Reserve · The Indispensable Force, the 3rd Battalion in Germany",study+60),
    source("87th Infantry Regiment · Reserve battalion history","https://en.wikipedia.org/wiki/87th_Infantry_Regiment_%28United_States%29")],
    "The battalion provided security in Germany during the Gulf War. It inactivated at Fort Carson in September 1994.");
  const usarc = source("Army Reserve · History of the Office of the Chief",history+"OCAR_FA_Revised%20April%202013%20for%20web.pdf#page=18");
  add(1991,1994,"U.S. Army Reserve Command","Atlanta, Georgia","headquarters",[usarc,regions],
    "The command reached full activation under Forces Command on 18 October 1991. Headquarters personnel worked in the Atlanta area.");
  add(1995,2001,"U.S. Army Reserve Command","Atlanta, Georgia","headquarters",[usarc,regions],
    "The command consolidated geographic administration under ten regional support commands. Individual headquarters changed over at different dates.");
  const west = source("Army Reserve · 63rd command history",commands+"Geographic/63rd-Readiness-Division/About-Us/our-history/");
  const south = source("Army Reserve · 81st command history",commands+"Support/81st-RSC/About-Us/");
  add(1991,1994,"63rd Army Reserve Command","Southern California","headquarters",[west],
    "The command provided training and administrative support to units across the Southwest.",[],"63ID");
  add(1995,2001,"63rd Regional Support Command","Southern California","headquarters",[west,regions],
    "The 63rd received its regional support designation in April 1995 and gained new geographic boundaries.",[],"63ID");
  add(1991,1995,"81st Army Reserve Command","Atlanta, Georgia","headquarters",[south],
    "The headquarters directed Army Reserve units in the Southeast.",[],"81ID");
  add(1996,2001,"81st Regional Support Command","Birmingham, Alabama","headquarters",[south,regions],
    "The command relocated from Atlanta and assumed regional responsibility for the Southeast and Puerto Rico.",[],"81ID");
  add(1996,2001,"88th Regional Support Command","Fort Snelling, Minnesota","headquarters",
    [source("Army Reserve · 88th command history",commands+"Geographic/88th-Readiness-Division/88th-RD-History/")],
    "The 88th coordinated Army Reserve training and support across six Midwestern states from Fort Snelling.",[],"88ID");
  add(1996,2001,"99th Regional Support Command","Oakdale, Pennsylvania","headquarters",
    [source("Army Reserve · 99th command history",commands+"Support/99th-RSC/our-history/")],
    "The command began mobilizing units for Bosnia in December 1996 and provided support for later operations in the Balkans.",[],"99ID");
  add(1991,1994,"102nd Army Reserve Command","St. Louis, Missouri","headquarters",
    [source("Army Reserve · 102nd command history",commands+"Functional/80th-TNG-CMD/102nd-TD-MS/About-Us/"),regions],
    "The headquarters closed in October 1995 and its units transferred to other commands.",[],"102ID");
  window.coldWar.add("drawdown-reserve",sources,rows);
})();
