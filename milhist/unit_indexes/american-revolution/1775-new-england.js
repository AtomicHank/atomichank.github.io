// The rolls identify officers across 1775. Strengths below are establishments.
(() => {
  const wright = ["Robert K. Wright Jr., The Continental Army, table 1", "https://webdoc.sub.gwdg.de/ebook/p/2005/CMH_2/www.army.mil/cmh-pg/books/revwar/contarmy/ca-01.htm#table1"];
  const ctNames = ["first", "second", "third", "fourth", "fifth", "sixth", "seventh", "eighth"];
  const ctRanks = {
    L: "Lieutenant", F: "First lieutenant", S: "Second lieutenant", E: "Ensign",
    CL: "Captain-lieutenant", C: "Also listed as captain"
  };

  function connecticut(n, summary, staff, companies) {
    const privates = n < 7 ? 90 : 65;
    const fieldCompanies = n < 4 ? 4 : 3;
    return {
      summary,
      count: 10,
      strength: (privates * 10) + " privates authorized",
      note: "The roll includes changes of officers during 1775. Field officers also held company commands. The company lists omit appointments that the record marks as unserved.",
      companyNote: "The establishment allowed two lieutenant posts and an ensign. In a field officer’s company the commander also held the captain’s post. A captain-lieutenant could fill a lieutenant’s place.",
      staff,
      companies: companies.map(([captain, officers, note], i) => ({
        captain,
        officers: officers.map(([rank, name]) => [ctRanks[rank], name]),
        ...(note && {note}),
        roles: {
          [i < fieldCompanies ? "Field officer in command" : "Captain"]: 1,
          Lieutenants: 2, Ensign: 1, Sergeants: 4, Corporals: 4, Drummer: 1, Fifer: 1, Privates: privates
        }
      })),
      sources: [
        ["Record of Connecticut Men, 1775 · " + ctNames[n - 1] + " regiment", "https://www.americanwars.org/ct-american-revolution/connecticut-continental-troops-" + ctNames[n - 1] + "-regiment-" + (n === 6 ? "1776" : "1775") + ".htm"],
        ["Connecticut’s 1775 regiments and service", "https://www.americanwars.org/ct-american-revolution/connecticut-regiments-1775.htm"],
        wright
      ]
    };
  }

  window.rosters1775.CT = {
    "1st Connecticut Regiment": connecticut(1,
      "David Wooster’s regiment drew men from New Haven and Litchfield counties. Most served in the northern campaign, while two companies joined the army outside Boston.",
      [
        ["Colonel", "David Wooster"],
        ["Lieutenant colonel", "Andrew Ward, Jr."],
        ["First major", "Jabez Thompson"],
        ["Second major", "David Welch"],
        ["Chaplain", "Benjamin Trumbull"],
        ["Surgeon", "Jared Potter"],
        ["Surgeon’s mate", "Levi Ives"],
        ["Surgeon’s mate", "Isaac Chalker"]
      ],
      [
        ["David Wooster", [["C", "Samuel Wilmot"], ["L", "Amos Shepard"], ["E", "Jeremiah Parmelee"]]],
        ["Andrew Ward, Jr.", [["F", "Stephen Hall"], ["S", "Jehiel Meigs, Jr."], ["E", "Ebenezer Fowler, Jr."]]],
        ["Jabez Thompson", [["F", "Bradford Steel"], ["S", "Nathan Pierson"], ["E", "Samuel Osborn"]], "Bradford Steel led the detachment at Boston."],
        ["David Welch", [["F", "Bezaleel Bebee"], ["S", "Aaron Foot"], ["E", "Thomas Catlin"]]],
        ["Caleb Trowbridge", [["F", "Jesse Curtiss"], ["S", "Nathaniel Edwards"], ["E", "Elias Stillwell"]], "Benedict Arnold received an appointment but did not serve with this company."],
        ["William Douglas", [["F", "Samuel Blackman, Jr."], ["S", "Jared Robertson"], ["E", "Ebenezer Truesdel"]]],
        ["Isaac Cook, Jr.", [["F", "John Hough"], ["S", "Thomas Shepard"], ["E", "James Peck"]]],
        ["Phineas Porter", [["F", "Stephen Mathews"], ["S", "Isaac Brownson, Jr."], ["E", "David Smith"]]],
        ["James Arnold", [["F", "James Blakesley"], ["S", "Nathaniel Bunnell"], ["E", "Edward Tiley"]]],
        ["Samuel Peck, Jr.", [["F", "John Fowler, Jr."], ["S", "Israel Terrell"], ["E", "Daniel Doolittle"]]]
      ]
    ),
    "2nd Connecticut Regiment": connecticut(2,
      "Joseph Spencer raised ten companies in Hartford County for the siege of Boston. Samuel Wyllys became colonel on 1 July.",
      [
        ["Colonel", "Joseph Spencer"],
        ["Lieutenant colonel, then colonel", "Samuel Wyllys"],
        ["First major, then lieutenant colonel", "Roger Enos"],
        ["Second major", "Return Jonathan Meigs"],
        ["Adjutant", "John Trumbull"],
        ["Adjutant", "Charles Whiting"],
        ["Quartermaster", "Warren Huntley"],
        ["Chaplain", "Benjamin Boardman"],
        ["Surgeon", "William Jepson"],
        ["Surgeon’s mate", "Daniel Southmayd"],
        ["Surgeon’s mate", "John Richards Watrous"],
        ["Sergeant major", "Bezaleel Ackley"],
        ["Drum major", "William Cox"]
      ],
      [
        ["Joseph Spencer", [["CL", "John Willey"], ["S", "Daniel Cone"], ["E", "Joseph Dickinson"]]],
        ["Samuel Wyllys", [["C", "Ezekiel Scott"], ["L", "Samuel Cooper"], ["E", "Marcus Cole"]]],
        ["Roger Enos", [["C", "Elijah Robinson"], ["S", "Silas Blodget"], ["E", "David Tuttle"], ["E", "Josiah Converse"]]],
        ["Return Jonathan Meigs", [["C", "Ebenezer Sumner"], ["L", "Abijah Savage"], ["E", "Robert Warner"]]],
        ["Solomon Willes", [["F", "Jonathan Parker"], ["S", "Samuel Felt"], ["E", "Noah Chapin"]]],
        ["Noadiah Hooker", [["L", "Peter Curtis"], ["L", "Joseph Byington"], ["E", "Amos Wadsworth"]]],
        ["Abel Pettibone", [["L", "Amasa Mills"], ["L", "Nathaniel Humphrey"], ["E", "Jonathan Pettibone"]]],
        ["Levi Wells", [["L", "James Ransom"], ["L", "Henry Champion"], ["E", "Samuel Palmer"], ["E", "Warren Huntley"]]],
        ["John Chester", [["L", "Samuel B. Webb"], ["L", "Ebenezer Huntington"], ["L", "Stephen Goodrich"], ["E", "Charles Butler"]], "John Chester and Samuel B. Webb served at Bunker Hill."],
        ["Oliver Hanchett", [["L", "Samuel Wright"], ["L", "Consider Williston"], ["E", "Eliph. King"]]]
      ]
    ),
    "3rd Connecticut Regiment": connecticut(3,
      "Israel Putnam’s regiment drew nine companies from Windham County and one from New London County. A detachment fought at Bunker Hill.",
      [
        ["Colonel", "Israel Putnam"],
        ["Lieutenant colonel", "Experience Storrs"],
        ["First major, then lieutenant colonel", "John Durkee"],
        ["Second major", "Obadiah Johnson"],
        ["Chaplain", "Abiel Leonard"],
        ["Surgeon", "John Spaulding"],
        ["Surgeon’s mate", "Penuel Cheeney"],
        ["Surgeon’s mate", "Elijah Adams"],
        ["Sergeant major", "Watrous Clark"]
      ],
      [
        ["Israel Putnam", [["F", "Jedediah Waterman"], ["S", "Thomas Grosvenor"], ["E", "James Sprague"]]],
        ["Experience Storrs", [["L", "James Dana"], ["L", "Ebenezer Gray"], ["E", "Isaac Farewell"]]],
        ["John Durkee", [["F", "Joshua Huntington"], ["S", "Lemuel Bingham"], ["E", "Beriah Bill"]]],
        ["Obadiah Johnson", [["F", "Ephraim Lyon"], ["S", "Wills Clift"], ["E", "Abner Robinson"]]],
        ["Thomas Knowlton", [["L", "John Keyes"], ["L", "Daniel Allen"], ["E", "Squire Hill"]]],
        ["James Clark", [["L", "Daniel Tilden"], ["L", "Andrew Fitch"], ["E", "Thomas Bill"]]],
        ["Ephraim Manning", [["L", "William Lyon"], ["L", "Asa Morris"], ["E", "William Frissell"]]],
        ["Joseph Elliot", [["F", "Benoni Cutler"], ["S", "David Perry"], ["E", "Elihu Lawrence"]]],
        ["Ebenezer Moseley", [["F", "Stephen Brown"], ["S", "Melatiah Bingham"], ["E", "Nathaniel Wales"]]],
        ["Israel Putnam, Jr.", [["F", "Samuel Robinson, Jr."], ["S", "Amos Avery"], ["E", "Caleb Stanley, Jr."]]]
      ]
    ),
    "4th Connecticut Regiment": connecticut(4,
      "Benjamin Hinman raised this regiment in Litchfield and Hartford counties. Most went north to Ticonderoga, while two companies served near Boston.",
      [
        ["Colonel", "Benjamin Hinman"],
        ["Lieutenant colonel", "George Pitkin"],
        ["Major", "Samuel Elmore"],
        ["Adjutant", "Aaron Olmsted"],
        ["Chaplain", "Cotton Mather Smith"],
        ["Surgeon", "Lemuel Wheeler"],
        ["Surgeon’s mate", "Daniel Sheldon"],
        ["Surgeon’s mate", "Abel Catlin"]
      ],
      [
        ["Benjamin Hinman", [["F", "David Hinman"], ["S", "Benjamin Hungerford"], ["E", "Ashael Hurd"]]],
        ["George Pitkin", [["C", "Ozias Bissell"], ["L", "David Johnson"], ["L", "Silvanus Martin"], ["E", "Daniel Call"]], "Ozias Bissell became captain on 1 September."],
        ["Samuel Elmore", [["F", "Amos Chappel"], ["S", "Oliver Parmely"], ["E", "Moses Shepard"]]],
        ["Nathaniel Buell", [["F", "Timothy Holcomb"], ["S", "Luther Stoddard"], ["E", "Nathan Dawsey"]]],
        ["Shubael Griswold", [["F", "Benjamin Mills"], ["S", "Aaron Austin, Jr."], ["E", "Daniel Grant"]]],
        ["Josiah Starr", [["F", "Asaph Hall"], ["S", "Paul Yates"], ["E", "Asahel Hodge"]]],
        ["Eleazer Curtiss, Jr.", [["F", "Jeirah Swift"], ["S", "Morgan Noble"], ["E", "John Rockwell"]]],
        ["John Sedgwick", [["F", "Warham Gibbs"], ["S", "James Thomson"], ["E", "Mathew Patterson"]]],
        ["John Watson, Jr.", [["F", "Theodore Woodbridge"], ["S", "Titus Watson"], ["E", "Jehiel Hull"]]],
        ["Hezekiah Parsons", [["L", "Hezekiah Holdridge"], ["L", "John Skinner"], ["E", "Edward Payne"]]]
      ]
    ),
    "5th Connecticut Regiment": connecticut(5,
      "David Waterbury’s Fairfield County regiment served first at New York and later took part in the siege of St. Johns in Canada.",
      [
        ["Colonel", "David Waterbury"],
        ["Lieutenant colonel", "Samuel Whiting"],
        ["Major", "Thomas Hobby"],
        ["Adjutant", "Charles Webb, Jr."],
        ["Adjutant", "John Mills"],
        ["Quartermaster", "Simeon Seleck"],
        ["Quartermaster", "John Mills"],
        ["Quartermaster", "Thomas Couch"],
        ["Chaplain", "Samuel Wood"],
        ["Surgeon", "John Wood"],
        ["Surgeon’s mate", "Samuel Whiting"],
        ["Surgeon’s mate", "Asel Fitch"]
      ],
      [
        ["David Waterbury", [["CL", "Sylvanus Brown"], ["L", "Jonathan Whiting"], ["E", "Samuel Hait"]]],
        ["Samuel Whiting", [["L", "Elijah Beach"], ["L", "Robert Walker"], ["E", "Judson Whiting"]]],
        ["Thomas Hobby", [["L", "Bezaleel Brown"], ["L", "Samuel Lockwood"], ["E", "John Waterbury"]]],
        ["David Dimon", [["L", "Peter Hendrick"], ["L", "Wakeman Burr"], ["E", "Josiah Lacey"]]],
        ["Matthew Mead", [["L", "Levi Taylor"], ["L", "William Seymour"], ["E", "James Betts"]]],
        ["Noble Benedict", [["L", "James Clark"], ["L", "Ezra Stephens"], ["E", "Daniel Heacock"]]],
        ["Ichabod Doolittle", [["L", "Albert Chapman"], ["L", "Thaddeus Rockwell"], ["E", "Ebenezer Banks"]]],
        ["Joseph Smith", [["L", "Jabez Botsford"], ["L", "Nathaniel Blackman"], ["E", "Ashbel Ruggles"]]],
        ["Nehemiah Beardsley", [["L", "Samuel Keeler"], ["L", "Zephaniah Briggs"], ["E", "Jacob Selleck"]]],
        ["Zalmon Read", [["L", "Ezekiel Sanford"], ["L", "David Peet"], ["E", "Benjamin Nichols"]]]
      ]
    ),
    "6th Connecticut Regiment": connecticut(6,
      "Samuel Holden Parsons led the regiment from southeastern Connecticut to the Boston lines. Edward Mott’s company served in the northern campaign.",
      [
        ["Colonel", "Samuel Holden Parsons"],
        ["Lieutenant colonel", "John Tyler"],
        ["Major", "Samuel Prentice"],
        ["Adjutant", "James Day"],
        ["Quartermaster", "William Richards"],
        ["Chaplain", "Stephen Johnson"],
        ["Surgeon", "Simeon Wolcott"],
        ["Surgeon’s mate", "Thomas Fosdick"],
        ["Surgeon’s mate", "Josiah Hart"],
        ["Surgeon’s mate", "Benjamin Ellis"]
      ],
      [
        ["Samuel Holden Parsons", [["C", "David Fithian Sill"], ["L", "Christopher Ely"], ["L", "Elisha Wade"]]],
        ["John Tyler", [["C", "Elnathan Rosseter"], ["S", "Ebenezer Brewster"], ["L", "Nathaniel Hall"]]],
        ["Samuel Prentice", [["C", "James Eldridge"], ["L", "Richard Hewit"], ["L", "Oliver Babcock"]]],
        ["William Coit", [["F", "Jedediah Hide"], ["S", "James Day"], ["E", "William Adams, Jr."]], "William Coit fought at Bunker Hill."],
        ["James Chapman", [["L", "Christopher Darrow"], ["L", "John Raymond"], ["E", "George Lattimer"]]],
        ["Waterman Clift", [["F", "William Edmond"], ["S", "John McGregier"], ["E", "Nathaniel Morgan"]]],
        ["Edward Mott", [["L", "Benjamin Throop"], ["L", "Jeremiah Halsey"], ["E", "Solomon Story"]], "This company served in the campaign in Canada."],
        ["Samuel Gale", [["L", "Josiah Baldwin"], ["L", "Elisha Lee"], ["E", "David Nevins"]]],
        ["John Ely", [["L", "Abraham Waterhouse"], ["L", "Martin Kirtland"], ["E", "Dan. Platt"]]],
        ["Abel Spicer", [["L", "Isaac Gallup"], ["L", "Samuel Williams"], ["E", "William Latham"]]]
      ]
    ),
    "7th Connecticut Regiment": connecticut(7,
      "Charles Webb raised ten companies in July. After guarding the Connecticut shore, the regiment joined Sullivan’s brigade at Winter Hill.",
      [
        ["Colonel", "Charles Webb"],
        ["Lieutenant colonel", "Street Hall"],
        ["Major", "Jonathan Lattimer"],
        ["Adjutant", "Charles Webb, Jr."],
        ["Quartermaster", "John Elderkin"],
        ["Chaplain", "Samuel Bird"],
        ["Surgeon", "Francis Forgue"],
        ["Surgeon’s mate", "Ebenezer Beardslee"],
        ["Surgeon’s mate", "Isaac Swift"]
      ],
      [
        ["Charles Webb", [["C", "Ebenezer Hill"], ["L", "Stephen Betts"], ["E", "Silvanus Mead"]]],
        ["Street Hall", [["CL", "William Hull"], ["L", "Stephen Potter"], ["L", "Titus Moss"]], "William Hull became captain on 9 October."],
        ["Jonathan Lattimer", [["C", "Nathan Hale"], ["L", "John Belcher"], ["L", "Joseph Hilliard"], ["E", "Alpheus Chapman"]], "Nathan Hale became captain on 1 September."],
        ["Joseph Hait", [["L", "Joseph A. Wright"], ["L", "Gamaliel Northrop"], ["E", "John Odell"]]],
        ["Nathaniel Tuttle", [["L", "Eli Catlin"], ["L", "Lemuel Gibbs"], ["E", "Samuel Hurlburt"]]],
        ["Edward Shipman", [["F", "Aaron Stevens"], ["S", "Daniel Byington"], ["E", "John Shumway"]]],
        ["Isaac Bostwick", [["L", "Jesse Kimball"], ["L", "Peter Mills"], ["E", "Daniel Brinsmade"]]],
        ["William G. Hubbell", [["F", "John Trowbridge"], ["S", "Jesse Cook"], ["E", "David Lillye"]]],
        ["Peter Perritt", [["F", "John Yates"], ["S", "Henry Farmer"], ["E", "Charles Pond"]]],
        ["Eli Leavenworth", [["L", "William Rosseter"], ["L", "Peter Johnson"], ["E", "Robert Lewis"]]]
      ]
    ),
    "8th Connecticut Regiment": connecticut(8,
      "Jedediah Huntington’s regiment formed on 6 July in Hartford, Windham and New London counties. It joined Spencer’s brigade outside Boston in August.",
      [
        ["Colonel", "Jedediah Huntington"],
        ["Lieutenant colonel", "John Douglass"],
        ["Major", "Joel Clark"],
        ["Adjutant", "Phineas Lyman Tracy"],
        ["Adjutant", "Andrew Hillyer"],
        ["Quartermaster", "Thomas Fanning"],
        ["Chaplain", "John Ellis"],
        ["Surgeon", "Phillip Turner"],
        ["Surgeon’s mate", "Albigence Waldo"],
        ["Surgeon’s mate", "Silas Holmes"],
        ["Sergeant major", "Thomas Hayden"]
      ],
      [
        ["Jedediah Huntington", [["C", "Asa Kingsbury"], ["C", "Jonathan Brewster"], ["L", "Phineas L. Tracy"], ["E", "Ebenezer Perkins"]], "Jonathan Brewster became captain on 5 September."],
        ["John Douglass", [["L", "Elizur Hubbard"], ["L", "Moses Campbell"], ["E", "Nathaniel Bingham"]]],
        ["Joel Clark", [["F", "Abiel Pease"], ["S", "Epaphras Andrus"], ["E", "Abraham Wright"]]],
        ["Elihu Humphrey", [["F", "Eben. Fitch"], ["S", "Andrew Hillyer"], ["E", "Samuel Stoughton"]]],
        ["Charles Ellsworth", [["L", "Moses Hall"], ["L", "Samuel Bancroft"], ["E", "Barzillai Markham"]]],
        ["Abijah Rowlee", [["L", "Zebediah Farnham"], ["L", "Jonathan Gillett"], ["E", "Joseph Carver"]]],
        ["Daniel Lyon", [["F", "Elijah Sharp"], ["S", "Joseph Burgess"], ["E", "John Sumner"]]],
        ["Joseph Jewett", [["F", "Jabez Fitch, Jr."], ["S", "Nathaniel Gove"], ["E", "Elisha Leffingwell"]]],
        ["Abraham Filer", [["F", "Timothy Percival"], ["S", "Solomon Orcutt"], ["E", "Aaron Hale"]]],
        ["John Ripley", [["F", "Thomas Tyrrell"], ["S", "Joel Chamberlain"], ["E", "John Vaughan"]]]
      ]
    ),
    "1st Connecticut Militia": militia("Samuel Wyllys", "Hartford, Windsor and Suffield"),
    "2nd Connecticut Militia": militia("Leverett Hubbard", "New Haven, Branford, Milford and Derby", "Jonathan Fitch succeeded Hubbard in October.", "Jonathan Fitch"),
    "3rd Connecticut Militia": militia("Gurdon Saltonstall", "New London and Lyme"),
    "4th Connecticut Militia": militia("John Read", "Fairfield, Stratford and Redding", "Gold Selleck Silliman took command in May.", "Gold Selleck Silliman"),
    "5th Connecticut Militia": militia("Eliphalet Dyer", "Windham, Mansfield, Coventry and Ashford", "Jedediah Elderkin took command in March.", "Jedediah Elderkin"),
    "6th Connecticut Militia": militia("Elizur Talcott", "Wethersfield, Glastonbury, Middletown and Chatham", "In May the Middletown and Chatham companies formed the 23rd Regiment."),
    "7th Connecticut Militia": militia("Aaron Eliot", "Guilford, Killingworth, Saybrook and Haddam", "Andrew Ward Jr. took command in March.", "Andrew Ward Jr."),
    "8th Connecticut Militia": militia("Samuel Coit", "Preston, Groton and Stonington"),
    "9th Connecticut Militia": militia("Thomas Fitch", "Greenwich, Stamford and Norwalk", "Charles Webb took command in March.", "Charles Webb"),
    "10th Connecticut Militia": militia("James Wadsworth Jr.", "Wallingford, Waterbury and Durham"),
    "11th Connecticut Militia": militia("Ebenezer Williams", "Woodstock, Pomfret and northern Killingly"),
    "12th Connecticut Militia": militia("Joseph Spencer", "Colchester, Hebron, Lebanon and East Haddam", "Spencer left the command in April. William Williams took over in May.", "William Williams"),
    "13th Connecticut Militia": militia("Benjamin Hinman", "Kent, New Milford and Woodbury"),
    "14th Connecticut Militia": {
      ...militia("Charles Burrall", "Salisbury, Canaan, Norfolk, Cornwall and Sharon"),
      staff: [["Colonel", "Charles Burrall"], ["Lieutenant colonel", "Joshua Porter"]]
    },
    "15th Connecticut Militia": militia("John Strong", "Farmington and Harwinton", "Isaac Lee Jr. took command in March.", "Isaac Lee Jr."),
    "16th Connecticut Militia": militia("Joseph Platt Cook", "Danbury, New Fairfield, Newtown and Ridgefield"),
    "17th Connecticut Militia": militia("Oliver Wolcott", "Litchfield, Goshen, Torrington and Winchester", "The assembly formed the regiment in May 1774 from parts of the 1st and 13th."),
    "18th Connecticut Militia": militia("Jonathan Pettibone", "Simsbury, New Hartford, Barkhamsted, Colebrook and Hartland", "The assembly formed the regiment in May 1774 from parts of the 1st and 15th."),
    "19th Connecticut Militia": militia("Erastus Wolcott", "Enfield, East Windsor, East Hartford and Bolton", "The assembly separated the regiment from the 1st in October 1774."),
    "20th Connecticut Militia": militia("Jedediah Huntington", "Norwich", "The assembly separated the regiment from the 3rd in October 1774."),
    "21st Connecticut Militia": {
      ...militia("John Douglas", "Canterbury, Plainfield, Voluntown and southern Killingly", "The assembly separated these companies from the 11th in October 1774."),
      companies: [{title: "South Company of Killingly", note: "Robertson identifies this company separately on his map of the militia districts.", number: "", caption: "64-man example"}]
    },
    "22nd Connecticut Militia": militia("Samuel Chapman", "Stafford, Somers, Union, Tolland and Willington", "The assembly formed the regiment from parts of the 1st and 5th in October 1774."),
    "23rd Connecticut Militia": {
      ...militia("Mathew Talcott", "Middletown and Chatham", "The assembly separated these companies from the 6th in May 1775."),
      sources: [["The Middler, Middletown and Chatham militia, p. 12", "https://www.middletown1650.org/Middler416ForWeb.pdf#page=12"]]
    },
    "24th Connecticut Militia": {
      summary: "Connecticut organized the Westmoreland militia in Pennsylvania’s Wyoming Valley. The field officers received their commissions in May and the nine companies received theirs in October.",
      note: "The Huntington-Salem company first appears in 1776. The two independent companies that later entered Continental service had a separate organization.",
      count: 9,
      partialRoles: true,
      roles: {Captain: 1, Lieutenant: 1, Ensign: 1},
      staff: [["Colonel", "Zebulon Butler"], ["Lieutenant colonel", "Nathan Denison"], ["Major", "William Judd"]],
      companyNote: "The October commissions identify three officers in each company. They give no enlisted totals.",
      companies: [
        ["Lower Wilkes-Barre", "Stephen Fuller", "John Garret", "Charles Avery"],
        ["Kingston", "Nathaniel Landon", "George Dorrance", "Asahel Buck"],
        ["Plymouth", "Samuel Ransom", "Perrin Ross", "Asaph Whittlesey"],
        ["Pittston", "Solomon Strong", "Jonathan Parker", "Timothy Keyes"],
        ["Hanover", "William McKarrican", "Lazarus Stewart Jr.", "Silas Gore"],
        ["Upper Wilkes-Barre", "Rezin Geer", "Daniel Gore", "John Hagerman"],
        ["Exeter", "Stephen Harding", "Elisha Scovil", "John Jenkins Jr."],
        ["Lackaway", "Eliab Farnham", "John Shaw", "Elijah Winters"],
        ["Up River", "James Seacord", "John Depue", "Rudolph Fox"]
      ].map(([place, captain, lieutenant, ensign]) => ({
        title: place + " Company", captain,
        officers: [["Lieutenant", lieutenant], ["Ensign", ensign]]
      })),
      sources: [
        ["Charles Tubbs, The Wyoming Military Establishment, appendix A", "https://www.gutenberg.org/files/60361/60361-h/60361-h.htm"],
        ["U.S. Army, 109th Field Artillery Regiment lineage", "https://history.army.mil/Portals/143/LineageAndHonorsDocuments/FieldArtillery/109th%20Field%20Artillery%20Regiment.pdf?ver=M_6YShuCurqjNF7uOQv9GQ%3D%3D#page=1"]
      ]
    }
  };

  function militia(colonel, towns, change, successor) {
    return {
      summary: "Local militia companies drew men from " + towns + "." + (change ? " " + change : ""),
      count: null,
      exampleTitle: "64-man trainband · example",
      roles: {Captain: 1, Lieutenant: 1, Ensign: 1, Sergeants: 4, "Other members": 57},
      companyNote: "The trainband diagrams illustrate the minimum of 64 members for a local company with these seven leaders. Actual strength varied. A 32-man company could have a lieutenant and an ensign without a captain. Special companies and horse troops show only the officers named in the commissions.",
      staff: successor ? [["Colonel", colonel], ["Successor", successor]] : [["Colonel", colonel]],
      companies: [],
      sources: [["John K. Robertson, militia districts at the outbreak of war, map 3", "https://allthingsliberty.com/wp-content/uploads/2016/07/Map-3-full.jpg"]]
    };
  }

  // Connecticut General Assembly, selected 1775 commissions.
  // Each row gives the published company, session, captain, lieutenant, ensign
  // (cornet for mounted troops) and quartermaster. Blanks mean no name in that set.
  const appointments = {
    "1st": [
      ["1st Company", "May", null, null, "William Gove"],
      ["Windsor · 3rd Company", "March", "Noah Griswold", "David Marshall", "John Palmer Jr."],
      ["Suffield · 2nd Company", "May", "Zadock Granger", "Jonah King Jr.", "Nathaniel Remington"],
      ["Troop of Horse", "May", null, null, "Thomas Allyn"]
    ],
    "2nd": [
      ["1st Company", "October", "Robert Brown", "Abel Burrit", "Phineas Bradley Jr."],
      ["2nd Company", "May", "Samuel Treat", "Jehiel Bryan", "Nathan Clark"],
      ["5th Company", "March", null, "Israel Munson", "Peter Johnson"],
      ["7th Company", "October", "Josiah Bradley", "Israel Potter", "James Thomson Jr."],
      ["8th Company", "December", "Isaac Beecher", "Nathan Smith Jr."],
      ["9th Company", "May", null, null, "Isaac Blackslee"],
      ["10th Company", "October", "Titus Smith", "Barnabas Baldwin Jr.", "Samuel Newton"],
      ["13th Company", "May", "Ebenezer Buckingham", null, "Noah Candy"],
      ["14th Company", "May", "William Douglass"],
      ["16th Company", "May", "Ezra Sperry", "David Beecher", "Titus Peck"],
      ["17th Company", "May", "John Gilbert", "Joseph Mansfield", "Moses Gilbert"],
      ["Troop of Horse", "December", "Isaac Treat", "Enoch Woodruff", "Lemuel Hotchkiss", "Ebenezer Linsley"]
    ],
    "3rd": [
      ["Lyme · South Company", "March", null, null, "John Griswold"],
      ["Lyme · 3rd Company", "March", null, "Richard Ransom", "Daniel Lord"],
      ["Lyme · 6th Company", "April", null, null, "Jacob Tillotson"],
      ["New London · 1st Company", "March", null, null, "Ebenezer Douglass"],
      ["New London · 7th Company", "April", null, null, "John Viber Jr."]
    ],
    "4th": [
      ["3rd Company", "May", "Thadeus Bennitt", "Edward Burroughs", "Abijah Sterling"],
      ["7th Company", "October", null, null, "Ephraim Curtiss"],
      ["8th Company", "October", null, null, "George Burr"],
      ["10th Company", "October", "Zachariah Coe", null, "Ephraim Middlebrooks"],
      ["12th Company", "May", "John Sherwood", "Samuel Seeley", "Najah Bennett"],
      ["Greenfield Company", "March", null, "Ebenezer Burr", "Ebenezer Hill"]
    ],
    "5th": [
      ["1st Company", "October", "Hezekiah Bissell", "Nehemiah Tinker", "Eleazer Denison"],
      ["4th Company", "October", null, null, "Joseph Root"],
      ["6th Company", "October", null, null, "Daniel Dennison"],
      ["7th Company", "July", null, "Joseph Talcott", "Amaziah Rust"],
      ["9th Company", "October", "David Bolles"],
      ["11th Company", "October", "Simeon Smith", "Ebenezer Walker Jr.", "David Robbins Jr."]
    ],
    "6th": [
      ["1st Company", "December", null, "Elijah Wright", "Joseph Webb"],
      ["2nd Company", "May", "John Wetmore", "Elijah Blackman"],
      ["13th Company", "March", "Roger Riley", "Elisha Savage", "John Hart"],
      ["Troop of Horse", "May", "Charles Bulkley", "Eli Butler", null, "Edward Eells Jr."]
    ],
    "7th": [
      ["3rd Company", "March", "Eliakim Brainerd", "John Ventrus", "James Arnold"],
      ["4th Company", "March", "Samuel Gale", "William Morgan"],
      ["5th Company", "May", "Samuel Parmely", "Stephen Hall", "Thomas Power"],
      ["9th Company", "May", "Augustus Collins", "William Rosseter", "Daniel Chittenden"],
      ["10th Company", "March", "John Ely"],
      ["12th Company", "April", "Aaron Stevens", null, "Bezaleel Bristol"],
      ["14th Company", "October", "Samuel Hubbard", "William Wilcox", "Aaron Smith"]
    ],
    "8th": [
      ["Groton · 2nd Company", "May", null, null, "Joseph Lewiss"],
      ["Groton · 3rd Company", "December", "Hubbard Burrows", "Oliver Wells", "Nathan Crary Jr."],
      ["Preston · 4th Company", "May", "Jesse Starkweather", "Andrew Frink", "John Morgan"],
      ["Stonington · 1st Company", "October", "Peleg Noyes"],
      ["Stonington · 3rd Company", "May", null, null, "Jonathan Palmer"],
      ["Troop of Horse", "May", null, "Lemuel Lamb", "Elisha Dennison", "Thomas Prentice Gallop"]
    ],
    "9th": [
      ["1st Company", "October", "Silvanus Brown", "Jesse Bell", "Benjamin Belding"],
      ["2nd Company", "December", "Jabez Gregory", "James Betts"],
      ["5th Company", "October", "Nathaniel Webb Jr.", "Silvanus Knap", "Ebenezer Weed 3rd"],
      ["12th Company", "December", "Ozias Marvin", "Gamaliel Taylor"],
      ["Greenwich · 1st Company", "April", "Timothy Reynolds", "George Peck"]
    ],
    "10th": [
      ["3rd Company", "May", "James Robinson", "Simeon Parsons Jr."],
      ["5th Company", "May", "Samuel Hull 3rd", "Joseph Newton", "Miles Hull"],
      ["15th Company", "May", "John Lewiss Jr.", "Ira Bebee", "Israel Terrell"],
      ["18th Company", "April", "Jesse Curtiss", "Moses Foot", "Roger Conant"],
      ["19th Company", "May", "Joseph Garnsey", "Jonathan Roberts", "Benjamin Richards Jr."]
    ],
    "11th": [
      ["2nd Company", "October", "Amos Payne", "Thomas Baker", "William Lyon 3rd"],
      ["4th Company", "March", null, "Abner Adams", "John Kimball"],
      ["6th Company", "May", null, null, "Stephen Tucker"],
      ["7th Company", "October", "Stephen Crosby", "Pain Convers Jr.", "Jonathan Nichols Jr."],
      ["11th Company", "October", null, "John Holebrook", "John Whitmore"],
      ["14th Company", "May", null, null, "Josiah Robbins"]
    ],
    "12th": [
      ["4th Company", "October", null, null, "William Murdock"],
      ["7th Company", "May", "Elijah Worthington", null, "Martin Kellogg"],
      ["8th Company", "October", "Jonathan Olmsted", "Abner Brainard"],
      ["10th Company", "March", "Jeremiah Mason", "Andrew Waterman", "Stephen Lee Jr."],
      ["14th Company", "March", "Eleazer Hutchinson Jr.", "Paul Brigham", "Thomas Terrill"],
      ["15th Company", "March", "Abijah Rowley", "Samuel Gilbert", "Elisha Mack"],
      ["18th Company", "October", "Eliphalet Holmes", "Ithamur Harvey", "Zechariah Hungerford"]
    ],
    "13th": [
      ["1st Company", "April", null, null, "Nathan Stodard"],
      ["2nd Company", "April", "Amos Hecox", "David Hinman", "Jonas Hinman"],
      ["4th Company", "October", null, "Thadeus Hurd", "Cornelius Brownson"],
      ["5th Company", "May", null, "David Bellamy", "Oliver Parmely"],
      ["9th Company", "May", null, "John Bliss", "Eleazer Carter"],
      ["10th Company", "May", null, null, "Joseph Guthrie"],
      ["New Milford · 1st Company", "October", "Benjamin Stone", "William Gaylord", "John Stilson"],
      ["Southbury · North Company", "March", "John Hinman", "William French"]
    ],
    "14th": [
      ["1st Company", "March", "Timothy Moses", "Jesse Kimball", "Benjamin Sedgwick"],
      ["2nd Company", "October", "Jacob Bogardus", "John Orton", "Elisha Tobey"],
      ["3rd Company", "April", "Ebenezer Fletcher", "Eleazer Claghorn", "Nathan Dausey"],
      ["4th Company", "March", "Joshua Pierce Jr.", "John Pierce", "Seth Pierce"],
      ["6th Company", "April", "William Burrall", "Timothy Holcomb", "Jonathan Belding"],
      ["7th Company", "October", null, "Heman Allyn", "Nathaniel Everts Jr."],
      ["9th Company", "April", "Timothy Gaylord", null, "Samuel Cowles Jr."],
      ["13th Company", "April", null, "Thomas Hosmer", "Ebenezer Harriss"]
    ],
    "15th": [
      ["1st Company", "March", "Simeon Strong", "John Porter Jr.", "Elisha Scott"],
      ["2nd Company", "December", null, null, "Solomon Curtiss"],
      ["3rd Company", "December", "Mathew Cole", "Stephen Norton Jr.", "John Cole Jr."],
      ["4th Company", "March", "Asa Bray", "Elisha Root", "John Curtiss"],
      ["6th Company", "October", null, "James Stodard", "Thomas Hungerford"],
      ["8th Company", "October", null, null, "William Forde"],
      ["9th Company", "December", "Amos Beacher", null, "Nathaniel Lewiss"],
      ["13th Company", "October", "Elisha Newell", "Elnathan Gridley", "James Lusk"],
      ["Troop of Horse", "May", null, "Seth Deming", "William Wadsworth", "Josiah Lewiss"]
    ],
    "16th": [
      ["1st Company", "December", null, "Elisha Scott"],
      ["5th Company", "December", null, null, "Ichabod Fairman"],
      ["7th Company", "May", null, "Kent Wright", "William Barns"],
      ["8th Company", "October", "Abraham Gray", "Knowles Sears", "Jonathan Gates"]
    ],
    "17th": [
      ["3rd Company", "May", null, null, "Asa Francis"],
      ["4th Company", "October", "Aaron Foot", "Jacob Hinsdale", "Nathaniel Bull"],
      ["Goshen · East Company", "March", "Medad Hills", "Mathew Smith", "Miles Norton"],
      ["Litchfield · 2nd Company", "May", "Archelaus Buell", "Jonathan Mason", "Peter Buel Jr."],
      ["Winchester Company", "March", "Abraham Andruss", "John Hills", "Benjamin Benedict"],
      ["Troop of Horse", "May", "Moses Seymour", "Shubael Griswold"]
    ],
    "18th": [
      ["Simsbury · 3rd Company", "May", "Joseph Forward"],
      ["Southwick Company", "March", null, "Joseph Moore"],
      ["Troop of Horse", "April", null, null, "Asahel Hays", "Andrew Hilyer"]
    ],
    "19th": [
      ["2nd Company", "October", "Elisha Pitkin", "Lemuel White", "Zebulon Bidwell"],
      ["5th Company", "October", null, "Elijah White", "Abner Loomiss"],
      ["8th Company", "October", null, "Elisha Kibbee", "Daniel Elsworth Jr."],
      ["10th Company", "December", "Ezekiel Olcott", "Alexander Kinny"],
      ["Bolton · 1st Company", "March", "Jonathan Birge"],
      ["East Windsor · 1st Company", "March", "Amasa Loomiss", "Samuel Tudor"],
      ["East Windsor · 4th Company", "March", "Mathew Grant", null, "Isaac Grant"],
      ["Enfield · 1st Company", "March", "John Simons 2nd", "Richard Abbe", "Eliphalet Terry"],
      ["Troop of Horse", "May", "Joel Loomiss", "Isaac Fellows", "Selah Norton", "Josiah Blakesly"]
    ],
    "20th": [
      ["1st Company", "March", "Jacob Perkins Jr.", "Joseph Carew", "Simeon Huntington"],
      ["2nd Company", "December", "Samuel Wheat", "Joseph Elliss", "Daniel Edgerton"],
      ["6th Company", "May", "Nehemiah Waterman Jr.", "Elias West"],
      ["7th Company", "March", null, "Joshua Smith"],
      ["8th Company", "April", "Ezra Brewster", "David Smith"],
      ["9th Company", "March", "Benajah Leffingwell", "John Waterman", "Jacob DeWit"],
      ["Norwich Light Infantry", "October", "Christopher Leffingwell", "Jeremiah Clements Jr.", "Joseph Howland"],
      ["Veteran Guards", "December", "John McCall", "Isaac Huntington", "Ebenezer Johnson Jr."],
      ["Troop of Horse", "May", null, null, null, "Hezekiah Egerton Jr."]
    ],
    "21st": [
      ["1st Company", "March", "Waterman Clift", "Daniel Clark", "Joshua Bottom"],
      ["2nd Company", "March", "Sherebiah Butt", "Abner Bacon", "Ephraim Lyon"],
      ["3rd Company", "March", "John Gordon Jr.", "Moses Campbell", "William Edmond"],
      ["7th Company", "March", "Joseph Palmer Jr.", null, "Nathaniel Morgan"],
      ["8th Company", "March", "William Hibbard", "Joseph Burgess", "Stephen Downing"],
      ["9th Company", "March", "David Cady Jr.", null, "Comfort Day"],
      ["10th Company", "April", "William Smith", "James Tyler", "Peter Davison"],
      ["9th Company from the 11th", "March", "Benjamin Bacon", "John Adams"]
    ],
    "22nd": [
      ["2nd Company", "March", "Zephaniah Alden", "William Orcutt Jr."],
      ["4th Company", "March", null, "Peter Kibbee", "Samuel Felt Jr."],
      ["8th Company", "March", "Emory Pease", "John Wood 2nd"],
      ["9th Company", "March", null, "Josiah Converse Jr.", "David Strong"],
      ["10th Company", "May", null, null, "John Johnson Jr."],
      ["Somers · South Company", "March", "Abiel Pease"],
      ["Tolland · North Company", "March", "Amos Fellows", "James Steel", "Stephen Day"],
      ["Tolland · South Company", "March", null, null, "Joshua Wills"],
      ["Union Company", "October", null, null, "Nathan Abbot"],
      ["Troop of Horse", "March", "James Chamberlin", "David McCluir", "Daniel Durham", "Noah Chapin Jr."]
    ],
    "23rd": [
      ["Chatham · 4th Company", "October", "Daniel Stewart", "Joseph Churchill"],
      ["Troop of Horse", "October", "Eli Butler", "Edward Eells Jr.", "Edward Hamlin Jr.", "Jeremiah Bacon"]
    ]
  };
  const sessions = {
    March: [14, 401, "394–401"], April: [14, 443, "436–439"],
    May: [15, 53, "44–51"], July: [15, 112, "103"],
    October: [15, 156, "147–157"], December: [15, 215, "206–209"]
  };
  for (const [ordinal, rows] of Object.entries(appointments)) {
    const unit = window.rosters1775.CT[ordinal + " Connecticut Militia"];
    unit.note = "The Assembly recorded appointments throughout 1775. These entries show one session per company. Some commissions use town numbers and others use regimental numbers. The list is incomplete and does not establish a total strength.";
    if (ordinal === "21st") unit.note += " In March the Assembly identified Benjamin Bacon’s company as the former 9th of the 11th, now in the 21st.";
    const months = new Set();
    const companies = rows.map(([title, month, captain, lieutenant, junior, quartermaster]) => {
      months.add(month);
      const horse = title === "Troop of Horse";
      const officers = [
        ["Lieutenant", lieutenant], [horse ? "Cornet" : "Ensign", junior], ["Quartermaster", quartermaster]
      ].filter(([, person]) => person);
      const company = {title, captain, officers, note: month + " 1775",
        number: title.match(/(\d+)(?:st|nd|rd|th) Company/)?.[1] || ""};
      if (horse || title === "Norwich Light Infantry" || title === "Veteran Guards") {
        company.arm = horse ? "cav" : title === "Norwich Light Infantry" ? "light" : "inf";
        company.partialRoles = true;
        company.roles = captain ? {Captain: 1} : {};
        for (const [rank] of officers) company.roles[rank] = 1;
        company.caption = month + " · Recorded officers";
      } else {
        company.caption = month + " · 64-man example";
      }
      return company;
    });
    unit.companies = companies.concat(unit.companies);
    for (const [month, [vol, scan, pages]] of Object.entries(sessions)) {
      if (months.has(month)) unit.sources.push([
        "Connecticut General Assembly, " + month + " 1775, vol. " + vol + (pages.includes("–") ? ", pp. " : ", p. ") + pages,
        "https://archive.org/details/publicrecordsofc0" + vol + "conn/page/n" + scan + "/mode/1up"
      ]);
    }
  }

  const nhRolls = "https://upload.wikimedia.org/wikipedia/commons/1/10/Provincial_and_state_papers_%28IA_provincialstatepv14newh%29.pdf#page=";
  function newHampshire(summary, note, staff, companies, page) {
    return {
      summary, note, staff,
      count: 10,
      strength: "648 authorized",
      companyNote: "The company model follows New Hampshire’s May establishment. The names follow the order of the August payrolls, which record service over several months.",
      companies: companies.map(([captain, first, second]) => ({
        captain,
        officers: first ? [["First lieutenant", first], ["Second lieutenant", second]] : [],
        roles: {Captain: 1, Lieutenants: 2, Sergeants: 2, Corporals: 4, Drummer: 1, Fifer: 1, Privates: 53}
      })),
      sources: [
        ["New Hampshire Revolutionary War Rolls, vol. 1, staff payroll, pp. 48–49", nhRolls + 70],
        ["New Hampshire Revolutionary War Rolls, vol. 1, company payrolls", nhRolls + (page + 22)],
        wright,
        ...(page === 50 ? [["Frederic Kidder, 1st New Hampshire officer list", "https://genealogytrails.com/newham/revwar_1_nh_regiment_1775_1776.html"]] : [])
      ]
    };
  }

  window.rosters1775.NH = {
    "1st New Hampshire Regiment": newHampshire(
      "John Stark’s volunteers organized at Medford, Massachusetts, on 3 June. They came from Hillsborough and Rockingham counties.",
      "Andrew McClary died at Bunker Hill on 17 June. The staff payroll lists John Moore as major from that day. Both Moore and Isaac Baldwin appear as captains in the company rolls.",
      [
        ["Colonel", "John Stark"], ["Lieutenant colonel", "Isaac Wyman"],
        ["Major to 17 June", "Andrew McClary"], ["Major from 17 June", "John Moore"],
        ["Adjutant", "Abiel Chandler"], ["Quartermaster", "John Caldwell"],
        ["Quartermaster", "Henry Parkinson"], ["Chaplain", "David Osgood"],
        ["Surgeon", "Obadiah Williams"], ["Surgeon’s mate", "Calvin Frink"],
        ["Surgeon’s mate", "Josiah Chase"]
      ],
      [
        ["Isaac Baldwin", "John Hale", "Stephen Hoyt"],
        ["Elisha Woodbury", "Thomas Hardy", "Jonathan Corliss"],
        ["Samuel Richards", "Moses Little", "Jesse Carr"],
        ["John Moore", "Thomas McLaughlin", "Nathan Boyd"],
        ["Joshua Abbott", "Samuel Atkinson", "Abiel Chandler"],
        ["Gordon Hutchins", "Joseph Soper", "Daniel Livermore"],
        ["Aaron Kinsman", "Ebenezer Eastman", "Samuel Dearborn"],
        ["Henry Dearborn", "Amos Morrill", "Michael McClary"],
        ["Daniel Moore", "Ebenezer Frye", "John Moore"],
        ["George Reid", "Abraham Reed", "James Anderson"]
      ], 50
    ),
    "2nd New Hampshire Regiment": newHampshire(
      "Enoch Poor organized the regiment at Exeter from 24 May to 18 June. Its companies came from Strafford and Rockingham counties.",
      "The ten payrolls include companies absent from the earlier muster lists. The regiment joined Sullivan’s brigade on 22 July.",
      [
        ["Colonel", "Enoch Poor"], ["Lieutenant colonel", "John McDuffe"],
        ["Major", "Joseph Cilley"], ["Adjutant", "Jeremiah Fogg"],
        ["Quartermaster", "Joseph Fogg"], ["Surgeon", "Caleb Greenleaf"],
        ["Surgeon’s mate", "William Sawyer"]
      ],
      [
        ["Winborn Adams"], ["Jonathan Wentworth"], ["James Norris"], ["Winthrop Rowe"],
        ["Samuel Gilman"], ["Henry Elkins"], ["Benjamin Titcomb"], ["Jeremiah Clough"],
        ["Philip Tilton"], ["Richard Shortridge"]
      ], 122
    ),
    "3rd New Hampshire Regiment": newHampshire(
      "James Reed organized the regiment at Fitzwilliam from 1 to 8 June. Wright’s lineage lists Cheshire, Hillsborough and Cumberland counties.",
      "The June return and August payrolls cover the formation of the regiment. It joined Sullivan’s brigade on 22 July.",
      [
        ["Colonel", "James Reed"], ["Lieutenant colonel", "Israel Gilman"],
        ["Major", "Nathan Hale"], ["Adjutant", "Stephen Peabody"],
        ["Quartermaster", "Isaac Frye"], ["Surgeon", "Ezra Green"],
        ["Surgeon’s mate", "Nathaniel Breed"]
      ],
      [
        ["Hezekiah Hutchins"], ["Jacob Hinds"], ["Levi Spaulding"], ["Ezra Towne"],
        ["Jonathan Whitcomb"], ["William Walker"], ["Philip Thomas"], ["Benjamin Mann"],
        ["Josiah Crosby"], ["John Marcy"]
      ], 81
    )
  };

  const rhodeIsland = "https://archive.org/details/recordsofcolonyo07rhod/page/";
  const riSource = (label, page) => ["Rhode Island colonial records, vol. 7, " + label, rhodeIsland + page + "/mode/2up"];
  function islandRegiment(summary, note, field, rows, localDefense = false) {
    const staff = [
      ["Colonel", field[0]], ["Lieutenant colonel", field[1]], ["Major", field[2]],
      ["Adjutant", "1 post"], ["Quartermaster", "1 post"]
    ];
    if (!localDefense) staff.push(["Surgeon", "1 post"], ["Surgeon’s mate", "1 post"]);
    return {
      summary, note, staff, count: rows.length,
      strength: localDefense ? "500 authorized" : (rows.length * 60) + " authorized in the companies",
      partialRoles: localDefense,
      companyNote: localDefense
        ? "The October act sets a total for the regiment. It specifies three officers per company without apportioning the enlisted men."
        : "A captain-lieutenant served under each field officer in his company. The establishment allowed 60 men per company. The names come from the May and June appointments.",
      companies: rows.map(([commander, lieutenant, ensign, title]) => {
        const officers = [];
        if (title) officers.push(["Captain-lieutenant", commander]);
        if (lieutenant) officers.push(["Lieutenant", lieutenant]);
        if (ensign) officers.push(["Ensign", ensign]);
        const rank = title ? "Captain-lieutenant" : "Captain";
        return {
          ...(title ? {title} : {captain: commander}), officers,
          ...(!lieutenant && {note: "The appointment list omits the lieutenant’s name."}),
          ...(!ensign && {note: "The appointment list omits the ensign’s name."}),
          roles: localDefense ? {[rank]: 1, Lieutenant: 1, Ensign: 1} : {
            [rank]: 1, Lieutenant: 1, Ensign: 1, Sergeants: 3, Corporals: 3, Drummer: 1, Fifer: 1, Privates: 49
          }
        };
      }),
      sources: localDefense ? [
        riSource("defense regiment, pp. 384–385", 384),
        riSource("officer appointments, p. 403", 403)
      ] : [
        riSource("organization of the Army of Observation, pp. 317–318", 317),
        riSource("original officers, pp. 322–324", 322),
        riSource("six additional companies, pp. 354–358", 354),
        wright
      ]
    };
  }

  window.rosters1775.RI = {
    "Church’s Regiment": islandRegiment(
      "Thomas Church raised seven infantry companies in Newport and Bristol counties in May. The assembly added two companies in June.",
      "The June appointments name an eighth and ninth company. This agrees with Wright’s opening chapter, although the lineage on page 229 gives ten.",
      ["Thomas Church", "William Turner Miller", "John Forrester"],
      [
        ["William Ladd", "Nathaniel Church", "Cornelius Briggs", "Colonel’s Company"],
        ["Matthew Allen", "James Smith", "James Brown Jr.", "Lieutenant Colonel’s Company"],
        ["John Topham", "George Tenant", "Stephen Tripp", "Major’s Company"],
        ["Sion Martindale", "Benjamin Diamon", "James Child, 2nd"],
        ["Thomas Tew", "Jonathan Simmons", "Christopher Bennett"],
        ["Jonathan Brownell", "Sylvanus Shaw", "Godfrey Brown"],
        ["Benjamin Seabury", "Gilbert Manchester", "Israel Church"],
        ["Ebenezer Flagg", "Joseph Perry", "Noel Allen"],
        ["Thomas Grey", "Lemuel Bailey", "William Southworth"]
      ]
    ),
    "Hitchcock’s Regiment": islandRegiment(
      "Daniel Hitchcock’s Providence County regiment grew from eight companies in May to ten on 28 June. It joined Greene’s brigade in July.",
      "Levi Tower appears as a lieutenant in Jeremiah Olney’s original company and as captain of the ninth company in the June appointments.",
      ["Daniel Hitchcock", "Ezekiel Cornell", "Israel Angell"],
      [
        ["Simeon Thayer", "John Spurr", "William Potter", "Colonel’s Company"],
        ["Stephen Kimball", "Jonathan Smith", "George Dorrance Jr.", "Lieutenant Colonel’s Company"],
        ["John Field", "David Richmond", "Samuel Black", "Major’s Company"],
        ["Andrew Waterman", "William Aldrich", "David Dexter Jr."],
        ["John Angell", "Coggeshall Olney", "Stephen Olney"],
        ["Christopher Olney", "Ephraim Bowen Jr.", "Cyprian Sterry"],
        ["Jeremiah Olney", "Levi Tower", "Nathaniel Field"],
        ["Nathaniel Blackmar", "Samuel Thornton", "Abraham Tourtellot"],
        ["Levi Tower", "Silas Talbot", "Reuben Sprague"],
        ["Israel Gorton", "James Williams", "Joseph Harris"]
      ]
    ),
    "Richmond’s Regiment": islandRegiment(
      "Rhode Island authorized William Richmond’s regiment for local defense on 31 October. It organized in November with eight companies and joined the Eastern Department.",
      "The appointments list five numbered companies and three field officers’ companies. The expansion to twelve came on 8 January 1776.",
      ["William Richmond", "Gideon Hoxsie", "Benjamin Tallman"],
      [
        ["Caleb Gardner", "Benjamin Fry", "Jonathan Wallen"],
        ["Peter Church", "Caleb Carr", "Peleg Heath"],
        ["Job Pearce", "Malachi Hammet", "Benjamin Burlingham"],
        ["Thomas Wells, 2nd", "Augustus Stanton", "Peleg Berry"],
        ["Christopher Manchester", "Walter Palmer", "Jonathan Deval Jr."],
        ["William Barton", null, "Squire Fiske", "Colonel’s Company"],
        ["Peter Wanton", "James Wallace", "John Rogers", "Lieutenant Colonel’s Company"],
        ["Charles Dyer", "Zerobabel Westcoat", "Royzel Smith", "Major’s Company"]
      ], true
    ),
    "Varnum’s Regiment": islandRegiment(
      "James Mitchell Varnum organized eight companies from Kings and Kent counties on 8 May. The regiment expanded to ten companies on 28 June.",
      "The two new companies under Ethan Clarke and Christopher Smith joined the original eight in the Army of Observation.",
      ["James Mitchell Varnum", "James Babcock", "Christopher Greene"],
      [
        ["Archibald Crary", "John Singer Dexter", null, "Colonel’s Company"],
        ["John Hoxie", "Jonathan Bates Jr.", "Joseph Holloway", "Lieutenant Colonel’s Company"],
        ["Edmund Johnson", "John Reynolds", "John Holden", "Major’s Company"],
        ["Thomas Holden", "Joseph Barton", "Joseph Arnold"],
        ["Samuel Ward Jr.", "Elijah Lewis", "Joshua Collins"],
        ["James Gardner", "Thomas Phillips", "Samuel Bissell"],
        ["Christopher Gardner Jr.", "Nathaniel Hawkins", "William Potter"],
        ["John Randall", "Oliver Clarke", "Stephen Wells"],
        ["Ethan Clarke", "Thomas Cole", "John Woodmansie"],
        ["Christopher Smith", "Thomas Sweet", "Oliver Tefft"]
      ]
    )
  };
})();
