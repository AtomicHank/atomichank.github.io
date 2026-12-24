// American line infantry. The state's lineage dates, rather than the date of
// the congressional vote, determine which establishment a return can show.
(() => {
  "use strict";
  const supplements = [];
  // The number attached to a Continental regiment in 1776 was army-wide.
  const command76 = [null, "William Thompson", "James Reed", "Ebenezer Learned", "John Nixon",
    "John Stark", "Asa Whitcomb", "William Prescott", "Enoch Poor", "James Mitchell Varnum",
    "Samuel Holden Parsons", "Daniel Hitchcock", "Moses Little", "Joseph Read", "John Glover",
    "John Paterson", "Paul Dudley Sargent", "Jedediah Huntington", "Edmund Phinney", "Charles Webb",
    "John Durkee", "Jonathan Ward", "Samuel Wyllys", "John Bailey", "John Greaton", "William Bond",
    "Loammi Baldwin", "Israel Hutchinson"];
  const other76 = {
    "Bedel’s Regiment":"Timothy Bedel", "Porter’s Regiment":"Elisha Porter", "Burrall’s Regiment":"Charles Burrall",
    "Long’s Regiment":"Pierse Long", "Ward’s Regiment":"Andrew Ward", "Richmond’s Regiment":"William Richmond",
    "Van Schaick’s Regiment":"Goose Van Schaick", "Dubois’ Regiment":"Lewis Dubois", "Nicholson’s Regiment":"John Nicholson",
    "2nd New York Regiment":"James Clinton", "3rd New York Regiment":"Rudolphus Ritzema", "4th New York Regiment":"Cornelius D. Wynkoop",
    "1st Pennsylvania Battalion":"John Philip De Haas", "2nd Pennsylvania Battalion":"Arthur St. Clair",
    "3rd Pennsylvania Battalion":"John Shee", "4th Pennsylvania Battalion":"Anthony Wayne",
    "5th Pennsylvania Battalion":"Robert Magaw", "6th Pennsylvania Battalion":"William Irvine", "Mackay’s Battalion":"Aeneas Mackay"
  };
  const wright = "https://history.army.mil/portals/143/Images/Publications/catalog/60-4-1.pdf#page=";
  const months = "January February March April May June July August September October November December".split(" ");
  const plans = {
    90: {Captain:1, Lieutenants:2, Ensign:1, Sergeants:4, Corporals:4, Drummer:1, Fifer:1, Privates:76},
    64: {Captain:1, Lieutenant:1, Ensign:1, Sergeants:3, Corporals:3, Drummer:1, Fifer:1, Privates:53},
    78: {Captain:1, Lieutenant:1, Ensign:1, "First sergeant":1, Sergeants:4, Corporals:4, Drummer:1, Fifer:1, Privates:64}
  };
  function transitionFor(code, n, name) {
    switch (code) {
      case "NH": return [1778,12,23];
      case "PA": return [1778,7,1];
      case "NC": return n <= 2 ? [1778,6,1] : n === 3 ? [1778,7,9] : n <= 6 ? [1778,9,0] : null;
      case "MA":
        if (name === "Alden’s Regiment" || n === 7) return [1778,9,25];
        if ([1,4,13].includes(n)) return [1779,4,1];
        if (n === 15) return [1779,11,1];
        return [1779,5,12];
      case "NJ": return [1779,2,7];
      case "NY": return [1779,5,30];
      case "RI": return n === 2 ? [1779,6,1] : [1781,1,1];
      case "CT": return n === 9 ? [1780,4,9] : [1779,7,11];
      case "SC": return [1780,2,11];
      case "GA": return [1781,1,1];
      default: return [1779,5,12];
    }
  }
  function continental(code, year, row, date, period) {
    const [, , name, , detail, key] = row;
    const n = parseInt(name, 10);
    const change = transitionFor(code, n, name);
    const unit = {staff:[], companies:[], sources:[]};
    const history = [];
    function before(m, d) {
      const match = date?.match(/(?:(\d+) )?([A-Za-z]+) \d{4}$/);
      const month = match ? months.indexOf(match[2]) + 1 : 0;
      const label = d ? d + " " + months[m-1] : "autumn";
      const early = period === "early" || (period !== "late" && month > 0 &&
        (month < m || (month === m && match[1] && +match[1] < d)));
      unit.early = !!early;
      unit.switchPeriod = (early ? "From " : "Before ") + label + " " + year;
      return early;
    }
    let count = 8, size = 90, light = false;
    let status = "", reduced = false;
    if (year >= 1781) {
      count = 9; size = 78; light = true;
    } else if (change && year >= change[0] && !(code === "PA" && n >= 11 && year === 1778)) {
      const [y,m,d] = change;
      const when = (d ? d + " " + months[m-1] : "autumn") + " " + y;
      const earlier = y === year && before(m,d);
      if (!earlier) { count = 9; size = 64; light = true; }
      history.push("The nine-company organization took effect " + (d ? "on " : "in ") + when +
        ". " + (earlier ? "This view shows the earlier arrangement." : "The ninth company served as light infantry."));
    }
    if (code === "MA" && name === "Alden’s Regiment" && count === 8) count = 7;
    if (code === "RI" && year === 1776 && !n) {
      count = 12;
      history.push(name.startsWith("Lippitt") ? "Rhode Island raised the regiment at Newport as Babcock’s and renamed it on 1 May." :
        "The regiment expanded to twelve companies on 8 January and disbanded at Providence on 21 November.");
    }
    if (code === "RI" && n === 1 && year >= 1778 && year < 1781)
      history.push("The 1st reorganized at Providence in 1778 and recruited Black soldiers, including formerly enslaved men. The company chart uses the earlier line establishment as a model.");
    if (code === "VA" && n === 9 && year >= 1777 && year <= 1778) {
      count = 10;
      status = "Pre-Germantown model";
      history.push("The regiment fell to a cadre on 7 October 1777. The chart preserves the earlier company plan for reference.");
    } else if (code === "VA" && (year === 1776 || year === 1777)) {
      if (year === 1776 || before(11,1)) count = [12,13,15].includes(n) ? 9 : 10;
      if (year === 1777) history.push("Virginia reduced this regiment to eight companies on 1 November.");
    }
    if (code === "DE") {
      if (year === 1780 && !before(9,3)) count = 2;
      if (year === 1781) count = 4;
      if (year >= 1782) count = 2;
      if (year >= 1780) history.push("After Camden the regiment reorganized into two companies on 3 September 1780. Two more formed in summer 1781. The regiment returned to two companies on 4 January 1782.");
    }
    if (code === "SC" && year <= 1780 && size === 90) count = 10;
    if (code === "PA" && year === 1783 && n === 2) {
      history.push("Seven companies served in the Middle Department and two in the Western Department. The Fort Pitt companies stayed on duty in June.");
      unit.companies = Array.from({length:9}, (_,i) => ({note:i < 7 ? "Middle Department" : "Western Department"}));
    }
    if (code === "PA" && year === 1778 && n >= 11) history.push("This view precedes the Pennsylvania consolidations of 1 July.");
    if (code === "VA" && n === 7 && year >= 1781) {
      count = 2;
      history.push("The former 9th Virginia became the two-company 7th Virginia on 1 January 1781.");
    }
    if (code === "NC" && n >= 7 && year === 1778) history.push("The regiment disbanded at Valley Forge on 1 June.");
    if (code === "NC" && n === 6 && year >= 1779) {
      status = "Earlier establishment";
      history.push("The 6th fell to a cadre on 11 February 1779. The chart shows its previous establishment.");
    }
    if (code === "NC" && n === 3 && year === 1779) history.push("Reduced to a cadre on 17 April, the regiment reorganized at Halifax on 5 November.");
    const charleston = (code === "GA" || code === "SC" || (code === "VA" && n !== 9 && !(year > 1780 && n === 7)) ||
      (code === "NC" && n <= 5));
    if (year >= 1780 && charleston && !(year >= 1781 && code === "NC" && n <= 2) &&
        !(year === 1783 && ["GA","SC"].includes(code))) {
      history.push("The regiment was captured at Charleston on 12 May 1780.");
      if (year > 1780) {
        status = "Paper establishment";
        history.push("The chart uses the Continental plan for comparison. The name remained on the rolls, but the record does not establish a full regiment in the field.");
      }
    }
    if (code === "NC" && year === 1781 && n <= 2) history.push("The regiment reorganized at Hillsborough and Salisbury in summer 1781.");
    if (year === 1783) {
      if (["NH","NJ"].includes(code) && key === "inf-bn") {
        count = 4; reduced = true;
        history.push("On 1 March the smaller battalion had four companies of 50 rank and file. This figure includes corporals and privates.");
        unit.sources.push(["Washington, General Orders, 18 February 1783", "https://rotunda.upress.virginia.edu/founders/default.xqy?keys=FOEA-print-01-02-02-4661"]);
        if (code === "NH" && !before(6,22)) { count = 5; reduced = false; }
      }
      if (code === "NH") history.push("On 22 June the regiment and battalion consolidated as the five-company New Hampshire Battalion.");
      if (code === "RI") {
        count = before(6,16) ? 6 : 2;
        history.push("The battalion formed with six companies on 1 March and reduced to two on 16 June.");
      }
      if (code === "GA" || code === "SC") count = 3;
      if (code === "SC") history.push("The regiment reorganized in Charleston between December 1782 and March 1783 with three companies.");
      if (code === "DE") history.push("The two remaining companies went on furlough at Christiana Bridge on 17 January.");
      if (code === "MD") history.push("On 1 January Maryland transferred the personnel of the 3rd and 4th into the two remaining regiments.");
      if (code === "PA") history.push("These are the permanent regimental designations. Lieutenant Colonel Josiah Harmar led the provisional force in the South.");
      if (code === "VA") history.push(n === 1 ? "Virginia re-formed the 1st at the Winchester replacement depot in January." :
        "Virginia assigned the men on duty at Fort Pitt to the understrength 2nd in January.");
      if (code === "NC" && n === 2) {
        status = "Earlier establishment";
        history.push("The 2nd went on furlough on 1 January. This chart preserves the earlier establishment.");
      }
      if (code === "MA") history.push(n <= 4 ? "The regiment disbanded at West Point on 3 November." : "The regiment went on furlough on 12 June and disbanded on 15 November.");
    }
    if (count !== 9) light = false;
    unit.count = count;
    const roles = unit.roles = reduced ? {"Rank and file":50} : plans[size];
    unit.partialRoles = reduced;
    unit.staff = reduced ? [["Field officers","Two"],["Battalion staff","Adjutant, quartermaster and paymaster"],["Medical","Surgeon or surgeon’s mate"]] :
      [["Field officers","Colonel, lieutenant colonel and major"],["Medical","Surgeon and surgeon’s mate"],
       ["Senior enlisted","Sergeant major and quartermaster sergeant"],["Music","Drum major and fife major"]];
    if (!reduced) {
      unit.staff.push(["Staff duties",size === 64 ? "Company officers served as adjutant, quartermaster and paymaster" :
        "Adjutant, quartermaster and paymaster"]);
      if (year === 1776) unit.staff.push(["Chaplain","One per regiment from 28 June"]);
      if (size === 78) unit.staff.push(["Recruiting","Lieutenant, drummer and fifer"]);
    }
    if (year === 1782) history.push("From 23 April company officers also handled recruiting and the adjutant’s and quartermaster’s duties. The two staff posts returned on 19 November.");
    if (year === 1776) {
      const colonel = name.endsWith(" Continental Regiment") ? command76[n] : other76[name];
      if (colonel) {
        unit.staff.unshift(["Colonel during 1776", colonel]);
        unit.sources.push(["Continental Army units and colonels, 1776", "https://en.wikipedia.org/wiki/List_of_Continental_Army_units_(1776)"]);
      }
      if (name === "Dubois’ Regiment") {
        status = "Illustrative establishment";
        history.push("The regiment only partially organized at Albany in the fall. The eight-company plan illustrates its intended organization.");
      }
    }
    if (light && size === 64) {
      for (const [i,title] of ["Colonel’s Company","Lieutenant Colonel’s Company","Major’s Company"].entries()) {
        const {Captain, ...others} = roles;
        unit.companies[i] = {title, roles:{"Field officer in command":1,...others}};
      }
    }
    if (light) unit.companies[8] = {...unit.companies[8], title:"Light Infantry Company", arm:"light"};
    unit.strength = status || (reduced ? "200 rank and file" : (count * size) + " company positions in the model");
    unit.companyTitle = reduced ? "Each company · 50 rank and file" : "Company model · " + size + " personnel";
    unit.companyNote = reduced ? "The order sets a rank-and-file target. Officers and supporting personnel are additional." :
      size === 90 ? "The Continental infantry model divides the enlisted infantry into two platoons of two squads. Each squad has a sergeant, a corporal and 19 privates." :
      size === 64 && light ? "Three field officers each command a company in place of its captain. The light company can serve separately." :
      "The silhouettes show the authorized company model. A return may report fewer men present.";
    unit.summary = [detail, ...history].filter(Boolean).join(" ") || name + " · " + window.usOrders.stateRoster.states[code].name + " · Continental Army, " + year;
    unit.note = "The diagram applies the period’s Continental infantry model to the listed organization. It does not give a muster count.";
    unit.caption = status || (reduced ? "Rank and file only" : "Company model");
    const [chart,page] = {90:[2,67],64:[8,147],78:[11,178]}[size];
    unit.sources.push(["R. K. Wright Jr., The Continental Army, chart " + chart, wright + page]);
    if (year >= 1782) unit.sources.push(["Wright, staff changes and final consolidations, pp. 173–176",wright + 193]);
    return unit;
  }
  function make(code, year, row, date, period) {
    const unit = row[3] === "Continental Army" ? continental(code, year, row, date, period) : {};
    for (const add of supplements) add(code, year, row, unit, date, period);
    if (!unit.staff?.length) unit.staff = [["Service",row[3]],["Command","Name unrecorded"]];
    unit.sources ||= [];
    if (code === "CT" && row[5].startsWith("cav-") && !unit.roles) {
      unit.roles = {Captain:1, Lieutenant:1, Cornet:1, Quartermaster:1};
      unit.companyTitle = "Troop officers · example";
      unit.caption = "Officer example";
      unit.companyNote += " The four officer posts follow the December 1775 commissions for the 2nd Regiment’s troop.";
      unit.sources.push(["Connecticut General Assembly, December 1775 commissions, pp. 206–209",
        "https://archive.org/details/publicrecordsofc015conn/page/n215/mode/1up"]);
    }
    if (!unit.roles && !unit.companies?.length) {
      // Do not generate a full numbered set from a single aggregate return.
      const mounted = row[5].startsWith("cav-");
      unit.exampleTitle = mounted ? "Troop · comparison" : "Company · comparison";
      unit.caption = "Illustrative example";
      unit.partialRoles = false;
      let note;
      if (mounted) {
        unit.roles = {Officers:3,"Noncommissioned officers":6,Trumpeter:1,Privates:34};
        note = "For comparison, this is the Continental light dragoon troop plan of March 1777.";
        unit.sources.push(["Wright, chapter 5, light dragoon organization, chart 7",
          "https://webdoc.sub.gwdg.de/ebook/p/2005/CMH_2/www.army.mil/cmh-pg/books/revwar/contarmy/ca-05.htm"]);
      } else if (row[3] === "Militia") {
        unit.roles = {Captain:1,Lieutenants:2,Ensign:1,Sergeants:4,Corporals:4,Clerk:1,Drummer:1,Fifer:1,Privates:68};
        note = "For comparison, the diagram follows Congress’s July 1775 militia recommendation of about 68 privates per company.";
        unit.sources.push(["New York State Library, Public Papers of George Clinton, congressional militia plan",
          "https://nysl.ptfs.com/aw-server/rest/product/purl/NYSL/s/4b40fa1d-e103-4c08-984f-edc4a977cfff#page=152"]);
      } else {
        unit.roles = year === 1780 ? plans[64] : plans[78];
        note = "The diagram illustrates the Continental infantry company for comparison with the state troops.";
        unit.sources.push(["Wright, Continental infantry organization",wright + (year === 1780 ? 147 : 178)]);
      }
      unit.companyNote = [unit.companyNote,note].filter(Boolean).join(" ");
    }
    return unit;
  }
  window.warRosters = {add: fn => supplements.push(fn), make};
})();
