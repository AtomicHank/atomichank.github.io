// The San Juan infantry and attached units already appear in us-orders/data.js.
// The troop lists describe the dismounted cavalry in the Santiago campaign.
(() => {
  "use strict";
  const era = "spanish-american-war";
  const monuments = "https://www.govinfo.gov/content/pkg/SERIALSET-04912_00_00-018-0157-0000/pdf/SERIALSET-04912_00_00-018-0157-0000.pdf";
  const campaign = "https://upload.wikimedia.org/wikipedia/commons/4/4c/The_Santiago_campaign_%28IA_santiagocampaign00whee%29.pdf";
  const fieldGuns = ["U.S. Army Center of Military History · The Organizational History of Field Artillery, Spanish-American War",
    "https://history.army.mil/portals/143/Images/Publications/catalog/60-16.pdf#page=108"];
  const gunDetail = "4 guns · 3.2-inch caliber";
  const cavalryRoster = ["Santiago Battlefield Commission · San Juan Hill cavalry roster, p. 8", monuments + "#page=8"];
  const firstBrigade = ["Regular Army cavalry regiments · Troops at San Juan and Santiago",
    "https://www.globalsecurity.org/military/agency/army/regiment-spanam-cavalry.htm"];
  const secondBrigade = ["Col. Leonard Wood · 2nd Cavalry Brigade report of 6 July, in The Santiago Campaign, pp. 71–75", campaign + "#page=97"];
  const young = ["Maj. Gen. Joseph Wheeler · Las Guasimas troop returns, The Santiago Campaign, pp. 18–22", campaign + "#page=42"];
  const volunteers = "1st U.S. Volunteer Cavalry";

  function cavalry(name, key, detail, troops, source) {
    return [name, detail + " · dismounted · Troops " + [...troops].join(", "), key, null, [...troops], source];
  }

  function extendSanJuan(table) {
    if (table.groups.some(group => group.units.some(unit => unit[0] === volunteers))) return;
    table.title = "Kent’s 1st Division and Wheeler’s Cavalry Division, V Army Corps";
    table.note += " Maj. Gen. Joseph Wheeler commanded the Cavalry Division. Brig. Gen. S. S. Sumner temporarily led it during the assault. Col. Leonard Wood took the 2nd Brigade while Brig. Gen. S. B. M. Young was ill, leaving Lt. Col. Theodore Roosevelt in command of the Rough Riders.";
    for (const group of table.groups) {
      for (const unit of group.units) {
        if (["art-co-A-2", "art-co-F-2", "art-co-K-1"].includes(unit[2])) unit[1] += " · " + gunDetail;
      }
    }
    table.groups.push(
      {name:"Cavalry Division · 1st Brigade under Lt. Col. Henry Carroll", units:[
        cavalry("3rd U.S. Cavalry", "cav-reg-3", "Maj. H. W. Wessells, then Maj. Henry Jackson", "BCEFGHIK", firstBrigade),
        cavalry("6th U.S. Cavalry", "cav-reg-6", "Maj. T. C. Lebo", "ABCDEFGK", firstBrigade),
        cavalry("9th U.S. Cavalry", "cav-reg-9", "Lt. Col. J. M. Hamilton, then Capt. E. D. Dimmick", "ABCDEGHK", firstBrigade)
      ]},
      {name:"Cavalry Division · 2nd Brigade under Col. Leonard Wood", units:[
        cavalry("1st U.S. Cavalry", "cav-reg-1", "Lt. Col. C. D. Viele", "ABCDEGIK", secondBrigade),
        cavalry("10th U.S. Cavalry", "cav-reg-10", "Lt. Col. T. A. Baldwin", "ABCDEFGI", secondBrigade),
        cavalry(volunteers, "cav-reg-1", "Rough Riders · Lt. Col. Theodore Roosevelt", "ABDEFGKL", secondBrigade)
      ]},
      {name:"V Army Corps · Direct support", units:[
        ["Gatling Gun Detachment", "3 guns in action beyond the ford · Lt. John H. Parker gave the fourth Gatling and its crew to Lt. Miley.", "art-det"]
      ]}
    );
    table.sources.push(cavalryRoster, firstBrigade, secondBrigade, fieldGuns,
      ["Santiago Battlefield Commission · Battery K and the El Poso batteries, p. 7", monuments + "#page=7"],
      ["Lt. John H. Parker · History of the Gatling Gun Detachment, report on the assault",
        "https://www.gutenberg.org/cache/epub/6888/pg6888-images.html"]);
  }

  function lasGuasimas() {
    return {
      era, years:[1898], battle:"Battle of Las Guasimas", date:"24 June 1898", icon:"cav-reg-1",
      title:"Young’s 2nd Brigade, Cavalry Division, V Army Corps",
      note:"Brig. Gen. S. B. M. Young took the regulars along the Sevilla road. Col. Leonard Wood approached on the western trail. The strengths below come from Maj. Gen. Joseph Wheeler’s return. The battery brought four Hotchkiss mountain guns, of which three opened fire.",
      groups:[
        {name:"Sevilla road · Regular cavalry and mountain guns", units:[
          cavalry("1st U.S. Cavalry", "cav-reg-1", "Bell’s squadron · 244 men", "ABGK", young),
          cavalry("10th U.S. Cavalry", "cav-reg-10", "Norvell’s squadron · 220 men", "ABEI", young),
          ["Hotchkiss Mountain Gun Battery", "3 guns in action · Capt. Watson with gun crews from the 10th U.S. Cavalry", "art-co"]
        ]},
        {name:"Western trail · Volunteer cavalry", units:[
          cavalry(volunteers, "cav-reg-1", "Rough Riders · Col. Leonard Wood · 500 men", "ABDEFGKL", young)
        ]}
      ],
      sources:[
        young,
        ["Brig. Gen. S. B. M. Young and Col. Leonard Wood · Reports on Las Guasimas, The Santiago Campaign, pp. 24–35", campaign + "#page=48"],
        ["John Bigelow Jr. · Reminiscences of the Santiago Campaign, Hotchkiss guns at Las Guasimas",
          "https://upload.wikimedia.org/wikipedia/commons/8/86/Reminiscences_of_the_Santiago_campaign_%28IA_reminiscencesofs00bige%29.pdf#page=106"]
      ]
    };
  }

  function elCaney() {
    return {
      era, years:[1898], battle:"Battle of El Caney", date:"1 July 1898", icon:"inf-reg-25",
      title:"Lawton’s 2nd Division and Bates’s Independent Brigade, V Army Corps",
      note:"Brig. Gen. Henry W. Lawton directed the attack on El Caney. The 1st Infantry supported Capt. Allyn Capron’s battery as it fired on the stone fort. Brig. Gen. John C. Bates brought part of his independent brigade forward late in the action.",
      groups:[
        {name:"1st Brigade under Brig. Gen. William Ludlow", units:[
          ["8th U.S. Infantry", "Maj. C. H. Conrad", "inf-reg-8"],
          ["22nd U.S. Infantry", "Lt. Col. J. H. Patterson, then Maj. W. M. Van Horne", "inf-reg-22"],
          ["2nd Massachusetts Infantry", "Col. E. P. Clark", "inf-reg-2-MA"]
        ]},
        {name:"2nd Brigade under Col. Evan Miles", units:[
          ["1st U.S. Infantry", "Lt. Col. W. H. Bisbee · Detached to support Battery E", "inf-reg-1"],
          ["4th U.S. Infantry", "Lt. Col. A. H. Bainbridge", "inf-reg-4"],
          ["25th U.S. Infantry", "Lt. Col. A. S. Daggett", "inf-reg-25"]
        ]},
        {name:"3rd Brigade under Brig. Gen. Adna R. Chaffee", units:[
          ["7th U.S. Infantry", "Lt. Col. G. S. Carpenter", "inf-reg-7"],
          ["12th U.S. Infantry", "Lt. Col. Richard Comba", "inf-reg-12"],
          ["17th U.S. Infantry", "Lt. Col. J. T. Haskell, then Capt. L. M. O’Brien", "inf-reg-17"]
        ]},
        {name:"Independent Brigade under Brig. Gen. John C. Bates", units:[
          ["3rd U.S. Infantry", "Col. J. H. Page", "inf-reg-3"],
          ["20th U.S. Infantry", "Maj. W. S. McCaskey", "inf-reg-20"]
        ]},
        {name:"Artillery and cavalry on the El Caney roster", units:[
          ["Battery E, 1st U.S. Artillery", "Capt. Allyn Capron · " + gunDetail, "art-co-E-1"],
          ["Troop D, 2nd U.S. Cavalry", "1st Lt. H. T. Allen", "cav-co-D-2"],
          ["Troop F, 2nd U.S. Cavalry", "Capt. L. M. Brett", "cav-co-F-2"]
        ]}
      ],
      sources:[
        ["Santiago Battlefield Commission · El Caney battle monument roster, p. 8", monuments + "#page=8"],
        ["Reports of U.S. officers · El Caney brigades and Capron’s battery",
          "https://cubanbattlefields.unl.edu/battlefields/reports/cb.report.0001.html"],
        fieldGuns
      ]
    };
  }

  function manila() {
    return {
      era, years:[1898], battle:"Battle of Manila", date:"13 August 1898", icon:"inf-reg-1-CO",
      title:"Greene’s 2nd Brigade, 2nd Division, VIII Army Corps",
      note:"Brig. Gen. Francis V. Greene’s orders for the land attack identify his brigade’s assault force, trench positions and reserves. This roster covers Greene’s sector. Webb’s men came from the two Utah batteries.",
      groups:[
        {name:"Assault force and supporting guns", units:[
          ["1st Colorado Volunteer Infantry","Two battalions forward and one in reserve","inf-reg-1-CO"],
          ["Batteries A and B, Utah Volunteer Light Artillery","7 guns in the trenches","art-det-UT"],
          ["Company A, U.S. Battalion of Engineers","Half the company in the trenches","eng-co-A"]
        ]},
        {name:"Trench line and detached guns", units:[
          ["18th U.S. Infantry","Two battalions","inf-reg-18"],
          ["3rd U.S. Artillery","Batteries G, H, K and L on foot","art-reg-3",null,["G","H","K","L"]],
          ["Webb’s Utah artillery detachment","Lt. W. C. Webb · 2 guns · 3-pounder naval pieces · 30 men from Batteries A and B","art-det-UT"]
        ]},
        {name:"Reserve", units:[
          ["1st California Volunteer Infantry","Brigade reserve","inf-reg-1-CA"],
          ["1st Nebraska Volunteer Infantry","Brigade reserve","inf-reg-1-NE"],
          ["10th Pennsylvania Volunteer Infantry","Brigade reserve","inf-reg-10-PA"]
        ]}
      ],
      sources:[
        ["Greene · General Orders No. 12, 12 August 1898", "https://upload.wikimedia.org/wikipedia/commons/3/3e/Cornell_University_Library_digitization_%28IA_cu31924022842417%29.pdf#page=147"],
        ["U.S. War Department · Third Philippine expedition, 3rd Artillery batteries", "https://history.army.mil/portals/143/Images/Publications/catalog/70-28-p2.pdf#page=92"]
      ]
    };
  }

  function register(tables) {
    const find = name => tables.findIndex(t => t.era === era && t.battle === name);
    const sanJuan = tables[find("Battle of San Juan Heights")];
    if (!sanJuan) return;
    extendSanJuan(sanJuan);
    if (find("Battle of Las Guasimas") < 0) tables.splice(tables.indexOf(sanJuan), 0, lasGuasimas());
    if (find("Battle of El Caney") < 0) tables.splice(tables.indexOf(sanJuan) + 1, 0, elCaney());
    if (find("Battle of Manila") < 0) tables.splice(tables.indexOf(sanJuan) + 2, 0, manila());
  }

  window.field1898 = {register};
})();
