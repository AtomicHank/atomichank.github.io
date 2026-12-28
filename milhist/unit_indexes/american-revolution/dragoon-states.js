// State horse, independent troops and mounted detachments. The reference
// numbers in these annual rows are local to this list until registration.
(() => {
  "use strict";
  const wright = "https://history.army.mil/portals/143/Images/Publications/catalog/60-4-1.pdf#page=";
  const sources = [
    ["History of the First Troop Philadelphia City Cavalry (1875) · Elections and campaign rolls",
      "https://upload.wikimedia.org/wikipedia/commons/e/e3/History_of_the_First_Troop_Philadelphia_City_Cavalry_%28IA_historyoffirsttr00penn%29.pdf#page=18"],
    ["Colonial Williamsburg · Virginia cavalry ordinances and appointments, pp. 173–176",
      "https://research.colonialwilliamsburg.org/DigitalLibrary/view/index.cfm?doc=ResearchReports%5CRR0049.xml"],
    ["North Carolina · Journal of the Fourth Provincial Congress, April 1776",
      "https://www.carolana.com/NC/Revolution/Journal_of_the_Fourth_Provincial_Congress_of_North_Carolina_April_May_1776.pdf#page=6"],
    ["Carolana · North Carolina Light Dragoons, 1776–1778",
      "https://www.carolana.com/NC/Revolution/nc_light_dragoons.html"],
    ["Carolana · North Carolina Light Dragoons Regiment, 1779–1781",
      "https://www.carolana.com/NC/Revolution/nc_light_dragoons_regiment.html"],
    ["Nafziger · American Army of the United Colonies, March 1776, p. 2",
      "us-orders.html?order=march-1776-american-army-of-the-united-colonies"],
    ["Delaware Public Archives · Allen McLane, Patriot, Soldier, Spy, Port Collector",
      "https://archivesfiles.delaware.gov/ebooks/Allen_McLane_Patriot_Soldier_Spy_Port_Collector.pdf#page=23"],
    ["Journal of the American Revolution · Brickett’s Brigade and the Essex light horse at Saratoga",
      "https://allthingsliberty.com/2025/11/bricketts-brigade-less-infantry-and-more-cavalry-at-saratoga/"],
    ["First Troop Philadelphia City Cavalry · Unit history", "https://firsttroop.com/history/"],
    ["Robert K. Wright Jr. · The Continental Army, Virginia light dragoons", wright + "365"],
    ["Robert K. Wright Jr. · The Continental Army, North Carolina light dragoons", wright + "367"],
    ["Robert K. Wright Jr. · The Continental Army, partisan corps", wright + "154"],
    ["Independence Hall Association · McLane at Germantown and Valley Forge",
      "https://ushistory.org/historic-personages/valleyforge/served/mclane"],
    ["Continental Congress · Light dragoon establishment, 14 March 1777",
      "https://tile.loc.gov/storage-services/service/ll/llscd/lljc007/lljc007.pdf#page=177"],
    ["Nafziger · Continental Forces, February 1779, Southern Department, p. 3",
      "us-orders.html?order=february-1779-continental-forces"],
    ["Nafziger · Continental Forces, September 1779, Southern Department, p. 3",
      "us-orders.html?order=september-1779-continental-forces"],
    ["The Francis Marion Papers, vol. 1 · Orders at Cherokee Hill, 16 September 1779, note 101",
      "https://southcarolina250.com/wp-content/uploads/2026/01/Francis-Marion-Papers-Volume-One.pdf#page=160"],
    ["South Carolina Historical and Genealogical Magazine, vol. 16, p. 180 · Orders for the light corps",
      "https://www.carolana.com/SC/eBooks/SCHGM/The_South_Carolina_Historical_and_Genealogical_Magazine_Volume_XVI.pdf#page=193"],
    ["Nafziger · Battle of Camden, 16 August 1780, p. 1",
      "us-orders.html?order=16-august-1780-battle-of-camden"],
    ["William T. Sherman · Calendar and Record of the Revolutionary War in the South, Camden",
      "https://losthistory.net/battleofcamden/sherman9.pdf#page=232"],
    ["Nafziger · Battle of Cowpens, 17 January 1781, p. 1",
      "us-orders.html?order=17-january-1781-battle-of-cowpens"],
    ["National Park Service · The Cavalry at Cowpens",
      "https://www.nps.gov/places/the-cavalry-dragoons-at-cowpens.htm"]
  ];
  const states = {
    PA: [[1775,1783,"Philadelphia Light Horse","Militia","Independent volunteer troop · Philadelphia","cav-co",0]],
    VA: [
      [1776,1776,"Virginia Light Horse","State troops","Six troops raised under the June ordinance","cav-reg",1],
      [1778,1778,"Virginia Regiment of Horse","State troops","Six volunteer troops for Washington’s 1778 campaign","cav-reg",1]
    ],
    MA: [[1777,1777,"3rd Essex Light Horse","Militia","Ipswich · Major Charles Smith’s detachment at Saratoga","cav-co",7]],
    DE: [[1777,1779,"McLane’s Delaware Company","Continental Army","Dover · Independent scouting and advance guard duty","cav-unit",6]],
    NC: [
      [1776,1776,"New Hanover Light Horse","Militia","Two detachments before Wilmington · March","cav-unit",5],
      [1776,1776,"North Carolina Light Dragoons","State troops","Three independent companies raised in April","cav-unit",2],
      [1777,1778,"North Carolina Light Dragoons","Continental Army","Independent companies in Continental service","cav-unit",3],
      [1779,1781,"North Carolina State Light Dragoons","State troops","State and attached militia horse · Southern Department","cav-reg",4]
    ],
    SC: [
      [1779,1779,"Elliott’s Mounted Independent Company","Militia","Near Savannah · 21 September 1779","cav-co",15],
      [1779,1779,"Snipes’s Troop of Horse","Militia","Near Savannah · 21 September 1779","cav-unit",15],
      [1780,1780,"South Carolina Volunteer Mounted Infantry","Militia","Battle of Camden · 16 August 1780","cav-unit",18],
      [1781,1781,"McCall’s Mounted Militia","Militia","Battle of Cowpens · 17 January 1781","cav-unit",20]
    ]
  };
  const ordinals = ["1st","2nd","3rd","4th","5th","6th"];
  function troop(title, roles, captain, officers = [], number = "") {
    return { title, arm:"cav", roles, captain, officers, number };
  }
  function numbered(roles, [captain, lieutenant, cornet], i) {
    const officers = [];
    if (lieutenant) officers.push(["Lt.", lieutenant]);
    if (cornet) officers.push(["Cornet", cornet]);
    return troop(ordinals[i] + " Troop", roles, captain, officers, String(i + 1));
  }
  function philadelphia(year, date) {
    // The Trenton roll continues into January. The autumn roll covers
    // Philadelphia and Germantown with a smaller body of volunteers.
    const winter = year === 1776 || (year === 1777 && /jan|1777-01/i.test(date));
    const roll = winter ? 1776 : year === 1778 ? 1777 : Math.min(year,1781);
    const founding = roll === 1775;
    const [label, sergeants, corporals, privates] = {
      1775:["Founding roll · November 1774",2,2,19],
      1776:["Trenton and Princeton · Winter 1776–77",2,2,17],
      1777:["Philadelphia campaign · Autumn 1777",2,2,12],
      1779:["Princeton mobilization · 1779",2,2,32],
      1780:["New Jersey · June 1780",2,4,34],
      1781:["Pennsylvania Line mutiny · January 1781",4,2,37]
    }[roll];
    const captain = founding ? "Abraham Markoe" : "Samuel Morris";
    const officers = founding ? [["1st Lt.","Andrew Allen"],["2nd Lt. and adjutant","Samuel Morris"],["Cornet","James Mease"]]
      : [["2nd Lt.", roll < 1779 ? "James Budden" : "Budden"],["Cornet",roll < 1779 ? "John Dunlap" : "John Lardner"]];
    const roles = {Captain:1, Lieutenants:founding ? 2 : 1, Cornet:1};
    if (roll >= 1780) {
      officers.push(["Adjutant","John Patton"]);
      roles.Adjutant = 1;
    }
    roles.Sergeants = sergeants;
    roles[founding ? "Quartermaster" : "Quartermaster sergeant"] = 1;
    roles.Corporals = corporals;
    if (!founding && roll !== 1781) roles.Trumpeter = 1;
    if (roll === 1777 || roll === 1779) roles["Rough rider"] = 1;
    roles.Privates = privates;
    const count = Object.values(roles).reduce((a,b) => a + b, 0);
    const comparison = year === 1778 || year > 1781;
    return {
      staff:[["Captain",captain], ...officers],
      companies:[troop("Philadelphia Troop",roles,captain,officers)],
      strength:count + (comparison || founding ? " on reference roll" : " on campaign roll"),
      companyTitle:label, caption:label,
      companyNote:comparison ? "The troop history gives no comparable roll for " + year + ". The diagram uses the preceding campaign roll shown above." :
        founding ? "The founding roll supplies the model for the troop that escorted Washington from Philadelphia in June 1775." :
        "The troop history lists the volunteers who served on this campaign. The number on duty changed between calls.",
      note:"Philadelphia volunteers formed the troop on 17 November 1774. Samuel Morris succeeded Abraham Markoe in 1776.",
      sources:[sources[8]]
    };
  }
  function virginia(year) {
    if (year === 1776) {
      const roles = {Captain:1, Lieutenant:1, Cornet:1, Corporals:3, Trumpeter:1, Privates:27};
      const appointments = [
        ["Theodorick Bland Jr.","Richard Call","John Henry"],
        ["Benjamin Temple","Cuthbert Harrison","James Jones"],
        ["John Jameson","William Penn","William Lindsay"],
        ["Llewellyn Jones","Spotswood Dandridge","John Watts"],
        ["Henry Lee Jr.","John Belfield","Henry Peyton"],
        ["John Nelson","Addison Lewis","Henry Haggard Clements"]
      ];
      return {
        staff:[["Major commandant · December","Theodorick Bland Jr."]],
        companies:appointments.map((officers,i) => numbered(roles,officers,i)),
        companyTitle:"Each troop · 34 personnel", strength:"204 troop positions",
        companyNote:"This reconstruction counts the three corporals among the thirty rank and file in the June ordinance. Each troop also had three officers and a trumpeter. Wright’s account of the later transfer lists a drummer and two more privates per troop.",
        note:"The officers shown here received their appointments in June. Congress took the six troops into Continental service on 25 November. They became the 1st Continental Light Dragoons.",
        sources:[sources[9],["Wright · Transfer of Bland’s six troops, November 1776",
          "https://webdoc.sub.gwdg.de/ebook/p/2005/CMH_2/www.army.mil/cmh-pg/books/revwar/contarmy/ca-05.htm"]]
      };
    }
    return {
      staff:[["Organizer","Brig. Gen. Thomas Nelson"],["Field officers","Colonel, lieutenant colonel and major"]],
      companies:ordinals.map((_,i) => numbered({Captain:1, Lieutenants:2, Cornet:1, "Rank and file":i < 2 ? 59 : 58},[],i)),
      strength:"350 rank and file authorized", companyTitle:"First troop · illustrative allocation",
      companyNote:"The act authorized 350 rank and file across six troops. The diagrams divide them as evenly as possible. Each troop also had a captain, two lieutenants and a cornet.",
      note:"Virginia raised this volunteer regiment for the 1778 campaign, two years after Bland’s horse entered Continental service."
    };
  }
  function carolina(year, title, date) {
    if (title === "New Hanover Light Horse") return {
      staff:[["Detachment leaders","Bloodworth and Stuart"]],
      countLabel:"2 detachments", strength:"62 reported",
      companies:[troop("Bloodworth’s party",{"Reported strength":42}),troop("Stuart’s party",{"Reported strength":20})],
      companyTitle:"Bloodworth’s party · March 1776",
      companyNote:"The Wilmington return reports 42 with Bloodworth and 20 with Stuart. The figures include sick men and those on furlough. The return gives no breakdown by rank."
    };
    const roles = {Captain:1, Lieutenant:1, Cornet:1, Privates:33};
    if (year >= 1779) return {
      staff:[["Colonel","François de Malmedy" + (year === 1779 ? " · by summer" : "")]],
      count:0, countLabel:"Variable troop attachments",
      companies:year === 1779
        ? [{ ...troop("Gamble’s Detachment",{Officer:1,"Noncommissioned officers":4,"Staff officer":1,"Rank and file":6},"Edmund Gamble"), contingent:true }]
        : [troop("Illustrative troop",roles)],
      caption:year === 1779 ? "Purysburg · 4 March 1779" : "1776 North Carolina model",
      companyTitle:year === 1779 ? "Purysburg · 12 reported" : "Comparison · 1776 troop of 36",
      companyNote:year === 1779 ? "The Southern Department’s 4 March return identifies Gamble’s detachment at Purysburg. The twelve men represent only this detachment." :
        "The regiment drew companies from several counties. The diagram uses North Carolina’s 1776 establishment for scale. Individual attachments and strengths changed with each campaign.",
      note:"North Carolina reorganized its horse in February 1779. The regiment served at Stono Ferry and dissolved after Eutaw Springs in 1781.",
      sources:[sources[year === 1779 ? 14 : 2]]
    };
    const early = year === 1776 && !/nov|dec/i.test(date);
    const appointments = [
      year === 1776 ? ["John Dickerson","Samuel Ashe Jr.","Abraham Childers"] : ["Samuel Ashe Jr."],
      year === 1776 ? ["Martin Phifer","James Sumner","Valentine Beard"] : ["Martin Phifer"],
      early ? ["James Jones","Cosmo Medici","James Armstrong"] : ["Cosmo Medici"]
    ];
    if (year === 1778 && !/jan|feb|mar|apr|may/i.test(date)) appointments.push(["John Brown"]);
    return {
      staff:year === 1776 ? [["Paymaster","James Hogan"]] : [["Command","Independent captains"]],
      companies:appointments.map((officers,i) => numbered(roles,officers,i)),
      companyTitle:"April 1776 establishment · 36 per troop", caption:"1776 establishment",
      companyNote:"The provincial congress provided three officers and 33 privates per company. The diagrams use that establishment throughout Continental service.",
      note:year === 1776 ? "The companies formed in April. Cosmo Medici succeeded James Jones in October." :
        "The three original companies entered Continental service on 7 March 1777. Carolana also records a fourth company under John Brown from June 1778. Wright’s lineage covers the original three, which disbanded on 1 January 1779.",
      sources:[sources[year === 1776 ? 3 : 2],sources[10]]
    };
  }
  function southCarolina(year, title) {
    if (year === 1779 && title.startsWith("Snipes")) return {
      staff:[["Captain","Snipes"]],
      companies:[troop("Snipes’s Troop",{Captain:1},"Snipes")],
      partialRoles:true, companyTitle:"Command only · no strength return",
      caption:"1777 comparison model",
      companyNote:"The 21 September cavalry list identifies Snipes by surname and gives no troop strength. The diagram shows the Continental troop of 44 for comparison.",
      note:"Earlier orders assigned Captain Snipes’s horse to Colonel Laurens’s light corps. The September list places the troop with the South Carolina militia near Savannah.",
      sources:[sources[17],sources[13]]
    };
    if (year === 1779) return {
      staff:[["Captain","Barnard Elliott"],["Attached to","Pulaski’s cavalry"]],
      countLabel:"1 independent company", strength:"12 reported",
      companies:[{ ...troop("Elliott’s Company",{Officers:2,"Rank and file":10},"Barnard Elliott"), contingent:true }],
      companyTitle:"Near Savannah · 21 September", caption:"21 September 1779",
      companyNote:"The Southern Department’s partial return lists two officers and ten rank and file under the spelling “Elliot.”",
      note:"On 16 September, orders at Cherokee Hill allowed Elliott’s company to keep its horses when the other militia were to serve on foot.",
      sources:[sources[16]]
    };
    const camden = year === 1780;
    const total = camden ? 70 : 45;
    const label = camden ? "Camden · 16 August 1780" : "Cowpens · 17 January 1781";
    return {
      staff:camden ? [["Major · Sherman’s account","Thomas Pinckney"]] :
        [["Lieutenant colonel","James McCall"],["Cavalry commander","Lt. Col. William Washington"]],
      countLabel:"1 mounted contingent", strength:total + " reported",
      companies:[{ ...troop(camden ? "Mounted volunteers" : "McCall’s Militia",{"Mounted men":total}), contingent:true }],
      companyTitle:label, caption:label,
      companyNote:"The figures show the contingent in Nafziger’s order of battle. The return gives no breakdown by rank or subordinate unit.",
      note:camden ? "Nafziger lists the volunteers under the militia at Camden. Sherman identifies a single troop under Major Thomas Pinckney." :
        "McCall’s mounted militia served alongside Washington’s Continental dragoons. The National Park Service also describes volunteers who reinforced the cavalry before the battle. The figure of 45 covers McCall’s entry alone.",
      sources:[sources[camden ? 19 : 21]]
    };
  }
  function make(code,year,row,date = "") {
    let unit;
    if (code === "PA") unit = philadelphia(year,date);
    if (code === "VA") unit = virginia(year);
    if (code === "NC") unit = carolina(year,row[2],date);
    if (code === "SC") unit = southCarolina(year,row[2]);
    if (code === "MA") {
      const officers = [["Lt.","Elisha Brown"],["Cornet","John Pearson"],["Quartermaster","Palatiah Brown"]];
      unit = {
        staff:[["Captain","Robert Perkins"], ...officers],
        companies:[troop("Perkins’s Troop",{Captain:1, Lieutenant:1, Cornet:1, Quartermaster:1, "Other members":54},"Robert Perkins",officers)],
        companyTitle:"Authorized maximum · 58", caption:"Authorized maximum",
        companyNote:"The 19 March resolution set a ceiling of 58. The Saratoga pay roll identifies the four officers shown here.",
        note:"The troop left Ipswich on 30 September 1777 to reinforce the Northern Army. Its pay roll covers 43 days of service."
      };
    }
    if (code === "DE") unit = {
      staff:[["Captain","Allen McLane"]],
      countLabel:"1 company", companies:[troop("McLane’s Company",{Captain:1},"Allen McLane")],
      partialRoles:true, companyTitle:"Recorded command", caption:"Mounted scouts · strength unknown",
      companyNote:"The Germantown order of battle lists Delaware Horse. McLane used mounted scouts, but the return gives no separate count of riders. The diagram uses the 1777 Continental troop of 44 for comparison.",
      note:"The company served with Patton’s Additional Regiment, transferred to the Delaware Regiment in December 1778 and joined Lee’s corps as infantry on 13 July 1779.",
      sources:[sources[11],sources[12],sources[13]]
    };
    const count = unit.companies.length;
    return {
      summary:row[4], count, countLabel:count + (count === 1 ? " troop" : " troops"),
      notes:count > 1 && unit.companies[0].number ? "Troop numbers indicate positions in this chart." : "",
      ...unit
    };
  }
  window.dragoonStates = { sources, states, make };
})();
