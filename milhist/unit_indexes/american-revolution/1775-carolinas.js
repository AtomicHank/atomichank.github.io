// Carolina appointments and company establishments for 1775.
// Militia captains are selected by service year. Their number is not a regimental company total.
(() => {
  window.rosters1775 = window.rosters1775 || {};
  const reference1 = ["North Carolina Colonial Records, vol. 10, pp. 186–188, regimental appointments", "https://www.carolana.com/NC/Documents/The_Colonial_Records_of_North_Carolina_Vol_X.pdf#page=224"];
  const reference2 = ["R. K. Wright Jr., The Continental Army, p. 71", "https://history.army.mil/portals/143/Images/Publications/catalog/60-4-1.pdf#page=91"];
  const ncLineNote = "The 500 men allocated by the Provincial Congress correspond to 50 rank and file in each company. Wright lists the officers and sergeants separately.";
  const ncLineRoles = {"Captain":1,"Lieutenant":1,"Ensign":1,"Sergeants":3,"Rank and file":50};
  const ncRules = ["North Carolina Colonial Records, vol. 10, p. 200, militia musters and officers", "https://www.carolana.com/NC/Documents/The_Colonial_Records_of_North_Carolina_Vol_X.pdf#page=238"];
  const ncCommissions = ["North Carolina Colonial Records, vol. 10, pp. 205–207, field officers", "https://www.carolana.com/NC/Documents/The_Colonial_Records_of_North_Carolina_Vol_X.pdf#page=243"];
  const ncCaptains = ["J. D. Lewis, North Carolina captains", "https://www.carolana.com/NC/Revolution/nc_patriot_military_captains.html"];
  const reference3 = ["North Carolina Colonial Records, vol. 10, p. 357, division of Pasquotank", "https://www.carolana.com/NC/Documents/The_Colonial_Records_of_North_Carolina_Vol_X.pdf#page=395"];
  const ncCaptainsNote = "The captain list covers 1775 and may include changes of command. The militia rules required monthly company musters but gave no company strength or regimental company total.";
  const ncMilitiaOfficers = {"Captain":1,"Lieutenant":1,"Ensign":1};
  const reference4 = ["North Carolina Colonial Records, vol. 10, p. 294, division of Rowan", "https://www.carolana.com/NC/Documents/The_Colonial_Records_of_North_Carolina_Vol_X.pdf#page=332"];
  const ncUnknownNote = "The sources do not identify a company commander for 1775. The militia rules required monthly company musters but gave no company strength or regimental company total.";
  const ncCountyOfficers = "County committees chose company officers. The field officers appointed the adjutant, who attended county and company musters.";
  const sharedNote5 = "The regiment sent militia to Great Bridge in Virginia on 9 December.";
  const captainOnly = {"Captain":1};
  const sharedNote6 = "The regiment sent men into South Carolina in December for Great Cane Brake and the Snow Campaign.";
  const reference7 = ["William Moultrie’s general orders, 21 June 1775", "https://ldsgenealogy.com/SC/books/Documentary-history-of-the-American-revolution-consisting-of-letters-and-papers-relating-to-the-contest-for-liberty-chiefly-in-South-Carolina-from-originals-in-the-possession-of-the-editor-V1-part-11.htm"];
  const reference8 = ["South Carolina Council of Safety, 17–21 June 1775", "https://upload.wikimedia.org/wikipedia/commons/9/9f/Collections_of_the_South_Carolina_Historical_Society_%28IA_collectionsofsou02sout_0%29.pdf#page=45"];
  const reference9 = ["R. K. Wright Jr., The Continental Army, pp. 72–73", "https://history.army.mil/portals/143/Images/Publications/catalog/60-4-1.pdf#page=92"];
  const reference10 = ["J. D. Lewis, provincial troops", "https://www.carolana.com/SC/Revolution/revolution_state_troops_sc.html"];
  const sharedNote11 = "Dividing the 750 authorized rank and file among ten companies gives 75 per company. The Council of Safety limited June recruiting to 50 men per company. South Carolina permitted recruiting to full strength in February 1776.";
  const scFootNote = "The captains follow William Moultrie’s orders of 21 June. The 1775 establishment continued while South Carolina and Congress negotiated the transfer.";
  const scLineRoles = {"Captain":1,"First lieutenant":1,"Second lieutenant":1,"Rank and file":75};
  const scCaptains = ["J. D. Lewis, South Carolina captains", "https://www.carolana.com/SC/Revolution/patriot_military_sc_captains.htm"];
  const scOrganization = ["J. D. Lewis, 21 November organization", "https://www.carolana.com/SC/Revolution/revolution_sc_troops_1775_11_21.html"];
  const reference12 = ["J. D. Lewis, South Carolina lieutenants", "https://www.carolana.com/SC/Revolution/patriot_military_sc_lieutenants.htm"];
  const sharedNote13 = "The roster lists the officers associated with each company in 1775. Service dates may differ. Neither the total company count nor the number of men in each company is known.";
  const scLtColonels = ["J. D. Lewis, South Carolina lieutenant colonels", "https://www.carolana.com/SC/Revolution/patriot_military_sc_lt_colonels.htm"];
  const scMajors = ["J. D. Lewis, South Carolina majors", "https://www.carolana.com/SC/Revolution/patriot_military_sc_majors.htm"];
  const reference14 = ["J. D. Lewis, South Carolina ensigns", "https://www.carolana.com/SC/Revolution/patriot_military_sc_ensigns.htm"];
  const scTraining = "South Carolina’s district and county militia trained locally and furnished companies for service on call.";
  const reference15 = ["J. D. Lewis, South Carolina colonels", "https://www.carolana.com/SC/Revolution/patriot_military_sc_colonels.htm"];
  const sharedNote16 = "Only the captain is identified for each company shown. The total company count and the number of men in each company are unknown.";
  const sharedNote17 = "The regiment sent men to Ninety-Six in November and the Snow Campaign in December.";

  window.rosters1775.NC = {
    "1st North Carolina Regiment": {
      summary: "The Provincial Congress appointed Colonel James Moore and his officers on 1 September 1775. The regiment formed ten companies at Salisbury and Wilmington.",
      note: "The minutes list lieutenants and ensigns separately, without assigning them to individual captains. The regiment reorganized into eight companies on 4 January 1776.",
      strength: "500 men authorized",
      staff: [["Colonel","James Moore"], ["Lieutenant colonel","Francis Nash"], ["Major","Thomas Clark"], ["Adjutant","William Williams"], ["Surgeon","Isaac Guion"]],
      count: 10,
      companies: [
        "William Davis",
        "Thomas Allen",
        "Alfred Moore",
        "Caleb Grainger",
        "William Pickett",
        "Robert Rowan",
        "John Walker",
        "Henry Dixon",
        "George Davidson",
        "William Green"
      ],
      roles: ncLineRoles,
      companyNote: ncLineNote,
      sources: [reference1, reference2, ["J. D. Lewis, 1st North Carolina Regiment","https://www.carolana.com/NC/Revolution/revolution_nc_first_regiment.html"]]
    },
    "2nd North Carolina Regiment": {
      summary: "The Provincial Congress appointed Colonel Robert Howe and his officers on 1 September 1775. The regiment formed ten companies at Salisbury, Edenton and New Bern.",
      note: "John White served as first captain and adjutant. The minutes list lieutenants and ensigns separately, without assigning them to individual captains. The regiment reorganized into eight companies on 4 January 1776.",
      strength: "500 men authorized",
      staff: [["Colonel","Robert Howe"], ["Lieutenant colonel","Alexander Martin"], ["Major","John Patten"], ["Adjutant","John White"], ["Surgeon","William Pasteur"]],
      count: 10,
      companies: [
        "John White",
        "James Blount",
        "Michael Payne",
        "Simon Bright",
        "John Armstrong",
        "Henry Irwin Toole",
        "Hardy Murfree",
        "Charles Crawford",
        "Nathaniel Keais",
        "John Walker"
      ],
      roles: ncLineRoles,
      companyNote: ncLineNote,
      sources: [reference1, reference2, ["J. D. Lewis, 2nd North Carolina Regiment","https://www.carolana.com/NC/Revolution/revolution_nc_second_regiment.html"]]
    },
    "1st Pasquotank County Regiment": {
      summary: "The original Pasquotank regiment became the 1st on 22 December 1775. The field officers shown here received their appointments before the division.",
      note: "Selby Harney served under John Lowery in the county militia. His company’s assignment after the December division is unclear.",
      staff: [["Colonel","John Lowery"], ["Lieutenant colonel","Isaac Gregory"], ["First major","Dempsey Burgess"], ["Second major","Joshua Campbell"]],
      count: null,
      companies: ["Selby Harney"],
      roles: ncMilitiaOfficers,
      partialRoles: true,
      companyNote: ncCaptainsNote,
      sources: [
        ["J. D. Lewis, 1st Pasquotank County Regiment","https://www.carolana.com/NC/Revolution/nc_pasquotank_county_regiment.html"],
        ncRules,
        ncCommissions,
        ncCaptains,
        reference3
      ]
    },
    "1st Rowan County Regiment": {
      summary: "The original Rowan regiment became the 1st on 22 October 1775. The field officers shown here received their appointments in September.",
      note: "The county committee nominated David Caldwell and David Smith as captains on 11 November. A nomination alone does not establish that a company mustered.",
      staff: [["Colonel","Griffith Rutherford"], ["Lieutenant colonel","Francis Locke"], ["First major","John Dobbins"], ["Second major","James Brandon"]],
      count: null,
      companies: ["David Caldwell", "David Smith"],
      roles: ncMilitiaOfficers,
      partialRoles: true,
      companyNote: ncCaptainsNote,
      sources: [
        ["J. D. Lewis, 1st Rowan County Regiment","https://www.carolana.com/NC/Revolution/nc_rowan_county_regiment.html"],
        ncRules,
        ncCommissions,
        ncCaptains,
        reference4
      ]
    },
    "2nd Pasquotank County Regiment": {
      summary: "On 22 December 1775 the Provincial Council assigned the militia north of the Pasquotank River to a second regiment. This area later became Camden County.",
      note: "Isaac Gregory and Dempsey Burgess had held field commissions in the undivided county regiment in September.",
      staff: [["Colonel","Isaac Gregory"], ["Lieutenant colonel","Dempsey Burgess"]],
      count: null,
      companies: [],
      roles: ncMilitiaOfficers,
      partialRoles: true,
      companyNote: ncUnknownNote,
      sources: [["J. D. Lewis, 2nd Pasquotank County Regiment","https://www.carolana.com/NC/Revolution/nc_2nd_pasquotank_county_regiment.html"], ncRules, reference3]
    },
    "2nd Rowan County Regiment": {
      summary: "The 2nd Rowan formed on 22 October 1775 from the western part of the county. Much of its territory later became Burke County.",
      note: "The November captain nominations included Conrad Rudolph. Christopher Beekman and Charles McDowell also appear in the records as company officers before their field appointments.",
      staff: [["Colonel","Adlai Osborne"]],
      count: null,
      companies: ["Robert Holmes", "Thomas Kennedy", "William Moon", "Conrad Rudolph", "Joseph White"],
      roles: ncMilitiaOfficers,
      partialRoles: true,
      companyNote: ncCaptainsNote,
      sources: [
        ["J. D. Lewis, 2nd Rowan County Regiment","https://www.carolana.com/NC/Revolution/nc_2nd_rowan_county_regiment.html"],
        ncRules,
        ncCaptains,
        reference4,
        ["North Carolina Colonial Records, vol. 10, p. 319, Rowan companies","https://www.carolana.com/NC/Documents/The_Colonial_Records_of_North_Carolina_Vol_X.pdf#page=357"]
      ]
    },
    "Anson County Regiment": {
      summary: "The Provincial Congress appointed Anson County’s field officers on 9 September 1775.",
      note: "The captain index distinguishes Captain David Love from the second major of the same name.",
      staff: [["Colonel","Samuel Spencer"], ["Lieutenant colonel","Charles Medlock"], ["First major","James Auld"], ["Second major","David Love"]],
      count: null,
      companies: ["John DeJarnette", "David Love", "John Speed"],
      roles: ncMilitiaOfficers,
      partialRoles: true,
      companyNote: ncCaptainsNote,
      sources: [["J. D. Lewis, Anson County Regiment","https://www.carolana.com/NC/Revolution/nc_anson_county_regiment.html"], ncRules, ncCommissions, ncCaptains]
    },
    "Beaufort County Regiment": {
      summary: "The Provincial Congress appointed Beaufort County’s field officers on 9 September 1775.",
      note: ncCountyOfficers,
      staff: [["Colonel","James Bonner"], ["Lieutenant colonel","Thomas Bonner, Jr."], ["First major","Roger Ormond"], ["Second major","William Brown"]],
      count: null,
      companies: [],
      roles: ncMilitiaOfficers,
      partialRoles: true,
      companyNote: ncUnknownNote,
      sources: [["J. D. Lewis, Beaufort County Regiment","https://www.carolana.com/NC/Revolution/nc_beaufort_county_regiment.html"], ncRules, ncCommissions]
    },
    "Bertie County Regiment": {
      summary: "The Provincial Congress appointed Bertie County’s field officers on 9 September 1775.",
      note: ncCountyOfficers,
      staff: [["Colonel","Thomas Whitmell"], ["Lieutenant colonel","Thomas Pugh"], ["First major","James Moore"], ["Second major","Arthur Brown"]],
      count: null,
      companies: [],
      roles: ncMilitiaOfficers,
      partialRoles: true,
      companyNote: ncUnknownNote,
      sources: [["J. D. Lewis, Bertie County Regiment","https://www.carolana.com/NC/Revolution/nc_bertie_county_regiment.html"], ncRules, ncCommissions]
    },
    "Bladen County Regiment": {
      summary: "The Bladen County Regiment dates from 16 July 1775. The Provincial Congress appointed the field officers on 9 September 1775.",
      note: ncCountyOfficers,
      staff: [["Colonel","Thomas Robeson, Jr."], ["Lieutenant colonel","Thomas Brown"], ["First major","Thomas Owen"], ["Second major","James Richardson"]],
      count: null,
      companies: [
        "Thomas Amis",
        "Richard Bard",
        "Maturin Colville",
        "William Davis",
        "Josiah Hendon",
        {"captain":"William Moore","title":"Light Horse Company","arm":"cav","roles":{"Captain":1},"note":"The record identifies the captain. The size of this company is unknown."},
        "John Turner"
      ],
      roles: ncMilitiaOfficers,
      partialRoles: true,
      companyNote: ncCaptainsNote,
      sources: [["J. D. Lewis, Bladen County Regiment","https://www.carolana.com/NC/Revolution/nc_bladen_county_regiment.html"], ncRules, ncCommissions, ncCaptains]
    },
    "Brunswick County Regiment": {
      summary: "The Brunswick County Regiment dates from March 1775. The Provincial Congress appointed the field officers on 9 September 1775.",
      note: "Brunswick militia took part in operations around Fort Johnston in July and November.",
      staff: [["Colonel","John Davis"], ["Lieutenant colonel","Thomas Davis"], ["First major","Richard Quince, Jr."], ["Second major","Parker Quince"]],
      count: null,
      companies: [],
      roles: ncMilitiaOfficers,
      partialRoles: true,
      companyNote: ncUnknownNote,
      sources: [["J. D. Lewis, Brunswick County Regiment","https://www.carolana.com/NC/Revolution/nc_brunswick_county_regiment.html"], ncRules, ncCommissions]
    },
    "Bute County Regiment": {
      summary: "The Provincial Congress appointed Bute County’s field officers on 9 September 1775.",
      note: ncCountyOfficers,
      staff: [["Colonel","William Person"], ["Lieutenant colonel","Philemon Hawkins, Jr."], ["First major","William Alston"], ["Second major","Thomas Sherwood"]],
      count: null,
      companies: ["James Denton", "James Garrison"],
      roles: ncMilitiaOfficers,
      partialRoles: true,
      companyNote: ncCaptainsNote,
      sources: [["J. D. Lewis, Bute County Regiment","https://www.carolana.com/NC/Revolution/nc_bute_county_regiment.html"], ncRules, ncCommissions, ncCaptains]
    },
    "Carteret County Regiment": {
      summary: "The Provincial Congress appointed Carteret County’s field officers on 9 September 1775.",
      note: ncCountyOfficers,
      staff: [["Colonel","William Thompson"], ["Lieutenant colonel","Solomon Shepherd"], ["First major","Thomas Chadwick"], ["Second major","Malachi Bell"]],
      count: null,
      companies: [],
      roles: ncMilitiaOfficers,
      partialRoles: true,
      companyNote: ncUnknownNote,
      sources: [["J. D. Lewis, Carteret County Regiment","https://www.carolana.com/NC/Revolution/nc_carteret_county_regiment.html"], ncRules, ncCommissions]
    },
    "Chatham County Regiment": {
      summary: "The Provincial Congress appointed Chatham County’s field officers on 9 September 1775.",
      note: "The provincial minutes name Mial Scurlock as first major. The captain index also records his company service, without giving a date for the change.",
      staff: [["Colonel","Ambrose Ramsey"], ["Lieutenant colonel","Jeduthan Harper"], ["First major","Mial Scurlock"], ["Second major","Elisha Cain"]],
      count: null,
      companies: [{"captain":"Mial Scurlock","title":"Infantry Company"}],
      roles: ncMilitiaOfficers,
      partialRoles: true,
      companyNote: ncCaptainsNote,
      sources: [["J. D. Lewis, Chatham County Regiment","https://www.carolana.com/NC/Revolution/nc_chatham_county_regiment.html"], ncRules, ncCommissions, ncCaptains]
    },
    "Chowan County Regiment": {
      summary: "The Provincial Congress appointed Chowan County’s field officers on 9 September 1775.",
      note: ncCountyOfficers,
      staff: [["Colonel","Thomas Bonner"], ["Lieutenant colonel","James Blount"], ["First major","Thomas Benbury"], ["Second major","Jacob Hunter"]],
      count: null,
      companies: [],
      roles: ncMilitiaOfficers,
      partialRoles: true,
      companyNote: ncUnknownNote,
      sources: [["J. D. Lewis, Chowan County Regiment","https://www.carolana.com/NC/Revolution/nc_chowan_county_regiment.html"], ncRules, ncCommissions]
    },
    "Craven County Regiment": {
      summary: "The Craven County Regiment dates from 8 June 1775. The Provincial Congress appointed the field officers on 9 September 1775.",
      note: ncCountyOfficers,
      staff: [["Colonel","Joseph Leech"], ["Lieutenant colonel","John Bryan, Sr."], ["First major","John Benners"], ["Second major","Frederick Becton"]],
      count: null,
      companies: [],
      roles: ncMilitiaOfficers,
      partialRoles: true,
      companyNote: ncUnknownNote,
      sources: [["J. D. Lewis, Craven County Regiment","https://www.carolana.com/NC/Revolution/nc_craven_county_regiment.html"], ncRules, ncCommissions]
    },
    "Cumberland County Regiment": {
      summary: "The Provincial Congress appointed Cumberland County’s field officers on 9 September 1775.",
      note: ncCountyOfficers,
      staff: [["Colonel","Thomas Rutherford"], ["Lieutenant colonel","Alexander McAllister"], ["First major","Duncan McNeill"], ["Second major","Alexander McDonald"]],
      count: null,
      companies: ["Arthur Council", "Ebenezer Folsome", "Israel Folsome"],
      roles: ncMilitiaOfficers,
      partialRoles: true,
      companyNote: ncCaptainsNote,
      sources: [
        ["J. D. Lewis, Cumberland County Regiment","https://www.carolana.com/NC/Revolution/nc_cumberland_county_regiment.html"],
        ncRules,
        ncCommissions,
        ncCaptains
      ]
    },
    "Currituck County Regiment": {
      summary: "The Provincial Congress appointed Currituck County’s field officers on 9 September 1775.",
      note: sharedNote5,
      staff: [["Colonel","Samuel Jarvis"], ["Lieutenant colonel","Dennis Dauge"], ["First major","Taylor Jones"], ["Second major","John Nicholson"]],
      count: null,
      companies: ["William Ferity", "Nathan Poyner"],
      roles: ncMilitiaOfficers,
      partialRoles: true,
      companyNote: ncCaptainsNote,
      sources: [["J. D. Lewis, Currituck County Regiment","https://www.carolana.com/NC/Revolution/nc_currituck_county_regiment.html"], ncRules, ncCommissions, ncCaptains]
    },
    "Dobbs County Regiment": {
      summary: "The Provincial Congress appointed Dobbs County’s field officers on 9 September 1775.",
      note: ncCountyOfficers,
      staff: [["Colonel","Abraham Sheppard, Sr."], ["Lieutenant colonel","Thomas Torrans"], ["First major","Martin Caswell"], ["Second major","William McKinnie"]],
      count: null,
      companies: ["Jesse Cobb", "William Fellows", "John Garland", "Joseph Green"],
      roles: ncMilitiaOfficers,
      partialRoles: true,
      companyNote: ncCaptainsNote,
      sources: [["J. D. Lewis, Dobbs County Regiment","https://www.carolana.com/NC/Revolution/nc_dobbs_county_regiment.html"], ncRules, ncCommissions, ncCaptains]
    },
    "Duplin County Regiment": {
      summary: "The Provincial Congress appointed Duplin County’s field officers on 9 September 1775.",
      note: ncCountyOfficers,
      staff: [["Colonel","James Kenan"], ["Lieutenant colonel","Richard Clinton"], ["First major","Thomas Routledge"], ["Second major","James Moore"]],
      count: null,
      companies: ["William Dickson", "Francis Hill", "Gabriel Holmes", "Michael King", "John Treadwell", "Frederick Wells"],
      roles: ncMilitiaOfficers,
      partialRoles: true,
      companyNote: ncCaptainsNote,
      sources: [["J. D. Lewis, Duplin County Regiment","https://www.carolana.com/NC/Revolution/nc_duplin_county_regiment.html"], ncRules, ncCommissions, ncCaptains]
    },
    "Edgecombe County Regiment": {
      summary: "The Provincial Congress appointed Edgecombe County’s field officers on 9 September 1775.",
      note: ncCountyOfficers,
      staff: [["Colonel","William Haywood"], ["Lieutenant colonel","Sherwood Haywood"], ["First major","Joseph Moore"], ["Second major","Henry Horne, Jr."]],
      count: null,
      companies: [],
      roles: ncMilitiaOfficers,
      partialRoles: true,
      companyNote: ncUnknownNote,
      sources: [["J. D. Lewis, Edgecombe County Regiment","https://www.carolana.com/NC/Revolution/nc_edgecombe_county_regiment.html"], ncRules, ncCommissions]
    },
    "Granville County Regiment": {
      summary: "The Provincial Congress appointed Granville County’s field officers on 9 September 1775.",
      note: ncCountyOfficers,
      staff: [["Colonel","Joseph Taylor"], ["Lieutenant colonel","Charles Rust Eaton"], ["First major","Samuel Smith"], ["Second major","William Williams"]],
      count: null,
      companies: ["Cuthbert Hudson", "Thomas Satterwhite"],
      roles: ncMilitiaOfficers,
      partialRoles: true,
      companyNote: ncCaptainsNote,
      sources: [["J. D. Lewis, Granville County Regiment","https://www.carolana.com/NC/Revolution/nc_granville_county_regiment.html"], ncRules, ncCommissions, ncCaptains]
    },
    "Guilford County Regiment": {
      summary: "The Provincial Congress appointed Guilford County’s field officers on 9 September 1775.",
      note: ncCountyOfficers,
      staff: [["Colonel","Ransom Sutherland"], ["Lieutenant colonel","James Martin"], ["First major","John Paisley"], ["Second major","John Tate"]],
      count: null,
      companies: ["Arthur Forbis"],
      roles: ncMilitiaOfficers,
      partialRoles: true,
      companyNote: ncCaptainsNote,
      sources: [["J. D. Lewis, Guilford County Regiment","https://www.carolana.com/NC/Revolution/nc_guilford_county_regiment.html"], ncRules, ncCommissions, ncCaptains]
    },
    "Halifax County Regiment": {
      summary: "The Provincial Congress appointed Halifax County’s field officers on 9 September 1775.",
      note: ncCountyOfficers,
      staff: [["Colonel","John Bradford"], ["Lieutenant colonel","William Alston"], ["First major","David Sumner"], ["Second major","Egbert Haywood"]],
      count: null,
      companies: [],
      roles: ncMilitiaOfficers,
      partialRoles: true,
      companyNote: ncUnknownNote,
      sources: [["J. D. Lewis, Halifax County Regiment","https://www.carolana.com/NC/Revolution/nc_halifax_county_regiment.html"], ncRules, ncCommissions]
    },
    "Hertford County Regiment": {
      summary: "The Provincial Congress appointed Hertford County’s field officers on 9 September 1775.",
      note: sharedNote5,
      staff: [["Colonel","Benjamin Wynns"], ["Lieutenant colonel","Matthias Brickell, Jr."], ["First major","Lawrence Baker"], ["Second major","George Lytle"]],
      count: null,
      companies: [],
      roles: ncMilitiaOfficers,
      partialRoles: true,
      companyNote: ncUnknownNote,
      sources: [["J. D. Lewis, Hertford County Regiment","https://www.carolana.com/NC/Revolution/nc_hertford_county_regiment.html"], ncRules, ncCommissions]
    },
    "Hyde County Regiment": {
      summary: "The Provincial Congress appointed Hyde County’s field officers on 9 September 1775.",
      note: ncCountyOfficers,
      staff: [["Colonel","Rotheas Latham"], ["Lieutenant colonel","Benjamin Parmelin"], ["First major","William Russell"], ["Second major","Thomas Jones"]],
      count: null,
      companies: [],
      roles: ncMilitiaOfficers,
      partialRoles: true,
      companyNote: ncUnknownNote,
      sources: [["J. D. Lewis, Hyde County Regiment","https://www.carolana.com/NC/Revolution/nc_hyde_county_regiment.html"], ncRules, ncCommissions]
    },
    "Johnston County Regiment": {
      summary: "The Provincial Congress appointed Johnston County’s field officers on 9 September 1775.",
      note: ncCountyOfficers,
      staff: [["Colonel","Needham Bryan"], ["Lieutenant colonel","William Bryan"], ["First major","John Smith"], ["Second major","Samuel Smith, Jr."]],
      count: null,
      companies: [],
      roles: ncMilitiaOfficers,
      partialRoles: true,
      companyNote: ncUnknownNote,
      sources: [["J. D. Lewis, Johnston County Regiment","https://www.carolana.com/NC/Revolution/nc_johnston_county_regiment.html"], ncRules, ncCommissions]
    },
    "Martin County Regiment": {
      summary: "The Provincial Congress appointed Martin County’s field officers on 9 September 1775.",
      note: ncCountyOfficers,
      staff: [["Colonel","William Williams"], ["Lieutenant colonel","Whitmell Hill"], ["First major","Thomas Wiggins"], ["Second major","Kenneth McKenzie"]],
      count: null,
      companies: [
        {"captain":"Abraham Hardy","title":"Light Horse Company","arm":"cav","roles":{"Captain":1},"note":"The record identifies the captain. The size of this company is unknown."}
      ],
      roles: captainOnly,
      partialRoles: true,
      companyNote: "The captain index identifies this mounted company. Its strength and the total number of companies remain uncertain.",
      sources: [["J. D. Lewis, Martin County Regiment","https://www.carolana.com/NC/Revolution/nc_martin_county_regiment.html"], ncRules, ncCommissions, ncCaptains]
    },
    "Mecklenburg County Regiment": {
      summary: "The Mecklenburg County Regiment dates from 31 May 1775. The Provincial Congress appointed the field officers on 9 September 1775.",
      note: sharedNote6,
      staff: [["Colonel","Thomas Polk"], ["Lieutenant colonel","Adam Alexander"], ["First major","John Phifer"], ["Second major","John Davidson"]],
      count: null,
      companies: [
        "James Alexander",
        "William Alexander",
        "John Barringer",
        "James Harris",
        "Isaac Houston",
        "James Houston",
        "Robert Irwin",
        "James Jack",
        "John McRee",
        "Caleb Phifer",
        "Moses Shelby",
        "Thomas Shelby",
        "John Springs"
      ],
      roles: ncMilitiaOfficers,
      partialRoles: true,
      companyNote: ncCaptainsNote,
      sources: [
        ["J. D. Lewis, Mecklenburg County Regiment","https://www.carolana.com/NC/Revolution/nc_mecklenburg_county_regiment.html"],
        ncRules,
        ncCommissions,
        ncCaptains
      ]
    },
    "New Hanover County Regiment": {
      summary: "The New Hanover County Regiment dates from March 1775. The Provincial Congress appointed the field officers on 9 September 1775.",
      note: ncCountyOfficers,
      staff: [["Colonel","William Purviance"], ["Lieutenant colonel","Sampson Moseley"], ["First major","William Moseley"], ["Second major","John DeVane"]],
      count: null,
      companies: ["Henry Young"],
      roles: ncMilitiaOfficers,
      partialRoles: true,
      companyNote: ncCaptainsNote,
      sources: [
        ["J. D. Lewis, New Hanover County Regiment","https://www.carolana.com/NC/Revolution/nc_new_hanover_county_regiment.html"],
        ncRules,
        ncCommissions,
        ncCaptains
      ]
    },
    "Northampton County Regiment": {
      summary: "The Provincial Congress appointed Northampton County’s field officers on 9 September 1775.",
      note: ncCountyOfficers,
      staff: [["Colonel","Allen Jones"], ["Lieutenant colonel","William Eaton"], ["First major","Jeptha Atherton"], ["Second major","Howell Edmunds"]],
      count: null,
      companies: [],
      roles: ncMilitiaOfficers,
      partialRoles: true,
      companyNote: ncUnknownNote,
      sources: [["J. D. Lewis, Northampton County Regiment","https://www.carolana.com/NC/Revolution/nc_northampton_county_regiment.html"], ncRules, ncCommissions]
    },
    "Onslow County Regiment": {
      summary: "The Provincial Congress appointed Onslow County’s field officers on 9 September 1775.",
      note: ncCountyOfficers,
      staff: [["Colonel","William Cray"], ["Lieutenant colonel","Henry Rhodes"], ["First major","Thomas Johnston"], ["Second major","James Howard"]],
      count: null,
      companies: [],
      roles: ncMilitiaOfficers,
      partialRoles: true,
      companyNote: ncUnknownNote,
      sources: [["J. D. Lewis, Onslow County Regiment","https://www.carolana.com/NC/Revolution/nc_onslow_county_regiment.html"], ncRules, ncCommissions]
    },
    "Orange County Regiment": {
      summary: "The Provincial Congress appointed Orange County’s field officers on 9 September 1775.",
      note: "The county had a single militia regiment in 1775. The split into northern and southern regiments came in April 1776.",
      staff: [["Colonel","John Hogan"], ["Lieutenant colonel","John Butler"], ["First major","William Moore"], ["Second major","Nathaniel Rochester"]],
      count: null,
      companies: ["John Doswell", "Matthew Jouett", "John Murray", "John Watson"],
      roles: ncMilitiaOfficers,
      partialRoles: true,
      companyNote: ncCaptainsNote,
      sources: [["J. D. Lewis, Orange County Regiment","https://www.carolana.com/NC/Revolution/nc_orange_county_regiment.html"], ncRules, ncCommissions, ncCaptains]
    },
    "Perquimans County Regiment": {
      summary: "The Provincial Congress appointed Perquimans County’s field officers on 9 September 1775.",
      note: sharedNote5,
      staff: [["Colonel","Miles Harvey"], ["Lieutenant colonel","William Skinner"], ["First major","Thomas Harvey"], ["Second major","Richard Clayton"]],
      count: null,
      companies: [],
      roles: ncMilitiaOfficers,
      partialRoles: true,
      companyNote: ncUnknownNote,
      sources: [["J. D. Lewis, Perquimans County Regiment","https://www.carolana.com/NC/Revolution/nc_perquimans_county_regiment.html"], ncRules, ncCommissions]
    },
    "Pitt County Regiment": {
      summary: "The Pitt County Regiment dates from about 14 July 1775. The Provincial Congress appointed the field officers on 9 September 1775.",
      note: "The captains appear in July records. James Armstrong also appears as second major in the September appointments.",
      staff: [["Colonel","John Simpson"], ["Lieutenant colonel","Robert Salter"], ["First major","George Evans"], ["Second major","James Armstrong"]],
      count: null,
      companies: ["James Armstrong", "Amos Atkinson", "William Burney", "Robert Daniel Jr.", "Henry Ellis", "Benjamin May", "George Porter", "William Tilghman"],
      roles: ncMilitiaOfficers,
      partialRoles: true,
      companyNote: ncCaptainsNote,
      sources: [["J. D. Lewis, Pitt County Regiment","https://www.carolana.com/NC/Revolution/nc_pitt_county_regiment.html"], ncRules, ncCommissions, ncCaptains]
    },
    "Surry County Regiment": {
      summary: "The Surry County Regiment dates from 26 August 1775. The Provincial Congress appointed the field officers on 9 September 1775.",
      note: ncCountyOfficers,
      staff: [["Colonel","Martin Armstrong"], ["Lieutenant colonel","Joseph Williams"], ["First major","William Hall"], ["Second major","Joseph Winston"]],
      count: null,
      companies: ["Jacob Free", "Richard Goode", "Joseph Herndon", "Jabez Jarvis", "William Shepherd", "Jesse Walton"],
      roles: ncMilitiaOfficers,
      partialRoles: true,
      companyNote: ncCaptainsNote,
      sources: [["J. D. Lewis, Surry County Regiment","https://www.carolana.com/NC/Revolution/nc_surry_county_regiment.html"], ncRules, ncCommissions, ncCaptains]
    },
    "Tryon County Regiment": {
      summary: "The Tryon County Regiment dates from 14 August 1775. The Provincial Congress appointed the field officers on 9 September 1775.",
      note: sharedNote6,
      staff: [["Colonel","William Graham"], ["Lieutenant colonel","Charles McLean"], ["First major","Thomas Beattie"], ["Second major","Frederick Hambright"]],
      count: null,
      companies: [
        {"captain":"John Barber","title":"Ranger Company","arm":"light","roles":{"Captain":1},"note":"The record identifies the captain. The size of this company is unknown."},
        "William Beekman",
        "William Chronicle",
        "James Cook",
        "John Earle",
        {"captain":"Andrew Hampton","title":"Light Horse Company","arm":"cav","roles":{"Captain":1},"note":"The record identifies the captain. The size of this company is unknown."},
        "James Johnson",
        "Ephraim McLean",
        "Robert Rankin",
        "Richard Singleton"
      ],
      roles: ncMilitiaOfficers,
      partialRoles: true,
      companyNote: ncCaptainsNote,
      sources: [["J. D. Lewis, Tryon County Regiment","https://www.carolana.com/NC/Revolution/nc_tryon_county_regiment.html"], ncRules, ncCommissions, ncCaptains]
    },
    "Tyrrell County Regiment": {
      summary: "The Provincial Congress appointed Tyrrell County’s field officers on 9 September 1775.",
      note: ncCountyOfficers,
      staff: [["Colonel","Edward Buncombe"], ["Lieutenant colonel","Benjamin Blount"], ["First major","James Long"], ["Second major","Joseph Spruill, Jr."]],
      count: null,
      companies: [],
      roles: ncMilitiaOfficers,
      partialRoles: true,
      companyNote: ncUnknownNote,
      sources: [["J. D. Lewis, Tyrrell County Regiment","https://www.carolana.com/NC/Revolution/nc_tyrrell_county_regiment.html"], ncRules, ncCommissions]
    },
    "Wake County Regiment": {
      summary: "The Provincial Congress appointed Wake County’s field officers on 9 September 1775.",
      note: ncCountyOfficers,
      staff: [["Colonel","John Hinton, Sr."], ["Lieutenant colonel","Theophilus Hunter"], ["First major","John Hinton, Jr."], ["Second major","Thomas Hines"]],
      count: null,
      companies: ["James Hinton"],
      roles: ncMilitiaOfficers,
      partialRoles: true,
      companyNote: ncCaptainsNote,
      sources: [["J. D. Lewis, Wake County Regiment","https://www.carolana.com/NC/Revolution/nc_wake_county_regiment.html"], ncRules, ncCommissions, ncCaptains]
    },
  };

  window.rosters1775.SC = {
    "1st South Carolina Regiment": {
      summary: "South Carolina raised ten companies of foot under Colonel Christopher Gadsden in June 1775. Congress later recognized their Continental service from 4 November.",
      note: scFootNote,
      strength: "750 rank and file authorized",
      staff: [["Colonel","Christopher Gadsden"], ["Lieutenant colonel","Isaac Huger"], ["Major","Owen Roberts"], ["Adjutant","William Massey"]],
      count: 10,
      companies: [
        "Charles Cotesworth Pinckney",
        "William Cattell",
        "Thomas Lynch Jr.",
        "John Barnwell",
        "Adam McDonald",
        "Benjamin Cattell",
        "Edmund Hyrne",
        "William Scott",
        "Roger Saunders",
        "Thomas Pinckney"
      ],
      roles: scLineRoles,
      partialRoles: true,
      companyNote: sharedNote11,
      sources: [
        reference7,
        reference8,
        reference9,
        ["J. D. Lewis, 1st South Carolina Regiment","https://www.carolana.com/SC/Revolution/revolution_sc_first_regiment.html"],
        reference10
      ]
    },
    "2nd South Carolina Regiment": {
      summary: "South Carolina raised ten companies of foot under Colonel William Moultrie in June 1775. Congress later recognized their Continental service from 4 November.",
      note: scFootNote,
      strength: "750 rank and file authorized",
      staff: [["Colonel","William Moultrie"], ["Lieutenant colonel","Isaac Motte"], ["Major","Alexander McIntosh"], ["Adjutant","Andrew D’Ellient"]],
      count: 10,
      companies: [
        "Barnard Elliott",
        "Francis Marion",
        "Daniel Horry",
        "Francis Huger",
        "William Mason",
        "James McDonald",
        "Peter Horry",
        "Nicholas Eveleigh",
        "Isaac Harleston",
        "Charles Motte"
      ],
      roles: scLineRoles,
      partialRoles: true,
      companyNote: sharedNote11,
      sources: [
        reference7,
        reference8,
        reference9,
        ["J. D. Lewis, 2nd South Carolina Regiment","https://www.carolana.com/SC/Revolution/revolution_sc_second_regiment.html"],
        reference10
      ]
    },
    "3rd South Carolina Regiment": {
      rosterOnly: true,
      summary: "Lieutenant Colonel William Thomson commanded nine companies of mounted rangers in western South Carolina. The regiment received its numbered designation in November.",
      note: "The captains follow the commissions signed on 18 June. Ezekiel Polk resigned in July and later led an independent company. His return as commander of the tenth company dates to 1776.",
      strength: "450 privates authorized",
      staff: [
        ["Lieutenant colonel","William Thomson"],
        ["Major","James Mayson"],
        ["Surgeon","Authorized post"],
        ["Paymaster","Authorized post"],
        ["Adjutant","Authorized post"],
        ["Quartermaster","Authorized post"]
      ],
      count: 9,
      companies: ["Samuel Wise", "Ezekiel Polk", "John Caldwell", "Eli Kershaw", "Robert Goodwyn", "Moses Kirkland", "Edward Richardson", "Thomas Woodward", "John Purvis"],
      roles: {"Captain":1,"Lieutenants":2,"Sergeants":2,"Drummer":1,"Privates":50},
      companyNote: "The figures show the full establishment. The Council of Safety limited June recruiting to 30 men per company. The rangers rode to the fighting and dismounted to engage.",
      sources: [
        ["South Carolina Council of Safety, 18–21 June 1775","https://upload.wikimedia.org/wikipedia/commons/9/9f/Collections_of_the_South_Carolina_Historical_Society_%28IA_collectionsofsou02sout_0%29.pdf#page=47"],
        ["R. K. Wright Jr., The Continental Army, p. 72","https://history.army.mil/portals/143/Images/Publications/catalog/60-4-1.pdf#page=92"],
        ["J. D. Lewis, 3rd South Carolina Regiment","https://www.carolana.com/SC/Revolution/revolution_sc_third_regiment.html"],
        reference10,
        scCaptains
      ]
    },
    "4th South Carolina Regiment": {
      summary: "Lieutenant Colonel Owen Roberts organized three artillery companies at Charles Town between 20 November and 18 December 1775. They served the harbor defenses, including Fort Johnson.",
      note: "The list covers the original provincial artillery regiment. The Beaufort and Georgetown companies joined in 1776, after the regiment entered Continental service.",
      strength: "300 enlisted men authorized",
      staff: [
        ["Lieutenant colonel","Owen Roberts"],
        ["Major","Barnard Elliott"],
        ["Quartermaster","Authorized post"],
        ["Adjutant","Authorized post"],
        ["Paymaster","Authorized post"],
        ["Surgeon","Authorized post"],
        ["Surgeon’s mate","Authorized post"],
        ["Laboratory sergeant","Authorized post"],
        ["Armorer","Authorized post"],
        ["Assistant armorer","Authorized post"]
      ],
      count: 3,
      companies: ["Barnard Beeckman", "James Ladson", "Sims White"],
      roles: {"Captain":1,"First lieutenant":1,"Second lieutenant":1,"Lieutenants fireworker":2,"Sergeants":4,"Corporals":4,"Drummer":1,"Fifer":1,"Gunners":10,"Privates":86},
      companyNote: "Each company had five officers and 100 enlisted men. Wright lists two specialist fireworker lieutenants. The regiment added its sergeant major and quartermaster sergeant in February 1776.",
      sources: [
        ["R. K. Wright Jr., The Continental Army, p. 73, chart 5","https://history.army.mil/portals/143/Images/Publications/catalog/60-4-1.pdf#page=93"],
        ["R. K. Wright Jr., The Continental Army, p. 308","https://history.army.mil/portals/143/Images/Publications/catalog/60-4-1.pdf#page=328"],
        ["South Carolina Council of Safety, 5 December 1775","https://upload.wikimedia.org/wikipedia/commons/c/c1/Collections_of_the_South_Carolina_Historical_Society_%28IA_collectionsofsou03sout_0%29.pdf#page=95"],
        reference10,
        scCaptains,
        ["J. D. Lewis, 4th South Carolina Regiment","https://www.carolana.com/SC/Revolution/revolution_sc_fourth_regiment.html"]
      ]
    },
    "Beaufort District Regiment": {
      summary: "Colonel Stephen Bull commanded the Beaufort District Regiment in the militia organization of 21 November 1775.",
      note: "Beaufort militia took part in the action at Bloody Point on 9 July.",
      staff: [["Colonel","Stephen Bull"]],
      count: null,
      companies: [
        "John Barnwell",
        {"captain":"Charles Browne","title":"Prince William’s Parish Dragoons","note":"Darius Dalton also appears as captain of these dragoons.","arm":"cav","officers":[["Second lieutenant","Joseph Ainger"],["Third lieutenant","James Gowen"]],"roles":{"Captain":1,"Second lieutenant":1,"Third lieutenant":1}},
        {"captain":"John Graham","title":"Euhaws Volunteers"},
        {"captain":"William Harden","title":"Beaufort Volunteer Artillery","arm":"art"},
        {"captain":"John Jenkins","title":"St. Helena’s Parish Volunteers","officers":[["Second lieutenant","William Fripp Jr."],["Lieutenant","Benjamin Reynolds"]],"roles":{"Captain":1,"Second lieutenant":1,"Lieutenant":1}},
        {"captain":"Andrew Postell","title":"Prince William’s Parish Horse","arm":"cav"}
      ],
      roles: captainOnly,
      partialRoles: true,
      companyNote: sharedNote13,
      sources: [
        scOrganization,
        ["J. D. Lewis, Beaufort District Regiment","https://www.carolana.com/SC/Revolution/patriot_militia_sc_beaufort_district_regiment.html"],
        scCaptains,
        reference12
      ]
    },
    "Berkeley County Regiment": {
      summary: "Colonel Richard Singleton commanded the Berkeley County Regiment in the militia organization of 21 November 1775.",
      note: scTraining,
      staff: [["Colonel","Richard Singleton"], ["Lieutenant colonel","George Paden Bond"], ["Major","Stephen Miller"]],
      count: null,
      companies: [
        {"captain":"James Akin","officers":[["Lieutenant","Andrew Hasel"],["Ensign","William Alveston"]],"roles":{"Captain":1,"Lieutenant":1,"Ensign":1}},
        {"captain":"Charles Lining","officers":[["Lieutenant","Nathaniel Fuller"]],"roles":{"Captain":1,"Lieutenant":1}},
        "Hezekiah Maham",
        {"captain":"Benjamin Marion","officers":[["Lieutenant","Edward Thomas"],["Ensign","Thomas Karwon"]],"roles":{"Captain":1,"Lieutenant":1,"Ensign":1}},
        "Joseph Maybank",
        {"captain":"Benjamin Smith","title":"Goose Creek Company","officers":[["Lieutenant","Thomas Middleton Jr."]],"roles":{"Captain":1,"Lieutenant":1}}
      ],
      roles: captainOnly,
      partialRoles: true,
      companyNote: sharedNote13,
      sources: [
        scOrganization,
        ["J. D. Lewis, Berkeley County Regiment","https://www.carolana.com/SC/Revolution/patriot_militia_sc_berkeley_county_regiment.html"],
        scCaptains,
        scLtColonels,
        scMajors,
        reference12,
        reference14
      ]
    },
    "Camden District Regiment": {
      summary: "Colonel Richard Richardson commanded the Camden District Regiment in the militia organization of 21 November 1775.",
      note: "Detachments joined the Snow Campaign in December.",
      staff: [["Colonel","Richard Richardson"], ["Lieutenant colonel","James McGirth"]],
      count: null,
      companies: [
        "John Bartley",
        "John Bond",
        "Samuel Cantey",
        "John Couturier",
        {"captain":"John Gordon","officers":[["Lieutenant","Thomas Hill"]],"roles":{"Captain":1,"Lieutenant":1}},
        "John Marshall",
        "William McMillan",
        "John Nixon",
        "Richard Richardson Jr.",
        "William Simmons",
        {"captain":"Matthew Singleton","title":"St. Mark’s Parish Volunteer Horse","arm":"cav"},
        {"captain":"Thomas Sumter","officers":[["Lieutenant","George Henderson"]],"roles":{"Captain":1,"Lieutenant":1}},
        "George Wade",
        "John Winn"
      ],
      roles: captainOnly,
      partialRoles: true,
      companyNote: sharedNote13,
      sources: [
        scOrganization,
        ["J. D. Lewis, Camden District Regiment","https://www.carolana.com/SC/Revolution/patriot_militia_sc_camden_district_regiment.html"],
        scCaptains,
        scLtColonels,
        reference12
      ]
    },
    "Charles Town District Regiment": {
      summary: "Colonel John Harleston commanded the Charles Town District Regiment in the militia organization of 21 November 1775.",
      note: "John Harleston succeeded Charles Pinckney in the district command. The captain list includes companies from earlier in the year.",
      staff: [["Colonel","John Harleston"], ["Lieutenant colonel","William Mallard"]],
      count: null,
      companies: [
        {"captain":"John Baddeley","title":"Light Infantry Company","arm":"light"},
        {"captain":"Archibald Brown","title":"Light Infantry Company","arm":"light"},
        "MacCartan Campbell",
        "Daniel Cannon",
        "Philotheos Chiffelle",
        "Robert Cochran",
        {"captain":"Charles Drayton","officers":[["Lieutenant","George Grey"],["Lieutenant","William H. Roberts"]],"roles":{"Captain":1,"Lieutenant":2}},
        "Alexander Gillion",
        "James Graham",
        {"captain":"Thomas Grimball","title":"6th Independent Artillery Company","arm":"art"},
        {"captain":"George A. Hall","title":"True Blue Company"},
        {"captain":"Robert Ladson","title":"St. Paul’s Parish Company"},
        "Peter Leger",
        {"captain":"John McCall","title":"Grenadier Company"},
        {"captain":"John McQueen","title":"Volunteer Company of Forresters","arm":"light"},
        {"captain":"William Mills","officers":[["Second lieutenant","Thomas Loyd"],["Third lieutenant","Peter Payne"],["Lieutenant","Hugh Wasson"]],"roles":{"Captain":1,"Second lieutenant":1,"Third lieutenant":1,"Lieutenant":1}},
        "Charles Motte",
        {"captain":"Andrew Quelch","title":"Wando Company"},
        {"captain":"Owen Roberts","title":"Artillery Company","note":"Roberts joined the 1st South Carolina as major in June.","arm":"art","officers":[["Lieutenant","Barnard Elliott"],["Lieutenant","Thomas Grimball"],["Lieutenant fireworker","Thomas Heyward Jr."],["Lieutenant fireworker","Edward Rutledge"]],"roles":{"Captain":1,"Lieutenant":2,"Lieutenant fireworker":2}},
        "Edward Simons",
        "Maurice Simons",
        "Benjamin Singleton",
        "James Skirvin Jr.",
        "Roger Smith",
        "James Stevenson",
        {"captain":"Benjamin Stone","title":"James Island Company"},
        {"captain":"Joshua Toomer","title":"Christ Church Parish Mounted Infantry","arm":"cav"},
        "Paul Townsend",
        "Francis Troin",
        {"captain":"Richard Waring","title":"St. George’s Parish Volunteers"},
        "Hugh Strain Winter",
        "John Wright"
      ],
      roles: captainOnly,
      partialRoles: true,
      companyNote: sharedNote13,
      sources: [
        scOrganization,
        ["J. D. Lewis, Charles Town District Regiment","https://www.carolana.com/SC/Revolution/patriot_militia_sc_charles_town_district_regiment.html"],
        scCaptains,
        scLtColonels,
        reference15,
        reference12
      ]
    },
    "Cheraws District Regiment": {
      summary: "Colonel George Gabriel Powell commanded the Cheraws District Regiment in the militia organization of 21 November 1775.",
      note: "Several captains led volunteer companies in St. David’s Parish in September and November. Charles Augustus Steward left the province late in the year.",
      staff: [["Colonel","George Gabriel Powell"], ["Lieutenant colonel","Charles Augustus Steward"], ["Major","Abraham Buckholts"]],
      count: null,
      companies: [
        "Lemuel Benton",
        {"captain":"John Blakeney","title":"St. David’s Parish Volunteers","officers":[["First lieutenant","John Reynolds"],["Second lieutenant","Thomas McManess"],["Ensign","John Eubank"]],"roles":{"Captain":1,"First lieutenant":1,"Second lieutenant":1,"Ensign":1}},
        {"captain":"William Davis","officers":[["First lieutenant","Henry Davis"],["Second lieutenant","Wright Wall"]],"roles":{"Captain":1,"First lieutenant":1,"Second lieutenant":1}},
        {"captain":"John Dozier","officers":[["First lieutenant","Henry Britton"],["Second lieutenant","Joseph Graves"]],"roles":{"Captain":1,"First lieutenant":1,"Second lieutenant":1}},
        {"captain":"Elias DuBose","officers":[["First lieutenant","Daniel DuBose"],["Second lieutenant","Isaac DuBose"]],"roles":{"Captain":1,"First lieutenant":1,"Second lieutenant":1}},
        "Charles Evans Jr.",
        {"captain":"James Ford","officers":[["Second lieutenant","Charles Moody"]],"roles":{"Captain":1,"Second lieutenant":1}},
        "Joseph Griffith",
        {"captain":"Thomas Hardyman","officers":[["Second lieutenant","James Galloway"],["Ensign","Joseph Hardyman"]],"roles":{"Captain":1,"Second lieutenant":1,"Ensign":1}},
        "Henry William Harrington",
        {"captain":"John Kimbrough","officers":[["First lieutenant","Samuel Benton"],["Second lieutenant","James Knight Sr."],["Ensign","William Standard"]],"roles":{"Captain":1,"First lieutenant":1,"Second lieutenant":1,"Ensign":1}},
        {"captain":"George King","officers":[["First lieutenant","Amos Windham"],["Second lieutenant","George Spivey"]],"roles":{"Captain":1,"First lieutenant":1,"Second lieutenant":1}},
        {"captain":"Abel Kolb","officers":[["Ensign","Aaron Daniel"]],"roles":{"Captain":1,"Ensign":1}},
        {"captain":"Robert Lide","title":"Northeast St. David’s Parish Volunteers","officers":[["First lieutenant","Thomas Powe"]],"roles":{"Captain":1,"First lieutenant":1}},
        {"captain":"Thomas Lide","officers":[["Lieutenant","Duncan McRae"],["Ensign","John Sutton"]],"roles":{"Captain":1,"Lieutenant":1,"Ensign":1}},
        {"captain":"Thomas Port","officers":[["First lieutenant","Daniel Britton"],["Second lieutenant","Richard Reynolds"],["Ensign","John Witherspoon"]],"roles":{"Captain":1,"First lieutenant":1,"Second lieutenant":1,"Ensign":1}},
        {"captain":"Luke Pryor","officers":[["First lieutenant","David Davis"],["Second lieutenant","Samuel Smith"]],"roles":{"Captain":1,"First lieutenant":1,"Second lieutenant":1}},
        {"captain":"Luke Whitefield","officers":[["First lieutenant","Isaac Neaville"],["Ensign","William Johnson"]],"roles":{"Captain":1,"First lieutenant":1,"Ensign":1}},
        "Samuel Wise"
      ],
      roles: captainOnly,
      partialRoles: true,
      companyNote: sharedNote13,
      sources: [
        scOrganization,
        ["J. D. Lewis, Cheraws District Regiment","https://www.carolana.com/SC/Revolution/patriot_militia_sc_cheraws_district_regiment.html"],
        scCaptains,
        scLtColonels,
        scMajors,
        reference12,
        reference14
      ]
    },
    "Colleton County Regiment": {
      summary: "Colonel Joseph Glover commanded the Colleton County Regiment in the militia organization of 21 November 1775.",
      note: scTraining,
      staff: [["Colonel","Joseph Glover"], ["Lieutenant colonel","Samuel Elliott"], ["Major","James La Roche"]],
      count: null,
      companies: [
        {"captain":"Andrew Cummins","title":"Volunteer Company of Foot","officers":[["Lieutenant","William Valantine"]],"roles":{"Captain":1,"Lieutenant":1}},
        {"captain":"David Ferguson","title":"Lower Saltcatcher Company","officers":[["Ensign","Jacob Carter"]],"roles":{"Captain":1,"Ensign":1}},
        {"captain":"Joseph Fickling","title":"Edisto Island Company","officers":[["Lieutenant","James Clark"],["Lieutenant","John Seabrook"],["Ensign","John Adams"]],"roles":{"Captain":1,"Lieutenant":2,"Ensign":1}},
        {"captain":"George Ford","title":"Upper Saltcatchers Company","officers":[["Lieutenant","Thomas Ford"],["Ensign","George Ford Jr."]],"roles":{"Captain":1,"Lieutenant":1,"Ensign":1}},
        {"captain":"Isaac Hayne","title":"Pon Pon Company","officers":[["Lieutenant","Charles Clefford"],["Lieutenant","Thomas Roberts"],["Ensign","Andeon St. John"]],"roles":{"Captain":1,"Lieutenant":2,"Ensign":1}},
        "Matthias Hutchinson",
        {"captain":"Henry Hyrne","title":"Chehaw Company","officers":[["Ensign","Thomas Hutchinson Jr."]],"roles":{"Captain":1,"Ensign":1}},
        {"captain":"James Jones","title":"Salt Catchers Volunteers"},
        {"captain":"Thomas Ladson","title":"John’s Island Company","officers":[["Lieutenant","Isaac Wright"],["Ensign","Abraham Wait"]],"roles":{"Captain":1,"Lieutenant":1,"Ensign":1}},
        {"captain":"Thomas Ladson","title":"Godfrey’s Savannah Company","officers":[["Lieutenant","Samuel Dunlap"],["Ensign","Josiah Miles"]],"roles":{"Captain":1,"Lieutenant":1,"Ensign":1}},
        {"captain":"William McClaughlin","title":"Beach Hill Company","officers":[["Lieutenant","Edward Perry"],["Lieutenant","Richard Perry"]],"roles":{"Captain":1,"Lieutenant":2}},
        {"captain":"William Sanders","title":"Round O Company","officers":[["Lieutenant","William Baker"],["Lieutenant","Wilson Cook"],["Lieutenant","Joseph Koger"],["Ensign","Joseph Glover Jr."]],"roles":{"Captain":1,"Lieutenant":3,"Ensign":1}},
        {"captain":"William Skirvin","title":"Willtown Company","officers":[["Ensign","Morton Wilkinson"]],"roles":{"Captain":1,"Ensign":1}},
        {"captain":"William Clay Snipes","title":"Horse Shoe Company","officers":[["Ensign","John Gough"]],"roles":{"Captain":1,"Ensign":1}},
        {"captain":"John Sommers","title":"Stono Company","officers":[["Ensign","Allen Miles"]],"roles":{"Captain":1,"Ensign":1}},
        {"captain":"Thomas Tucker","officers":[["Lieutenant","John La Roche"]],"roles":{"Captain":1,"Lieutenant":1}},
        {"captain":"John Wilson","title":"Wadmalaw Island Company","officers":[["Ensign","William Smely"]],"roles":{"Captain":1,"Ensign":1}}
      ],
      roles: captainOnly,
      partialRoles: true,
      companyNote: sharedNote13,
      sources: [
        scOrganization,
        ["J. D. Lewis, Colleton County Regiment","https://www.carolana.com/SC/Revolution/patriot_militia_sc_colleton_county_regiment.html"],
        scCaptains,
        scLtColonels,
        scMajors,
        reference12,
        reference14
      ]
    },
    "Fairfield Regiment": {
      summary: "Colonel Joseph Kershaw commanded the Fairfield Regiment in the militia organization of 21 November 1775.",
      note: "The regiment contributed men to the Snow Campaign in December.",
      staff: [["Colonel","Joseph Kershaw"]],
      count: null,
      companies: [
        "John Barclay",
        "Joseph Brown",
        {"captain":"Charles Lewis","officers":[["Lieutenant","John Hollis"]],"roles":{"Captain":1,"Lieutenant":1}},
        "Edmund Strange",
        "Alexander Turner",
        "John Woodward"
      ],
      roles: captainOnly,
      partialRoles: true,
      companyNote: sharedNote13,
      sources: [
        scOrganization,
        ["J. D. Lewis, Fairfield Regiment","https://www.carolana.com/SC/Revolution/patriot_militia_sc_fairfield_regiment.html"],
        scCaptains,
        reference12
      ]
    },
    "Georgetown District Regiment": {
      summary: "Colonel Robert Heriot commanded the Georgetown District Regiment in the militia organization of 21 November 1775.",
      note: "Robert Heriot succeeded Thomas Screven during the year.",
      staff: [["Colonel","Robert Heriot"]],
      count: null,
      companies: [
        {"captain":"John Allston","title":"Raccoon Company"},
        {"captain":"Thomas Post","title":"Prince Frederick’s Parish 1st Company"},
        {"captain":"Benjamin Screven","title":"Prince Frederick’s Parish 2nd Company","officers":[["Second lieutenant","Thomas Potts"]],"roles":{"Captain":1,"Second lieutenant":1}},
        {"captain":"Paul Trapier Jr.","title":"Georgetown Artillery Company","arm":"art"}
      ],
      roles: captainOnly,
      partialRoles: true,
      companyNote: sharedNote13,
      sources: [
        scOrganization,
        ["J. D. Lewis, Georgetown District Regiment","https://www.carolana.com/SC/Revolution/patriot_militia_sc_georgetown_district_regiment.html"],
        scCaptains,
        reference15,
        reference12
      ]
    },
    "Granville County Regiment": {
      summary: "Colonel Benjamin Garden commanded the Granville County Regiment in the militia organization of 21 November 1775.",
      note: "Granville militia took part in the action at Bloody Point on 9 July.",
      staff: [["Colonel","Benjamin Garden"], ["Major","James Lewis Bourquin"]],
      count: null,
      companies: ["John Rust"],
      roles: captainOnly,
      partialRoles: true,
      companyNote: sharedNote16,
      sources: [
        scOrganization,
        ["J. D. Lewis, Granville County Regiment","https://www.carolana.com/SC/Revolution/patriot_militia_sc_granville_county_regiment.html"],
        scCaptains,
        scMajors
      ]
    },
    "Little River District Regiment": {
      summary: "Colonel John Lindsay commanded the Little River District Regiment in the militia organization of 21 November 1775.",
      note: sharedNote17,
      staff: [["Colonel","John Lindsay"], ["Major","Robert Gillam Sr."]],
      count: null,
      companies: [
        "Jonathan Downs",
        "Thomas Duggin",
        "William Fullwood",
        "Joseph Hayes",
        {"captain":"David Hunter","officers":[["Lieutenant","Andrew Miller"],["Lieutenant","James Stevenson"]],"roles":{"Captain":1,"Lieutenant":2}},
        "Charles King",
        "Peter Nance",
        "James Pollard",
        "Jeorard Smith",
        "John Wallace",
        "James Williams"
      ],
      roles: captainOnly,
      partialRoles: true,
      companyNote: sharedNote13,
      sources: [
        scOrganization,
        ["J. D. Lewis, Little River District Regiment","https://www.carolana.com/SC/Revolution/patriot_militia_sc_little_river_district_regiment.html"],
        scCaptains,
        scMajors,
        reference12
      ]
    },
    "Lower Craven County Regiment": {
      summary: "Colonel Job Rothmahler commanded the Lower Craven County Regiment in the militia organization of 21 November 1775.",
      note: "The November reorganization divided the former Craven County regiment. The captains appear in the county list and later in Lower Craven. Their transfer dates are uncertain.",
      staff: [["Colonel","Job Rothmahler"]],
      count: null,
      companies: [
        "Jacob Feneret",
        {"captain":"Edward Plowden","title":"Kingston Infantry Company","officers":[["Lieutenant","Arthur Cunningham"]],"roles":{"Captain":1,"Lieutenant":1}}
      ],
      roles: captainOnly,
      partialRoles: true,
      companyNote: sharedNote13,
      sources: [
        scOrganization,
        ["J. D. Lewis, Lower Craven County Regiment","https://www.carolana.com/SC/Revolution/patriot_militia_sc_lower_craven_county_regiment.html"],
        scCaptains,
        reference12
      ]
    },
    "Lower District Regiment": {
      summary: "Colonel Robert Starke commanded the Lower District Regiment in the militia organization of 21 November 1775.",
      note: "The Lower District drew on the earlier Forks of Saluda militia. The regiment sent men to Great Cane Brake on 22 December.",
      staff: [["Colonel","Robert Starke"], ["Major","Jeremiah Terry"]],
      count: null,
      companies: ["Andrew Pickens", "John Pickens", "Joseph Pickens"],
      roles: captainOnly,
      partialRoles: true,
      companyNote: sharedNote16,
      sources: [
        scOrganization,
        ["J. D. Lewis, Lower District Regiment","https://www.carolana.com/SC/Revolution/patriot_militia_sc_lower_district_regiment.html"],
        scCaptains,
        scMajors
      ]
    },
    "New Acquisition District Regiment": {
      summary: "Colonel Thomas Neel commanded the New Acquisition District Regiment in the militia organization of 21 November 1775.",
      note: sharedNote17,
      staff: [["Colonel","Thomas Neel"], ["Major","Joseph Robinson"]],
      count: null,
      companies: [
        {"captain":"John Anderson","officers":[["Lieutenant","James Simril"]],"roles":{"Captain":1,"Lieutenant":1}},
        "John Brandon",
        "Hugh Bratton",
        "William Bratton",
        "William Byers Sr.",
        "Peter Clinton",
        {"captain":"John Drummond","officers":[["Lieutenant","Ezekiel Polk"]],"roles":{"Captain":1,"Lieutenant":1}},
        "James Duff",
        "Thomas Fitzpatrick",
        "William Henry",
        "Thomas Kirkpatrick",
        "Edward Lacey",
        "Andrew Lewis",
        "Andrew Love",
        "Finney McClenahan",
        "John Moffett",
        "John Mullen",
        "Richard Sadler",
        "Samuel Watson"
      ],
      roles: captainOnly,
      partialRoles: true,
      companyNote: sharedNote13,
      sources: [
        scOrganization,
        ["J. D. Lewis, New Acquisition District Regiment","https://www.carolana.com/SC/Revolution/patriot_militia_sc_new_acquisition_district_regiment.html"],
        scCaptains,
        scMajors,
        reference15,
        reference12
      ]
    },
    "Ninety-Six District Regiment": {
      summary: "Colonel John Savage commanded the Ninety-Six District Regiment in the militia organization of 21 November 1775.",
      note: "Major Andrew Williamson led militia at Ninety-Six in November.",
      staff: [["Colonel","John Savage"], ["Major","Andrew Williamson"]],
      count: null,
      companies: [
        {"captain":"Matthew Beraud","title":"New Bordeaux Company","officers":[["Lieutenant","Joseph Bouchillon"]],"roles":{"Officers":3,"Privates":10},"note":"The 19 November return lists 13 on duty at Ninety-Six."},
        "Jacob Colson",
        "David Dickson",
        {"captain":"Joseph Hamilton","title":"Artillery Company","arm":"art"},
        {"captain":"John Hammond","officers":[["Lieutenant","George Hammond"]],"roles":{"Captain":1,"Lieutenant":1}},
        "LeRoy Hammond",
        {"captain":"Adam Crain Jones","officers":[["Lieutenant","Samuel Rosamond"]],"roles":{"Officers":2,"Sergeants":2,"Privates":22},"note":"The 19 November return lists 26 on duty at Ninety-Six."},
        {"captain":"Thomas Langdon","officers":[["Lieutenant","Robert Cozby"]],"roles":{"Officers":2,"Sergeants":1,"Privates":9},"note":"The 19 November return lists 12 on duty at Ninety-Six."},
        "Francis Logan",
        "John Mayfield",
        "Robert McCreery",
        "James Middleton",
        "Alexander Noble",
        {"captain":"George Reed","roles":{"Officers":1,"Sergeants":2,"Privates":22},"note":"The 19 November return lists 25 on duty at Ninety-Six."},
        "John Sloan",
        {"captain":"Aaron Smith","roles":{"Officers":3,"Sergeants":2,"Privates":12},"note":"The 19 November return lists 17 on duty at Ninety-Six."},
        "William West",
        {"captain":"Charles Williams","roles":{"Officers":1,"Sergeants":2,"Privates":8},"note":"The 19 November return lists 11 on duty at Ninety-Six."}
      ],
      roles: captainOnly,
      partialRoles: true,
      companyNote: "Six companies have recorded attendance at Ninety-Six on 19 November. For other companies the roster lists only the identified officers. The number of companies in the regiment and their authorized strengths are unknown.",
      sources: [
        scOrganization,
        ["J. D. Lewis, Ninety-Six District Regiment","https://www.carolana.com/SC/Revolution/patriot_militia_sc_ninety_six_district_regiment.html"],
        scCaptains,
        scMajors,
        reference12,
        ["E. McCrady, Ninety-Six return, 19 November, p. 90","https://upload.wikimedia.org/wikipedia/commons/7/76/The_history_of_South_Carolina_in_the_revolution%2C_1775-1780_%28IA_historyofsouthca03mccr%29.pdf#page=128"]
      ]
    },
    "Orangeburgh District Regiment": {
      summary: "Colonel Christopher Rowe commanded the Orangeburgh District Regiment in the militia organization of 21 November 1775.",
      note: "Christopher Rowe succeeded William Thomson, who took command of the provincial rangers.",
      staff: [["Colonel","Christopher Rowe"], ["Major","Lewis Golsan"]],
      count: null,
      companies: ["Henry Rowe", {"captain":"Jacob Rumph","title":"Independent Cavalry","arm":"cav"}],
      roles: captainOnly,
      partialRoles: true,
      companyNote: sharedNote16,
      sources: [
        scOrganization,
        ["J. D. Lewis, Orangeburgh District Regiment","https://www.carolana.com/SC/Revolution/patriot_militia_sc_orangeburgh_district_regiment.html"],
        scCaptains,
        scMajors,
        reference15
      ]
    },
    "Spartan Regiment": {
      summary: "Colonel John Thomas Sr. commanded the Spartan Regiment in the militia organization of 21 November 1775.",
      note: "John Thomas organized the upcountry regiment around September. Men from the regiment took part in the Snow Campaign in December.",
      staff: [["Colonel","John Thomas Sr."], ["Lieutenant colonel","William Wofford Sr."]],
      count: null,
      companies: [
        {"captain":"William Anderson","officers":[["Lieutenant","John Lawson"]],"roles":{"Captain":1,"Lieutenant":1}},
        "Thomas Brandon",
        "John Carter",
        "Isaac Cook",
        "Robert Faris",
        {"captain":"Moses Gordon","officers":[["Lieutenant","Robert Carter"],["Lieutenant","William Wilson"]],"roles":{"Captain":1,"Lieutenant":2}},
        "John Gowen",
        "James Lisle",
        "James Lyndley",
        {"captain":"Robert McWhorter","officers":[["Lieutenant","John Goudelock"]],"roles":{"Captain":1,"Lieutenant":1}},
        "William Plummer",
        "John Steel",
        "James Steen",
        "John Thomas Jr.",
        "William Wadlington",
        "John Walker",
        "Benjamin Wofford",
        {"captain":"Joseph Wofford","officers":[["Lieutenant","William Smith"]],"roles":{"Captain":1,"Lieutenant":1}},
        "William Wood"
      ],
      roles: captainOnly,
      partialRoles: true,
      companyNote: sharedNote13,
      sources: [
        scOrganization,
        ["J. D. Lewis, Spartan Regiment","https://www.carolana.com/SC/Revolution/patriot_militia_sc_spartan_regiment.html"],
        scCaptains,
        scLtColonels,
        reference12
      ]
    },
    "Upper Craven County Regiment": {
      summary: "Colonel George Hicks commanded the Upper Craven County Regiment in the militia organization of 21 November 1775.",
      note: "The November reorganization divided Craven County into upper and lower regiments.",
      staff: [["Colonel","George Hicks"]],
      count: null,
      companies: ["Thomas Gordon"],
      roles: captainOnly,
      partialRoles: true,
      companyNote: sharedNote16,
      sources: [
        scOrganization,
        ["J. D. Lewis, Upper Craven County Regiment","https://www.carolana.com/SC/Revolution/patriot_militia_sc_upper_craven_county_regiment.html"],
        scCaptains
      ]
    },
  };

})();
