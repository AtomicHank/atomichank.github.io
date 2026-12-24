// The index supplies Wright’s lineage for each regiment. Field officers and
// company commanders come from the Massachusetts rolls and Heitman’s register.
(() => {
  const army = "https://d34w7g4gy10iej.cloudfront.net/pubs/pdf_71906.pdf#page=";
  const register = "https://www.suvcwmo.org/uploads/3/0/9/6/30960503/heitmans_historical_register_of_officers_of_the_continental_army.pdf#page=";
  const rolls = ["Massachusetts Soldiers and Sailors of the Revolutionary War · 17 volumes",
    "https://archives.lib.state.ma.us/handle/2452/122025"];
  const establishment = ["R. K. Wright Jr. · The Continental Army, table 1, p. 13", army + 33];
  const roles = { Captain: 1, Lieutenants: 2, Sergeants: 4, Corporals: 4, Drummer: 1, Fifer: 1, Privates: 46 };
  const ranks = ["Colonel", "Lieutenant colonel", "Major", "Adjutant", "Quartermaster", "Surgeon",
    "Surgeon’s mate", "Surgeon’s mate", "Chaplain"];

  function regiment(page, summary, posts, companies, count = 10) {
    return {
      summary, count, roles, companies,
      strength: count === 10 ? "599 on the standard table" : "11 companies recorded",
      staff: ranks.map((rank, index) => [rank, posts[index] || "1 authorized post"]),
      note: "The officers served at different times in 1775. Company names identify commanders recorded during the year. Their order here does not establish seniority.",
      companyNote: count === 10
        ? "Wright’s table shows 59 men in each company and nine field and staff posts. The accompanying text gives a total of 598. The diagrams follow the table."
        : "Wright records eleven companies for this regiment. The diagrams use the Massachusetts model of 59 men per company. Actual strengths varied.",
      sources: [
        [`F. B. Heitman · Massachusetts field officers, p. ${page - 3}, and alphabetical register`, register + page],
        rolls, establishment
      ]
    };
  }

  const units = {
    "Bailey’s Regiment": regiment(39,
      "The regiment formed at Roxbury with men from northern Plymouth County under John Thomas. John Bailey took command on 1 July.",
      ["John Bailey", "Thomas Mitchell", "John Jacobs", "Luther Bailey", null, "Lemuel Cushing", "Seth Ames", "Gad Hitchcock", null],
      ["James Allen", "Freedom Chamberlain", "Elijah Crooker", "Eleazer Hamblen", "Josiah Hayden", "Daniel Lothrop", "William Reed", "Samuel Stockbridge", "Amos Turner", "Nathaniel Winslow"]),
    "Bridge’s Regiment": regiment(35,
      "The regiment formed at Cambridge with companies from northeastern Middlesex and Essex counties and one raised at large. Parker’s service ended on 4 July.",
      ["Ebenezer Bridge", "Moses Parker", "John Brooks", "Joseph Fox", "John Bridge", "Walter Hastings", "John Sprague", null, null],
      ["Ebenezer Bancroft", "John Bacheller", "Peter Coburn", "John Ford", "Charles Furbush", "John Harnden", "John Rowe", "Jonathan Stickney", "Archelaus Towne", "Benjamin Walker"]),
    "Cotton’s Regiment": regiment(35,
      "The regiment formed at Roxbury with men from southern Plymouth County. It joined Thomas’s brigade on 22 July.",
      ["Theophilus Cotton", "Ichabod Alden", "Ebenezer Sprout", "Joshua Thomas", "John Cotton", null, null, null, null],
      ["Joshua Benson", "John Bradford", "Samuel Bradford", "John Bridgham", "Earl Clap", "Edward Hammond", "Thomas Mayhew", "Peleg Wadsworth", "Amos Wade", "Isaac Wood"]),
    "Danielson’s Regiment": regiment(36,
      "The regiment formed at Roxbury with companies from Hampshire, Bristol and Worcester counties and from Connecticut’s New London and Hartford counties.",
      ["Timothy Danielson", "William Shepard", "David Leonard", "William Toogood", null, "David Shepard", null, null, null],
      ["Lebbeus Ball", "Gideon Burt", "Enoch Chapin", "Daniel Egery", "John Ferguson", "Thomas Kempton", "Paul Langdon", "Warham Parks", "Nathan Peters", "Joseph Thompson", "Sylvanus Walker"], 11),
    "David Brewer’s Regiment": regiment(35,
      "This Roxbury regiment drew men from Berkshire, Hampshire, Worcester, Bristol and Plymouth counties. David Brewer’s command ended on 24 October.",
      ["David Brewer", "Rufus Putnam", "Nathaniel Danielson", "Thomas Weeks", "Ebenezer Washburn", "Estes How", "James Bradish", null, "Amos Adams"],
      ["Amos Walbridge", "Isaac Colton", "Peter Ingersoll", "Jonathan Bardwell", "Levi Rounseval", "Abiathar Angell", "Malcom Henry", "John Packard", "Jonathan Danforth", "Josiah King"]),
    "Doolittle’s Regiment": regiment(36,
      "The regiment formed at Cambridge with companies from Worcester, Cumberland, York, Hampshire and Middlesex counties. It joined Sullivan’s brigade on 22 July.",
      ["Ephraim Doolittle", "Benjamin Holden", "William Moore", "John Woodward", null, null, "Nathan Burnap", null, "Benjamin Balch"],
      ["Oliver Capron", "Joel Fletcher", "Jonathan Holman", "James Hubbard", "John Jones", "Jacob Miller", "Robert Oliver", "Josiah Stearns", "Adam Wheeler", "Abel Wilder"]),
    "Fellows’ Regiment": regiment(36,
      "Fellows raised companies in central Hampshire, southern Berkshire and Worcester counties. The regiment formed at Roxbury and joined Thomas’s brigade in July.",
      ["John Fellows", "Nahum Eager", "Benjamin Tupper", "Ebenezer Bennett", null, null, null, null, "Samuel Spring"],
      ["Jonathan Allen", "William Bacon", "Israel Chapin", "Simeon Hazeltine", "William King", "Abner Pomeroy", "Moses Soule", "Abel Thayer", "Ebenezer Webber", "Robert Webster"]),
    "Frye’s Regiment": regiment(36,
      "Frye’s men came from northwestern Essex County and Middlesex County. The regiment formed at Cambridge during the siege of Boston.",
      ["James Frye", "James Brickett", "Thomas Poor", "Daniel Hardy", null, "Thomas Kittredge", "Benjamin Varnum", null, null],
      ["Benjamin Ames", "William Hudson Ballard", "John Currier", "John Davis", "Jonathan Evans", "Benjamin Farnum", "Nathaniel Gage", "William Perley", "Jonas Richardson", "James Sawyer"]),
    "Gardner’s Regiment": regiment(36,
      "The regiment formed at Cambridge with men from southeastern Middlesex and Suffolk counties. William Bond succeeded Gardner on 3 July.",
      ["Thomas Gardner", "William Bond", "Michael Jackson", null, null, "Abraham Wilson", "William Vinal", null, null],
      ["Benjamin Bowne", "Abijah Child", "Phineas Cook", "Abner Crafts", "Moses Draper", "Nathan Fuller", "Isaac Hall", "Josiah Harris", "Nailer Hatch", "Benjamin Locke"]),
    "Gerrish’s Regiment": regiment(36,
      "The regiment formed at Cambridge with companies from four Massachusetts counties and Rockingham County, New Hampshire. Samuel Gerrish’s command ended on 19 August.",
      ["Samuel Gerrish", "Loammi Baldwin", "James Wesson", "Abraham Hunt", "Michael Farley", "David Jones", "Samuel Blanchard", null, null],
      ["John Baker Jr.", "Thomas Cogswell", "Timothy Corey", "Barnabas Dodge", "Richard Dodge", "Eleazer Lindsey", "Thomas Mighill", "William Rogers", "Isaac Sherman", "John Wood"]),
    "Glover’s Regiment": regiment(37,
      "The regiment raised its ten companies in Marblehead, Essex County. It joined the main army during the siege of Boston.",
      ["John Glover", "Gabriel Johonnot", "William R. Lee", "William Gibbs", null, "Nathaniel Bond", null, null, null],
      ["William Courtis", "William Bacon", "Thomas Grant", "Joel Smith", "Nicholson Broughton", "William Blackler", "John Merritt", "John Selman", "Francis Symonds", "John Glover Jr."]),
    "Greaton’s Regiment": regiment(37,
      "William Heath raised this regiment at Roxbury with men from eastern Suffolk County. John Greaton succeeded Heath on 1 July.",
      ["John Greaton", null, "Jotham Loring", "Nathan Rice", null, "Eliphalet Downer", "John Georges", null, null],
      ["William Bent", "John Boyd", "Charles Cushing", "Job Cushing", "Jacob Gould", "Joseph Guild", "Elijah Vose", "Moses Whiting", "Silas Wild", "Edward Payson Williams"]),
    "Jonathan Brewer’s Regiment": regiment(35,
      "Jonathan Brewer’s regiment formed at Cambridge with men from seven Massachusetts counties. It joined Greene’s brigade on 22 July.",
      ["Jonathan Brewer", "William Buckminster", "Nathaniel Cudworth", null, null, null, null, null, null],
      ["John Black", "Edward Blake", "Benjamin Bullard", "Isaac Gray", "Moses Harvey", "Aaron Haynes", "Thaddeus Russell", "Joseph Stebbins", "Lemuel Trescott", "Daniel Whiting"]),
    "Learned’s Regiment": regiment(37,
      "Learned’s companies came from southwestern Worcester County and assembled at Roxbury. Jonathan Holman succeeded Joseph Vose as major on 1 July.",
      ["Ebenezer Learned", "Danforth Keyes", "Joseph Vose", "Seth Banister", "Salem Town", null, null, null, null],
      ["Samuel Billings", "Isaac Bolster", "William Campbell", "Samuel Curtis", "Arthur Daggett", "John Grainger", "Joel Green", "Peter Harwood", "Nathaniel Healey", "Adam Martin"]),
    "Little’s Regiment": regiment(37,
      "The regiment formed at Cambridge with men from northeastern Essex County. It joined Greene’s brigade on 22 July.",
      ["Moses Little", "Isaac Smith", "James Collins", "Stephen Jenkins", null, "Elisha Story", "Josiah Lord", null, "John Cleaveland"],
      ["John Baker", "Timothy Barnard", "Abraham Dodge", "Jacob Gerrish", "Ezra Lunt", "Gideon Parker", "Benjamin Perkins", "Joseph Roby", "Nathaniel Wade", "Nathaniel Warner"]),
    "Mansfield’s Regiment": regiment(37,
      "The regiment formed at Cambridge with companies from southeastern Essex County. Mansfield’s command ended on 15 September.",
      ["John Mansfield", "Israel Hutchinson", "Ezra Putnam", "Tarrant Putnam", null, "Edward Durant", "Nathaniel Oliver", null, null],
      ["Thomas Barnes", "Nathan Brown", "Gideon Foster", "Ebenezer Francis", "Benjamin Kimball", "John Low", "Ezra Newhall", "Asa Prince", "Enoch Putnam", "Addison Richardson"]),
    "Nixon’s Regiment": regiment(37,
      "The regiment formed at Cambridge with recruits from Middlesex, Essex and Lincoln counties and from Rockingham County in New Hampshire.",
      ["John Nixon", "Thomas Nixon", "John Butterick", "Abel Holden", "John White", null, null, null, "Hezekiah Smith"],
      ["Abishai Brown", "Joseph Butler", "Thomas Drury", "Jeremiah Gilman", "Micajah Gleason", "Samuel McCobb", "Moses McFarland", "David Moore", "William Smith", "Ebenezer Winship"]),
    "Paterson’s Regiment": regiment(38,
      "Paterson brought together companies from six Massachusetts counties and Litchfield County, Connecticut. The regiment assembled at Cambridge and joined Heath’s brigade in July.",
      ["John Paterson", "Seth Read", "Jeremiah Cady", "William Walker", null, "Timothy Childs", "John Lee", null, "David Avery"],
      ["Theodore Bliss", "Charles Dibble", "William Goodrich", "Samuel Kilton", "John McKinstry", "Joseph Morse", "David Noble", "Samuel Sloan", "Nathan Watkins", "Thomas Williams", "William Wyman"], 11),
    "Phinney’s Regiment": regiment(38,
      "The regiment formed in Cumberland County, then part of Massachusetts. It joined Heath’s brigade on 22 July.",
      ["Edmund Phinney", "Samuel March", "Jacob Brown", "George Smith", null, "Stephen Sweet", null, null, null],
      ["John Brackett", "David Bradish", "Samuel Dunn", "James Johnson", "Moses Merrill", "Samuel Noyes", "Wentworth Stuart", "Abraham Tyler", "Hart Williams", "John Worthley"]),
    "Prescott’s Regiment": regiment(38,
      "The regiment formed at Cambridge with men from Middlesex and Hampshire counties and from Hillsborough County in New Hampshire.",
      ["William Prescott", "John Robinson", "Henry Woods", "William Green", "Zachariah Longley", "John Hart", null, null, null],
      ["Ephraim Corey", "Reuben Dow", "Henry Farwell", "Samuel Gilbert", "Asa Lawrence", "Hugh Maxwell", "Joseph Moors", "John Nutting", "Joshua Parker", "Samuel Patch", "Abijah Wyman"], 11),
    "Read’s Regiment": regiment(38,
      "The regiment formed at Roxbury with men from southwestern Suffolk, southeastern Worcester and Bristol counties. It joined Spencer’s brigade in July.",
      ["Joseph Read", "Ebenezer Clap", "Calvin Smith", "John Holden", null, "Levi Willard", null, null, null],
      ["David Batchelor", "William Briggs", "Seth Bullard", "Samuel Cobb", "Moses Knap", "Samuel Payson", "Andrew Peters", "Oliver Pond", "Edward Seagrave", "Samuel Warren"]),
    "Sargent’s Regiment": regiment(38,
      "Sargent raised his regiment at Cambridge in the spring and summer. It included companies from seven Massachusetts counties and two New Hampshire counties.",
      ["Paul D. Sargent", "Aaron Cleveland", "John A. Austin", null, null, "Parker Cleaveland", "Thomas Holt", null, null],
      ["George Gould", "James Keith", "James Perry", "Frederick Pope", "John Porter", "Jesse Saunders", "William Scott", "Jeremiah Stiles", "John Wiley", "John Wood"]),
    "Scammon’s Regiment": regiment(38,
      "The regiment formed at Cambridge with men from York County, then part of Massachusetts. It joined Heath’s brigade on 22 July.",
      ["James Scammon", "Johnson Moulton", "Daniel Wood", null, null, "John Crocker", null, null, "Jacob Forster"],
      ["Joshua Bragdon", "Samuel Darby", "Jesse Dorman", "Tobias Fernald", "Jeremiah Hill", "Philip Hubbard", "Samuel Leighton", "Jonathan Nowell", "Samuel Sayer", "Ebenezer Sullivan"]),
    "Walker’s Regiment": regiment(39,
      "Walker’s men came from northern Bristol County. They assembled at Roxbury and joined Spencer’s brigade on 22 July.",
      ["Timothy Walker", "Nathaniel Leonard", "Abiel Mitchell", "Mason Shaw", null, null, null, null, null],
      ["Samuel Bliss", "Silas Cobb", "John King", "Francis Luscombe", "John Perry", "Peter Pitts", "Caleb Richardson", "Oliver Soper", "Samuel Tubbs", "Macey Williams"]),
    "Ward’s Regiment": regiment(39,
      "The regiment formed at Roxbury with men from Worcester, Middlesex and Hampshire counties. Jonathan Ward succeeded Artemas Ward in June.",
      ["Jonathan Ward", "Edward Barnes", "Timothy Bigelow", "James Hart", null, null, null, null, null],
      ["Daniel Barnes", "Luke Drury", "Josiah Fay", "Jonas Hubbard", "Moses Kellogg", "James Mellen", "Eliakim Smith", "Seth Washburn", "Moses Wheelock", "Samuel Wood"]),
    "Whitcomb’s Regiment": regiment(39,
      "The regiment formed at Cambridge with men from northeastern Worcester County and Hampshire and Middlesex counties. It joined Greene’s brigade on 22 July.",
      ["Asa Whitcomb", "Josiah Whitney", "Ephraim Sawyer", null, null, "William Dunsmore", "Moses Barnard", "James Thatcher", "Manassah Smith"],
      ["Edmund Bemis", "James Burt", "Abner Cranson", "Jonathan Davis", "John Fuller", "Andrew Haskell", "Benjamin Hastings", "Robert Longley", "Ephraim Richardson", "Agrippa Wells", "David Wilder"], 11),
    "Woodbridge’s Regiment": regiment(39,
      "The regiment formed at Cambridge with men from Hampshire, Berkshire, Worcester, Essex and Bristol counties. It disbanded there on 31 December.",
      ["Benjamin R. Woodbridge", "Abijah Brown", "William Stacey", null, "Samuel Leonard", "John Homans", "Nehemiah Hinds", null, null],
      ["Asa Barnes", "David Cowden", "John Cowls", "Ichabod Dexter", "Reuben Dickinson", "Daniel Gallusha", "John King", "Noadiah Leonard", "Seth Murray", "Stephen Pearl"])
  };

  const brewer = units["David Brewer’s Regiment"];
  brewer.sources.push(["J. H. Temple · Palmer, commissions of 17 June 1775",
    "https://archive.org/details/historyoftownofp00temp/page/172/mode/2up"]);
  brewer.note = "The 17 June list names nine captains. Wright records ten companies for the year. Massachusetts rolls also place Josiah King in David Brewer’s command.";
  brewer.companyNote = "The first nine diagrams show the totals alongside each company in the June list. It names a captain, a lieutenant and an ensign in each company.";
  // The list groups a total with each company but gives no breakdown of its other ranks.
  [
    ["Jehiel Munger", "James Blodgett", 61],
    ["John Wright", "Nathaniel Alexander", 46],
    ["Silas Goodrich", "Thomas Burnham", 49],
    ["William Gilmore", "Moses How", 60],
    ["Henry Pierce", "Lemuel Tabor", 60],
    ["Isaac Warren", "Simon Larned", 48],
    ["John Gray", "David Sacket", 50],
    ["David Brewer Jr.", "Jonathan Allen", 54],
    ["Joseph McNall", "Levi Bowen", 45]
  ].forEach(([lieutenant, ensign, total], i) => {
    brewer.companies[i] = {
      captain: brewer.companies[i], officers: [["Lieutenant", lieutenant], ["Ensign", ensign]],
      note: `The June list records ${total} men.`,
      roles: { "June listing": total }
    };
  });
  brewer.companies[9] = { captain: "Josiah King", note: "The diagram uses the standard Massachusetts company table." };

  const glover = units["Glover’s Regiment"];
  glover.note = "The company order follows the 1775 muster and return entries. William R. Lee appears as a captain in June and later as major. John Glover Jr. commanded the 10th Company.";
  glover.sources.push(
    ["Marblehead Museum · John Glover Jr., 10th Company", "https://marbleheadmuseum.org/wp-content/uploads/2014/04/MSSPAR-Vol-6.pdf#page=21"],
    ["F. A. Gardner · Glover’s Marblehead Regiment, June officers", "https://upload.wikimedia.org/wikipedia/commons/4/41/Glover%27s_Marblehead_regiment_in_the_war_of_the_revolution_.._%28IA_gloversmarblehea00gard%29.pdf#page=7"]
  );
  units["Woodbridge’s Regiment"].sources.push(["Wright · Woodbridge’s Regiment, continued on p. 224", army + 244]);
  units["Ward’s Regiment"].sources.push(["Wright · Ward’s Regiment, continued on p. 219", army + 239]);

  const concord = [
    ["Frank Warren Coburn · Concord field officers and company rolls", "https://framinghamhistory.org/wp-content/uploads/2022/06/Muster-Rolls-of-the-Part.-Comp.-of-Amer.-Militia-and-Minutemen.pdf#page=6"],
    ["National Park Service · Major John Buttrick", "https://www.nps.gov/people/major-john-buttrick.htm"],
    ["Discover Concord · Militia companies and the April 19 alarm", "https://discoverconcordma.epublishing.net/articles/603-militia-companies-and-the-april-19th-alarm"]
  ];
  units["Barrett’s Massachusetts Militia Regiment"] = {
    summary: "Col. James Barrett directed the militia and minute companies at Concord on 19 April. He sent Maj. John Buttrick forward to the North Bridge.",
    note: "These companies appear under Barrett in Coburn’s list. The officers assembled their men as they arrived from the towns. The list does not establish how many crossed the bridge.",
    staff: [["Colonel", "James Barrett"], ["Lieutenant colonel", "Ezekiel How"]],
    count: null, companies: [
      { title: "Concord militia", captain: "Nathan Barrett" },
      { title: "Concord militia", captain: "George Minot" },
      { title: "Acton militia", captain: "Joseph Robbins" },
      { title: "Bedford militia", captain: "John Moore" },
      { title: "Lincoln militia", captain: "Samuel Farrar" },
      { title: "Sudbury militia", captain: "Moses Stone" },
      { title: "Sudbury militia", captain: "Aaron Haynes" }
    ],
    roles: null, companyNote: "The town companies varied in size. No uniform strength is assumed.",
    sources: concord
  };
  units["Concord Minute Battalion"] = {
    summary: "Maj. John Buttrick led a temporary force of minute men and militia at the North Bridge on 19 April. Capt. Isaac Davis’s Acton company led the march.",
    note: "Coburn places the minute companies in Col. Abijah Pierce’s regiment. The companies below represent the minute men who assembled at Concord. Barrett’s militia companies appear separately.",
    staff: [["Field commander", "Major John Buttrick"]],
    count: null, companies: [
      { title: "Acton minute men", captain: "Isaac Davis" },
      { title: "Concord minute men", captain: "David Brown", officers: [["Lieutenant", "David Wheeler"], ["Lieutenant", "Silas Man"]], roles: { "January company": 52 } },
      { title: "Concord minute men", captain: "Charles Miles", officers: [["Lieutenant", "Jonathan Farrar"], ["Lieutenant", "Francis Wheeler"]], roles: { "January company": 52 } },
      { title: "Lincoln minute men", captain: "William Smith", roles: { "Reported company": 62 } },
      { title: "Bedford minute men", captain: "Jonathan Willson" }
    ],
    companyNote: "Concord raised two 52-man companies in January. Lincoln reported 62 men at the alarm. The number present in each company at the bridge is uncertain.",
    roles: null, sources: concord
  };
  window.rosters1775.MA = units;
})();
