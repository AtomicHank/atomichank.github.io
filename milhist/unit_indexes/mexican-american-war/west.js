// U.S. forces in the West. Page numbers refer only to the local Nafziger file.
(() => {
  "use strict";
  const volunteers = ["War Department · Volunteer musters in Missouri, Table C, p. 44",
    "https://www.govinfo.gov/content/pkg/SERIALSET-00521_00_00-003-0062-0000/pdf/SERIALSET-00521_00_00-003-0062-0000.pdf#page=44"];
  const marines = "https://www.marines.mil/Portals/1/Publications/Marines%20in%20the%20Mexican%20War%20%20PCN%2019000412200.pdf";
  const california = ["U.S. Marine Corps · Marines in the Mexican War, pp. 18–21",marines + "#page=28"];
  const price = "https://www.govinfo.gov/content/pkg/SERIALSET-03878_00_00-016-0442-0000/pdf/SERIALSET-03878_00_00-016-0442-0000.pdf";
  const newMexico = page => ["Col. Sterling Price · Report of 15 February 1847, pp. 8–13",price+"#page="+page];
  const rosales = ["Brig. Gen. Sterling Price · Report of 31 March 1848, transcribed by American History Central",
    "https://www.americanhistorycentral.com/entries/battle-of-santa-cruz-de-rosales/"];
  const first = "1st Missouri Mounted Volunteers";
  const second = "2nd Missouri Mounted Volunteers";
  const ralls = "Ralls’s Missouri Mounted Volunteer Regiment";
  const burgwin = ["Company G, 1st U.S. Dragoons","Capt. Burgwin · Dismounted","US:cav-co-G-1"];
  const santaFe = "Santa Fe Mounted Volunteers";
  const californiaColumn = [
    [["Brig. Gen. Stephen W. Kearny · Army and volunteers"],[
      ["1st U.S. Dragoons","Capt. Turner · 60 dismounted dragoons","US:cav-det-1"],
      ["California volunteer riflemen","Capt. Gillespie · 50 volunteers","CA:light-det"]
    ]],
    [["Commodore Robert F. Stockton · Pacific Squadron"],[
      ["U.S. Marines","Lt. Jacob Zeilin · Detachments from Congress, Cyane, Portsmouth and Savannah","US:inf-det"],
      ["U.S. Navy landing force","Sailors fighting on foot","US:nav-det"],
      ["Artillery battery","Two 9-pounders and four smaller guns at the San Gabriel crossing","US:art-co"]
    ]]
  ];
  const californiaReports = [
    ["Kearny’s report and the San Gabriel map · The Conquest of California and New Mexico, pp. 202–203",
      "https://ldsgenealogy.com/CA/books/The-conquest-of-California-and-New-Mexico-by-the-forces-of-the-United-States-in-the-years-1846-1847-part-17.htm"],
    california
  ];

  window.west1846 = [
    {
      year:1846, date:"30 June 1846", kind:"return", battle:"Army of the West",
      title:"Kearny’s expedition and reinforcements",
      file:"846ufaa.pdf",
      note:"Nafziger dates the list to June 30 and includes units that joined later. The figures below describe the expedition as a whole. Price’s regiment mustered in August, and the Mormon Battalion reached Santa Fe in October.",
      sources:[volunteers,
        ["U.S. Army · The Army of the West, Army History 94, pp. 9–11",
          "https://history.army.mil/Portals/143/Images/Publications/ArmyHistoryMag/pdf/20102019/AH94%28W%29.pdf?ver=ZanmvXD8W_tEy7gTzAqjDA%3D%3D#page=9"],
        ["U.S. Army Military History Institute · Saints March In!",
          "https://www.army.mil/article/29369/saints_march_in"]],
      groups:[
        [["Brig. Gen. Stephen W. Kearny · Santa Fe expedition"],[
          ["1st U.S. Dragoons","Sumner’s command · 200 men","US:cav-reg-1",1],
          [first,"Col. Alexander W. Doniphan · 800 men","MO:cav-reg-1",1],
          ["Clark’s Missouri volunteer battalion","Maj. M. Lewis Clark · Light artillery and infantry · 400 men","MO:mixed-bn",1]
        ]],
        [["Reinforcements"],[
          [second,"Col. Sterling Price · 800 men","MO:cav-reg-2",1],
          ["Mormon Battalion","500 men","US:inf-bn",1]
        ]]
      ]
    },
    {
      year:1846, date:"6 December 1846", battle:"Battle of San Pasqual",
      title:"Kearny’s column on the road to San Diego",
      note:"Kearny gave the order of march in his report from San Diego. The dragoons served in several parts of the column. The howitzers reached the front near the end of the action.",
      sources:[["Brig. Gen. Stephen W. Kearny · Report of 13 December 1846","https://militarymuseum.org/KearnyRpt2.html"],california],
      groups:[
        [["Army of the West · Advance guard and main body"],[
          ["1st U.S. Dragoons · Advance guard","Capt. Johnston · 12 mounted dragoons","US:cav-det-1"],
          ["1st U.S. Dragoons · Main body","Capt. Moore · About 50 dragoons, mostly riding mules","US:cav-det-1"],
          ["Gibson’s California volunteers","Capts. Gibson and Gillespie · About 20 volunteers","CA:light-det"]
        ]],
        [["Artillery and train"],[
          ["Mountain howitzer section","Lt. Davidson · Dragoons serving two guns","US:art-det"],
          ["Baggage guard","Maj. Swords · Remaining dragoons, volunteers and civilian employees","US:mixed-det"]
        ]]
      ]
    },
    {
      year:1846, date:"25 December 1846", battle:"Battle of Brazito",
      title:"Doniphan’s Christmas Day action north of El Paso",
      note:"John T. Hughes estimated that at most 500 men were on hand when the fighting began. The column had stopped to camp. Men coming up from the rear joined the nearest company, so the named parties below do not form a complete roll.",
      sources:[["John T. Hughes · Doniphan’s Expedition, pp. 96–97 and battle map",
        "https://upload.wikimedia.org/wikipedia/commons/d/d3/Doniphan%27s_expedition_-_containing_an_account_of_the_conquest_of_New_Mexico%3B_General_Kearney%27s_overland_expedition_to_California%3B_Doniphan%27s_campaign_against_the_Navajos_%28IA_doniphansexpedit02hugh%29.pdf"]],
      groups:[
        [["Col. Alexander W. Doniphan · Missouri volunteers"],[
          [first,"Most of the mounted volunteers fought on foot","MO:cav-reg-1"],
          ["Reid’s mounted party","Capt. Reid · 16 mounted men on the left","MO:cav-det"],
          ["Howard County company","Part of the center · Captured a howitzer","MO:cav-co-G-1"]
        ]],
        [["Artillery and train"],[
          ["Missouri artillery detachment","Lt. Kribben · Detailed to serve the captured piece","MO:art-det"],
          ["Commissary and baggage train","Wagoners defended the train behind the left flank","US:mixed-det"]
        ]]
      ]
    },
    {
      year:1847, date:"2 January 1847", battle:"Battle of Santa Clara",
      title:"Marston’s force near Mission Santa Clara",
      note:"Capt. Ward Marston led roughly 100 men from Yerba Buena. The Monterey Mounted Volunteers arrived the following day, after the armistice.",
      sources:[california],
      groups:[
        [["Capt. Ward Marston · Santa Clara Mission"],[
          ["U.S. Marines","Marston’s detachment from Yerba Buena","US:inf-det"],
          ["California volunteers","Local volunteers with Marston","CA:inf-det"],
          ["Field gun","One gun served by Marines","US:art-det"]
        ]]
      ]
    },
    {
      year:1847, date:"8 January 1847", battle:"Battle of Río San Gabriel",
      title:"The ford on the march to Los Angeles",
      note:"Kearny estimated his column at about 500 men when it left San Diego. The Marine Corps history estimates about 600. Skirmishers led the crossing, with the train inside the formation.",
      sources:californiaReports, groups:californiaColumn
    },
    {
      year:1847, date:"9 January 1847", battle:"Battle of La Mesa",
      title:"The joint column outside Los Angeles",
      note:"The same column fought at the river and at La Mesa. The figures describe the force that left San Diego. Kearny and Stockton entered Los Angeles on January 10.",
      sources:californiaReports, groups:californiaColumn
    },
    {
      year:1847, date:"24 January 1847", battle:"Battle of Cañada",
      title:"Price’s column north of Santa Fe",
      note:"Price left Santa Fe with 353 rank and file. Only St. Vrain’s volunteers rode mounted. Lt. White took command of Company K when Capt. Williams fell ill.",
      sources:[newMexico(9)],
      groups:[
        [["Col. Sterling Price · Dismounted troops"],[
          [second,"5 companies · D, K, L, M and N","MO:cav-reg-2",null,["D","K","L","M","N"]],
          ["Missouri volunteer infantry battalion","Capt. Angney · Right flank","MO:inf-bn"]
        ]],
        [["Advance guard and artillery"],[
          [santaFe,"Capt. Ceran St. Vrain · Advance guard, then wagon escort","NM:cav-co"],
          ["Mountain howitzer battery","Lt. A. B. Dyer · Four 12-pounders on the left","US:art-det"]
        ]]
      ]
    },
    {
      year:1847, date:"29 January 1847", battle:"Battle of Embudo Pass",
      title:"Burgwin’s detachment in the pass",
      note:"Price reported 479 rank and file after reinforcements joined on January 28. He sent 180 of them through the pass with Burgwin. The guns and wagons took another route.",
      sources:[newMexico(10)],
      groups:[
        [["Capt. Burgwin · Advance through the gorge"],[
          burgwin,
          ["Company K, 2nd Missouri Mounted Volunteers","Lt. White · Flanking party","MO:cav-co-K-2"],
          [santaFe,"Capt. Ceran St. Vrain · Dismounted on the left","NM:cav-co"]
        ]]
      ]
    },
    {
      year:1847, date:"3–4 February 1847", battle:"Battle of Pueblo de Taos",
      title:"Price’s assault columns and supporting guns",
      note:"Price opened fire on February 3. His report places the following detachments around the church and pueblo for the renewed assault on February 4.",
      sources:[newMexico(11)],
      groups:[
        [["West · Capt. Burgwin"],[
          burgwin,
          ["Company D, 2nd Missouri Mounted Volunteers","Capt. McMillin · Assault on the western wall","MO:cav-co-D-2"],
          ["Missouri howitzer section","Lt. Hassendeubel · Two howitzers","MO:art-det"]
        ]],
        [["North · Main body"],[
          ["Missouri volunteer infantry battalion","Capt. Angney","MO:inf-bn"],
          ["Company A, 2nd Missouri Mounted Volunteers","Lt. Boone","MO:cav-co-A-2"],
          ["Company N, 2nd Missouri Mounted Volunteers","Capt. Barber","MO:cav-co-N-2"],
          ["Dyer’s battery","One 6-pounder and two howitzers","US:art-det"]
        ]],
        [["Mounted screen"],[
          [santaFe,"Capt. Ceran St. Vrain","NM:cav-co"],
          ["Company L, 2nd Missouri Mounted Volunteers","Capt. Slack","MO:cav-co-L-2"]
        ]]
      ]
    },
    {
      year:1847, date:"28 February 1847", battle:"Battle of Sacramento",
      title:"Doniphan’s column on the road to Chihuahua",
      file:"847ubac.pdf",
      note:"Doniphan reported 924 effectives, including 117 artillerymen and 93 men in Mitchell’s escort. The teamsters formed a separate guard. His account identifies Reid, Hudson and Parsons as cavalry, although Nafziger labels them infantry.",
      sources:[
        ["Doniphan, Gilpin and Clark · Reports from Chihuahua, Senate Document 146, pp. 4–5",
          "https://www.govinfo.gov/content/pkg/SERIALSET-03600_00_00-009-0146-0000/pdf/SERIALSET-03600_00_00-009-0146-0000.pdf#page=4"],
        ["Col. Alexander W. Doniphan · Report of 4 March 1847, transcribed by American History Central",
          "https://www.americanhistorycentral.com/entries/battle-of-sacramento-river/"]
      ],
      groups:[
        [["Col. Alexander W. Doniphan · Missouri volunteers"],[
          [first,"Parent regiment for the two battalions below","MO:cav-reg-1"],
          ["1st Battalion","Lt. Cols. Mitchell and Jackson · Remounted for the assault","MO:cav-bn-1-1"],
          ["2nd Battalion","Maj. William Gilpin · Advanced on foot","MO:cav-bn-2-1",1],
          ["Mitchell’s mounted escort","93 men","MO:cav-det",1]
        ]],
        [["Missouri light artillery · Maj. M. Lewis Clark"],[
          ["Clark’s battery","Four 6-pounders","MO:art-co",1],
          ["Weightman’s howitzer section","Two 12-pounders","MO:art-det",1]
        ]],
        [["Mounted companies supporting the guns"],[
          ["Reid’s company","Charged with Weightman’s howitzers","MO:cav-co",1],
          ["Hudson’s company","Supported the howitzers","MO:cav-co",1],
          ["Parsons’s company","Attacked the adjacent redoubts","MO:cav-co",1]
        ]],
        [["Wagon train · Maj. Samuel Owens"],[
          ["Glasgow’s teamsters","Merchant train guard","MO:inf-det"],
          ["Skillman’s teamsters","Merchant train guard","MO:inf-det"]
        ]]
      ]
    },
    {
      year:1848, date:"15 February 1848", battle:"Relief of San José del Cabo",
      title:"Pacific Squadron landing party and the Baja California garrison",
      note:"USS Cyane anchored offshore on February 14. Lt. Charles Heywood led 30 men out to meet the landing party the next morning. His report gives the garrison’s strength at the start of the siege.",
      sources:[["Lt. Charles Heywood · Report of 20 February 1848, pp. 34–36",price+"#page=34"],
        ["U.S. Marine Corps · Marines in the Mexican War, pp. 26–27",marines+"#page=36"]],
      groups:[
        [["San José garrison · Lt. Charles Heywood"],[
          ["U.S. Marines","27 Marines","US:inf-det"],
          ["U.S. Navy sailors","15 sailors, including five on the sick list","US:nav-det"],
          ["California volunteers","About 20 volunteers","CA:inf-det"]
        ]],
        [["USS Cyane · Capt. Du Pont"],[
          ["Landing party","More than 100 men, including fewer than ten Marines","US:nav-det"]
        ]]
      ]
    },
    {
      year:1848, date:"23 February 1848", kind:"return", battle:"El Paso concentration",
      title:"Price’s orders for the Chihuahua expedition",
      note:"Price reached El Paso on February 23. These were the commands he had ordered to assemble. They subsequently moved south in separate columns.",
      sources:[rosales,volunteers],
      groups:[
        [["Brig. Gen. Sterling Price · Regulars"],[
          ["1st U.S. Dragoons","Maj. Beall · 3 companies, including Lt. Love’s company serving as light artillery","US:cav-reg-1"]
        ]],
        [["Missouri and Santa Fe volunteers"],[
          [ralls,"Col. John Ralls · 6 companies ordered to El Paso","MO:cav-reg"],
          ["Easton’s Missouri infantry battalion","Lt. Col. Easton · 5 companies","MO:inf-bn"],
          ["Santa Fe horse battalion","Maj. Walker · 3 mounted companies and one light artillery company","NM:cav-bn"]
        ]]
      ]
    },
    {
      year:1848, date:"16 March 1848", battle:"Battle of Santa Cruz de Rosales",
      title:"Price’s assault on Santa Cruz de Rosales",
      note:"Lane and Love reached Price at daybreak. The Missouri horse fought dismounted during the assault. Easton’s infantry and the artillery sections traveling with the train had yet to arrive.",
      sources:[rosales,volunteers],
      groups:[
        [["West and northwest · Missouri horse"],[
          [ralls,"Col. Ralls · 4 companies on the west","MO:cav-reg"],
          [ralls,"Lt. Col. Lane · 2 companies supporting Love, then assaulting from the northwest","MO:cav-reg"]
        ]],
        [["Southeast · Maj. Walker"],[
          ["Santa Fe horse battalion","Mounted volunteers attacking on foot","NM:cav-bn"]
        ]],
        [["Durango road · Maj. Beall"],[
          ["1st U.S. Dragoons","Capt. Grier’s squadron · Road guard","US:cav-det-1"],
          ["McNair’s Missouri horse","Mounted company attached to Beall","MO:cav-co"]
        ]],
        [["Artillery"],[
          ["Love’s battery","U.S. dragoons serving field guns and howitzers","US:art-co"],
          ["Hassendeubel’s battery","Walker’s battalion · Two 12-pounder howitzers","NM:art-co"]
        ]]
      ]
    },
    {
      year:1848, date:"30 March 1848", battle:"Battle of Todos Santos",
      title:"Burton’s New York volunteers in Baja California",
      note:"Lt. Col. Henry S. Burton marched from La Paz with 217 officers and men on March 26. Four days later he sent Capt. Henry M. Naglee’s mounted party around the flank while Lt. Halleck directed the skirmishers.",
      sources:[
        ["Lt. Col. Henry S. Burton · Report of 13 April 1848, pp. 40–42",price+"#page=40"],
        ["Capt. Henry M. Naglee · Report of 30 March 1848, pp. 42–43",price+"#page=42"],
        ["John Frost · Burton’s dispatch identifying Naglee’s Company D",
          "https://www.gutenberg.org/files/40503/40503-h/40503-h.htm#:~:text=Captain%20Naglee%27s%20company"]
      ],
      groups:[
        [["Lt. Col. Henry S. Burton · Main body"],[
          ["Stevenson’s New York Volunteer Regiment","2 companies · A and B deployed as skirmishers","NY:inf-reg-1",null,["A","B"]],
          ["U.S. Engineers","Lt. Halleck · Acting chief of staff and commander of the skirmish line","US:eng-det"]
        ]],
        [["Capt. Henry M. Naglee · Mounted detachment"],[
          ["Company D, New York Volunteers","45 mounted men took the road toward Magdalena Bay","NY:cav-co-D-1"],
          ["U.S. Navy attachment","Passed Midshipman James M. Duncan served with Naglee","US:nav-det"]
        ]]
      ]
    }
  ];
})();
