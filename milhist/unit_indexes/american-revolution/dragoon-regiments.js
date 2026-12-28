// The numbered Continental light dragoon regiments kept their numbers as legionary corps.
(() => {
  "use strict";
  const wright = "https://history.army.mil/portals/143/Images/Publications/catalog/60-4-1.pdf#page=";
  const archive = "https://webdoc.sub.gwdg.de/ebook/p/2005/CMH_2/www.army.mil/cmh-pg/books/revwar/contarmy/";
  const sources = [
    ["Robert K. Wright Jr., The Continental Army · 1st and 2nd Light Dragoons, pp. 345–346", wright + 365],
    ["Robert K. Wright Jr., The Continental Army · 3rd and 4th Light Dragoons, pp. 346–347", wright + 366]
  ];
  const units = [
    [1776,1780,"1st Continental Light Dragoon Regiment","Continental Army",
      "Bland’s Horse · Six Virginia troops entered Continental service on 25 November 1776.", "cav-reg-1",0],
    [1776,1780,"2nd Continental Light Dragoon Regiment","Continental Army",
      "Sheldon’s Horse · Four troops from Connecticut and one each from Massachusetts and New Jersey.", "cav-reg-2",0],
    [1777,1780,"3rd Continental Light Dragoon Regiment","Continental Army",
      "Baylor’s Horse · Three troops from Virginia, two from Maryland and one recruited at large.", "cav-reg-3",1],
    [1777,1780,"4th Continental Light Dragoon Regiment","Continental Army",
      "Moylan’s Horse · Six troops raised in Pennsylvania, Maryland, Virginia and New Jersey.", "cav-reg-4",1],
    [1781,1783,"1st Legionary Corps","Continental Army",
      "Former 1st Continental Light Dragoons · Southern Department. The 1st absorbed the 3rd Legionary Corps on 2 November 1782.", "cav-reg-1",0],
    [1781,1783,"2nd Legionary Corps","Continental Army",
      "Former 2nd Continental Light Dragoons · Sheldon’s Horse served in the Hudson Highlands.", "cav-reg-2",0],
    [1781,1782,"3rd Legionary Corps","Continental Army",
      "Former 3rd Continental Light Dragoons · Southern Department. The 3rd joined the 1st Legionary Corps on 2 November 1782.", "cav-reg-3",1],
    [1781,1783,"4th Legionary Corps","Continental Army",
      "Former 4th Continental Light Dragoons · The corps transferred to the Southern Department in March 1781.", "cav-reg-4",1]
  ];
  const commanders = [null, "Theodorick Bland", "Elisha Sheldon", "George Baylor", "Stephen Moylan"];
  const origin = [
    null,
    "Virginia raised the light horse at Williamsburg in 1776. Bland’s men reenlisted under Continental terms in March 1777. When Henry Lee took his troop into independent service on 7 April 1778, Addison Lewis raised its replacement. The regiment transferred south that November.",
    "Congress authorized the regiment on 12 December 1776. Sheldon organized it at Wethersfield and Middlebrook through June 1777. Bull’s troop went to the Highlands and de Vernejoux’s to the Northern Department, where it fought at Saratoga. The regiment reunited in the Highlands in May 1778.",
    "Congress authorized the regiment on 1 January 1777. Also known as Lady Washington’s Horse, it formed at Morristown that spring. The regiment transferred to the Middle Department in November 1778 and to the Southern Department in May 1779.",
    "Congress authorized the regiment on 5 January 1777. Moylan organized it at Philadelphia and Baltimore that spring. The regiment served in the Middle Department and the Highlands before rejoining the Main Army in June 1780."
  ];
  const legion = [
    null,
    "The 1st became a legionary corps on 1 January 1781. After consolidation the five troops retained the 1st’s designation. The corps disbanded at Winchester, Virginia, on 15 November 1783.",
    "Sheldon organized four mounted and two dismounted troops in early 1780. His regiment became a legionary corps on 1 January 1781. The men went on furlough at Newburgh on 9 June 1783 and the corps disbanded on 20 November.",
    "Baylor’s former regiment became a legionary corps on 1 January 1781. This chart shows the separate 3rd up to 1 November 1782. See the 1st Legionary Corps for the consolidated organization.",
    "Moylan’s regiment adopted the mixed organization in early 1780 and became a legionary corps on 1 January 1781. It served at Yorktown. On 1 January 1783 the corps shrank to two troops. The men went on furlough at Philadelphia on 11 June and the corps disbanded on 15 November."
  ];

  // The farrier and armorer in the 1777 establishment are two of the 34 privates.
  const plans = {
    virginia: {Officers:3, Corporals:3, Drummer:1, Trumpeter:1, Privates:29},
    sheldon: {Captain:1, Lieutenant:1, Cornet:1, Quartermaster:1, Sergeants:2, Corporals:2,
      Trumpeter:1, Farrier:1, Privates:34},
    1777: {Captain:1, Lieutenant:1, Cornet:1, Sergeant:1, "Quartermaster sergeant":1, Corporals:4,
      Trumpeter:1, Farrier:1, Armorer:1, Privates:32},
    1778: {Captain:1, Lieutenants:2, Cornet:1, Sergeants:2, "Quartermaster sergeant":1, Corporals:5,
      Trumpeter:1, Farrier:1, Privates:54},
    1781: {Captain:1, Lieutenants:2, Cornet:1, Sergeants:2, "Quartermaster sergeant":1, Corporals:5,
      Trumpeter:1, Farrier:1, Privates:60}
  };
  const references = {
    sheldon: ["U.S. Army, Armor-Cavalry, Part I · Sheldon’s original regiment",
      "https://webarchive-beta.loc.gov/playback-services/general/20240224010919mp_/http%3A/www.history.army.mil/books/Lineage/arcav/arcav.htm"],
    1777: ["Wright · Chart 7, light dragoon regiment, 14 March 1777", archive + "ca-cht07.jpg"],
    1778: ["Wright · Chart 9, light dragoon regiment, 27 May 1778", archive + "ca-cht09.jpg"],
    1781: ["Wright · Chart 13, legionary corps, 1 January 1781", archive + "ca-cht13.jpg"]
  };
  function headquarters(n, plan) {
    const staff = [["Original commander", commanders[n]]];
    if (plan === "virginia") return [...staff, ["Supply", "Three quartermasters for the six troops"]];
    if (plan === "sheldon") return [...staff, ["Command", "Lieutenant colonel commandant and major"],
      ["Staff", "Adjutant, surgeon and surgeon’s mate"]];
    staff.push(["Field officers", "Colonel, lieutenant colonel and major"]);
    if (plan === 1777) return [...staff,
      ["Staff", "Adjutant, chaplain, quartermaster, paymaster, surgeon and surgeon’s mate"],
      ["Specialists", "Riding master, saddler, trumpet major and four supernumeraries"]];
    return [...staff,
      ["Staff", (plan === 1778 ? "Quartermaster, surgeon" : "Surgeon") + ", surgeon’s mate, saddler and trumpet major"],
      ["Additional duties", (plan === 1778 ? "Adjutant" : "Quartermaster, adjutant") + ", paymaster and riding master"]];
  }

  // A dated field return selects the establishment in effect. An annual page opens
  // on the later organization and lets the reader switch to the earlier one.
  const months = "January February March April May June July August September October November December".split(" ");
  function make(year, row, date, period) {
    const n = Number(row[5].split("-")[2]);
    const change = year === 1777 && n === 2 ? [5,11] : year === 1778 ? [27,5] :
      year === 1782 && n === 1 ? [2,11] : null;
    let early = false, switchPeriod;
    if (change) {
      const [day, month] = change;
      const match = date?.match(/(?:(\d+) )?([A-Za-z]+) \d{4}$/);
      const dated = match && (months.indexOf(match[2]) + 1) * 100 + Number(match[1] || 1);
      early = period === "early" || (period !== "late" && dated >= 100 && dated < month * 100 + day);
      switchPeriod = (early ? "From " : "Before ") + day + " " + months[month - 1] + " " + year;
    }
    const plan = year === 1776 && n === 1 ? "virginia" :
      n === 2 && (year === 1776 || (year === 1777 && early)) ? "sheldon" :
      year === 1777 || (year === 1778 && early) ? 1777 : year < 1781 ? 1778 : 1781;
    const roles = plans[plan];
    const strength = Object.values(roles).reduce((a,b) => a + b, 0);
    const consolidated = n === 1 && (year === 1783 || (year === 1782 && !early));
    const reduced = n === 4 && year === 1783;
    const mixed = year >= 1781 || (year === 1780 && (n === 2 || n === 4));
    const count = consolidated ? 5 : reduced ? 2 : 6;
    const foot = consolidated ? 0 : reduced ? 1 : mixed ? 2 : 0;
    const mounted = count - foot;
    const footRoles = {...roles};
    delete footRoles.Farrier;
    const ordinals = ["1st","2nd","3rd","4th","5th","6th"];
    const companies = Array.from({length: count}, (_, i) => {
      const dismounted = i >= mounted;
      const type = !foot ? "Troop" : dismounted ? "Dismounted Troop" : "Mounted Troop";
      return {
        title: ordinals[i] + " " + type, arm: dismounted ? "inf" : "cav", dismounted,
        roles: dismounted ? footRoles : roles, number: String(i + 1),
        caption: consolidated ? "Mounted troop example" : dismounted && year === 1780 ? "Illustrative strength" : ""
      };
    });
    const countLabel = foot ? mounted + " mounted · " + foot + " dismounted" : count + " troops";
    let companyNote = "A troop was the cavalry equivalent of an infantry company.";
    if (consolidated) companyNote = "Wright gives five troops after consolidation without specifying how many rode. All five cards use the mounted establishment for comparison.";
    else if (foot && year === 1780) companyNote = "The regiment adopted four mounted and two dismounted troops early in 1780. The dismounted cards illustrate the 1778 establishment without a farrier. The exact strength of each foot troop is uncertain.";
    else if (foot) companyNote = "Each dismounted troop had 73 positions. It shared the mounted organization except for the farrier.";
    else if (plan === "sheldon") companyNote = "Sheldon’s regiment used its own establishment until 5 November 1777. The chart includes all six authorized troops, even while recruiting continued.";
    else if (plan === "virginia") companyNote = "The cards follow Wright’s count at transfer in November. The June Virginia ordinance appears separately under Virginia Light Horse.";
    const refs = [["Wright · Origins of the four regiments and early troop organization, p. 106", archive + "ca-05.htm"]];
    if (references[plan]) refs.push(references[plan]);
    if (year === 1781 && n === 3) {
      companyNote += " Lt. Col. William Washington commanded the 3rd at Cowpens. Field records cover the force reported under his command that day, including any attachments.";
      refs.push(["National Park Service · William Washington’s dragoons at Cowpens",
        "https://www.nps.gov/places/the-cavalry-dragoons-at-cowpens.htm"]);
    }
    return {
      count, countLabel, roles, companies, early, switchPeriod, staff: headquarters(n, plan),
      companyTitle: (foot || consolidated ? "Mounted troop" : "Each troop") + " · " + strength + " personnel",
      companyNote, note: year >= 1781 ? legion[n] : origin[n],
      notes: "Troop numbers indicate positions in this chart. The figures show the planned organization. Actual field strength varied with recruiting, detachments and available horses.",
      sources: refs
    };
  }
  window.dragoonRegiments = {sources, units, make};
})();
