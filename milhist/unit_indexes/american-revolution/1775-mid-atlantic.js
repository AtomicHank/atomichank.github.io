// The index supplies the unit lineage or archive reference for each record.
(() => {
  const units = window.rosters1775;
  const rifle = { Captain: 1, Lieutenants: 3, Sergeants: 4, Corporals: 4, "Drummer or trumpeter": 1, Privates: 68 };
  const october = { Captain: 1, Lieutenant: 1, Ensign: 1, Sergeants: 4, Corporals: 4, Privates: 68 };
  const congress = ["Continental Congress · New Jersey establishment, 9 October 1775",
    "https://tile.loc.gov/storage-services/service/ll/llscd/lljc003/lljc003.pdf#page=24"];
  const register = ["William S. Stryker · Official Register of the Officers and Men of New Jersey, first establishment",
    "https://upload.wikimedia.org/wikipedia/commons/a/ac/Official_register_of_the_officers_and_men_of_New_Jersey_in_the_revolutionary_war_%28IA_cu31924103073692%29.pdf#page=76"];
  const paRolls = "https://tile.loc.gov/storage-services/public/gdcmassbookdig/musterrollsetc1700mont/musterrollsetc1700mont.pdf#page=";
  const formation = [["Colonel", "1 post"], ["Lieutenant colonel", "1 post"], ["Major", "1 post"]];

  units.DE = {
    "Delaware Regiment": {
      summary: "Congress authorized one battalion for the lower counties on Delaware on 9 December 1775. Its eight companies organized on 13 January 1776.",
      note: "The 1775 view shows the authorized companies. The captains received their commissions in January 1776, when Congress also selected John Haslet as colonel and Gunning Bedford as lieutenant colonel.",
      strength: "December authorization", count: 8, roles: rifle, staff: formation,
      companyNote: "The Delaware Archives prints the company complement with the December resolution. Each company had one musician.",
      sources: [["Delaware Archives · Military records, vol. 1, Haslet’s regiment and officer commissions",
        "https://archivesfiles.delaware.gov/ebooks/Military_Records_Vol_1.pdf#page=19"]]
    }
  };
  units.GA = {
    "Georgia Regiment": {
      summary: "On 4 November 1775 Congress authorized a battalion of eight companies for Georgia. The regiment organized at Savannah from January through April 1776.",
      note: "The November resolution provided for 720 positions in the companies and eight at headquarters. The original pay schedule identifies the field officers.",
      strength: "728 authorized", count: 8, staff: [...formation, ["Other staff", "5 posts"]],
      roles: { Captain: 1, Lieutenants: 2, Ensign: 1, Sergeants: 4, Corporals: 4, "Drummers or fifers": 2, Privates: 76 },
      sources: [["Georgia Provincial Congress · Continental resolution of 4 November 1775",
        "https://dlg.usg.edu/record/g-hi_g-hiia_collectionsofgeo51sava?canvas=93&w=4578&x=2107&y=1788"]]
    }
  };
  units.MD = {
    "Baltimore Independent Cadets": {
      summary: "Mordecai Gist’s independent company drilled in Baltimore. Its members supplied their own weapons, equipment and uniforms.",
      note: "The founding charter dates from 3 December 1774. Members of the company went on to serve as officers in Maryland’s field units.",
      strength: "Independent militia", count: 1, staff: [["Commander", "Mordecai Gist"], ["Station", "Baltimore"]],
      companies: [{ title: "Independent Cadets", captain: "Mordecai Gist" }],
      roles: { "Charter members": 60 },
      companyNote: "The silhouettes represent the 60 founding members, including Gist. The charter gives no separate 1775 muster strength.",
      sources: [["Maryland Military Department · Articles of Incorporation of the Baltimore Independent Cadets",
        "https://military.maryland.gov/Documents/250th%20pamphlet%20final%20%281%29.pdf#page=7"]]
    }
  };

  const jersey = {
    count: 8, roles: october, sources: [congress, register],
    companyNote: "The chart follows Congress’s 9 October establishment. New Jersey also commissioned second lieutenants during recruitment.",
    note: "The captains appear in order of their 1775 commission dates in the New Jersey register."
  };
  units.NJ = {
    "1st New Jersey Regiment": {
      ...jersey,
      summary: "William Alexander, Lord Stirling, commanded the Eastern Battalion. Its eight companies assembled at Elizabethtown and Perth Amboy in the fall of 1775.",
      staff: [["Colonel", "William Alexander"], ["Lieutenant colonel", "William Winds"], ["Major", "William D’Hart"],
        ["Paymaster", "Aaron Ogden"], ["Quartermaster", "Matthias Halsted"], ["Surgeon", "William M. Barnet"]],
      companies: ["Joseph Morris", "Silas Howell", "John Conway", "John Polhemus", "Joseph Meeker", "Andrew M’Mires", "Elias Longstreet", "Daniel Piatt"]
    },
    "2nd New Jersey Regiment": {
      ...jersey,
      summary: "William Maxwell commanded the Western Battalion. New Jersey raised its eight companies in the fall of 1775.",
      staff: [["Colonel", "William Maxwell"], ["Lieutenant colonel", "Israel Shreve"], ["Major", "David Rhea"],
        ["Paymaster", "Capt. William Shute"], ["Surgeon", "James Holmes"], ["Surgeon’s mate", "Abraham Appleton"]],
      companies: ["William Faulkner", "Joseph Brearley", "James Lawrie", "William Shute", "Richard Howell", "John B. Scott", "Joseph Stout", "Archibald Shaw"]
    }
  };

  units.PA = {
    "1st Pennsylvania Battalion": {
      summary: "John Bull assumed command at Philadelphia on 26 November 1775. The battalion drew eight companies from the city and the counties of Philadelphia, Bucks, Berks and Northampton.",
      note: "The company sequence follows the captains’ order of rank in the battalion’s November orders.",
      count: 8, roles: october,
      staff: [["Colonel", "John Bull"], ["Lieutenant colonel", "James Irvine"], ["Major", "Anthony James Morris"]],
      companies: ["William Allen Jr.", "Jonathan Jones", "William Williams", "Josiah Harmar", "Thomas Dorsey", "William Jenkins", "Augustin Willet", "Marien Lamar"],
      sources: [["Pennsylvania Archives · First Pennsylvania Battalion, orders and roster, pp. 56–67", paRolls + "62"], congress]
    },
    "Pennsylvania Rifle Regiment": {
      summary: "William Thompson’s riflemen came from seven counties. Congress first called for six Pennsylvania companies on 14 June. The regiment grew to nine companies by July.",
      note: "Congress accepted both Lancaster County companies on 11 July. The chart groups companies by recruiting county.",
      staff: [["Colonel", "William Thompson"], ["Lieutenant colonel", "Edward Hand"], ["Major", "Robert Magaw"], ["Adjutant", "David Ziegler"]],
      count: 9, roles: rifle,
      companies: [
        ["James Chambers", "Cumberland"], ["William Hendricks", "Cumberland"], ["Michael Doudel", "York"],
        ["James Ross", "Lancaster"], ["Matthew Smith", "Lancaster"], ["John Lowdon", "Northumberland"],
        ["Robert Cluggage", "Bedford"], ["George Nagel", "Berks"], ["Abraham Miller", "Northampton"]
      ].map(([captain, county]) => ({ captain, note: county + " County" })),
      sources: [["Pennsylvania Archives · Thompson’s Battalion of Riflemen, company origins and returns", paRolls + "9"]]
    }
  };
  // Brackets in the State Archives index identify attributed names.
  const bucks = [
    ["Bedminster", "Robert Robinson", "10 August"], ["Bensalem", "John Jarvis", "19 August", true],
    ["Bristol", null, "9 October", false, "Major Joseph McIlvain"], ["Buckingham", null, "August, date uncertain"],
    ["Buckingham and Wrightstown", "John Lacey", "21 August"], ["Falls", "Thomas Harvey", "21 August"],
    ["Hilltown", null, "August, date uncertain"], ["Lower Makefield", "Peter Vansant", "19 August", true],
    ["Middletown", "Augustin Willet", "21 August", true], ["New Britain", null, "August, date uncertain"],
    ["Newtown", "Francis Murray", "21 August", true], ["Northampton", "Henry Lott", "19 August", true],
    ["Plumstead", "William McCalla", "21 August", true], ["Solebury", "George Wall", "19 August"],
    ["Southampton", "John Folwell", "19 August", true], ["Upper Makefield", null, "19 August"],
    ["Warminster", null, "August, date uncertain", false, "Major Beatty"], ["Warrington", null, "19 August"],
    ["Warwick", null, "21 August"]
  ];
  for (const [town, captain, date, attributed, major] of bucks) {
    units.PA[town + " Company, Bucks County Associators"] = {
      summary: "The Pennsylvania State Archives lists this volunteer company in the 1775 Bucks County returns.",
      note: major ? "The archive indexes the return under " + major + ". It gives no company captain." :
        attributed ? "The archive brackets the captain’s name, indicating an attribution." :
        captain ? "The township return names the captain. The county’s volunteer companies preceded compulsory militia service." :
        "The archive leaves the captain unidentified.",
      strength: "Bucks County", count: 1,
      staff: [["Return", date], [major ? "Listed officer" : "Captain", major || (captain ? captain + (attributed ? " (attributed)" : "") : "Name unrecorded")]],
      companies: [{ title: town + " Company", captain: captain ? captain + (attributed ? " ?" : "") : null }],
      roles: { Captain: 1, Lieutenants: 2, Ensign: 1, Sergeants: 4, Corporals: 4, Clerk: 1, Drummer: 1, Fifer: 1, Privates: 68 },
      companyNote: "This is the militia model Pennsylvania approved on 28 July. Actual township turnout varied.",
      sources: [["Morton L. Montgomery · Pennsylvania’s adoption of the congressional militia plan, p. 48",
        "https://cdn.website-editor.net/020d9c979f77483189db333592c7de7f/files/uploaded/History%2520of%2520Berks%2520County%252C%2520Pennsylvania%252C%2520in%2520the%2520Revolution%252C%2520from%25201774%2520to%25201783.pdf#page=48"]]
    };
  }

  const vaSources = [
    ["Third Virginia Convention · Regular and minute companies, August 1775", "https://research.colonialwilliamsburg.org/DigitalLibrary/view/index.cfm?doc=ResearchReports%5CRR0049.xml"],
    ["Virginia’s 1775 regular companies · Districts, commanders and deployments", "https://allthingsliberty.com/2022/09/virginias-1775-regular-company-level-military-force-structure/"],
    ["History of Virginia · Field officers of both regiments", "https://upload.wikimedia.org/wikipedia/commons/7/7e/History_of_Virginia.._%28IA_historyofvirgini02bruc%29.pdf#page=167"]
  ];
  const culpeper = ["Culpeper 250 · District muster and company commanders", "https://culpeperva250.com/the-largest-muster-and-deployment-site-in-1775-virginia/"];
  const vaStaff = [["Adjutant", "1 post"], ["Quartermaster", "1 post"], ["Chaplain", "1 post"],
    ["Medical staff", "Surgeon and two mates"], ["Sergeant major", "1 post"]];
  const regular = { roles: { Captain: 1, Lieutenants: 2, Ensign: 1, Sergeants: 3, Drummer: 1, Fifer: 1, "Rank and file": 68 },
    companyNote: "The August ordinance puts 68 men in the rank and file of each regular company. It lists no separate corporal allowance." };
  const minute = { count: 10, sources: vaSources, roles: { Captain: 1, Lieutenant: 1, Ensign: 1, Sergeants: 2, Drummer: 1, Fifer: 1, "Rank and file": 50 },
    companyNote: "Virginia’s August ordinance allowed ten companies of 50 rank and file plus officers, sergeants and musicians in a standard district battalion." };
  units.VA = {
    "1st Virginia Regiment": {
      ...regular, count: 8, sources: [...vaSources, culpeper],
      summary: "Patrick Henry commanded eight companies of Virginia regulars. The regiment formed at Williamsburg in October 1775.",
      note: "The companies appear by recruiting district. John Green commanded Culpeper’s regular rifle company, distinct from the district’s minute battalion.",
      staff: [["Colonel", "Patrick Henry"], ["Lieutenant colonel", "William Christian"], ["Major", "Francis Eppes"], ["Paymaster", "1 post"], ...vaStaff],
      companies: [
        { captain: "John Markham", note: "Amelia" }, { captain: "John Green", note: "Culpeper", arm: "light", officers: [["1st Lt.", "Richard Taylor"], ["2nd Lt.", "John Eustice"]] },
        { captain: "John Sayers", note: "Gloucester" }, { captain: "John Fleming", note: "Henrico" },
        { captain: "Robert Ballard", note: "Mecklenburg" }, { captain: "William Campbell", note: "Pittsylvania" },
        { captain: "William Davies", note: "Princess Anne" }, { captain: "George Gibson", note: "West Augusta" }]
    },
    "2nd Virginia Regiment": {
      ...regular, count: 7, sources: vaSources,
      summary: "William Woodford commanded seven companies of regulars. Six operated south of the James River. Morgan Alexander’s company served on the Virginia Peninsula.",
      note: "The list follows the recruiting districts of 1775. The December return near Norfolk covers only the force in that theater.",
      staff: [["Colonel", "William Woodford"], ["Lieutenant colonel", "Charles Scott"], ["Major", "Alexander Spotswood"], ["Paymaster", "1 post"], ...vaStaff],
      companies: [["Morgan Alexander", "Berkeley"], ["William Fontaine", "Buckingham"], ["William Taliaferro", "Caroline"],
        ["George Nicholas", "Elizabeth City"], ["Richard Parker", "Lancaster"], ["George Johnston", "Prince William"],
        ["Richard Kidder Meade", "Southampton"]].map(([captain, note]) => ({ captain, note }))
    },
    "Culpepper Minute Battalion": {
      ...minute, sources: [...vaSources, culpeper],
      summary: "The Culpeper district drew ten minute companies from Culpeper, Fauquier and Orange counties. They mustered at Philip Clayton’s field in September.",
      note: "The December return spells the name Culpepper. Only part of the battalion served near Norfolk. The chart follows the district roster.",
      staff: [["Colonel", "Lawrence Taliaferro"], ["Lieutenant colonel", "Edward Stevens"], ["Major", "Thomas Marshall"], ...vaStaff],
      companies: ["Abraham Buford", "John Jameson", "William McClanahan", "William Blackwell", "John Chilton", "William Pickett",
        "William Payne", "James Scott", "John Williams", "Joseph Spencer"].map((captain, i) => ({ captain, note: (i < 3 ? "Culpeper" : i < 8 ? "Fauquier" : "Orange") + " County" }))
    },
    "Southern Minute Battalion": {
      ...minute, strength: "District model",
      summary: "The December return near Norfolk lists a Southern Minute Battalion. Virginia drew minute companies from several districts for this campaign.",
      note: "The return gives a field strength but does not identify ten individual companies. These positions illustrate the authorized district organization. The officers in the return cannot be assigned to specific companies.",
      staff: [...formation, ...vaStaff]
    }
  };
})();
