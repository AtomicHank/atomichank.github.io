// New England state troops and militia. The state index supplies the dated return for each row.
(() => {
  const ordinal = n => n + (n % 100 >= 11 && n % 100 <= 13 ? "th" : (["th", "st", "nd", "rd"][n % 10] || "th"));
  const companyOfficers = {Captain: 1, Lieutenant: 1, Ensign: 1};
  const field = (colonel, lieutenant, major) => [
    ["Colonel", colonel], ["Lieutenant colonel", lieutenant], ["Major", major]
  ];
  const returned = ([officers, ncos, staff, ranks]) =>
    "The return lists " + officers + " officers, " + ncos + " noncommissioned officers, " +
    staff + " staff " + (staff === 1 ? "officer" : "officers") + " and " + ranks + " rank and file under arms.";

  // June 1776 Assembly elections. Keep these separate from the September return.
  const levies = [null,
    ["Gold Silleck Silliman", "John Chandler", "Mathew Mead",
     ["George Benjamin", "Zalmon Read", "William Gaylord Hubbel", "Abraham Mead", "Silvanus Brown", "Gamaliel Northrup Jr.", "Reuben Bostwick", "Nathan Hurd Jr."], [26,47,4,185]],
    ["Fisher Gay", "Selah Hart", "Benadam Gallop",
     ["Gad Stanley", "Jonah Gillett Jr.", "Edward Rogers", "Stephen Goodwin", "Abraham Bradley", "Simon Wolcott", "Joseph Mosely", "Epaphras Loomiss"], [29,46,5,184]],
    ["Comfort Sage", "William Danielson", "Elias Buell",
     ["James Clark", "Hezekiah Parsons", "Jonathan Birge", "Joseph Churchill", "Edward Eells Jr.", "Jonathan Parker", "John Green", "John Dixon"], [31,45,4,175]],
    ["Samuel Selden", "Jonathan Lattimore", "Giles Russell",
     ["John Willey", "William Belcher", "Richard Deshon", "Ebenezer Witter Jr.", "Abel Spicer", "Joshua Huntington", "Elijah Bingham", "Elisha Chapman"], [30,43,4,255]],
    ["William Douglas", "James Arnold", "Phineas Porter",
     ["Nathaniel Johnson", "Edward Russell", "Robert Brown", "Noah Ives", "Samuel Peck Jr.", "John Lewiss Jr.", "Nathanel Bunnel", "Cornelius Higgins"], [33,49,3,171]],
    ["John Chester", "Solomon Wills", "John Ripley",
     ["Israel Seymour", "Hezekiah Wyllys", "Chester Wells", "Benjamin Clark", "Stephen Lyon", "Asa Bacon", "Samuel Thomson", "John Isham Jr."], [31,43,4,292]]
  ];
  // Each company’s two lieutenants and ensign, in the same order as the captains above.
  const subalterns = [null,
    [
      ["Wakeman Burr","Josiah Lacey","Daniel Duncan"],
      ["Ezekiel Sanford","Ebenezer Banks Jr.","Joshua Adams"],
      ["Peter Penfield","Seth Abbott","Benjamin Hecox"],
      ["Simon Ingersol","Henry Warren","Thomas Hobby Jr."],
      ["Joseph Webb Jr.","Thaddeus Weed","Gideon Waterbury"],
      ["James Betts","John St. John","Ebenezer Olmsted"],
      ["Isaac Deforest","Israel Baldwin","Lazarus Ruggles"],
      ["Elisha Brace","Noah Judson","Elisha Clark"]
    ], [
      ["Ambrose Sloper","John Allen","Titus Bunnell"],
      ["Obed Holcomb","Phineas Drake","Samuel Wing"],
      ["Nathaniel Hamlin","Hezekiah Andrews","Joel Harmon"],
      ["Giles Gaylord","Stephen Scovil","Jesse Judd"],
      ["Tilley Blakesley","Thomas Catlin","James Morriss Jr."],
      ["John Charter","Hezekiah Wills","Aaron Eaton"],
      ["Thomas Hollister Jr.","Mathew Buell","Reuben Phelps"],
      ["John Rockwell","Abner Willson","Charles Goodwin"]
    ], [
      ["Elias Bliss","Ebenezer West","Jonah Palmer"],
      ["Josiah Converse","Joseph Booth","Nathaniel Chapin"],
      ["Edward Payne","Nathaniel West","George Hubbard"],
      ["Jacob Wetmore","Timothy Clark","Titus Carrier"],
      ["David Smith","Joseph Cornish","Oliver Hubbard"],
      ["Ichabod Hinckley","Timothy Holt","Joseph Rider"],
      ["Daniel Clark","Josiah Robbins","Jonathan Buck"],
      ["William Edmunds","Abraham Shepard","John Chamberlin Jr."]
    ], [
      ["Bezaleel Brainerd","Jonathan Kilborn","Jonah Brainerd"],
      ["Benjamin Brewster","Isaac Wheeler Stanton","Asa Story"],
      ["John Comstock II","Edward Hallam","Richard Douglas"],
      ["Elias S. Palmer","Joseph Smith","John Williams III"],
      ["Jonathan Palmer","Park Avery Jr.","Edward Jeffery"],
      ["Ezekiel Waterman","John Wheatly","Charles Fanning"],
      ["Elisha Wade","William Raymond","David Bill"],
      ["John Hart","Job Wright","Nathaniel Jones Jr."]
    ], [
      ["Nathan Peirson","Ambrose Hine","Charles Norton"],
      ["Samuel Baldwin","Stephen Potter","Joseph Shaylor"],
      ["Peter Johnson","Joseph Mansfield","Samuel Newton"],
      ["Jared Robinson","Jared Hill","John Mansfield"],
      ["Jehiel Bryant","Jesse Goodyear","Titus Peck"],
      ["James Warner","Michael Bronson","Joseph Beach Jr."],
      ["Hawkins Hart","Thomas Lyman","Miles Hull"],
      ["James Arnold","Amos Beecher","Samuel Scovel"]
    ], [
      ["John Barnard","Samuel Mattox","Joseph Bunce"],
      ["John Hurlburt Jr.","Joseph Skinner","Andrew Hylyer"],
      ["Edward Bulkly","Benjamin Talmadge","James Hecox"],
      ["James Tyler","Samuel Marcy Jr.","Daniel Knowlton"],
      ["Josiah Childs","John Kimball","Richard Peabody"],
      ["Abner Bacon","Amaziah Rust","Aaron Cleaveland Jr."],
      ["Gershom Barrows","Daniel Dunham","Ebenezer Sessions"],
      ["Eliphalet Chamberlin","Asaph Trumbull","Joshua Ransom Jr."]
    ]
  ];
  function connecticutState(n, year) {
    if (year === 1781) return {
      summary: "Waterbury’s brigade included two battalions of Connecticut state troops in July 1781.",
      staff: [["Major", n === 1 ? "Shipman" : "Humphreys"]],
      note: returned(n === 1 ? [8,23,5,184] : [7,14,2,163]),
      companyNote: "Ichabod Woodworth recalled serving in Capt. James Dana’s company. His account names both battalion commanders without assigning Dana to either battalion.",
      sources: [["Ichabod Woodworth’s pension testimony", "https://woodworth-ancestors.com/resources/revolutionary-war-pensions/Ichabod-Woodworth-pension-transcription.pdf#page=1"]]
    };
    const [colonel, lieutenant, major, companies, strength] = levies[n];
    return {
      summary: "In June 1776 the Connecticut Assembly authorized seven eight-company battalions for New York, including one voted in May. This was one of the six new battalions.",
      strength: "752 authorized",
      staff: [...field(colonel, lieutenant, major), ...["Chaplain", "Adjutant", "Quartermaster", "Surgeon", "Surgeon’s mate"].map(rank => [rank, "1 authorized"])],
      count: 8,
      companies: companies.map((captain, i) => ({
        captain, number: i + 1,
        officers: subalterns[n][i].map((person, j) => [["1st Lt.", "2nd Lt.", "Ens."][j], person])
      })),
      roles: {Captain: 1, Lieutenants: 2, Ensign: 1, Sergeants: 4, Corporals: 4, Drummer: 1, Fifer: 1, Privates: 79},
      note: "The officers shown are the Assembly’s June selections. " + (n === 2 ? "Fisher Gay died in New York on 22 August. " : "") + returned(strength).replace("The return", "The September return"),
      companyNote: "The act provided for 93 men per company. Captains appear in the order of the Assembly’s elections.",
      sources: [
        ["Connecticut public records, vol. 15, p. 417", "https://archive.org/details/publicrecordsofc015conn/page/n426/mode/1up"],
        ["Connecticut officer elections, pp. 425–430", "https://archive.org/details/publicrecordsofc015conn/page/n434/mode/1up"]
      ]
    };
  }

  // Commands and late-war company estimates from Robertson, tables 2–4.
  // The initial entry gives the incumbent. Later entries give the effective year and month.
  const lt = "Lieutenant colonel", commandant = lt + " commandant";
  const foot = [null,
    [1,12,"Samuel Wyllys",[177705,"Roger Newberry"],[178102,"Hezekiah Wyllys",commandant]],
    [2,18,"Jonathan Fitch",[177610,"Joseph Thomson"],[177805,"Edward Russell"]],
    [3,14,"Gurdon Saltonstall",[177610,"Jonathan Lattimer"]],
    [4,16,"Gold Selleck Silliman",[177610,"Samuel Whiting"],[178000,"Jonathan Dimon",commandant],[178205,"Elijah Abel",lt]],
    [5,14,"Jedediah Elderkin",[177710,"Experience Storrs"]],
    [1,8,"Elizur Talcott",[177611,"Thomas Belding"],[178001,"Howell Woodbridge"]],
    [2,8,"Andrew Ward Jr.",[177705,"William Worthington"]],
    [3,16,"Samuel Coit",[177610,"John Tyler"],[177705,"Oliver Smith"]],
    [4,12,"Charles Webb",[177705,"John Mead"],[178105,"John Davenport","Major commandant"]],
    [2,10,"James Wadsworth Jr.",[177610,"Thaddeus Cook"]],
    [5,11,"Ebenezer Williams",[177612,"William Danielson"],[177901,"Samuel McClellan"]],
    [5,10,"William Williams",[177612,"Jeremiah Mason"]],
    [4,13,"Benjamin Hinman",[177610,"Increase Mosely Jr."]],
    [6,15,"Joshua Porter",[178005,"Ebenezer Gay",lt],[178305,"John Sedgwick",commandant]],
    [6,14,"Isaac Lee Jr.",[177605,"Fisher Gay"],[177610,"Selah Hart"],[177905,"Noadiah Hooker"]],
    [4,10,"Joseph Platt Cook",[177802,"Nehemiah Beardsley"]],
    [6,15,"Oliver Wolcott",[177705,"Epaphras Sheldon"],[178001,"Andrew Adams"]],
    [6,12,"Jonathan Pettibone",[177610,"Jonathan Humphry"],[177905,"Noah Phelps"]],
    [1,11,"Erastus Wolcott",[177705,"Nathaniel Terry"]],
    [3,10,"Jedediah Huntington",[177705,"Samuel Abbott"],[178005,"Zabdiel Rogers"]],
    [5,10,"John Douglas",[177705,"Obadiah Johnson"]],
    [1,10,"Samuel Chapman"],
    [2,14,"Mathew Talcott",[177610,"Comfort Sage"]],
    [6,6,"Zebulon Butler",[177705,"Nathan Denison"]],
    [3,14,"Henry Champion",[177705,"Dyar Throop"],[178001,null],[178005,"Elias Worthington"]],
    [6,9,"Seth Smith"],
    [3,null,"Nathan Gallup"],
    [2,7,"Phineas Porter"]
  ];
  const horse = [null,
    [[1,2,6,7,10,23],"William Hart"],
    [[3,8,12,20,25],"William Hillhouse",[177610,"Elijah Hyde Jr."]],
    [[4,9,16],"Daniel Starr",[177705,"Jabez Hill"],[177905,"Ezra Starr"],[178310,"Benjamin Hikok"]],
    [[5,11,19,21,22],"Ebenezer Backus"],
    [[13,14,15,17,18],"Elisha Sheldon",[177612,"Thomas Bull"]]
  ];
  function commands(year, rank, first, changes) {
    const months = ["", "January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    return [[0, first], ...changes].filter(([date, name], i, list) =>
      name && date <= year * 100 + 12 && (!list[i+1] || list[i+1][0] >= year * 100))
      .map(([date, name, post]) => [post || rank, name + (Math.floor(date / 100) === year && date % 100 ? " (from " + months[date % 100] + ")" : "")]);
  }
  function connecticutHorse(n, year) {
    const [regiments, first, ...changes] = horse[n];
    return {
      summary: "Connecticut organized five light horse regiments in May 1776. The " + ordinal(n) + " drew its troops from " + regiments.length + " regiments of foot.",
      staff: commands(year, "Major", first, changes),
      count: regiments.length, countLabel: regiments.length + " troops", companies: regiments.map(r => ({
        title: "Troop from the " + ordinal(r) + " Foot", diagramStrength: year >= 1782 ? 40 : undefined
      })),
      roles: year >= 1782 ? {Captain: 1, Lieutenant: 1, Cornet: 1, Quartermaster: 1, Corporals: 4, Clerk: 1, Trumpeter: 1} : null,
      partialRoles: true,
      companyNote: year >= 1782 ? "The May 1782 law listed these posts for a 40-man cavalry company. Troop strengths could vary." : "The troop titles identify the original recruiting regiments. Individual troop strengths are unknown."
    };
  }

  // Tubbs, appendix A. Each change gives the date of the commission.
  const westmoreland = [
    ["Lower Wilkes-Barre","Stephen Fuller",[177610,"John Garret"],[177705,"Elisha Swift"],[177710,"James Bidlack Jr."]],
    ["Kingston","Nathaniel Landon",[177705,"William Hooker Smith"],[177710,"Dethic Hewit"],[177805,"Aholiab Buck"]],
    ["Plymouth","Samuel Ransom",[177705,"Asaph Whittlesey"]],
    ["Pittston","Solomon Strong",[177705,"Jeremiah Blanchard"]],
    ["Hanover","William McKarrican"],
    ["Upper Wilkes-Barre","Rezin Geer"],
    ["Exeter","Stephen Harding"],
    ["Lackaway","Eliab Farnham"],
    ["Up River","James Seacord",[177605,"Robert Carr"]],
    ["Huntington-Salem",null,[177805,"John Franklin"]]
  ];
  function connecticutFoot(n, year, detail) {
    const [brigade, estimate, first, ...changes] = foot[n === 27 && year >= 1782 ? 28 : n];
    const late = year >= 1782 && n !== 28;
    const unit = {
      summary: n >= 25 || n === 24 ? detail :
        "The " + ordinal(n) + " trained local militia companies and supplied men for field service. " +
        (year === 1776 ? "In December it joined the " : "It belonged to the ") + ordinal(brigade) + " Connecticut Militia Brigade.",
      staff: commands(year, n === 14 ? lt : "Colonel", first, changes),
      roles: {...companyOfficers, Sergeants: 4, ...(late ? {Corporals: 4, Drummer: 1, Fifer: 1} : {})},
      partialRoles: true,
      companyTitle: "Trainband leadership",
      companyNote: late ?
        "The May 1782 law assigned these posts to a 64-man infantry company. Companies of 32 or 24 men had fewer leaders." :
        "A trainband with at least 64 men qualified for these officers and sergeants. Smaller companies had fewer leaders.",
      note: late ? "Robertson records " + estimate + " companies for 1782–84. This figure covers several years and does not establish a count for " + year + "." : ""
    };
    if (n === 14) unit.note = (unit.note ? unit.note + " " : "") + "The list follows the lieutenant colonels. Charles Burrall took a state command in January 1776 and his later militia duties are uncertain.";
    if (n === 24 && year <= 1778) {
      unit.staff = year === 1776 ? field("Zebulon Butler", "Nathan Denison", "William Judd") : field("Nathan Denison", "George Dorrance", "John Garret");
      unit.count = 10;
      unit.companies = westmoreland.map(([town, original, ...changes]) => {
        const captain = changes.filter(([date]) => date <= year * 100 + 12).pop()?.[1] || original;
        return {title: town + " Company", captain, ...(!captain ? {officers: [["Lieutenant", "Frethias Wall"],["Ensign","John Franklin"]]} : {})};
      });
      unit.note = "The chart follows the latest commissions in Tubbs’s roster through " +
        ({1776:"October 1776", 1777:"October 1777", 1778:"May 1778, before the Battle of Wyoming on 3 July"}[year]) +
        ". Commissions identify officeholders without establishing who turned out for a particular alarm.";
      unit.sources = [["Charles Tubbs, The Wyoming Military Establishment, appendix A", "https://www.gutenberg.org/files/60361/old/60361-h/60361-h.htm"]];
    }
    return unit;
  }

  const massachusettsReturns = {
    "Jacob French": [38,51,5,555], "Josiah Whitney": [35,42,3,503], "Lemuel Robinson": [35,45,5,467],
    "John Robinson": [31,39,5,429], "John Douglass": [31,53,5,437],
    Howe: [25,39,5,252], McIntosh: [24,41,5,259], Mosely: [26,46,4,295],
    Brooks: [30,50,5,340], Symonds: [24,41,5,276], Carpenter: [18,26,4,130],
    Cogswell: [20,25,5,287], Holman: [22,29,4,306], Cary: [29,41,2,328], Smith: [13,36,5,311]
  };
  const massachusettsState = {Jacobs: [20,33,3,213], Mitchel: [18,37,4,205], Howe: [19,38,4,355], Hallett: [12,24,2,226]};
  const lincoln = {
    Howe: ["Ezekiel Howe","Middlesex"], McIntosh: ["William McIntosh","Suffolk"],
    Mosely: ["John Moseley","Hampshire"], Brooks: ["Eleazar Brooks","Middlesex"],
    Symonds: ["Benjamin Symonds","Berkshire"], Carpenter: ["Thomas Carpenter","Bristol"],
    Cogswell: ["Jonathan Cogswell Jr.","Essex"]
  };
  const fellows = {Holman: "Jonathan Holman", Cary: "Simeon Cary", Smith: "Jonathan Smith"};
  function massachusetts(year, name, detail) {
    if (year === 1780) {
      const leader = name.split(" · ")[1];
      return {
        summary: "The September 1780 return lists " + leader + "’s regiment in Jacobs’s brigade of Massachusetts state troops.",
        staff: [["Regimental command", leader]],
        note: returned(massachusettsState[leader]),
        companyNote: "The return gives regimental figures only. The militia training law applied to a different form of service."
      };
    }
    const key = name.split("’")[0];
    const leader = year === 1777 ? detail.replace(/^Colonel /, "").split(/ commanded| led/)[0] : lincoln[key]?.[0] || fellows[key] || key;
    const sources = [["Massachusetts militia act, sections 2–6", "https://firearmslaw.duke.edu/assets/1775%2C-ma%2C-acts-and-laws%2C-passed-by-the-great-and-general-court-or-assembly-of-the-colony-of-the-massachusetts-bay-in-new-england%2C--1%2C-7-%26-9.pdf#page=2"]];
    if (lincoln[key]) sources.push(["Lincoln’s division in the fall of 1776", "https://www.reardonhistory.com/post/order-of-battle-lincoln-s-division-fall-1776"]);
    if (fellows[key]) sources.push(["Henry P. Johnston, The Campaign of 1776 around New York and Brooklyn", "https://www.gutenberg.org/files/21990/21990-h/21990-h.htm"]);
    return {
      summary: lincoln[key] ? detail + " " + leader + " commanded militia from " + lincoln[key][1] + " County." : detail,
      staff: [["Colonel", leader], ["Militia law", "A lieutenant colonel, two majors and an adjutant for each home regiment"]],
      roles: {Captain: 1, Lieutenants: 2, Clerk: 1, Sergeants: 4, Corporals: 4, Drummer: 1, Fifer: 1, Privates: 68},
      companyTitle: "Massachusetts training company",
      companyNote: "The militia act aimed for 68 privates per training company, excluding the alarm list. Field officers set the number of companies. Campaign detachments could differ considerably.",
      note: year === 1776 ? returned(massachusettsReturns[key]) : "The model illustrates the 1776 militia act. The campaign order of battle does not give company strengths.",
      sources
    };
  }

  const rhodeIslandProceedings = ["Rhode Island records, vol. 8, pp. 345–349, 355–356, 511–512 and 545–554", "https://archive.org/details/recordsofcolonyo08rhod"];
  function rhodeIsland(n, year) {
    if (year < 1778) return {
      summary: "The " + (year === 1776 ? "October 1776" : "26 July 1777") + " order of battle lists the 2nd Rhode Island Militia in Nixon’s brigade.",
      note: year === 1776 ? returned([31,68,3,338]) : "The July order of battle gives no separate company return for this regiment.",
      companyNote: "Rhode Island’s towns raised companies for county regiments. The field listing gives no county, so it cannot identify a particular set of town companies.",
      sources: [["Rhode Island militia organization, 1774–83", "https://allthingsliberty.com/2016/01/the-organization-of-the-rhode-island-militia-1774-1783/"]]
    };
    // Match commanders in the indexed field return. The Assembly used the opposite numbering.
    const topham = n === 1;
    const colonel = topham ? "John Topham" : "Archibald Crary";
    const numbering = "The Assembly called Crary’s battalion the 1st and Topham’s the 2nd. This index follows the opposite numbering in Nafziger’s return.";
    if (year === 1778) return {
      summary: "Rhode Island authorized two infantry battalions of 600 officers and men each for state service. " + numbering,
      strength: "600 authorized",
      staff: topham ?
        [...field(colonel, "Nathaniel Hawkins", "Samuel Phillips"), ["Quartermaster","James Bliven"]] :
        [...field(colonel, "James Williams", "Christopher Manchester"), ["Adjutant","Daniel Singer Dexter"], ["Quartermaster","Abraham Andrews"]],
      count: 8, partialRoles: true, roles: companyOfficers,
      companies: topham ?
        ["Samuel Phillips", "Christopher Dyer", "Benjamin Hoppin", "Benjamin West", "Peleg Hoxsie", "Philip Traffan", "William Whipple", "Joshua Babcock II"] :
        ["Christopher Manchester", "Caleb Carr", "Benajah Whipple", "John Carr", "Reuben Ballou", "James Parker", "Thomas Allin", "Abimelech Riggs"],
      companyNote: "The December 1777 act and elections supply the company posts and original captains. In February 1778 the Assembly promoted " +
        (topham ? "Phillips and named Alexander Thomas as a captain." : "Manchester and elected captains Nathan Olney, Philip Morse, William Lawless and Abraham Tourtellott."),
      note: "The field officers reflect the February 1778 changes. " + returned(topham ? [11,35,3,272] : [13,42,4,238]).replace("The return","The December return"),
      sources: [rhodeIslandProceedings]
    };
    const [captLt, lieutenant, majorLt, ...captains] = topham ?
      ["Joseph Springer","James Miller","Barber Peckham","Benjamin Hoppin","Christopher Dyer","Benjamin West","Alexander Thomas","Philip Traffan","John Handy"] :
      ["William Lawless","Philip Palmer","Daniel Sheldon","John Carr","Caleb Carr","Thomas Allen","James Parker","Nathan Olney","Abraham Tourtellot"];
    return {
      summary: "The February 1779 elections identify three field officers’ companies and six captains’ companies. " + numbering,
      staff: topham ?
        [...field(colonel, "James Williams", "Samuel Phillips"), ["Surgeon","Stephen Wigneron"]] :
        [...field(colonel, "Nathaniel Hawkins", "Christopher Manchester"), ["Surgeon","Samuel Montgomery"]],
      count: 9, partialRoles: true,
      companies: [
        {title:"Colonel’s Company", officers:[["Captain lieutenant", captLt]], roles:{"Captain lieutenant":1}},
        {title:"Lieutenant Colonel’s Company", officers:[["Lieutenant", lieutenant]], roles:{Lieutenant:1}},
        {title:"Major’s Company", officers:[["Lieutenant", majorLt]], roles:{Lieutenant:1}},
        ...captains
      ],
      companyNote: "The chart shows the February appointments. The Assembly listed additional lieutenants and ensigns without assigning them to individual captains.",
      note: returned(topham ? [12,21,1,41] : [8,23,0,57]).replace("The return","The May return") +
        " In May the Assembly accepted Crary’s resignation and ordered the two battalions to combine under Topham in nine companies totaling 930 men.",
      sources: [rhodeIslandProceedings]
    };
  }

  const nhRolls = ["New Hampshire State Papers, vol. 15, Revolutionary War rolls for 1777–80", "https://archive.org/details/provincialstatepv15newh"];
  const bennington = {
    Hobart: [
      [...field("David Hobart", "Charles Johnson", "William Hayward"), ["Adjutant", "Jonathan Robins"],
       ["Quartermaster", "Davenport Phelps"], ["Surgeon", "Solomon Chase"], ["Chaplain", "Augustine Hibbard"]],
      ["Abel Walker", "Christopher Webber", "Edmund Elliot", "Jeremiah Post", "Joshua Hendee"]
    ],
    Stickney: [
      [["Colonel", "Thomas Stickney"]],
      ["Ebenezer Webster","Stephen Dearborn","Chase Taylor","Samuel McConnell","Benjamin Sias","Joshua Bayley","Porter Kimball","Peter Clark","Jeremiah Gilman","Nathaniel Wilson"]
    ],
    Nichols: [
      [["Colonel","Moses Nichols"], [lt,"William Gregg"], ["First major","Timothy Ellis"], ["Second major","Asa Brigham"],
       ["Adjutant","Robert Smith"], ["Quartermaster","Thaddeus Fitch"]],
      ["Daniel Runnel","Samuel Wright","James Ford","John Goss","John Bradford","Salmon Stone","Stephen Parker","Kimball Carleton","Elisha Mack","Jesse Wilson"]
    ]
  };
  function newHampshire(n, year, name) {
    if (year === 1776) {
      const strength = {13:[20,12,3,110],14:[5,8,1,24],15:[16,12,3,64],17:[21,19,0,54]};
      return {
        summary: "The " + ordinal(n) + " joined the Northern Department after the fighting on Lake Champlain in October 1776.",
        staff: n === 13 ? [["Colonel","Jonathan Chase"]] : [],
        note: returned(strength[n]),
        companyNote: n === 13 ? "Chase’s papers include a list dated 18 November 1776 relating to the regiment’s march to Ticonderoga." :
          "The return identifies the regiment by number and gives no company breakdown.",
        sources: n === 13 ? [["University of Michigan, Jonathan Chase papers", "https://clements.umich.edu/jonathan-chase-papers-transcriptions-and-new-volunteer-opportunity/"]] : []
      };
    }
    if (year === 1778) return {
      summary: "New Hampshire raised Stephen Peabody’s regiment for the defense of Rhode Island. The legislature initially called for four companies in January and voted to add another 100 men in February.",
      staff: [[lt,"Stephen Peabody"],["Adjutant","Silvanus Reed"],["Quartermaster","James Taylor"],["Surgeon","John Young"]],
      companies: ["Daniel Reynolds","Peter Drowne","Simon Marston","Ezekiel Worthen","Samuel Dearborn","Ezekiel Gile"],
      count: 6, partialRoles: true, roles: {Captain: 1},
      companyNote: "The state papers print six company rolls for this service. The rolls cover different periods of enlistment.",
      note: returned([15,30,5,196]).replace("The return","The December return") + " The men were discharged on 30 December 1778.",
      sources: [nhRolls, ["Rhode Island Historical Society, Peabody’s orderly book", "https://www.rihs.org/rihs-revolutionary-war-military-papers/orderly-book-2/"]]
    };
    const key = name.split("’")[0];
    if (key === "Gregg") return {
      summary: "The Army’s Bennington order of battle lists William Gregg’s command separately on 16 August 1777.",
      staff: [[lt,"William Gregg"]],
      note: "The Army account calls Gregg a colonel. The contemporary pay roll places him as lieutenant colonel on Moses Nichols’s staff.",
      companyNote: "New Hampshire’s Bennington rolls group the companies under Nichols, Hobart and Stickney. They give no separate company list for Gregg.",
      sources: [nhRolls]
    };
    const [staff, companies] = bennington[key];
    return {
      summary: staff[0][1] + " commanded one of three regiments in John Stark’s New Hampshire brigade at Bennington on 16 August 1777.",
      staff, companies, count: companies.length, partialRoles: true, roles: {Captain: 1},
      companyNote: "The Bennington campaign rolls identify these companies by their captains. Enlistment dates and strengths varied across the brigade.",
      note: key === "Nichols" ? "The staff roll lists William Gregg as lieutenant colonel. The Army’s order of battle also lists his command separately." :
        "The list follows the order of the company pay rolls in New Hampshire’s state papers.",
      sources: [nhRolls]
    };
  }
  function vermont() {
    return {
      summary: "Samuel Herrick’s Vermont Rangers fought at Bennington on 16 August 1777. Silas Walbridge recalled enlisting for six months in July.",
      staff: [["Colonel","Samuel Herrick"],["Major","Wait"]],
      count: 4, partialRoles: true, roles: {Captain: 1},
      companies: ["Ebenezer Allen", {captain:"John Warner", officers:[["Lieutenant","Enoch Eastman"]], roles:{Captain:1, Lieutenant:1}}, "Parmelee Allen", "Goodenow"],
      note: "The Army order of battle groups Herrick’s men with the militia. Walbridge described them as Vermont state troops known as Rangers.",
      companyNote: "Walbridge named all four captains and his own lieutenant in testimony for Erastus Hatheway’s pension. He gave only Goodenow’s surname.",
      sources: [
        ["Bennington Battlefield, Silas Walbridge’s testimony", "https://parks.ny.gov/documents/historic-sites/BenningtonBattlefieldAmericanSources2of5.pdf#page=21"],
        ["Vermont Revolutionary War rolls, Warner and Allen", "https://belnapfamily.org/Goodrich_Vermont_Rolls_of_the_Soldiers_in_the_Revolutionary_War.pdf#page=73"]
      ]
    };
  }

  window.warRosters.add((code, year, row, unit) => {
    const [, , name, service, detail] = row;
    if (year < 1776 || year > 1783 || !["State troops", "Militia"].includes(service)) return;
    const n = parseInt(name, 10);
    let data;
    if (code === "CT") {
      data = service === "State troops" ? connecticutState(n, year) :
        name.endsWith("Light Horse") ? connecticutHorse(n, year) : connecticutFoot(n, year, detail);
    } else if (code === "MA") data = massachusetts(year, name, detail);
    else if (code === "NH") data = newHampshire(n, year, name);
    else if (code === "RI") data = rhodeIsland(n, year);
    else if (code === "VT") data = vermont();
    else return;
    Object.assign(unit, {count:null, companies:[], roles:null, staff:[], sources:[]}, data);
  });
})();
